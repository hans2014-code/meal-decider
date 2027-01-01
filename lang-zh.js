// Chinese (Simplified, as used in Singapore) for Meal decider.
// The app is written in English. When Chinese is chosen, every piece of text on the page is looked up here:
//   D: dish names        T: whole phrases        P: phrases with a changing part (a number, a dish, a place)
//   R: dietary restrictions - the label, and the Chinese words that mean it when someone types their own
//   C: recipes for the home-cooked dishes
// Anything not found here stays in English, so a new English phrase never breaks the page.
//
// One word for one thing, everywhere:
//   a place to eat = 店 (its data = 店家资料)   a stall = 摊位   a dish = 菜   a meal = 餐   cuisine = 菜系
//   dabao = 打包   order in = 叫外卖   delivers = 有外卖   closed for now = 休息
//   dietary restrictions = 饮食禁忌   change = 更改   edit = 修改   remove or delete = 删除   the app = 应用   this phone = 这部手机
window.MD_ZH=(()=>{
// Joins Chinese with a name that may be in English: a space goes between Chinese characters and English letters, as in "更改 Dad 的选择"
const han=/[\u4e00-\u9fff]/,abc=/[A-Za-z0-9]/;
const pad=(a,s,b='')=>a+(a&&han.test(a.slice(-1))&&abc.test(s[0])?' ':'')+s+(b&&han.test(b[0])&&abc.test(s.slice(-1))?' ':'')+b;
return{
D:{
// Chinese
'Chicken rice':'鸡饭','Bak chor mee':'肉脞面','Wanton mee':'云吞面','Fishball noodles':'鱼圆面','Char kway teow':'炒粿条','Ban mian':'板面','Fish soup':'鱼片汤','Duck rice':'鸭饭','Claypot rice':'砂煲饭','Cai png':'杂菜饭','Yong tau foo':'酿豆腐','Mala xiang guo':'麻辣香锅','Hotpot':'火锅','Dim sum':'点心','Kaya toast and eggs':'咖椰吐司配半熟蛋','Carrot cake':'菜头粿','Chwee kueh':'水粿','Fried bee hoon':'炒米粉','Vegetarian bee hoon':'素米粉','Fish porridge':'鱼片粥','Congee with egg':'鸡蛋粥','Egg fried rice':'蛋炒饭','Tomato egg and rice':'番茄炒蛋饭','Tofu and mushrooms':'豆腐炒香菇','Vegetarian char siew rice':'素叉烧饭','Vegetarian cai png':'素菜饭','Vegetarian fried kway teow':'素炒粿条','Vegetarian wanton noodles':'素云吞面','Vegetarian dumplings':'素饺子','Vegetarian claypot rice':'素砂煲饭','Vegetarian thunder tea rice':'素擂茶饭','Vegetable bao':'菜包','Red bean bao':'豆沙包','You tiao and soy milk':'油条配豆浆','Beancurd and you tiao':'豆花配油条','Peanut pancake':'花生面煎粿','Luo han zhai, rice':'罗汉斋配饭','Mushroom congee':'香菇粥','Steamed egg and rice':'蒸蛋配饭','Tofu and broccoli':'豆腐炒西兰花','Mushroom noodles':'香菇面','Mushroom fried rice':'香菇炒饭','Hokkien mee':'福建面','Beef hor fun':'牛肉河粉','Seafood hor fun':'海鲜河粉','Kway chap':'粿汁','Bak kut teh':'肉骨茶','Hainanese curry rice':'海南咖喱饭','Teochew porridge':'潮州粥','Prawn noodles':'虾面','Lor mee':'卤面','Fried oyster omelette':'蚝煎','Roast meat rice':'烧腊饭','Sweet and sour pork rice':'咕噜肉饭','Salted egg chicken rice':'咸蛋鸡饭','Cereal prawns':'麦片虾','Chilli crab with mantou':'辣椒螃蟹配馒头','Black pepper crab':'黑胡椒螃蟹',"Pig's organ soup":'猪杂汤','Herbal chicken soup':'药材鸡汤','Xiao long bao':'小笼包','Beef noodle soup':'牛肉面','Zha jiang mian':'炸酱面','Dan dan noodles':'担担面','Mapo tofu rice':'麻婆豆腐饭','Frog porridge':'田鸡粥','Hainanese pork chop rice':'海南猪扒饭','Yang chow fried rice':'扬州炒饭','Mee hoon kueh':'面粉粿','Soon kueh':'笋粿','Png kueh':'饭粿','Chee cheong fun':'猪肠粉','Century egg porridge':'皮蛋粥','Char siew bao':'叉烧包','Lo mai gai':'糯米鸡','Rice dumpling':'粽子','Vegetarian bee hoon with mock meat':'素米粉配素肉','Vegetarian yong tau foo':'素酿豆腐','Vegetarian beehoon soup':'素米粉汤','Vegetarian mixed vegetable rice':'素杂菜饭','Steamed fish and rice':'蒸鱼配饭','Sesame oil chicken':'麻油鸡','Lotus root pork rib soup':'莲藕排骨汤','Kai lan in oyster sauce':'蚝油芥兰','Instant noodles with egg':'鸡蛋快熟面','Black bean tofu':'豆豉豆腐','Vegetarian lor mee':'素卤面','Vegetarian hor fun':'素河粉','Vegetarian fishball noodles':'素鱼圆面','Vegetarian bak kut teh':'素肉骨茶','Vegetarian ban mian':'素板面','Vegetarian chicken rice':'素鸡饭','Vegetarian mee rebus':'素马来卤面','Vegetarian bento':'素便当',
// Malay
'Nasi lemak':'椰浆饭','Mee rebus':'马来卤面','Mee soto':'马来鸡汤面','Lontong':'龙冬','Mee siam':'米暹','Nasi padang':'巴东饭','Nasi goreng':'马来炒饭','Ayam penyet':'印尼脆炸鸡','Satay':'沙爹','Roti john':'马来煎蛋面包','Sambal tempeh rice':'叁巴天贝饭','Vegetarian nasi lemak':'素椰浆饭','Vegetarian mee goreng':'素马来炒面','Mee bandung':'万隆面','Beef rendang rice':'仁当牛肉饭','Ayam goreng berempah rice':'香料炸鸡饭','Sup tulang':'牛骨汤','Sup kambing':'羊肉汤','Ikan bakar':'马来烤鱼','Mee kuah':'马来汤面','Nasi ambeng':'爪哇拼盘饭','Soto ayam':'马来鸡汤','Sambal egg and rice':'叁巴蛋配饭','Sayur lodeh and rice':'椰汁杂菜配饭','Ayam masak merah':'红酱鸡',
// Indian
'Roti prata':'印度煎饼','Thosai':'多赛薄饼','Idli':'印度蒸米糕','Chicken biryani':'鸡肉黄姜饭','Butter chicken, naan':'奶油鸡配烤饼','Murtabak':'印度煎馅饼','Fish head curry':'咖喱鱼头','Palak paneer, rice':'菠菜芝士咖喱配饭','Banana leaf meal':'香蕉叶饭','Upma':'印度粗麦糊','Dal and rice':'扁豆咖喱配饭','Masala thosai':'马铃薯多赛薄饼','Puri and potato':'炸麦饼配马铃薯','Appam':'阿榜米饼','Vegetable biryani':'蔬菜黄姜饭','Paneer masala, naan':'芝士咖喱配烤饼','Chana masala, bhatura':'鹰嘴豆咖喱配炸面饼','Aloo gobi, rice':'马铃薯花椰菜咖喱配饭','Chickpea curry, rice':'鹰嘴豆咖喱配饭','Mee goreng mamak':'嘛嘛炒面','Maggi goreng':'炒美极面','Mutton biryani':'羊肉黄姜饭','Chapati with curry':'印度麦饼配咖喱','Lentil vadai':'扁豆炸饼','Tandoori chicken, naan':'天多利烤鸡配烤饼','Fish curry rice':'咖喱鱼饭','Mutton curry rice':'咖喱羊肉饭','Dal makhani, rice':'奶油黑扁豆配饭','Rava thosai':'粗麦多赛薄饼','Uttapam':'印度厚米饼','Pongal':'印度米豆粥','Chicken 65 rice':'香辣炸鸡饭','Vegetarian thali':'素塔利套餐','Aloo paratha':'马铃薯馅煎饼','Indian rojak':'印度啰惹','Egg curry and rice':'咖喱蛋配饭','Vegetable pulao':'蔬菜香料饭','Chicken curry and rice':'咖喱鸡配饭',
// Peranakan
'Laksa':'叻沙','Popiah':'薄饼','Nonya kueh':'娘惹糕','Babi pongteh, rice':'豆酱焖猪肉配饭','Ayam buah keluak':'黑果焖鸡','Nonya chicken curry':'娘惹咖喱鸡','Vegetarian laksa':'素叻沙','Vegetarian popiah':'素薄饼','Chap chye, rice':'娘惹杂菜配饭','Otah':'乌达','Ayam pongteh':'豆酱焖鸡','Ngoh hiang':'五香','Kueh pie tee':'小金杯','Assam fish':'亚参鱼','Bakwan kepiting':'蟹肉丸汤','Kueh salat':'咖椰糯米糕','Mee siam goreng':'干炒米暹',
// Japanese
'Sushi':'寿司','Ramen':'拉面','Katsu curry':'炸猪排咖喱饭','Gyudon':'牛肉丼','Udon soup':'乌冬汤面','Unagi don':'鳗鱼丼','Onigiri':'日式饭团','Egg sandwich':'鸡蛋三明治','Oyakodon':'亲子丼','Miso soup, rice, egg':'味噌汤、饭和蛋','Avocado cucumber rolls':'牛油果黄瓜卷','Cold tofu rice bowl':'冷豆腐盖饭','Shiitake udon':'香菇乌冬','Tonkatsu':'炸猪排','Chicken teriyaki don':'照烧鸡丼','Tempura don':'天妇罗丼','Salmon don':'三文鱼丼','Chirashi don':'散寿司丼','Curry udon':'咖喱乌冬','Cold soba':'冷荞麦面','Okonomiyaki':'大阪烧','Takoyaki':'章鱼烧','Hamburg steak':'汉堡排','Japanese bento':'日式便当','Tamagoyaki and rice':'玉子烧配饭',
// Korean
'Bibimbap':'石锅拌饭','Kimchi stew':'泡菜锅','Korean fried chicken':'韩式炸鸡','Army stew':'部队锅','Tteokbokki':'辣炒年糕','Korean barbecue':'韩式烤肉','Kimbap':'紫菜包饭','Korean egg toast':'韩式鸡蛋吐司','Kimchi fried rice':'泡菜炒饭','Vegetable bibimbap':'蔬菜拌饭','Vegetable japchae':'蔬菜杂菜粉丝','Jajangmyeon':'韩式炸酱面','Jjamppong':'韩式海鲜辣汤面','Bulgogi rice':'韩式烤牛肉饭','Samgyetang':'人参鸡汤','Sundubu jjigae':'嫩豆腐锅','Dakgalbi':'辣炒鸡排','Ramyeon':'韩式拉面','Doenjang jjigae':'大酱汤','Korean steamed egg':'韩式蒸蛋',
// Thai
'Basil chicken rice':'打抛鸡肉饭','Pad thai':'泰式炒河粉','Tom yum soup':'冬炎汤','Green curry, rice':'青咖喱配饭','Pineapple fried rice':'黄梨炒饭','Boat noodles':'泰式船面','Thai rice porridge':'泰式粥','Thai omelette rice':'泰式煎蛋饭','Vegetarian pad thai':'素泰式炒河粉','Tofu basil rice':'打抛豆腐饭','Mookata':'泰式烧烤火锅','Massaman curry, rice':'玛莎曼咖喱配饭','Red curry duck, rice':'红咖喱鸭配饭','Pad see ew':'泰式酱油炒河粉','Khao man gai':'泰式鸡饭','Som tam, sticky rice':'青木瓜沙拉配糯米饭','Larb, sticky rice':'泰式肉碎沙拉配糯米饭','Moo ping, sticky rice':'泰式烤猪肉串配糯米饭','Tom kha gai':'椰汁鸡汤','Vegetarian green curry, rice':'素青咖喱配饭','Thai green curry':'泰式青咖喱',
// Vietnamese
'Pho':'越南河粉','Banh mi':'越南面包','Pork vermicelli bowl':'越式猪肉米粉','Fresh spring rolls':'越南米纸卷','Lemongrass tofu rice':'香茅豆腐饭','Tofu banh mi':'豆腐越南面包','Tofu rice paper rolls':'豆腐米纸卷','Bun bo hue':'顺化牛肉粉','Com tam':'越南碎米饭','Bun cha':'越式烤肉米粉','Bo kho with bread':'越式炖牛肉配面包','Chicken pho':'鸡肉越南河粉','Banh xeo':'越南煎饼','Vegetarian pho':'素越南河粉',
// Western
'Pancakes':'松饼','Eggs Benedict':'班尼迪克蛋','Full breakfast':'英式早餐','Avocado toast':'牛油果吐司','Oatmeal with fruit':'水果燕麦粥','Yogurt and granola':'酸奶配麦片','Ham and cheese toastie':'火腿芝士烤三明治','Burger and fries':'汉堡配薯条','Fried chicken and fries':'炸鸡配薯条','Pizza':'披萨','Fish and chips':'炸鱼薯条','Chicken chop':'鸡扒','Caesar salad':'凯撒沙拉','Steak':'牛扒','Aglio olio':'蒜香意大利面','Tomato pasta':'番茄意大利面','French toast':'法式吐司','Grilled cheese sandwich':'烤芝士三明治','Tomato mozzarella sandwich':'番茄芝士三明治','Margherita pizza':'玛格丽特披萨','Veggie burger and fries':'素汉堡配薯条','Mushroom soup and bread':'蘑菇汤配面包','Spaghetti bolognese':'肉酱意大利面','Carbonara':'奶油培根意大利面','Mushroom risotto':'蘑菇意大利炖饭','Lasagne':'千层面','Grilled salmon and salad':'烤三文鱼配沙拉','Lamb chop':'羊扒','Club sandwich':'总汇三明治','Mac and cheese':'芝士通心粉','Chicken wrap':'鸡肉卷','Poke bowl':'夏威夷鱼生饭','Vegan grain bowl':'纯素谷物碗','Vegan burger':'纯素汉堡','Waffles':'华夫饼','Croissant sandwich':'牛角包三明治','Bagel with cream cheese':'贝果配奶油芝士','Baked potato and beans':'烤马铃薯配焗豆','Scrambled eggs on toast':'炒蛋吐司','Peanut butter banana toast':'花生酱香蕉吐司','Chickpea salad wrap':'鹰嘴豆沙拉卷','Omelette and salad':'煎蛋卷配沙拉','Eggs and hash browns':'鸡蛋配薯饼','Smoothie bowl':'果昔碗','Vegan smoothie bowl':'纯素果昔碗','Boiled eggs and fruit':'水煮蛋配水果','Fruit and yogurt bowl':'水果酸奶碗','Overnight oats':'隔夜燕麦',
// Indonesian, Taiwanese, Hong Kong, Middle Eastern, Mexican
'Ayam bakar rice':'印尼烤鸡饭','Bakso':'印尼牛肉丸汤','Gado-gado':'印尼花生酱沙拉','Mie ayam':'印尼鸡肉面','Bebek goreng':'印尼炸鸭','Nasi campur':'印尼杂菜饭','Mi goreng with egg':'印尼炒面加蛋',
'Braised pork rice':'卤肉饭','Taiwanese beef noodles':'台湾牛肉面','Popcorn chicken rice':'盐酥鸡饭','Gua bao':'刈包','Oyster mee sua':'蚵仔面线','Dan bing':'蛋饼','Fan tuan':'台式饭团','Three-cup chicken':'三杯鸡',
'Macaroni soup with ham':'火腿通粉','Pineapple bun with butter':'菠萝油','Baked pork chop rice':'焗猪扒饭','Roast goose rice':'烧鹅饭','Satay beef noodles':'沙爹牛肉面','Hong Kong French toast':'港式西多士',
'Chicken shawarma wrap':'沙威玛鸡肉卷','Falafel wrap':'炸鹰嘴豆丸子卷','Hummus and pita':'鹰嘴豆泥配皮塔饼','Kebab platter':'烤肉串拼盘','Chicken mandi':'也门香料鸡饭','Shakshuka':'北非蛋','Lentil soup':'扁豆汤',
'Burrito':'墨西哥卷饼','Tacos':'墨西哥塔可','Quesadilla':'墨西哥芝士饼','Burrito bowl':'墨西哥饭碗','Bean burrito':'豆子墨西哥卷饼','Nachos':'墨西哥玉米片','Bean quesadilla':'豆子墨西哥芝士饼',
'Removed dish':'已删除的菜'},

// Recipes for home-cooked dishes. First line: what you need. Second line: what to do.
C:{
'Congee with egg':'米、水、鸡蛋、酱油、青葱。\n1 份米加 8 份水，小火煮到浓稠。拌入鸡蛋煮到凝固，再调味。',
'Egg fried rice':'隔夜冷饭、2 个鸡蛋、蒜、青葱、酱油。\n爆香蒜，把蛋炒散，加入冷饭大火翻炒，再调味。',
'Tomato egg and rice':'3 个鸡蛋、3 个番茄、青葱、盐、糖、饭。\n把蛋炒到刚凝固后盛起。番茄煮软后调味，再把蛋拌回去。',
'Tofu and mushrooms':'板豆腐、香菇、姜、酱油、饭。\n豆腐煎到金黄。香菇和姜一起炒，加酱油和豆腐，淋在饭上。',
'Luo han zhai, rice':'包菜、香菇、黑木耳、红萝卜、豆卜、冬粉、姜、酱油、麻油、饭。\n香菇、木耳和冬粉先泡软。爆香姜，加入蔬菜和一些泡香菇的水，焖到软。拌入冬粉和豆卜，再调味。',
'Mushroom congee':'米、水、香菇、姜、酱油、白胡椒粉。\n1 份米加 8 份水，和姜、香菇片一起小火煮到浓稠，再调味。',
'Steamed egg and rice':'2 个鸡蛋、温水、酱油、饭。\n蛋打散，加 1.5 倍的水后过滤。盖着小火蒸约 10 分钟到完全凝固，再淋酱油。',
'Tofu and broccoli':'板豆腐、西兰花、姜、酱油、粟粉、饭。\n豆腐先煎过。姜和西兰花加少许水炒，放入豆腐和酱油，用粟粉勾芡。',
'Mushroom noodles':'无蛋面条、香菇、小白菜、姜、酱油、麻油。\n姜和香菇炒香，加酱油和少许水焖煮。和煮好的面、青菜拌匀。',
'Mushroom fried rice':'隔夜冷饭、香菇、红萝卜、包菜、姜、酱油、白胡椒粉。\n姜和蔬菜大火炒，加入冷饭，再调味。',
'Mapo tofu rice':'嫩豆腐、猪肉碎、豆瓣酱、蒜、姜、花椒、青葱、粟粉、饭。\n猪肉碎和蒜、姜、豆瓣酱一起炒。加水和切块的豆腐，焖 5 分钟，用粟粉勾芡。',
'Steamed fish and rice':'鱼片、姜、青葱、酱油、油、饭。\n鱼放在姜片上蒸 8 至 10 分钟。倒掉汁水，撒上青葱，淋热油和酱油。',
'Sesame oil chicken':'鸡腿肉、姜、麻油、酱油、绍兴酒、饭。\n用麻油把大量姜片煎到香脆，放入鸡肉煎到上色，加酱油和酒焖到熟透。',
'Lotus root pork rib soup':'排骨、莲藕、花生、红枣、盐、饭。\n排骨先汆烫，再把所有材料小火煮 2 小时，加盐调味。',
'Kai lan in oyster sauce':'芥兰、蒜、蚝油、油、饭。\n芥兰汆烫。爆香蒜，加蚝油和少许水，淋在菜上。',
'Instant noodles with egg':'快熟面、1 个鸡蛋、青菜。\n面煮好，最后一分钟打入鸡蛋，加青菜和调味料。',
'Black bean tofu':'板豆腐、豆豉、姜、酱油、糖、粟粉、饭。\n豆腐先煎过。姜和冲洗过的豆豉炒香，加酱汁和少许水，放入豆腐拌匀后勾芡。',
'Sambal tempeh rice':'天贝、辣椒、小葱头、蒜、酱油、糖、饭。\n天贝炸到香脆。辣椒、小葱头和蒜搅碎后炒香，调味，再和天贝拌匀。',
'Sambal egg and rice':'4 个水煮蛋、辣椒、小葱头、峇拉煎、亚参、糖、饭。\n辣椒、小葱头和峇拉煎搅碎，炒到颜色变深。加亚参和糖，再裹在切半的蛋上。',
'Sayur lodeh and rice':'包菜、长豆、红萝卜、豆卜、椰浆、虾米、辣椒、小葱头、黄姜、饭。\n香料酱和虾米炒香，加椰浆和一些水，放入蔬菜煮到软。',
'Ayam masak merah':'鸡肉、番茄膏、辣椒、洋葱、蒜、姜、香茅、糖、饭。\n香料酱炒香，放入鸡肉煎到上色，加番茄膏焖到浓稠。',
'Upma':'粗麦粉、洋葱、咖喱叶、芥菜籽、青辣椒、腰果、油。\n粗麦粉先炒香备用。其余材料炒香，加 2 份热水，再拌入粗麦粉煮到浓稠。',
'Dal and rice':'红扁豆、洋葱、番茄、蒜、孜然、黄姜、辣椒、油、饭。\n扁豆加黄姜煮到软。其余材料炒香后拌进去。',
'Chickpea curry, rice':'罐头鹰嘴豆、洋葱、蒜、番茄、椰浆、咖喱粉、饭。\n洋葱和蒜炒软，加咖喱粉和番茄，再和鹰嘴豆、椰浆一起焖 15 分钟。',
'Egg curry and rice':'4 个水煮蛋、洋葱、番茄、蒜、姜、咖喱粉、饭。\n洋葱、蒜和姜炒软，加咖喱粉和番茄，加少许水焖煮，再放入鸡蛋。',
'Vegetable pulao':'印度香米、杂菜、洋葱、孜然籽、月桂叶、油。\n洋葱和香料炒香，加入米和蔬菜，再加 1.5 倍的水煮到松软。',
'Chicken curry and rice':'鸡肉、马铃薯、洋葱、蒜、姜、咖喱粉、椰浆、饭。\n洋葱、蒜、姜和咖喱粉炒香，鸡肉煎到上色，再和马铃薯、椰浆一起焖到软。',
'Chap chye, rice':'包菜、香菇、黑木耳、腐竹、冬粉、红萝卜、豆酱、姜、饭。\n姜和豆酱炒香，加入蔬菜和泡香菇的水，焖到软。快好时加入冬粉和腐竹。',
'Oyakodon':'鸡腿肉、洋葱、2 个鸡蛋、日式高汤、酱油、味醂、饭。\n鸡肉和洋葱在酱汁里煮到熟透。倒入蛋液，盖上盖子到刚凝固，铺在饭上。',
'Miso soup, rice, egg':'日式高汤、味噌、豆腐、青葱、鸡蛋、饭。\n高汤和豆腐加热，离火后拌入味噌。配饭和煎蛋一起吃。',
'Cold tofu rice bowl':'嫩豆腐、黄瓜、紫菜、酱油、麻油、芝麻、饭。\n热饭上铺豆腐、黄瓜和紫菜，再调味。',
'Shiitake udon':'乌冬面、干香菇、昆布、酱油、菠菜、姜。\n香菇和昆布泡 30 分钟，再小火煮成不含鱼的高汤。调味后加入乌冬面和菠菜。',
'Chicken teriyaki don':'鸡腿肉、酱油、味醂、糖、芝麻、饭。\n鸡皮朝下煎到香脆，再把酱油、味醂和糖在锅里收到发亮。',
'Tamagoyaki and rice':'3 个鸡蛋、酱油、味醂、糖、饭。\n蛋加调味料打散。分次倒入薄薄一层，每层卷起来，最后切块。',
'Kimchi fried rice':'冷饭、切碎的泡菜、鸡蛋、酱油、麻油。\n泡菜炒到颜色变深，加入冷饭并调味。上面放一个煎蛋。',
'Vegetable japchae':'韩式粉丝、菠菜、红萝卜、菇类、酱油、糖、麻油。\n粉丝煮熟，蔬菜分开炒，再全部和酱汁拌匀。',
'Bulgogi rice':'牛肉薄片、酱油、糖、蒜、麻油、梨、洋葱、饭。\n牛肉腌 30 分钟，再和洋葱一起大火快炒。',
'Korean steamed egg':'3 个鸡蛋、水、虾酱或盐、青葱。\n蛋加等量的水和调味料打散。倒入小锅，盖着小火煮到膨起凝固。',
'Thai omelette rice':'2 个鸡蛋、鱼露、油、饭。\n蛋加鱼露打到起泡。用热油炸到膨起金黄，铺在饭上。',
'Tofu basil rice':'板豆腐、蒜、辣椒、九层塔、酱油、糖、饭。\n豆腐捏碎，炒到金黄。加蒜、辣椒和酱汁，再拌入九层塔。',
'Thai green curry':'鸡肉、青咖喱酱、椰浆、茄子、九层塔、鱼露、糖、饭。\n咖喱酱用少许椰浆炒香，加入鸡肉和剩下的椰浆，和茄子一起焖煮，再调味并加九层塔。',
'Lemongrass tofu rice':'板豆腐、香茅、蒜、辣椒、酱油、糖、饭。\n豆腐用其余材料腌 15 分钟，煎到上色，铺在饭上。',
'Tofu rice paper rolls':'米纸、板豆腐、红萝卜、黄瓜、生菜、薄荷、花生酱、酱油、青柠。\n豆腐先煎过，所有材料切条。用泡软的米纸卷起来，蘸用酱油和青柠汁调稀的花生酱。',
'Pancakes':'面粉、牛奶、1 个鸡蛋、泡打粉、糖、牛油。\n搅拌到刚混合。用牛油一勺一勺地煎，起泡就翻面。',
'Avocado toast':'面包、熟牛油果、柠檬、盐、胡椒粉。\n面包烤香。牛油果加柠檬汁和盐压成泥，厚厚地抹上去。',
'Oatmeal with fruit':'燕麦片、牛奶或水、香蕉或莓果、蜂蜜。\n燕麦片煮约 5 分钟，再放上水果和蜂蜜。',
'Yogurt and granola':'酸奶、麦片、水果。\n一层一层叠好就可以吃。',
'Ham and cheese toastie':'面包、火腿、芝士、牛油。\n面包外面抹牛油，夹好馅料，两面煎到芝士融化。',
'Aglio olio':'意大利面、4 瓣蒜、橄榄油、辣椒碎、欧芹。\n面煮好。蒜和辣椒用油小火加热，再和面、少许煮面水拌匀。',
'Tomato pasta':'意大利面、罐头番茄、蒜、橄榄油、罗勒。\n蒜用油炒软，番茄煮 15 分钟，再和面拌匀。',
'French toast':'面包、2 个鸡蛋、牛奶、牛油、蜂蜜。\n面包浸在蛋液和牛奶里，再用牛油煎到金黄熟透。',
'Grilled cheese sandwich':'面包、芝士、牛油。\n面包外面抹牛油，夹好芝士，两面煎到芝士融化。',
'Tomato mozzarella sandwich':'面包、马苏里拉芝士、番茄、罗勒、橄榄油。\n一层一层叠好并调味。喜欢的话可以烤一下。',
'Mushroom soup and bread':'蘑菇、洋葱、牛油、面粉、牛奶、高汤、面包。\n洋葱和蘑菇用牛油炒软，拌入面粉，再加高汤和牛奶。煮到浓稠后搅打成泥。',
'Spaghetti bolognese':'意大利面、牛肉碎、洋葱、蒜、红萝卜、罐头番茄、橄榄油。\n洋葱、蒜和红萝卜炒软，牛肉碎炒到上色，加番茄焖 30 分钟，再和面拌匀。',
'Mac and cheese':'通心粉、牛油、面粉、牛奶、车打芝士。\n用牛油、面粉和牛奶煮成酱，放入芝士融化，再拌入煮好的通心粉。',
'Baked potato and beans':'马铃薯、罐头焗豆、牛油、芝士。\n马铃薯用 200°C 烤约一小时，切开，放上牛油、热焗豆和芝士。',
'Scrambled eggs on toast':'3 个鸡蛋、牛油、面包、盐。\n蛋用牛油小火轻轻炒到刚凝固，铺在烤面包上。',
'Peanut butter banana toast':'面包、花生酱、香蕉。\n面包烤香，抹上花生酱，再放香蕉片。',
'Chickpea salad wrap':'罐头鹰嘴豆、红洋葱、黄瓜、番茄、柠檬、橄榄油、墨西哥薄饼。\n鹰嘴豆大致压碎，和切碎的蔬菜、柠檬汁、橄榄油拌匀，用薄饼卷起来。',
'Boiled eggs and fruit':'2 个鸡蛋、自选水果。\n蛋煮 7 至 9 分钟，泡冷水降温，配水果一起吃。',
'Fruit and yogurt bowl':'原味酸奶、香蕉、莓果或芒果、蜂蜜。\n酸奶上放切好的水果和少许蜂蜜。',
'Overnight oats':'燕麦片、豆奶、奇亚籽、水果。\n燕麦片、豆奶和奇亚籽拌匀，放冰箱过夜，吃时放上水果。',
'Mi goreng with egg':'印尼快熟炒面、1 个鸡蛋。\n面煮好沥干，拌入调味包，上面放一个煎蛋。',
'Three-cup chicken':'鸡腿肉、麻油、酱油、米酒、蒜、姜、九层塔、饭。\n姜和蒜用麻油炒香，鸡肉煎到上色，加酱油和米酒，收到黏稠。最后拌入九层塔。',
'Macaroni soup with ham':'通心粉、火腿、1 个鸡蛋、鸡汤。\n通心粉煮好，放进热鸡汤，配火腿片和煎蛋。',
'Shakshuka':'4 个鸡蛋、罐头番茄、洋葱、红甜椒、蒜、孜然、红椒粉、面包。\n洋葱和甜椒炒软，加香料和番茄煮到浓稠。打入鸡蛋，盖上盖子到凝固，配面包吃。',
'Lentil soup':'红扁豆、洋葱、红萝卜、孜然、柠檬、橄榄油。\n洋葱和红萝卜炒软，加扁豆、孜然和水，煮 25 分钟，搅打成泥，最后加柠檬汁。',
'Bean quesadilla':'墨西哥薄饼、罐头黑豆、芝士、洋葱、孜然。\n黑豆和洋葱、孜然一起压碎，和芝士一起铺在薄饼上，对折，两面煎到香脆。'},

// id: [label, words people type]. Longer words are matched first, so 牛奶 is dairy and not beef.
R:{co:['不吃椰子','椰浆,椰奶,椰子,椰'],so:['不吃黄豆','豆浆,酱油,黄豆,大豆,豆腐,豆干,天贝'],nu:['不吃坚果','花生酱,花生,坚果,腰果,杏仁,核桃,榛子,开心果'],
halal:['清真','清真,回教徒,回教,穆斯林'],vegan:['纯素','纯素,全素,严格素'],bud:['佛教素食','佛教素食,佛教素,佛素,佛教徒,吃斋,斋'],veg:['素食','蛋奶素,奶蛋素,奶素,蛋素,素食,吃素,素'],
pesc:['鱼素','鱼素,海鲜素'],kosher:['犹太洁食','犹太洁食,洁食'],red:['不吃红肉','红肉'],meat:['不吃肉','肉类,肉'],sea:['不吃海鲜','海鲜,海产'],
sh:['不吃虾蟹贝类','甲壳类,贝壳类,贝类,龙虾,螃蟹,扇贝,牡蛎,鱿鱼,苏东,章鱼,墨鱼,虾,蟹,蛤,蚶,蚝'],fi:['不吃鱼','三文鱼,金枪鱼,鲔鱼,江鱼仔,鱼'],
pk:['不吃猪肉','猪肉,猪油,培根,火腿,猪'],bf:['不吃牛肉','牛肉,牛排,牛'],ck:['不吃鸡肉','鸡肉,鸡'],poultry:['不吃家禽','家禽,禽类'],mt:['不吃羊肉','羊肉,羊'],du:['不吃鸭肉','鸭肉,鸭'],
eg:['不吃蛋','鸡蛋,蛋'],da:['不吃奶制品','乳糖不耐,奶制品,乳制品,牛奶,乳糖,芝士,奶酪,奶油,黄油,牛油,酸奶,奶'],gl:['不吃麸质','麸质,面筋,小麦,面粉'],
se:['不吃芝麻','芝麻,麻油'],mu:['不吃菇类','蘑菇,香菇,菇类,菇'],to:['不吃番茄','番茄,西红柿'],al:['不含酒精','酒精,酒'],
ga:['不吃葱蒜','五辛,葱蒜,青葱,蒜头,洋葱,韭菜,蒜,葱'],sp:['不吃辣','辣椒,辣']},
// Small words around a restriction ("我不能吃…", "对…过敏") that carry no meaning of their own
FILL:'不耐受,不耐,耐受,不可以吃,不能吃,不可以,不能,不吃,不喝,不要,不含,不加,不放,不用,不想,不,没有,只吃,只能,只,我们,我,你,他,她,对,会,有,无,过敏,敏感,忌口,忌,戒,的,也,都,是,及,与,或者,或,但是,但,食物,食品,东西,制品,类,请,勿,别,少,免,去掉,任何,其他,以及,还有,跟,一点,一些,很,非常,严重,轻微,吃,喝,能,可以,要,了,含',

T:{
// top menu and welcome
'Decide':'决定','My dishes':'我的菜','Past meals':'吃过的','About':'关于','Saved on this device':'已保存在这部手机','Not saved: storage is blocked':'无法保存：存储被阻止',
"Can't decide what to eat?":'不知道吃什么？','Start':'开始',
// first page
'What do you want to eat?':'想吃什么？','Where do you want to eat?':'想去哪里吃？','Decide for me':'帮我决定','Skips the wheel and picks a dish using your answers from last time':'不转转盘，按你上次的回答直接选一道菜',
'Which meal is it?':'哪一餐？','Breakfast':'早餐','Lunch':'午餐','Dinner':'晚餐','breakfast':'早餐','lunch':'午餐','dinner':'晚餐','What to decide first?':'先决定什么？','The food':'吃什么','The place':'去哪里',
"Who's choosing?":'谁来选？','Just me':'只有我','Pass this phone around.':'大家轮流用这部手机。','How many people?':'多少人？','Fewer people':'减少人数','More people':'增加人数',
'Use separate phones instead':'改用各自的手机','Did':'','deliver?':'有送外卖吗？','Yes':'有','No':'没有','Skip':'跳过','Skip this question':'跳过这个问题',
// about you
'About you':'关于你','Tell us about you':'说说你自己',"What's your name?":'你叫什么名字？','What dietary restrictions do you have?':'你有什么饮食禁忌？',
'Type your own or tap below. Leave blank if none.':'可以自己输入，或点下面的选项。没有就留空。','For example: halal, allergic to prawns, no mushrooms':'例如：清真、对虾过敏、不吃菇类',
'Common restrictions':'常见禁忌','Also from your text:':'你还写了：','Next':'下一步','Back':'返回','Start over':'重新开始',
'Vegetarian leaves out meat and seafood. Eggs, dairy, garlic and onion stay in.':'素食不含肉和海鲜，但保留蛋、奶、蒜和葱。',
'Vegan leaves out meat, seafood, eggs and dairy. If you also avoid garlic and onion, choose Buddhist vegetarian with No egg and No dairy instead.':'纯素不含肉、海鲜、蛋和奶。如果你也不吃葱蒜，请改选“佛教素食”，再加“不吃蛋”和“不吃奶制品”。',
'Buddhist vegetarian leaves out meat, seafood, garlic, onion, leek, chives and alcohol. If you also avoid eggs or dairy, choose No egg or No dairy too.':'佛教素食不含肉、海鲜、蒜、葱、韭菜和酒。如果你也不吃蛋或奶，请再选“不吃蛋”或“不吃奶制品”。',
'Together, these leave out meat, seafood, eggs, dairy, garlic, onion, leek, chives and alcohol.':'这样就不含肉、海鲜、蛋、奶、蒜、葱、韭菜和酒。',
// mood
'What are you in the mood for?':'今天想吃哪一类？','Home-cooked or outside food?':'自己煮还是外食？','Cook it':'自己煮','Outside food':'外食',"What's the most you'd spend?":'最多花多少钱？','Any price':'不限',
'Which cuisines? Pick one or more.':'哪种菜系？可选多个。','Any cuisine':'任何菜系','Chinese':'中餐','Malay':'马来餐','Indian':'印度餐','Peranakan':'娘惹餐','Japanese':'日本餐','Korean':'韩国餐','Thai':'泰国餐','Vietnamese':'越南餐','Western':'西餐','Indonesian':'印尼餐','Taiwanese':'台湾餐','Hong Kong':'港式餐','Middle Eastern':'中东餐','Mexican':'墨西哥餐',
'Variety':'换换口味','Skip what I ate in the last 3 days':'不选我最近 3 天吃过的','Go to the wheel':'去转盘',
'Nothing fits yet. Try a higher budget, another cuisine, or switch between cooking and outside food.':'暂时没有合适的菜。试试提高预算、换菜系，或在“自己煮”和“外食”之间切换。',
'Nothing here fits yet. Try a higher budget or another cuisine, or choose another eatery.':'这家店暂时没有合适的菜。试试提高预算、换菜系，或换一家店。','Choose another eatery':'换一家店',
// wheel
'Spin the wheel':'转转盘','Spin':'转','Change cuisine':'换菜系','How about this?':'这个怎么样？','One dish left':'只剩一道菜',"I'll have this":'就吃这个','No, spin again':'不要，再转','No, not this':'不要这个','Something else':'换一个',
'Based on your last answers.':'按你上次的回答选的。','Ask the stall, as recipes vary:':'各家做法不同，请先问摊主：','Check your ingredients:':'请检查食材：',
'Want to consider another cuisine?':'要不要换个菜系？',"That's every dish that fits":'合适的菜都看过了','Pick one for a fresh wheel.':'选一个，换新的转盘。','You turned down everything on that wheel. Pick a cuisine for a fresh one.':'转盘上的菜你都不要。选一个菜系，换新的转盘。',
'You can bring back the ones you turned down, or change your budget and other choices.':'你可以把刚才不要的菜放回来，或更改预算等选择。','Surprise me':'给我惊喜','Bring back turned-down dishes':'把不要的菜放回来','Change my choices':'更改我的选择','Change my answers':'更改我的回答',
// getting it
'How will you get it?':'怎么吃到？','How will everyone get it?':'大家怎么吃到？','How do you want to eat?':'想怎么吃？','Dabao':'打包','Order in':'叫外卖','Usually not available to take away.':'通常不能打包。','Usually not available for delivery.':'通常没有外卖。',
"Skip, I'll sort it out myself":'跳过，我自己解决',"Skip, I'll decide myself":'跳过，我自己决定','Where are you?':'你在哪里？','Your postal code':'你的邮区编号','Find places':'找店','Looking it up…':'查找中…',
"That postal code wasn't found. Check it and try again.":'找不到这个邮区编号。请检查后再试。','The list of places is still loading. Try again in a moment.':'店家资料还在加载，请稍后再试。',
'Places near you':'你附近的店','Places that can deliver to you':'可以送到你那里的店','Order in from nearby':'向附近的店叫外卖','One place for everyone':'大家都能吃的店','Nothing found nearby':'附近找不到',"The list of places isn't ready yet":'店家资料还没准备好',"The list of places hasn't been downloaded yet. On GitHub, run the Update eatery data action once, then reload this page.":'店家资料还没下载。请在 GitHub 上运行一次“Update eatery data”，然后重新打开这一页。','The eatery data hasn\'t been downloaded yet. On GitHub, run the "Update eatery data" action once, then reload this page.':'店家资料还没下载。请在 GitHub 上运行一次“Update eatery data”，然后重新打开这一页。',
'Get it here':'在这家打包','Order from here':'向这家叫外卖','Eat from here':'选这家','Not this one':'不要这家','Show the next closest':'看下一批最近的','Start again from the closest':'从最近的重新看','Order in from these places instead':'改向这些店叫外卖','Show places 1 to 4 km away':'看 1 至 4 公里外的店','Dabao instead':'改为打包',
'Delivers':'有外卖','Delivered to you before':'以前给你送过外卖','Likely has a stall for this.':'很可能有卖这道菜的摊位。','May have a stall for this.':'可能有卖这道菜的摊位。','A vegetarian eatery.':'素食店。',
'Closed now':'现在休息','Open 24 hours':'24 小时营业','Closed today':'今天休息',
// result
'Walking directions':'步行路线','Done':'完成','Recipe':'食谱','Spinning…':'转动中…','Usually not available for this dish.':'这道菜通常没有这个选项。','Choose this place':'选这家','Order now':'马上叫外卖','Find a recipe':'上网找食谱','The stall is closed or sold out':'摊位休息或卖完了','Stall closed or sold out?':'摊位休息或卖完了？','Pick another dish here':'在这家店选另一道菜','See the next closest places.':'看下一批最近的店。','Nothing else here fits your choices.':'这家店没有其他合适的菜。',
"Tapping one copies the place's name, ready to paste into its search.":'点一下会复制店名，方便你贴到应用里搜索。',"Tapping one copies the place's name, ready to paste into its search. Meal decider may earn a small fee if you order through this link.":'点一下会复制店名，方便你贴到应用里搜索。你通过这个链接下单，Meal decider 可能会获得小额佣金。',"Here's what everyone is having":'大家吃的是这些','Find one place for everyone':'找一家大家都能吃的店','Change':'更改','Copy the list':'复制清单','List copied.':'清单已复制。',"Copying isn't allowed here. Select the text instead.":'这里不能复制，请直接选取文字。',
"If someone's stall is closed or sold out, tap Change under their name to pick another dish from this place.":'如果有人的摊位休息或卖完了，点他名字下面的“更改”，在这家店另选一道菜。',
'Nothing here fits your restrictions':'这家店没有适合你的菜','Change my restrictions':'更改我的禁忌','The list will only show places that have something for everyone who has answered so far. Anyone who already chose a dish will choose again at the new place.':'清单只会显示每个已回答的人都有东西吃的店。已经选好菜的人要在新的店重新选。',
// rooms
'Choose on your own phones':'用各自的手机选','One person starts a room. Everyone else joins with the code.':'一个人开房间，其他人用代码加入。','Your name':'你的名字','Start a room':'开房间','Or join with a room code':'或输入房间代码加入','Join the room':'加入房间',
'Names and picks go only to phones in the room. Whoever starts it must keep this page open. More in About.':'名字和选择只会传到房间里的手机。开房间的人要一直开着这一页。详情见“关于”。','Opening the room…':'正在开房间…','Joining the room…':'正在加入…','Type the four-letter room code.':'请输入四个字母的房间代码。',
"Couldn't connect. Check that both phones are online. It works best when everyone is on the same Wi-Fi.":'无法连接。请确认两部手机都能上网。大家连同一个 Wi-Fi 时最顺。',"There's no open room with that code. Check the code, and that the host still has the room open.":'没有这个代码的房间。请检查代码，并确认开房间的人还开着。',
'The room was closed, or the connection dropped.':'房间已关闭，或连接断了。','The room has closed, so your choice was not sent.':'房间已关闭，你的选择没有送出。',"Your choice couldn't be sent. Try again.":'你的选择送不出去，请再试。','Others join with the code':'其他人输入代码','under “Use separate phones instead”, or with your link.':'（在“改用各自的手机”里），或用你的链接加入。',
'Share the link':'分享链接','Link copied.':'链接已复制。','Still choosing…':'还在选…','Choose my dish':'选我的菜','Change my dish':'更改我的菜','Show the result':'看结果','The result appears here when the host finishes.':'开房间的人完成后，结果会显示在这里。','Keep this page open while people are choosing.':'大家选的时候，请一直开着这一页。','Leave the room':'离开房间','Close the room':'关闭房间',
// my dishes and past meals
"Add your own favourites and they'll join the wheel.":'加入你自己喜欢的菜，它们就会出现在转盘上。','Add a dish':'加一道菜','Edit dish':'修改这道菜','dishes of your own':'道自己的菜','dish of your own':'道自己的菜','Edit':'修改','Remove':'删除',
"What's the dish?":'这道菜叫什么？','Which meals is it good for?':'适合哪一餐？','Home-cooked or outside food?':'自己煮还是外食？','Choose both if you sometimes cook it and sometimes buy it.':'如果有时自己煮、有时买，就两个都选。','Which cuisine is it?':'是哪种菜系？',"What's in it?":'里面有什么？',
'Tick everything that applies. This is how the app respects dietary restrictions.':'有的都请勾选。应用就是靠这个来照顾饮食禁忌。','None of these':'都没有','Price per person ($)':'每人价钱（$）','Favourite place or stall':'喜欢的店或摊位','Ingredients and steps':'材料和做法','Save dish':'保存','Cancel':'取消','Give the dish a name.':'请给这道菜取个名字。',
'Saved.':'已保存。',"Saved. Fill in what's in it so it can show for people with dietary restrictions.":'已保存。请填写里面有什么，有饮食禁忌的人才看得到它。','Removed.':'已删除。',
'Pork':'猪肉','Beef':'牛肉','Chicken':'鸡肉','Mutton or lamb':'羊肉','Duck':'鸭肉','Fish':'鱼','Shellfish':'虾蟹贝类','Egg':'蛋','Dairy':'奶制品','Gluten':'麸质','Nuts':'坚果','Soy':'黄豆','Sesame':'芝麻','Mushroom':'菇类','Coconut':'椰子','Tomato':'番茄','Alcohol':'酒精','Chilli':'辣椒','Garlic or onion':'葱蒜','Other':'其他',
'Meals you settle on show up here.':'你决定好的餐会显示在这里。','meals so far':'餐','meal so far':'餐','Remove this meal':'删除这一餐','Removed from past meals.':'已从“吃过的”删除。',
// about
'Meal decider picks a dish that fits your diet and budget, then finds places near you that probably sell it.':'Meal decider 按你的饮食禁忌和预算选一道菜，再找出附近可能有卖的店。','Your privacy':'你的隐私','Everything you enter is saved only on this phone.':'你输入的内容只保存在这部手机里。',
"There's no account, and your postal code is never sent anywhere.":'不用开账户，邮区编号也不会传到任何地方。','In a room, names and picks go straight to the other phones. A free service, PeerJS, helps the phones find each other.':'在房间里，名字和选择直接传到其他手机。免费服务 PeerJS 帮手机互相找到对方。',
'The app counts visits and decisions through GoatCounter, without cookies. It never records what you chose, where you are, or who you are.':'应用通过 GoatCounter 统计访问和决定的次数，不使用 cookie。它不会记录你选了什么、你在哪里或你是谁。','The order button is a referral link: Meal decider may earn a small fee if you order through it.':'叫外卖的按钮是推荐链接：你通过它下单，Meal decider 可能会获得小额佣金。','The app will start learning again.':'应用会重新开始学习。','Delete everything saved here':'删除这里保存的一切','Everything saved on this device was deleted.':'这部手机上保存的内容已全部删除。','Where places come from':'店家资料从哪里来','Hawker centres and their closure dates: National Environment Agency.':'小贩中心和休息日期：国家环境局。','Postal codes: HDB, and OpenStreetMap for other addresses.':'邮区编号：建屋发展局；其他地址来自 OpenStreetMap。',
'Restaurants, food courts and coffee shops: OpenStreetMap.':'餐馆、食阁和咖啡店：OpenStreetMap。','Opening hours: OpenStreetMap, where someone has added them. They may differ on public holidays.':'营业时间：OpenStreetMap（有人填写的才有），公共假期可能不同。',
'“Delivers” means OpenStreetMap says so, or the place belongs to a chain that delivers across Singapore.':'“有外卖”表示 OpenStreetMap 这样注明，或这家店属于全岛送餐的连锁店。',"After you order in from a place the app isn't sure about, it asks once whether it delivered, and remembers on this phone.":'你向一家应用不确定的店叫外卖后，它会问一次有没有送，并记在这部手机里。',
'Nobody publishes menus, so the app guesses what each place sells. Some places may have closed or be missing.':'没有公开的菜单资料，所以应用只能推测每家店卖什么。有些店可能已经关门，或没有列出。','Check before you eat':'吃之前请确认','What a dish contains is an estimate. If you have an allergy or need halal-certified food, ask the stall.':'每道菜的成分只是估计。如果你有过敏，或需要清真认证的食物，请问摊主。',
'The list of places is available under the':'店家资料采用','as':'提供，文件：','.':'。','Open Database Licence':'开放数据库许可（ODbL）','Restaurants and food courts ©':'餐馆和食阁资料 ©','OpenStreetMap contributors':'OpenStreetMap 贡献者',', under the Open Database Licence. Hawker centres and HDB postal codes from':'，采用开放数据库许可（ODbL）。小贩中心和组屋邮区编号来自',', under the':'，采用','Singapore Open Data Licence':'新加坡开放数据许可','Sections':'栏目','Undo':'撤销','Meal decider is an independent project and isn\'t connected to or endorsed by any government agency.':'Meal decider 是独立项目，与任何政府机构无关，也没有获得其认可。',
'Hawker centre':'小贩中心','Coffee shop or food court':'咖啡店或食阁','Restaurant or food shop':'餐馆或食品店','Nearby':'附近'},

// h.d(name): a dish in Chinese. h.t(text): any phrase. h.time('10 pm'): 22:00
P:[
[/^((?:Breakfast|Lunch|Dinner)(?:, (?:Breakfast|Lunch|Dinner))*)\. (.+?)(\. Contents not filled in, so it's hidden when there are dietary restrictions)?$/,(m,h)=>m[1].split(', ').map(h.t).join('、')+'。'+h.t(m[2])+(m[3]?'。还没填写里面有什么，所以有饮食禁忌时不会显示':'')],
[/^(.+?)\. Your usual: (.+)\.$/,(m,h)=>`${h.t(m[1])}。常去的店：${m[2]}。`],
[/^(Cook it|Outside food|Cook it or outside food)(?:, about \$(\d+(?:\.\d+)?))?(\.)?$/,(m,h)=>(m[1]==='Cook it or outside food'?'自己煮或外食':h.t(m[1]))+(m[2]?`，约 $${m[2]}`:'')+(m[3]?'。':'')],
[/^Closer places you skipped \((\d+)\)$/,m=>`刚才跳过的较近的店（${m[1]}）`],
[/^Edit (.+)$/,(m,h)=>pad('修改',h.t(m[1]))],[/^(.+) removed\.$/,(m,h)=>pad('已删除',h.d(m[1]))+'。'],
[/^(\d+) (?:dish fits|dishes fit) your (breakfast|lunch|dinner)$/,(m,h)=>`${m[1]} 道菜适合你的${h.t(m[2])}`],
[/^(?:dish fits|dishes fit) your (breakfast|lunch|dinner)$/,(m,h)=>`道菜适合你的${h.t(m[1])}`],
[/^(\d+) (?:dish|dishes) to choose from$/,m=>`${m[1]} 道菜可选`],[/^(?:dish|dishes) to choose from$/,()=>'道菜可选'],
[/^(\d+) other (?:dish|dishes) to choose from\.$/,m=>`还有 ${m[1]} 道菜可选。`],
[/^(\d+) (?:dish|dishes) on the wheel(\. See them all)?$/,m=>`转盘上有 ${m[1]} 道菜${m[2]?'，点这里看全部':''}`],
[/^(\d+) (?:dish|dishes)$/,m=>`${m[1]} 道菜`],
[/^Group of (\d+)$/,m=>`${m[1]} 人一起`],[/^Groups can have (\d+) to (\d+) people\.$/,m=>`人数可以是 ${m[1]} 到 ${m[2]} 人。`],
[/^Person (\d+)$/,m=>`第 ${m[1]} 位`],[/^, (\d+) of (\d+)$/,m=>`（${m[1]}/${m[2]}）`],
[/^(Breakfast|Lunch|Dinner) is sorted$/,(m,h)=>`${h.t(m[1])}决定了`],[/^(Breakfast|Lunch|Dinner) for (\d+)$/,(m,h)=>`${h.t(m[1])}，${m[2]} 人`],
[/^(Breakfast|Lunch|Dinner), (.+)$/,(m,h)=>`${h.t(m[1])}，${m[2]}`],
[/^The app can't check dishes for “(.+)”, so please look out for it yourself\.$/,m=>`应用无法替你检查“${m[1].replace(/”, “/g,'”、“')}”，请自己留意。`],
[/^(\d+) of your own dishes (?:is|are) left out because you haven't said what's in (?:it|them)\. You can fill that in under My dishes\.$/,m=>`你自己的菜有 ${m[1]} 道没有显示，因为还没填写里面有什么。可以到“我的菜”填写。`],
[/^(.+) ×$/,(m,h)=>`${h.t(m[1])} ×`],[/^Remove (.+)$/,(m,h)=>pad('删除',h.t(m[1]))],[/^Change (.+)'s choice$/,(m,h)=>pad('更改',h.t(m[1]),'的选择')],
[/^Wheel with (\d+) dishes$/,m=>`转盘，共 ${m[1]} 道菜`],[/^Wheel with (.+)$/,(m,h)=>`转盘：${h.t(m[1])}`],
[/^More (.+)$/,(m,h)=>`更多${h.t(m[1])}`],
[/^Six digits, like (\d+)\. It stays on this phone\.$/,m=>`六位数字，例如 ${m[1]}。只留在这部手机里。`],[/^Type a (\d+)-digit postal code\.$/,m=>`请输入 ${m[1]} 位数的邮区编号。`],
[/^Places within a (\d+) km walk\.$/,m=>`步行 ${m[1]} 公里内的店。`],[/^Places (\d+) to (\d+) km away\.$/,m=>`${m[1]} 至 ${m[2]} 公里外的店。`],
[/^Show places (\d+) to (\d+) km away$/,m=>`看 ${m[1]} 至 ${m[2]} 公里外的店`],
[/^Where to dabao (.+)$/,(m,h)=>pad('哪里打包',h.d(m[1]))],[/^Order (.+) from$/,(m,h)=>pad('向哪家叫',h.d(m[1]))],
[/^Dabao from (.+)$/,m=>`打包：${m[1]}`],[/^Order from (.+)$/,m=>`叫外卖：${m[1]}`],
[/^(Most dishes first, then closest|Best bets first, then closest|Closest first), from (\d+)( \(an estimate, as that postal code isn't on the app's list\))?\. (All within 1 km\.|All 1 to 4 km away\.)( Check opening hours before you go\.)?( Places known to deliver come first\.)?$/,
 m=>`${m[1][0]==='M'?'先列最多人能吃的，再按距离':m[1][0]==='B'?'先列较有把握的，再按距离':'由近到远'}，从 ${m[2]} 算起${m[3]?'（这个邮区编号不在清单上，位置是估计的）':''}。${m[4][4]==='w'?'都在 1 公里内。':'都在 1 至 4 公里外。'}${m[5]?'去之前请先确认营业时间。':''}${m[6]?'确定有外卖的排在前面。':''}`],
[/^(Hawker centre|Coffee shop or food court|Restaurant or food shop)(?: · (\d+) food stalls)?(?: · (.+))?$/,(m,h)=>h.t(m[1])+(m[2]?` · ${m[2]} 个摊位`:'')+(m[3]?` · ${m[3]}`:'')],
[/^About (\d+) min walk$/,m=>`步行约 ${m[1]} 分钟`],[/^About (\d+) m away$/,m=>`约 ${m[1]} 米`],[/^About ([\d.]+) km away$/,m=>`约 ${m[1]} 公里`],
[/^Likely has (.+)\.$/,(m,h)=>pad('很可能有',h.d(m[1]))+'。'],[/^Serves (.+) food\.$/,(m,h)=>`卖${h.t(m[1])}。`],
[/^Has everyone's food: (.+?)\.?$/,(m,h)=>`大家的菜都有：${h.t(m[1])}。`],[/^Has (\d+) of (\d+): (.+?)\.?$/,(m,h)=>`${m[2]} 道里有 ${m[1]} 道：${h.t(m[3])}。`],
[/^Open until (.+)$/,(m,h)=>`营业至 ${h.time(m[1])}`],[/^, opens (.+)$/,(m,h)=>`，${h.time(m[1])} 开门`],
[/^for cleaning or repairs(?:, until (.+?))?, by NEA's schedule\.$/,m=>`（清洗或维修${m[1]?'，至 '+m[1]:''}，依国家环境局时间表）`],
[/^Closed for cleaning on (.+)\.$/,m=>`${m[1]} 休息清洗。`],[/^Closed for cleaning from (.+) to (.+)\.$/,m=>`${m[1]} 至 ${m[2]} 休息清洗。`],
[/^Find (.+) somewhere else$/,(m,h)=>pad('到别处找',h.d(m[1]))],[/^Other stalls at (.+) are probably open\.$/,m=>pad('',m[1],'的其他摊位应该有开。')],
[/^Dishes (.+) probably sells\.$/,m=>pad('',m[1],'可能有卖的菜。')],
[/^(.+) probably doesn't sell anything that fits(?:: (.+)| your restrictions)\. It's best to choose another eatery\.$/,(m,h)=>pad('',m[1],'可能没有适合你的菜')+`${m[2]?'（'+h.t(m[2])+'）':''}。最好换一家店。`],
[/^No places that probably sell (.+) turned up (within walking distance \(1 km\)|between 1 and 4 km away)\.$/,(m,h)=>`${m[2][0]==='w'?'步行距离（1 公里）内':'1 至 4 公里之间'}找不到${pad('可能有卖',h.d(m[1]),'的店')}。`],
[/^No places turned up (within walking distance \(1 km\)|between 1 and 4 km away)( that fit the dietary restrictions)?\.$/,m=>`${m[1][0]==='w'?'步行距离（1 公里）内':'1 至 4 公里之间'}找不到${m[2]?'符合饮食禁忌的':''}店。`],
[/^Room ([A-Z]{4})$/,m=>`房间 ${m[1]}`],[/^(Breakfast|Lunch|Dinner) · (\d+) (?:person|people) here, (\d+) chosen$/,(m,h)=>`${h.t(m[1])} · ${m[2]} 人在房间里，${m[3]} 人已选`],
[/^Tell them the code: (.+)$/,m=>`请告诉他们代码：${m[1]}`],[/^Join my Meal decider room (.+) to choose what to eat$/,m=>`加入我的 Meal decider 房间 ${m[1]}，一起选吃什么`],
[/^Noted\. It will show first next time\.$/,()=>'记下了。下次会排在前面。'],[/^Noted\. It won't show for Order in\.$/,()=>'记下了。叫外卖时不会再显示。'],
[/^Updated monthly(?:, last on (.+))?\.$/,(m,h)=>`每月更新${m[1]?'，上次是 '+h.date(m[1]):''}。`],[/^\. Downloaded (.+)\.$/,(m,h)=>`。下载日期：${h.date(m[1])}。`],
[/^(.+?): (.+)$/,(m,h)=>{const a=h.t(m[1]),b=h.t(m[2]);return a===m[1]&&b===m[2]?undefined:`${a}：${b}`}],
[/^(.+) from (.+)$/,(m,h)=>{const d=h.d(m[1]);return d===m[1]?undefined:`${d}（${m[2]}）`}]
]}})();
