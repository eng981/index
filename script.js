
const fortunes = [
  {
    name: "🎅 超大吉！",
    comment: "クリスマスの奇跡が起こるかも！今日はあなたが主役！"
  },
  {
    name: "🎄 大吉！",
    comment: "最高のクリスマスになりそう！素敵な幸運が訪れる予感！"
  },
  {
    name: "🎁 中吉！",
    comment: "笑顔いっぱいの一日になりそう！大切な人との時間を大切に！"
  },
  {
    name: "⛄ 小吉！",
    comment: "小さな幸せが見つかる日。身近な人に優しくしてみよう！"
  },
  {
    name: "❄️ 吉！",
    comment: "嬉しいサプライズがあるかも？自分から行動してみて！"
  },
  {
    name: "🌟 末吉！",
    comment: "焦らずゆっくり過ごしてみて。きっといいことがあるよ！"
  }
];

document.getElementById("drawButton").addEventListener("click", function() {

  const randomIndex = Math.floor(Math.random() * fortunes.length);
  const fortune = fortunes[randomIndex];

  document.getElementById("result").textContent = fortune.name;
  document.getElementById("comment").textContent = fortune.comment;

});

const snow = document.getElementById("snow");

for (let i = 0; i < 40; i++) {
  const flake = document.createElement("span");

  flake.className = "snowflake";
  flake.textContent = "❄";

  flake.style.left = Math.random() * 100 + "%";
  flake.style.fontSize = (Math.random() * 12 + 8) + "px";
  flake.style.animationDuration = (Math.random() * 8 + 5) + "s";
  flake.style.animationDelay = (Math.random() * 8) + "s";

  snow.appendChild(flake);
}
