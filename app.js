// أضف روابط الفيديو التي تملك حق استخدامها داخل الخاصية video.
const cartoons = [
  {title:"Allah Hu Allah Hu - Hasbi Rabbi",category:"إسلامي",description:"كرتون إسلامي للأطفال • بإذن من IslamicFairyland Production",emoji:"☪️",color:"linear-gradient(135deg,#72d6d0,#398c79)",video:"https://youtu.be/WLbs96B7rIc"},
  {title:"مغامرات الأصدقاء",category:"مغامرات",description:"رحلات واكتشافات ممتعة",emoji:"🧭",color:"linear-gradient(135deg,#ffb454,#e87979)",video:""},
  {title:"عالم الضحك",category:"كوميديا",description:"مواقف مرحة للعائلة",emoji:"😄",color:"linear-gradient(135deg,#f8cf70,#ed8caa)",video:""},
  {title:"المخترع الصغير",category:"تعليمي",description:"علوم وتجارب بطريقة مبسطة",emoji:"🔬",color:"linear-gradient(135deg,#72d6d0,#478cbd)",video:""},
  {title:"أبطال الطبيعة",category:"مغامرات",description:"تعرف على عالم الحيوانات",emoji:"🦊",color:"linear-gradient(135deg,#9acb82,#398c79)",video:""},
  {title:"يوميات القط",category:"كوميديا",description:"حكايات لطيفة ومضحكة",emoji:"🐱",color:"linear-gradient(135deg,#c2a5ed,#7e83cf)",video:""},
  {title:"حروف وألوان",category:"تعليمي",description:"تعلم الحروف والألوان",emoji:"🎨",color:"linear-gradient(135deg,#f58a9a,#d65e83)",video:""}
];
const cards = document.querySelector("#cards");
const search = document.querySelector("#search");
const empty = document.querySelector("#empty");
const count = document.querySelector("#count");
let category = "الكل";
function render(){
  const q = search.value.trim().toLowerCase();
  const shown = cartoons.filter(c => (category==="الكل" || c.category===category) && (c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)));
  cards.innerHTML = shown.map((c) => {
    const idx = cartoons.indexOf(c);
    return `<article class="cartoon-card"><div class="poster" style="background:${c.color}"><span>${c.emoji}</span></div><div class="card-info"><h3>${c.title}</h3><p>${c.description}</p><div class="card-bottom"><span class="tag">${c.category}</span><button class="watch" data-index="${idx}">▶ مشاهدة</button></div></div></article>`;
  }).join("");
  count.textContent = `${shown.length} برامج`;
  empty.hidden = shown.length !== 0;
}
document.querySelector("#filters").addEventListener("click", e => {
  const btn=e.target.closest("button[data-category]"); if(!btn)return;
  category=btn.dataset.category;
  document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));
  render();
});
search.addEventListener("input",render);
const dialog=document.querySelector("#player"), wrap=document.querySelector("#videoWrap");
function getVideoMarkup(video){
  if(!video)return "<p>لم تتم إضافة رابط فيديو لهذا البرنامج بعد.</p>";
  let youtubeId="";
  try{
    const url=new URL(video);
    if(url.hostname==="youtu.be") youtubeId=url.pathname.slice(1);
    if(url.hostname==="www.youtube.com" || url.hostname==="m.youtube.com" || url.hostname==="youtube.com"){
      if(url.pathname.startsWith("/embed/")) youtubeId=url.pathname.split("/")[2];
      else youtubeId=url.searchParams.get("v") || "";
    }
  }catch{}
  if(youtubeId && /^[A-Za-z0-9_-]{6,}$/.test(youtubeId)){
    return `<iframe src="https://www.youtube-nocookie.com/embed/${youtubeId}" title="مشغل الفيديو" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  }
  return `<video controls playsinline src="${video}"></video>`;
}
cards.addEventListener("click",e=>{
  const btn=e.target.closest("[data-index]");if(!btn)return;
  const c=cartoons[Number(btn.dataset.index)];
  document.querySelector("#playerTitle").textContent=c.title;
  wrap.innerHTML=getVideoMarkup(c.video);
  dialog.showModal();
});
document.querySelector("#closePlayer").addEventListener("click",()=>dialog.close());
dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close()});
document.querySelector("#menuBtn").addEventListener("click",()=>document.querySelector("#nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector("#nav").classList.remove("open")));
document.querySelector("#year").textContent=new Date().getFullYear();
render();
