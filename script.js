const content = document.getElementById("content");

function openLetter(){
  content.innerHTML = `
    <h2>حبيبتي 🤍</h2>
    <p>وجودك بحياتي يجعل كل شيء ألطف…</p>
    <p>حتى أيامي العادية صارت مميزة ✨</p>
    <button onclick="game()">لعبة صغيرة 🎯</button>
  `;
  heartsRain();
}

function game(){
  content.innerHTML = `
    <h2>اضغطي القلوب 💕</h2>
    <div id="game"></div>
    <p id="msg"></p>
  `;

  const msgs = [
    "ضحكتك تسعدني",
    "قلبك نقي",
    "تفهمينني",
    "وجودك أمان",
    "أحبك 🤍"
  ];

  for(let i=0;i<5;i++){
    const h = document.createElement("span");
    h.innerHTML = "❤️";
    h.style.fontSize = "30px";
    h.style.margin = "10px";
    h.style.cursor = "pointer";
    h.onclick = ()=> {
      document.getElementById("msg").innerText = msgs[i];
      if(i === 4) finalSurprise();
    };
    document.getElementById("game").appendChild(h);
  }
}

function finalSurprise(){
  setTimeout(()=>{
    content.innerHTML = `
      <h2>لا تضغطي 👀</h2>
      <button onclick="boom()">😏</button>
    `;
  },1000);
}

function boom(){
  content.innerHTML = `
    <h1>💖</h1>
    <p>كنت أعرف أنك ستضغطين…</p>
    <p>لأنك فضولية وجميلة 🤍</p>
    <p>عيد حب سعيد</p>
  `;
  heartsRain();
}

function heartsRain(){
  setInterval(()=>{
    const h = document.createElement("div");
    h.innerText = "❤️";
    h.style.position="fixed";
    h.style.left=Math.random()*100+"vw";
    h.style.top="-10px";
    h.style.fontSize="20px";
    h.style.animation="fall 4s linear";
    document.body.appendChild(h);
    setTimeout(()=>h.remove(),4000);
  },700);
}