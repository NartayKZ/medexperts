// ===== 1. НАСТРОЙКИ (единственное, что правится в коде) =====
const SETTINGS_URL = (window.LINKS||{}).url_settings||""; // ссылка на вкладку «Баптаулар» берётся из config.js
const API_URL = (window.LINKS||{}).url_api||""; // адрес Apps Script берётся из config.js
// ===== 2. ЗАПАСНЫЕ ТЕКСТЫ: [қазақша, русский]. Основные берутся из вкладки «Тексттер» =====
const TXT = { // словарь: ключ -> [kk, ru]
 m_test:["Тест","Тест"], m_rate:["Рейтинг","Рейтинг"], m_orders:["Бұйрықтар","Приказы"], m_useful:["Пайдалы","Полезное"], // пункты меню
 org_ph:["Ұйымды іздеу…","Найти организацию…"], reg_all:["Барлық облыс","Все области"], // поиск организации и фильтр области
 name_ph:["Тек атыңыз","Только имя"], // подсказка в поле имени
 region:["Облыс / қала","Область / город"], org:["Медициналық ұйым","Медицинская организация"], // подписи списков
 org_missing:["Менің ұйымым тізімде жоқ","Моей организации нет в списке"], // ссылка в WhatsApp
 project:["Консалтинг бойынша кіру","Доступ по консалтингу"], // кнопка проектного доступа (проекты по коду)
 rubs:["Рубрикалар","Рубрики"], all:["Барлығы","Все"], // блок рубрик
 count:["Сұрақ санын таңдаңыз (1–{n})","Выберите количество вопросов (1–{n})"], // подпись над полем количества
 all_q:["Барлық сұрақтар ({n})","Все вопросы ({n})"], // кнопка «все вопросы»
 mode:["Режим","Режим"], untimed:["Уақытсыз","Без времени"], timed:["Уақытпен","На время"], // режимы теста
 consent:["Атым мен ұйымым рейтингте көрсетілуіне келісемін","Согласен(на) на показ моего имени и организации в рейтинге"], // галочка согласия
 start:["Бастау","Начать"], // главная кнопка
 name_error:["Тек атыңызды жазыңыз, тегі мен әкесінің атынсыз. Тыйым салынған жалғаулар: {list}","Только имя, без фамилии и отчества. Запрещены окончания: {list}"], // ошибка имени
 name_sus:["Атыңызда тегі бар сияқты.","Похоже, в имени есть фамилия."], name_ok:["Бұл тек менің атым","Это только моё имя"], // подозрительное имя
 e_region:["Облысты таңдаңыз","Выберите область"], e_org:["Ұйымды таңдаңыз","Выберите организацию"], // ошибки списков
 e_rub:["Кемінде бір рубриканы таңдаңыз","Выберите хотя бы одну рубрику"], e_count:["Сұрақ санын көрсетіңіз","Укажите количество вопросов"], // ошибки рубрик и количества
 e_consent:["Келісімді белгілеңіз","Отметьте согласие"], // ошибка галочки
 off:["Сайт уақытша жабық","Сайт временно закрыт"], // сообщение при site_status = off
 site_off:["Сайт уақытша жабық. Кейінірек кіріңіз.","Сайт временно закрыт. Зайдите позже."], // текст при выключенном сайте
 total:["Барлығы","Всего"], q_of:["Сұрақ {i} / {n}","Вопрос {i} / {n}"], good:["Тамаша!","Отлично!"], time_up:["Уақыт бітті!","Время вышло!"], basis:["Негіздеме","Основание"], // счётчики и сообщения теста
 retry_tag:["Қайталау: сіз бұл сұраққа бұрын қателескенсіз","Повторный вопрос: вы ошиблись ранее"], bad_msg:["Ештеңе етпейді, дұрыс жауапты есте сақтаңыз.","Ничего страшного, запомните правильный ответ."], // повтор и реакция на ошибку
 tap_next:["Келесі сұраққа өту үшін дұрыс жауапты қайта басыңыз","Для перехода к следующему вопросу нажмите на верный ответ"], tap_res:["Нәтижені көру үшін дұрыс жауапты қайта басыңыз","Чтобы увидеть результат, нажмите на верный ответ"], // подсказки перехода
 early:["Тестті мерзімінен бұрын аяқтау","Завершить досрочно"], sure_q:["Сенімдісіз бе? Барлық сұраққа жауап бермей тестті аяқтайсыз.","Вы точно хотите завершить тест, не ответив на все вопросы?"], // досрочное завершение
 yes_sure:["Иә, сенімдімін","Да, уверен"], no:["Жоқ","Нет"], no_tr:["Бұл сұрақтың аудармасы жоқ, ол бастапқы тілде көрсетіліп тұр.","Перевода этого вопроса нет, он показан на исходном языке."], // кнопки и пометка
 res_title:["Нәтиже","Результат"], unans:["Жауапсыз","Без ответа"], mistakes:["Қателер","Ошибки"], home:["Басты бетке","На главную"], again:["Қайта тапсыру","Пройти снова"], // итоговый экран
 staff:["Қызметкерлер","Сотрудники"], orgs:["Ұйымдар","Организации"], staff_n:["қызм.","сотр."], q_n:["сұрақ","вопросов"], mine:["Менің нәтижелерім","Мои результаты"], tests:["тест","тестов"], // рейтинг
 local:["Рейтинг тек осы құрылғыдағы нәтижелерден құралған.","Рейтинг построен только по результатам на этом устройстве."], s_ph:["Бұйрықтан іздеу","Поиск по приказам"], nf:["Ештеңе табылмады","Ничего не найдено"], // рейтинг и поиск
 test_by:["Осы рубрика бойынша тест","Тест по этой рубрике"], about_t:["Сарапшы туралы","Об эксперте"], about:["Қысқаша мәтін «Тексттер» бетінде (about)","Краткий текст берётся из вкладки «Тексттер» (about)"], wa_support:["Сәлеметсіз бе! Сайт бойынша сұрағым бар.","Здравствуйте! У меня вопрос по сайту."], // приказы, о себе, WhatsApp
 code:["Код","Код"], enter:["Кіру","Войти"], proj_ok:["Жоба қолжетімділігі расталды","Доступ по проекту подтверждён"], proj_bad:["Аты немесе код қате","Неверное имя или код"], // вход по проекту
 wa_org_missing:["Сәлеметсіз бе! Менің ұйымым тізімде жоқ: ___ (облыс: ___). Қосып беріңіз.","Здравствуйте! Моей организации нет в списке: ___ (область: ___). Прошу добавить."] // текст WhatsApp
};
// ===== 3. ЗАПАСНЫЕ НАСТРОЙКИ (перекрываются вкладкой «Баптаулар») =====
const CFG = { // ключ -> значение
 default_seconds:"20", pause_ok:"1", pause_wrong:"4", retry_gap:"3", weak_share:"30", // секунды на вопрос, паузы, возврат ошибки, доля слабых вопросов
 site_status:"on", lang_default:"kk", theme_default:"светлая", name_max_len:"15", phone_whatsapp:"", // основные
 name_forbidden_endings:"ов,ова,овна,ович,ев,ева,евна,евич,ұлы,улы,қызы,кызы,кизи,оглы,ov,ova,ovna,ovich,ev,eva,evna,evich,uly,kyzy,kizi,ogly", // запрещённые окончания
 name_allowed_exceptions:"Ева,Лев,Яков", default_emoji:"📘" // исключения и эмодзи по умолчанию
};
const DEMO = { // демо-данные, пока таблицы не подключены
 rubs:[["SCR","Скрининг","Скрининг","🩺","","№ 37, 2024"],["PMSP","ЖМСК","ПМСП","🏥","","№ 49, 37, 90"],["DENT","Стоматология","Стоматология","🦷","","№ 90"]], // ID, kk, ru, эмодзи, файл, приказы
 orgs:[["Маңғыстау облысы","Мангистауская область","O1","Ақтау қалалық емханасы","Городская поликлиника г. Актау"],["Маңғыстау облысы","Мангистауская область","O2","Жаңаөзен емханасы","Поликлиника г. Жанаозен"],["Астана қаласы","город Астана","O3","Астана емханасы №5","Поликлиника №5 г. Астана"]], // область kk, ru, ID, ұйым kk, ru
 ord:[["D1","Мысал бұйрық № … (кестеде ауыстырыңыз)","Пример приказа № … (замените в таблице)","https://adilet.zan.kz","","SCR"]], // демо-приказы
 lnk:[["Нормативтік актілер","Нормативные акты","Әділет","Әділет","https://adilet.zan.kz","Нормативтік актілер базасы","База нормативных актов","⚖️","1"]], // демо-ссылки
 q:Array.from({length:9},(_,i)=>["D"+i,["SCR","PMSP","DENT"][i%3],"Демо сұрақ: "+(i+2)+" + 3 = ?",[""+(i+4),""+(i+5),""+(i+6)],"Демо-вопрос: "+(i+2)+" + 3 = ?",[""+(i+4),""+(i+5),""+(i+6)],1,"Приказ № … (демо)"]) // демо-вопросы: id, рубрика, текст kk, варианты kk, текст ru, варианты ru, верный (с 0), основание
};
// ===== 4. ПОМОЩНИКИ =====
const $ = s => document.querySelector(s); // короткая запись поиска элемента
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); // защита от вредного текста из таблицы
const ls = {get:(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}}; // память браузера
const list = s => String(s||"").split(",").map(x=>x.trim()).filter(Boolean); // «а, б» -> ["а","б"]
const t = (k,v={}) => {let s=(TXT[k]||[k,k])[S.lang==="kk"?0:1]; for(const x in v)s=s.replace("{"+x+"}",v[x]); return s}; // текст на текущем языке
const pick = (kk,ru) => S.lang==="kk"?kk:ru; // выбрать значение по языку
function parseCSV(tx){const r=[];let row=[],c="",q=false;for(let i=0;i<tx.length;i++){const ch=tx[i]; // разбор CSV по символам
 if(q){if(ch=='"'){if(tx[i+1]=='"'){c+='"';i++}else q=false}else c+=ch} // внутри кавычек
 else if(ch=='"')q=true; else if(ch==','){row.push(c);c=""} // начало кавычек, конец ячейки
 else if(ch=='\n'){row.push(c);r.push(row);row=[];c=""} else if(ch!='\r')c+=ch} // конец строки
 row.push(c);r.push(row);return r} // последняя строка
async function getCSV(url){ // загрузка таблицы с запасным кэшем
 if(!url)return null; // нет ссылки
 try{const r=await fetch(url);if(r.ok){const x=await r.text();ls.set("c:"+url,x);return parseCSV(x)}}catch(e){} // свежие данные и сохранение в кэш
 const c=ls.get("c:"+url,null);return c?parseCSV(c):null} // без сети берём сохранённые данные
// ===== 5. СОСТОЯНИЕ =====
const saved = ls.get("S",{}); // то, что запомнили в прошлый раз
const S = {lang:saved.lang||"kk",theme:saved.theme||"",name:saved.name||"",region:saved.region||"",org:saved.org||"",rubs:[],count:10,all:false,timed:false,consent:false,sure:false,page:"test",mute:!!saved.mute}; // текущее состояние
let RUBS=[],ORGS=[],CNT={kk:{},ru:{}},QB={kk:{},ru:{}},ORD=[],LNK=[],DSN=[],DBG=[]; // рубрики, организации, число вопросов, вопросы по языкам
const save = () => ls.set("S",{lang:S.lang,theme:S.theme,name:S.name,region:S.region,org:S.org,mute:S.mute}); // запомнить выбор
// ===== 6. ЗАГРУЗКА ДАННЫХ =====
async function loadAll(){
 const st=await getCSV(SETTINGS_URL); // вкладка настроек
 if(st)st.slice(1).forEach(r=>{if(r[0])CFG[r[0].trim()]=(r[1]||"").trim()}); // ключ -> значение
 Object.entries(window.LINKS||{}).forEach(([k,v])=>{if(v&&k.startsWith("url_"))CFG[k]=String(v).trim()}); // ссылки из config.js главнее ссылок из таблицы
 const [tx,rb,og,qk,qr,od,lk,ds]=await Promise.all([getCSV(CFG.url_texts),getCSV(CFG.url_rubrics),getCSV(CFG.url_orgs),getCSV(CFG.url_q_kk),getCSV(CFG.url_q_ru),getCSV(CFG.url_orders),getCSV(CFG.url_links),getCSV(CFG.url_design)]); // все вкладки
 if(tx)tx.slice(1).forEach(r=>{if(r[0])TXT[r[0].trim()]=[r[1]||"",r[2]||""]}); // тексты таблицы заменяют запасные
 RUBS=(rb?rb.slice(1):DEMO.rubs).filter(r=>r[0]&&(r[7]||"иә").trim().toLowerCase()!=="жоқ").map(r=>({id:r[0].trim(),kk:r[1],ru:r[2],emo:r[3]||CFG.default_emoji,file:(r[4]||"").trim(),ord:r[5]||"",n:+r[6]||99,priv:(r[8]||"").trim().toLowerCase()==="жабық"})).sort((a,b)=>a.n-b.n); // рубрики
 ORGS=(og?og.slice(1):DEMO.orgs).filter(r=>r[2]).map(r=>({rk:r[0],rr:r[1],id:String(r[2]).trim(),kk:r[3],ru:r[4]})); // организации
 ORD=(od?od.slice(1):DEMO.ord).filter(r=>r[1]||r[2]).map(r=>({kk:r[1]||r[2],ru:r[2]||r[1],url:(r[3]||"").trim(),date:r[4]||"",dk:r[4]||"",dr:r[6]||r[4]||"",rub:(r[5]||"").trim()})); // приказы
 LNK=(lk?lk.slice(1):DEMO.lnk).filter(r=>r[2]||r[3]).map(r=>({ck:r[0],cr:r[1]||r[0],nk:r[2]||r[3],nr:r[3]||r[2],url:(r[4]||"").trim(),dk:r[5]||"",dr:r[6]||"",ico:r[7]||"🔗",n:+r[8]||99})).sort((a,b)=>a.n-b.n); // полезные ссылки
 DSN=ds?ds.slice(1):[]; // вкладка «Дизайн»
 QB={kk:{},ru:{}};const LT5={"А":"A","В":"B","С":"C","Е":"E"}; // вопросы по языкам: id -> вопрос
 if(qk||qr)[["kk",qk],["ru",qr]].forEach(([l,q])=>(q||[]).slice(1).forEach(r=>{ // разбор строк вопросов из таблицы
  const id=(r[0]||"").trim(),op=[3,4,5,6,7].map(i=>(r[i]||"").trim()),k=(r[8]||"").trim().toUpperCase(),ci="ABCDE".indexOf(LT5[k]||k); // ID, варианты A–E, верная буква
  const o=op.filter(Boolean),c=op.slice(0,Math.max(ci,0)).filter(Boolean).length; // непустые варианты и номер верного среди них
  if(!(id&&r[1]&&r[2]&&o.length>=2&&ci>=0&&op[ci])){if(id||r[2])DBG.push(`${l}: ${id||"(нет ID)"} — нет верного ответа, рубрики или меньше 2 вариантов`)}else{if(QB[l][id])DBG.push(`${l}: повтор ID ${id}`);QB[l][id]={id,rub:r[1].trim(),q:r[2].trim(),o,c,basis:(r[9]||"").trim(),sec:+r[10]||0,fixed:/^(иә|да|yes|1)$/i.test((r[11]||"").trim()),img:(r[12]||"").trim()}}})); // сохранить вопрос
 else DEMO.q.forEach(x=>{QB.kk[x[0]]={id:x[0],rub:x[1],q:x[2],o:x[3],c:x[6],basis:x[7],sec:0};QB.ru[x[0]]={id:x[0],rub:x[1],q:x[4],o:x[5],c:x[6],basis:x[7],sec:0}}); // демо-вопросы
 ["kk","ru"].forEach(l=>Object.values(QB[l]).forEach(q=>{CNT[l][q.rub]=(CNT[l][q.rub]||0)+1})); // число вопросов по рубрикам
 if(!saved.lang)S.lang=CFG.lang_default==="ru"?"ru":"kk"; // язык при первом входе
 if(!S.theme)S.theme={"светлая":"light","тёмная":"dark","моя":"my"}[CFG.theme_default]||"light"; // тема по умолчанию
 setTheme(S.theme);draw()} // применить тему и нарисовать сайт
// ===== 7. ПРОВЕРКА ИМЕНИ (ТЗ п. 5.1) =====
const LET="A-Za-zА-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі"; // допустимые буквы
function checkName(raw){
 const n=raw.trim(),max=+CFG.name_max_len||15; // имя без пробелов по краям и максимальная длина
 if(!new RegExp("^["+LET+"]+(-["+LET+"]+)?$").test(n)||n.length<2||n.length>max)return{err:1}; // одно слово из букв, 2..max
 const low=n.toLowerCase().replace(/ё/g,"е"); // нижний регистр, «ё» = «е»
 if(list(CFG.name_allowed_exceptions).map(x=>x.toLowerCase()).includes(low))return{ok:1}; // исключения («Ева»)
 if(n.split("-").some(p=>new RegExp(".[A-ZА-ЯЁӘҒҚҢӨҰҮҺІ]").test(p)))return{err:1}; // заглавная внутри слова: «АйдаровНартай»
 const fix=low.replace(/[aeopcxk]/g,c=>({a:"а",e:"е",o:"о",p:"р",c:"с",x:"х",k:"к"}[c])); // латинские двойники -> кириллица
 if(list(CFG.name_forbidden_endings).some(e=>low.endsWith(e)||fix.endsWith(e)))return{err:1}; // запрещённое окончание
 const sus=["ов","ев","ова","ева","овна","евна","ович","евич"].some(f=>{const i=fix.indexOf(f);return i>=3&&fix.length-i-f.length>=3}); // фрагмент внутри слова: «Айдаровнартай»
 return{ok:1,sus} // имя принято; sus = подозрительное, нужно подтверждение
}
// ===== 8. ОТРИСОВКА =====
function setTheme(x){S.theme=x;document.documentElement.dataset.theme=x;applyDesign();save()} // применить тему и оформление из таблицы
function draw(){ // нарисовать весь сайт
 const on=(c)=>c?"on":""; // класс выбранной кнопки
 $("#top").innerHTML=`<div class="row"><button data-l="kk" class="${on(S.lang=="kk")}">Қазақша</button><button data-l="ru" class="${on(S.lang=="ru")}">Орысша</button></div><div class="row"><button data-t="light" class="${on(S.theme=="light")}">☀️</button><button data-t="dark" class="${on(S.theme=="dark")}">🌙</button><button data-t="my" class="${on(S.theme=="my")}">🎨</button><button data-snd="1">${S.mute?"🔇":"🔊"}</button></div>`; // шапка
 $("#menu").innerHTML=S.page==="quiz"?"":SECT.filter(x=>x.on!==false).map(x=>`<button data-p="${x.id}" class="${on(S.page==x.id||(x.id=="test"&&S.page=="result"))}">${esc(pick(x.kk,x.ru))}</button>`).join(""); // меню из списка разделов
 const bi=CFG.banner_file?`<img src="images/banner/${esc(CFG.banner_file)}" alt="" onerror="this.remove()">`:""; // картинка баннера
 $("#banner").innerHTML=isH(CFG.banner_link)&&bi?`<a href="${esc(CFG.banner_link)}" target="_blank" rel="noopener">${bi}</a>`:bi; // баннер со ссылкой или без
 const adc=CFG.ad_image?`<img src="images/banner/${esc(CFG.ad_image)}" alt="" style="max-width:100%" onerror="this.remove()">`:esc(CFG.ad_text||""); // реклама: картинка или текст
 const bl=(u,l)=>isH(u)?`<a href="${esc(u)}" target="_blank" rel="noopener">${l}</a>`:""; // ссылка только https
 $("#foot").innerHTML=(isH(CFG.ad_link)?bl(CFG.ad_link,adc):adc)+`<p>${CFG.phone_whatsapp?`<a href="https://wa.me/${esc(String(CFG.phone_whatsapp).replace(/\D/g,""))}?text=${encodeURIComponent(t("wa_support"))}" target="_blank" rel="noopener">WhatsApp</a> `:""}${bl(CFG.url_instagram,"Instagram")} ${bl(CFG.url_youtube,"YouTube")}</p>`; // низ: реклама и контакты
 if(CFG.site_status==="off"&&!S.proj){$("#app").innerHTML=`<h1>${t("site_off")}</h1>${pjHtml()}`;return} // сайт выключен через таблицу
 if(S.page==="test"&&CFG.site_status==="tests_off"&&!S.proj)$("#app").innerHTML=`<h1>${t("site_off")}</h1>`; // тесты закрыты через таблицу
 else if(S.page==="test"){home();if(DEBUG)$("#app").insertAdjacentHTML("afterbegin",dbg())} // главная и отчёт ?debug
 else if(S.page==="quiz"&&T)quiz(); // экран вопроса
 else if(S.page==="result"&&T)result(); // итог теста
 else if(S.page==="orders")orders(); // приказы
 else if(S.page==="useful")useful(); // полезное
 else if(S.page==="rate")rating(); // рейтинг
 else if(S.page==="author")author(); // автор
 else{const m=SECT.find(x=>x.id===S.page&&x.file);if(m)mod(m);else $("#app").innerHTML=""} // подключаемые разделы
}
function home(){ // главная: вход и настройка теста
 const regs=[...new Map(ORGS.map(o=>[o.rk,pick(o.rk,o.rr)]))]; // уникальные области [ключ, подпись]
 const orgs=ORGS.filter(o=>o.rk===S.region); // организации выбранной области
 const avail=S.rubs.reduce((a,id)=>a+(CNT[S.lang][id]||0),0); // сколько вопросов доступно
 if(S.all||S.count>avail)S.count=avail||S.count; // «все» или число больше доступного -> все доступные
 const wa=`https://wa.me/${CFG.phone_whatsapp}?text=${encodeURIComponent(t("wa_org_missing"))}`; // ссылка WhatsApp «нет организации»
 const card=r=>{const nm=pick(r.kk,r.ru),ico=r.file?`<img src="images/rubrics/${esc(r.file)}" alt="" onerror="this.outerHTML='${r.emo}'">`:r.emo; // значок: картинка или эмодзи
  return `<button class="rub ${S.rubs.includes(r.id)?"on":""}" data-r="${esc(r.id)}"><div class="ico">${ico}</div><b>${esc(nm)}</b><span class="ord">${esc(r.ord)}</span><small>${CNT[S.lang][r.id]||0}</small></button>`}; // карточка рубрики
 $("#app").innerHTML=`
 <input type="text" id="nm" maxlength="30" placeholder="${t("name_ph")}" value="${esc(S.name)}" autocomplete="off"><p class="err" id="e_nm"></p>
 <select id="rg" ${S.proj?"disabled":""}><option value="">${t("region")}</option>${regs.map(([k,l])=>`<option value="${esc(k)}" ${k===S.region?"selected":""}>${esc(l)}</option>`).join("")}</select><p class="err" id="e_rg"></p>
 ${orgBox("h")}<p class="err" id="e_og"></p>
 <a href="${wa}" target="_blank" rel="noopener"><small>${t("org_missing")}</small></a>
 <div>${pjHtml()}</div>
 <h2>${t("rubs")}</h2><div class="rubs">${rb().map(card).join("")}</div><p class="err" id="e_rub"></p>
 <button data-all="1" class="${S.rubs.length==rb().length?"on":""}" style="margin-top:8px">${t("all")}</button>
 <h2>${t("count",{n:avail})}</h2><div class="row"><input type="number" id="cn" min="1" max="${avail}" value="${S.count}"><button data-aq="1" class="${S.all?"on":""}">${t("all_q",{n:avail})}</button></div><p class="err" id="e_cn"></p>
 <h2>${t("mode")}</h2><div class="row"><button data-m="0" class="${S.timed?"":"on"}">${t("untimed")}</button><button data-m="1" class="${S.timed?"on":""}">⏱ ${t("timed")}</button></div>
 <label class="chk"><input type="checkbox" id="cs" ${S.consent?"checked":""}><span>${t("consent")}</span></label><p class="err" id="e_cs"></p>
 <button class="primary" id="go">${t("start")}</button>`;fillOrgs("h"); // форма целиком
}
// ===== 9. СОБЫТИЯ =====
document.addEventListener("click",e=>{ // один обработчик всех нажатий
 const b=e.target.closest("button");if(!b)return; // нажата не кнопка
 const d=b.dataset; // data-атрибуты кнопки
 if(d.l){S.lang=d.l;save();draw()} // смена языка
 else if(d.t){setTheme(d.t);draw()} // смена темы
 else if(d.p){S.page=d.p;draw()} // смена раздела
 else if(d.r){S.rubs=S.rubs.includes(d.r)?S.rubs.filter(x=>x!==d.r):[...S.rubs,d.r];draw()} // выбор рубрики
 else if(d.all){S.rubs=S.rubs.length==rb().length?[]:rb().map(r=>r.id);draw()} // все рубрики
 else if(d.aq){S.all=!S.all;draw()} // все вопросы
 else if(d.m){S.timed=d.m==="1";draw()} // режим теста
 else if(b.id==="sure"){S.sure=true;start()} // подтверждение подозрительного имени
 else if(d.so!==undefined){if(d.k==="h"){S.org=d.so;S.qh=orgName(d.so);save();draw()}else{S.fo=d.so;rating()}} // выбор организации из подсказок
 else if(d.snd){S.mute=!S.mute;save();draw()} // звук вкл/выкл
 else if(d.pj){S.pj=true;draw()} else if(d.pgo)proj(); // вход по проекту
 else if(d.rt2){S.rt=d.rt2;rating()} else if(d.fm!==undefined){S.fm=d.fm;rating()} // вкладки и режим рейтинга
 else if(d.rt){S.rubs=[d.rt];S.page="test";draw()} // тест по рубрике приказа
 else if(d.o!==undefined){const c=T.cur;if(c.sel===null)answer(+d.o);else if(+d.o===QB[T.lang0][c.id].c&&Date.now()>=c.unlockAt)nextQ()} // ответ или переход дальше
 else if(d.fin){T.conf=true;quiz()} else if(d.no){T.conf=false;quiz()} else if(d.yes){finish()} // досрочное завершение
 else if(d.again)startTest(); else if(d.home){S.page="test";draw()} // «пройти снова», «на главную»
 else if(b.id==="go")start()}); // кнопка «Бастау»
document.addEventListener("input",e=>{ // ввод в полях
 const i=e.target;
 if(i.id==="nm"){S.name=i.value;S.sure=false;save()} // имя
 else if(i.id==="cn"){S.count=+i.value;S.all=false} // количество вопросов
 else if(i.id==="osh"||i.id==="osr"){const k=i.id.slice(2);S["q"+k]=i.value;if(k==="h")S.org="";else S.fo="";fillOrgs(k);if(k==="r"&&!i.value)rating()} // поиск организации
 else if(i.id==="sq"){S.q=i.value;fillOrders()} // поиск по приказам
 else if(i.id==="cs"){S.consent=i.checked}}); // согласие
document.addEventListener("change",e=>{ // выбор в списках
 if(e.target.id==="rg"){S.region=e.target.value;S.org="";S.qh="";save();draw()} // область сбрасывает организацию
 else if(e.target.id==="fr"){S.fr=e.target.value;S.fo="";S.qr="";rating()}}); // область в рейтинге
function start(){ // проверка формы и старт
 const er={},r=S.proj?{ok:1}:checkName(S.name);S.sus=!!(r.sus&&S.sure); // ошибки по полям; при проектном входе имя не проверяем
 if(r.err)er.nm=t("name_error",{list:list(CFG.name_forbidden_endings).join(", ")}); // имя не принято
 else if(r.sus&&!S.sure)er.nm=`${t("name_sus")} <button id="sure" type="button">${t("name_ok")}</button>`; // имя подозрительное: просим подтвердить
 if(!S.region)er.rg=t("e_region"); // нет области
 if(!S.org)er.og=t("e_org"); // нет организации
 if(!S.rubs.length)er.rub=t("e_rub"); // нет рубрик
 if(!(S.count>=1))er.cn=t("e_count"); // нет количества
 if(!S.consent)er.cs=t("e_consent"); // нет согласия
 ["nm","rg","og","rub","cn","cs"].forEach(k=>{$("#e_"+k).innerHTML=er[k]||"";const f=$("#"+({rub:"app",nm:"nm",rg:"rg",og:"og",cn:"cn",cs:"cs"}[k]));if(f&&k!=="rub")f.classList.toggle("bad-field",!!er[k])}); // показать ошибки
 const first=Object.keys(er)[0];if(first){$("#e_"+first).scrollIntoView({block:"center"});return} // прокрутить к первой ошибке
 startTest()} // всё верно: запускаем тест
// ===== 10. ТЕСТ =====
let T=null,TM=null,TP=null; // T = состояние теста, TM = таймер вопроса, TP = таймер паузы
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}; // перемешать список
function buildIds(){ // подбор вопросов поровну по рубрикам (ТЗ п. 7)
 const pools=S.rubs.map(id=>Object.values(QB[S.lang]).filter(q=>q.rub===id)); // вопросы каждой выбранной рубрики на этом языке
 const quota=pools.map(()=>0);let left=Math.min(S.count,pools.reduce((a,p)=>a+p.length,0)),open=pools.map((_,i)=>i); // доли рубрик и остаток
 while(left>0&&open.length){const base=Math.floor(left/open.length);let extra=left%open.length; // базовая доля и остаток
  shuffle(open).forEach(i=>{const give=Math.min(base+(extra-->0?1:0),pools[i].length-quota[i]);quota[i]+=give;left-=give}); // раздаём доли, остаток случайным рубрикам
  open=open.filter(i=>quota[i]<pools[i].length)} // рубрики, где ещё есть вопросы
 const weak=ls.get("weak",[]);let seen=ls.get("seen",[]),ids=[]; // слабые (ошибочные) и уже виденные вопросы
 pools.forEach((p,i)=>{const wk=shuffle(p.filter(q=>weak.includes(q.id))),un=shuffle(p.filter(q=>!weak.includes(q.id)&&!seen.includes(q.id))),rs=shuffle(p.filter(q=>!weak.includes(q.id)&&seen.includes(q.id))); // три группы
  const m=Math.ceil(quota[i]*(+CFG.weak_share||30)/100); // сколько слабых брать (не больше доли)
  ids=ids.concat(wk.slice(0,m).concat(un,rs,wk.slice(m)).slice(0,quota[i]).map(q=>q.id)); // слабые, новые, остальные
  if(un.length<quota[i])seen=seen.filter(id=>!p.some(q=>q.id===id))}); // новые кончились: круг заново
 ls.set("seen",seen.concat(ids).slice(-3000));return shuffle(ids)} // запомнить виденные и перемешать итог
function startTest(){ // начать тест с выбранными настройками
 const ids=buildIds();if(!ids.length)return; // нет вопросов
 T={lang0:S.lang,N:ids.length,queue:ids.map(id=>({id})),pos:0,ok:0,bad:0,done:0,wrong:[],t0:Date.now(),cur:null,conf:false}; // состояние теста
 S.page="quiz";openQ()} // открыть первый вопрос
function openQ(){ // перейти к текущему вопросу очереди
 if(T.pos>=T.queue.length)return finish(); // вопросы кончились
 const it=T.queue[T.pos],q=QB[T.lang0][it.id],ms=1000*(q.sec||+CFG.default_seconds||20); // элемент очереди, вопрос, время в мс
 T.cur={id:it.id,retry:!!it.retry,perm:q.fixed?q.o.map((_,k)=>k):shuffle(q.o.map((_,k)=>k)),sel:null,unlockAt:0,ms,end:Date.now()+ms}; // порядок вариантов и время
 draw()} // нарисовать
function quiz(){ // экран вопроса
 clearInterval(TM);clearTimeout(TP); // сбросить таймеры
 const c=T.cur,a=QB[S.lang][c.id],b=QB[T.lang0][c.id],q=(a&&a.o.length===b.o.length)?a:b,note=q===b&&S.lang!==T.lang0; // вопрос на текущем языке или запасной
 const first=!c.retry,done=c.sel!==null,un=Date.now()>=c.unlockAt,ok=done&&c.sel===b.c; // первый ли раз, отвечен ли, открыта ли кнопка, верно ли
 const rub=RUBS.find(r=>r.id===q.rub)||{kk:"",ru:"",emo:""}; // рубрика вопроса
 const opts=c.perm.map((o,k)=>{let cl="opt";if(done)cl+=o===b.c?" good"+(un?" must":""):o===c.sel?" bad":" dim"; // классы: верный, ошибка, приглушённый
  return `<button class="${cl}" data-o="${o}" ${done&&!(o===b.c&&un)?"disabled":""}><b>${"ABCDE"[k]}</b><span>${esc(q.o[o])}</span></button>`}).join(""); // кнопка варианта
 const fb=done?`<div class="fb ${ok?"good":"bad"}">${c.sel===-1?t("time_up")+" ":""}${ok?"🎉 "+t("good"):"😢 "+t("bad_msg")}${q.basis?`<small>${t("basis")}: ${esc(q.basis)}</small>`:""}<small>${un?"👆 "+t(T.pos>=T.queue.length-1?"tap_res":"tap_next"):"…"}</small></div>`:""; // подсказка после ответа
 $("#app").innerHTML=`<div class="cnt"><span>${t("total")} ${T.N}</span><span class="g">✔ ${T.ok}</span><span class="r">✖ ${T.bad}</span></div>
 <div class="bar"><i style="width:${T.done/T.N*100}%"></i></div>${S.timed&&first&&!done?`<div class="bar tm"><i id="tb"></i></div>`:""}
 <p class="muted">${first?t("q_of",{i:Math.min(T.done+1,T.N),n:T.N}):"🔁 "+t("retry_tag")} · ${rub.emo} ${esc(pick(rub.kk,rub.ru))}</p>${note?`<p class="muted">${t("no_tr")}</p>`:""}
 <h2 class="q">${esc(q.q)}</h2>${q.img?`<img class="qi" src="images/questions/${esc(q.img)}" alt="" onerror="this.remove()">`:""}<div class="opts">${opts}</div>${fb}
 ${T.conf?`<div class="box"><p>${t("sure_q")}</p><div class="row"><button data-yes="1">${t("yes_sure")}</button><button data-no="1">${t("no")}</button></div></div>`:`<button class="link" data-fin="1">${t("early")}</button>`}`; // экран вопроса целиком
 if(S.timed&&first&&!done)TM=setInterval(()=>{const left=c.end-Date.now(),tb=$("#tb");if(tb)tb.style.width=Math.max(0,left/c.ms*100)+"%";if(left<=0){clearInterval(TM);answer(-1)}},100); // таймер вопроса
 if(done&&!un)TP=setTimeout(()=>{if(T&&T.cur===c)quiz()},c.unlockAt-Date.now()+30)} // после паузы открыть кнопку «дальше»
function answer(o){ // нажат вариант o (номер в исходном порядке); -1 = время вышло
 const c=T.cur;if(c.sel!==null)return; // уже отвечено
 const ok=o===QB[T.lang0][c.id].c;c.sel=o; // верно ли
 c.unlockAt=Date.now()+1000*(+(ok?CFG.pause_ok:CFG.pause_wrong)||1); // пауза перед кнопкой «дальше»
 let weak=ls.get("weak",[]); // слабые вопросы
 if(!c.retry){T.done++;if(ok){T.ok++;weak=weak.filter(x=>x!==c.id)}else{T.bad++;T.wrong.push(c.id);if(!weak.includes(c.id))weak.push(c.id);T.queue.splice(Math.min(T.pos+1+(+CFG.retry_gap||3),T.queue.length),0,{id:c.id,retry:true})}} // счётчики; ошибка вернётся через retry_gap вопросов
 ls.set("weak",weak.slice(-500)); // запомнить слабые
 sfx(ok); // звук ответа
 if(ok&&typeof confetti==="function")confetti({particleCount:70,spread:70,origin:{y:.7},disableForReducedMotion:true}); // конфетти за верный ответ
 quiz()} // показать реакцию
function nextQ(){T.pos++;openQ()} // следующий вопрос очереди
function finish(){ // завершить тест
 clearInterval(TM);clearTimeout(TP); // остановить таймеры
 const r={name:S.name,org:S.org,rubs:S.rubs.join("+"),dev:DEV,review:S.sus?"иә":"",project:S.proj?1:0,wrong:T.wrong.join(","),timed:S.timed?1:0,ok:T.ok,bad:T.bad,answered:T.ok+T.bad,total:T.N,secs:Math.round((Date.now()-T.t0)/1000),date:new Date().toISOString().slice(0,10)}; // запись результата
 T.res=r;const all=ls.get("results",[]);all.push(r);ls.set("results",all.slice(-300)); // локальная копия
 if(api())fetch(api(),{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify(r)}).catch(()=>{}); // отправка в общий рейтинг
 S.page="result";draw()} // показать итог
function result(){ // итоговый экран
 const r=T.res,pc=r.answered?Math.round(100*r.ok/r.answered):0; // процент верных от отвеченных
 const wr=T.wrong.map(id=>{const b=QB[T.lang0][id],a=QB[S.lang][id],q=a&&a.o.length===b.o.length?a:b;return `<div class="wr">${esc(q.q)}<br><b class="g">✔ ${esc(q.o[b.c])}</b>${q.basis?`<br><small>${esc(q.basis)}</small>`:""}</div>`}).join(""); // список ошибок
 $("#app").innerHTML=`<h1>${t("res_title")}: ${pc}%</h1><div class="cnt"><span>${t("total")} ${r.total}</span><span class="g">✔ ${r.ok}</span><span class="r">✖ ${r.bad}</span><span>${t("unans")} ${r.total-r.answered}</span></div>
 <p class="muted">${Math.floor(r.secs/60)}:${String(r.secs%60).padStart(2,"0")}</p>${wr?`<h2>${t("mistakes")}</h2>${wr}`:""}
 <button class="primary" data-again="1">${t("again")}</button><button data-home="1" style="width:100%;margin-top:8px">${t("home")}</button>`} // итог целиком

// ===== 11. ОФОРМЛЕНИЕ ИЗ ТАБЛИЦЫ («Дизайн»), ПРИКАЗЫ, ПОЛЕЗНОЕ, РЕЙТИНГ, ВХОД ПО ПРОЕКТУ, ?debug =====
let AC=null; // звуковой контекст
function sfx(ok){ // звук: свои файлы из config.js (SOUNDS) или простой сигнал
 if(S.mute)return; // звук выключен кнопкой 🔊
 const l=(window.SOUNDS||{})[ok?"ok":"bad"]||[]; // список своих файлов
 if(l.length){try{new Audio(l[Math.floor(Math.random()*l.length)]).play().catch(()=>{});return}catch(e){}} // играть свой файл
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();(ok?[523,659,784]:[300,220]).forEach((f,i)=>{const o=AC.createOscillator(),g=AC.createGain(),t0=AC.currentTime+i*.12;o.frequency.value=f;o.type=ok?"triangle":"sawtooth";g.gain.setValueAtTime(.15,t0);g.gain.exponentialRampToValueAtTime(.001,t0+.15);o.connect(g);g.connect(AC.destination);o.start(t0);o.stop(t0+.15)})}catch(e){}} // простой сигнал
const rb=()=>S.proj?(S.prubs&&S.prubs.length?RUBS.filter(r=>S.prubs.includes(r.id)):RUBS):RUBS.filter(r=>!r.priv); // рубрики, доступные этому человеку
const DEBUG=/[?&]debug/.test(location.search); // открыт ли адрес с ?debug
const DEV=(()=>{let d=ls.get("dev",null);if(!d){d=Math.random().toString(36).slice(2,10);ls.set("dev",d)}return d})(); // случайный код устройства
const api=()=>CFG.url_api||API_URL; // адрес Apps Script
const isH=u=>/^https:\/\//.test(u||""); // принимаем только https-ссылки
const DKEY={"Цвет фона":"--bg","Цвет карточек":"--card","Цвет текста":"--ink","Цвет акцента":"--main","Цвет верного":"--good","Цвет ошибки":"--bad","Цвет рамок":"--line","Шрифт":"--font","Размер текста":"--fs-text","Размер вопроса":"--fs-q","Скругление углов":"--radius"}; // параметр таблицы -> переменная CSS
function applyDesign(){ // применить вкладку «Дизайн» к текущей теме
 const ci={light:1,dark:2,my:3}[S.theme]||1,rs=document.documentElement.style,bs=document.body.style; // колонка темы, стили страницы
 Object.values(DKEY).forEach(v=>rs.removeProperty(v));bs.backgroundImage="";bs.boxShadow=""; // сбросить прошлые значения
 DSN.forEach(r=>{const p=(r[0]||"").trim(),k=DKEY[p],v=(r[ci]||"").trim()||(p.startsWith("Цвет")?"":(r[1]||"").trim()); // цвета только своей темы, остальное из «Светлая»
  if(!v)return; // пустая ячейка: остаётся значение из style.css
  if(k&&p!=="Шрифт")rs.setProperty(k,/^\d+$/.test(v)?v+"px":v); // цвета и размеры (число = пиксели)
  if(p==="Шрифт"){rs.setProperty("--font",`"${v}",system-ui,Arial,sans-serif`);if(!document.getElementById("gf"+v)){const l=document.createElement("link");l.id="gf"+v;l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family="+encodeURIComponent(v).replace(/%20/g,"+")+"&display=swap";document.head.appendChild(l)}} // шрифт из Google Fonts
  if(p==="Фоновая картинка")bs.backgroundImage=`url("images/backgrounds/${encodeURI(v)}")`; // фоновая картинка
  if(p==="Затемнение фона"&&bs.backgroundImage)bs.boxShadow=`inset 0 0 0 100vmax rgba(0,0,0,${Math.min(80,+v||0)/100})`})} // затемнение фона
const norm=s=>String(s||"").toLowerCase().replace(/ё/g,"е").replace(/[№#.,;:()«»"'\-–—]/g," ").replace(/\s+/g," ").trim(); // нормализация текста для поиска
function orders(){ // страница приказов с поиском
 $("#app").innerHTML=`<input type="text" id="sq" placeholder="${t("s_ph")}" value="${esc(S.q||"")}" autocomplete="off"><div id="ol"></div>`; // строка поиска и место списка
 fillOrders()} // показать список
function fillOrders(){ // список приказов по строке поиска
 const w=norm(S.q).split(" ").filter(Boolean),res=ORD.filter(o=>{const h=norm(o.kk+" "+o.ru+" "+o.date);return w.every(x=>h.includes(x))}); // все слова должны встретиться
 $("#ol").innerHTML=res.length?res.map(o=>`<div class="item">${isH(o.url)?`<a href="${esc(o.url)}" target="_blank" rel="noopener">${esc(pick(o.kk,o.ru))}</a>`:esc(pick(o.kk,o.ru))}${pick(o.dk,o.dr)?` <small>${esc(pick(o.dk,o.dr))}</small>`:""}${o.rub&&CNT[S.lang][o.rub]?`<br><button data-rt="${esc(o.rub)}" class="link">${t("test_by")}</button>`:""}</div>`).join(""):`<p class="muted">${t("nf")}</p>`} // строки списка
function useful(){ // полезные ссылки, «Обо мне», контакты
 const g={};LNK.forEach(l=>{const c=pick(l.ck,l.cr);(g[c]=g[c]||[]).push(l)}); // группы по категориям
 const ic=i=>/\.(png|jpe?g|webp|svg)$/i.test(i)?`<img src="images/links/${esc(i)}" alt="" height="28" onerror="this.remove()">`:esc(i); // значок: файл или эмодзи
 const wa=CFG.phone_whatsapp?`https://wa.me/${esc(String(CFG.phone_whatsapp).replace(/\D/g,""))}?text=${encodeURIComponent(t("wa_support"))}`:""; // ссылка WhatsApp
 const btn=(u,l)=>isH(u)?`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${l}</a>`:""; // кнопка-ссылка
 $("#app").innerHTML=`${Object.keys(g).map(c=>`<h2>${esc(c)}</h2>${g[c].map(l=>`<div class="item">${ic(l.ico)} ${isH(l.url)?`<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(pick(l.nk,l.nr))}</a>`:esc(pick(l.nk,l.nr))}<br><small>${esc(pick(l.dk,l.dr))}</small></div>`).join("")}`).join("")}
`} // список ссылок
async function rating(){ // рейтинг сотрудников и организаций
 $("#app").innerHTML=`<p class="muted">…</p>`; // пока грузится
 let data=ls.get("results",[]),remote=false; // результаты этого устройства
 if(api()){try{const r=await fetch(api()+"?action=rating");if(r.ok){data=await r.json();remote=true}}catch(e){}} // общий рейтинг с сервера
 const mn=+CFG.min_answers||10,hide=(CFG.name_review_hide||"иә")==="иә",key=x=>[x.name,x.org,x.dev].join("|").toLowerCase(); // порог, скрытие подозрительных имён, ключ сотрудника
 const rows=data.filter(x=>+x.answered>=mn&&!(hide&&x.review==="иә")&&(!S.fo||nid(x.org)===nid(S.fo))&&(!S.fr||regOf(x.org)===S.fr)&&(!S.fm||(S.fm==="t")==!!+x.timed)); // засчитанные тесты по фильтрам
 const g={};rows.forEach(x=>{const a=g[key(x)]=g[key(x)]||{name:x.name,org:x.org,ok:0,n:0};a.ok+=+x.ok;a.n+=+x.answered}); // сотрудник = имя + организация + устройство
 const st=Object.values(g).map(a=>({...a,pc:a.ok/a.n})).sort((a,b)=>b.pc-a.pc||b.n-a.n); // сотрудники по проценту верных
 const og={};st.forEach(a=>{const o=og[nid(a.org)]=og[nid(a.org)]||{org:a.org,s:0,c:0};o.s+=a.pc;o.c++}); // организации: средний процент сотрудников
 const orgs=Object.values(og).filter(o=>o.c>=(+CFG.min_staff_org||5)).map(o=>({...o,pc:o.s/o.c})).sort((a,b)=>b.pc-a.pc); // с достаточным числом сотрудников
 const on=id=>{const o=ORGS.find(x=>nid(x.id)===nid(id));return o?pick(o.kk,o.ru):id}; // название организации
 const list=(S.rt==="o"?orgs.map(o=>[esc(on(o.org)),o.c+" "+t("staff_n"),o.pc]):st.slice(0,30).map(a=>[esc(a.name)+"<br><small>"+esc(on(a.org))+"</small>",a.n+" "+t("q_n"),a.pc])); // строки рейтинга
 const regs=[...new Map(ORGS.map(o=>[o.rk,pick(o.rk,o.rr)]))],m=data.filter(x=>nid(x.dev)===nid(DEV)),mo=m.reduce((a,x)=>a+ +x.ok,0),mq=m.reduce((a,x)=>a+ +x.answered,0); // мои результаты
 $("#app").innerHTML=`<div class="row"><button data-rt2="s" class="${S.rt!=="o"?"on":""}">${t("staff")}</button><button data-rt2="o" class="${S.rt==="o"?"on":""}">${t("orgs")}</button></div>
 <select id="fr"><option value="">${t("reg_all")}</option>${regs.map(([k,l])=>`<option value="${esc(k)}" ${k===S.fr?"selected":""}>${esc(l)}</option>`).join("")}</select>${orgBox("r")}
 <div class="row">${[["",t("all")],["t","⏱ "+t("timed")],["f",t("untimed")]].map(([v,l])=>`<button data-fm="${v}" class="${(S.fm||"")===v?"on":""}">${esc(l)}</button>`).join("")}</div>
 ${list.map((x,i)=>`<div class="item"><b>${["🥇","🥈","🥉"][i]||i+1}</b> ${x[0]}<span style="float:right"><b>${Math.round(x[2]*100)}%</b> <small>${x[1]}</small></span></div>`).join("")||`<p class="muted">${t("nf")}</p>`}
 <h2>${t("mine")}</h2><p>${m.length} ${t("tests")} · ${mq?Math.round(100*mo/mq):0}%</p>${remote?"":`<p><small>${t("local")}</small></p>`}`;fillOrgs("r")} // страница рейтинга
async function proj(){ // вход по проекту: имя и код проверяет сервер
 const n=$("#pn").value.trim(),c=$("#pc").value.trim(); // введённые имя и код
 try{const r=await(await fetch(api()+"?action=access&name="+encodeURIComponent(n)+"&code="+encodeURIComponent(c))).json(); // запрос к серверу
  if(r.ok){S.proj=true;S.prubs=String(r.rubs||"").split(",").map(x=>x.trim()).filter(Boolean);S.rubs=[];S.pj=false;S.name=n;S.org=r.org;const o=ORGS.find(x=>nid(x.id)===nid(r.org));if(o){S.region=o.rk;S.qh=pick(o.kk,o.ru)}save();draw();return}}catch(e){} // допущен: организация фиксируется
 $("#e_pj").textContent=t("proj_bad")} // не допущен
function dbg(){ // отчёт ?debug по таблицам
 const m=[...DBG]; // проблемы разбора вопросов
 ["kk","ru"].forEach(l=>{const o=l==="kk"?"ru":"kk";Object.values(QB[l]).forEach(q=>{const p=QB[o][q.id]; // сравнение с переводом
  if(!p)m.push(`${l}: ${q.id} — нет перевода`);else if(p.o.length!==q.o.length||p.c!==q.c)m.push(`${q.id}: варианты или верный ответ в kk и ru не совпадают`); // перевод не совпадает
  if(!RUBS.some(r=>r.id===q.rub))m.push(`${l}: ${q.id} — неизвестная рубрика ${q.rub}`)})}); // рубрика не найдена
 RUBS.forEach(r=>{if(!CNT.kk[r.id]&&!CNT.ru[r.id])m.push(`рубрика ${r.id} без вопросов`)}); // пустые рубрики
 ORD.forEach(o=>{if(!isH(o.url))m.push(`приказ без https-ссылки: ${o.kk.slice(0,40)}`)});LNK.forEach(l=>{if(!isH(l.url))m.push(`ссылка без https: ${l.nk}`)}); // ссылки
 DSN.forEach(r=>{const p=(r[0]||"").trim();if(p&&!DKEY[p]&&!["Фоновая картинка","Затемнение фона"].includes(p))m.push(`Дизайн: непонятный параметр «${p}»`)}); // опечатки в «Дизайн»
 return `<div class="box"><b>?debug</b><br>${m.length?[...new Set(m)].map(esc).join("<br>"):"✔ ошибок не найдено"}</div>`} // отчёт
// ===== 12. ПОИСК ОРГАНИЗАЦИЙ, О проекте, МЕНЮ, ВХОД ПО ПРОЕКТУ =====
const SECT=window.SECTIONS||[{id:"test",kk:"Тест",ru:"Тест"},{id:"rate",kk:"Рейтинг",ru:"Рейтинг"},{id:"orders",kk:"Бұйрықтар",ru:"Приказы"},{id:"useful",kk:"Пайдалы",ru:"Полезное"},{id:"author",kk:"Жоба туралы",ru:"О проекте"}]; // разделы меню (можно переопределить в config.js)
const nid=s=>String(s==null?"":s).trim().replace(/^0+(?=\d)/,""); // сравнение ID/БИН без потери нулей слева
const orgName=id=>{const o=ORGS.find(x=>nid(x.id)===nid(id));return o?pick(o.kk,o.ru):""}; // название организации на текущем языке
const regOf=id=>{const o=ORGS.find(x=>nid(x.id)===nid(id));return o?o.rk:""}; // область организации
function orgBox(k){ // поле поиска организации: k="h" форма теста, k="r" рейтинг
 const sel=k==="h"?S.org:S.fo,q=sel?orgName(sel):(S["q"+k]||""); // что показать в поле
 return `<input type="text" id="os${k}" placeholder="${t("org_ph")}" value="${esc(q)}" autocomplete="off" ${k==="h"&&S.proj?"disabled":""}><div id="ol${k}"></div>`} // поле и место для подсказок
function fillOrgs(k){ // подсказки организаций по введённым буквам
 const sel=k==="h"?S.org:S.fo,reg=k==="h"?S.region:S.fr,w=norm(S["q"+k]).split(" ").filter(Boolean),el=$("#ol"+k); // выбранная организация, область, слова поиска, блок
 if(!el)return; // блока нет на странице
 if(sel||!w.length){el.innerHTML="";return} // уже выбрано или искать нечего
 const res=ORGS.filter(o=>(!reg||o.rk===reg)&&w.every(x=>norm(o.kk+" "+o.ru).includes(x))).slice(0,3); // совпадения (до 3)
 el.innerHTML=res.map(o=>`<button type="button" class="sug" data-so="${esc(o.id)}" data-k="${k}">${esc(pick(o.kk,o.ru))}</button>`).join("")||`<p class="muted">${t("nf")}</p>`} // список подсказок
function pjHtml(){return S.proj?`<p class="muted">✔ ${t("proj_ok")}</p>`:S.pj?`<input type="text" id="pn" placeholder="${t("name_ph")}"><input type="text" id="pc" placeholder="${t("code")}"><button data-pgo="1" style="background:#0066CC;color:#fff;border:none;font-weight:600">${t("enter")}</button><p class="err" id="e_pj"></p>`:`<button data-pj="1" style="background:#FFFFFF;color:#0066CC;border:1.5px solid #0066CC;font-weight:600;margin-top:8px">🔑 ${t("project")}</button>`} // панель входа по коду
function author(){ // страница «О проекте»: фото, текст, контакты
 const wa=CFG.phone_whatsapp?`https://wa.me/${esc(String(CFG.phone_whatsapp).replace(/\D/g,""))}?text=${encodeURIComponent(t("wa_support"))}`:""; // ссылка WhatsApp (только цифры номера)
 const btn=(u,l)=>isH(u)?`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener">${l}</a>`:""; // кнопка-ссылка
 $("#app").innerHTML=`${CFG.about_photo?`<img src="images/banner/${esc(CFG.about_photo)}" alt="" style="width:120px;height:120px;object-fit:cover;border-radius:50%;display:block;margin-bottom:12px" onerror="this.remove()">`:""}<h2>${t("about_t")}</h2><p style="white-space:pre-line;line-height:1.6">${esc(t("about"))}</p><div class="row">${wa?`<a class="btn" style="background:#25D366;color:#fff;border:none;font-weight:600" href="${wa}" target="_blank" rel="noopener">WhatsApp</a>`:""}${isH(CFG.url_instagram)?`<a class="btn" style="background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);color:#fff;border:none;font-weight:600" href="${esc(CFG.url_instagram)}" target="_blank" rel="noopener">Instagram</a>`:""}${isH(CFG.url_youtube)?`<a class="btn" style="background:#FF0000;color:#fff;border:none;font-weight:600" href="${esc(CFG.url_youtube)}" target="_blank" rel="noopener">YouTube</a>`:""}</div>`} // страница целиком
function mod(m){ // подключаемый раздел (калькулятор, диагнозы...): файл грузится при первом открытии
 const run=()=>window.MODS&&MODS[m.id]&&MODS[m.id].render($("#app"),{S,CFG,ORGS,RUBS,QB,CNT,pick,esc,t,norm,getCSV,api,ls}); // запуск модуля с набором помощников
 if(window.MODS&&MODS[m.id])return run(); // уже загружен
 const s=document.createElement("script");s.src=m.file;s.onload=run;document.body.appendChild(s)} // загрузить файл раздела

loadAll(); // запуск: загрузить данные и нарисовать сайт
