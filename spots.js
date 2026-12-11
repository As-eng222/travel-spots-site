// 名所の一覧（最初から入れておくデータ）
// 項目: id・prefecture（都道府県）・region（地方）・category（ジャンル）・name（名前）・summary（概要1行）
// summary は自分の言葉で書いたもの。他のサイトの説明文や写真はコピーしない。
// 行の終わりに「// 要確認」がある名所は、本人がまだ確かめていないもの。
//
// Python で書くとこんな感じ（リストの中に辞書）:
//   SPOTS = [
//       {"id": "hiroshima-001", "prefecture": "広島県", "region": "中国", "category": "寺社", "name": "厳島神社", "summary": "..."},
//       ...
//   ]

const SPOTS = [
  // 北海道
  { id: "hokkaido-001", prefecture: "北海道", region: "北海道", category: "城・史跡", name: "札幌市時計台", summary: "札幌の街なかに残る、明治時代の洋風の時計台。" },
  { id: "hokkaido-002", prefecture: "北海道", region: "北海道", category: "町並み", name: "小樽運河", summary: "古い石造りの倉庫が並ぶ運河。夕方からのガス灯の景色がきれい。" },
  { id: "hokkaido-003", prefecture: "北海道", region: "北海道", category: "施設", name: "旭山動物園", summary: "動物の自然な動きを間近で見られる工夫で人気の動物園。" },
  { id: "hokkaido-004", prefecture: "北海道", region: "北海道", category: "自然", name: "函館山", summary: "函館の街と港を見下ろす山。夜景の名所として知られる。" },
  { id: "hokkaido-005", prefecture: "北海道", region: "北海道", category: "自然", name: "知床五湖", summary: "原生林の中に小さな湖が点在する、知床の散策スポット。" },

  // 青森県
  { id: "aomori-001", prefecture: "青森県", region: "東北", category: "自然", name: "奥入瀬渓流", summary: "苔むした岩のあいだを清流が流れる渓谷。新緑と紅葉が見どころ。" },
  { id: "aomori-002", prefecture: "青森県", region: "東北", category: "自然", name: "十和田湖", summary: "青森と秋田にまたがる山の上の大きな湖。遊覧船で巡れる。" },
  { id: "aomori-003", prefecture: "青森県", region: "東北", category: "城・史跡", name: "弘前城", summary: "天守が残る城と広い公園。春の桜で特に有名。" },
  { id: "aomori-004", prefecture: "青森県", region: "東北", category: "城・史跡", name: "三内丸山遺跡", summary: "縄文時代の大きなむらの跡。復元された建物を見て回れる。" },
  { id: "aomori-005", prefecture: "青森県", region: "東北", category: "自然", name: "白神山地", summary: "ブナの原生林が広がる世界自然遺産。青森と秋田にまたがる。" },

  // 岩手県
  { id: "iwate-001", prefecture: "岩手県", region: "東北", category: "寺社", name: "中尊寺", summary: "平泉にある寺。金色に輝く金色堂で知られる世界遺産。" },
  { id: "iwate-002", prefecture: "岩手県", region: "東北", category: "寺社", name: "毛越寺", summary: "平泉にある寺と、浄土を表した池のある庭園。世界遺産。" },
  { id: "iwate-003", prefecture: "岩手県", region: "東北", category: "自然", name: "浄土ヶ浜", summary: "白い岩と青い海のコントラストが美しい海岸。" },
  { id: "iwate-004", prefecture: "岩手県", region: "東北", category: "自然", name: "龍泉洞", summary: "地底湖の透き通った青い水が見られる鍾乳洞。" },
  { id: "iwate-005", prefecture: "岩手県", region: "東北", category: "施設", name: "小岩井農場", summary: "岩手山のふもとに広がる大きな農場。牧場の景色と乳製品が楽しめる。" },

  // 宮城県
  { id: "miyagi-001", prefecture: "宮城県", region: "東北", category: "自然", name: "松島", summary: "湾に小さな島々が浮かぶ景勝地。日本三景のひとつ。" },
  { id: "miyagi-002", prefecture: "宮城県", region: "東北", category: "城・史跡", name: "瑞鳳殿", summary: "伊達政宗が眠る霊屋。豪華な彫刻と色づかいが見どころ。" },
  { id: "miyagi-003", prefecture: "宮城県", region: "東北", category: "城・史跡", name: "仙台城跡", summary: "伊達政宗が築いた城の跡。仙台の街を見渡せる。" },
  { id: "miyagi-004", prefecture: "宮城県", region: "東北", category: "自然", name: "蔵王の御釜", summary: "蔵王の山頂近くにある火口湖。エメラルド色の水面が見られる。" },
  { id: "miyagi-005", prefecture: "宮城県", region: "東北", category: "自然", name: "鳴子峡", summary: "深い谷を見下ろす峡谷。紅葉の季節が特に人気。" },

  // 秋田県
  { id: "akita-001", prefecture: "秋田県", region: "東北", category: "町並み", name: "角館武家屋敷通り", summary: "黒塀の武家屋敷が続く通り。春のしだれ桜がきれい。" },
  { id: "akita-002", prefecture: "秋田県", region: "東北", category: "自然", name: "田沢湖", summary: "深い青色の水をたたえた湖。湖畔に金色の像が立つ。" },
  { id: "akita-003", prefecture: "秋田県", region: "東北", category: "温泉", name: "乳頭温泉郷", summary: "山あいに一軒宿が点在する温泉郷。秘湯の雰囲気が味わえる。" },
  { id: "akita-004", prefecture: "秋田県", region: "東北", category: "自然", name: "男鹿半島", summary: "日本海に突き出た半島。なまはげの文化と海岸の景色で知られる。" },
  { id: "akita-005", prefecture: "秋田県", region: "東北", category: "城・史跡", name: "千秋公園", summary: "秋田の城の跡を公園にした場所。お堀のハスや桜が楽しめる。" },

  // 山形県
  { id: "yamagata-001", prefecture: "山形県", region: "東北", category: "寺社", name: "山寺（立石寺）", summary: "岩山の上に建つお堂まで、長い石段を登っていく寺。" },
  { id: "yamagata-002", prefecture: "山形県", region: "東北", category: "温泉", name: "銀山温泉", summary: "川沿いに木造の旅館が並ぶ、大正ロマンの雰囲気の温泉街。" },
  { id: "yamagata-003", prefecture: "山形県", region: "東北", category: "温泉", name: "蔵王温泉", summary: "スキー場と強い酸性の湯で知られる山の温泉。冬は樹氷も見られる。" },
  { id: "yamagata-004", prefecture: "山形県", region: "東北", category: "自然", name: "最上川", summary: "山形を流れる大きな川。舟下りで景色を楽しめる。" },
  { id: "yamagata-005", prefecture: "山形県", region: "東北", category: "寺社", name: "羽黒山", summary: "出羽三山のひとつ。杉並木の石段と五重塔が見どころ。" },

  // 福島県
  { id: "fukushima-001", prefecture: "福島県", region: "東北", category: "城・史跡", name: "鶴ヶ城", summary: "会津若松の城。赤い瓦の天守が目印。" },
  { id: "fukushima-002", prefecture: "福島県", region: "東北", category: "町並み", name: "大内宿", summary: "かやぶき屋根の家が街道沿いに並ぶ宿場町。" },
  { id: "fukushima-003", prefecture: "福島県", region: "東北", category: "自然", name: "五色沼", summary: "青や緑など色の違う沼が点在する散策スポット。" },
  { id: "fukushima-004", prefecture: "福島県", region: "東北", category: "自然", name: "磐梯山", summary: "会津のシンボルの山。ふもとに湖や高原が広がる。" },
  { id: "fukushima-005", prefecture: "福島県", region: "東北", category: "自然", name: "猪苗代湖", summary: "磐梯山のふもとの大きな湖。「天鏡湖」とも呼ばれる。" },

  // 茨城県
  { id: "ibaraki-001", prefecture: "茨城県", region: "関東", category: "城・史跡", name: "偕楽園", summary: "水戸にある大名庭園。梅の名所として知られる。" },
  { id: "ibaraki-002", prefecture: "茨城県", region: "関東", category: "自然", name: "袋田の滝", summary: "段になって流れ落ちる大きな滝。冬は凍ることもある。" },
  { id: "ibaraki-003", prefecture: "茨城県", region: "関東", category: "自然", name: "国営ひたち海浜公園", summary: "季節の花が丘一面に咲く広い公園。青いネモフィラが有名。" },
  { id: "ibaraki-004", prefecture: "茨城県", region: "関東", category: "自然", name: "筑波山", summary: "ふたつの峰を持つ山。ケーブルカーやロープウェイで登れる。" },
  { id: "ibaraki-005", prefecture: "茨城県", region: "関東", category: "寺社", name: "鹿島神宮", summary: "とても古い歴史を持つ神社。深い森の中に社殿が建つ。" },

  // 栃木県
  { id: "tochigi-001", prefecture: "栃木県", region: "関東", category: "寺社", name: "日光東照宮", summary: "徳川家康をまつる神社。色あざやかな彫刻で知られる世界遺産。" },
  { id: "tochigi-002", prefecture: "栃木県", region: "関東", category: "自然", name: "華厳の滝", summary: "奥日光の大きな滝。観瀑台から目の前で見られる。" },
  { id: "tochigi-003", prefecture: "栃木県", region: "関東", category: "自然", name: "中禅寺湖", summary: "男体山のふもとの湖。紅葉と遊覧船が楽しめる。" },
  { id: "tochigi-004", prefecture: "栃木県", region: "関東", category: "自然", name: "那須高原", summary: "牧場や温泉、レジャー施設が集まる高原リゾート。" },
  { id: "tochigi-005", prefecture: "栃木県", region: "関東", category: "自然", name: "あしかがフラワーパーク", summary: "藤の花の名所として知られるフラワーパーク。夜のライトアップも人気。" },

  // 群馬県
  { id: "gunma-001", prefecture: "群馬県", region: "関東", category: "温泉", name: "草津温泉", summary: "湯畑から湯けむりが上がる、全国的に有名な温泉地。" },
  { id: "gunma-002", prefecture: "群馬県", region: "関東", category: "温泉", name: "伊香保温泉", summary: "石段の両側に旅館やお店が並ぶ温泉街。" },
  { id: "gunma-003", prefecture: "群馬県", region: "関東", category: "城・史跡", name: "富岡製糸場", summary: "明治時代につくられた製糸工場。世界遺産。" },
  { id: "gunma-004", prefecture: "群馬県", region: "関東", category: "自然", name: "尾瀬", summary: "木道を歩いて湿原を巡る高原。初夏の水芭蕉が有名。" },
  { id: "gunma-005", prefecture: "群馬県", region: "関東", category: "自然", name: "谷川岳", summary: "群馬と新潟の境にある山。ロープウェイで上まで行ける。" },

  // 埼玉県
  { id: "saitama-001", prefecture: "埼玉県", region: "関東", category: "町並み", name: "川越の蔵造りの町並み", summary: "黒い蔵造りの家と時の鐘が残る「小江戸」の町並み。" },
  { id: "saitama-002", prefecture: "埼玉県", region: "関東", category: "自然", name: "長瀞", summary: "川沿いの岩畳と川下りで知られる渓谷。" },
  { id: "saitama-003", prefecture: "埼玉県", region: "関東", category: "寺社", name: "秩父神社", summary: "秩父の総社として古くから信仰される神社。冬の夜祭が有名。" },
  { id: "saitama-004", prefecture: "埼玉県", region: "関東", category: "施設", name: "鉄道博物館", summary: "本物の車両がずらりと並ぶ鉄道の博物館。" },
  { id: "saitama-005", prefecture: "埼玉県", region: "関東", category: "寺社", name: "三峯神社", summary: "秩父の山の中にある神社。オオカミを守り神とする。" },

  // 千葉県
  { id: "chiba-001", prefecture: "千葉県", region: "関東", category: "寺社", name: "成田山新勝寺", summary: "成田にある大きなお寺。参道のうなぎ屋さんも名物。" },
  { id: "chiba-002", prefecture: "千葉県", region: "関東", category: "自然", name: "鋸山", summary: "岩肌が切り立った山。崖の上から見下ろす「地獄のぞき」が有名。" },
  { id: "chiba-003", prefecture: "千葉県", region: "関東", category: "自然", name: "養老渓谷", summary: "房総の山あいの渓谷。紅葉と滝めぐりが楽しめる。" },
  { id: "chiba-004", prefecture: "千葉県", region: "関東", category: "自然", name: "犬吠埼", summary: "太平洋に突き出た岬。白い灯台が立つ。" },
  { id: "chiba-005", prefecture: "千葉県", region: "関東", category: "施設", name: "鴨川シーワールド", summary: "シャチのショーで知られる海の水族館。" },

  // 東京都
  { id: "tokyo-001", prefecture: "東京都", region: "関東", category: "寺社", name: "浅草寺", summary: "雷門と仲見世で知られる、浅草の古いお寺。" },
  { id: "tokyo-002", prefecture: "東京都", region: "関東", category: "施設", name: "東京スカイツリー", summary: "下町にそびえる電波塔。展望台から東京を一望できる。" },
  { id: "tokyo-003", prefecture: "東京都", region: "関東", category: "施設", name: "東京タワー", summary: "赤と白の電波塔。昔から東京のシンボルとして親しまれる。" },
  { id: "tokyo-004", prefecture: "東京都", region: "関東", category: "寺社", name: "明治神宮", summary: "明治天皇をまつる神社。都心とは思えない広い森に囲まれる。" },
  { id: "tokyo-005", prefecture: "東京都", region: "関東", category: "自然", name: "高尾山", summary: "都心から近く気軽に登れる山。薬王院や展望が楽しめる。" },

  // 神奈川県
  { id: "kanagawa-001", prefecture: "神奈川県", region: "関東", category: "寺社", name: "鎌倉大仏（高徳院）", summary: "鎌倉の露座の大仏。大仏の中に入ることもできる。" },
  { id: "kanagawa-002", prefecture: "神奈川県", region: "関東", category: "寺社", name: "鶴岡八幡宮", summary: "鎌倉の中心にある神社。参道の段葛から本宮を目指す。" },
  { id: "kanagawa-003", prefecture: "神奈川県", region: "関東", category: "温泉", name: "箱根", summary: "温泉と芦ノ湖、山の景色を楽しめる観光地。" },
  { id: "kanagawa-004", prefecture: "神奈川県", region: "関東", category: "自然", name: "江の島", summary: "橋でつながった小さな島。神社や展望台、海の景色が楽しめる。" },
  { id: "kanagawa-005", prefecture: "神奈川県", region: "関東", category: "町並み", name: "横浜中華街", summary: "中華料理店や雑貨店がひしめく日本最大級の中華街。" },

  // 新潟県
  { id: "niigata-001", prefecture: "新潟県", region: "中部", category: "自然", name: "佐渡島", summary: "日本海に浮かぶ大きな島。金山の跡やたらい舟が知られる。" },
  { id: "niigata-002", prefecture: "新潟県", region: "中部", category: "寺社", name: "彌彦神社", summary: "越後の一の宮。弥彦山のふもとに社殿が建つ。" },
  { id: "niigata-003", prefecture: "新潟県", region: "中部", category: "自然", name: "清津峡", summary: "トンネルの先に渓谷の景色が広がる、アート作品のような名所。" },
  { id: "niigata-004", prefecture: "新潟県", region: "中部", category: "温泉", name: "越後湯沢", summary: "スキー場と温泉で知られる町。小説『雪国』の舞台。" },
  { id: "niigata-005", prefecture: "新潟県", region: "中部", category: "自然", name: "笹川流れ", summary: "奇岩や岩礁が続く日本海の海岸線。" },

  // 富山県
  { id: "toyama-001", prefecture: "富山県", region: "中部", category: "自然", name: "立山黒部アルペンルート", summary: "立山を抜けて黒部ダムへ向かう山岳ルート。春の雪の大谷が有名。" },
  { id: "toyama-002", prefecture: "富山県", region: "中部", category: "町並み", name: "五箇山合掌造り集落", summary: "合掌造りの家が残る山あいの集落。世界遺産。" },
  { id: "toyama-003", prefecture: "富山県", region: "中部", category: "自然", name: "黒部峡谷", summary: "トロッコ電車で深い谷を進む峡谷。" },
  { id: "toyama-004", prefecture: "富山県", region: "中部", category: "自然", name: "雨晴海岸", summary: "海越しに立山連峰が見える海岸。" },
  { id: "toyama-005", prefecture: "富山県", region: "中部", category: "施設", name: "富岩運河環水公園", summary: "運河を生かした富山市の公園。夜のライトアップがきれい。" },

  // 石川県
  { id: "ishikawa-001", prefecture: "石川県", region: "中部", category: "城・史跡", name: "兼六園", summary: "金沢の大名庭園。日本三名園のひとつ。冬の雪吊りが有名。" },
  { id: "ishikawa-002", prefecture: "石川県", region: "中部", category: "施設", name: "金沢21世紀美術館", summary: "丸い建物が特徴の現代アートの美術館。" },
  { id: "ishikawa-003", prefecture: "石川県", region: "中部", category: "町並み", name: "ひがし茶屋街", summary: "格子戸の茶屋が並ぶ金沢の町並み。" },
  { id: "ishikawa-004", prefecture: "石川県", region: "中部", category: "自然", name: "白米千枚田", summary: "海に向かって小さな田んぼが段々に連なる景色。" },
  { id: "ishikawa-005", prefecture: "石川県", region: "中部", category: "町並み", name: "輪島朝市", summary: "地元の海産物や工芸品が並ぶ、輪島の朝の市場。" },

  // 福井県
  { id: "fukui-001", prefecture: "福井県", region: "中部", category: "自然", name: "東尋坊", summary: "日本海に面した切り立った岩の崖。" },
  { id: "fukui-002", prefecture: "福井県", region: "中部", category: "寺社", name: "永平寺", summary: "山の中にある禅の修行のお寺。" },
  { id: "fukui-003", prefecture: "福井県", region: "中部", category: "城・史跡", name: "一乗谷朝倉氏遺跡", summary: "戦国大名の朝倉氏の城下町の跡。町並みが復元されている。" },
  { id: "fukui-004", prefecture: "福井県", region: "中部", category: "城・史跡", name: "丸岡城", summary: "古い天守が残る城のひとつ。春は桜がきれい。" },
  { id: "fukui-005", prefecture: "福井県", region: "中部", category: "施設", name: "福井県立恐竜博物館", summary: "恐竜の骨格標本がたくさん並ぶ博物館。" },

  // 山梨県
  { id: "yamanashi-001", prefecture: "山梨県", region: "中部", category: "自然", name: "富士五湖", summary: "富士山のふもとに並ぶ5つの湖。湖越しの富士山が見られる。" },
  { id: "yamanashi-002", prefecture: "山梨県", region: "中部", category: "自然", name: "忍野八海", summary: "富士山の湧き水がたまった池が点在する村。" },
  { id: "yamanashi-003", prefecture: "山梨県", region: "中部", category: "自然", name: "昇仙峡", summary: "甲府の北にある渓谷。奇岩と清流が続く。" },
  { id: "yamanashi-004", prefecture: "山梨県", region: "中部", category: "自然", name: "新倉山浅間公園", summary: "五重塔と富士山を一緒に見られる公園。桜の季節が人気。" },
  { id: "yamanashi-005", prefecture: "山梨県", region: "中部", category: "寺社", name: "身延山久遠寺", summary: "身延山にある日蓮宗の総本山。長い石段としだれ桜で知られる。" },

  // 長野県
  { id: "nagano-001", prefecture: "長野県", region: "中部", category: "寺社", name: "善光寺", summary: "長野市の大きなお寺。「一生に一度は善光寺参り」と言われる。" },
  { id: "nagano-002", prefecture: "長野県", region: "中部", category: "城・史跡", name: "松本城", summary: "黒い天守が特徴の城。国宝のひとつ。" },
  { id: "nagano-003", prefecture: "長野県", region: "中部", category: "自然", name: "上高地", summary: "穂高の山々と梓川の景色が広がる山岳景勝地。河童橋が目印。" },
  { id: "nagano-004", prefecture: "長野県", region: "中部", category: "自然", name: "地獄谷野猿公苑", summary: "温泉に入るサルが見られる場所。" },
  { id: "nagano-005", prefecture: "長野県", region: "中部", category: "町並み", name: "軽井沢", summary: "避暑地として知られる高原の町。おしゃれなお店が並ぶ。" },

  // 岐阜県
  { id: "gifu-001", prefecture: "岐阜県", region: "中部", category: "町並み", name: "白川郷", summary: "合掌造りの家が集まる山あいの村。世界遺産。" },
  { id: "gifu-002", prefecture: "岐阜県", region: "中部", category: "町並み", name: "飛騨高山の古い町並み", summary: "古い商家が並ぶ高山の町並み。朝市も人気。" },
  { id: "gifu-003", prefecture: "岐阜県", region: "中部", category: "温泉", name: "下呂温泉", summary: "川沿いに旅館が並ぶ、名湯として知られる温泉地。" },
  { id: "gifu-004", prefecture: "岐阜県", region: "中部", category: "町並み", name: "郡上八幡", summary: "水路が流れる城下町。夏の郡上おどりで有名。" },
  { id: "gifu-005", prefecture: "岐阜県", region: "中部", category: "城・史跡", name: "岐阜城", summary: "金華山の上に建つ城。織田信長ゆかりの地。" },

  // 静岡県
  { id: "shizuoka-001", prefecture: "静岡県", region: "中部", category: "寺社", name: "富士山本宮浅間大社", summary: "富士山をまつる浅間神社の総本宮。湧き水の池もある。" },
  { id: "shizuoka-002", prefecture: "静岡県", region: "中部", category: "自然", name: "三保の松原", summary: "松林と海の向こうに富士山が見える海岸。" },
  { id: "shizuoka-003", prefecture: "静岡県", region: "中部", category: "温泉", name: "熱海温泉", summary: "海に面した温泉の街。昔から保養地として人気。" },
  { id: "shizuoka-004", prefecture: "静岡県", region: "中部", category: "自然", name: "浜名湖", summary: "海とつながった大きな湖。うなぎで知られる。" },
  { id: "shizuoka-005", prefecture: "静岡県", region: "中部", category: "自然", name: "河津七滝", summary: "伊豆の山あいに7つの滝が続く散策路。" },

  // 愛知県
  { id: "aichi-001", prefecture: "愛知県", region: "中部", category: "城・史跡", name: "名古屋城", summary: "金のしゃちほこで知られる城。本丸御殿が復元されている。" },
  { id: "aichi-002", prefecture: "愛知県", region: "中部", category: "寺社", name: "熱田神宮", summary: "三種の神器のひとつをまつると伝わる、名古屋の大きな神社。" },
  { id: "aichi-003", prefecture: "愛知県", region: "中部", category: "城・史跡", name: "犬山城", summary: "木曽川の崖の上に建つ、古い天守が残る城。国宝。" },
  { id: "aichi-004", prefecture: "愛知県", region: "中部", category: "施設", name: "博物館明治村", summary: "明治時代の建物を移して集めた野外博物館。" },
  { id: "aichi-005", prefecture: "愛知県", region: "中部", category: "自然", name: "香嵐渓", summary: "川沿いの山がもみじに染まる紅葉の名所。" },

  // 三重県
  { id: "mie-001", prefecture: "三重県", region: "近畿", category: "寺社", name: "伊勢神宮", summary: "内宮と外宮からなる、日本でいちばん格式の高い神社。" },
  { id: "mie-002", prefecture: "三重県", region: "近畿", category: "自然", name: "夫婦岩", summary: "しめ縄で結ばれたふたつの岩。二見の海に並ぶ。" },
  { id: "mie-003", prefecture: "三重県", region: "近畿", category: "施設", name: "鳥羽水族館", summary: "ジュゴンなど珍しい海の生き物が見られる水族館。" },
  { id: "mie-004", prefecture: "三重県", region: "近畿", category: "城・史跡", name: "熊野古道", summary: "紀伊半島の山を越えていく昔の参詣道。世界遺産。" },
  { id: "mie-005", prefecture: "三重県", region: "近畿", category: "施設", name: "ナガシマスパーランド", summary: "大きなジェットコースターで知られる遊園地。" },

  // 滋賀県
  { id: "shiga-001", prefecture: "滋賀県", region: "近畿", category: "自然", name: "琵琶湖", summary: "日本でいちばん大きな湖。湖岸の景色や遊覧船が楽しめる。" },
  { id: "shiga-002", prefecture: "滋賀県", region: "近畿", category: "城・史跡", name: "彦根城", summary: "古い天守が残る城。国宝。ひこにゃんでも有名。" },
  { id: "shiga-003", prefecture: "滋賀県", region: "近畿", category: "寺社", name: "比叡山延暦寺", summary: "比叡山にある天台宗の総本山。世界遺産。" },
  { id: "shiga-004", prefecture: "滋賀県", region: "近畿", category: "寺社", name: "白鬚神社", summary: "琵琶湖の中に鳥居が立つ神社。" },
  { id: "shiga-005", prefecture: "滋賀県", region: "近畿", category: "町並み", name: "近江八幡の町並み", summary: "水路沿いに古い商家が並ぶ、近江商人の町。" },

  // 京都府
  { id: "kyoto-001", prefecture: "京都府", region: "近畿", category: "寺社", name: "清水寺", summary: "崖にせり出した「清水の舞台」で知られるお寺。" },
  { id: "kyoto-002", prefecture: "京都府", region: "近畿", category: "寺社", name: "金閣寺（鹿苑寺）", summary: "金箔に覆われた舎利殿が池に映るお寺。" },
  { id: "kyoto-003", prefecture: "京都府", region: "近畿", category: "寺社", name: "伏見稲荷大社", summary: "山へ続く千本鳥居で知られる、お稲荷さんの総本宮。" },
  { id: "kyoto-004", prefecture: "京都府", region: "近畿", category: "自然", name: "嵐山", summary: "渡月橋と竹林の小径で知られる京都の景勝地。" },
  { id: "kyoto-005", prefecture: "京都府", region: "近畿", category: "自然", name: "天橋立", summary: "海に細長く伸びる松並木の砂州。日本三景のひとつ。" },

  // 大阪府
  { id: "osaka-001", prefecture: "大阪府", region: "近畿", category: "城・史跡", name: "大阪城", summary: "豊臣秀吉が築いた城。広い公園に囲まれる。" },
  { id: "osaka-002", prefecture: "大阪府", region: "近畿", category: "町並み", name: "道頓堀", summary: "大きな看板と食べ歩きの店が並ぶ大阪の繁華街。" },
  { id: "osaka-003", prefecture: "大阪府", region: "近畿", category: "施設", name: "通天閣", summary: "新世界にある展望塔。レトロな下町の雰囲気が楽しめる。" },
  { id: "osaka-004", prefecture: "大阪府", region: "近畿", category: "施設", name: "海遊館", summary: "ジンベエザメが泳ぐ大きな水槽で知られる水族館。" },
  { id: "osaka-005", prefecture: "大阪府", region: "近畿", category: "寺社", name: "住吉大社", summary: "住吉さんと呼ばれる大阪の神社。そり橋が有名。" },

  // 兵庫県
  { id: "hyogo-001", prefecture: "兵庫県", region: "近畿", category: "城・史跡", name: "姫路城", summary: "白い天守が美しい城。白鷺城とも呼ばれる世界遺産。" },
  { id: "hyogo-002", prefecture: "兵庫県", region: "近畿", category: "温泉", name: "有馬温泉", summary: "六甲山の北にある古い温泉。金泉・銀泉で知られる。" },
  { id: "hyogo-003", prefecture: "兵庫県", region: "近畿", category: "温泉", name: "城崎温泉", summary: "浴衣で外湯めぐりができる温泉街。" },
  { id: "hyogo-004", prefecture: "兵庫県", region: "近畿", category: "町並み", name: "神戸港", summary: "ポートタワーや海沿いの公園がある神戸の港。" },
  { id: "hyogo-005", prefecture: "兵庫県", region: "近畿", category: "城・史跡", name: "竹田城跡", summary: "山の上に石垣が残る城跡。雲海に浮かぶ姿で知られる。" },

  // 奈良県
  { id: "nara-001", prefecture: "奈良県", region: "近畿", category: "寺社", name: "東大寺", summary: "大きな大仏で知られるお寺。世界遺産。" },
  { id: "nara-002", prefecture: "奈良県", region: "近畿", category: "自然", name: "奈良公園", summary: "たくさんのシカが歩く広い公園。周りに寺社が集まる。" },
  { id: "nara-003", prefecture: "奈良県", region: "近畿", category: "寺社", name: "法隆寺", summary: "現存する世界最古級の木造建築があるお寺。世界遺産。" },
  { id: "nara-004", prefecture: "奈良県", region: "近畿", category: "寺社", name: "春日大社", summary: "朱色の社殿とたくさんの灯籠で知られる神社。世界遺産。" },
  { id: "nara-005", prefecture: "奈良県", region: "近畿", category: "自然", name: "吉野山", summary: "山一面に桜が咲く桜の名所。世界遺産の一部。" },

  // 和歌山県
  { id: "wakayama-001", prefecture: "和歌山県", region: "近畿", category: "寺社", name: "熊野那智大社", summary: "熊野三山のひとつ。那智の滝の近くに建つ神社。" },
  { id: "wakayama-002", prefecture: "和歌山県", region: "近畿", category: "自然", name: "那智の滝", summary: "高いところから一気に流れ落ちる大きな滝。日本三名瀑のひとつ。" },
  { id: "wakayama-003", prefecture: "和歌山県", region: "近畿", category: "寺社", name: "高野山", summary: "山の上にお寺が集まる真言宗の聖地。世界遺産。" },
  { id: "wakayama-004", prefecture: "和歌山県", region: "近畿", category: "温泉", name: "白浜", summary: "白い砂浜と温泉で知られる海辺のリゾート。" },
  { id: "wakayama-005", prefecture: "和歌山県", region: "近畿", category: "城・史跡", name: "和歌山城", summary: "和歌山市の中心にある城。徳川御三家の紀州藩の城。" },

  // 鳥取県
  { id: "tottori-001", prefecture: "鳥取県", region: "中国", category: "自然", name: "鳥取砂丘", summary: "海沿いに広がる大きな砂丘。ラクダに乗ることもできる。" },
  { id: "tottori-002", prefecture: "鳥取県", region: "中国", category: "自然", name: "大山", summary: "中国地方でいちばん高い山。見る方向で形が変わる。" },
  { id: "tottori-003", prefecture: "鳥取県", region: "中国", category: "寺社", name: "三徳山三佛寺投入堂", summary: "崖のくぼみに建つお堂。険しい道を登って参拝する。" },
  { id: "tottori-004", prefecture: "鳥取県", region: "中国", category: "町並み", name: "水木しげるロード", summary: "妖怪のブロンズ像が並ぶ境港の商店街。" },
  { id: "tottori-005", prefecture: "鳥取県", region: "中国", category: "自然", name: "浦富海岸", summary: "入り江と小島が続く、透明な海の海岸。" },

  // 島根県
  { id: "shimane-001", prefecture: "島根県", region: "中国", category: "寺社", name: "出雲大社", summary: "縁結びの神様で知られる大きな神社。太いしめ縄が有名。" },
  { id: "shimane-002", prefecture: "島根県", region: "中国", category: "城・史跡", name: "松江城", summary: "古い天守が残る城。国宝。堀を舟で巡れる。" },
  { id: "shimane-003", prefecture: "島根県", region: "中国", category: "城・史跡", name: "石見銀山", summary: "昔の銀山の跡と町並み。世界遺産。" },
  { id: "shimane-004", prefecture: "島根県", region: "中国", category: "施設", name: "足立美術館", summary: "庭園の美しさで知られる美術館。窓から庭を絵のように眺められる。" },
  { id: "shimane-005", prefecture: "島根県", region: "中国", category: "自然", name: "宍道湖", summary: "松江の湖。夕日の名所。" },

  // 岡山県
  { id: "okayama-001", prefecture: "岡山県", region: "中国", category: "城・史跡", name: "岡山後楽園", summary: "岡山の大名庭園。日本三名園のひとつ。" },
  { id: "okayama-002", prefecture: "岡山県", region: "中国", category: "城・史跡", name: "岡山城", summary: "黒い外観から烏城とも呼ばれる城。" },
  { id: "okayama-003", prefecture: "岡山県", region: "中国", category: "町並み", name: "倉敷美観地区", summary: "白壁の蔵と柳並木の川が続く倉敷の町並み。" },
  { id: "okayama-004", prefecture: "岡山県", region: "中国", category: "寺社", name: "吉備津神社", summary: "桃太郎伝説ゆかりの神社。長い廊下が有名。" },
  { id: "okayama-005", prefecture: "岡山県", region: "中国", category: "城・史跡", name: "備中松山城", summary: "山の上に建つ、古い天守が残る城。雲海に浮かぶ姿が人気。" },

  // 広島県
  { id: "hiroshima-001", prefecture: "広島県", region: "中国", category: "寺社", name: "厳島神社", summary: "海の上に建つ朱色の社殿と大鳥居で知られる、宮島の神社。世界遺産。" },
  { id: "hiroshima-002", prefecture: "広島県", region: "中国", category: "城・史跡", name: "原爆ドーム", summary: "原爆の被害を今に伝える建物。平和への願いを込めた世界遺産。" },
  { id: "hiroshima-003", prefecture: "広島県", region: "中国", category: "城・史跡", name: "平和記念公園", summary: "原爆ドームの向かいに広がる公園。資料館や慰霊碑がある。" },
  { id: "hiroshima-004", prefecture: "広島県", region: "中国", category: "城・史跡", name: "縮景園", summary: "広島市の中心にある大名庭園。池のまわりを歩きながら景色を楽しめる。" },
  { id: "hiroshima-005", prefecture: "広島県", region: "中国", category: "町並み", name: "鞆の浦", summary: "瀬戸内海に面した古い港町。昔ながらの町並みと海の景色が残る。" },

  // 山口県
  { id: "yamaguchi-001", prefecture: "山口県", region: "中国", category: "城・史跡", name: "錦帯橋", summary: "アーチが連なる木の橋。岩国の川にかかる。" },
  { id: "yamaguchi-002", prefecture: "山口県", region: "中国", category: "自然", name: "秋吉台", summary: "白い石灰岩が草原に点在する、日本最大級のカルスト台地。" },
  { id: "yamaguchi-003", prefecture: "山口県", region: "中国", category: "自然", name: "秋芳洞", summary: "秋吉台の地下に広がる大きな鍾乳洞。" },
  { id: "yamaguchi-004", prefecture: "山口県", region: "中国", category: "自然", name: "角島大橋", summary: "エメラルドグリーンの海を渡る長い橋。" },
  { id: "yamaguchi-005", prefecture: "山口県", region: "中国", category: "寺社", name: "元乃隅神社", summary: "海に向かって赤い鳥居がたくさん並ぶ神社。" },

  // 徳島県
  { id: "tokushima-001", prefecture: "徳島県", region: "四国", category: "自然", name: "鳴門の渦潮", summary: "鳴門海峡にできる大きな渦潮。船や橋の上から見られる。" },
  { id: "tokushima-002", prefecture: "徳島県", region: "四国", category: "自然", name: "大歩危・小歩危", summary: "吉野川がつくった深い渓谷。舟下りで巡れる。" },
  { id: "tokushima-003", prefecture: "徳島県", region: "四国", category: "城・史跡", name: "祖谷のかずら橋", summary: "植物のかずらで編まれた吊り橋。祖谷の山あいにある。" },
  { id: "tokushima-004", prefecture: "徳島県", region: "四国", category: "自然", name: "眉山", summary: "徳島市を見渡せる山。ロープウェイで登れる。" },
  { id: "tokushima-005", prefecture: "徳島県", region: "四国", category: "施設", name: "大塚国際美術館", summary: "世界の名画を陶板で原寸大に再現した美術館。" },

  // 香川県
  { id: "kagawa-001", prefecture: "香川県", region: "四国", category: "寺社", name: "金刀比羅宮", summary: "こんぴらさんと呼ばれる神社。長い石段で知られる。" },
  { id: "kagawa-002", prefecture: "香川県", region: "四国", category: "城・史跡", name: "栗林公園", summary: "背後の山を借景にした、高松の大名庭園。" },
  { id: "kagawa-003", prefecture: "香川県", region: "四国", category: "自然", name: "小豆島", summary: "瀬戸内海の島。オリーブと寒霞渓の景色で知られる。" },
  { id: "kagawa-004", prefecture: "香川県", region: "四国", category: "施設", name: "直島", summary: "現代アートの美術館や作品が点在する島。" },  // 要確認（ジャンル）
  { id: "kagawa-005", prefecture: "香川県", region: "四国", category: "自然", name: "父母ヶ浜", summary: "潮だまりに空が映り「日本のウユニ塩湖」と呼ばれる浜。" },

  // 愛媛県
  { id: "ehime-001", prefecture: "愛媛県", region: "四国", category: "温泉", name: "道後温泉", summary: "古い歴史を持つ温泉。木造の本館が有名。" },
  { id: "ehime-002", prefecture: "愛媛県", region: "四国", category: "城・史跡", name: "松山城", summary: "松山市の山の上に建つ、古い天守が残る城。" },
  { id: "ehime-003", prefecture: "愛媛県", region: "四国", category: "自然", name: "しまなみ海道", summary: "瀬戸内海の島々を橋で結ぶ道。自転車で渡れる。" },
  { id: "ehime-004", prefecture: "愛媛県", region: "四国", category: "町並み", name: "内子の町並み", summary: "白壁の商家が並ぶ町並み。木蝋で栄えた。" },
  { id: "ehime-005", prefecture: "愛媛県", region: "四国", category: "自然", name: "石鎚山", summary: "西日本でいちばん高い山。山岳信仰の山。" },

  // 高知県
  { id: "kochi-001", prefecture: "高知県", region: "四国", category: "自然", name: "桂浜", summary: "坂本龍馬の像が立つ、弓なりの浜辺。" },
  { id: "kochi-002", prefecture: "高知県", region: "四国", category: "城・史跡", name: "高知城", summary: "古い天守が残る城。追手門と天守を一緒に見られる。" },
  { id: "kochi-003", prefecture: "高知県", region: "四国", category: "自然", name: "四万十川", summary: "清流として知られる川。沈下橋が架かる。" },
  { id: "kochi-004", prefecture: "高知県", region: "四国", category: "自然", name: "足摺岬", summary: "四国の南の端にある岬。断崖と灯台がある。" },
  { id: "kochi-005", prefecture: "高知県", region: "四国", category: "自然", name: "室戸岬", summary: "太平洋に突き出た岬。ジオパークの海岸が続く。" },

  // 福岡県
  { id: "fukuoka-001", prefecture: "福岡県", region: "九州・沖縄", category: "寺社", name: "太宰府天満宮", summary: "学問の神様・菅原道真をまつる神社。梅の名所。" },
  { id: "fukuoka-002", prefecture: "福岡県", region: "九州・沖縄", category: "町並み", name: "門司港レトロ", summary: "レトロな洋風の建物が残る港の町並み。" },
  { id: "fukuoka-003", prefecture: "福岡県", region: "九州・沖縄", category: "町並み", name: "柳川の川下り", summary: "どんこ舟で掘割を巡る水の町。" },
  { id: "fukuoka-004", prefecture: "福岡県", region: "九州・沖縄", category: "施設", name: "福岡タワー", summary: "福岡の海辺に立つタワー。展望室から街と海を見渡せる。" },
  { id: "fukuoka-005", prefecture: "福岡県", region: "九州・沖縄", category: "寺社", name: "宮地嶽神社", summary: "参道の先に海へまっすぐ続く「光の道」で知られる神社。" },

  // 佐賀県
  { id: "saga-001", prefecture: "佐賀県", region: "九州・沖縄", category: "城・史跡", name: "吉野ヶ里遺跡", summary: "弥生時代の大きなむらの跡。建物が復元されている。" },
  { id: "saga-002", prefecture: "佐賀県", region: "九州・沖縄", category: "町並み", name: "有田の町並み", summary: "有田焼の窯元やお店が並ぶ焼き物の町。" },
  { id: "saga-003", prefecture: "佐賀県", region: "九州・沖縄", category: "城・史跡", name: "唐津城", summary: "唐津湾に面した城。海と松原を見渡せる。" },
  { id: "saga-004", prefecture: "佐賀県", region: "九州・沖縄", category: "寺社", name: "祐徳稲荷神社", summary: "朱色の社殿が崖にせり出すように建つ稲荷神社。" },
  { id: "saga-005", prefecture: "佐賀県", region: "九州・沖縄", category: "温泉", name: "嬉野温泉", summary: "肌がすべすべになる湯と、湯豆腐で知られる温泉地。" },

  // 長崎県
  { id: "nagasaki-001", prefecture: "長崎県", region: "九州・沖縄", category: "城・史跡", name: "グラバー園", summary: "長崎の港を見下ろす丘に、幕末から明治の洋館が集まる庭園。" },
  { id: "nagasaki-002", prefecture: "長崎県", region: "九州・沖縄", category: "寺社", name: "大浦天主堂", summary: "長崎にある古い教会。国宝。" },
  { id: "nagasaki-003", prefecture: "長崎県", region: "九州・沖縄", category: "城・史跡", name: "軍艦島（端島）", summary: "炭鉱の建物が残る島。船で上陸ツアーができる。" },
  { id: "nagasaki-004", prefecture: "長崎県", region: "九州・沖縄", category: "施設", name: "ハウステンボス", summary: "ヨーロッパの街並みを再現したテーマパーク。" },
  { id: "nagasaki-005", prefecture: "長崎県", region: "九州・沖縄", category: "自然", name: "稲佐山", summary: "長崎の夜景を見渡せる山。ロープウェイで登れる。" },

  // 熊本県
  { id: "kumamoto-001", prefecture: "熊本県", region: "九州・沖縄", category: "寺社", name: "日本一の石段（釈迦院御坂遊歩道）", summary: "山の上の釈迦院へ続く、段数日本一の長い石段。登りきると達成感がある。" },
  { id: "kumamoto-002", prefecture: "熊本県", region: "九州・沖縄", category: "城・史跡", name: "熊本城", summary: "加藤清正が築いた城。高く反り返った石垣が見どころ。" },
  { id: "kumamoto-003", prefecture: "熊本県", region: "九州・沖縄", category: "自然", name: "阿蘇山", summary: "世界有数の大きなカルデラを持つ火山。まわりに広い草原が広がる。" },
  { id: "kumamoto-004", prefecture: "熊本県", region: "九州・沖縄", category: "城・史跡", name: "水前寺成趣園", summary: "東海道五十三次の景色をまねたといわれる庭園。湧き水の池がきれい。" },
  { id: "kumamoto-005", prefecture: "熊本県", region: "九州・沖縄", category: "城・史跡", name: "通潤橋", summary: "江戸時代に造られた石造りの水路橋。橋から水を放つ「放水」が有名。" },

  // 大分県
  { id: "oita-001", prefecture: "大分県", region: "九州・沖縄", category: "温泉", name: "別府温泉", summary: "湯けむりが上がる温泉の街。地獄めぐりが有名。" },
  { id: "oita-002", prefecture: "大分県", region: "九州・沖縄", category: "温泉", name: "由布院温泉", summary: "由布岳のふもとの温泉地。おしゃれなお店が並ぶ。" },
  { id: "oita-003", prefecture: "大分県", region: "九州・沖縄", category: "寺社", name: "宇佐神宮", summary: "全国の八幡さまの総本宮。" },
  { id: "oita-004", prefecture: "大分県", region: "九州・沖縄", category: "寺社", name: "臼杵石仏", summary: "岩に彫られた仏像が並ぶ石仏群。国宝。" },
  { id: "oita-005", prefecture: "大分県", region: "九州・沖縄", category: "自然", name: "九重“夢”大吊橋", summary: "山あいの谷にかかる歩行者用の長い吊り橋。紅葉がきれい。" },

  // 宮崎県
  { id: "miyazaki-001", prefecture: "宮崎県", region: "九州・沖縄", category: "自然", name: "高千穂峡", summary: "柱のような岩の崖と滝に囲まれた峡谷。ボートで巡れる。" },
  { id: "miyazaki-002", prefecture: "宮崎県", region: "九州・沖縄", category: "寺社", name: "天岩戸神社", summary: "天岩戸の神話ゆかりの神社。" },
  { id: "miyazaki-003", prefecture: "宮崎県", region: "九州・沖縄", category: "自然", name: "青島", summary: "「鬼の洗濯板」と呼ばれる岩に囲まれた小さな島。" },
  { id: "miyazaki-004", prefecture: "宮崎県", region: "九州・沖縄", category: "寺社", name: "鵜戸神宮", summary: "海辺の洞窟の中に本殿がある神社。" },
  { id: "miyazaki-005", prefecture: "宮崎県", region: "九州・沖縄", category: "自然", name: "えびの高原", summary: "霧島連山の高原。火口湖めぐりやハイキングが楽しめる。" },

  // 鹿児島県
  { id: "kagoshima-001", prefecture: "鹿児島県", region: "九州・沖縄", category: "自然", name: "桜島", summary: "鹿児島湾に浮かぶ活火山。フェリーで渡れる。" },
  { id: "kagoshima-002", prefecture: "鹿児島県", region: "九州・沖縄", category: "自然", name: "屋久島", summary: "屋久杉の森が広がる島。世界自然遺産。" },
  { id: "kagoshima-003", prefecture: "鹿児島県", region: "九州・沖縄", category: "城・史跡", name: "仙巌園", summary: "桜島を築山に見立てた、島津家の大名庭園。" },
  { id: "kagoshima-004", prefecture: "鹿児島県", region: "九州・沖縄", category: "温泉", name: "指宿温泉", summary: "砂むし風呂で知られる温泉地。" },
  { id: "kagoshima-005", prefecture: "鹿児島県", region: "九州・沖縄", category: "寺社", name: "霧島神宮", summary: "霧島の山中にある朱色の社殿の神社。" },

  // 沖縄県
  { id: "okinawa-001", prefecture: "沖縄県", region: "九州・沖縄", category: "城・史跡", name: "首里城", summary: "琉球王国の王様が住んでいた城。" },
  { id: "okinawa-002", prefecture: "沖縄県", region: "九州・沖縄", category: "施設", name: "沖縄美ら海水族館", summary: "ジンベエザメが泳ぐ大きな水槽で知られる水族館。" },
  { id: "okinawa-003", prefecture: "沖縄県", region: "九州・沖縄", category: "町並み", name: "国際通り", summary: "那覇の中心にあるお土産屋さんや飲食店が並ぶ通り。" },
  { id: "okinawa-004", prefecture: "沖縄県", region: "九州・沖縄", category: "自然", name: "万座毛", summary: "象の鼻のような形の崖がある海岸。" },
  { id: "okinawa-005", prefecture: "沖縄県", region: "九州・沖縄", category: "寺社", name: "斎場御嶽", summary: "琉球王国の聖地とされる場所。世界遺産。" },
];
