// 名所の一覧（最初から入れておくデータ）
// 入れるのは「ID・都道府県・名前」だけ。他のサイトの説明文や写真は入れない。
//
// Python で書くとこんな感じ（リストの中に辞書）:
//   SPOTS = [
//       {"id": "hiroshima-001", "prefecture": "広島県", "name": "厳島神社"},
//       ...
//   ]

const SPOTS = [
  // 広島県
  { id: "hiroshima-001", prefecture: "広島県", name: "厳島神社" },
  { id: "hiroshima-002", prefecture: "広島県", name: "原爆ドーム" },
  { id: "hiroshima-003", prefecture: "広島県", name: "平和記念公園" },
  { id: "hiroshima-004", prefecture: "広島県", name: "縮景園" },
  { id: "hiroshima-005", prefecture: "広島県", name: "鞆の浦" },

  // 熊本県
  { id: "kumamoto-001", prefecture: "熊本県", name: "日本一の石段（釈迦院御坂遊歩道）" },
  { id: "kumamoto-002", prefecture: "熊本県", name: "熊本城" },
  { id: "kumamoto-003", prefecture: "熊本県", name: "阿蘇山" },
  { id: "kumamoto-004", prefecture: "熊本県", name: "水前寺成趣園" },
  { id: "kumamoto-005", prefecture: "熊本県", name: "通潤橋" },
];
