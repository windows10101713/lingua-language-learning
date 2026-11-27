const languages = [
  {
    id: "ko", name: "한국어", native: "한국어", flag: "🇰🇷", course: "한글 첫걸음",
    words: [
      { word: "안녕하세요", meaning: "Hello (polite)", pronunciation: "annyeonghaseyo", example: "안녕하세요, 만나서 반가워요.", exampleMeaning: "Hello, nice to meet you." },
      { word: "감사합니다", meaning: "Thank you (polite)", pronunciation: "gamsahamnida", example: "도와주셔서 감사합니다.", exampleMeaning: "Thank you for helping me." },
      { word: "물", meaning: "Water", pronunciation: "mul", example: "물 한 잔 주세요.", exampleMeaning: "A glass of water, please." },
      { word: "친구", meaning: "Friend", pronunciation: "chingu", example: "제 친구예요.", exampleMeaning: "This is my friend." },
      { word: "좋아요", meaning: "Good", pronunciation: "joayo", example: "이 커피 좋아요.", exampleMeaning: "This coffee is good." },
    ],
    phrases: [
      { word: "이거 얼마예요?", meaning: "How much is this?", pronunciation: "igeo eolmayeyo?", example: "가게에서 가격을 물어볼 때", exampleMeaning: "Ask this at a shop." },
      { word: "천천히 말씀해 주세요.", meaning: "Please speak slowly.", pronunciation: "cheoncheonhi malsseumhae juseyo.", example: "대화가 조금 빠르게 느껴질 때", exampleMeaning: "Use this when the conversation feels too fast." },
      { word: "화장실이 어디예요?", meaning: "Where is the restroom?", pronunciation: "hwajangsiri eodiyeyo?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
  {
    id: "en", name: "영어", native: "English", flag: "🇺🇸", course: "Everyday English",
    words: [
      { word: "hello", meaning: "안녕하세요", pronunciation: "헬로", example: "Hello, how are you?", exampleMeaning: "안녕하세요, 어떻게 지내세요?" },
      { word: "thank you", meaning: "고마워요", pronunciation: "땡큐", example: "Thank you for your help.", exampleMeaning: "도와주셔서 고마워요." },
      { word: "water", meaning: "물", pronunciation: "워터", example: "Can I have some water?", exampleMeaning: "물 좀 마실 수 있을까요?" },
      { word: "friend", meaning: "친구", pronunciation: "프렌드", example: "She is my friend.", exampleMeaning: "그녀는 제 친구예요." },
      { word: "good", meaning: "좋은", pronunciation: "굿", example: "This coffee is good.", exampleMeaning: "이 커피는 좋아요." },
    ],
    phrases: [
      { word: "Could you help me?", meaning: "저를 도와주시겠어요?", pronunciation: "쿠드 유 헬프 미?", example: "정중하게 도움을 요청할 때", exampleMeaning: "A polite way to ask for help." },
      { word: "I'd like a coffee, please.", meaning: "커피 한 잔 주세요.", pronunciation: "아이드 라이크 어 커피, 플리즈.", example: "카페에서 주문할 때", exampleMeaning: "Order this at a café." },
      { word: "How do I get to the station?", meaning: "역에 어떻게 가나요?", pronunciation: "하우 두 아이 겟 투 더 스테이션?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
  {
    id: "de", name: "독일어", native: "Deutsch", flag: "🇩🇪", course: "Deutsch für den Alltag",
    words: [
      { word: "Hallo", meaning: "안녕하세요", pronunciation: "할로", example: "Hallo, wie geht's?", exampleMeaning: "안녕하세요, 어떻게 지내세요?" },
      { word: "Danke", meaning: "고마워요", pronunciation: "당케", example: "Danke für deine Hilfe.", exampleMeaning: "도와줘서 고마워요." },
      { word: "Wasser", meaning: "물", pronunciation: "바서", example: "Ein Glas Wasser, bitte.", exampleMeaning: "물 한 잔 주세요." },
      { word: "Freund", meaning: "친구 (남성)", pronunciation: "프로인트", example: "Er ist mein Freund.", exampleMeaning: "그는 제 친구예요." },
      { word: "gut", meaning: "좋은", pronunciation: "구트", example: "Der Kaffee ist gut.", exampleMeaning: "커피가 좋아요." },
    ],
    phrases: [
      { word: "Sprechen Sie bitte langsamer.", meaning: "천천히 말씀해 주세요.", pronunciation: "슈프레헨 지 비테 랑자머.", example: "대화가 빠르게 느껴질 때", exampleMeaning: "Use this when the conversation feels too fast." },
      { word: "Wie viel kostet das?", meaning: "이거 얼마예요?", pronunciation: "비 필 코스텟 다스?", example: "가게에서 가격을 물어볼 때", exampleMeaning: "Ask this at a shop." },
      { word: "Wo ist der Bahnhof?", meaning: "역이 어디예요?", pronunciation: "보 이스트 데어 반호프?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
  {
    id: "ja", name: "일본어", native: "日本語", flag: "🇯🇵", course: "はじめての日本語",
    words: [
      { word: "こんにちは", meaning: "안녕하세요", pronunciation: "곤니치와", example: "こんにちは、お元気ですか。", exampleMeaning: "안녕하세요, 잘 지내세요?" },
      { word: "ありがとう", meaning: "고마워요", pronunciation: "아리가토", example: "手伝ってくれてありがとう。", exampleMeaning: "도와줘서 고마워요." },
      { word: "水", meaning: "물", pronunciation: "みず · 미즈", example: "水をください。", exampleMeaning: "물 주세요." },
      { word: "友達", meaning: "친구", pronunciation: "ともだち · 도모다치", example: "私の友達です。", exampleMeaning: "제 친구예요." },
      { word: "いい", meaning: "좋은", pronunciation: "いい · 이이", example: "このコーヒーはいいです。", exampleMeaning: "이 커피는 좋아요." },
    ],
    phrases: [
      { word: "これはいくらですか。", meaning: "이거 얼마예요?", pronunciation: "고레와 이쿠라데스카?", example: "가게에서 가격을 물어볼 때", exampleMeaning: "Ask this at a shop." },
      { word: "ゆっくり話してください。", meaning: "천천히 말씀해 주세요.", pronunciation: "윳쿠리 하나시테 쿠다사이.", example: "대화가 빠르게 느껴질 때", exampleMeaning: "Use this when the conversation feels too fast." },
      { word: "駅はどこですか。", meaning: "역이 어디예요?", pronunciation: "에키와 도코데스카?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
  {
    id: "zh", name: "중국어", native: "中文", flag: "🇨🇳", course: "中文入门",
    words: [
      { word: "你好", meaning: "안녕하세요", pronunciation: "nǐ hǎo · 니 하오", example: "你好，很高兴认识你。", exampleMeaning: "안녕하세요, 만나서 반가워요." },
      { word: "谢谢", meaning: "고마워요", pronunciation: "xièxie · 셰셰", example: "谢谢你的帮助。", exampleMeaning: "도와주셔서 고마워요." },
      { word: "水", meaning: "물", pronunciation: "shuǐ · 쉐이", example: "请给我一杯水。", exampleMeaning: "물 한 잔 주세요." },
      { word: "朋友", meaning: "친구", pronunciation: "péngyou · 펑요우", example: "他是我的朋友。", exampleMeaning: "그는 제 친구예요." },
      { word: "好", meaning: "좋은", pronunciation: "hǎo · 하오", example: "这个咖啡很好。", exampleMeaning: "이 커피는 좋아요." },
    ],
    phrases: [
      { word: "这个多少钱？", meaning: "이거 얼마예요?", pronunciation: "zhège duōshao qián? · 쪄거 뚜어샤오 치엔?", example: "가게에서 가격을 물어볼 때", exampleMeaning: "Ask this at a shop." },
      { word: "请说慢一点。", meaning: "천천히 말씀해 주세요.", pronunciation: "qǐng shuō màn yìdiǎn · 칭 슈어 만 이디엔.", example: "대화가 빠르게 느껴질 때", exampleMeaning: "Use this when the conversation feels too fast." },
      { word: "车站在哪里？", meaning: "역이 어디예요?", pronunciation: "chēzhàn zài nǎlǐ? · 처잔 짜이 나리?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
  {
    id: "fr", name: "프랑스어", native: "Français", flag: "🇫🇷", course: "Le français au quotidien",
    words: [
      { word: "Bonjour", meaning: "안녕하세요", pronunciation: "봉주르", example: "Bonjour, comment allez-vous ?", exampleMeaning: "안녕하세요, 어떻게 지내세요?" },
      { word: "Merci", meaning: "고마워요", pronunciation: "메르시", example: "Merci beaucoup !", exampleMeaning: "정말 고마워요!" },
      { word: "eau", meaning: "물", pronunciation: "오", example: "Un verre d'eau, s'il vous plaît.", exampleMeaning: "물 한 잔 주세요." },
      { word: "ami / amie", meaning: "친구", pronunciation: "아미", example: "C'est mon amie.", exampleMeaning: "제 친구예요." },
      { word: "bon / bonne", meaning: "좋은", pronunciation: "봉 / 본", example: "Ce café est bon.", exampleMeaning: "이 커피는 좋아요." },
    ],
    phrases: [
      { word: "Combien ça coûte ?", meaning: "이거 얼마예요?", pronunciation: "콩비앙 사 쿠트?", example: "가게에서 가격을 물어볼 때", exampleMeaning: "Ask this at a shop." },
      { word: "Parlez plus lentement, s'il vous plaît.", meaning: "천천히 말씀해 주세요.", pronunciation: "팔레 플뤼 랑트망, 실 부 플레.", example: "대화가 빠르게 느껴질 때", exampleMeaning: "Use this when the conversation feels too fast." },
      { word: "Où est la gare ?", meaning: "역이 어디예요?", pronunciation: "우 에 라 가르?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
  {
    id: "es", name: "스페인어", native: "Español", flag: "🇪🇸", course: "Español para todos",
    words: [
      { word: "Hola", meaning: "안녕하세요", pronunciation: "올라", example: "Hola, ¿cómo estás?", exampleMeaning: "안녕하세요, 어떻게 지내세요?" },
      { word: "gracias", meaning: "고마워요", pronunciation: "그라시아스", example: "Gracias por tu ayuda.", exampleMeaning: "도와줘서 고마워요." },
      { word: "agua", meaning: "물", pronunciation: "아과", example: "Un vaso de agua, por favor.", exampleMeaning: "물 한 잔 주세요." },
      { word: "amigo / amiga", meaning: "친구", pronunciation: "아미고 / 아미가", example: "Ella es mi amiga.", exampleMeaning: "그녀는 제 친구예요." },
      { word: "bueno / buena", meaning: "좋은", pronunciation: "부에노 / 부에나", example: "Este café es bueno.", exampleMeaning: "이 커피는 좋아요." },
    ],
    phrases: [
      { word: "¿Cuánto cuesta esto?", meaning: "이거 얼마예요?", pronunciation: "꾸안또 꾸에스따 에스또?", example: "가게에서 가격을 물어볼 때", exampleMeaning: "Ask this at a shop." },
      { word: "¿Puede hablar más despacio?", meaning: "천천히 말씀해 주시겠어요?", pronunciation: "뿌에데 아블라르 마스 데스빠시오?", example: "대화가 빠르게 느껴질 때", exampleMeaning: "Use this when the conversation feels too fast." },
      { word: "¿Dónde está la estación?", meaning: "역이 어디예요?", pronunciation: "돈데 에스따 라 에스따시온?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
  {
    id: "pt", name: "포르투갈어", native: "Português", flag: "🇧🇷", course: "Português do dia a dia",
    words: [
      { word: "Olá", meaning: "안녕하세요", pronunciation: "올라", example: "Olá, prazer em conhecer você.", exampleMeaning: "안녕하세요, 만나서 반가워요." },
      { word: "obrigado / obrigada", meaning: "고마워요", pronunciation: "오브리가두 / 오브리가다", example: "Agradeço pela ajuda.", exampleMeaning: "도와주셔서 감사합니다." },
      { word: "água", meaning: "물", pronunciation: "아과", example: "Um copo de água, por favor.", exampleMeaning: "물 한 잔 주세요." },
      { word: "amigo / amiga", meaning: "친구", pronunciation: "아미구 / 아미가", example: "Ela é minha amiga.", exampleMeaning: "그녀는 제 친구예요." },
      { word: "bom / boa", meaning: "좋은", pronunciation: "봉 / 보아", example: "Este café é bom.", exampleMeaning: "이 커피는 좋아요." },
    ],
    phrases: [
      { word: "Você pode me ajudar?", meaning: "저를 도와주시겠어요?", pronunciation: "보세 뽀지 미 아쥬다르?", example: "정중하게 도움을 요청할 때", exampleMeaning: "A polite way to ask for help." },
      { word: "Eu gostaria de um café, por favor.", meaning: "커피 한 잔 주세요.", pronunciation: "에우 고스타리아 지 웅 카페, 뽀르 파보르.", example: "카페에서 주문할 때", exampleMeaning: "Order this at a café." },
      { word: "Como chego à estação?", meaning: "역에 어떻게 가나요?", pronunciation: "코무 셰구 아 에스타상?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
  {
    id: "it", name: "이탈리아어", native: "Italiano", flag: "🇮🇹", course: "Italiano ogni giorno",
    words: [
      { word: "Ciao", meaning: "안녕", pronunciation: "차오", example: "Ciao, piacere di conoscerti.", exampleMeaning: "안녕, 만나서 반가워." },
      { word: "grazie", meaning: "고마워요", pronunciation: "그라치에", example: "Grazie per il tuo aiuto.", exampleMeaning: "도와줘서 고마워요." },
      { word: "acqua", meaning: "물", pronunciation: "아콰", example: "Un bicchiere d'acqua, per favore.", exampleMeaning: "물 한 잔 주세요." },
      { word: "amico / amica", meaning: "친구", pronunciation: "아미코 / 아미카", example: "È una mia amica.", exampleMeaning: "그녀는 제 친구예요." },
      { word: "buono / buona", meaning: "좋은", pronunciation: "부오노 / 부오나", example: "Questo caffè è buono.", exampleMeaning: "이 커피는 좋아요." },
    ],
    phrases: [
      { word: "Puoi aiutarmi, per favore?", meaning: "저를 도와주시겠어요?", pronunciation: "푸오이 아이우타르미, 페르 파보레?", example: "정중하게 도움을 요청할 때", exampleMeaning: "A polite way to ask for help." },
      { word: "Vorrei un caffè, per favore.", meaning: "커피 한 잔 주세요.", pronunciation: "보레이 운 카페, 페르 파보레.", example: "카페에서 주문할 때", exampleMeaning: "Order this at a café." },
      { word: "Come arrivo alla stazione?", meaning: "역에 어떻게 가나요?", pronunciation: "코메 아리보 알라 스타치오네?", example: "길을 물어볼 때", exampleMeaning: "Ask this when you need directions." },
    ],
  },
];

const additionalLessons = {
  ko: [
    { id: "food", title: "음식과 카페", words: [["커피", "coffee", "keopi"], ["차", "tea", "cha"], ["빵", "bread", "ppang"], ["밥", "rice / a meal", "bap"]] },
    { id: "travel", title: "여행과 길찾기", words: [["역", "station", "yeok"], ["공항", "airport", "gonghang"], ["표", "ticket", "pyo"], ["호텔", "hotel", "hotel"]] },
    { id: "time", title: "날짜와 시간", words: [["오늘", "today", "oneul"], ["어제", "yesterday", "eoje"], ["내일", "tomorrow", "naeil"], ["지금", "now", "jigeum"]] },
  ],
  en: [
    { id: "food", title: "음식과 카페", words: [["coffee", "커피", "커피"], ["tea", "차", "티"], ["bread", "빵", "브레드"], ["rice", "쌀밥", "라이스"]] },
    { id: "travel", title: "여행과 길찾기", words: [["station", "역", "스테이션"], ["airport", "공항", "에어포트"], ["ticket", "표, 티켓", "티켓"], ["hotel", "호텔", "호텔"]] },
    { id: "time", title: "날짜와 시간", words: [["today", "오늘", "투데이"], ["yesterday", "어제", "예스터데이"], ["tomorrow", "내일", "투모로우"], ["now", "지금", "나우"]] },
  ],
  de: [
    { id: "food", title: "음식과 카페", words: [["Kaffee", "커피", "카페"], ["Tee", "차", "테"], ["Brot", "빵", "브로트"], ["Reis", "쌀밥", "라이스"]] },
    { id: "travel", title: "여행과 길찾기", words: [["Bahnhof", "역", "반호프"], ["Flughafen", "공항", "플루크하펜"], ["Fahrkarte", "승차권", "파어카르테"], ["Hotel", "호텔", "호텔"]] },
    { id: "time", title: "날짜와 시간", words: [["heute", "오늘", "호이테"], ["gestern", "어제", "게스턴"], ["morgen", "내일", "모르겐"], ["jetzt", "지금", "예츠트"]] },
  ],
  ja: [
    { id: "food", title: "음식과 카페", words: [["コーヒー", "커피", "こうひい · 코히"], ["お茶", "차", "おちゃ · 오차"], ["パン", "빵", "ぱん · 팡"], ["ご飯", "밥", "ごはん · 고한"]] },
    { id: "travel", title: "여행과 길찾기", words: [["駅", "역", "えき · 에키"], ["空港", "공항", "くうこう · 쿠코"], ["切符", "승차권", "きっぷ · 깃푸"], ["ホテル", "호텔", "ほてる · 호테루"]] },
    { id: "time", title: "날짜와 시간", words: [["今日", "오늘", "きょう · 쿄"], ["昨日", "어제", "きのう · 키노"], ["明日", "내일", "あした · 아시타"], ["今", "지금", "いま · 이마"]] },
  ],
  zh: [
    { id: "food", title: "음식과 카페", words: [["咖啡", "커피", "kāfēi · 카페이"], ["茶", "차", "chá · 차"], ["面包", "빵", "miànbāo · 미엔바오"], ["米饭", "밥", "mǐfàn · 미판"]] },
    { id: "travel", title: "여행과 길찾기", words: [["车站", "역", "chēzhàn · 처잔"], ["机场", "공항", "jīchǎng · 지창"], ["车票", "승차권", "chēpiào · 처표"], ["酒店", "호텔", "jiǔdiàn · 지우디엔"]] },
    { id: "time", title: "날짜와 시간", words: [["今天", "오늘", "jīntiān · 진티엔"], ["昨天", "어제", "zuótiān · 쭈어티엔"], ["明天", "내일", "míngtiān · 밍티엔"], ["现在", "지금", "xiànzài · 시엔짜이"]] },
  ],
  fr: [
    { id: "food", title: "음식과 카페", words: [["café", "커피", "카페"], ["thé", "차", "테"], ["pain", "빵", "팽"], ["riz", "쌀밥", "리"]] },
    { id: "travel", title: "여행과 길찾기", words: [["gare", "역", "가르"], ["aéroport", "공항", "에로포르"], ["billet", "표, 티켓", "비예"], ["hôtel", "호텔", "오텔"]] },
    { id: "time", title: "날짜와 시간", words: [["aujourd'hui", "오늘", "오주르뒤"], ["hier", "어제", "이에르"], ["demain", "내일", "드맹"], ["maintenant", "지금", "맹뜨낭"]] },
  ],
  es: [
    { id: "food", title: "음식과 카페", words: [["café", "커피", "카페"], ["té", "차", "테"], ["pan", "빵", "빤"], ["arroz", "쌀밥", "아로스"]] },
    { id: "travel", title: "여행과 길찾기", words: [["estación", "역", "에스따시온"], ["aeropuerto", "공항", "아에로뿌에르또"], ["billete", "표, 티켓", "비예떼"], ["hotel", "호텔", "오뗄"]] },
    { id: "time", title: "날짜와 시간", words: [["hoy", "오늘", "오이"], ["ayer", "어제", "아예르"], ["mañana", "내일", "마냐나"], ["ahora", "지금", "아오라"]] },
  ],
  pt: [
    { id: "food", title: "음식과 카페", words: [["café", "커피", "카페"], ["chá", "차", "샤"], ["pão", "빵", "파웅"], ["arroz", "쌀밥", "아로스"]] },
    { id: "travel", title: "여행과 길찾기", words: [["estação", "역", "에스타상"], ["aeroporto", "공항", "아에로포르투"], ["passagem", "승차권", "파사젱"], ["hotel", "호텔", "오텔"]] },
    { id: "time", title: "날짜와 시간", words: [["hoje", "오늘", "오지"], ["ontem", "어제", "온텡"], ["amanhã", "내일", "아마냥"], ["agora", "지금", "아고라"]] },
  ],
  it: [
    { id: "food", title: "음식과 카페", words: [["caffè", "커피", "카페"], ["tè", "차", "테"], ["pane", "빵", "파네"], ["riso", "쌀밥", "리조"]] },
    { id: "travel", title: "여행과 길찾기", words: [["stazione", "역", "스타치오네"], ["aeroporto", "공항", "아에로포르토"], ["biglietto", "승차권", "빌리에토"], ["albergo", "호텔", "알베르고"]] },
    { id: "time", title: "날짜와 시간", words: [["oggi", "오늘", "오지"], ["ieri", "어제", "이에리"], ["domani", "내일", "도마니"], ["adesso", "지금", "아데소"]] },
  ],
};

const sharedWordBank = {
  food: [
    ["사과", "apple", "Apfel", "りんご", "苹果", "pomme", "manzana"],
    ["바나나", "banana", "Banane", "バナナ", "香蕉", "banane", "banana"],
    ["오렌지", "orange", "Orange", "オレンジ", "橙子", "orange", "naranja"],
    ["우유", "milk", "Milch", "牛乳", "牛奶", "lait", "leche"],
    ["달걀", "egg", "Ei", "卵", "鸡蛋", "œuf", "huevo"],
    ["닭고기", "chicken", "Hähnchen", "鶏肉", "鸡肉", "poulet", "pollo"],
    ["생선", "fish", "Fisch", "魚", "鱼", "poisson", "pescado"],
    ["채소", "vegetable", "Gemüse", "野菜", "蔬菜", "légume", "verdura"],
    ["수프", "soup", "Suppe", "スープ", "汤", "soupe", "sopa"],
    ["메뉴", "menu", "Speisekarte", "メニュー", "菜单", "menu", "menú"],
    ["소금", "salt", "Salz", "塩", "盐", "sel", "sal"],
    ["설탕", "sugar", "Zucker", "砂糖", "糖", "sucre", "azúcar"],
    ["치즈", "cheese", "Käse", "チーズ", "奶酪", "fromage", "queso"],
    ["고기", "meat", "Fleisch", "肉", "肉", "viande", "carne"],
    ["돼지고기", "pork", "Schweinefleisch", "豚肉", "猪肉", "porc", "cerdo"],
    ["소고기", "beef", "Rindfleisch", "牛肉", "牛肉", "bœuf", "ternera"],
    ["감자", "potato", "Kartoffel", "じゃがいも", "土豆", "pomme de terre", "patata"],
    ["토마토", "tomato", "Tomate", "トマト", "西红柿", "tomate", "tomate"],
    ["양파", "onion", "Zwiebel", "玉ねぎ", "洋葱", "oignon", "cebolla"],
    ["당근", "carrot", "Karotte", "にんじん", "胡萝卜", "carotte", "zanahoria"],
    ["오이", "cucumber", "Gurke", "きゅうり", "黄瓜", "concombre", "pepino"],
    ["과일", "fruit", "Obst", "果物", "水果", "fruit", "fruta"],
    ["간식", "snack", "Snack", "おやつ", "零食", "collation", "tentempié"],
    ["아침 식사", "breakfast", "Frühstück", "朝食", "早餐", "petit-déjeuner", "desayuno"],
    ["점심 식사", "lunch", "Mittagessen", "昼食", "午餐", "déjeuner", "almuerzo"],
    ["저녁 식사", "dinner", "Abendessen", "夕食", "晚餐", "dîner", "cena"],
    ["식당", "restaurant", "Restaurant", "レストラン", "餐厅", "restaurant", "restaurante"],
    ["주스", "juice", "Saft", "ジュース", "果汁", "jus", "zumo"],
    ["매운", "spicy", "scharf", "辛い", "辣", "épicé", "picante"],
    ["달콤한", "sweet", "süß", "甘い", "甜", "doux", "dulce"],
  ],
  travel: [
    ["버스", "bus", "Bus", "バス", "公交车", "bus", "autobús"],
    ["기차", "train", "Zug", "電車", "火车", "train", "tren"],
    ["택시", "taxi", "Taxi", "タクシー", "出租车", "taxi", "taxi"],
    ["비행기", "airplane", "Flugzeug", "飛行機", "飞机", "avion", "avión"],
    ["지도", "map", "Karte", "地図", "地图", "carte", "mapa"],
    ["여권", "passport", "Reisepass", "パスポート", "护照", "passeport", "pasaporte"],
    ["짐", "luggage", "Gepäck", "荷物", "行李", "bagages", "equipaje"],
    ["왼쪽", "left", "links", "左", "左边", "gauche", "izquierda"],
    ["오른쪽", "right", "rechts", "右", "右边", "droite", "derecha"],
    ["화장실", "bathroom", "Toilette", "トイレ", "洗手间", "toilettes", "baño"],
    ["자동차", "car", "Auto", "車", "汽车", "voiture", "coche"],
    ["자전거", "bicycle", "Fahrrad", "自転車", "自行车", "vélo", "bicicleta"],
    ["배", "boat", "Boot", "船", "船", "bateau", "barco"],
    ["도로", "road", "Weg", "道路", "道路", "route", "carretera"],
    ["거리", "street", "Straße", "通り", "街道", "rue", "calle"],
    ["교통", "traffic", "Verkehr", "交通", "交通", "circulation", "tráfico"],
    ["신호등", "traffic light", "Ampel", "信号灯", "红绿灯", "feu tricolore", "semáforo"],
    ["다리", "bridge", "Brücke", "橋", "桥", "pont", "puente"],
    ["도시", "city", "Stadt", "都市", "城市", "ville", "ciudad"],
    ["나라", "country", "Land", "国", "国家", "pays", "país"],
    ["주소", "address", "Adresse", "住所", "地址", "adresse", "dirección"],
    ["예약", "reservation", "Reservierung", "予約", "预订", "réservation", "reserva"],
    ["좌석", "seat", "Sitzplatz", "座席", "座位", "siège", "asiento"],
    ["승강장", "platform", "Bahnsteig", "ホーム", "站台", "quai", "andén"],
    ["도착", "arrival", "Ankunft", "到着", "到达", "arrivée", "llegada"],
    ["출발", "departure", "Abfahrt", "出発", "出发", "départ", "salida"],
    ["비상 상황", "emergency", "Notfall", "緊急事態", "紧急情况", "urgence", "emergencia"],
    ["경찰", "police", "Polizei", "警察", "警察", "police", "policía"],
    ["병원", "hospital", "Krankenhaus", "病院", "医院", "hôpital", "hospital"],
    ["약국", "pharmacy", "Apotheke", "薬局", "药房", "pharmacie", "farmacia"],
  ],
  time: [
    ["집", "home", "Zuhause", "家", "家", "maison", "hogar"],
    ["학교", "school", "Schule", "学校", "学校", "école", "escuela"],
    ["일", "work", "Arbeit", "仕事", "工作", "travail", "trabajo"],
    ["책", "book", "Buch", "本", "书", "livre", "libro"],
    ["전화기", "phone", "Telefon", "電話", "电话", "téléphone", "teléfono"],
    ["돈", "money", "Geld", "お金", "钱", "argent", "dinero"],
    ["오후", "afternoon", "Nachmittag", "午後", "下午", "après-midi", "tarde"],
    ["밤", "night", "Nacht", "夜", "晚上", "nuit", "noche"],
    ["행복한", "happy", "glücklich", "嬉しい", "开心", "heureux", "feliz"],
    ["피곤한", "tired", "müde", "疲れた", "累", "fatigué", "cansado"],
    ["가족", "family", "Familie", "家族", "家庭", "famille", "familia"],
    ["어머니", "mother", "Mutter", "お母さん", "母亲", "mère", "madre"],
    ["아버지", "father", "Vater", "お父さん", "父亲", "père", "padre"],
    ["아이", "child", "Kind", "子ども", "孩子", "enfant", "niño"],
    ["여자", "woman", "Frau", "女性", "女人", "femme", "mujer"],
    ["남자", "man", "Mann", "男性", "男人", "homme", "hombre"],
    ["의사", "doctor", "Arzt", "医者", "医生", "médecin", "médico"],
    ["선생님", "teacher", "Lehrer", "先生", "老师", "professeur", "profesor"],
    ["학생", "student", "Schüler", "学生", "学生", "étudiant", "estudiante"],
    ["언어", "language", "Sprache", "言語", "语言", "langue", "idioma"],
    ["질문", "question", "Frage", "質問", "问题", "question", "pregunta"],
    ["대답", "answer", "Antwort", "答え", "答案", "réponse", "respuesta"],
    ["아름다운", "beautiful", "schön", "美しい", "美丽", "beau", "hermoso"],
    ["쉬운", "easy", "einfach", "簡単", "简单", "facile", "fácil"],
    ["어려운", "difficult", "schwierig", "難しい", "难", "difficile", "difícil"],
    ["큰", "big", "groß", "大きい", "大", "grand", "grande"],
    ["작은", "small", "klein", "小さい", "小", "petit", "pequeño"],
    ["새로운", "new", "neu", "新しい", "新", "nouveau", "nuevo"],
    ["오래된", "old", "alt", "古い", "旧", "vieux", "viejo"],
    ["중요한", "important", "wichtig", "大切", "重要", "important", "importante"],
    ["부탁해요", "please", "bitte", "お願いします", "请", "s'il vous plaît", "por favor"],
    ["네", "yes", "ja", "はい", "是", "oui", "sí"],
    ["아니요", "no", "nein", "いいえ", "不", "non", "no"],
    ["누구", "who", "wer", "誰", "谁", "qui", "quién"],
    ["어디", "where", "wo", "どこ", "哪里", "où", "dónde"],
    ["언제", "when", "wann", "いつ", "什么时候", "quand", "cuándo"],
  ],
};

const extraSharedWords = {
  pt: {
    food: ["maçã", "banana", "laranja", "leite", "ovo", "frango", "peixe", "legumes", "sopa", "cardápio", "sal", "açúcar", "queijo", "carne", "carne de porco", "carne bovina", "batata", "tomate", "cebola", "cenoura", "pepino", "fruta", "lanche", "café da manhã", "almoço", "jantar", "restaurante", "suco", "picante", "doce"],
    travel: ["ônibus", "trem", "táxi", "avião", "mapa", "passaporte", "bagagem", "esquerda", "direita", "banheiro", "carro", "bicicleta", "barco", "estrada", "rua", "trânsito", "semáforo", "ponte", "cidade", "país", "endereço", "reserva", "assento", "plataforma", "chegada", "partida", "emergência", "polícia", "hospital", "farmácia"],
    time: ["casa", "escola", "trabalho", "livro", "telefone", "dinheiro", "tarde", "noite", "feliz", "cansado", "família", "mãe", "pai", "criança", "mulher", "homem", "médico", "professor", "estudante", "idioma", "pergunta", "resposta", "bonito", "fácil", "difícil", "grande", "pequeno", "novo", "velho", "importante", "por favor", "sim", "não", "quem", "onde", "quando"],
  },
  it: {
    food: ["mela", "banana", "arancia", "latte", "uovo", "pollo", "pesce", "verdura", "zuppa", "menù", "sale", "zucchero", "formaggio", "carne", "maiale", "manzo", "patata", "pomodoro", "cipolla", "carota", "cetriolo", "frutta", "spuntino", "colazione", "pranzo", "cena", "ristorante", "succo", "piccante", "dolce"],
    travel: ["autobus", "treno", "taxi", "aereo", "mappa", "passaporto", "bagagli", "sinistra", "destra", "bagno", "auto", "bicicletta", "barca", "strada", "via", "traffico", "semaforo", "ponte", "città", "paese", "indirizzo", "prenotazione", "posto", "binario", "arrivo", "partenza", "emergenza", "polizia", "ospedale", "farmacia"],
    time: ["casa", "scuola", "lavoro", "libro", "telefono", "denaro", "pomeriggio", "notte", "felice", "stanco", "famiglia", "madre", "padre", "bambino", "donna", "uomo", "medico", "insegnante", "studente", "lingua", "domanda", "risposta", "bello", "facile", "difficile", "grande", "piccolo", "nuovo", "vecchio", "importante", "per favore", "sì", "no", "chi", "dove", "quando"],
  },
};

const indices = (start, end) => Array.from({ length: end - start }, (_, index) => start + index);
const curriculum = [
  {
    id: "basics", title: "첫 인사와 기본 표현",
    objective: "인사하고 감사하는 기본 표현을 상황에 맞게 알아듣고 말합니다.",
    tip: "단어를 본 뒤 가리고, 뜻과 발음을 먼저 떠올려 보세요.",
  },
  {
    id: "food-drinks", title: "음식과 음료",
    sourceCategory: "food", sourceIndices: [0, 1, 2, 3], bankCategory: "food", bankIndices: indices(0, 10),
    objective: "카페나 식당에서 자주 보는 음식과 음료 이름을 익힙니다.",
    tip: "좋아하는 메뉴를 떠올리며 음식 이름을 소리 내어 읽어 보세요.",
  },
  {
    id: "ingredients", title: "식재료와 맛",
    bankCategory: "food", bankIndices: indices(10, 20),
    objective: "재료 이름과 맛을 나타내는 말을 구분합니다.",
    tip: "재료 하나와 맛 표현 하나를 짝지어 기억해 보세요.",
  },
  {
    id: "meals", title: "과일과 식사",
    bankCategory: "food", bankIndices: indices(20, 30),
    objective: "과일, 식사 시간, 식당에서 쓰는 핵심 단어를 익힙니다.",
    tip: "아침·점심·저녁에 먹는 음식을 각각 떠올려 보세요.",
  },
  {
    id: "transport", title: "교통수단과 승차권",
    sourceCategory: "travel", sourceIndices: [0, 2], bankCategory: "travel", bankIndices: [0, 1, 2, 3, 10, 11, 12],
    objective: "역과 승차권, 주요 교통수단을 알아보고 이동 상황을 설명합니다.",
    tip: "목적지와 교통수단을 함께 떠올리며 복습해 보세요.",
  },
  {
    id: "directions", title: "길찾기와 방향",
    bankCategory: "travel", bankIndices: [4, 7, 8, 13, 14, 15, 16, 17, 20],
    objective: "지도와 방향, 거리에서 자주 만나는 안내 단어를 익힙니다.",
    tip: "실제 지도를 보며 왼쪽·오른쪽·직진 방향을 말해 보세요.",
  },
  {
    id: "travel-prep", title: "여행 준비와 일정",
    sourceCategory: "travel", sourceIndices: [1, 3], bankCategory: "travel", bankIndices: [5, 6, 21, 22, 23, 24, 25],
    objective: "공항·호텔과 예약, 좌석, 출발·도착 표현을 익힙니다.",
    tip: "출발부터 도착까지 여행 순서를 단어로 연결해 보세요.",
  },
  {
    id: "city-safety", title: "도시와 안전",
    bankCategory: "travel", bankIndices: [9, 18, 19, 26, 27, 28, 29],
    objective: "도시의 장소와 도움이 필요한 상황에서 쓰는 단어를 익힙니다.",
    tip: "도움이 필요할 때 찾을 장소 이름을 먼저 기억해 두세요.",
  },
  {
    id: "time", title: "날짜와 시간",
    sourceCategory: "time", sourceIndices: [0, 1, 2, 3], bankCategory: "time", bankIndices: [6, 7],
    objective: "오늘·어제·내일과 하루의 시간대를 구분해 말합니다.",
    tip: "오늘의 일정에 단어를 붙여 짧은 문장을 만들어 보세요.",
  },
  {
    id: "daily-life", title: "집과 일상",
    bankCategory: "time", bankIndices: indices(0, 6),
    objective: "집, 학교, 일과 생활 도구를 나타내는 단어를 익힙니다.",
    tip: "집에서 학교나 일터까지 하루의 동선을 떠올려 보세요.",
  },
  {
    id: "people", title: "가족과 사람",
    bankCategory: "time", bankIndices: indices(10, 19),
    objective: "가족 관계와 주변 사람들의 역할을 설명하는 단어를 익힙니다.",
    tip: "가족이나 주변 사람을 떠올려 관계와 직업을 연결해 보세요.",
  },
  {
    id: "questions", title: "질문과 대답",
    bankCategory: "time", bankIndices: [19, 20, 21, 30, 31, 32, 33, 34, 35],
    objective: "누구·어디·언제와 예·아니요처럼 대화에 필요한 표현을 구분합니다.",
    tip: "사람, 장소, 시간을 바꿔 가며 질문을 만들어 보세요.",
  },
  {
    id: "feelings", title: "감정과 묘사",
    bankCategory: "time", bankIndices: [8, 9, ...indices(22, 30)],
    objective: "감정과 크기, 난이도, 새로움 같은 상태와 특징을 표현합니다.",
    tip: "사물이나 오늘의 기분을 형용사와 함께 묘사해 보세요.",
  },
];

const sentenceBank = {
  basics: [
    ["안녕하세요. 만나서 반가워요.", "Hello. Nice to meet you.", "Hallo. Schön, dich kennenzulernen.", "こんにちは。お会いできてうれしいです。", "你好。很高兴认识你。", "Bonjour. C'est un plaisir de vous rencontrer.", "Hola. Es un gusto conocerte."],
    ["도와주셔서 감사합니다.", "Thank you for your help.", "Danke für Ihre Hilfe.", "助けてくれてありがとうございます。", "谢谢你的帮助。", "Merci pour votre aide.", "Gracias por su ayuda."],
  ],
  "food-drinks": [
    ["커피 한 잔 주세요.", "A coffee, please.", "Einen Kaffee, bitte.", "コーヒーを一杯ください。", "请给我一杯咖啡。", "Un café, s'il vous plaît.", "Un café, por favor."],
    ["빵과 우유를 주세요.", "I'd like bread and milk, please.", "Ich hätte gern Brot und Milch, bitte.", "パンと牛乳をください。", "请给我面包和牛奶。", "Je voudrais du pain et du lait, s'il vous plaît.", "Quisiera pan y leche, por favor."],
  ],
  ingredients: [
    ["수프에 소금을 조금 넣어 주세요.", "Please add a little salt to the soup.", "Bitte geben Sie etwas Salz in die Suppe.", "スープに塩を少し入れてください。", "请在汤里加一点盐。", "Ajoutez un peu de sel à la soupe, s'il vous plaît.", "Añada un poco de sal a la sopa, por favor."],
    ["이 요리는 매워요.", "This dish is spicy.", "Dieses Gericht ist scharf.", "この料理は辛いです。", "这道菜很辣。", "Ce plat est épicé.", "Este plato es picante."],
  ],
  meals: [
    ["아침으로 과일을 먹어요.", "I eat fruit for breakfast.", "Ich esse Obst zum Frühstück.", "朝食に果物を食べます。", "我早餐吃水果。", "Je mange des fruits au petit-déjeuner.", "Como fruta en el desayuno."],
    ["저녁은 이 식당에서 먹어요.", "We're having dinner at this restaurant.", "Wir essen in diesem Restaurant zu Abend.", "このレストランで夕食を食べます。", "我们在这家餐厅吃晚饭。", "Nous dînons dans ce restaurant.", "Cenamos en este restaurante."],
  ],
  transport: [
    ["역까지 버스를 타요.", "I take the bus to the station.", "Ich fahre mit dem Bus zum Bahnhof.", "駅までバスに乗ります。", "我坐公交车去车站。", "Je prends le bus jusqu'à la gare.", "Voy a la estación en autobús."],
    ["기차표 한 장 주세요.", "One train ticket, please.", "Eine Fahrkarte für den Zug, bitte.", "電車の切符を一枚ください。", "请给我一张火车票。", "Un billet de train, s'il vous plaît.", "Un billete de tren, por favor."],
  ],
  directions: [
    ["지도를 보고 왼쪽으로 가세요.", "Look at the map and go left.", "Schauen Sie auf die Karte und gehen Sie nach links.", "地図を見て、左に進んでください。", "请看地图，向左走。", "Regardez la carte et allez à gauche.", "Mire el mapa y vaya a la izquierda."],
    ["다리를 건너면 오른쪽에 있어요.", "It's on the right after the bridge.", "Nach der Brücke ist es auf der rechten Seite.", "橋を渡ると右側にあります。", "过了桥就在右边。", "C'est à droite après le pont.", "Está a la derecha después del puente."],
  ],
  "travel-prep": [
    ["공항에 도착했어요.", "I've arrived at the airport.", "Ich bin am Flughafen angekommen.", "空港に着きました。", "我到机场了。", "Je viens d'arriver à l'aéroport.", "Acabo de llegar al aeropuerto."],
    ["호텔 예약이 있어요.", "I have a hotel reservation.", "Ich habe eine Hotelreservierung.", "ホテルを予約しています。", "我有酒店预订。", "J'ai une réservation à l'hôtel.", "Tengo una reserva de hotel."],
  ],
  "city-safety": [
    ["도와주세요. 경찰을 불러 주세요.", "Help me. Please call the police.", "Hilfe! Bitte rufen Sie die Polizei.", "助けてください。警察を呼んでください。", "请帮帮我。请叫警察。", "Aidez-moi, s'il vous plaît. Appelez la police.", "Ayúdeme, por favor. Llame a la policía."],
    ["병원은 어디예요?", "Where is the hospital?", "Wo ist das Krankenhaus?", "病院はどこですか。", "医院在哪里？", "Où est l'hôpital ?", "¿Dónde está el hospital?"],
  ],
  time: [
    ["오늘 오후에 만나요.", "Let's meet this afternoon.", "Lass uns heute Nachmittag treffen.", "今日の午後に会いましょう。", "我们今天下午见面吧。", "Retrouvons-nous cet après-midi.", "Nos vemos esta tarde."],
    ["내일 밤에 출발해요.", "We leave tomorrow night.", "Wir fahren morgen Abend los.", "明日の夜に出発します。", "我们明天晚上出发。", "Nous partons demain soir.", "Salimos mañana por la noche."],
  ],
  "daily-life": [
    ["집에서 책을 읽어요.", "I read a book at home.", "Ich lese zu Hause ein Buch.", "家で本を読みます。", "我在家看书。", "Je lis un livre à la maison.", "Leo un libro en casa."],
    ["저는 학교에서 일해요.", "I work at a school.", "Ich arbeite an einer Schule.", "私は学校で働いています。", "我在学校工作。", "Je travaille dans une école.", "Trabajo en una escuela."],
  ],
  people: [
    ["우리 가족은 네 명이에요.", "There are four people in my family.", "Meine Familie besteht aus vier Personen.", "私の家族は4人です。", "我家有四口人。", "Ma famille compte quatre personnes.", "En mi familia somos cuatro."],
    ["어머니는 의사이고 아버지는 선생님이에요.", "My mother is a doctor, and my father is a teacher.", "Meine Mutter ist Ärztin und mein Vater ist Lehrer.", "母は医者で、父は先生です。", "我妈妈是医生，爸爸是老师。", "Ma mère est médecin et mon père est professeur.", "Mi madre es médica y mi padre es profesor."],
  ],
  questions: [
    ["누구를 찾으세요?", "Who are you looking for?", "Wen suchen Sie?", "誰を探していますか。", "你在找谁？", "Qui cherchez-vous ?", "¿A quién busca?"],
    ["화장실이 어디예요?", "Where is the restroom?", "Wo ist die Toilette?", "トイレはどこですか。", "洗手间在哪里？", "Où sont les toilettes ?", "¿Dónde está el baño?"],
    ["버스는 언제 와요?", "When does the bus arrive?", "Wann kommt der Bus?", "バスはいつ来ますか。", "公交车什么时候到？", "Quand arrive le bus ?", "¿Cuándo llega el autobús?"],
  ],
  feelings: [
    ["오늘 행복하지만 조금 피곤해요.", "I'm happy but a little tired today.", "Heute bin ich glücklich, aber ein bisschen müde.", "今日は幸せですが、少し疲れています。", "今天我很开心，但是有点累。", "Aujourd'hui, je suis de bonne humeur, mais un peu fatigué.", "Hoy estoy feliz, pero un poco cansado."],
    ["이 질문은 어려워요. 하지만 중요해요.", "This question is difficult, but important.", "Diese Frage ist schwierig, aber wichtig.", "この質問は難しいですが、大切です。", "这个问题很难，但是很重要。", "Cette question est difficile, mais importante.", "Esta pregunta es difícil, pero importante."],
  ],
};

const extraSentenceBank = {
  pt: {
    basics: ["Olá. Prazer em conhecer você.", "Agradeço pela ajuda."],
    "food-drinks": ["Um café, por favor.", "Queria pão e leite, por favor."],
    ingredients: ["Por favor, coloque um pouco de sal na sopa.", "Este prato é picante."],
    meals: ["Como fruta no café da manhã.", "Vamos jantar neste restaurante."],
    transport: ["Vou de ônibus até a estação.", "Uma passagem de trem, por favor."],
    directions: ["Olhe o mapa e vá para a esquerda.", "Fica à direita depois da ponte."],
    "travel-prep": ["Cheguei ao aeroporto.", "Tenho uma reserva de hotel."],
    "city-safety": ["Socorro! Chame a polícia, por favor.", "Onde fica o hospital?"],
    time: ["Vamos nos encontrar hoje à tarde.", "Partimos amanhã à noite."],
    "daily-life": ["Leio um livro em casa.", "Trabalho em uma escola."],
    people: ["Há quatro pessoas na minha família.", "Minha mãe é médica e meu pai é professor."],
    questions: ["Quem você está procurando?", "Onde fica o banheiro?", "Quando o ônibus chega?"],
    feelings: ["Hoje estou feliz, mas um pouco cansado.", "Esta pergunta é difícil, mas importante."],
  },
  it: {
    basics: ["Ciao. Piacere di conoscerti.", "Grazie per il tuo aiuto."],
    "food-drinks": ["Un caffè, per favore.", "Vorrei pane e latte, per favore."],
    ingredients: ["Aggiunga un po' di sale alla zuppa, per favore.", "Questo piatto è piccante."],
    meals: ["Mangio frutta a colazione.", "Ceniamo in questo ristorante."],
    transport: ["Prendo l'autobus fino alla stazione.", "Un biglietto del treno, per favore."],
    directions: ["Guarda la mappa e vai a sinistra.", "Dopo il ponte, è sulla destra."],
    "travel-prep": ["Sono appena arrivato all'aeroporto.", "Ho una prenotazione in hotel."],
    "city-safety": ["Aiuto! Chiami la polizia, per favore.", "Dov'è l'ospedale?"],
    time: ["Vediamoci oggi pomeriggio.", "Partiamo domani sera."],
    "daily-life": ["Leggo un libro a casa.", "Lavoro in una scuola."],
    people: ["La mia famiglia è composta da quattro persone.", "Mia madre è medico e mio padre è insegnante."],
    questions: ["Chi stai cercando?", "Dov'è il bagno?", "Quando arriva l'autobus?"],
    feelings: ["Oggi sono felice, ma un po' stanco.", "Questa domanda è difficile, ma importante."],
  },
};

const grammarBites = {
  ko: [
    { pattern: "은/는 · 화제 표시", rule: "은/는은 문장에서 무엇에 대해 말하는지 표시해요. 받침이 있으면 은, 없으면 는을 써요.", example: "저는 매일 한국어를 공부해요.", meaning: "I study Korean every day." },
    { pattern: "-고 싶어요 · 바람 말하기", rule: "동사 어간에 -고 싶어요를 붙이면 하고 싶은 일을 말할 수 있어요.", example: "저는 일본에 가고 싶어요.", meaning: "I want to go to Japan." },
  ],
  en: [
    { pattern: "a / an · 하나를 말하기", rule: "셀 수 있는 단수 명사 앞에 a 또는 an을 써요. 다음 단어의 첫소리가 모음이면 보통 an을 씁니다.", example: "I need an umbrella.", meaning: "우산이 필요해요." },
    { pattern: "현재형 · 반복되는 일", rule: "현재형은 습관이나 반복되는 일을 말할 때 써요. 주어가 he, she, it이면 보통 동사에 -s를 붙입니다.", example: "She studies English every day.", meaning: "그녀는 매일 영어를 공부해요." },
  ],
  de: [
    { pattern: "동사 2위치 · 기본 어순", rule: "독일어 평서문에서는 활용된 동사가 보통 두 번째 자리에 와요. 문장 첫 요소는 시간·장소가 될 수도 있어요.", example: "Heute lerne ich Deutsch.", meaning: "오늘 저는 독일어를 공부해요." },
    { pattern: "동사 변화 · ich와 haben", rule: "동사는 주어에 따라 형태가 바뀌어요. haben의 ich 형태는 habe입니다.", example: "Ich habe einen Bruder.", meaning: "저는 남자 형제 한 명이 있어요." },
  ],
  ja: [
    { pattern: "は · 문장의 화제", rule: "조사 は는 문장에서 화제가 되는 대상을 표시해요. 글자는 は로 쓰지만 조사로는 '와'라고 읽어요.", example: "私は学生です。", meaning: "저는 학생입니다." },
    { pattern: "を · 동작의 대상", rule: "조사 を는 동작이 향하는 대상을 표시해요. 보통 '오'라고 읽습니다.", example: "水を飲みます。", meaning: "물을 마십니다." },
  ],
  zh: [
    { pattern: "是 · 명사 설명하기", rule: "是는 두 명사나 신분을 연결해 '…이다'라는 뜻을 만들어요.", example: "我是学生。", meaning: "저는 학생이에요." },
    { pattern: "吗 · 예/아니요 질문", rule: "평서문 끝에 吗를 붙이면 예 또는 아니요로 답하는 질문이 돼요.", example: "你喜欢音乐吗？", meaning: "당신은 음악을 좋아하나요?" },
  ],
  fr: [
    { pattern: "un / une · 명사의 성", rule: "프랑스어 명사는 문법적 성이 있어요. 단수 명사 앞에 un(남성) 또는 une(여성)을 씁니다.", example: "C'est une pomme.", meaning: "이것은 사과예요." },
    { pattern: "ne … pas · 부정문", rule: "동사를 ne와 pas 사이에 두면 부정문이 돼요. 회화에서는 ne를 생략하기도 합니다.", example: "Je ne parle pas vite.", meaning: "저는 빨리 말하지 않아요." },
  ],
  es: [
    { pattern: "ser / estar · 상태와 특징", rule: "ser는 정체성·특징, estar는 위치나 현재 상태를 말할 때 자주 써요.", example: "Estoy cansado.", meaning: "저는 피곤해요." },
    { pattern: "동사 변화 · yo 말하기", rule: "스페인어 동사는 주어에 따라 어미가 바뀌어요. hablar의 yo 형태는 hablo입니다.", example: "Hablo español.", meaning: "저는 스페인어를 말해요." },
  ],
  pt: [
    { pattern: "ser / estar · 정체성과 상태", rule: "ser는 정체성·특징, estar는 위치나 현재 상태를 말할 때 자주 써요.", example: "Sou estudante. Estou cansado.", meaning: "저는 학생이에요. 피곤해요." },
    { pattern: "gostar de · 좋아하는 것", rule: "무엇을 좋아한다고 할 때 gostar 뒤에 de와 대상을 붙여요.", example: "Gosto de música.", meaning: "저는 음악을 좋아해요." },
  ],
  it: [
    { pattern: "il / la · 정관사", rule: "이탈리아어 정관사는 명사의 성과 수에 따라 달라져요. 자주 쓰는 단수 형태로 il은 남성, la는 여성 명사와 함께 씁니다.", example: "Il libro è nuovo.", meaning: "그 책은 새것이에요." },
    { pattern: "-are 동사 · parlare", rule: "현재형 parlare에서 io와 noi 형태는 각각 parlo, parliamo예요.", example: "Parlo italiano.", meaning: "저는 이탈리아어를 말해요." },
  ],
};

const speechLocales = {
  ko: "ko-KR",
  en: "en-US",
  de: "de-DE",
  ja: "ja-JP",
  zh: "zh-CN",
  fr: "fr-FR",
  es: "es-ES",
  pt: "pt-BR",
  it: "it-IT",
};
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const canRecognizeSpeech = typeof SpeechRecognition === "function";
let activeSpeechRecognition = null;
let speakingIndex = 0;
let speechPracticeStatus = "";
let grammarIndex = 0;

const writingSets = {
  ja: [
    {
      id: "hiragana",
      label: "히라가나 · 46자",
      tip: "히라가나의 기본 소리를 익히세요. 글자마다 획순이 다르므로 연한 글자를 따라 한 획씩 써 보세요.",
      characters: [
        ["あ", "a", 3], ["い", "i", 2], ["う", "u", 2], ["え", "e", 2], ["お", "o", 3],
        ["か", "ka", 3], ["き", "ki", 3], ["く", "ku", 1], ["け", "ke", 3], ["こ", "ko", 2],
        ["さ", "sa", 3], ["し", "shi", 1], ["す", "su", 2], ["せ", "se", 3], ["そ", "so", 1],
        ["た", "ta", 4], ["ち", "chi", 2], ["つ", "tsu", 1], ["て", "te", 1], ["と", "to", 2],
        ["な", "na", 4], ["に", "ni", 3], ["ぬ", "nu", 2], ["ね", "ne", 2], ["の", "no", 1],
        ["は", "ha", 3], ["ひ", "hi", 1], ["ふ", "fu", 4], ["へ", "he", 1], ["ほ", "ho", 4],
        ["ま", "ma", 3], ["み", "mi", 2], ["む", "mu", 3], ["め", "me", 2], ["も", "mo", 3],
        ["や", "ya", 3], ["ゆ", "yu", 2], ["よ", "yo", 2],
        ["ら", "ra", 2], ["り", "ri", 2], ["る", "ru", 1], ["れ", "re", 1], ["ろ", "ro", 1],
        ["わ", "wa", 2], ["を", "wo", 3], ["ん", "n", 1],
      ],
    },
    {
      id: "katakana",
      label: "가타카나 · 46자",
      tip: "가타카나는 외래어와 이름을 적을 때 자주 씁니다. 히라가나와 소리가 같은 글자를 짝지어 연습하세요.",
      characters: [
        ["ア", "a", 2], ["イ", "i", 2], ["ウ", "u", 3], ["エ", "e", 3], ["オ", "o", 3],
        ["カ", "ka", 2], ["キ", "ki", 3], ["ク", "ku", 2], ["ケ", "ke", 3], ["コ", "ko", 2],
        ["サ", "sa", 3], ["シ", "shi", 3], ["ス", "su", 2], ["セ", "se", 2], ["ソ", "so", 2],
        ["タ", "ta", 3], ["チ", "chi", 2], ["ツ", "tsu", 3], ["テ", "te", 3], ["ト", "to", 2],
        ["ナ", "na", 2], ["ニ", "ni", 2], ["ヌ", "nu", 2], ["ネ", "ne", 4], ["ノ", "no", 1],
        ["ハ", "ha", 2], ["ヒ", "hi", 2], ["フ", "fu", 1], ["ヘ", "he", 1], ["ホ", "ho", 4],
        ["マ", "ma", 2], ["ミ", "mi", 3], ["ム", "mu", 2], ["メ", "me", 2], ["モ", "mo", 3],
        ["ヤ", "ya", 2], ["ユ", "yu", 2], ["ヨ", "yo", 3],
        ["ラ", "ra", 2], ["リ", "ri", 2], ["ル", "ru", 2], ["レ", "re", 1], ["ロ", "ro", 3],
        ["ワ", "wa", 2], ["ヲ", "wo", 3], ["ン", "n", 2],
      ],
    },
    {
      id: "kanji",
      label: "기초 한자 · 10자",
      tip: "한자는 소리와 뜻을 함께 익히세요. 한 글자에도 여러 읽기가 있으므로 여기서는 자주 쓰는 읽기를 연습합니다.",
      characters: [
        ["一", "いち · ichi", "하나", 1], ["二", "に · ni", "둘", 2], ["三", "さん · san", "셋", 3],
        ["人", "ひと · hito", "사람", 2], ["口", "くち · kuchi", "입", 3], ["日", "ひ · hi", "날, 해", 4],
        ["月", "つき · tsuki", "달", 4], ["山", "やま · yama", "산", 3], ["水", "みず · mizu", "물", 4],
        ["木", "き · ki", "나무", 4],
      ],
    },
  ],
  zh: [
    {
      id: "hanzi",
      label: "기초 간체자 · 24자",
      tip: "간체자는 보통 위에서 아래, 왼쪽에서 오른쪽 순으로 씁니다. 가로획을 세로획보다 먼저 쓰는 등 기본 획순을 익히고 획수를 세어 보세요.",
      characters: [
        ["一", "yī", "하나", 1], ["二", "èr", "둘", 2], ["三", "sān", "셋", 3], ["人", "rén", "사람", 2],
        ["大", "dà", "크다", 3], ["小", "xiǎo", "작다", 3], ["口", "kǒu", "입", 3], ["日", "rì", "날, 해", 4],
        ["月", "yuè", "달", 4], ["山", "shān", "산", 3], ["水", "shuǐ", "물", 4], ["火", "huǒ", "불", 4],
        ["木", "mù", "나무", 4], ["中", "zhōng", "가운데, 중국", 4], ["女", "nǚ", "여자", 3], ["子", "zǐ", "아이", 3],
        ["好", "hǎo", "좋다", 6], ["你", "nǐ", "너", 7], ["我", "wǒ", "나", 7], ["他", "tā", "그", 5],
        ["学", "xué", "배우다", 8], ["书", "shū", "책", 4], ["国", "guó", "나라", 8], ["不", "bù", "아니다", 4],
      ],
    },
  ],
};

for (const language of languages) {
  const languageIndex = languages.indexOf(language);
  const sourceLessons = additionalLessons[language.id];
  language.lessons = curriculum.map((lesson) => {
    const sourceWords = lesson.id === "basics"
      ? language.words
      : (lesson.sourceIndices || []).map((index) => {
        const [word, meaning, pronunciation] = sourceLessons.find((source) => source.id === lesson.sourceCategory).words[index];
        return { word, meaning, pronunciation };
      });
    const sharedWords = (lesson.bankIndices || []).map((index) => {
      const translations = sharedWordBank[lesson.bankCategory][index];
      const word = translations[languageIndex] ?? extraSharedWords[language.id]?.[lesson.bankCategory]?.[index];
      if (!word) throw new Error(`Missing ${language.id} vocabulary in ${lesson.id}.`);
      return {
        word,
        meaning: language.id === "ko" ? translations[1] : translations[0],
        pronunciation: "",
      };
    });
    return {
      id: lesson.id,
      title: lesson.title,
      objective: lesson.objective,
      tip: lesson.tip,
      sentences: sentenceBank[lesson.id].map((translations, sentenceIndex) => {
        const text = translations[languageIndex] ?? extraSentenceBank[language.id]?.[lesson.id]?.[sentenceIndex];
        if (!text) throw new Error(`Missing ${language.id} sentence in ${lesson.id}.`);
        return {
          text,
          meaning: language.id === "ko" ? translations[1] : translations[0],
        };
      }),
      words: [...sourceWords, ...sharedWords],
    };
  });
}

const extendedLessons = [
  {
    id: "health-body",
    title: "몸과 건강",
    objective: "몸의 부위와 아플 때 필요한 기본 표현을 익힙니다.",
    tip: "아픈 곳과 필요한 도움을 짧은 문장으로 말해 보세요.",
    words: [
      ["몸", "body", "Körper", "体", "身体", "corps", "cuerpo", "corpo", "corpo"],
      ["머리", "head", "Kopf", "頭", "头", "tête", "cabeza", "cabeça", "testa"],
      ["눈", "eye", "Auge", "目", "眼睛", "œil", "ojo", "olho", "occhio"],
      ["손", "hand", "Hand", "手", "手", "main", "mano", "mão", "mano"],
      ["아프다", "to hurt / be sick", "weh tun / krank sein", "痛い", "疼 / 不舒服", "avoir mal", "doler / estar enfermo", "doer / estar doente", "fare male / essere malato"],
      ["약", "medicine", "Medizin", "薬", "药", "médicament", "medicina", "remédio", "medicina"],
    ],
    sentences: [
      ["머리가 아파서 약을 먹어요.", "I have a headache, so I take medicine.", "Ich habe Kopfschmerzen und nehme deshalb Medizin.", "頭が痛いので、薬を飲みます。", "我头疼，所以吃药。", "J'ai mal à la tête, alors je prends un médicament.", "Me duele la cabeza, así que tomo medicina.", "Estou com dor de cabeça, então tomo remédio.", "Mi fa male la testa, quindi prendo una medicina."],
      ["식사 전에 손을 씻으세요.", "Wash your hands before eating.", "Waschen Sie sich vor dem Essen die Hände.", "食事の前に手を洗ってください。", "请在吃饭前洗手。", "Lavez-vous les mains avant de manger.", "Lávese las manos antes de comer.", "Lave as mãos antes de comer.", "Lavati le mani prima di mangiare."],
    ],
  },
  {
    id: "weather-seasons",
    title: "날씨와 계절",
    objective: "계절과 날씨를 나타내는 말을 익혀 오늘의 날씨를 설명합니다.",
    tip: "오늘 날씨를 떠올리고 계절과 함께 말해 보세요.",
    words: [
      ["날씨", "weather", "Wetter", "天気", "天气", "météo", "tiempo", "clima", "clima"],
      ["봄", "spring", "Frühling", "春", "春天", "printemps", "primavera", "primavera", "primavera"],
      ["여름", "summer", "Sommer", "夏", "夏天", "été", "verano", "verão", "estate"],
      ["비", "rain", "Regen", "雨", "雨", "pluie", "lluvia", "chuva", "pioggia"],
      ["눈", "snow", "Schnee", "雪", "雪", "neige", "nieve", "neve", "neve"],
      ["덥다", "to be hot", "heiß sein", "暑い", "热", "faire chaud", "hacer calor", "fazer calor", "fare caldo"],
    ],
    sentences: [
      ["오늘은 날씨가 따뜻하고 좋아요.", "The weather is warm and nice today.", "Heute ist das Wetter warm und schön.", "今日は暖かくていい天気です。", "今天天气暖和，很好。", "Il fait doux et beau aujourd'hui.", "Hoy hace buen tiempo y calor agradable.", "Hoje está quente e o tempo está bom.", "Oggi fa caldo e c'è bel tempo."],
      ["여름에는 비가 자주 와요.", "It often rains in summer.", "Im Sommer regnet es oft.", "夏はよく雨が降ります。", "夏天经常下雨。", "Il pleut souvent en été.", "En verano llueve a menudo.", "No verão chove com frequência.", "In estate piove spesso."],
    ],
  },
  {
    id: "colors-numbers",
    title: "색깔과 숫자",
    objective: "기본 색깔과 1부터 3까지의 숫자를 익혀 사물의 수와 색을 말합니다.",
    tip: "주변에서 색깔이 있는 물건을 찾아 숫자와 함께 말해 보세요.",
    words: [
      ["빨강", "red", "Rot", "赤", "红色", "rouge", "rojo", "vermelho", "rosso"],
      ["파랑", "blue", "Blau", "青", "蓝色", "bleu", "azul", "azul", "blu"],
      ["초록", "green", "Grün", "緑", "绿色", "vert", "verde", "verde", "verde"],
      ["하나", "one", "eins", "一", "一", "un", "uno", "um", "uno"],
      ["둘", "two", "zwei", "二", "二", "deux", "dos", "dois", "due"],
      ["셋", "three", "drei", "三", "三", "trois", "tres", "três", "tre"],
    ],
    sentences: [
      ["저는 빨강과 파랑을 좋아해요.", "I like red and blue.", "Ich mag Rot und Blau.", "赤と青が好きです。", "我喜欢红色和蓝色。", "J'aime le rouge et le bleu.", "Me gustan el rojo y el azul.", "Gosto de vermelho e azul.", "Mi piacciono il rosso e il blu."],
      ["사과 세 개와 바나나 두 개를 주세요.", "Three apples and two bananas, please.", "Drei Äpfel und zwei Bananen, bitte.", "りんごを三つとバナナを二つください。", "请给我三个苹果和两根香蕉。", "Trois pommes et deux bananes, s'il vous plaît.", "Tres manzanas y dos plátanos, por favor.", "Três maçãs e duas bananas, por favor.", "Tre mele e due banane, per favore."],
    ],
  },
  {
    id: "clothes-shopping",
    title: "옷과 쇼핑",
    objective: "옷과 신발 이름, 가격을 묻고 답하는 표현을 익힙니다.",
    tip: "물건의 이름과 가격을 함께 말하며 가게 대화를 연습해 보세요.",
    words: [
      ["옷", "clothes", "Kleidung", "服", "衣服", "vêtement", "ropa", "roupa", "vestiti"],
      ["셔츠", "shirt", "Hemd", "シャツ", "衬衫", "chemise", "camisa", "camisa", "camicia"],
      ["신발", "shoes", "Schuhe", "靴", "鞋子", "chaussures", "zapatos", "sapatos", "scarpe"],
      ["가격", "price", "Preis", "値段", "价格", "prix", "precio", "preço", "prezzo"],
      ["싸다", "to be cheap", "billig sein", "安い", "便宜", "être bon marché", "ser barato", "ser barato", "costare poco"],
      ["비싸다", "to be expensive", "teuer sein", "高い", "贵", "être cher", "ser caro", "ser caro", "costare molto"],
    ],
    sentences: [
      ["이 셔츠는 얼마예요?", "How much is this shirt?", "Wie viel kostet dieses Hemd?", "このシャツはいくらですか。", "这件衬衫多少钱？", "Combien coûte cette chemise ?", "¿Cuánto cuesta esta camisa?", "Quanto custa esta camisa?", "Quanto costa questa camicia?"],
      ["이 신발은 예쁘지만 조금 비싸요.", "These shoes are nice, but a little expensive.", "Diese Schuhe sind schön, aber etwas teuer.", "この靴はきれいですが、少し高いです。", "这双鞋很好看，但是有点贵。", "Ces chaussures sont jolies, mais un peu chères.", "Estos zapatos son bonitos, pero un poco caros.", "Estes sapatos são bonitos, mas um pouco caros.", "Queste scarpe sono belle, ma un po' costose."],
    ],
  },
  {
    id: "hobbies-sports",
    title: "취미와 운동",
    objective: "여가 시간에 즐기는 활동과 운동을 말하는 표현을 익힙니다.",
    tip: "좋아하는 활동을 두 가지 골라 짧은 문장으로 말해 보세요.",
    words: [
      ["음악", "music", "Musik", "音楽", "音乐", "musique", "música", "música", "musica"],
      ["영화", "movie", "Film", "映画", "电影", "film", "película", "filme", "film"],
      ["읽다", "to read", "lesen", "読む", "读", "lire", "leer", "ler", "leggere"],
      ["달리기", "running", "Laufen", "ランニング", "跑步", "course à pied", "correr", "corrida", "corsa"],
      ["축구", "soccer", "Fußball", "サッカー", "足球", "football", "fútbol", "futebol", "calcio"],
      ["수영", "swimming", "Schwimmen", "水泳", "游泳", "natation", "natación", "natação", "nuoto"],
    ],
    sentences: [
      ["주말에 음악을 듣고 영화를 봐요.", "I listen to music and watch movies on weekends.", "Am Wochenende höre ich Musik und sehe Filme.", "週末に音楽を聞いて、映画を見ます。", "周末我听音乐、看电影。", "Le week-end, j'écoute de la musique et je regarde des films.", "Los fines de semana escucho música y veo películas.", "Nos fins de semana, ouço música e vejo filmes.", "Nel fine settimana ascolto musica e guardo film."],
      ["저는 축구와 수영을 좋아해요.", "I like soccer and swimming.", "Ich mag Fußball und Schwimmen.", "サッカーと水泳が好きです。", "我喜欢足球和游泳。", "J'aime le football et la natation.", "Me gustan el fútbol y la natación.", "Gosto de futebol e natação.", "Mi piacciono il calcio e il nuoto."],
    ],
  },
  {
    id: "technology-communication",
    title: "디지털 생활",
    objective: "기기와 인터넷, 메시지에 관한 기본 단어와 표현을 익힙니다.",
    tip: "사진이나 메시지를 보내는 상황을 떠올려 표현을 연결해 보세요.",
    words: [
      ["컴퓨터", "computer", "Computer", "コンピューター", "电脑", "ordinateur", "computadora", "computador", "computer"],
      ["인터넷", "internet", "Internet", "インターネット", "互联网", "Internet", "internet", "internet", "internet"],
      ["메시지", "message", "Nachricht", "メッセージ", "消息", "message", "mensaje", "mensagem", "messaggio"],
      ["이메일", "email", "E-Mail", "メール", "电子邮件", "e-mail", "correo electrónico", "e-mail", "e-mail"],
      ["사진", "photo", "Foto", "写真", "照片", "photo", "foto", "foto", "foto"],
      ["보내다", "to send", "senden", "送る", "发送", "envoyer", "enviar", "enviar", "inviare"],
    ],
    sentences: [
      ["친구에게 사진을 메시지로 보내요.", "I send a photo to my friend by message.", "Ich sende meinem Freund ein Foto per Nachricht.", "友達に写真をメッセージで送ります。", "我用消息给朋友发照片。", "J'envoie une photo à mon ami par message.", "Le envío una foto a mi amigo por mensaje.", "Envio uma foto ao meu amigo por mensagem.", "Invio una foto al mio amico con un messaggio."],
      ["컴퓨터로 이메일을 확인해요.", "I check my email on the computer.", "Ich prüfe meine E-Mails am Computer.", "パソコンでメールを確認します。", "我用电脑查看电子邮件。", "Je consulte mes e-mails sur l'ordinateur.", "Reviso mi correo electrónico en la computadora.", "Verifico meu e-mail no computador.", "Controllo le e-mail sul computer."],
    ],
  },
  {
    id: "nature-animals",
    title: "자연과 동물",
    objective: "주변에서 만나는 동물과 자연의 장소를 나타내는 단어를 익힙니다.",
    tip: "공원이나 산책길에서 본 동물과 자연을 떠올려 보세요.",
    words: [
      ["동물", "animal", "Tier", "動物", "动物", "animal", "animal", "animal", "animale"],
      ["개", "dog", "Hund", "犬", "狗", "chien", "perro", "cachorro", "cane"],
      ["고양이", "cat", "Katze", "猫", "猫", "chat", "gato", "gato", "gatto"],
      ["나무", "tree", "Baum", "木", "树", "arbre", "árbol", "árvore", "albero"],
      ["꽃", "flower", "Blume", "花", "花", "fleur", "flor", "flor", "fiore"],
      ["강", "river", "Fluss", "川", "河", "rivière", "río", "rio", "fiume"],
    ],
    sentences: [
      ["공원에 나무와 꽃이 있어요.", "There are trees and flowers in the park.", "Im Park gibt es Bäume und Blumen.", "公園に木と花があります。", "公园里有树和花。", "Il y a des arbres et des fleurs dans le parc.", "Hay árboles y flores en el parque.", "Há árvores e flores no parque.", "Ci sono alberi e fiori nel parco."],
      ["강 근처에서 개를 산책시켜요.", "I walk the dog near the river.", "Ich gehe mit dem Hund in der Nähe des Flusses spazieren.", "川の近くで犬を散歩させます。", "我在河边遛狗。", "Je promène le chien près de la rivière.", "Paseo al perro cerca del río.", "Levo o cachorro para passear perto do rio.", "Porto il cane a passeggio vicino al fiume."],
    ],
  },
];

for (const language of languages) {
  const languageIndex = languages.indexOf(language);
  for (const lesson of extendedLessons) {
    language.lessons.push({
      id: lesson.id,
      title: lesson.title,
      objective: lesson.objective,
      tip: lesson.tip,
      words: lesson.words.map((translations) => ({
        word: translations[languageIndex],
        meaning: language.id === "ko" ? translations[1] : translations[0],
        pronunciation: "",
      })),
      sentences: lesson.sentences.map((translations) => ({
        text: translations[languageIndex],
        meaning: language.id === "ko" ? translations[1] : translations[0],
      })),
    });
  }
}

const dictionaryEntries = languages[0].lessons.flatMap((lesson) =>
  lesson.words.map((_, index) => ({
    category: lesson.title,
    words: Object.fromEntries(languages.map((language) => [
      language.id,
      language.lessons.find((entry) => entry.id === lesson.id).words[index],
    ])),
  }))
);

const STORAGE_KEY = "lingua-learning-progress-v1";
const today = new Date();
const dateKey = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
const savedProgress = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
const savedDailyGoal = Number(savedProgress.dailyGoal);
const progress = {
  learned: savedProgress.learned || {},
  today: savedProgress.date === dateKey ? savedProgress.today || {} : {},
  dailyGoal: Number.isInteger(savedDailyGoal) && savedDailyGoal >= 1 && savedDailyGoal <= 100
    ? savedDailyGoal
    : 10,
  review: savedProgress.review || {},
  reviewSchedule: savedProgress.reviewSchedule || {},
  activityDates: savedProgress.activityDates || [],
  customLessons: savedProgress.customLessons || {},
};

let selectedLanguage = "en";
let selectedLesson = "basics";
let sourceLanguage = "ko";
let mode = "cards";
let cardIndex = 0;
let phraseIndex = 0;
let sentenceIndex = 0;
let dictationType = "word";
let dictationIndex = 0;
let dictationAnswered = false;
let writingSetId = "hiragana";
let writingIndex = 0;
let reviewIndex = 0;
let isRevealed = false;
let isWriting = false;
let quizItem = null;
let quizAnswered = false;
let feedbackText = "";
let feedbackTone = "";

const languageSelect = document.querySelector("#language-select");
const lessonPanel = document.querySelector("#lesson-panel");
const sourceLanguageSelect = document.querySelector("#source-language-select");
const translationTargetSelect = document.querySelector("#translation-target-select");
const dailyGoalInput = document.querySelector("#daily-goal-input");
const dictionaryForm = document.querySelector("#dictionary-form");
const dictionaryQuery = document.querySelector("#dictionary-query");
const dictionaryResults = document.querySelector("#dictionary-results");
const customLessonPanel = document.querySelector("#custom-lesson-builder");
const contentSearchForm = document.querySelector("#content-search-form");
const contentQuery = document.querySelector("#content-query");
const contentSuggestions = document.querySelector("#content-suggestions");
const contentResults = document.querySelector("#content-results");
const contentStatus = document.querySelector("#content-search-status");
const readingSourceLinks = document.querySelector("#reading-source-links");
const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
let activeSearchController = null;
let activeContentSearchController = null;
let contentMode = "music";
const customLessonDrafts = {};

const musicSuggestions = {
  ko: ["밤편지 - 아이유", "Dynamite - BTS", "벚꽃 엔딩 - 버스커버스커"],
  en: ["Here Comes the Sun - The Beatles", "Count on Me - Bruno Mars", "Flowers - Miley Cyrus"],
  de: ["Moskau - Dschinghis Khan", "Erika", "99 Luftballons - Nena"],
  ja: ["Bad Apple!!", "Lemon - 米津玄師", "夜に駆ける - YOASOBI"],
  zh: ["月亮代表我的心", "童话 - 光良", "稻香 - 周杰伦"],
  fr: ["La vie en rose - Édith Piaf", "Alors on danse - Stromae", "Dernière danse - Indila"],
  es: ["Vivir mi vida - Marc Anthony", "La camisa negra - Juanes", "Despacito - Luis Fonsi"],
  pt: ["Garota de Ipanema", "Aquarela - Toquinho", "Ai Se Eu Te Pego - Michel Teló"],
  it: ["Volare - Domenico Modugno", "Azzurro - Adriano Celentano", "Con te partirò - Andrea Bocelli"],
};

const readingSuggestions = {
  ko: ["우주 탐사", "한국의 역사", "동물의 세계"],
  en: ["space exploration", "Japanese culture", "animals"],
  de: ["Weltraum", "japanische Kultur", "Tiere"],
  ja: ["宇宙", "ドイツの歴史", "動物"],
  zh: ["太空探索", "日本文化", "动物"],
  fr: ["exploration spatiale", "culture japonaise", "animaux"],
  es: ["exploración espacial", "cultura japonesa", "animales"],
  pt: ["exploração espacial", "cultura japonesa", "animais"],
  it: ["esplorazione spaziale", "cultura giapponese", "animali"],
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function normalizeDictationAnswer(value) {
  return value
    .normalize("NFC")
    .toLocaleLowerCase()
    .replace(/[\p{P}\p{S}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function currentLanguage() {
  return languages.find((language) => language.id === selectedLanguage);
}

function allLessons(language = currentLanguage()) {
  return [...language.lessons, ...(progress.customLessons[language.id] || [])];
}

function currentCustomLessonDraft() {
  return customLessonDrafts[selectedLanguage] || (customLessonDrafts[selectedLanguage] = []);
}

function normalizeDictionaryTerm(value) {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function findLocalDictionaryEntries(query, languageId) {
  const normalizedQuery = normalizeDictionaryTerm(query);
  if (!normalizedQuery) return [];

  const matches = dictionaryEntries
    .map((entry) => ({ entry, word: entry.words[languageId] }))
    .filter(({ word }) => normalizeDictionaryTerm(word.word).includes(normalizedQuery));
  const exactMatches = matches.filter(({ word }) => normalizeDictionaryTerm(word.word) === normalizedQuery);
  return (exactMatches.length ? exactMatches : matches).slice(0, 8).map(({ entry }) => ({
    category: entry.category,
    sourceText: entry.words[sourceLanguage].word,
    targetText: entry.words[selectedLanguage].word,
    pronunciation: entry.words[selectedLanguage].pronunciation,
    tag: "내장 사전",
  }));
}

function showDictionaryStatus(message, isError = false) {
  const status = document.createElement("p");
  status.className = `search-status${isError ? " is-error" : ""}`;
  status.textContent = message;
  dictionaryResults.replaceChildren(status);
}

function showDictionaryResults(entries) {
  const list = document.createElement("div");
  list.className = "dictionary-result-list";
  const sourceName = languages.find((language) => language.id === sourceLanguage).name;
  const targetName = currentLanguage().name;

  for (const entry of entries) {
    const card = document.createElement("article");
    card.className = "dictionary-result";

    const copy = document.createElement("div");
    copy.className = "dictionary-result-copy";
    const meta = document.createElement("div");
    meta.className = "dictionary-result-meta";
    const tag = document.createElement("span");
    tag.className = "dictionary-result-tag";
    tag.textContent = entry.tag;
    const category = document.createElement("span");
    category.textContent = `${entry.category} · ${sourceName} → ${targetName}`;
    meta.append(tag, category);

    const words = document.createElement("div");
    words.className = "dictionary-result-words";
    const sourceText = document.createElement("span");
    sourceText.textContent = entry.sourceText;
    const arrow = document.createElement("span");
    arrow.className = "dictionary-result-arrow";
    arrow.textContent = "→";
    const targetText = document.createElement("span");
    targetText.lang = selectedLanguage;
    targetText.textContent = entry.targetText;
    words.append(sourceText, arrow, targetText);
    copy.append(meta, words);

    if (entry.pronunciation) {
      const pronunciation = document.createElement("p");
      pronunciation.className = "dictionary-result-pronunciation";
      pronunciation.textContent = entry.pronunciation;
      copy.append(pronunciation);
    }

    const actions = document.createElement("div");
    actions.className = "dictionary-result-actions";
    const listenButton = document.createElement("button");
    listenButton.className = "button listen-button";
    listenButton.type = "button";
    listenButton.textContent = "🔊 듣기";
    listenButton.disabled = !canSpeak;
    listenButton.setAttribute("aria-label", `${targetName} 발음 듣기`);
    listenButton.addEventListener("click", () => speak(entry.targetText, selectedLanguage));
    const addButton = document.createElement("button");
    addButton.className = "button";
    addButton.type = "button";
    addButton.textContent = "내 레슨에 추가";
    addButton.addEventListener("click", () => addCustomLessonWord(entry));
    actions.append(listenButton, addButton);
    card.append(copy, actions);
    list.append(card);
  }

  dictionaryResults.replaceChildren(list);
}

function addCustomLessonWord(entry) {
  const word = entry.targetText.trim();
  const sourceLanguageName = languages.find((language) => language.id === sourceLanguage).native;
  addCustomLessonDraftItem({
    word,
    meaning: `${entry.sourceText.trim()} (${sourceLanguageName})`,
    pronunciation: entry.pronunciation || "",
  });
}

function addCustomLessonDraftItem(item) {
  const draft = currentCustomLessonDraft();
  const word = item.word.trim();
  const meaning = item.meaning.trim();
  if (!word || !meaning) {
    renderCustomLessonDraft("단어와 뜻을 모두 입력해 주세요.", true);
    return false;
  }
  const normalizedWord = word.normalize("NFC").toLocaleLowerCase();
  if (draft.some((draftItem) => draftItem.word.normalize("NFC").toLocaleLowerCase() === normalizedWord)) {
    renderCustomLessonDraft("이미 레슨에 담긴 단어예요.", true);
    return false;
  }
  if (draft.length >= 50) {
    renderCustomLessonDraft("레슨 하나에는 최대 50개 단어까지 담을 수 있어요.", true);
    return false;
  }
  draft.push({
    word,
    meaning,
    pronunciation: (item.pronunciation || "").trim(),
  });
  renderCustomLessonDraft(`‘${word}’를 레슨에 담았어요. 현재 ${draft.length}개예요.`);
  return true;
}

function renderCustomLessonDraft(message = "", isError = false) {
  const draft = currentCustomLessonDraft();
  const list = customLessonPanel.querySelector(".custom-lesson-draft-list");
  list.replaceChildren();
  draft.forEach((item, index) => {
    const row = document.createElement("li");
    row.className = "custom-lesson-draft-item";
    const wordInput = document.createElement("input");
    wordInput.className = "dictionary-input custom-draft-word";
    wordInput.type = "text";
    wordInput.maxLength = 100;
    wordInput.value = item.word;
    wordInput.dataset.draftIndex = String(index);
    wordInput.dataset.draftField = "word";
    wordInput.setAttribute("aria-label", `학습 단어 ${index + 1}`);
    const meaningInput = document.createElement("input");
    meaningInput.className = "dictionary-input custom-draft-meaning";
    meaningInput.type = "text";
    meaningInput.maxLength = 200;
    meaningInput.value = item.meaning;
    meaningInput.dataset.draftIndex = String(index);
    meaningInput.dataset.draftField = "meaning";
    meaningInput.setAttribute("aria-label", `학습 단어 ${index + 1}의 뜻`);
    const removeButton = document.createElement("button");
    removeButton.className = "button";
    removeButton.type = "button";
    removeButton.dataset.removeDraftIndex = String(index);
    removeButton.textContent = "빼기";
    removeButton.setAttribute("aria-label", `${item.word} 레슨에서 빼기`);
    row.append(wordInput, meaningInput, removeButton);
    list.append(row);
  });
  customLessonPanel.querySelector('#custom-lesson-form button[type="submit"]').disabled = draft.length === 0;
  const status = customLessonPanel.querySelector("#custom-lesson-status");
  status.textContent = message || (draft.length
    ? `${draft.length}개 단어를 담았어요. 레슨 이름을 정하고 저장하세요.`
    : "사전에서 단어를 가져오거나 위 입력란에 단어와 뜻을 직접 적어 담아 보세요.");
  status.classList.toggle("is-error", isError);
}

function renderCustomLessonLibrary() {
  const lessons = progress.customLessons[selectedLanguage] || [];
  const list = customLessonPanel.querySelector("#custom-lesson-list");
  if (!lessons.length) {
    list.innerHTML = '<p class="search-status">아직 저장한 개인 레슨이 없어요.</p>';
    return;
  }
  list.innerHTML = lessons.map((lesson) => `
    <article class="custom-lesson-entry">
      <div>
        <strong>${escapeHTML(lesson.title)}</strong>
        <span>${lesson.words.length}개 단어 · ${escapeHTML(currentLanguage().native)}</span>
      </div>
      <div class="custom-lesson-entry-actions">
        <button class="button button-primary" type="button" data-open-custom-lesson="${escapeHTML(lesson.id)}">학습하기</button>
        <button class="button" type="button" data-delete-custom-lesson="${escapeHTML(lesson.id)}">삭제</button>
      </div>
    </article>
  `).join("");
}

function resetDictionarySearch(message) {
  if (activeSearchController) {
    activeSearchController.abort();
    activeSearchController = null;
  }
  showDictionaryStatus(message);
}

async function lookupOnlineTranslation(query, fromLanguage, toLanguage, signal) {
  const apiCodes = { ko: "ko", en: "en", de: "de", ja: "ja", zh: "zh-CN", fr: "fr", es: "es", pt: "pt-BR", it: "it" };
  const params = new URLSearchParams({
    q: query,
    langpair: `${apiCodes[fromLanguage]}|${apiCodes[toLanguage]}`,
  });
  const response = await fetch(`https://api.mymemory.translated.net/get?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`번역 서비스 응답 오류 (${response.status})`);
  }

  const result = await response.json();
  const translatedText = result?.responseData?.translatedText;
  if (result?.responseStatus !== 200 || typeof translatedText !== "string" || !translatedText.trim()) {
    const details = typeof result?.responseDetails === "string" ? result.responseDetails : "번역 결과를 찾지 못했습니다.";
    throw new Error(details);
  }
  return translatedText.trim();
}

function renderContentSuggestions() {
  const suggestions = (contentMode === "music" ? musicSuggestions : readingSuggestions)[selectedLanguage];
  contentSuggestions.replaceChildren();
  suggestions.forEach((suggestion) => {
    const button = document.createElement("button");
    button.className = "content-suggestion";
    button.type = "button";
    button.textContent = suggestion;
    button.addEventListener("click", () => {
      contentQuery.value = suggestion;
      contentSearchForm.requestSubmit();
    });
    contentSuggestions.append(button);
  });
}

function renderGrammarBite() {
  const bites = grammarBites[selectedLanguage];
  const bite = bites[grammarIndex % bites.length];
  document.querySelector("#grammar-count").textContent = `문법 ${grammarIndex % bites.length + 1} / ${bites.length}`;
  document.querySelector("#grammar-pattern").textContent = bite.pattern;
  document.querySelector("#grammar-rule").textContent = bite.rule;
  const example = document.querySelector("#grammar-example");
  example.textContent = bite.example;
  example.lang = selectedLanguage;
  document.querySelector("#grammar-meaning").textContent = bite.meaning;
}

function setContentMode(nextMode) {
  contentMode = nextMode;
  document.querySelectorAll(".content-tab").forEach((button) => {
    const active = button.dataset.contentType === nextMode;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  contentQuery.placeholder = nextMode === "music"
    ? "노래 제목이나 가수 이름을 검색하세요"
    : "읽고 싶은 주제나 글 제목을 검색하세요";
  contentSearchForm.querySelector('button[type="submit"]').textContent = nextMode === "music" ? "노래 찾기" : "글 찾기";
  contentResults.replaceChildren();
  readingSourceLinks.replaceChildren();
  contentStatus.textContent = "추천 검색어나 직접 입력한 검색어로 찾아보세요.";
  contentStatus.classList.remove("is-error");
  renderContentSuggestions();
}

function addExternalLink(container, label, href) {
  const link = document.createElement("a");
  link.className = "button";
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = label;
  container.append(link);
}

const musicCountries = { ko: "KR", en: "US", de: "DE", ja: "JP", zh: "TW", fr: "FR", es: "ES", pt: "BR", it: "IT" };

// Deezer의 API는 CORS를 허용하지 않아 JSONP로 호출합니다. 미리듣기는 모든 브라우저에서 재생되는 MP3입니다.
function deezerJsonp(url, signal) {
  return new Promise((resolve, reject) => {
    const callbackName = `deezerCallback${Date.now()}${Math.floor(Math.random() * 1e6)}`;
    const script = document.createElement("script");
    const cleanup = () => {
      clearTimeout(timer);
      delete window[callbackName];
      script.remove();
      signal?.removeEventListener("abort", onAbort);
    };
    const onAbort = () => { cleanup(); reject(new DOMException("Aborted", "AbortError")); };
    const timer = setTimeout(() => { cleanup(); reject(new Error("Deezer 응답 시간이 초과되었습니다.")); }, 8000);
    window[callbackName] = (data) => { cleanup(); resolve(data); };
    script.onerror = () => { cleanup(); reject(new Error("Deezer에 연결하지 못했습니다.")); };
    signal?.addEventListener("abort", onAbort);
    script.src = `${url}&output=jsonp&callback=${callbackName}`;
    document.head.append(script);
  });
}

async function searchDeezerTracks(query, signal) {
  const data = await deezerJsonp(`https://api.deezer.com/search?${new URLSearchParams({ q: query, limit: "8" })}`, signal);
  if (!Array.isArray(data?.data)) throw new Error("Deezer 검색 결과 형식이 올바르지 않습니다.");
  return data.data.filter((track) => track.preview).map((track) => ({
    title: track.title,
    artist: track.artist?.name || "",
    album: track.album?.title || "",
    artwork: track.album?.cover_medium || "",
    previewUrl: track.preview,
    deezerId: track.id,
  }));
}

async function searchItunesTracks(query, country, signal) {
  const params = new URLSearchParams({ term: query, media: "music", entity: "song", limit: "8", country });
  const response = await fetch(`https://itunes.apple.com/search?${params}`, { signal });
  if (!response.ok) throw new Error(`음악 검색 응답 오류 (${response.status})`);
  const data = await response.json();
  if (!Array.isArray(data?.results)) throw new Error("검색 결과 형식이 올바르지 않습니다.");
  return data.results.filter((track) => track.previewUrl).map((track) => ({
    title: track.trackName,
    artist: track.artistName || "",
    album: track.collectionName || "",
    artwork: track.artworkUrl100 || "",
    previewUrl: track.previewUrl,
  }));
}

const pipedInstances = ["https://api.piped.private.coffee", "https://pipedapi.kavin.rocks"];

async function findYoutubeVideoId(query) {
  for (const base of pipedInstances) {
    try {
      const response = await fetch(`${base}/search?${new URLSearchParams({ q: query, filter: "videos" })}`);
      if (!response.ok) continue;
      const data = await response.json();
      const id = data?.items?.map((item) => /[?&]v=([\w-]{11})/.exec(item.url || "")?.[1]).find(Boolean);
      if (id) return id;
    } catch {
      // 다음 인스턴스를 시도합니다.
    }
  }
  throw new Error("YouTube 영상을 찾지 못했습니다.");
}

async function searchMusic(query, languageId, signal) {
  try {
    const tracks = await searchDeezerTracks(query, signal);
    if (tracks.length) return tracks;
  } catch (error) {
    if (error && typeof error === "object" && error.name === "AbortError") throw error;
  }
  const country = musicCountries[languageId] || "US";
  const tracks = await searchItunesTracks(query, country, signal);
  return tracks.length || country === "US" ? tracks : searchItunesTracks(query, "US", signal);
}

function renderMusicResults(tracks, query) {
  contentResults.replaceChildren();
  tracks.forEach((track) => {
    const card = document.createElement("article");
    card.className = "content-result content-result-media";
    if (track.artwork) {
      const art = document.createElement("img");
      art.className = "content-artwork";
      art.src = track.artwork;
      art.alt = "";
      art.loading = "lazy";
      card.append(art);
    }
    const copy = document.createElement("div");
    copy.className = "content-result-copy";
    const title = document.createElement("strong");
    title.textContent = track.title;
    const details = document.createElement("span");
    details.textContent = [track.artist, track.album].filter(Boolean).join(" · ");
    const audio = document.createElement("audio");
    audio.controls = true;
    audio.preload = "none";
    audio.src = track.previewUrl;
    audio.setAttribute("aria-label", `${track.title} 30초 미리듣기`);
    audio.addEventListener("play", () => {
      contentResults.querySelectorAll("audio").forEach((other) => { if (other !== audio) other.pause(); });
    });
    const playbackError = document.createElement("span");
    playbackError.className = "playback-error";
    audio.addEventListener("error", () => {
      playbackError.textContent = "이 브라우저에서는 이 미리듣기를 재생할 수 없어요. 아래 Spotify·YouTube Music 링크를 이용해 주세요.";
    });
    audio.addEventListener("playing", () => { playbackError.textContent = ""; });
    copy.append(title, details, audio, playbackError);
    if (track.deezerId) {
      const fullButton = document.createElement("button");
      fullButton.type = "button";
      fullButton.className = "button";
      fullButton.textContent = "▶ 전체 듣기 (Deezer)";
      fullButton.addEventListener("click", () => {
        audio.pause();
        const frame = document.createElement("iframe");
        frame.className = "deezer-player";
        frame.title = `${track.title} 전체 재생`;
        frame.src = `https://widget.deezer.com/widget/auto/track/${track.deezerId}`;
        frame.allow = "encrypted-media; clipboard-write";
        frame.height = "150";
        const note = document.createElement("span");
        note.textContent = "Deezer에 로그인(무료 계정 가능)하면 곡 전체를 들을 수 있어요.";
        fullButton.replaceWith(frame, note);
      });
      copy.append(fullButton);
    }
    const youtubeButton = document.createElement("button");
    youtubeButton.type = "button";
    youtubeButton.className = "button";
    youtubeButton.textContent = "▶ YouTube로 전체 듣기";
    youtubeButton.addEventListener("click", async () => {
      audio.pause();
      youtubeButton.disabled = true;
      youtubeButton.textContent = "영상 찾는 중…";
      try {
        const videoId = await findYoutubeVideoId(`${track.artist} ${track.title}`);
        const frame = document.createElement("iframe");
        frame.className = "deezer-player";
        frame.title = `${track.title} YouTube 재생`;
        frame.src = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
        frame.allow = "autoplay; encrypted-media; picture-in-picture";
        frame.allowFullscreen = true;
        frame.referrerPolicy = "strict-origin-when-cross-origin";
        frame.height = "220";
        youtubeButton.replaceWith(frame);
      } catch {
        youtubeButton.disabled = false;
        youtubeButton.textContent = "▶ YouTube로 전체 듣기";
        playbackError.textContent = "YouTube 영상을 찾지 못했어요. 아래 YouTube Music 링크를 이용해 주세요.";
      }
    });
    copy.append(youtubeButton);
    card.append(copy);
    contentResults.append(card);
  });
  showMusicSearchLinks(query, true);
}

function showMusicSearchLinks(query, append = false) {
  const encodedQuery = encodeURIComponent(query);
  const card = document.createElement("article");
  card.className = "content-result";
  const copy = document.createElement("div");
  copy.className = "content-result-copy";
  const title = document.createElement("strong");
  title.textContent = query;
  const details = document.createElement("span");
  details.textContent = `${currentLanguage().native} 노래 검색`;
  copy.append(title, details);
  const actions = document.createElement("div");
  actions.className = "content-result-actions";
  addExternalLink(actions, "Spotify에서 열기", `https://open.spotify.com/search/${encodedQuery}`);
  addExternalLink(actions, "YouTube Music에서 열기", `https://music.youtube.com/search?q=${encodedQuery}`);
  card.append(copy, actions);
  if (append) contentResults.append(card);
  else contentResults.replaceChildren(card);
}

function showReadingSourceLinks(query) {
  const encodedQuery = encodeURIComponent(query);
  addExternalLink(
    readingSourceLinks,
    "Wikisource에서 원문 검색",
    `https://${selectedLanguage}.wikisource.org/wiki/Special:Search?search=${encodedQuery}`,
  );
  addExternalLink(
    readingSourceLinks,
    "Project Gutenberg 검색",
    `https://www.gutenberg.org/ebooks/search/?query=${encodedQuery}`,
  );
}

async function searchReading(query, languageId, signal) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrlimit: "5",
    prop: "extracts",
    exintro: "1",
    explaintext: "1",
    exchars: "1200",
    exlimit: "5",
    format: "json",
    origin: "*",
  });
  const response = await fetch(`https://${languageId}.wikipedia.org/w/api.php?${params}`, { signal });
  if (!response.ok) throw new Error(`Wikipedia 응답 오류 (${response.status})`);
  const data = await response.json();
  if (!data?.query) return [];
  return Object.values(data.query.pages || {}).sort((a, b) => a.index - b.index);
}

function currentLesson() {
  return allLessons().find((lesson) => lesson.id === selectedLesson);
}

function currentWritingSet() {
  const sets = writingSets[selectedLanguage] || [];
  return sets.find((set) => set.id === writingSetId) || sets[0] || null;
}

function currentWritingCharacter() {
  const set = currentWritingSet();
  if (!set) return null;
  const entry = set.characters[writingIndex % set.characters.length];
  return {
    character: entry[0],
    reading: entry[1],
    meaning: entry.length === 4 ? entry[2] : "",
    strokes: entry.length === 4 ? entry[3] : entry[2],
  };
}

function currentWords() {
  return currentLesson().words;
}

function allWords(language = currentLanguage()) {
  return allLessons(language).flatMap((lesson) => lesson.words);
}

function currentLearned() {
  return progress.learned[selectedLanguage] || [];
}

function currentReview() {
  return scheduledReviewWords()
    .filter((word) => (progress.reviewSchedule[selectedLanguage]?.[word]?.dueAt || dateKey) <= dateKey);
}

function scheduledReviewWords(language = selectedLanguage) {
  const savedWords = progress.review[language] || [];
  return savedWords.filter((word) => allWords(currentLanguageFor(language)).some((item) => item.word === word));
}

function currentLanguageFor(languageId) {
  return languages.find((language) => language.id === languageId);
}

function nextReviewDate() {
  const futureDates = scheduledReviewWords()
    .map((word) => progress.reviewSchedule[selectedLanguage]?.[word]?.dueAt || dateKey)
    .filter((dueAt) => dueAt > dateKey)
    .sort();
  return futureDates[0] || null;
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    learned: progress.learned,
    today: progress.today,
    dailyGoal: progress.dailyGoal,
    review: progress.review,
    reviewSchedule: progress.reviewSchedule,
    activityDates: progress.activityDates,
    customLessons: progress.customLessons,
    date: dateKey,
  }));
}

function recordActivity() {
  if (!progress.activityDates.includes(dateKey)) {
    progress.activityDates.push(dateKey);
  }
  saveProgress();
}

function recordLearned(word) {
  const key = `${selectedLanguage}:${word}`;
  if (!currentLearned().includes(word)) {
    progress.learned[selectedLanguage] = [...currentLearned(), word];
    progress.today[key] = true;
    recordActivity();
  }
  updateStats();
}

function addToReview(word) {
  progress.review[selectedLanguage] = [...new Set([...scheduledReviewWords(), word])];
  progress.reviewSchedule[selectedLanguage] ||= {};
  progress.reviewSchedule[selectedLanguage][word] = { dueAt: dateKey, intervalDays: 0, repetitions: 0 };
  recordActivity();
  updateStats();
}

function reviewIntervalFor(rating, previousIntervalDays = 0) {
  const intervals = {
    again: 1,
    hard: Math.max(2, Math.ceil(previousIntervalDays * 1.3)),
    good: previousIntervalDays ? previousIntervalDays * 2 : 4,
    easy: previousIntervalDays ? previousIntervalDays * 3 : 7,
  };
  return intervals[rating];
}

function scheduleReview(word, rating) {
  const previous = progress.reviewSchedule[selectedLanguage]?.[word] || { intervalDays: 0, repetitions: 0 };
  const intervalDays = reviewIntervalFor(rating, previous.intervalDays);
  const dueDate = new Date(`${dateKey}T12:00:00`);
  dueDate.setDate(dueDate.getDate() + intervalDays);
  progress.reviewSchedule[selectedLanguage] ||= {};
  progress.reviewSchedule[selectedLanguage][word] = {
    dueAt: `${dueDate.getFullYear()}-${String(dueDate.getMonth() + 1).padStart(2, "0")}-${String(dueDate.getDate()).padStart(2, "0")}`,
    intervalDays,
    repetitions: previous.repetitions + (rating === "again" ? 0 : 1),
  };
  saveProgress();
}

function speak(text, languageId = selectedLanguage) {
  if (!canSpeak) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = speechLocales[languageId];
  utterance.rate = 0.88;
  window.speechSynthesis.speak(utterance);
}

function updateStats() {
  const words = currentWords();
  const total = words.length;
  const learned = words.filter((item) => currentLearned().includes(item.word)).length;
  const activeDates = new Set(progress.activityDates);
  const cursor = new Date(`${dateKey}T00:00:00Z`);
  if (!activeDates.has(dateKey)) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let streak = 0;
  while (activeDates.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  document.querySelector("#learned-count").textContent = String(learned);
  const todayCount = Object.keys(progress.today).length;
  document.querySelector("#today-count").textContent = String(todayCount);
  const dailyGoalProgress = document.querySelector("#daily-goal-progress");
  dailyGoalProgress.max = progress.dailyGoal;
  dailyGoalProgress.value = Math.min(todayCount, progress.dailyGoal);
  dailyGoalInput.value = String(progress.dailyGoal);
  document.querySelector("#daily-goal-status").textContent = todayCount >= progress.dailyGoal
    ? `목표 달성! ${todayCount} / ${progress.dailyGoal}개`
    : `${todayCount} / ${progress.dailyGoal}개 · ${progress.dailyGoal - todayCount}개 더 배우면 달성`;
  document.querySelector("#daily-goal-panel").classList.toggle("is-complete", todayCount >= progress.dailyGoal);
  document.querySelector("#progress-bar").style.width = `${Math.min(100, (learned / total) * 100)}%`;
  document.querySelector("#streak-count").textContent = String(streak);
  document.querySelector("#streak-note").textContent = streak ? "꾸준함이 실력이 돼요" : "오늘 시작하면 기록돼요";
  document.querySelector("#review-count").textContent = String(currentReview().length);
}

function renderLanguageOptions() {
  languageSelect.innerHTML = languages.map((language) =>
    `<option value="${language.id}">${language.flag} ${language.native}</option>`
  ).join("");
  languageSelect.value = selectedLanguage;
  const translationLanguageOptions = languages.map((language) =>
    `<option value="${language.id}">${language.flag} ${language.native}</option>`
  ).join("");
  sourceLanguageSelect.innerHTML = translationLanguageOptions;
  translationTargetSelect.innerHTML = translationLanguageOptions;
  sourceLanguageSelect.value = sourceLanguage;
  translationTargetSelect.value = selectedLanguage;
  document.querySelector("#dictionary-word-count").textContent = String(dictionaryEntries.length * languages.length);

  const lessons = allLessons();
  if (!lessons.some((lesson) => lesson.id === selectedLesson)) {
    selectedLesson = lessons[0].id;
  }
  document.querySelector("#lesson-select").innerHTML = lessons.map((lesson) =>
    `<option value="${escapeHTML(lesson.id)}">${escapeHTML(lesson.title)} · ${lesson.words.length}단어</option>`
  ).join("");
  document.querySelector("#lesson-select").value = selectedLesson;

  document.querySelector("#language-list").innerHTML = languages.map((language) => `
    <button class="language-option ${language.id === selectedLanguage ? "is-selected" : ""}" data-language="${language.id}" aria-pressed="${language.id === selectedLanguage}">
      <span class="language-flag" aria-hidden="true">${language.flag}</span>
      <span class="language-name">${language.name}<span class="language-subtitle">${language.course}</span></span>
      <span class="language-check" aria-hidden="true">${language.id === selectedLanguage ? "●" : ""}</span>
    </button>
  `).join("");
}

function renderCards() {
  const words = currentWords();
  const item = words[cardIndex % words.length];
  const learned = currentLearned().includes(item.word);
  lessonPanel.innerHTML = `
    <div class="lesson-topline"><span>${escapeHTML(currentLesson().title)}</span><span class="lesson-counter">${(cardIndex % words.length) + 1} / ${words.length}</span></div>
    <div class="lesson-tip"><strong>연습 팁</strong><p>${escapeHTML(currentLesson().tip)}</p></div>
    <div class="flashcard-content">
      <span class="phrase-tag">${learned ? "익힌 단어 · 다시 떠올려 보세요" : "오늘의 단어"}</span>
      <p class="target-word" lang="${selectedLanguage}">${escapeHTML(item.word)}</p>
      ${item.pronunciation ? `<p class="pronunciation">${escapeHTML(item.pronunciation)}</p>` : ""}
      <button class="button listen-button" data-action="speak" data-speech-text="${escapeHTML(item.word)}" ${canSpeak ? "" : "disabled"}>🔊 발음 듣기</button>
      <p class="meaning ${isRevealed ? "" : "is-hidden"}">${isRevealed ? escapeHTML(item.meaning) : "뜻을 떠올려 보세요"}</p>
      ${isRevealed && item.example ? `<p class="example-line">${escapeHTML(item.example)}<br />${escapeHTML(item.exampleMeaning || "")}</p>` : ""}
    </div>
    <div class="card-actions">
      ${isRevealed
        ? `<button class="button" data-action="review">어려웠어요 · 복습에 담기</button>
          <button class="button button-primary" data-action="${learned ? "next" : "known"}">${learned ? "다음 단어 →" : "기억났어요 · 다음 단어"}</button>`
        : `<button class="button button-primary" data-action="reveal">뜻을 떠올리고 확인하기</button>
          <button class="button" data-action="next">건너뛰기</button>`}
    </div>
    <p class="feedback">${feedbackText}</p>
  `;
}

function renderPhrases() {
  const phrases = currentLanguage().phrases;
  const item = phrases[phraseIndex % phrases.length];
  lessonPanel.innerHTML = `
    <div class="lesson-topline"><span>${currentLanguage().course} · 바로 쓰는 표현</span><span class="lesson-counter">${(phraseIndex % phrases.length) + 1} / ${phrases.length}</span></div>
    <div class="phrase-content">
      <span class="phrase-tag">실생활 회화</span>
      <p class="target-word" lang="${selectedLanguage}">${item.word}</p>
      <p class="pronunciation">${item.pronunciation}</p>
      <button class="button listen-button" data-action="speak" data-speech-text="${item.word}" ${canSpeak ? "" : "disabled"}>🔊 발음 듣기</button>
      <p class="meaning">${item.meaning}</p>
      <p class="example-line">${item.example}<br />${item.exampleMeaning}</p>
    </div>
    <div class="card-actions"><button class="button button-primary" data-action="next-phrase">다음 표현 →</button></div>
  `;
}

function renderSentences() {
  const sentences = currentLesson().sentences;
  if (!sentences.length) {
    lessonPanel.innerHTML = `
      <div class="empty-review">
        <span class="empty-review-icon" aria-hidden="true">✎</span>
        <h3>이 레슨에는 연습 문장이 없어요</h3>
        <p>단어 카드와 받아쓰기로 먼저 연습하고, 문장 연습은 다른 레슨에서 이어가세요.</p>
        <button class="button button-primary" data-action="go-cards">단어 카드로 가기</button>
      </div>
    `;
    return;
  }
  const item = sentences[sentenceIndex % sentences.length];
  lessonPanel.innerHTML = `
    <div class="lesson-topline"><span>${currentLesson().title} · 문장 연습</span><span class="lesson-counter">${(sentenceIndex % sentences.length) + 1} / ${sentences.length}</span></div>
    <div class="lesson-tip"><strong>연습 팁</strong><p>이번 레슨 단어가 문장 안에서 어떻게 쓰이는지 읽고 따라 말해 보세요.</p></div>
    <div class="phrase-content">
      <span class="phrase-tag">이번 레슨 문장</span>
      <p class="target-word" lang="${selectedLanguage}">${item.text}</p>
      <button class="button listen-button" data-action="speak" data-speech-text="${item.text}" ${canSpeak ? "" : "disabled"}>🔊 문장 듣기</button>
      <p class="meaning ${isRevealed ? "" : "is-hidden"}">${isRevealed ? item.meaning : "문장의 뜻을 먼저 떠올려 보세요."}</p>
    </div>
    <div class="card-actions">
      <button class="button" data-action="sentence-reveal">${isRevealed ? "해석 숨기기" : "해석 확인하기"}</button>
      <button class="button button-primary" data-action="next-sentence">다음 문장 →</button>
    </div>
  `;
}

function currentDictationItems() {
  if (dictationType === "sentence" && currentLesson().sentences.length) {
    return currentLesson().sentences.map((item) => ({
      text: item.text,
      meaning: item.meaning,
    }));
  }
  return currentWords().map((item) => ({
    text: item.word,
    meaning: item.meaning,
  }));
}

function renderDictation() {
  if (dictationType === "sentence" && !currentLesson().sentences.length) {
    dictationType = "word";
  }
  const items = currentDictationItems();
  const item = items[dictationIndex % items.length];
  lessonPanel.innerHTML = `
    <div class="lesson-topline"><span>${escapeHTML(currentLesson().title)} · 받아쓰기</span><span class="lesson-counter">${dictationIndex % items.length + 1} / ${items.length}</span></div>
    <div class="dictation-toolbar">
      <label for="dictation-type">연습할 내용</label>
      <select id="dictation-type">
        <option value="word" ${dictationType === "word" ? "selected" : ""}>단어</option>
        ${currentLesson().sentences.length ? `<option value="sentence" ${dictationType === "sentence" ? "selected" : ""}>문장</option>` : ""}
      </select>
    </div>
    <div class="lesson-tip"><strong>하는 법</strong><p>먼저 소리를 듣고 답을 입력해 보세요. 정답은 채점한 뒤 확인할 수 있어요.</p></div>
    <div class="dictation-prompt">
      <span class="phrase-tag">${dictationType === "sentence" ? "문장을 듣고 입력하세요" : "단어를 듣고 입력하세요"}</span>
      <button class="button listen-button" data-action="dictation-listen" ${canSpeak ? "" : "disabled"}>🔊 ${dictationAnswered ? "다시 듣기" : "듣고 입력하기"}</button>
      ${!canSpeak ? `<p class="search-status is-error">이 브라우저는 음성 재생을 지원하지 않아 받아쓰기를 할 수 없어요.</p>` : ""}
    </div>
    <form id="dictation-form" class="dictation-form">
      <label for="dictation-answer">들은 내용을 입력하세요</label>
      <input id="dictation-answer" name="answer" class="dictionary-input dictation-input" type="text" lang="${selectedLanguage}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="여기에 답을 입력하세요" ${dictationAnswered || !canSpeak ? "disabled" : ""} required />
      ${dictationAnswered
        ? `<p class="dictation-answer"><strong>정답</strong><span lang="${selectedLanguage}">${escapeHTML(item.text)}</span><span>${escapeHTML(item.meaning)}</span></p>`
        : ""}
      <p class="feedback" aria-live="polite">${escapeHTML(feedbackText)}</p>
      <div class="card-actions">
        ${dictationAnswered
          ? `<button class="button button-primary" type="button" data-action="new-dictation">다음 받아쓰기 →</button>`
          : `<button class="button button-primary" type="submit" ${canSpeak ? "" : "disabled"}>채점하기</button>`}
      </div>
    </form>
  `;
}

function renderSpeakingPractice() {
  const words = currentWords();
  const item = words[speakingIndex % words.length];
  lessonPanel.innerHTML = `
    <div class="lesson-topline"><span>${escapeHTML(currentLesson().title)} · 말하기 연습</span><span class="lesson-counter">${speakingIndex % words.length + 1} / ${words.length}</span></div>
    <div class="lesson-tip"><strong>하는 법</strong><p>먼저 발음을 듣고 따라 말한 뒤, 마이크 버튼을 눌러 인식 결과를 확인해 보세요.</p></div>
    <div class="flashcard-content">
      <p class="target-word" lang="${selectedLanguage}">${escapeHTML(item.word)}</p>
      ${item.pronunciation ? `<p class="pronunciation">${escapeHTML(item.pronunciation)}</p>` : ""}
      <p class="meaning">${escapeHTML(item.meaning)}</p>
      <div class="speaking-actions">
        <button class="button listen-button" data-action="speech-listen" ${canSpeak ? "" : "disabled"}>🔊 먼저 듣기</button>
        <button class="button button-primary" data-action="speech-practice" ${canRecognizeSpeech ? "" : "disabled"}>🎙️ 따라 말하기</button>
      </div>
      ${!canRecognizeSpeech ? `<p class="search-status">이 브라우저에서는 음성 인식을 지원하지 않아요. 발음을 듣고 직접 따라 말해 보세요.</p>` : ""}
      <p class="feedback" aria-live="polite">${escapeHTML(speechPracticeStatus)}</p>
    </div>
    <div class="card-actions">
      <button class="button" data-action="speech-next">다른 단어 →</button>
    </div>
    <p class="privacy-note">음성 인식은 마이크 권한을 사용하며 브라우저 음성 서비스에서 처리될 수 있어요. 음성은 앱에 저장하지 않습니다.</p>
  `;
}

function stopSpeechPractice() {
  if (!activeSpeechRecognition) return;
  const recognition = activeSpeechRecognition;
  activeSpeechRecognition = null;
  recognition.abort();
}

function startSpeechPractice(expectedText) {
  if (!canRecognizeSpeech) {
    speechPracticeStatus = "이 브라우저에서는 음성 인식을 지원하지 않아요.";
    renderSpeakingPractice();
    return;
  }
  stopSpeechPractice();
  const recognition = new SpeechRecognition();
  recognition.lang = speechLocales[selectedLanguage];
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  activeSpeechRecognition = recognition;
  speechPracticeStatus = "듣고 있어요. 또렷하게 한 번 말해 보세요.";
  renderSpeakingPractice();

  recognition.onresult = (event) => {
    if (activeSpeechRecognition !== recognition) return;
    const transcript = event.results[0][0].transcript.trim();
    const isCorrect = normalizeDictationAnswer(transcript) === normalizeDictationAnswer(expectedText);
    speechPracticeStatus = isCorrect
      ? `잘했어요! 인식한 발음: ${transcript}`
      : `인식한 말: ${transcript || "음성이 없어요"}. 천천히 다시 따라 해 보세요.`;
    activeSpeechRecognition = null;
    if (isCorrect) recordLearned(expectedText);
    renderSpeakingPractice();
  };
  recognition.onerror = (event) => {
    if (activeSpeechRecognition !== recognition) return;
    activeSpeechRecognition = null;
    speechPracticeStatus = event.error === "not-allowed"
      ? "마이크 권한이 없어 연습을 시작하지 못했어요. 브라우저 설정에서 마이크 권한을 확인해 주세요."
      : `음성 인식 오류: ${event.error}. 다시 시도하거나 발음을 듣고 따라 말해 보세요.`;
    if (mode === "speaking") renderSpeakingPractice();
  };
  recognition.onend = () => {
    if (activeSpeechRecognition !== recognition) return;
    activeSpeechRecognition = null;
    if (speechPracticeStatus.startsWith("듣고 있어요")) {
      speechPracticeStatus = "음성을 듣지 못했어요. 마이크를 확인하고 다시 시도해 주세요.";
      if (mode === "speaking") renderSpeakingPractice();
    }
  };
  try {
    recognition.start();
  } catch (error) {
    activeSpeechRecognition = null;
    const detail = error instanceof Error ? error.message : "알 수 없는 오류";
    speechPracticeStatus = `음성 인식을 시작하지 못했습니다. ${detail}`;
    renderSpeakingPractice();
  }
}

function renderWritingPractice() {
  const sets = writingSets[selectedLanguage] || [];
  if (!sets.length) {
    lessonPanel.innerHTML = `
      <div class="empty-review writing-unavailable">
        <span class="empty-review-icon" aria-hidden="true">あ</span>
        <h3>일본어·중국어 문자 연습</h3>
        <p>학습 언어를 일본어나 중국어로 바꾸면 문자 쓰기를 연습할 수 있어요.</p>
      </div>
    `;
    return;
  }

  const set = currentWritingSet();
  if (set.id !== writingSetId) {
    writingSetId = set.id;
    writingIndex = 0;
  }
  const item = currentWritingCharacter();
  lessonPanel.innerHTML = `
    <div class="lesson-topline"><span>${currentLanguage().name} · 문자 쓰기</span><span class="lesson-counter">${writingIndex % set.characters.length + 1} / ${set.characters.length}</span></div>
    <div class="writing-toolbar">
      <label for="writing-set-select">문자 종류</label>
      <select id="writing-set-select">
        ${sets.map((option) => `<option value="${option.id}" ${option.id === set.id ? "selected" : ""}>${option.label}</option>`).join("")}
      </select>
    </div>
    <div class="writing-character-card">
      <span class="writing-character" lang="${selectedLanguage}">${item.character}</span>
      <div class="writing-character-info">
        <span>읽기 <strong>${item.reading}</strong></span>
        ${item.meaning ? `<span>뜻 <strong>${item.meaning}</strong></span>` : ""}
        <span><strong>${item.strokes}획</strong></span>
      </div>
    </div>
    <div class="lesson-tip"><strong>획순 팁</strong><p>${set.tip}</p></div>
    <div class="writing-board-wrap">
      <canvas id="writing-canvas" width="320" height="320" aria-label="${currentLanguage().name} 문자 ${item.character} 쓰기 연습"></canvas>
      <p class="writing-help">연한 글자를 따라 터치나 마우스로 써 보세요.</p>
    </div>
    <div class="card-actions">
      <button class="button" data-action="writing-previous">← 이전 글자</button>
      <button class="button" data-action="writing-clear">다시 쓰기</button>
      <button class="button button-primary" data-action="writing-next">다음 글자 →</button>
    </div>
  `;
  drawWritingGuides(item.character);
}

function drawWritingGuides(character) {
  const canvas = lessonPanel.querySelector("#writing-canvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.strokeStyle = "#e7eaf2";
  context.lineWidth = 2;
  context.lineCap = "butt";
  context.lineJoin = "miter";
  context.strokeRect(16, 16, 288, 288);
  context.setLineDash([6, 8]);
  context.beginPath();
  context.moveTo(160, 16);
  context.lineTo(160, 304);
  context.moveTo(16, 160);
  context.lineTo(304, 160);
  context.moveTo(16, 16);
  context.lineTo(304, 304);
  context.moveTo(304, 16);
  context.lineTo(16, 304);
  context.stroke();
  context.setLineDash([]);
  context.fillStyle = "rgba(113, 100, 232, .17)";
  context.font = "220px serif";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(character, 160, 162);
}

function renderReview() {
  const reviewWords = currentReview();
  if (!reviewWords.length) {
    const nextDue = nextReviewDate();
    const reviewMessage = nextDue
      ? `오늘 복습은 끝났어요. 다음 복습은 ${new Intl.DateTimeFormat("ko-KR", { month: "long", day: "numeric" }).format(new Date(`${nextDue}T12:00:00`))}이에요.`
      : "어려운 단어를 복습 목록에 담아 두면 여기서 다시 볼 수 있어요.";
    lessonPanel.innerHTML = `
      <div class="empty-review">
        <span class="empty-review-icon" aria-hidden="true">✓</span>
        <h3>${nextDue ? "오늘 복습을 마쳤어요" : "복습할 단어가 없어요"}</h3>
        <p>${escapeHTML(reviewMessage)}</p>
        <button class="button button-primary" data-action="go-cards">단어 카드로 가기</button>
      </div>
    `;
    return;
  }

  const index = reviewIndex % reviewWords.length;
  const word = reviewWords[index];
  const item = allWords().find((entry) => entry.word === word);
  const intervalDays = progress.reviewSchedule[selectedLanguage]?.[word]?.intervalDays || 0;
  const nextIntervals = ["again", "hard", "good", "easy"]
    .map((rating) => reviewIntervalFor(rating, intervalDays));
  lessonPanel.innerHTML = `
    <div class="lesson-topline"><span>복습 목록 · ${escapeHTML(currentLanguage().name)}</span><span class="lesson-counter">${index + 1} / ${reviewWords.length}</span></div>
    <div class="flashcard-content">
      <span class="phrase-tag">한 번 더 기억해 볼까요?</span>
      ${intervalDays ? `<p class="review-interval">현재 복습 간격 · ${intervalDays}일</p>` : ""}
      <p class="target-word" lang="${selectedLanguage}">${escapeHTML(item.word)}</p>
      ${item.pronunciation ? `<p class="pronunciation">${escapeHTML(item.pronunciation)}</p>` : ""}
      <button class="button listen-button" data-action="speak" data-speech-text="${escapeHTML(item.word)}" ${canSpeak ? "" : "disabled"}>🔊 발음 듣기</button>
      <p class="meaning ${isRevealed ? "" : "is-hidden"}">${isRevealed ? escapeHTML(item.meaning) : "뜻을 떠올려 보세요"}</p>
      ${isRevealed && item.example ? `<p class="example-line">${escapeHTML(item.example)}<br />${escapeHTML(item.exampleMeaning || "")}</p>` : ""}
    </div>
    <div class="card-actions">
      <button class="button" data-action="reveal">${isRevealed ? "뜻 숨기기" : "뜻 확인하기"}</button>
      <button class="button" data-action="review-rate" data-review-rating="again">다시 · ${nextIntervals[0]}일</button>
      <button class="button" data-action="review-rate" data-review-rating="hard">어려워요 · ${nextIntervals[1]}일</button>
      <button class="button" data-action="review-rate" data-review-rating="good">알겠어요 · ${nextIntervals[2]}일</button>
      <button class="button button-primary" data-action="review-rate" data-review-rating="easy">쉬워요 · ${nextIntervals[3]}일</button>
    </div>
    <p class="feedback">${feedbackText}</p>
  `;
}

function render() {
  renderLanguageOptions();
  renderContentSuggestions();
  renderGrammarBite();
  renderCustomLessonDraft();
  renderCustomLessonLibrary();
  updateStats();
  renderLessonHeading();
  if (mode === "quiz") renderQuiz();
  else if (mode === "dictation") renderDictation();
  else if (mode === "speaking") renderSpeakingPractice();
  else if (mode === "writing") renderWritingPractice();
  else if (mode === "sentences") renderSentences();
  else if (mode === "phrases") renderPhrases();
  else if (mode === "review") renderReview();
  else renderCards();
}

function renderLessonHeading() {
  const lessons = allLessons();
  const lessonIndex = lessons.findIndex((lesson) => lesson.id === selectedLesson);
  let title = currentLesson().title;
  let index = `${lessonIndex + 1} / ${lessons.length}`;
  let objective = currentLesson().objective;

  if (mode === "writing") {
    const set = currentWritingSet();
    title = "문자 쓰기";
    index = set ? set.label : "일본어·중국어";
    objective = set ? "글자를 보고 발음과 획수를 익힌 뒤 캔버스에 따라 써 보세요." : "일본어나 중국어를 선택해 문자 쓰기를 연습해 보세요.";
  } else if (mode === "phrases") {
    title = "실생활 회화";
    index = "보충 연습";
    objective = "상황에 맞는 짧은 표현을 듣고 따라 말해 보세요.";
  } else if (mode === "sentences") {
    index = currentLesson().sentences.length
      ? `문장 ${sentenceIndex % currentLesson().sentences.length + 1} / ${currentLesson().sentences.length}`
      : "문장 없음";
    objective = currentLesson().sentences.length
      ? "이번 레슨 단어가 실제 문장 속에서 어떻게 쓰이는지 익혀 보세요."
      : "이 내 레슨에는 아직 연습 문장이 없습니다.";
  } else if (mode === "dictation") {
    const items = currentDictationItems();
    index = `${dictationIndex % items.length + 1} / ${items.length}`;
    objective = "소리를 듣고 단어를 직접 입력하며 발음과 철자를 함께 익혀 보세요.";
  } else if (mode === "speaking") {
    index = `말하기 ${speakingIndex % currentWords().length + 1} / ${currentWords().length}`;
    objective = "원어민 음성을 듣고 따라 말한 뒤, 지원되는 브라우저에서는 발음 인식을 확인해 보세요.";
  } else if (mode === "review") {
    title = "단어 복습";
    index = `${currentReview().length}개 대기`;
    objective = "어려웠던 단어를 다시 떠올리고 기억을 단단하게 만들어 보세요.";
  }

  document.querySelector("#lesson-title").textContent = title;
  document.querySelector("#lesson-index").textContent = index;
  document.querySelector("#lesson-objective").textContent = objective;
}

function renderQuiz() {
  const words = currentWords();
  if (!quizItem) {
    quizItem = words[Math.floor(Math.random() * words.length)];
    quizAnswered = false;
  }
  const distractors = words.filter((item) => item.word !== quizItem.word);
  const choices = [...distractors.sort(() => Math.random() - 0.5).slice(0, 3), quizItem].sort(() => Math.random() - 0.5);
  lessonPanel.innerHTML = `
    <div class="lesson-topline"><span>${escapeHTML(currentLesson().title)} · 뜻 고르기</span><span class="lesson-counter">빠른 퀴즈</span></div>
    <div class="lesson-tip"><strong>연습 팁</strong><p>${escapeHTML(currentLesson().tip)}</p></div>
    <div class="quiz-prompt">
      <p class="target-word" lang="${selectedLanguage}">${escapeHTML(quizItem.word)}</p>
      ${quizItem.pronunciation ? `<p class="pronunciation">${escapeHTML(quizItem.pronunciation)}</p>` : ""}
      <button class="button listen-button" data-action="speak" data-speech-text="${escapeHTML(quizItem.word)}" ${canSpeak ? "" : "disabled"}>🔊 발음 듣기</button>
    </div>
    <div class="quiz-options">
      ${choices.map((choice) => `<button class="quiz-option" data-answer="${escapeHTML(choice.word)}">${escapeHTML(choice.meaning)}</button>`).join("")}
    </div>
    <p class="feedback">${escapeHTML(feedbackText)}</p>
    <div class="card-actions"><button class="button" data-action="new-quiz">다른 문제 →</button></div>
  `;
}

languageSelect.addEventListener("change", (event) => {
  stopSpeechPractice();
  selectedLanguage = event.target.value;
  grammarIndex = 0;
  selectedLesson = "basics";
  cardIndex = 0;
  phraseIndex = 0;
  sentenceIndex = 0;
  dictationType = "word";
  dictationIndex = 0;
  dictationAnswered = false;
  writingIndex = 0;
  isRevealed = false;
  quizItem = null;
  speakingIndex = 0;
  speechPracticeStatus = "";
  feedbackText = "";
  if (activeContentSearchController) activeContentSearchController.abort();
  setContentMode(contentMode);
  resetDictionarySearch("번역 결과 언어가 바뀌었습니다. 다시 검색해 주세요.");
  render();
});

dailyGoalInput.addEventListener("change", () => {
  const nextGoal = Number(dailyGoalInput.value);
  if (!Number.isInteger(nextGoal) || nextGoal < 1 || nextGoal > 100) {
    dailyGoalInput.value = String(progress.dailyGoal);
    dailyGoalInput.setCustomValidity("하루 목표는 1개에서 100개 사이로 설정해 주세요.");
    dailyGoalInput.reportValidity();
    dailyGoalInput.setCustomValidity("");
    return;
  }
  progress.dailyGoal = nextGoal;
  saveProgress();
  updateStats();
});

sourceLanguageSelect.addEventListener("change", (event) => {
  sourceLanguage = event.target.value;
  resetDictionarySearch("검색어 언어가 바뀌었습니다. 다시 검색해 주세요.");
});

translationTargetSelect.addEventListener("change", (event) => {
  stopSpeechPractice();
  selectedLanguage = event.target.value;
  grammarIndex = 0;
  selectedLesson = "basics";
  cardIndex = 0;
  phraseIndex = 0;
  sentenceIndex = 0;
  dictationType = "word";
  dictationIndex = 0;
  dictationAnswered = false;
  writingIndex = 0;
  isRevealed = false;
  quizItem = null;
  speakingIndex = 0;
  speechPracticeStatus = "";
  feedbackText = "";
  if (activeContentSearchController) activeContentSearchController.abort();
  setContentMode(contentMode);
  resetDictionarySearch("번역할 언어가 바뀌었습니다. 다시 검색해 주세요.");
  render();
});

document.querySelector("#swap-languages").addEventListener("click", () => {
  stopSpeechPractice();
  const previousSource = sourceLanguage;
  sourceLanguage = selectedLanguage;
  selectedLanguage = previousSource;
  grammarIndex = 0;
  selectedLesson = "basics";
  cardIndex = 0;
  phraseIndex = 0;
  sentenceIndex = 0;
  dictationType = "word";
  dictationIndex = 0;
  dictationAnswered = false;
  writingIndex = 0;
  isRevealed = false;
  quizItem = null;
  speakingIndex = 0;
  speechPracticeStatus = "";
  feedbackText = "";
  if (activeContentSearchController) activeContentSearchController.abort();
  setContentMode(contentMode);
  resetDictionarySearch("언어 순서를 바꿨습니다. 다시 번역해 주세요.");
  render();
});

dictionaryForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = dictionaryQuery.value.trim();
  if (!query) {
    showDictionaryStatus("검색할 단어를 입력해 주세요.", true);
    dictionaryQuery.focus();
    return;
  }
  if (new TextEncoder().encode(query).length > 500) {
    showDictionaryStatus("검색어는 500바이트 이하로 입력해 주세요.", true);
    return;
  }

  const localMatches = findLocalDictionaryEntries(query, sourceLanguage);
  if (localMatches.length) {
    showDictionaryResults(localMatches);
    return;
  }
  if (sourceLanguage === selectedLanguage) {
    showDictionaryStatus("내장 사전에서 찾지 못했어요. 온라인 검색을 하려면 검색어 언어 또는 학습 언어를 다른 언어로 바꿔 주세요.");
    return;
  }

  if (activeSearchController) activeSearchController.abort();
  const controller = new AbortController();
  activeSearchController = controller;
  const submitButton = dictionaryForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  showDictionaryStatus("내장 사전에 없어 온라인 번역을 조회하고 있어요...");

  try {
    const translatedText = await lookupOnlineTranslation(query, sourceLanguage, selectedLanguage, controller.signal);
    if (activeSearchController !== controller) return;
    showDictionaryResults([{
      category: "온라인 번역",
      sourceText: query,
      targetText: translatedText,
      pronunciation: "",
      tag: "자동 번역 · 참고용",
    }]);
  } catch (error) {
    if (error && typeof error === "object" && error.name === "AbortError") return;
    const detail = error instanceof Error ? error.message : "알 수 없는 오류";
    showDictionaryStatus(`온라인 번역을 불러오지 못했습니다. ${detail}`, true);
  } finally {
    if (activeSearchController === controller) activeSearchController = null;
    submitButton.disabled = false;
  }
});

document.querySelectorAll(".content-tab").forEach((button) => {
  button.addEventListener("click", () => {
    if (activeContentSearchController) {
      activeContentSearchController.abort();
      activeContentSearchController = null;
      contentSearchForm.querySelector('button[type="submit"]').disabled = false;
    }
    setContentMode(button.dataset.contentType);
  });
});

document.querySelector("#grammar-next").addEventListener("click", () => {
  grammarIndex += 1;
  renderGrammarBite();
});

contentSearchForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const query = contentQuery.value.trim();
  if (!query) {
    contentStatus.textContent = "검색어를 입력해 주세요.";
    contentStatus.classList.add("is-error");
    contentQuery.focus();
    return;
  }
  if (contentMode === "music") {
    if (activeContentSearchController) activeContentSearchController.abort();
    const musicController = new AbortController();
    activeContentSearchController = musicController;
    const musicButton = contentSearchForm.querySelector('button[type="submit"]');
    musicButton.disabled = true;
    contentResults.replaceChildren();
    readingSourceLinks.replaceChildren();
    contentStatus.classList.remove("is-error");
    contentStatus.textContent = "노래를 찾고 있어요...";
    try {
      const tracks = await searchMusic(query, selectedLanguage, musicController.signal);
      if (activeContentSearchController !== musicController) return;
      if (tracks.length) {
        renderMusicResults(tracks, query);
        contentStatus.textContent = `${tracks.length}곡을 찾았어요. 아래 플레이어로 30초 미리듣기를 할 수 있어요. (Deezer·Apple iTunes 제공)`;
      } else {
        showMusicSearchLinks(query);
        contentStatus.textContent = "바로 들을 수 있는 미리듣기를 찾지 못했어요. 외부 서비스에서 검색해 보세요.";
      }
    } catch (error) {
      if (error && typeof error === "object" && error.name === "AbortError") return;
      showMusicSearchLinks(query);
      contentStatus.textContent = `노래 미리듣기를 불러오지 못했습니다. ${error instanceof Error ? error.message : ""}`;
      contentStatus.classList.add("is-error");
    } finally {
      if (activeContentSearchController === musicController) {
        activeContentSearchController = null;
        musicButton.disabled = false;
      }
    }
    return;
  }

  if (activeContentSearchController) activeContentSearchController.abort();
  const controller = new AbortController();
  activeContentSearchController = controller;
  const languageId = selectedLanguage;
  const submitButton = contentSearchForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  contentResults.replaceChildren();
  readingSourceLinks.replaceChildren();
  contentStatus.classList.remove("is-error");
  contentStatus.textContent = `${currentLanguage().native} Wikipedia에서 제목을 찾고 있어요...`;
  showReadingSourceLinks(query);

  try {
    const results = await searchReading(query, languageId, controller.signal);
    if (activeContentSearchController !== controller) return;
    contentResults.replaceChildren();
    results.forEach((result) => {
      const card = document.createElement("article");
      card.className = "content-result content-result-article";
      const copy = document.createElement("div");
      copy.className = "content-result-copy";
      const title = document.createElement("strong");
      title.textContent = result.title;
      const details = document.createElement("span");
      details.textContent = "Wikipedia · CC BY-SA";
      const excerpt = document.createElement("p");
      excerpt.className = "content-excerpt";
      excerpt.lang = languageId;
      excerpt.textContent = result.extract || "미리보기 본문이 없어요. 원문에서 확인해 주세요.";
      copy.append(title, details, excerpt);
      const actions = document.createElement("div");
      actions.className = "content-result-actions";
      if (canSpeak && result.extract) {
        const listen = document.createElement("button");
        listen.type = "button";
        listen.className = "button";
        listen.textContent = "🔊 소리내어 읽기";
        listen.addEventListener("click", () => speak(result.extract, languageId));
        actions.append(listen);
      }
      const pageTitle = result.title.replace(/ /g, "_");
      addExternalLink(
        actions,
        "원문 전체 보기",
        `https://${languageId}.wikipedia.org/wiki/${encodeURIComponent(pageTitle)}`,
      );
      card.append(copy, actions);
      contentResults.append(card);
    });
    contentStatus.textContent = results.length
      ? `${results.length}개 글을 찾았어요. 요약을 바로 읽고, 소리내어 듣거나 원문을 열 수 있어요.`
      : "검색 결과가 없어요. 다른 검색어로 다시 찾아보세요.";
  } catch (error) {
    if (error && typeof error === "object" && error.name === "AbortError") return;
    const detail = error instanceof Error ? error.message : "알 수 없는 오류";
    contentStatus.textContent = `글 검색에 실패했습니다. ${detail}`;
    contentStatus.classList.add("is-error");
  } finally {
    if (activeContentSearchController === controller) {
      activeContentSearchController = null;
      submitButton.disabled = false;
    }
  }
});

customLessonPanel.querySelector("#custom-word-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const added = addCustomLessonDraftItem({
    word: form.elements.word.value,
    meaning: form.elements.meaning.value,
    pronunciation: form.elements.pronunciation.value,
  });
  if (added) form.reset();
});

customLessonPanel.querySelector(".custom-lesson-draft-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-draft-index]");
  if (!button) return;
  const draft = currentCustomLessonDraft();
  draft.splice(Number(button.dataset.removeDraftIndex), 1);
  renderCustomLessonDraft("단어를 레슨에서 뺐어요.");
});

customLessonPanel.querySelector("#custom-lesson-list").addEventListener("click", (event) => {
  const openButton = event.target.closest("[data-open-custom-lesson]");
  const deleteButton = event.target.closest("[data-delete-custom-lesson]");
  if (openButton) {
    document.querySelector("#lesson-select").value = openButton.dataset.openCustomLesson;
    document.querySelector("#lesson-select").dispatchEvent(new Event("change", { bubbles: true }));
    document.querySelector(".study-layout").scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (!deleteButton) return;
  const lessonId = deleteButton.dataset.deleteCustomLesson;
  const lessons = progress.customLessons[selectedLanguage] || [];
  const lesson = lessons.find((entry) => entry.id === lessonId);
  if (!lesson || !window.confirm(`‘${lesson.title}’ 레슨을 삭제할까요?`)) return;
  progress.customLessons[selectedLanguage] = lessons.filter((entry) => entry.id !== lessonId);
  if (selectedLesson === lessonId) {
    selectedLesson = "basics";
    cardIndex = 0;
    dictationIndex = 0;
    dictationAnswered = false;
    quizItem = null;
    isRevealed = false;
    feedbackText = "";
  }
  saveProgress();
  render();
  renderCustomLessonDraft(`‘${lesson.title}’ 레슨을 삭제했어요.`);
});

customLessonPanel.querySelector(".custom-lesson-draft-list").addEventListener("input", (event) => {
  const input = event.target.closest("[data-draft-field]");
  if (!input) return;
  const field = input.dataset.draftField;
  if (field !== "word" && field !== "meaning") return;
  const item = currentCustomLessonDraft()[Number(input.dataset.draftIndex)];
  if (item) item[field] = input.value;
});

customLessonPanel.querySelector("#custom-lesson-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const titleInput = customLessonPanel.querySelector("#custom-lesson-name");
  const title = titleInput.value.trim();
  const draft = currentCustomLessonDraft();
  if (!title || !draft.length || draft.some((item) => !item.word.trim() || !item.meaning.trim())) {
    renderCustomLessonDraft("레슨 이름과 단어를 모두 준비해 주세요.", true);
    return;
  }
  const normalizedWords = draft.map((item) => item.word.trim().normalize("NFC").toLocaleLowerCase());
  if (new Set(normalizedWords).size !== normalizedWords.length) {
    renderCustomLessonDraft("같은 단어가 중복되어 있어요. 하나를 빼거나 단어를 수정해 주세요.", true);
    return;
  }

  const lessons = progress.customLessons[selectedLanguage] || [];
  let lessonId;
  do {
    lessonId = `custom-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  } while (lessons.some((entry) => entry.id === lessonId));
  const lesson = {
    id: lessonId,
    title,
    objective: `내가 고른 ${draft.length}개 단어를 익히고 받아쓰기로 연습합니다.`,
    tip: "발음을 듣고 뜻을 떠올려 본 뒤, 어려운 단어는 복습 목록에 담아 보세요.",
    words: draft.map((item) => ({
      word: item.word.trim(),
      meaning: item.meaning.trim(),
      pronunciation: item.pronunciation,
    })),
    sentences: [],
  };
  progress.customLessons[selectedLanguage] = [...lessons, lesson];
  saveProgress();
  customLessonDrafts[selectedLanguage] = [];
  titleInput.value = "";
  selectedLesson = lesson.id;
  mode = "cards";
  cardIndex = 0;
  phraseIndex = 0;
  sentenceIndex = 0;
  dictationIndex = 0;
  dictationType = "word";
  dictationAnswered = false;
  quizItem = null;
  isRevealed = false;
  feedbackText = "";
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    const active = tab.dataset.mode === mode;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  render();
  renderCustomLessonDraft(`‘${title}’ 레슨을 저장했어요. 단어 카드에서 바로 시작해 보세요.`);
});

document.querySelector("#lesson-select").addEventListener("change", (event) => {
  selectedLesson = event.target.value;
  cardIndex = 0;
  phraseIndex = 0;
  sentenceIndex = 0;
  dictationType = "word";
  dictationIndex = 0;
  dictationAnswered = false;
  writingIndex = 0;
  isRevealed = false;
  quizItem = null;
  feedbackText = "";
  render();
});

document.querySelector("#language-list").addEventListener("click", (event) => {
  const button = event.target.closest("[data-language]");
  if (!button) return;
  selectedLanguage = button.dataset.language;
  selectedLesson = "basics";
  cardIndex = 0;
  phraseIndex = 0;
  sentenceIndex = 0;
  dictationType = "word";
  dictationIndex = 0;
  dictationAnswered = false;
  writingIndex = 0;
  isRevealed = false;
  quizItem = null;
  feedbackText = "";
  resetDictionarySearch("번역 결과 언어가 바뀌었습니다. 다시 검색해 주세요.");
  render();
});

document.querySelector(".mode-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mode]");
  if (!button) return;
  stopSpeechPractice();
  mode = button.dataset.mode;
  quizItem = null;
  reviewIndex = 0;
  if (mode === "speaking") {
    speakingIndex = 0;
    speechPracticeStatus = "";
  }
  if (mode === "sentences") sentenceIndex = 0;
  if (mode === "dictation") {
    dictationType = "word";
    dictationIndex = 0;
    dictationAnswered = false;
  }
  if (mode === "writing") {
    writingIndex = 0;
    writingSetId = currentWritingSet()?.id || writingSetId;
  }
  isRevealed = false;
  feedbackText = "";
  document.querySelectorAll(".mode-tab").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  render();
});

lessonPanel.addEventListener("change", (event) => {
  if (event.target.id === "writing-set-select") {
    writingSetId = event.target.value;
    writingIndex = 0;
    renderLessonHeading();
    renderWritingPractice();
  } else if (event.target.id === "dictation-type") {
    dictationType = event.target.value;
    dictationIndex = 0;
    dictationAnswered = false;
    feedbackText = "";
    renderLessonHeading();
    renderDictation();
  }
});

lessonPanel.addEventListener("submit", (event) => {
  if (event.target.id !== "dictation-form") return;
  event.preventDefault();
  if (dictationAnswered || !canSpeak) return;
  const answer = event.target.elements.answer.value;
  if (!answer.trim()) {
    event.target.elements.answer.focus();
    return;
  }
  const item = currentDictationItems()[dictationIndex % currentDictationItems().length];
  const isCorrect = normalizeDictationAnswer(answer) === normalizeDictationAnswer(item.text);
  dictationAnswered = true;
  feedbackText = isCorrect
    ? "정답이에요! 소리를 잘 듣고 정확하게 적었어요."
    : "아직 달라요. 정답을 확인하고 다시 들어 보세요.";
  if (isCorrect) {
    if (dictationType === "word") recordLearned(item.text);
    else recordActivity();
  } else if (dictationType === "word") {
    addToReview(item.text);
  }
  updateStats();
  renderDictation();
});

lessonPanel.addEventListener("pointerdown", (event) => {
  if (mode !== "writing" || event.target.id !== "writing-canvas") return;
  event.preventDefault();
  const canvas = event.target;
  canvas.setPointerCapture(event.pointerId);
  const bounds = canvas.getBoundingClientRect();
  const context = canvas.getContext("2d");
  context.beginPath();
  context.moveTo((event.clientX - bounds.left) * canvas.width / bounds.width, (event.clientY - bounds.top) * canvas.height / bounds.height);
  context.strokeStyle = "#7164e8";
  context.lineWidth = 9;
  context.lineCap = "round";
  context.lineJoin = "round";
  isWriting = true;
});

lessonPanel.addEventListener("pointermove", (event) => {
  if (!isWriting || mode !== "writing" || event.target.id !== "writing-canvas") return;
  const canvas = event.target;
  const bounds = canvas.getBoundingClientRect();
  const context = canvas.getContext("2d");
  context.lineTo((event.clientX - bounds.left) * canvas.width / bounds.width, (event.clientY - bounds.top) * canvas.height / bounds.height);
  context.stroke();
});

lessonPanel.addEventListener("pointerup", () => { isWriting = false; });
lessonPanel.addEventListener("pointercancel", () => { isWriting = false; });

lessonPanel.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "reveal") {
    isRevealed = !isRevealed;
    if (mode === "review") renderReview();
    else renderCards();
  } else if (action === "sentence-reveal") {
    isRevealed = !isRevealed;
    renderSentences();
  } else if (action === "speak") {
    speak(button.dataset.speechText);
  } else if (action === "speech-listen") {
    const item = currentWords()[speakingIndex % currentWords().length];
    speak(item.word);
  } else if (action === "speech-practice") {
    const item = currentWords()[speakingIndex % currentWords().length];
    startSpeechPractice(item.word);
  } else if (action === "speech-next") {
    stopSpeechPractice();
    speakingIndex += 1;
    speechPracticeStatus = "";
    renderLessonHeading();
    renderSpeakingPractice();
  } else if (action === "dictation-listen") {
    const items = currentDictationItems();
    speak(items[dictationIndex % items.length].text);
  } else if (action === "new-dictation") {
    const items = currentDictationItems();
    dictationIndex = (dictationIndex + 1) % items.length;
    dictationAnswered = false;
    feedbackText = "";
    renderLessonHeading();
    renderDictation();
  } else if (action === "review") {
    const words = currentWords();
    const item = words[cardIndex % words.length];
    addToReview(item.word);
    feedbackText = "복습 목록에 담았어요. 나중에 다시 확인해 봐요!";
    cardIndex += 1;
    isRevealed = false;
    renderCards();
  } else if (action === "review-rate") {
    const word = currentReview()[reviewIndex % currentReview().length];
    scheduleReview(word, button.dataset.reviewRating);
    recordLearned(word);
    reviewIndex = 0;
    isRevealed = false;
    feedbackText = "복습 일정을 저장했어요. 기억나는 정도에 따라 다음 간격을 조정해 보세요.";
    renderReview();
  } else if (action === "go-cards") {
    mode = "cards";
    document.querySelectorAll(".mode-tab").forEach((tab) => {
      const active = tab.dataset.mode === mode;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    render();
  } else if (action === "known") {
    const words = currentWords();
    const item = words[cardIndex % words.length];
    recordLearned(item.word);
    feedbackText = "좋아요! 오늘도 한 단어를 내 것으로 만들었어요.";
    cardIndex += 1;
    isRevealed = false;
    renderCards();
  } else if (action === "next") {
    cardIndex += 1;
    isRevealed = false;
    feedbackText = "";
    renderCards();
  } else if (action === "next-phrase") {
    phraseIndex += 1;
    renderPhrases();
  } else if (action === "next-sentence") {
    sentenceIndex += 1;
    isRevealed = false;
    renderLessonHeading();
    renderSentences();
  } else if (action === "writing-previous" || action === "writing-next") {
    const set = currentWritingSet();
    if (!set) return;
    const step = action === "writing-next" ? 1 : -1;
    writingIndex = (writingIndex + step + set.characters.length) % set.characters.length;
    renderLessonHeading();
    renderWritingPractice();
  } else if (action === "writing-clear") {
    isWriting = false;
    renderWritingPractice();
  } else if (action === "new-quiz") {
    quizItem = null;
    feedbackText = "";
    renderQuiz();
  }

  if (button.dataset.answer && !quizAnswered) {
    quizAnswered = true;
    const isCorrect = button.dataset.answer === quizItem.word;
    feedbackText = isCorrect ? "정답이에요! 훌륭해요 ✨" : `아쉬워요. 정답은 “${quizItem.meaning}”예요.`;
    if (isCorrect) recordLearned(quizItem.word);
    else addToReview(quizItem.word);
    renderQuiz();
    const answerButtons = lessonPanel.querySelectorAll(".quiz-option");
    answerButtons.forEach((answerButton) => {
      answerButton.disabled = true;
      if (answerButton.dataset.answer === quizItem.word) answerButton.classList.add("correct");
      else if (answerButton.dataset.answer === button.dataset.answer && !isCorrect) answerButton.classList.add("incorrect");
    });
  }
});

document.querySelector("#today-label").textContent = new Intl.DateTimeFormat("ko-KR", {
  month: "long",
  day: "numeric",
  weekday: "short",
}).format(today);

render();
