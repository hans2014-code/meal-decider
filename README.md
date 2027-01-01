# Meal decider

Can't decide what to eat? Spin for a dish that fits your diet, budget and cuisine, then find hawker centres and food shops near you. Or pick a place first and spin for what to eat there.

It's a plain website with no server: open `index.html`, or visit the GitHub Pages link. It can be installed on a phone with **Add to Home Screen**.

## Languages

English and Chinese (Simplified). It starts in Chinese when that is the phone's language, and the 中文 / English button on the first page switches it. The Chinese text is all in `lang-zh.js`: dish names, recipes, phrases, and the Chinese words for dietary restrictions. A phrase that isn't in that file shows in English, so adding a new English phrase never breaks the page. The top of that file lists the one Chinese word used for each thing (a place to eat is always 店, a dish is always 菜, and so on); keep to it when adding phrases. Eatery names and addresses stay as they are in the data.

## Data

- **Hawker centres**: National Environment Agency, [data.gov.sg](https://data.gov.sg/datasets/d_4a086da0a5553be1d89383cd90d07ecd/view)
- **Hawker centre closure dates** (cleaning and repairs): National Environment Agency, [data.gov.sg](https://data.gov.sg/datasets/d_bda4baa634dd1cc7a6c7cad5f19e2d68/view)
- **Postal codes of HDB blocks**: Housing & Development Board, [data.gov.sg](https://data.gov.sg/datasets/d_16b157c52ed637edd6ba1232e026258d/view)
- **Restaurants, food courts, coffee shops and cafes**: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
- **Opening hours, delivery details and postal codes of other addresses** (`data/pc/`): also © OpenStreetMap contributors

The data.gov.sg datasets are used under the [Singapore Open Data Licence v1.0](https://data.gov.sg/open-data-licence). Because `data/places.json` contains OpenStreetMap data, it is available under the [Open Database Licence](https://opendatacommons.org/licenses/odbl/).

`tools/build_data.py` downloads all three and builds `data/places.json`. A GitHub Action (`.github/workflows/update-data.yml`) runs it on the 2nd of every month, and you can run it by hand from the **Actions** tab. If the downloads look wrong (far fewer places than expected), it stops without saving anything.

Nobody publishes menus, so the app guesses what each place sells: hawker centres and food courts are assumed to sell the usual local dishes, and other places only what their name or OpenStreetMap cuisine suggests.

## Privacy

Everything a person enters (dietary restrictions, dishes, past meals, postal code) stays in their own browser. There's no account and no server, and postal codes are looked up inside the app without being sent anywhere.

## Updating the app

When you change any file, also change `VERSION` at the top of `sw.js` (for example `meal-decider-2`), so phones that installed the app pick up the new version.

This is an independent project and isn't connected to or endorsed by any government agency.

## Font

The app uses the Gabarito typeface, stored in `fonts/` under the SIL Open Font License (see `fonts/gabarito-LICENSE.txt`).
