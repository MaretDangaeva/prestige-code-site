(()=>{
"use strict";
const $=id=>document.getElementById(id);
const desk=$("desk"),inside=$("inside"),explorer=$("explorer"),editor=$("editor"),guide=$("guide"),menu=$("menu"),dialog=document.querySelector("dialog"),input=$("name");
const key="prestige.desktop.v1", windows=[explorer,editor];
const initial=()=>({next:6,done:[],items:[
 {id:1,parent:0,name:"Документы",type:"folder"},
 {id:2,parent:0,name:"Картинки",type:"folder"},
 {id:3,parent:0,name:"Привет.txt",type:"text",text:"Привет! Здесь можно писать, исправлять и сохранять текст. Попробуй написать, куда ты полетишь на ракете."},
 {id:4,parent:0,name:"Корзина",type:"bin"},
 {id:5,parent:2,name:"Закат.svg",type:"pic"}]});
let state=initial(),selected=null,current=0,editing=null,clip=null,timeout,dirty=false;
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
const by=id=>state.items.find(i=>i.id===id);
const children=id=>state.items.filter(i=>i.parent===id);
const root={id:0,name:"Рабочий стол",type:"folder"};
const folder=id=>id?by(id):root;
function under(id,target){
 while(id){if(id===target)return true;id=by(id)?.parent}return false
}
function toast(msg,ms=2600){
 clearTimeout(timeout);$("toast").textContent=msg;$("toast").hidden=false;
 timeout=setTimeout(()=>$("toast").hidden=true,ms)
}
function persist(){try{localStorage.setItem(key,JSON.stringify(state))}catch{toast("Нет места для сохранения в браузере")}}
const pictures={
folder:'<path fill="#e88d17" d="M3 17Q3 10 10 10H25L32 17H54Q61 17 61 24V49H3Z"/><rect x="7" y="20" width="50" height="28" rx="4" fill="#fff9dc"/><rect x="2" y="24" width="60" height="31" rx="6" fill="url(#gold)"/>',
bin:'<path fill="#eaf6ff" d="M11 16H53L49 53Q48 58 42 58H22Q16 58 15 53Z"/><path stroke="#95a4dc" stroke-width="4" stroke-linecap="round" d="M24 26l1 21M32 26v21M40 26l-1 21"/><path stroke="#fff" stroke-width="7" stroke-linecap="round" d="M10 14H54M26 8H38"/>',
text:'<path fill="white" d="M12 5H40L53 18V59H12Z"/><path fill="#abc6ff" d="M40 5V18H53Z"/><path stroke="#6090ee" stroke-width="4" d="M19 26H46M19 34H46M19 42H40"/>',
pic:'<rect width="60" height="48" x="2" y="8" rx="6" fill="white"/><image href="assets/desk.svg" x="5" y="11" width="54" height="42" preserveAspectRatio="xMidYMid slice"/>'
};
let serial=0;
function icon(type){
 const gradient="gold"+serial++;
 return '<svg viewBox="0 0 64 64" aria-hidden="true"><linearGradient id="'+gradient+'" x2="0" y2="1"><stop stop-color="#ffdf60"/><stop offset="1" stop-color="#ffb42c"/></linearGradient>'+pictures[type].replace("#gold","#"+gradient)+'</svg>'
}
$("folders").innerHTML=icon("folder");$("notes").innerHTML=icon("text");
const lessons=[
 ["Папка «Космос»","Создай на рабочем столе папку и назови её «Космос».","Щёлкни правой кнопкой по фону или нажми «＋ Создать» внизу. Выбери «Папку», введи Космос и нажми Enter."],
 ["Загляни внутрь","Открой папку «Космос».","Дважды щёлкни по папке. На телефоне достаточно одного касания."],
 ["Первый документ","В папке «Космос» создай текстовый документ, напиши пару слов и сохрани.","Нажми «＋ Создать» в окне папки, выбери документ. Введи текст и нажми «Сохранить»."],
 ["Новое имя","Переименуй «Привет.txt» на рабочем столе в «Старт.txt».","Закрой окна крестиком. Нажми правой кнопкой на файл или удерживай его. Выбери «Переименовать»."],
 ["Порядок на столе","Перемести «Старт.txt» в «Космос».","Перетащи файл на папку или выбери «Вырезать» в меню файла. Открой папку и нажми «Действия → Вставить»."],
 ["Корзина","Отправь файл «Старт.txt» из папки «Космос» в корзину.","Открой папку, выдели файл и нажми Delete. На телефоне удерживай файл и выбери «В корзину»."],
 ["Верни файл","Восстанови «Старт.txt» из корзины.","Открой корзину, вызови меню файла правой кнопкой или долгим нажатием и выбери «Восстановить»."],
 ["Школьные папки","Создай на рабочем столе папку «Школа», а внутри неё — «Математика».","Создай папку «Школа» внизу экрана. Открой её и создай вторую папку кнопкой внутри окна."],
 ["Найди папку","Закрой проводник и снова открой «Школа» → «Математика».","Нажми × в верхнем углу окна. Начни с папки «Школа» на рабочем столе."]
];
function named(parent,name){return children(parent).find(i=>i.type==="folder"&&i.name.toLowerCase()===name)?.id??-1}
function progress(event,id){
 const space=named(0,"космос"),math=named(named(0,"школа"),"математика"),file=by(3);
 const checks=[space>0,event==="open"&&id===space,space>0&&children(space).some(i=>i.text?.trim()),file.name.toLowerCase()==="старт.txt",space>0&&file.parent===space,file.parent===4,event==="restore"&&id===3,math>0,event==="open"&&id===math&&state.closed];
 if(event==="close"&&math>0)state.closed=true;
 const before=state.done.length;let changed=false;
 checks.forEach((yes,n)=>{if(yes&&!state.done.includes(n)){state.done.push(n);changed=true}});
 if(changed){
  lesson();
  if(state.done.length===lessons.length){$("toast").hidden=true;$("result").showModal()}
  else if(before<3&&state.done.length>=3)toast("Отличное начало! Уже 3 из 9.\nПродолжай выполнять задания и осваивай компьютер.",5500);
  else toast("✓ Задание выполнено!")
 }
 persist()
}
function lesson(){
 let n=lessons.findIndex((_,i)=>!state.done.includes(i));
 $("count").textContent=state.done.length+" из "+lessons.length;
 $("meter").innerHTML=lessons.map((_,i)=>state.done.includes(i)?'<i class="done"></i>':'<i></i>').join("");
 $("lesson").innerHTML=n<0?'<h2>Все задания выполнены!</h2><p>Ты освоил работу с файлами и папками.</p><button class="purple" id="reopen">Показать результат</button>':'<h2>'+lessons[n][0]+'</h2><p>'+lessons[n][1]+'</p><button id="hint">Подсказка</button><p id="tip" hidden>'+lessons[n][2]+'</p>';
 if(n<0)$("reopen").onclick=()=>$("result").showModal();
 if(n>=0)$("hint").onclick=()=>{$("tip").hidden=!$("tip").hidden}
}
function select(id){
 selected=id;
 document.querySelectorAll(".item").forEach(el=>el.classList.toggle("selected",+el.dataset.id===id))
}
function draw(el,parent){
 el.replaceChildren();el.dataset.folder=parent;
 for(const item of children(parent)){
  const b=document.createElement("button"),label=document.createElement("span");
  b.className="item";b.dataset.id=item.id;b.draggable=item.type!=="bin";
  b.innerHTML=icon(item.type);label.textContent=b.title=item.name;b.append(label);el.append(b)
 }
 if(!el.childElementCount)el.innerHTML='<p class="empty">'+(parent===4?"Корзина пуста":"В этой папке пока пусто")+'</p>'
}
function render(){
 draw(desk,0);draw(inside,current);select(selected);
 explorer.querySelector("b").textContent=folder(current).name;
 $("add").hidden=current===4;$("up").disabled=!current;
 $("folders").classList.toggle("open",!explorer.hidden);
 $("notes").hidden=editing===null;
 if(editing!==null)editor.querySelector("b").textContent=by(editing).name;
}
function front(w){windows.forEach(v=>v.classList.toggle("front",v===w))}
function show(w){w.hidden=false;front(w);render()}
const area=editor.querySelector("textarea");
function save(){
 by(editing).text=area.value;dirty=false;$("status").textContent="Сохранено в браузере";progress("save",editing)
}
function openItem(id){
 const item=folder(id);
 if(item.type==="folder"||item.type==="bin"){
  current=id;selected=null;show(explorer);progress("open",id)
 }else{
  if(editing!==id){
   if(dirty)save();
   editing=id;area.hidden=item.type==="pic";editor.querySelector(".tools").hidden=area.hidden;
   $("photo").hidden=!area.hidden;area.value=item.text||"";$("status").textContent=""
  }
  show(editor);if(!area.hidden)area.focus()
 }
}
editor.insertAdjacentHTML("beforeend",'<img id="photo" alt="Закат в горах" src="assets/desk.svg" hidden style="min-height:0;flex:1;object-fit:contain">');
area.oninput=()=>{dirty=true;$("status").textContent="Есть изменения"};
$("save").onclick=save;
function closeWindow(w){
 if(w===editor){if(dirty)save();editing=null}
 else{current=0;progress("close")}
 w.hidden=true;select(null);render()
}
for(const w of windows){
 const bar=w.querySelector(".bar");
 bar.insertAdjacentHTML("beforeend",'<button title="Свернуть">−</button><button title="Развернуть">□</button><button title="Закрыть">×</button>');
 const [min,max,close]=bar.querySelectorAll("button");
 min.onclick=()=>{w.hidden=true;render()};max.onclick=()=>w.classList.toggle("max");close.onclick=()=>closeWindow(w);
 w.onpointerdown=()=>front(w);
 bar.onpointerdown=e=>{
  if(e.target.closest("button")||w.classList.contains("max")||e.button)return;
  const x=e.clientX-w.offsetLeft,y=e.clientY-w.offsetTop;
  bar.setPointerCapture(e.pointerId);
  bar.onpointermove=p=>{
   w.style.left=Math.max(0,Math.min(p.clientX-x,desk.parentNode.clientWidth-w.offsetWidth))+"px";
   w.style.top=Math.max(0,Math.min(p.clientY-y,desk.offsetHeight-w.offsetHeight))+"px"
  };
  bar.onlostpointercapture=()=>bar.onpointermove=null
 }
}
function exists(parent,name,except){
 return children(parent).some(i=>i.id!==except&&i.name.toLowerCase()===name.toLowerCase())
}
function rename(parent,type,item){
 const form=dialog.querySelector("form");
 form.querySelector("label").textContent=item?"Переименовать":type==="folder"?"Новая папка":"Новый документ";
 input.value=item?.name||(type==="folder"?"Новая папка":"Документ.txt");
 input.setCustomValidity("");input.oninput=()=>input.setCustomValidity("");
 dialog.showModal();input.select();
 form.onsubmit=e=>{
  e.preventDefault();
  const name=input.value.trim();
  if(!name||exists(parent,name,item?.id)){input.setCustomValidity(name?"Такое имя уже есть":"Введите имя");input.reportValidity();return}
  dialog.close();
  if(item)item.name=name;
  else{item={id:state.next++,parent,name,type};state.items.push(item)}
  selected=item.id;render();progress("name",item.id);
  document.querySelector(".selected")?.scrollIntoView({block:"nearest",inline:"nearest"});
  if(type==="text")openItem(item.id)
 }
}
$("cancel").onclick=()=>dialog.close();
function move(id,target,copy=false){
 const item=by(id);
 if(!item||id===4||under(target,id)||under(target,4)&&target!==4)return toast("Выбери другую папку");
 if(!copy&&item.parent===target)return;
 if(dirty)save();
 let name=item.name,n=1;
 while(target!==4&&exists(target,name))name=item.name+" ("+(n++)+")";
 const restore=item.parent===4;
 if(copy){
  if(state.items.length>500)return toast("Слишком много файлов");
  const duplicate=(src,parent)=>{
   const next={...src,id:state.next++,parent};state.items.push(next);
   children(src.id).forEach(child=>duplicate(child,next.id));return next
  };
  duplicate(item,target).name=name
 }else{
  if(target===4){
   item.was=item.parent;
   if(under(current,id))closeWindow(explorer);
   if(under(editing,id))closeWindow(editor)
  }
  item.parent=target;item.name=name
 }
 select(null);render();progress(restore?"restore":"move",id)
}
function paste(parent){if(clip){move(clip.id,parent,clip.copy);if(!clip.copy)clip=null}}
function cut(id,copy){clip={id,copy};toast(copy?"Скопировано":"Открой папку и выбери «Вставить»")}
function popup(x,y,list){
 menu.replaceChildren();
 for(const [label,action] of list){
  const b=document.createElement("button");b.textContent=label;
  b.onclick=()=>{menu.hidden=true;action()};menu.append(b)
 }
 menu.hidden=false;
 menu.style.left=Math.max(0,Math.min(x,menu.parentNode.clientWidth-menu.offsetWidth-5))+"px";
 menu.style.top=Math.max(0,Math.min(y-document.querySelector("header").offsetHeight,menu.parentNode.clientHeight-menu.offsetHeight-5))+"px";
 menu.querySelector("button").focus({preventScroll:true})
}
function create(x,y,parent){
 popup(x,y,[["Папку",()=>rename(parent,"folder")],["Текстовый документ",()=>rename(parent,"text")]])
}
function context(x,y,parent,id){
 const i=by(id);select(id);
 const list=[];
 if(i){
  if(parent===4)list.push(["Восстановить",()=>move(id,under(i.was,4)?0:i.was||0)]);
  else{
   list.push(["Открыть",()=>openItem(id)]);
   if(id!==4)list.push(["Переименовать",()=>rename(parent,null,i)],["Вырезать",()=>cut(id,false)],["Копировать",()=>cut(id,true)],["В корзину",()=>move(id,4)])
  }
 }else if(parent!==4)list.push(["Создать ›",()=>create(x,y,parent)]);
 if(clip&&parent!==4)list.push(["Вставить",()=>paste(parent)]);
 if(!list.length)return toast("Выбери файл для восстановления");
 popup(x,y,list)
}
document.addEventListener("pointerdown",e=>{if(!menu.contains(e.target))menu.hidden=true});
for(const el of [desk,inside]){
 const target=e=>+e.target.closest(".item")?.dataset.id||null;
 const parent=()=>+el.dataset.folder;
 el.oncontextmenu=e=>{e.preventDefault();context(e.clientX,e.clientY,parent(),target(e))};
 el.onclick=e=>{
  if(!menu.hidden)return;
  const id=target(e);select(id);
  if(id&&(e.detail===0||e.pointerType==="touch"||matchMedia("(pointer: coarse)").matches))activate(id)
 };
 function activate(id){if(parent()===4)context(130,200,4,id);else openItem(id)}
 el.ondblclick=e=>{if(target(e))activate(target(e))};
 el.ondragstart=e=>{if(!target(e)||parent()===4)return e.preventDefault();e.dataTransfer.setData("application/x-pc-item",String(target(e)))};
 el.ondragover=e=>{e.preventDefault();if(["folder","bin"].includes(by(target(e))?.type))e.target.closest(".item").classList.add("over")};
 el.ondragleave=e=>e.target.closest(".item")?.classList.remove("over");
 el.ondrop=e=>{
  e.preventDefault();el.querySelectorAll(".over").forEach(b=>b.classList.remove("over"));
  const id=+e.dataTransfer.getData("application/x-pc-item");
  if(id&&(!target(e)||["folder","bin"].includes(by(target(e))?.type)))move(id,target(e)||parent())
 }
}
function anchor(id,fn){
 $(id).onclick=()=>{const r=$(id).getBoundingClientRect();fn(r.left,r.bottom)}
}
anchor("create",(x,y)=>create(x,y,0));
anchor("add",(x,y)=>create(x,y,current));
anchor("actions",(x,y)=>context(x,y,0,by(selected)?.parent===0?selected:null));
anchor("options",(x,y)=>context(x,y,current,by(selected)?.parent===current?selected:null));
anchor("start",(x,y)=>popup(x,y,[["Рабочий стол",()=>windows.forEach(w=>w.hidden=true)],["Проводник",()=>openItem(0)],["Задания",showGuide],["Начать заново",restart]]));
function restart(){
 if(!confirm("Удалить учебные файлы и начать задания сначала?"))return;
 $("result").close();state=initial();selected=editing=clip=null;dirty=false;current=0;windows.forEach(w=>w.hidden=true);persist();lesson();render();showGuide()
}
$("again").onclick=restart;
$("dismiss").onclick=()=>$("result").close();
$("share").onclick=async()=>{
 const canvas=document.createElement("canvas");canvas.width=1080;canvas.height=1350;
 const ctx=canvas.getContext("2d"),bg=new Image();bg.src="assets/desk.svg";
 ctx.fillStyle="#5733de";ctx.fillRect(0,0,1080,1350);
 try{await bg.decode();ctx.drawImage(bg,-510,130,2100,1234)}catch{}
 const line=(t,y,size,color="#fff")=>{ctx.fillStyle=color;ctx.font="bold "+size+"px Arial";ctx.textAlign="center";ctx.fillText(t,540,y,990)};
 line("prestige.code",88,52);line("УЧЕБНЫЙ РАБОЧИЙ СТОЛ",252,40);
 line("9 из 9",485,216,"#dfff57");line("Все задания выполнены!",590,68);
 ctx.fillStyle="#241849";ctx.beginPath();ctx.roundRect(68,914,944,374,52);ctx.fill();
 line("Теперь я умею",1002,56,"#dfff57");line("Создавать папки и документы",1080,45);
 line("Переносить и восстанавливать файлы",1146,45);line("prestige-code.ru",1240,37,"#d2c3ff");
 canvas.toBlob(async blob=>{
  if(!blob)return toast("Не удалось создать карточку");
  const file=new File([blob],"prestige-code.png",{type:"image/png"});
  if(navigator.canShare?.({files:[file]})){
   try{await navigator.share({files:[file]});return}catch(e){if(e.name==="AbortError")return}
  }
  const link=document.createElement("a");link.href=URL.createObjectURL(blob);link.download=file.name;link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 })
};
if(navigator.share)$("share").textContent="Поделиться карточкой";

$("folders").onclick=()=>show(explorer);$("notes").onclick=()=>show(editor);
$("up").onclick=()=>openItem(current===4?0:by(current).parent);
$("hide").onclick=()=>guide.hidden=true;
function showGuide(){guide.hidden=false;if(innerWidth<=760||windows.some(w=>!w.hidden&&w.classList.contains("max")))windows.forEach(w=>w.hidden=true);render()}
$("tasks").onclick=showGuide;
document.onkeydown=e=>{
 if(dialog.open||$("result").open)return;
 if(e.key==="Escape"){menu.hidden=true;select(null);return}
 const ctrl=e.ctrlKey||e.metaKey;
 if(e.target===area){
  if(ctrl&&e.code==="KeyS"){e.preventDefault();save()}return
 }
 const item=by(selected),parent=explorer.hidden?0:current;
 if(ctrl&&e.code==="KeyV"&&parent!==4){e.preventDefault();paste(parent)}
 if(ctrl&&e.shiftKey&&e.code==="KeyN"&&parent!==4){e.preventDefault();rename(parent,"folder")}
 if(!item||item.id===4||item.parent===4)return;
 if(e.key==="F2")rename(item.parent,null,item);
 if(e.key==="Delete")move(selected,4);
 if(ctrl&&["KeyC","KeyX"].includes(e.code)){e.preventDefault();cut(selected,e.code==="KeyC")}
};
function clock(){document.querySelector("time").textContent=new Date().toLocaleTimeString("ru",{hour:"2-digit",minute:"2-digit"})}
window.onresize=()=>{for(const w of windows){w.style.left="";w.style.top=""}};
window.addEventListener("pagehide",()=>{if(dirty)save()});
clock();setInterval(clock,15000);lesson();render()
})();
