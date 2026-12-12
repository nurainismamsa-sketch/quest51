const tasks=[
 {id:"ielts-main",title:"IELTS — Main lesson",desc:"Pelajari satu konsep utama · 45 menit",xp:30,icon:"📘",kind:"ielts"},
 {id:"ielts-practice",title:"IELTS — Practice",desc:"Latihan dan periksa jawaban · 30 menit",xp:25,icon:"🔎",kind:"ielts"},
 {id:"mura-main",title:"Murajaah — Main round",desc:"Target sesuai jadwal murajaah · 45 menit",xp:30,icon:"📚",kind:"murajaah"},
 {id:"mura-recall",title:"Murajaah — Recall",desc:"Ulang bagian yang perlu diperkuat · 30 menit",xp:20,icon:"🧠",kind:"murajaah"}
];
const KEY="quest51-v2-state", GARDEN_KEY="quest51-garden-v1";
let state=JSON.parse(localStorage.getItem(KEY)||'{"done":[],"xp":0,"reflection":"","streak":0,"lastDate":""}');
let garden=JSON.parse(localStorage.getItem(GARDEN_KEY)||'{"items":[]}');let activeFilter="all";
const $=id=>document.getElementById(id);
function save(){localStorage.setItem(KEY,JSON.stringify(state));}
function saveGarden(){localStorage.setItem(GARDEN_KEY,JSON.stringify(garden));}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function renderTasks(target){$(target).innerHTML=tasks.map(t=>`<label class="quest-card ${state.done.includes(t.id)?"done":""}"><input class="quest-check" type="checkbox" data-task="${t.id}" ${state.done.includes(t.id)?"checked":""}><span class="quest-icon ${t.kind}">${t.icon}</span><span class="quest-info"><h3>${t.title}</h3><p>${t.desc}</p></span><span class="quest-xp">+${t.xp} XP</span></label>`).join("");}
function update(){
 renderTasks("homeQuestList");renderTasks("allQuestList");
 const done=tasks.filter(t=>state.done.includes(t.id)).length,pct=Math.round(done/tasks.length*100);
 $("doneCount").textContent=`${done} / 4 quests`;$ ("percent").textContent=pct+"%";$("mainProgress").style.width=pct+"%";
 $("progressRing").style.background=`conic-gradient(#fff ${pct*3.6}deg,rgba(255,255,255,.22) 0deg)`;
 $("topXp").textContent=state.xp+" XP";$("totalXp").textContent=state.xp;$("totalDone").textContent=state.done.length;
 $("streak").textContent=state.streak;$("statStreak").textContent=state.streak;
 const level=Math.floor(state.xp/100)+1,remain=state.xp%100;
 $("level").textContent=level;$("levelTitle").textContent=["Curious Starter","Brave Explorer","Skill Builder","Quest Champion"][Math.min(level-1,3)];
 $("levelDescription").textContent="Terus kumpulkan XP dari langkah kecilmu.";$("levelProgress").style.width=remain+"%";$("levelXp").textContent=`${remain} / 100 XP to next level`;
 $("mapDay").textContent="01";$("rewardHint").textContent=done===4?"All quests complete! Your surprise is ready.":`Complete ${4-done} more quest${4-done===1?"":"s"} to unlock your surprise.`;
 $("rewardButton").disabled=done!==4;$("rewardButton").style.opacity=done===4?"1":".55";$("reflection").value=state.reflection||"";
 $("mapPath").innerHTML=Array.from({length:51},(_,i)=>`<button class="map-node ${i===0?"current":"locked"}" ${i===0?'aria-label="Day 1, current"':'disabled aria-label="Day '+(i+1)+', locked"'}>${i===0?"🐳":String(i+1).padStart(2,"0")}</button>`).join("");
}
function showScreen(id){document.querySelectorAll(".screen").forEach(s=>s.classList.toggle("active",s.id===id));document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.screen===id));window.scrollTo({top:0,behavior:"smooth"});}
document.addEventListener("change",e=>{if(e.target.matches("[data-task]")){const id=e.target.dataset.task,task=tasks.find(t=>t.id===id);if(e.target.checked&&!state.done.includes(id)){state.done.push(id);state.xp+=task.xp;}else if(!e.target.checked&&state.done.includes(id)){state.done=state.done.filter(x=>x!==id);state.xp=Math.max(0,state.xp-task.xp);}save();update();}});
document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.screen)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>showScreen(b.dataset.go==="quests"?"questsScreen":"homeScreen")));
$("openGarden").addEventListener("click",()=>{showScreen("gardenScreen");renderGarden();});$("openGarden").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showScreen("gardenScreen");renderGarden();}});$("gardenBack").addEventListener("click",()=>showScreen("questsScreen"));
$("saveReflection").addEventListener("click",()=>{state.reflection=$("reflection").value;save();$("savedNote").textContent="Saved ✓";});
function methodFor(type){return {continuation:"Ulang dari bagian pemicu sampai sambungannya lancar, lalu recall tanpa melihat.",similar:"Bandingkan kata pembeda dan minta guru membantu mengecek bagian yang tertukar.",opening:"Latih pembuka ayat atau halaman, lalu sambungkan ke urutan berikutnya.",fluency:"Ulang satu rangkaian dengan tenang. Jika sering berhenti, minta guru menyimak."}[type]||"Ulangi bagian ini lalu lakukan recall.";}
const typeNames={continuation:"Lupa kelanjutan ayat",similar:"Tertukar ayat mirip",opening:"Lupa awal ayat / halaman",fluency:"Sering berhenti / kurang lancar"};
function renderGarden(){
 const pending=garden.items.filter(x=>x.status!=="Recheck").length,fixed=garden.items.filter(x=>x.status==="Recheck").length;
 $("pendingCount").textContent=pending;$("fixedCount").textContent=fixed;$("gardenTotal").textContent=garden.items.length;
 const items=garden.items.filter(x=>activeFilter==="all"||x.status===activeFilter).slice().reverse();
 $("reviewQueue").innerHTML=items.length?items.map(x=>`<article class="review-item"><div class="review-item-top"><h3>Juz ${x.juz} · ${escapeHTML(x.location)}</h3><span class="priority-tag ${x.status.toLowerCase()}">${x.status}</span></div><p><b>${typeNames[x.type]}</b>${x.note?" · "+escapeHTML(x.note):""}</p><p><b>Metode:</b> ${methodFor(x.type)}</p><div class="review-actions"><button data-action="priority" data-id="${x.id}">${x.status==="Priority"?"Set Review":"Mark Priority"}</button><button class="resolve" data-action="resolve" data-id="${x.id}">${x.status==="Recheck"?"Rechecked ✓":"Recall & Recheck ✓"}</button><button class="delete" data-action="delete" data-id="${x.id}">Delete</button></div></article>`).join(""):'<p class="empty-state">Belum ada catatan pada kategori ini.</p>';
 document.querySelectorAll(".filter-chip").forEach(b=>b.classList.toggle("active",b.dataset.filter===activeFilter));
}
for(let i=1;i<=30;i++){const o=document.createElement("option");o.value=i;o.textContent=`Juz ${i}`;$("spotJuz").appendChild(o);}
$("weakSpotForm").addEventListener("submit",e=>{e.preventDefault();const item={id:Date.now().toString(),juz:$("spotJuz").value,location:$("spotLocation").value.trim(),type:$("spotType").value,note:$("spotNote").value.trim(),status:"Review",createdAt:new Date().toISOString()};garden.items.push(item);saveGarden();e.target.reset();$("spotSaved").textContent="Added to your queue ✓";renderGarden();});
document.querySelectorAll(".filter-chip").forEach(b=>b.addEventListener("click",()=>{activeFilter=b.dataset.filter;renderGarden();}));
$("reviewQueue").addEventListener("click",e=>{const b=e.target.closest("button[data-action]");if(!b)return;const item=garden.items.find(x=>x.id===b.dataset.id);if(!item)return;if(b.dataset.action==="priority")item.status=item.status==="Priority"?"Review":"Priority";if(b.dataset.action==="resolve")item.status=item.status==="Recheck"?"Review":"Recheck";if(b.dataset.action==="delete")garden.items=garden.items.filter(x=>x.id!==item.id);saveGarden();renderGarden();});
function openReward(){if(state.done.length!==4)return;const rewards=["Watch one episode of a series you enjoy.","Enjoy your favourite snack or drink.","Take a guilt-free break and listen to music.","Spend some time reading something interesting.","Choose a fun game or mini adventure."];$("rewardText").textContent=rewards[Math.floor(Math.random()*rewards.length)];$("rewardModal").classList.add("open");$("rewardModal").setAttribute("aria-hidden","false");}
$("rewardButton").addEventListener("click",openReward);$("closeModal").addEventListener("click",()=>{$("rewardModal").classList.remove("open");$("rewardModal").setAttribute("aria-hidden","true");});$("claimReward").addEventListener("click",()=>{$("rewardModal").classList.remove("open");$("rewardModal").setAttribute("aria-hidden","true");});$("avatarButton").addEventListener("click",()=>showScreen("progressScreen"));
if("serviceWorker" in navigator&&location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").catch(()=>{}));}
update();
