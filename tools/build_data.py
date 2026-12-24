"""Builds data/places.json for Meal decider.

Sources
  Hawker centres          National Environment Agency, data.gov.sg d_4a086da0a5553be1d89383cd90d07ecd
  HDB blocks              Housing & Development Board, data.gov.sg d_16b157c52ed637edd6ba1232e026258d (postal codes only)
    Both under the Singapore Open Data Licence v1.0, https://data.gov.sg/open-data-licence
  Restaurants, food courts, coffee shops and cafes
                          OpenStreetMap contributors, via the Overpass API, under the Open Database Licence (ODbL)
                          https://www.openstreetmap.org/copyright

data/places.json contains OpenStreetMap data, so it is made available under the ODbL.

Run:  python3 tools/build_data.py                       downloads everything, then builds
      python3 tools/build_data.py HAWKER HDB OSM        builds from files already downloaded

Nobody publishes menus, so each place is tagged from its OpenStreetMap cuisine and its name: a dish it mentions
("Chicken rice") or a cuisine ("C:Japanese"). Hawker centres are kind "h", coffee shops and food courts "c",
other places "f". Places with nothing to say about their food are left out.
"""
import datetime, html, json, math, re, sys, time, urllib.parse, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HAWKER, HDB = "d_4a086da0a5553be1d89383cd90d07ecd", "d_16b157c52ed637edd6ba1232e026258d"
# The main OpenStreetMap server is often busy, so try a few public copies in turn.
OVERPASS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://maps.mail.ru/osm/tools/overpass/api/interpreter",
]
OSM_QUERY = """[out:json][timeout:300];
area["ISO3166-1"="SG"][admin_level=2]->.sg;
nwr["amenity"~"^(restaurant|fast_food|food_court|cafe)$"]["name"](area.sg);
out center tags;"""

# Every address in OpenStreetMap that has a postal code, as a small table. The HDB list only covers HDB blocks,
# so this is what places private homes, condominiums and offices accurately.
PC_QUERY = """[out:csv("addr:postcode",::lat,::lon;false)][timeout:300];
area["ISO3166-1"="SG"][admin_level=2]->.sg;
nwr["addr:postcode"](area.sg);
out center;"""

# Words in a place's name that suggest a cuisine (comma-separated, so phrases can have spaces)
CUISINE_WORDS = {
    "Japanese": "japanese,japan,izakaya,yakitori,yakiniku,teppanyaki,omakase",
    "Korean": "korean,korea,kimchi,bibimbap,tteokbokki,bulgogi,seoul,jjigae,kbbq",
    "Thai": "thai,thailand,bangkok,tom yum,mookata,siam",
    "Vietnamese": "vietnam,vietnamese,pho,banh mi,saigon,hanoi",
    "Indian": "indian,india,mamak,punjabi",
    "Malay": "malay,nasi,padang,penyet,sup tulang,warung,mee rebus,lontong,rendang",
    "Chinese": "chinese,zi char,tze char,cze char,cantonese,teochew,hokkien,hainanese,hakka,szechuan,sichuan,hunan,noodle,noodles,kway teow",
    "Western": "western,grill,bistro,diner",
    "Peranakan": "peranakan,nonya,nyonya",
    "Indonesian": "indonesia,indonesian,bakso,jakarta",
    "Taiwanese": "taiwan,taiwanese,taipei",
    "Hong Kong": "hong kong,cha chaan teng,hk cafe",
    "Middle Eastern": "kebab,shawarma,turkish,lebanese,arabic,mandi,falafel,persian",
    "Mexican": "mexican,taco,tacos,burrito,cantina",
}
# Words in a name that point to particular dishes, not a whole cuisine: a ramen shop doesn't sell sushi
PASTA = "Carbonara,Aglio olio,Spaghetti bolognese,Tomato pasta"
ITALIAN = PASTA + ",Lasagne,Pizza,Margherita pizza,Mushroom risotto"
NAME_DISHES = {
    "pasta": PASTA, "italian": ITALIAN, "trattoria": ITALIAN, "pizzeria": "Pizza,Margherita pizza", "steakhouse": "Steak,Lamb chop",
    "brunch": "Full breakfast,Eggs Benedict,Avocado toast,Pancakes,French toast",
    "sushi": "Sushi,Chirashi don,Salmon don", "sashimi": "Sushi,Chirashi don", "udon": "Udon soup,Curry udon", "soba": "Cold soba",
    "donburi": "Gyudon,Chicken teriyaki don,Salmon don,Unagi don,Tempura don", "katsu": "Tonkatsu,Katsu curry",
    "tempura": "Tempura don", "bento": "Japanese bento", "unagi": "Unagi don",
    "steamboat": "Hotpot", "dumpling": "Xiao long bao,Vegetarian dumplings", "dumplings": "Xiao long bao,Vegetarian dumplings",
    "kut teh": "Bak kut teh", "porridge": "Century egg porridge,Fish porridge", "congee": "Century egg porridge,Fish porridge",
    "roast meat": "Roast meat rice", "roasted": "Roast meat rice,Duck rice", "tandoor": "Tandoori chicken, naan|Butter chicken, naan",
    "tandoori": "Tandoori chicken, naan|Butter chicken, naan", "naan": "Butter chicken, naan|Paneer masala, naan",
    "chapati": "Chapati with curry", "banana leaf": "Banana leaf meal", "biryani": "Chicken biryani,Mutton biryani,Vegetable biryani",
    "briyani": "Chicken biryani,Mutton biryani,Vegetable biryani",
}
# OpenStreetMap cuisine=* values, as cuisines or dishes of the app
OSM_CUISINE = {
    "japanese": "C:Japanese", "sushi": "Sushi,Chirashi don,Salmon don", "ramen": "Ramen", "udon": "Udon soup,Curry udon", "korean": "C:Korean", "thai": "C:Thai",
    "vietnamese": "C:Vietnamese", "indian": "C:Indian", "north_indian": "C:Indian", "south_indian": "C:Indian", "malay": "C:Malay",
    "malaysian": "C:Malay", "chinese": "C:Chinese", "cantonese": "C:Chinese", "dim_sum": "Dim sum", "noodle": "C:Chinese",
    "hot_pot": "Hotpot", "hotpot": "Hotpot", "burger": "Burger and fries", "pizza": "Pizza,Margherita pizza", "italian": ITALIAN,
    "american": "C:Western", "western": "C:Western", "steak_house": "Steak", "french": "C:Western", "european": "C:Western",
    "peranakan": "C:Peranakan", "nyonya": "C:Peranakan", "indonesian": "C:Indonesian", "taiwanese": "C:Taiwanese",
    "hong_kong": "C:Hong Kong", "lebanese": "C:Middle Eastern", "turkish": "C:Middle Eastern", "kebab": "Kebab platter",
    "middle_eastern": "C:Middle Eastern", "arab": "C:Middle Eastern", "mexican": "C:Mexican", "fish_and_chips": "Fish and chips",
    "chicken_rice": "Chicken rice", "laksa": "Laksa", "satay": "Satay",
    # values may list several dishes, comma-separated
    "chicken": "Fried chicken and fries", "fried_chicken": "Fried chicken and fries", "wings": "Fried chicken and fries",
    "sandwich": "Club sandwich,Egg sandwich,Chicken wrap,Grilled cheese sandwich,Tomato mozzarella sandwich",
    "pasta": PASTA + ",Lasagne", "steak": "Steak", "salad": "Caesar salad,Vegan grain bowl",
    "breakfast": "Full breakfast,Eggs Benedict,Avocado toast,Pancakes,French toast,Eggs and hash browns",
    "brunch": "Full breakfast,Eggs Benedict,Avocado toast,Pancakes,French toast,Eggs and hash browns",
    "pancake": "Pancakes", "waffle": "Waffles", "bagel": "Bagel with cream cheese", "poke": "Poke bowl",
    "seafood": "Chilli crab with mantou,Black pepper crab,Cereal prawns", "dumpling": "Xiao long bao,Vegetarian dumplings",
    "dumplings": "Xiao long bao,Vegetarian dumplings", "porridge": "Century egg porridge,Fish porridge", "congee": "Century egg porridge,Fish porridge",
    "bak_kut_teh": "Bak kut teh", "nasi_lemak": "Nasi lemak", "roti_prata": "Roti prata", "prata": "Roti prata",
    "biryani": "Chicken biryani,Mutton biryani,Vegetable biryani", "dosa": "Thosai,Masala thosai", "pho": "Pho", "banh_mi": "Banh mi",
    "tex-mex": "C:Mexican", "taco": "C:Mexican", "burrito": "C:Mexican", "german": "C:Western", "spanish": "C:Western", "greek": "C:Western",
    "mediterranean": "C:Western", "british": "C:Western", "portuguese": "C:Western", "teochew": "C:Chinese", "hokkien": "C:Chinese",
    "hainanese": "C:Chinese", "sichuan": "C:Chinese", "szechuan": "C:Chinese", "shanghainese": "C:Chinese", "hakka": "C:Chinese",
    "yakiniku": "C:Japanese", "yakitori": "C:Japanese", "tempura": "Tempura don", "donburi": "Gyudon,Chicken teriyaki don,Salmon don,Unagi don",
    "soba": "Cold soba", "tonkatsu": "Tonkatsu,Katsu curry", "izakaya": "C:Japanese", "teppanyaki": "C:Japanese", "japanese_curry": "Katsu curry",
    "korean_bbq": "Korean barbecue", "shawarma": "Chicken shawarma wrap", "falafel": "Falafel wrap", "persian": "C:Middle Eastern",
    "moroccan": "C:Middle Eastern",
}
# What well-known chains sell, for outlets whose name and OpenStreetMap details don't say (name as written by words(), then dishes)
CHAIN_TAGS = {
    "kfc": "Fried chicken and fries", "popeyes": "Fried chicken and fries", "texas chicken": "Fried chicken and fries",
    "arnold s": "Fried chicken and fries", "wingstop": "Fried chicken and fries", "jollibee": "Fried chicken and fries",
    "4fingers": "Korean fried chicken", "4 fingers": "Korean fried chicken", "nene chicken": "Korean fried chicken", "bonchon": "Korean fried chicken",
    "subway": "Club sandwich,Egg sandwich,Chicken wrap,Tomato mozzarella sandwich", "long john silver": "Fish and chips",
    "yoshinoya": "Gyudon", "sukiya": "Gyudon", "ya kun": "Kaya toast and eggs", "toast box": "Kaya toast and eggs",
    "killiney": "Kaya toast and eggs", "fun toast": "Kaya toast and eggs", "heavenly wang": "Kaya toast and eggs",
    "din tai fung": "Xiao long bao,Yang chow fried rice,Dan dan noodles", "pastamania": PASTA, "saizeriya": PASTA + ",Pizza",
    "the soup spoon": "Mushroom soup and bread", "wok hey": "Yang chow fried rice", "maki san": "Sushi",
    "mcdonald s": "Burger and fries,Eggs and hash browns,Pancakes", "burger king": "Burger and fries", "mos burger": "Burger and fries",
    "a&w": "Burger and fries", "shake shack": "Burger and fries", "carl s jr": "Burger and fries", "five guys": "Burger and fries",
    "wendy s": "Burger and fries", "pizza hut": "Pizza,Margherita pizza", "domino s": "Pizza,Margherita pizza",
    "canadian pizza": "Pizza,Margherita pizza", "pezzo": "Pizza", "sarpino s": "Pizza,Margherita pizza", "pizzaexpress": "Pizza,Margherita pizza",
    "swensen s": "Chicken chop,Fish and chips,Spaghetti bolognese", "astons": "Steak,Chicken chop,Fish and chips,Lamb chop",
    "collin s": "Steak,Chicken chop,Fish and chips,Lamb chop", "jack s place": "Steak,Chicken chop,Fish and chips,Lamb chop",
    "boon tong kee": "Chicken rice", "haidilao": "Hotpot", "beauty in the pot": "Hotpot",
    "stuff d": "Kebab platter,Burrito", "tim ho wan": "Dim sum,Char siew bao", "fish & co": "Fish and chips",
    "han s": "Chicken chop,Fish and chips,Spaghetti bolognese", "canton paradise": "Dim sum,Roast meat rice", "sanook kitchen": "C:Thai",
    "encik tan": "Wanton mee,Fishball noodles,Laksa", "chang cheng": "Cai png", "buddy hoagies": "Chicken chop,Fish and chips",
    "ps cafe": "C:Western", "kaffe & toast": "Kaya toast and eggs", "nanyang old coffee": "Kaya toast and eggs",
    "coffee hive": "Kaya toast and eggs", "nam kee pau": "Char siew bao,Red bean bao,Lo mai gai",
}
# Signs that a place serves only vegetarian food: it gets the tag "V"
VEG_WORDS = "vegetarian,vegan,veggie,veg,素食,素,斋"
# Other words places use for a dish (comma-separated). Without an entry, the dish's own name is used
DISH_ALIASES = {
    "Roti prata": "prata", "Chicken biryani": "briyani,biryani", "Mutton biryani": "briyani,biryani", "Yong tau foo": "yong tau foo,ytf",
    "Mala xiang guo": "mala", "Hotpot": "hotpot,hot pot,steamboat", "Korean barbecue": "korean bbq,kbbq", "Nasi padang": "padang",
    "Ayam penyet": "penyet", "Wanton mee": "wanton,wonton", "Prawn noodles": "prawn mee,prawn noodle", "Kaya toast and eggs": "kaya toast",
    "Claypot rice": "claypot", "Thosai": "thosai,dosa", "Chilli crab with mantou": "chilli crab", "Xiao long bao": "xiao long bao,xiaolongbao",
    "Poke bowl": "poke", "Fish and chips": "fish and chips,fish & chips", "Kebab platter": "kebab", "Chicken shawarma wrap": "shawarma",
    "Falafel wrap": "falafel", "Tacos": "taco,tacos", "Braised pork rice": "lu rou fan,braised pork rice", "Burger and fries": "burger,burgers",
}
COURT_WORDS = "coffee shop,coffeeshop,kopitiam,food court,foodcourt,eating house,canteen,koufu,food republic,food junction,kimly,foodfare,food village,food loft,s11"
HAWKER_WORDS = "hawker centre,hawker center,food centre,food center,market & food,market and food"


# Chains that run delivery across Singapore, through their own service or the delivery apps.
# Checked on each chain's own site, GrabFood or foodpanda in December 2026. An outlet in this list gets
# "delivers" unless OpenStreetMap says that outlet doesn't.
DELIVERY_CHAINS = ("McDonald's,Burger King,Pizza Hut,Domino's,Canadian Pizza,Jollibee,Subway,Popeyes,KFC,"
                   "MOS Burger,Din Tai Fung,Ya Kun,Saizeriya,Genki Sushi,Ippudo,Tim Ho Wan")
DELIVERY_SITES = ("foodpanda", "grab.com", "oddle", "deliveroo")


def words(s):
    return re.sub(r"[^a-z0-9& ]", " ", s.lower())


def has(text, phrase):
    return re.search(r"(?<![a-z])" + re.escape(phrase) + r"(?![a-z])", text) is not None


def props(feature):
    """GeoJSON from data.gov.sg keeps fields either directly or inside a Description HTML table."""
    p = dict(feature.get("properties") or {})
    desc = p.get("Description") or p.get("description")
    if desc and "<th>" in desc:
        for k, v in re.findall(r"<th>(.*?)</th>\s*<td>(.*?)</td>", desc, re.S):
            p.setdefault(k.strip(), html.unescape(re.sub(r"<.*?>", "", v)).strip())
    return p


def pick(p, *names):
    for n in names:
        v = p.get(n)
        if v not in (None, "", "na", "NA", "null"):
            return str(v).strip()
    return ""


def centre(geometry):
    """A point for any GeoJSON geometry: the point itself, or the average of a shape's outline."""
    pts = []

    def walk(x):
        if isinstance(x, list) and x and isinstance(x[0], (int, float)):
            pts.append(x)
        elif isinstance(x, list):
            for y in x:
                walk(y)
    walk((geometry or {}).get("coordinates"))
    if not pts:
        return None
    return round(sum(p[1] for p in pts) / len(pts), 5), round(sum(p[0] for p in pts) / len(pts), 5)


def title(s):
    return " ".join(w[:1].upper() + w[1:].lower() for w in s.split()) if s.isupper() else s


def dish_names():
    """Dish names and cuisines, read from the app itself so the tags always match its dishes."""
    src = (ROOT / "index.html").read_text(encoding="utf-8")
    menu = src[src.index("const MENU={"):src.index("const WK=")]
    out, cuisine = [], None
    for line in menu.split("\n"):
        m = re.match(r"\s*'?([A-Z][A-Za-z ]+)'?:`(.*)", line)
        if m:
            cuisine, line = m.group(1), m.group(2)
        f = line.split("|")
        if len(f) >= 5 and re.fullmatch(r"[bld]+", f[1]) and cuisine:
            out.append((f[0].strip("`"), cuisine, f[2]))
    return out


def tagger():
    dishes = dish_names()
    phrases = [(ph, name) for name, _, ways in dishes if ("o" in ways or "d" in ways) and not name.lower().startswith("vegetarian")
               for ph in DISH_ALIASES.get(name, name.lower()).split(",") if len(ph) >= 4]

    known = {name for name, _, _ in dishes}
    split = lambda v: [d.strip() for d in v.split("|" if "|" in v else ",") if d.strip()]
    for src in (OSM_CUISINE, CHAIN_TAGS, NAME_DISHES):  # a typo here would quietly lose a dish, so say so
        for v in src.values():
            for d in split(v):
                if not d.startswith("C:") and d not in known:
                    print(f"Note: '{d}' is not a dish in the app")

    def tag(name, osm_cuisine="", t_osm=None):
        t, t_osm = words(name), t_osm or {}
        tags = {d for ph, d in phrases if has(t, ph)}
        cuisines = [c.strip().replace(" ", "_") for c in re.split(r"[;,]", osm_cuisine.lower())]
        for c in cuisines:
            tags.update(split(OSM_CUISINE.get(c, "")))
        for w, v in NAME_DISHES.items():
            if has(t, w):
                tags.update(split(v))
        tags |= {"C:" + c for c, ws in CUISINE_WORDS.items() if any(has(t, w) for w in ws.split(","))}
        chain = [v for c, v in CHAIN_TAGS.items() if has(t, c)]
        if chain:  # a chain's menu is known, so don't also guess a whole cuisine for it
            tags = {x for x in tags if not x.startswith("C:")} | {d for v in chain for d in split(v)}
            tags |= {d for d in split(",".join(chain)) if d.startswith("C:")}
        tags = {x for x in tags if x.startswith("C:") or x in known}
        if (t_osm.get("diet:vegetarian") == "only" or t_osm.get("diet:vegan") == "only" or {"vegetarian", "vegan"} & set(cuisines)
                or any(w in name.lower() if ord(w[0]) > 127 else has(t, w) for w in VEG_WORDS.split(","))):
            tags.add("V")
        return sorted(tags)
    return tag


def get_json(url, data=None, tries=4):
    for i in range(tries):
        try:
            req = urllib.request.Request(url, data=data, headers={"User-Agent": "meal-decider/1.0 (github.com/hans2014-code/meal-decider)"})
            with urllib.request.urlopen(req, timeout=400) as r:
                return json.load(r)
        except Exception as e:  # servers are sometimes busy: wait and try again
            if i == tries - 1:
                raise
            print(f"Retrying {url[:60]}: {e}")
            time.sleep(20 * (i + 1))


def get_osm():
    body = urllib.parse.urlencode({"data": OSM_QUERY}).encode()
    for rnd in range(2):
        for url in OVERPASS:
            try:
                j = get_json(url, data=body, tries=1)
                if j.get("elements"):
                    print(f"Got {len(j['elements'])} OpenStreetMap places from {url}")
                    return j
                print(f"{url} sent no places: {j.get('remark', '')[:200]}")
            except Exception as e:
                print(f"{url} failed: {e}")
        time.sleep(60)
    raise SystemExit("Every OpenStreetMap server was busy. Nothing was changed; try running the update again later.")


def write_postcodes():
    """Saves data/pc/NN.json, one small file for each postal sector (the first two digits), which the app only
    loads when someone types a postal code that the HDB list doesn't have. If the download fails, the old files stay."""
    body, text = urllib.parse.urlencode({"data": PC_QUERY}).encode(), ""
    for url in OVERPASS:
        try:
            req = urllib.request.Request(url, data=body, headers={"User-Agent": "meal-decider/1.0 (github.com/hans2014-code/meal-decider)"})
            with urllib.request.urlopen(req, timeout=400) as r:
                text = r.read().decode("utf-8", "replace")
            if text.count("\n") > 20000:
                break
            print(f"{url} sent too few postal codes ({text.count(chr(10))} lines)")
        except Exception as e:
            print(f"{url} failed for postal codes: {e}")
        time.sleep(20)
    found = {}
    for line in text.split("\n"):
        f = line.split("\t")
        if len(f) == 3 and re.fullmatch(r"\d{6}", f[0].strip()):
            try:
                y, x = float(f[1]), float(f[2])
            except ValueError:
                continue
            if 1.1 < y < 1.5 and 103.5 < x < 104.2:
                found.setdefault(f[0].strip(), []).append((y, x))
    if len(found) < 20000:
        print(f"Only {len(found)} postal codes came back, so the postal code files were left as they are")
        return
    sectors = {}
    for pc, pts in found.items():
        sectors.setdefault(pc[:2], {})[pc[2:]] = [round(sum(p[0] for p in pts) / len(pts), 5), round(sum(p[1] for p in pts) / len(pts), 5)]
    folder = ROOT / "data" / "pc"
    folder.mkdir(parents=True, exist_ok=True)
    for sec, codes in sectors.items():
        (folder / f"{sec}.json").write_text(json.dumps(dict(sorted(codes.items())), separators=(",", ":")), encoding="utf-8")
    print(f"Saved {len(found)} postal codes from OpenStreetMap in {len(sectors)} sector files")


def data_gov(dataset_id):
    for _ in range(10):
        j = get_json(f"https://api-open.data.gov.sg/v1/public/api/datasets/{dataset_id}/poll-download")
        url = (j.get("data") or {}).get("url")
        if url:
            return get_json(url)
        time.sleep(3)
    raise SystemExit(f"data.gov.sg did not give a download link for {dataset_id}: {j}")


CLOSURES = "https://data.gov.sg/api/action/datastore_search?resource_id=d_bda4baa634dd1cc7a6c7cad5f19e2d68&limit=500"


def closure_rows():
    # NEA's cleaning and repair dates for each hawker centre. If this fails, the places are still saved, just without closure dates
    try:
        return get_json(CLOSURES, tries=3)["result"]["records"]
    except Exception as e:
        print(f"Could not get hawker closure dates, so they are left out this time: {e}")
        return []


def add_closures(places, rows):
    """Gives each hawker centre its coming closures as [start, end] dates (YYYY-MM-DD), matched by location."""
    def day(v):
        m = re.fullmatch(r"\s*(\d{1,2})/(\d{1,2})/(\d{4})\s*", str(v or ""))
        try:
            return datetime.date(int(m[3]), int(m[2]), int(m[1])) if m else None
        except ValueError:
            return None
    today, n = datetime.date.today(), 0
    hawkers = [x for x in places if x[1] == "h"]
    for x in hawkers:
        del x[8:]
    for r in rows:
        try:
            pt = (float(r.get("latitude_hc")), float(r.get("longitude_hc")))
        except (TypeError, ValueError):
            continue
        near = min(hawkers, key=lambda x: dist(pt, (x[2], x[3])), default=None)
        if not near or dist(pt, (near[2], near[3])) > 150:
            continue
        spans = []
        for a, b in [(f"q{i}_cleaningstartdate", f"q{i}_cleaningenddate") for i in "1234"] + [("other_works_startdate", "other_works_enddate")]:
            d1, d2 = day(r.get(a)), day(r.get(b))
            if d1 and d2 and d1 <= d2 and d2 >= today - datetime.timedelta(days=1):
                spans.append([d1.isoformat(), d2.isoformat()])
        if spans:
            near[8:] = [sorted(spans)]
            n += 1
    print(f"Closure dates added for {n} hawker centres")


def add_chain_delivery(places):
    chains, n = [words(c).strip() for c in DELIVERY_CHAINS.split(",")], 0
    for x in places:
        if x[1] == "f" and not (len(x) > 9 and x[9]) and any(has(words(x[0]), c) for c in chains):
            x[8:10] = [x[8] if len(x) > 8 else [], 1]
            n += 1
    print(f"Delivery added for {n} outlets of chains that deliver")
    print(f"Opening hours known for {sum(len(x) > 10 for x in places)} places")
    print(f"Delivery known for {sum(len(x) > 9 and x[9] != 0 for x in places)} places: {sum(len(x) > 9 and x[9] == 1 for x in places)} deliver, {sum(len(x) > 9 and x[9] == -1 for x in places)} don't")


def dist(a, b):
    dy, dx = math.radians(b[0] - a[0]), math.radians(b[1] - a[1]) * math.cos(math.radians(a[0]))
    return 6371e3 * math.hypot(dx, dy)


def main():
    files = [a for a in sys.argv[1:] if not a.startswith("--")]
    if "--closures-only" in sys.argv:  # refresh only the closure dates in the existing file
        path = ROOT / "data" / "places.json"
        out = json.loads(path.read_text(encoding="utf-8"))
        add_closures(out["places"], json.loads(Path(files[0]).read_text(encoding="utf-8"))["result"]["records"] if files else closure_rows())
        add_chain_delivery(out["places"])
        path.write_text(json.dumps(out, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
        return
    if len(files) >= 3:
        hawker, hdb, osm = (json.loads(Path(a).read_text(encoding="utf-8")) for a in files[:3])
        closures = json.loads(Path(files[3]).read_text(encoding="utf-8"))["result"]["records"] if len(files) > 3 else []
    else:
        closures = closure_rows()
        hawker, hdb = data_gov(HAWKER), data_gov(HDB)
        osm = get_osm()
    tag, places, pcs = tagger(), [], {}

    for f in hawker.get("features", []):
        p, pt = props(f), centre(f.get("geometry"))
        status = pick(p, "STATUS").lower()
        if not pt or (status and not status.startswith("existing")):
            continue  # leave out centres being built or rebuilt
        pc = pick(p, "ADDRESSPOSTALCODE").zfill(6)
        stalls = pick(p, "NUMBER_OF_COOKED_FOOD_STALLS")
        addr = " ".join(x for x in [pick(p, "ADDRESSBLOCKHOUSENUMBER"), title(pick(p, "ADDRESSSTREETNAME"))] if x)
        places.append([pick(p, "NAME"), "h", pt[0], pt[1], addr, pc, [], int(float(stalls)) if re.fullmatch(r"[\d.]+", stalls) else 0])
        pcs[pc] = pt
    hawkers = [(x[2], x[3]) for x in places]

    for f in hdb.get("features", []):
        pc, pt = pick(props(f), "POSTAL_COD", "POSTAL_CODE"), centre(f.get("geometry"))
        if pt and re.fullmatch(r"\d{5,6}", pc):
            pcs.setdefault(pc.zfill(6), pt)

    seen, court, left_out = set(), COURT_WORDS.split(","), {}
    for e in osm.get("elements", []):
        t = e.get("tags") or {}
        y, x = e.get("lat") or (e.get("center") or {}).get("lat"), e.get("lon") or (e.get("center") or {}).get("lon")
        name = (t.get("name:en") or t.get("name") or "").strip()
        if not (name and y and x):
            continue
        pt, pc = (round(y, 5), round(x, 5)), (t.get("addr:postcode") or "").strip()
        if re.fullmatch(r"\d{6}", pc):
            pcs.setdefault(pc, pt)
        n = words(name)
        if any(has(n, w) for w in HAWKER_WORDS.split(",")) and any(dist(pt, h) < 300 for h in hawkers):
            continue  # already in the official hawker centre list
        if t.get("amenity") == "food_court" or any(has(n, w) for w in court):
            kind, tags = "c", []
        else:
            kind, tags = "f", tag(name, t.get("cuisine", ""), t)
            if not tags:
                left_out[name] = left_out.get(name, 0) + 1
                continue
        key = (n, round(y, 3), round(x, 3))
        if key in seen:
            continue
        seen.add(key)
        addr = " ".join(v for v in [t.get("addr:housenumber", ""), t.get("addr:street", "")] if v).strip()
        if t.get("addr:unit"):
            addr += f" #{t['addr:unit']}"
        row = [name, kind, pt[0], pt[1], addr, pc if re.fullmatch(r"\d{6}", pc) else "", tags, 0]
        # OpenStreetMap's delivery tag, where someone has filled it in: 1 delivers, -1 doesn't
        dv = 1 if t.get("delivery") in ("yes", "only") else -1 if t.get("delivery") == "no" else 0
        if not dv and (any(k.startswith("delivery:") and v not in ("no", "") for k, v in t.items())
                       or any(site in str(t.get(k, "")).lower() for k in ("website", "contact:website", "url", "website:menu", "website:orders") for site in DELIVERY_SITES)):
            dv = 1
        oh = " ".join(str(t.get("opening_hours", "")).split())
        if dv or oh:
            row += [[], dv] + ([oh] if 0 < len(oh) <= 120 else [])
        places.append(row)

    print(f"Left out {sum(left_out.values())} places because nothing says what they sell. Most common: "
          + ", ".join(f"{k} ({v})" for k, v in sorted(left_out.items(), key=lambda kv: -kv[1])[:60]))
    add_closures(places, closures)
    add_chain_delivery(places)
    out = {
        "updated": datetime.date.today().strftime("%d %b %Y"),
        "licence": "Contains OpenStreetMap data (c) OpenStreetMap contributors, available under the Open Database Licence: https://opendatacommons.org/licenses/odbl/ . Also contains information from Hawker Centres, Dates of Hawker Centres Closure and HDB Existing Building, data.gov.sg, under the Singapore Open Data Licence v1.0: https://data.gov.sg/open-data-licence",
        "places": places,
        "pcs": [[k, v[0], v[1]] for k, v in sorted(pcs.items()) if re.fullmatch(r"\d{6}", k)],
    }
    (ROOT / "data").mkdir(exist_ok=True)
    (ROOT / "data" / "places.json").write_text(json.dumps(out, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    kinds = {k: sum(1 for x in places if x[1] == k) for k in "hcf"}
    print(f"{len(places)} places: {kinds['h']} hawker centres, {kinds['c']} coffee shops and food courts, {kinds['f']} restaurants and other shops; {len(out['pcs'])} postal codes")
    if "--test" not in sys.argv and (kinds["h"] < 50 or kinds["f"] < 500 or len(out["pcs"]) < 5000):
        raise SystemExit("That is far fewer than expected, so places.json may be wrong. Check the downloads before using it.")
    if len(files) < 3:
        write_postcodes()


if __name__ == "__main__":
    main()
