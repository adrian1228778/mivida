const $ = (q) => document.querySelector(q);

const yearEl = $("#year");
const toastEl = $("#toast");

const music = $("#bgMusic");
const musicBtn = $("#musicBtn");
const musicIcon = $("#musicIcon");

const heroImg = $("#heroImg");
const viewerImg = $("#viewerImg");
const viewerCaption = $("#viewerCaption");

function toast(msg){
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastEl._t);
  toastEl._t = setTimeout(()=>toastEl.classList.remove("show"), 1900);
}

function abrirModal(id){
  const el = document.getElementById(id);
  el.classList.add("show");
  el.setAttribute("aria-hidden", "false");
}

function fecharModal(id){
  const el = document.getElementById(id);
  el.classList.remove("show");
  el.setAttribute("aria-hidden", "true");
}

function setTexto(id, texto){
  const el = document.getElementById(id);
  if (el) el.textContent = texto ?? "";
}

function renderizarChips(){
  const wrap = $("#chips");
  wrap.innerHTML = "";
  (APP_DATA.chips || []).forEach((c)=>{
    const span = document.createElement("span");
    span.className = "chip";
    span.textContent = c;
    wrap.appendChild(span);
  });
}

function renderizarLinhaDoTempo(){
  const wrap = $("#timeline");
  wrap.innerHTML = "";
  (APP_DATA.timeline || []).forEach((it)=>{
    const row = document.createElement("div");
    row.className = "t-item";
    row.innerHTML = `
      <div class="t-dot"></div>
      <div>
        <div class="t-date">${it.date}</div>
        <div class="t-text">${it.text}</div>
      </div>
    `;
    wrap.appendChild(row);
  });
}

function renderizarGaleria(){
  const wrap = $("#gallery");
  wrap.innerHTML = "";

  (APP_DATA.gallery || []).forEach((g, idx)=>{
    const card = document.createElement("div");
    card.className = "g-item";
    card.innerHTML = `<img src="${g.src}" alt="foto ${idx+1}">`;
    card.addEventListener("click", ()=>{
      viewerImg.src = g.src;
      viewerCaption.textContent = g.caption || "";
    });
    wrap.appendChild(card);
  });

  if (APP_DATA.gallery?.[0]) {
    viewerImg.src = APP_DATA.gallery[0].src;
    viewerCaption.textContent = APP_DATA.gallery[0].caption || "";
  }
}

function iniciarConteudo(){
  setTexto("appTitle", APP_DATA.title);
  setTexto("appSubtitle", APP_DATA.subtitle);

  setTexto("heroTitle", APP_DATA.heroTitle);
  setTexto("heroText", APP_DATA.heroText);

  heroImg.src = APP_DATA.heroImage;
  setTexto("heroCaption", APP_DATA.heroCaption);

  setTexto("letterContent", APP_DATA.letter);

  setTexto("promiseText", APP_DATA.promiseText);
  setTexto("promiseTitle", APP_DATA.promiseTitle);
  setTexto("promiseSub", APP_DATA.promiseSub);

  setTexto("questionTitle", APP_DATA.questionTitle);
  setTexto("questionText", APP_DATA.questionText);

  renderizarChips();
  renderizarLinhaDoTempo();
  renderizarGaleria();

  yearEl.textContent = new Date().getFullYear();
}

function configurarModais(){
  $("#openLetterBtn").addEventListener("click", ()=> abrirModal("letterModal"));
  $("#openGalleryBtn").addEventListener("click", ()=> abrirModal("galleryModal"));

  document.body.addEventListener("click", (e)=>{
    const target = e.target;
    const closeId = target?.getAttribute?.("data-close");
    if (closeId) fecharModal(closeId);
  });

  window.addEventListener("keydown", (e)=>{
    if (e.key === "Escape"){
      fecharModal("letterModal");
      fecharModal("galleryModal");
    }
  });
}

function configurarMusica(){
  let tocando = false;

  async function alternar(){
    try{
      if (!tocando){
        await music.play();
        tocando = true;
        musicIcon.textContent = "⏸";
        toast("Música ativada ♪");
      }else{
        music.pause();
        tocando = false;
        musicIcon.textContent = "♪";
        toast("Música pausada");
      }
    }catch{
      toast("Toque novamente para permitir o áudio.");
    }
  }

  musicBtn.addEventListener("click", alternar);
}

function configurarPerguntaFinal(){
  const yesBtn = $("#yesBtn");
  const noBtn = $("#noBtn");

  yesBtn.addEventListener("click", ()=>{
    explosaoConfete();
    toast("Eu sabia que você ia dizer SIM 💖");
    mostrarTelaAmor();
  });

  // Botão “Não” foge 😏
  noBtn.addEventListener("mouseenter", ()=> moverBotaoNao(noBtn));
  noBtn.addEventListener("click", ()=>{
    moverBotaoNao(noBtn);
    toast("Não tão rápido 😌");
  });
}

function moverBotaoNao(btn){
  const margem = 18;
  const vw = Math.max(document.documentElement.clientWidth, window.innerWidth || 0);
  const vh = Math.max(document.documentElement.clientHeight, window.innerHeight || 0);

  const x = Math.random() * (vw - btn.offsetWidth - margem*2) + margem;
  const y = Math.random() * (vh - btn.offsetHeight - margem*2) + margem;

  btn.style.position = "fixed";
  btn.style.left = `${x}px`;
  btn.style.top = `${y}px`;
  btn.style.zIndex = 70;
}

function mostrarTelaAmor(){
  const overlay = document.createElement("div");
  overlay.style.position = "fixed";
  overlay.style.inset = "0";
  overlay.style.background = "rgba(0,0,0,.65)";
  overlay.style.backdropFilter = "blur(8px)";
  overlay.style.display = "grid";
  overlay.style.placeItems = "center";
  overlay.style.zIndex = 80;

  overlay.innerHTML = `
    <div style="
      width:min(720px,92vw);
      border:1px solid rgba(255,255,255,.16);
      background: rgba(18,15,22,.92);
      border-radius: 24px;
      padding: 22px;
      text-align:center;
      box-shadow: 0 18px 60px rgba(0,0,0,.5);
    ">
      <div style="font-weight:900; font-size: clamp(26px,4vw,42px);">Eu te amo 💘</div>
      <div style="margin-top:8px; color: rgba(255,255,255,.7); font-weight:700;">
        Obrigado por existir. Feliz Dia dos Namorados.
      </div>
      <div style="margin-top:16px; display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
        <button id="copiarBtn" class="btn primary big">Copiar mensagem</button>
        <button id="fecharOverlay" class="btn ghost big">Fechar</button>
      </div>
    </div>
  `;

  document.body.appendChild(overlay);

  overlay.querySelector("#fecharOverlay").addEventListener("click", ()=> overlay.remove());
  overlay.querySelector("#copiarBtn").addEventListener("click", async ()=>{
    const msg = `${APP_DATA.title} — ${APP_DATA.heroTitle}\n\n${APP_DATA.letter}`;
    try{
      await navigator.clipboard.writeText(msg);
      toast("Mensagem copiada ✅");
    }catch{
      toast("Não consegui copiar. Copie manualmente 😅");
    }
  });
}

function explosaoConfete(){
  const qtd = 120;
  for (let i=0;i<qtd;i++){
    const p = document.createElement("div");
    p.style.position = "fixed";
    p.style.left = Math.random()*100 + "vw";
    p.style.top = "-10px";
    p.style.width = "8px";
    p.style.height = "12px";
    p.style.borderRadius = "3px";
    p.style.background = `hsl(${Math.random()*360}, 90%, 65%)`;
    p.style.zIndex = 90;
    p.style.opacity = ".95";
    document.body.appendChild(p);

    const dx = (Math.random() - .5) * 260;
    const dy = Math.random() * 820 + 320;
    const rot = (Math.random() - .5) * 720;
    const dur = Math.random() * 900 + 900;

    p.animate([
      { transform:`translate(0,0) rotate(0deg)` },
      { transform:`translate(${dx}px, ${dy}px) rotate(${rot}deg)` }
    ], { duration: dur, easing:"cubic-bezier(.2,.8,.2,1)" });

    setTimeout(()=> p.remove(), dur + 50);
  }
}

iniciarConteudo();
configurarModais();
configurarMusica();
configurarPerguntaFinal();
toast("Pronto 💖 Abra o index.html");
