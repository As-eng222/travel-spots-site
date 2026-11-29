// 名所の一覧（最初から入れておくデータ）
// 入れるのは「ID・都道府県・名前」と、自分の言葉で書いた短い概要（summary）だけ。
// 他のサイトの説明文や写真はコピーしない。summary はまだ一部の名所だけ。
//
// Python で書くとこんな感じ（リストの中に辞書）:
//   SPOTS = [
//       {"id": "hiroshima-001", "prefecture": "広島県", "name": "厳島神社"},
//       ...
//   ]

const SPOTS = [
  // 北海道
  { id: "hokkaido-001", prefecture: "北海道", name: "札幌市時計台" },
  { id: "hokkaido-002", prefecture: "北海道", name: "小樽運河" },
  { id: "hokkaido-003", prefecture: "北海道", name: "旭山動物園" },
  { id: "hokkaido-004", prefecture: "北海道", name: "函館山" },
  { id: "hokkaido-005", prefecture: "北海道", name: "知床五湖" },

  // 青森県
  { id: "aomori-001", prefecture: "青森県", name: "奥入瀬渓流" },
  { id: "aomori-002", prefecture: "青森県", name: "十和田湖" },
  { id: "aomori-003", prefecture: "青森県", name: "弘前城" },
  { id: "aomori-004", prefecture: "青森県", name: "三内丸山遺跡" },
  { id: "aomori-005", prefecture: "青森県", name: "白神山地" },

  // 岩手県
  { id: "iwate-001", prefecture: "岩手県", name: "中尊寺" },
  { id: "iwate-002", prefecture: "岩手県", name: "毛越寺" },
  { id: "iwate-003", prefecture: "岩手県", name: "浄土ヶ浜" },
  { id: "iwate-004", prefecture: "岩手県", name: "龍泉洞" },
  { id: "iwate-005", prefecture: "岩手県", name: "小岩井農場" },

  // 宮城県
  { id: "miyagi-001", prefecture: "宮城県", name: "松島" },
  { id: "miyagi-002", prefecture: "宮城県", name: "瑞鳳殿" },
  { id: "miyagi-003", prefecture: "宮城県", name: "仙台城跡" },
  { id: "miyagi-004", prefecture: "宮城県", name: "蔵王の御釜" },
  { id: "miyagi-005", prefecture: "宮城県", name: "鳴子峡" },

  // 秋田県
  { id: "akita-001", prefecture: "秋田県", name: "角館武家屋敷通り" },
  { id: "akita-002", prefecture: "秋田県", name: "田沢湖" },
  { id: "akita-003", prefecture: "秋田県", name: "乳頭温泉郷" },
  { id: "akita-004", prefecture: "秋田県", name: "男鹿半島" },
  { id: "akita-005", prefecture: "秋田県", name: "千秋公園" },

  // 山形県
  { id: "yamagata-001", prefecture: "山形県", name: "山寺（立石寺）" },
  { id: "yamagata-002", prefecture: "山形県", name: "銀山温泉" },
  { id: "yamagata-003", prefecture: "山形県", name: "蔵王温泉" },
  { id: "yamagata-004", prefecture: "山形県", name: "最上川" },
  { id: "yamagata-005", prefecture: "山形県", name: "羽黒山" },

  // 福島県
  { id: "fukushima-001", prefecture: "福島県", name: "鶴ヶ城" },
  { id: "fukushima-002", prefecture: "福島県", name: "大内宿" },
  { id: "fukushima-003", prefecture: "福島県", name: "五色沼" },
  { id: "fukushima-004", prefecture: "福島県", name: "磐梯山" },
  { id: "fukushima-005", prefecture: "福島県", name: "猪苗代湖" },

  // 茨城県
  { id: "ibaraki-001", prefecture: "茨城県", name: "偕楽園" },
  { id: "ibaraki-002", prefecture: "茨城県", name: "袋田の滝" },
  { id: "ibaraki-003", prefecture: "茨城県", name: "国営ひたち海浜公園" },
  { id: "ibaraki-004", prefecture: "茨城県", name: "筑波山" },
  { id: "ibaraki-005", prefecture: "茨城県", name: "鹿島神宮" },

  // 栃木県
  { id: "tochigi-001", prefecture: "栃木県", name: "日光東照宮" },
  { id: "tochigi-002", prefecture: "栃木県", name: "華厳の滝" },
  { id: "tochigi-003", prefecture: "栃木県", name: "中禅寺湖" },
  { id: "tochigi-004", prefecture: "栃木県", name: "那須高原" },
  { id: "tochigi-005", prefecture: "栃木県", name: "あしかがフラワーパーク" },

  // 群馬県
  { id: "gunma-001", prefecture: "群馬県", name: "草津温泉" },
  { id: "gunma-002", prefecture: "群馬県", name: "伊香保温泉" },
  { id: "gunma-003", prefecture: "群馬県", name: "富岡製糸場" },
  { id: "gunma-004", prefecture: "群馬県", name: "尾瀬" },
  { id: "gunma-005", prefecture: "群馬県", name: "谷川岳" },

  // 埼玉県
  { id: "saitama-001", prefecture: "埼玉県", name: "川越の蔵造りの町並み" },
  { id: "saitama-002", prefecture: "埼玉県", name: "長瀞" },
  { id: "saitama-003", prefecture: "埼玉県", name: "秩父神社" },
  { id: "saitama-004", prefecture: "埼玉県", name: "鉄道博物館" },
  { id: "saitama-005", prefecture: "埼玉県", name: "三峯神社" },

  // 千葉県
  { id: "chiba-001", prefecture: "千葉県", name: "成田山新勝寺" },
  { id: "chiba-002", prefecture: "千葉県", name: "鋸山" },
  { id: "chiba-003", prefecture: "千葉県", name: "養老渓谷" },
  { id: "chiba-004", prefecture: "千葉県", name: "犬吠埼" },
  { id: "chiba-005", prefecture: "千葉県", name: "鴨川シーワールド" },

  // 東京都
  { id: "tokyo-001", prefecture: "東京都", name: "浅草寺" },
  { id: "tokyo-002", prefecture: "東京都", name: "東京スカイツリー" },
  { id: "tokyo-003", prefecture: "東京都", name: "東京タワー" },
  { id: "tokyo-004", prefecture: "東京都", name: "明治神宮" },
  { id: "tokyo-005", prefecture: "東京都", name: "高尾山" },

  // 神奈川県
  { id: "kanagawa-001", prefecture: "神奈川県", name: "鎌倉大仏（高徳院）" },
  { id: "kanagawa-002", prefecture: "神奈川県", name: "鶴岡八幡宮" },
  { id: "kanagawa-003", prefecture: "神奈川県", name: "箱根" },
  { id: "kanagawa-004", prefecture: "神奈川県", name: "江の島" },
  { id: "kanagawa-005", prefecture: "神奈川県", name: "横浜中華街" },

  // 新潟県
  { id: "niigata-001", prefecture: "新潟県", name: "佐渡島" },
  { id: "niigata-002", prefecture: "新潟県", name: "彌彦神社" },
  { id: "niigata-003", prefecture: "新潟県", name: "清津峡" },
  { id: "niigata-004", prefecture: "新潟県", name: "越後湯沢" },
  { id: "niigata-005", prefecture: "新潟県", name: "笹川流れ" },

  // 富山県
  { id: "toyama-001", prefecture: "富山県", name: "立山黒部アルペンルート" },
  { id: "toyama-002", prefecture: "富山県", name: "五箇山合掌造り集落" },
  { id: "toyama-003", prefecture: "富山県", name: "黒部峡谷" },
  { id: "toyama-004", prefecture: "富山県", name: "雨晴海岸" },
  { id: "toyama-005", prefecture: "富山県", name: "富岩運河環水公園" },

  // 石川県
  { id: "ishikawa-001", prefecture: "石川県", name: "兼六園" },
  { id: "ishikawa-002", prefecture: "石川県", name: "金沢21世紀美術館" },
  { id: "ishikawa-003", prefecture: "石川県", name: "ひがし茶屋街" },
  { id: "ishikawa-004", prefecture: "石川県", name: "白米千枚田" },
  { id: "ishikawa-005", prefecture: "石川県", name: "輪島朝市" },

  // 福井県
  { id: "fukui-001", prefecture: "福井県", name: "東尋坊" },
  { id: "fukui-002", prefecture: "福井県", name: "永平寺" },
  { id: "fukui-003", prefecture: "福井県", name: "一乗谷朝倉氏遺跡" },
  { id: "fukui-004", prefecture: "福井県", name: "丸岡城" },
  { id: "fukui-005", prefecture: "福井県", name: "福井県立恐竜博物館" },

  // 山梨県
  { id: "yamanashi-001", prefecture: "山梨県", name: "富士五湖" },
  { id: "yamanashi-002", prefecture: "山梨県", name: "忍野八海" },
  { id: "yamanashi-003", prefecture: "山梨県", name: "昇仙峡" },
  { id: "yamanashi-004", prefecture: "山梨県", name: "新倉山浅間公園" },
  { id: "yamanashi-005", prefecture: "山梨県", name: "身延山久遠寺" },

  // 長野県
  { id: "nagano-001", prefecture: "長野県", name: "善光寺" },
  { id: "nagano-002", prefecture: "長野県", name: "松本城" },
  { id: "nagano-003", prefecture: "長野県", name: "上高地" },
  { id: "nagano-004", prefecture: "長野県", name: "地獄谷野猿公苑" },
  { id: "nagano-005", prefecture: "長野県", name: "軽井沢" },

  // 岐阜県
  { id: "gifu-001", prefecture: "岐阜県", name: "白川郷" },
  { id: "gifu-002", prefecture: "岐阜県", name: "飛騨高山の古い町並み" },
  { id: "gifu-003", prefecture: "岐阜県", name: "下呂温泉" },
  { id: "gifu-004", prefecture: "岐阜県", name: "郡上八幡" },
  { id: "gifu-005", prefecture: "岐阜県", name: "岐阜城" },

  // 静岡県
  { id: "shizuoka-001", prefecture: "静岡県", name: "富士山本宮浅間大社" },
  { id: "shizuoka-002", prefecture: "静岡県", name: "三保の松原" },
  { id: "shizuoka-003", prefecture: "静岡県", name: "熱海温泉" },
  { id: "shizuoka-004", prefecture: "静岡県", name: "浜名湖" },
  { id: "shizuoka-005", prefecture: "静岡県", name: "河津七滝" },

  // 愛知県
  { id: "aichi-001", prefecture: "愛知県", name: "名古屋城" },
  { id: "aichi-002", prefecture: "愛知県", name: "熱田神宮" },
  { id: "aichi-003", prefecture: "愛知県", name: "犬山城" },
  { id: "aichi-004", prefecture: "愛知県", name: "博物館明治村" },
  { id: "aichi-005", prefecture: "愛知県", name: "香嵐渓" },

  // 三重県
  { id: "mie-001", prefecture: "三重県", name: "伊勢神宮" },
  { id: "mie-002", prefecture: "三重県", name: "夫婦岩" },
  { id: "mie-003", prefecture: "三重県", name: "鳥羽水族館" },
  { id: "mie-004", prefecture: "三重県", name: "熊野古道" },
  { id: "mie-005", prefecture: "三重県", name: "ナガシマスパーランド" },

  // 滋賀県
  { id: "shiga-001", prefecture: "滋賀県", name: "琵琶湖" },
  { id: "shiga-002", prefecture: "滋賀県", name: "彦根城" },
  { id: "shiga-003", prefecture: "滋賀県", name: "比叡山延暦寺" },
  { id: "shiga-004", prefecture: "滋賀県", name: "白鬚神社" },
  { id: "shiga-005", prefecture: "滋賀県", name: "近江八幡の町並み" },

  // 京都府
  { id: "kyoto-001", prefecture: "京都府", name: "清水寺" },
  { id: "kyoto-002", prefecture: "京都府", name: "金閣寺（鹿苑寺）" },
  { id: "kyoto-003", prefecture: "京都府", name: "伏見稲荷大社" },
  { id: "kyoto-004", prefecture: "京都府", name: "嵐山" },
  { id: "kyoto-005", prefecture: "京都府", name: "天橋立" },

  // 大阪府
  { id: "osaka-001", prefecture: "大阪府", name: "大阪城" },
  { id: "osaka-002", prefecture: "大阪府", name: "道頓堀" },
  { id: "osaka-003", prefecture: "大阪府", name: "通天閣" },
  { id: "osaka-004", prefecture: "大阪府", name: "海遊館" },
  { id: "osaka-005", prefecture: "大阪府", name: "住吉大社" },

  // 兵庫県
  { id: "hyogo-001", prefecture: "兵庫県", name: "姫路城" },
  { id: "hyogo-002", prefecture: "兵庫県", name: "有馬温泉" },
  { id: "hyogo-003", prefecture: "兵庫県", name: "城崎温泉" },
  { id: "hyogo-004", prefecture: "兵庫県", name: "神戸港" },
  { id: "hyogo-005", prefecture: "兵庫県", name: "竹田城跡" },

  // 奈良県
  { id: "nara-001", prefecture: "奈良県", name: "東大寺" },
  { id: "nara-002", prefecture: "奈良県", name: "奈良公園" },
  { id: "nara-003", prefecture: "奈良県", name: "法隆寺" },
  { id: "nara-004", prefecture: "奈良県", name: "春日大社" },
  { id: "nara-005", prefecture: "奈良県", name: "吉野山" },

  // 和歌山県
  { id: "wakayama-001", prefecture: "和歌山県", name: "熊野那智大社" },
  { id: "wakayama-002", prefecture: "和歌山県", name: "那智の滝" },
  { id: "wakayama-003", prefecture: "和歌山県", name: "高野山" },
  { id: "wakayama-004", prefecture: "和歌山県", name: "白浜" },
  { id: "wakayama-005", prefecture: "和歌山県", name: "和歌山城" },

  // 鳥取県
  { id: "tottori-001", prefecture: "鳥取県", name: "鳥取砂丘" },
  { id: "tottori-002", prefecture: "鳥取県", name: "大山" },
  { id: "tottori-003", prefecture: "鳥取県", name: "三徳山三佛寺投入堂" },
  { id: "tottori-004", prefecture: "鳥取県", name: "水木しげるロード" },
  { id: "tottori-005", prefecture: "鳥取県", name: "浦富海岸" },

  // 島根県
  { id: "shimane-001", prefecture: "島根県", name: "出雲大社" },
  { id: "shimane-002", prefecture: "島根県", name: "松江城" },
  { id: "shimane-003", prefecture: "島根県", name: "石見銀山" },
  { id: "shimane-004", prefecture: "島根県", name: "足立美術館" },
  { id: "shimane-005", prefecture: "島根県", name: "宍道湖" },

  // 岡山県
  { id: "okayama-001", prefecture: "岡山県", name: "岡山後楽園" },
  { id: "okayama-002", prefecture: "岡山県", name: "岡山城" },
  { id: "okayama-003", prefecture: "岡山県", name: "倉敷美観地区" },
  { id: "okayama-004", prefecture: "岡山県", name: "吉備津神社" },
  { id: "okayama-005", prefecture: "岡山県", name: "備中松山城" },

  // 広島県
  { id: "hiroshima-001", prefecture: "広島県", name: "厳島神社", summary: "海の上に建つ朱色の社殿と大鳥居で知られる、宮島の神社。世界遺産。" },
  { id: "hiroshima-002", prefecture: "広島県", name: "原爆ドーム", summary: "原爆の被害を今に伝える建物。平和への願いを込めた世界遺産。" },
  { id: "hiroshima-003", prefecture: "広島県", name: "平和記念公園", summary: "原爆ドームの向かいに広がる公園。資料館や慰霊碑がある。" },
  { id: "hiroshima-004", prefecture: "広島県", name: "縮景園", summary: "広島市の中心にある大名庭園。池のまわりを歩きながら景色を楽しめる。" },
  { id: "hiroshima-005", prefecture: "広島県", name: "鞆の浦", summary: "瀬戸内海に面した古い港町。昔ながらの町並みと海の景色が残る。" },

  // 山口県
  { id: "yamaguchi-001", prefecture: "山口県", name: "錦帯橋" },
  { id: "yamaguchi-002", prefecture: "山口県", name: "秋吉台" },
  { id: "yamaguchi-003", prefecture: "山口県", name: "秋芳洞" },
  { id: "yamaguchi-004", prefecture: "山口県", name: "角島大橋" },
  { id: "yamaguchi-005", prefecture: "山口県", name: "元乃隅神社" },

  // 徳島県
  { id: "tokushima-001", prefecture: "徳島県", name: "鳴門の渦潮" },
  { id: "tokushima-002", prefecture: "徳島県", name: "大歩危・小歩危" },
  { id: "tokushima-003", prefecture: "徳島県", name: "祖谷のかずら橋" },
  { id: "tokushima-004", prefecture: "徳島県", name: "眉山" },
  { id: "tokushima-005", prefecture: "徳島県", name: "大塚国際美術館" },

  // 香川県
  { id: "kagawa-001", prefecture: "香川県", name: "金刀比羅宮" },
  { id: "kagawa-002", prefecture: "香川県", name: "栗林公園" },
  { id: "kagawa-003", prefecture: "香川県", name: "小豆島" },
  { id: "kagawa-004", prefecture: "香川県", name: "直島" },
  { id: "kagawa-005", prefecture: "香川県", name: "父母ヶ浜" },

  // 愛媛県
  { id: "ehime-001", prefecture: "愛媛県", name: "道後温泉" },
  { id: "ehime-002", prefecture: "愛媛県", name: "松山城" },
  { id: "ehime-003", prefecture: "愛媛県", name: "しまなみ海道" },
  { id: "ehime-004", prefecture: "愛媛県", name: "内子の町並み" },
  { id: "ehime-005", prefecture: "愛媛県", name: "石鎚山" },

  // 高知県
  { id: "kochi-001", prefecture: "高知県", name: "桂浜" },
  { id: "kochi-002", prefecture: "高知県", name: "高知城" },
  { id: "kochi-003", prefecture: "高知県", name: "四万十川" },
  { id: "kochi-004", prefecture: "高知県", name: "足摺岬" },
  { id: "kochi-005", prefecture: "高知県", name: "室戸岬" },

  // 福岡県
  { id: "fukuoka-001", prefecture: "福岡県", name: "太宰府天満宮" },
  { id: "fukuoka-002", prefecture: "福岡県", name: "門司港レトロ" },
  { id: "fukuoka-003", prefecture: "福岡県", name: "柳川の川下り" },
  { id: "fukuoka-004", prefecture: "福岡県", name: "福岡タワー" },
  { id: "fukuoka-005", prefecture: "福岡県", name: "宮地嶽神社" },

  // 佐賀県
  { id: "saga-001", prefecture: "佐賀県", name: "吉野ヶ里遺跡" },
  { id: "saga-002", prefecture: "佐賀県", name: "有田の町並み" },
  { id: "saga-003", prefecture: "佐賀県", name: "唐津城" },
  { id: "saga-004", prefecture: "佐賀県", name: "祐徳稲荷神社" },
  { id: "saga-005", prefecture: "佐賀県", name: "嬉野温泉" },

  // 長崎県
  { id: "nagasaki-001", prefecture: "長崎県", name: "グラバー園" },
  { id: "nagasaki-002", prefecture: "長崎県", name: "大浦天主堂" },
  { id: "nagasaki-003", prefecture: "長崎県", name: "軍艦島（端島）" },
  { id: "nagasaki-004", prefecture: "長崎県", name: "ハウステンボス" },
  { id: "nagasaki-005", prefecture: "長崎県", name: "稲佐山" },

  // 熊本県
  { id: "kumamoto-001", prefecture: "熊本県", name: "日本一の石段（釈迦院御坂遊歩道）", summary: "山の上の釈迦院へ続く、段数日本一の長い石段。登りきると達成感がある。" },
  { id: "kumamoto-002", prefecture: "熊本県", name: "熊本城", summary: "加藤清正が築いた城。高く反り返った石垣が見どころ。" },
  { id: "kumamoto-003", prefecture: "熊本県", name: "阿蘇山", summary: "世界有数の大きなカルデラを持つ火山。まわりに広い草原が広がる。" },
  { id: "kumamoto-004", prefecture: "熊本県", name: "水前寺成趣園", summary: "東海道五十三次の景色をまねたといわれる庭園。湧き水の池がきれい。" },
  { id: "kumamoto-005", prefecture: "熊本県", name: "通潤橋", summary: "江戸時代に造られた石造りの水路橋。橋から水を放つ「放水」が有名。" },

  // 大分県
  { id: "oita-001", prefecture: "大分県", name: "別府温泉" },
  { id: "oita-002", prefecture: "大分県", name: "由布院温泉" },
  { id: "oita-003", prefecture: "大分県", name: "宇佐神宮" },
  { id: "oita-004", prefecture: "大分県", name: "臼杵石仏" },
  { id: "oita-005", prefecture: "大分県", name: "九重“夢”大吊橋" },

  // 宮崎県
  { id: "miyazaki-001", prefecture: "宮崎県", name: "高千穂峡" },
  { id: "miyazaki-002", prefecture: "宮崎県", name: "天岩戸神社" },
  { id: "miyazaki-003", prefecture: "宮崎県", name: "青島" },
  { id: "miyazaki-004", prefecture: "宮崎県", name: "鵜戸神宮" },
  { id: "miyazaki-005", prefecture: "宮崎県", name: "えびの高原" },

  // 鹿児島県
  { id: "kagoshima-001", prefecture: "鹿児島県", name: "桜島" },
  { id: "kagoshima-002", prefecture: "鹿児島県", name: "屋久島" },
  { id: "kagoshima-003", prefecture: "鹿児島県", name: "仙巌園" },
  { id: "kagoshima-004", prefecture: "鹿児島県", name: "指宿温泉" },
  { id: "kagoshima-005", prefecture: "鹿児島県", name: "霧島神宮" },

  // 沖縄県
  { id: "okinawa-001", prefecture: "沖縄県", name: "首里城" },
  { id: "okinawa-002", prefecture: "沖縄県", name: "沖縄美ら海水族館" },
  { id: "okinawa-003", prefecture: "沖縄県", name: "国際通り" },
  { id: "okinawa-004", prefecture: "沖縄県", name: "万座毛" },
  { id: "okinawa-005", prefecture: "沖縄県", name: "斎場御嶽" },
];
