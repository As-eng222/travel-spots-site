// 名所の一覧を、都道府県ごとに画面に出す
// SPOTS は spots.js で作ったもの。index.html で先に読み込んでいるので、ここで使える。

// 1. 都道府県の名前を、重ならないように順番に集める
//    Python なら:
//      prefectures = []
//      for spot in SPOTS:
//          if spot["prefecture"] not in prefectures:
//              prefectures.append(spot["prefecture"])
const prefectures = [];
for (const spot of SPOTS) {
  if (!prefectures.includes(spot.prefecture)) {
    prefectures.push(spot.prefecture);
  }
}

// 2. 一覧を入れる場所（index.html の <div id="spot-list">）を取ってくる
const spotList = document.getElementById("spot-list");

// 3. 都道府県ごとに「見出し」と「名所の箇条書き」を作って、画面に足す
for (const prefecture of prefectures) {
  // 見出し <h2>広島県</h2> を作る
  const heading = document.createElement("h2");
  heading.textContent = prefecture;
  spotList.appendChild(heading);

  // 箇条書きの入れ物 <ul> を作る
  const ul = document.createElement("ul");

  // この都道府県の名所だけを <li> にして <ul> に入れる
  for (const spot of SPOTS) {
    if (spot.prefecture === prefecture) {
      const li = document.createElement("li");
      li.textContent = spot.name;
      ul.appendChild(li);
    }
  }

  spotList.appendChild(ul);
}
