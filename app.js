/* 中文輸入法：選字時按的 Enter 只給輸入法用，不算「確定」；選完字再按一次 Enter 才離開那一格。
   Safari 會先結束組字再送出 Enter，所以剛結束組字的那一下也擋掉 */
{{let d=0,t=0;const q=new Set();const end=()=>{clearTimeout(t);d=0;const l=[...q];q.clear();for(const e of l)if(e.isConnected)e.dispatchEvent(new Event("input",{bubbles:true}))};
 addEventListener("pointerdown",e=>{clearTimeout(t);d=e.target},true);for(const k of["pointerup","pointercancel"])addEventListener(k,()=>{clearTimeout(t);t=setTimeout(end,450)},true);addEventListener("click",()=>{clearTimeout(t);t=setTimeout(end,0)},true);
 /* 按下的瞬間輸入法才送出文字，結果會重畫，那一下就點空了；先記著，點完再更新 */
 addEventListener("input",e=>{const x=e.target;if(d&&x!==d&&x.matches&&x.matches('input[type="search"],input[type="text"],input:not([type]),textarea')){e.stopImmediatePropagation();q.add(x)}},true)}
 let imeEnd=-1e9;addEventListener("compositionend",()=>{imeEnd=performance.now()},true);
 addEventListener("keydown",e=>{if(e.isComposing||e.keyCode===229||(e.key==="Enter"&&performance.now()-imeEnd<60))e.stopImmediatePropagation()},true)}
{
const SER=[];
const AUTH=new Set(["あfろ","阿賀沢紅茶","新海誠","野木亞紀子"]);
const COLORS=["default","gray","brown","orange","yellow","green","blue","purple","pink","red"];
const SCHEMA={
 no:{n:"編號",t:"id"},title:{n:"名稱",t:"title"},orig:{n:"原文名稱",t:"text"},
 kind:{n:"類別",t:"select",o:[["動畫","purple"],["影集","green"],["電影","yellow"],["紀錄片","blue"],["其他","gray"]]},
 fmt:{n:"播出形式",t:"select",o:[["TVアニメ","default"],["OVA・ONA・SP","blue"],["劇場版","red"]]},
 pos:{n:"劇情定位",t:"select",o:[["本番","default"],["外傳・番外","blue"],["總集篇","gray"],["重啟・平行宇宙","brown"]]},
 season:{n:"觀看時屬性",t:"select",o:[["非當季","yellow"],["當季","blue"]]},
 status:{n:"觀看狀態",t:"status",o:[["未開始","blue","待辦"],["製作中","default","待辦"],["暫停","red","進行中"],["進行中","yellow","進行中"],["已完成","green","完成"],["放棄","red","完成"]]},
 start:{n:"開始時間",t:"date"},end:{n:"完成時間",t:"date"},release:{n:"上映時間",t:"date"},
 series:{n:"IP list",t:"relation",o:SER.map(s=>[s,AUTH.has(s)?"person":"work"])},
 rating:{n:"評分",t:"number",d:1,max:5},
 platforms:{n:"收看平台",t:"multi",o:[["電影院","blue"],["YouTube","default"],["巴哈姆特","green"],["Netflix","red"],["其他","gray"],["電視","brown"]]},
 region:{n:"地區",t:"select",o:[["日本","pink"],["台灣","green"],["韓國","blue"],["美國","purple"],["英國","brown"],["歐洲","orange"],["中國","red"],["香港","yellow"],["其他","gray"]]},
 ep:{n:"已看集數",t:"number",d:0},eps:{n:"總集數",t:"number",d:0},credits:{n:"主創",t:"text"}};
const ORDER=Object.keys(SCHEMA);
const VIEWS=[
 {id:"status",name:"Status",type:"board",group:"status",sub:"fmt",props:["title","orig","fmt","pos","rating"],sorts:[],filters:[],collapsed:{}},
 {id:"gal",name:"Gallery",type:"gallery",props:["title","orig","fmt","rating"],sorts:[["no",-1]],filters:[]},
 {id:"rb",name:"Board",type:"rgallery",group:"rating",props:["title","rating"],sorts:[["rating",-1]],filters:[],collapsed:{}},
 {id:"ip",name:"IP list",type:"series",props:[],sorts:[["release",1],["end",1],["title",1]],filters:[]},
 {id:"db",name:"Database",type:"table",props:["no","title","orig","kind","fmt","pos","season","status","start","end","release","series","rating","platforms"],sorts:[["no",1]],filters:[],calc:{title:"count",rating:"avg"}}];
const VORDER=VIEWS.map(v=>v.id);
const REQ=["title","orig","kind","fmt","pos","season","status"];
const SM={未開始:'<circle class="o" cx="10" cy="10" r="8"/>',製作中:'<circle class="d" cx="10" cy="10" r="8"/>',
 暫停:'<path class="f" fill-rule="evenodd" d="M10 1a9 9 0 0 1 0 18a9 9 0 0 1 0-18zM6.65 6.6a.95.95 0 0 1 1.9 0v6.8a.95.95 0 0 1-1.9 0zM11.45 6.6a.95.95 0 0 1 1.9 0v6.8a.95.95 0 0 1-1.9 0z"/>',
 進行中:'<path class="f" fill-rule="evenodd" d="M10 1a9 9 0 0 1 0 18a9 9 0 0 1 0-18zM7.8 6.3v7.4c0 .5.5.8.9.5l5.7-3.7c.4-.2.4-.8 0-1L8.7 5.8c-.4-.3-.9 0-.9.5z"/>',
 已完成:'<path class="f" fill-rule="evenodd" d="M10 1a9 9 0 0 1 0 18a9 9 0 0 1 0-18zM6.88 9.74L8.76 11.68L13.08 6.59A.95.95 0 0 1 14.52 7.81L9.52 13.71A.95.95 0 0 1 8.12 13.76L5.52 11.06A.95.95 0 0 1 6.88 9.74z"/>',
 放棄:'<path class="f" fill-rule="evenodd" d="M10 1a9 9 0 0 1 0 18a9 9 0 0 1 0-18zM8.66 10L6.33 7.67A.95.95 0 0 1 7.67 6.33L10 8.66L12.33 6.33A.95.95 0 0 1 13.67 7.67L11.34 10L13.67 12.33A.95.95 0 0 1 12.33 13.67L10 11.34L7.67 13.67A.95.95 0 0 1 6.33 12.33z"/>'};
const RI={work:'<svg class="ri" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9.6" width="18" height="10.8" rx="2.8"/><path d="M5.2 6.5h13.6M7.6 3.5h8.8"/></svg>',
 person:'<svg class="ri" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.8" r="4"/><path d="M4.4 19.2c.5-3.6 3.7-5.4 7.6-5.4s7.1 1.8 7.6 5.4c.1.7-.4 1.2-1.1 1.2h-13c-.7 0-1.2-.5-1.1-1.2z"/></svg>'};
/* 線條圖示：24 格、圓頭圓角、同一個粗細。_f 是實心版，選取中的分頁用。
   都是自己畫的，不是 SF Symbols 原檔（授權只給 Apple 平台上的 app 用） */
const icPhoto='<path d="M20.5 10.5V7a2.8 2.8 0 0 0-2.8-2.8H6.3A2.8 2.8 0 0 0 3.5 7v9.2A2.8 2.8 0 0 0 6.3 19h4.4"/><path d="M3.8 15.6l3.9-3.7a1.7 1.7 0 0 1 2.3 0l2.2 2.1"/><circle class="fl" cx="15.2" cy="8.9" r="1.35"/>',
 icSpark=(x,y,r)=>`<path class="fl" d="M${x} ${y-r}c.25 ${(r*.72).toFixed(2)} .5 ${(r*.86).toFixed(2)} ${r} ${r}c-${(r*.74).toFixed(2)} .2-${(r*.86).toFixed(2)} .4-${r} ${r}c-.2-${(r*.72).toFixed(2)}-.4-${(r*.86).toFixed(2)}-${r}-${r}c${(r*.74).toFixed(2)}-.2 ${(r*.86).toFixed(2)}-.4 ${r}-${r}z"/>`;
const IC={
 out:'<path d="M7 17 17 7M8.6 6.8H17.2v8.6"/>',
 exp:'<path d="M12 14.6V3.2M8.2 6.8 12 3l3.8 3.8"/><path d="M8.2 9.8H7.4A2.4 2.4 0 0 0 5 12.2v6.2a2.4 2.4 0 0 0 2.4 2.4h9.2a2.4 2.4 0 0 0 2.4-2.4v-6.2a2.4 2.4 0 0 0-2.4-2.4h-.8"/>',
 imp:'<path d="M12 3.2v11.4M8.2 11 12 14.8l3.8-3.8"/><path d="M8.2 9.2H7.4A2.4 2.4 0 0 0 5 11.6v6.8a2.4 2.4 0 0 0 2.4 2.4h9.2a2.4 2.4 0 0 0 2.4-2.4v-6.8a2.4 2.4 0 0 0-2.4-2.4h-.8"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9.4 9.6a2.7 2.7 0 1 1 4.1 2.3c-.9.6-1.5 1-1.5 2.1"/><circle class="fl" cx="12" cy="16.9" r="1.1"/>',
 cvs:icPhoto+'<circle cx="16.8" cy="16.6" r="3.3"/><path d="M19.3 19.1l2.2 2.2"/>',
 ask:'<path d="M7.9 8.4a4.15 4.15 0 1 1 6.3 3.5c-1.4.9-2.2 1.6-2.2 3.2"/><circle class="fl" cx="12" cy="19.2" r="1.35"/>',
 search:'<circle cx="10.4" cy="10.4" r="6.4"/><path d="M15.2 15.2 20.5 20.5"/>',
 more:'<g class="fl"><circle cx="5.2" cy="12" r="1.75"/><circle cx="12" cy="12" r="1.75"/><circle cx="18.8" cy="12" r="1.75"/></g>',
 plus:'<path d="M12 4.5v15M4.5 12h15"/>',
 v_gal:'<rect x="3" y="4" width="4.6" height="16" rx="1.5"/><rect x="7.6" y="4" width="4.6" height="16" rx="1.5"/><path d="M14.2 5.9l2.5-.7a1.4 1.4 0 0 1 1.7 1l3 11.4a1.4 1.4 0 0 1-1 1.7l-1.7.4a1.4 1.4 0 0 1-1.7-1l-3.3-12.3"/>',
 v_status:'<path d="M10.5 6H20M10.5 12H20M10.5 18H20"/><path d="M3.6 6.2l1.3 1.3 2.4-2.9M3.6 12.2l1.3 1.3 2.4-2.9"/><circle cx="5.4" cy="18" r="1.7"/>',
 v_ip:'<rect x="3" y="9.6" width="18" height="10.8" rx="2.8"/><path d="M5.2 6.5h13.6M7.6 3.5h8.8"/>',
 v_db:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3.2 9.4h17.6M3.2 14.7h17.6M9.2 9.6v10.2"/>',
 hist:'<rect x="3.4" y="12.5" width="4" height="8" rx="1.3"/><rect x="10" y="8" width="4" height="12.5" rx="1.3"/><rect x="16.6" y="3.5" width="4" height="17" rx="1.3"/>',
 star:'<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
 sort:'<path d="M7.6 4.5v15M3.8 15.8l3.8 3.8 3.8-3.8M16.4 19.5v-15M12.6 8.2l3.8-3.8 3.8 3.8"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',
 prev:'<path d="M15 4.8 7.8 12l7.2 7.2"/>',
 next:'<path d="M9 4.8 16.2 12 9 19.2"/>',
 cvin:icPhoto+'<path d="M17 12.6v8.2M13.9 17.9l3.1 3.1 3.1-3.1"/>',
 photo:'<rect x="3.5" y="4.2" width="17" height="15.6" rx="2.8"/><path d="M3.8 16.2l3.9-3.7a1.7 1.7 0 0 1 2.3 0l5.6 5.3M13.4 15.2l1.6-1.5a1.7 1.7 0 0 1 2.3 0l3 2.9"/><circle class="fl" cx="15.2" cy="8.9" r="1.35"/>',
 cvdel:icPhoto+'<path d="M14.4 17.4h6.8"/>',
 box:'<rect x="3" y="9.6" width="18" height="10.8" rx="2.8"/><path d="M5.2 6.5h13.6M7.6 3.5h8.8"/>',
 lk:'<path d="M4.2 19.8 14.6 9.4M12.4 9.2l2.4 2.4"/>'+icSpark(18.4,5.6,3)+icSpark(9.2,5,2.2)+icSpark(19.2,14.6,2.2),
 check:'<path d="M4.8 12.8l4.8 5L19.4 6.4"/>',
 trash:'<path d="M4.4 6.6h15.2M9.2 6.4V5a1.6 1.6 0 0 1 1.6-1.6h2.4A1.6 1.6 0 0 1 14.8 5v1.4M6 6.8l.8 11.6a2.3 2.3 0 0 0 2.3 2.2h5.8a2.3 2.3 0 0 0 2.3-2.2L18 6.8M10 10.6l.3 6M14 10.6l-.3 6"/>',
 back:'<path d="M15 4.8 7.8 12l7.2 7.2"/>',
 status:'<circle cx="12" cy="12" r="8.6"/><path class="fl" d="M12 3.4a8.6 8.6 0 0 0 0 17.2z"/>',
 tv:'<rect x="3" y="4.6" width="18" height="12.4" rx="2.8"/><path d="M8.4 20.4h7.2"/>',
 down:'<path d="M5 8.8 12 15.8l7-7"/>',
 v_gal_f:'<g class="fl"><rect x="2.6" y="3.6" width="4.6" height="16.8" rx="1.6"/><rect x="8.2" y="3.6" width="4.6" height="16.8" rx="1.6"/><rect x="15" y="4.4" width="4.7" height="16" rx="1.6" transform="rotate(-14.5 17.3 12.4)"/></g>',
 v_status_f:'<g stroke-width="2.6"><path d="M10.5 6H20M10.5 12H20M10.5 18H20"/><path d="M3.6 6.2l1.3 1.3 2.4-2.9M3.6 12.2l1.3 1.3 2.4-2.9"/></g><circle class="fl" cx="5.4" cy="18" r="2.4"/>',
 v_ip_f:'<rect class="fl" x="2.6" y="9.2" width="18.8" height="11.6" rx="3"/><path d="M5.2 6.5h13.6M7.6 3.5h8.8"/>',
 v_db_f:'<path class="fl" d="M5.8 3.6h12.4a3.2 3.2 0 0 1 3.2 3.2v1.8H2.6V6.8a3.2 3.2 0 0 1 3.2-3.2zM2.6 10.1h6v3.9h-6zM10.1 10.1h11.3V14H10.1zM2.6 15.5h6v4.9H5.8a3.2 3.2 0 0 1-3.2-3.2zM10.1 15.5h11.3v1.7a3.2 3.2 0 0 1-3.2 3.2h-8.1z"/>',
 v_rb_f:'<path class="fl" d="M12 3.2l2.6 5.4 5.9.9-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.1 5.9-.9z"/>',
 up:'<path d="M12 19.5v-15M6.2 10.2 12 4.4l5.8 5.8"/>',
 dn:'<path d="M12 4.5v15M6.2 13.8l5.8 5.8 5.8-5.8"/>',
 minus:'<path d="M5 12h14"/>',
 warn:'<path class="fl" fill-rule="evenodd" d="M12 2a10 10 0 0 1 0 20a10 10 0 0 1 0-20zM10.8 6.8a1.2 1.2 0 0 1 2.4 0v6a1.2 1.2 0 0 1-2.4 0zM12 15.2a1.4 1.4 0 0 1 0 2.8a1.4 1.4 0 0 1 0-2.8z"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M10.6 11h1.6v5.4M10.2 16.6h4"/><circle class="fl" cx="12" cy="7.6" r="1.25"/>',
 full:'<path d="M14 4.5h5.5V10M19 5l-5.6 5.6M10 19.5H4.5V14M5 19l5.6-5.6"/>',
 shrink:'<path d="M19.2 10.2h-5.4V4.8M14.2 9.8l5.6-5.6M4.8 13.8h5.4v5.4M9.8 14.2l-5.6 5.6"/>',
 updn:'<path d="M7.5 9.5 12 5l4.5 4.5M7.5 14.5 12 19l4.5-4.5"/>',
 gear:'<path d="M12 3.2l1.5 2.5 2.9-.6.7 2.9 2.7 1.2-1.2 2.8 1.2 2.8-2.7 1.2-.7 2.9-2.9-.6L12 20.8l-1.5-2.5-2.9.6-.7-2.9-2.7-1.2L5.4 12 4.2 9.2l2.7-1.2.7-2.9 2.9.6z"/><circle cx="12" cy="12" r="3"/>',
 sel:'<circle cx="12" cy="12" r="8.8"/><path d="M8.2 12.3l2.7 2.7 5-5.8"/>',
 grid:'<rect x="4" y="4" width="6.4" height="6.4" rx="1.6"/><rect x="13.6" y="4" width="6.4" height="6.4" rx="1.6"/><rect x="4" y="13.6" width="6.4" height="6.4" rx="1.6"/><rect x="13.6" y="13.6" width="6.4" height="6.4" rx="1.6"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><g class="fl"><circle cx="4.6" cy="6" r="1.4"/><circle cx="4.6" cy="12" r="1.4"/><circle cx="4.6" cy="18" r="1.4"/></g>',
 play:'<path class="fl" d="M7 4.6v14.8c0 1 1.1 1.6 2 1.1l11-7.4c.8-.5.8-1.7 0-2.2L9 3.5c-.9-.5-2 .1-2 1.1z"/>',
 edit:'<path d="M4.6 19.4l.9-4L16 4.9a1.9 1.9 0 0 1 2.7 0l.4.4a1.9 1.9 0 0 1 0 2.7L8.6 18.5z"/>',
 tix:'<g transform="rotate(-24 12 12)"><path d="M4.6 6.6h14.8a1.9 1.9 0 0 1 1.9 1.9v1.3a2.2 2.2 0 0 0 0 4.4v1.3a1.9 1.9 0 0 1-1.9 1.9H4.6a1.9 1.9 0 0 1-1.9-1.9v-1.3a2.2 2.2 0 0 0 0-4.4V8.5a1.9 1.9 0 0 1 1.9-1.9z"/><path d="M15 9.7v.01M15 12v.01M15 14.3v.01"/></g>',
 film:'<rect x="3.4" y="4.6" width="17.2" height="14.8" rx="2.6"/><path d="M7.8 4.8v14.4M16.2 4.8v14.4M3.6 12h16.8"/>',
 key:'<circle cx="8" cy="15.6" r="4.2"/><path d="M11 12.6l8.4-8.4M16 7.6l2.8 2.8"/>',
 doc:'<path d="M6.4 3.6h7L18.8 9v9.4a2 2 0 0 1-2 2H6.4a2 2 0 0 1-2-2V5.6a2 2 0 0 1 2-2z"/><path d="M13.2 3.8V9h5.4"/>',
 graph:'<circle cx="6.200" cy="6.800" r="2.900"/><circle cx="17.800" cy="9.400" r="2.900"/><circle cx="9.400" cy="18" r="2.900"/><path d="M9 7.500l6 1.300M7 9.600l1.600 5.600M15.700 11.500l-4.300 4.500"/>'};

const icb=(n,label,attr)=>`<button class="tb icb" ${attr||""} title="${esc(label)}" aria-label="${esc(label)}">${ico(n)}</button>`;
const ico=(n,label)=>`<svg class="ic i-${n}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>${label?`<span class="vh">${tx(label)}</span>`:""}`;
const OPTT=["select","status","multi","relation"];
const KEY="kanei-db-v1";

/* language */
const TR={
 title:"存檔點",
 stHint:"狀態",
 now:"繼續觀看",
 rgCount:n=>`${n} 部`,
 rgOpen:"顯示",
 rgClose:"隱藏",
 nowEmpty:"沒有正在觀看的作品",
 done:"已看完",
 avg:"平均評分",
 search:"搜尋",
 qPh:"名稱、關聯或平台",
 new:"加入",
 newWork:"加入作品",
 newIP:"新增關聯",
 newRow:"加入一列",
 ipNew:"新關聯",
 nfTitle:"匯入 Netflix 觀看記錄",
 nfHow:"在 Netflix 網站前往「帳戶」>「個人檔案」>「觀看記錄」，捲動到最下方並選擇「下載全部」，即可取得 NetflixViewingHistory.csv。",
 nfPick:"選擇檔案⋯",
 nfBad:"無法讀取檔案。請選擇從 Netflix 下載的 NetflixViewingHistory.csv。",
 baTitle:"匯入動畫瘋觀看記錄",
 baBad:"無法讀取檔案。請選擇用書籤匯出的 CSV 檔。",
 nfSkip:"不匯入",
 nfNew:"加入為新作品",
 nfCancel:"取消",
 nfDone:(a,b,c)=>[a&&`已更新 ${a} 部`,b&&`已加入 ${b} 部`,c&&`新增 ${c} 筆開啟記錄`].filter(Boolean).join("、")||"沒有新的記錄",
 nfAgain:"先前略過，這次依名稱找到對應作品",
 bxPlus:(n,x)=>`已標示「${n}」${x}`,
 qaT:"加入作品",
 qaPh:"片名",
 qaGo:"搜尋",
 qaAs:"狀態",
 qaAl:"動畫",
 qaTv:"影集",
 qaWk:"維基百科",
 qaAdd:"加入",
 qaOpenIt:"打開",
 qaHave:n=>`已在資料庫 · ${n}`,
 qaHaveT:"打開資料庫中的同名作品",
 qaHint:"搜尋 AniList、TVmaze 和維基百科。",
 qaHintTm:"搜尋 TMDB、AniList、TVmaze 和維基百科。",
 qaWarn:"搜尋結果可能不完整，加入前可以先修改。",
 qaM1:"搜尋",
 qaM2:"貼上清單",
 qaM3:"系列或人物",
 qaAddSel:n=>`加入 ${n} 部作品`,
 qaBulkDone:(n,m)=>`已加入 ${n} 部作品`+(m?`，並更新 ${m} 部現有作品的關聯和平台`:""),
 qaLPh:"每行輸入一個片名，例如：\n葬送的芙莉蓮\n沙丘\nPeaky Blinders",
 qaLRaw:q=>`直接加入「${q}」`,
 qaLDt:"日期",
 qaWkS:"維基百科",
 ixPh:"製作單位、導演、演員或系列",
 ixHint:"搜尋製作單位、導演、演員或系列，再選取要加入的作品。",
 ixNoTm:"設定 TMDB 金鑰後，也可以搜尋電影系列、導演和演員。",
 ixSee:"顯示作品",
 ixBack:"返回",
 ixN:n=>`${n} 部`,
 ixAll:"全選",
 ixHint2:"選取資料庫中已有的作品時，只會更新關聯和平台。",
 ixTc:"電影系列",
 ixTp:"人物",
 ixAs:"製作單位",
 ixAf:"動畫人員",
 ipcYes:"使用現有的",
 ipcNo:"保留兩者",
 ipcMerged:n=>`已使用「${n}」`,
 qaRate:"評分",
 qaNoRate:"尚未評分",
 qaClr:"清除",
 qaEnd:"看完日期",
 qaStart:"開始日期",
 qaToday:"今天",
 qaMonth:"本月",
 qaNoDate:"不設定",
 qaDone:n=>`已加入「${n}」`,
 pfMenu:"匯入海報",
 tmMenu:"TMDB 金鑰",
 tmWhy:"設定金鑰後，即可使用 TMDB 搜尋影集和電影的資料、封面和各季海報。此項為選填。",
 tmS1:"註冊並登入",
 tmS2:"前往",
 tmS2l:"API 設定頁面",
 tmS3:"申請個人用途的金鑰，拷貝「API 金鑰」或「API 讀取存取權杖」，然後貼到下方。",
 tmPh:"API 金鑰或讀取存取權杖",
 tmNote:"金鑰只會儲存在此瀏覽器，不會包含在備份中。",
 tmHas:"已設定金鑰。金鑰只會儲存在此瀏覽器，不會包含在備份中。",
 tmSave:"驗證並儲存",
 tmClear:"移除金鑰",
 tmTesting:"正在驗證⋯",
 tmOk:"已連接 TMDB",
 tmBad:"無法驗證金鑰。請檢查金鑰，然後再試一次。",
 tmCleared:"已移除金鑰",
 qaTm:"TMDB",
 pfRule:"檔名以作品編號開頭，即可自動對應作品：",
 pfEx1:"編號 170",
 pfEx2:"編號 170，可加上名稱",
 pfNote:"匯入的海報會取代現有封面，並只儲存在此瀏覽器。選擇檔案夾時，也可以移除檔案夾中已刪除的海報；選擇圖片時只會加入。",
 pfDir:"選擇檔案夾⋯",
 pfFile:"選擇圖片⋯",
 pfDrag:"或拖移到這裡",
 pfWait:n=>`正在匯入 ${n} 張圖片⋯`,
 pfDone:(n,s,g,b)=>`已匯入 ${n} 張海報${s?`，${s} 張未變更`:""}${g?`，已移除 ${g} 張`:""}${b.length?`。找不到對應的作品：${b.slice(0,3).join("、")}${b.length>3?` 等 ${b.length} 個檔案`:""}`:""}`,
 bxAvgT:"各季評分的平均值",
 plTitle:"開啟記錄",
 plRange:(a,b)=>`${a}至${b}。`,
 plWhy:"Netflix 只提供開啟的日期和集數，不包含觀看進度。",
 plNone:"沒有開啟記錄。前往「設定」>「匯入觀看記錄」選擇檔案，開啟記錄會顯示在這裡。",
 plFigN:"開啟次數",
 plFigBest:"單日最多",
 plFigRunS:d=>`至 ${d}`,
 plDays:"每日開啟次數",
 plWorks:"依作品",
 plLess:"少",
 plMore:"多",
 plTimes:n=>`開啟 ${n} 次`,
 plTimesH:"次",
 plDow:(d,n)=>`星期${d}，${n} 次`,
 plRest:n=>`顯示其他 ${n} 部`,
 plFew:"只顯示四次以上",
 plFilm:"單集",
 plEpN:n=>`第 ${n} 集`,
 plChN:n=>`第 ${n} 章`,
 plAgain:"重複開啟",
 plAllTag:"已開啟所有集數",
 plDurS:"不到 1 分鐘",
 plDurM:m=>`${m} 分鐘`,
 plDurH:(h,m)=>`${h} 小時 ${m} 分鐘`,
 plFilm1:d=>`${d}開啟`,
 plFilmN:(n,d)=>`開啟 ${n} 次，第一次為 ${d}`,
 plAll:(a,b,n,k)=>`${a}至${b}，在 ${k} 天內開啟全部 ${n} 集。`,
 plSome:(a,u,e,k)=>`自${a}起，在 ${k} 天內開啟 ${u}${e?` / ${e}`:""} 集。`,
 plAgainN:n=>`其中 ${n} 次為重複開啟。`,
 plTot:d=>`播放時間共 ${d}。`,
 plGap:n=>`相隔 ${n} 天`,
 plOpen:"打開作品頁",
 plNotIn:"不在資料庫中",
 plPeekH:n=>`開啟記錄（${n} 次）`,
 nfStart:"開始",
 nfEnd:"看完",
 nfEp:"已看",
 nfSt:"狀態",
 nfPf:"平台 +Netflix",
 exDone:n=>`已匯出 ${n} 部作品`,
 dlFail:"無法下載檔案。請使用其他瀏覽器再試一次。",
 badJson:"無法讀取檔案。請選擇由存檔點匯出的 JSON 檔案。",
 badXlsx:"無法讀取檔案。Excel 檔案的第一列需要「名稱」欄位，並且至少包含一部作品。",
 xNote:"備註",
 xId:"內部 ID",
 undo:"還原",
 nothingUndo:"沒有可以還原的動作",
 undone:"已還原",
 all:"全部",
 noMatch:"沒有結果",
 plusDone:(n,e)=>`已標示「${n}」第 ${e} 集`,
 closeW:"關閉",
 cvLooking:"正在尋找封面⋯",
 cvNoCand:"找不到其他封面",
 cvPickHint:"選擇封面",
 cvWiki:"維基百科",
 cvSeasonN:n=>`第 ${n} 季`,
 errAny:"發生錯誤。資料未受影響。",
 stErr:"無法顯示此頁面。資料未受影響。錯誤訊息：",
 sMore:n=>`顯示其他 ${n} 部`,
 rlMonth:"今年看完",
 rlNext:"即將推出",
 rlRecent:"最近看完",
 rlTbd:"待定",
 rlTip:(m,n)=>`${m}月看完 ${n} 部`,
 rlThis:"本月",
 rlDays:n=>n<=0?"今天":`${n} 天`,
 rlMonths:n=>`${n} 個月`,
 rlYear:y=>`${y}年`,
 rlMon:m=>`${+m}月`,
 sLess:"顯示較少",
 clearFQ:"清除篩選條件",
 select:"選取",
 sample:"示範",
 open:"打開",
 noRating:"尚未評分",
 noSeries:"沒有關聯",
 untitled:"未命名",
 pickPh:"搜尋或新增選項",
 pickPhS:"搜尋",
 remove:"移除",
 noOpts:"沒有選項",
 noOptMatch:"沒有結果",
 create:"加入",
 editOpt:"編輯選項",
 optName:"名稱",
 delOpt:"刪除選項",
 type:"類型",
 deletedOpt:n=>`已刪除「${n}」`,
 work:"作品",
 person:"人物",
 openSide:"打開",
 addNone:"檔案中的作品都已在資料庫中",
 lk:"從網路帶入資料",
 lkPh:"日文名稱或羅馬拼音",
 lkNote:"搜尋 AniList 的動畫資料。只會填入空白欄位和缺少的關聯。",
 lkNoteTm:"搜尋 TMDB 和 AniList。只會填入空白欄位和缺少的關聯。",
 lkNoneTm:"沒有結果。請嘗試原文或英文名稱。",
 lkPhTm:"片名",
 lkBusy:"正在搜尋⋯",
 lkNone:"沒有結果。請嘗試日文名稱或羅馬拼音。",
 lkFail:"無法連接 AniList。請檢查網路連線，然後再試一次。",
 lkEps:n=>`${n} 集`,
 lkDone:s=>`已填入${s}`,
 lkNothing:"沒有空白欄位需要填入",
 lkCover:"封面",
 stOpen:"顯示觀看記錄",
 rtTitle:"評分",
 stTitle:"觀看記錄",
 stDone:"已看完",
 stSplit:a=>a.map(([k,n])=>`${k}\u00a0${n}`).join("\u00a0· "),
 stAvg:"平均評分",
 stSeason:"當季觀看",
 stEps:"已看集數",
 stByMonth:"每月部數",
 tlMonthsH:"每月看完",
 tlBarsH:"觀看期間",
 tlDays:n=>`${n} 天`,
 tlMons:n=>`${n} 個月`,
 tlGoing:"進行中",
 tlNow:"今天",
 tlYOnly:n=>`${n} 部只有年份`,
 tlYearOnly:n=>`未顯示 ${n} 部只有年份的作品`,
 tlNoBars:"沒有包含開始日期和看完日期的作品",
 stByYear:"每年部數",
 stNoMonth:n=>`${n} 部只有年份`,
 stKind:"類別",
 stFmtA:"動畫播出形式",
 stPlat:"平台",
 stRegion:"地區",
 stRate:"評分分布",
 stTop:"最高評分",
 stIP:"最常觀看",
 stList:"已看完的作品",
 stNone:"沒有已看完的作品",
 stUnknownM:"未知月份",
 stBlank:"未設定",
 ipName:"名稱",
 ipType:"類型",
 ipNoteL:"說明",
 ipNotePh:"加入說明",
 ipDel:"刪除",
 del:"刪除",
 more:"更多",
 note:"短評",
 deletedN:n=>`已刪除 ${n} 部作品`,
 imported:n=>`已匯入 ${n} 部作品`,
 selected:n=>`已選取 ${n} 部`,
 required:"需要填寫",
 missing:"缺少資料：",
 unfinishedN:n=>`${n} 部資料不完整`,
 discarded:"未儲存空白的作品",
 coverSaved:"已更新封面",
 coverFail:"無法讀取圖片。請選擇其他圖片。",
 goIP:"顯示關聯",
 autoDone:"已看完",
 helpT:"使用手冊",
 moved:(a,b)=>`「${a}」已移到「${b}」`,
 ipcHave:n=>`已有「${n}」`,
 ipcMsg:n=>`要用它取代「${n}」嗎？`};

const $=s=>document.querySelector(s);
const jc=o=>JSON.parse(JSON.stringify(o));
const ipNorm=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]/gu,"");
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const CJK=/[⺀-鿿豈-﫿＀-￯　-〿]+/g;
const dg=h=>h.replace(/(&#\d+;)|([0-9]+(?:[.,:\/][0-9]+)*)/g,(m,e,n)=>e||`<span class="d">${n}</span>`);
/* 有假名的字串標成日文，換成日文字型，「、」「。」才會落在字的左下角，不會停在中間 */
const KANA=/[\u3040-\u30ff\u31f0-\u31ff\uff66-\uff9f]/;
/* 日文判斷：有假名，或是地區填日本的作品的原文名稱（像「夫婦以上、恋人未満。」沒有假名也算） */
let JAO=new Set();const isJa=s=>KANA.test(s)||JAO.has(s);
const tx=s=>{const h=dg(esc(s).replace(CJK,m=>`<span class="c">${m}</span>`));return isJa(s)?`<span lang="ja">${h}</span>`:h};
/* 原文名稱：整串同一個字型，數字不換字型 */
const txo=s=>{const h=esc(s);return isJa(s)?`<span lang="ja">${h}</span>`:h};
const wc=h=>("<i>"+h+"</i>").replace(/>([^<]+)</g,(m,x)=>">"+dg(x.replace(CJK,c=>`<span class="c">${c}</span>`))+"<").slice(3,-4);
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},last:null,
 /* 存不進去時先清掉匯入前的備份再試一次。回傳有沒有存好 */
 set(k,v){const s=JSON.stringify(v);for(let n=0;n<2;n++)try{localStorage.setItem(k,s);if(k===KEY){this.last=s;SVF=false}return true}catch(e){if(k===KEY)try{localStorage.removeItem(KEY+"-pre")}catch(x){}}if(k===KEY)SVF=true;return false}};let SVF=false;
const pad=n=>String(n??"").padStart(3,"0");
const MON={jan:1,feb:2,mar:3,apr:4,may:5,jun:6,jul:7,aug:8,sep:9,sept:9,oct:10,nov:11,dec:12};
const p2=n=>String(n).padStart(2,"0");
/* 圖表下方的月份，手機上只留數字 */
const moLab=s=>esc(s).replace(/月$/,'<span class="mu">月</span>');
const ABBX=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],ABBR=ABBX.map((_,i)=>i+1+"月");
const ddx=s=>String(s||"").replace(/(\d{4})[\/-]([A-Za-z]+|\d{1,2})(?:[\/-](\d{1,2}))?/g,(m,y,mo,d)=>{const mm=isNaN(mo)?MON[mo.toLowerCase()]:+mo;return mm&&mm<=12?y+"/"+ABBX[mm-1]+(d?"/"+(+d):""):m});
const ddisp=s=>String(s||"").replace(/(\d{4})[\/-]([A-Za-z]+|\d{1,2})(?:[\/-](\d{1,2}))?/g,(m,y,mo,d)=>{const mm=isNaN(mo)?MON[mo.toLowerCase()]:+mo;return mm&&mm<=12?y+"年"+mm+"月"+(d?+d+"日":""):m});
/* 日期可以只有年、年月或完整日期，存成 2026、2026-04、2026-04-29；其他寫法（如 2015?）保留原文 */
const normDate=v=>{const m=String(v||"").trim().match(/^(\d{4})(?:[\/\-.]([A-Za-z]+|\d{1,2}))?(?:[\/\-.](\d{1,2}))?$/);if(!m)return v;
 const mm=m[2]?(isNaN(m[2])?MON[m[2].toLowerCase()]:+m[2]):0;if(m[2]&&!(mm>=1&&mm<=12))return v;return m[1]+(mm?"-"+p2(mm)+(m[3]?"-"+p2(+m[3]):""):"")};
const dparts=v=>{const m=String(v||"").split(/\s*[,、]\s*/)[0].match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?$/);return m?{y:m[1],m:m[2]?+m[2]:0,d:m[3]?+m[3]:0}:null};
const tkey=s=>{const m=String(s||"").match(/(\d{4})(?:[\/-](\w+))?/);if(!m)return 0;const mo=m[2]?(isNaN(m[2])?MON[m[2].toLowerCase()]||0:+m[2]):0;return +m[1]*100+mo};
const coarse=()=>matchMedia("(pointer:coarse)").matches;

let D=store.get(KEY);
/* 第一次打開是空的，資料要自己匯入或新增 */
if(!D||!Array.isArray(D.items))D={items:[],schema:jc(SCHEMA),views:jc(VIEWS),active:"status",lang:"zh"};
/* 分段的日期（像「2026/Mar, 2026/Oct」）整理成「2026-03, 2026-10」，排序和日期面板才認得 */
for(const it of D.items)for(const k of ["start","end","release"]){const v=it[k];if(typeof v!=="string"||!/[,、]/.test(v))continue;
 const ps=v.split(/\s*[,、]\s*/).filter(Boolean).map(normDate);if(ps.every(p=>/^\d{4}(-\d{2}){0,2}$/.test(p)))it[k]=ps.join(", ")}
{/* 類別舊名改成「劇作」 */const O="\u771f\u4eba",O2="\u5be6\u62cd",N="劇作",f=x=>x===O||x===O2?N:x;
 for(const it of D.items){it.kind=f(it.kind);if(it._d0&&it._d0.kind)it._d0.kind=f(it._d0.kind)}
 if(D.schema&&D.schema.kind)D.schema.kind.o.forEach(o=>{o[0]=f(o[0])});
 for(const v of D.views||[]){(v.filters||[]).forEach(x=>{if(Array.isArray(x.v))x.v=x.v.map(f)});if(v.collapsed)for(const k of Object.keys(v.collapsed))if(k.includes(O)||k.includes(O2)){v.collapsed[k.split(O).join(N).split(O2).join(N)]=v.collapsed[k];delete v.collapsed[k]}
  if(v.rsort){v.qsort=["rating",v.rsort===true?-1:+v.rsort];delete v.rsort}}}
for(const k of ORDER)if(!D.schema[k])D.schema[k]=jc(SCHEMA[k]);
/* 類別多了紀錄片和其他：舊資料的選項補上，已經有的不動 */
SCHEMA.kind.o.forEach((o,i)=>{const K=D.schema.kind.o;if(K.some(x=>x[0]===o[0]))return;const prev=i?K.findIndex(x=>x[0]===SCHEMA.kind.o[i-1][0]):-1;K.splice(prev+1,0,jc(o))});
for(const v of VIEWS)if(!D.views.find(x=>x.id===v.id))D.views.push(jc(v));
if(!D.schema.fmt.o.some(o=>o[0]==="TVアニメ")){/* 舊版「形式」換回 Notion 的「播出形式」 */
 const A={影集:"TVアニメ",特別篇:"OVA・ONA・SP",電影:"劇場版"},L={影集:"影集",特別篇:"影集",電影:"電影"};
 for(const it of D.items){const m=it.kind==="劇作"?L:A;if(m[it.fmt])it.fmt=m[it.fmt];if(it._d0&&it._d0.fmt)it._d0.fmt=(it.kind==="劇作"?L:A)[it._d0.fmt]||it._d0.fmt}
 D.schema.fmt=jc(SCHEMA.fmt);
 const F={影集:["TVアニメ","影集"],特別篇:["OVA・ONA・SP"],電影:["劇場版","電影"]};
 for(const v of D.views){v.filters.forEach(f=>{if(f.k==="fmt"&&Array.isArray(f.v))f.v=[...new Set(f.v.flatMap(x=>F[x]||[x]))]});if(v.collapsed)for(const k of Object.keys(v.collapsed))if(k.startsWith("sg:"))delete v.collapsed[k]}store.set(KEY,D)}
{for(const v of D.views)v.filters=(v.filters||[]).filter(f=>f.k==="status"||f.k==="kind");}
/* 電影從播出形式搬到類別：播出形式是電影的作品，類別改成電影、播出形式留空；動畫的改成劇場版 */
if(D.schema.fmt.o.some(o=>o[0]==="電影")||D.items.some(i=>i.fmt==="電影")){D.schema.fmt.o=D.schema.fmt.o.filter(o=>o[0]!=="電影");
 const mv=x=>{if(!x||x.fmt!=="電影")return;if(x.kind==="動畫")x.fmt="劇場版";else{if(!x.kind||x.kind==="劇作")x.kind="電影";x.fmt=""}};
 for(const it of D.items){mv(it);mv(it._d0)}store.set(KEY,D)}
{const db=D.views.find(v=>v.id==="db");if(db&&JSON.stringify(db.sorts)==='[["status",1],["release",1],["title",1]]')db.sorts=jc(VIEWS.find(v=>v.id==="db").sorts);store.set(KEY,D)}
D.views=D.views.filter(v=>v.id!=="list");D.views.forEach(v=>{v.filters=(v.filters||[]).filter(f=>(f.k==="kind"||f.k==="status")&&Array.isArray(f.v)&&f.v.length===1)});if(D.active==="list")D.active="db";if(D.active==="rb")D.active="status";
{const ip=D.views.find(v=>v.id==="ip");if(ip&&ip.name==="IP總表")ip.name="IP list";if(D.schema.series&&D.schema.series.n==="IP總表")D.schema.series.n="IP list"}
D.views.sort((a,b)=>(VORDER.indexOf(a.id)+1||99)-(VORDER.indexOf(b.id)+1||99));
const t=(k,...a)=>{const v=TR[k];return v==null?k:typeof v==="function"?v(...a):v};
const P=k=>D.schema[k];
const PNZ={status:"狀態",series:"關聯",platforms:"平台",release:"上映日期",start:"開始日期",end:"看完日期",season:"觀看時機",ep:"已看集數",eps:"總集數",orig:"原文名稱"};
const pn=k=>PNZ[k]||P(k).n;
const VNZ={status:"清單",gal:"資料庫",rb:"評分",ip:"關聯",db:"所有作品"};const vn=v=>VNZ[v.id]||v.name;
const V=()=>D.views.find(v=>v.id===D.active)||D.views[D.views.length-1];
const find=id=>D.items.find(i=>i.id===id);
/* 電影和劇場版：總集數沒填就當 1 集；已完成的看過集數也補 1 */
function filmEps(i){if(!isBox(i)&&(i.kind==="電影"||i.fmt==="劇場版")&&!(+i.eps>0)){i.eps=1;if(i.status==="已完成"&&!(+i.ep>0))i.ep=1}}
let save=()=>{try{D.items.forEach(i=>{filmEps(i);if(i.wx&&!isBox(i))s1Rec(i)})}catch(e){}if(!store.set(KEY,D))toast(svMsg)};
const KRED=o=>o[0]==="動畫"&&o[1]==="purple"&&!(store.get("kanei-apple-ui")||{}).kp?"red":o[1];
const colorOf=(k,v)=>{let o=(P(k).o||[]).find(o=>o[0]===v);if(o&&k==="kind")o=[o[0],KRED(o)];return o&&COLORS.includes(o[1])?o[1]:"default"};
const nextColor=p=>COLORS[1+(p.o.length%(COLORS.length-1))];
function normOpts(){for(const k of ORDER){const p=P(k);if(!OPTT.includes(p.t)||p.t==="status")continue;
 for(const it of D.items){for(const v of(Array.isArray(it[k])?it[k]:[it[k]]))if(v&&!p.o.some(o=>o[0]===v))p.o.push(p.t==="relation"?[v,"work"]:[v,nextColor(p)])}}
 for(const o of P("series").o)if(o[1]!=="work"&&o[1]!=="person")o[1]=AUTH.has(o[0])?"person":"work"}
normOpts();
for(const k of["start","end"])D.schema[k].t="date";
{const o=D.schema.fmt.o.find(o=>o[0]==="電視劇");if(o&&!D.schema.fmt.o.some(x=>x[0]==="影集")){o[0]="影集";for(const it of D.items){if(it.fmt==="電視劇")it.fmt="影集";if(it._d0&&it._d0.fmt==="電視劇")it._d0.fmt="影集"}
 for(const v of D.views){v.filters.forEach(f=>{if(f.k==="fmt"&&Array.isArray(f.v))f.v=f.v.map(x=>x==="電視劇"?"影集":x)});if(v.collapsed)delete v.collapsed["sg:電視劇"]}store.set(KEY,D)}}
/* 劇作拆成類別裡的影集和電影；播出形式只留給動畫（TVアニメ、OVA・ONA・SP、劇場版） */
if(D.schema.kind.o.some(o=>o[0]==="劇作")||D.schema.fmt.o.some(o=>o[0]==="影集")){
 D.schema.kind.o=D.schema.kind.o.filter(o=>o[0]!=="劇作");D.schema.fmt.o=D.schema.fmt.o.filter(o=>o[0]!=="影集");
 const mv=x=>{if(!x)return;if(x.kind==="劇作")x.kind=x.fmt==="電影"?"電影":"影集";if(x.kind&&x.kind!=="動畫")x.fmt="";else if(x.fmt==="影集")x.fmt="TVアニメ"};
 for(const it of D.items){mv(it);mv(it._d0)}
 for(const v of D.views||[]){(v.filters||[]).forEach(x=>{if(x.k==="kind"&&Array.isArray(x.v))x.v=[...new Set(x.v.map(y=>y==="劇作"?"影集":y))]});
  if(v.collapsed)for(const k of Object.keys(v.collapsed))if(k.includes("劇作")){v.collapsed[k.split("劇作").join("影集")]=v.collapsed[k];delete v.collapsed[k]}}store.set(KEY,D)}
/* 播出形式只給動畫用，換成其他類別就清掉；影集和電影填了總集數，1 集是電影，2 集以上是影集 */
/* 集數和觀看狀態連動：看到最後一集就算看完；標成已完成就把已看集數補滿 */
function autoEp(it,k){if(!it||isBox(it)||!(it.eps>0))return false;
 /* 總集數改少了，已看集數不會超過它 */
 if((k==="ep"||k==="eps")&&it.ep>it.eps)it.ep=it.eps;
 if(k==="status"&&it.status==="已完成"&&it.ep!==it.eps){it.ep=it.eps;return true}
 if((k==="ep"||k==="eps")&&it.ep===it.eps&&it.status!=="已完成"){it.status="已完成";return true}return false}
/* 各類別幾部，照選項順序，沒有的不列 */
const kindCount=arr=>P("kind").o.map(o=>[o[0],arr.filter(i=>i.kind===o[0]).length]).filter(x=>x[1]);
const autoFmt=(it,byEps)=>{let ch=false;if(it.kind&&it.kind!=="動畫"&&it.fmt){it.fmt="";ch=true}
 if(byEps&&(it.kind==="影集"||it.kind==="電影")&&it.eps>0){const k=it.eps<=1?"電影":"影集";if(it.kind!==k){it.kind=k;ch=true}}return ch};
for(const it of D.items)for(const k of["start","end","release"])if(it[k])it[k]=normDate(it[k]);

/* 舊資料的多季作品：以前一部作品可以裝好幾季，現在每一季都是獨立的作品。還沒拆開的照原樣留著，按了「拆開各季」才拆，並收進同名的關聯。
   seasons 是每季集數，wx 是每季看過哪幾集，cur 是最近在看的 [季, 集]，sinfo 是每季的日期、評分和短評（更早叫 sdates、sratings） */
const isBox=it=>!!it&&Array.isArray(it.seasons)&&it.seasons.length>=2;
function boxParts(it){const N=it.seasons.map(e=>+e||0),all=N.flatMap((e,i)=>Array.from({length:e},(_,k)=>[i+1,k+1])),W=N.map((e,i)=>new Set(((it.wx||{})[i+1]||[]).map(Number).filter(x=>x>=1&&x<=e)));
 let cur=Array.isArray(it.cur)&&+it.cur[1]>=1&&+it.cur[1]<=(N[it.cur[0]-1]||0)?it.cur.map(Number):null,st=it.status;
 /* 只記了總集數的，照順序從第一集算起 */
 if(!it.wx){cur=null;for(const[n,e]of all.slice(0,it.ep==null&&st==="已完成"?all.length:Math.max(0,+it.ep||0))){W[n-1].add(e);cur=[n,e]}}
 const seen=W.map(w=>w.size),sum=seen.reduce((a,b)=>a+b,0),li=seen.findLastIndex(x=>x>0),fi=seen.findIndex(x=>x>0);
 if(all.length&&sum>=all.length)st="已完成";else if(sum&&(!st||st==="未開始"||st==="已完成"))st="進行中";else if(!sum&&st==="已完成")st="未開始";
 if(!cur&&sum)cur=[li+1,Math.max(...W[li])];
 const now=cur?cur[0]:(N.findIndex((e,i)=>seen[i]<e)+1||N.length),I=N.map((_,i)=>{const o={...(it.sinfo||{})[i+1]},d=(it.sdates||{})[i+1]||[],r=(it.sratings||{})[i+1];if(d[0])o.start=d[0];if(d[1])o.end=d[1];if(r!=null)o.rating=r;return o}),rated=I.some(o=>o.rating!=null);
 return N.map((e,i)=>{const o=I[i],w=[...W[i]].sort((a,b)=>a-b),v=w.length,k=i+1;
  let s=o.status||(e&&v>=e?"已完成":!v?"未開始":st==="暫停"&&now===k?"暫停":"進行中");
  if(!o.status&&s!=="已完成"&&(st==="放棄"||st==="製作中"||fi<0&&!i&&(st==="進行中"||st==="暫停")))s=st;
  return{status:s,eps:e||null,ep:v||null,...(v?{wx:{1:w},cur:[1,cur&&cur[0]===k?cur[1]:w[v-1]]}:{}),release:o.release||(i?"":it.release||""),start:o.start||(i===Math.max(0,fi)?it.start||"":""),
   end:o.end||(i===li&&s==="已完成"&&st==="已完成"?it.end||"":""),rating:o.rating!=null?+o.rating:!rated&&it.rating!=null&&i===Math.max(0,li)?it.rating:null,note:[i?"":it.note,o.note].filter(Boolean).join("\n")}})}

/* blank / unfinished */
const isEmpty=v=>v==null||v===""||(Array.isArray(v)&&!v.length);
const CONTENT=["title","orig","start","end","release","rating","platforms","series","ep","eps","credits","note"];
function isBlank(it){if(!CONTENT.every(k=>isEmpty(it[k])))return false;const d=it._d0;return !d||Object.keys(d).every(k=>(it[k]||"")===(d[k]||""))}
/* 動畫和影集以外的類別，片單的卡片會標出來 */
const KX=["電影","紀錄片","其他"];
/* 播出形式只有動畫要填 */
const noFmt=it=>!!it.kind&&it.kind!=="動畫";
const missing=it=>REQ.filter(k=>isEmpty(it[k])&&!(k==="season"&&it.status==="製作中")&&!(k==="fmt"&&noFmt(it)));
const unfinished=it=>!isBlank(it)&&missing(it).length>0;
function purgeBlank(exceptId){const n=D.items.length;D.items=D.items.filter(i=>i.id===exceptId||!(i._d0&&isBlank(i)));
 for(const i of D.items)if(i._d0&&!isBlank(i)&&i.id!==exceptId)delete i._d0;
 if(D.items.length!==n){save();return true}return false}
purgeBlank();

let peekId=null,Q="",ORD=[],needR=false,rt;
const SEL=new Set(),HIST=[];
/* 封面不在資料裡，移除時先留在 CVT，還原才接得回來；給 snap 編號清單就會一起移除 */
const CVT=new Map();let cvtN=0;
function snap(cv,add){/* add：接著要放新封面的作品，還原時換回舊的，原本沒有的就拿掉 */const l=[...cv||[]].filter(id=>CV.get(id)).map(id=>[id,CV.get(id)]),k=l.length||add?++cvtN:0;if(add){l.swap=true;l.add=add}if(k){CVT.set(k,l);for(const[id]of l)delCover(id,true)}
 HIST.push(JSON.stringify({items:D.items,schema:D.schema,plays:D.plays||[],nfmap:D.nfmap||{},...k&&{cv:k}}));if(HIST.length>50){const m=HIST.shift().match(/,"cv":(\d+)}$/);if(m){for(const[,u]of CVT.get(+m[1])||[])if(u.startsWith("blob:"))URL.revokeObjectURL(u);CVT.delete(+m[1])}}}
async function cvBack(k){const g=CVT.get(k)||[],l=g.filter(([id])=>g.swap||!CV.get(id));CVT.delete(k);for(const id of g.add||[])if(CV.get(id))delCover(id);for(const[id,u]of l)CV.set(id,u);for(const[id,u]of l)try{const b=u.startsWith("blob:")?await(await fetch(u)).blob():u;if(idb&&CV.get(id)===u)idb.transaction("c","readwrite").objectStore("c").put(b,id)}catch(e){}}
function undo(){const s=HIST.pop();if(!s)return toast(t("nothingUndo"));const o=JSON.parse(s);D.items=o.items;D.schema=o.schema;if(o.plays)D.plays=o.plays;if(o.nfmap)D.nfmap=o.nfmap;if(o.cv)cvBack(o.cv);save();render();if(peekId)find(peekId)?renderPeek():closePeek();toast(t("undone"))}

/* display */
const mk=(s,kd)=>`<svg class="mk ${kd?"k-"+colorOf("kind",kd):"mk0"}" viewBox="0 0 20 20" aria-hidden="true">${SM[s]||SM["未開始"]}</svg>`;
const stag=(s,kd)=>s?`<span class="tg">${mk(s,kd)}<span>${tx((s))}</span></span>`:"";
const tag=(k,v)=>!v?"":k==="kind"?`<span class="tg k-${colorOf(k,v)}"><i class="sq"></i><span>${tx((v))}</span></span>`:`<span class="tg tgq"><span>${tx((v))}</span></span>`;
const rtype=v=>((P("series").o.find(o=>o[0]===v)||[])[1])||"work";
const rel=v=>`<span class="rel">${roIcon(v)}<span>${tx(v)}</span></span>`;
const optDisp=(k,o)=>P(k).t==="status"?stag(o):P(k).t==="relation"?rel(o):tag(k,o);
const req=()=>`<span class="wn">${tx(t("required"))}</span>`;
function show(it,k){const p=P(k),v=it[k];switch(p.t){
 case "id":return `<span class="id">${pad(v)}</span>`;
 case "title":return v?tx(v):unfinished(it)?`<span class="wn">${tx(t("untitled"))}</span>`:`<span class="ph">${tx(t("untitled"))}</span>`;
 case "date":return v?`<span class="m">${esc(ddisp(v))}</span>`:"";
 case "number":return v==null?"":`<span class="m">${p.d?(+v).toFixed(p.d):v}</span>`;
 case "select":return v?tag(k,v):missing(it).includes(k)&&unfinished(it)?req():"";
 case "status":return v?stag(v,it.kind):unfinished(it)?req():"";
 case "multi":return (v||[]).map(x=>tag(k,x)).join("");
 case "relation":return (v||[]).map(rel).join("");
 default:return !v?(REQ.includes(k)&&missing(it).includes(k)&&unfinished(it)?req():""):`<span class="tx${k==="orig"?" sf":""}">${k==="orig"?txo(v):tx(v)}</span>`}}
const wmark=it=>unfinished(it)?`<span class="wm" title="${esc(t("missing")+missing(it).map(pn).join("、"))}">${ico("warn")}</span>`:"";

/* filter + sort */
function pass(it,f){const p=P(f.k);if(!p)return true;const v=it[f.k];
 if(OPTT.includes(p.t)){if(!f.v||!f.v.length)return true;if(Array.isArray(v))return f.v.some(x=>x===""?!v.length:v.includes(x));return f.v.includes(v||"")}
 if(f.op==="empty")return isEmpty(v);if(f.op==="filled")return !isEmpty(v);if(f.v===""||f.v==null)return true;
 if(p.t==="number"||p.t==="id"){if(v==null)return false;return f.op==="<="?v<=+f.v:f.op==="="?v===+f.v:v>=+f.v}
 if(p.t==="date"){const a=dkey(v),b=dkey(f.v);if(a==null||b==null)return false;return f.op==="before"?a<b:a>b}
 return String(v||"").toLowerCase().includes(String(f.v).toLowerCase())}
/* 排序：狀態照 進行中、暫停、已完成、製作中、未開始、放棄、日期精確到日、文字用自然排序（S2 排在 S10 前面），空值永遠排最後 */
const SRANK={進行中:0,暫停:1,已完成:2,製作中:3,未開始:4,放棄:5};
const COLL=new Intl.Collator("zh-Hant",{numeric:true,sensitivity:"base"});
const bare=s=>String(s).replace(/^[\s「『《〈【（(“"'‘]+/,"");
function dkey(s){const m=String(s||"").match(/(\d{4})(?:[\/\-.]([A-Za-z]+|\d{1,2}))?(?:[\/\-.](\d{1,2}))?/);if(!m)return null;
 const mo=m[2]?(isNaN(m[2])?MON[m[2].toLowerCase()]||0:+m[2]):0;return +m[1]*10000+mo*100+(m[3]?+m[3]:0)}
function sval(it,k){const p=P(k),v=it[k];
 if(p.t==="status")return v?(SRANK[v]??10+p.o.findIndex(o=>o[0]===v)):null;
 if(p.t==="select")return v?p.o.findIndex(o=>o[0]===v):null;
 if(Array.isArray(v))return v.length?bare(v[0]):null;
 if(k==="start"||k==="end"||p.t==="date")return dkey(v);
 if(isEmpty(v))return null;
 return typeof v==="number"?v:bare(v)}
function sortItems(arr,sorts){if(!sorts||!sorts.length)return arr;
 const keys=sorts.some(s=>s[0]==="title")?sorts:sorts.concat([["title",1]]);
 return [...arr].sort((a,b)=>{for(const[k,d]of keys){if(!P(k))continue;const x=sval(a,k),y=sval(b,k);if(x==null&&y==null)continue;if(x==null)return 1;if(y==null)return -1;
  const r=typeof x==="number"&&typeof y==="number"?x-y:COLL.compare(String(x),String(y));if(r)return d*r}return (a.no||0)-(b.no||0)})}
/* 搜尋：空白分開的每個詞都要符合；詞前面加 - 是排除。
   沒封面、沒評分、有短評這類：沒／無／缺／未 是沒有，有 是有。評分>4、評分<=3：照分數比。
   2024：上映年份或文字裡有 2024；上映2024、開始2025、完成2026 只看那個日期。缺資料 */
const QF_HAS={封面:it=>!!cvOf(it),評分:it=>it.rating!=null&&it.rating!=="",集數:it=>+it.eps>0,上映:it=>!!it.release,上映時間:it=>!!it.release,開始:it=>!!it.start,開始時間:it=>!!it.start,完成:it=>!!it.end,完成時間:it=>!!it.end,上映日期:it=>!!it.release,開始日期:it=>!!it.start,看完日期:it=>!!it.end,看完:it=>!!it.end,
 平台:it=>(it.platforms||[]).some(Boolean),收看平台:it=>(it.platforms||[]).some(Boolean),地區:it=>!!it.region,短評:it=>!!String(it.note||"").trim(),系列:it=>(it.series||[]).some(Boolean),關聯:it=>(it.series||[]).some(Boolean),IP:it=>(it.series||[]).some(Boolean),ip:it=>(it.series||[]).some(Boolean),
 原文:it=>!!it.orig,原文名稱:it=>!!it.orig,類別:it=>!!it.kind,播出形式:it=>!!it.fmt||noFmt(it),
 資料:it=>!missing(it).length};
const yOf=d=>(String(d||"").match(/\d{4}/)||[""])[0];
function qTok(raw){let neg=false,w=raw;if(w.length>1&&(w[0]==="-"||w[0]==="－")){neg=true;w=w.slice(1)}let f=null;
 let m=w.match(/^(沒有|沒|無|缺|未|有)(.+)$/);if(m&&QF_HAS[m[2]]){const h=QF_HAS[m[2]],want=m[1]==="有";f=it=>h(it)===want}
 else if((m=w.match(/^評分?(>=|<=|≥|≤|>|<|=)(\d+(?:\.\d+)?)$/))){const n=+m[2],op=m[1];f=it=>{if(it.rating==null||it.rating==="")return false;const r=+it.rating;return op===">"?r>n:op==="<"?r<n:op===">="||op==="≥"?r>=n:op==="<="||op==="≤"?r<=n:Math.abs(r-n)<.05}}
 else if((m=w.match(/^(上映|開始|完成|看完)(?:時間|日期)?((?:19|20)\d{2})年?$/))){const k={上映:"release",開始:"start",完成:"end",看完:"end"}[m[1]],y=m[2];f=it=>yOf(it[k])===y}
 else if((m=w.match(/^((?:19|20)\d{2})年?$/))){const y=m[1],lw=w.toLowerCase();f=it=>yOf(it.release)===y||qHay(it).includes(lw)}
 else{const lw=w.toLowerCase(),zk=/^[a-z0-9,.\/;\-]+$/.test(lw)?lw.replace(/[3467]/g,""):"";f=it=>qHay(it).includes(lw)||(zk.length>=2&&zhHit(it,zk))}
 return neg?it=>!f(it):f}
/* 沒切輸入法、用英文鍵盤打注音：把片名換成注音鍵位（去掉聲調鍵 3 4 6 7）再比。例如 vu0 找得到「仙」。
   字表是常用字 5401 個加片名用到的字，照預設讀音，一個鍵位對很多字 */
const ZHK="-:二儿兒洱爾而耳貳邇餌|.:偶嘔歐毆甌耦藕鷗|0:俺安岸庵按暗案氨菴諳銨鞍鵪黯|1/:崩泵甭繃蹦迸|10:伴半坂姅扮扳拌搬斑板版班瓣瘢絆舨般辦鈑闆阪頒|18:八叭吧壩巴扒把拔捌灞爸疤笆罷耙芭跋霸靶|19:佰拜擘擺敗柏白百襬|1;:傍幫梆棒榜磅綁膀蚌謗邦鎊|1i:亳伯剝勃博卜帛搏撥播檗波渤玻箔簸缽脖膊舶菠蔔蘗跛鈸鉑駁|1j:不佈哺埠布怖捕步簿補誧部鈽|1l:保包堡報寶抱暴爆胞苞葆薄褒褓豹鉋鑤雹飽鮑|1o:倍備北卑孛悖悲憊揹杯焙狽盃碑背蓓被貝輩邶鋇陂|1p:奔本畚笨苯|1u:俾匕嗶壁妣婢幣庇弊弼彼必愎敝斃比沘璧畢痺碧筆箄篦臂荸蔽薜裨襞詖賁蹕逼避鄙鉍閉陛鼻|1u,:別彆癟鱉|1u/:丙並併兵冰并摒柄炳病秉稟鉼餅|1u0:便匾卞弁扁汴砭編蝙褊變貶辨辮辯遍邊釆鞭|1ul:婊彪杓標膘表錶鏢鑣飆驃鰾|1up:儐彬檳殯濱瀕繽臏豳賓鬢|2.:兜抖斗枓痘竇脰蚪豆逗都陡鬥|2/:凳嶝燈登瞪磴等蹬鄧|20:丹但啖啗單彈憚撢擔旦氮淡澹疸簞耽膽蛋誕|28:大怛打搭瘩答褡躂達靼韃|29:代呆岱帶待怠戴歹殆玳袋貸迨逮黛|2;:儅噹擋檔當盪蕩襠讜鐺黨|2j:嘟堵妒度杜櫝毒渡瀆牘犢獨督睹篤肚蠹讀賭鍍髑黷|2j/:冬凍動咚峒恫懂東棟洞湩胴董鼕|2j0:斷段短端緞耑鍛|2ji:剁咄墮多奪惰朵綞舵跺踱躲鐸|2jo:兌堆對碓隊|2jp:噸囤墩惇敦沌燉盹盾蹲躉遁鈍頓|2k:得德的|2l:倒刀到叨導島悼搗燾盜禱稻蹈道|2u:低嘀地堤娣嫡帝底弟抵敵柢棣氐滌滴牴狄砥笛第締翟荻蒂詆諦迪遞邸鏑隄|2u,:喋爹牒疊碟絰耋蝶諜跌迭|2u.:丟|2u/:丁仃叮定盯訂酊釘錠頂鼎|2u0:佃典墊奠巔店惦殿滇澱玷甸癲碘電靛顛點|2ul:凋刁叼吊弔彫掉碉調貂釣雕鯛|5:之值制卮只吱咫址執姪峙幟志指摭摯擲支旨智枝梔植櫛止殖汁治泜滯炙痔痣直知祉祗秩稚窒紙緻織置職肢胝脂至致芝芷蛭蜘衹製誌質趾躑躓輊隻雉|5.:冑周咒妯宙州帚晝洲皺籀粥紂縐肘胄舟軸週驟|5/:崢幀征徵怔拯掙政整正爭猙症癥睜箏蒸証諍證鄭錚鯖|50:佔占展嶄戰斬棧氈沾湛盞瞻站綻蘸詹譫輾霑|58:乍吒喳扎搾札柞榨渣炸眨砟蚱詐閘|59:債宅寨摘窄齋|5;:丈仗帳幛張彰掌杖樟漲漳獐璋瘴章脹蟑賬長障|5j:主佇住侏助囑拄朱杼柱株注渚煮燭珠矚硃祝竹竺筑箸築茱著蛀蛛註誅諸豬貯跦躅逐銖鑄駐|5j/:中仲冢塚忠盅眾種終腫衷踵重鍾鐘|5j0:僎囀專撰磚篆賺轉顓|5j8:抓|5j9:拽|5j;:壯妝撞樁狀莊裝|5ji:卓啄拙捉擢斫桌涿濁濯灼茁酌鐲|5jo:墜惴綴贅追錐隹|5jp:准準肫諄|5k:哲折摺浙者蔗蜇褶謫赭輒轍這遮鷓|5l:兆召啁找招昭棹櫂沼炤照爪罩肇詔趙釗|5p:偵圳振斟朕枕楨榛珍甄甽疹真砧禎箴臻診貞賑針鎮陣震鴆|8:啊阿|9:哀哎唉噯埃愛挨捱曖璦癌皚矮礙艾藹閡隘靄|;:昂盎骯|a.:某牟眸繆謀|a/:夢孟懵朦檬濛猛甍盟矇艋萌蒙虻蜢錳|a0:屘幔慢曼滿漫瞞縵蔓蠻鏝饅鰻|a8:嗎嘛媽嬤瑪痲碼罵螞蟆馬麻|a9:埋脈買賣邁霾麥|a;:忙杗氓盲芒茫莽蟒|ai:墨寞抹摩摸摹末模歿沫漠磨秣糢膜茉莫蘑謨貊陌驀魔默|aj:募墓姆幕慕拇暮木母沐牡牧畝目睦穆苜|ak:么麼|al:冒卯帽懋毛泖犛瑁矛耄茂茅茆貌貓貿鉚錨髦|ao:妹媒媚寐昧枚梅楣每沒沬湄煤玫眉美莓袂鎂霉魅黴|ap:們悶懣捫燜門|au:冪咪密弭彌敉汨泌瀰瞇祕秘米糜糸羋蜜覓謎謐迷靡麋|au,:咩滅篾蔑|au.:謬|au/:冥名命明暝瞑茗螟酩銘鳴|au0:偭免冕勉娩棉沔湎澠眠綿緬面麵|aul:妙廟描杪渺眇瞄秒緲苗藐邈|aup:岷愍憫抿敏民泯湣皿閔閩|b:日|b.:揉柔肉蹂鞣|b/:仍扔|b0:冉染然燃苒髯|b;:嚷壤攘瓤禳讓|bj:乳儒入嚅如孺汝濡燸茹蠕褥辱|bj/:冗容嶸戎榕榮溶熔絨茸蓉融鎔|bj0:軟阮|bji:偌弱篛若鶸|bjo:瑞睿蕊銳|bjp:潤閏|bk:惹熱|bl:嬈擾橈繞饒|bp:人仁仞任刃壬妊忍稔紉荏衽認軔韌飪|c.:侯候厚后吼喉堠後猴篌逅鱟|c/:亨哼恆桁橫衡|c0:函含喊寒悍憾捍撼旱汗涵漢瀚焊罕翰蚶酣銲韓頷鼾|c8:哈蛤|c9:亥嗨孩害氦海還駭骸|c;:杭沆航|cj:乎互呼唬囫壺弧忽惚戶扈斛楛沍湖滬狐琥瑚瓠糊胡葫虎蝴護鬍鵠|cj/:哄宏弘泓洪烘紅薨虹訌轟閎鬨鴻黌|cj0:喚奐宦寰幻患換桓歡洹渙澴煥環瘓緩豢鍰|cj8:划劃化嘩樺滑猾画畫花華話譁|cj9:坏壞徊懷槐淮踝|cj;:凰幌徨恍惶慌晃湟煌璜皇磺篁簧肓荒蝗謊遑隍韹黃|cji:伙夥惑或活濩火獲禍穫豁貨霍|cjo:匯卉喙回彗彙徽恢悔惠慧揮晦暉會毀灰燬燴穢繪茴蕙虺蛔詼誨諱賄輝迴麾|cjp:婚昏梡混渾琿葷餛魂|ck:何劾合呵和喝壑曷核河涸盍盒禾紇翮荷蚵褐訶賀赫郃闔頜鶴|cl:嗥嚎壕好昊毫浩濠皓耗蒿號蠔豪貉郝鄗鎬顥|co:嘿黑|cp:很恨狠痕|d.:口叩寇扣釦|d/:吭坑鏗阬|d0:侃刊勘坎堪崁戡檻看瞰砍|d8:卡咖喀|d9:凱剴愒愷愾慨揩楷開|d;:亢伉康慷扛抗炕糠|dj:哭堀庫枯窟苦褲酷骷|dj/:倥孔崆恐控硿空|dj0:寬款髖|dj8:垮夸胯誇跨|dj9:儈塊快筷膾|dj;:劻匡壙曠框況狂眶礦筐誑|dji:廓括擴蛞闊|djo:喟夔奎愧揆潰盔睽窺簣葵虧逵餽魁|djp:困坤崑捆昆梱焜琨睏綑錕髡|dk:克刻剋可咳嗑坷客恪柯棵殼渴溘瞌磕科稞窠緙苛蝌課軻顆髁|dl:拷烤犒考銬靠|dp:啃墾懇肯齦|e.:佝勾垢夠媾搆枸構溝狗苟詬購遘鉤雊|e/:哽埂庚更梗羹耕耿賡|e0:坩尷干幹感敢杆柑桿榦橄淦甘疳稈竿肝贛趕|e8:伽呷嘎噶尬|e9:丐垓改概溉蓋該賅鈣|e;:剛岡崗杠槓港綱缸肛釭鋼|ej:估僱古呱咕固姑孤故沽牯瞽穀罟股菰蛄蠱詁谷轂辜鈷錮雇顧骨鴣鼓|ej/:供公共功宮工廾弓恭拱攻汞肱蚣貢躬鞏龔|ej0:倌冠官慣棺灌琯盥管罐莞觀貫關館鰥鸛|ej8:刮卦寡挂掛瓜聒褂颳|ej9:乖怪拐摑枴|ej;:光廣洸獷胱逛|eji:國堝幗果槨猓菓蟈裹過郭鍋|ejo:傀劊匱圭晷桂檜櫃歸珪瑰癸皈規詭貴跪軌閨鬼鮭鱖龜|ejp:棍滾袞輥鯀|ek:個割各咯哥戈擱格歌疙箇胳膈葛鉻閣閤隔革骼鬲鴿|el:告搞杲槁皋稿篙糕縞羔膏誥高|eo:給|ep:亙根艮跟|fm:劬區去取娶屈嶇曲渠璩瞿蛆蛐衢趣趨軀驅麴齲|fm,:卻榷瘸確缺闋闕雀鵲|fm/:瓊穹窮|fm0:佺全券勸圈拳權泉犬畎痊荃蜷詮踡銓|fmp:群裙|fu:七乞企俟其啟器圻奇契妻岐崎悽慼憩戚旗期杞柒棄棋棲槭欺歧氣汽泣淇淒漆琦琪畦砌磧祁祇祈祺綺耆臍萋訖豈起蹊迄錡騎鰭麒齊|fu,:且切妾怯愜挈竊鍥|fu.:丘囚梂毬求泅球秋蚯裘邱酋鞦鰍|fu/:傾卿情慶擎晴檠氫清磬罄蜻請輕青頃|fu0:乾仟倩前千塹嵌愆搴欠歉淺潛牽箝簽籤縴虔謙譴遣遷鈐鉗鉛錢阡韆騫黔|fu8:恰洽|fu;:嗆強戕搶槍檣牆繈羌腔薔鎗鏘|ful:俏僑喬峭巧悄愀憔撬敲樵橇橋瞧竅翹誚譙蹺鍬鞘|fup:侵勤噙寢嶔撳擒欽沁琴禽秦芹親|g:世事仕似使侍勢匙十史嗜噬塒士失奭始室實尸屍屎市師式弒恃拭拾施是時柿氏溼濕獅矢石示筮舐虱蝕蝨螫視試詩誓識豉豕軾逝適釋食飾駛|g.:受售壽守手授收狩獸瘦綬首|g/:剩勝升昇牲生甥盛省笙繩聖聲賸陞|g0:刪善姍山扇擅杉柵汕潸煽珊疝縿繕羶膳舢芟衫訕贍跚閃陝鱔|g8:傻剎廈殺沙煞砂紗莎裟霎鯊|g9:晒曬篩|g;:上傷商尚晌殤裳觴賞|gj:倏叔塾墅孰屬庶恕戍抒數暑曙書朮束梳樞樹橾殊淑漱熟疏署舒菽蔬薯藷蜀術豎贖輸述黍鼠|gj0:拴栓涮閂|gj8:刷耍|gj9:帥摔甩蟀衰|gj;:塽孀爽雙霜|gji:妁朔爍碩說鑠|gjo:水睡稅誰|gjp:吮瞬舜順|gk:奢射懾捨攝歙涉社舌舍蛇設賒赦麝|gl:勺哨少捎梢燒稍紹芍邵韶|gp:什伸呻哂娠嬸審慎沈深滲瀋甚申砷神紳脤腎莘蜃身|h:伺刺慈次此瓷疵磁祠茨詞賜辭雌|h.:湊輳|h/:層曾|h0:參孱慘慚摻殘燦璨蠶餐|h8:擦|h9:彩才採材猜睬綵纔菜蔡裁財踩采|h;:倉傖滄艙蒼藏|hj:促簇粗蹙蹴醋|hj/:匆叢囪從樅淙聰蔥|hj0:爨竄篡|hji:厝嵯挫措搓撮磋蹉銼錯|hjo:催崔悴摧淬璀瘁粹翠脆萃|hjp:吋存寸忖村皴|hk:側冊廁惻測策|hl:嘈操曹槽漕糙草|hp:岑涔|i:哦喔噢|j:五伍侮兀務勿午吳吾唔嗚圬塢嫵寤屋巫悟憮戊捂晤梧武毋汙污烏無物舞蕪蜈誣誤鎢霧騖鵡鼯|j/:嗡甕翁蓊|j0:丸剜婉完宛彎惋挽晚汍灣玩皖碗綰腕萬蜿豌輓頑|j8:哇娃媧挖瓦窪蛙襪|j9:外崴歪|j;:亡妄往忘惘旺望枉汪王網罔輞魍|ji:倭我握撾擭斡沃渥渦窩臥萵蝸齷|jo:位偉偎偽危味唯喂圍圩委威娓尉尾巍帷幃微惟慰未桅洧渭濰為煨猥畏痿維緯胃萎葦蔚薇衛褽諉謂逶違闈韋餵魏鮪|jp:刎吻問塭抆文汶溫玟瘟穩紊紋聞蚊雯|k:俄厄呃噩堊娥婀峨惡愕扼萼蛾訛詻軛遏鄂鍔額顎餓鱷鵝|l:傲凹嗷奧媼懊拗敖澳熬翱聱襖遨鏖鼇|m:予于余俞喻圄圉域堉妤娛嫗宇寓峪嶼庾御愈愉愚慾敔於昱榆欲歟毓浴淤渝漁澦煜燠獄玉瑜瘀瘉癒盂禦禹禺竽籲紆羽聿育腴臾與芋萸虞蝓裕褕覦語諛諭譽豫輿迂逾遇郁隅雨雩預餘馭鬱魚齬|m,:刖岳嶽悅曰月玥籥粵約越躍軏閱|m/:佣俑傭勇壅庸恿慵擁永泳涌湧用甬臃蛹詠踴邕鄘雍|m0:元冤原員園圓垣媛怨愿援沅淵湲源爰猿緣苑袁轅遠院願騵鳶鴛|mp:云允勻孕慍昀暈氳熨筠紜耘芸蘊運醞隕雲韻|n:兕司嗣嘶四姒寺巳廝思撕斯死泗祀私絲耜肆飼駟鷥|n.:叟嗽嗾搜擻艘蒐藪颼餿|n/:僧|n0:三傘散糝|n8:卅撒灑薩颯|n9:塞腮賽鰓|n;:喪嗓桑|nj:俗嗉囌塑夙宿溯甦穌簌粟素肅蘇訴速酥|nj/:宋崧嵩忪悚慫松淞聳訟誦送頌鬆|nj0:痠算蒜酸|nji:唆嗦娑所梭瑣簑索縮蓑鎖|njo:歲燧睢碎祟穗綏誶遂邃隋隧隨雖髓|njp:孫損榫筍蓀飧|nk:嗇澀瑟穡色|nl:嫂掃搔繅騷|np:森|p:嗯恩|q.:剖裒|q/:彭抨捧朋棚澎烹砰硼碰篷膨蓬踫鵬|q0:判叛拚攀槃潘畔盤盼磐蟠蹣|q8:啪帕怕杷爬琶葩趴|q9:俳徘拍排派湃牌|q;:乓彷徬旁滂胖螃龐|qi:叵坡婆泊潑珀破粕迫鄱釙頗魄|qj:仆僕匍噗圃埔扑撲普曝朴樸浦溥濮瀑璞脯莆菩葡蒲譜蹼鋪|ql:刨匏咆庖拋泡炮皰砲袍跑|qo:佩呸培沛珮胚裴賠轡配陪|qp:噴盆|qu:丕仳僻劈匹啤埤媲屁批披枇毗琵疋疲痞癖皮睥紕脾譬辟鈹闢陴霹鼙|qu,:撇瞥|qu/:乒坪娉屏平憑枰瓶萍蘋評|qu0:偏片篇翩胼駢騙|qul:剽嫖漂瓢瞟票縹飄|qup:品姘嬪拼牝聘貧頻顰|rm:侷俱倨具劇句咀局居屨巨懼拒拘掬據桔橘沮炬狙疽矩砠聚舉苣莒菊距跼踞遽鉅鋸鞠颶駒齟|rm,:倔劂厥噱嚼孓崛抉掘攫決爵獗玨絕蕨覺觼訣譎蹶鴃|rm/:炯窘迥|rm0:倦卷娟捐捲涓狷眷絹鐫雋鵑|rmp:俊君均峻浚濬竣菌軍郡鈞駿|ru:乩亟伋冀几劑勣即及吉唧嘰圾基妓姬嫉季寂寄屐岌嵇己幾忌急悸戟戢技擊擠既暨棘楫極機汲洎激濟犄璣畸畿疾瘠磯祭稷稽積箕籍紀級緝績繼羈肌脊芰薊薺藉覬計記譏跡蹟躋輯際集雞霽飢饑驥髻麂|ru,:介借傑劫嗟姐孑屆戒截拮捷接揭杰桀潔界疥皆睫碣竭節結羯芥街解訐詰誡階|ru.:久九咎啾就廄揪救柩灸玖疚究糾臼舅舊赳酒韭鳩|ru/:井京兢境徑憬敬旌景晶涇淨瀞璟痙睛竟競粳精經荊莖菁警逕鏡阱靖靜頸驚鯨|ru0:件健僭儉兼剪劍囝堅奸姦尖建揀撿柬檢殲毽減湔漸澗濺煎監瞼筧箋箭簡緘縑繭肩腱艦艱荐菅薦見諫賤踐鍵鑑鑒間韉餞鹼|ru8:佳假傢價加嘉夾嫁家戛架浹甲痂稼胛茄莢葭袈豭賈迦鉀頰駕|ru;:僵匠姜將彊槳江漿獎疆絳蔣薑講醬降韁|rul:交僥剿叫姣嬌攪教椒澆焦狡皎矯礁窖絞繳腳膠蕉蛟角跤較轎郊酵醮鉸餃驕鮫|rup:今僅儘勁噤巾斤晉津浸燼瑾盡矜禁筋緊縉襟覲觔謹近進金錦饉|s.:耨|s/:能|s0:南喃楠男赧難|s8:吶哪娜拿捺納那鈉|s9:乃奈奶氖耐迺|s;:囊曩|sj:努奴弩怒駑|sj/:儂噥弄濃穠膿農|sj0:暖煖|sji:懦挪糯諾|sk:呢訥|sl:呶惱撓瑙腦蟯鐃鬧|sm:女|sm,:瘧虐|so:內餒|sp:嫩|su:你倪匿妮妳尼怩擬旎暱泥溺睨膩逆霓|su,:囁孽捏涅聶臬躡鎳鑷齧|su.:妞忸扭牛紐鈕|su/:佞凝嚀寧擰檸濘獰苧|su0:唸年廿念拈捻撚攆涊碾輦黏|su;:娘孃釀|sul:嬝尿裊鳥|sup:您|t:侈叱吃呎啻喫嗤墀尺弛恥持敕斥池熾痴癡笞翅蚩褫赤踟遲飭馳魑齒|t.:丑仇儔惆愁抽疇稠籌綢臭裯躊酬醜|t/:丞乘呈城懲成承撐橙澄瞠秤程稱誠逞騁|t0:儳剷嬋巉懺攙毚潺澶產禪纏羼蟬蟾諂讒鏟闡顫饞|t8:叉察岔差插搽查茶詫|t9:儕拆柴豺釵齜|t;:倀倡償唱嘗嚐場娼嫦常廠徜悵敞昌暢氅猖腸萇鯧|tj:儲出初廚怵杵楚楮櫥歜畜矗礎絀芻處褚觸躇鋤除雛黜齣|tj/:充寵崇憧沖舂虫蟲衝|tj0:串傳喘川穿舛船釧|tj9:啜揣踹|tj;:創幢床愴瘡窗闖|tji:戳綽輟齪|tjo:吹垂捶椎槌炊箠錘鎚陲|tjp:唇春淳純脣蠢醇鶉|tk:坼徹扯掣撤澈車|tl:勦吵嘲巢抄晁朝潮炒超鈔|tp:塵宸忱晨櫬沉琛疢瞋縝臣襯諶讖趁辰陳|u:一乙亦以伊佚佾依倚偯儀億刈劓咦咿噫囈圯壹夷奕姨宜屹已帟弈弋彝役怡意憶懿抑揖旖易栘椅毅沂浥溢漪異疑疫痍益睪矣移縊繹義羿翌翳翼肄胰臆藝蜴蟻衣裔訑詣誼譯議貽軼迆迤逸遺邑醫鎰頤飴驛|u,:也冶噎夜掖暍曄曳椰業液爺耶腋葉謁鄴野靨頁|u.:佑侑優又友右囿宥尢尤幼幽悠憂攸有柚油游牖猶猷由疣祐莠誘遊郵酉釉鈾魷黝鼬|u/:嚶塋嬰嬴影應映楹櫻瀛熒營瑛瑩瓔盈硬穎縈纓罌膺英螢蠅贏迎郢鶯鷹鸚|u0:偃儼兗厭咽唁嚥嚴堰奄妍嫣宴岩巖延彥掩晏檐沿淹湮演炎焉焰煙燄燕眼研硯筵簷縯胭腌艷菸衍言諺豔贗郾醃釅閻雁顏饜驗魘鹽鼴|u8:丫亞呀啞壓崖押氬涯牙琊芽蚜衙訝軋雅鴉鴨|u;:仰佯央徉怏恙揚暘楊樣殃氧泱洋漾烊煬瘍癢秧羊鍚陽鞅颺養鴦|ui:唷喲|ul:吆咬堯夭妖姚搖曜杳榣爻瑤窈窯耀肴腰舀藥要謠遙邀鑰餚鷂|up:印吟因垠夤姻寅尹引慇殷氤淫癮胤茵蔭蚓鄞銀陰隱霪音飲|vm:勗卹吁噓墟婿序徐恤戌敘旭栩洫煦絮緒續胥蓄蓿虛訏許酗需須頊鬚|vm,:削學穴薛血雪靴|vm/:兄兇凶匈洶熊胸雄|vm0:喧宣懸旋晅暄渲漩炫玄璿癬眩絢萱諼軒選鉉|vmp:勛勳壎尋巡巽徇循旬殉汛洵潠潯燻荀蕈薰訊訓詢迅遜醺馴|vu:係僖兮吸唏喜嘻夕奚媳嬉希席徙息悉惜戲昔晞晰曦析檄汐洗淅溪潟烯熄熙熹犀犧璽矽禧稀系細繫羲習翕膝蓆蜥蟋襲西譆谿錫隙|vu,:些偕勰協卸寫屑懈挾擷攜斜械楔榭歇泄洩瀉燮紲脅蟹蠍褻諧謝邂邪鞋頡|vu.:休修咻嗅岫朽溴秀繡羞脩袖鏽|vu/:倖刑型姓幸形性悻惺星杏猩硎腥興行邢醒陘|vu0:仙僩先咸啣嫌嫻峴弦憲掀暹涎獻現祆秈絃線縣纖羨腺舷莧蘚蜆賢銑銜閑閒限陷險霰顯餡鮮鹹|vu8:下俠匣嚇夏峽暇柙煆狎狹瑕瞎蝦轄遐霞黠|vu;:享像向嚮巷庠廂想橡湘瓖相祥箱翔襄詳象鄉鑲響項餉饗香|vul:傚哮嘐嘯囂孝宵小崤效曉校梟消淆瀟硝笑篠簫肖蕭詨逍銷霄驍|vup:信心新昕欣芯薪訢辛釁鋅馨|w.:偷投透頭骰|w/:滕疼籐藤謄騰|w0:嘆坍坦壇探攤曇檀歎毯潭灘炭痰癱碳罈袒覃談譚貪|w8:他塌塔她它撻榻牠獺踏蹋遝遢|w9:台太態抬檯汰泰胎臺苔薹跆颱|w;:倘儻唐堂塘帑搪棠淌湯燙瑭糖膛螳趟躺醣鏜|wj:兔凸吐圖土塗屠徒禿突荼菟途酴|wj/:僮同彤慟桐桶潼痛瞳童筒統通銅|wj0:團湍糰|wji:佗唾妥托拓拖柝橢沱脫託跎陀馱駝鴕|wjo:推腿蛻褪退頹|wjp:吞屯臀豚飩|wk:慝特|wl:啕套掏桃檮洮淘滔濤絛萄討逃陶韜饕|wu:剃剔啼嚏屜悌惕提替梯涕緹踢蹄逖銻題體|wu,:帖貼鐵餮|wu/:亭停听婷庭廳廷挺梃汀聽艇蜓霆|wu0:填天忝恬添甜田畋腆舔鈿闐靦|wul:佻挑條眺窕蜩覜跳迢鯈|x.:嘍婁摟樓漏瘺簍螻鏤陋髏|x/:冷愣楞稜|x0:婪嵐懶攔攬斕欄欖濫瀾爛籃籣纜藍蘭襤覽闌|x8:剌啦喇垃拉臘蠟辣邋|x9:來徠瀨癩睞籟萊賴|x;:廊朗榔浪狼琅瑯螂郎|xj:僇嚕廬戮擄櫓滷瀘爐盧碌祿穋臚蘆虜賂路錄鑪陸露顱魯鱸鷺鹵鹿麓|xj/:嚨壟攏朧瓏矓窿籠聾隆隴龍|xj0:亂卵孿巒攣灤鑾鸞|xji:儸囉洛漯犖玀珞籮絡羅落蘿螺裸邏鏍鑼雒駱騾|xjp:侖倫崙掄淪綸論輪|xk:了叻樂肋|xl:佬勞嘮姥撈潦烙牢癆老酪|xm:侶呂屢履律慮旅櫚氯濾率綠縷膂褸鋁閭驢|xm,:掠略|xo:儡勒壘嫘擂淚磊累縲羸耒蕾鐳雷類|xu:例俐俚儷利力勵厲吏哩唳喱壢娌慄戾曆李栗梨欐歷浬溧漓澧瀝犁狸理琍璃痢癘礪礫禮立笠籬粒罹荔莉蒞蜊蠡蠣裡貍邐酈醴里釐鋰鎘隸離靂驪鯉麗黎|xu,:冽列劣咧捩洌烈獵裂鬣|xu.:六劉柳榴流溜瀏琉留瘤硫遛霤餾|xu/:令伶凌另嶺昤櫺泠玲綾羚翎聆苓菱蔆蛉鈴陵零靈領鴒齡|xu0:奩帘廉憐戀斂楝殮漣濂瀲煉簾練聯臉蓮連鍊鏈鐮鰱|xu8:倆|xu;:亮兩晾梁樑涼粱糧良諒輛量魎|xul:僚嘹寥寮廖撩料暸燎療瞭繚聊遼|xup:凜吝懍拎林淋燐琳璘痳磷臨藺賃躪轔遴鄰霖鱗麟|y:咨姊姿子字孜孳恣梓淄滋滓漬玆籽紫緇自茲訾諮貲資輜錙髭|y.:奏揍走鄒鄹陬|y/:增憎繒贈|y0:咱暫瓚簪讚贊鏨|y8:偺匝咋砸紮臢雜|y9:仔再哉在宰栽災載|y;:奘臟臧葬贓髒|yj:俎卒族祖租組詛足鏃阻|yj/:傯宗棕粽綜縱總蹤鬃|yj0:纂鑽|yji:佐作做坐左座昨琢祚|yjo:嘴最罪蕞醉|yjp:尊撙樽遵|yk:仄則嘖擇沢澤笮責|yl:噪早棗澡灶燥皂糟藻蚤譟躁造遭鑿|yo:賊鯽|yp:怎|z.:否缶|z/:丰俸奉封峰楓烽瘋縫蜂諷豐逢鋒風馮鳳|z0:凡反墦帆幡梵樊氾汎泛煩犯番礬範繁繙翻范蕃藩販返釩飯|z8:乏伐法琺發砝筏罰醱閥髮|z;:仿倣坊妨房放方枋紡肪舫芳訪防|zj:付伏伕佛俘俯傅副匐咐夫婦孚孵富幅府弗彿復怫扶拂撫敷斧服氟浮涪父甫福符紱紼縛腐腑腹膚芙芣菔蝠袱複覆訃負賦賻赴趺輔輻釜鈇阜附頫馥駙麩|zo:匪吠啡妃屝廢扉斐沸痱翡肥肺腓芾菲誹費霏非飛|zp:份分吩墳奮忿憤棻氛汾焚粉糞紛芬";
let ZHM=null;const zhMap=()=>{if(!ZHM){ZHM=new Map();for(const g of ZHK.split("|")){const i=g.indexOf(":"),k=g.slice(0,i);for(const c of g.slice(i+1))ZHM.set(c,k)}}return ZHM};
/* 換好的鍵位記下每個字從哪裡開始，比對只能從字的開頭算，免得「小市」vulg 被 ulg 對到 */
const ZHC=new Map();const zhKeys=t=>{t=String(t||"");let r=ZHC.get(t);if(!r){const m=zhMap();let s="";const b=new Set();for(const c of t){b.add(s.length);s+=m.get(c)||c.toLowerCase()}r={s,b};ZHC.set(t,r)}return r};
const zhHit=(it,k)=>{const z=zhKeys([it.title,...(it.series||[])].join(" "));for(let i=z.s.indexOf(k);i>=0;i=z.s.indexOf(k,i+1))if(z.b.has(i))return true;return false};
const qHay=it=>[it.title,it.orig,it.credits,it.note,it.status,it.kind,it.fmt,it.region,isNx(it)?"獨佔 獨播":"",...(it.series||[]),...(it.platforms||[])].join(" ").toLowerCase();
function rows(v){const fs=Q.trim().split(/[\s　]+/).filter(Boolean).map(qTok);
 return sortItems(D.items.filter(it=>v.filters.every(f=>pass(it,f))&&fs.every(f=>f(it))),effSorts(v))}
const QS={no:["status","gal","rb","db"],title:["status","gal","rb","db"],rating:["status","db"],release:["status","gal","rb","db"],status:["gal","rb","db"]},QF={no:1,title:1,rating:-1,release:-1,status:1};const qs=v=>Array.isArray(v.qsort)&&QS[v.qsort[0]]&&QS[v.qsort[0]].includes(v.id)?v.qsort:null;
function effSorts(v){const q=qs(v);return q?[[q[0],q[1]]].concat(v.sorts.filter(x=>x[0]!==q[0])):v.sorts}

/* ---------- 共用視窗 ----------
   每個視窗用 winReg 登記，標題列用 dxHd。關閉的四種方式（✕、Esc 或返回、點背景、往下拉）都走 winOff，結果一樣：
     shut   真的關掉
     dirty  有還沒套用的選取或修改時回傳說明，先問再關。沒有動過就回傳空值，直接關
     busy   正在寫入，不能關
     back   裡面還有上一層時先回上一層，回傳 true
   新視窗不要自己寫關閉的規則 */
const WINS=new Map();
function winReg(m,o){if(!WINS.has(m))m.addEventListener("click",winTap);WINS.set(m,o);if(o.l){m.setAttribute("aria-label",o.l);m.removeAttribute("aria-labelledby")}return m}
const winZ=w=>+getComputedStyle(w).zIndex||0,winTop=()=>[...document.querySelectorAll(".modal.open,#pvm.open")].reduce((a,b)=>!a||winZ(b)>=winZ(a)?b:a,null);
let winAsk=false;
async function winOff(m,all){const w=WINS.get(m);if(!w||winAsk||!m.classList.contains("open")||w.busy&&w.busy())return;if(!all&&w.back&&w.back())return;
 const d=w.dirty&&w.dirty();if(d){winAsk=true;try{if(!await ask(d[0],d[1],"捨棄",true))return}finally{winAsk=false}if(!m.classList.contains("open"))return}w.shut()}
/* 標題列：✕ 在左，✓ 在右。只有要套用變更的視窗才有 ✓；o.back 時左邊是返回，o.r 是右邊的其他按鈕 */
const dxHd=(h,s,ok,o={})=>`<div class="ptop nfh"><button class="nfb" data-dxx title="${o.back?"返回":ok?"取消":"關閉"}" aria-label="${o.back?"返回":ok?"取消":"關閉"}">${ico(o.back?"back":"close")}</button><div class="nfht"><span class="w5"${o.id?` id="${o.id}"`:""}>${tx(h)}</span>${s?`<span class="nfhs" aria-live="polite">${tx(s)}</span>`:""}</div>${ok?`<button class="nfb pri" data-dxok title="${ok}" aria-label="${ok}"${o.off?" disabled":""}>${ico("check")}</button>`:o.r||""}</div>`;
const dxModal=(id,l)=>{const m=document.createElement("div");m.className="modal";m.id=id;m.setAttribute("role","dialog");m.setAttribute("aria-label",l);m.innerHTML='<div class="mbox nfbox"></div>';document.body.appendChild(m);return m};
{/* 在視窗裡按下、拖到外面放開（例如選取文字）不算點背景 */let dn=null;document.addEventListener("pointerdown",e=>{dn=e.target},true);
/* 監聽掛在視窗上，iPhone 點背景才收得到 */var winTap=e=>{const x=e.target,m=e.currentTarget;if(x===m){if(dn===m||!dn)winOff(m,true)}else if(x.closest("[data-dxx]")){e.preventDefault();winOff(m)}};
document.addEventListener("keydown",e=>{if(e.key!=="Escape"||e.isComposing||ALR||POPS.length||winAsk)return;const m=winTop();if(!m||!WINS.has(m))return;e.preventDefault();e.stopImmediatePropagation();winOff(m)},true)}
const winLost=["捨棄還沒套用的變更？","選取和修改的內容不會保留。"],winSlow=J=>Date.now()-J.t0>8000||J.ms>8000,winWait=["捨棄找到的資料？","下次需要重新搜尋。"];

/* 內容重畫後高度變很多時，視窗平順地變高或變矮，不要一格跳過去。重畫前記下 winH，重畫後呼叫 winGrow */
const winH=box=>box.childElementCount&&box.closest(".modal.open")?box.offsetHeight:0;
function winGrow(box,h0,keep){for(const a of box.getAnimations?box.getAnimations():[])if(a.id==="wg")a.cancel();/* keep：打開期間只變高不變矮，✕ 和 ✓ 留在原位 */if(keep){box.style.minHeight="";box._mh=Math.max(box._mh||0,box.offsetHeight);box.style.minHeight=`min(${box._mh}px,100%)`}const h1=box.offsetHeight;if(!h0||noMotion()||!box.animate||Math.abs(h1-h0)<12)return;box.animate([h0,h1].map(h=>({height:h+"px",minHeight:h+"px",overflow:"hidden"})),FOLDE).id="wg"}
/* 重畫視窗內容：捲動位置、左右滑的位置、展開的列（data-row）和焦點都留著 */
function winPut(box,html){const h0=winH(box),sc=box.querySelector(".nfsc"),y=sc?sc.scrollTop:0,xs=[...box.querySelectorAll(".cgs")].map(s=>s.scrollLeft),a=document.activeElement,k=box.contains(a)&&[...a.attributes].find(x=>/^data-/.test(x.name)),sm=box.contains(a)&&a.tagName==="SUMMARY"&&a.closest("[data-row]");
 const op=new Set([...box.querySelectorAll("[data-row] details[open]:not(.fshut)")].map(d=>d.closest("[data-row]").dataset.row));box.innerHTML=html;for(const r of box.querySelectorAll("[data-row]"))if(op.has(r.dataset.row)){const d=r.querySelector("details");if(d)d.open=true}const s2=box.querySelector(".nfsc");if(s2)s2.scrollTop=y;box.querySelectorAll(".cgs").forEach((s,i)=>{s.scrollLeft=xs[i]||0});
 const f=k?box.querySelector(`[${k.name}="${CSS.escape(k.value)}"]`):sm&&box.querySelector(`[data-row="${CSS.escape(sm.dataset.row)}"] summary`);if(f&&!f.disabled)f.focus({preventScroll:true});winGrow(box,h0)}

/* ---------- 共用元件 ----------
   勾選一律是左邊的圓形；按整列就是勾選，只有能展開或打開的列要按圓形。全選在圓形的正上方，兩項以上才出現 */
const ckI=on=>`<span class="pvck">${on?ico("check"):""}</span>`;
const ckB=(at,on,l)=>`<button class="pvck" ${at} role="checkbox" aria-checked="${!!on}" aria-label="${esc(l)}">${on?ico("check"):""}</button>`;
const ckAll=(at,on,n,all)=>`<div class="pkh"><button ${at}>${on?"取消全選":"全選"}</button>${n==null?"":`<small>已選取 ${n} / ${all}</small>`}</div>`;
/* 搜尋途中，全選的位置放進度和停止，搜尋完才換成全選，下面的列不會移動 */
const ckRun=(at,k,i,n,off)=>`<div class="pkh">${pgBar(k,i,n)}<button ${at}${off?" disabled":""}>停止</button></div>`;
/* 視窗裡的搜尋欄：放大鏡、輸入、清除。空白時清除會隱藏 */
const winFind=(at,v,ph,clr)=>`<label class="wsf">${ico("search")}<input type="search" enterkeyhint="search" ${at} value="${esc(v)}" placeholder="${esc(ph)}" aria-label="${esc(ph)}"><button type="button" class="wsx" ${clr} aria-label="清除文字">${$("#qx").innerHTML}</button></label>`;
/* 重畫時留住一個節點（正在輸入的欄位），只換它旁邊的內容，注音選字不會中斷 */
function winKeep(o,n,k,m){while(k!==o){const p=k.parentNode,q=m.parentNode;let b=true;for(const c of[...p.childNodes])if(c!==k)c.remove();for(const c of[...q.childNodes]){if(c===m)b=false;else if(b)p.insertBefore(c,k);else p.appendChild(c)}p.className=q.className;k=p;m=q}}
const ckN=(l,on)=>l.length>1?`已選取 ${l.filter(on).length} / ${l.length}`:"";
const winPic=u=>`<span class="bfi">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:ico("photo")}</span>`,facePic=(n,u,st=stuC(n))=>`<span class="tgf${st}">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:st?RI.stu:RI.person}</span>`;
/* 整列都能勾選的列 */
const ckRow=(at,on,pic,t,sub,tail="")=>`<button class="bfw ckr${on?"":" off"}" ${at} role="checkbox" aria-checked="${!!on}">${ckI(on)}${pic}<span class="bfx"><b>${tx(t)}</b>${sub?`<small>${tx(sub)}</small>`:""}</span>${tail}</button>`;
/* 按圓形勾選、按其他地方展開的列。展開後的內容是 ckSub，可以取消個別項目 */
const ckFold=(row,ck,on,pic,t,sub,body,ask="")=>`<div class="bfw${/class="tgf/.test(pic)?" fa":""}${on?"":" off"}" data-row="${esc(row)}">${ck}<details><summary class="bfs">${pic}<span class="bfx"><b>${tx(t)}</b>${ask?`<small class="bfq">${ico("warn")}<span>請確認${ask===true?"":"："+tx(ask)}</span></small>`:""}<small>${tx(sub)}</small></span>${ico("down")}</summary><div class="bfd">${body}</div></details></div>`;
const ckSub=(at,on,l,v="")=>`<button class="fr fxr${on?"":" off"}" ${at} role="checkbox" aria-checked="${!!on}">${ckI(on)}<span class="fxt">${tx(l)}</span>${v?`<span class="fxv">${tx(v)}</span>`:""}</button>`;
/* 搜尋中的提示：一個視窗只出現一次，放在下方空白處的正中間，標題下面不寫「正在⋯」
   知道進度時標題下面用 winCnt 寫第幾個，t 只寫正在處理的名稱，p 放進度條。清單已經有內容時各列不重複寫 */
const winCnt=(i,n)=>`${Math.min(n,i+1)} / ${n}`;
const winBusy=(t,p="")=>`<div class="wbs"><p role="status">${tx(t)}</p>${p}</div>`;
/* 沒有內容、連線失敗 */
const winNone=(ic,t)=>`<div class="tge">${ic[0]==="<"?ic:ico(ic)}<b>${tx(t)}</b></div>`,winBad=(t,at,l="重試")=>`<div class="tgn"><p>${tx(t)}</p><button ${at}>${l}</button></div>`;
/* views */
const W={id:64,title:300,text:150,select:112,status:116,multi:210,relation:210,date:118,number:84};
let MC=null;try{MC=document.createElement("canvas").getContext("2d")}catch(e){}const MW=new Map();
const twd=(s,f)=>{s=String(s||"");const key=f+"|"+s;if(MW.has(key))return MW.get(key);let w;
 if(MC){MC.font=f;w=MC.measureText(s).width}else{const px=+(f.match(/(\d+)px/)||[0,14])[1];w=[...s].reduce((a,c)=>a+px*(/[\u2e80-\uffef]/.test(c)?1:.6),0)}MW.set(key,w);return w};
const FS='400 14px Inter, "Noto Sans TC", sans-serif',FM='400 14px Inter, "Noto Sans TC", sans-serif',FH='400 11px Inter, "Noto Sans TC", sans-serif';
const FT='500 16px Inter, "Noto Sans TC", sans-serif',FO='400 14px "Source Serif 4", "Noto Serif TC", serif';
const wd=k=>k==="orig"?260:k==="start"||k==="end"?118:W[P(k).t];
function vTable(v,arr){
 const cols=v.props.filter(k=>P(k)),allSel=arr.length&&arr.every(i=>SEL.has(i.id));
 const cl=k=>(k==="title"?"tt":"")+(stk&&pin.includes(k)?" stk"+(k===pin[pin.length-1]?" pend":""):"")+(k==="rating"?" ctr":P(k).t==="number"?" num":"")+(k===af?" aft":"");
 /* 每一欄依內容最長的那一筆決定寬度：名稱、原文名稱、選項、日期都保證一行放得下 */
 const head=k=>twd(pn(k),FH)+30,TW={};
 for(const k of cols){const ty=P(k).t;let w;
  if(k==="title")w=Math.max(160,...arr.map(i=>twd(i.title||t("untitled"),FT)+(i.demo?44:0)))+24;
  else if(k==="orig")w=Math.max(150,...arr.map(i=>twd(i.orig||"",FO)))+20;
  else if(ty==="select"||ty==="status")w=Math.max(0,...arr.map(i=>i[k]?twd((i[k]),FS)+(ty==="status"?16:13):0),twd(t("required"),FS))+18;
  else if(ty==="relation")w=Math.min(380,Math.max(wd(k),...arr.map(i=>(i[k]||[]).reduce((a,x)=>a+twd(x,FS)+34,8))));
  else if(ty==="multi")w=(k==="platforms"&&arr.some(isNx)?24:0)+Math.max(wd(k),...arr.map(i=>Math.max(0,...(i[k]||[]).map(x=>twd((x),FS)+13))+18));
  else if(ty==="date")w=Math.max(0,...arr.map(i=>i[k]?twd(ddisp(i[k]),FM):0))+20;
  else w=wd(k);
  TW[k]=Math.ceil(Math.max(w,head(k),ty==="number"?56:0))}
 {const av=innerWidth-(parseFloat(getComputedStyle(document.body).paddingLeft)||0);if(TW.title>av*.45)TW.title=Math.round(av*.45)}if(TW.no)TW.no+=12;TW[cols[cols.length-1]]+=24;const ti=cols.indexOf("title"),pin=ti>=0&&ti<=1?cols.slice(0,ti+1):[],stk=pin.length&&pin.reduce((a,k)=>a+TW[k],0)<=innerWidth*.5;
 const af=ti>=0?cols[ti+1]:null;if(af)TW[af]+=24;
 const cw=k=>TW[k],st=k=>`style="min-width:${cw(k)}px;max-width:${cw(k)}px"`;
 /* 編號欄不標箭頭，用排序按鈕看 */const sm=k=>{const i=k==="no"?-1:v.sorts.findIndex(s=>s[0]===k);return i<0?"":` <span class="m">${ico(v.sorts[i][1]>0?"up":"dn")}${v.sorts.length>1?i+1:""}</span>`};
 const th=cols.map(k=>`<th data-col="${k}" class="${cl(k)}" ${st(k)}>${tx(pn(k))}${sm(k)}</th>`).join("");
 const body=arr.map(it=>{ORD.push(it.id);const s=SEL.has(it.id),u=unfinished(it);
  return `<tr data-id="${esc(it.id)}" class="${s?"selr":""}${it.id===peekId?" pk":""}${u?" warn":""}">${cols.map(k=>`<td data-k="${k}" class="${cl(k)}${u&&missing(it).includes(k)?" wcell":""}" ${st(k)}><div class="cv${k==="title"?" t w5":""}">${P(k).t==="relation"?relSort(it[k]).map(n=>`<button class="relb" data-jump="${esc(n)}" title="${esc(t("goIP"))}">${roIcon(n)}<span>${tx(n)}</span></button>`).join(""):k==="platforms"?nxIn(it,show(it,k),"</span></span>"):k==="title"?`<span class="tlk">${show(it,k)}</span>`:show(it,k)}${k==="title"&&it.demo?` <span class="meta">${tx(t("sample"))}</span>`:""}</div></td>`).join("")}</tr>`}).join("");
 return `<div class="thf"><table class="tbl"><thead><tr>${th}</tr></thead></table></div><div class="tw"><table class="tbl"><thead class="ghost"><tr>${th.replace(/data-col=/g,"data-gcol=")}</tr></thead><tbody>${body}</tbody></table></div>`}
/* Status：跟上面「觀看狀態」共用同一組六欄，那排就是欄頭；長欄先收起來 */
const SLIM=10;
function scard(it){const fx=(KX.includes(it.kind)?`<span class="tg tgq"><span>${tx(it.kind)}</span></span>`:"")+(it.fmt&&it.fmt!=="TVアニメ"?tag("fmt",it.fmt):""),px=it.pos&&it.pos!=="本番"?tag("pos",it.pos):"";
 const act=it.status==="進行中"||it.status==="暫停",prog=act?`<div class="scp">${it.eps>0&&it.ep>0?`<span class="scbar"><i style="width:${Math.min(100,Math.round((it.ep||0)/it.eps*100))}%"></i></span>`:`<span style="flex:1"></span>`}${it.ep>0?`<span class="m">${it.ep}${it.eps?"/"+it.eps:""}</span>`:""}${!(it.eps>0&&it.ep>=it.eps)?`<span class="scplus" data-plus="${esc(it.id)}" role="button" tabindex="0" title="加一集" aria-label="加一集">${ico(epIco(it))}</span>`:""}</div>`:"";
 const cv=cvOf(it);return `<article class="bc sc${cv?"":" no"}${unfinished(it)?" warn":""}" draggable="true" data-id="${esc(it.id)}">${cv?`<img class="sci" src="${esc(cv)}" alt="" loading="lazy" draggable="false">`:""}
 <div class="scr">${mk(it.status,it.kind)}<span class="t w5">${wmark(it)}${show(it,"title")}</span>${it.rating!=null?`<span class="m">${(+it.rating).toFixed(1)}</span>`:""}</div>
 ${it.orig?`<div class="sco sf">${txo(it.orig)}</div>`:""}${fx||px?`<div class="scx">${fx}${px}</div>`:""}${prog}</article>`}
/* Status 左側：今年每月看完、接下來會播、最近看完 */
function rail(v){const kf=v.filters.find(f=>f.k==="kind"),pool=D.items.filter(i=>!kf||!kf.v.length||kf.v.includes(i.kind||"")),now=new Date(),Y=now.getFullYear(),M=now.getMonth()+1;
 const mc=Array(12).fill(0);rwEach(pool).forEach(i=>{const d=i.status==="已完成"&&dparts(i.end);if(d&&+d.y===Y&&d.m)mc[d.m-1]++});const mx=Math.max(1,...mc);
 const spark=`<button class="rls" data-rstats="${Y}" title="${esc(t("stOpen"))}"><span class="meta rlh">${tx(t("rlMonth"))}${ico("next")}</span><span class="rlb">${mc.map((n,k)=>`<i class="${k+1===M?"c":""}${k+1>M?" f":""}" style="height:${n?Math.max(8,Math.round(n/mx*100)):0}%" title="${esc(t("rlTip",k+1,n))}"></i>`).join("")}</span><span class="rla meta"><span>1</span><span>12</span></span></button>`;
 const today=Y*10000+M*100+now.getDate(),key=d=>+d.y*10000+(d.m||0)*100+(d.d||0);
 const cd=d=>{if(!d.m)return t("rlYear",d.y);const mo=(+d.y-Y)*12+(d.m-M);if(d.d){const days=Math.round((new Date(+d.y,d.m-1,d.d)-new Date(Y,M-1,now.getDate()))/864e5);if(days<=31)return t("rlDays",days)}return mo<=0?t("rlThis"):t("rlMonths",mo)};
 /* 只有年份或月份的，排在同一年、同一月有日期的後面 */
 const kn=d=>+d.y*10000+(d.m||12)*100+(d.d||99);
 const up=pool.filter(i=>i.status==="製作中"||i.status==="未開始").map(i=>({i,d:dparts(i.release)})).filter(x=>x.d?key(x.d)>today||(+x.d.y===Y&&(!x.d.m||(x.d.m===M&&!x.d.d))):x.i.status==="製作中")
  .sort((a,b)=>(a.d?kn(a.d):9e9)-(b.d?kn(b.d):9e9)).slice(0,6);
 const rc=pool.filter(i=>i.status==="已完成"&&dparts(i.end)).sort((a,b)=>String(b.end).localeCompare(String(a.end))).slice(0,5);
 const dl=d=>d.d?`${d.m}/${d.d}`:d.m?t("rlMon",p2(d.m)):d.y;
 const row=(id,a,b,cls)=>`<button class="rlr${cls||""}" data-id="${esc(id)}"><span class="rn">${a}</span><span class="m rd">${b}</span></button>`;
 return spark+(up.length?`<div class="rlsec"><p class="meta rlh">${tx(t("rlNext"))}</p>${up.map(x=>row(x.i.id,tx(x.i.title||t("untitled")),tx(x.d?cd(x.d):t("rlTbd")))).join("")}</div>`:"")
  +(rc.length?`<div class="rlsec"><p class="meta rlh">${tx(t("rlRecent"))}</p>${rc.map(i=>row(i.id,tx(dl(dparts(i.end))),tx(i.title||t("untitled"))," rv")).join("")}</div>`:"")}
function vStatus(v,arr){const gs=P("status").o.map(o=>o[0]),sf=v.filters.find(f=>f.k==="status"),one=sf&&sf.v.length===1,ex=v.expanded||{};
 const cols=gs.map(g=>{let c=arr.filter(i=>i.status===g);
  if(!qs(v)&&g==="已完成")c=c.slice().sort((a,b)=>String(b.end||"").localeCompare(String(a.end||""))||String(a.title).localeCompare(String(b.title)));
  const all=one||ex[g]||c.length<=SLIM+2,sh=all?c:c.slice(0,SLIM);sh.forEach(i=>ORD.push(i.id));
  const more=c.length>SLIM+2&&!one?`<button class="smore meta" data-smore="${esc(g)}">${tx(ex[g]?t("sLess"):t("sMore",c.length-SLIM))}</button>`:"";
  return `<div class="dz scol" data-g="${esc(g)}"><div class="sch">${stag(g)}<span class="m meta">${c.length}</span></div>${sh.map(scard).join("")}${more}</div>`}).join("");
 return `<div class="sbd in g"><aside class="sbl">${rail(v)}</aside><div class="sbc">${cols}</div></div>`}
/* Gallery：書架。平常只露出書脊，點到的那本打開，露出封面和資料 */
function vGallery(v,arr){return arr.map(i=>{ORD.push(i.id);return[i.id,acard(i)]})}
/* 重畫時只換有變的地方，沒變的節點留在原地：封面不會重新載入，高度不會跳動，捲動位置也不會跑掉。
   el._src 是上次畫的原稿，用原稿比對，不看畫面上後來加的樣式 */
const patchEl=(o,n)=>{for(const a of[...o.attributes])if(!n.hasAttribute(a.name))o.removeAttribute(a.name);for(const a of n.attributes)if(o.getAttribute(a.name)!==a.value)o.setAttribute(a.name,a.value);o.replaceChildren(...n.childNodes)};
const swapIn=(o,s,n)=>{const S=[...s.childNodes],N=[...n.childNodes],O=[...o.childNodes];if(S.length!==N.length||O.length!==S.length)return o.replaceChildren(...N.map(x=>x.cloneNode(true)));
 N.forEach((x,i)=>{const p=S[i],e=O[i];if(p.isEqualNode(x))return;const el=x.nodeType===1&&p.nodeType===1&&e.nodeType===1&&x.nodeName===p.nodeName&&e.nodeName===x.nodeName;
  /* 作品卡片留著原本的外框，瀏覽器才記得它的高度 */
  if(el&&x.matches(".ac[data-id]")&&p.dataset.id===x.dataset.id)return patchEl(e,x.cloneNode(true));
  if(el&&p.cloneNode(false).isEqualNode(x.cloneNode(false)))return swapIn(e,p,x);e.replaceWith(x.cloneNode(true))})};
const putHtml=(el,h,key)=>{const tp=document.createElement("template");tp.innerHTML=h;const n=tp.content;if(el._src&&el._key===key&&el.firstChild)swapIn(el,el._src,n);else el.replaceChildren(n.cloneNode(true));el._src=n;el._key=key};
/* 只換有變的卡片；沒變的節點留在原地，封面不會重新載入 */
function paint(out,h){out.querySelectorAll(".over,.drop").forEach(x=>x.classList.remove("over","drop"));
 if(typeof h==="string"){if(out._html!==h||!out.firstChild){const v=V();if(v.type==="table"){out._src=null;out.innerHTML=h}else putHtml(out,h,v.id+"|"+(v.id==="ip"&&IPV||""));out._html=h}return}
 let g=out._html===0?out.querySelector(".agd"):null;if(!g){out._src=null;out.innerHTML='<div class="agd"></div>';out._html=0;g=out.firstChild;g._m=new Map()}
 const m=new Map(),tp=document.createElement("template"),els=h.map(([id,x])=>{const o=g._m.get(id);let r=o;if(!o||o.x!==x){tp.innerHTML=x;const n=tp.content.firstElementChild;if(o){patchEl(o.el,n);r={x,el:o.el}}else r={x,el:n}}m.set(id,r);return r.el});
 g._m=m;els.forEach((e,i)=>{const c=g.children[i];if(c!==e){if(c&&!els.includes(c,i))c.replaceWith(e);else g.insertBefore(e,c||null)}});while(g.children.length>els.length)g.lastChild.remove()}
function acard(it){const cv=cvOf(it),n=it.ep||0,act=it.status==="進行中"||it.status==="暫停",r=it.rating;
 return `<article class="ac${unfinished(it)?" warn":""}" data-id="${esc(it.id)}" tabindex="0" role="button" aria-label="${esc(it.title||t("untitled"))}"><div class="acv k-${colorOf("kind",it.kind)}">${rwBd(it)}${cv?`<img src="${esc(cv)}" alt="" loading="lazy">`:`<span class="act">${txo(it.orig||it.title||"")}</span>`}${act&&it.eps>0&&n>0?`<span class="acp"><i style="width:${Math.min(100,n/it.eps*100).toFixed(0)}%"></i></span>`:""}</div>
 <div class="acn">${wmark(it)}${tx(it.title||t("untitled"))}</div><div class="acm">${stag(it.status,it.kind)}${nxLib(it)}${r!=null?`<span class="r m">${(+r).toFixed(1)}</span>`:""}</div></article>`}
/* 評分的分組，圖表和下面的作品共用。夠寬時每 0.1 分一組，太窄時每 1 分一組（4 是 4.0 到 4.9）。
   很低分的作品不到 5% 時合成一組「未滿」，不讓少數幾部佔掉大半寬度。從哪裡開始看全部作品，切換年份時才不會變 */
let RBW=0;/* 圖表的實際寬度，畫好後由 rbFit 量 */
const r1=r=>Math.round(r*10)/10;
function rbSet(l=[]){const A=D.items.filter(i=>i.rating!=null).map(i=>r1(i.rating)),L=l.filter(i=>i.rating!=null).map(i=>r1(i.rating)),all=A.concat(L);
 let s=0;for(let n=1;n<=3;n++)if(A.filter(r=>r<n).length<=A.length*.05)s=n;
 const low=all.some(r=>r<s),f=[...(low?["<"+s]:[]),...Array.from({length:51-s*10},(_,k)=>(s+k/10).toFixed(1))],
  m=new Map();let mx=0;for(const r of A){const n=(m.get(r)||0)+1;m.set(r,n);mx=Math.max(mx,n)}
 const u=(parseFloat(getComputedStyle(document.documentElement).fontSize)||16)/16,p=RBW/f.length/u,fine=RBW>=390*u&&p>=Math.max(14,1+7*String(mx).length);
 return fine?{fine,every:p>=27,bins:f,bin:r=>r1(r)<s?"<"+s:r1(r).toFixed(1)}:{fine,every:true,bins:[...(all.some(r=>r<1)?["0"]:[]),"1","2","3","4","5"],bin:r=>String(Math.floor(r1(r)))}}
const rbName=(b,B)=>b[0]==="<"?"未滿 "+b.slice(1)+" 分":B.fine||b==="5"?b+" 分":`${b}.0 至 ${b}.9 分`;
/* 評分分布圖。go：可以點選，前往該分數的作品 */
function rbChart(l,go){const B=rbSet(l),c=B.bins.map(b=>[b,l.filter(i=>B.bin(+i.rating)===b).length]),mx=Math.max(1,...c.map(x=>x[1])),T=go?"button":"div";
 return`<div class="stc str${B.fine?" fine":""}" data-rbw style="grid-template-columns:${B.fine&&c[0][0][0]==="<"?`minmax(0,1.5fr) repeat(${c.length-1},minmax(0,1fr))`:`repeat(${c.length},minmax(0,1fr))`}">${c.map(([b,n])=>{const h=(n/mx*100).toFixed(1),tick=B.every||b[0]==="<"||/[05]$/.test(b),nm=rbName(b,B);
  return`<${T} class="stcc${go?" stbn":""}"${go?` data-rbin="${esc(b)}" aria-label="${esc(nm+"，"+n+" 部")}"${n?"":" disabled"}`:""}${tick||!n?"":` data-tip="${esc(nm)}"`}><span class="m stcn" style="bottom:${h}%">${n||""}</span><i style="height:${h}%${n?";min-height:3px":""}"></i><span class="meta m">${tick?esc(b):""}</span></${T}>`}).join("")}</div>`}
/* 寬度變了、分組也跟著變時才重畫 */
const rbSig=()=>{const B=rbSet();return B.fine+"|"+B.every};
function rbFit(){const c=document.querySelector("#statsp [data-rbw]");if(!c||!c.clientWidth||c.clientWidth===RBW)return false;const a=rbSig();RBW=c.clientWidth;return a!==rbSig()}
function vRGal(v,arr){const B=rbSet(arr);return[...[...B.bins].reverse(),"none"].map(b=>{const g=arr.filter(i=>(i.rating==null?"none":B.bin(+i.rating))===b);if(!g.length)return "";const key="rg:"+b,col=!!(v.collapsed||{})[key];
 /* 每組的開頭：左邊是分數，旁邊寫範圍和部數，右邊是收起／展開 */
 const big=b==="none"?"—":b[0]==="<"?"未滿 "+b.slice(1):b,rng=!B.fine&&b!=="none"&&b!=="5"?rbName(b,B)+" · ":"";
 return `<section class="rgs" data-rgs="${esc(b)}"><button class="lane rl" data-lane="${esc(key)}" aria-expanded="${!col}"><span class="rn">${esc(big)}</span><span class="rlm">${b==="none"?`<b>${tx(t("noRating"))}</b>`:""}<span>${tx(rng+t("rgCount",g.length).replace(/<[^>]*>/g,""))}</span></span><span class="rtg">${tx(col?t("rgOpen"):t("rgClose"))}<span class="rch${col?"":" up"}">${ico("down")}</span></span></button>${col?"":`<div class="agd">${g.map(i=>{ORD.push(i.id);return acard(i)}).join("")}</div>`}</section>`}).join("")}

/* covers: kept in this browser's IndexedDB, keyed by entry id */
const CV=new Map();let idb=null;
/* 封面的網址讀不到時當作沒有封面，不留破圖；恢復連線後再試一次 */
const CVX=new Set();CV.get=k=>{const v=Map.prototype.get.call(CV,k);return CVX.has(v)?undefined:v};
/* 正在作品頁裡輸入或按按鈕時先不重畫 */
const inPeek=()=>{const a=document.activeElement;return a!==peek&&peek.contains(a)},cvxRe=()=>{clearTimeout(cvxRe.t);cvxRe.t=setTimeout(()=>{render();if(peekId&&!inPeek())renderPeek()},120)};
addEventListener("error",e=>{const m=e.target;if(!m||m.tagName!=="IMG"||m.onerror)return;const u=m.getAttribute("src");m.style.visibility="hidden";if(!CVX.has(u)&&[...CV.values()].includes(u)){CVX.add(u);cvxRe()}},true);
addEventListener("online",()=>{if(CVX.size){CVX.clear();cvxRe()}});
function idbOpen(){return new Promise(res=>{try{const r=indexedDB.open("kanei-covers",1);r.onupgradeneeded=()=>r.result.createObjectStore("c");r.onsuccess=()=>res(r.result);r.onerror=()=>res(null)}catch(e){res(null)}})}
async function loadCovers(){idb=await idbOpen();if(!idb)return;try{const q=idb.transaction("c").objectStore("c").openCursor();
 let n=0;q.onsuccess=()=>{const c=q.result;if(c){if(!CV.has(c.key))n++,CV.set(c.key,typeof c.value==="string"?c.value:URL.createObjectURL(c.value));c.continue()}else if(n){render();if(peekId)renderPeek()}}}catch(e){}}
async function shrink(file){try{const bm=await createImageBitmap(file),sc=Math.min(1,640/bm.width),cv=document.createElement("canvas");cv.width=Math.round(bm.width*sc);cv.height=Math.round(bm.height*sc);
 cv.getContext("2d").drawImage(bm,0,0,cv.width,cv.height);return await new Promise(r=>cv.toBlob(b=>r(b),"image/jpeg",.85))}catch(e){return file&&file.type&&file.type.startsWith("image/")?file:null}}
async function setCover(id,file){const b=await shrink(file);if(!b)return toast(t("coverFail"));
 try{if(idb)idb.transaction("c","readwrite").objectStore("c").put(b,id)}catch(e){}
 const o=CV.get(id);if(o)URL.revokeObjectURL(o);CV.set(id,URL.createObjectURL(b));render();if(peekId===id)renderPeek();toast(t("coverSaved"))}
/* 海報資料夾：選自己電腦裡的資料夾，照檔名開頭的編號對進作品。170.jpg、170 揭密日.jpg 都對到 170。
   資料夾的圖優先，蓋過自動抓的封面；上次從資料夾放的、這次資料夾裡沒有了，就拿掉，之後按找封面可以補回自動抓的 */
/* 海報匯入視窗：先說檔名規則，再選資料夾或選圖片；也可以把資料夾或圖片直接拖進視窗 */
const pfm=$("#pfm");
function pfOpen(){pfm.querySelector(".pfbox").innerHTML=dxHd(t("pfMenu"))+`<div class="nfsc pfd" data-pfdrop><p>${tx(t("pfRule"))}</p>
 <table class="pft"><tr><td><code>170.jpg</code></td><td>${tx(t("pfEx1"))}</td></tr><tr><td><code>170 揭密日.jpg</code></td><td>${tx(t("pfEx2"))}</td></tr></table>
 <p class="meta">${tx(t("pfNote"))}</p>
 <div class="pfb"><button class="qabt" data-pfdir>${tx(t("pfDir"))}</button><button class="qabt" data-pffile>${tx(t("pfFile"))}</button><span class="meta">${tx(t("pfDrag"))}</span></div></div>`;
 pfm.classList.add("open")}
function pfClose(){pfm.classList.remove("open")}
winReg(pfm,{l:t("pfMenu"),shut:pfClose});
function pfPick(dir){const i=document.createElement("input");i.type="file";i.multiple=true;if(dir){i.webkitdirectory=true;i.setAttribute("webkitdirectory","");i.setAttribute("directory","")}else i.accept="image/*,.svg";
 i.style.display="none";document.body.appendChild(i);
 i.addEventListener("change",()=>{const fs=[...(i.files||[])];i.remove();if(fs.length){pfClose();pfLoad(fs,dir)}});i.click()}
/* 拖進來的：有資料夾就整個讀進來（含子資料夾），當成選了整個資料夾；只有圖片就只加這幾張 */
async function pfDropFiles(dt){const items=[...(dt.items||[])],ents=items.map(x=>x.webkitGetAsEntry&&x.webkitGetAsEntry()).filter(Boolean);
 if(!ents.length)return{fs:[...(dt.files||[])],dir:false};const fs=[];let dir=false;
 const walk=async e=>{if(e.isFile){await new Promise(r=>e.file(f=>{fs.push(f);r()},()=>r()))}else if(e.isDirectory){dir=true;const rd=e.createReader();let batch;do{batch=await new Promise(r=>rd.readEntries(r,()=>r([])));for(const c of batch)await walk(c)}while(batch.length)}};
 for(const e of ents)await walk(e);return{fs,dir}}
pfm.addEventListener("click",e=>{const x=e.target;if(x.closest("[data-pfdir]"))return pfPick(true);if(x.closest("[data-pffile]"))return pfPick(false)});
pfm.addEventListener("dragover",e=>{e.preventDefault();const d=pfm.querySelector("[data-pfdrop]");if(d)d.classList.add("on")});
pfm.addEventListener("dragleave",e=>{if(e.target===pfm||!pfm.contains(e.relatedTarget)){const d=pfm.querySelector("[data-pfdrop]");if(d)d.classList.remove("on")}});
pfm.addEventListener("drop",async e=>{e.preventDefault();const{fs,dir}=await pfDropFiles(e.dataTransfer);if(fs.length){pfClose();pfLoad(fs,dir)}});
/* full：選的是整個資料夾，上次從資料夾放、這次沒有的封面拿掉；只選幾張圖時只加這幾張，別的不動。先列出來確認（96e） */
async function pfLoad(fs,full){const old=D.posters||{},byNo=new Map(D.items.map(i=>[+i.no,i])),seen=new Set(),bad=[],same=[],l=[];
 for(const f of fs){if(!/\.(jpe?g|png|webp|gif|avif|heic|heif|svg)$/i.test(f.name)||f.name.startsWith("."))continue;const base=f.name.replace(/\.[^.]+$/,""),m=base.match(/^\s*0*(\d+)(?!\s*-?\s*\d)/),it=m&&byNo.get(+m[1]);
  if(!it||seen.has(it.id)){bad.push(f.name);continue}seen.add(it.id);const sig=f.name+"|"+f.size+"|"+f.lastModified;if(old[it.id]===sig&&CV.has(it.id)){same.push(f.name);continue}l.push({k:CV.has(it.id)?"c":"n",it,f,sig,on:true})}
 if(full)for(const k of Object.keys(old))if(!seen.has(k)&&CV.has(k)&&find(k))l.push({k:"r",it:find(k),on:false});
 const go=await pcAsk(l,same,bad);if(!go||!go.length)return;const err=[],P1={...old};let put=0,gone=0;if(go.some(w=>w.f))toast(t("pfWait",go.filter(w=>w.f).length));
 for(const w of go){const key=w.it.id;if(!w.f){delCover(key);delete P1[key];gone++;continue}const b=await shrink(w.f);if(!b){err.push(w.f.name);continue}P1[key]=w.sig;
  try{if(idb)idb.transaction("c","readwrite").objectStore("c").put(b,key)}catch(e){}
  const o=CV.get(key);if(o&&String(o).startsWith("blob:"))URL.revokeObjectURL(o);CV.set(key,URL.createObjectURL(b));put++}
 for(const k of Object.keys(P1))if(!CV.has(k))delete P1[k];
 D.posters=P1;save();render();if(peekId)renderPeek();toast(t("pfDone",put,0,gone,[])+(err.length?`。無法讀取：${err.slice(0,3).join("、")}${err.length>3?` 等 ${err.length} 個檔案`:""}`:""))}
function delCover(id,keep){try{if(idb)idb.transaction("c","readwrite").objectStore("c").delete(id)}catch(e){}const o=CV.get(id);if(o&&!keep)URL.revokeObjectURL(o);CV.delete(id)}
const imgOf=dt=>[...(dt&&dt.files||[])].find(f=>f.type.startsWith("image/"));

/* render */
function applyStatic(){document.documentElement.lang="zh-Hant";document.title=t("title");
 document.querySelectorAll("[data-t]").forEach(el=>{el.innerHTML=tx(t(el.dataset.t))});
 $("#q").placeholder=t("qPh");for(const[id,ic,k]of[["bq","search","search"],["bn","plus","new"],["bhelp","help","helpT"]]){const b=$("#"+id);b.innerHTML=ico(ic,t(k));b.title=t(k)}}
/* 排序收在一個選單裡，按鈕上寫目前的排序 */
const SL={no:"加入順序",title:"名稱",rating:"評分",release:"上映日期",status:"狀態"};
const sArr=(k,d)=>(k==="no"?d>0:d<0)?"↓":"↑";
function render(){needR=false;JAO=new Set(D.items.filter(i=>i.region==="日本"&&i.orig).map(i=>String(i.orig)));const v=V(),arr=rows(v);ORD=[];document.body.classList.toggle("vst",v.id==="status"&&STATS==null);if(v.id==="status")document.documentElement.style.setProperty("--tbh",$("#tbar").offsetHeight+"px");{const b=$("#bn"),l=t({ip:"newIP",row:"newRow",work:"newWork"}[fabKind()]);if(b._l!==l){b.innerHTML=ico("plus",l);b.title=l;b._l=l}}
 const cnt=s=>D.items.filter(i=>i.status===s).length,rated=D.items.filter(i=>i.rating!=null),y=new Date().getFullYear(),kinds=kindCount(D.items);
 const avg=rated.length?(rated.reduce((s,i)=>s+i.rating,0)/rated.length).toFixed(2):"—";
 $("#figs").innerHTML=[[`data-stats="${y}"`,"hist",t("stTitle"),rwUniq(rwEach().filter(i=>i.status==="已完成"&&Math.floor(tkey(i.end)/100)===y)).length,STATS!=null&&STATS!=="rate"&&STATS!=="graph"],["data-rate","star",t("rtTitle"),avg,STATS==="rate"],["data-graph","graph","關聯圖","",STATS==="graph"]]
  .map(([d,ic,l,n,on])=>`<button class="figb" ${d} aria-pressed="${on}">${ico(ic)}<span>${tx(l)}</span><b class="m">${n}</b></button>`).join("");
 const sf=v.filters.find(f=>f.k==="status");
 {const st=$("#sts"),sh=P("status").o.map(([s])=>`<button class="sb" data-st="${esc(s)}">${stag(s)}<b class="m">${cnt(s)}</b></button>`).join("");if(st._h!==sh){st._h=sh;st.innerHTML=sh}
  st.querySelectorAll(".sb").forEach(b=>b.setAttribute("aria-pressed",String(STATS==null&&!!(sf&&sf.v.length===1&&sf.v[0]===b.dataset.st))))}
 const now=sortItems(D.items.filter(i=>i.status==="進行中"),[["start",-1]]);
 {const nb=$("#now"),nh=now.length?`<div class="nwt">`+now.map(i=>{const cv=cvOf(i),n=i.ep||0;return `<button class="nw" data-now="${esc(i.id)}">${cv?`<img class="nwbg" src="${esc(cv)}" alt="">`:""}<span class="nwc">${rwBd(i)}${cv?`<img src="${esc(cv)}" alt="">`:tx([...String(i.title||"?")][0])}</span>
  <span class="nwx"><span class="t">${mk(i.status,i.kind)}${tx(i.title||t("untitled"))}</span><span class="s">${nxIn(i,tx([i.platforms.join("、"),i.start?ddisp(i.start)+"開始":""].filter(Boolean).join(" · ")))}</span>
  <span class="nwf"><span class="pg">${n}${i.eps?" / "+i.eps:""} ${epU(i)}${i.eps>0?`<i><b style="width:${Math.min(100,Math.round(n/i.eps*100))}%"></b></i>`:""}</span>${!(i.eps>0&&n>=i.eps)?`<span class="nwp" data-plus="${esc(i.id)}" role="button" tabindex="0" title="${esc(epAct(nextEp(i)||""))}" aria-label="${esc(epAct(nextEp(i)||""))}">${ico(epIco(i))}</span>`:""}</span></span></button>`}).join("")+`</div>`:`<div class="nwe">${tx(t("nowEmpty"))}</div>`;if(nb._h!==nh){nb._h=nh;nb.innerHTML=nh}}
 {const tb=$("#tabs"),th=D.views.filter(x=>x.id!=="rb").sort((a,b)=>(b.id==="gal")-(a.id==="gal")).map(x=>`<button class="tab" data-view="${esc(x.id)}"><span class="tic">${ico("v_"+x.id)}${ico("v_"+x.id+"_f")}</span><span>${tx(vn(x))}</span></button>`).join("")+`<i class="tind" aria-hidden="true"></i>`;
  if(tb._h!==th){tb.innerHTML=th;tb._h=th}tb.querySelectorAll(".tab").forEach(b=>b.setAttribute("aria-pressed",String(STATS==null&&b.dataset.view===v.id)));requestAnimationFrame(tabInd)}
 const un=D.items.filter(unfinished);
 const pills=(un.length?[`<button class="pill wp" data-unf>${wc(t("unfinishedN",un.length))}</button>`]:[])
  .concat([`<button class="pill cmp${sf&&sf.v.length===1?" on":""}" data-stm>${sf&&sf.v.length===1?stag(sf.v[0]):tx("狀態")}${ico("down")}</button>`])
  .concat(v.id==="ip"?CATS.filter(([ty])=>ty!=="un"&&ty!=="drv"||v.iptype===ty||P("series").o.some(o=>roCats(o[0]).includes(ty)&&ipOf(o[0]).length)).map(([ty,l])=>`<button class="pill${v.iptype===ty?" on":""}" data-iptf="${ty}" aria-pressed="${v.iptype===ty}">${tx(l)}</button>`):(()=>{const kf=v.filters.find(f=>f.k==="kind"),cur=kf&&kf.v.length===1?kf.v[0]:"";
   /* 還沒有作品的類別不列出來；排序和類別中間加一條區隔線 */
   const ks=P("kind").o.filter(([k])=>k===cur||D.items.some(i=>i.kind===k)).map(([k])=>`<button class="pill${cur===k?" on":""}" data-kind="${esc(k)}" aria-pressed="${cur===k}"><i class="sq k-${colorOf("kind",k)}"></i>${tx((k))}</button>`);
   return ks})());
 $("#pills").innerHTML=pills.join("")+sortBtn(v);$("#pills").hidden=false;
 const empty=!arr.length&&(v.type!=="board"||!D.items.length);
 /* 重畫總表時保留橫向捲動位置，改完一格不會跳回最左邊；換分頁才從頭 */
 const out0=$("#out"),tw0=out0.querySelector(".tw"),keepX=tw0&&out0._v===v.id?tw0.scrollLeft:0;out0._v=v.id;
 paint($("#out"),!D.items.length?`<div class="empty ob"><h2>沒有作品</h2><p>加入的作品會顯示在這裡。</p><div><button class="lb pri" data-obn>加入作品</button><button class="lb" data-obi>匯入備份⋯</button></div></div>`:empty?`<div class="empty">${tx(t("noMatch"))}${v.filters.length||Q?` <button class="rel" data-clearf>${tx(t("clearFQ"))}</button>`:""}</div>`
  :v.type==="table"?vTable(v,arr):v.id==="status"?vStatus(v,arr):v.type==="gallery"?vGallery(v,arr):v.type==="rgallery"?vRGal(v,arr):vSeries(v,arr));
 renderBulk();if(v.type==="table"){const tw=$("#out .tw");if(tw&&keepX)tw.scrollLeft=keepX;layoutTable()}if(STATS!=null)drawStats()}
function layoutTable(){const f=$("#out .thf"),tw=$("#out .tw");if(!f||!tw)return;
 document.documentElement.style.setProperty("--tbh",$("#tbar").offsetHeight+"px");
 const ft=f.querySelector("table"),bt=tw.querySelector("table");ft.style.width=bt.offsetWidth+"px";
 const hs=[...bt.tHead.rows[0].cells],fs=[...ft.tHead.rows[0].cells];hs.forEach((c,i)=>{if(fs[i])fs[i].style.width=fs[i].style.minWidth=fs[i].style.maxWidth=c.offsetWidth+"px"});
 const pins=[...ft.querySelectorAll("th.stk")];for(const h of pins){const k=h.dataset.col,L=hs[fs.indexOf(h)].offsetLeft+"px";h.style.left=L;
  tw.querySelectorAll(`td.stk[data-k="${k}"]`).forEach(c=>c.style.left=L)}
 f.scrollLeft=tw.scrollLeft;tw.onscroll=()=>{f.scrollLeft=tw.scrollLeft}}
function flush(){if(!needR)return;render();if(peekId&&!inPeek())renderPeek()}
const later=()=>{clearTimeout(rt);rt=setTimeout(()=>{render();if(peekId)refreshWarn()},250)};
function commitR(reason){if(reason==="outside"){needR=true;setTimeout(flush,450)}else{render();if(peekId)renderPeek()}}

/* popovers */
const POPS=[];
function mkPop(html,w){const el=document.createElement("div");el.className="pop";if(w)el.style.width=Math.min(w,innerWidth-16)+"px";el.innerHTML=html;el.style.zIndex=40+POPS.length;document.body.appendChild(el);POPS.push(el);return el}
function place(el,r,over,a){if(a)el._anchor=a;const w=el.offsetWidth,h=el.offsetHeight;let x=r.left,y=over?r.top:r.bottom+2;
 x=Math.max(8,Math.min(x,innerWidth-w-8));
 /* 下面放不下就放上面；上下都放不下，就整個放進視窗裡，蓋住一點也沒關係 */
 if(y+h>innerHeight-8)y=over||r.top-h-2<8?Math.max(8,innerHeight-h-8):r.top-h-2;el.style.left=x+"px";el.style.top=y+"px";const ax=r.left+r.width/2-x,ay=y>=r.bottom-4?0:y+h<=r.top+4?h:Math.max(0,Math.min(h,r.top+r.height/2-y));el.style.transformOrigin=`${Math.max(0,Math.min(w,ax))}px ${ay}px`}
function closeAbove(el){while(POPS.length&&POPS[POPS.length-1]!==el){const p=POPS.pop(),f=p._close;p._close=null;f&&f("outside");p.remove()}}
function closePops(reason="outside"){while(POPS.length){const p=POPS.pop(),f=p._close;p._close=null;f&&f(reason);p.classList.add("out");setTimeout(()=>p.remove(),190)}}
let SUP=null;
document.addEventListener("mousedown",e=>{if(!POPS.length)return;let i=POPS.length-1;while(i>=0&&!POPS[i].contains(e.target))i--;
 if(i<0){const hit=POPS.find(p=>p._anchor&&p._anchor.isConnected&&p._anchor.contains(e.target));SUP=hit?{a:hit._anchor,t:Date.now()}:null;closePops("outside")}else closeAbove(POPS[i])},true);
document.addEventListener("click",e=>{if(SUP&&Date.now()-SUP.t<1000&&SUP.a.contains(e.target)){e.stopPropagation();e.preventDefault()}SUP=null},true);
document.addEventListener("mouseup",()=>{if(needR)setTimeout(flush,0)});
function menu(anchor,items,w=200){const mics=items.some(i=>i[3]||i[2]==="sel"),el=mkPop(items.map(([a,l,cls,ic,tr])=>a==="-"?`<div class="pkg meta">${tx(l)}</div>`:`<button class="mi ${cls||""}" data-a="${a}">${mics?`<span class="mic">${ic?(ic[0]==="<"?ic:ico(ic)):cls==="sel"?ico("check"):""}</span>`:""}<span>${tx(l)}</span>${tr?`<span class="mtr">${tr}</span>`:""}</button>`).join(""),w);place(el,anchor.getBoundingClientRect(),false,anchor);
 return new Promise(res=>{el.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(b){closePops();res(b.dataset.a)}})})}

function openTextEd(anchor,it,k,isNew){const p=P(k),r=anchor.getBoundingClientRect(),cur=it[k];
 const inner=p.t==="date"?`<input type="date" value="${esc(cur||"")}">`:p.t==="number"?`<input type="number" min="0" step="${p.d?0.1:1}" ${p.max?`max="${p.max}"`:""} inputmode="decimal" value="${cur??""}">`:`<textarea rows="1" class="${k==="orig"?"sf":""}">${esc(cur||"")}</textarea>`;
 const rs=k==="rating";
 const el=mkPop(`<div class="te${rs?" ter":""}">${inner}${rs?`<span class="hrst"><button type="button" class="hrsb" data-tst="1" aria-label="評分加 0.1">${ico("plus")}</button><button type="button" class="hrsb" data-tst="-1" aria-label="評分減 0.1">${ico("minus")}</button></span>`:""}</div>`,Math.max(r.width,260));place(el,r,true,anchor);
 const inp=el.querySelector("input,textarea");inp.focus();if(inp.select)inp.select();
 /* 總表的評分也有 + −：一次 0.1，空的從 4.0 開始，按完游標留在輸入欄，Enter 或點外面存 */
 if(rs){el.addEventListener("mousedown",e=>{if(e.target.closest("[data-tst]"))e.preventDefault()});
  el.addEventListener("click",e=>{const b=e.target.closest("[data-tst]");if(!b)return;const v=inp.value===""?null:+inp.value;inp.value=(v==null||isNaN(v)?4:Math.max(0,Math.min(5,Math.round((v+(+b.dataset.tst)*0.1)*10)/10))).toFixed(1);inp.focus()})}
 el._close=reason=>{let v=inp.value;
  if(reason!=="cancel"){
   if(p.t==="number"){v=v===""?null:+v;if(v!=null){if(isNaN(v))v=cur;else v=p.max?Math.max(0,Math.min(p.max,Math.round(v*10)/10)):Math.max(0,Math.round(v))}}
   else v=v.replace(/\n/g," ").trim();
   if(v!==(cur??(p.t==="number"?null:""))){snap();it[k]=v;if(k==="eps")autoFmt(it,true);autoEp(it,k);save()}}
  if(isNew&&purgeBlank()){toast(t("discarded"));render();return}
  commitR(reason)};
 inp.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();closePops("enter")}})}

function openDateEd(anchor,it,k){const el=mkPop("",340);el.classList.add("popfull");let v=it[k]||"";
 datePad(el,k,v,{change:x=>{v=x},done:()=>closePops("enter")});place(el,anchor.getBoundingClientRect(),false,anchor);
 /* 日期面板整個顯示，不在裡面捲動；加一部分或跳出詢問變高時，重新擺位置 */
 if(window.ResizeObserver){let h0=el.offsetHeight;const ro=new ResizeObserver(()=>{if(!el.isConnected)return ro.disconnect();if(el.offsetHeight!==h0){h0=el.offsetHeight;place(el,anchor.getBoundingClientRect(),false)}});ro.observe(el)}
 el._close=reason=>{if(reason==="cancel")return;if(v===(it[k]||""))return;snap();it[k]=v;save();commitR(reason)}}
/* 名稱排序：英文和數字先，照 A 到 Z；中文接著，照筆畫；日文假名最後 */
function nameRk(n){const c=String(n||"").trim()[0]||"";return /[A-Za-z0-9]/.test(c)?0:/[\u3400-\u9fff]/.test(c)?1:/[\u3040-\u30ff]/.test(c)?2:3}
function nameCmp(a,b){return nameRk(a)-nameRk(b)||String(a).localeCompare(String(b),"zh-Hant",{sensitivity:"base",numeric:true})}
/* IP list 的選項照名稱 A 到 Z 排，跟系列頁一樣；其他欄位照原本的順序 */
const optOrd=k=>k==="series"?[...P(k).o].map(o=>[o,CATS.findIndex(c=>c[0]===roCats(o[0])[0])]).sort((a,b)=>a[1]-b[1]||nameCmp(a[0][0],b[0][0])).map(x=>x[0]):P(k).o;
/* 分組標題：觀看狀態照待辦、進行中、完成；IP list 照作品、人物 */
const optGrp=(k,o)=>P(k).t==="status"?o[2]:k==="series"?CATS.find(c=>c[0]===roCats(o[0])[0])[1]:null;
function openPicker(anchor,its,k){const p=P(k),it=its[0],multi=p.t==="multi"||p.t==="relation",canNew=p.t!=="status";
 const el=mkPop(`<div class="pkt"></div><input class="pki" aria-label="${esc(t("pickPhS"))}" placeholder="${esc(canNew?t("pickPh"):t("pickPhS"))}"><div class="ol"></div>`,P(k).t==="relation"?340:multi?280:230);
 const inp=el.querySelector(".pki"),ol=el.querySelector(".ol"),top=el.querySelector(".pkt");
 const cur=()=>multi?(k==="series"?relSort(it[k]):it[k]||[]).filter(x=>its.every(i=>(i[k]||[]).includes(x))):(it[k]&&its.every(i=>i[k]===it[k])?[it[k]]:[]);
 const draw=()=>{const q=inp.value.trim(),ql=q.toLowerCase();
  top.innerHTML=cur().map(o=>`<span class="pkc">${optDisp(k,o)}<button class="x" data-rm="${esc(o)}" aria-label="${esc(t("remove"))}">${ico("close")}</button></span>`).join("");top.hidden=!cur().length;
  let h="",lg=null;
  for(const o of optOrd(k)){const n=o[0];if(ql&&!n.toLowerCase().includes(ql)&&!(n).toLowerCase().includes(ql))continue;
   {const gk=optGrp(k,o);if(gk&&gk!==lg){lg=gk;h+=`<div class="pkg meta">${tx(lg)}</div>`}}
   h+=`<div class="op${cur().includes(n)?" sel":""}" data-v="${esc(n)}" aria-selected="${cur().includes(n)}">${optDisp(k,n)}<span class="opr">${canNew?`<button class="oe" data-oe="${esc(n)}" aria-label="${esc(t("editOpt"))}">⋯</button>`:""}</span></div>`}
  if(!h&&!q)h+=`<p class="meta pkg">${tx(t("noOpts"))}</p>`;
  if(canNew&&q&&!p.o.some(o=>o[0].toLowerCase()===ql))h+=p.t==="relation"?`<div class="pkg meta">加入「${tx(q)}」</div>`+[["work","系列"],...roAll()].map(([r,l])=>`<div class="op" data-create="${esc(q)}" data-ro="${r}"><span class="rel">${RI[r==="work"?"work":r==="stu"?"stu":"person"]}<span>${l}</span></span></div>`).join(""):`<div class="op" data-create="${esc(q)}"><span class="tg"><span class="meta">${tx(t("create"))}</span>${p.t==="relation"?`<span class="rel">${RI.work}<span>${tx(q)}</span></span>`:`<span class="tg k-${nextColor(p)}"><i class="sq"></i><span>${tx(q)}</span></span>`}</span></div>`;
  ol.innerHTML=h||`<p class="meta pkg">${tx(t("noOptMatch"))}</p>`};
 el._redraw=draw;
 const apply=fn=>{fn();if(k==="kind")its.forEach(autoFmt);if(k==="status")its.forEach(i=>autoEp(i,k));save();render();if(peekId&&its.some(i=>i.id===peekId))renderPeek()};
 const pick=(n,noSnap)=>{if(!noSnap)snap();apply(()=>{if(multi){const on=its.every(i=>(i[k]||[]).includes(n));its.forEach(i=>{const a=(i[k]||[]).filter(x=>x!==n);if(!on)a.push(n);i[k]=a})}else its.forEach(i=>i[k]=n)});
  if(its.length>1&&k==="series")toast(its.every(i=>i[k].includes(n))?`已將「${n}」加入 ${its.length} 部作品`:`已從 ${its.length} 部作品移除「${n}」`,true);
  if(multi){inp.value="";draw();inp.focus()}else closePops("pick")};
 const create=(n,r)=>{snap();p.o.push(p.t==="relation"?[n,"work"]:[n,nextColor(p)]);if(r&&r!=="work")roPut(n,r);pick(n,true);if(k==="series")Promise.resolve(ipAfterNew(n)).then(()=>{if(el.isConnected)draw()})};
 el.addEventListener("click",e=>{const rm=e.target.closest("[data-rm]");
  if(rm){snap();apply(()=>{if(multi)its.forEach(i=>i[k]=(i[k]||[]).filter(x=>x!==rm.dataset.rm));else its.forEach(i=>i[k]="")});if(its.length>1&&k==="series")toast(`已從 ${its.length} 部作品移除「${rm.dataset.rm}」`,true);if(SELM&&!SEL.size)return closePops("pick");draw();return}
  const oe=e.target.closest("[data-oe]");if(oe)return openOptEd(oe,k,oe.dataset.oe,el);
  const cr=e.target.closest("[data-create]");if(cr)return create(cr.dataset.create,cr.dataset.ro);
  const op=e.target.closest(".op[data-v]");if(op)pick(op.dataset.v)});
 inp.addEventListener("input",draw);
 inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();const q=inp.value.trim().toLowerCase(),ex=p.o.find(o=>o[0].toLowerCase()===q||(o[0]).toLowerCase()===q);
   if(q&&ex)return pick(ex[0]);const cr=ol.querySelector("[data-create]");if(cr)return create(cr.dataset.create,cr.dataset.ro);const f=ol.querySelector(".op[data-v]");if(f)pick(f.dataset.v)}});
 draw();place(el,anchor.getBoundingClientRect(),false,anchor);if(canNew||!coarse())inp.focus()}

/* 改成已有的名稱：問過才合併成一個 */
async function optJoin(k,from,to){const p=P(k),has=(i,n)=>Array.isArray(i[k])?i[k].includes(n):i[k]===n,n=D.items.filter(i=>has(i,from)).length;
 if(k==="series"){const a=await joinAsk(from,to);if(!a||![from,to].every(n=>p.o.some(o=>o[0]===n)))return false;ipMerge(a===to?from:to,a,`已合併為「${a}」`);return true}
 if(!await ask(`合併到「${to}」？`,n?`${n} 部作品會改用「${to}」。`:`「${from}」會移除。`,"合併")||![from,to].every(n=>p.o.some(o=>o[0]===n)))return false;
 snap();p.o=p.o.filter(o=>o[0]!==from);for(const i of D.items)if(has(i,from))i[k]=Array.isArray(i[k])?[...new Set(i[k].map(x=>x===from?to:x))]:to;optView(k,from,to);toast(`已合併為「${to}」`,true);return true}
function openOptEd(anchor,k,name,parent){closeAbove(parent);const p=P(k),o=p.o.find(x=>x[0]===name);if(!o)return;
 const types=p.t==="relation"?`<div class="pkg meta">${tx(t("type"))}</div>`+roChips(o[0],"data-ot","mi"):"";
 const el=mkPop(`<input class="pki" value="${esc(name)}" aria-label="${esc(t("optName"))}"><button class="mi danger" data-odel>${tx(t("delOpt"))}</button>${types}`,220);
 const r=anchor.getBoundingClientRect();place(el,{left:r.right+4,top:r.top,bottom:r.top},true);
 const inp=el.querySelector("input");inp.focus();
 const after=()=>{save();render();if(peekId)renderPeek();parent._redraw&&parent._redraw()};
 const rename=()=>{const nn=inp.value.trim(),old=o[0];if(!nn||nn===old)return;if(p.o.some(x=>x[0]===nn))return optJoin(k,old,nn).then(ok=>{if(ok)after()});snap();o[0]=nn;if(k==="series"){const me=ipMeta();if(me[old]){me[nn]=me[old];delete me[old]}}
  D.items.forEach(i=>{if(Array.isArray(i[k]))i[k]=i[k].map(x=>x===old?nn:x);else if(i[k]===old)i[k]=nn});
  optView(k,old,nn);after()};
 el._close=rs=>{if(rs!=="cancel")rename()};
 inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();rename();el._close=null;closeAbove(parent)}});
 el.addEventListener("click",e=>{if(e.target.closest("[data-odel]")){snap();p.o=p.o.filter(x=>x!==o);
   D.items.forEach(i=>{if(Array.isArray(i[k]))i[k]=i[k].filter(x=>x!==o[0]);else if(i[k]===o[0])i[k]=""});el._close=null;closeAbove(parent);after();toast(t("deletedOpt",o[0]),true);return}
  const ot=e.target.closest("[data-ot]");if(ot){snap();roPut(o[0],ot.dataset.ot);after();const on=rtype(o[0])==="person"?roOf(o[0]):["work"];el.querySelectorAll("[data-ot]").forEach(b=>b.classList.toggle("sel",on.includes(b.dataset.ot)))}})}



/* 觀看紀錄：依完成時間統計，可以切年份 */
let STATS=null;
/* 重複觀看：統計時每一次各算一次，放在各自看完的月份。作品部數、類別、評分這些算「部」的只算一次，取最新的評分 */
const rwOn=()=>!!D.rwOn,rwZ=n=>`看完\u00a0${n}\u00a0次`,/* 看完幾次，正在重看的那次還不算 */rwDn=it=>1+(it.rw||[]).filter(p=>p.end).length,rwL=v=>v.status==="進行中"?"正在重看":rwZ(v._n),rwEach=(l=D.items)=>rwOn()?l.flatMap(it=>[it,...(it.rw||[]).map((p,k)=>({...it,start:p.start,end:p.end,rating:p.rating,eps:it.eps?p.w.length:it.eps,status:p.end?"已完成":"進行中",_n:k+2}))]):l;
const rwUniq=l=>{const m=new Map();for(const i of l){const o=m.get(i.id);m.set(i.id,o?{...i,rating:i.rating??o.rating}:i)}return[...m.values()]};
function openStats(y){const was=STATS;STATS=y;document.body.classList.add("stm");try{render()}catch(e){console.error(e);drawStats()}if(was!==y)anim($("#statsp"));scrollTo(0,0)}
function closeStats(){STATS=null;document.body.classList.remove("stm");render();anim($("#out"));scrollTo(0,0)}
/* 觀看紀錄出錯時不留白頁：顯示原因 */
/* 先在畫面外組好，再換掉有變的地方。#statsp 是容器查詢的容器，Safari 重排時會先當它是空的，網頁瞬間變短就捲回最上面，所以換的時候先撐住高度 */
let stBox=null;
function drawStats(re){if(STATS==="graph")return RG.draw();try{const el=$("#statsp");if(!el)return;stBox=document.createElement("template").content.ownerDocument.createElement("div");try{drawStats0()}finally{el._new=stBox;stBox=null}
 const y=scrollY,h=el.offsetHeight;el.style.minHeight=h+"px";document.body.style.minHeight=document.body.offsetHeight+"px";putHtml(el,el._new.innerHTML,String(STATS));el._new=null;void el.offsetHeight;el.style.minHeight=document.body.style.minHeight="";void el.offsetHeight;if(h&&scrollY!==y)scrollTo(0,y);if(re!==1&&rbFit())drawStats(1)}catch(e){stBox=null;console.error(e);const el=$("#statsp");if(el)el._src=null,el.innerHTML=`<div class="empty">${tx(t("stErr"))}<br><span class="m">${esc(String(e&&e.message||e))}</span></div>`}}
/* 時間軸：上面每個月看完的封面，下面每部作品從開始畫到完成。日期只記到月的就算整個月，有日就算到日；只記到年份的不畫線 */
const tlD=(s,last)=>{const seg=String(s||"").split(/\s*[,、]\s*/).filter(Boolean),x=last?seg[seg.length-1]:seg[0];const m=String(x||"").match(/(\d{4})(?:[\/-](\d{1,2}|[A-Za-z]{3,4}))?(?:[\/-](\d{1,2}))?/);if(!m)return null;
 const mo=m[2]?(isNaN(m[2])?MON[m[2].toLowerCase()]||0:+m[2]):0;return{y:+m[1],m:mo,d:m[3]&&mo?+m[3]:0}};
const tlPos=(dt,Y,end)=>{if(!dt)return null;if(dt.y<Y)return 0;if(dt.y>Y)return 1;if(!dt.m)return null;const dim=new Date(Y,dt.m,0).getDate();
 return dt.d?(dt.m-1+(end?dt.d:dt.d-1)/dim)/12:(end?dt.m:dt.m-1)/12};
function tlCell(list,lab,now){const max=12,cs=list.slice(0,max).map(it=>{const cv=cvOf(it);return`<button class="tlc k-${colorOf("kind",it.kind)}" data-id="${esc(it.id)}" title="${esc(it.title||t("untitled"))}${it._n?" "+rwL(it):""}">${rwBd(it,it._n||0)}${cv?`<img src="${esc(cv)}" alt="" loading="lazy">`:`<span>${tx([...String(it.title||"?")][0])}</span>`}</button>`}).join("");
 return`<div class="tlm${now?" now":""}${list.length?"":" no"}"><span class="meta m">${esc(lab)}<b>${list.length||""}</b></span><div class="tlcs">${cs}${list.length>max?`<span class="tlmore meta m">+${list.length-max}</span>`:""}</div></div>`}
function tlMonths(done,Y){const now=new Date(),cy=now.getFullYear(),cm=now.getMonth()+1;
 const yr=i=>Math.floor(tkey(i.end)/100),mo=i=>tkey(i.end)%100,sort=(a,b)=>tkey(a.end)-tkey(b.end)||String(a.end).localeCompare(String(b.end));
 const row=y=>`<div class="tlg">${ABBR.map((a,k)=>tlCell(done.filter(i=>yr(i)===y&&mo(i)===k+1).sort(sort),a,y===cy&&k+1===cm)).join("")}</div>`;
 if(Y!=="all")return row(Y);
 const ys=[...new Set(done.map(yr).filter(Boolean))].sort((a,b)=>b-a);return ys.map(y=>{const no=done.filter(i=>yr(i)===y&&!mo(i)).length;return`<div class="tly"><span class="tlyl"><span class="m">${y}</span>${no?`<span class="meta">${tx(t("tlYOnly",no))}</span>`:""}</span>${done.some(i=>yr(i)===y&&mo(i))?row(y):""}</div>`}).join("")}
function tlBars(Y){const today=new Date(),cy=today.getFullYear(),units=[];let ylo=0;
 const tdy=`${cy}-${p2(today.getMonth()+1)}-${p2(today.getDate())}`;
 const add=(id,label,st,start,end)=>{if(!start)return;const prog=st==="進行中";if(!prog&&!(st==="已完成"&&end))return;
  const a=tlD(start,false),b=prog?tlD(tdy,true):tlD(end,true);if(!a||!b)return;
  const s0=tlPos(a,Y,false),e0=tlPos(b,Y,true);if(s0==null||e0==null){if((a.y<=Y&&b.y>=Y))ylo++;return}
  if(e0<=0||s0>=1||e0<s0)return;units.push({id,label,prog,s:s0,e:Math.max(e0,s0+.004),a,b})};
 /* 分段記錄的每一段、每一次都各畫一條，同一部放在同一列 */
 const sp=s=>String(s||"").split(/\s*[,、]\s*/).filter(Boolean),rowsU=[];
 for(const it of D.items){const k0=units.length;for(const v of rwEach([it])){const a=sp(v.start),b=sp(v.end),k1=units.length;if(a.length>1&&(a.length===b.length||v.status==="進行中"&&a.length===b.length+1))a.forEach((x,k)=>add(it.id,it.title||t("untitled"),b[k]?"已完成":v.status,x,b[k]));else add(it.id,it.title||t("untitled"),v.status,v.start,v.end);units.slice(k1).forEach((u,k)=>{u.n=v._n||1;u.f=!k})}
  const l=units.slice(k0);if(l.length)rowsU.push({id:it.id,label:l[0].label,l,s:Math.min(...l.map(u=>u.s)),e:Math.max(...l.map(u=>u.e)),prog:l.some(u=>u.prog)})}
 rowsU.sort((x,y)=>x.s-y.s||x.e-y.e);
 const span=l=>{if(l.every(u=>u.a.d&&u.b.d))return t("tlDays",l.reduce((n,u)=>n+Math.round((new Date(u.b.y,u.b.m-1,u.b.d)-new Date(u.a.y,u.a.m-1,u.a.d))/864e5)+1,0));
  return t("tlMons",l.reduce((n,u)=>n+Math.max(1,(u.b.y-u.a.y)*12+(u.b.m-u.a.m)+1),0))};
 const nowP=Y===cy?tlPos(tlD(tdy,true),Y,true):null;
 const ax=`<div class="tlax meta"><span></span><span class="tlms m">${ABBR.map((a,k)=>/* 「今天」旁邊的月份不寫，才不會連在一起 */nowP!=null&&k/12>nowP-.105&&k/12<nowP+.035?"":`<span style="left:${(k/12*100).toFixed(3)}%">${moLab(a)}</span>`).join("")}${nowP!=null?`<em style="left:${(nowP*100).toFixed(2)}%">${tx(t("tlNow"))}</em>`:""}</span><span></span></div>`;
 const rows=rowsU.map(u=>`<button class="tlr" data-id="${esc(u.id)}"><span class="plt">${tx(u.label)}</span><span class="tls">${u.l.map(x=>`<span class="tlb${x.prog?" on":""}" style="left:${(x.s*100).toFixed(2)}%;width:${((x.e-x.s)*100).toFixed(2)}%"></span>${x.n>1&&x.f?`<em class="tlbn" style="${x.s>.9?`right:${((1-x.e)*100).toFixed(2)}%`:`left:${(x.s*100).toFixed(2)}%`}" aria-label="${x.prog?"正在重看":rwZ(x.n)}">${x.n}</em>`:""}`).join("")}</span><span class="meta m tln">${tx(u.prog?t("tlGoing"):span(u.l))}</span></button>`).join("");
 return units.length?`<div class="tlbars"${nowP!=null?` style="--now:${(nowP*100).toFixed(2)}%"`:""}>${ax}${rows}</div>${ylo?`<p class="meta tlnote">${tx(t("tlYearOnly",ylo))}</p>`:""}`:`<p class="meta">${tx(t("tlNoBars"))}</p>`}
/* 標題就是年份選單 */
const stYears=()=>[...new Set([new Date().getFullYear(),...rwEach().filter(i=>i.status==="已完成").map(i=>Math.floor(tkey(i.end)/100))])].filter(Boolean).sort((a,b)=>b-a);
const stH1=()=>`<h1 class="w6 sf"><button data-ysel>${STATS==="plays"?(D.plays||[]).some(r=>isBa(r[1]))?"全部":"Netflix":tx(STATS==="all"?"全部":STATS+"年")}${ico("down")}</button></h1>`;
function drawStats0(){const el=stBox;if(!el)return;
 const done=rwEach().filter(i=>i.status==="已完成"),yr=i=>Math.floor(tkey(i.end)/100);
 const all=STATS==="all",S=all?done:done.filter(i=>yr(i)===STATS),U=rwUniq(S),n=U.length,re=S.filter(i=>i._n).length;
 const rated=U.filter(i=>i.rating!=null),avg=rated.length?(rated.reduce((a,i)=>a+i.rating,0)/rated.length).toFixed(2):"—";
 const seas=U.filter(i=>i.season),inS=seas.filter(i=>i.season==="當季").length,epsI=S.filter(i=>i.eps>0),eps=epsI.reduce((a,i)=>a+(+i.eps),0);
 const kinds=kindCount(U);
 const fig=(v,l,sub,u)=>`<div class="fig"><span class="meta figl">${tx(l)}</span><b class="m">${v}${u&&v!=="—"?`<small>${u}</small>`:""}</b>${sub?`<span class="meta">${wc(sub)}</span>`:""}</div>`;
 /* 長條：數量用同一個比例尺。只有類別用類別色，其他一律灰色 */
 const bars=(k,rowsArr)=>{const max=Math.max(1,...rowsArr.map(r=>r[1]));return rowsArr.length?rowsArr.map(([name,c])=>`<div class="stb${k==="platforms"||k==="region"?" stx":""}"><span>${name?stLab(k,name):`<span class="ph">${tx(t("stBlank"))}</span>`}</span><span class="stbt"><i class="${k==="kind"?"k-"+(name?colorOf(k,name):"default"):"stgy"}" style="width:${(c/max*100).toFixed(1)}%"></i></span><span class="m">${c}</span></div>`).join(""):`<p class="meta">—</p>`};
 const count=(k,multi,arr=U)=>{const m=new Map();for(const i of arr){const vs=multi?(i[k]||[]):[i[k]||""];(vs.length?vs:[""]).forEach(v=>m.set(v,(m.get(v)||0)+1))}
  const ord=P(k).o.map(o=>o[0]);return [...m].sort((a,b)=>!a[0]-!b[0]||b[1]-a[1]||ord.indexOf(a[0])-ord.indexOf(b[0]))};
 /* 每月或每年 */
 let cols,miss=0;
 if(all){const ys=[...new Set(done.map(yr).filter(Boolean))].sort((a,b)=>a-b);cols=ys.map(y=>[String(y),done.filter(i=>yr(i)===y).length]);miss=done.filter(i=>!yr(i)).length}
 else{cols=ABBR.map((a,mi)=>[a,S.filter(i=>tkey(i.end)%100===mi+1).length]);miss=S.filter(i=>tkey(i.end)%100===0).length}
 const cmax=Math.max(1,...cols.map(c=>c[1]));
 const colsH=`<div class="stc" style="grid-template-columns:repeat(${cols.length},minmax(0,1fr))">${cols.map(([l,c])=>`<div class="stcc"><span class="m stcn" style="bottom:${(c/cmax*100).toFixed(1)}%">${c||""}</span><i style="height:${(c/cmax*100).toFixed(1)}%"></i><span class="meta m">${moLab(l)}</span></div>`).join("")}</div>${miss?`<p class="meta">${tx(t("stNoMonth",miss))}</p>`:""}`;
 const top=[...rated].sort((a,b)=>b.rating-a.rating||tkey(b.end)-tkey(a.end)).slice(0,6);
 const ipc=count("series",true).filter(([n])=>n&&!f1Dr(n)).slice(0,6);
 const li=i=>`<button class="str2" data-id="${esc(i.id)}"><span class="sn">${tx(i.title||t("untitled"))}${i._n?`<small class="rwl">${rwZ(i._n)}</small>`:""}</span><span class="meta stk">${tx(i.kind==="動畫"?i.fmt||i.kind:i.kind||"")}</span><span class="m">${i.rating!=null?(+i.rating).toFixed(1):""}</span></button>`;
 /* 作品清單：依完成月份分段，新的在上面 */
 const byM=new Map();for(const i of [...S].sort((a,b)=>tkey(b.end)-tkey(a.end)||COLL.compare(a.title,b.title))){const key=all?(yr(i)?String(yr(i)):t("stUnknownM")):(tkey(i.end)%100?ABBR[tkey(i.end)%100-1]:t("stUnknownM"));if(!byM.has(key))byM.set(key,[]);byM.get(key).push(i)}
 const listH=[...byM].map(([k,a])=>`<div class="stm2"><span class="meta m">${tx(k)}</span><span class="meta m">${a.length}</span></div>${a.map(li).join("")}`).join("");
 const sec=(title,body)=>`<section class="stsec"><h3 class="meta">${tx(title)}</h3>${body}</section>`;
 /* 評分頁：從最上面的平均評分點進來，全部作品都算，不分年份 */
 if(STATS==="plays")return drawPlays(el);
 if(STATS==="rate"){const R=D.items.filter(i=>i.rating!=null),av=a=>a.length?(a.reduce((x,i)=>x+ +i.rating,0)/a.length).toFixed(2):"—",hi=R.filter(i=>+i.rating>=4.5).length;
  const kd=k=>R.filter(i=>i.kind===k),v=D.views.find(x=>x.id==="rb");ORD=[];
  el.innerHTML=`<header class="band hd"><div class="in g"><div class="sth"><span class="meta">${tx("平均評分")}</span><h1 class="w6 sf">${tx(av(R))}</h1></div>
   <div class="figs">${fig(R.length,"已評分",`尚有 ${D.items.length-R.length} 部未評分`,"部")}${fig(hi,"4.5 分以上",R.length?`佔已評分作品的 ${Math.round(hi/R.length*100)}%`:"","部")}${fig(av(kd("動畫")),"動畫平均評分",`共評分 ${kd("動畫").length} 部`,"分")}${fig(av(kd("影集")),"影集平均評分",`共評分 ${kd("影集").length} 部`,"分")}</div></div></header>
  <div class="band"><div class="in stgrid">${sec(t("stRate"),rbChart(R,true))}${sec(t("stTop"),stWall([...R].sort((a,b)=>b.rating-a.rating||tkey(b.end)-tkey(a.end)).slice(0,6).map(stTopC)))}</div></div>
  <div class="band"><div class="in"><h3 class="meta rth">${tx("各分數的作品")}</h3></div></div>
  <div class="rtg">${v?vRGal(v,rows(v)):""}</div>`;return}
 el.innerHTML=`<header class="band hd"><div class="in g"><div class="sth"><span class="meta">${tx(t("stTitle"))}</span>${stH1()}</div>
  <div class="stcq"><div class="figs">${fig(n,t("stDone"),t("stSplit",kinds),"部")}${re?fig(re,"重複觀看",`來自 ${rwUniq(S.filter(i=>i._n)).length} 部作品`,"次"):""}${fig(avg,t("stAvg"),`共評分 ${rated.length} 部`,"分")}${fig(seas.length?Math.round(inS/seas.length*100)+"%":"—",t("stSeason"),seas.length?`${seas.length} 部中有 ${inS} 部`:"")}${fig(eps||"—",t("stEps"),epsI.length?`來自 ${rwUniq(epsI).length} 部作品`:"","集")}</div></div></div></header>
 <div class="band"><div class="in tlin">${sec(t("tlMonthsH"),tlMonths(done,all?"all":STATS))}${all?"":sec(t("tlBarsH"),tlBars(STATS))}</div></div>
 ${n?`<div class="band"><div class="in stgrid">${sec(all?t("stByYear"):t("stByMonth"),colsH)}${sec(t("stRate"),rbChart(rated))}</div></div>
 <div class="band"><div class="in stgrid">${sec(t("stKind"),bars("kind",count("kind")))}${sec(t("stFmtA"),bars("fmt",count("fmt",false,U.filter(i=>i.kind==="動畫"))))}</div></div>
<div class="band"><div class="in stgrid">${sec(t("stPlat"),bars("platforms",count("platforms",true)))}${sec(t("stRegion"),bars("region",count("region")))}</div></div>
 <div class="band"><div class="in stgrid">${sec(t("stTop"),stWall(top.map(stTopC)))}${sec(t("stIP"),stWall(ipc.map(stIpC)))}</div></div>
 <div class="band"><div class="in stlist">${sec(t("stList"),listH)}</div></div>`:`<div class="empty">${tx(t("stNone"))}</div>`}`;
 if(n&&idb&&CV.size)ipWant(ipc.map(x=>x[0]))}
new ResizeObserver(()=>{if(STATS&&STATS!=="graph"&&rbFit())drawStats(1)}).observe($("#statsp"));
$("#figs").addEventListener("click",e=>{const b=e.target.closest("[data-stats]");if(b)return openStats(+b.dataset.stats);if(e.target.closest("[data-rate]"))openStats("rate")});
$("#statsp").addEventListener("click",async e=>{const x=e.target;
 const yb=x.closest("[data-ysel]");if(yb){const a=await menu(yb,[...stYears().map(y=>[String(y),y+"年",STATS===y?"sel":""]),["-",""],["all","全部",STATS==="all"?"sel":""],...((D.plays||[]).length?[["plays",(D.plays||[]).some(r=>isBa(r[1]))?"開啟記錄":"Netflix 開啟記錄",STATS==="plays"?"sel":""]]:[])],220);if(a){STATS=+a||a;drawStats();anim($("#statsp"))}return}
 const pd=x.closest("[data-pld]");if(pd){PL.day=pd.dataset.pld;document.querySelectorAll(".plc.on").forEach(c=>c.classList.remove("on"));pd.classList.add("on");const P=plData();$("#plday").innerHTML=plDay(P,PL.day);return}
 if(x.closest("[data-plmore]")){PL.all=!PL.all;const P=plData();x.closest(".pltl").innerHTML=plTL(P);return}
 const pw=x.closest("[data-plw]");if(pw){PL.w=pw.dataset.plw;const P=plData();pw.closest(".pltl").innerHTML=plTL(P);const wk=$("#plwk");wk.innerHTML=plWork(P.W.get(PL.w),false);wk.scrollIntoView({behavior:"smooth",block:"start"});return}
 const ip=x.closest("[data-sip]");if(ip)return jumpIP(ip.dataset.sip);
 const ln=x.closest("[data-lane]");if(ln){const v=D.views.find(v=>v.id==="rb");v.collapsed=v.collapsed||{};v.collapsed[ln.dataset.lane]=!v.collapsed[ln.dataset.lane];save();return laneTurn(ln.dataset.lane,drawStats)}
 const r=x.closest("[data-id]");if(r)openPeek(r.dataset.id)});

/* IP 編輯：名稱、作品或人物、說明、包含哪些作品 */
const ipMeta=()=>{const sr=D.schema.series;sr.meta=sr.meta||{};return sr.meta};
const ipNote=n=>(ipMeta()[n]||{}).note||"";
let IPN=null;
function ipLeave(){if(IPNEW&&IPN===IPNEW&&!D.items.some(i=>(i.series||[]).includes(IPN))&&!ipNote(IPN)){const p=P("series");p.o=p.o.filter(o=>o[0]!==IPN);save();render()}IPNEW=null}
function openIP(name){IPQ="";IPFIX=IPSNAP=null;if(name!==IPNEW){IPNEW=IPTOP=null;IPNET=false}IPN=name;if(IPTOP==null){snap();IPTOP=HIST[HIST.length-1];IPED=ipSig()}drawIP();$("#ipm").classList.add("open");$("#ipbox .nfsc").scrollTop=0}
function drawIP(){if(!P("series").o.some(x=>x[0]===IPN)){IPTOP=null;$("#ipm").classList.remove("open");return}
 const nw=ipNewOn(),b=$("#ipbox"),sec=(l,x)=>`<div class="ipf"><span class="meta">${tx(l)}</span>${x}</div>`;b.classList.toggle("ipnw",nw);
 const h=nw?"新增關聯":"編輯"+(rtype(IPN)!=="person"?"系列":roOf(IPN).includes("stu")?"製作單位":"人物");$("#ipm").setAttribute("aria-label",h);
 b.innerHTML=`${dxHd(h,"",nw?"加入":"完成")}<div class="nfsc">
 ${sec(t("ipName"),`<input class="pki ipnm" data-ipname value="${esc(IPN)}" aria-label="${esc(t("ipName"))}"><p class="ipe" role="alert" hidden></p>`)}${sec(t("ipType"),`<div class="ipty ro6">${roChips(IPN,"data-ipro","chip")}</div>`)}
 <div class="ipf"><div class="iphd"><span class="meta">${tx("作品")}</span><small class="ipc" aria-live="polite"></small></div>${winFind("data-ipq",IPQ,"搜尋資料庫中的作品","data-ipqx")}<div class="ipl card" role="group" aria-label="作品"></div>${nw?`<button class="fr act ipnet" data-ipnet>${ico("plus")}<span>加入資料庫沒有的作品⋯</span></button>`:""}</div>
 ${sec(t("ipNoteL"),`<textarea data-ipnote placeholder="${esc(t("ipNotePh"))}">${esc(ipNote(IPN))}</textarea>`)}
 ${nw?"":`<div class="ipft"><button class="tb icb danger" data-ipdel title="${esc(t("ipDel"))}" aria-label="${esc(t("ipDel"))}">${ico("trash")}</button></div>`}</div>`;ipDrawL()}
function ipChanged(){save();render();if(peekId)renderPeek()}
function ipRename(nn){nn=nn.trim();const old=IPN,p=P("series");if(!nn||nn===old)return true;if(p.o.some(x=>x[0]===nn))return false;
 const g=roTry.get()[old];snap();ipFold();if(IPV===old)IPV=nn;navRen(old,nn);p.o.find(x=>x[0]===old)[0]=nn;D.items.forEach(i=>{if(Array.isArray(i.series))i.series=i.series.map(x=>x===old?nn:x)});optView("series",old,nn);if(CV.get(ipK(old)))cvCopy(ipK(old),ipK(nn)).then(render);
 const me=ipMeta();const fk=f1Key(old);if(me[old]){me[nn]=me[old];delete me[old]}if(fk)f1Tie(nn,fk);if(IPNEW===old)IPNEW=null;IPN=nn;ipChanged();if(g){roTry.set(nn,g[1]);ROG=null}ipAfterNew(nn);return true}
$("#ipm").addEventListener("click",async e=>{const x=e.target;
 if(x.closest("[data-dxok]"))return ipDone();
 if(x.closest("[data-ipdel]")){const gone=IPN;snap();const p=P("series");p.o=p.o.filter(o=>o[0]!==IPN);D.items.forEach(i=>{if(Array.isArray(i.series))i.series=i.series.filter(s=>s!==IPN)});delete ipMeta()[IPN];ipFold();IPTOP=null;ipChanged();$("#ipm").classList.remove("open");toast(t("deletedOpt",gone),true)}});
$("#ipm").addEventListener("input",e=>{if(e.target.matches("[data-ipq]"))ipSug();
 if(e.target.matches("[data-ipnote]")){const me=ipMeta(),v=e.target.value;if(v.trim())me[IPN]={...(me[IPN]||{}),note:v};else if(me[IPN]){delete me[IPN].note;if(!Object.keys(me[IPN]).length)delete me[IPN]}save();needR=true;later()}});
$("#ipm").addEventListener("keydown",e=>{if(e.target.matches("[data-ipname]")&&e.key==="Enter"&&!e.isComposing){e.preventDefault();ipSgOff();if(ipDupOf(e.target.value))ipDone();else e.target.blur()}});
$("#ipm").addEventListener("focusout",e=>{if(e.target.matches("[data-ipname]")&&e.target.isConnected&&!(e.relatedTarget&&e.relatedTarget.closest(".ipsg"))&&$("#ipm").classList.contains("open")){ipSgOff();ipRename(e.target.value)}});


/* ---------- 觀看記錄的圖示和封面：平台用品牌圖示，地區用國旗，最高評分和最常觀看用封面。沒有圖示的平台和地區照樣寫字 ----------
   平台圖示：Simple Icons（CC0）。國旗：flag-icons（MIT，Copyright (c) 2013 Panayiotis Lipiridis） */
const PLI={netflix:["#E50914","m5.398 0 8.348 23.602c2.346.059 4.856.398 4.856.398L10.113 0H5.398zm8.489 0v9.172l4.715 13.33V0h-4.715zM5.398 1.5V24c1.873-.225 2.81-.312 4.715-.398V14.83L5.398 1.5z"],
 youtube:["#FF0000","M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"],
 crunchyroll:["#F47521","M2.909 13.436C2.914 7.61 7.642 2.893 13.468 2.898c5.576.005 10.137 4.339 10.51 9.819q.021-.351.022-.706C24.007 5.385 18.64.006 12.012 0S.007 5.36 0 11.988 5.36 23.994 11.988 24q.412 0 .815-.027c-5.526-.338-9.9-4.928-9.894-10.538Zm16.284.155a4.1 4.1 0 0 1-4.095-4.103 4.1 4.1 0 0 1 2.712-3.855 8.95 8.95 0 0 0-4.187-1.037 9.007 9.007 0 1 0 8.997 9.016q-.001-.847-.15-1.651a4.1 4.1 0 0 1-3.278 1.63Z"],
 bilibili:["#00A1D6","M17.813 4.653h.854c1.51.054 2.769.578 3.773 1.574 1.004.995 1.524 2.249 1.56 3.76v7.36c-.036 1.51-.556 2.769-1.56 3.773s-2.262 1.524-3.773 1.56H5.333c-1.51-.036-2.769-.556-3.773-1.56S.036 18.858 0 17.347v-7.36c.036-1.511.556-2.765 1.56-3.76 1.004-.996 2.262-1.52 3.773-1.574h.774l-1.174-1.12a1.234 1.234 0 0 1-.373-.906c0-.356.124-.658.373-.907l.027-.027c.267-.249.573-.373.92-.373.347 0 .653.124.92.373L9.653 4.44c.071.071.134.142.187.213h4.267a.836.836 0 0 1 .16-.213l2.853-2.747c.267-.249.573-.373.92-.373.347 0 .662.151.929.4.267.249.391.551.391.907 0 .355-.124.657-.373.906zM5.333 7.24c-.746.018-1.373.276-1.88.773-.506.498-.769 1.13-.786 1.894v7.52c.017.764.28 1.395.786 1.893.507.498 1.134.756 1.88.773h13.334c.746-.017 1.373-.275 1.88-.773.506-.498.769-1.129.786-1.893v-7.52c-.017-.765-.28-1.396-.786-1.894-.507-.497-1.134-.755-1.88-.773zM8 11.107c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c0-.373.129-.689.386-.947.258-.257.574-.386.947-.386zm8 0c.373 0 .684.124.933.373.25.249.383.569.4.96v1.173c-.017.391-.15.711-.4.96-.249.25-.56.374-.933.374s-.684-.125-.933-.374c-.25-.249-.383-.569-.4-.96V12.44c.017-.391.15-.711.4-.96.249-.249.56-.373.933-.373Z"],
 niconico:["","M.4787 7.534v12.1279A2.0213 2.0213 0 0 0 2.5 21.6832h2.3888l1.323 2.0948a.4778.4778 0 0 0 .4043.2205.4778.4778 0 0 0 .441-.2205l1.323-2.0948h6.9828l1.323 2.0948a.4778.4778 0 0 0 .441.2205c.1838 0 .3308-.0735.4043-.2205l1.323-2.0948h2.6462a2.0213 2.0213 0 0 0 2.0213-2.0213V7.5339a2.0213 2.0213 0 0 0-2.0213-1.9845h-7.681l4.4468-4.4469L17.1637 0l-5.1452 5.1452L6.8 0 5.6973 1.1025l4.4102 4.4102H2.5367a2.0213 2.0213 0 0 0-2.058 2.058z"],
 appletv:["","M20.57 17.735h-1.815l-3.34-9.203h1.633l2.02 5.987c.075.231.273.9.586 2.012l.297-.997.33-1.006 2.094-6.004H24zm-5.344-.066a5.76 5.76 0 0 1-1.55.207c-1.23 0-1.84-.693-1.84-2.087V9.646h-1.063V8.532h1.121V7.081l1.476-.602v2.062h1.707v1.113H13.38v5.805c0 .446.074.75.214.932.14.182.396.264.75.264.207 0 .495-.041.883-.115zm-7.29-5.343c.017 1.764 1.55 2.358 1.567 2.366-.017.042-.248.842-.808 1.658-.487.71-.99 1.418-1.79 1.435-.783.016-1.03-.462-1.93-.462-.89 0-1.17.445-1.913.478-.758.025-1.344-.775-1.838-1.484-.998-1.451-1.765-4.098-.734-5.88.51-.89 1.426-1.451 2.416-1.46.75-.016 1.468.512 1.93.512.461 0 1.327-.627 2.234-.536.38.016 1.452.157 2.136 1.154-.058.033-1.278.743-1.27 2.219M6.468 7.988c.404-.495.685-1.18.61-1.864-.585.025-1.294.388-1.723.883-.38.437-.71 1.138-.619 1.806.652.05 1.328-.338 1.732-.825Z"],
 hbomax:["","M3.784 8.716c-.655 0-1.32.29-2.173.946v-.78H0v6.236h1.715V11.24c.749-.592 1.091-.78 1.372-.78.333 0 .551.209.551.729v3.928h1.715V11.23c.748-.582 1.081-.769 1.372-.769.333 0 .55.208.55.728v3.928H8.99v-4.53c0-1.403-.8-1.871-1.57-1.871-.654 0-1.32.27-2.192.936-.28-.697-.894-.936-1.444-.936zm8.689 0c-1.705 0-3.118 1.466-3.118 3.284 0 1.82 1.413 3.285 3.118 3.285.842 0 1.57-.312 2.131-.988v.82h1.632V8.883h-1.632v.822c-.561-.676-1.29-.988-2.131-.988zm4.064.166c.707 1.102 1.507 2.09 2.443 3.077a26.593 26.593 0 0 0-2.443 3.16h2.069a13.603 13.603 0 0 1 1.673-2.183 14.067 14.067 0 0 1 1.632 2.182H24a25.142 25.142 0 0 0-2.432-3.16A23.918 23.918 0 0 0 24 8.883h-2.047a14.65 14.65 0 0 1-1.674 2.11 13.357 13.357 0 0 1-1.674-2.11zm-3.804 1.279c1.018 0 1.84.82 1.84 1.84a1.837 1.837 0 0 1-1.84 1.839c-1.019 0-1.84-.82-1.84-1.84 0-1.018.821-1.84 1.84-1.84zm0 .415c-.78 0-1.414.633-1.414 1.423s.634 1.424 1.413 1.424c.78 0 1.414-.634 1.414-1.424s-.634-1.424-1.414-1.424z"],
 nebula:["#4D7CFE","M7.417 9.307 0 14.693h9.167L12 23.413l2.833-8.72H24s-3.915-2.84-7.417-5.386l2.834-8.72L12 5.976C8.499 3.438 4.583.588 4.583.588z"]};
/* 動畫瘋的標誌，照原圖重畫 */
const BAG='<path fill-rule="evenodd" d="M9.87 5.22C8.96 4 7.85 2.58 6.69 1.93C5.11 2.58 4.14 4 4.1 5.88C4.91 6.94 5.92 7.34 7.04 8.05H13.22C15.24 7.34 17.06 6.53 18.81 5.34C18.08 3.59 17.06 1.97 15.2 0.8C13.62 1.77 12.2 3.19 11.19 5.17C10.78 5.09 10.28 5.09 9.87 5.22ZM6.65 3.39C5.88 3.9 5.44 4.55 5.36 5.42C6.23 5.98 7.24 6.35 8.23 6.49Q8.39 6.11 8.78 5.72C8.19 4.85 7.44 4 6.65 3.39ZM15.2 2.34C14.07 3.19 13.09 4.26 12.32 5.66Q12.73 6.03 12.85 6.33C14.43 6.15 15.91 5.66 17.21 4.81C16.66 3.84 16.01 2.99 15.2 2.34Z"/><path fill-rule="evenodd" d="M5.24 7.89L2.52 9.67Q1.99 10.04 2.04 10.72L3.45 20.81Q3.57 21.42 4.14 21.78L6.77 23Q6.45 22.55 6.37 21.94L5.07 8.96Q4.99 8.35 5.24 7.89ZM6.05 8.56Q6.01 7.48 7.06 7.48L21.32 7.65Q21.96 7.69 21.96 8.42V20.3Q21.96 21.05 21.24 21.17L8.46 23.2Q7.5 23.24 7.38 22.33ZM7.58 9.99Q7.54 9.18 8.39 9.16L20.1 8.94Q20.71 8.94 20.71 9.55V19.39Q20.71 19.88 20.18 19.96L9.41 21.46Q8.68 21.54 8.6 20.85ZM11.96 11.9H13.7V14.69L11.96 14.82ZM16.98 11.82H18.64V14.41L16.98 14.53ZM13.46 16.35L16.09 17.41L17.71 16.23L18.32 17.29L16.17 18.74L13.09 17.57Z"/>';
const PLN={"apple tv":"appletv","apple tv+":"appletv","hbo":"hbomax","hbo max":"hbomax","max":"hbomax","嗶哩嗶哩":"bilibili","b站":"bilibili","ニコニコ":"niconico","ニコニコ動画":"niconico"};
const PLX={電影院:"tix",電視:"tv",其他:"more"},FLG={日本:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-jp' viewBox='0 0 640 480'%3E%3Cdefs%3E%3CclipPath id='jp-a'%3E%3Cpath fill-opacity='.7' d='M-88 32h640v480H-88z'/%3E%3C/clipPath%3E%3C/defs%3E%3Cg fill-rule='evenodd' stroke-width='1pt' clip-path='url(%23jp-a)' transform='translate(88 -32)'%3E%3Cpath fill='%23fff' d='M-128 32h720v480h-720z'/%3E%3Ccircle cx='523.1' cy='344.1' r='194.9' fill='%23bc002d' transform='translate(-168.4 8.6)scale(.76554)'/%3E%3C/g%3E%3C/svg%3E",
 台灣:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-tw' viewBox='0 0 640 480'%3E%3CclipPath id='tw-a'%3E%3Cpath d='M0 0h640v480H0z'/%3E%3C/clipPath%3E%3Cg clip-path='url(%23tw-a)'%3E%3Cpath fill='red' d='M0 0h720v480H0z'/%3E%3Cpath fill='%23000095' d='M0 0h360v240H0z'/%3E%3Cg fill='%23fff'%3E%3Cpath d='m154 126.9-2.5 9.6 9.4 2.6-1.8-7.1zm46.9 5.1-1.8 7.1 9.4-2.6-2.5-9.6zm-41.8-24-5.1 5.1 1.9 6.9z'/%3E%3Cpath d='m155.9 120-1.9 6.9 5.1 5.1z'/%3E%3Cpath d='m154 113.1-6.9 6.9 6.9 6.9 1.9-6.9zm14 27.8 5.1 5.1 6.9-1.9zm18.9 5.1 9.6 2.5 2.6-9.4-7.1 1.8z'/%3E%3Cpath d='m192 140.9 7.1-1.8 1.8-7.1zm-31.1-1.8 2.6 9.4 9.6-2.5-5.1-5.1zm19.1 5 6.9 1.9 5.1-5.1z'/%3E%3Cpath d='m173.1 146 6.9 6.9 6.9-6.9-6.9-1.9zm-12.2-45.1-9.4 2.6 2.5 9.6 5.1-5.1zm-1.8 31.1 1.8 7.1 7.1 1.8zm45-12 1.9-6.9-5.1-5.1z'/%3E%3Cpath d='m168 99.1-7.1 1.8-1.8 7.1zm32.9 8.9-1.8-7.1-7.1-1.8zm5.1 18.9 6.9-6.9-6.9-6.9-1.9 6.9z'/%3E%3Cpath d='m200.9 108-8.9-8.9-12-3.2-12 3.2-8.9 8.9-3.2 12 3.2 12 8.9 8.9 12 3.2 12-3.2 8.9-8.9 3.2-12z'/%3E%3Cpath d='m200.9 132 5.1-5.1-1.9-6.9zm5.1-18.9 2.5-9.6-9.4-2.6 1.8 7.1zm-6.9-12.2-2.6-9.4-9.6 2.5 5.1 5.1zm-26-6.9-9.6-2.5-2.6 9.4 7.1-1.8zm6.9 1.9-6.9-1.9-5.1 5.1z'/%3E%3Cpath d='m186.9 94-6.9-6.9-6.9 6.9 6.9 1.9z'/%3E%3Cpath d='m192 99.1-5.1-5.1-6.9 1.9zM173.1 146l-9.6 2.5 4.5 16.6 12-12.2zm-5.1 19.1 12 44.9 12-44.9-12-12.2zm-7.1-26-9.4-2.6-4.4 16.4 16.4-4.4z'/%3E%3Cpath d='m147.1 152.9-12 45.1 32.9-32.9-4.5-16.6zm-12-20.9L102 165.1l45.1-12.2 4.4-16.4z'/%3E%3Cpath d='m154 126.9-6.9-6.9-12 12 16.4 4.5zm0-13.8-2.5-9.6-16.4 4.5 12 12z'/%3E%3Cpath d='M135.1 108 90 120l45.1 12 12-12zm90 24-16.6 4.5 4.4 16.4 45.1 12.2z'/%3E%3Cpath d='m199.1 139.1-2.6 9.4 16.4 4.4-4.4-16.4zm-12.2 6.9-6.9 6.9 12 12.2 4.5-16.6zm19.1-19.1 2.5 9.6 16.6-4.5-12.2-12z'/%3E%3Cpath d='m192 165.1 33.1 32.9-12.2-45.1-16.4-4.4zm7.1-64.2 9.4 2.6 4.4-16.4-16.4 4.4z'/%3E%3Cpath d='M225.1 108 258 75.1l-45.1 12-4.4 16.4zm-12.2-20.9L225.1 42 192 75.1l4.5 16.4zm12.2 44.9 44.9-12-44.9-12-12.2 12z'/%3E%3Cpath d='m206 113.1 6.9 6.9 12.2-12-16.6-4.5zm-38-38L135.1 42l12 45.1 16.4 4.4z'/%3E%3Cpath d='m160.9 100.9 2.6-9.4-16.4-4.4 4.4 16.4z'/%3E%3Cpath d='m147.1 87.1-45.1-12 33.1 32.9 16.4-4.5zm39.8 6.9 9.6-2.5-4.5-16.4-12 12z'/%3E%3Cpath d='M192 75.1 180 30l-12 45.1 12 12z'/%3E%3Cpath d='m173.1 94 6.9-6.9-12-12-4.5 16.4z'/%3E%3C/g%3E%3Ccircle cx='180' cy='120' r='51.1' fill='%23000095'/%3E%3Ccircle cx='180' cy='120' r='45.1' fill='%23fff'/%3E%3C/g%3E%3C/svg%3E",
 韓國:"%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' id='flag-icons-kr' viewBox='0 0 640 480'%3E%3Cdefs%3E%3CclipPath id='kr-a'%3E%3Cpath fill-opacity='.7' d='M-95.8-.4h682.7v512H-95.8z'/%3E%3C/clipPath%3E%3C/defs%3E%3Cg fill-rule='evenodd' clip-path='url(%23kr-a)' transform='translate(89.8 .4)scale(.9375)'%3E%3Cpath fill='%23fff' d='M-95.8-.4H587v512H-95.8Z'/%3E%3Cg transform='rotate(-56.3 361.6 -101.3)scale(10.66667)'%3E%3Cg id='kr-c'%3E%3Cpath id='kr-b' fill='%23000001' d='M-6-26H6v2H-6Zm0 3H6v2H-6Zm0 3H6v2H-6Z'/%3E%3Cuse xlink:href='%23kr-b' width='100%25' height='100%25' y='44'/%3E%3C/g%3E%3Cpath stroke='%23fff' d='M0 17v10'/%3E%3Cpath fill='%23cd2e3a' d='M0-12a12 12 0 0 1 0 24Z'/%3E%3Cpath fill='%230047a0' d='M0-12a12 12 0 0 0 0 24A6 6 0 0 0 0 0Z'/%3E%3Ccircle cy='-6' r='6' fill='%23cd2e3a'/%3E%3C/g%3E%3Cg transform='rotate(236.3 191.2 62.2)scale(10.66667)'%3E%3Cuse xlink:href='%23kr-c' width='100%25' height='100%25'/%3E%3Cpath stroke='%23fff' d='M0-23.5v3M0 17v3.5m0 3v3'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E",
 美國:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-us' viewBox='0 0 640 480'%3E%3Cpath fill='%23bd3d44' d='M0 0h640v480H0'/%3E%3Cpath stroke='%23fff' stroke-width='37' d='M0 55.3h640M0 129h640M0 203h640M0 277h640M0 351h640M0 425h640'/%3E%3Cpath fill='%23192f5d' d='M0 0h364.8v258.5H0'/%3E%3Cmarker id='us-a' markerHeight='30' markerWidth='30'%3E%3Cpath fill='%23fff' d='m14 0 9 27L0 10h28L5 27z'/%3E%3C/marker%3E%3Cpath fill='none' marker-mid='url(%23us-a)' d='m0 0 16 11h61 61 61 61 60L47 37h61 61 60 61L16 63h61 61 61 61 60L47 89h61 61 60 61L16 115h61 61 61 61 60L47 141h61 61 60 61L16 166h61 61 61 61 60L47 192h61 61 60 61L16 218h61 61 61 61 60z'/%3E%3C/svg%3E",
 英國:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-gb' viewBox='0 0 640 480'%3E%3Cpath fill='%23012169' d='M0 0h640v480H0z'/%3E%3Cpath fill='%23fff' d='M0 0h80l560 420v60h-80L0 60Zm560 0h80v60L80 480H0v-60Z'/%3E%3Cpath fill='%23c8102e' d='M373.3 240 640 440v40L320 240ZM320 280 53.3 480H0l320-240ZM0 0l320 240h-53.3L0 40Zm586.7 0H640L320 240v-40Z'/%3E%3Cpath fill='%23fff' d='M240 0v480h160V0zM0 160v160h640V160z'/%3E%3Cpath fill='%23c8102e' d='M272 0v480h96V0zM0 192v96h640v-96z'/%3E%3C/svg%3E",
 歐洲:"%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' id='flag-icons-eu' viewBox='0 0 640 480'%3E%3Cdefs%3E%3Cg id='eu-d'%3E%3Cg id='eu-b'%3E%3Cpath id='eu-a' d='m0-1-.3 1 .5.1z'/%3E%3Cuse xlink:href='%23eu-a' transform='scale(-1 1)'/%3E%3C/g%3E%3Cg id='eu-c'%3E%3Cuse xlink:href='%23eu-b' transform='rotate(72)'/%3E%3Cuse xlink:href='%23eu-b' transform='rotate(144)'/%3E%3C/g%3E%3Cuse xlink:href='%23eu-c' transform='scale(-1 1)'/%3E%3C/g%3E%3C/defs%3E%3Cpath fill='%23039' d='M0 0h640v480H0z'/%3E%3Cg fill='%23fc0' transform='translate(320 242.3)scale(23.7037)'%3E%3Cuse xlink:href='%23eu-d' width='100%25' height='100%25' y='-6'/%3E%3Cuse xlink:href='%23eu-d' width='100%25' height='100%25' y='6'/%3E%3Cg id='eu-e'%3E%3Cuse xlink:href='%23eu-d' width='100%25' height='100%25' x='-6'/%3E%3Cuse xlink:href='%23eu-d' width='100%25' height='100%25' transform='rotate(-144 -2.3 -2.1)'/%3E%3Cuse xlink:href='%23eu-d' width='100%25' height='100%25' transform='rotate(144 -2.1 -2.3)'/%3E%3Cuse xlink:href='%23eu-d' width='100%25' height='100%25' transform='rotate(72 -4.7 -2)'/%3E%3Cuse xlink:href='%23eu-d' width='100%25' height='100%25' transform='rotate(72 -5 .5)'/%3E%3C/g%3E%3Cuse xlink:href='%23eu-e' width='100%25' height='100%25' transform='scale(-1 1)'/%3E%3C/g%3E%3C/svg%3E",
 中國:"%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' id='flag-icons-cn' viewBox='0 0 640 480'%3E%3Cdefs%3E%3Cpath id='cn-a' fill='%23ff0' d='M-.6.8 0-1 .6.8-1-.3h2z'/%3E%3C/defs%3E%3Cpath fill='%23ee1c25' d='M0 0h640v480H0z'/%3E%3Cuse xlink:href='%23cn-a' width='30' height='20' transform='matrix(71.9991 0 0 72 120 120)'/%3E%3Cuse xlink:href='%23cn-a' width='30' height='20' transform='rotate(239 133.7 -44)scale(23.99992 23.99978)'/%3E%3Cuse xlink:href='%23cn-a' width='30' height='20' transform='rotate(-98.1 185.6 -77)scale(24 23.9997)'/%3E%3Cuse xlink:href='%23cn-a' width='30' height='20' transform='rotate(-74 255.4 -107)scale(23.99998 23.99972)'/%3E%3Cuse xlink:href='%23cn-a' width='30' height='20' transform='rotate(-51.3 344.8 -141.8)scale(23.99989 23.99982)'/%3E%3C/svg%3E",
 香港:"%3Csvg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' id='flag-icons-hk' viewBox='0 0 640 480'%3E%3Cpath fill='%23ec1b2e' d='M0 0h640v480H0'/%3E%3Cpath id='hk-a' fill='%23fff' d='M346.3 103.1C267 98 230.6 201.9 305.6 240.3c-26-22.4-20.6-55.3-10.1-72.4l1.9 1.1c-13.8 23.5-11.2 52.7 11.1 71-12.7-12.3-9.5-39 12.1-48.9s23.6-39.3 16.4-49.1q-14.7-25.6 9.3-38.9M307.9 164l-4.7 7.4-1.8-8.6-8.6-2.3 7.8-4.3-.6-8.9 6.5 6.1 8.3-3.3-3.7 8.1 5.6 6.8z'/%3E%3Cuse xlink:href='%23hk-a' transform='rotate(72 312.5 243.5)'/%3E%3Cuse xlink:href='%23hk-a' transform='rotate(144 312.5 243.5)'/%3E%3Cuse xlink:href='%23hk-a' transform='rotate(216 312.5 243.5)'/%3E%3Cuse xlink:href='%23hk-a' transform='rotate(288 312.5 243.5)'/%3E%3C/svg%3E",
 泰國:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-th' viewBox='0 0 640 480'%3E%3Cg fill-rule='evenodd'%3E%3Cpath fill='%23f4f5f8' d='M0 0h640v480H0z'/%3E%3Cpath fill='%232d2a4a' d='M0 162.5h640v160H0z'/%3E%3Cpath fill='%23a51931' d='M0 0h640v82.5H0zm0 400h640v80H0z'/%3E%3C/g%3E%3C/svg%3E",
 法國:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-fr' viewBox='0 0 640 480'%3E%3Cpath fill='%23002654' d='M0 0h213.3v480H0z'/%3E%3Cpath fill='%23fff' d='M213.3 0h213.4v480H213.3z'/%3E%3Cpath fill='%23ce1126' d='M426.7 0H640v480H426.7z'/%3E%3C/svg%3E",
 德國:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-de' viewBox='0 0 640 480'%3E%3Cpath fill='%23ffce00' d='M0 320h640v160H0z'/%3E%3Cpath fill='%23000001' d='M0 0h640v160H0z'/%3E%3Cpath fill='%23dd0000' d='M0 160h640v160H0z'/%3E%3C/svg%3E",
 義大利:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-it' viewBox='0 0 640 480'%3E%3Cg fill-rule='evenodd' stroke-width='1pt'%3E%3Cpath fill='%23fff' d='M0 0h640v480H0z'/%3E%3Cpath fill='%23009246' d='M0 0h213.3v480H0z'/%3E%3Cpath fill='%23ce2b37' d='M426.7 0H640v480H426.7z'/%3E%3C/g%3E%3C/svg%3E",
 加拿大:"%3Csvg xmlns='http://www.w3.org/2000/svg' id='flag-icons-ca' viewBox='0 0 640 480'%3E%3Cpath fill='%23fff' d='M150.2 0h339.7v480H150.2z'/%3E%3Cpath fill='%23d52b1e' d='M0 0h150.2v480H0zm489.9 0H640v480H489.9zM326.2 374l-3-59.7a6.6 6.6 0 0 1 7.6-6.8l59.5 10.4-8-22.1a5 5 0 0 1 1.3-5l65.2-52.8-14.8-7a4.5 4.5 0 0 1-2.4-5.5l13-39.6-37.6 8a4.5 4.5 0 0 1-5-2.6l-7.3-17.1-29.3 31.4a4.5 4.5 0 0 1-7.7-4l14.1-72.8-22.6 13.1a4.5 4.5 0 0 1-6.3-1.9L320 95l-23 45.1a4.5 4.5 0 0 1-6.3 2l-22.6-13.2 14.1 72.9a4.5 4.5 0 0 1-7.7 3.9l-29.3-31.4-7.2 17a4.5 4.5 0 0 1-5 2.7l-37.6-8 12.9 39.6a4.5 4.5 0 0 1-2.4 5.5l-14.7 6.9 65.2 52.7a5 5 0 0 1 1.4 5l-8 22.2 59.4-10.4a6.6 6.6 0 0 1 7.7 6.8l-3.1 59.7z'/%3E%3C/svg%3E"};
const stIco=(n,h)=>`<span class="sti" role="img" aria-label="${esc(n)}" title="${esc(n)}">${h}</span>`;
function stLab(k,n){
 if(k==="platforms"){const s=n.trim().toLowerCase(),b=PLI[PLN[s]||s];if(b)return stIco(n,`<svg class="stbr" viewBox="0 0 24 24" aria-hidden="true"${b[0]?` style="color:${b[0]}"`:""}><path d="${b[1]}"/></svg>`);
  if(n==="巴哈姆特"||n==="動畫瘋")return stIco(n,`<svg class="stbr" viewBox="0 0 24 24" aria-hidden="true" style="color:#1C9CA6">${BAG}</svg>`);if(PLX[n])return stIco(n,ico(PLX[n]))}
 if(k==="region"){if(FLG[n])return stIco(n,`<img class="stf" src="data:image/svg+xml,${FLG[n]}" alt="">`);if(n==="其他")return stIco(n,ico("more"))}
 return optDisp(k,n)}
/* 封面牆：封面在上，名稱和數字在下 */
const stWall=l=>l.length?`<div class="stw">${l.join("")}</div>`:`<p class="meta">—</p>`;
const stTopC=i=>{const u=cvOf(i),n=i.title||t("untitled");return`<button class="stwc" data-id="${esc(i.id)}"><span class="stwp"><span class="stwi k-${colorOf("kind",i.kind)}">${rwBd(i)}${u?`<img src="${esc(u)}" alt="" loading="lazy">`:`<em>${tx(n)}</em>`}</span></span><b>${tx(n)}</b><small>${ico("v_rb_f")}${(+i.rating).toFixed(1)}</small></button>`};
const stIpC=([n,c])=>{const pe=rtype(n)==="person",m=ipOf(n);return`<button class="stwc${pe?" pe":""}${stuC(n)}" data-sip="${esc(n)}"><span class="stwp">${pe&&!CV.get(ipK(n))?`<span class="stwi"><em>${roOf(n).includes("stu")?RI.stu:tx([...n][0])}</em></span>`:serOne(n,m)}</span><b>${tx(n)}</b><small>${tx(`${c} 部`)}</small></button>`};
/* 帶入資料：到 AniList 用名稱查，挑一筆後只填還空著的欄位 */
const AL_Q="query($q:String,$n:Int){Page(perPage:$n){media(search:$q,type:ANIME,sort:SEARCH_MATCH){id format episodes countryOfOrigin title{native romaji english} startDate{year month day} coverImage{medium extraLarge} studios(isMain:true){nodes{name}}}}}";
const AL_FMT={TV:"TVアニメ",TV_SHORT:"TVアニメ",MOVIE:"劇場版",OVA:"OVA・ONA・SP",ONA:"OVA・ONA・SP",SPECIAL:"OVA・ONA・SP"},AL_REG={JP:"日本",CN:"中國",KR:"韓國",TW:"台灣"};
async function alSearch(q,n=8){const r=await fetch("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:AL_Q,variables:{q,n}})});
 if(!r.ok)throw new Error("AniList "+r.status);return(await r.json()).data.Page.media}
/* 已經知道編號時直接拿那一部 */
async function alById(id){const r=await fetch("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:"query($id:Int){Media(id:$id,type:ANIME)"+AL_Q.slice(AL_Q.indexOf("{id format"),-2)+"}",variables:{id}})});return r.ok?(await r.json()).data.Media:null}
const alFill=m=>{const d=m.startDate||{};return{orig:m.title.native||m.title.romaji,kind:"動畫",fmt:AL_FMT[m.format],eps:m.episodes,
 release:d.year?d.year+(d.month?"-"+String(d.month).padStart(2,"0")+(d.day?"-"+String(d.day).padStart(2,"0"):""):""):null,region:m.countryOfOrigin?AL_REG[m.countryOfOrigin]||"其他":null,credits:stAll(m).join("、")}};
function delItems(ids){snap(ids);const n=ids.length;D.items=D.items.filter(i=>!ids.includes(i.id));ids.forEach(i=>SEL.delete(i));save();if(peekId&&ids.includes(peekId)){peekId=null;showPeek(false)}render();toast(t("deletedN",n),true)}

/* peek */
const peek=$("#peek");let snapped=false;
/* 作品頁和加入預覽共用同一份版面（wkBody）和同一份操作（wkOn）。操作一律透過 W 讀寫：WP 是作品頁，直接改資料庫；
   WV 在 90-加入預覽.js，只改草稿，按下 ✓ 才寫進資料庫。新的操作用 wkOn 加，兩邊就會一起有 */
const WKH=[],WP={root:()=>peek,box:()=>peek,it:()=>find(peekId),its:()=>[find(peekId)],key:()=>peekId,shut:()=>closePeek(),snap:c=>snap(c),save:()=>save(),later:()=>later(),
 draw:()=>renderPeek(),done(){save();render();if(peekId)renderPeek()},get p1(){return peek._p1},get rwo(){return peek._rwo},set rwo(v){peek._rwo=v},set p1(v){peek._p1=v},hero:()=>heroInner(find(peekId)),
 has:()=>!!CV.get(peekId),file:f=>setCover(peekId,f),async cover(id,u){await cvSave(id,u);render();if(peekId===id)renderPeek();toast(t("coverSaved"))},rm(){snap([peekId]);render();renderPeek();toast("已移除封面",true)}};
let WKB=null;const wkOn=(ty,fn)=>{WKB?WKB(ty,fn):WKH.push([ty,fn]);peek.addEventListener(ty,e=>fn(e,WP))},wkOf=x=>x.closest&&x.closest("#pvm")?WV:WP;
function showPeek(on){peek.classList.toggle("open",on);peek.setAttribute("aria-hidden",String(!on));$("#scrim").classList.toggle("on",on);document.body.style.overflow=on?"hidden":""}
$("#scrim").addEventListener("click",()=>closePeek());
function openPeek(id,focus){const was=peekId,dir=was&&was!==id?peekDir(was,id):0;peekId=id;showPeek(true);peek.scrollTop=0;render();renderPeek();
 if(dir)slideIn(dir);
 if(focus)setTimeout(()=>{const x=peek.querySelector(".ptitle");x&&x.focus()},40)}
function closePeek(){showPeek(false);peekId=null;closePops("cancel");render()}
/* 動畫：換上一部、下一部時內容左右滑入 */
const SPR=b=>getComputedStyle(document.documentElement).getPropertyValue(b?"--spb":"--sp").trim();
const noMotion=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function inView(r){return r.width>4&&r.height>4&&r.bottom>0&&r.right>0&&r.top<innerHeight&&r.left<innerWidth}
function peekDir(a,b){const i=ORD.indexOf(a),j=ORD.indexOf(b);return i<0||j<0?0:Math.sign(j-i)}
function slideIn(d){if(noMotion())return;[...peek.children].forEach(el=>{if(el.classList.contains("ptop"))return;el.animate([{opacity:0,transform:`translateX(${d*28}px)`},{opacity:1,transform:"none"}],{duration:480,easing:SPR()})})}
function pvInner(it,k){const miss=missing(it).includes(k)&&unfinished(it);return isEmpty(it[k])?(miss?req():`<span class="ph">—</span>`):show(it,k)}
function warnLine(it){return unfinished(it)?`<p class="wline"><span class="wm">${ico("warn")}</span>${tx(t("missing")+missing(it).map(pn).join("、"))}</p>`:""}
function refreshWarn(W=WP){const it=W.it(),r=W.root(),w=r&&r.querySelector(".wslot");if(!it||!w)return;w.innerHTML=warnLine(it);
 const ms=unfinished(it)?missing(it):[];r.querySelectorAll(".pr").forEach(r=>r.classList.toggle("wrow",ms.includes(r.dataset.k)));
 r.querySelector(".ptitle").classList.toggle("wt",!it.title&&unfinished(it))}
function heroRefresh(W=WP){const r=W.root(),h=r&&r.querySelector(".hinfo");if(W.it()&&h)h.innerHTML=W.hero()}
const fit=x=>{x.style.height="auto";x.style.height=x.scrollHeight+"px"};
wkOn("focusin",()=>snapped=false);
peek.addEventListener("toggle",e=>{if(e.target.classList&&e.target.classList.contains("hall"))peek._all=e.target.open;if(e.target.classList&&e.target.classList.contains("plk")&&!e.target.classList.contains("bxpk"))peek._pl=e.target.open},true);
wkOn("input",(e,W)=>{const x=e.target,k=x.dataset.k,it=W.it();if(!k||!it)return;const p=P(k);let v=x.value;
 if(p&&p.t==="number"){v=v===""?null:+v;if(v!=null){if(isNaN(v))return;v=p.max?Math.max(0,Math.min(p.max,Math.round(v*10)/10)):Math.max(0,Math.min(k==="ep"||k==="eps"?EPX:1e9,Math.round(v)))}}
 if(!snapped){W.snap();snapped=true}it[k]=v;if(k==="eps")autoFmt(it,true);if(k==="title")fit(x);W.save();refreshWarn(W);if(["ep","eps","status"].includes(k))heroRefresh(W);W.later()});
wkOn("change",(e,W)=>{const k=e.target.dataset&&e.target.dataset.k;
 /* 評分一律顯示到小數點後一位，5 會變成 5.0 */
 if(k==="rating"){const it=W.it();if(it&&it.rating!=null)e.target.value=(+it.rating).toFixed(1);return}if(k!=="ep"&&k!=="eps")return;const it=W.it();if(autoEp(it,k)){W.save();pxRefresh("status",W);toast(t("autoDone"))}heroRefresh(W)});
wkOn("keydown",(e,W)=>{if(e.target.classList.contains("ptitle")&&e.key==="Enter"){e.preventDefault();e.target.blur()}
 const px=e.target.closest("[data-px]");if(px&&(e.key==="Enter"||e.key===" ")){e.preventDefault();togglePx(px.dataset.px,W)}
});
wkOn("pointermove",(e,W)=>{const r=W.root();if(r.classList.contains("nohov")&&Math.hypot(e.clientX-r._hx,e.clientY-r._hy)>4)r.classList.remove("nohov")});
peek.addEventListener("click",async e=>{const x=e.target;
 if(x.closest("[data-pclose]"))return closePeek();
 const n=x.closest("[data-pnav]");if(n){const i=ORD.indexOf(peekId)+ +n.dataset.pnav;if(ORD[i])openPeek(ORD[i]);return}});
wkOn("click",(e,W)=>{const x=e.target;
 const hk=x.closest("[data-hk]");if(hk){const it=W.it();if(it)openPicker(hk,[it],hk.dataset.hk);return}
 const px=x.closest("[data-px]");
 if(px){togglePx(px.dataset.px,W);const r=W.root();
  /* 用滑鼠點的：選單收合後列會往上移，Safari 不會更新滑鼠所在的那格，反白和底線會卡住。
     先放掉焦點，滑鼠真的動了才恢復反白 */
  if(e.detail&&!r.querySelector(".pxp.open")){const a=document.activeElement;if(a&&r.contains(a)&&a.matches(".pv"))a.blur();r.classList.add("nohov");r._hx=e.clientX;r._hy=e.clientY}return}
});
/* inline option rows inside the entry window */
let pxSnap=false;
function togglePx(k,W=WP){const it=W.it(),r=W.root();if(!it)return;const cur=r.querySelector(".pxp.open"),ck=cur&&cur.dataset.for;
 if(cur){cur.classList.remove("open");const b=r.querySelector(`[data-px="${ck}"]`);if(b)b.setAttribute("aria-expanded","false")}
 if(!k||k===ck)return;pxSnap=false;fillPx(k,W);const box=r.querySelector(`.pxp[data-for="${k}"]`);if(!box)return;
 box.classList.add("open");r.querySelector(`[data-px="${k}"]`).setAttribute("aria-expanded","true");
 {const f=box.querySelector(".dpyi");if(f&&!coarse())setTimeout(()=>f.focus({preventScroll:true}),60);setTimeout(()=>box.scrollIntoView({block:"nearest",behavior:"smooth"}),80)}}
function fillPx(k,W=WP){const it=W.it(),box=W.root().querySelector(`.pxp[data-for="${k}"] .pxi`);if(!it||!box)return;
 datePad(box,k,it[k]||"",{change:v=>{const it2=W.it();if(!it2||v===(it2[k]||""))return;if(!pxSnap){W.snap();pxSnap=true}it2[k]=v;W.save();pxRefresh(k,W)},done:()=>togglePx(null,W)})}
function pxRefresh(k,W=WP){heroRefresh(W);const b=W.root().querySelector(`[data-px="${k}"]`);if(b)b.innerHTML=pvInner(W.it(),k);refreshWarn(W);W.later()}



wkOn("change",(e,W)=>{if(e.target.matches("[data-cvfile]")&&e.target.files[0])W.file(e.target.files[0])});
document.addEventListener("paste",e=>{const W=PV?WV:peekId&&peek.classList.contains("open")?WP:null;if(!W)return;const f=[...(e.clipboardData&&e.clipboardData.files||[])].find(f=>f.type.startsWith("image/"));if(f){e.preventDefault();W.file(f)}});

/* main interactions */
const out=$("#out");
out.addEventListener("click",e=>{const x=e.target;
 if(x.closest("th[data-col]"))return;
 if(x.closest("[data-clearf]")){V().filters=[];Q="";$("#q").value="";save();return render()}
 const rs=x.closest("[data-rstats]");if(rs)return openStats(+rs.dataset.rstats);
 const sm=x.closest("[data-smore]");if(sm){const v=V();v.expanded=v.expanded||{};v.expanded[sm.dataset.smore]=!v.expanded[sm.dataset.smore];save();return render()}
 const ln=x.closest("[data-lane]");if(ln){const v=V();v.collapsed=v.collapsed||{};v.collapsed[ln.dataset.lane]=!v.collapsed[ln.dataset.lane];save();return laneTurn(ln.dataset.lane,render)}
 const jb=x.closest("[data-jump]");if(jb)return jumpIP(jb.dataset.jump);
 const td=x.closest("td[data-k]");if(td){const id=td.closest("tr").dataset.id,it=find(id),k=td.dataset.k,p=P(k);if(!it)return;
  if(k==="title")return openPeek(id);
  if(p.t==="id")return openPeek(id);
  if(OPTT.includes(p.t))return openPicker(td,[it],k);
  if(p.t==="date")return openDateEd(td,it,k);
  return openTextEd(td,it,k)}
 const r=x.closest("[data-id]");if(r)openPeek(r.dataset.id)});
out.addEventListener("dragstart",e=>{const c=e.target.closest(".bc");if(c){e.dataTransfer.setData("text/plain",c.dataset.id);e.dataTransfer.effectAllowed="move"}});
out.addEventListener("dragover",e=>{const gc=e.target.closest(".ac[data-id]");if(gc&&[...e.dataTransfer.types].includes("Files")){e.preventDefault();document.querySelectorAll(".gc.drop,.ac.drop").forEach(y=>y!==gc&&y.classList.remove("drop"));gc.classList.add("drop");return}
 const z=e.target.closest(".dz");if(!z)return;e.preventDefault();document.querySelectorAll(".dz.over").forEach(y=>y!==z&&y.classList.remove("over"));z.classList.add("over")});
out.addEventListener("dragleave",e=>{const z=e.target.closest(".dz");if(z&&!z.contains(e.relatedTarget))z.classList.remove("over")});
out.addEventListener("drop",e=>{const gc=e.target.closest(".ac[data-id]"),f=imgOf(e.dataTransfer);if(gc&&f){e.preventDefault();gc.classList.remove("drop");return setCover(gc.dataset.id,f)}
 const z=e.target.closest(".dz");if(!z)return;e.preventDefault();const v=V(),it=find(e.dataTransfer.getData("text/plain"));
 if(!it)return render();const g=z.dataset.g,sg=z.dataset.sg;
 if((it[v.group]||"")===g&&(sg==null||(it[v.sub]||"")===sg))return render();
 snap();it[v.group]=g;if(sg!=null&&v.sub)it[v.sub]=sg;autoEp(it,v.group);save();render();if(peekId===it.id)renderPeek();toast(t("moved",it.title||t("untitled"),[g,sg].filter(y=>y!=null&&y!=="").join("、")),true)});

/* header, toolbar, fab */
$("#sts").addEventListener("click",e=>{const b=e.target.closest("[data-st]");if(!b)return;if(STATS!=null){STATS=null;document.body.classList.remove("stm")}const v=V(),s=b.dataset.st,i=v.filters.findIndex(f=>f.k==="status");
 if(i>=0&&v.filters[i].v.length===1&&v.filters[i].v[0]===s)v.filters.splice(i,1);else if(i>=0)v.filters[i].v=[s];else v.filters.push({k:"status",v:[s]});save();render();anim($("#out"))});
/* 用一條看不見的線判斷分頁列是否已經貼頂；出現的那行不佔高度，所以不會來回跳 */
new IntersectionObserver(([e])=>document.body.classList.toggle("stuck",!e.isIntersecting&&e.boundingClientRect.top<0)).observe($("#tsen"));
/* ---------- 滑動選單 ----------
   所有分段控制共用這一套：選取的底色是選項自己的 ::after（樣式在 style.css 的「分段控制」），換選項時從舊位置滑到新位置。
   換選項可能只是換 class，也可能整塊重畫，所以由這裡統一觀察，各處不用自己寫動畫。
   要新增一個：用 class="seg"，選項用 class="pill" 加一個 data-*，選取的加 on 和 aria-pressed。放在 shadow root 裡的要再呼叫 segWatch(root)。 */
const SEGQ=".seg,.qarow,.qatabs,.ipty,.jlmd,.sms",SEGE={duration:320,easing:"cubic-bezier(.3,.7,.2,1)"},SEGR=[],SEGL=new Map();
const segOn=b=>b.matches(".on,.sel,[aria-pressed=true],[aria-selected=true]"),segName=b=>b.textContent.trim()||b.getAttribute("aria-label")||"";
const segBox=b=>b.offsetWidth?{x:b.offsetLeft,y:b.offsetTop,w:b.offsetWidth,h:b.offsetHeight}:null;
/* 重畫後靠選項的 data-* 認出是同一個選單；每個選項的值都一樣時（同一部作品），值也算進去 */
function segRead(c){const bs=[...c.children].filter(b=>b.matches("button"));if(bs.length<2)return null;const z=bs[bs.length-1],k=Object.keys(z.dataset)[0],v=z.dataset[k],on=bs.filter(segOn);
 return{key:k+(bs[0].dataset[k]===v?"="+v:""),bs,on,names:on.map(segName),box:null,run:null}}
/* 滑到一半又換選項時，從當下的位置接著滑 */
function segNow(s){const r=s.run,p=r&&r.a.effect.getComputedTiming().progress;if(p==null)return s.box;const o={};for(const k in r.to)o[k]=r.from[k]+(r.to[k]-r.from[k])*p;return o}
function segRun(s,b,from,to,at){const a=b.animate([{inset:`${from.y-to.y}px ${to.x+to.w-from.x-from.w}px ${to.y+to.h-from.y-from.h}px ${from.x-to.x}px`},{inset:"0px"}],{...SEGE,pseudoElement:"::after"});if(at)a.currentTime=at;s.run={a,from,to}}
function segStep(s,o){const b=s.on[0],same=s.names.join("\n")===o.names.join("\n");
 if(same){s.box=o.box;s.run=o.run;if(o.run&&b!==o.on[0]&&o.run.a.playState==="running")segRun(s,b,o.run.from,o.run.to,o.run.a.currentTime);return}
 if(noMotion())return;
 if(s.on.length===1&&o.on.length===1){const from=segNow(o),to=segBox(b);if(from&&to){s.box=to;segRun(s,b,from,to)}return}
 /* 可以複選的：多選的浮現，取消的淡出 */
 for(const x of s.bs){const n=segName(x),is=s.on.includes(x),was=o.names.includes(n);if(is&&!was)x.animate([{opacity:0,transform:"scale(.86)"},{opacity:1,transform:"none"}],{...SEGE,pseudoElement:"::after"});else if(!is&&was)x.animate([{backgroundColor:"var(--seg)"},{backgroundColor:"transparent"}],SEGE)}}
const segEach=f=>{for(const r of SEGR)for(const c of r.querySelectorAll(SEGQ))f(c)};
function segTick(){const gone=new Map();for(const[c,s]of SEGL)if(!c.isConnected){gone.set(s.key,s);SEGL.delete(c)}
 segEach(c=>{const s=segRead(c);if(!s)return;const o=SEGL.get(c)||gone.get(s.key);if(o)segStep(s,o);SEGL.set(c,s)})}
/* 操作前先量好目前的位置（視窗大小可能變過） */
const segSnap=()=>{for(const s of SEGL.values())if(s.on.length===1&&s.on[0].isConnected)s.box=segBox(s.on[0])};
const segObs=new MutationObserver(segTick);
function segWatch(root){SEGR.push(root);segObs.observe(root,{subtree:true,childList:true,attributes:true,attributeFilter:["class","aria-pressed","aria-selected"]});segTick()}
for(const e of["click","keydown","change"])addEventListener(e,segSnap,true);
segWatch(document.body);
/* ---------- 展開和收起 ----------
   所有 <details> 共用這一套，高度用 JS 算，Safari、Firefox、Chrome 都一樣滑順。
   不要改回 interpolate-size 或 ::details-content，那只有 Chromium 會動。新的 <details> 不用另外設定。
   收起的途中 open 還在，多一個 fshut 讓箭頭先轉回去；程式要收起時呼叫 foldTo(d,false) */
const FOLD=new WeakMap(),FOLDE={duration:380,easing:"cubic-bezier(.22,1,.36,1)"};
const foldShut=d=>{const s=d.querySelector(":scope>summary"),c=getComputedStyle(d),p=parseFloat(c.paddingBottom)+parseFloat(c.borderBottomWidth);return s.getBoundingClientRect().bottom-d.getBoundingClientRect().top+p+(p?parseFloat(getComputedStyle(s).marginBottom):0)};
function foldTo(d,on){const o=FOLD.get(d);if((o?o.on:d.open)===on)return;
 if(noMotion()||!d.animate||!d.offsetHeight){if(o)o.a.cancel();FOLD.delete(d);d.classList.remove("fshut");d.open=on;return}
 const h0=d.getBoundingClientRect().height;if(o)o.a.cancel();d.open=true;d.classList.toggle("fshut",!on);
 const h1=on?d.getBoundingClientRect().height:foldShut(d);d.style.overflow="hidden";
 const a=d.animate([{height:h0+"px"},{height:h1+"px"}],{...FOLDE,fill:"forwards"}),r={a,on};FOLD.set(d,r);
 a.onfinish=()=>{if(FOLD.get(d)!==r)return;FOLD.delete(d);if(!on)d.open=false;d.classList.remove("fshut");d.style.overflow="";a.cancel()};
 a.oncancel=()=>{if(FOLD.get(d)===r){FOLD.delete(d);d.style.overflow=""}}}
/* 展開一段時不要自動收起其他段：兩段同時一開一合，整個畫面會上下蠕動（Ming，2026-12-24） */
document.addEventListener("click",e=>{const s=e.target.closest&&e.target.closest("summary"),d=s&&s.parentElement;if(!d||d.tagName!=="DETAILS"||e.defaultPrevented||e.target.closest("a,button,input"))return;e.preventDefault();
 const o=FOLD.get(d);foldTo(d,!(o?o.on:d.open))});
/* 箭頭：收合朝下（0 度），打開朝上（180 度），來回都從左邊轉。一律用 0 和 180 度，不要用 -180，會從右邊轉。
   評分的分組打開時整組會重畫，箭頭是新的元素，所以從舊箭頭當下的角度接著轉 */
function laneTurn(k,draw){const q=()=>[...document.querySelectorAll("[data-lane]")].find(b=>b.dataset.lane===k),ch=()=>{const b=q();return b&&b.querySelector(".rch")},o=ch(),m=o&&new DOMMatrix(getComputedStyle(o).transform),a=m&&(Math.atan2(m.b,m.a)*180/Math.PI+360)%360;draw();
 const n=ch();if(!n||a==null||noMotion()||!n.animate)return;n.animate([{transform:`rotate(${a}deg)`},{transform:`rotate(${n.classList.contains("up")?180:0}deg)`}],FOLDE)}
/* Netflix 觀看紀錄：讀 Netflix 下載的 CSV，配對到作品，先列出要改什麼，勾選的才套用 */
const NFSEA=/^(?:(?:Season|Series|Part|Volume|Collection|Chapter)\s+\d+|.*\bSTAGE\b|Limited Series|第\s*[\d一二三四五六七八九十]+\s*[季部]|限定影集|迷你影集)$/i;
const nfCaps=x=>/^[A-Z0-9][A-Z0-9 '’.\-!&]{3,}$/.test(x)&&/[A-Z]{3}/.test(x);
function nfCSV(text){const rows=[];let row=[],f="",q=false;text=text.replace(/^﻿/,"");
 for(let i=0;i<text.length;i++){const c=text[i];if(q){if(c==='"'){if(text[i+1]==='"'){f+='"';i++}else q=false}else f+=c;continue}
  if(c==='"')q=true;else if(c===","){row.push(f);f=""}else if(c==="\n"||c==="\r"){if(c==="\r"&&text[i+1]==="\n")i++;row.push(f);f="";if(row.some(x=>x!==""))rows.push(row);row=[]}else f+=c}
 row.push(f);if(row.some(x=>x!==""))rows.push(row);return rows}
function nfParse(text){const rows=nfCSV(text),h=(rows.shift()||[]).map(x=>x.trim().toLowerCase());
 /* 一般下載的只有 Title、Date；完整個人資料裡的 ViewingActivity.csv 有開始時間（UTC）和播放長度 */
 const ti=h.findIndex(x=>/^title$|標題|名稱|片名/.test(x)),st=h.indexOf("start time"),di=st>=0?st:h.findIndex(x=>/^date$|日期/.test(x));if(ti<0||di<0||!rows.length)throw 0;
 const du=h.indexOf("duration"),sv=h.indexOf("supplemental video type"),secs=x=>{const m=/^(\d+):(\d+):(\d+)$/.exec(String(x||"").trim());return m?+m[1]*3600+ +m[2]*60+ +m[3]:null};
 let raw=rows.filter(r=>sv<0||!String(r[sv]||"").trim()).map(r=>{let d=String(r[di]||"").trim();
  if(st>=0){const x=new Date(d.replace(" ","T")+"Z");if(!isNaN(x))d=`${x.getFullYear()}-${p2(x.getMonth()+1)}-${p2(x.getDate())}`}
  return[r[ti]||"",d,du>=0?secs(r[du]):null]}).filter(r=>r[0]&&r[1]);
 /* 同一天同一集分好幾段播放的合成一筆，長度加起來 */
 if(du>=0){const m=new Map();for(const r of raw){const k=r[0]+"\n"+r[1],o=m.get(k);if(o)o[2]=(o[2]||0)+(r[2]||0);else m.set(k,[...r])}raw=[...m.values()]}
 const nums=raw.map(r=>r[1].split(/[\/.\-年月日]/).filter(Boolean).map(Number)),dmy=nums.some(n=>n.length===3&&n[0]<=31&&n[0]>12&&n[2]<100);
 const iso=n=>{if(n.length!==3||n.some(isNaN))return"";let[y,m,d]=n[0]>31?[n[0],n[1],n[2]]:dmy?[n[2],n[1],n[0]]:[n[2],n[0],n[1]];if(y<100)y+=2000;return m>=1&&m<=12&&d>=1&&d<=31?`${y}-${p2(m)}-${p2(d)}`:""};
 /* 單部電影的名字（像 Joker）也出現在「Joker: Folie à Deux」這種名字前面時，後者也當成另一部電影 */
 const nfSplit=x=>x.split(/:\s+|：\s*/),films=new Set(raw.map(r=>r[0]).filter(x=>nfSplit(x).length===1));
 const G=new Map(),plays=[];raw.forEach(([title,_,dur],k)=>{const d=iso(nums[k]);if(!d)return;const ps=nfSplit(title);let show=ps[0],sea="",ep=null;
  const j=ps.findIndex((x,n)=>n>=1&&n<ps.length-1&&NFSEA.test(x));
  if(j>=1){show=ps.slice(0,j).join(": ");sea=ps[j];ep=ps.slice(j+1).join(": ")}
  else if(ps.length>=3&&nfCaps(ps[1])){sea=ps[1];ep=ps.slice(2).join(": ")}
  else if(ps.length===2&&films.has(ps[0]))show=title;
  else if(ps.length>=2)ep=ps.slice(1).join(": ");
  const key=show+"｜"+sea;let g=G.get(key);if(!g){g={key,show,sea,eps:new Set(),n:0,first:d,last:d,film:true};G.set(key,g)}
  g.n++;if(ep!=null){g.eps.add(ep);g.film=false}if(d<g.first)g.first=d;if(d>g.last)g.last=d;plays.push([d,key,ep,dur])});
 /* Netflix 的檔案新的在上面；開啟紀錄存成舊的在前 */
 return{n:raw.length,groups:[...G.values()].sort((a,b)=>b.last.localeCompare(a.last)),plays:st>=0?plays.sort((a,b)=>a[0].localeCompare(b[0])):plays.reverse()}}
/* 動畫瘋：用書籤匯出的 CSV，欄位是作品、集數、觀看時間、網址。同一集只有最後一次的時間，而且只有最近一年
   組別的 key 多一段「動畫瘋」，跟 Netflix 分開；片名裡的季別切出來放在 sea，配音版本和原版算同一部 */
const BAP="巴哈姆特",isBa=k=>String(k).split("｜")[2]==="動畫瘋";
const baSplit=s=>{s=s.replace(/\s*\[[^\]]*(?:配音|語版?)\]\s*/g," ").trim();const m=/^(.+?)\s*((?:第\s*[\d一二三四五六七八九十]+\s*[季期]|(?:Season|Part)\s*\d+|\d+(?:st|nd|rd|th)\s+Season|最終季|\[[^\]]+\]).*)$/i.exec(s);return m?[m[1],m[2].replace(/[[\]]/g,"").trim()]:[s,""]};
function baParse(rows){const h=rows[0].map(x=>x.trim()),[ti,ei,di]=["作品","集數","觀看時間"].map(x=>h.indexOf(x));if(ti<0||ei<0||di<0)throw 0;
 const G=new Map(),plays=[];let n=0,d0="";for(const r of rows.slice(1)){const d=(/^\d{4}-\d\d-\d\d/.exec(r[di]||"")||[])[0],nm=String(r[ti]||"").trim();if(!d||!nm)continue;n++;if(!d0||d<d0)d0=d;
  const[show,sea]=baSplit(nm),e=String(r[ei]||"").trim(),film=e==="電影"||!e&&/^劇場版|電影版/.test(nm),ep=film?null:/^\d/.test(e)?`第 ${+e} 集`:e||"單集",key=`${show}｜${sea}｜動畫瘋`;let g=G.get(key);
  if(!g){g={key,show,sea,ba:true,eps:new Set(),n:0,first:d,last:d,film,ns:[],sp:/特別|OVA|OAD|SP|番外/i.test(sea)};G.set(key,g)}
  /* 6.5 這種總集篇不算進已看集數 */
  g.n++;if(ep!=null){g.film=false;if(!/\./.test(e))g.eps.add(ep);if(/^\d+$/.test(e))g.ns.push(+e)}if(d<g.first)g.first=d;if(d>g.last)g.last=d;plays.push([d,key,ep,null])}
 /* 記錄最早那一個月開始、又沒有第一集的，前面幾集多半已經超過一年：不填開始日期 */
 for(const g of G.values()){if(!g.film&&!g.eps.size)g.eps.add("單集");g.cut=!g.film&&g.ns.length>0&&Math.min(...g.ns)>1&&plDiff(d0,g.first)<=31}
 return{n,ba:true,groups:[...G.values()].sort((a,b)=>b.last.localeCompare(a.last)),plays:plays.sort((a,b)=>a[0].localeCompare(b[0]))}}
const nfPn=g=>g.ba?BAP:"Netflix";
/* 已看集數：接著已看的集數往下數到斷掉為止；前面幾集不在記錄裡的，當作都看過。集數接續上一季的（13 到 24）照筆數算 */
const nfEpN=(g,eps,ep)=>{const h=new Set(g.ns);let r=g.cut?Math.min(...h)-1:+ep||0;while(h.has(r+1))r++;return g.ba&&!(eps>0&&r>eps)?Math.max(r,g.eps.size):g.eps.size};
const nfSeaN=g=>cvSeason(g.sea)||0,itSeaN=i=>cvSeason(i.orig)||cvSeason(i.title)||0;
const nfNames=i=>[...String(i.orig||"").split(" / "),i.title].filter(Boolean).map(x=>cvNorm(moBase(x)));
/* 從一群候選裡挑季數對得上的；只剩一個才算確定 */
function nfPickSea(g,cs){const sn=nfSeaN(g);if(!cs.length)return null;
 let c=sn?cs.filter(i=>itSeaN(i)===sn||sn===1&&!itSeaN(i)):cs.filter(i=>itSeaN(i)<=1);if(!c.length)c=sn?[]:cs;if(!c.length)return null;
 return{id:c[0].id,sure:c.length===1&&(!sn||itSeaN(c[0])===sn||sn===1)}}
function nfText(g){const nm=cvNorm(cvBase(g.show));if(nm.length<2)return null;return nfPickSea(g,D.items.filter(i=>nfNames(i).some(x=>x===nm||x.length>=4&&nm.length>=4&&cvDice(x,nm)>=.85)))}
/* 英文名對不到時：到英文維基百科搜，拿它連到的日文條目名稱，再跟原文名稱比 */
async function nfWiki(g){const q0=g.show+(g.sea&&!NFSEA.test(g.sea)?" "+g.sea:"");
 for(const q of [q0+(g.film?" film":" TV series"),q0]){const p=await nfWikiQ(g,q);if(p)return p}return null}
async function nfWikiQ(g,q){
 const r=await wikiQ("en.wikipedia.org",{action:"query",generator:"search",gsrsearch:q,gsrlimit:"3",gsrnamespace:"0",prop:"langlinks",lllimit:"max",redirects:"1"});
 const pages=((r&&r.query&&r.query.pages)||[]).sort((a,b)=>(a.index||0)-(b.index||0));
 /* 英文條目連到的日文、中文條目名稱，跟原文名稱、片名比 */
 for(const pg of pages){for(const l of (pg.langlinks||[]).filter(l=>l.lang==="ja"||l.lang==="zh")){const jn=cvNorm(cvBase(cvParen(l.title)));if(jn.length<2)continue;
  const cs=D.items.filter(i=>nfNames(i).some(x=>x===jn||jn.length>=3&&(x.includes(jn)||jn.includes(x)&&x.length>=3)||cvDice(x,jn)>=.8));const p=nfPickSea(g,cs);if(p)return p}}
 return null}
/* 一部作品要改什麼：同一部作品配到好幾組（像分段記錄）時合在一起算，只填還空著的欄位 */
function nfPlan(it,gs){if(isBox(it))return{};const pf=nfPn(gs[0]),cut=gs.some(g=>g.cut),c={},first=gs.map(g=>g.first).sort()[0],last=gs.map(g=>g.last).sort().slice(-1)[0];
 /* 早就看完、這次是重看：日期、集數和狀態都不動 */
 if(it.status==="已完成"&&it.end&&tkey(it.end)<tkey(first)){if(!(it.platforms||[]).includes(pf))c.pf=true;return c}
 /* 兩邊的資料合起來（聯集）：開始時間取比較早的，空著的欄位補上，原本有的不覆蓋 */
 const earlier=(a,b)=>!a||tkey(b)<tkey(a);
 if(gs.every(g=>g.film)){if(earlier(it.start,first))c.start=first;if(!it.end)c.end=last;if(it.status!=="已完成")c.status="已完成"}
 else{const n=gs.reduce((a,g)=>a+nfEpN(g,it.eps,it.ep),0);
  if(it.start&&earlier(it.start,first)&&!/[,、]/.test(it.start))c.start=first;
  if(!it.start&&!cut)c.start=gs.length>1&&new Set(gs.map(g=>g.sea)).size>1?[...gs].sort((a,b)=>a.first.localeCompare(b.first)).map(g=>g.first).join(", "):first;
  if(n>(it.ep||0)){c.ep=it.eps>0?Math.min(n,it.eps):n;if(c.ep===(it.ep||0))delete c.ep}
  const ep=c.ep!=null?c.ep:it.ep;if(it.status==="未開始"&&n>0)c.status="進行中";
  if(it.eps>0&&ep>=it.eps){if(!it.end)c.end=last;if(it.status!=="已完成")c.status="已完成"}}
 if(!(it.platforms||[]).includes(pf))c.pf=true;return c}
const nfDesc=c=>[c.start&&`${t("nfStart")} ${ddisp(c.start)}`,c.end&&`${t("nfEnd")} ${ddisp(c.end)}`,c.ep!=null&&`${t("nfEp")} ${c.ep}`,c.status&&`${t("nfSt")} ${c.status}`,c.pf&&t("nfPf")].filter(Boolean).join(" · ");
/* ---------- 不在資料庫的作品：自動找資料。勾選後連同封面、類別、集數和關聯一起加入 ----------
   g.c 是搜尋結果（有這個欄位就是新作品），g.ci 是選到的一筆（-1 只加入名稱），g.ok 是確定同一部，g.sea2 是那一季的資料 */
const nfY=c=>yOf(c.x.f&&c.x.f.release),nfK=c=>c.g==="w"?"":c.x.f.kind,nfFilm=c=>c.g==="m"?c.x.mv:c.g==="a"?c.x.f.fmt==="劇場版":false,nfLab=c=>`${c.title}${nfK(c)||nfY(c)?`（${[nfK(c),nfY(c)].filter(Boolean).join(" ")}）`:""}`;
const nfNo=g=>/^(?:Season|Series)\b/i.test(g.sea)?+(g.sea.match(/\d+/)||[0])[0]:cvSeason(g.sea);
/* 名稱真的相同才算；中文搜尋對不到台灣譯名時，標題只是帶入搜尋的字，不能拿來比 */
const nfTs=c=>{const m=c.x.m;return[...(c.g==="a"||c.g==="t"?(c.x.zh?[c.title]:[]):[c.title]),c.orig,...(c.g==="w"?[c.x.en,c.x.ja]:[]),...(m?[m.title.romaji,m.title.english]:[])].filter(Boolean)};
function nfCands(g,r){const n=nfNo(g),q=cvNorm(moBase(g.show)),l=[];
 for(const c of qaCands(r)){if(g.ba&&nfK(c)&&nfK(c)!=="動畫")continue;if(c.g==="a"&&!g.film){if(dxAn(c.x)!==(n||1)){if(dxAn(c.x)>1)continue;c.b=1}}
  c.film=nfFilm(c);if(c.g!=="w"&&c.film!==g.film)continue;if(!c.film){const b=moBase(c.title);if(b&&cvNorm(b)!==cvNorm(c.title))c.title=b}if(c.b)c.orig=moBase(c.orig)||c.orig;const ns=nfTs(c).map(x=>cvNorm(moBase(x)));c.eq=ns.includes(q);c.like=c.eq||ns.some(x=>x.length>3&&q.length>3&&(x.startsWith(q)||q.startsWith(x))||cvDice(x,q)>=.7);if(c.like)l.push(c)}
 /* 不同來源的同一部只留一筆：類別相同，名稱相同，年份相差不到兩年 */
 const out=[];for(const c of l.sort((a,b)=>b.eq-a.eq||(a.g==="w")-(b.g==="w")||(a.b||0)-(b.b||0))){const y=nfY(c),ns=nfTs(c).map(x=>cvNorm(moBase(x)));
  if(out.some(o=>(c.g==="w"||nfK(o)===nfK(c))&&(n>1||o.b||c.b||!y||!nfY(o)||Math.abs(y-nfY(o))<2)&&nfTs(o).some(x=>ns.includes(cvNorm(moBase(x))))))continue;out.push(c)}
 return out.slice(0,8)}
/* 同一個名稱只搜尋一次，各季共用。AniList 有次數限制，所以排隊問 */
async function nfFindAll(J,only){const by=new Map();for(const g of only||J.gs)if(g.c&&g.busy){const k=g.show+"|"+g.film;by.has(k)?by.get(k).push(g):by.set(k,[g])}
 await qaPool([...by.values()].map(l=>async()=>{if(NF!==J&&!J.go)return;let r=null;try{r=await qaSearch(l[0].show.replace(/\s*[:：]\s*$/,""),nfGate,l[0].ba||undefined)}catch(e){}
  for(const g of l){if(!g.c)continue;g.err=!r||r.err&&!qaCands(r).length;g.c=r?nfCands(g,r):[];const eq=g.c.filter(c=>c.eq);g.ci=g.c.length?0:-1;g.ok=eq.length===1&&eq[0].g!=="w";if(g.ci>=0)await nfDet(g);if(g.ba)g.dup=baDup(g,J);g.busy=false;if(g.made)nfFill(g,g.made,J);nfRe(g)}}),3)}
/* 台灣片名跟資料庫不同、原文名稱相同的，提醒可能已經有了 */
function baDup(g,J){const c=g.c&&g.c[g.ci];if(!c||!c.orig)return null;const o=cvNorm(moBase(c.orig)),n=nfNo(g)||1;return D.items.find(i=>i.kind==="動畫"&&(i.fmt==="劇場版")===g.film&&(itSeaN(i)||1)===n&&String(i.orig||"").split(" / ").some(x=>cvNorm(moBase(x))===o))||null}
let nfGt=Promise.resolve();const nfGate=f=>{const p=nfGt.then(f);nfGt=p.catch(()=>{}).then(()=>sleep(window.FPMS??2100));return p};
/* 選到的那一季有幾集、哪天首播 */
async function nfDet(g){const c=g.c&&g.c[g.ci];if(!c||c.g!=="t"&&(c.g!=="m"||c.x.mv))return;if(!c.e)c.e={g:c.g,x:c.x,d:{title:c.title,kind:c.x.f.kind,status:"",platforms:[],eps:null},o:"{}"};await pvSea(c.e)}
const nfSs=c=>c&&c.e&&c.e.sea||[],nfOne=g=>{const s=nfSs(g.c[g.ci]),n=nfNo(g);return s.find(x=>x.n===n)||s.length===1&&n<2&&s[0]||null};
/* 名稱照資料庫的寫法：有好幾季的是「名稱 S1」 */
function nfName(g,J){const c=g.c[g.ci],n=nfNo(g),b=c.title;if(g.film||!n)return b;return n>1||nfSs(c).length>1||J.gs.some(o=>o!==g&&o.show===g.show&&nfNo(o)>1)||D.items.some(i=>/\sS\d+$/.test(i.title)&&cvNorm(moBase(i.title))===cvNorm(b))?`${b} S${n}`:b}
function nfInfo(g){const c=g.c[g.ci],f=c.x.f||{},s=nfOne(g),e=s?s.eps:c.g==="a"&&!c.b&&f.eps;return[f.kind==="動畫"?f.fmt||"動畫":f.kind,c.b?"":yOf(s&&s.release||f.release),!g.film&&e>1?`${e} 集`:"",c.g==="a"&&!c.b&&f.credits].filter(Boolean).join(" · ")}
/* 把找到的資料寫進剛加入的作品。集數、狀態只在知道總集數後補上 */
function nfFill(g,id,J){const it=typeof id==="object"?id:find(id),c=g.c&&g.c[g.ci];if(!it||!c||g.busy&&!g.ok&&g.made)return;const f=c.x.f||{},s=nfOne(g),op=(k,v)=>v&&(!P(k)||!OPTT.includes(P(k).t)||P(k).o.some(o=>o[0]===v))?v:"";
 it.title=nfName(g,J);if(c.orig)it.orig=c.orig;if(op("kind",f.kind))it.kind=f.kind;it.fmt=it.kind==="動畫"?op("fmt",f.fmt)||(g.film?"劇場版":"TVアニメ"):"";if(op("region",f.region))it.region=f.region;
 it.release=(c.b?"":nfSs(c).length?s&&s.release:(c.g==="t"||c.g==="m"&&!c.x.mv)&&nfNo(g)>1?"":f.release)||"";const e=s?s.eps:c.g==="a"&&!c.b?f.eps:null;
 if(!g.film&&e>0){it.eps=e;if(g.ba)it.ep=Math.min(e,nfEpN(g,e));if(nfEpN(g,e)>=e){it.ep=e;it.status="已完成";it.end=it.end||g.last}}filmEps(it)}
/* 匯入之後在背景補封面和關聯；還沒找到資料的，找到再補 */
async function nfAfter(J,mk){for(const[g,id]of mk)if(g.busy)g.made=id;save();
 const one=async([g,id])=>{while(g.busy)await sleep(300);const c=g.c&&g.c[g.ci],it=find(id);if(!it||!c||g.made&&!g.ok)return;try{const u=await dxCover(c.g,c.x,it,nfOne(g),c.b);if(u&&find(id)&&!CV.get(id))await cvSave(id,u)}catch(e){}
  try{const l=await dxRel(it,c.g,c.x,it.kind==="動畫"?nfGate:null,c.b),cur=find(id);if(cur){for(const p of l)if(!p.ask)for(const r of p.rs)crTag(cur,p.n,r)}}catch(e){}save();render();if(peekId===id)renderPeek()};
 await qaPool(mk.map(m=>()=>one(m)),3);J.go=false}
let NF=null;const nfm=$("#nfm");
function nfDraw(){if(NF&&NF.phase==="ready")return nfReady();const box=nfm.querySelector(".nfbox"),ti=t(NF&&NF.ba?"baTitle":"nfTitle"),head=dxHd(ti);nfm.setAttribute("aria-label",ti);if(NF&&NF.ba&&NF.phase==="pick")return baPick(box,head);
 if(!NF||NF.phase==="pick"){box.innerHTML=head+`<div class="nfsc"><p>${tx(t("nfHow"))}</p><div class="cga"><button class="fb pri" data-nfpick>${tx(t("nfPick"))}</button></div></div>`;return}
 if(NF.phase==="match"){box.innerHTML=dxHd(ti,winCnt(NF.i,NF.gs.length))+`<div class="nfsc">${winBusy((NF.gs[NF.i]||{}).show||"",pgBar("nf",NF.i,NF.gs.length))}</div>`;return}}
winReg(nfm,{l:"匯入 Netflix 觀看記錄",shut:()=>{nfm.classList.remove("open");NF=null},dirty:()=>NF&&NF.phase==="ready"&&(NF.hand||NF.gs.some(g=>g.on))&&["捨棄這次匯入？","資料庫不會改變，之後可以重新選擇檔案。"]});
function nfImport(){NF={phase:"pick"};nfDraw();nfm.classList.add("open")}
async function nfLoad(text){let p;const bad=()=>{if(!NF||!NF.ba||NF.phase!=="pick")return toast(t("nfBad"));const e=nfm.querySelector(".bae");e.innerHTML=ico("warn")+`<span>${tx(t("baBad"))}</span>`;e.scrollIntoView({block:"nearest"})};/* 兩種檔案都認得，選錯入口也能匯入 */try{const rows=nfCSV(text);p=(rows[0]||[]).some(x=>x.trim()==="觀看時間")?baParse(rows):nfParse(text)}catch(e){return bad()}if(!p.groups.length)return bad();
 const J={phase:"match",ba:!!p.ba,n:p.n,gs:p.groups,plays:p.plays,i:0};NF=J;nfDraw();const map=D.nfmap||{};
 for(const g of NF.gs){g.kind=g.ba?"動畫":g.film?"電影":"影集";const m=map[g.key];
  if(m&&m!=="__skip"&&find(m)){g.to=m;g.sure=true}
  /* 之前略過的、或對到的作品已經不在：照名稱重新找一次，作品可能是之後才加的 */
  else{let r=nfText(g);if(!r&&!g.ba){try{r=await nfWiki(g)}catch(e){}}if(r){g.to=r.id;g.sure=r.sure;
   /* 單部（電影、總集篇）配到影集，或反過來，都先當作不確定 */
   const it=find(r.id),fm=it.fmt==="劇場版"||it.kind==="電影";if(g.film!==fm&&!(g.film&&!(it.eps>1)))g.sure=false;if(g.ba&&(g.sp||it.kind!=="動畫"))g.sure=false;if(m==="__skip")g.was=1}else{g.to="";g.sure=true}}
  if(!g.to)g.c=[],g.ci=-1;
  if(NF!==J)return;NF.i++;nfDraw()}
 if(NF!==J)return;for(const g of J.gs)g.on=!!(g.to&&g.sure&&nfDesc(nfPlan(find(g.to),[g])));
 for(const g of J.gs)if(g.c)g.busy=true;NF.phase="ready";nfDraw();nfFindAll(J)}
function nfApply(){const J=NF,mk=[];J.go=true;const gs=NF.gs.filter(g=>g.on&&g.to);snap();D.nfmap=D.nfmap||{};let up=0,nw=0;const byIt=new Map();
 if(J.sch)D.schema=JSON.parse(J.sch);
 for(const g of gs){if(g.to==="__new"){const it=g.dr||nfMake(g,J);it.no=Math.max(0,...D.items.map(i=>i.no||0))+1;D.items.push(it);D.nfmap[g.key]=it.id;nw++;if(g.cv)cvSave(it.id,g.cv);if(g.c&&(g.busy||g.ci>=0))mk.push([g,it.id]);continue}
  const a=byIt.get(g.to)||[];a.push(g);byIt.set(g.to,a)}
 /* 配對記下來：開啟紀錄靠它對到作品。沒勾但確定的（沒有要改的那些）也記；不確定又沒勾的不記 */
 for(const g of NF.gs)if(g.to&&g.to!=="__new"&&(g.on||g.sure))D.nfmap[g.key]=g.to;
 srLib(gs.filter(g=>g.to==="__new").map(g=>D.nfmap[g.key]));
 const pn=plMerge(NF.plays||[]);
 for(const[id,a]of byIt){const it=find(id);if(!it)continue;const c=nfC(it,a,J);if(!nfDesc(c))continue;
  if(c.start)it.start=c.start;if(c.end)it.end=c.end;if(c.ep!=null)it.ep=c.ep;if(c.status)it.status=c.status;if(c.pf)it.platforms=[...(it.platforms||[]),nfPn(a[0])];up++}
 /* 沒勾的、選了不匯入的也記下來，下次不再問同一組 */
 for(const g of NF.gs)if(!g.on&&!g.to&&!(g.key in D.nfmap))D.nfmap[g.key]="__skip";
 save();render();if(peekId)renderPeek();nfm.classList.remove("open");NF=null;toast(t("nfDone",up,nw,pn),true);if(mk.length)nfAfter(J,mk);else J.go=false}
nfm.addEventListener("click",async e=>{const x=e.target; if(x.closest("[data-nfpick]")){const f=await pickFile(".csv,text/csv");if(f)nfLoad(await f.text());return}
 if(x.closest("[data-dxok]"))return nfApply()});
/* 開啟紀錄：Netflix 觀看紀錄裡每一次開啟哪一集。只知道開啟過，不知道有沒有看完，所以都寫「開啟」 */
const PL={day:null,w:null,all:false};
const plDate=s=>new Date(s+"T00:00:00"),plKeyD=x=>`${x.getFullYear()}-${p2(x.getMonth()+1)}-${p2(x.getDate())}`;
const plAdd=(s,n)=>{const x=plDate(s);x.setDate(x.getDate()+n);return plKeyD(x)},plDiff=(a,b)=>Math.round((plDate(b)-plDate(a))/864e5);
const plShort=d=>{const[,m,dd]=d.split("-");return`${+m}月${+dd}日`},plFull=d=>{const[y,m,dd]=d.split("-");return`${y}年${+m}月${+dd}日`};
const PLZH={"一":1,"二":2,"三":3,"四":4,"五":5,"六":6,"七":7,"八":8,"九":9,"十":10};
const plNum=x=>/^\d+$/.test(x)?+x:x.length===1?PLZH[x]:x[0]==="十"?10+(PLZH[x[1]]||0):x[1]==="十"?PLZH[x[0]]*10+(PLZH[x[2]]||0):NaN;
/* 沒有名字的集（Episode 2、Chapter 3、第 4 集）寫成「第 N 集」，有名字的照原名 */
function plEp(ep){if(ep==null)return{label:t("plFilm"),no:null,plain:true};let m=/^(?:Episode|Ep\.?)\s*#?\s*0*(\d+)$/i.exec(ep)||/^Smoke\s+(\d+)$/i.exec(ep);
 if(m)return{label:t("plEpN",+m[1]),no:+m[1],plain:true};if((m=/^Chapter\s+(\d+)$/i.exec(ep)))return{label:t("plChN",+m[1]),no:+m[1],plain:true};
 if((m=/^第\s*([\d一二三四五六七八九十]+)\s*[集話话章回]\s*[：:「]?\s*(.*?)」?$/.exec(ep))){const n=plNum(m[1]);return{label:m[2]||t("plEpN",n),no:n,plain:!m[2]}}
 /* 總集篇 */if(/^第 \d+\.\d+ 集$/.test(ep))return{label:ep,no:null,plain:true};
 return{label:ep,no:null}}
const plDur=x=>x==null?"":x<60?t("plDurS"):x<3600?t("plDurM",Math.round(x/60)):t("plDurH",Math.floor(x/3600),Math.round(x%3600/60));
/* 一組 key 對到的作品：照 Netflix 匯入時的配對，沒有配對就用 Netflix 上的名稱 */
function plWho(key){const id=(D.nfmap||{})[key],it=id&&id!=="__skip"&&find(id);if(it)return{id:it.id,name:it.title||t("untitled")};const[s,se]=key.split("｜");return{id:null,name:se?`${s} ${se}`:s}}
function plData(){const P0=D.plays||[];if(!P0.length)return null;
 const L=P0.map(([d,key,ep,dur],i)=>{const w=plWho(key);return{d,key,ep,dur,i,wid:w.id,w:w.id||"·"+w.name,name:w.name,...plEp(ep)}});
 const seen=new Set();for(const r of L){const k=r.w+"|"+r.ep;r.re=r.ep!=null&&seen.has(k);seen.add(k)}
 const W=new Map();for(const r of L){let w=W.get(r.w);if(!w){w={k:r.w,id:r.wid,name:r.name,rs:[],film:r.ep==null};W.set(r.w,w)}w.rs.push(r)}
 for(const w of W.values()){const it=w.id&&find(w.id);w.eps=it&&it.eps>0?+it.eps:null;w.uniq=new Set(w.rs.filter(r=>!r.re).map(r=>r.ep)).size;w.first=w.rs[0].d;w.last=w.rs[w.rs.length-1].d;if(w.first>w.last)[w.first,w.last]=[w.last,w.first];
  let n=0;for(const r of w.rs)if(!r.re){n++;if(r.no==null&&r.ep!=null)r.no=n}
  w.all=null;if(!w.film&&w.eps&&w.uniq>=w.eps){const s=new Set();for(const r of w.rs){if(!r.re)s.add(r.ep);if(s.size>=w.eps){r.all=true;w.all=r.d;break}}}}
 const byDay=new Map();for(const r of L){const a=byDay.get(r.d)||[];a.push(r);byDay.set(r.d,a)}
 const days=[...byDay.keys()].sort();return{L,W,byDay,days,D0:days[0],D1:days[days.length-1]}}
/* 一集一行：集數、名稱、播放長度、再開啟 */
const plLine=r=>`${r.ep==null?tx(r.label):r.plain?tx(r.label):`<span class="m">${r.no}.</span> ${tx(r.label)}`}${r.re?`<span class="plmk">${tx(t("plAgain"))}</span>`:""}${r.dur!=null?`<span class="pldu m">${plDur(r.dur)}</span>`:""}`;
function plDay(P,k){const a=P.byDay.get(k)||[],g=new Map();for(const r of a){const x=g.get(r.w)||[];x.push(r);g.set(r.w,x)}
 return`<div class="pldh"><span>${tx(plFull(k))}</span><span class="meta">${tx(t("plDow",DOWS[plDate(k).getDay()],a.length))}</span></div>`+
  [...g].map(([,rs])=>`<div class="pldg"><div>${rs[0].wid?`<button class="plnm" data-id="${esc(rs[0].wid)}">${tx(rs[0].name)}</button>`:tx(rs[0].name)}</div><ol class="ples">${rs.map(r=>`<li>${plLine(r)}</li>`).join("")}</ol></div>`).join("")}
const DOWS="日一二三四五六";
const plLv=n=>n>=8?4:n>=5?3:n>=3?2:1;
function plHeat(P){const start=plAdd(P.D0,-plDate(P.D0).getDay()),end=plAdd(P.D1,6-plDate(P.D1).getDay()),weeks=plDiff(start,end)/7+1;
 let h=`<span></span>`+[...DOWS].map((c,i)=>`<span class="plw meta">${i%2?c:""}</span>`).join(""),lastM=-1;
 for(let w=0;w<weeks;w++){const ws=plAdd(start,w*7);let lab="";for(let i=0;i<7;i++){const k=plAdd(ws,i);if(k<P.D0||k>P.D1)continue;const m=+k.slice(5,7);if(m!==lastM){lab=ABBR[m-1];lastM=m}break}
  h+=`<span class="plml m">${lab}</span>`;
  for(let i=0;i<7;i++){const k=plAdd(ws,i),a=P.byDay.get(k);h+=k<P.D0||k>P.D1?`<span class="plc x"></span>`:a?`<button class="plc${PL.day===k?" on":""}" data-l="${plLv(a.length)}" data-pld="${k}" title="${esc(plShort(k)+"・"+t("plTimes",a.length))}"></button>`:`<span class="plc" title="${esc(plShort(k))}"></span>`}}
 return{h,weeks}}
function plTL(P){const span=plDiff(P.D0,P.D1)+1,pct=d=>((plDiff(P.D0,d)+.5)/span*100).toFixed(2),ws=[...P.W.values()].sort((a,b)=>b.rs.length-a.rs.length||a.first.localeCompare(b.first)),list=PL.all?ws:ws.filter(w=>w.rs.length>=4);
 let ax="";const y0=+P.D0.slice(0,4),m0=+P.D0.slice(5,7),y1=+P.D1.slice(0,4),m1=+P.D1.slice(5,7);
 for(let y=y0,m=m0;y<y1||y===y1&&m<=m1;m===12?(y++,m=1):m++){const k=`${y}-${p2(m)}-01`;ax+=`<span style="left:${pct(k<P.D0?P.D0:k)}%">${moLab(ABBR[m-1])}</span>`}
 const rows=list.map(w=>{const pd=new Map();for(const r of w.rs){const o=pd.get(r.d)||{n:0,re:0};o.n++;if(r.re)o.re++;pd.set(r.d,o)}
  const dots=[...pd].map(([d,o])=>{const s=Math.min(14,5+o.n*1.6).toFixed(1);return`<i class="${o.re===o.n?"re":""}" style="left:${pct(d)}%;width:${s}px;height:${s}px" title="${esc(plShort(d)+"・"+t("plTimes",o.n))}"></i>`}).join("");
  return`<button class="plr${w.k===PL.w?" on":""}" data-plw="${esc(w.k)}"><span class="plt">${tx(w.name)}</span><span class="pls"><span class="plsp" style="left:${pct(w.first)}%;width:${(pct(w.last)-pct(w.first)).toFixed(2)}%"></span>${dots}</span><span class="m pln">${w.rs.length}</span></button>`}).join("");
 const hid=ws.length-list.length;
 return`<div class="plax meta"><span></span><span class="plms m">${ax}</span><span>${tx(t("plTimesH"))}</span></div>${rows}`+(PL.all?`<button class="plmore meta" data-plmore>${tx(t("plFew"))}</button>`:hid?`<button class="plmore meta" data-plmore>${tx(t("plRest",hid))}</button>`:"")}
/* 一部作品的開啟紀錄：作品視窗和開啟紀錄頁共用 */
function plWork(w,compact){const rs=w.rs,act=new Set(rs.map(r=>r.d)).size,tot=rs.reduce((a,r)=>a+(r.dur||0),0),has=rs.some(r=>r.dur!=null),again=rs.filter(r=>r.re).length;
 const sum=(w.film?(rs.length>1?t("plFilmN",rs.length,plShort(w.first)):t("plFilm1",plShort(w.first))):
  w.all?t("plAll",plShort(w.first),plShort(w.all),w.eps,new Set(rs.filter(r=>r.d<=w.all).map(r=>r.d)).size):t("plSome",plShort(w.first),w.uniq,w.eps,act))+(again?t("plAgainN",again):"")+(has?t("plTot",plDur(tot)):"");
 let li="",prev=null;
 for(const r of rs){if(prev&&plDiff(prev,r.d)>=7)li+=`<li class="plgap meta">${tx(t("plGap",plDiff(prev,r.d)))}</li>`;
  li+=`<li><span class="meta m">${plShort(r.d)}</span><span class="m plno">${r.ep==null||r.plain?"":r.no}</span><span>${tx(r.label)}${r.dur!=null?`<span class="pldu m">${plDur(r.dur)}</span>`:""}</span>${r.re?`<span class="plmk">${tx(t("plAgain"))}</span>`:r.all?`<span class="plmk">${tx(t("plAllTag"))}</span>`:"<span></span>"}</li>`;prev=r.d}
 const n=plDiff(w.first,w.last)+1,cnt=new Map();for(const r of rs)cnt.set(r.d,(cnt.get(r.d)||0)+1);const mx=Math.max(...cnt.values());
 let bars="";if(!compact&&n>1&&n<=200)for(let i=0;i<n;i++){const k=plAdd(w.first,i),c=cnt.get(k)||0;bars+=`<i class="${c?"":"z"}" style="height:${(c/mx*100).toFixed(1)}%" title="${esc(plShort(k)+"・"+t("plTimes",c))}"></i>`}
 return compact?`<p class="plsum">${tx(sum)}</p><ol class="plep">${li}</ol>`:
  `<div class="plpk"><div><h3 class="sf">${tx(w.name)}</h3><p class="plsum">${tx(sum)}</p>${bars?`<div class="plbars">${bars}</div><div class="plbl meta m"><span>${plShort(w.first)}</span><span>${plShort(w.last)}</span></div>`:""}${w.id?`<button class="lb plop" data-id="${esc(w.id)}">${tx(t("plOpen"))}</button>`:`<p class="meta">${tx(t("plNotIn"))}</p>`}</div><ol class="plep">${li}</ol></div>`}
/* 作品視窗裡的那一段 */
function plPeek(it){if(!(D.plays||[]).length)return"";const P=plData();const w=P&&P.W.get(it.id);if(!w)return"";
 return`<details class="plk"${peek._pl?" open":""}><summary><span>${tx(t("plPeekH",w.rs.length))}</span><span class="m chv">${ico("down")}</span></summary><div>${plWork(w,true)}</div></details>`}
/* 開啟紀錄頁 */
const plWhy=P=>{const b=P.L.some(r=>isBa(r.key)),n=P.L.some(r=>!isBa(r.key));return(n?t("plWhy"):"")+(b?"動畫瘋只提供每一集最後一次觀看的時間。":"")};
function drawPlays(el){const P=plData();
 if(!P){el.innerHTML=`<div class="empty">${tx(t("plNone"))}</div>`;return}
 let best=P.D0;for(const d of P.days)if(P.byDay.get(d).length>P.byDay.get(best).length)best=d;
 let run=1,mx=1,mxEnd=P.D0;for(let i=1;i<P.days.length;i++){run=plDiff(P.days[i-1],P.days[i])===1?run+1:1;if(run>mx){mx=run;mxEnd=P.days[i]}}
 if(!PL.day||!P.byDay.has(PL.day))PL.day=best;if(!PL.w||!P.W.has(PL.w))PL.w=[...P.W.values()].sort((a,b)=>b.rs.length-a.rs.length)[0].k;
 const fig=(v,l,sub,u)=>`<div class="fig"><span class="meta figl">${tx(l)}</span><b class="m">${v}${u&&v!=="—"?`<small>${u}</small>`:""}</b>${sub?`<span class="meta">${tx(sub)}</span>`:""}</div>`;
 const hm=plHeat(P);
 el.innerHTML=`<header class="band hd"><div class="in g"><div class="sth"><span class="meta">${tx(t("plTitle"))}</span>${stH1()}<p class="meta plwhy">${tx(t("plRange",plFull(P.D0),plFull(P.D1)))}${tx(plWhy(P))}</p></div>
  <div class="figs">${fig(P.L.length,t("plFigN"),String(P.D0.slice(0,4))===P.D1.slice(0,4)?"":`${P.D0.slice(0,4)} 至 ${P.D1.slice(0,4)}年`,"次")}${fig(P.W.size,"開啟的作品","","部")}${fig(P.byDay.get(best).length,t("plFigBest"),plShort(best),"次")}${fig(mx,"最長連續",t("plFigRunS",plShort(mxEnd)),"天")}</div></div></header>
 <div class="band"><div class="in plin"><section class="stsec"><h3 class="meta">${tx(t("plDays"))}</h3><div class="plheat"><div class="plg" style="--c:24px">${hm.h}</div></div>
  <div class="pllg meta"><span>${tx(t("plLess"))}</span><i data-l="1"></i><i data-l="2"></i><i data-l="3"></i><i data-l="4"></i><span>${tx(t("plMore"))}</span></div>
  <div class="plday" id="plday">${plDay(P,PL.day)}</div></section></div></div>
 <div class="band"><div class="in plin"><section class="stsec"><h3 class="meta">${tx(t("plWorks"))}</h3><div class="pltl">${plTL(P)}</div></section></div></div>
 <div class="band"><div class="in plin" id="plwk">${plWork(P.W.get(PL.w),false)}</div></div>`;
 plFit()}
/* 格子大小跟著寬度：一欄一週，最小 14、最大 28 */
function plFit(){const g=document.querySelector(".plg");if(!g)return;const weeks=(g.children.length-8)/8,box=g.parentElement;g.style.setProperty("--c",Math.max(14,Math.min(28,Math.floor((box.clientWidth-30)/weeks)-4))+"px");box.scrollLeft=box.scrollWidth}
addEventListener("resize",()=>{if(STATS==="plays")plFit()});
/* 合併新匯入的開啟紀錄：同一天、同一組、同一集只留一筆，有播放長度的蓋過沒有的 */
function plMerge(arr){const cur=D.plays||[],ix=new Map(cur.map((r,i)=>[r[0]+"\n"+r[1]+"\n"+r[2],i]));let n=0;
 for(const r of arr){const k=r[0]+"\n"+r[1]+"\n"+r[2],i=ix.get(k);if(i==null){ix.set(k,cur.length);cur.push(r);n++}else if(r[3]!=null&&cur[i][3]!==r[3])cur[i][3]=r[3]}
 /* 照日期排，同一天保持原本的先後 */
 D.plays=cur.map((r,i)=>[r,i]).sort((a,b)=>a[0][0].localeCompare(b[0][0])||a[1]-b[1]).map(x=>x[0]);return n}
/* 播放符號：高度跟日期的數字一樣 */
const PICO=`<svg class="pico" viewBox="0 0 20 20" aria-hidden="true"><path d="M5 3.6v12.8c0 .9 1 1.5 1.8 1l10.4-6.4c.8-.5.8-1.6 0-2L6.8 2.6C6 2.1 5 2.7 5 3.6z"/></svg>`;
/* ---------- 匯入動畫瘋觀看記錄 ----------
   動畫瘋沒有下載功能，所以給一個書籤：在動畫瘋的觀看記錄頁按下去，讀完整份記錄存成 CSV，再回到這裡選擇檔案。
   BAJS 是壓縮過的書籤腳本，不要直接改。原始檔和測試在 Claude outputs/baha-src/，改完用 build.sh 重新產生
   讀取檔案和確認畫面跟 Netflix 共用（js/55、js/96e），群組上有 ba 的就是動畫瘋 */
const BAJS="(()=>{if(\"ani.gamer.com.tw\"!==location.hostname||!/\\/viewList\\.php$/i.test(location.pathname))return void(location.href=\"https://ani.gamer.com.tw/viewList.php\");if(window.__baExport){if(window.__baExport.busy)return;window.__baExport.close()}const e=window.__baExport={busy:!0},t=36e5,n=864e5,o=8*t,r=e=>String(e).padStart(2,\"0\"),a=e=>{const t=new Date(e+o);return`${t.getUTCFullYear()}-${r(t.getUTCMonth()+1)}-${r(t.getUTCDate())} ${r(t.getUTCHours())}:${r(t.getUTCMinutes())}`},i=e=>(e||\"\").replace(/[\\s\\u00a0]+/g,\" \").trim(),l=/20\\d\\d\\s*[./-]\\s*\\d{1,2}\\s*[./-]\\s*\\d{1,2}|(?:今天|昨天|前天)\\s*\\d{1,2}:\\d{2}|\\d+\\s*(?:秒|分鐘?|小時|天)\\s*[前內]|剛剛|剛才/,s=[],c=new Map;let d=Math.min(Date.now(),performance.timeOrigin||Date.now());const p=(e,r,a)=>{const l=i(e),p=i(r);if(!l)return;const u=a+\"|\"+l+\"|\"+p;if(c.has(u))return;c.set(u,1);const h=((e,r)=>{let a=/(20\\d\\d)\\s*[./-]\\s*(\\d{1,2})\\s*[./-]\\s*(\\d{1,2})(?:\\D+(\\d{1,2}):(\\d{2}))?/.exec(e);if(a){const[e,t,n,r,i]=a.slice(1).map(e=>+(e||0)),l=Date.UTC(e,t-1,n,r,i)-o,s=new Date(l+o);return s.getUTCMonth()===t-1&&s.getUTCDate()===n&&r<24&&i<60?l:null}return a=/(今天|昨天|前天)\\s*(\\d{1,2}):(\\d{2})/.exec(e),a?Math.floor((r+o)/n)*n-o-{\"今天\":0,\"昨天\":1,\"前天\":2}[a[1]]*n+a[2]*t+6e4*a[3]:(a=/(\\d+)\\s*(秒|分鐘?|小時|天)\\s*[前內]/.exec(e),a?/內/.test(a[0])?r:r-a[1]*{\"秒\":1e3,\"分\":6e4,\"小\":t,\"天\":n}[a[2][0]]:/剛剛|剛才/.test(e)?r:null)})(p,d),[g,f]=(e=>{const t=[...e.matchAll(/[[【]\\s*([^\\]】]*?)\\s*[\\]】]/g)],n=t.filter(e=>/^\\d+(\\.\\d+)?$/.test(e[1])).pop(),o=t[t.length-1],r=n||(o&&\"\"===i(e.slice(o.index+o[0].length))?o:null);if(!r)return[e,\"\"];const a=i(e.slice(0,r.index)+\" \"+e.slice(r.index+r[0].length));return a?[a,r[1]]:[e,\"\"]})(l);s.push({name:g,ep:f,at:h,href:a})},u=e=>{const t=e&&/animeVideo\\.php\\?(?:.*&)?sn=(\\d+)/.exec(e.getAttribute(\"href\")||\"\");return t?\"https://ani.gamer.com.tw/animeVideo.php?sn=\"+t[1]:\"\"},h=()=>{const e=document.querySelectorAll(\".history-list-anime-title\");for(const t of e){let e=t.parentElement,n=null;for(;e&&e!==document.body&&!(n=e.querySelector(\".date\"));)e=e.parentElement;e&&e.querySelectorAll(\".history-list-anime-title\").length>1&&(n=null);const o=t.closest(\"a\")||n&&e.querySelector('a[href*=\"animeVideo.php\"]');p(t.textContent,n?n.textContent:\"\",u(o))}if(!e.length)for(const e of document.querySelectorAll('a[href*=\"animeVideo.php\"]')){if(g.contains(e))continue;const t=[],n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(;n.nextNode();){const e=i(n.currentNode.data);e&&t.push(e)}const o=t.find(e=>l.test(e)),r=t.filter(e=>e!==o&&!/^[a-z_]+$/.test(e)),a=r.find(e=>/[[【].+[\\]】]/.test(e))||r.sort((e,t)=>t.length-e.length)[0];o&&a&&p(a,o,u(e))}},g=document.createElement(\"div\");g.id=\"ba-export\";const f=g.attachShadow({mode:\"open\"}),m='\\n:host{all:initial;color-scheme:light dark;--ink:light-dark(#1D1D1F,#F5F5F7);--mute:light-dark(#515156,#B4B4BA);--fill:light-dark(#636366,#6E6E73);--soft:light-dark(rgba(120,120,128,.16),rgba(120,120,128,.32));--warn:light-dark(#A14A00,#FFB340)}\\n*{box-sizing:border-box;margin:0}\\n[hidden]{display:none!important}\\n.p{position:fixed;z-index:2147483647;right:calc(16px + env(safe-area-inset-right,0px));bottom:calc(16px + env(safe-area-inset-bottom,0px));width:340px;max-width:calc(100vw - 32px);max-height:calc(100vh - 32px);overflow:auto;scrollbar-width:none;padding:18px;border-radius:22px;background:#fff;background:light-dark(#fff,#2C2C2E);color:var(--ink);box-shadow:0 0 0 .5px light-dark(rgba(0,0,0,.12),rgba(255,255,255,.16)),0 12px 40px rgba(0,0,0,.28);font:400 15px/1.45 -apple-system,BlinkMacSystemFont,\"PingFang TC\",\"Noto Sans TC\",\"Microsoft JhengHei\",sans-serif}\\n.p::-webkit-scrollbar{display:none}\\nh2{font-size:17px;font-weight:600;line-height:1.3;padding-right:40px;overflow-wrap:anywhere}\\np{margin-top:6px;color:var(--mute);font-variant-numeric:tabular-nums;overflow-wrap:anywhere}\\n.w{color:var(--warn)}\\nbutton{font:inherit;color:inherit;border:0;cursor:pointer;-webkit-appearance:none;appearance:none}\\n.x{position:absolute;right:12px;top:12px;width:30px;height:30px;padding:0;border-radius:50%;background:var(--soft);display:grid;place-items:center}\\n.x::after{content:\"\";position:absolute;inset:-7px}\\n.x svg{width:12px;height:12px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}\\n.b{margin-top:14px;min-height:44px;padding:0 20px;border-radius:22px;background:var(--soft);font-weight:600}\\n.b.go{background:var(--fill);color:#fff}\\nbutton:hover{filter:brightness(1.08)}button:active{transform:scale(.97)}\\nbutton:focus-visible{outline:3px solid color-mix(in srgb,var(--fill) 55%,transparent);outline-offset:2px}\\n@media(prefers-reduced-motion:reduce){button:active{transform:none}}\\n@media(prefers-contrast:more){:host{--mute:light-dark(#3A3A3C,#D1D1D6)}}';f.innerHTML='<section class=\"p\" role=\"region\" aria-label=\"匯出觀看記錄\"><h2 role=\"status\"><\/h2><p class=\"s\"><\/p><p class=\"w\" hidden><\/p><button class=\"x\" type=\"button\" aria-label=\"關閉\"><svg viewBox=\"0 0 12 12\" aria-hidden=\"true\"><path d=\"M2 2l8 8M10 2l-8 8\"/><\/svg><\/button><button class=\"b\" type=\"button\"><\/button><\/section>';try{const e=new CSSStyleSheet;e.replaceSync(m),f.adoptedStyleSheets=[e]}catch(e){const t=document.createElement(\"style\");t.textContent=m,f.prepend(t)}const b=e=>f.querySelector(e),w=b(\"h2\"),x=b(\".s\"),y=b(\".w\"),k=b(\".b\");document.body.append(g);const v=(e,t,n,o,r)=>{w.textContent=e,x.textContent=t,x.hidden=!t,y.textContent=n,y.hidden=!n,k.textContent=o,k.hidden=!o,k.classList.toggle(\"go\",!!r)},C=e=>{const[t,n,o]=a(e).slice(0,10).split(\"-\");return`${t}年${+n}月${+o}日`},S=()=>s.reduce((e,t)=>null!=t.at&&(null==e||t.at<e)?t.at:e,null);let $=!1,E=!1,_=!1;const D=e.close=()=>{E=$=!0,g.remove(),removeEventListener(\"keydown\",T),window.__baExport===e&&delete window.__baExport},T=e=>{\"Escape\"!==e.key||e.isComposing||D()};addEventListener(\"keydown\",T),b(\".x\").onclick=D,k.onclick=()=>{_?U():($=!0,k.disabled=!0)};const A=e=>`\"${String(e).replace(/\"/g,'\"\"')}\"`,U=()=>{const e=[...s].sort((e,t)=>(t.at??-1/0)-(e.at??-1/0)||0),t=\"\\ufeff\"+[[\"作品\",\"集數\",\"觀看時間\",\"網址\"],...e.map(e=>[e.name,e.ep,null==e.at?\"\":a(e.at),e.href])].map(e=>e.map(A).join(\",\")).join(\"\\r\\n\")+\"\\r\\n\",n=URL.createObjectURL(new Blob([t],{type:\"text/csv;charset=utf-8\"})),o=document.createElement(\"a\");o.href=n,o.download=`動畫瘋觀看記錄-${a(Date.now()).slice(0,10)}.csv`,f.append(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(n),6e4)},M=e=>new Promise(t=>setTimeout(t,e)),F=()=>{const e=e=>e&&e.getClientRects().length&&!e.disabled;return[...document.querySelectorAll(\".anime-btn-show-more\")].find(e)||[...document.querySelectorAll(\"button,a,[role=button]\")].find(t=>e(t)&&/^(?:keyboard_arrow_down\\s*)?(?:顯示|載入|看)更多(?:\\s*keyboard_arrow_down)?$/.test(i(t.textContent)))},L=async(e,t)=>{for(const n=Date.now()+t;Date.now()<n&&!$;){if(e())return!0;await M(100)}return!!e()},q=()=>{const e=S();v(\"正在讀取觀看記錄\",`已讀取 ${s.length} 筆${null==e?\"\":`，讀到${C(e)}`}`,\"\",\"停止並儲存\")};(async()=>{q(),await L(()=>(h(),s.length),6e3);let t=!1,n=0;for(;!$;){if(q(),!await L(F,1500)){t=!$;break}const e=F(),o=s.length;if(d=Date.now(),e.click(),await L(()=>(h(),s.length>o),1e4))n=0,await M(250),h();else{if(!F()){t=!$;break}if(++n>=3)break}}if(E)return;if(h(),_=!0,e.busy=!1,k.disabled=!1,!s.length)return void v(\"找不到觀看記錄\",\"請確認已登入巴哈姆特，重新整理後再執行一次。如果畫面上有記錄卻讀不到，可能是動畫瘋改版了。\",\"\",\"\");const o=s.filter(e=>null==e.at).length,r=S(),a=s.reduce((e,t)=>null!=t.at&&(null==e||t.at>e)?t.at:e,null),i=[$?\"中途停止，更早的記錄沒有讀到。\":t?\"\":\"動畫瘋沒有再回應，更早的記錄可能沒有讀到。重新整理後可以再執行一次。\",o?`${o} 筆的時間無法辨識，檔案裡留空。`:\"\"].filter(Boolean).join(\"\");v(`已匯出 ${s.length} 筆記錄`,(null==r?\"\":C(r)===C(a)?C(r)+\"。\":`${C(r)}到${C(a)}。`)+\"檔案在下載檔案夾。\",i,\"再次下載\",!1),U()})()})()";
const baHref=()=>"javascript:"+encodeURIComponent("void "+BAJS+";"),BAU="https://ani.gamer.com.tw/viewList.php";
function baImport(){NF={phase:"pick",ba:true};nfDraw();nfm.classList.add("open")}
const BAI2='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7.200 4.200h9.600a1.400 1.400 0 0 1 1.400 1.400v14.200L12 15.600l-6.200 4.200V5.600a1.400 1.400 0 0 1 1.400-1.400Z"/></svg>',BAX='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8.500 6H18v9.500"/></svg>';
/* 有滑鼠時把按鈕拖到書籤列，觸控裝置改成拷貝書籤網址。快速鍵只寫目前這種電腦的 */
function baPick(box,head){const drag=matchMedia("(hover:hover) and (pointer:fine)").matches,mac=/Mac/.test(navigator.platform),li=(n,h,p,b)=>`<li><i aria-hidden="true">${n}</i><div><b>${h}</b><p>${p}</p>${b}</div></li>`,cp=`<button class="fb" data-bacp="b">拷貝書籤網址</button>`,how="先拷貝網址，為任何網頁加入書籤，再編輯該書籤，把網址換成拷貝的內容。";
 box.innerHTML=head+`<div class="nfsc"><ol class="card bas">${drag?li(1,"把這個按鈕拖到書籤列",`只需要做一次。按 ${mac?"⇧⌘B":"Ctrl+Shift+B"} 可以顯示書籤列。`,`<a class="fb bab" data-bab draggable="true" href="${esc(baHref())}">${BAI2}匯出動畫瘋記錄</a>`):li(1,"加入書籤","只需要做一次。"+how,cp)}${li(2,`打開動畫瘋，再${drag?"按":"點"}一下書籤`,drag?"登入巴哈姆特，在觀看記錄頁面按一下書籤列的「匯出動畫瘋記錄」，就會下載 CSV 檔。":"登入巴哈姆特，在觀看記錄頁面打開書籤，點一下剛才加入的那一個，就會下載 CSV 檔。",`<a class="fb" href="${BAU}" target="_blank" rel="noopener noreferrer">打開觀看記錄${BAX}</a>`)}${li(3,"選擇下載的檔案","匯入前會先列出更動的內容。",`<button class="fb pri" data-nfpick>${tx(t("nfPick"))}</button><p class="bae" role="alert"></p>`)}</ol>
 ${drag?`<div class="card imr"><details class="iml"><summary class="fr"><span>無法拖到書籤列</span>${ico("down")}</summary><div class="bah"><p>${how}</p>${cp}</div></details><details class="iml"><summary class="fr"><span>按了書籤沒有反應</span>${ico("down")}</summary><div class="bah"><p>在觀看記錄頁面打開瀏覽器的主控台，貼上腳本後按 ${mac?"Return":"Enter"}。Chrome 按 ${mac?"⌥⌘J":"Ctrl+Shift+J"} 打開主控台，第一次貼上時要先輸入 allow pasting。</p><button class="fb" data-bacp="s">拷貝腳本</button></div></details></div>`:""}<p class="gf">${drag?"":"也可以在電腦上匯出，再把 CSV 檔傳到這部裝置。"}動畫瘋只保留最近一年的記錄。書籤不會讀取帳號密碼，也不會上傳資料。</p></div>`}
async function baCopy(s){try{await navigator.clipboard.writeText(s);return true}catch(e){const a=document.createElement("textarea");a.value=s;a.style.cssText="position:fixed;top:0;opacity:0";nfm.append(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();return ok}}
nfm.addEventListener("click",async e=>{const x=e.target;if(x.closest("[data-bab]")){e.preventDefault();return toast("把按鈕拖到書籤列")}const b=x.closest("[data-bacp]");if(!b)return;const ok=await baCopy(b.dataset.bacp==="b"?baHref():BAJS);b.focus({preventScroll:true,focusVisible:false});toast(ok?"已拷貝":"無法拷貝。請使用其他瀏覽器再試一次。")});
/* 看過哪幾集：wx["1"] 記看過哪幾集，cur 是最近在看的一集 [1, 集]。沒勾過就當作照順序看到 ep 集 */
const s1E=it=>Math.max(0,Math.round(+it.eps||0));
function s1W(it){const e=s1E(it);if(it.wx&&Array.isArray(it.wx["1"]))return new Set(it.wx["1"].map(Number).filter(x=>x>=1&&x<=e));return new Set(Array.from({length:Math.min(e,Math.max(0,+it.ep||0))},(_,k)=>k+1))}
function s1Last(it){const e=s1E(it),c=it.cur;if(Array.isArray(c)&&+c[0]===1&&+c[1]>=1&&+c[1]<=e)return +c[1];const w=s1W(it);return w.size?Math.max(...w):0}
function s1Status(it){const e=s1E(it),n=it.ep||0;if(e&&n>=e){if(it.status!=="已完成")it.status="已完成"}else if(n>0&&(it.status==="未開始"||it.status==="已完成"||!it.status))it.status="進行中";else if(!n&&it.status==="已完成")it.status="未開始"}
function s1Set(it,set){const e=s1E(it),a=[...set].map(Number).filter(x=>x>=1&&x<=e).sort((a,b)=>a-b);it.wx={"1":a};it.ep=a.length||null;
 if(Array.isArray(it.cur)&&!(+it.cur[0]===1&&+it.cur[1]>=1&&+it.cur[1]<=e))delete it.cur;s1Status(it)}
function s1Mark(it,e,on){const w=s1W(it);if(on)w.add(e);else w.delete(e);s1Set(it,w);if(on)it.cur=[1,e]}
/* 總集數被別處改了：從最近在看的那集往後補，或往前拿掉 */
function s1Rec(it){const e=s1E(it);if(!e){delete it.wx;delete it.cur;return}const w=s1W(it),want=Math.max(0,Math.min(e,Math.round(+it.ep||0)));if(w.size===want){if(it.wx["1"].length!==w.size)s1Set(it,w);return}
 const l=s1Last(it),seq=Array.from({length:e},(_,k)=>k+1),k0=l?l-1:-1;
 if(want>w.size){for(const x of [...seq.slice(k0+1),...seq.slice(0,k0+1)]){if(w.size>=want)break;if(!w.has(x)){w.add(x);it.cur=[1,x]}}}
 else for(const x of [...seq.slice(0,k0+1).reverse(),...seq.slice(k0+1).reverse()]){if(w.size<=want)break;w.delete(x)}
 const a=[...w].sort((a,b)=>a-b);it.wx={"1":a};if(a.length&&!w.has(s1Last(it)))it.cur=[1,a[a.length-1]]}
wkOn("click",(e,W)=>{const g=e.target.closest("[data-g1]");if(!g)return;e.preventDefault();const it=W.it();if(!it)return;W.snap();
 {const x=+g.dataset.g1;if(W.p1){if(!it.wx)s1Set(it,s1W(it));it.cur=[1,x];W.p1=false}else s1Mark(it,x,!s1W(it).has(x))}
 W.done()});
/* 總集數 */
wkOn("change",(e,W)=>{const x=e.target;if(!x.matches||!x.matches("[data-bxe]"))return;const it=W.it();if(!it)return;
 W.snap();it.eps=Math.max(0,Math.round(+String(x.value).replace(/[^\d]/g,"")||0))||null;if(W.draft&&it.status==="已完成"){it.ep=it.eps;delete it.wx;delete it.cur}autoEp(it,"eps");W.done(e.isTrusted)});
/* TVmaze：先用 IMDb 編號找（不會配到同名的其他劇），找不到再用名稱。整部的海報、每季的集數、首播日和封面一起抓 */
async function tvSeasons(it){const names=[...new Set([cvBase(it.orig),cvBase(it.title)].filter(Boolean))],ok=sh=>sh&&sh.id&&names.some(n=>cvDice(n,sh.name)>=.6);let sh=null;
 try{sh=await cvShow(it)}catch(e){}if(!ok(sh))sh=null;
 /* IMDb 對不到，或對到名字不像的劇：用原文名稱、再用片名直接搜 TVmaze */
 for(const q of names){if(sh)break;try{const x=await cvJSON("https://api.tvmaze.com/singlesearch/shows?q="+encodeURIComponent(q));if(ok(x))sh=x}catch(e){}}
 if(!sh)return null;
 /* 還沒播的季（沒有集數也沒有首播日）不算 */
 const ss=(await cvJSON(`https://api.tvmaze.com/shows/${sh.id}/seasons`)||[]).filter(s=>s.number>0&&(s.episodeOrder>0||s.premiereDate)).sort((a,b)=>a.number-b.number);
 let eps=ss.map(s=>s.episodeOrder||0);
 if(eps.some(n=>!n)){const all=await cvJSON(`https://api.tvmaze.com/shows/${sh.id}/episodes`)||[];eps=ss.map(s=>s.episodeOrder||all.filter(x=>x.season===s.number&&x.type!=="insignificant_special").length)}
 return{sh,ss,eps}}
/* 每一季的封面：TVmaze 那一季沒有圖時，到英文維基找「名稱 season N」「名稱 (series N)」這類條目，
   再用維基搜尋找標題寫著第幾季的條目。條目標題一定要寫著那一季，免得轉到主條目拿到同一張 */
async function sCands(name,n){const out=[],add=(u,l)=>{if(u&&!/\.svg$/i.test(u)&&!out.some(o=>o.src===u))out.push({src:u,lab:l})},re=new RegExp(`(season|series)\\s*0*${n}(?!\\d)`,"i"),nm=cvNorm(cvBase(name)).slice(0,10);
 try{const q=await wikiQ("en.wikipedia.org",{action:"query",titles:[`${name} season ${n}`,`${name} (season ${n})`,`${name} series ${n}`,`${name} (series ${n})`].join("|"),prop:"pageimages",piprop:"original",pilicense:"any",redirects:"1"});
  for(const pg of (q&&q.query&&q.query.pages)||[])if(!pg.missing&&re.test(pg.title)&&pg.original)add(pg.original.source,`Wikipedia：${pg.title}`)}catch(e){}
 try{const q=await wikiQ("en.wikipedia.org",{action:"query",generator:"search",gsrsearch:`${name} season ${n}`,gsrlimit:"8",gsrnamespace:"0",prop:"pageimages",piprop:"original",pilicense:"any"});
  for(const pg of ((q&&q.query&&q.query.pages)||[]).sort((a,b)=>(a.index||0)-(b.index||0)))if(re.test(pg.title)&&cvNorm(pg.title).includes(nm)&&pg.original)add(pg.original.source,`Wikipedia：${pg.title}`)}catch(e){}
 return out}
let cvOf=it=>CV.get(it.id)||(isBox(it)?CV.get(it.id+"#s1"):undefined);
/* 把圖縮成 12×12，用來判斷兩張封面是不是同一張 */
async function cvPrint(u){try{const im=new Image();im.src=u;await im.decode();const c=document.createElement("canvas");c.width=c.height=12;const x=c.getContext("2d");x.drawImage(im,0,0,12,12);
 const d=x.getImageData(0,0,12,12).data,o=[];for(let i=0;i<d.length;i++)if(i%4<3)o.push(d[i]);return o}catch(e){return null}}
async function cvCopy(from,to){if(!idb){const u=CV.get(from);if(u)CV.set(to,u);return}try{const st=idb.transaction("c","readwrite").objectStore("c"),g=st.get(from);
 await new Promise(res=>{g.onsuccess=()=>{if(g.result!=null){st.put(g.result,to);CV.set(to,typeof g.result==="string"?g.result:URL.createObjectURL(g.result))}res()};g.onerror=res})}catch(e){}}
/* 幫作品找封面：動畫查 AniList，影集查 TVmaze。名稱和年份都對得上才放，已經有封面的不動 */
const CVK={一:1,二:2,三:3,四:4,五:5,六:6,七:7,八:8,九:9,十:10};
const cvNorm=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/第([一二三四五六七八九十])(期|季)/g,(m,c,u)=>"第"+CVK[c]+u).replace(/[\s・·‧:：!?,.\-–—~〜「」『』【】()\[\]'"’`♪☆△★/\\&＆。、]/g,"");
const cvDice=(a,b)=>{a=cvNorm(a);b=cvNorm(b);if(!a||!b)return 0;if(a===b)return 1;if(a.length<2||b.length<2)return a.includes(b)||b.includes(a)?.6:0;
 const g=x=>{const m=new Map();for(let i=0;i<x.length-1;i++){const k=x.slice(i,i+2);m.set(k,(m.get(k)||0)+1)}return m},A=g(a),B=g(b);let n=0;for(const[k,v]of A)n+=Math.min(v,B.get(k)||0);return 2*n/(a.length+b.length-2)};
const cvYear=it=>{const m=String(it.release||"").match(/\d{4}/);return m?+m[0]:0};
const cvSeason=s=>{s=String(s||"").normalize("NFKC");const m=s.match(/(?:season|partie|part|s)\s*(\d+)|第\s*(\d+|[一二三四五六七八九十])\s*(?:期|季)|(\d+)(?:st|nd|rd|th)\s*season/i);if(!m)return 0;const v=m[1]||m[2]||m[3];return CVK[v]||+v};
const cvBase=s=>String(s||"").split(" / ")[0].normalize("NFKC").replace(/\s*(?:第\s*(?:\d+|[一二三四五六七八九十])\s*(?:期|季).*|season\s*\d+.*|partie\s*\d+.*|\d+(?:st|nd|rd|th)\s*season.*)$/i,"").trim();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
/* 連不上的次數，用來分辨「找不到」和「沒有網路」 */
let cvBad=0,cvLim=0;
async function cvJSON(url,opt,tries=3){for(let k=0;k<tries;k++){const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),15000);
  try{const r=await fetch(url,{...opt,signal:ac.signal});clearTimeout(tm);if(r.status===429){const w=+(r.headers.get("Retry-After")||60);if(CG){CG.wait=w;cgDraw()}await sleep(w*1000+500);if(CG){CG.wait=0;cgDraw()}if(k===tries-1){cvBad++;cvLim++}continue}if(!r.ok)return null;return await r.json()}
  catch(e){clearTimeout(tm);if(k===tries-1){cvBad++;throw e}await sleep(1500)}}return null}
const AL_C="query($q:String){Page(perPage:10){media(search:$q,type:ANIME){format episodes title{native romaji english} synonyms startDate{year} coverImage{extraLarge large}}}}";
async function cvAni(it){const full=String(it.orig||it.title).split(" / ")[0].trim(),alts=String(it.orig||"").split(" / ").concat(it.title).filter(Boolean),y=cvYear(it),sn=cvSeason(it.orig||it.title),mv=it.fmt==="劇場版";
 const pick=list=>{let best=null;for(const m of list||[]){const names=[m.title.native,m.title.romaji,m.title.english,...(m.synonyms||[])].filter(Boolean);
   let sim=0;for(const a of alts)for(const n of names)sim=Math.max(sim,cvDice(a,n));const my=m.startDate&&m.startDate.year;
   let sc=sim+(y&&my?(my===y?.3:Math.abs(my-y)===1?.1:-.15):0)+(mv===(m.format==="MOVIE")?.05:-.1);
   const ms=Math.max(...names.map(cvSeason),0);if(sn>1&&ms&&ms!==sn)sc-=.4;if(!best||sc>best.sc)best={m,sc,sim,yr:my===y}}
  return best&&(best.sc>=.75||best.sim>=.45&&best.yr)?best.m:null};
 const q=async s=>{await sleep(2100);const j=await cvJSON("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:AL_C,variables:{q:s}})});return j&&j.data?j.data.Page.media:[]};
 let r=await q(full),m=pick(r);if(!m&&cvBase(full)&&cvBase(full)!==full){r=r.concat(await q(cvBase(full)));m=pick(r)}
 return m?m.coverImage.extraLarge||m.coverImage.large:null}
/* 日劇：TVmaze 多半用英文名登記。先用原文找，找不到就到維基百科用原文查出英文名再找；都沒有就用英文維基的海報 */
const cvParen=s=>String(s||"").replace(/\s*[（(][^)）]*[)）]\s*$/,"").trim();
const wikiQ=(host,p)=>cvJSON(`https://${host}/w/api.php?`+new URLSearchParams({format:"json",formatversion:"2",origin:"*",...p}));
async function cvJaHits(it){const base=cvBase(it.orig||it.title),y=cvYear(it);if(!base)return[];
 const rank=tt=>{const p=(String(tt).match(/[（(]([^)）]*)[)）]\s*$/)||[,""])[1];let sc=0;if(/ドラマ|テレビ|配信|Netflix|シリーズ|TV|series/i.test(p))sc+=2;else if(!p)sc+=1;
  const py=p.match(/\d{4}/);if(py)sc+=+py[0]===y?2:-3;if(/映画|小説|漫画|アニメ|film|novel|manga/i.test(p))sc-=2;return sc};
 const r=await wikiQ("ja.wikipedia.org",{action:"query",list:"search",srsearch:base,srlimit:"8",srnamespace:"0"});
 return((r&&r.query&&r.query.search)||[]).map(h=>h.title).filter(tt=>cvDice(cvParen(tt),base)>=.8).sort((a,b)=>rank(b)-rank(a)).slice(0,2)}
async function cvWiki(it){const base=cvBase(it.orig||it.title),out={names:[],img:null};if(!base)return out;

 let en=null;
 /* 1. 日文維基搜原文，名稱要對得上，再拿它連到的英文條目 */
 const hits=await cvJaHits(it);
 for(const tt of hits){const q=await wikiQ("ja.wikipedia.org",{action:"query",titles:tt,prop:"langlinks",lllang:"en",redirects:"1"});const pg=q&&q.query&&q.query.pages&&q.query.pages[0];
  const ll=pg&&pg.langlinks&&pg.langlinks[0];if(ll){en=ll.title;break}}
 /* 2. 沒有連結時，直接在英文維基搜原文，再確認那一頁連回的日文條目就是這部 */
 if(!en){const r2=await wikiQ("en.wikipedia.org",{action:"query",list:"search",srsearch:base,srlimit:"5",srnamespace:"0"});
  for(const h of ((r2&&r2.query&&r2.query.search)||[]).slice(0,3)){const q=await wikiQ("en.wikipedia.org",{action:"query",titles:h.title,prop:"langlinks",lllang:"ja",redirects:"1"});
   const pg=q&&q.query&&q.query.pages&&q.query.pages[0],ja=pg&&pg.langlinks&&pg.langlinks[0];if(ja&&cvDice(cvParen(ja.title),base)>=.8){en=h.title;break}}}
 if(!en)return out;out.names=[cvParen(en)];
 const q=await wikiQ("en.wikipedia.org",{action:"query",titles:en,prop:"pageimages",piprop:"original",pilicense:"any",redirects:"1"});const pg=q&&q.query&&q.query.pages&&q.query.pages[0];
 if(pg&&pg.original&&pg.original.source&&!/\.svg$/i.test(pg.original.source))out.img=pg.original.source;return out}
/* 用維基百科對到 Wikidata，取出 IMDb 編號，再請 TVmaze 用編號找。這樣同名不同國家的劇不會混進來 */
const WD_BAD=new Set(["Q11424","Q4167410","Q7725634","Q47461344","Q571","Q21198342","Q1667921","Q8274","Q5","Q13442814"]);
async function cvImdb(it){const base=cvBase(it.orig||it.title),y=cvYear(it),seas=!!(cvSeason(it.orig)||cvSeason(it.title));if(!base)return null;
 const qs=[];const add=async(host,titles)=>{if(!titles.length)return;const q=await wikiQ(host,{action:"query",titles:titles.join("|"),prop:"pageprops",ppprop:"wikibase_item",redirects:"1"});
  const pages=(q&&q.query&&q.query.pages)||[];for(const tt of titles){const pg=pages.find(p=>p.title===tt||(q.query.redirects||[]).some(r=>r.from===tt&&r.to===p.title)||(q.query.normalized||[]).some(n=>n.from===tt&&n.to===p.title));
   const id=pg&&pg.pageprops&&pg.pageprops.wikibase_item;if(id&&!qs.includes(id))qs.push(id)}};
 try{await add("ja.wikipedia.org",await cvJaHits(it))}catch(e){}
 const en=[base+" (TV series)",y?`${base} (${y} TV series)`:"",base,cvBase(it.title)&&cvBase(it.title)!==base?cvBase(it.title)+" (TV series)":""].filter(Boolean);
 try{await add("en.wikipedia.org",en)}catch(e){}
 if(!qs.length)return null;
 const w=await cvJSON("https://www.wikidata.org/w/api.php?"+new URLSearchParams({action:"wbgetentities",ids:qs.slice(0,8).join("|"),props:"claims",format:"json",origin:"*"}));
 for(const id of qs){const c=w&&w.entities&&w.entities[id]&&w.entities[id].claims;if(!c)continue;
  const v=p=>(c[p]||[]).map(x=>x.mainsnak&&x.mainsnak.datavalue&&x.mainsnak.datavalue.value).filter(Boolean);
  if(v("P31").some(o=>WD_BAD.has(o.id)))continue;const imdb=v("P345").find(x=>/^tt\d+$/.test(x));if(!imdb)continue;
  const yr=+(String((v("P580")[0]||v("P577")[0]||{}).time||"").match(/\d{4}/)||[0])[0];
  if(y&&yr&&(seas?(yr>y||y-yr>20):Math.abs(yr-y)>1))continue;return imdb}
 return null}
/* 拿到 TVmaze 的劇以後挑圖：先用那一季的封面，沒有就用維基百科那一季的 DVD 封面，最後才用整部劇的海報 */
async function cvShowImg(it,sh,ss){const sn=cvSeason(it.orig)||cvSeason(it.title);
 if(sn){try{ss=ss||await cvJSON(`https://api.tvmaze.com/shows/${sh.id}/seasons`);const se=(ss||[]).find(x=>x.number===sn);if(se&&se.image)return se.image.original||se.image.medium}catch(e){}
  try{const w=await cvWikiImg(`${sh.name} season ${sn}`);if(w)return w}catch(e){}}
 return sh.image&&(sh.image.original||sh.image.medium)||null}
async function cvTVQ(it,query,names){const y=cvYear(it),sn=cvSeason(it.orig)||cvSeason(it.title);
 const r=await cvJSON("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(query));if(!r||!r.length)return null;
 const c=r.map(x=>{const sh=x.show,sim=Math.max(...names.map(n=>cvDice(n,sh.name))),py=+(String(sh.premiered||"").slice(0,4))||0;
  /* 分季的作品，年份是那一季的，不是整部劇開播的年份：開播要早於那一季才加分 */
  const yb=!y||!py?0:sn>1?(py<y&&y-py<=20?.15:-.3):py===y?.3:Math.abs(py-y)===1?.15:-.15;return{sh,sim,sc:sim+yb}})
  .filter(o=>o.sc>=.75||o.sim>=.5&&o.sc>=.6).sort((a,b)=>b.sc-a.sc).slice(0,3);
 for(const o of c){let ss=null;if(sn>1){try{ss=await cvJSON(`https://api.tvmaze.com/shows/${o.sh.id}/seasons`)}catch(e){}if(!ss||!ss.some(x=>x.number===sn))continue}
  const img=await cvShowImg(it,o.sh,ss);if(img)return img}
 return null}
const IMDB=new Map();
async function cvShow(it){if(!IMDB.has(it.id))IMDB.set(it.id,await cvImdb(it));const id=IMDB.get(it.id);if(!id)return null;
 const r=await cvJSON("https://api.tvmaze.com/lookup/shows?imdb="+id);return r&&r.id?r:null}
async function cvWikiImg(title){const q=await wikiQ("en.wikipedia.org",{action:"query",titles:title,prop:"pageimages",piprop:"original",pilicense:"any",redirects:"1"});const pg=q&&q.query&&q.query.pages&&q.query.pages[0];
 return pg&&!pg.missing&&pg.original&&pg.original.source&&!/\.svg$/i.test(pg.original.source)?pg.original.source:null}
/* 換一張封面：把找得到的幾張都列出來，自己挑 */
/* TMDB：選配的來源。金鑰只存在這個瀏覽器（localStorage），不進匯出的 JSON。
   32 字的 API 金鑰用 api_key 參數；eyJ 開頭的讀取存取權杖用 Authorization 標頭。片名和簡介用台灣繁中 */
const TMK="kanei-tmdb";
function tmKey(){try{return localStorage.getItem(TMK)||""}catch(e){return""}}
async function tm(path,params={}){const k=tmKey();if(!k)return null;const bearer=/^eyJ/.test(k),q=new URLSearchParams({language:"zh-TW",...params});if(!bearer)q.set("api_key",k);
 try{const r=await fetch("https://api.themoviedb.org/3"+path+"?"+q,{headers:bearer?{Authorization:"Bearer "+k,accept:"application/json"}:{accept:"application/json"}});return r.ok?await r.json():null}catch(e){return null}}
const tmImg=(p,w="w780")=>p?`https://image.tmdb.org/t/p/${w}${p}`:"";
const TMR={JP:"日本",TW:"台灣",KR:"韓國",US:"美國",GB:"英國",CN:"中國",HK:"香港"};
const tmReg=cs=>{const c=(cs||[])[0];return c?TMR[c]||(QA_EU.has(c)?"歐洲":"其他"):""};
/* 好幾國合拍時挑一個地區：first 是最可能的國碼。分屬不同地區就標 ask，讓使用者確認 */
const ctPick=(l,first)=>{const rs=[...new Set(l.map(c=>tmReg([c])))];return{r:tmReg([l.includes(first)?first:l[0]]),ask:rs.length>1&&!(first&&l.includes(first)&&(first==="JP"||first==="KR"))}};
/* TMDB 的 production_countries 照字母排，不能直接拿第一個；先看原產國，再看原文語言和第一家製作公司 */
const tmCt=d=>{const a=(d&&d.origin_country)||[],l=a.length?a:((d&&d.production_countries)||[]).map(c=>c.iso_3166_1),g={ja:"JP",ko:"KR"}[d&&d.original_language];return ctPick(l,l.includes(g)?g:((d&&d.production_companies)||[]).map(c=>c.origin_country).find(c=>l.includes(c)))};
/* 一部作品在 TMDB 是哪一個：電影查 movie，其他查 tv；名稱要對得上，有年份時年份優先 */
const TMID=new Map();
async function tmIdOf(it){if(TMID.has(it.id))return TMID.get(it.id);const an=it.kind==="動畫",type=cvIsFilm(it)||it.fmt==="劇場版"?"movie":"tv",sn=cvSeason(it.orig)||cvSeason(it.title),y=cvYear(it),names=[...new Set([it.orig,it.title].map(x=>cvBase(String(x||"").split(" / ")[0]).replace(/\s+S\d+$/i,"")).filter(Boolean))];let hit=null,weak=null;
 for(const n of names){const r=await tm(`/search/${type}`,{query:n});let rs=(r&&r.results)||[];if(!rs.length)continue;
  const nm=x=>[x.title,x.name,x.original_title,x.original_name].filter(Boolean),yr=x=>+String(x.release_date||x.first_air_date||"").slice(0,4),isAn=x=>!x.genre_ids||x.genre_ids.includes(16);
  const like=rs.filter(x=>nm(x).some(a=>cvDice(a,n)>=.8)&&(!an||isAn(x))).sort((a,b)=>!an&&b.genre_ids&&a.genre_ids?isAn(a)-isAn(b):0);
  /* 電影和第一季：年份差太多就不是同一部；之後的季只看首播在它之前 */
  const ok=x=>!y||!yr(x)||(type==="tv"&&sn>1?yr(x)<=y:Math.abs(yr(x)-y)<=1);
  hit=like.find(x=>y&&yr(x)===y)||like.find(ok);if(hit)break;weak=weak||like[0]||rs[0]}
 const h=hit||weak,v=h?{type,id:h.id,poster:h.poster_path,lang:h.original_language||"",ct:h.origin_country||[],g:h.genre_ids,weak:!hit}:null;TMID.set(it.id,v);return v}
/* 自動選用：各季先用那一季的海報；那一季沒有時回傳整部的，並標示 whole */
async function tmBest(it){const h=await tmIdOf(it);if(!h||h.weak)return null;const sn=h.type==="tv"&&(cvSeason(it.orig)||cvSeason(it.title));let cn=null;
 if(sn){const u=(await tmPosters(`/tv/${h.id}/season/${sn}/images`,h))[0];if(u&&!TMCN.has(u))return{u};cn=u}
 const u=(await tmPosters(`/${h.type}/${h.id}/images`,h))[0];if(u&&!TMCN.has(u))return{u,whole:sn>1};return cn||u?{u:cn||u,cn:true}:null}
/* TMDB 金鑰設定視窗 */
const tmm=$("#tmm");
function tmOpen(msg){const k=tmKey();tmm.querySelector(".tmbox").innerHTML=dxHd(t("tmMenu"),"",t("tmSave"),{off:true})+`<div class="nfsc pfd"><p>${tx(t("tmWhy"))}</p>
 <ol class="tmst"><li>${tx(t("tmS1"))} <a href="https://www.themoviedb.org/signup" target="_blank" rel="noopener noreferrer">themoviedb.org</a></li><li>${tx(t("tmS2"))} <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noopener noreferrer">${tx(t("tmS2l"))}</a></li><li>${tx(t("tmS3"))}</li></ol>
 <div class="qaf tmf"><input class="qaq tmi" type="password" autocomplete="off" spellcheck="false" placeholder="${esc(t("tmPh"))}" value="${esc(k)}" aria-label="${esc(t("tmPh"))}"></div>
 <p class="meta tmmsg">${tx(msg||(k?t("tmHas"):t("tmNote")))}</p>
 ${k?`<div class="pfb"><button class="qabt" data-tmclr>${tx(t("tmClear"))}</button></div>`:""}</div>`;
 tmm.classList.add("open")}
const tmNew=()=>{const i=tmm.querySelector(".tmi"),v=i?i.value.trim():"";return v&&v!==tmKey()?v:""};
function tmClose(){tmm.classList.remove("open");}
winReg(tmm,{l:t("tmMenu"),shut:tmClose,dirty:()=>tmNew()&&["捨棄輸入的金鑰？","金鑰還沒有儲存。"]});
tmm.addEventListener("input",()=>{tmm.querySelector("[data-dxok]").disabled=!tmNew()});
tmm.addEventListener("click",async e=>{const x=e.target; if(x.closest("[data-tmclr]")){try{localStorage.removeItem(TMK)}catch(e){}TMID.clear();return tmOpen(t("tmCleared"))}
 if(x.closest("[data-dxok]")){const v=tmNew();if(!v)return;tmm.querySelector("[data-dxok]").disabled=true;const old=tmKey();try{localStorage.setItem(TMK,v)}catch(e){}
  tmm.querySelector(".tmmsg").textContent=t("tmTesting");const ok=await tm("/configuration");TMID.clear();
  if(ok&&ok.images){tmOpen(t("tmOk"))}else{try{old?localStorage.setItem(TMK,old):localStorage.removeItem(TMK)}catch(e){}tmOpen(t("tmBad"))}}});
tmm.addEventListener("keydown",e=>{if(e.target.matches(".tmi")&&e.key==="Enter"){e.preventDefault();tmm.querySelector("[data-dxok]").click()}});
async function cvCands0(it){const out=[],add=(src,lab)=>{if(src&&!out.some(o=>o.src===src))out.push({src,lab})};
 if(it.kind==="動畫"){const qs=[String(it.orig||it.title).split(" / ")[0].trim()];const b=cvBase(qs[0]);if(b&&b!==qs[0])qs.push(b);
  for(const q of qs){const j=await cvJSON("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query:AL_C,variables:{q}})});
   for(const m of (j&&j.data?j.data.Page.media:[]).slice(0,8))add(m.coverImage.extraLarge||m.coverImage.large,[m.title.native||m.title.romaji,m.startDate&&m.startDate.year].filter(Boolean).join(" · "))}
  return out}
 if(cvIsFilm(it)){for(const h of await cvFilmHits(it))if(h.img)add(h.img,`${t("cvWiki")} · ${h.d||h.title}`);return out}
 const base=cvBase(it.orig||it.title),sn=cvSeason(it.orig)||cvSeason(it.title);let names=[base];
 const tvq=async q=>{const r=await cvJSON("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(q));return(r||[]).slice(0,2).map(x=>x.show)};
 let shows=[];try{const sh=await cvShow(it);if(sh)shows=[sh]}catch(e){}
 if(!shows.length)shows=await tvq(base);if(!shows.length){try{const w=await cvWiki(it);names=names.concat(w.names);for(const n of w.names)shows=shows.concat(await tvq(n));if(w.img)add(w.img,t("cvWiki"))}catch(e){}}
 for(const sh of shows.slice(0,2)){try{const ss=await cvJSON(`https://api.tvmaze.com/shows/${sh.id}/seasons`)||[];const se=ss.find(x=>x.number===(sn||1));if(se&&se.image)add(se.image.original||se.image.medium,`TVmaze · ${sh.name} · ${t("cvSeasonN",sn||1)}`)}catch(e){}
  if(sh.image)add(sh.image.original||sh.image.medium,`TVmaze · ${sh.name}`);
  if(sn)try{add(await cvWikiImg(`${sh.name} season ${sn}`),`${t("cvWiki")} · ${t("cvSeasonN",sn)}`)}catch(e){}
  try{add(await cvWikiImg(sh.name+" (TV series)")||await cvWikiImg(sh.name),t("cvWiki"))}catch(e){}}
 return out}
async function cvCands(it){const out=[],add=(src,lab)=>{if(src&&!out.some(o=>o.src===src))out.push({src,lab})},T=[];
 if(tmKey())try{const h=await tmIdOf(it);if(h){const sn=h.type==="tv"&&(cvSeason(it.orig)||cvSeason(it.title));if(sn)for(const u of await tmPosters(`/tv/${h.id}/season/${sn}/images`,h))T.push([u,`TMDB · ${t("cvSeasonN",sn)}`]);for(const u of await tmPosters(`/${h.type}/${h.id}/images`,h))T.push([u,"TMDB"]);T.weak=h.weak}}catch(e){}
 const good=()=>{for(const[u,l]of T)if(!TMCN.has(u))add(u,l)};if(!T.weak)good();try{for(const o of await cvCands0(it))add(o.src,o.lab)}catch(e){}good();for(const[u,l]of T)add(u,l);return out}
/* 電影：TVmaze 只有影集，同名的電影會配到影集（像 Rush Hour）。改到英文維基百科搜「名稱 film」，
   只收簡介寫著是電影的條目，有年份時年份要對得上 */
const cvIsFilm=it=>it.kind==="電影"||(it.kind==="紀錄片"||it.kind==="其他")&&it.eps===1;
async function cvFilmHits(it){const names=[...new Set([cvBase(it.orig||""),cvBase(it.title||"")].filter(Boolean))],y=cvYear(it),out=[];
 for(const n of names){const r=await wikiQ("en.wikipedia.org",{action:"query",generator:"search",gsrsearch:n+" film",gsrlimit:"6",gsrnamespace:"0",prop:"pageimages|description",piprop:"original",pilicense:"any",redirects:"1"});
  const pages=((r&&r.query&&r.query.pages)||[]).sort((a,b)=>(a.index||0)-(b.index||0));
  for(const pg of pages){const d=String(pg.description||""),base=cvBase(cvParen(pg.title));
   if(!/\bfilm\b|documentary|concert/i.test(d)||/series|season|episode|franchise/i.test(d))continue;
   if(cvDice(cvNorm(base),cvNorm(n))<.8&&cvNorm(base)!==cvNorm(n))continue;
   const py=+(String(pg.title+" "+d).match(/\b(19|20)\d{2}\b/)||[0])[0];
   const img=pg.original&&pg.original.source&&!/\.svg$/i.test(pg.original.source)?pg.original.source:null;
   if(!out.some(o=>o.title===pg.title))out.push({title:pg.title,d,img,py,ok:!y||!py||Math.abs(py-y)<=1,ex:cvNorm(base)===cvNorm(n)})}}
 /* 年份對得上的優先，再來是名稱完全一樣的（Rush Hour 排在 Rush Hour 2 前面） */
 return out.sort((a,b)=>b.ok-a.ok||b.ex-a.ex)}
async function cvFilm(it){const h=await cvFilmHits(it),hit=h.find(x=>x.ok&&x.img);return hit?hit.img:null}
async function cvTV(it){const base=cvBase(it.orig||it.title),tb=cvBase(it.title);if(!base)return null;
 try{const sh=await cvShow(it);if(sh){const u=await cvShowImg(it,sh);if(u)return u}}catch(e){}
 const names=[base,tb].filter(Boolean);let u=await cvTVQ(it,base,names);if(u)return u;
 let w={names:[],img:null};try{w=await cvWiki(it)}catch(e){}
 for(const en of w.names){u=await cvTVQ(it,en,names.concat(en));if(u)return u}
 return w.img}
/* 圖片能讀進來就縮小存在這個瀏覽器；對方網站不讓讀時，改存圖片網址，畫面一樣看得到 */
async function cvSave(id,url){try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),20000);const r=await fetch(url,{signal:ac.signal});clearTimeout(tm);if(r.ok){const b=await shrink(await r.blob());if(b){try{if(idb)idb.transaction("c","readwrite").objectStore("c").put(b,id)}catch(e){}const o=CV.get(id);if(o&&o.startsWith("blob:"))URL.revokeObjectURL(o);CV.set(id,URL.createObjectURL(b));return}}}catch(e){}
 try{if(idb)idb.transaction("c","readwrite").objectStore("c").put(url,id)}catch(e){}CV.set(id,url)}
$("#now").addEventListener("click",e=>{const b=e.target.closest("[data-now]");if(b)openPeek(b.dataset.now)});
/* 切換時讓內容淡入；分頁底線滑到新的位置 */
function anim(el){if(!el)return;el.classList.remove("vin");void el.offsetWidth;el.classList.add("vin")}
$("#out").addEventListener("animationend",e=>{if(e.target.id==="out")e.target.classList.remove("vin")});
/* 選取中的分頁底下有一塊玻璃。按下去就先移過去，不等畫面重畫；手機上可以按住它左右拖，直接貼著手指走 */
const TI={x:0,y:0,an:null};
function tabTo(a){const i=$("#tabs .tind"),x=a.offsetLeft,y=a.offsetTop,was=i.classList.contains("on");i.style.width=a.offsetWidth+"px";i.style.height=a.offsetHeight+"px";
 if(was&&(x!==TI.x||y!==TI.y)&&!noMotion()&&!TI.jump){const f=getComputedStyle(i).transform;if(TI.an)TI.an.cancel();TI.an=i.animate([{transform:f==="none"?"translate(0,0)":f},{transform:`translate(${x}px,${y}px)`}],{duration:160,easing:"cubic-bezier(.2,.8,.2,1)"})}
 i.style.transform=`translate(${x}px,${y}px)`;TI.x=x;TI.y=y;TI.jump=false;i.classList.add("on")}
function tabInd(){const tb=$("#tabs"),i=tb&&tb.querySelector(".tind"),a=tb&&tb.querySelector('.tab[aria-pressed="true"]');if(!i)return;
 if(!a||!a.offsetWidth){i.classList.remove("on");return}tabTo(a)}
const dockOn=()=>getComputedStyle($("#tabs")).position==="fixed";
{const tb=$("#tabs");let d=null;
 tb.addEventListener("pointerdown",e=>{if(e.button)return;const t=e.target.closest(".tab");if(!t)return;const dock=dockOn(),r=tb.getBoundingClientRect();
  d={x:e.clientX,id:e.pointerId,go:false,dock,l:r.left,w:r.width,i:tb.querySelector(".tind"),tabs:[...tb.querySelectorAll(".tab")].map(b=>{const q=b.getBoundingClientRect();return[b,q.left+q.width/2]})};if(d.i.classList.contains("on"))tabTo(t)});
 const near=x=>d.tabs.reduce((a,b)=>Math.abs(b[1]-x)<Math.abs(a[1]-x)?b:a)[0];
 addEventListener("pointermove",e=>{if(!d||!d.dock||e.pointerId!==d.id)return;if(!d.go){if(Math.abs(e.clientX-d.x)<4)return;d.go=true;if(TI.an)TI.an.cancel();tb.classList.add("drag");d.i.classList.add("on");d.iw=d.i.offsetWidth}
  d.i.style.transform=`translate(${Math.max(4,Math.min(d.w-d.iw-4,e.clientX-d.l-d.iw/2))}px,${TI.y}px)`;
  const t=near(e.clientX);if(t!==d.hot){if(d.hot)d.hot.classList.remove("hot");t.classList.add("hot");d.hot=t}},{passive:true});
 const end=e=>{if(!d||e.pointerId!==d.id)return;const g=d.go,t=g&&near(e.clientX),up=e.type==="pointerup";if(d.hot)d.hot.classList.remove("hot");d=null;
  if(!g){if(!up||!e.target.closest||!e.target.closest("#tabs .tab"))tabInd();return}
  tb.classList.remove("drag");TI.x=-1;tb._skip=performance.now();
  if(up&&(t.dataset.view!==D.active||STATS!=null)){tabTo(t);requestAnimationFrame(()=>setTimeout(()=>goView(t.dataset.view)))}else tabInd()};
 addEventListener("pointerup",end);addEventListener("pointercancel",end);
 tb.addEventListener("click",e=>{if(tb._skip&&performance.now()-tb._skip<350){e.stopImmediatePropagation();e.preventDefault()}},true)}
addEventListener("resize",()=>{TI.jump=true});
addEventListener("resize",()=>requestAnimationFrame(tabInd));document.fonts&&document.fonts.ready.then(tabInd);
function goView(id){if(STATS!=null){STATS=null;document.body.classList.remove("stm")}scrollTo(0,0);const ch=D.active!==id,wasSt=D.active==="status",toSt=id==="status";D.active=id;SEL.clear();save();render();if(ch)anim($("#out"));if(peekId)renderPeek()}
$("#tabs").addEventListener("click",e=>{const b=e.target.closest("[data-view]");if(b)goView(b.dataset.view)});
/* 按標題的存檔點 logo 回到書架 */
$("#home").addEventListener("click",()=>{if(STATS!=null)closeStats();if(D.views.some(v=>v.id==="gal"))goView("gal")});
const qi=$("#q");
/* 搜尋：放大鏡往左移、帶出輸入欄；空的時候離開就往右收回 */
const qbox=$("#qbox"),qOpen=on=>{qbox.classList.toggle("open",on);$("#qx").tabIndex=on?0:-1;if(on)qi.focus({preventScroll:true})};
$("#bq").addEventListener("mousedown",e=>{if(qbox.classList.contains("open"))e.preventDefault()});
$("#bq").onclick=()=>{if(STATS!=null&&STATS!=="graph")closeStats();qOpen(true)};qi.addEventListener("focus",()=>{if(STATS!=null&&STATS!=="graph")closeStats();if(!qbox.classList.contains("open"))qOpen(true)});
qi.addEventListener("keydown",e=>{if(e.key==="Escape"){e.stopPropagation();if(qi.value){qi.value="";Q="";render()}qi.blur()}});
qi.addEventListener("input",()=>{if(STATS==="graph"||Q===qi.value)return;Q=qi.value;render()});
qi.addEventListener("blur",()=>{if(!qi.value)qOpen(false)});
/* 叉叉：有字就清掉、游標留在搜尋欄；已經是空的就收起來 */
const qx=$("#qx");qx.addEventListener("mousedown",e=>e.preventDefault());
qx.addEventListener("click",()=>{if(qi.value){qi.value="";Q="";render();qi.focus({preventScroll:true})}else{qOpen(false);qi.blur()}});
$("#pills").addEventListener("click",async e=>{
 const sm=e.target.closest("[data-stm]");if(sm){const f=V().filters.find(f=>f.k==="status"),cur=f&&f.v.length===1?f.v[0]:"",os=P("status").o.map(o=>o[0]),a=await menu(sm,[...os.map(s=>[s,s,s===cur?"sel":"",mk(s),String(D.items.filter(i=>i.status===s).length)]),["x","全部",cur?"":"sel"]]);
  const b=$("#sts").querySelector(`[data-st="${CSS.escape(a==="x"?cur:a)}"]`);if(b&&(a==="x"?cur:a!==cur))b.click();return}
 const tb=e.target.closest("[data-iptf]");if(tb){const v=V(),ty=tb.dataset.iptf;v.iptype=v.iptype===ty?null:ty;save();render();anim($("#out"));return}
 const kb=e.target.closest("[data-kind]");if(kb){const v=V(),k=kb.dataset.kind,kf=v.filters.find(f=>f.k==="kind");
  if(kf&&kf.v.length===1&&kf.v[0]===k)v.filters=v.filters.filter(f=>f!==kf);else{v.filters=v.filters.filter(f=>f.k!=="kind");v.filters.push({k:"kind",v:[k]})}save();render();anim($("#out"));return}
 
 if(e.target.closest("[data-unf]")){const u=rows(V()).filter(unfinished).concat(D.items.filter(unfinished));const cur=u.findIndex(i=>i.id===peekId);const nx=u.find((i,n)=>n>cur&&i.id!==peekId)||u[0];if(nx)openPeek(nx.id);return}});
/* 右下角的 ＋ 依所在頁面決定要新增什麼 */
const fabKind=()=>STATS!=null?"work":V().id==="ip"?"ip":"work";
function fabNew(){const k=fabKind();if(k==="ip")return newIP();qaOpen()}
/* 快速加入：打片名，同時到 AniList（動畫）和 TVmaze（影集）找；打中文時先到中文維基把片名對成日文、英文再找。
   點「加入」就建一部，能帶的欄位（原文名稱、類別、播出形式、集數、上映時間、地區、平台、封面）都帶進來；看完的日期和評分不填 */
let QA=null;const qam=$("#qam");
const QA_ST=["未開始","進行中","已完成"],QA_REG={JP:"日本",TW:"台灣",KR:"韓國",US:"美國",GB:"英國",CN:"中國",HK:"香港"},QA_EU=new Set(["FR","DE","ES","IT","SE","DK","NO","FI","NL","BE","IE","PL","AT","CH","PT","IS","CZ"]);
const qaOpt=(k,v)=>v&&P(k)&&P(k).o.some(o=>o[0]===v)?v:"";
const qaHan=s=>/[一-鿿]/.test(s)&&!KANA.test(s);
const qaSame=(a,b)=>a&&b&&cvNorm(cvBase(a))===cvNorm(cvBase(b));
const qaHave=names=>D.items.find(i=>[i.orig,i.title].some(x=>names.some(n=>qaSame(x,n))));
function qaOpen(){PKB=null;if(peekId)closePeek();QA={q:"",st:"未開始",rt:null,dt:"",res:null,busy:false,seq:0,added:{},ap:{},sel:new Set(),mode:"one",ip:"",ipty:"work",pf:[],
  ls:{text:"",rows:[],busy:false,done:0},ix:{q:"",ents:null,busy:false,works:null,ent:null,sel:new Set(),done:new Map(),have:[]}};
 qam.querySelector(".qabox").innerHTML=dxHd(t("qaT"))+`
 <div class="qatabs" role="tablist"></div><div class="qabody"></div>`;
 qaBody();qam.classList.add("open")}
function qaClose(){qam.classList.remove("open");QA=null;render()}
function qaRes(){if(!QA)return;if(QA.mode!=="one"){qaSetDraw();return QA.mode==="list"?lsRows():ixRes()}const st=qam.querySelector(".qast"),r=qam.querySelector(".qar"),ft=qam.querySelector(".qafoot");
 const dk=QA.st==="已完成"?"qaEnd":QA.st==="進行中"?"qaStart":"";
 st.innerHTML=qaStRow()
  +(QA.st==="已完成"?`<div class="qarow"><span class="meta">${tx(t("qaRate"))}</span><button type="button" class="hrsb" data-qart="-1" aria-label="評分減 0.1">${ico("minus")}</button><span class="m qarv${QA.rt==null?" e":""}">${QA.rt==null?tx(t("qaNoRate")):QA.rt.toFixed(1)}</span><button type="button" class="hrsb" data-qart="1" aria-label="評分加 0.1">${ico("plus")}</button>${QA.rt!=null?`<button class="qas" data-qart="0">${tx(t("qaClr"))}</button>`:""}</div>`:"")
  +(dk?`<div class="qarow"><span class="meta">${tx(t(dk))}</span>`+[["d","qaToday"],["m","qaMonth"],["","qaNoDate"]].map(([v,k])=>`<button class="qas${QA.dt===v?" on":""}" data-qadt="${v}" aria-pressed="${QA.dt===v}">${tx(t(k))}</button>`).join("")+`</div>`:"");
 const btn=(key,x,inner)=>{const id=QA.added[key],ai=id&&find(id);if(ai)return QA_ST.map(s=>`<button class="qas${ai.status===s?" on":""}" data-qaset="${esc(id)}" data-st="${s}" aria-pressed="${ai.status===s}">${stag(s)}</button>`).join("")+`<button data-qaopen="${esc(id)}">${tx(t("qaOpenIt"))}</button>`;const h=dxHave(key[0],x);
  return (h?`<button class="qahv" data-qaopen="${esc(h.it.id)}" title="${esc(t("qaHaveT"))}">${tx(t("qaHave",pad(h.it.no)))}</button>${h.fix?`<button class="dxf" data-dxfill="${key}">帶入資料</button>`:""}`:"")+(h&&h.fix&&h.same?"":inner)};
 const row=(img,title,sub,btns)=>`<div class="qai"><span class="lkc">${img?`<img src="${esc(img)}" alt="" loading="lazy">`:""}</span><span class="lkx"><span class="lkt">${title}</span><span class="meta">${tx(sub)}</span></span><span class="qab">${btns}</span></div>`;
 let h="";
 if(QA.busy)h=winBusy(t("lkBusy"));
 else if(QA.res){const{al,tv,wk}=QA.res,tmr=QA.res.tm||[];
  if(tmr.length)h+=`<div class="qag"><p class="meta">${tx(t("qaTm"))}</p>${tmr.map((x,i)=>row(x.img,tx(x.title)+(x.f.orig&&x.f.orig!==x.title?` <span class="sf qao"${KANA.test(x.f.orig)?' lang="ja"':""}>${txo(x.f.orig)}</span>`:""),[x.f.kind,(x.f.release||"").slice(0,4),x.f.region].filter(Boolean).join(" · "),btn("m"+i,x,`<button data-qaadd="m:${i}">${tx(t("qaAdd"))}</button>`))).join("")}</div>`;
  if(al.length)h+=`<div class="qag"><p class="meta">${tx(t("qaAl"))}</p>${al.map((x,i)=>row(x.img,tx(x.title)+(x.f.orig&&x.f.orig!==x.title?` <span class="sf qao"${KANA.test(x.f.orig)?' lang="ja"':""}>${txo(x.f.orig)}</span>`:""),[x.f.fmt,(x.f.release||"").slice(0,4),x.f.eps?t("lkEps",x.f.eps):"",x.f.credits].filter(Boolean).join(" · "),btn("a"+i,x,`<button data-qaadd="a:${i}">${tx(t("qaAdd"))}</button>`))).join("")}</div>`;
  if(tv.length)h+=`<div class="qag"><p class="meta">${tx(t("qaTv"))}</p>${tv.map((x,i)=>row(x.img,tx(x.title)+(x.f.orig!==x.title?` <span class="sf qao">${txo(x.f.orig)}</span>`:""),[x.f.kind,(x.f.release||"").slice(0,4),x.net,x.f.region].filter(Boolean).join(" · "),btn("t"+i,x,`<button data-qaadd="t:${i}">${tx(t("qaAdd"))}</button>`))).join("")}</div>`;
  if(wk.length)h+=`<div class="qag"><p class="meta">${tx(t("qaWk"))}</p>${wk.map((x,i)=>row(x.img,tx(x.title),[x.en,x.ja].filter(Boolean).join(" · "),btn("w"+i,x,["電影","影集","動畫","紀錄片"].map(k=>`<button data-qaadd="w:${i}:${k}">${tx(k)}</button>`).join("")))).join("")}</div>`;
  if(!al.length&&!tv.length&&!wk.length&&!tmr.length)h=`<p class="meta qam">${tx(!navigator.onLine?"沒有網路連線。":QA.err?t("lkFail"):t("lkNone"))}</p>`}
 else h=`<div class="qam"><p>${tx(t(tmKey()?"qaHintTm":"qaHint"))}</p><p class="qawn"><span class="wm">${ico("warn")}</span><span>${tx(t("qaWarn"))}</span></p></div>`;
 r.innerHTML=h;
 /* 每個來源先列 6 筆，按一次「顯示更多」就全部列出 */
 if(!QA.all)for(const g of r.querySelectorAll(".qag")){const l=[...g.querySelectorAll(".qai")];if(l.length>6){l.slice(6).forEach(e=>{e.hidden=true});g.insertAdjacentHTML("beforeend",`<button class="dxm" data-dxmore>顯示更多${ico("down")}</button>`)}}
 const q=QA.q.trim();
 const ns=[...QA.sel].filter(k=>!QA.added[k.replace(":","")]).length;
 qaOk(ns,ns);ft.innerHTML=`<button class="qabt qabl" data-qablank>${ico("plus")}<span>${tx(q?`手動加入「${q}」`:"手動輸入資料")}</span></button>`}
async function qaWiki(q){const r=await wikiQ("zh.wikipedia.org",{action:"query",generator:"search",gsrsearch:q,gsrlimit:"5",gsrnamespace:"0",prop:"langlinks|pageimages|info|pageprops",ppprop:"wikibase_item",lllimit:"max",piprop:"original",inprop:"varianttitles",redirects:"1"});
 return((r&&r.query&&r.query.pages)||[]).sort((a,b)=>(a.index||0)-(b.index||0)).map(pg=>{const ll=l=>{const x=(pg.langlinks||[]).find(y=>y.lang===l);return x?cvParen(x.title):""};
  return{title:cvParen((pg.varianttitles&&pg.varianttitles["zh-tw"])||pg.title),ja:ll("ja"),en:ll("en"),wd:(pg.pageprops||{}).wikibase_item||"",img:pg.original&&!/\.svg$/i.test(pg.original.source)?pg.original.source:""}})}
async function qaAl(qs){const out=[];for(const q of qs){try{for(const m of await alSearch(q,30))if(!out.some(o=>o.m.id===m.id))out.push({m})}catch(e){}if(out.length>=6)break}return out.slice(0,30)}
async function qaTv(qs){const out=[];for(const q of qs){try{for(const x of (await cvJSON("https://api.tvmaze.com/search/shows?q="+encodeURIComponent(q),undefined,1))||[])if(x.show&&!out.some(o=>o.sh.id===x.show.id))out.push({sh:x.show})}catch(e){}if(out.length>=6)break}return out.slice(0,30)}
async function qaRun(){const q=QA.q.trim();if(!q)return;const my=++QA.seq;QA.all=false;QA.busy=true;QA.err=false;QA.added={};QA.sel=new Set();qaRes();
 const r=await qaSearch(q);if(!QA||my!==QA.seq)return;QA.err=r.err;QA.res=r;QA.busy=false;qaRes()}
/* 用片名到各個來源找，快速加入和貼上清單共用 */
/* TMDB 一筆結果轉成快速加入用的欄位 */
const qaTm=x=>{const mv=x.media_type==="movie",g=x.genre_ids||[],jp=mv?x.original_language==="ja":(x.origin_country||[]).includes("JP")||x.original_language==="ja";
  const kind=g.includes(16)&&jp?"動畫":g.includes(99)?"紀錄片":mv?"電影":"影集";
  const f={kind,orig:mv?x.original_title:x.original_name,release:(mv?x.release_date:x.first_air_date)||"",region:mv?({ja:"日本",ko:"韓國"}[x.original_language]||""):tmReg(x.origin_country),fmt:kind==="動畫"?(mv?"劇場版":"TVアニメ"):"",eps:mv?1:null};
  return{x,f,mv,title:(mv?x.title:x.name)||f.orig,img:tmImg(x.poster_path,"w92"),big:tmImg(x.poster_path)}};
/* TVmaze 一筆結果轉成快速加入用的欄位 */
const qaTvX=sh=>{const c=(sh.network&&sh.network.country)||(sh.webChannel&&sh.webChannel.country)||null,cc=c&&c.code,net=(sh.webChannel&&sh.webChannel.name)||(sh.network&&sh.network.name)||"",kind=sh.type==="Documentary"?"紀錄片":sh.type==="Animation"&&(sh.language==="Japanese")?"動畫":"影集";
  return{sh,net,f:{kind,orig:sh.name,release:sh.premiered||"",region:cc?QA_REG[cc]||(QA_EU.has(cc)?"歐洲":"其他"):"",platforms:[net].filter(x=>qaOpt("platforms",x)),fmt:kind==="動畫"?"TVアニメ":""},img:sh.image&&(sh.image.medium||sh.image.original),big:sh.image&&(sh.image.original||sh.image.medium)}};
/* gate：一次找很多部時用。已經確定不是動畫就不問 AniList，要問的排隊。an 是已經知道是不是動畫 */
async function qaSearch(q,gate,an){let err=false;
 const han=qaHan(q);let wk=[];if(han)try{wk=await qaWiki(q)}catch(e){err=true}
 const tvP=qaTv([q,...wk.map(w=>w.en).filter(Boolean)].slice(0,3)),tmP=tmKey()?tm("/search/multi",{query:q}).catch(e=>{if(!gate)throw e;return null}):null;
 const alP=an===false?[]:gate?Promise.all([tvP,tmP]).then(([tv,m])=>{const hit=[...tv.filter(o=>cvNorm(o.sh.name)===cvNorm(q)||wk.some(w=>w.en&&cvNorm(w.en)===cvNorm(o.sh.name))).map(o=>o.sh.type==="Animation"),...((m&&m.results)||[]).filter(x=>/^(movie|tv)$/.test(x.media_type)&&[x.title,x.name,x.original_title,x.original_name].some(n=>n&&cvNorm(n)===cvNorm(q))).map(x=>(x.genre_ids||[]).includes(16))];
  return!an&&hit.length&&!hit.includes(true)?[]:gate(()=>{const n=(wk.find(w=>w.ja)||{}).ja||q;return alSearch(n).catch(e=>{if(!/ 429$/.test(e.message))throw e;return sleep(60000).then(()=>alSearch(n))})}).then(l=>l.map(m=>({m})),()=>{err=true;return[]})}):qaAl([q,...wk.map(w=>w.ja).filter(Boolean)].slice(0,3));
 const[al0,tv0,tm0]=await Promise.all([alP,tvP,tmP]);
 const used=new Set();
 const zh=(names,key)=>{const i=wk.findIndex(w=>names.some(n=>w[key]&&(cvDice(w[key],n)>=.85||cvDice(w[key],moBase(n))>=.95)));if(i<0)return null;used.add(i);return wk[i].title};
 const al=al0.map(({m})=>{const f=alFill(m),z=zh([m.title.native,m.title.romaji].filter(Boolean),"ja"),sn=Math.max(cvSeason(m.title.native),cvSeason(m.title.romaji));return{m,f,zh:!!z,title:z?moBase(z)+(sn>1&&f.fmt!=="劇場版"?` S${sn}`:""):han?q:f.orig,img:m.coverImage&&m.coverImage.medium,big:m.coverImage&&(m.coverImage.extraLarge||m.coverImage.medium)}});
 const tv=tv0.map(({sh})=>{const z=zh([sh.name],"en");return{...qaTvX(sh),zh:!!z,title:z||(han?q:sh.name)}});
 /* TMDB：片名直接是台灣繁中，電影、影集、動畫都有 */
 const tmr=((tm0&&tm0.results)||[]).filter(x=>x.media_type==="movie"||x.media_type==="tv").map(qaTm);
 return{al,tv,wk:wk.filter((_,i)=>!used.has(i)),tm:tmr,err}}
function qaMake(f){const no=Math.max(0,...D.items.map(i=>i.no||0))+1;
 const it={id:"n"+Date.now().toString(36)+Math.random().toString(36).slice(2,5),no,kind:"動畫",fmt:"",region:"",title:"",orig:"",pos:"本番",season:"非當季",status:QA?QA.st:"未開始",start:"",end:"",release:"",rating:null,platforms:[],series:[],ep:null,eps:null,credits:"",note:""};
 for(const[k,v]of Object.entries(f)){if(v==null||v==="")continue;if(k==="platforms"){it.platforms=v.filter(x=>qaOpt("platforms",x));continue}const p=P(k);if(p&&OPTT.includes(p.t)&&!p.o.some(o=>o[0]===v))continue;it[k]=v}
 if(it.kind==="動畫"&&!it.fmt)it.fmt="TVアニメ";if(noFmt(it))it.fmt="";
 if(it.status==="已完成"&&+it.eps>0)it.ep=+it.eps;
 if(QA)QA.ap[it.id]=qaApply(it);
 const bulk=QA&&QA.bulk;if(!bulk)snap();D.items.push(it);if(!bulk){save();render()}return it}
/* 加入時選的評分和日期：已完成填評分和完成日期（電影、劇場版開始日期同一天），進行中填開始日期。不記得就空著 */
const qaDate=()=>QA.dt==="d"?today():QA.dt==="m"?today().slice(0,7):"";
function qaApply(it){const a={},d=qaDate(),set=(k,v)=>{it[k]=v;a[k]=v};
 if(it.status==="已完成"){if(QA.rt!=null)set("rating",QA.rt);if(d){set("end",d);if(it.kind==="電影"||it.fmt==="劇場版"||+it.eps===1)set("start",d)}}
 else if(it.status==="進行中"&&d)set("start",d);return a}
/* 加入後直接換觀看狀態：先拿掉加入時自動填的評分和日期，再照新的狀態補集數、日期 */
function qaSetSt(id,st){const it=find(id);if(!it||it.status===st)return;snap();const was=it.status;
 for(const[k,v]of Object.entries(QA.ap[id]||{}))if(it[k]===v)it[k]=k==="rating"?null:"";
 it.status=st;
 if(st==="已完成"){if(+it.eps>0)it.ep=+it.eps}else if(was==="已完成")it.ep=+it.eps>0?0:null;
 QA.ap[id]=qaApply(it);save();render();qaRes()}
/* 用一筆搜尋結果建立作品；ex 是要另外蓋上的欄位 */
function qaMakeX(g,x,k,ex={}){let it;
 if(g==="a"){const f=x.f;it=qaMake({...f,title:x.title,eps:f.eps||null,...ex})}
 else if(g==="t"||g==="m")it=qaMake({...x.f,title:x.title,...ex});
 else it=qaMake({title:x.title,kind:k,fmt:k==="動畫"?"TVアニメ":"",...ex});
 return it}
/* 封面在背景補 */
/* TMDB 搜到的作品直接用它的編號，不必再用名稱找一次 */
const tmSeed=(id,x)=>{if(x&&x.x&&x.x.id)TMID.set(id,{type:x.mv?"movie":"tv",id:x.x.id,poster:x.x.poster_path,lang:x.x.original_language||"",ct:x.x.origin_country||[],weak:false})};
/* 搜尋結果自己的圖不是最好的來源：有 TMDB 就用 TMDB，沒有才用它 */
async function cvFor(g,x,it){if(g==="m")tmSeed(it.id,x);let u=null;try{if(g==="m"||g==="w")u=await cvAuto(it);else if(tmKey()){const b=await tmBest(it);if(b&&!b.cn&&!b.whole)u=b.u}}catch(e){}return u||x.big||g==="w"&&x.img||null}
async function qaBg(g,x,id){try{const it=find(id);if(it&&!(g==="t"&&CV.get(id))){const u=await cvFor(g,x,it);if(u&&find(id))await cvSave(id,u)}}catch(e){}}
qam.addEventListener("click",e=>{const x=e.target;if(!QA)return;
 const s=x.closest("[data-qas]");if(s){QA.st=s.dataset.qas;return qaRes()}
 const sw=x.closest("[data-qaset]");if(sw)return qaSetSt(sw.dataset.qaset,sw.dataset.st);
 const rb=x.closest("[data-qart]");if(rb){const d=+rb.dataset.qart;QA.rt=!d?null:QA.rt==null?4:Math.min(5,Math.max(0,Math.round(QA.rt*10+d)/10));return qaRes()}
 const db=x.closest("[data-qadt]");if(db){QA.dt=db.dataset.qadt;return qaRes()}
 if(x.closest("[data-qago]")){QA.q=qam.querySelector(".qaq").value;return qaRun()}
 const a=x.closest("[data-qaadd]");if(a){a.disabled=true;return qaAdd(a.dataset.qaadd)}
 const o=x.closest("[data-qaopen]");if(o){const id=o.dataset.qaopen,q=QA,bx=qam.querySelector(".qabox"),y=bx.scrollTop;qaClose();
  /* 關掉作品頁後，回到剛才的搜尋結果 */
  return pkFrom(id,()=>{if(QA)return;QA=q;qaRes();qam.classList.add("open");bx.scrollTop=y})}
 });
qam.addEventListener("input",e=>{if(e.target.matches(".qaq")&&QA){QA.q=e.target.value;qaRes()}});
qam.addEventListener("keydown",e=>{if(e.target.matches(".qaq")){if(e.key==="Enter"){e.preventDefault();QA.q=e.target.value;qaRun()}}});
/* 觀看狀態那一列，快速加入的三種用法共用 */
function qaStRow(){return`<div class="qarow"><span class="meta">${tx(t("qaAs"))}</span>`+QA_ST.map(s=>`<button class="qas${QA.st===s?" on":""}" data-qas="${s}" aria-pressed="${QA.st===s}">${stag(s)}</button>`).join("")+`</div>`}
/* 要用的 IP：清單裡沒有就新增，加完再比對有沒有很像的 */
function qaIpUse(){const n=(QA.ip||"").trim();if(!n)return"";const p=P("series");if(!p.o.some(o=>o[0]===n)){p.o.push([n,QA.ipty||"work"]);QA.ipNew=n}return n}
function qaIpAfter(){if(QA&&QA.ipNew){const x=QA.ipNew;QA.ipNew=null;ipAfterNew(x)}}
function qaTag(it,ip){if(ip&&!(it.series||[]).includes(ip))it.series=[...(it.series||[]),ip];const pf=QA.pf.filter(x=>qaOpt("platforms",x));if(pf.length)it.platforms=[...new Set([...(it.platforms||[]),...pf])]}
/* 每一列自己填的評分和日期：已完成填評分和完成日期，進行中填開始日期 */
function qaRowEx(it,rt,dt){const v=parseFloat(String(rt||"").trim());if(it.status==="已完成"&&String(rt||"").trim()!==""&&isFinite(v))it.rating=Math.min(5,Math.max(0,Math.round(v*10)/10));
 dt=String(dt||"").trim().replace(/[./]/g,"-");if(!/^\d{4}(-\d{1,2}(-\d{1,2})?)?$/.test(dt))return;dt=dt.split("-").map((x,i)=>i?x.padStart(2,"0"):x).join("-");
 if(it.status==="已完成"){it.end=dt;if(it.kind==="電影"||it.fmt==="劇場版"||+it.eps===1)it.start=dt}else if(it.status==="進行中")it.start=dt}
async function qaPool(fns,n=4){let k=0;await Promise.all(Array.from({length:n},async()=>{while(k<fns.length){const f=fns[k++];try{await f()}catch(e){}}}))}

/* 貼上清單：一行一個片名，逐行搜尋，排成確認表 */
const QA_KINDS=["動畫","影集","電影","紀錄片"];
function qaCands(r){const c=[],yr=s=>(s||"").slice(0,4);
 (r.tm||[]).forEach(x=>c.push({g:"m",x,title:x.title,orig:x.f.orig,sub:[x.f.kind,yr(x.f.release)].filter(Boolean).join(" "),src:"TMDB"}));
 (r.al||[]).forEach(x=>c.push({g:"a",x,title:x.title,orig:x.f.orig,sub:[x.f.fmt,yr(x.f.release)].filter(Boolean).join(" "),src:"AniList"}));
 (r.tv||[]).forEach(x=>c.push({g:"t",x,title:x.title,orig:x.f.orig,sub:[x.f.kind,yr(x.f.release)].filter(Boolean).join(" "),src:"TVmaze"}));
 (r.wk||[]).forEach(x=>c.push({g:"w",x,title:x.title,orig:x.en||x.ja||"",sub:"",src:t("qaWkS")}));return c}
function qaBest(c,q){const n=cvNorm(q),i=c.findIndex(x=>cvNorm(x.title)===n||cvNorm(x.orig)===n);return i>=0?i:c.length?0:-1}
function lsHave(r){const c=r.cands[r.pick];r.have=qaHave(c?[c.title,c.orig].filter(Boolean):[r.q])||null}
async function lsGo(){const L=QA.ls,lines=[...new Set(L.text.split(/\n/).map(s=>s.trim()).filter(Boolean))].slice(0,80);if(!lines.length||L.busy)return;
 const my=++QA.seq;L.rows=lines.map(q=>({q,cands:[],pick:-1,kind:"電影",on:false,rt:"",dt:"",busy:true,have:null,added:null}));L.busy=true;L.done=0;lsRows();{const g=qam.querySelector(".qalprog");if(g)g.scrollIntoView({block:"nearest"})}
 let k=0;const work=async()=>{while(QA&&my===QA.seq&&k<L.rows.length){const r=L.rows[k++];let res={};try{res=await qaSearch(r.q)}catch(e){}if(!QA||my!==QA.seq)return;
  r.cands=qaCands(res);r.pick=qaBest(r.cands,r.q);r.busy=false;lsHave(r);r.on=!r.have;L.done++;lsRows()}};
 await Promise.all([work(),work()]);if(!QA||my!==QA.seq)return;L.busy=false;lsRows()}
function lsFoot(){const f=qam.querySelector(".qafoot");if(!f)return;const n=QA.ls.rows.filter(r=>r.on&&!r.added&&!r.busy).length;
 f.innerHTML="";qaOk(n,QA.ls.rows.some(r=>!r.added))}

/* 依系列或人：AniList 的動畫製作單位、人員，有 TMDB 金鑰時加上電影系列和人物，列出作品勾選加入 */
const AL_MF="id type format episodes countryOfOrigin title{native romaji} startDate{year month} coverImage{medium extraLarge} studios(isMain:true){nodes{name}}";
async function alQ(query,variables){const r=await fetch("https://graphql.anilist.co",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({query,variables})});if(!r.ok)throw new Error("AniList "+r.status);return(await r.json()).data}
async function ixFind(q){const out=[];
 const[al,tms]=await Promise.all([alQ("query($q:String){a:Page(perPage:4){studios(search:$q){id name}}b:Page(perPage:4){staff(search:$q){id name{full native} primaryOccupations}}}",{q}).catch(()=>null),
  tmKey()?Promise.all([tm("/search/collection",{query:q}),tm("/search/person",{query:q})]):null]);
 if(tms){for(const c of((tms[0]&&tms[0].results)||[]).slice(0,4))out.push({src:"tc",id:c.id,name:c.name,sub:t("ixTc"),img:tmImg(c.poster_path,"w92"),ty:"work"});
  for(const x of((tms[1]&&tms[1].results)||[]).slice(0,4))out.push({src:"tp",id:x.id,name:x.name,sub:t("ixTp")+(x.known_for_department?" · "+x.known_for_department:""),img:tmImg(x.profile_path,"w92"),ty:"person",dep:x.known_for_department})}
 if(al){for(const x of(al.a&&al.a.studios)||[])out.push({src:"as",id:x.id,name:x.name,sub:t("ixAs"),ty:"person"});
  for(const x of(al.b&&al.b.staff)||[])out.push({src:"af",id:x.id,name:[x.name.native,x.name.full].filter((v,i,a)=>v&&a.indexOf(v)===i).join(" "),sub:t("ixAf")+((x.primaryOccupations||[]).length?" · "+x.primaryOccupations.join("、"):""),ty:"person"})}
 if(!al&&!tms)throw new Error("none");return out}
/* 日文片名一次查日文維基，拿中文條目的台灣用字 */
async function zhFromJa(ts){const map={},fwd=(f,k)=>{for(let j=0;j<4&&f[k];j++)k=f[k];return k},fmap=q=>{const f={};for(const n of[...(q.normalized||[]),...(q.redirects||[])])f[n.from]=n.to;return f};ts=[...new Set(ts)];
 for(let i=0;i<ts.length;i+=20){const part=ts.slice(i,i+20);try{
  const r=await wikiQ("ja.wikipedia.org",{action:"query",titles:part.join("|"),prop:"langlinks",lllang:"zh",lllimit:"max",redirects:"1"}),q=r&&r.query;if(!q)continue;
  const f=fmap(q),zt={};for(const pg of q.pages||[]){const l=(pg.langlinks||[])[0];if(l)zt[pg.title]=l.title}
  const zs=[...new Set(Object.values(zt))],tw={};
  if(zs.length){const r2=await wikiQ("zh.wikipedia.org",{action:"query",titles:zs.join("|"),prop:"info",inprop:"varianttitles",redirects:"1"}),q2=r2&&r2.query;
   if(q2){const f2=fmap(q2),byT={};for(const pg of q2.pages||[])byT[pg.title]=(pg.varianttitles&&pg.varianttitles["zh-tw"])||pg.title;for(const z of zs){const v=byT[fwd(f2,z)];if(v)tw[z]=v}}}
  for(const t0 of part){const z=zt[fwd(f,t0)];if(z)map[t0]=cvParen(tw[z]||z)}}catch(e){}}
 return map}
async function ixWorks(e){let list=[];
 if(e.src==="as"||e.src==="af"){const ms=[];
  for(let p=1;p<=4;p++){const d=e.src==="as"?await alQ(`query($id:Int,$p:Int){Studio(id:$id){media(isMain:true,sort:START_DATE,perPage:50,page:$p){pageInfo{hasNextPage}nodes{${AL_MF}}}}}`,{id:e.id,p})
    :await alQ(`query($id:Int,$p:Int){Staff(id:$id){staffMedia(type:ANIME,sort:START_DATE,perPage:50,page:$p){pageInfo{hasNextPage}nodes{${AL_MF}}}}}`,{id:e.id,p});
   const c=e.src==="as"?d.Studio.media:d.Staff.staffMedia;ms.push(...(c.nodes||[]));if(!c.pageInfo.hasNextPage)break}
  const seen=new Set(),ok=ms.filter(m=>m&&m.type==="ANIME"&&m.format!=="MUSIC"&&!seen.has(m.id)&&seen.add(m.id));
  const zh=await zhFromJa(ok.map(m=>m.title.native).filter(Boolean));
  list=ok.map(m=>{const f=alFill(m);return{g:"a",x:{m,f,title:zh[m.title.native]||f.orig,img:m.coverImage&&m.coverImage.medium,big:m.coverImage&&(m.coverImage.extraLarge||m.coverImage.medium)}}})}
 else if(e.src==="tc"){const d=await tm(`/collection/${e.id}`);list=((d&&d.parts)||[]).map(x=>({g:"m",x:qaTm({...x,media_type:"movie"})}))}
 else if(e.src==="tp"){const d=await tm(`/person/${e.id}/combined_credits`),crew=e.dep==="Directing"||e.dep==="Writing";
  const src=crew?((d&&d.crew)||[]).filter(x=>e.dep==="Directing"?x.job==="Director":x.department==="Writing"):((d&&d.cast)||[]),seen=new Set();
  list=src.filter(x=>(x.media_type==="movie"||x.media_type==="tv")&&!(x.genre_ids||[]).some(g=>g===10767||g===10763)&&!seen.has(x.media_type+x.id)&&seen.add(x.media_type+x.id)).map(x=>({g:"m",x:qaTm(x)}))}
 return list.sort((a,b)=>(a.x.f.release||"9999").localeCompare(b.x.f.release||"9999"))}
async function ixGo(){const X=QA.ix,q=(X.q||"").trim();if(!q)return;const my=++QA.seq;X.busy=true;X.works=null;X.err=false;ixRes();let r=[];try{r=await ixFind(q)}catch(e){X.err=true}
 if(!QA||my!==QA.seq)return;X.ents=r;X.busy=false;ixRes()}
async function ixPick(i){const X=QA.ix,e=X.ents&&X.ents[i];if(!e)return;const my=++QA.seq;X.ent=e;X.busy=true;X.err=false;ixRes();
 QA.ip=ipFind(e.name,e.ty)||e.name;QA.ipty=e.ty;qaSetDraw();
 let w=[];try{w=await ixWorks(e)}catch(err){X.err=true}if(!QA||my!==QA.seq)return;
 X.works=w;X.have=w.map(z=>qaHave([z.x.title,z.x.f.orig].filter(Boolean))||null);X.sel=new Set(w.keys());X.done=new Map();X.busy=false;ixRes()}
function ixRes(){const X=QA.ix,r=qam.querySelector(".ixr");if(!r)return;let h="";
 const img=u=>`<span class="lkc">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:""}</span>`;
 if(X.busy)h=winBusy(t("lkBusy"));
 else if(X.works){h=`<div class="ixh"><button class="qabt qabl" data-ixback>${ico("back")}${tx(t("ixBack"))}</button><span class="w5">${tx(X.ent.name)}</span><span class="meta">${tx(t("ixN",X.works.length))}</span></div>`
  +(X.works.length?`<div class="card">`+(X.done.size<X.works.length-1?ckAll("data-ixall",X.works.every((_,k)=>X.done.has(k)||X.sel.has(k)),[...X.sel].filter(k=>!X.done.has(k)).length,X.works.length-X.done.size):"")+X.works.map((w,i)=>{const d=X.done.get(i),hv=X.have[i],f=w.x.f;
   return`<div class="qai ckd">${d?"<span></span>":`<input type="checkbox" data-ixck="${i}"${X.sel.has(i)?" checked":""} aria-label="${esc(w.x.title)}">`}${img(w.x.img)}<span class="lkx"><span class="lkt">${tx(w.x.title)}${f.orig&&f.orig!==w.x.title?` <span class="sf qao"${KANA.test(f.orig)?' lang="ja"':""}>${txo(f.orig)}</span>`:""}</span><span class="meta">${tx([f.kind==="動畫"?f.fmt:f.kind,(f.release||"").slice(0,4),f.eps>1?t("lkEps",f.eps):"",hv?t("qaHave",pad(hv.no)):""].filter(Boolean).join(" · "))}</span></span><span class="qab">${d?`<button data-qaopen="${esc(d)}">${tx(t("qaOpenIt"))}</button>`:""}</span></div>`}).join("")+`</div>`
   :`<p class="meta qam">${tx(!navigator.onLine?"沒有網路連線。":X.err?t("lkFail"):t("lkNone"))}</p>`)}
 else if(X.ents)h=X.ents.length?`<div class="card">`+X.ents.map((e,i)=>`<div class="qai">${img(e.img)}<span class="lkx"><span class="lkt">${tx(e.name)}</span><span class="meta">${tx(e.sub)}</span></span><span class="qab"><button data-ixe="${i}">${tx(t("ixSee"))}</button></span></div>`).join("")+`</div>`:`<p class="meta qam">${tx(!navigator.onLine?"沒有網路連線。":X.err?t("lkFail"):t("lkNone"))}</p>`;
 else h=`<div class="qam"><p>${tx(t("ixHint"))}</p>${tmKey()?"":`<p class="qawn"><span class="wm">${ico("warn")}</span><span>${tx(t("ixNoTm"))}</span></p>`}</div>`;
 r.innerHTML=h;ixFoot()}
function ixFoot(){const f=qam.querySelector(".qafoot");if(!f)return;const X=QA.ix,n=X.works?[...X.sel].filter(i=>!X.done.has(i)).length:0;
 f.innerHTML="";qaOk(n,X.works&&X.works.some((_,i)=>!X.done.has(i)));const g=X.works&&X.have.some(Boolean)&&qam.querySelector(".ixr");if(g)g.insertAdjacentHTML("beforeend",`<p class="gf">${tx(t("ixHint2"))}</p>`)}
/* 有可以加入的作品時，右上出現 ✓，標題下寫會加入幾部 */
function qaOk(n,show){const h=qam.querySelector(".nfh");if(!h)return;const k=[n,!!show,QA.ctx||""].join();if(h._k===k)return;const f=h.contains(document.activeElement)&&(document.activeElement.matches("[data-dxok]")?"dxok":"dxx");h.outerHTML=dxHd(QA.ctx?moTxt(QA.ctx):t("qaT"),show?n?`加入 ${n} 部`:"沒有選取":"",show?"加入":"",{off:!n});const h2=qam.querySelector(".nfh");h2._k=k;if(f){const b=h2.querySelector(`[data-${f}]:not(:disabled)`)||h2.querySelector("[data-dxx]");b.focus({preventScroll:true})}}

qam.addEventListener("click",e=>{const x=e.target;if(!QA)return;
 const tb=x.closest("[data-qamode]");if(tb){if(QA.mode!==tb.dataset.qamode){QA.mode=tb.dataset.qamode;QA.seq++;QA.ls.busy=false;QA.ix.busy=false;qaBody()}return}
 const pf=x.closest("[data-qapf]");if(pf){const v=pf.dataset.qapf;QA.pf=QA.pf.includes(v)?QA.pf.filter(y=>y!==v):[...QA.pf,v];return qaSetDraw()}
 if(x.closest("[data-dxok]"))return QA.mode==="list"?lsAdd():QA.mode==="ip"?ixAdd():qaAddSel();
 if(x.closest("[data-lsgo]"))return lsGo();
 if(x.closest("[data-ixgo]"))return ixGo();
 const en=x.closest("[data-ixe]");if(en)return ixPick(+en.dataset.ixe);
 if(x.closest("[data-ixback]")){QA.ix.works=null;QA.seq++;return ixRes()}
 if(x.closest("[data-ixall]")){const X=QA.ix,all=X.works.map((_,k)=>k).filter(k=>!X.done.has(k));X.hand=true;X.sel=all.every(k=>X.sel.has(k))?new Set():new Set(all);return ixRes()}
 if(x.closest("[data-lsall]")){const l=QA.ls.rows.filter(r=>!r.added&&!r.busy),on=!l.every(r=>r.on);for(const r of l)r.on=on;return lsRows()}
 /* 按整列就是勾選 */
 const rw=x.closest(".qai.ckd");if(rw&&!x.closest("button,input,select,label")){const c=rw.querySelector("input[type=checkbox]");if(c&&!c.disabled)c.click()}});
qam.addEventListener("change",e=>{const x=e.target;if(!QA)return;
 if(x.matches("[data-lon]")){const i=x.dataset.lon;QA.ls.rows[+i].on=x.checked;lsRows();const n=qam.querySelector(`[data-lon="${i}"]`);if(n)n.focus({preventScroll:true,focusVisible:false});return}
 if(x.matches("[data-lpick]")){const r=QA.ls.rows[+x.dataset.lpick];r.pick=+x.value;lsHave(r);r.on=!r.have;return lsRows()}
 if(x.matches("[data-lkind]")){QA.ls.rows[+x.dataset.lkind].kind=x.value;return}
 if(x.matches("[data-ixck]")){QA.ix.hand=true;const i=+x.dataset.ixck;x.checked?QA.ix.sel.add(i):QA.ix.sel.delete(i);ixRes();const n=qam.querySelector(`[data-ixck="${i}"]`);if(n)n.focus({preventScroll:true,focusVisible:false});return}});
qam.addEventListener("input",e=>{const x=e.target;if(!QA)return;
 if(x.matches("[data-lst]"))QA.ls.text=x.value;
 else if(x.matches("[data-lrt]"))QA.ls.rows[+x.dataset.lrt].rt=x.value;
 else if(x.matches("[data-ldt]"))QA.ls.rows[+x.dataset.ldt].dt=x.value;
 else if(x.matches("[data-qaip]"))QA.ip=x.value;
 else if(x.matches("[data-ixq]"))QA.ix.q=x.value});
qam.addEventListener("keydown",e=>{if(e.target.matches("[data-ixq]")){if(e.key==="Enter"){e.preventDefault();QA.ix.q=e.target.value;ixGo()}}});

/* IP 名稱比對：轉半形、小寫，拿掉空白和標點，兩邊互相包含就算同一個；對不上再查維基百科其他語言的名稱 */
function ipLocal(name,skip,ty){const a=ipNorm(name);if(a.length<2)return null;
 const o=P("series").o.find(o=>{if(o[0]===skip||ty&&o[1]!==ty)return false;const b=ipNorm(o[0]);return b.length>=2&&(a===b||a.includes(b)||b.includes(a))});return o?o[0]:null}
/* 自動選用已有的：系列要名稱真的相同才算，免得「Dark」被放進「The Dark Knight」；人物和製作單位可能寫成兩種文字，包含就算 */
function ipFind(name,ty){return P("series").o.some(o=>o[0]===name)?name:ty==="work"?srName(name):ipLocal(name,"",ty)}
async function ipWikiNames(name){const out=new Set(),lat=!/[^\x00-\x7f]/.test(name),hosts=lat?["en.wikipedia.org"]:["zh.wikipedia.org","ja.wikipedia.org"];
 await Promise.all(hosts.map(async h=>{try{const r=await Promise.race([wikiQ(h,{action:"query",generator:"search",gsrsearch:name,gsrlimit:"1",gsrnamespace:"0",prop:"langlinks|info",lllimit:"max",inprop:"varianttitles",redirects:"1"}),new Promise(res=>setTimeout(()=>res(null),4000))]);
  for(const pg of(r&&r.query&&r.query.pages)||[]){out.add(cvParen(pg.title));if(pg.varianttitles)Object.values(pg.varianttitles).forEach(v=>out.add(cvParen(v)));for(const l of pg.langlinks||[])if(["en","ja","zh"].includes(l.lang))out.add(cvParen(l.title))}}catch(e){}}));
 return[...out]}
async function ipSimilar(name){const l=ipLocal(name,name);if(l)return l;
 for(const w of await ipWikiNames(name)){const a=ipNorm(w);if(a.length<2)continue;const o=P("series").o.find(o=>o[0]!==name&&ipNorm(o[0])===a);if(o)return o[0]}return null}
let IPCQ=Promise.resolve();
const ipAsk=(have,name)=>IPCQ=IPCQ.then(()=>P("series").o.some(o=>o[0]===name)&&P("series").o.some(o=>o[0]===have)&&ask(t("ipcHave",have),t("ipcMsg",name),t("ipcYes"),false,t("ipcNo")));
/* 篩選條件裡的選項跟著改名或合併 */
const optView=(k,a,b)=>D.views.forEach(v=>(v.filters||[]).forEach(f=>{if(f.k===k&&Array.isArray(f.v))f.v=[...new Set(f.v.map(x=>x===a?b:x))]}));
/* 兩個關聯併成一個：作品、身分和說明都留著，類型不同時以現有的為準。現有的沒有圖片才用這邊的 */
function ipJoin(from,to){const p=P("series"),me=ipMeta(),a=me[from]||{},b=me[to]||{},m={...a,...b},ra=roOf(from),rb=roOf(to),fk=f1Key(to)||f1Key(from),na=(a.note||"").trim(),nb=(b.note||"").trim();
 if(rtype(to)!=="person"||!rb.length&&!ra.length)delete m.ro;else if(rtype(from)==="person"&&(!rb.length||!ra.includes("stu")&&!rb.includes("stu")))m.ro=Object.keys(RON).filter(r=>ra.includes(r)||rb.includes(r));else if(b.ro)m.ro=b.ro;else delete m.ro;
 if(rtype(to)!=="person"||!rb.includes("stu")&&!(m.ro||[]).includes("stu"))delete m.tv;
 if(na&&nb&&!nb.includes(na))m.note=nb+"\n"+na;else if(na||nb)m.note=nb||na;
 p.o=p.o.filter(o=>o[0]!==from);delete me[from];delete m.f1;if(Object.keys(m).length)me[to]=m;else delete me[to];if(fk)f1Tie(to,fk);
 for(const i of D.items)if((i.series||[]).includes(from))i.series=[...new Set(i.series.map(x=>x===from?to:x))];
 optView("series",from,to);if(IPV===from)IPV=to;navRen(from,to);
 if(CV.get(ipK(from))&&!CV.get(ipK(to)))cvCopy(ipK(from),ipK(to)).then(render)}
/* 使用現有的：把剛建的 IP 併進已有的那個，作品上的 IP 跟著換 */
function ipMerge(from,to,msg=t("ipcMerged",to)){const p=P("series");if(!p.o.some(o=>o[0]===to)||!p.o.some(o=>o[0]===from))return;const add=!CV.get(ipK(to))&&CV.get(ipK(from))?[ipK(to)]:null;snap(null,add);ipJoin(from,to);
 if(IPN===from){IPN=to;IPNEW=null;if($("#ipm").classList.contains("open"))drawIP()}
 if(QA&&QA.ip===from){QA.ip=to;qaSetDraw()}
 save();render();if(peekId)renderPeek();toast(msg,true)}
async function ipAfterNew(name){if(!name)return;let have=null;try{have=await ipSimilar(name)}catch(e){}
 if(!have||!P("series").o.some(o=>o[0]===name))return;if(await ipAsk(have,name))ipMerge(name,have)}

$("#bn").onclick=fabNew;
let IPNEW=null;
function newIP(){const p=P("series"),base=t("ipNew");let n=base,i=2;while(p.o.some(o=>o[0]===n))n=base+" "+i++;
 snap();p.o.push([n,"work"]);save();IPNEW=n;IPNET=true;ipTyped=false;IPTOP=HIST[HIST.length-1];IPED="";openIP(n);const ni=$("#ipbox [data-ipname]"),f=()=>{ni.focus();ni.select()};f();if(document.activeElement!==ni)requestAnimationFrame(f)}
$("#bhelp").onclick=()=>{$("#help").classList.add("open");$("#help .hbox").scrollTop=0};
winReg($("#help"),{l:"使用手冊",shut:()=>$("#help").classList.remove("open")});

/* bulk */
const bulk=$("#bulk");
bulk.addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(!b)return;const ids=[...SEL],a=b.dataset.b;
 if(a==="status"||a==="platforms"||a==="series")openPicker(b,ids.map(find),a);if(a==="del")delItems(ids);if(a==="clear"){SEL.clear();render()}});



/* 匯出匯入：JSON 是完整備份；Excel 方便閱讀，也能改完再匯入 */
const today=()=>{const d=new Date();return d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate())};
/* 在 claude.ai 裡要透過平台的下載功能；本機直接開檔案時用一般下載 */
let DLS=null;try{window.claude&&window.claude.use&&window.claude.use("downloads").then(d=>{DLS=d}).catch(()=>{})}catch(e){}
async function dlBlob(name,blob){if(DLS){try{await DLS.save({filename:name,data:blob});return true}catch(e){if(!e||e.code!=="declined")toast(t("dlFail"));return false}}
 const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;a.style.display="none";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);return true}
function pickFile(accept){return new Promise(res=>{const i=document.createElement("input");i.type="file";i.accept=accept;i.style.display="none";document.body.appendChild(i);
 i.onchange=()=>{res(i.files[0]||null);i.remove()};i.click()})}
/* 匯出用：拿掉新增作品時暫存的 _d0 */
const cleanItems=()=>D.items.map(i=>{const o={...i};delete o._d0;return o});
async function exportJSON(){const o={app:"存檔點",version:2,exported:today(),items:cleanItems(),schema:D.schema,views:D.views,active:D.active,dbNo:D.dbNo?1:0,galNo2:D.galNo2?1:0,nfmap:D.nfmap||{},plays:D.plays||[],rwOn:D.rwOn?1:0};
 if(await dlBlob(`CP-${today()}.json`,new Blob([JSON.stringify(o,null,1)],{type:"application/json"})))toast(t("exDone",D.items.length))}
function importJSONText(text,name){const raw=JSON.parse(text);
 /* 「加入」檔：先列出來確認，按 ✓ 才寫入（96d） */
 if(raw&&raw.mode==="add"&&Array.isArray(raw.items))return imOpen(imPlan(raw,name));
 const arr=Array.isArray(raw)?raw:raw&&raw.items;if(!Array.isArray(arr)||!arr.every(i=>i&&typeof i.title==="string"))throw 0;
 snap();if(raw.schema)for(const k of ORDER)if(raw.schema[k])D.schema[k]=raw.schema[k];if(raw.nfmap&&typeof raw.nfmap==="object")D.nfmap=raw.nfmap;if(Array.isArray(raw.plays))D.plays=raw.plays;if(raw.rwOn!=null)D.rwOn=raw.rwOn?1:0;
 if(Array.isArray(raw.views)&&raw.views.every(v=>v&&v.id&&v.type)){D.views=raw.views;D.dbNo=raw.dbNo?1:0;D.galNo2=raw.galNo2?1:0;if(raw.active&&raw.views.some(v=>v.id===raw.active))D.active=raw.active}
 D.items=arr.map((i,n)=>({platforms:[],series:[],no:n+1,...i,id:i.id||"i"+n}));
 /* 舊版匯出的檔案（劇作、播出形式有影集和電影…）要照現在的格式轉：存起來重新整理，讓打開網頁時的轉換跑一次 */
 try{store.set(KEY+"-pre",JSON.parse(HIST[HIST.length-1]))}catch(e){}store.set(KEY,D);try{sessionStorage.setItem("kanei-imported",arr.length)}catch(e){}reLoad()}

/* xlsx：自己打包，不靠外部套件 */
const CRC=(()=>{const T=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;T[n]=c>>>0}return T})();
const crc32=b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=CRC[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0};
function zipStore(files,type){const enc=new TextEncoder(),parts=[],cd=[];let off=0;
 for(const[name,str]of files){const nb=enc.encode(name),data=enc.encode(str),crc=crc32(data);
  const l=new DataView(new ArrayBuffer(30));l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x0800,true);l.setUint16(12,0x21,true);l.setUint32(14,crc,true);l.setUint32(18,data.length,true);l.setUint32(22,data.length,true);l.setUint16(26,nb.length,true);
  parts.push(new Uint8Array(l.buffer),nb,data);
  const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint16(14,0x21,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nb.length,true);c.setUint32(42,off,true);
  cd.push(new Uint8Array(c.buffer),nb);off+=30+nb.length+data.length}
 const size=cd.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,size,true);e.setUint32(16,off,true);
 return new Blob([...parts,...cd,new Uint8Array(e.buffer)],{type})}
async function unzip(buf){const dv=new DataView(buf),u8=new Uint8Array(buf),dec=new TextDecoder();let e=-1;
 for(let i=buf.byteLength-22;i>=Math.max(0,buf.byteLength-65558);i--)if(dv.getUint32(i,true)===0x06054b50){e=i;break}
 if(e<0)throw 0;const n=dv.getUint16(e+10,true),out={};let p=dv.getUint32(e+16,true);
 for(let k=0;k<n;k++){if(dv.getUint32(p,true)!==0x02014b50)throw 0;const m=dv.getUint16(p+10,true),cs=dv.getUint32(p+20,true),nl=dv.getUint16(p+28,true),xl=dv.getUint16(p+30,true),cl=dv.getUint16(p+32,true),lo=dv.getUint32(p+42,true);
  const name=dec.decode(u8.subarray(p+46,p+46+nl));p+=46+nl+xl+cl;const ds=lo+30+dv.getUint16(lo+26,true)+dv.getUint16(lo+28,true);out[name]={m,raw:u8.subarray(ds,ds+cs)}}
 return async name=>{const f=out[name];if(!f)return null;if(f.m===0)return dec.decode(f.raw);if(f.m!==8)throw 0;
  return await new Response(new Blob([f.raw]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text()}}
const XK=()=>[...ORDER,"note","id"];
const xName=k=>k==="note"?t("xNote"):k==="id"?t("xId"):P(k).n;
const xe=s=>String(s).replace(/[\x00-\x08\x0B\x0C\x0E-\x1F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
const xCol=i=>{let s="";i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
async function exportXlsx(){const ks=XK(),items=D.items.slice().sort((a,b)=>(a.no||0)-(b.no||0));
 const val=(it,k)=>{const x=it[k];if(Array.isArray(x))return x.join("、");if(x==null||x==="")return "";if(typeof x==="number")return x;const p=P(k);return p&&p.t==="date"?ddx(x):String(x)};
 const cell=(r,c,v,s)=>{if(v===""||v==null)return "";const ref=xCol(c)+(r+1),st=s?` s="${s}"`:"";
  return typeof v==="number"&&isFinite(v)?`<c r="${ref}"${st}><v>${v}</v></c>`:`<c r="${ref}" t="inlineStr"${st}><is><t xml:space="preserve">${xe(v)}</t></is></c>`};
 const W={no:7,title:30,orig:36,credits:22,note:30,id:16,series:18,platforms:16,start:12,end:12,release:13};
 const rows=[`<row r="1">${ks.map((k,c)=>cell(0,c,xName(k),1)).join("")}</row>`].concat(items.map((it,r)=>`<row r="${r+2}">${ks.map((k,c)=>cell(r+1,c,val(it,k),k==="rating"?2:0)).join("")}</row>`));
 const last=xCol(ks.length-1)+(items.length+1);
 const sheet=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="18"/><cols>${ks.map((k,c)=>`<col min="${c+1}" max="${c+1}" width="${W[k]||11}" customWidth="1"/>`).join("")}</cols><sheetData>${rows.join("")}</sheetData><autoFilter ref="A1:${last}"/></worksheet>`;
 const NS='xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"',H='<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
 const files=[
  ["[Content_Types].xml",H+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
  ["_rels/.rels",H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
  ["xl/workbook.xml",H+`<workbook ${NS} xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="存檔點" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'存檔點'!$A$1:$${xCol(ks.length-1)}$${items.length+1}</definedName></definedNames></workbook>`],
  ["xl/_rels/workbook.xml.rels",H+'<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
  ["xl/styles.xml",H+`<styleSheet ${NS}><numFmts count="1"><numFmt numFmtId="164" formatCode="0.0"/></numFmts><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/><xf numFmtId="164" fontId="0" fillId="0" borderId="0" xfId="0" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`],
  ["xl/worksheets/sheet1.xml",sheet]];
 if(await dlBlob(`CP-${today()}.xlsx`,zipStore(files,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")))toast(t("exDone",items.length))}
async function readXlsx(file){const get=await unzip(await file.arrayBuffer()),dp=new DOMParser(),X=s=>dp.parseFromString(s,"application/xml"),q=(d,n)=>[...d.getElementsByTagNameNS("*",n)];
 let path="xl/worksheets/sheet1.xml";
 try{const wb=X(await get("xl/workbook.xml")),sh=q(wb,"sheet")[0],rid=sh&&(sh.getAttribute("r:id")||sh.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships","id"));
  const r=q(X(await get("xl/_rels/workbook.xml.rels")),"Relationship").find(x=>x.getAttribute("Id")===rid);
  if(r){const tg=r.getAttribute("Target");path=tg.startsWith("/")?tg.slice(1):"xl/"+tg.replace(/^\.\//,"")}}catch(e){}
 const txt=n=>q(n,"t").filter(x=>!x.parentNode||x.parentNode.localName!=="rPh").map(x=>x.textContent).join("");
 const ssx=await get("xl/sharedStrings.xml"),ss=ssx?q(X(ssx),"si").map(txt):[];
 const sx=await get(path);if(!sx)throw 0;const rows=[];
 for(const r of q(X(sx),"row")){const ri=r.getAttribute("r")?+r.getAttribute("r")-1:rows.length,row=[];
  for(const c of q(r,"c")){const ref=(c.getAttribute("r")||"").replace(/\d+/g,""),col=ref?ref.split("").reduce((a,ch)=>a*26+ch.charCodeAt(0)-64,0)-1:row.length;
   const tp=c.getAttribute("t"),v=q(c,"v")[0];let val="";
   if(tp==="s")val=v?ss[+v.textContent]??"":"";else if(tp==="inlineStr")val=txt(c);else if(tp==="b")val=v?v.textContent==="1":"";else if(tp==="str"||tp==="e")val=v?v.textContent:"";else val=v&&v.textContent!==""?+v.textContent:"";
   row[col]=val}
  rows[ri]=row}
 return rows}
/* 同一格的多個項目以「、」分隔。名稱本身有逗號或頓號的（例如「夫婦以上，戀人未滿。」）先整個比對，不拆開 */
const XSEP=/[、,，;；\n]/;
function xSplit(x,k){let s=String(x??"").trim();const N=P(k).o.map(o=>o[0]).filter(n=>XSEP.test(n)).sort((a,b)=>b.length-a.length),out=[];
 while(s){const n=N.find(n=>s.startsWith(n)&&(s.length===n.length||XSEP.test(s.slice(n.length).trimStart()[0])));let v=n,r;if(n)r=s.slice(n.length).trimStart();else{const i=s.search(XSEP);v=i<0?s:s.slice(0,i);r=i<0?"":s.slice(i)}
  if((v=v.trim())&&!out.includes(v))out.push(v);s=r.slice(1).trimStart()}return out}
async function importXlsx(){const f=await pickFile(".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");if(!f)return;
 let rows;try{rows=await readXlsx(f)}catch(e){return toast(t("badXlsx"))}
 const head=(rows[0]||[]).map(h=>String(h??"").trim()),map=head.map(h=>XK().find(k=>xName(k)===h)||null);
 if(!map.includes("title"))return toast(t("badXlsx"));
 const old=new Map(D.items.map(i=>[i.id,i])),used=new Set(),out=[];
 const serial=n=>{const d=new Date(Math.round((n-25569)*864e5));return d.getUTCFullYear()+"-"+p2(d.getUTCMonth()+1)+"-"+p2(d.getUTCDate())};
 for(const r of rows.slice(1)){if(!r)continue;const o={};map.forEach((k,c)=>{if(k)o[k]=r[c]});
  if(!String(o.title??"").trim())continue;let id=String(o.id??"").trim();if(!id||used.has(id))id="";
  const it=id&&old.has(id)?jc(old.get(id)):{kind:"",fmt:"",region:"",orig:"",pos:"",season:"",status:"未開始",start:"",end:"",release:"",rating:null,platforms:[],series:[],ep:null,eps:null,credits:"",note:""};
  const ks=map.filter(k=>k&&k!=="id");it.id=id||"x"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);used.add(it.id);
  for(const k of map){if(!k||k==="id")continue;const p=k==="note"?{t:"text"}:P(k),x=o[k];
   if(p.t==="multi"||p.t==="relation")it[k]=xSplit(x,k);
   else if(p.t==="number"||p.t==="id"){const n=x===""||x==null?NaN:typeof x==="number"?x:parseFloat(String(x).replace(/[^\d.\-]/g,""));
    it[k]=isNaN(n)?null:p.max?Math.min(p.max,Math.max(0,Math.round(n*10)/10)):Math.max(0,Math.round(n))}
   else if(p.t==="date")it[k]=typeof x==="number"?serial(x):String(x??"").trim().split(/\s*[,、]\s*/).map(normDate).join(", ");
   else it[k]=String(x??"").trim()}
  if(!P("status").o.some(s=>s[0]===it.status))it.status="未開始";
  out.push({it,ks})}
 if(!out.length)return toast(t("badXlsx"));
 imOpen(imPlanX(out,f.name))}

addEventListener("error",e=>{try{toast(t("errAny")+(e.message||""))}catch(x){}});
/* 滑鼠提示：所有 title 改用網頁自己的小框，不用瀏覽器內建的 */
const HT=document.createElement("div");HT.className="htip";HT.setAttribute("role","tooltip");document.body.appendChild(HT);let htT=null,htA=null;
function hideTip(){clearTimeout(htT);htA=null;HT.classList.remove("on")}
function showTip(a){if(!a.isConnected||htA!==a)return;HT.textContent=a.dataset.tip;HT.classList.toggle("dn",a.hasAttribute("data-tipb"));HT.classList.add("on");tipAt(a)}
function tipAt(a){const r=a.getBoundingClientRect(),w=HT.offsetWidth,h=HT.offsetHeight;
 const x=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2));let y;if(a.hasAttribute("data-tipb")){y=r.bottom+8;if(y+h>innerHeight-8)y=r.top-h-8}else{y=r.top-h-8;if(y<8)y=r.bottom+8}HT.style.left=x+"px";HT.style.top=y+"px"}
/* 觸控點選後瀏覽器會補送滑鼠事件，提示只給滑鼠 */
let htP="";for(const k of["pointerover","pointerdown"])document.addEventListener(k,e=>{htP=e.pointerType},{passive:true,capture:true});
document.addEventListener("mouseover",e=>{const a=htP!=="touch"&&e.target.closest&&e.target.closest("[title],[data-tip]");if(!a){if(htA)hideTip();return}if(a===htA)return;
 if(a.hasAttribute("title")){const v=a.getAttribute("title");a.removeAttribute("title");if(v){a.dataset.tip=v;if(!a.hasAttribute("aria-label")&&!a.textContent.trim())a.setAttribute("aria-label",v)}}
 hideTip();if(!a.dataset.tip)return;htA=a;htT=setTimeout(()=>showTip(a),300)});
document.addEventListener("mouseout",e=>{if(htA&&!htA.contains(e.relatedTarget))hideTip()});
document.addEventListener("mousedown",hideTip,true);addEventListener("scroll",hideTip,{passive:true,capture:true});addEventListener("keydown",hideTip);
/* +1 集：看完一集就按一下；看到最後一集會自動變成已完成 */
function plusEp(id,W=WP){const it=W.draft?W.it():find(id);if(!it)return;if(isBox(it))return splitBox([id]);
 const fin=m=>{if(W.draft)return W.done();save();render();if(peekId===id)renderPeek();toast(m,true)};
 /* 單季作品勾過集數：最近在看的那集還沒勾就勾它，不然勾下一集沒看過的 */
 if(it.wx&&s1E(it)){const e=s1E(it),w=s1W(it),l=s1Last(it),seq=Array.from({length:e},(_,k)=>k+1);
  const tg=l&&!w.has(l)?l:[...seq.slice(l),...seq.slice(0,l)].find(x=>!w.has(x));if(!tg)return;
  W.snap();s1Mark(it,tg,true);return fin(it.status==="已完成"?t("autoDone"):t("bxPlus",it.title||t("untitled"),`E${tg}`))}
 const n=(it.ep||0)+1;if(it.eps>0&&n>it.eps)return;W.snap();it.ep=n;if(it.status==="暫停"||it.status==="未開始")it.status="進行中";
 const done=autoEp(it,"ep");fin(done?t("autoDone"):t("plusDone",it.title||t("untitled"),n))}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-plus]");if(!b)return;e.preventDefault();e.stopPropagation();plusEp(b.dataset.plus,wkOf(b))},true);
document.addEventListener("keydown",e=>{const b=e.target.closest&&e.target.closest("[data-plus]");if(b&&(e.key==="Enter"||e.key===" ")){e.preventDefault();e.stopPropagation();plusEp(b.dataset.plus,wkOf(b))}},true);
/* toast */
/* 存不進去時一直顯示，不能讓人以為已經存好 */
const svMsg="瀏覽器的儲存空間已滿，變更尚未儲存。請到「設定」匯出備份";
let tt;function toast(m,canUndo){if(SVF)m=svMsg;$("#tmsg").innerHTML=tx(m);$("#undo").hidden=!canUndo;$("#toast").classList.toggle("nu",!canUndo);$("#toast").classList.add("on");clearTimeout(tt);if(!SVF)tt=setTimeout(()=>$("#toast").classList.remove("on"),6000)}
$("#undo").onclick=()=>{$("#toast").classList.remove("on");undo()};

/* keys */
document.addEventListener("keydown",e=>{const typing=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
 if(e.key==="Escape"){if(apEsc())return;if(POPS.length)return closePops("cancel");if(peekId&&peek.querySelector(".pxp.open")){e.preventDefault();return togglePx(null)}if(STATS!=null&&!peekId)return closeStats();if(typing)return e.target.blur();if(SEL.size){SEL.clear();return render()}if(peekId)return closePeek();return}
 if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&e.key.toLowerCase()==="z"&&!typing){e.preventDefault();return undo()}
 if(typing||e.metaKey||e.ctrlKey||e.altKey||POPS.length)return;
 if(e.key==="/"&&!peekId&&!document.querySelector(".modal.open,#pvm.open")){e.preventDefault();$("#bq").click()}
 if(peekId&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){const b=peek.querySelector(e.key==="ArrowLeft"?'[data-pnav="-1"],[data-psn="-1"]':'[data-pnav="1"],[data-psn="1"]');if(b&&!b.disabled){e.preventDefault();b.click()}return}
 if(peekId&&(e.key==="ArrowUp"||e.key==="ArrowDown")){e.preventDefault();const i=ORD.indexOf(peekId)+(e.key==="ArrowUp"?-1:1);if(ORD[i])openPeek(ORD[i])}});

/* 重新排序時（改了觀看狀態、評分或排序方式），作品從舊位置平滑滑到新位置。換分頁、搜尋時不動 */
render=(base=>function(){const v=V(),key=v.id+"|"+IPV+"|"+Q+"|"+STATS+"|"+(v.type==="gallery"?"":JSON.stringify(v.filters)),o=$("#out"),old=new Map();
 const ok=!noMotion()&&o&&o._fk===key;if(ok)for(const el of o.querySelectorAll("[data-id]")){const id=el.dataset.id;if(old.has(id))continue;const r=el.getBoundingClientRect();if(r.height&&r.bottom>-200&&r.top<innerHeight+200)old.set(id,r)}
 base.apply(this,arguments);o&&(o._fk=key);if(!old.size)return;let n=0;const seen=new Set();
 for(const el of o.querySelectorAll("[data-id]")){const id=el.dataset.id;if(seen.has(id))continue;seen.add(id);const a=old.get(id);if(!a)continue;const b=el.getBoundingClientRect(),dx=a.left-b.left,dy=a.top-b.top;
  if(Math.abs(dx)<2&&Math.abs(dy)<2)continue;if(!inView(a)&&!inView(b))continue;if(++n>150)break;
  el.animate([{transform:`translate(${dx}px,${dy}px)`},{transform:"none"}],{duration:560,easing:SPR()})}})(render);

/* 集數上限，數字太大會畫出太多圓圈而當掉 */
const EPX=9999;
/* 安全檢查：匯入的檔案可能被改過。顏色只能是內建的幾種，編號只能是英數字，免得混進網頁程式碼 */
(function safeD(){const ok=s=>typeof s==="string"&&/^[\w-]{1,64}$/.test(s),seen=new Set();
 for(const k in D.schema){const f=D.schema[k];if(!f||!Array.isArray(f.o))continue;const rel=f.t==="relation",okv=rel?["work","person"]:COLORS;
  f.o.forEach(o=>{if(Array.isArray(o)&&!okv.includes(o[1]))o[1]=rel?(AUTH.has(o[0])?"person":"work"):"default"})}
 if(Array.isArray(D.views))D.views.forEach((v,n)=>{if(!ok(v.id))v.id="v"+n});
 if(!D.views.some(v=>v.id===D.active))D.active=D.views[0]&&D.views[0].id;
 D.items.forEach(it=>{if(!ok(it.id)||seen.has(it.id))it.id="n"+Date.now().toString(36)+Math.random().toString(36).slice(2,8);seen.add(it.id);
  for(const k of["platforms","series"])if(!Array.isArray(it[k]))it[k]=typeof it[k]==="string"&&it[k]?[it[k]]:[];for(const k of["ep","eps"])if(it[k]!=null&&!(+it[k]>=0&&+it[k]<=EPX))it[k]=null});
 /* 重複觀看：每一次只留認得的欄位 */
 D.items.forEach(it=>{if(it.rw==null)return;const s=v=>typeof v==="string"?v.slice(0,200):"",l=(Array.isArray(it.rw)?it.rw:[]).filter(p=>p&&typeof p==="object").map(p=>({start:s(p.start),end:s(p.end),rating:typeof p.rating==="number"&&p.rating>=0&&p.rating<=5?p.rating:null,w:[...new Set((Array.isArray(p.w)?p.w:[]).filter(e=>Number.isInteger(e)&&e>0&&e<5000))].sort((a,b)=>a-b)}));if(l.length)it.rw=l;else delete it.rw});
 if(D.plays!=null)D.plays=Array.isArray(D.plays)?D.plays.filter(Array.isArray):[];if(D.nfmap!=null&&(typeof D.nfmap!=="object"||Array.isArray(D.nfmap)))D.nfmap={};store.set(KEY,D)})();
/* 請瀏覽器把這個網站的資料當成要長期保存的，空間不夠時比較不會被清掉 */
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
/* 總表預設照編號排；只換這一次，之後自己改的排序會留著 */
if(!D.dbNo){D.views.forEach(v=>{if(v.type==="table"){v.sorts=[["no",1]];delete v.qsort}});D.dbNo=1;store.set(KEY,D)}
/* 書架預設照編號由大到小排；轉換一次，之後自己選的排序會保留 */
D.views.forEach(v=>{if(v.id==="ip"&&v.filters.some(f=>f.k==="kind"))v.filters=v.filters.filter(f=>f.k!=="kind")});
D.items.forEach(filmEps);store.set(KEY,D);
if(!D.galNo2){D.views.forEach(v=>{if(v.id==="gal"){v.sorts=[["no",-1]];delete v.qsort}});D.galNo2=1;delete D.galNo;store.set(KEY,D)}
D.items.forEach(i=>{if(!i.wx||isBox(i))return;if(s1E(i))i.ep=s1W(i).size||null;else{delete i.wx;delete i.cur}});
/* Apple 版：標題列、更多選單 */
const LT=()=>{const v=V(),n=rows(v).length,done=D.items.filter(i=>i.status==="已完成").length;return[vn(v),!D.items.length?"":n===D.items.length?`${n} 部作品，已看完 ${done} 部`:`${n} 部，共 ${D.items.length} 部`]};
render=(base=>function(){base.apply(this,arguments);const[a,b]=LT();$("#ltitle").innerHTML=tx(a);$("#lsub").innerHTML=tx(b);$("#btitle").innerHTML=tx(STATS==null?a:t(STATS==="rate"?"rtTitle":"stTitle"));
 document.body.classList.toggle("nonow",!!Q||V().id!=="gal"||!D.items.some(i=>i.status==="進行中"));$("#pills").hidden=!D.items.length})(render);
$("#bmore").innerHTML=ico("more");
$("#out").addEventListener("click",e=>{if(e.target.closest("[data-obn]"))fabNew();else{const b=e.target.closest("[data-obi]");if(b)openMainMenu(b)}});
for(const m of[$("#out"),$("#statsp")])m.addEventListener("keydown",e=>{const c=e.target.closest&&e.target.closest(".ac");if(c&&e.target===c&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openPeek(c.dataset.id)}});
/* Liquid Glass：邊緣折射。Chromium 能把 SVG 位移濾鏡用在 backdrop-filter；
   Safari 和 Firefox 不支援，會停在 CSS 的模糊、亮邊和反光 */
const LENS=/Chrome\//.test(navigator.userAgent)&&!matchMedia("(prefers-reduced-transparency:reduce)").matches;
if(LENS){document.documentElement.classList.add("lens");
 const NS="http://www.w3.org/2000/svg",svg=document.createElementNS(NS,"svg");svg.setAttribute("aria-hidden","true");svg.style.cssText="position:absolute;width:0;height:0";document.body.appendChild(svg);const have=new Map();
 const lens=(w,h,r)=>{const key=w+"x"+h;if(have.has(key))return have.get(key);
  const c=document.createElement("canvas");c.width=w;c.height=h;const g=c.getContext("2d"),im=g.createImageData(w,h),B=Math.min(18,h*.4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const px=x+.5-w/2,py=y+.5-h/2,qx=Math.abs(px)-(w/2-r),qy=Math.abs(py)-(h/2-r);let nx=0,ny=0,d;
   if(qx>0&&qy>0){const l=Math.hypot(qx,qy);d=r-l;nx=qx/l;ny=qy/l}else if(qx>qy){d=r-qx;nx=1}else{d=r-qy;ny=1}
   const t=Math.max(0,Math.min(1,1-d/B)),m=t*t*(d<0?0:1),o=(y*w+x)*4;im.data[o]=128-Math.sign(px)*nx*m*127;im.data[o+1]=128-Math.sign(py)*ny*m*127;im.data[o+2]=128;im.data[o+3]=255}
  g.putImageData(im,0,0);const id="lg"+have.size,f=document.createElementNS(NS,"filter");
  for(const[k,v]of Object.entries({id,x:0,y:0,width:w,height:h,filterUnits:"userSpaceOnUse",primitiveUnits:"userSpaceOnUse","color-interpolation-filters":"sRGB"}))f.setAttribute(k,v);
  f.innerHTML=`<feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="44" xChannelSelector="R" yChannelSelector="G"/>`;
  svg.appendChild(f);have.set(key,id);return id};
 const tm=new WeakMap(),ro=new ResizeObserver(es=>es.forEach(({target:e})=>{e.style.removeProperty("--lens");clearTimeout(tm.get(e));tm.set(e,setTimeout(()=>{const w=e.offsetWidth,h=e.offsetHeight;
  if(w>8&&h>8&&w<900&&h<90)e.style.setProperty("--lens",`url(#${lens(w,h,Math.min(w,h)/2)})`)},140))}));
 document.querySelectorAll(".gl,#tabs").forEach(e=>ro.observe(e))}
/* 反光跟著游標走，手指按下去的地方會亮 */
{let q=0,ev=null;const go=()=>{q=0;const g=ev.target.closest&&ev.target.closest(".gl,.wks .pl");if(!g)return;const r=g.getBoundingClientRect();g.style.setProperty("--lx",ev.clientX-r.left+"px");g.style.setProperty("--ly",ev.clientY-r.top+"px")};
 for(const n of["pointermove","pointerdown"])addEventListener(n,e=>{ev=e;if(!q)q=requestAnimationFrame(go)},{passive:true})}
/* 進度條從舊的長度長到新的長度，加一集的按鈕彈一下 */
render=(base=>function(){const old=new Map();if(!noMotion())document.querySelectorAll("#now [data-now]").forEach(n=>{const b=n.querySelector(".pg i b");if(b)old.set(n.dataset.now,b.style.width)});
 base.apply(this,arguments);if(old.size)document.querySelectorAll("#now [data-now]").forEach(n=>{const b=n.querySelector(".pg i b"),o=old.get(n.dataset.now);if(!b||o==null||o===b.style.width)return;
  b.animate([{width:o},{width:b.style.width}],{duration:600,easing:SPR()});const p=n.querySelector(".nwp .ic");if(p)p.animate([{transform:"scale(1)"},{transform:"scale(1.35)",offset:.3},{transform:"scale(1)"}],{duration:420,easing:"ease-out"})})})(render);
/* 打開統計頁時長條長出來一次 */
openStats=(base=>function(){const was=STATS;base.apply(this,arguments);if(was===STATS||noMotion())return;const e=SPR();
 document.querySelectorAll("#statsp .stcc i").forEach((b,i)=>{b.style.transformOrigin="50% 100%";b.animate([{transform:"scaleY(0)"},{transform:"none"}],{duration:700,delay:Math.min(i,20)*18,easing:e,fill:"backwards"})});
 document.querySelectorAll("#statsp .stbt i").forEach(b=>{b.style.transformOrigin="0 50%";b.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:700,easing:e,fill:"backwards"})})})(openStats);
/* 手機：作品頁可以抓著上緣往下拉關掉，放開時照速度決定 */
{let d=null;const comp=()=>matchMedia("(max-width:833.9px),(max-height:499.9px)").matches;
 wkOn("pointerdown",(e,W)=>{if(!comp()||e.button||!e.target.closest(".ptop")||e.target.closest("button"))return;d={b:W.box(),W,y:e.clientY,t:e.timeStamp,ly:e.clientY,v:0,id:e.pointerId};W.root().setPointerCapture(e.pointerId);d.b.style.transition="none"});
 wkOn("pointermove",e=>{if(!d||e.pointerId!==d.id)return;const dt=e.timeStamp-d.t;if(dt>0)d.v=.6*d.v+.4*(e.clientY-d.ly)/dt;d.t=e.timeStamp;d.ly=e.clientY;const y=e.clientY-d.y;d.b.style.transform=`translateY(${y>0?y:-Math.sqrt(-y)}px)`});
 const end=e=>{if(!d||e.pointerId!==d.id)return;const y=e.clientY-d.y,{v,b,W}=d;d=null;b.style.transition="";if(e.type==="pointerup"&&(y>b.offsetHeight*.3||(v>.5&&y>16)))W.shut();requestAnimationFrame(()=>b.style.transform="")};
 wkOn("pointerup",end);wkOn("pointercancel",end)}
/* 打開網站時停在最近看過的「進行中」作品。集數變多，或改成進行中時，記下時間（seen）；一次改很多部、匯入記錄和還原都不算 */
const SEE=new Map(),seeN=()=>(D.plays||[]).length,seeSet=()=>{SEE.clear();for(const i of D.items)SEE.set(i.id,[+i.ep||0,i.status]);SEE.n=seeN();SEE.l=D.items};seeSet();
save=(base=>function(){if(SEE.size&&SEE.l===D.items&&SEE.n===seeN()){const l=D.items.filter(i=>{if(i.status!=="進行中")return false;const o=SEE.get(i.id);return o?(+i.ep||0)>o[0]||o[1]!=="進行中"&&o[1]!=="已完成":!i.start});
  if(l.length===1)l[0].seen=today()+"T"+new Date().toTimeString().slice(0,8)}
 const r=base.apply(this,arguments);seeSet();return r})(save);
/* 時間取最晚的一個：記下的時間、觀看記錄、開始日期。同一天時，記下的時間優先，再來是記錄裡較後面的 */
function seeLast(l){const now=today(),P=new Map();(D.plays||[]).forEach((r,n)=>{const id=(D.nfmap||{})[r[1]],d=String(r[0]),o=P.get(id);if(id&&d<=now&&(!o||d>=o[0]))P.set(id,[d,n])});
 let b=null,bd="",bn=-1;for(const i of l){if(i.status!=="進行中")continue;const s=(String(i.start||"").split(/[,、]\s*/).pop().match(/^\d{4}(-\d\d){0,2}/)||[""])[0];
  for(const[d,n]of[[String(i.seen||""),0],P.get(i.id)||["",0],[s,-1]])if(d&&d.slice(0,10)<=now&&(d>bd||d===bd&&n>bn)){b=i;bd=d;bn=n}}
 return b||l.find(i=>i.status==="進行中")}
/* Cover Flow：照早期 iPod、iPhone 和 iTunes 的樣子。
   左右滑（有慣性，停下來會對齊）、點旁邊的封面移到中間、點中間的翻面、翻面後點一集勾選、
   底下滑桿和箭頭、方向鍵、觸控板左右捲、全螢幕、手機轉橫自動進入 */
{const cf=$("#cf"),st=cf.querySelector(".cfs"),tr=cf.querySelector(".cftr"),th=tr.querySelector("i"),no=cf.querySelector(".cfno"),pl=$("#cfp"),info=$("#cfn"),fu=$("#cfu"),EL=new Map();
 let L=[],pos=0,tgt=0,vel=0,raf=0,last=0,shown=-1,flip=null,drag=null,W=0,H=0,G=60,C=140,inited=false,wt=0;
 const clamp=x=>Math.max(0,Math.min(L.length-1,x)),face=it=>{const u=cvOf(it);return u?`<img src="${esc(u)}" alt="" draggable="false" decoding="async">`:`<span>${txo(it.orig||it.title||t("untitled"))}</span>`};
 const make=(it,i)=>{let r=EL.get(it.id);const h=face(it),b=rwBd(it);if(!r){const el=document.createElement("div");el.className="cfc k-"+colorOf("kind",it.kind);el.innerHTML='<div class="cfr"></div><div class="cfi"><div class="cff"></div><div class="cfd"></div></div>';r={el,h:null};EL.set(it.id,r);st.appendChild(el)}
  if(r.h!==h+b){r.h=h+b;r.el.querySelector(".cff").innerHTML=h+b;r.el.querySelector(".cfr").innerHTML=h}r.el.dataset.i=i;return r.el};
 const measure=()=>{W=cf.clientWidth;const c=st.querySelector(".cfc");H=c?c.offsetHeight:220;G=H*.23;C=H*.56};
 const near=()=>clamp(Math.round(pos));
 function draw(){if(!L.length||!W)return;const R=Math.ceil(W/2/G)+3,c=Math.round(pos),keep=new Set();
  for(let i=Math.max(0,c-R);i<=Math.min(L.length-1,c+R);i++){const it=L[i],el=make(it,i),d=i-pos,k=Math.max(-1,Math.min(1,d)),a=Math.abs(k);keep.add(it.id);
   el.style.transform=`translate3d(${(k*C+(d-k)*G).toFixed(2)}px,0,${(-a*H*.62).toFixed(2)}px) rotateY(${(-k*66).toFixed(2)}deg)`;el.style.zIndex=500-Math.round(Math.abs(d)*4);el.querySelector(".cfd").style.opacity=(a*.32).toFixed(3)}
  for(const[id,r]of EL)if(!keep.has(id)){r.el.remove();EL.delete(id)}
  const tw=tr.clientWidth,w=th.offsetWidth,x=(L.length>1?clamp(pos)/(L.length-1):0)*(tw-w);th.style.transform=`translateX(${x}px)`;tr.style.setProperty("--x",(tw?(x+w/2)/tw:0).toFixed(4));
  const n=near();if(n!==shown){shown=n;label()}}
 function label(){const it=L[shown];if(!it)return;const n=it.ep||0;cf.querySelector(".cft").innerHTML=`<b>${mk(it.status,it.kind)}${tx(it.title||t("untitled"))}</b><span>${tx([it.orig&&it.orig!==it.title?it.orig:"",it.eps>1?`${n} / ${it.eps} ${epU(it)}`:it.status].filter(Boolean).join(" · "))}</span>`;
  no.innerHTML=`<b>${shown+1}</b> / ${L.length}`;tr.setAttribute("aria-valuemax",L.length);tr.setAttribute("aria-valuenow",shown+1);tr.setAttribute("aria-valuetext",it.title||"");const no0=!(it.eps>0),ic=no0?"ask":epIco(it),lb=no0?"沒有集數，打開作品":epAct(nextEp(it)||"");pl.disabled=!no0&&n>=it.eps;if(pl._i!==ic)pl._i=ic,pl.innerHTML=ico(ic);if(pl._l!==lb){pl._l=lb;pl.title=lb;pl.setAttribute("aria-label",lb);delete pl.dataset.tip;if(htA===pl)hideTip()}}
 function tick(ts){raf=0;const dt=Math.min(.032,last?(ts-last)/1000:.016);last=ts;
  if(!drag){/* 臨界阻尼彈簧，分小步算，畫面更新率不同時手感一樣 */const w=8.5;for(let k=0;k<4;k++){const h=dt/4;vel+=(-w*w*(pos-tgt)-2*w*vel)*h;pos+=vel*h}
   if(Math.abs(pos-tgt)<.0015&&Math.abs(vel)<.01){pos=tgt;vel=0;last=0;draw();return}}
  draw();if(!drag||drag.dirty){if(drag)drag.dirty=false;raf=requestAnimationFrame(tick)}else last=0}
 const wake=()=>{if(!raf)raf=requestAnimationFrame(tick)};
 const go=i=>{tgt=clamp(i);if(noMotion()){pos=tgt;vel=0;draw()}else wake()};
 /* 翻面：背面是集數清單 */
 function back(it){const ck=`<span class="cfck">${ico("check")}</span>`,row=(e,on,cur)=>`<li><button class="${cur?"cur":""}" data-cfe="${e}" aria-pressed="${on}"><span>${tx(epNm(it,e))}${cur?`<i class="n">${PICO}</i>`:""}</span>${ck}</button></li>`;let h="";
  if(!isBox(it)&&s1E(it)>1){const w=s1W(it),l=s1Last(it);h=Array.from({length:s1E(it)},(_,k)=>row(k+1,w.has(k+1),w.size>0&&l===k+1)).join("")}
  else{if(s1E(it)===1){const on=s1W(it).has(1);h=`<li><button data-cfe="1" aria-pressed="${on}"><span>看過</span>${ck}</button></li>`}
   h+=[["上映日期",it.release?ddisp(it.release):""],["看完日期",it.end?ddisp(it.end):""],["平台",(it.platforms||[]).join("、")],["關聯",(it.series||[]).join("、")]].filter(x=>x[1]).map(([a,b])=>`<li class="cfx"><span>${tx(a)}</span><b class="w5">${tx(b)}</b></li>`).join("")}
  const n=it.ep||0,meta=[mk(it.status,it.kind)+tx(it.status),it.rating!=null?`<span class="cfst">${ico("star")}</span>${(+it.rating).toFixed(1)}`:""].filter(x=>x&&x!=="undefined");
  return`<div class="cfh" data-cfback><span><b>${tx(it.title||t("untitled"))}</b>${it.orig&&it.orig!==it.title?`<small>${txo(it.orig)}</small>`:""}<span class="cfm">${meta.map(x=>`<span>${x}</span>`).join("")}</span></span><button data-cfopen title="${esc(t("openSide"))}" aria-label="${esc(t("openSide"))}">${ico("out")}</button></div>${it.eps>1?`<div class="cfpg"><i style="--v:${Math.min(1,n/it.eps)}"></i><span>${n} / ${it.eps} ${epU(it)}</span></div>`:""}<ul class="cfl">${h}</ul>`}
 function setFlip(on){const it=L[near()];if(on){if(!it||flip)return;pos=tgt=near();vel=0;draw();flip=it.id;const el=EL.get(it.id).el;let b=el.querySelector(".cfb");if(!b){b=document.createElement("div");b.className="cfb";el.querySelector(".cfi").appendChild(b)}b.innerHTML=back(it);
   const c=b.querySelector(".cur"),l=b.querySelector(".cfl");if(c)l.scrollTop=c.parentElement.offsetTop-l.offsetTop-l.clientHeight/2+22;void el.offsetWidth;el.classList.add("flip")}
  else{if(!flip)return;const r=EL.get(flip);flip=null;if(r){r.el.classList.remove("flip");const b=r.el.querySelector(".cfb");setTimeout(()=>{if(b&&!r.el.classList.contains("flip"))b.remove()},640)}}
  cf.classList.toggle("flipped",!!flip);info.setAttribute("aria-pressed",String(!!flip))}
 /* 手勢 */
 st.addEventListener("pointerdown",e=>{if(e.button)return;if(flip){if(!e.target.closest(".cfb"))setFlip(false);return}
  drag={id:e.pointerId,x:e.clientX,p:pos,t:e.timeStamp,lx:e.clientX,v:0,moved:false,coast:Math.abs(vel)>1.5};tgt=pos;vel=0});
 addEventListener("pointermove",e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;if(!drag.moved){if(Math.abs(dx)<5)return;drag.moved=true;st.classList.add("drag");try{st.setPointerCapture(e.pointerId)}catch(_){}}
  const dt=e.timeStamp-drag.t;if(dt>0){drag.v=.65*drag.v+.35*(-(e.clientX-drag.lx)/G/dt*1000);drag.t=e.timeStamp;drag.lx=e.clientX}
  let p=drag.p-dx/G*.62;const m=L.length-1;if(p<0)p*=.35;else if(p>m)p=m+(p-m)*.35;pos=p;drag.dirty=true;wake()});
 const up=e=>{if(!drag||e.pointerId!==drag.id)return;const d=drag;drag=null;st.classList.remove("drag");
  if(!d.moved){if(e.type!=="pointerup"||d.coast)return go(Math.round(pos));const x=document.elementFromPoint(e.clientX,e.clientY),c=x&&x.closest(".cfc");if(!c)return go(Math.round(pos));const i=+c.dataset.i;if(i===near())setFlip(true);else go(i);return}
  if(e.timeStamp-d.t>90)d.v=0;vel=d.v*.62;go(Math.round(pos+vel*.42))};
 addEventListener("pointerup",up);addEventListener("pointercancel",up);
 st.addEventListener("wheel",e=>{if(flip)return;const full=cf.classList.contains("full"),h=Math.abs(e.deltaX)>Math.abs(e.deltaY);if(!h&&!full)return;e.preventDefault();const dl=(h?e.deltaX:e.deltaY)*(e.deltaMode?18:1);tgt=clamp(tgt+dl/G*.55);wake();clearTimeout(wt);wt=setTimeout(()=>go(Math.round(tgt)),110)},{passive:false});
 st.addEventListener("click",e=>{if(!flip)return;const it=find(flip);if(e.target.closest("[data-cfopen]")){const id=flip;setFlip(false);full(false);return openPeek(id)}
  if(e.target.closest("[data-cfback]"))return setFlip(false);const b=e.target.closest("[data-cfe]");if(!b||!it)return;const n=+b.dataset.cfe,on=b.getAttribute("aria-pressed")!=="true";
  snap();s1Mark(it,n,on);save();render();toast(`${it.title||t("untitled")}：${epNm(it,n)}${on?"標示為已看":"標示為未看"}`,true)});
 /* 滑桿 */
 {let on=false;const to=e=>{const r=tr.getBoundingClientRect(),w=th.offsetWidth;setFlip(false);tgt=clamp((e.clientX-r.left-w/2)/Math.max(1,r.width-w)*(L.length-1));if(noMotion()){pos=Math.round(tgt);draw()}else wake()};
  tr.addEventListener("pointerdown",e=>{if(e.button)return;on=true;tr.classList.add("on");tr.setPointerCapture(e.pointerId);to(e)});tr.addEventListener("pointermove",e=>{if(on)to(e)});for(const n of["pointerup","pointercancel"])tr.addEventListener(n,()=>{if(on){on=false;tr.classList.remove("on");go(Math.round(tgt))}})}
 /* 箭頭：按住會一直走 */
 cf.querySelectorAll("[data-cfs]").forEach(b=>{let a,r;const s=+b.dataset.cfs,stop=()=>{clearTimeout(a);clearInterval(r)};b.addEventListener("pointerdown",e=>{if(e.button)return;setFlip(false);go(Math.round(tgt)+s);a=setTimeout(()=>r=setInterval(()=>go(Math.round(tgt)+s),95),340)});for(const n of["pointerup","pointerleave","pointercancel"])b.addEventListener(n,stop);b.addEventListener("click",e=>{if(!e.detail)go(Math.round(tgt)+s)})});
 /* 沒填集數時不知道下一集是哪一集，改成打開作品去填 */
 pl.onclick=()=>{const it=L[near()];if(!it)return;if(it.eps>0)return plusEp(it.id);setFlip(false);full(false);openPeek(it.id)};info.onclick=()=>setFlip(!flip);
 /* 全螢幕 */
 const isFull=()=>cf.classList.contains("full");
 function full(on,native){if(on===isFull())return;const f=()=>{cf.classList.toggle("full",on);document.body.classList.toggle("cffull",on);fu.innerHTML=ico(on?"shrink":"full");fu.title=on?"結束全螢幕":"全螢幕";fu.setAttribute("aria-label",fu.title);measure();draw()};
  f();if(!noMotion())st.animate([{opacity:.2,transform:on?'scale(.86)':'scale(1.12)'},{opacity:1,transform:'none'}],{duration:480,easing:SPR()});
  if(on&&native&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{});if(!on&&document.fullscreenElement)document.exitFullscreen().catch(()=>{});if(on)cf.focus({preventScroll:true})}
 fu.onclick=()=>{setFlip(false);full(!isFull(),true)};document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&isFull())full(false)});
 const land=matchMedia("(orientation:landscape) and (max-height:499.9px) and (pointer:coarse)");
 land.addEventListener("change",()=>{if(!land.matches)full(false);else if(V().id==="gal"&&STATS==null&&!peekId&&!Q&&L.length&&!document.querySelector(".modal.open")&&!POPS.length)full(true)});
 /* 鍵盤 */
 document.addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey||peekId||POPS.length||document.querySelector(".modal.open")||!cf.offsetWidth)return;const a=document.activeElement,mine=isFull()||cf.contains(a);if(!mine&&a&&a!==document.body)return;
  const k=e.key;let ok=true;if(k==="ArrowLeft"||k==="ArrowRight"){setFlip(false);go(Math.round(tgt)+(k==="ArrowLeft"?-1:1))}else if(mine&&k==="Home"){setFlip(false);go(0)}else if(mine&&k==="End"){setFlip(false);go(L.length-1)}
  else if((k==="Enter"||k===" ")&&(a===cf||a===tr||isFull()&&!(a&&a.matches("button"))))setFlip(!flip);else if(k==="Escape"&&flip)setFlip(false);else if(k==="Escape"&&isFull())full(false);else ok=false;
  if(ok){e.preventDefault();e.stopImmediatePropagation()}},true);
 /* 資料變了：留在同一部，不重來 */
 function sync(){const v=V(),on=v.id==="gal"&&STATS==null&&!Q&&D.items.length>0;L=on?rows(v):[];document.body.classList.toggle("nocf",!L.length);if(!L.length){if(isFull())full(false);if(flip)setFlip(false);return}
  const cur=cf.dataset.id;let i=L.findIndex(x=>x.id===cur);if(i<0){i=inited?-1:L.indexOf(seeLast(L));if(i<0||inited)i=inited?clamp(Math.round(tgt)):0;pos=tgt=i;vel=0}else if(!inited||shown<0||!L[shown]||Math.round(tgt)===shown&&i!==shown){pos=tgt=i;vel=0}
  inited=true;shown=-1;if(!W||!EL.size){W=cf.clientWidth;draw();measure()}draw();
  if(flip){const it=find(flip),r=EL.get(flip);if(!it||!r||L[near()].id!==flip)setFlip(false);else{const b=r.el.querySelector(".cfb"),y=b.querySelector(".cfl").scrollTop;b.innerHTML=back(it);b.querySelector(".cfl").scrollTop=y}}}
 {const l0=label;label=()=>{l0();if(L[shown])cf.dataset.id=L[shown].id}}
 render=(base=>function(){base.apply(this,arguments);sync()})(render);
 new ResizeObserver(()=>{if(!cf.clientWidth)return;measure();draw()}).observe(cf);
 cf.querySelector('[data-cfs="-1"]').innerHTML=ico("prev");cf.querySelector('[data-cfs="1"]').innerHTML=ico("next");info.innerHTML=ico("info");fu.innerHTML=ico("full")}

/* ==========================================================================
   Apple 版：資訊架構和操作
   資料格式和計算沿用原本的程式，這裡只換畫面、用語和手勢
   ========================================================================== */
const UK="kanei-apple-ui",UI=Object.assign({lay:"grid",col:{},theme:""},store.get(UK)||{}),uiSave=()=>store.set(UK,UI);
const compact=()=>matchMedia("(max-width:833.9px),(max-height:499.9px)").matches;
if(UI.theme)document.documentElement.dataset.theme=UI.theme;
const at=(x,y)=>({getBoundingClientRect:()=>({left:x,right:x,top:y,bottom:y,width:0,height:0}),isConnected:true,contains:()=>false});
const nm=it=>it.title||t("untitled");

/* ---------- 進度條 ----------
   知道總數的等待畫面都用這一條。視窗每走一步會整個重畫，所以記住上次的長度，從那裡接著動 */
const PGV={};
function pgBar(k,i,n){const v=n?Math.min(100,i/n*100):0,a=Math.min(PGV[k]||0,v);PGV[k]=v;return`<div class="pgw"><span role="progressbar" aria-label="進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(v)}"><i style="--a:${a.toFixed(2)}%;width:${v.toFixed(2)}%"></i></span><b>${v.toFixed(n>=100&&v&&v<100?1:0)}%</b></div>`}

/* ---------- 警告視窗 ---------- */
let ALR=null;const alm=$("#alm");
function ask(title,msg,ok,danger,no="取消"){if(ALR)ALR(false);return new Promise(res=>{ALR=v=>{ALR=null;alm.classList.remove("open");res(v)};
 alm.firstElementChild.innerHTML=`<h2>${tx(title)}</h2>${msg?`<p>${tx(msg)}</p>`:""}<div class="alb"><button data-al="0">${tx(no)}</button><button data-al="1" class="${danger?"danger":"pri"}">${tx(ok)}</button></div>`;alm.classList.add("open");setTimeout(()=>{const b=alm.querySelector('[data-al="1"]');b&&b.focus({focusVisible:false})},30)})}
alm.addEventListener("click",e=>{const b=e.target.closest("[data-al]");if(b&&ALR)ALR(b.dataset.al==="1")});
delItems=(base=>async function(ids){ids=ids.filter(i=>D.items.some(x=>x.id===i));if(!ids.length)return;
 if(await ask(ids.length>1?`刪除 ${ids.length} 部作品？`:`刪除「${nm(find(ids[0]))}」？`,"也會刪除集數、評分和短評。","刪除",true)){selEnd(true);base(ids)}})(delItems);
$("#ipm").addEventListener("click",async e=>{if(!e.target.closest("[data-ipdel]")||e.detail===-1)return;e.stopImmediatePropagation();const b=e.target.closest("[data-ipdel]");
 if(await ask(`刪除「${IPN}」？`,"作品不會刪除。","刪除",true)){if(IPV===IPN)IPV=null;b.dispatchEvent(new MouseEvent("click",{bubbles:true,detail:-1}))}},true);
/* Esc：由上往下一層一層關 */
function apEsc(){if(ALR){ALR(false);return true}if($("#setm").classList.contains("open")){$("#setm").classList.remove("open");return true}
 if(document.querySelector(".modal.open")||POPS.length)return false;if(peekId){if(SEL.size&&!peek.querySelector(".pxp.open")){closePeek();return true}return false}if(STATS==="graph"&&RG.esc())return true;if(SELM||SEL.size){selEnd();return true}if(IPV&&V().id==="ip"&&STATS==null&&!Q){ipBack();return true}return false}

/* ---------- 選取 ---------- */
let SELM=false,SELA=null;
const selMark=()=>{document.querySelectorAll("#out [data-id]").forEach(e=>e.classList.toggle("seld",SEL.has(e.dataset.id)));document.body.classList.toggle("selm",SELM)};
function selEnd(q){SELM=false;SEL.clear();if(!q)renderBulk()}
function selTog(id){SEL.has(id)?SEL.delete(id):SEL.add(id);SELA=id;renderBulk()}
/* 「全選」只包含目前頁面列出的作品；換頁、搜尋或篩選後，畫面上看不到的一律取消選取 */
const pgIds=()=>[...new Set(ORD.map(i=>String(i).split("#")[0]))].filter(find);
function renderBulk(){if(SEL.size){const s=new Set([...document.querySelectorAll("#out [data-id]")].map(e=>e.dataset.id.split("#")[0]));for(const id of[...SEL])if(!find(id)||!s.has(id))SEL.delete(id)}const n=SEL.size,on=SELM||n>1;bulk.hidden=!on;selMark();
 const b=$("#bsel");b.innerHTML=tx(SELM?"完成":"選取");b.title="";b.setAttribute("aria-pressed",String(SELM));b.hidden=STATS!=null||!D.items.length||V().id==="ip"&&!IPV;const wasS=$("#btitle").classList.contains("seln");$("#btitle").classList.toggle("seln",SELM);if(wasS&&!SELM&&STATS==null)$("#btitle").innerHTML=$("#ltitle").innerHTML;if(SELM)$("#btitle").innerHTML=wc(n?t("selected",n):"選取作品");
 if(!on)return;const d=n?"":" disabled",pg=pgIds(),every=pg.length>0&&pg.every(i=>SEL.has(i));
 const h=`<button data-b="all">${ico("sel")}<span>${every?"取消全選":"全選"}</span></button><button data-b="status"${d}>${ico("status")}<span>狀態</span></button><button data-b="platforms"${d}>${ico("tv")}<span>平台</span></button><button data-b="series"${d}>${ico("v_ip")}<span>關聯</span></button><button data-b="lk"${d}>${ico("lk")}<span>帶入資料</span></button><button data-b="cv" aria-haspopup="menu"${d}>${ico("photo")}<span>封面</span></button><button data-b="del" class="danger"${d}>${ico("trash")}<span>刪除</span></button>`;
 if(bulk._h!==h){bulk._h=h;bulk.innerHTML=h}};
async function cvDrop(ids){ids=ids.filter(id=>CV.get(id));if(!ids.length||!await ask(`移除 ${ids.length} 部作品的封面？`,"作品不會刪除。關閉或重新整理網頁後，就無法還原。","移除",true))return;
 snap(ids);selEnd(true);render();if(peekId)renderPeek();toast(`已移除 ${ids.length} 部作品的封面`,true)}
bulk.addEventListener("click",e=>{const cb=e.target.closest('[data-b="cv"]');if(cb)return void cvBulk(cb,[...SEL]);if(e.target.closest('[data-b="lk"]'))return bfOpen([...SEL]);if(!e.target.closest('[data-b="all"]'))return;const ids=pgIds();if(ids.every(i=>SEL.has(i)))SEL.clear();else ids.forEach(i=>SEL.add(i));renderBulk()});
$("#bsel").onclick=()=>{if(SELM)selEnd();else{SELM=true;SEL.clear();renderBulk()}render()};

/* ---------- 快速動作選單：右鍵或按住不放 ---------- */
function nextEp(it){if(isBox(it)||it.status==="已完成"&&!(it.eps>0&&(it.ep||0)<it.eps))return null; const e=s1E(it);if(e===1)return s1W(it).size?null:"";if(!e)return`第 ${(it.ep||0)+1} 集`;const w=s1W(it),l=s1Last(it),a=Array.from({length:e},(_,k)=>k+1),g=l&&!w.has(l)?l:[...a.slice(l),...a.slice(0,l)].find(x=>!w.has(x));return g?`第 ${g} 集`:null}
/* 記錄進度的圖示：有分集的是 ＋，只有一集的是 ✓ */
const epIco=it=>s1E(it)===1||cvIsFilm(it)?"check":"plus";
const epAct=n=>n===""?"標示為已看":`標示${n}為已看`;
async function stMenu(an,its,W=WP){const cur=its.every(i=>i.status===its[0].status)?its[0].status:"",a=await menu(an,P("status").o.map(([s])=>[s,s,s===cur?"on":"",mk(s),s===cur?ico("check"):""]),220);if(!a||a===cur)return;
 W.snap();its.forEach(i=>{i.status=a;autoEp(i,"status")});W.done();if(!W.draft)toast(its.length>1?`${its.length} 部已移到「${a}」`:t("moved",nm(its[0]),a),true)}
async function ctx(id,x,y,el){const it=find(id);if(!it)return;const n=nextEp(it),multi=SEL.has(id)&&SEL.size>1,ids=multi?[...SEL]:[id],an=at(x,y);if(el)el.classList.add("lift");
 const p=menu(an,multi?[["st","狀態","","status",ico("next")],["se","加入關聯","","v_ip",ico("next")],["lk","帶入資料⋯","","lk"],["fc","尋找封面⋯","","cvs"],["-",""],...(ids.some(i=>CV.get(i))?[["rc","移除封面","danger","cvdel"]]:[]),["del",`刪除 ${ids.length} 部`,"danger","trash"]]
  :[["open","打開","","out"],...(n!=null?[["ep",epAct(n),"",epIco(find(ids[0]))==="check"?"sel":"plus"]]:[]),["st","狀態","","status",ico("next")],["-",""],["se","加入關聯","","v_ip",ico("next")],["sel","選取","","list"],["-",""],["del","刪除作品","danger","trash"]],250);
 const pop=POPS[POPS.length-1],w=new MutationObserver(()=>{if(!pop.isConnected||pop.classList.contains("out")){el&&el.classList.remove("lift");w.disconnect()}});w.observe(document.body,{childList:true});w.observe(pop,{attributes:true});
 const a=await p;if(a==="open")openPeek(id);if(a==="ep")plusEp(id);if(a==="st")stMenu(an,ids.map(find));if(a==="se")openPicker(an,ids.map(find),"series");if(a==="sel"){SELM=true;SEL.clear();selTog(id);render()}if(a==="lk")bfOpen(ids);if(a==="fc")cgPick(ids);if(a==="rc")cvDrop(ids);if(a==="del")delItems(ids)}
{const T="#out [data-id],#now [data-now]",key=e=>(e.dataset.id||e.dataset.now).split("#")[0];let lp=null,eat=0,held=false;
 document.addEventListener("contextmenu",e=>{const el=e.target.closest&&e.target.closest(T);if(!el||STATS!=null||e.target.closest("input,textarea"))return;e.preventDefault();if(lp||performance.now()-eat<800)return;closePops();if(V().id==="db"&&!SEL.has(key(el))&&!SELM){SEL.clear();SEL.add(key(el));renderBulk()}ctx(key(el),e.clientX,e.clientY,el)});
 const stop=()=>{if(lp){clearTimeout(lp.t);lp.el.classList.remove("press");lp=null}};
 document.addEventListener("pointerdown",e=>{stop();if(e.pointerType==="mouse"||STATS!=null)return;const el=e.target.closest&&e.target.closest(T);if(!el)return;const x=e.clientX,y=e.clientY;lp={el,x,y,t:setTimeout(()=>{lp=null;held=true;eat=performance.now();el.classList.remove("press");if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}ctx(key(el),x,y,el)},430)};setTimeout(()=>{if(lp&&lp.el===el)el.classList.add("press")},140)});
 document.addEventListener("pointermove",e=>{if(lp&&Math.hypot(e.clientX-lp.x,e.clientY-lp.y)>9)stop()},{passive:true});for(const n of["pointerup","pointercancel"])document.addEventListener(n,()=>{if(held){held=false;eat=performance.now()}stop()});addEventListener("scroll",stop,{passive:true,capture:true});
 document.addEventListener("mousedown",e=>{if(eat&&performance.now()-eat<450)e.stopImmediatePropagation()},true);
 document.addEventListener("click",e=>{if(eat&&performance.now()-eat<450){e.stopImmediatePropagation();e.preventDefault()}},true)}

/* ---------- 列表：作品一列，手機可以左右滑 ---------- */
const lrow=it=>{const cv=cvOf(it),y=yOf(it.release),r=it.rating,pr=it.eps>1&&it.ep>0&&it.ep<it.eps?`${it.ep} / ${it.eps} 集`:"";
 return`<div class="swp"><span class="swa l">${ico(epIco(it))}</span><span class="swa r">${ico("trash")}</span><div class="lr" data-id="${esc(it.id)}" tabindex="0" role="button" aria-label="${esc(nm(it))}"><i class="ck">${ico("check")}</i><span class="lrt k-${colorOf("kind",it.kind)}">${rwBd(it)}${cv?`<img src="${esc(cv)}" alt="" loading="lazy">`:`<b>${tx([...nm(it)][0])}</b>`}</span><span class="lrx"><b>${tx(nm(it))}</b><small>${tx([it.kind,y,pr].filter(Boolean).join(" · "))}${nxLib(it)}</small></span>${r!=null?`<span class="lrr">${ico("v_rb_f")}${(+r).toFixed(1)}</span>`:""}${mk(it.status,it.kind)}</div></div>`};
const lrows=a=>`<div class="card lst">${a.map(i=>{ORD.push(i.id);return lrow(i)}).join("")}</div>`;
vGallery=(base=>function(v,arr){return UI.lay==="list"?lrows(arr):base(v,arr)})(vGallery);
/* 往右捲以後，固定的欄位右邊才出現分隔線 */
layoutTable=(base=>function(){base();const tw=$("#out .tw");if(!tw)return;const f=()=>out.classList.toggle("sx",tw.scrollLeft>0);/* 用鍵盤移到的項目不會被固定的欄位蓋住 */const fx=[...tw.querySelectorAll("thead th")].filter(x=>getComputedStyle(x).left!=="auto"&&getComputedStyle(x).position==="sticky");tw.style.scrollPaddingLeft=fx.reduce((a,x)=>a+x.offsetWidth,8)+"px";tw.addEventListener("scroll",f,{passive:true});f()})(layoutTable);
vTable=(base=>function(v,arr){return compact()?lrows(arr):base(v,arr)})(vTable);
{let s=null,open=null;const shut=()=>{if(open){open.style.transform="";open.parentElement.classList.remove("ol","or");open=null}};
 out.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"||SELM)return;const el=e.target.closest(".swp>.lr");if(open&&open!==el)shut();if(el)s={el,x:e.clientX,y:e.clientY,id:e.pointerId,go:false}});
 out.addEventListener("pointermove",e=>{if(!s||e.pointerId!==s.id)return;const dx=e.clientX-s.x;if(!s.go){if(Math.abs(e.clientY-s.y)>10){s=null;return}if(Math.abs(dx)<10)return;s.go=true;s.el.style.transition="none";try{s.el.setPointerCapture(e.pointerId)}catch(_){}}
  const it=find(s.el.dataset.id);s.d=dx>0&&nextEp(it)==null?dx*.15:dx;s.el.style.transform=`translateX(${s.d}px)`;s.el.parentElement.classList.toggle("ol",s.d>0);s.el.parentElement.classList.toggle("or",s.d<0);s.el.parentElement.classList.toggle("far",Math.abs(s.d)>96)});
 const end=e=>{if(!s||e.pointerId!==s.id)return;const c=s;s=null;if(!c.go)return;c.el.style.transition="";c.el.style.transform="";const w=c.el.parentElement,id=c.el.dataset.id;setTimeout(()=>w.classList.remove("ol","or","far"),300);out._sw=performance.now();if(e.type!=="pointerup")return;if(c.d>96)plusEp(id);else if(c.d<-96)delItems([id])};
 out.addEventListener("pointerup",end);out.addEventListener("pointercancel",end);
 out.addEventListener("click",e=>{if(out._sw&&performance.now()-out._sw<350){e.stopImmediatePropagation();e.preventDefault()}},true)}

/* ---------- 選取模式和表格的點選：按名稱打開，按其他地方選取，點兩下修改 ---------- */
{let pt="mouse";addEventListener("pointerdown",e=>{pt=e.pointerType},true);
 out.addEventListener("click",e=>{if(STATS!=null)return;const el=e.target.closest("[data-id]");if(!el){if(!SELM&&SEL.size&&V().id==="db"&&!e.target.closest("button,th")){SEL.clear();renderBulk()}return}const id=el.dataset.id.split("#")[0];
  if(SELM){e.stopImmediatePropagation();e.preventDefault();return selTog(id)}
  if(!e.target.closest(".tw tbody tr")||pt!=="mouse"){if(e.target.closest(".tw tbody tr")){e.stopImmediatePropagation();openPeek(el.dataset.id)}return}
  const nm=e.target.closest(".tlk");if(nm&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.stopImmediatePropagation();if(e.detail<2)openPeek(el.dataset.id);return}
  if(e.detail===2)return;e.stopImmediatePropagation();if(e.detail>2)return;
  if(e.metaKey||e.ctrlKey)return selTog(id);if(e.shiftKey&&SELA){const a=ORD.indexOf(SELA),b=ORD.indexOf(id);if(a>=0){SEL.clear();ORD.slice(Math.min(a,b),Math.max(a,b)+1).forEach(i=>SEL.add(i));return renderBulk()}}
  SEL.clear();SEL.add(id);SELA=id;renderBulk()},true);
 out.addEventListener("mousedown",e=>{if((e.detail>1||e.shiftKey)&&e.target.closest(".tw tbody"))e.preventDefault()});
 out.addEventListener("click",e=>{const th=e.target.closest("th[data-col]");if(!th)return;const v=V(),k=th.dataset.col,cur=(qs(v)||v.sorts[0]||[]),d=cur[0]===k?-cur[1]:QF[k]||1;if(QS[k])v.qsort=[k,d];else{v.qsort=null;v.sorts=[[k,d]]}save();render()})}

/* ---------- 系列：格狀總覽，點進去是一頁 ---------- */
let IPV=null;const ipOf=(n,arr=D.items)=>sortItems(arr.filter(i=>(i.series||[]).includes(n)),[["release",1],["end",1],["title",1]]);
const ipStat=m=>{const r=m.filter(i=>i.rating!=null);return{av:r.length?(r.reduce((s,i)=>s+ +i.rating,0)/r.length).toFixed(1):"",d:m.filter(i=>i.status==="已完成").length}};
/* 製作單位分成動畫和影集（Ming，2026-12-25）。每家只出現一次：電視公司放影集，其他看哪一類的作品最多，一樣多時放動畫；兩類都沒有的放電影和其他 */
/* 創作者：每個人只出現一次，有導演就放導演，再來是作者、編劇 */
const mkGrp=l=>{const g=[["導演",[]],["作者",[]],["編劇",[]]];for(const n of l){const r=roOf(n);g[r.includes("dir")?0:r.includes("org")?1:2][1].push(n)}return g};
function stuGrp(l){const g=[["動畫",[]],["影集",[]],["電影和其他",[]]];for(const n of l){const m=ipOf(n),c=k=>m.filter(i=>i.kind===k).length,a=c("動畫"),s=c("影集"),o=m.length-a-s;g[tvIs(n)&&s?1:o>a&&o>s?2:a>=s?0:1][1].push(n)}return g}
function vSeries(v,arr){
 if(IPV&&!Q){const m=ipOf(IPV),s=ipStat(m),note=ipNote(IPV);return`<div class="ipd">${note?`<p class="ipno">${tx(note)}</p>`:""}<div class="wds">${[["star","平均評分",s.av||"—"],["check","已看完",`${s.d}<small> / ${m.length}</small>`]].map(([i,l,n])=>`<div class="wd"><span>${ico(i)}${tx(l)}</span><b>${n}</b></div>`).join("")}</div>${m.length?lrows(m):`<div class="empty">${tx("沒有作品")}</div>`}</div>`}
 const cell=(n,ty)=>{const m=ipOf(n,arr);if(!m.length)return"";const s=ipStat(m),pe=rtype(n)==="person",cv=[SERONE&&CV.get("ip:"+n),...ty==="stu"?[]:m.map(cvOf)].filter(Boolean),f=cv.slice(0,pe?1:3);
  return`<button class="ipc${pe?" pe":""}${stuC(n)}" data-ipv="${esc(n)}"><span class="ipa n${pe?f.length:0}">${!pe?SERONE?serOne(n,m):serStack(m,serNext(m)||m[0],3):f.length?f.map(u=>`<img src="${esc(u)}" alt="" loading="lazy">`).reverse().join(""):`<span class="k-${colorOf("kind",m[0].kind)}"><em><span>${ty==="stu"?RI.stu:tx(pe?[...n][0]:n)}</span></em></span>`}</span><b>${tx(n)}</b><small>${tx((ty==="mk"?roOf(n).filter(r=>ROC[r]==="mk").map(r=>RON[r]).join("、")+" · ":"")+`${m.length} 部`+(s.av?` · ${s.av}`:""))}</small></button>`};
 const h=CATS.filter(([ty])=>!v.iptype||v.iptype===ty).map(([ty,lab])=>{const l=P("series").o.filter(o=>roCats(o[0]).includes(ty)).map(o=>o[0]).sort(nameCmp),g=(ty==="stu"?stuGrp(l):ty==="mk"?mkGrp(l):[["",l]]).map(([k,a])=>[k,a.map(n=>cell(n,ty)).join("")]).filter(x=>x[1]);return g.length?`<h2 class="sh2">${tx(lab)}</h2>${g.map(([k,c])=>`${k&&g.length>1?`<h3 class="sh3">${tx(k)}</h3>`:""}<div class="ipg">${c}</div>`).join("")}`:""}).join("");
 return h||`<div class="empty">${tx(t("noSeries"))}</div>`};
/* 前往和返回關聯頁：每一層離開前的樣子由 99-返回和焦點.js 記住 */
function ipGo(n){navGo(n)}function jumpIP(n){navGo(n)}function ipBack(){navBack()}
const push=d=>{if(!noMotion())for(const e of STATS==null?[$("#lead"),out]:[$("#statsp")])e.animate([{opacity:0,transform:`translateX(${d*48}px)`},{opacity:1,transform:"none"}],{duration:460,easing:SPR()})};
out.addEventListener("click",e=>{const b=e.target.closest("[data-ipv]");if(b)ipGo(b.dataset.ipv)});
$("#bback").firstElementChild.innerHTML=ico("back");$("#bback").firstElementChild.setAttribute("aria-label","返回");$("#bback").onclick=()=>ipBack();
goView=(base=>function(id){SELM=false;IPV=null;base(id)})(goView);

/* ---------- 標題、篩選列、側邊欄 ---------- */
function sortBtn(v){if(v.id==="ip")return IPV?`<button class="pill srt" data-ipedit2>${ico("edit")}<span>編輯</span></button>`:ipTools().length?`<button class="pill srt" data-tgop>${ico("more")}<span>整理</span></button>`:"";const q=qs(v);return`<button class="pill srt" data-sortm2 aria-label="排序和顯示方式">${ico(v.id==="gal"?UI.lay==="list"?"list":"grid":"sort")}<span>${tx(q?SL[q[0]]:"排序方式")}</span>${ico("updn")}</button>`};
$("#pills").addEventListener("click",async e=>{if(e.target.closest("[data-ipedit2]"))return openIP(IPV);
 const al=e.target.closest("[data-all]");if(al){const v=V();if(v.id==="ip")v.iptype=null;else v.filters=v.filters.filter(f=>f.k!=="kind");save();render();return}
 const b=e.target.closest("[data-sortm2]");if(!b)return;const v=V(),q=qs(v),k0=Object.keys(QS).filter(k=>QS[k].includes(v.id));
 const a=await menu(b,[...(v.id==="gal"?[["=grid","格狀",UI.lay==="grid"?"sel":"","","",],["=list","列表",UI.lay==="list"?"sel":""],["-",""]]:[]),...k0.map(k=>[k,SL[k],q&&q[0]===k?"sel":"",null,q&&q[0]===k?ico(sArr(k,q[1])==="↓"?"dn":"up"):""]),["x","預設順序",q?"":"sel"]],220);if(!a)return;
 if(a[0]==="="){UI.lay=a.slice(1);uiSave()}else{v.qsort=a==="x"?null:[a,q&&q[0]===a?-q[1]:QF[a]];if(a==="x"&&v.id==="db")v.sorts=[["no",1]];save()}render();anim(out)});
$("#bset").innerHTML=ico("gear")+"<span>設定</span>";$("#bset").onclick=()=>openMainMenu();
render=(base=>function(){if(IPV&&(V().id!=="ip"||!P("series").o.some(o=>o[0]===IPV)))IPV=null;base.apply(this,arguments);const v=V(),ip=v.id==="ip"&&IPV&&!Q&&STATS==null,pl=$("#pills");
 if(ip){const m=ipOf(IPV);$("#ltitle").innerHTML=tx(IPV);$("#lsub").innerHTML=tx(`${m.length} 部作品`);$("#btitle").innerHTML=tx(IPV)}
 else{const n=rows(v).length;$("#lsub").innerHTML=D.items.length?tx(v.id==="ip"?`${new Set([...out.querySelectorAll("[data-ipv]")].map(b=>b.dataset.ipv)).size} 項`:`${n} 部作品`):""}
 $("#bback").hidden=!ip;
 /* 類別是一組分段控制，第一格是全部 */
 const seg=[...pl.querySelectorAll("[data-kind],[data-iptf]")];if(ip)pl.querySelectorAll(".pill:not(.srt)").forEach(b=>b.remove());
 else if(seg.length){const w=document.createElement("div");w.className="seg";w.setAttribute("role","group");seg[0].before(w);const on=seg.some(b=>b.getAttribute("aria-pressed")==="true");w.innerHTML=`<button class="pill${on?"":" on"}" data-all aria-pressed="${!on}">全部</button>`;w.append(...seg);seg.forEach(b=>{if(b.dataset.iptf==="work")b.innerHTML=tx("系列")});const c=w.querySelector(".on");if(c&&w._x!==c)requestAnimationFrame(()=>{if(pl.scrollWidth>pl.clientWidth)pl.scrollLeft=pl._sx||0})}
 out.querySelectorAll(".scol").forEach(c=>c.classList.toggle("shut",!!UI.col[c.dataset.g]));renderBulk()})(render);
$("#pills").addEventListener("scroll",e=>{e.currentTarget._sx=e.currentTarget.scrollLeft},{passive:true});
out.addEventListener("click",e=>{const h=e.target.closest(".sch");if(!h||!compact())return;const c=h.parentElement,g=c.dataset.g;UI.col[g]=!UI.col[g];uiSave();c.classList.toggle("shut",UI.col[g])});
/* 清單上方的摘要 */
rail=(base=>function(v){const h=base(v),Y=new Date().getFullYear(),kf=v.filters.find(f=>f.k==="kind"),n=rwUniq(rwEach().filter(i=>(!kf||!kf.v.length||kf.v.includes(i.kind||""))&&i.status==="已完成"&&Math.floor(tkey(i.end)/100)===Y)).length;return h.replace('<span class="rlb">',`<b class="rlbig">${n}<small> 部</small></b><span class="rlb">`)})(rail);

/* ---------- 更多選單、設定 ---------- */
$("#bmore").onclick=async e=>{const an=e.currentTarget,tl=STATS==null&&V().id==="ip"&&!IPV?ipTools():[],a=await menu(an,[...(D.items.length&&STATS==null&&(V().id!=="ip"||IPV)?[["sel","選取作品","","sel"],["-",""]]:[]),...tl,...(tl.length?[["-",""]]:[]),["h","觀看記錄","","hist"],["r","評分","","star"],["g","關聯圖","","graph"],["-",""],["d","設定","","gear"],["q","使用手冊","","help"]],230);
 ipTool(a);if(a==="sel")$("#bsel").click();if(a==="h")openStats(new Date().getFullYear());if(a==="r")openStats("rate");if(a==="g")openStats("graph");if(a==="d")openMainMenu();if(a==="q")$("#bhelp").click()};
const setm=$("#setm"),ftr=document.querySelector("footer.ft");$("#setbox").appendChild(ftr);
winReg(setm,{l:"設定",shut:()=>setm.classList.remove("open")});
/* Netflix 的圖示和觀看記錄的平台圖示同一個 */
const NFI=`<i class="si nfi"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#E50914" d="${PLI.netflix[1]}"/></svg></i>`,BAI=`<i class="si bai"><svg viewBox="0 0 24 24" aria-hidden="true">${BAG}</svg></i>`;
async function openMainMenu(){const r=(a,ic,c,l,s)=>`<button class="fr" data-set="${a}"><i class="si" style="--c:${c}">${ico(ic)}</i><span>${tx(l)}</span><span class="fv">${s?tx(s):""}</span>${ico("next")}</button>`,big=(a,ic,c,l)=>`<button class="bkb" data-set="${a}"><i class="si" style="--c:${c}">${ico(ic)}</i><span>${tx(l)}</span></button>`,miss=cgAll();
 $("#setbox").innerHTML=dxHd("設定")+` <h3 class="gh">外觀</h3><div class="card"><div class="fr"><i class="si" style="--c:#48484A">${ico("status")}</i><span>顯示模式</span><div class="seg">${[["","自動"],["light","淺色"],["dark","深色"]].map(([k,l])=>`<button class="pill${UI.theme===k?" on":""}" data-th="${k}" aria-pressed="${UI.theme===k}">${l}</button>`).join("")}</div></div></div>
 <h3 class="gh">備份</h3><div class="bkg">${big("exj","exp","#636366","匯出備份")}${big("imj","imp","#636366","匯入備份")}${big("exx","exp","#1D8348","匯出 Excel")}${big("imx","imp","#1D8348","匯入 Excel")}</div><p class="gf">備份包含作品、關聯和設定但不包含封面<br>匯入備份會取代目前的資料，匯入前會先確認</p>
 ${boxAll().length?`<h3 class="gh">多季作品</h3><div class="card"><button class="fr" data-boxsp=""><i class="si" style="--c:#636366">${ico("box")}</i><span>全部拆開⋯</span><span class="fv">${boxAll().length} 部</span>${ico("next")}</button></div><p class="gf">將每一季變成獨立的作品。</p>`:""}
 <h3 class="gh">封面</h3><div class="card">${r("cv","cvs","#FF9500","尋找封面",miss?`缺 ${miss} 項`:"")}${r("pf","cvin","#FF2D55","匯入海報")}${r("tm","key","#8E8E93","TMDB 金鑰",tmKey()?"已設定":"未設定")}</div>
 <h3 class="gh">匯入觀看記錄</h3><div class="card">${r("nf","film","#E50914","Netflix 觀看記錄").replace(/<i class="si".*?<\/i>/,NFI)}${r("ba","film","#0E9BB0","動畫瘋觀看記錄").replace(/<i class="si".*?<\/i>/,BAI)}</div>`;$("#setbox").appendChild(ftr);setm.classList.add("open");$("#setbox").scrollTop=0};
setm.addEventListener("click",e=>{const x=e.target;const th=x.closest("[data-th]");if(th){UI.theme=th.dataset.th;uiSave();if(UI.theme)document.documentElement.dataset.theme=UI.theme;else delete document.documentElement.dataset.theme;setm.querySelectorAll("[data-th]").forEach(b=>{b.classList.toggle("on",b===th);b.setAttribute("aria-pressed",String(b===th))});return}
 const b=x.closest("[data-set]");if(!b)return;const a=b.dataset.set;if(a!=="imj"&&a!=="imx"&&a!=="exj"&&a!=="exx")setm.classList.remove("open");
 ({exj:exportJSON,exx:exportXlsx,cv:cvFind,pf:pfOpen,tm:()=>tmOpen(),nf:nfImport,ba:baImport,imj:async()=>{const f=await pickFile(".json,application/json");if(!f)return;let r;const s=await f.text();try{r=JSON.parse(s)}catch(_){return toast(t("badJson"))}
  const n=Array.isArray(r)?r.length:r&&Array.isArray(r.items)?r.items.length:-1;if(n<0)return toast(t("badJson"));if(!(r&&r.mode==="add")&&!await(D.items.length?ask("取代目前的資料？",`「${f.name}」中的 ${n} 部作品將取代目前的 ${D.items.length} 部作品。`,"取代",true):ask(`匯入 ${n} 部作品？`,`來自「${f.name}」。`,"匯入")))return;try{importJSONText(s,f.name)}catch(_){toast(t("badJson"))}},imx:importXlsx})[a]()});

/* ---------- 作品頁 ---------- */
const S5=ico("v_rb_f").repeat(5),stars=(v,ro)=>`<div class="stars${ro?" ro":""}" ${ro?"":'data-stars tabindex="0" role="slider" aria-valuemin="0" aria-valuemax="5"'} aria-valuenow="${v??0}" aria-label="評分"><span>${S5}</span><span class="on" style="clip-path:inset(0 ${(100-(v||0)*20).toFixed(1)}% 0 0)">${S5}</span></div>`;
let rate=(it,ro)=>`<div class="hrt">${stars(it.rating,ro)}<input class="hrate" type="number" min="0" max="5" step="0.1" inputmode="decimal" data-k="rating" aria-label="評分" value="${it.rating!=null?(+it.rating).toFixed(1):""}" placeholder="評分"${ro?` readonly title="${esc(t("bxAvgT"))}"`:""}></div>`;
{let d=null;const val=(el,e,fine)=>{const r=el.getBoundingClientRect(),v=Math.max(0,Math.min(5,(e.clientX-r.left)/r.width*5));return fine?Math.round(v*10)/10:Math.max(.5,Math.ceil(v*2)/2)};
 const put=(el,v,go)=>{el.querySelector(".on").style.clipPath=`inset(0 ${(100-v*20).toFixed(1)}% 0 0)`;el.setAttribute("aria-valuenow",v);const x=el.parentElement.querySelector(".hrate");x.value=v.toFixed(1);if(go){snapped=false;x.dispatchEvent(new Event("input",{bubbles:true}));x.dispatchEvent(new Event("change",{bubbles:true}))}};
 wkOn("pointerdown",e=>{const el=e.target.closest("[data-stars]");if(!el||e.button)return;d={el,x:e.clientX,id:e.pointerId,m:false};el.setPointerCapture(e.pointerId)});
 wkOn("pointermove",e=>{if(!d||e.pointerId!==d.id)return;if(!d.m&&Math.abs(e.clientX-d.x)<5)return;d.m=true;put(d.el,val(d.el,e,true))});
 wkOn("pointerup",e=>{if(!d||e.pointerId!==d.id)return;const c=d;d=null;put(c.el,val(c.el,e,c.m),true);if(!c.m&&!noMotion())c.el.animate([{transform:"scale(1)"},{transform:"scale(1.08)"},{transform:"none"}],{duration:320})});
 wkOn("pointercancel",()=>{d=null});
 wkOn("keydown",e=>{const el=e.target.closest("[data-stars]");if(!el||!/^Arrow(Left|Right|Up|Down)$/.test(e.key))return;e.preventDefault();e.stopPropagation();const v=+el.getAttribute("aria-valuenow")||0;put(el,Math.max(0,Math.min(5,Math.round((v+(/Right|Up/.test(e.key)?.1:-.1))*10)/10)),true)});
 wkOn("input",e=>{if(e.target.matches(".hrate")){const el=e.target.parentElement.querySelector(".stars"),v=Math.max(0,Math.min(5,+e.target.value||0));if(el)el.querySelector(".on").style.clipPath=`inset(0 ${(100-v*20).toFixed(1)}% 0 0)`}})}
const pbar=(a,b)=>`<span class="pgb"><i style="width:${b?Math.min(100,a/b*100).toFixed(1):0}%"></i></span>`;
function heroInner(it){const y=yOf(it.release),m=[it.kind,it.kind==="動畫"&&it.fmt!=="TVアニメ"&&it.fmt,y,it.region,isBox(it)?it.seasons.length+" 季":it.eps>1?it.eps+" 集":""].filter(Boolean),n=nextEp(it),go=it.ep>0&&it.eps>1&&it.ep<it.eps;
 return`<p class="hmeta">${m.map(tx).join(" · ")}${nxTag(it)}</p><div class="hact">${n!=null?`<button class="big" data-plus="${esc(it.id)}">${ico(epIco(it))}<span>${tx(n===""?"標示為已看":`看完${n}`)}</span></button>`:""}<button class="big sec" data-stm3>${it.status?stag(it.status,it.kind):tx(it.mix?"各季不同":"狀態")}${ico("updn")}</button></div>${go?`<div class="hpr">${pbar(it.ep,it.eps)}<span>${tx(`${it.ep} / ${it.eps} 集`)}</span></div>`:""}`};
const gh=(l,x="")=>`<h3 class="gh">${tx(l)}${x}</h3>`;
const frow=(it,k)=>{const p=P(k),miss=missing(it).includes(k)&&unfinished(it);
 if(OPTT.includes(p.t)){const mv=Array.isArray(it[k])&&it[k].length>1,v=Array.isArray(it[k])?it[k].join("、"):it[k];return`<button class="fr pr${mv?" mv":""}${miss?" wrow":""}" data-k="${k}" data-hk="${k}"><span>${tx(pn(k))}</span><span class="fv${miss?" wn":""}">${mv?it[k].map(x=>`<span class="fvt">${tx(x)}</span>`).join(""):tx(v||(miss?t("required"):"無"))}</span>${ico("updn")}</button>`+nxRow(it,k)}
 if(p.t==="date")return`<div class="pr fr dt" data-k="${k}"><span>${tx(pn(k))}</span><div class="pv" role="button" tabindex="0" data-px="${k}" aria-expanded="false">${pvInner(it,k)}</div>${ico("updn")}</div><div class="pxp" data-for="${k}"><div class="pxi"></div></div>`;
 return`<label class="pr fr" data-k="${k}"><span>${tx(pn(k))}</span><input class="pin fi" ${p.t==="number"?'type="number" min="0" inputmode="numeric"':""} data-k="${k}" value="${esc(it[k]??"")}" placeholder="${p.t==="number"?"—":"無"}"></label>`};
const cover=(cv,it)=>`<button class="hcv k-${colorOf("kind",it.kind)}" data-cvm aria-label="封面">${cv?`<img src="${esc(cv)}" alt="">`:`<span class="hcvv">${txo(it.orig||it.title||"")}</span><span class="hcva">${ico("photo")}</span>`}</button><input type="file" accept="image/*,.svg" data-cvfile hidden>`;
const pbtn=(l,ic,attr)=>`<button class="tb icb" ${attr} title="${esc(l)}" aria-label="${esc(l)}">${ico(ic)}</button>`;
/* 共用的版面：開頭、提醒、關聯、集數、短評、資訊、編號，順序和元件兩邊都一樣。
   o：cv 封面 · hero 開頭顯示的資料 · ask 提醒下面的列 · rel 關聯 · eps 集數 · skip 資訊裡不放的欄位 · no 編號 */
const wkTop=(l,m,r)=>`<div class="ptop"><div class="pl">${l}</div>${m}<div class="pgr">${r.map(b=>`<div class="pl">${b}</div>`).join("")}</div></div>`;
let wkBody=(it,o)=>`<div class="pwr"><div class="hero">${cover(o.cv,it)}<div class="hbd"><textarea class="ptitle" rows="1" data-k="title" placeholder="名稱" aria-label="名稱">${esc(it.title)}</textarea><input class="pin hor" data-k="orig"${isJa(it.orig||"")?' lang="ja"':""} value="${esc(it.orig||"")}" placeholder="原文名稱" aria-label="原文名稱">
  <div class="hinfo">${heroInner(o.hero||it)}</div>${rate(o.hero||it)}</div></div><div class="wslot">${warnLine(it)}</div>${o.ask||""}
 ${o.rel}${o.eps}${gh("短評")}<textarea class="note" data-k="note" placeholder="寫下你的想法" aria-label="短評">${esc(it.note||"")}</textarea>
 ${gh("資訊")}<div class="card">${ORDER.filter(k=>P(k)&&!["title","no","orig","rating","status"].includes(k)&&!(k==="fmt"&&noFmt(it))&&!(k==="credits"&&!it.credits)&&k!=="series"&&!(k==="ep"&&it.eps>0)&&!(k==="eps")&&!(o.skip||[]).includes(k)).map(k=>frow(it,k)).join("")}</div>${plPeek(it)}<p class="gf pno">${o.no||""}</p></div>`;
const wkFit=(r,cv,W)=>{r.style.setProperty("--cvbg",cv?`url("${cv}")`:"none");fit(r.querySelector(".ptitle"));refreshWarn(W)};
function renderPeek(){const it=find(peekId);if(!it){peekId=null;showPeek(false);return}const i=ORD.indexOf(it.id),cv=cvOf(it),y=peek._for===it.id?peek.scrollTop:0;peek._for=it.id;
 peek.innerHTML=wkTop(pbtn("關閉","close","data-pclose"),"",[pbtn("上一部","prev",`data-pnav="-1" ${i<=0?"disabled":""}`),pbtn("下一部","next",`data-pnav="1" ${i<0||i>=ORD.length-1?"disabled":""}`),pbtn("帶入資料","lk","data-plk"),pbtn("更多","more","data-pm2")])
  +wkBody(it,{cv,rel:rlHtml(it),eps:epPeek(it,peek._p1,peek._rwo),no:"編號 "+pad(it.no)});
 wkFit(peek,cv,WP);peek.scrollTop=y};
peek.addEventListener("click",e=>{if(peekId&&e.target.closest("[data-plk]"))bfOpen([peekId])});
peek.addEventListener("scroll",()=>peek.classList.toggle("scd",peek.scrollTop>12),{passive:true});
/* 集數：圓形日曆格，一季一列 */
const eph=(l,w,e,tools)=>`<div class="eph"><span>${tx(`已看 ${w} / ${e} 集`)}</span><button class="lk" data-epm aria-label="集數選項">${ico("more")}</button></div>`;
function s1Grid(it,p1){const e=s1E(it),w=s1W(it),l=s1Last(it);return`${eph("",w.size,e)}${p1?`<p class="gf in">選擇目前看到的集數</p>`:""}<div class="sedg${p1?" pick":""}">${Array.from({length:e},(_,k)=>{const x=k+1,on=w.has(x);return`<button class="sge${on?" on":""}${l===x&&w.size?" cur":""}" data-g1="${x}" aria-pressed="${on}" aria-label="第 ${x} 集">${x}</button>`}).join("")}</div>`};
const epsRow=v=>`<label class="fr"><span>總集數</span><input class="fi" type="number" min="0" inputmode="numeric" data-bxe value="${v||""}" placeholder="—"><span class="stp2"><button type="button" data-ep1="-1" aria-label="減少">${ico("minus")}</button><button type="button" data-ep1="1" aria-label="增加">${ico("plus")}</button></span></label>`;
function epPeek(it,p1){if(isBox(it))return`${gh("各季")}<div class="card"><button class="fr act" data-boxsp="${esc(it.id)}">拆開各季⋯</button></div><p class="gf">這部作品包含 ${it.seasons.length} 季。拆開後，每一季是獨立的作品，可以分別記錄集數、日期和評分。</p>`;const e=+it.eps||0;return it.kind==="電影"&&e<=1?"":`${gh("集數")}<div class="card pad">${epsRow(e)}${e>1?s1Grid(it,p1):""}</div>`}
plPeek=(base=>function(it){return base(it).replace('class="plk"','class="plk card mt"')})(plPeek);
wkOn("click",async(e,W)=>{const x=e.target,it=W.it();if(!it)return;
 const s=x.closest("[data-ep1]");if(s){e.preventDefault();const f=s.closest(".fr").querySelector(".fi");f.value=Math.max(0,(+f.value||0)+ +s.dataset.ep1);f.dispatchEvent(new Event("change",{bubbles:true}));return}
 const st=x.closest("[data-stm3]");if(st)return stMenu(st,W.its(),W);
 const em=x.closest("[data-epm]");if(em){const full=it.ep>=it.eps,a=await menu(em,[["cur",f1Ry(it)?"設定目前的站⋯":"設定目前集數⋯","","play"],["all",full?"全部標示為未看":"全部標示為已看","","sel"]],230);if(!a||W.it()!==it)return;
  if(a==="cur"){W.p1=true;return W.draw()}
  W.snap();const E=Array.from({length:full?0:it.eps},(_,k)=>k+1).filter(x=>epOk(it,x));s1Set(it,new Set(E));if(E.length)it.cur=[1,E.length];return W.done()}
 const cm=x.closest("[data-cvm]"),pm=x.closest("[data-pm2]");if(!cm&&!pm)return;const id=W.key(),has=W.has(),cvI=[["file","選擇圖片⋯","","cvin"],["find","尋找封面⋯","","cvs"],...(has?[["rm","移除封面","danger","cvdel"]]:[])];
 const a=await menu(cm||pm,cm?cvI:[["del","刪除作品","danger","trash"]],230);if(!a||W.key()!==id)return;const an=W.root().querySelector(cm?"[data-cvm]":"[data-pm2]");
 if(a==="file")W.root().querySelector("[data-cvfile]").click();if(a==="find")W===WP?cgPick([id]):cgOne1({k:"d",id,W,it:W.it(),now:id.cv});if(a==="rm")W.rm();if(a==="del")delItems([id])});

/* ---------- 日期：先選精確度，再選日期 ---------- */
function datePad(host,k,init,cb){const Y4=y=>/^\d{4}$/.test(String(y)),N=new Date();
 const parse=v=>{v=String(v||"").trim();if(!v)return{segs:[{Y:"",M:0,D:0}],raw:""};const segs=[];for(const p of v.split(/\s*[,、]\s*/).filter(Boolean)){const q=dparts(normDate(p));if(!q)return{segs:[{Y:"",M:0,D:0}],raw:v};segs.push({Y:q.y,M:q.m,D:q.d})}return{segs,raw:""}};
 let{segs,raw}=parse(init),a=0,ask1=null;const view=g=>{g.y=Y4(g.Y)?+g.Y:N.getFullYear();g.m=g.M||(Y4(g.Y)?1:N.getMonth()+1);g.p=!Y4(g.Y)||g.D?"d":g.M?"m":"y"};
 segs.forEach(g=>{view(g);if(Y4(g.Y))g.o={Y:g.Y,M:g.M,D:g.D}});
 const one=g=>Y4(g.Y)?g.Y+(g.M?"-"+p2(g.M)+(g.D?"-"+p2(g.D):""):""):"",say=g=>one(g)?(g.M?ddisp(one(g)):g.Y+"年"):"未設定",val=()=>segs.map(one).filter(Boolean).join(", ")||raw,emit=()=>{raw="";cb.change(val())};
 const early=(x,y)=>+x.Y!==+y.Y?+x.Y<+y.Y:x.M&&y.M?x.M!==y.M?x.M<y.M:!!(x.D&&y.D&&x.D<y.D):false;
 const finish=()=>{const i=segs.findIndex(g=>g.o&&!g.asked&&Y4(g.Y)&&early(g,g.o));if(i<0)return cb.done();ask1=i;segs[i].asked=true;a=i;draw()};
 const root=document.createElement("div");root.className="dp";host.innerHTML="";host.appendChild(root);
 const sel=(d,c,o)=>`<label class="dsel"><span>${c}</span>${ico("updn")}<select data-${d}>${o}</select></label>`;
 function draw(){const g=segs[a],ys=[];for(let y=Math.max(N.getFullYear()+6,g.y);y>=Math.min(1900,g.y);y--)ys.push(y);let b="";
  if(g.p==="d"){const f=new Date(g.y,g.m-1,1).getDay(),n=new Date(g.y,g.m,0).getDate(),is=Y4(g.Y)&&+g.Y===g.y&&g.M===g.m;b=`<div class="dpw">${[..."日一二三四五六"].map(w=>`<span>${w}</span>`).join("")}</div><div class="dpc">${"<i></i>".repeat(f)}${Array.from({length:n},(_,i)=>`<button class="${is&&g.D===i+1?"on":""}${g.y===N.getFullYear()&&g.m===N.getMonth()+1&&i+1===N.getDate()?" td":""}" data-dpd="${i+1}" aria-pressed="${is&&g.D===i+1}">${i+1}</button>`).join("")}</div>`}
  else if(g.p==="m")b=`<div class="dpm">${ABBR.map((l,i)=>`<button class="${+g.Y===g.y&&g.M===i+1?"on":""}" data-dpm="${i+1}">${l}</button>`).join("")}</div>`;
  else{const s=g.y-(g.y%12);b=`<div class="dpm">${Array.from({length:12},(_,i)=>`<button class="${+g.Y===s+i?"on":""}" data-dpyr="${s+i}">${s+i}</button>`).join("")}</div>`}
  root.innerHTML=`${segs.length>1?`<div class="seg dps">${segs.map((x,i)=>`<button class="pill${i===a?" on":""}" data-dps="${i}">${tx(say(x))}</button>`).join("")}</div>`:""}
  <div class="seg">${[["d","日"],["m","月"],["y","年"]].map(([p,l])=>`<button class="pill${g.p===p?" on":""}" data-dpp="${p}" aria-pressed="${g.p===p}">${l}</button>`).join("")}</div>
  <div class="dph">${sel("dyr",g.y+"年",ys.map(y=>`<option${y===g.y?" selected":""}>${y}</option>`).join(""))}${g.p==="d"?sel("dmo",g.m+"月",ABBR.map((l,i)=>`<option value="${i+1}"${i+1===g.m?" selected":""}>${l}</option>`).join("")):""}<span></span><button data-dpn="-1" aria-label="上一個">${ico("prev")}</button><button data-dpn="1" aria-label="下一個">${ico("next")}</button></div>${b}
  ${raw?`<p class="gf in">原始內容：${esc(raw)}</p>`:""}
  ${ask1!=null?`<div class="dpask"><p>${tx(`${say(segs[ask1])}比原本的${say(segs[ask1].o)}早。要加入為前一部分嗎？`)}</p><div><button class="lk" data-dpno>更改日期</button><button class="lk b" data-dpyes>加入前一部分</button></div></div>`:`<div class="dpf"><button class="lk" data-dpq="today">今天</button><button class="lk" data-dpq="clr">清除</button><button class="lk" data-dpsplit>${segs.length>1?"加入部分":"分段記錄"}</button>${segs.length>1?`<button class="lk" data-dpx>移除部分</button>`:""}<button class="lk b" data-dpok>完成</button></div>`}`}
 root.addEventListener("click",e=>{const x=e.target.closest("button");if(!x)return;e.stopPropagation();const g=segs[a],d=x.dataset;
  if(d.dpp){g.p=d.dpp;if(Y4(g.Y)){const o=one(g);if(g.p!=="d")g.D=0;if(g.p==="y")g.M=0;if(o!==one(g))emit()}}
  else if(d.dpn){const s=+d.dpn;if(g.p==="d"){g.m+=s;if(g.m<1){g.m=12;g.y--}if(g.m>12){g.m=1;g.y++}}else g.y+=g.p==="m"?s:s*12}
  else if(d.dpd){g.Y=String(g.y);g.M=g.m;g.D=+d.dpd;emit()}else if(d.dpm){g.Y=String(g.y);g.m=g.M=+d.dpm;g.D=0;emit()}else if(d.dpyr){g.y=+d.dpyr;g.Y=d.dpyr;g.M=g.D=0;emit()}
  else if(d.dpq==="today"){Object.assign(g,{Y:String(N.getFullYear()),M:N.getMonth()+1,D:N.getDate()});view(g);emit()}else if(d.dpq==="clr"){segs=[{Y:"",M:0,D:0}];view(segs[0]);a=0;emit()}
  else if(d.dpsplit!=null){const l=segs[segs.length-1],n={Y:"",M:0,D:0};view(n);if(Y4(l.Y)){n.y=+l.Y;n.m=l.M||1}segs.push(n);a=segs.length-1}else if(d.dps)a=+d.dps;else if(d.dpx!=null){segs.splice(a,1);a=Math.max(0,a-1);emit()}
  else if(d.dpyes!=null){const q=segs[ask1],n={...q.o,o:q.o};view(n);segs.splice(ask1+1,0,n);delete q.o;ask1=null;emit();return cb.done()}else if(d.dpno!=null){ask1=null;return cb.done()}else if(d.dpok!=null)return finish();draw()});
 root.addEventListener("change",e=>{e.stopPropagation();const g=segs[a],x=e.target;if(x.dataset.dyr!=null)g.y=+x.value;if(x.dataset.dmo!=null)g.m=+x.value;draw()});
 draw()};
openDateEd=(base=>function(an,it,k){base(an,it,k);const p=POPS[POPS.length-1];if(p)p.style.width="316px",place(p,an.getBoundingClientRect(),false,an)})(openDateEd);


/* ---------- 鍵盤 ---------- */
document.addEventListener("keydown",e=>{const m=e.metaKey||e.ctrlKey,ty=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName),busy=peekId||POPS.length||document.querySelector(".modal.open")||STATS!=null;
 if(m&&!e.shiftKey&&!e.altKey){const k=e.key.toLowerCase();if(k==="f"&&!document.querySelector(".modal.open")&&!peekId){e.preventDefault();$("#bq").click();qi.select();return}if(k===","&&!busy){e.preventDefault();return openMainMenu()}
  if(k==="a"&&!ty&&!busy&&(SELM||V().id==="db")){e.preventDefault();pgIds().forEach(i=>SEL.add(i));return renderBulk()}return}
 if(ty||busy||e.altKey)return;const c=document.activeElement&&document.activeElement.closest&&document.activeElement.closest("#out .ac,#out .lr"),one=SEL.size===1?[...SEL][0]:null,db=V().id==="db"&&!compact();
 if((e.key==="Backspace"||e.key==="Delete")&&(SEL.size||c)){e.preventDefault();return delItems(SEL.size?[...SEL]:[c.dataset.id])}
 if(db&&one&&(e.key==="Enter"||e.key===" ")){e.preventDefault();return openPeek(one)}
 if(db&&(e.key==="ArrowDown"||e.key==="ArrowUp")&&ORD.length){e.preventDefault();const i=one?ORD.indexOf(one)+(e.key==="ArrowDown"?1:-1):0,id=ORD[Math.max(0,Math.min(ORD.length-1,i))];SEL.clear();SEL.add(id);SELA=id;renderBulk();const r=out.querySelector(`.tw tr[data-id="${CSS.escape(id)}"]`);if(r){r.style.scrollMargin="140px 0 90px";r.scrollIntoView({block:"nearest"})}return}
 if(c&&/^Arrow/.test(e.key)){const L=[...out.querySelectorAll(".ac,.lr")],i=L.indexOf(c),cols=c.classList.contains("ac")?getComputedStyle(c.parentElement).gridTemplateColumns.split(" ").length:1,n=L[i+({ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[e.key])];if(n){e.preventDefault();n.focus({preventScroll:true});n.scrollIntoView({block:"center",behavior:noMotion()?"auto":"smooth"})}}});
out.addEventListener("keydown",e=>{const c=e.target.closest(".lr");if(c&&e.target===c&&(e.key==="Enter"||e.key===" ")){e.preventDefault();SELM?selTog(c.dataset.id):openPeek(c.dataset.id)}});
{let was=compact();addEventListener("resize",()=>{const c=compact();if(c!==was){was=c;render()}})}
/* ---------- 用語：照 Apple 繁體中文的說法 ----------
   只換畫面上的字；欄位、狀態和類別的值不動 */


const boxAll=()=>D.items.filter(isBox);
async function splitBox(ids){const its=ids.map(find).filter(isBox);if(!its.length)return;const n=its.reduce((a,i)=>a+i.seasons.length,0);
 if(!await ask(its.length>1?`要拆開 ${its.length} 部作品的各季嗎？`:`要拆開「${nm(its[0])}」嗎？`,`每一季會成為獨立的作品，共 ${n} 部。集數、日期、評分、短評和封面會移到對應的一季。`,"拆開"))return;
 snap();const S=P("series"),stamp=Date.now().toString(36),cv=[];let no=Math.max(0,...D.items.map(i=>+i.no||0));
 for(const it of its){const nm0=it.title||t("untitled"),own=srName(nm0),series=(it.series||[]).length?it.series:[own];if(!S.o.some(o=>o[0]===series[0]))S.o.push([own,"work"]);
  const out=boxParts(it).map((p,i)=>{const c=jc(it);for(const x of["seasons","sinfo","sdates","sratings","wx","cur","bxcv","ravg","demo","_d0"])delete c[x];
   return Object.assign(c,p,{id:"n"+stamp+Math.random().toString(36).slice(2,7),no:i?++no:it.no,title:`${nm0} S${i+1}`,series:[...series],platforms:[...(it.platforms||[])]})});
  D.items.splice(D.items.indexOf(it),1,...out);cv.push([it.id,series.includes(own)?own:series.find(x=>rtype(x)!=="person"),out.map(c=>c.id)]);
  for(const k of Object.keys(D.nfmap||{}))if(D.nfmap[k]===it.id)D.nfmap[k]=(out[+(String(k.split("｜")[1]||"").match(/\d+/)||[1])[0]-1]||out[0]).id}
 SEL.clear();if(peekId)closePeek();save();render();toast(`${its.length} 部作品已拆成 ${n} 部`,true);
 /* 封面是複製過去的，原本的留著，還原時才會在。整部的封面和各季都不一樣時，也留給關聯 */
 for(const[id,own,l]of cv){const s=i=>id+"#s"+(i+1),main=CV.get(id);
  if(main&&own&&!CV.get("ip:"+own)&&l.every((_,i)=>CV.get(s(i)))){const p=await cvPrint(main);let same=false;for(let i=0;i<l.length&&!same;i++)same=cvFar(p,await cvPrint(CV.get(s(i))))<8;if(!same)await cvCopy(id,"ip:"+own)}
  for(let i=0;i<l.length;i++){const from=CV.get(s(i))?s(i):main?id:null;if(from)await cvCopy(from,l[i])}}
 render()}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-boxsp]");if(!b)return;setm.classList.remove("open");splitBox(b.dataset.boxsp?[b.dataset.boxsp]:boxAll().map(i=>i.id))});


/* 一次加入好幾季的影集：第一季的編號對到各季的編號 */
const QGRP=new Map();
/* 在搜尋結果改狀態：已完成、未開始和放棄套用到每一季，其他只改第一季 */
qaSetSt=(base=>function(id,st){const g=(QGRP.get(id)||[]).filter(find);if(g.length<2||!["已完成","未開始","放棄"].includes(st))return base(id,st);const h=HIST.length;for(const i of g)base(i,st);if(HIST.length>h+1)HIST.length=h+1})(qaSetSt);

/* ---------- 系列首頁：上面是疊起來的封面和進度，下面是這個系列的封面牆 ---------- */
/* 接著看哪一部：正在看的（最近開始的優先），沒有就依序找還沒看的；人物只算正在看的 */
function serNext(m,pe){const now=m.filter(i=>i.status==="進行中"&&nextEp(i)!=null).sort((a,b)=>tkey(b.start)-tkey(a.start));if(now.length||pe)return now[0]||null;
 const d=new Date(),lim=d.getFullYear()*100+d.getMonth()+1,c=m.filter(i=>(i.status==="未開始"||i.status==="暫停")&&nextEp(i)!=null&&(!i.release||tkey(i.release)<=lim));return c.find(i=>(i.pos||"本番")==="本番")||c[0]||null}
/* 疊封面：第一張是正在看的那部，其餘依上映順序露出邊緣 */
const SERONE=true;/* 只放一張系列代表封面 */
function serOne(name,m,act){const f=serNext(m)||m[0],sc=stuC(name),u=CV.get("ip:"+name)||!sc&&f&&cvOf(f),w=act?`button data-ipcv aria-label="${esc(name)}的${rtype(name)==="person"?"照片":"封面"}"`:"span";return`<span class="sst${rtype(name)==="person"?" face":""}${sc}"><${w} class="ssc${u||sc?"":" k-"+colorOf("kind",f&&f.kind)}" style="--i:0">${u?`<img src="${esc(u)}" alt="">`:`<em><span>${sc?RI.stu:tx(name)}</span></em>`}</${act?"button":"span"}></span>`}
function serStack(m,front,max,act){const a=[...new Set([front,...m])].filter(i=>i&&cvOf(i)).slice(0,max);if(!a.length){const i=front||m[0];return i?`<span class="sst"><span class="ssc k-${colorOf("kind",i.kind)}" style="--i:0"><em><span>${tx(nm(i))}</span></em></span></span>`:""}
 return`<span class="sst" style="--n:${a.length}">${a.map((i,k)=>`<${act?`button data-ipop="${esc(i.id)}" aria-label="${esc(nm(i))}"`:"span"} class="ssc" style="--i:${k};z-index:${9-k}"><img src="${esc(cvOf(i))}" alt=""${act?"":' loading="lazy"'}></${act?"button":"span"}>`).join("")}</span>`}
let serShort=(it,n)=>{const s=nm(it),k=(rtype(n)!=="person"||f1Key(n))&&s.match(/ (S\d+)$/);return k?k[1]: s.startsWith(n)?s.slice(n.length).trim():s};
function serHero(name,m){const pe=rtype(name)==="person",s=ipStat(m),nx=serNext(m,pe),ep=nx&&nextEp(nx),note=ipNote(name),ys=m.map(i=>+yOf(i.release)).filter(Boolean),y0=Math.min(...ys),y1=Math.max(...ys),front=nx||m[0],bg=SERONE&&CV.get("ip:"+name)||[front,...m].map(i=>i&&cvOf(i)).find(Boolean);
 const done=m.reduce((a,i)=>a+(i.status==="已完成"?1:i.eps>0?Math.min(1,(i.ep||0)/i.eps):0),0),kinds=[...new Set(m.map(i=>i.kind).filter(Boolean))].slice(0,3).join("、"),sh=nx?serShort(nx,name):"",lab=nx?ep?`看完${/^[A-Z0-9]/i.test(sh)?" ":""}${[sh,ep].filter(Boolean).join(" ")}`:sh||nm(nx):"";
 return`<section class="shr"${bg?` style="--cvbg:url(&quot;${esc(bg)}&quot;)"`:""}>${SERONE?serOne(name,m,true):serStack(m,front,5,true)}<div class="shb"><h1>${tx(name)}</h1><p class="hmeta">${[pe?roName(name):"",kinds,ys.length?y0===y1?String(y0):`${y0}–${y1}`:"",`${m.length} 部`].filter(Boolean).map(tx).join(" · ")}</p>${note?`<p class="shn">${tx(note)}</p>`:""}
 <div class="hact">${nx?`<button class="big" ${ep?`data-plus="${esc(nx.id)}" title="${esc(epAct(ep))}"`:`data-ipop="${esc(nx.id)}"`}>${ico(ep?"plus":ep===""?"check":"out")}<span>${tx(lab)}</span></button>`:""}<button class="big sec sed" data-ipedit2>${ico("edit")}<span>編輯</span></button></div>
 <div class="hpr">${pbar(done,m.length)}<span>${tx(`已看完 ${s.d} / ${m.length} 部`)}</span></div>${s.av?`<p class="shs">${ico("v_rb_f")}<b>${s.av}</b><span>平均評分</span></p>`:""}${scHtml(name,m)}</div></section>`}
/* 分區：先看劇情定位，再看形式（TVアニメ、劇場版、影集、電影…）。只有一種時不分 */
const serForm=i=>i.kind==="動畫"?i.fmt||"動畫":i.kind||"其他";
function serWall(name,m){const card=a=>`<div class="agd">${a.map(i=>{ORD.push(i.id);return acard(i)}).join("")}</div>`,pe=rtype(name)==="person",g=new Map(),pos=i=>pe?"":i.pos||"本番",
  ord=(k,v)=>{const n=P(k).o.findIndex(o=>o[0]===v);return n<0?99:n},rank=i=>ord("pos",pos(i))*1e4+(i.kind==="動畫"?ord("fmt",i.fmt):100+ord("kind",i.kind));
 for(const i of[...m].map((x,k)=>[x,k]).sort((a,b)=>rank(a[0])-rank(b[0])||a[1]-b[1]).map(x=>x[0])){const k=pos(i)+"|"+serForm(i);if(!g.has(k))g.set(k,[]);g.get(k).push(i)}
 const l=[...g],np=new Set(l.map(x=>x[0].split("|")[0])).size;if(l.length<2)return card(m);
 return l.map(([k,a])=>{const[p,f]=k.split("|");return`<h2 class="sh2">${tx(f)}${np>1?`<small>${tx(p)}</small>`:""}</h2>${card(a)}`}).join("")}
vSeries=(base=>function(v,arr){if(!(IPV&&!Q))return base(v,arr);const m=ipOf(IPV);return m.length?`<div class="ipd">${serHero(IPV,m)}${serWall(IPV,m)}</div>`:base(v,arr)})(vSeries);
render=(base=>function(){base.apply(this,arguments);document.body.classList.toggle("serp",!!out.querySelector(".shr")&&STATS==null&&V().id==="ip")})(render);
out.addEventListener("click",e=>{if(e.target.closest("[data-ipedit2]"))return openIP(IPV);const b=e.target.closest("[data-ipop]");if(b){e.stopPropagation();openPeek(b.dataset.ipop)}});
/* 窄畫面沒有側邊欄，logo 放在工具列左邊 */
{const h=document.createElement("button");h.id="home2";h.setAttribute("aria-label","存檔點 Checkpoint");h.innerHTML=$("#home").innerHTML;h.querySelector("svg").setAttribute("viewBox","0 0 134 123.38");h.onclick=()=>$("#home").click();$("#bback").after(h)}

/* ---------- 系列代表封面：整個系列一張，儘量不和各季的封面重複（存在 "ip:系列名稱"） ---------- */
const ipK=n=>"ip:"+n,ipTry={get(){try{return JSON.parse(localStorage.getItem("kanei-ipcv"))||{}}catch(e){return{}}},set(n,k){const o=this.get();o[n]=[Date.now(),k,3];try{localStorage.setItem("kanei-ipcv",JSON.stringify(o))}catch(e){}}};
const cvFar=(a,b)=>a&&b?a.reduce((s,v,i)=>s+Math.abs(v-b[i]),0)/a.length:255;
async function ipPut(n,b){try{if(idb)idb.transaction("c","readwrite").objectStore("c").put(b,ipK(n))}catch(e){}const o=CV.get(ipK(n));if(o&&o.startsWith("blob:"))URL.revokeObjectURL(o);CV.set(ipK(n),typeof b==="string"?b:URL.createObjectURL(b))}
/* 拆開以前整部作品的封面還在：靠各季的封面認出是哪個系列的 */
async function ipOld(prints){const ids=new Set(D.items.map(i=>i.id));for(const k of [...CV.keys()]){if(k.includes("#")||k.startsWith("ip:")||ids.has(k))continue;
  let hit=false;for(let s=1;s<=30&&!hit;s++){const u=CV.get(k+"#s"+s);if(!u){if(s>12)break;continue}const p=await cvPrint(u);hit=!!p&&prints.some(q=>cvFar(p,q)<2)}
  if(!hit)continue;const p=await cvPrint(CV.get(k));if(p)return{k,ok:prints.every(q=>cvFar(p,q)>=8)}}return null}
/* 系列優先用去背的標誌（Ming，2026-12-25）。只收名稱就是這個系列的，不拿某一季或某一部的標誌來代表整個系列。
   TMDB 的標誌（影集；電影系列裡和系列同名的那一部）→ Wikidata 的標誌 → 維基百科條目的 SVG。sure：來源就說是標誌；其他的要看過圖才知道 */
const IPW=["P57","P58","P161","P449","P50","P170","P364","P1476"];
async function ipLogos(name,m,tv,film){const out=[],add=(src,lab,sure)=>{if(src&&!out.some(o=>o.src===src))out.push({src,lab:sure?lab+" · 標誌":lab,sure})},go=async f=>{try{await f()}catch(e){}};
 const bs=x=>cvBase(String(x||"").split(" / ")[0]).replace(/\s+S\d+$/i,"").trim(),me=bs(name),al=[me];for(const i of m)if(cvNorm(bs(i.title))===cvNorm(me))for(const x of String(i.orig||"").split(" / ")){const o=bs(x);if(o&&!al.some(a=>cvNorm(a)===cvNorm(o)))al.push(o)}
 const is=(...a)=>a.filter(Boolean).some(x=>al.some(n=>cvDice(x,n)>=.85)),an=m.some(i=>i.kind==="動畫"),fit=l=>{const c=(l||[]).filter(y=>is(y.name,y.original_name));return c.find(y=>!y.genre_ids||y.genre_ids.includes(16)===an)||c[0]};
 if(tmKey())await go(async()=>{const pick=async(p,h)=>{for(const u of await tmLogos(p+"/images",h))add(u,"TMDB",true)};
  for(const q of al){if(tv){const h=fit((await tm("/search/tv",{query:q})||{}).results);if(h){await pick(`/tv/${h.id}`,h);break}}
   if(film){const h=((await tm("/search/collection",{query:q})||{}).results||[]).find(y=>is(String(y.name||"").replace(IPCOL,""),String(y.original_name||"").replace(IPCOL,"")));if(h){const x=((await tm(`/collection/${h.id}`)||{}).parts||[]).find(y=>is(y.title,y.original_title));if(x)await pick(`/movie/${x.id}`,x);break}}}});
 const ids=[],pi=[];for(const n of al)for(const h of /[^\x00-\x7f]/.test(n)?["ja.wikipedia.org","zh.wikipedia.org"]:["en.wikipedia.org"])await go(async()=>{const r=await wikiQ(h,{action:"query",titles:n,prop:"pageprops|pageimages",piprop:"original|thumbnail",pithumbsize:"960",pilicense:"any",redirects:"1",...(h[0]==="z"?{converttitles:"1"}:{})});
  for(const p of(r&&r.query&&r.query.pages)||[]){const x=p.pageprops;if(!x||!x.wikibase_item||"disambiguation"in x)continue;if(!ids.includes(x.wikibase_item))ids.push(x.wikibase_item);const o=p.original&&p.original.source;if(o&&/\.svg$/i.test(o)&&p.thumbnail)SVGP.set(o,p.thumbnail.source);if(o)pi.push([x.wikibase_item,/\.svg$/i.test(o)?o:/\.png$/i.test(o)?o:null,/\.svg$/i.test(o)])}});
 /* 同名的公司、地方不算：要有導演、作者、播出頻道這類作品才有的資料 */
 await go(async()=>{const es=await wdGet(ids),ok=new Set();for(const e of es){if(!IPW.some(p=>wdC(e,p).length)){/* 運動賽事（例如 Formula 1）：只收 Wikidata 登記的標誌，並排在最前面 */if(wdC(e,"P641").length)for(const f of wdC(e,"P154").slice(0,1))await go(async()=>{const u=await wdFile(f,true);if(u&&!out.some(o=>o.src===u))out.unshift({src:u,lab:t("cvWiki")+" · 標誌",sure:true})});continue}ok.add(e.id);for(const f of wdC(e,"P154").slice(0,3))await go(async()=>add(await wdFile(f,true),t("cvWiki"),true))}for(const[id,u,svg]of pi)if(ok.has(id))add(u,t("cvWiki"),svg)});
 return out}
const IPCOL=/\s*(collection|[（(]?系列[）)]?|シリーズ)\s*$/i;
/* 可以代表整個系列的圖：去背標誌、TMDB、TVmaze 的整部海報、維基百科的系列條目；簡體海報排最後 */
async function ipCands(name,m,hit){let lgs=[];const out=[],bad=new Set(),add=(src,lab)=>{if(src&&(!/\.svg$/i.test(src)||lgs.some(o=>o.src===src))&&!out.some(o=>o.src===src))out.push({src,lab})};let err=0;const go=async f=>{try{await f()}catch(e){err++}};
 const main=m.filter(i=>(i.pos||"本番")==="本番"),tv=main.find(i=>!cvIsFilm(i)&&i.fmt!=="劇場版"),r=tv||main[0]||m[0],bs=x=>cvBase(String(x||"").split(" / ")[0]).replace(/\s+S\d+$/i,"").trim(),names=[...new Set([bs(r.orig),bs(name),bs(r.title)].filter(Boolean))];
 const like=(...a)=>a.filter(Boolean).some(x=>names.some(n=>cvDice(x,n)>=.6)),it={id:ipK(name),title:names[names.length-1],orig:names[0],kind:r.kind,fmt:r.fmt,release:r.release};
 /* 確定是標誌的排在最前面；不確定的給 ipAuto 看過再說 */
 lgs=await ipLogos(name,m,!!tv,m.some(i=>cvIsFilm(i)||i.fmt==="劇場版"));/* hit：自動帶入時標誌可用就到此為止，不必再找海報 */if(hit&&await hit(lgs))return null;for(const o of lgs)if(o.sure)add(o.src,o.lab);
 if(tmKey())await go(async()=>{for(const q of names){if(tv){const x=await tm("/search/tv",{query:q}),h=((x&&x.results)||[]).find(y=>like(y.name,y.original_name));if(h){for(const u of await tmPosters(`/tv/${h.id}/images`,h))add(u,"TMDB");break}}
   else{const x=await tm("/search/collection",{query:q}),h=((x&&x.results)||[]).find(y=>like(String(y.name||"").replace(/\s*(collection|（?系列）?|シリーズ)\s*$/i,""),y.original_name));if(h){for(const u of await tmPosters(`/collection/${h.id}/images`,h))add(u,"TMDB");if(!out.some(o=>o.lab==="TMDB"))add(tmImg(h.poster_path),"TMDB");break}}}});
 if(tv)await go(async()=>{const x=await tvSeasons(it);if(!x)return;for(const s of x.ss)if(s.image){bad.add(s.image.original);bad.add(s.image.medium)}const u=x.sh.image&&(x.sh.image.original||x.sh.image.medium);add(u,"TVmaze");
  for(const g of (await cvJSON(`https://api.tvmaze.com/shows/${x.sh.id}/images`)||[]).filter(g=>g.type==="poster").slice(0,8))add(g.resolutions&&g.resolutions.original&&g.resolutions.original.url,"TVmaze")});
 let en=[];await go(async()=>{const w=await cvWiki(it);en=w.names;add(w.img,t("cvWiki"))});
 await go(async()=>{for(const q of [...new Set([...en,...names])].slice(0,2)){const x=await wikiQ("en.wikipedia.org",{action:"query",generator:"search",gsrsearch:q+(tv?" series":" film series franchise"),gsrlimit:"6",gsrnamespace:"0",prop:"pageimages",piprop:"original",pilicense:"any"});
   for(const pg of ((x&&x.query&&x.query.pages)||[]).sort((a,b)=>(a.index||0)-(b.index||0)))if(pg.original&&cvDice(cvParen(pg.title),q)>=.8&&!/season|\(\d{4} film\)|\(film\)/i.test(pg.title))add(pg.original.source,t("cvWiki"))}});
 for(const o of lgs)add(o.src,o.lab);
 return{lgs,c:out.sort((a,b)=>TMCN.has(a.src)-TMCN.has(b.src)||bad.has(a.src)-bad.has(b.src)),bad,err}}
async function ipBlob(u){try{const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),20000),r=await fetch(u,{signal:ac.signal});clearTimeout(tm);if(r.ok)return await shrink(await r.blob())}catch(e){}return SVGP.has(u)?ipBlob(SVGP.get(u)):null}
/* 先找去背的標誌；沒有才一張一張比，挑和各季都不像的；只剩很像的就不放，畫面會用正在看的那一季 */
async function ipAuto(name){const m=ipOf(name);if(!m.length||CV.get(ipK(name)))return false;const prints=[];for(const i of m){const u=cvOf(i),p=u&&await cvPrint(u);if(p)prints.push(p)}
 let got=false;const r=await ipCands(name,m,async lgs=>{for(const o of lgs.slice(0,8)){const b=await ipBlob(o.src);if(CV.get(ipK(name))||!ipOf(name).length)return true;/* shrink 只有真的去背才會存成 PNG */if(b&&(b.type==="image/png"||/svg/.test(b.type)&&await svgSee(b))){await ipPut(name,b);return got=true}}return false});if(!r)return got;const{c,bad,err,lgs}=r;
 const old=await ipOld(prints);if(old&&old.ok){await cvCopy(old.k,ipK(name));if(CV.get(ipK(name)))return true}
 const own=new Set(m.map(cvOf)),lgo=new Set(lgs.map(o=>o.src));let best=null,far=0,blind=null;
 for(const o of c.slice(0,14)){if(own.has(o.src)||bad.has(o.src)||lgo.has(o.src))continue;const b=await ipBlob(o.src);if(!b){blind=blind||o.src;continue}
  const u=URL.createObjectURL(b),p=await cvPrint(u);URL.revokeObjectURL(u);const d=prints.length?Math.min(...prints.map(q=>cvFar(p,q))):255;if(d>far){far=d;best=b}if(d>=22)break}
 if(CV.get(ipK(name))||!ipOf(name).length)return false;const pick=far>=8?best:blind;if(pick){await ipPut(name,pick);return true}if(old){await cvCopy(old.k,ipK(name));return true}if(!err)ipTry.set(name,m.length);return false}
const ipQ=[],ipSeen=new Set();let ipBusy=false;
async function ipRun(){if(ipBusy)return;ipBusy=true;while(ipQ.length){const v=!((V().id!=="ip"||STATS!=null)&&STATS!=="graph"&&STATS!=="all"&&!(STATS>0));if(!v&&!(f1Man(ipQ[0])&&f1See())){for(const n of ipQ)ipSeen.delete(n);ipQ.length=0;break}const n=ipQ.shift(),b0=cvLim,m=f1Man(n);let ok=false;try{ok=await(m||rtype(n)==="person"?faceAuto(n):ipAuto(n))}catch(e){}if(ok)v?render():f1Re();/* 網站說太頻繁時停久一點，這次沒找到的不記成找過 */if(!ok&&cvLim>b0){ipSeen.delete(n);await sleep(6e4)}else await sleep(m?1200:600)}ipBusy=false}
function ipWant(names,first){const tr=ipTry.get();for(const n of names){if(CV.get(ipK(n)))continue;const h=f1Man(n),pe=h||rtype(n)==="person";const k=ipOf(n).length||+h,x=tr[n];if(k<(pe?1:2)||x&&x[1]===k&&(!pe||x[2]===3)&&Date.now()-x[0]<12096e5)continue;
  const i=ipQ.indexOf(n);if(first&&i>0)ipQ.unshift(...ipQ.splice(i,1));if(ipSeen.has(n))continue;ipSeen.add(n);first||pe?ipQ.unshift(n):ipQ.push(n)}if(ipQ.length)ipRun()}
if(SERONE)render=(base=>function(){base.apply(this,arguments);if(V().id==="ip"&&STATS==null&&!Q&&idb&&CV.size)IPV?ipWant([IPV],true):ipWant([...out.querySelectorAll("[data-ipv]")].map(b=>b.dataset.ipv))})(render);
/* 點代表封面：自己選、從網路找、移除；也可以把圖片拖上去 */
const ipFile=async(n,f)=>{const b=await(stuC(n)?stuBlob:shrink)(f);if(!b)return toast(t("coverFail"));await ipPut(n,b);render();toast(t("coverSaved"))};
out.addEventListener("click",async e=>{const x=e.target.closest("[data-ipcv]");if(!x||SELM)return;const n=IPV,w=rtype(n)==="person"?"照片":"封面",a=await menu(x,[["file","選擇圖片⋯","","cvin"],["find",`尋找${w}⋯`,"","cvs"],...(CV.get(ipK(n))?[["rm",`移除${w}`,"danger","cvdel"]]:[])],230);if(!a||IPV!==n)return;
 if(a==="file"){const i=document.createElement("input");i.type="file";i.accept="image/*,.svg";i.onchange=()=>{if(i.files[0])ipFile(n,i.files[0])};i.click()}
 if(a==="find")cgOne1({k:"s",id:n});if(a==="rm"){snap([ipK(n)]);toast(`已移除${w}`,true);ipTry.set(n,ipOf(n).length);ipSeen.add(n);render()}});
out.addEventListener("dragover",e=>{if(e.target.closest("[data-ipcv]")&&[...e.dataTransfer.types].includes("Files"))e.preventDefault()});
out.addEventListener("drop",e=>{const f=e.target.closest("[data-ipcv]")&&imgOf(e.dataTransfer);if(f){e.preventDefault();e.stopPropagation();ipFile(IPV,f)}});
ipRename=(base=>function(nn){const o=IPN,r=base(nn);if(r&&IPN!==o&&CV.get(ipK(o)))cvCopy(ipK(o),ipK(IPN)).then(()=>render());return r})(ipRename);
/* ---------- 人物的樣子：真人用照片，公司用標誌，角色用飾演者的照片（和系列代表封面存在一起） ---------- */
const WD="https://www.wikidata.org/w/api.php?",wdC=(e,p)=>((e.claims||{})[p]||[]).filter(c=>c.rank!=="deprecated").sort((a,b)=>(b.rank==="preferred")-(a.rank==="preferred")).map(c=>c.mainsnak&&c.mainsnak.datavalue&&c.mainsnak.datavalue.value).filter(Boolean),wdI=(e,p)=>wdC(e,p).map(v=>v.id).filter(Boolean);
async function wdGet(ids){const r=ids.length?await cvJSON(WD+new URLSearchParams({action:"wbgetentities",ids:ids.slice(0,10).join("|"),props:"claims|labels|aliases|descriptions",languages:"en|ja|zh|zh-hant|zh-tw",format:"json",origin:"*"})):null;return ids.map(i=>r&&r.entities&&r.entities[i]).filter(e=>e&&e.claims)}
/* logo：是 SVG 就拿原檔 */
async function wdFile(f,logo){const r=await wikiQ("commons.wikimedia.org",{action:"query",titles:"File:"+f,prop:"imageinfo",iiprop:"url|mime|size",iiurlwidth:"960"}),i=r&&r.query&&r.query.pages&&r.query.pages[0]&&(r.query.pages[0].imageinfo||[])[0];if(i&&logo&&/svg/.test(i.mime||"")&&i.size<=SVG_MAX){if(i.thumburl)SVGP.set(i.url,i.thumburl);return i.url}return i?i.thumburl||i.url:null}
/* 點 logo 收合側欄：剩一排圖示，內容跟著變寬。窄畫面沒有側欄，點 logo 還是回資料庫 */
const RAIL=document.documentElement,railOn=()=>RAIL.classList.contains("rail"),railLab=()=>{const h=$("#home"),l=railOn()?"展開側欄":"收合側欄";h.setAttribute("aria-label",l);h.setAttribute("aria-expanded",String(!railOn()));delete h.dataset.tip;h.title=l};
{if(UI.rail)RAIL.classList.add("rail");railLab();let tm=0;
 $("#home").addEventListener("click",e=>{if(compact())return;e.stopImmediatePropagation();hideTip();UI.rail=!railOn();uiSave();clearTimeout(tm);
  const done=()=>{RAIL.classList.remove("railing");if(out.classList.contains("sx"))render();tabInd()};
  if(noMotion()){RAIL.classList.toggle("rail",UI.rail);railLab();return done()}
  RAIL.classList.add("railing");void RAIL.offsetWidth;RAIL.classList.toggle("rail",UI.rail);railLab();tm=setTimeout(done,340)},true);
 new ResizeObserver(()=>{if(!compact()){TI.jump=true;tabInd()}}).observe($("#tabs"));
 /* 只剩圖示時，游標停著會顯示名稱 */
 addEventListener("mouseover",e=>{const b=e.target.closest&&e.target.closest("#tabs .tab,#sts .sb,#figs .figb,#bset,#bhelp");if(!b)return;if(railOn()&&!compact()){if(!b.dataset.tip){const c=b.cloneNode(true);c.querySelectorAll("b,svg").forEach(x=>x.remove());b.dataset.tip=c.textContent.trim();b.dataset.rl=1}}else if(b.dataset.rl){delete b.dataset.tip;delete b.dataset.rl}},true)}
/* ---------- 封面來源：TMDB 優先（要有金鑰），再來是 AniList、TVmaze、維基百科 ---------- */
/* TMDB 的海報：片名是原文的優先，再來是英文、沒有文字的、其他語言。簡體中文記在 TMCN，別的來源都找不到才用。
   只標「中文」沒標地區的，台灣和香港的作品當作繁體，其他當作簡體 */
const TMCN=new Set(),tmTW=l=>(l||[]).some(c=>c==="TW"||c==="HK"||c==="MO");
const tmRank=(p,o,tw)=>{const l=p.iso_639_1,r=p.iso_3166_1,zh=o==="zh"||o==="cn";if(l==="zh"||l==="cn"){if(tmTW([r])||l==="cn"&&!r)return zh?0:5;return!r&&tw?zh?1:6:9}return l&&l===o?0:l==="en"?2:l?4:3};
async function tmPosters(path,h){const o=h.lang||h.original_language||"";let tw=tmTW(h.ct||h.origin_country);
 if((o==="zh"||o==="cn")&&!tw&&/^\/movie/.test(path)){const d=await tm(`/movie/${h.id}`);tw=h.ct=(d&&(d.origin_country||[]).concat((d.production_countries||[]).map(c=>c.iso_3166_1)))||[],tw=tmTW(tw)}
 const r=await tm(path,{include_image_language:[...new Set([o,"ja","en","ko","zh","null"].filter(Boolean))].join(",")});
 return((r&&r.posters)||[]).map((p,i)=>[p,tmRank(p,o,tw),i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).slice(0,8).map(x=>{const u=tmImg(x[0].file_path);if(x[1]===9)TMCN.add(u);return u})}
/* TMDB 的標誌：都是去背的，語言順序和海報一樣，不用簡體中文 */
async function tmLogos(path,h){const o=(h&&h.original_language)||"en",tw=tmTW(h&&h.origin_country),r=await tm(path,{include_image_language:[...new Set([o,"en","zh","null"])].join(",")});
 return((r&&r.logos)||[]).map((p,i)=>[p,tmRank(p,o,tw),i]).filter(x=>x[1]!==9).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).slice(0,4).map(x=>{const f=String(x[0].file_path||""),g=tmImg(f.replace(/\.svg$/i,".png"),"w500");if(!/\.svg$/i.test(f))return g;const u=tmImg(f,"original");SVGP.set(u,g);return u}).filter(Boolean)}
/* 一部作品自動找封面。TMDB 沒有那一季的海報時，先看動畫的 AniList 或 TVmaze 那一季，再用整部的 */
async function cvAuto(it){let b=null,bad=0,er;if(tmKey())b=await tmBest(it);if(b&&!b.whole&&!b.cn)return b.u;
 const film=cvIsFilm(it)||it.fmt==="劇場版",src=it.kind==="動畫"?[cvAni,film?cvFilm:cvTV]:[cvIsFilm(it)?cvFilm:cvTV];
 if(b&&b.whole){try{if(it.kind==="動畫"){const u=await cvAni(it);if(u)return u}const sn=cvSeason(it.orig)||cvSeason(it.title),x=await tvSeasons(it),z=x&&x.ss.find(z=>z.number===sn);if(z&&z.image)return z.image.original||z.image.medium}catch(e){}return b.u}
 for(const f of src){try{const u=await f(it);if(u)return u}catch(e){bad++;er=e}}
 if(b)return b.u;const h=tmKey()&&await tmIdOf(it),w=h&&h.weak&&(await tmPosters(`/${h.type}/${h.id}/images`,h))[0];if(w)return w;if(bad===src.length)throw er;return null}
/* 找封面時用的名稱。原名是「系列名稱 3: 副標」時換成第 3 季，才對得到那一季；改過名稱就重新比對 */
let cvView=it=>{const o=String(it.orig||"");if(cvIsFilm(it)||it.kind==="動畫")return it;for(const n of it.series||[]){const m=o.startsWith(n)&&rtype(n)!=="person"&&o.slice(n.length).match(/^\s+(\d{1,2})\s*(?:[:：\-–—]|$)/);if(m&&+m[1])return{...it,orig:`${n} Season ${+m[1]}`}}return it};
const CVSG=new Map(),cvUse=it=>{const v=cvView(it),k=[v.orig,v.title,v.kind,v.release].join("|");if(CVSG.has(it.id)&&CVSG.get(it.id)!==k){TMID.delete(it.id);IMDB.delete(it.id)}CVSG.set(it.id,k);return v};
cvAuto=(base=>it=>base(cvUse(it)))(cvAuto);cvCands=(base=>it=>base(cvUse(it)))(cvCands);
/* ---------- 製作單位和人物的頭像：先確認身分，再收圖。同名的球隊、專輯、電視台都不算；作者要是漫畫家或作家，同名的動畫師不算 ---------- */
/* P31 是「這是什麼」，P106 是「這個人的職業」 */
const FCQ={stu:["P31",["Q1107679","Q375336","Q1762059","Q10689397"]],org:["P106",["Q191633","Q6625963","Q36180","Q644687"]],wri:["P106",["Q28389","Q36180"]],dir:["P106",["Q2526255","Q3455803"]],cast:["P106",["Q33999","Q10800557","Q10798782","Q10841764","Q378622","Q10349745"]]};
/* F1 紀錄片裡的人只找車手，同名的演員、政治人物都不算 */
/* F1 頁面上出現的每一位（歷年冠軍、排行、各季車手），不在資料庫裡也找照片 */
const f1Man=n=>!!f1Key(n);
const FCR=["P106",["Q10841764","Q378622","Q10349745"]],fcRace=n=>f1Man(n)||ipOf(n).some(i=>i.kind==="紀錄片"&&/\bformula (1|one)\b|\bF1\b/i.test(i.title+" "+(i.orig||"")));
const FCD={stu:/animation studio|film studio|production company|film company|(television|tv|radio) (and radio |and television )?(company|network|station|channel|broadcaster)|broadcast|entertainment company|streaming (service|platform)|over-the-top|アニメ(ーション)?(制作|スタジオ)|制作会社|放送|動畫|动画/i,
 mk:/manga|comics?\b|cartoon|novelist|writer|author\b|illustrator|playwright|dramatist|director|filmmaker|producer|animator|impresario|漫画|漫畫|小説|小說|小说|作家|脚本|編劇|编剧|導演|导演|監督/i,
 org:/manga|comics?\b|cartoonist|novelist|\bwriter|\bauthor\b|illustrator|漫画|漫畫|小説|小說|小说|作家/i,
 cast:/act(or|ress)\b|comedian|performer|entertainer|presenter|\bhost\b|youtuber|singer|rapper|\bmodel\b|personality|idol|communicator|racing driver|formula (one|1) driver|俳優|女優|演員|演员|タレント|歌手/i};
const FCM=/album|single\b|\bsong\b|soundtrack|mixtape|\bEP\b/i,fcCo=n=>ipNorm(String(n||"").replace(/株式会社|有限会社|股份有限公司|有限公司|\b(inc|co|ltd|llc|corp|corporation)\b\.?/gi," "));
/* 2 身分相符，1 沒有足夠的資料，0 不是 */
function fcFit(e,R,rc){if(rc)return wdI(e,"P106").some(x=>FCR[1].includes(x))?2:0;const d=Object.values(e.descriptions||{}).map(x=>x.value).join(" / "),hum=wdI(e,"P31").includes("Q5"),pf=wdI(e,"P175").length>0;if(["P57","P161","P449"].some(p=>wdC(e,p).length))return 0;
 if(R.includes("stu"))return hum||pf?0:wdI(e,"P31").some(x=>FCQ.stu[1].includes(x))||FCD.stu.test(d)?2:!d&&wdC(e,"P154").length?1:0;
 if(!hum){if(pf)return FCM.test(d)||R.some(r=>r!=="cast")?0:R.length?2:1;return!R.length&&wdC(e,"P154").length&&(!d||FCD.stu.test(d))?1:0}
 if(!R.length)return 1;if(R.some(r=>wdI(e,"P106").some(x=>FCQ[r][1].includes(x))||FCD[r==="cast"||r==="org"?r:"mk"].test(d)))return 2;return d?0:1}
const fcAl=(e,al)=>[...Object.values(e.labels||{}).map(x=>x.value),...(al?Object.values(e.aliases||{}).flat().map(x=>x.value):[])];
/* Bangumi：名稱不同時（日文和英文），看別名對不對得上 */
async function fcBgm(names,R){const stu=R.includes("stu"),is=x=>x&&names.some(n=>fcCo(n)===fcCo(x));for(const q of names.slice(0,3)){
  const r=await cvJSON("https://api.bgm.tv/v0/search/persons?limit=5",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({keyword:q})}),ok=p=>p.images&&p.images.large&&(stu?!(p.career||[]).some(c=>c!=="producer"):p.type===1&&(p.career||[]).some(c=>(R.join()==="org"?/^(mangaka|illustrator|writer)$/:/^(mangaka|illustrator|writer|producer)$/).test(c)));
  for(const p of((r&&r.data)||[]).filter(ok).slice(0,4)){let hit=is(p.name);if(!hit&&stu){const d=await cvJSON("https://api.bgm.tv/v0/persons/"+p.id);hit=((d&&d.infobox)||[]).some(b=>/名/.test(b.key)&&[].concat(b.value).some(v=>is(v&&v.v||v)))}
   if(hit)return`https://api.bgm.tv/v0/persons/${p.id}/image?type=medium`}}return null}
/* 依可靠的程度排列。alt 是同名的其他人，只給手動選擇，不會自動採用 */
async function ipFaces(name,auto){const out=[],R=f1Man(name)&&!ipOf(name).length?["cast"]:[...new Set(roOf(name).map(r=>r==="drv"?"cast":r))],stu=R.includes("stu"),mk=R.some(r=>ROC[r]==="mk"),au=R.join()==="org",rc=!stu&&(f1Man(name)||R.includes("cast"))&&fcRace(name),man=f1Man(name),add=(src,lab,o)=>{if(src&&!/default\.(jpg|png)/i.test(src)&&!out.some(p=>p.src===src))out.push({src,lab,...o})};name=f1Key(name)||name;/* 改過名字的車手，用原本的英文名找 */let err=0;const go=async f=>{try{await f()}catch(e){err++}};
 const cj=(name.match(/[^\x00-\x7f]+(?:[\s・·]+[^\x00-\x7f]+)*/)||[""])[0].trim(),la=name.replace(/[^\x00-\x7f]+/g," ").replace(/\s+/g," ").trim(),names=[...new Set([name,...(cj.length>1&&la.length>3?[cj,la]:[])])],same=x=>x&&names.some(n=>cvNorm(n)===cvNorm(x)),is=x=>same(x)||stu&&x&&names.some(n=>fcCo(n)===fcCo(x)||stKey(n)===stKey(x));
 const non=/[^\x00-\x7f]/,seen=new Set(),maybe=[];let fit=[];
 const look=async(ids,ck)=>{ids=ids.filter(i=>!seen.has(i)).slice(0,10);ids.forEach(i=>seen.add(i));for(const e of await wdGet(ids)){if(ck&&!fcAl(e,true).some(is))continue;const f=fcFit(e,R,rc);if(f===2)fit.push(e);else if(f)maybe.push(e)}};
 await go(async()=>{const ids=[];for(const n of names)for(const h of non.test(n)?["ja.wikipedia.org","zh.wikipedia.org"]:["en.wikipedia.org"])await go(async()=>{const r=await wikiQ(h,{action:"query",titles:n,prop:"pageprops",redirects:"1",...(h[0]==="z"?{converttitles:"1"}:{})});
   for(const p of(r&&r.query&&r.query.pages)||[]){const q=p.pageprops;if(q&&q.wikibase_item&&!("disambiguation"in q)&&!ids.includes(q.wikibase_item))ids.push(q.wikibase_item)}});await look(ids,stu)});
 /* 常見的字會先找到別的東西，所以指定身分再找一次 */
 if(!fit.length&&R.length)await go(async()=>{const QF=r=>rc?FCR:FCQ[r],q=[...new Set(R.map(r=>QF(r)[0]))].map(p=>"haswbstatement:"+[...new Set(R.filter(r=>QF(r)[0]===p).flatMap(r=>QF(r)[1]))].map(v=>p+"="+v).join("|")).join(" ");
  const r=await cvJSON(WD+new URLSearchParams({action:"query",list:"search",srsearch:name.replace(/["|:]/g," ")+" "+q,srlimit:"6",srprop:"",format:"json",origin:"*"}));await look(((r&&r.query&&r.query.search)||[]).map(x=>x.title),true)});
 if(!fit.length)await go(async()=>{const l=non.test(name)?"ja":"en",r=await cvJSON(WD+new URLSearchParams({action:"wbsearchentities",search:name,language:l,uselang:l,limit:"6",format:"json",origin:"*"}));await look(((r&&r.search)||[]).filter(x=>is(x.label)||is(x.match&&x.match.text)).map(x=>x.id),false)});
 const ex=e=>fcAl(e).some(same)?0:1;fit.sort((a,b)=>ex(a)-ex(b));const es=fit.length?fit:maybe.length===1?maybe:[];
 for(const[k,e]of es.slice(0,3).entries())await go(async()=>{const o=k?{alt:true}:{},hum=wdI(e,"P31").includes("Q5"),pf=wdI(e,"P175");
  if(!k)for(const l of fcAl(e,stu))if(l&&!names.includes(l))names.push(l);
  if(!hum&&pf.length){for(const f of wdC(e,"P18").slice(0,2))add(await wdFile(f),t("cvWiki"),o);for(const a of await wdGet(pf.slice(0,2)))for(const f of wdC(a,"P18").slice(0,2))add(await wdFile(f),((a.labels||{}).en||{}).value||t("cvWiki"),o)}
  else if(hum)for(const f of wdC(e,"P18").slice(0,3))add(await wdFile(f),t("cvWiki"),o);
  else for(const f of wdC(e,"P154").slice(0,2).concat(wdC(e,"P8972").slice(0,2)))add(await wdFile(f,true),t("cvWiki"),{...o,logo:true})});
 if(auto&&rc&&man)return{c:out,err};/* 後面的來源只比名字，自動找車手時不用 */
 if(!stu)await go(async()=>{for(const n of names.slice(0,3)){const d=await alQ("query($q:String){Page(perPage:6){staff(search:$q){name{full native alternative}image{large}primaryOccupations}}}",{q:n}),oc=s=>(s.primaryOccupations||[]).join(" "),w=s=>!mk||!oc(s)?1:(au?FCD.org:FCD.mk).test(oc(s))?0:2,ex=s=>same(s.name.full)||same(s.name.native)?0:1;
   const h=((d&&d.Page&&d.Page.staff)||[]).filter(s=>[s.name.full,s.name.native,...(s.name.alternative||[])].some(is)&&w(s)<2).sort((a,b)=>ex(a)-ex(b)||w(a)-w(b)||(b.image&&!/default\./.test(b.image.large))-(a.image&&!/default\./.test(a.image.large)));
   h.slice(0,3).forEach((s,k)=>add(s.image&&s.image.large,"AniList",k?{alt:true}:{}));if(h.length)break;await sleep(700)}});
 if(stu||mk)await go(async()=>add(await fcBgm(names,R),"Bangumi",{logo:stu}));
 if(!stu&&!R.includes("org"))for(const n of names.filter(n=>!non.test(n)).slice(0,1))await go(async()=>{for(const x of(await cvJSON("https://api.tvmaze.com/search/people?q="+encodeURIComponent(n))||[]).filter(x=>x.person&&same(x.person.name)).slice(0,2))add(x.person.image&&(x.person.image.original||x.person.image.medium),"TVmaze")});
 if(tmKey())await go(async()=>{for(const n of names.slice(0,3)){const r=await tm(stu?"/search/company":"/search/person",{query:n}),dp=p=>R.includes("cast")?p.known_for_department==="Acting"?0:1:au?/Writing|Creator|^Art/.test(p.known_for_department||"")?0:1:mk?/Writing|Directing|Production|Creator|Art|Visual Effects/.test(p.known_for_department||"")?0:1:0;
   if(stu){const h=((r&&r.results)||[]).filter(p=>p.logo_path&&is(p.name));for(const p of h.slice(0,1))add(tmImg(p.logo_path,"w500"),"TMDB",{logo:true});if(h.length)break;continue}
   const h=((r&&r.results)||[]).filter(p=>p.profile_path&&(same(p.name)||same(p.original_name))&&!(mk&&!R.includes("cast")&&dp(p))).sort((a,b)=>dp(a)-dp(b));for(const p of h.slice(0,2))add(tmImg(p.profile_path,"h632"),"TMDB");if(h.length)break}});
 return{c:out,err}}
/* 把圖讀進來。SVG 太大或讀不到時改讀同一張的 PNG。圖片先在畫面上出現過的話，瀏覽器留的那份不能直接讀，要重抓 */
async function faceGet(o){for(const u of [o.src,SVGP.get(o.src)].filter(Boolean))try{const r=await fetch(u).catch(()=>fetch(u,{cache:"reload"}));if(r.status===429)o.lim=true;if(r.ok)return await r.blob()}catch(e){}return null}
async function faceBlob(o){const b=await faceGet(o);return b?o.logo?stuBlob(b):shrink(b):null}
async function faceAuto(name){if(CV.get(ipK(name)))return false;const b0=cvBad,{c,err}=await ipFaces(name,true),l=c.filter(o=>!o.alt);let far=null,lim=false;for(const o of l.slice(0,6)){const b=await faceBlob(o);if(CV.get(ipK(name))||!ipOf(name).length&&!f1Man(name))return false;if(b){await ipPut(name,b);return true}lim=lim||o.lim;if(!o.logo)far=far||o.src}
 if(far){await ipPut(name,far);return true}if(!err&&!lim&&cvBad===b0)ipTry.set(name,ipOf(name).length||+f1Man(name));return false}

/* ---------- 檢查頭像：現在的圖和找到的都不一樣時，新舊並排，勾選的才更換 ---------- */
const fkNames=()=>P("series").o.filter(o=>o[1]==="person"&&CV.get(ipK(o[0]))&&ipOf(o[0]).length&&roOf(o[0]).some(r=>r!=="cast"&&r!=="drv")).map(o=>o[0]);
let FK=null;const fkm=dxModal("fkm","檢查頭像");
winReg(fkm,{shut:()=>fkClose(),dirty:()=>FK&&FK.sel.size&&["捨棄選取的頭像？","目前的頭像不會改變。"]});
function fkOpen(){const J=FK={l:[],sel:new Set(),fail:[],done:0,all:0,busy:true};fkm.querySelector(".nfbox").innerHTML="";fkm.classList.add("open");fkRun(J,fkNames().sort((a,b)=>roOf(b).includes("stu")-roOf(a).includes("stu")||nameCmp(a,b)))}
function fkClose(){if(!FK)return;for(const x of FK.l)URL.revokeObjectURL(x.u);FK=null;fkm.classList.remove("open")}
async function fkRun(J,ns){J.busy=true;J.ns=ns;J.all=ns.length;J.done=0;J.fail=[];fkDraw();for(const n of ns){let e=0;try{const{c,err}=await ipFaces(n),l=c.filter(o=>!o.alt).slice(0,5),now=CV.get(ipK(n)),p0=await cvPrint(now);let nw=null,hit=false;e=err;
   for(const o of l){const b=await faceBlob(o);if(!b)continue;const u=URL.createObjectURL(b),p=await cvPrint(u);if(p0&&p&&cvFar(p,p0)<6)hit=true;if(hit||nw){URL.revokeObjectURL(u);if(hit)break}else nw={n,b,u,lab:o.lab}}
   if(FK!==J){if(nw)URL.revokeObjectURL(nw.u);return}if(nw&&hit)URL.revokeObjectURL(nw.u);else if(nw)J.l.push(nw);else if(e&&!hit)J.fail.push(n)}catch(x){J.fail.push(n)}
  if(FK!==J)return;J.done++;fkDraw();await sleep(500)}J.busy=false;fkDraw()}
function fkDraw(){const J=FK;if(!J)return;const n=J.sel.size,all=J.l.length&&J.l.every(x=>J.sel.has(x.n));
 winPut(fkm.firstElementChild,dxHd("檢查頭像",J.busy?winCnt(J.done,J.all):!n&&J.l.length?`${J.l.length} 項不同`:n?`更換 ${n} 個`:"","更換",{off:!n})+(J.busy&&J.l.length?pgBar("fk",J.done,J.all):"")+`<div class="nfsc">${J.l.length?`<section class="tgs"><div class="card">${J.l.length>1?ckAll("data-fka",all,n,J.l.length):""}${J.l.map(x=>ckRow(`data-fkr="${esc(x.n)}"`,J.sel.has(x.n),`<span class="fkp">${facePic(x.n,CV.get(ipK(x.n)))}${ico("next")}${facePic(x.n,x.u)}</span>`,x.n,[roName(x.n),x.lab].join(" · "))).join("")}</div><p class="gf">左邊是目前的頭像，右邊是找到的。自己選擇的圖片也會列出，未選取的項目不會改變。</p></section>`:J.busy?winBusy(J.ns[J.done]||"",pgBar("fk",J.done,J.all)):winNone(J.fail.length?RI.person:"check",J.fail.length?"沒有其他結果":"頭像都沒有問題")}${!J.busy&&J.fail.length?winBad(`無法連線，未完成：${J.fail.join("、")}`,"data-fkre"):""}</div>`)}
async function fkApply(){const J=FK,l=J?J.l.filter(x=>J.sel.has(x.n)):[];if(!l.length)return;fkClose();snap(l.map(x=>ipK(x.n)));CVT.get(cvtN).swap=true;for(const x of l)await ipPut(x.n,x.b);render();toast(`已更換 ${l.length} 個頭像`,true)}
fkm.addEventListener("click",e=>{const x=e.target,J=FK;if(!J)return;if(x.closest("[data-dxok]"))return void fkApply();if(x.closest("[data-fkre]"))return void fkRun(J,J.fail);
 if(x.closest("[data-fka]")){const all=J.l.every(r=>J.sel.has(r.n));J.sel=new Set(all?[]:J.l.map(r=>r.n));return fkDraw()}
 const r=x.closest("[data-fkr]");if(r){const k=r.dataset.fkr;J.sel.has(k)?J.sel.delete(k):J.sel.add(k);fkDraw()}});

/* ---------- 加入作品前的預覽：一部一張卡片，可以先修改，多部時左右滑動，按下打勾才加入 ---------- */
const pvm=document.createElement("div");pvm.id="pvm";pvm.setAttribute("role","dialog");pvm.setAttribute("aria-modal","true");pvm.setAttribute("aria-labelledby","pvh1");document.body.appendChild(pvm);
let PV=null;
/* 建立草稿：跟真的加入走同一段程式，但不放進資料庫 */
function pvDraft(g,x,k,f){const was=QA.bulk;QA.bulk=true;try{const it=g?qaMakeX(g,x,k):qaMake(f);D.items.splice(D.items.indexOf(it),1);filmEps(it);return it}finally{QA.bulk=was}}
const pvE=(g,x,k,d,done)=>({g,x,k,d,done,on:true,cv:(x&&(x.big||g==="w"&&x.img))||"",img:x&&x.img||"",cu:0,sea:null,st:0});
/* o：{upd:只更新系列和平台的現有作品, ip:系列, sch:開啟前的欄位選項, end:加入後要做的事} */
function pvOpen(list,o={}){if(!list.length)return;closePops();$("#toast").classList.remove("on");
 PV={list,i:0,upd:o.upd||[],ip:o.ip||"",end:o.end,sch:o.sch||JSON.stringify(D.schema),h:HIST.slice(),nip:new Set(),im:o.im,foc:document.activeElement};
 if(QA&&QA.ipNew){PV.nip.add(QA.ipNew);QA.ipNew=null}
 for(const h of PV.upd)h.l=pvUpL(h.it,PV.ip);for(const e of list)e.o=JSON.stringify(e.d);const many=list.length>1;
 pvm.className=many?"many":"";pvm.innerHTML=`<span id="pvh1" class="pvlv" aria-live="polite"></span><div class="pvw">${pvBar()}<div class="pvt" tabindex="-1">${list.map((e,i)=>`<article class="pvc" data-i="${i}">${many?pvTop():""}<div class="pvs wks"></div></article>`).join("")}</div>${many?`<span class="pvn pvpos" aria-hidden="true"></span>`:""}</div>`;
 const at=o.at||0;list.forEach((_,i)=>{if(list.length<=40||Math.abs(i-at)<3)pvDraw(i)});document.body.classList.add("pvo");pvIn(true);pvm.offsetWidth;pvm.classList.add("open");pvT().scrollLeft=0;if(at)pvGo(at,true);pvAt(at,true);qaPool(list.map(e=>()=>PV&&PV.list===list?PV.im?pvSea(e):pvFill(e):null),4);
 const nt=list.length===1&&!list[0].d.title&&pvm.querySelector(".ptitle");(nt||pvT()).focus({preventScroll:true})}
/* Chrome 會讓播過動畫的元素記住舊的 inert，關閉預覽後按不到；切換時結束動畫，並改一下樣式讓它重算 */
const pvNudge=()=>{const l=[...qam.querySelectorAll(".qabody,.qabody>*")];for(const e of l)e.style.setProperty("--pvi","1");void qam.offsetWidth;for(const e of l)e.style.removeProperty("--pvi")};
function pvIn(v){for(const a of qam.getAnimations({subtree:true}))if(a.id==="uni")a.finish();qam.inert=v;pvNudge();if(!v)setTimeout(pvNudge,420)}
const pvT=()=>pvm.querySelector(".pvt"),pvC=i=>pvm.querySelector(`.pvc[data-i="${i}"]`);
const pvStep=()=>{const c=pvm.querySelectorAll(".pvc");return c.length>1?c[1].offsetLeft-c[0].offsetLeft:1};
function pvGo(i,now){if(!PV)return;i=Math.max(0,Math.min(PV.list.length-1,i));PV.to=i;clearTimeout(PV.tt);
 /* 捲動途中重畫卡片會讓瀏覽器對齊到舊的那張，所以途中只留目的地可以對齊 */
 pvm.querySelectorAll(".pvc").forEach((c,k)=>{c.style.scrollSnapAlign=k===i?"":"none"});PV.tt=setTimeout(()=>{if(PV&&PV.to!=null)pvRest()},700);pvT().scrollTo({left:i*pvStep(),behavior:now||noMotion()?"auto":"smooth"})}
function pvRest(){clearTimeout(PV.tt);PV.to=null;pvm.querySelectorAll(".pvc").forEach(c=>{c.style.scrollSnapAlign=""})}
/* 箭頭跟著卡片移動。換頁途中連續按時，用卡片停下來的位置判斷按到哪一個 */
function pvHit(x,y){const c=pvC(PV.to),w=pvT(),l=w.getBoundingClientRect().left+(w.clientWidth-c.offsetWidth)/2,t=pvm.getBoundingClientRect().top+c.offsetTop,g=[...c.querySelectorAll(".pvg")].find(b=>{const p=b.parentElement,u=x-l-p.offsetLeft-b.offsetLeft-b.offsetWidth/2,v=y-t-p.offsetTop-b.offsetTop-b.offsetHeight/2;return Math.abs(u)<=22&&Math.abs(v)<=22});return g?+g.dataset.pvgo:0}
for(const k of["wheel","touchstart"])pvm.addEventListener(k,e=>{if(PV&&PV.to!=null&&!(e.touches&&e.touches[0]&&pvHit(e.touches[0].clientX,e.touches[0].clientY)))pvRest()},{passive:true});
/* 捲到哪一張，就由那一張接手；前後的只露出邊緣 */
function pvAt(i,first){if(!PV||!first&&i===PV.i)return;if(!first)closePops();const fg=document.activeElement&&document.activeElement.closest(".pvg");PV.i=i;pvm.querySelectorAll(".pvc").forEach((c,k)=>{c.classList.toggle("on",k===i);c.inert=k!==i});
 if(fg){/* 箭頭在卡片裡，換頁後焦點跟到新卡片的同一個箭頭 */const l=[...pvC(i).querySelectorAll(".pvg")],d=+fg.dataset.pvgo,n=b=>PV.list[i+ +b.dataset.pvgo];(l.find(b=>+b.dataset.pvgo===d&&n(b))||l.find(n)).focus({preventScroll:true})}
 /* 作品很多時，滑到附近才畫 */for(let k=i-2;k<=i+2;k++)if(PV.list[k]&&!pvC(k).querySelector(".pvs").firstChild)pvDraw(k);
 pvHead();for(const k of[i,i+1,i-1])if(PV.list[k])pvLoad(PV.list[k])}
/* 有各季時算選取的季數，沒有就算一部 */
const pvS=e=>e.sea&&e.sea.length>1?e.sea:null,pvN=e=>!e.on?0:pvS(e)?pvS(e).filter(s=>s.on).length:1;
/* 從匯入確認打開時是清單的下一層：只有返回，修改都保留，✓ 只留在清單上。
   骨架分三層：✕、標題和 OK 管整批，只有一份，不跟著卡片動；卡片只放那一部自己的內容。上一部、下一部和要不要加入（pvTop）固定在卡片右上角，內容捲動時留在原位。
   整批的主要按鈕寫「OK」，不用 ✓，才不會和卡片上的圓形勾選混在一起。
   只有一部時同一份標題列貼在卡片上緣，看起來和作品頁一樣 */
const pvBar=()=>`<header class="pvb">${PV.im?`<button class="nfb" data-pvok title="返回" aria-label="返回">${ico("back")}</button>`:`<button class="nfb" data-pvx title="取消" aria-label="取消">${ico("close")}</button>`}<div class="pvht" aria-hidden="true"><b></b><span><i class="pvpos"></i><i class="pvup"></i></span></div><div class="pvbr"><button class="nfb" data-pvlk title="帶入資料" aria-label="帶入資料">${ico("lk")}</button>${PV.im?"":`<button class="nfb pri" data-pvok data-tip="加入" aria-label="OK，加入">OK</button>`}</div></header>`,
 pvTop=()=>`<div class="pvl"><button class="pvg" data-pvgo="-1" data-tipb title="上一部" aria-label="上一部">${ico("prev")}</button><button class="pvg" data-pvgo="1" data-tipb title="下一部" aria-label="下一部">${ico("next")}</button><button class="pvck pvinc" role="checkbox" data-pvon data-tipb title="加入這部作品" aria-label="加入這部作品"></button></div>`;
/* 標題列、上一部和下一部，以及每張卡片最下面的編號。編號照加入的順序排 */
function pvHead(){const m=PV.list.length,n=PV.list.reduce((a,e)=>a+pvN(e),0),u=pvUp(PV).length,up=u?`另更新 ${u} 部現有作品`:"",h=PV.busy?"正在取得資料⋯":PV.im?"新作品":m>1||n>1?`加入 ${n} 部作品`:"加入作品",set=(s,v)=>{for(const x of pvm.querySelectorAll(s))if(x.textContent!==v)x.textContent=v};let no=Math.max(0,...D.items.map(i=>i.no||0));
 pvm.setAttribute("aria-label",h);const lv=pvm.querySelector("#pvh1");if(lv.textContent!==h)lv.textContent=h;
 set(".pvht b",h);set(".pvpos",m>1?`${PV.i+1} / ${m}`:"");set(".pvup",up);pvm.querySelector("[data-pvok]").disabled=!!PV.busy||!n&&!u&&!PV.im;pvm.querySelector("[data-pvlk]").disabled=!!PV.busy;
 PV.list.forEach((e,i)=>{const c=pvC(i);for(const b of c.querySelectorAll("[data-pvgo]"))b.disabled=!PV.list[i+ +b.dataset.pvgo];const q=c.querySelector("[data-pvon]");if(q&&q.getAttribute("aria-checked")!==String(e.on)){q.setAttribute("aria-checked",e.on);q.innerHTML=e.on?ico("check"):""}});
 PV.list.forEach((e,i)=>{const x=pvC(i).querySelector(".pno"),k=pvN(e);if(x)x.textContent=k?`編號 ${pad(no+1)}${k>1?` 到 ${pad(no+k)}`:""}`:"";no+=k});pzHead()}
/* 要更新的現有作品：沒有東西會變的不算，在確認畫面取消選取的也不算 */
const pvUp=p=>p.upd.filter(h=>!h.off&&h.l.length);
/* 魔術棒：為所有要加入的卡片找缺少的資料。都不缺時視窗會說明 */
const pvLack=()=>{const l=PV.list.filter(e=>e.on);return l.length?l:[PV.list[PV.i]]};
/* 有各季時，開頭顯示的季數、狀態和評分是選取的各季合起來的 */
function pvView(e){const S=pvS(e);if(!S)return e.d;const on=S.filter(s=>s.on),r=on.map(s=>s.d.rating).filter(v=>v!=null),st=S.every(s=>s.d.status===S[0].d.status)?S[0].d.status:"";return{...e.d,ep:null,seasons:S.map(s=>s.eps),status:st,mix:!st,rating:r.length?Math.round(r.reduce((a,b)=>a+b,0)/r.length*10)/10:null}}
const pvSeas=S=>`<h3 class="gh pvsh">${tx("各季")}<button data-psall>${S.every(s=>s.on)?"取消全選":"全選"}</button></h3><div class="card">${S.map((s,i)=>`<div class="fr pvsr${s.on?"":" off"}"><button class="pvck" data-psn="${i}" aria-pressed="${s.on}" aria-label="加入第 ${s.n} 季">${s.on?ico("check"):""}</button><span class="pvsl"><b>第 ${s.n} 季</b><small>${tx([s.have?"已在資料庫":"",yOf(s.release),s.eps?s.eps+" 集":""].filter(Boolean).join(" · ")||"—")}</small></span><input class="pvra" type="number" min="0" max="5" step="0.1" inputmode="decimal" data-psr="${i}" value="${s.d.rating!=null?s.d.rating.toFixed(1):""}" placeholder="評分" aria-label="第 ${s.n} 季評分"${s.on?"":" disabled"}><button class="pvst" data-pst="${i}" aria-label="第 ${s.n} 季狀態"${s.on?"":" disabled"}>${stag(s.d.status)}${ico("updn")}</button></div>`).join("")}</div><p class="gf">選取的每一季會加入成獨立的作品，並收進同名的系列。</p>`;
/* 版面用作品頁的 wkBody，這裡只換掉加入前才有的部分 */
function pvCard(e){const it=e.d,S=pvS(e),hv=PV.im?PV.im.dup(it):!(S&&S.some(s=>s.have))&&(QA&&QA.ctx?D.items.find(i=>moEq(i,{title:it.title,f:it})):qaHave([it.orig,it.title].filter(Boolean)));
 return wkBody(it,{cv:e.cv,hero:pvView(e),rel:ppHtml(e),eps:S?pvSeas(S):epPeek(it,e.p1,e.rwo),skip:S?["start","end","release"]:[],no:"編號",
  ask:(hv?`<p class="wline"><span class="wm">${ico("warn")}</span>${tx(`資料庫已有「${hv.title||hv.orig}」，編號 ${pad(hv.no)}`)}</p>`:"")})}
/* 重畫時留住捲動位置、焦點和打開的日期 */
function pvDraw(i){const e=PV&&PV.list[i],c=pvC(i);if(!e||!c)return;const s=c.querySelector(".pvs"),y=s.scrollTop,a=document.activeElement,px=i===PV.i&&(s.querySelector(".pxp.open")||{dataset:{}}).dataset.for,fk=a&&s.contains(a)&&[...a.attributes].filter(x=>/^data-(?!tip)/.test(x.name)).map(x=>`[${x.name}=${JSON.stringify(x.value)}]`).join(""),sel=fk&&a.selectionStart!=null&&a.type!=="number"?[a.selectionStart,a.selectionEnd]:null;
 s.innerHTML=pvCard(e);c.classList.toggle("no",!e.on);c.setAttribute("aria-label",e.d.title||t("untitled"));wkFit(s,e.cv,{it:()=>e.d,root:()=>s});if(i===PV.i)jlHero(WV);s.scrollTop=y;pvHead();
 if(px){const b=s.querySelector(`.pxp[data-for="${px}"]`);if(b){b.style.transition="none";b.classList.add("open");fillPx(px,WV);s.querySelector(`[data-px="${px}"]`).setAttribute("aria-expanded","true");b.offsetHeight;b.style.transition=""}}
 const im=s.querySelector(".hcv img");if(im)im.onerror=()=>{if(e.cv===e.img||!e.img||e.cu)im.remove();else im.src=e.img};
 if(fk){const f=s.querySelector(fk);if(f){f.focus({preventScroll:true});if(sel)try{f.setSelectionRange(...sel)}catch(_){}}}}
/* 作品頁的操作（wkOn）在這裡改的是草稿 */
const pvFix=it=>{filmEps(it);if(it.wx)s1Rec(it);if(it.status==="已完成"&&+it.eps>0&&!it.wx)it.ep=+it.eps},
WV={draft:true,root:()=>{const c=PV&&pvC(PV.i);return c&&c.querySelector(".pvs")},box:()=>pvC(PV.i),key:()=>PV&&PV.list[PV.i],it:()=>PV&&PV.list[PV.i].d,its:()=>{const e=PV.list[PV.i],S=pvS(e);return S?S.map(s=>s.d):[e.d]},shut:()=>pvCancel(),
 snap(){},save(){},later(){},draw:()=>pvDraw(PV.i),done(wait){const e=PV.list[PV.i];pvFix(e.d);wait===true?pvLt(e):pvDraw(PV.i)},get p1(){return PV.list[PV.i].p1},get rwo(){const e=PV.list[PV.i];return e.rwo||(e.rwo=new Set())},set rwo(v){PV.list[PV.i].rwo=v},set p1(v){PV.list[PV.i].p1=v},hero:()=>heroInner(pvView(PV.list[PV.i])),
 has:()=>!!PV.list[PV.i].cv,file(f){WV.cover(PV.list[PV.i],URL.createObjectURL(f))},cover(e,u){e.cv=u;e.cu=1;pvRe(e)},rm(){const e=PV.list[PV.i];e.cv="";e.cu=2;pvDraw(PV.i)}};
WKB=(ty,fn)=>pvm.addEventListener(ty,e=>{if(PV&&e.target.closest(".pvc.on"))fn(e,WV)});for(const h of WKH)WKB(...h);
pvm.addEventListener("scroll",e=>{if(e.target.classList.contains("pvs")){const y=e.target.scrollTop>12;e.target.parentElement.classList.toggle("scd",y);pvm.classList.toggle("scd",y)}},{passive:true,capture:true});
/* 正在按住或用輸入法組字時先不重畫，等放開再補 */
let pvHold=0;const pvRe=e=>{if(!PV||!PV.list.includes(e))return;if(pvHold)return void setTimeout(()=>pvRe(e),120);pvDraw(PV.list.indexOf(e))};
/* 離開欄位時等焦點移到下一格再重畫 */
const pvLt=e=>setTimeout(()=>pvRe(e),0);
pvm.addEventListener("compositionstart",()=>{pvHold=1});pvm.addEventListener("compositionend",()=>{pvHold=0});pvm.addEventListener("pointerdown",()=>{pvHold=1},true);for(const k of["pointerup","pointercancel"])addEventListener(k,()=>{setTimeout(()=>{pvHold=0},30)},true);
/* 各季資料：打開預覽就開始查，查過的不再查 */
function pvSea(e){return e.sp||(e.sp=(async()=>{let l=[];try{
 if(e.g==="t"){const id=e.x.sh.id,ss=(await cvJSON(`https://api.tvmaze.com/shows/${id}/seasons`)||[]).filter(s=>s.number>0&&(s.episodeOrder>0||s.premiereDate)).sort((a,b)=>a.number-b.number);let ep=null;if(ss.some(s=>!s.episodeOrder))ep=await cvJSON(`https://api.tvmaze.com/shows/${id}/episodes`)||[];
  l=ss.map(s=>({n:s.number,eps:s.episodeOrder||(ep||[]).filter(x=>x.season===s.number&&x.type!=="insignificant_special").length,release:s.premiereDate||"",img:s.image?s.image.original||s.image.medium:""}))}
 else if(e.g==="m"&&!e.x.mv){const d=await tm(`/tv/${e.x.x.id}`,e.x.x.original_language?{language:e.x.x.original_language}:{});l=((d&&d.seasons)||[]).filter(z=>z.season_number>0&&z.episode_count>0).sort((a,b)=>a.season_number-b.season_number).map(z=>({n:z.season_number,eps:z.episode_count,release:z.air_date||"",tmg:z.poster_path?tmImg(z.poster_path):""}));
  const pl=((d&&d.networks)||[]).map(z=>z.name).filter(z=>qaOpt("platforms",z));if(pl.length&&!e.d.platforms.length)pvAuto(e,"platforms",pl)}}catch(_){}
 const it=e.d;
 if(l.length>1){const st=it.status;l.forEach((s,i)=>{s.have=D.items.some(x=>cvNorm(x.title)===cvNorm(`${it.title} S${s.n}`)||s.n===1&&x.kind===it.kind&&cvNorm(x.title)===cvNorm(it.title));s.on=!s.have;s.d={id:"pv"+i,kind:it.kind,eps:s.eps||null,ep:null,status:i&&(st==="進行中"||st==="暫停")?"未開始":st,rating:st==="已完成"?it.rating:null}});e.so=pvSk(l)}
 else if(l.length&&l[0].eps>0&&!(+it.eps>0)){pvAuto(e,"eps",l[0].eps);if(it.status==="已完成")pvAuto(e,"ep",l[0].eps)}
 e.sea=l;e.sd=1;if(l.length)pvRe(e);if(PV&&PV.list.includes(e))pvHead()})())}
const pvSk=l=>JSON.stringify(l.map(s=>[s.on,s.d.status,s.d.rating]));
/* 看到這張時才去查封面 */
async function pvLoad(e){if(e.st)return;e.st=1;if(e.g==="w"&&!PV.im)await pvFill(e);await pvSea(e);if(e.g&&(e.g==="m"||tmKey())&&!e.cu)try{const u=await cvFor(e.g,e.x,{...e.d,id:"pv:"+e.d.id});if(u&&!e.cu&&u!==e.cv){e.cv=u;pvRe(e)}}catch(_){}}
/* 自動查到的值也算原始值，不算使用者改的 */
function pvAuto(e,k,v){const o=JSON.parse(e.o);e.d[k]=v;o[k]=v;e.o=JSON.stringify(o)}
const pvEd=e=>{const o=JSON.parse(e.o);return Object.keys(e.d).filter(k=>JSON.stringify(e.d[k])!==JSON.stringify(o[k]))};
function pvShut(){const f=PV&&PV.foc,im=PV&&PV.im,at=PV&&PV.i;PV=null;closePops("cancel");document.body.classList.remove("pvo");pvIn(false);pvm.classList.remove("open");setTimeout(()=>{if(!PV)pvm.innerHTML=""},260);if(f&&f.isConnected&&f.focus)f.focus({preventScroll:true});if(im)im.end(at)}
async function pvCancel(){if(!PV)return;if(PV.im)return pvAdd();const p=PV;closePops("cancel");if(p.list.some(e=>e.cu||pvEd(e).length||e.so&&e.so!==pvSk(e.sea))&&!await ask("捨棄預覽中的修改？","這些作品不會加入。","捨棄",true))return;if(PV!==p)return;
 D.schema=JSON.parse(p.sch);HIST.splice(0,HIST.length,...p.h);pvShut();save();render();if(QA)qaRes()}
/* 加入：全部算一次復原，封面和各季在背景補 */
async function pvAdd(ok){if(!PV)return;closePops("enter");const p=PV;if(p.busy)return;if(!ok&&!p.im&&(p.list.length>1||p.upd.length))return pzOpen();
 const lag=p.list.filter(e=>e.on&&(!e.sd&&(e.g==='t'||e.g==='m')||e.pp&&!e.pl||e.fl&&!e.fd));if(lag.length){p.busy=true;pvHead();await Promise.race([qaPool(lag.map(e=>()=>Promise.all([pvSea(e),e.fl]).then(()=>Promise.race([e.pp,new Promise(r=>setTimeout(r,4000))])))),new Promise(r=>setTimeout(r,8000))]);if(PV!==p)return;p.busy=false;pvHead()}
 const on=p.list.filter(e=>pvN(e)>0),up=pvUp(p);if(!on.length&&!up.length&&!p.im)return;
 const bad=on.find(e=>!String(e.d.title||"").trim());if(bad){if(String(bad.d.orig||"").trim())bad.d.title=bad.d.orig.trim();else{const i=p.list.indexOf(bad);pzm.classList.remove("open");pvGo(i);pvAt(i);const x=pvC(i).querySelector(".ptitle");x.classList.add("wt");x.focus({preventScroll:true});return toast("請輸入名稱")}}
 if(p.im)return p.im.ok(p);
 const sc=D.schema;D.schema=JSON.parse(p.sch);HIST.splice(0,HIST.length,...p.h);snap();D.schema=sc;
 for(const h of p.upd){if(h.off||h.only)continue;qaTag(h.it,p.ip);h.done(h.it.id)}
 let no=Math.max(0,...D.items.map(i=>i.no||0));let made=0;const srs=srPlan(on),srn=p.list.length>1||p.upd.length?0:srs.reduce((a,x)=>a+x.mates.length,0);for(const e of on){ppPut(e);srPut(e,srs);e.ed=pvEd(e);if(pvS(e)){const l=pvSplit(e,no);no+=l.length;made+=l.length}else{e.d.no=++no;D.items.push(e.d);made++}e.done&&e.done(e.d.id)}
 srMates(srs,p);
 /* 預覽中新增、最後沒有作品用到的系列不留 */
 const old=new Set(JSON.parse(p.sch).series.o.map(o=>o[0])),used=new Set(D.items.flatMap(i=>i.series||[]));P("series").o=P("series").o.filter(o=>old.has(o[0])||used.has(o[0]));
 pzm.classList.remove("open");pvShut();p.end&&p.end();save();render();if(QA)qaRes();toast(srn?`已將 ${made+srn} 部作品加入「${srs[0].name}」`:on.length===1&&!up.length?pvS(on[0])?`已加入「${on[0].nm}」的 ${made} 季`:t("qaDone",on[0].d.title):t("qaBulkDone",made,up.length),true);
 for(const n of p.nip)if(P("series").o.some(o=>o[0]===n))ipAfterNew(n);
 await qaPool(on.map(e=>()=>pvBg(e)));render();if(QA)qaRes()}
/* 一季一部：用預覽查好的資料直接建立，第一部沿用草稿的編號，並收進同名的系列 */
function pvSplit(e,no){const it=e.d,nm=e.nm=it.title.trim(),P1=P("series"),own=e.own=e.sro===undefined?srName(nm,e):e.sro,series=[...new Set([...(it.series||[]),own])].filter(Boolean),l=pvS(e).filter(s=>s.on),stamp=Date.now().toString(36),li=l.map(s=>s.d.status==="已完成").lastIndexOf(true),fi=l.findIndex(s=>s.d.status==="進行中"||s.d.status==="已完成");
 if(own&&!P1.o.some(o=>o[0]===own))P1.o.push([own,"work"]);
 const out=l.map((s,i)=>{const c=JSON.parse(JSON.stringify(it)),st=s.d.status;Object.assign(c,{id:i?"n"+stamp+Math.random().toString(36).slice(2,7):it.id,no:no+i+1,title:`${nm} S${s.n}`,series:series.slice(),status:st,rating:s.d.rating,eps:s.eps||null,ep:st==="已完成"&&s.eps?s.eps:null,release:s.release||"",start:i===fi?it.start||"":"",end:i===li?it.end||"":"",note:i?"":it.note||""});s.id=c.id;return c});
 D.items.push(...out);e.d=out[0];QGRP.set(out[0].id,out.map(c=>c.id));return out}
/* 各季封面：TMDB、TVmaze、維基百科依序找，同一張不重複；都沒有就用整部的封面 */
async function pvSeaBg(e){const l=pvS(e).filter(s=>s.on),whole=e.cv,used=new Set([e.x.big,whole].filter(Boolean)),it={...e.d,title:e.nm,seasons:e.sea.map(s=>s.eps)};
 if(e.g==="m")try{const r=await tvSeasons(it);for(const z of(r&&r.ss)||[]){const s=l.find(s=>s.n===z.number);if(s&&z.image)s.img=z.image.original||z.image.medium}}catch(_){}
 if(tmKey())try{if(e.g==="m")tmSeed(it.id,e.x);const h=await tmIdOf(it);if(h&&h.type==="tv"&&!h.weak)await qaPool(l.map(s=>async()=>{s.tm=(await tmPosters(`/tv/${h.id}/season/${s.n}/images`,h))[0]}),3)}catch(_){}
 const cn=u=>u&&TMCN.has(u);
 await qaPool(l.map(s=>async()=>{let u=[cn(s.tm)?"":s.tm,s.img].find(u=>u&&!used.has(u));if(!u)try{u=((await sCands(cvBase(e.d.orig||e.nm),s.n)).find(o=>!used.has(o.src))||{}).src}catch(_){}u=u||[s.tm,s.tmg].find(u=>u&&!used.has(u));if(u)used.add(u);u=u||whole;if(u&&find(s.id)){await cvSave(s.id,u);render()}}),3);
 const k="ip:"+e.own;if(!e.own||!whole||CV.get(k)&&e.cu!==1)return;if(e.cu!==1)try{const a=await cvPrint(whole);for(const s of l)if(CV.get(s.id)&&cvFar(a,await cvPrint(CV.get(s.id)))<8)return}catch(_){}await cvSave(k,whole)}
/* 預覽時沒查到各季的影集（沒連上網路服務）：加入後再查一次，有好幾季就換成一季一部 */
async function pvLate(e){const id=e.d.id;e.sp=null;await pvSea(e);const it=find(id);if(!it)return;for(const k of["eps","ep"])if(it[k]==null&&e.d[k]!=null)it[k]=e.d[k];if(!(it.platforms||[]).length)it.platforms=e.d.platforms;
 if(it.status==="已完成"&&+it.eps>0&&!(+it.ep>0))it.ep=+it.eps;e.d=it;if(!pvS(e))return save();
 for(const s of e.sea)s.on=!D.items.some(x=>x!==it&&cvNorm(x.title)===cvNorm(`${it.title} S${s.n}`));if(!e.sea.some(s=>s.on)){e.sea=[];return}
 D.items=D.items.filter(x=>x!==it);const l=pvSplit(e,Math.max(0,...D.items.map(i=>i.no||0)));save();render();toast(`已加入「${e.nm}」的 ${l.length} 季`,true)}
async function pvBg(e){if(!(e.sea||[]).length&&(e.g==="t"||e.g==="m"&&!e.x.mv)&&find(e.d.id))await pvLate(e);if(pvS(e))return pvSeaBg(e);const id=e.d.id,keep={};for(const k of e.ed)keep[k]=JSON.parse(JSON.stringify(e.d[k]));if(e.g)await qaBg(e.g,e.x,id);const ids=(QGRP.get(id)||[id]).filter(find),many=ids.length>1;if(!ids.length)return;
 for(const k of many?["kind","fmt","region","credits","platforms"]:Object.keys(keep))if(k in keep)for(const i of ids)find(i)[k]=JSON.parse(JSON.stringify(keep[k]));if(many&&keep.release!=null)find(ids[0]).release=keep.release;save();
 if(e.cu===2)for(const i of ids)delCover(i);
 else if(e.cv&&(e.cu===1||e.g==="m"&&!many)){await cvSave(ids[0],e.cv);const s=many&&(find(ids[0]).series||[]).find(n=>rtype(n)!=="person");if(s)await cvSave("ip:"+s,e.cv)}}

/* 各種加入方式都先到預覽 */
const pvGet=key=>{const[g,i,k]=key.split(":"),x=QA.res&&(QA.res[{a:"al",t:"tv",w:"wk",m:"tm"}[g]]||[])[+i];return x&&pvE(g,x,k,pvDraft(g,x,k),id=>{if(QA)QA.added[g+i]=id,QA.sel.delete(g+":"+i)})};
/* 視窗上方選的系列和平台，三種加入方式都會帶進預覽 */
function pvWith(fn,o={}){const sch=JSON.stringify(D.schema),ip=qaIpUse(),l=fn();for(const e of l)qaTag(e.d,ip),e.o=JSON.stringify(e.d);pvOpen(l,{...o,sch,ip});if(!l.length)D.schema=JSON.parse(sch)}
function qaAdd(key){pvWith(()=>[pvGet(key)].filter(Boolean))};
function qaAddSel(){pvWith(()=>[...QA.sel].filter(k=>!QA.added[k.replace(":","")]).map(pvGet).filter(Boolean))};
/* 清單和系列：已經在資料庫的不出現在卡片裡，只更新系列和平台 */
function pvMany(rows){const sch=JSON.stringify(D.schema),ip=qaIpUse(),sv=[QA.rt,QA.dt],list=[],upd=[];QA.rt=null;QA.dt="";
 for(const r of rows){if(r.have){upd.push({it:r.have,done:r.done});continue}const d=pvDraft(r.g,r.x,r.k,r.f);qaTag(d,ip);if(r.ex)qaRowEx(d,...r.ex);list.push(pvE(r.g,r.x,r.k,d,r.done))}
 [QA.rt,QA.dt]=sv;const o={upd,ip,sch,end:()=>{if(QA)qaSetDraw()}};if(list.length)return pvOpen(list,o);
 D.schema=JSON.parse(sch);snap();const n=qaIpUse();for(const h of upd)qaTag(h.it,n),h.done(h.it.id);save();render();qaSetDraw();qaRes();toast(t("qaBulkDone",0,upd.length),true);qaIpAfter()}
function lsAdd(){const todo=QA.ls.rows.filter(r=>r.on&&!r.added&&!r.busy);if(todo.length)pvMany(todo.map(r=>{const c=r.cands[r.pick];return{have:r.have,g:c&&c.g,x:c&&c.x,k:r.kind,f:{title:r.q,kind:r.kind,fmt:r.kind==="動畫"?"TVアニメ":""},ex:[r.rt,r.dt],done:id=>{r.added=id}}}))};
function ixAdd(){const X=QA.ix,todo=[...X.sel].sort((a,b)=>a-b).filter(i=>!X.done.has(i));if(todo.length)pvMany(todo.map(i=>({have:X.have[i],g:X.works[i].g,x:X.works[i].x,k:null,done:id=>X.done.set(i,id)})))};
qam.addEventListener("click",e=>{if(!QA||!e.target.closest("[data-qablank]"))return;e.stopImmediatePropagation();const vf=k=>{const f=V().filters.find(f=>f.k===k);return f&&f.v&&f.v.length===1&&f.v[0]||""},k=vf("kind")||"動畫",d=pvDraft(null,null,null,{title:QA.q.trim(),kind:k,fmt:k==="動畫"?"TVアニメ":""});if(vf("status"))d.status=vf("status");
 pvWith(()=>[pvE(null,null,null,d)],{end:()=>qaClose()})},true);

/* 選項、日期用的是編輯頁的選單，改完重畫這張卡片 */
save=(base=>function(){const r=base.apply(this,arguments),p=PV;if(p&&!p.q){p.q=1;setTimeout(()=>{p.q=0;if(PV===p){pvFix(p.list[p.i].d);pvDraw(p.i)}},0)}return r})(save);
ipAfterNew=(base=>function(n){if(PV&&n){PV.nip.add(n);return}return base.apply(this,arguments)})(ipAfterNew);
/* 各季的評分；開頭的評分會套用到選取的每一季 */
pvm.addEventListener("input",ev=>{const x=ev.target,e=PV&&PV.list[PV.i],S=e&&pvS(e);if(!S)return;if(x.dataset.psr!=null)S[+x.dataset.psr].d.rating=x.value===""?null:Math.max(0,Math.min(5,Math.round(+x.value*10)/10));else if(x.dataset.k==="rating")for(const s of S)if(s.on)s.d.rating=e.d.rating});
pvm.addEventListener("change",ev=>{const x=ev.target,e=PV&&PV.list[PV.i];if(e&&pvS(e)&&(x.dataset.psr!=null||x.dataset.k==="rating"))pvLt(e)});
let pvDn=null;pvm.addEventListener("pointerdown",e=>{pvDn=e.target},true);
pvm.addEventListener("click",async ev=>{const x=ev.target;if(!PV)return;if(x.closest("[data-pvx]"))return pvCancel();if(x.closest("[data-pvok]"))return pvAdd();if(x.closest("[data-pvlk]")){closePops("enter");return bfOpen(null,null,pvLack())}if(PV.to!=null&&ev.detail&&!x.closest(".pvb")){const d=pvHit(ev.clientX,ev.clientY);if(d)return pvGo(PV.to+d);if(!x.closest(".pvc.on"))return}
 const g=x.closest("[data-pvgo]");if(g)return pvGo((PV.to??PV.i)+ +g.dataset.pvgo);if(x.closest(".pvb"))return;
 const e=PV.list[PV.i],c=x.closest(".pvc.on");if(!c){/* 卡片重畫後，按到的東西已經不在畫面上 */if(!x.isConnected||pvDn&&(!pvDn.isConnected||pvDn.closest(".pvc.on")))return;const r=pvC(PV.i).getBoundingClientRect(),d=PV.list.length<2?0:ev.clientX<r.left?-1:ev.clientX>r.right?1:0;/* 按旁邊的卡片換過去，按空白處和按 ✕ 一樣 */return d&&PV.list[PV.i+d]?pvGo(PV.i+d):pvCancel()}
 if(x.closest("[data-pvon]")){e.on=!e.on;pvDraw(PV.i);return pvHead()}
 const S=pvS(e);if(S){const re=()=>{pvDraw(PV.i);pvHead()},n=x.closest("[data-psn]"),q=x.closest("[data-pst]");if(n){const s=S[+n.dataset.psn];s.on=!s.on;return re()}
  if(x.closest("[data-psall]")){const v=!S.every(s=>s.on);S.forEach(s=>{s.on=v});return re()}if(q)return stMenu(q,[S[+q.dataset.pst].d],WV)}});
pvm.addEventListener("scroll",e=>{if(PV&&e.target===pvT())pvAt(Math.max(0,Math.min(PV.list.length-1,Math.round(e.target.scrollLeft/pvStep()))))},{passive:true,capture:true});
addEventListener("resize",()=>{if(PV)pvGo(PV.i,true)});
document.addEventListener("keydown",e=>{if(!PV||ALR||POPS.length||winTop()!==pvm)return;const ty=/INPUT|TEXTAREA|SELECT/.test(e.target.tagName),m=e.metaKey||e.ctrlKey,s=()=>{e.preventDefault();e.stopImmediatePropagation()};
 if(e.key==="Escape"){s();return WV.root().querySelector(".pxp.open")?togglePx(null,WV):pvCancel()}if(m&&e.key==="Enter"){s();return pvAdd()}if(e.key==="Enter"&&e.target.matches(".ptitle,.pin")){s();return e.target.blur()}
 if(ty)return;if(m&&e.key.toLowerCase()==="z"||e.key==="/")return s();if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&!e.target.closest("[data-stars],.pxp")){s();pvGo((PV.to??PV.i)+(e.key==="ArrowLeft"?-1:1))}},true);
/* ---------- 系列頁的 ＋：找這個系列缺的作品，或這個人物的其他作品 ---------- */
const moOn=()=>!!IPV&&V().id==="ip"&&!Q&&STATS==null,moTxt=t=>ipOf(t).length?`加入「${t}」的其他作品`:`加入「${t}」`;
$("#bn").onclick=()=>moOn()?moOpen(IPV):fabNew();
render=(base=>function(){base.apply(this,arguments);const b=$("#bn"),l=moOn()?moTxt(IPV):t(fabKind()==="ip"?"newIP":"newWork");if(b._l!==l){b.innerHTML=ico("plus",l);b.title=l;b._l=l}})(render);
/* 名稱完全相同，或同一年而且名稱很像，才算同一部；第 2 季不會被當成第 1 季 */
const moEq=(it,x)=>{const a=[it.orig,it.title].map(cvNorm).filter(Boolean),b=[x.f.orig,x.title].map(cvNorm).filter(Boolean),y=yOf(it.release),z=yOf(x.f.release);if(a.some(n=>b.includes(n)))return!y||!z||Math.abs(y-z)<=1;return!!y&&y===z&&(it.kind==="電影"||it.fmt==="劇場版")===(x.f.kind==="電影"||x.f.fmt==="劇場版")&&a.some(n=>b.some(m=>cvDice(n,m)>=.8))};
const moBase=s=>cvBase(String(s||"").replace(/\s+S\d+$/i,"")),moTv=sh=>{const c=(sh.network&&sh.network.country)||(sh.webChannel&&sh.webChannel.country)||null,cc=c&&c.code,net=(sh.webChannel&&sh.webChannel.name)||(sh.network&&sh.network.name)||"",kind=sh.type==="Documentary"?"紀錄片":sh.type==="Animation"&&sh.language==="Japanese"?"動畫":"影集";
 return{sh,net,title:sh.name,f:{kind,orig:sh.name,release:sh.premiered||"",region:cc?QA_REG[cc]||(QA_EU.has(cc)?"歐洲":"其他"):"",platforms:[net].filter(x=>qaOpt("platforms",x)),fmt:kind==="動畫"?"TVアニメ":""},img:sh.image&&(sh.image.medium||sh.image.original),big:sh.image&&(sh.image.original||sh.image.medium)}};
const moAl=ms=>ms.map(m=>{const f=alFill(m);return{g:"a",x:{m,f,title:f.orig,img:m.coverImage&&m.coverImage.medium,big:m.coverImage&&(m.coverImage.extraLarge||m.coverImage.medium)}}});
async function moZh(l){const a=l.filter(w=>w.g==="a"),z=await zhFromJa(a.map(w=>w.x.m.title.native).filter(Boolean)).catch(()=>({}));a.forEach(w=>{w.x.title=z[w.x.m.title.native]||w.x.title});return l}
/* 動畫：從已有的作品出發，沿著 AniList 的關聯找續作、前傳、外傳和劇場版 */
const MO_REL=new Set(["PREQUEL","SEQUEL","PARENT","SIDE_STORY","SPIN_OFF","SUMMARY","ALTERNATIVE","COMPILATION","CONTAINS"]);
async function moRel(name,mem){const an=mem.filter(i=>i.kind==="動畫"),seen=new Map();if(mem.length&&!an.length)return[];
 let q=[];await qaPool([...an.slice(0,4).map(i=>i.orig||i.title),...(an.length?[]:[name])].map(n=>async()=>{const r=await alSearch(String(n).split(" / ")[0]),hit=r.find(m=>[m.title.native,m.title.romaji].some(x=>cvNorm(x)===cvNorm(n)))||r.find(m=>[m.title.native,m.title.romaji].some(x=>cvDice(x,n)>=.6));if(hit)q.push(hit.id)}),2);
 q=[...new Set(q)];for(let k=0;k<6&&q.length&&seen.size<80;k++){const ids=q.slice(0,20),nx=q.slice(20);ids.forEach(i=>seen.has(i)||seen.set(i,null));
  const d=await alQ(`query($ids:[Int]){Page(perPage:20){media(id_in:$ids,type:ANIME){${AL_MF} relations{edges{relationType node{id type format}}}}}}`,{ids});
  for(const m of d.Page.media){seen.set(m.id,m);for(const e of(m.relations&&m.relations.edges)||[])if(e.node&&e.node.type==="ANIME"&&e.node.format!=="MUSIC"&&MO_REL.has(e.relationType)&&!seen.has(e.node.id)){seen.set(e.node.id,null);nx.push(e.node.id)}}q=nx}
 return moAl([...seen.values()].filter(Boolean))}
/* 電影：TMDB 的電影系列 */
async function moCol(name,mem){if(!tmKey())return[];const ids=new Set();await qaPool(mem.filter(i=>cvIsFilm(i)&&i.kind!=="動畫").slice(0,3).map(i=>async()=>{const h=await tmIdOf(i);if(h&&h.type==="movie"){const d=await tm(`/movie/${h.id}`);if(d&&d.belongs_to_collection)ids.add(d.belongs_to_collection.id)}}),3);
 if(!ids.size&&!mem.some(i=>i.kind==="動畫")){const r=await tm("/search/collection",{query:name}),c=((r&&r.results)||[]).find(c=>[c.name,c.original_name].some(n=>cvNorm(String(n||"").replace(/\s*[（(]?(系列|Collection)[）)]?\s*$/i,""))===cvNorm(name)));if(c)ids.add(c.id)}
 const out=[];for(const id of ids)out.push(...await ixWorks({src:"tc",id}));return out}
/* 影集：同一部影集還沒加入的季 */
async function moShow(name,mem){const tv=mem.filter(i=>i.kind==="影集"||i.kind==="紀錄片"&&!cvIsFilm(i)),bases=[...new Set(tv.flatMap(i=>[moBase(i.orig),moBase(i.title)]).filter(Boolean))].slice(0,6);if(mem.length&&!tv.length)return[];if(!bases.length)bases.push(name);
 const out=[],own=[];for(const s of(await qaTv(bases)).map(o=>o.sh)){if(!bases.some(b=>cvNorm(b)===cvNorm(s.name))||out.some(o=>o.x.sh.id===s.id))continue;const x=moTv(s),mine=tv.filter(i=>[moBase(i.orig),moBase(i.title)].some(n=>cvNorm(n)===cvNorm(s.name)));if(mine[0])x.title=moBase(mine[0].title)||x.title;
  if(mine.length){const y=yOf(mine[0].release),z=yOf(x.f.release),e={g:"t",x,d:{title:x.title,platforms:[]},o:"{}"};if(!mine.some(i=>/\sS\d+$/i.test(i.title))&&y&&z&&Math.abs(y-z)>1)continue;
   const n=(await cvJSON(`https://api.tvmaze.com/shows/${s.id}/seasons`)||[]).filter(q=>q.number>0&&(q.episodeOrder>0||q.premiereDate)).map(q=>q.number),miss=n.filter(k=>!D.items.some(i=>cvNorm(i.title)===cvNorm(`${x.title} S${k}`))&&!(k===1&&mine.some(i=>!/\sS\d+$/i.test(i.title))));if(!miss.length){own.push(x);continue}x.miss=miss;x.part=mine.length}out.push({g:"t",x})}
 return Object.assign(out,{own})}
/* 其他名稱裡有這個系列名稱的作品，列出來但不先選取 */
async function moMore(name){const r=await qaSearch(name),n=cvNorm(name);if(n.length<2)return[];return[...r.al.map(x=>["a",x]),...r.tm.map(x=>["m",x]),...r.tv.map(x=>["t",x])].filter(([,x])=>[x.title,x.f.orig].some(s=>cvNorm(s).includes(n))).map(([g,x])=>({g,x,opt:true}))}
/* 人物：出演和製作都算，本人出席的節目不算 */
async function moPerson(e){
 if(e.src==="tp"){const d=await tm(`/person/${e.id}/combined_credits`),crew=((d&&d.crew)||[]).filter(x=>/^(Director|Writer|Screenplay|Story|Creator|Series Director|Original Story|Author|Producer|Executive Producer|Original Music Composer|Director of Photography|Editor)$/.test(x.job)),cast=((d&&d.cast)||[]).filter(x=>!/^\s*(self|himself|herself|本人|自己)/i.test(x.character||""));
  return[...cast,...crew].filter(x=>(x.media_type==="movie"||x.media_type==="tv")&&!(x.genre_ids||[]).some(g=>g===10767||g===10763)).map(x=>({g:"m",x:qaTm(x),vo:(x.genre_ids||[]).includes(16)&&ppVo(x.character)}))}
 if(e.src==="af"){const l=await ixWorks(e),c=[];for(let p=1;p<=3;p++){const d=await alQ(`query($id:Int,$p:Int){Staff(id:$id){characterMedia(sort:START_DATE,perPage:50,page:$p){pageInfo{hasNextPage}nodes{${AL_MF}}}}}`,{id:e.id,p}).catch(()=>null),m=d&&d.Staff&&d.Staff.characterMedia;if(!m)break;c.push(...(m.nodes||[]));if(!m.pageInfo.hasNextPage)break}
  return[...l,...moAl(c.filter(m=>m&&m.type==="ANIME"&&m.format!=="MUSIC")).map(w=>({...w,vo:true}))]}
 if(e.src==="vp"){const r=await Promise.all(["castcredits","crewcredits"].map(k=>cvJSON(`https://api.tvmaze.com/people/${e.id}/${k}?embed=show`)));return[...((r[0]||[]).filter(c=>!c.self)),...(r[1]||[])].map(c=>c._embedded&&c._embedded.show).filter(Boolean).map(s=>({g:"t",x:moTv(s)}))}
 return ixWorks(e)}
/* TVmaze 的演員和製作人員，沒有 TMDB 金鑰時也查得到影集 */
ixFind=(base=>async function(q){let er;const[l0,v]=await Promise.all([base(q).catch(e=>{er=e;return[]}),Promise.race([cvJSON("https://api.tvmaze.com/search/people?q="+encodeURIComponent(q)).catch(()=>null),new Promise(r=>setTimeout(r,4000))])]),l=[...l0];for(const{person:p}of(v||[]).slice(0,4))if(p)l.push({src:"vp",id:p.id,name:p.name,sub:"TVmaze 人物",img:p.image&&p.image.medium,ty:"person"});if(!l.length&&er)throw er;return l})(ixFind);
ixWorks=(base=>async function(e){return e.src==="vp"?moDed(await moPerson(e)).sort(moSort):base(e)})(ixWorks);
/* TMDB 的影集製作公司。AniList 已經有的動畫製作單位不重複列 */
ixFind=(base=>async function(q){if(!tmKey())return base(q);let er;const[l,c]=await Promise.all([base(q).catch(e=>{er=e;return[]}),tm("/search/company",{query:q}).catch(()=>null)]),k=n=>ipNorm(n),as=l.filter(e=>e.src==="as").map(e=>stKey(e.name)),seen=new Set(),
 co=((c&&c.results)||[]).filter(x=>x.name&&!as.includes(stKey(x.name))&&!seen.has(k(x.name))&&seen.add(k(x.name))).sort((a,b)=>(k(b.name)===k(q))-(k(a.name)===k(q))).slice(0,3);
 l.push(...co.map(x=>({src:"tn",id:x.id,name:x.name,sub:t("ixAs"),img:tmImg(x.logo_path,"w92"),ty:"person"})));if(!l.length&&er)throw er;return l})(ixFind);
ixWorks=(base=>async function(e){if(e.src!=="tn")return base(e);const l=[];for(let p=1;p<=3;p++){const d=await tm("/discover/tv",{with_companies:e.id,sort_by:"popularity.desc",page:p});l.push(...((d&&d.results)||[]));if(!d||p>=d.total_pages)break}
 return moDed(l.filter(x=>!(x.genre_ids||[]).some(g=>g===16||g===10767||g===10763)).map(x=>({g:"m",x:qaTm({...x,media_type:"tv"})}))).sort(moSort)})(ixWorks);
const moSort=(a,b)=>(a.x.f.release||"9999").localeCompare(b.x.f.release||"9999");
/* 不同來源的同一部只留一筆，先找到的優先 */
function moDed(l){const out=[];for(const w of l)if(!out.some(o=>w.g===o.g&&w.g!=="t"&&(w.g==="a"?w.x.m.id===o.x.m.id:w.x.x.id===o.x.x.id&&w.x.mv===o.x.mv)||moEq({orig:o.x.f.orig,title:o.x.title,release:o.x.f.release,kind:o.x.f.kind,fmt:o.x.f.fmt},w.x)))out.push(w);return out}
const moName=(e,n)=>{const k=ipNorm(n);return ipNorm(e.name)===k||String(e.name).split(/\s*[\/／]\s*/).some(x=>ipNorm(x)===k)||e.name.includes(" ")&&k.length>1&&(ipNorm(e.name).startsWith(k)||ipNorm(e.name).endsWith(k))};
async function moOpen(name){const person=rtype(name)==="person",mem=ipOf(name);qaOpen();QA.ctx=name;QA.mode="ip";QA.q=name;QA.ip=name;QA.ipty=rtype(name);const X=QA.ix;X.q=X.rq=name;qaBody();const my=++QA.seq;X.busy=true;X.err=false;ixRes();let w=[],ents=null,bad=0;const safe=p=>p.catch(()=>{bad++;return[]}),live=()=>QA&&my===QA.seq;
 if(person){ents=await ixFind(name).catch(()=>{bad++;return[]});if(!live())return;const hit=ents.filter(e=>moName(e,name)),one=[...new Map(hit.map(e=>[e.src,e]).reverse()).values()].reverse();
  if(!one.length){X.ents=ents;X.err=!!bad;X.busy=false;return ixRes()}w=(await Promise.all(one.map(e=>safe(moPerson(e))))).flat()}
 else{const[a,b,c,d]=await Promise.all([safe(moRel(name,mem)),safe(moCol(name,mem)),safe(moShow(name,mem)),safe(moMore(name))]),show=[...c.map(o=>o.x),...(c.own||[])];
  /* 影集的季數已經查過，其他來源的同一部不再列 */
  w=[...a,...b,...c,...d.filter(o=>o.g==="a"||o.x.f.kind==="電影"||!show.some(s=>[s.title,s.f.orig].some(n=>[o.x.title,o.x.f.orig].some(m=>cvNorm(m)===cvNorm(n)))))]}
 if(!live())return;w=await moZh(moDed(w));if(!live())return;
 moPut(w,{name,ents,err:bad&&!w.length,person})}
/* 已經在這個系列的不列；資料庫有但不在系列裡的先勾選，加入時只會加進系列 */
function moPut(w,{name,ents,err,person}){const X=QA.ix,have=o=>o.x.part?null:D.items.find(i=>moEq(i,o.x))||(o.x.f.kind!=="電影"&&o.x.f.fmt!=="劇場版"&&D.items.find(i=>/\sS\d+$/i.test(i.title)&&[moBase(i.title),moBase(i.orig)].some(n=>[o.x.title,o.x.f.orig].some(m=>cvNorm(m)===cvNorm(n)))))||null;
 const l=w.map(o=>[o,have(o)]).filter(([,h])=>!h||!(h.series||[]).includes(name));l.sort((a,b)=>moSort(a[0],b[0]));
 X.ents=ents;X.ent={name,mo:true};X.works=l.map(o=>o[0]);X.have=l.map(o=>o[1]);X.sel=new Set(l.map((o,i)=>o[1]||!person&&!o[0].opt?i:-1).filter(i=>i>=0));X.done=new Map();X.busy=false;X.err=!!err;ixRes()}
ixRes=(base=>function(){base();if(!QA||!QA.ctx)return;const h=$("#qat");if(h)h.innerHTML=tx(moTxt(QA.ctx));const X=QA.ix,r=qam.querySelector(".ixr");if(!r||!X.works||!X.ent||!X.ent.mo)return;const b=r.querySelector("[data-ixback]");if(b&&!(X.ents&&X.ents.length))b.remove();
 X.works.forEach((w,i)=>{if(!w.x.miss)return;const c=r.querySelector(`[data-ixck="${i}"]`),m=c&&c.closest(".qai").querySelector(".lkx .meta");if(m)m.textContent+=` · 缺第 ${w.x.miss.join("、")} 季`});
 if(!X.works.length&&!X.err)r.querySelector(".qam").innerHTML=tx("沒有找到其他作品。")})(ixRes);
/* ---------- 加入作品：三個畫面同一套排法。輸入、狀態、系列和平台、結果、底列，切換時字留著 ---------- */
const UQ=[["one","qaM1"],["ip","qaM3"],["list","qaM2"]];
function qaBody(){const box=qam.querySelector(".qabox"),b=qam.querySelector(".qabody"),tb=qam.querySelector(".qatabs"),m=QA.mode,k=UQ.findIndex(x=>x[0]===m);box.classList.toggle("wide",m!=="one");
 if(tb.children.length!==3)tb.innerHTML=UQ.map(([v,l])=>`<button class="qatab" data-qamode="${v}" role="tab">${tx(t(l))}</button>`).join("");
 [...tb.children].forEach((c,i)=>{c.classList.toggle("on",i===k);c.setAttribute("aria-selected",i===k)});
 const go=(a)=>`<button class="qago" ${a} title="${esc(t("qaGo"))}" aria-label="${esc(t("qaGo"))}">${ico("search",t("qaGo"))}</button>`;
 b.innerHTML=(m==="one"?`<div class="qaf"><input class="qaq" type="search" value="${esc(QA.q)}" placeholder="${esc(t("qaPh"))}" aria-label="${esc(t("qaPh"))}">${go("data-qago")}</div>`
  :m==="ip"?`<div class="qaf"><input class="qaq2" data-ixq type="search" value="${esc(QA.ix.q)}" placeholder="${esc(t("ixPh"))}" aria-label="${esc(t("ixPh"))}">${go("data-ixgo")}</div>`
  :`<div class="qaf ml"><textarea class="qalt" data-lst rows="4" placeholder="${esc(t("qaLPh"))}" aria-label="${esc(t("qaM2"))}">${esc(QA.ls.text)}</textarea>${go("data-lsgo")}</div>`)
  +`<div class="qaset"></div><div class="qarz ${m==="one"?"qar":m==="ip"?"ixr":"qalr"}"></div><div class="qafoot"></div>`;
 qaSetDraw();m==="one"?qaRes():m==="ip"?ixRes():lsRows();
 setTimeout(()=>{const q=QA&&QA.mode===m&&!PV&&b.querySelector(".qaq,.qaq2,.qalt");if(q){q.focus({preventScroll:true});if(q.value)q.setSelectionRange(q.value.length,q.value.length)}},30)};
function qaSetDraw(){const s=qam.querySelector(".qaset");if(!s)return;const a=document.activeElement,f=a&&s.contains(a)&&a.matches("[data-qaip]")?a.selectionStart:-1;
 s.innerHTML=`<div class="qast">${qaStRow()}</div><input class="pki qaip" data-qaip list="qaipl" value="${esc(QA.ip)}" placeholder="關聯（選填）" aria-label="${esc(pn("series"))}"><datalist id="qaipl">${P("series").o.map(o=>`<option value="${esc(o[0])}"></option>`).join("")}</datalist>
 <div class="qarow" role="group" aria-label="${esc(pn("platforms"))}">${P("platforms").o.map(o=>`<button class="qas${QA.pf.includes(o[0])?" on":""}" data-qapf="${esc(o[0])}" aria-pressed="${QA.pf.includes(o[0])}">${tx(o[0])}</button>`).join("")}</div>`;
 if(QA.mode==="one")uStat();if(f>=0){const i=s.querySelector("[data-qaip]");i.focus({preventScroll:true});i.setSelectionRange(f,f)}};
/* 搜尋一部時，評分和日期跟著狀態出現 */
function uStat(){const s=qam.querySelector(".qast");if(s)qaRes()}
/* 貼上清單的結果列，跟另外兩個畫面同一種樣子 */
function lsRow(r,i,showR,dk){const c=r.cands[r.pick],needK=!r.busy&&(r.pick<0||c&&c.g==="w"),dis=r.added?" disabled":"",sel=(attr,val,opts,l)=>`<label class="dsl"><span>${tx(val)}</span>${ico("updn")}<select ${attr} aria-label="${esc(l)}"${dis}>${opts}</select></label>`;
 const lab=x=>[x.title,x.orig&&x.orig!==x.title?x.orig:"",x.sub,"· "+x.src].filter(Boolean).join("  "),opts=r.cands.map((x,j)=>`<option value="${j}"${j===r.pick?" selected":""}>${esc(lab(x))}</option>`).join("")+`<option value="-1"${r.pick<0?" selected":""}>${esc(t("qaLRaw",r.q))}</option>`;
 const im=c&&c.x&&c.x.img;return`<div class="qai qali ckd${r.added?" done":""}">${r.added?"<span></span>":`<input type="checkbox" data-lon="${i}"${r.on?" checked":""}${r.busy?" disabled":""} aria-label="${esc(r.q)}">`}<span class="lkc">${im?`<img src="${esc(im)}" alt="" loading="lazy">`:""}</span><span class="lkx"><span class="lkt">${tx(c?c.title:r.q)}</span>${r.busy?`<span class="meta">\u00a0</span>`:`<span class="meta">${sel(`data-lpick="${i}"`,c?[c.sub,c.src].filter(Boolean).join(" · "):"不使用搜尋結果",opts,r.q)}${needK?sel(`data-lkind="${i}"`,r.kind,QA_KINDS.map(k=>`<option${k===r.kind?" selected":""}>${k}</option>`).join(""),pn("kind")):""}${r.have&&!r.added?`<span>${tx(t("qaHave",pad(r.have.no)))}</span>`:""}</span>`}</span>
 <span class="qab">${showR?`<input class="pvra" data-lrt="${i}" value="${esc(r.rt)}" placeholder="評分" inputmode="decimal" aria-label="${esc(t("qaRate"))}"${dis}>`:""}${dk?`<input class="pvra dt" data-ldt="${i}" value="${esc(r.dt)}" placeholder="${esc(t("qaLDt"))}" title="2026-12-23" aria-label="${esc(t(dk))}"${dis}>`:""}${r.added?`<button data-qaopen="${esc(r.added)}">${tx(t("qaOpenIt"))}</button>`:""}</span></div>`};
function lsRows(){const L=QA.ls,box=qam.querySelector(".qalr");if(!box)return;const st=QA.st,showR=st==="已完成",dk=showR?"qaEnd":st==="進行中"?"qaStart":"",go=qam.querySelector("[data-lsgo]");if(go)go.disabled=L.busy;
 box.innerHTML=(L.busy?`<div class="qalprog">${winBusy((L.rows.find(r=>r.busy)||{}).q||"",pgBar("ls",L.done,L.rows.length))}</div>`:"")+(L.rows.length?`<div class="card">`+(l=>l.length>1?ckAll("data-lsall",l.every(r=>r.on),l.filter(r=>r.on).length,l.length):"")(L.rows.filter(r=>!r.added&&!r.busy))+L.rows.map((r,i)=>lsRow(r,i,showR,dk)).join("")+`</div>`:`<div class="qam"><p>每行一個片名，一次搜尋多部作品。</p></div>`);lsFoot()};
qam.addEventListener("change",e=>{if(QA&&e.target.matches("[data-lkind]"))lsRows()});
qam.addEventListener("keydown",e=>{if(QA&&e.target.matches(".qalt")&&e.key==="Enter"&&(e.metaKey||e.ctrlKey)){e.preventDefault();lsGo()}});

/* 切換：把目前輸入的字帶過去；字變了，那邊的舊結果就不留 */
qaRun=(base=>function(){QA.rq=QA.q.trim();return base()})(qaRun);
/* 輸入的清單還沒加入，或改過要加入哪些作品時，先問再關 */
winReg(qam,{l:"加入作品",shut:()=>qaClose(),dirty:()=>QA&&(QA.ls.text.trim()&&!(QA.ls.rows.length&&QA.ls.rows.every(r=>r.added))?["捨棄這份清單？","輸入的片名不會保留。"]:QA.ix.works&&QA.ix.hand&&QA.ix.sel.size&&[...QA.ix.sel].some(i=>!QA.ix.done.has(i))?["捨棄選取的作品？","選取的作品不會加入。"]:0)});
ixGo=(base=>function(){QA.ix.rq=(QA.ix.q||"").trim();return base()})(ixGo);
function uCarry(to){const L=QA.ls,ln=L.text.split("\n").map(s=>s.trim()).filter(Boolean),cur=QA.mode==="one"?QA.q:QA.mode==="ip"?QA.ix.q:ln[0]||"",v=cur.trim();
 if(to==="one"){QA.q=cur;if(QA.res&&QA.rq!==v){QA.res=null;QA.sel=new Set()}}
 else if(to==="ip"){QA.ix.q=cur;if(QA.ix.rq!==v){QA.ix.works=null;QA.ix.ents=null}}
 else if(ln.length<2){L.text=cur;if(L.rows.length&&!L.rows.some(r=>r.q===v))L.rows=[]}
 QA.seq++;QA.busy=L.busy=QA.ix.busy=false;L.rows=L.rows.filter(r=>!r.busy)}
qam.addEventListener("click",e=>{const b=e.target.closest("[data-qamode]");if(!b||!QA)return;e.stopImmediatePropagation();if(b.dataset.qamode!==QA.mode)uSwitch(b.dataset.qamode)},true);
qam.addEventListener("keydown",e=>{if(!QA||!e.target.closest(".qatabs")||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();const k=UQ.findIndex(x=>x[0]===QA.mode)+(e.key==="ArrowLeft"?-1:1);if(UQ[k])uSwitch(UQ[k][0])});
/* 動畫：共用的部分移到新位置，輸入和結果往同一個方向淡入，視窗高度跟著變 */
function uSwitch(to){const box=qam.querySelector(".qabox"),b=qam.querySelector(".qabody"),dir=UQ.findIndex(x=>x[0]===to)>UQ.findIndex(x=>x[0]===QA.mode)?1:-1,mo=!noMotion();for(const a of box.getAnimations({subtree:true}))if(a.id==="uni")a.finish();
 const bt=()=>box.getBoundingClientRect(),top=s=>{const e=b.querySelector(s);return e?e.getBoundingClientRect().top-bt().top+box.scrollTop:null},h0=bt().height,s0=top(".qaset"),i0=b.querySelector(".qaf").offsetHeight;
 uCarry(to);QA.mode=to;box.scrollTop=0;qaBody();if(!mo)return;
 const E="cubic-bezier(.3,.7,.2,1)",an=(e,k,d=320)=>{if(e){const a=e.animate(k,{duration:d,easing:E});a.id="uni"}},h1=bt().height,s1=top(".qaset"),q=b.querySelector(".qaf");
 if(Math.abs(h1-h0)>1)an(box,[{height:h0+"px",overflow:"hidden"},{height:h1+"px",overflow:"hidden"}]);
 if(s0!=null&&Math.abs(s1-s0)>1)an(b.querySelector(".qaset"),[{transform:`translateY(${s0-s1}px)`},{transform:"none"}]);
 if(Math.abs(q.offsetHeight-i0)>1)an(q,[{height:i0+"px"},{height:q.offsetHeight+"px"}]);
 an(q.firstElementChild,[{opacity:0},{opacity:1}],240);for(const s of[".qarz",".qafoot"])an(b.querySelector(s),[{opacity:0,transform:`translateX(${dir*28}px)`},{opacity:1,transform:"none"}])}

/* 選項列：多出來的列淡入，下方的內容和視窗高度跟著移動 */
{let dep=0;const KS=["qas","qadt","qapf","qart"],E="cubic-bezier(.3,.7,.2,1)",rows=()=>[...qam.querySelectorAll(".qaset .qarow")].map(r=>[KS.find(k=>r.querySelector(`[data-${k}]`)),r]),
 flip=()=>[["ip",qam.querySelector(".qaset .qaip")],["pf",(rows().find(r=>r[0]==="qapf")||[])[1]],["rz",qam.querySelector(".qarz")]].filter(x=>x[1]),
 snapQ=()=>{const box=qam.querySelector(".qabox"),R=rows();if(!box||!R.length)return null;const bt=box.getBoundingClientRect(),y0=bt.top-box.scrollTop,a=document.activeElement,fk=a&&a.closest(".qaset")&&KS.find(k=>a.dataset[k]!=null);
  return{h:bt.height,m:QA&&QA.mode,rows:new Set(R.map(r=>r[0])),top:Object.fromEntries(flip().map(([k,e])=>[k,e.getBoundingClientRect().top-y0])),sx:(R.find(r=>r[0]==="qapf")||[0,{}])[1].scrollLeft,fk:fk&&`[data-${fk}="${CSS.escape(a.dataset[fk])}"]`}},
 play=(e,k,o={})=>{const a=e.animate(k,{duration:320,easing:E,...o});a.id="uni"},
 wrap=base=>function(){if(dep||!QA)return base.apply(this,arguments);dep++;const s=snapQ();let r;try{r=base.apply(this,arguments)}finally{dep--}if(!s||!QA)return r;if(s.sx){const x=rows().find(r=>r[0]==="qapf");if(x)x[1].scrollLeft=s.sx}if(QA.mode!==s.m)return r;
  if(s.fk&&!qam.contains(document.activeElement)){const f=qam.querySelector(".qaset "+s.fk);if(f)f.focus({preventScroll:true})}
  if(noMotion()||PV)return r;const box=qam.querySelector(".qabox"),R=rows();
  for(const[k,el]of R)if(!s.rows.has(k))play(el,[{opacity:0,transform:"translateY(-8px)"},{opacity:1,transform:"none"}]);
  const h=box.getBoundingClientRect().height;if(Math.abs(h-s.h)>1)play(box,[{height:s.h+"px",overflow:"hidden"},{height:h+"px",overflow:"hidden"}]);
  const y0=box.getBoundingClientRect().top-box.scrollTop;for(const[k,e]of flip()){const d=s.top[k]-(e.getBoundingClientRect().top-y0);if(s.top[k]!=null&&Math.abs(d)>1&&Math.abs(d)<400)play(e,[{transform:`translateY(${d}px)`},{transform:"none"}])}
  return r};
 qaSetDraw=wrap(qaSetDraw);qaRes=wrap(qaRes)}

/* ---------- 確認加入 ----------
   一次加入多部，或同時會更新現有作品時，按 OK 後先列出全部，再按一次 ✓ 才寫入。版面和「確認匯入」一樣。
   返回時回到卡片；按一列打開那張卡片；圓形和卡片右上角的圓形是同一個設定 */
const pzm=dxModal("pzm","確認加入");winReg(pzm,{shut:()=>pzm.classList.remove("open"),busy:()=>!!PV&&!!PV.busy});
/* 一部現有作品會多出哪些系列和平台 */
const pvUpL=(it,ip)=>{const c={series:[...(it.series||[])],platforms:[...(it.platforms||[])]};if(QA)qaTag(c,ip);return[...c.series.filter(n=>!(it.series||[]).includes(n)).map(n=>["關聯",n]),...c.platforms.filter(n=>!(it.platforms||[]).includes(n)).map(n=>["平台",n])]};
const pzBox=(k,on,n,h)=>`<div class="bfw${on?"":" off"}" data-pzw="${k}">${ckB(`data-pzc="${k}"`,on,n)}${h}</div>`;
function pzRow(k){const[g,i]=[k[0],+k.slice(1)];if(g==="u"){const h=PV.up2[i],n=nm(h.it);return pzBox(k,!h.off,n,`<div class="bfs">${winPic(cvOf(h.it))}<span class="bfx"><b>${tx(n)}</b><small>${imBits(h.l.map(([a,b])=>`加入${a} ${b}`))}</small></span></div>`)}
 const e=PV.list[i],it=e.d,S=pvS(e),n=nm(it),v=pvView(e),on=pvN(e)>0,ms=unfinished(it)?missing(it).map(pn).join("、"):"",hv=!(S&&S.some(s=>s.have))&&qaHave([it.orig,it.title].filter(Boolean)),w=hv?`請確認：資料庫已有「${nm(hv)}」`:ms?`缺少資料：${ms}`:"";
 return pzBox(k,on,n,`<button class="bfs" data-pze="${i}">${winPic(e.cv)}<span class="bfx"><b>${tx(n)}</b>${w?`<small class="bfq">${ico("warn")}<span>${tx(w)}</span></small>`:""}<small>${imBits([it.kind==="動畫"?it.fmt||it.kind:it.kind,yOf(it.release),it.region,S?`${S.filter(s=>s.on).length} 季`:+it.eps>1?it.eps+" 集":""])||"沒有其他資料"}</small><small>${imBits([v.status||"各季狀態不同",v.rating!=null?v.rating.toFixed(1)+" 分":"",imMore(relSort([...(it.series||[]),...srOn(e)]),2,"個關聯")])}</small></span>${ico("next")}</button>`)}
const pzSet=(k,on)=>{const i=+k.slice(1);if(k[0]==="u")PV.up2[i].off=!on;else{const e=PV.list[i],S=pvS(e);e.on=on;if(on&&S&&!S.some(s=>s.on))S.forEach(s=>{s.on=!s.have});pvDraw(i)}},pzOn=k=>k[0]==="u"?!PV.up2[+k.slice(1)].off:pvN(PV.list[+k.slice(1)])>0;
const pzKs=g=>(g==="u"?PV.up2:PV.list).map((_,i)=>g+i);
function pzHead(){if(!PV||!pzm.classList.contains("open"))return;const box=pzm.firstElementChild,n=PV.list.reduce((a,e)=>a+pvN(e),0),u=pvUp(PV).length,a=document.activeElement,k=box.contains(a)&&["dxx","dxok"].find(k=>a.dataset[k]!=null);
 box.querySelector(".nfh").outerHTML=dxHd("確認加入",PV.busy?"正在取得資料⋯":[n?`加入 ${n} 部`:"",u?`更新 ${u} 部`:""].filter(Boolean).join("，")||"沒有選取","加入",{back:true,off:PV.busy||!n&&!u});box.querySelector("[data-dxx]").disabled=!!PV.busy;
 for(const g of"au"){const b=box.querySelector(`[data-pza="${g}"]`),l=pzKs(g);if(b)b.parentNode.outerHTML=ckAll(`data-pza="${g}"`,l.every(pzOn),l.filter(pzOn).length,l.length)}
 for(const o of box.querySelectorAll("[data-pzw]")){const h=pzRow(o.dataset.pzw);if(o._h===h)continue;const f=o.contains(document.activeElement)&&["pzc","pze"].find(k=>document.activeElement.dataset[k]!=null);const t=document.createElement("template");t.innerHTML=h;const x=t.content.firstElementChild;x._h=h;o.replaceWith(x);if(f)x.querySelector(`[data-${f}]`).focus({preventScroll:true})}
 const f=k&&box.querySelector(`[data-${k}]`);if(f&&!f.disabled)f.focus({preventScroll:true})}
function pzOpen(){srUp();PV.up2=PV.upd.filter(h=>h.l.length);const same=PV.upd.filter(h=>!h.l.length),sec=(g,t)=>{const l=pzKs(g);return l.length?`<section class="tgs"><div class="tgh"><h3>${tx(`${t} ${l.length} 部`)}</h3></div><div class="card">${l.length>1?`<div class="pkh"><button data-pza="${g}"></button></div>`:""}${l.map(pzRow).join("")}</div></section>`:""};
 pzm.firstElementChild.innerHTML=dxHd("確認加入","","加入",{back:true})+`<div class="nfsc">${sec("a","新作品")}${sec("u","更新現有作品")}${same.length?`<div class="card imr"><details class="iml"><summary class="fr"><span>已在資料庫，不需變更</span><span class="fv">${same.length} 部</span>${ico("down")}</summary><p>${tx(same.map(h=>nm(h.it)).join("、"))}</p></details></div>`:""}</div>`;
 pzm.classList.add("open");pzHead()}
pzm.addEventListener("click",e=>{const x=e.target;if(!PV||PV.busy)return;const d=k=>{const b=x.closest(`[data-${k}]`);return b&&b.dataset[k]};
 if(x.closest("[data-dxok]"))return void pvAdd(true);
 let v=d("pza");if(v){const l=pzKs(v),on=!l.every(pzOn);for(const k of l)pzSet(k,on);srRe();pvHead();const b=pzm.querySelector(`[data-pza="${v}"]`);if(b)b.focus({preventScroll:true});return}
 v=d("pzc");if(v){pzSet(v,!pzOn(v));srRe();return pvHead()}
 v=d("pze");if(v!=null){pzm.classList.remove("open");pvGo(+v,true);pvAt(+v)}});
/* ---------- 新增和編輯系列：在同一個清單裡勾選多部作品 ---------- */
/* 打開時先記下原本的樣子（IPTOP）：✕ 還原，✓ 才算完成，整個視窗只算一次復原 */
let IPQ="",IPFIX=null,IPSNAP=null,IPTOP=null,IPED="";
const ipSig=()=>JSON.stringify([D.items.filter(i=>(i.series||[]).includes(IPN)).map(i=>i.id).sort(),IPN,(ipMeta()[IPN]||{}),(P("series").o.find(o=>o[0]===IPN)||[])[1]]);
/* 視窗裡的每一步都併進打開時的那一次 */
function ipFold(){const i=HIST.lastIndexOf(IPTOP);if(IPTOP!=null&&i>=0)HIST.length=i+1}
const ipHas=i=>(i.series||[]).includes(IPN),ipNewOn=()=>IPNET;
let IPNET=false,ipTyped=false;
/* 已選的排前面；名稱裡有系列名稱的接著；其餘照加入順序，新的在前。勾選時順序不變，免得跳來跳去 */
function ipList(){const q=cvNorm(IPQ),nf=$("#ipbox [data-ipname]"),nv=(nf?nf.value:IPN).trim(),nm=nv===IPNEW?"":cvNorm(nv),hit=i=>nm.length>1&&[i.title,i.orig].some(s=>cvNorm(s).includes(nm)),k=[nv,IPQ].join("\n");
 if(!IPFIX||IPFIX.k!==k)IPFIX={k,ids:D.items.filter(i=>!q||[i.title,i.orig,...(i.series||[]).filter(x=>x!==IPN)].some(s=>cvNorm(s).includes(q))).sort((a,b)=>ipHas(b)-ipHas(a)||hit(b)-hit(a)||(ipHas(a)||hit(a)?tkey(a.release)-tkey(b.release):0)||(b.no||0)-(a.no||0)).map(i=>i.id)};return IPFIX.ids.map(find).filter(Boolean)}
function ipDrawL(){const box=$("#ipbox .ipl");if(!box)return;const l=ipList(),n=D.items.filter(ipHas).length,y=box.scrollTop,c=$("#ipbox .ipc");if(c)c.textContent=n?`已選取 ${n} 部`:"沒有選取";
 box.innerHTML=(l.length&&IPQ.trim()?ckAll("data-ipall",l.every(ipHas)):"")+l.map(i=>ckRow(`data-ipt="${esc(i.id)}"`,ipHas(i),winPic(cvOf(i)),nm(i),[i.kind,yOf(i.release),(i.series||[]).filter(s=>s!==IPN).join("、")].filter(Boolean).join(" · "))).join("")||`<p class="meta ipnone">${tx(D.items.length?"資料庫中沒有符合的作品":"資料庫中沒有作品")}</p>`;box.scrollTop=y}
function ipSug(){IPQ=$("#ipbox [data-ipq]").value;const b=$("#ipbox .ipl");b.scrollTop=0;ipDrawL()};
/* 連續勾選只算一次復原 */
function ipSet(its,on){its=its.filter(i=>ipHas(i)!==on);if(!its.length)return; for(const i of its)i.series=on?[...(i.series||[]),IPN]:i.series.filter(s=>s!==IPN);save();render();if(peekId)renderPeek();ipDrawL()}
/* 輸入名稱時，名稱相符的作品排到前面；離開名稱欄時不重畫，免得剛按下的作品被換掉 */
$("#ipm").addEventListener("input",e=>{if(e.target.matches("[data-ipname]")){ipNmOk();ipSg();$("#ipbox .ipl").scrollTop=0;ipDrawL()}});
/* 名稱空白時不能完成。名稱已經有了就先說明，按 ✓ 時再問要不要合併 */
const ipDupOf=v=>(v=v.trim())&&v!==IPN&&P("series").o.some(o=>o[0]===v)?v:"";
function ipNmOk(){const v=$("#ipbox [data-ipname]").value.trim(),d=ipDupOf(v),s=!v?"請輸入名稱":d?`已有名稱相同的${ipKind(d)}。按 ✓ 來${IPNET?"加入":"合併"}。`:"",e=$("#ipbox .ipe");if(e.textContent!==s)e.textContent=s;e.hidden=!s;$("#ipbox [data-dxok]").disabled=!v;return!!v}
const ipKind=n=>rtype(n)!=="person"?"系列":roOf(n).includes("stu")?"製作單位":"人物";
/* 打字時列出現有的關聯，和在作品頁加入關聯是同一個選單：選現有的就合併，選最後一列就是新名稱 */
let IPS=null;
const ipSgOff=()=>{if(IPS&&POPS.includes(IPS))closePops("cancel");IPS=null};
function ipSgList(q){const k=tgN(q);if(!k)return[];const rk=n=>{const m=tgN(n);return m===k?0:m.startsWith(k)?1:m.includes(k)?2:m.length>1&&k.includes(m)?3:9},me=ipKind(IPN);
 return P("series").o.map(o=>o[0]).filter(n=>n!==IPN&&ipOf(n).length).map(n=>[rk(n),n]).filter(x=>x[0]<9).sort((a,b)=>a[0]-b[0]||(ipKind(b[1])===me)-(ipKind(a[1])===me)||nameCmp(a[1],b[1])).slice(0,8).map(x=>x[1])}
function ipSg(){const f=$("#ipbox [data-ipname]"),q=f.value.trim(),l=q&&q!==IPN?ipSgList(q):[];if(!l.length)return ipSgOff();
 if(!IPS||!POPS.includes(IPS)){IPS=mkPop('<div class="ol"></div>',f.offsetWidth);IPS.classList.add("ipsg");IPS.addEventListener("mousedown",e=>e.preventDefault());
  IPS.addEventListener("click",e=>{const o=e.target.closest("[data-ips]"),n=e.target.closest("[data-ipsn]");if(!o&&!n)return;const f=$("#ipbox [data-ipname]");ipSgOff();if(n){f.blur();return ipRename(f.value)}f.value=o.dataset.ips;ipNmOk();ipDone()});
  IPS.addEventListener("focusout",e=>{if(!e.relatedTarget||!e.relatedTarget.closest(".ipsg"))setTimeout(()=>{if(IPS&&!IPS.contains(document.activeElement)&&document.activeElement!==f)ipSgOff()},0)})}
 IPS.querySelector(".ol").innerHTML=`<div class="pkg meta">現有的關聯</div>`+l.map(n=>`<button class="op" data-ips="${esc(n)}">${optDisp("series",n)}<span class="opr meta">${ipOf(n).length} 部</span></button>`).join("")+(ipDupOf(q)?"":`<div class="pkg meta">新名稱</div><button class="op" data-ipsn><span class="rel">${ico("plus")}<span>${IPNET?"新增":"改名為"}「${tx(q)}」</span></span></button>`);
 place(IPS,f.getBoundingClientRect(),false,f)}
$("#ipm").addEventListener("scroll",()=>{if(!IPS||!POPS.includes(IPS))return;const f=$("#ipbox [data-ipname]");if(f)place(IPS,f.getBoundingClientRect(),false,f)},true);
/* 合併前選要保留的名稱：選項就是按鈕，按一次就完成。回傳名稱，取消是空字串。類型和圖片跟著保留的那一個 */
async function joinAsk(from,to){let keep="";const n=new Set([...ipOf(from),...ipOf(to)]).size,ka=ipKind(from),kb=ipKind(to),w=ka===kb?ka:"關聯",b=(x,c)=>`<button data-al="1" data-alk="${esc(x)}" class="${c}"><span>${tx(`保留「${x}」`)}</span></button>`;
 const r=ask(`合併這兩個${w}？`,`${n} 部作品會合併成一個${w}。${ka!==kb?"類型以保留的關聯為準。":""}`,"合併"),g=alm.querySelector(".alb");g.classList.add("st");g.innerHTML=b(to,"pri")+b(from,"")+'<button data-al="0">取消</button>';
 g.addEventListener("click",e=>{const x=e.target.closest("[data-alk]");if(x)keep=x.dataset.alk});return await r?keep:""}
/* 同名：問過才合併，整個視窗仍然只算一次還原，回傳留下的名稱。取消就回到名稱欄，輸入的名稱留著 */
async function ipDupAsk(to){const nw=IPNET,from=IPN,a=ipOf(from),w=ipKind(to);let keep=to;
 if(nw){const x=[a.length?`選取的 ${a.length} 部作品會加入這個${w}。`:`已有名稱相同的${w}。`];if(ipTyped&&ipKind(from)!==w)x.push(`類型維持「${w}」。`);if(!await ask(a.length?`加入「${to}」？`:`使用現有的「${to}」？`,x.join(""),a.length?"加入":"使用"))keep=""}else keep=await joinAsk(from,to);
 if(!keep){const f=$("#ipbox [data-ipname]");if(f&&$("#ipm").classList.contains("open")){f.focus();f.select()}return""}
 if(IPN!==from||!$("#ipm").classList.contains("open")||!P("series").o.some(o=>o[0]===to))return"";const drop=keep===to?from:to;
 let i=HIST.lastIndexOf(IPTOP);if(i<0){snap();i=HIST.length-1}HIST.length=i+1;
 if(CV.get(ipK(drop))&&!CV.get(ipK(keep))){const l=[];l.swap=true;l.add=[ipK(keep)];CVT.set(++cvtN,l);HIST[i]=HIST[i].slice(0,-1)+`,"cv":${cvtN}}`}
 const old=nw?"":JSON.parse(IPED)[1],none=nw&&!a.length&&!ipNote(from);ipJoin(drop,keep);IPUN={s:HIST[i],a:old,b:keep};
 IPN=keep;IPTOP=null;IPNEW=null;IPNET=false;$("#ipm").classList.remove("open");ipChanged();if(none)HIST.length=i;return keep}
/* 還原改名或合併時，回到原本那一頁 */
let IPUN=null;
undo=(base=>function(){const u=IPUN;if(u&&u.a&&HIST.length&&HIST[HIST.length-1]===u.s){if(IPV===u.b)IPV=u.a;IPUN=null}return base.apply(this,arguments)})(undo);
$("#ipm").addEventListener("click",e=>{if(!e.target.closest("[data-ipqx]"))return;e.preventDefault();const i=$("#ipbox [data-ipq]");i.value="";i.focus();ipSug()});
function ipCancel(){const i=HIST.lastIndexOf(IPTOP),same=ipSig()===IPED&&!IPNET;IPTOP=null;IPNEW=null;IPNET=false;$("#ipm").classList.remove("open");if(i<0)return;if(same)HIST.length=i;else{HIST.length=i+1;/* 改過名稱時，頁面也跟著回去 */const o=IPED&&JSON.parse(IPED)[1];if(o&&o!==IPN){if(IPV===IPN)IPV=o;navRen(IPN,o);IPN=o}undo();$("#toast").classList.remove("on")}}
/* 完成：沒有改動就不留復原 */
async function ipDone(){const ni=$("#ipbox [data-ipname]");if(ni&&!ipNmOk())return;const d=ni&&ipDupOf(ni.value);if(d){const nw=IPNET,n=ipOf(IPN).length;const k=await ipDupAsk(d);if(k)toast(nw?n?`已將 ${n} 部作品加入「${k}」`:`已使用「${k}」`:`已合併為「${k}」`,!nw||n>0);return}
 if(ni)ipRename(ni.value);const nw=IPNET;ipFold();const o=!nw&&IPED&&JSON.parse(IPED)[1];if(o&&o!==IPN)IPUN={s:IPTOP,a:o,b:IPN};if(!nw&&ipSig()===IPED)HIST.length=Math.max(0,HIST.lastIndexOf(IPTOP));IPTOP=null;IPNET=false;$("#ipm").classList.remove("open");ipLeave()}
winReg($("#ipm"),{shut:()=>ipCancel(),dirty:()=>{const ni=$("#ipbox [data-ipname]"),nm=ni&&ni.value.trim()!==IPN;return IPNET?(nm||IPN!==IPNEW||D.items.some(ipHas))&&["捨棄新增的關聯？","選取的作品不會改變。"]:(nm||ipSig()!==IPED)&&["捨棄這次的修改？",`「${JSON.parse(IPED)[1]}」會回到打開前的樣子。`]}});
$("#ipm").addEventListener("click",e=>{const x=e.target,stop=()=>e.stopImmediatePropagation(),o=x.closest("[data-ipt]");
 if(o){stop();const it=find(o.dataset.ipt);if(it)ipSet([it],!ipHas(it));const n=$(`#ipbox [data-ipt="${CSS.escape(o.dataset.ipt)}"]`);if(n)n.focus({preventScroll:true});return}
 if(x.closest("[data-ipall]")){stop();const l=ipList();return ipSet(l,!l.every(ipHas))}
 if(x.closest("[data-ipnet]")){stop();const f=$("#ipbox [data-ipname]"),d=ipDupOf(f.value);if(d)return ipDupAsk(d).then(ok=>{if(ok)moOpen(d)});ipRename(f.value);if(IPN===IPNEW){f.focus();f.select();return toast("請先輸入名稱")}const n=IPN;IPTOP=null;IPNET=false;$("#ipm").classList.remove("open");IPNEW=null;return moOpen(n)}},true);
/* 按住名稱欄再去按 ✕ 時，不先存名稱 */
$("#ipm").addEventListener("mousedown",e=>{if(e.target.closest("[data-dxx]"))e.preventDefault()});
$("#ipm").addEventListener("keydown",e=>{if(e.target.matches("[data-ipq]")&&e.key==="Enter"){e.preventDefault();e.stopImmediatePropagation();const l=ipList();if(l.length)ipSet([l[0]],!ipHas(l[0]))}},true);
/* 系列剛建立、還沒有作品就去網路上找時，先留著這個系列；沒加入任何作品就收掉 */
qaClose=(base=>function(){const c=QA&&QA.ctx;base();if(c&&IPV!==c&&!D.items.some(i=>(i.series||[]).includes(c))&&!ipNote(c)){const p=P("series"),n=p.o.length;p.o=p.o.filter(o=>o[0]!==c);if(p.o.length<n){save();render()}}})(qaClose);
/* ---------- 系列標籤：沒有作品的就一起收掉 ---------- */
let TDT=0;
const tidyBusy=()=>POPS.length||PV||QA||IPNEW||["ipm","alm"].some(i=>$("#"+i).classList.contains("open"));
function tidySeries(){if(tidyBusy())return;const p=P("series");if(!p||!D.items.length)return;const used=new Set(D.items.flatMap(i=>i.series||[])),gone=new Set(p.o.map(o=>o[0]).filter(n=>!used.has(n)&&n!==IPV&&!ipNote(n)));if(!gone.size)return;
 p.o=p.o.filter(o=>!gone.has(o[0]));const m=ipMeta();gone.forEach(n=>delete m[n]);
 for(const v of D.views)if(v.filters)v.filters=v.filters.filter(f=>{if(f.k!=="series"||!Array.isArray(f.v)||!f.v.length)return true;f.v=f.v.filter(x=>!gone.has(x));return f.v.length});
 save();render()}
/* 等選單和視窗都關上才整理，免得勾錯想改回來時標籤已經不見 */
const tidySoon=()=>{clearTimeout(TDT);TDT=setTimeout(tidySeries,350)};
save=(base=>function(){base();tidySoon()})(save);
document.addEventListener("click",tidySoon,true);document.addEventListener("keyup",e=>{if(e.key==="Escape"||e.key==="Enter")tidySoon()},true);tidySoon();
/* ---------- 已存的人物各參與哪些作品。補上關聯會用到 ---------- */
const TGJ={Director:"導演","Series Director":"導演",Writer:"編劇",Screenplay:"編劇",Story:"編劇","Original Story":"原作",Author:"原作",Creator:"原創",Producer:"製作","Executive Producer":"製作","Original Music Composer":"配樂","Director of Photography":"攝影",Editor:"剪輯"},TGV={亞:"亜",惠:"恵",澤:"沢",瀧:"滝",濱:"浜",廣:"広",齋:"斎",邊:"辺",渡邉:"渡辺",櫻:"桜",國:"国",眞:"真",聰:"聡",實:"実",圓:"円",龍:"竜",寬:"寛",﨑:"崎",髙:"高",黑:"黒",藏:"蔵",榮:"栄",壽:"寿",增:"増",德:"徳",彌:"弥",關:"関",戶:"戸",條:"条",橫:"横",來:"来",豐:"豊",鐵:"鉄",靜:"静",學:"学",淺:"浅",繪:"絵",淸:"清",吳:"呉",遙:"遥",瀨:"瀬",賴:"頼",壯:"壮",會:"会",將:"将",邉:"辺"};
const tgN=s=>[...ipNorm(s)].map(c=>TGV[c]||c).join(""),tgPeople=()=>P("series").o.filter(o=>o[1]==="person"&&ipOf(o[0]).length).map(o=>o[0]);
const tgFilm=x=>x.f.kind==="電影"||x.f.fmt==="劇場版",tgSea=(i,x)=>!tgFilm(x)&&/\sS\d+$/i.test(i.title)&&[moBase(i.title),moBase(i.orig)].filter(Boolean).some(n=>[x.title,x.f.orig].some(m=>cvNorm(m)===cvNorm(n)));
const tgRole=w=>{const r=w.g==="m"&&w.x.x;return!r?"":r.job?TGJ[r.job]||"":r.character?"飾演 "+String(r.character).split(/\s*\/\s*/)[0].replace(/\s*\(.*\)$/,""):""};
/* 一個人物的結果：[作品編號, 說明, 是否先勾選]。分季的作品查不到是哪一季，留給使用者勾。動畫電影的配音（vo）不算 */
function tgHits(name,works){const out=new Map(),k=tgN(name);for(const i of D.items)if(!(i.series||[]).includes(name)&&k.length>1&&[i.credits,i.title,i.orig].some(s=>tgN(s).includes(k)))out.set(i.id,[tgN(i.credits).includes(k)?"主創欄":"片名",true]);
 for(const w of works){if(w.vo&&tgFilm(w.x))continue;const few=w.g==="m"&&w.x.x&&w.x.x.media_type==="tv"&&w.x.x.character&&w.x.x.episode_count>0&&w.x.x.episode_count<=2;for(const i of D.items){if((i.series||[]).includes(name)||out.has(i.id))continue;const s=tgSea(i,w.x);if(s||moEq(i,w.x))out.set(i.id,[[tgRole(w),few?`客串 ${w.x.x.episode_count} 集`:""].filter(Boolean).join(" · "),!s&&!few])}}
 return[...out].map(([id,v])=>[id,...v]).sort((a,b)=>String(find(a[0]).release||"9").localeCompare(String(find(b[0]).release||"9")))}
/* 記下有沒有連線失敗或被限制次數；有的話這個人物算沒查完，不能當成找不到 */
let TGB=0;window.fetch=(f0=>async function(u){const h=/anilist|themoviedb|tvmaze/.test(String(u&&u.url||u));try{const r=await f0.apply(window,arguments);if(h&&(r.status===429||r.status>=500))TGB++;return r}catch(e){if(h)TGB++;throw e}})(window.fetch);
async function tgFind(name){TGB=0;const ents=await ixFind(name).catch(()=>{TGB++;return[]}),hit=ents.filter(e=>moName(e,name)),one=[...new Map(hit.map(e=>[e.src,e]).reverse()).values()],w=(await Promise.all(one.map(e=>moPerson(e).catch(()=>[])))).flat();return{w,bad:TGB>0,none:!one.length}}
/* ---------- 關聯的分類：系列、演員、車手、創作者（導演、編劇、作者）、製作單位。一個人可以有多個身分 ---------- */
/* 身分存在 series.meta[名稱].ro；還沒指定的依說明和維基資料判斷，判斷結果只暫存在瀏覽器，不寫進作品資料 */
const RON={cast:"演員",drv:"車手",dir:"導演",wri:"編劇",org:"作者",stu:"製作單位"},ROC={cast:"cast",drv:"drv",dir:"mk",wri:"mk",org:"mk",stu:"stu"},CATS=[["work","系列"],["cast","演員"],["drv","車手"],["mk","創作者"],["stu","製作單位"],["un","未分類"]];
RI.stu='<svg class="ri" viewBox="0 0 24 24" aria-hidden="true"><path d="M2.8 21.2C3.86 19.43 2.73 16.04 5.13 13.63C6.55 12.22 7.96 13.07 9.09 11.94L12.06 14.91C10.93 16.04 11.78 17.45 10.37 18.87C7.96 21.27 4.57 20.14 2.8 21.2zM9.09 11.94C11.64 8.83 15.88 6 18.85 3.59C19.98 2.6 21.4 4.02 20.41 5.15C18 8.12 15.17 12.36 12.06 14.91"/></svg>';
/* 只取最先提到的身分，例如「演員、製片」算演員 */
const ROX=[["cast",/\b(actor|actress|comedian|voice actor)\b|演員|演员|俳優|女優|声優|聲優/i],["drv",/\b(racing|race car|racecar|rally|formula (one|1)) driver\b|車手|车手|レーシングドライバー|ラリードライバー/i],["dir",/\b(director|filmmaker)\b|導演|导演|監督/i],["wri",/\b(screenwriter|scriptwriter|playwright)\b|編劇|编剧|脚本家/i],["org",/\b(manga artist|mangaka|novelist|cartoonist|author|writer)\b|漫畫家|漫画家|小說家|小説家|小说家|原作者|作家/i],["stu",/\b(studios?|production company|animation company|film company)\b|工作室|製作公司|制作公司|制作会社|スタジオ/i]];
const roText=s=>{let b="",p=1e9;for(const[k,r]of ROX){const m=r.exec(s||"");if(m&&m.index<p){p=m.index;b=k}}return b};
const roTry={get(){try{return JSON.parse(localStorage.getItem("kanei-roles"))||{}}catch(e){return{}}},set(n,r){const o=this.get();o[n]=[Date.now(),r];try{localStorage.setItem("kanei-roles",JSON.stringify(o))}catch(e){}}};
let ROG=null;
/* 「車手」要有 F1 作品才出現；沒有的時候照舊算演員 */
const f1Any=()=>D.items.some(i=>[i.title,i.orig,...(i.series||[])].some(s=>/\bformula (1|one)\b|\bF1\b|F1(?=[\u2E80-\u9FFF])/i.test(s||""))),roAll=()=>Object.entries(RON).filter(([r])=>r!=="drv"||f1Any()),roGate=a=>a.includes("drv")&&!f1Any()?[...new Set(a.map(r=>r==="drv"?"cast":r))]:a;
/* 以前 F1 車手存成演員，讀的時候直接當成車手，資料不用改。自己指定成演員的（rx）照指定的 */
const roSet=n=>{const m=ipMeta()[n]||{},a=(m.ro||[]).filter(r=>RON[r]);return a.includes("cast")&&!a.includes("drv")&&!m.rx&&f1Drv(n)?a.map(r=>r==="cast"?"drv":r):roGate(a)};
function roOf(n){if(rtype(n)!=="person")return[];const a=roSet(n);if(a.length)return a;if(f1Drv(n))return["drv"];const x=roText(ipNote(n));if(x)return roGate([x]);ROG=ROG||roTry.get();const g=ROG[n]&&ROG[n][1];return g&&RON[g]?roGate([g]):[]}
const roCats=n=>{if(rtype(n)!=="person")return["work"];const c=[...new Set(roOf(n).map(r=>ROC[r]))];return c.length?c:["un"]};
/* 演員的稱呼看作品：Jet Lag 固定的三位叫「玩家」，其他人叫「來賓」。只改顯示的字，資料裡仍是演員。l 是要看的作品，沒給就看全部 */
const castNm=(n,l=D.items.filter(i=>(i.series||[]).includes(n)))=>{const s=new Set(l.map(i=>jlHas(i)?JLCORE.includes(n)?"玩家":"來賓":RON.cast));if(s.delete(RON.cast)||!s.size)s.add(RON.cast);return[...s].join("、")};
const roLab=(n,rs,l)=>rs.map(r=>r==="cast"?castNm(n,l):RON[r]).join("、"),roName=(n,l)=>rtype(n)!=="person"?"系列":roLab(n,roOf(n),l)||"人物";
/* 製作單位用圓角正方形，人物用圓形。標誌類的圖完整放在底色上：lo 白底，ld 深色底 */
const stuLo=r=>r?" "+r:"",stuC=(n,is=rtype(n)==="person"&&roOf(n).includes("stu"))=>is?" stu"+stuLo(STL.get(CV.get("ip:"+n))):"";
const roIcon=n=>RI[rtype(n)!=="person"?"work":roOf(n).includes("stu")?"stu":"person"];
/* 指定身分：r 是 work 或 RON 的代號；製作單位和系列只能單選 */
function roPut(n,r){const o=P("series").o.find(o=>o[0]===n);if(!o)return;const me=ipMeta(),m={...(me[n]||{})};if(r==="work"){o[1]="work";delete m.ro}else{const was=o[1]==="person"?roOf(n):[];o[1]="person";let a=was.includes(r)?was.filter(x=>x!==r):[...was,r];if(r==="stu")a=["stu"];else a=a.filter(x=>x!=="stu");if(!a.length)a=[r];m.ro=Object.keys(RON).filter(x=>a.includes(x))}
 if(f1Key(n)&&m.ro&&m.ro.includes("cast")&&!m.ro.includes("drv"))m.rx=1;else delete m.rx;
 if(Object.keys(m).length)me[n]=m;else delete me[n]}
const roAdd=(n,r)=>{if(r==="cast"&&roOf(n).includes("drv"))return;/* 車手在作品裡出現，不另外算演員 */if(!roSet(n).includes(r)&&!(roOf(n).includes(r)&&!roSet(n).length))roPut(n,r)};
/* 沒有身分的人物去查維基資料的簡介，查到就歸類；查不到的十四天後再試 */
let ROB=false;const ROS=new Set();
async function roFind(n){const cj=/[^\x00-\x7f]/.test(n),ids=[];let err=0;for(const h of cj?["ja.wikipedia.org","zh.wikipedia.org"]:["en.wikipedia.org"])try{const r=await wikiQ(h,{action:"query",titles:n,prop:"pageprops",redirects:"1"});for(const p of(r&&r.query&&r.query.pages)||[]){const x=p.pageprops;if(x&&x.wikibase_item&&!("disambiguation"in x))ids.push(x.wikibase_item)}}catch(e){err++}
 if(!ids.length)return err?null:"";try{const r=await cvJSON(WD+new URLSearchParams({action:"wbgetentities",ids:[...new Set(ids)].join("|"),props:"descriptions",languages:"en|ja|zh|zh-hant|zh-tw",format:"json",origin:"*"}));for(const e of Object.values((r&&r.entities)||{}))for(const l of["en","zh-tw","zh-hant","zh","ja"]){const x=roText(((e.descriptions||{})[l]||{}).value);if(x)return x}}catch(e){return null}return""}
async function roAuto(){if(ROB)return;ROB=true;const c=roTry.get();for(const o of P("series").o.slice()){const n=o[0];if(o[1]!=="person"||ROS.has(n)||roOf(n).length||!ipOf(n).length||c[n]&&Date.now()-c[n][0]<12096e5)continue;if(V().id!=="ip"&&STATS!=="graph")break;ROS.add(n);const r=await roFind(n);if(r!=null){roTry.set(n,r);ROG=null;if(r)render()}await sleep(350)}ROB=false}

/* ---------- 主創併進關聯 ---------- */
const CRR=[["stu",/^(アニメーション制作|動畫製作|動畫公司|製作公司|製作單位|制作|製作|工作室)$/],["dir",/^(導演|監督)$/],["wri",/^(編劇|脚本)$/],["org",/^(原作|作者|漫畫|小說)$/],["cast",/^(主演|演員|出演|キャスト)$/]];
/* 「編劇 A／B、C」：斜線分段，頓號分人；沒寫身分的，動畫算製作單位，其他算演員 */
function crParse(it){const out=[];for(const g of String(it.credits||"").split(/[／;；\n]/)){const m=/^\s*(\S+?)\s*[:：\s]\s*(.+)$/.exec(g),r=m&&CRR.find(([,x])=>x.test(m[1])),ro=r?r[0]:it.kind==="動畫"?"stu":"cast";for(const n of(r?m[2]:g).split(ro==="stu"?/[、,，×]/:/[、,，]/)){const v=n.trim();if(v&&!out.some(o=>o.n===v&&o.r===ro))out.push({n:v,r:ro})}}return out}
const stKey=n=>{const a=ipNorm(n),b=ipNorm(String(n).toLowerCase().replace(/\b(films?|animation|studios?|entertainment|productions?|inc|co|ltd)\b/g," "));return b.length>1?b:a};
/* 已有的名稱：同名或只差異體字；製作單位再忽略 Studio、Films 這類字，電視公司忽略 Television、Network */
const tvKey=n=>ipNorm(String(n).toLowerCase().replace(/\b(television|network|tv)\b/g," "));
function crHave(n,r){const k=tgN(n),pe=P("series").o.filter(o=>o[1]==="person").map(o=>o[0]);return pe.find(x=>x===n)||pe.find(x=>tgN(x)===k)||(r==="tv"?pe.find(x=>roOf(x).includes("stu")&&tvIs(x)&&tvKnow(x)===tvKnow(n)&&!!tvKnow(n)&&!/ \([A-Z]{2}\)$/.test(x+n)):r==="stu"?pe.find(x=>roOf(x).includes("stu")&&(stKey(x)===stKey(n)||tvKey(n).length>1&&tvKey(x)===tvKey(n))):"")||""}
/* 可能是同一個人的另一種寫法：同一部作品裡，前兩個字相同 */
const crLike=(n,it)=>/^[\u3400-\u9fff]{2}/.test(n)&&(it.series||[]).find(x=>rtype(x)==="person"&&x!==n&&tgN(x).slice(0,2)===tgN(n).slice(0,2))||"";
function crTag(it,n,r){const tv=r==="stu"&&TVNEW.has(n),have=crHave(n,tv?"tv":r),p=P("series");let x=have||n;if(!have){const o=p.o.find(o=>o[0]===n);if(o){if(!(it.series||[]).includes(n))it.series=[...(it.series||[]),n];return n}p.o.push([n,"person"])}roAdd(x,r);if(tv&&!tvKnow(x)){const me=ipMeta();me[x]={...(me[x]||{}),tv:1}}if(!(it.series||[]).includes(x))it.series=[...(it.series||[]),x];return x}
function crMove(it){if(!String(it.credits||"").trim())return false;for(const c of crParse(it))crTag(it,c.n,c.r);it.credits="";return true}
/* 之後抓到的主創直接變成關聯；原本就有的留給使用者確認 */
const CR0=new Set(D.items.filter(i=>i.credits).map(i=>i.id+"\n"+i.credits));
save=(base=>function(){for(const i of D.items)if(i.credits&&!CR0.has(i.id+"\n"+i.credits))crMove(i);return base.apply(this,arguments)})(save);
pvOpen=(base=>function(list,o={}){const sch=o.sch||JSON.stringify(D.schema);for(const e of list)crMove(e.d);return base(list,{...o,sch})})(pvOpen);
ixPick=(base=>async function(i){const e=QA&&QA.ix.ents&&QA.ix.ents[i];if(e){const r=e.src==="as"||e.src==="tn"?"stu":e.src==="tp"?{Acting:"cast",Directing:"dir",Writing:"wri"}[e.dep]:"",n=ipFind(e.name,e.ty)||e.name;if(r&&!roOf(n).length){roTry.set(n,r);ROG=null}}return base(i)})(ixPick);

const crN=()=>D.items.filter(i=>String(i.credits||"").trim()).length;
let CRS=null,CRT=false;const crm=dxModal("crm","整理主創");
winReg(crm,{shut:()=>crClose(),dirty:()=>CRT&&winLost});
function crOpen(){CRT=false;const m=new Map();for(const i of D.items)for(const c of crParse(i)){const k=tgN(c.n)+c.r;let x=m.get(k);if(!x)m.set(k,x={n:c.n,r:c.r,r0:c.r,to:crHave(c.n,c.r)||c.n,like:"",ids:[],on:true});x.ids.push(i.id);if(!crHave(c.n,c.r)&&!x.like&&(x.like=crLike(c.n,i)))x.to=x.like}
 CRS=[...m.values()].sort((a,b)=>Object.keys(RON).indexOf(a.r)-Object.keys(RON).indexOf(b.r)||nameCmp(a.to,b.to));crm.classList.add("open");crDraw()}
function crClose(){CRS=null;crm.classList.remove("open")}
function crDraw(){const n=CRS.filter(x=>x.on).length;
 winPut(crm.firstElementChild,dxHd("整理主創",n?`${n} 項`:"沒有選取","加入關聯",{off:!n})+`<div class="nfsc"><div class="card crl">${CRS.length>1?ckAll("data-cra",n===CRS.length,n,CRS.length):""}${CRS.map((x,k)=>{const ws=x.ids.map(find).filter(Boolean);return`<div class="bfw np${x.on?"":" off"}">${ckB(`data-crc="${k}"`,x.on,x.to)}<div class="bfs"><span class="bfx"><b>${tx(x.to)}</b><small>${tx([x.to!==x.n?`原為 ${x.n}`:"",ws.length>1?`${nm(ws[0])} 等 ${ws.length} 部`:nm(ws[0])].filter(Boolean).join(" · "))}</small>${x.like?`<button class="crk" data-crk="${k}">${tx(x.to===x.like?`分開保留「${x.n}」`:`併入「${x.like}」`)}</button>`:""}</span><label class="crs"><select data-crr="${k}" aria-label="${esc(x.to)}的分類">${roAll().map(([r,l])=>`<option value="${r}"${x.r===r?" selected":""}>${l}</option>`).join("")}</select>${ico("updn")}</label></div></div>`}).join("")}</div><p class="gf">未選取的項目會保留在原本的作品中。</p></div>`)}
function crApply(){const R=CRS,key=c=>tgN(c.n)+c.r,m=new Map(R.map(x=>[tgN(x.n)+x.r0,x]));if(!R.some(x=>x.on))return;snap();const p=P("series");let n=0;
 for(const it of D.items){const cs=crParse(it);if(!cs.length)continue;const keep=[];for(const c of cs){const x=m.get(key(c));if(!x||!x.on){keep.push(c);continue}
   if(x.to===x.n)crTag(it,x.n,x.r);else{if(!(it.series||[]).includes(x.to))it.series=[...(it.series||[]),x.to];roAdd(x.to,x.r)}n++}
  it.credits=keep.map(c=>RON[c.r]+" "+c.n).join("／");if(it.credits)CR0.add(it.id+"\n"+it.credits)}
 crClose();save();render();if(peekId)renderPeek();toast("主創已加入關聯",true)}
crm.addEventListener("click",e=>{const x=e.target;if(!CRS)return;if(x.closest("[data-dxok]"))return crApply();const c=x.closest("[data-crc]"),k=x.closest("[data-crk]");
 if(x.closest("[data-cra]")){const on=!CRS.every(r=>r.on);CRS.forEach(r=>{r.on=on})}else if(c){const r=CRS[+c.dataset.crc];r.on=!r.on}else if(k){const r=CRS[+k.dataset.crk];r.to=r.to===r.like?r.n:r.like}else return;CRT=true;crDraw()});
crm.addEventListener("change",e=>{const s=e.target.closest("[data-crr]");if(s){CRT=true;CRS[+s.dataset.crr].r=s.value}});

/* ---------- 畫面 ---------- */
/* 編輯視窗的類型 */
const roChips=(n,a,cls)=>{const pe=rtype(n)==="person",on=pe?roOf(n):["work"];return[["work","系列"],...roAll()].map(([r,l])=>`<button class="${cls}${on.includes(r)?" sel":""}" ${a}="${r}" aria-pressed="${on.includes(r)}">${cls==="mi"?`<span class="rel">${RI[r==="work"?"work":r==="stu"?"stu":"person"]}<span>${l}</span></span>`:l}</button>`).join("")};
$("#ipm").addEventListener("click",e=>{const b=e.target.closest("[data-ipro]");if(!b)return;e.stopImmediatePropagation();const f=$("#ipbox [data-ipname]"),d=f&&ipDupOf(f.value);if(f&&!d)ipRename(f.value);roPut(IPN,b.dataset.ipro);ipTyped=true;ipChanged();const r=b.dataset.ipro;drawIP();if(d){$("#ipbox [data-ipname]").value=d;ipNmOk();ipDrawL()}const n=$(`#ipbox [data-ipro="${r}"]`);if(n)n.focus({preventScroll:true})},true);
{const v=D.views.find(v=>v.id==="ip");if(v&&v.iptype&&!CATS.some(c=>c[0]===v.iptype))v.iptype=null}
render=(base=>function(){base.apply(this,arguments);if(V().id==="ip"&&!IPV&&STATS==null||STATS==="graph")roAuto()})(render);

/* 評分頁：點柱子，捲到該分數的作品；收合的組先展開 */
$("#statsp").addEventListener("click",e=>{let b=e.target.closest("[data-rbin]");
 /* 長條很窄：點到旁邊的空位時，找 22px 內最近的長條 */if(!b){const c=e.target.closest(".str");if(!c)return;let m=22;for(const q of c.querySelectorAll("[data-rbin]:not(:disabled)")){const r=q.getBoundingClientRect(),d=Math.max(r.left-e.clientX,e.clientX-r.right);if(d<m){m=d;b=q}}}
 if(!b)return;const k=b.dataset.rbin,v=D.views.find(x=>x.id==="rb"),q=()=>[...document.querySelectorAll("#statsp [data-rgs]")].find(s=>s.dataset.rgs===k);if(v&&v.collapsed&&v.collapsed["rg:"+k]){delete v.collapsed["rg:"+k];save();render()}const s=q();if(!s)return;const go=b=>s.scrollIntoView({behavior:b,block:"start"});go(noMotion()?"auto":"smooth");
 /* 途中圖片載入會讓版面移動：停下來後再對齊一次 */let y=-1,n=0,k9=0;const stop=()=>{k9=1};for(const x of["wheel","touchstart","keydown","pointerdown"])addEventListener(x,stop,{once:true,passive:true});const chk=()=>{if(k9||!s.isConnected||n++>40)return;if(Math.abs(scrollY-y)<1){const m=parseFloat(getComputedStyle(s).scrollMarginTop)||0;if(Math.abs(s.getBoundingClientRect().top-m)>3&&n<36&&!s._al){s._al=1;go("smooth");y=-1;return setTimeout(chk,160)}delete s._al;return}y=scrollY;setTimeout(chk,100)};if(!noMotion())setTimeout(chk,200)});
/* ---------- 加入作品時帶入人物：動畫抓作者，電影抓導演和主要演員，動畫電影抓製作單位和導演，影集抓主要演員 ----------
   影集也抓出資的電視公司，放在製作單位。先列在預覽卡片上，按下打勾才寫進關聯；拿掉的不會加入。每張卡片的 e.pp 是查詢，e.pl 是查完了，e.ppl 是結果 */
const PPN=3,ppCJ=s=>/[\u3040-\u30ff\u3400-\u9fff]/.test(s||""),ppTrim=s=>{s=String(s||"").normalize("NFC").trim();return ppCJ(s)?s.replace(/([^\x00-\x7f])\s+(?=[^\x00-\x7f])/g,"$1"):s};
/* 名稱用原文；原文不是中日文或拉丁字母時，用另一個寫法 */
const ppName=(nat,oth)=>ppTrim(nat&&(ppCJ(nat)||/^[\p{Script=Latin}\p{P}\p{Zs}\p{M}]+$/u.test(nat))?nat:oth||nat);
/* 動畫的作者是原作漫畫或小說的作者（Ming，2026-12-25）。原創動畫、遊戲和企劃的「原作」常是導演或公司，不算作者。
   沒有寫原作類型時，職業有寫的要是漫畫家或作家 */
const ppBook=/^(MANGA|LIGHT_NOVEL|NOVEL|WEB_NOVEL|WEB_MANGA|DOUJINSHI|COMIC|PICTURE_BOOK|BOOK)$/,ppPen=/manga|comic|cartoonist|writer|author|novel/i;
const PP_ST="format source(version:3) staff(sort:RELEVANCE,perPage:12){edges{role node{name{full native alternative}primaryOccupations}}}";
const ppOrig=/^(ORIGINAL|MULTIMEDIA_PROJECT)$/,ppCo=/ブシロード|bushiroad|KADOKAWA|角川|サンライズ|SUNRISE|バンダイ|BANDAI|アニプレックス|ANIPLEX|Cygames|サイゲームス|サイバーエージェント|^セガ$|\bSEGA\b|スクウェア|SQUARE|コナミ|KONAMI|任天堂|ポニーキャニオン|講談社|集英社|小学館|株式会社|\b(Inc|Ltd|Co)\b\.?/i,ppOf=(x,r)=>({n:ppName(x.node.name.native,x.node.name.full),alt:[x.node.name.full,...(x.node.name.alternative||[])],r});
/* 原創動畫沒有原作，改列導演：原創的人自己執導就列那個人，不然列總導演或導演。主導企劃的公司放製作單位，例如 BanG Dream 的 ブシロード（Ming，2026-12-25） */
/* 動畫電影有原作者時，導演也一起列出（Ming，2026-12-25：吉卜力帶入原作者後，導演沒有帶入）。film 是這裡的作品是劇場版；查到的是電視動畫時不列導演 */
const ppFilm=it=>it.kind==="動畫"&&it.fmt==="劇場版",ppStaff=(m,film)=>{const l=((m&&m.staff&&m.staff.edges)||[]).filter(x=>x&&x.node&&x.node.name),ro=x=>String(x.role||"").trim(),ori=l.filter(x=>/^Original (Creator|Story|Work)(?! Assist)\b/i.test(ro(x))),nm=x=>x.node.name.native||x.node.name.full,ch=l.filter(x=>/^Chief Director\b/i.test(ro(x))),di=l.filter(x=>/^Director\b(?! of)/i.test(ro(x)));
 const dir=()=>{const own=[...ch,...di].filter(x=>ori.some(o=>nm(o)===nm(x))),ds=own.length?own:ch.length?ch:di;return ds.filter((x,i)=>ds.findIndex(z=>nm(z)===nm(x))===i).slice(0,2).map(x=>ppOf(x,"dir"))};
 if(!m||!ppOrig.test(m.source||""))return[...ori.filter(x=>m.source?ppBook.test(m.source):(l=>!l.length||l.some(o=>ppPen.test(o)))(x.node.primaryOccupations||[])).map(x=>ppOf(x,"org")),...(film&&m&&!/^TV/.test(m.format||"")?dir():[])];
 const co=ori.filter(x=>ppCo.test(nm(x)));
 return[...co.map(x=>ppOf(x,"stu")),...dir()]};
/* ---------- 動畫的製作單位：從 AniList 找同一部、同一季的主要製作單位 ----------
   各季的製作單位可能不同，所以年份要對得上；對到好幾筆而製作單位不一樣時就不帶入 */
const stAll=m=>((m&&m.studios&&m.studios.nodes)||[]).map(x=>x&&x.name).filter(Boolean).slice(0,3),stF="id format episodes startDate{year} title{native romaji english} synonyms studios(isMain:true){nodes{name}}",stO=l=>l.map(n=>({n,r:"stu"}));
/* 影集只有製作公司時，也算還沒有製作單位 */
const stHas=(it,r)=>(it.series||[]).some(n=>rtype(n)==="person"&&roOf(n).includes(r)&&(r!=="stu"||it.kind!=="影集"||tvIs(n))),stBare=s=>moBase(s).replace(/^(劇場総集編|劇場總集篇|劇場版|電影版|映画)\s*/,""),stShort=s=>{const b=stBare(s),h=b.split(/[\s「『【]/)[0];return h.length>2&&ppCJ(h)?h:b};
function stLike(it,m){const ns=ppNames(it),bs=ns.map(n=>cvNorm(stBare(n))).filter(n=>n.length>2),ts=[...Object.values(m.title||{}),...(m.synonyms||[])].filter(Boolean);return ts.some(t=>ns.some(n=>cvNorm(n)===cvNorm(t)))?2:ts.some(t=>{const b=cvNorm(stBare(t));return b.length>2&&bs.some(n=>n.startsWith(b)||b.startsWith(n))||ns.some(n=>cvDice(n,t)>=.8)})?1:0}
function stPick(it,ms){const y=+yOf(it.release)||0,film=it.fmt==="劇場版",later=/\sS([2-9]|\d\d)$/i.test(it.title||"");
 const c=ms.map(m=>{const z=(m.startDate&&m.startDate.year)||0;return{m,s:stAll(m),f:AL_FMT[m.format],z,d:y&&z?Math.abs(y-z):null,k:stLike(it,m)}}).filter(o=>o.s.length&&o.k&&(!it.fmt||!o.f||o.f===it.fmt)),eq=c.filter(o=>o.k===2),tv=c.filter(o=>o.f==="TVアニメ");
 /* 長篇在 AniList 只有一筆、這裡分成好幾季的，用那一筆 */
 const steps=later?[c.filter(o=>o.d===0),tv.length===1&&tv[0].m.episodes>=40&&y>=tv[0].z?tv:[]]:[eq.filter(o=>o.d===0),eq.filter(o=>o.d==null||o.d<2),c.filter(o=>o.d===0),film?eq:[],film?c.filter(o=>o.d!=null&&o.d<2):[]];
 for(const l of steps){const u=new Map(l.map(o=>[o.s.map(stKey).sort().join(),o.s]));if(u.size)return u.size===1?[...u.values()][0]:[]}return[]}
/* 一次問好幾部：每部用完整片名和主標題各找一次 */
async function stAsk(its,more=""){const qs=[];its.forEach((it,i)=>{const o=String(it.orig||it.title||"").split(" / ")[0].trim();for(const q of new Set([o,stShort(o)]))if(q)qs.push({i,q})});if(!qs.length)return its.map(()=>[]);
 const d=await alQ(`query(${qs.map((_,k)=>`$s${k}:String`).join(",")}){${qs.map((_,k)=>`s${k}:Page(perPage:8){media(search:$s${k},type:ANIME,sort:SEARCH_MATCH){${stF} ${more}}}`).join(" ")}}`,Object.fromEntries(qs.map((o,k)=>["s"+k,o.q])));
 return its.map((it,i)=>{const m=new Map();qs.forEach((o,k)=>{if(o.i===i)for(const x of(d["s"+k]&&d["s"+k].media)||[])m.set(x.id,x)});return[...m.values()]})}
/* 不是從 AniList 選的動畫：一次找原作者和製作單位。many 是一次加入好幾季，各季可能不同，不帶製作單位 */
async function ppAnime(it,many){const ms=(await stAsk([it],PP_ST))[0],near=ms.filter(m=>stLike(it,m)).sort((a,b)=>stLike(it,b)-stLike(it,a)),film=ppFilm(it),y=+yOf(it.release)||0,ok=m=>{const z=m.startDate&&m.startDate.year;return!/^TV/.test(m.format||"")&&(!y||!z||Math.abs(y-z)<=1)},w=(film?near.filter(ok).find(m=>ppStaff(m,film).length):null)||near.find(m=>ppStaff(m).length);return[...ppStaff(w,film&&!!w&&ok(w)),...(many?[]:stO(stPick(it,ms)))]}
/* 同一次加入的動畫一起問 AniList；整批失敗就一部一部問 */
const ppAlQ={q:[],t:0};
function ppAl(id){return new Promise((ok,no)=>{ppAlQ.q.push({id,ok,no});clearTimeout(ppAlQ.t);ppAlQ.t=setTimeout(ppAlRun,30)})}
async function ppAlRun(){const q=ppAlQ.q.splice(0),ask=async l=>{const d=await alQ(`query($ids:[Int]){Page(perPage:${l.length}){media(id_in:$ids,type:ANIME){id ${PP_ST}}}}`,{ids:l.map(o=>o.id)}),m=(d.Page&&d.Page.media)||[];for(const o of l)o.ok(m.find(x=>x.id===o.id)||null)};
 for(let i=0;i<q.length;i+=6){const l=q.slice(i,i+6);if(i)await sleep(700);try{await ask(l)}catch(e){for(const o of l){if(l.length===1||!PV){o.no(e);continue}await sleep(2100);try{await ask([o])}catch(x){o.no(x)}}}}}
/* 日本和華語演員在 TVmaze、TMDB 常只有英文拼音，用維基百科換成原文 */
async function ppNat(l){const g={ja:l.filter(o=>o.c==="JP"&&!ppCJ(o.n)),zh:l.filter(o=>/^(TW|HK|CN)$/.test(o.c||"")&&!ppCJ(o.n))};
 await Promise.all(Object.entries(g).map(async([lg,a])=>{if(!a.length)return;try{const q=((await wikiQ("en.wikipedia.org",{action:"query",titles:a.map(o=>o.n).join("|"),prop:"langlinks|pageprops",lllang:lg,lllimit:"max",redirects:"1"}))||{}).query||{},to=n=>{for(const k of["normalized","redirects"])for(const r of q[k]||[])if(r.from===n)n=r.to;return n};
  for(const o of a){const p=(q.pages||[]).find(p=>p.title===to(o.n)),v=p&&!(p.pageprops&&"disambiguation"in p.pageprops)&&p.langlinks&&p.langlinks[0]&&ppTrim(cvParen(p.langlinks[0].title));if(v&&ppCJ(v)){o.alt=[o.n,...(o.alt||[])];o.n=v}}}catch(e){}}));return l}
/* ---------- 影集的製作單位：出資的電視公司，例如 BBC、TBS（Ming，2026-12-25） ----------
   只收首播的電視公司和出資的串流平台；製作公司不收。依序用 TMDB、TVmaze、維基資料 */
const COAPP=/^(netflix|hulu( japan)?|disney ?\+|disney plus|(amazon )?prime video|amazon( freevee)?|apple tv ?(\+|plus)?|hbo max|max|paramount ?(\+|plus)|peacock|discovery ?\+|amc ?\+|youtube( tv| premium| originals)?|nebula|u-next|fod|paravi|tver|lemino|dmm tv|abema(tv)?|viki|iqiyi|wetv|tencent video|youku|mango tv|bilibili|tving|wavve|coupang play|line tv|catchplay ?\+?|friday影音|myvideo|hami video|litv)$/i;
/* 同一家公司的各個頻道合成一家，日本的電視台用原文 */
const TVN=[["BBC",/^(bbc( (one|two|three|four|[1-4]|alba|scotland|wales|iplayer))?|british broadcasting corporation)$/],["ITV",/^itv ?([1-4x]|be)?$/],["Channel 4",/^(channel 4|e4|more4)$/],["Channel 5",/^(channel )?5$/],["Sky",/^sky (one|two|atlantic|max|crime|comedy|arts|cinema|[1-3])$/],
 ["TBS",/^(tbs( (television|tv))?|tbsテレビ|tokyo broadcasting system.*)$/],["NHK",/^(nhk( (g|e|bs.*|general.*|educational.*|world.*))?|nhk ?(総合|eテレ|bs|bsプレミアム)(テレビジョン|テレビ)?|日本放送協会)$/],["日本テレビ",/^(nippon tv|ntv|nippon television( network.*)?|日テレ|日本テレビ(放送網)?)$/],["フジテレビ",/^(fuji tv|fuji television( network.*)?|フジテレビ(ジョン)?)$/],["テレビ朝日",/^(tv asahi|tv-asahi|テレビ朝日)$/],["テレビ東京",/^(tv tokyo|テレビ東京)$/],["毎日放送",/^(mbs( tv)?|mainichi broadcasting.*|毎日放送|mbsテレビ)$/],["朝日放送",/^(asahi broadcasting.*|朝日放送(テレビ)?|abcテレビ)$/],["関西テレビ",/^(kansai tv|kansai television.*|関西テレビ(放送)?|カンテレ)$/],["読売テレビ",/^(yomiuri tv|yomiuri telecasting.*|読売テレビ(放送)?)$/],["WOWOW",/^wowow( .*)?$/],["TOKYO MX",/^tokyo mx\d?$/],
 ["NBC",/^(nbc|national broadcasting company)$/],["ABC",/^(abc|american broadcasting company)( \(us\))?$/],["CBS",/^cbs$/],["FOX",/^fox( broadcasting company)?$/],["HBO",/^hbo$/],["AMC",/^amc$/],["PBS",/^pbs$/],["The CW",/^the cw( television network)?$/],["FX",/^fxx?$/],["Showtime",/^showtime$/],["Starz",/^starz$/],["USA Network",/^usa network$/],["Syfy",/^syfy$/],["CBC",/^cbc( television)?$/],["CTV",/^ctv$/],
 ["公視",/^(pts|公視|公共電視.*|public television service.*)$/],["台視",/^(ttv|台視|臺視|台灣電視公司|臺灣電視公司|taiwan television.*)$/],["中視",/^(中視|中國電視公司|china television company)$/],["華視",/^(cts|華視|中華電視公司|chinese television system)$/],["民視",/^(ftv|民視|民間全民電視公司|formosa television.*)$/],["三立",/^(set( .*)?|sanlih.*|三立.*)$/],["TVBS",/^tvbs.*$/],["東森",/^東森.*$/],["八大",/^(gtv|八大.*)$/],["TVB",/^(tvb( .*)?|無綫電視|無線電視廣播有限公司)$/],["ViuTV",/^viutv$/],["CCTV",/^cctv([- ]?\d+)?$/],
 ["tvN",/^tvn$/],["JTBC",/^jtbc$/],["KBS",/^kbs ?\d?$/],["MBC",/^mbc( tv)?$/],["SBS",/^sbs( tv)?$/],["OCN",/^ocn$/],["ENA",/^ena$/],["TF1",/^tf1$/],["France Télévisions",/^(france [2-5]|france télévisions)$/],["Arte",/^arte$/],["ZDF",/^zdf$/],["ARD",/^(das erste|ard)$/],["RTL",/^rtl$/],["RTVE",/^(la 1|rtve)$/],["RAI",/^rai( ?[1-5])?$/],["DR",/^dr ?[12]?$/],["SVT",/^svt ?\d?$/],["NRK",/^nrk ?\d?$/]];
const tvKnow=n=>{const k=String(n||"").normalize("NFKC").trim().toLowerCase(),o=TVN.find(([,r])=>r.test(k));return o?o[0]:""};
/* 不同國家的同名電視台分開寫 */
const TVCC={TBS:"US",ABC:"AU",SBS:"AU",CTV:"TW",MBC:"AE"},tvName=(n,cc)=>{const x=tvKnow(n);return x&&cc&&TVCC[x]===cc?x==="CTV"?"中視":`${x} (${cc})`:x||String(n||"").trim()};
/* 已經存的是不是電視公司：帶入時會記在 meta.tv，自己加的看名稱 */
const TVNEW=new Set(),tvIs=n=>!!((ipMeta()[n]||{}).tv||TVNEW.has(n)||tvKnow(n)||stmName(n)===n||/^(TBS|ABC|SBS|MBC) \([A-Z]{2}\)$/.test(n)||/(テレビ|電視台|电视台|衛視|卫视|放送|television network|broadcasting (company|corporation|system))$/i.test(n)&&!/制作|共同/.test(n));
const tvList=l=>[...new Set(l.filter(([n])=>n&&!COAPP.test(String(n).trim())).map(([n,cc])=>tvName(n,cc)))].slice(0,2).map(n=>({n,r:"stu",tv:1}));
async function coWd(it){const y=+yOf(it.release)||0,ns=ppNames(it).filter((n,i,a)=>a.indexOf(n)===i),q=moBase(String(it.orig||it.title||"").split(" / ")[0]),later=/\sS([2-9]|\d\d)$/i.test(it.title||"");if(!q||!y)return[];
 const cj=ppCJ(q),wk=new Set(),ids=[];
 await Promise.all((cj?["ja.wikipedia.org","zh.wikipedia.org"]:["en.wikipedia.org"]).map(async h=>{const r=await wikiQ(h,{action:"query",titles:q,prop:"pageprops",redirects:"1"}).catch(()=>null);for(const p of(r&&r.query&&r.query.pages)||[]){const x=p.pageprops;if(x&&x.wikibase_item&&!("disambiguation"in x))wk.add(x.wikibase_item)}}));
 const l=cj?"ja":"en",s=await cvJSON(WD+new URLSearchParams({action:"wbsearchentities",search:q,language:l,uselang:l,limit:"8",format:"json",origin:"*"})).catch(()=>null);ids.push(...new Set([...wk,...((s&&s.search)||[]).map(x=>x.id)]));
 /* 名稱和首播年份都對得上、而且是電視節目，才算同一部 */
 const hit=[];for(const e of await wdGet(ids)){const c=wdI(e,"P449"),t0=wdC(e,"P580")[0],z=t0&&t0.time?+t0.time.slice(1,5):0,al=[...Object.values(e.labels||{}),...Object.values(e.aliases||{}).flat()].map(a=>cvNorm(cvParen(a.value)));
  if(!c.length||!z||!(later?z<=y:Math.abs(y-z)<=1)||!wk.has(e.id)&&!ns.some(n=>al.includes(cvNorm(n))))continue;hit.push([z,c])}
 /* 後面幾季只知道首播在它之前，同名的取年份最近的 */
 hit.sort((a,b)=>b[0]-a[0]);return hit.length?(await wdGet(hit[0][1].slice(0,4))).map(o=>{const b=o.labels||{};return((b.en||b.ja||b.zh||{}).value)||""}):[]}
/* 用片名和年份在 TVmaze 找同一部影集 */
async function tvShow(it){const ns=ppNames(it),y=+yOf(it.release)||0,later=/\sS([2-9]|\d\d)$/i.test(it.title||"");return(await qaTv([...new Set([moBase(it.orig),moBase(it.title)].filter(Boolean))].slice(0,2))).map(o=>o.sh).find(s=>{const z=+yOf(s.premiered)||0;return ns.some(n=>cvNorm(n)===cvNorm(s.name))&&(!y||!z||(later?z<=y:Math.abs(y-z)<=1))})}
/* 只在串流平台播出的影集：平台委製或出資的才寫平台，只買播映權的不寫（Ming，2026-12-25）。
   維基百科寫明是平台訂製的直接採用，其他標「請確認」、預設不選 */
const STM=[["Netflix",/^netflix$/i],["Disney+",/^disney ?(\+|plus)$/i],["Prime Video",/^(amazon )?prime video$|^amazon$/i],["Apple TV+",/^apple tv ?(\+|plus)?$/i],["Max",/^(hbo )?max$/i],["Hulu",/^hulu$/i],["Paramount+",/^paramount ?(\+|plus)$/i],["Peacock",/^peacock$/i],["Nebula",/^nebula$/i],["愛奇藝",/^(iqiyi|愛奇藝)$/i],["U-NEXT",/^u-next$/i],["Lemino",/^lemino$/i],["ABEMA",/^abema(tv)?$/i],["WeTV",/^(wetv|tencent video)$/i],["TVING",/^tving$/i],["CATCHPLAY+",/^catchplay ?\+?$/i]];
const stmName=n=>{const o=STM.find(([,r])=>r.test(String(n||"").trim()));return o?o[0]:""},stmQ=new Map();
function stmOrder(txt,n){const p=n.replace(/\+$/,"").replace(/ ?TV$/," TV").replace(/[.*?^${}()|[\]\\]/g,"\\$&")+"\\+?";
 return new RegExp(p+"[^.]{0,90}\\b(ordered|commissioned|green-?lit|gave [^.]{0,50}order)\\b|\\b(order(ed)?|commission(ed)?|green-?lit|produced)\\b[^.]{0,90}\\b(by|for|from|at) (the )?([a-z]+ ){0,4}"+p).test(txt)}
async function stmSure(ns,n){const q=[...new Set(ns.filter(t=>t&&/^[\x20-\u024f]+$/.test(t)).map(moBase))];for(const t of q.slice(0,2)){const r=await wikiQ("en.wikipedia.org",{action:"query",list:"search",srsearch:`"${t.replace(/"/g,"")}" television series ${n}`,srlimit:"4",srprop:""}),b=x=>cvNorm(x.replace(/\s*\([^)]*\)$/,"")),h=((r&&r.query&&r.query.search)||[]).filter(x=>b(x.title)===cvNorm(t)).sort((a,c)=>/series|show/.test(c.title)-/series|show/.test(a.title))[0];if(!h)continue;
  const d=await wikiQ("en.wikipedia.org",{action:"query",titles:h.title,prop:"extracts",explaintext:"1",redirects:"1"}),x=(((d&&d.query&&d.query.pages)||[])[0]||{}).extract||"";if(!/television|series|show/i.test(x.slice(0,600)))continue;return stmOrder(x,n)}return false}
async function stmCo(it,l,ns){const n=l.map(stmName).find(Boolean);if(!n)return[];const k=cvNorm(ns.find(Boolean)||it.title)+"|"+n;if(!stmQ.has(k))stmQ.set(k,stmSure(ns,n).catch(()=>false));return[{n,r:"stu",tv:1,ask:!await stmQ.get(k)}]}
/* 前一個來源有這部影集時就以它為準。有電視公司的只寫電視公司 */
async function tvCo(it,h,sh){const ns=[it.orig,it.title],pick=async(l,en)=>{const a=tvList(l);return a.length?a:stmCo(it,l.map(x=>x[0]),[...en,...ns])};
 try{if(tmKey()){if(!h){h=await tmIdOf(it);if(h&&(h.type!=="tv"||!await ppSame(h,it)))h=null}const d=h&&await tm(`/tv/${h.id}`,{language:"en-US"}),l=(d&&d.networks)||[];if(l.length)return pick(l.map(c=>[c.name,c.origin_country]),[d.name])}}catch(e){}
 try{sh=sh||await tvShow(it);const w=sh&&(sh.network||sh.webChannel);if(w)return pick([[w.name,(w.country||{}).code]],[sh.name])}catch(e){}
 try{return pick((await coWd(it)).map(n=>[n]),[])}catch(e){return[]}}
const ppSelf=c=>/^\s*(self|himself|herself|themselves|本人|自己)\b|^(本人|自己)/i.test(c||"");
const ppNames=it=>[...new Set([...String(it.orig||"").split(" / "),it.title].flatMap(n=>[String(n||"").trim(),moBase(n)]).filter(Boolean))];
/* 用片名查到的 TMDB 作品是不是同一部。影集比對第一季的年份，後面幾季只要不早於首播 */
async function ppSame(h,it){const f=await tm(`/${h.type}/${h.id}`);if(!f)return false;const y=+yOf(it.release)||0,z=+yOf(f.release_date||f.first_air_date||"")||0,ts=[f.title,f.name,f.original_title,f.original_name].filter(Boolean),ns=ppNames(it),same=ts.some(t=>ns.some(n=>cvNorm(n)===cvNorm(t))),like=same||ts.some(t=>ns.some(n=>cvDice(n,t)>=.8)),later=h.type==="tv"&&/\sS([2-9]|\d\d)$/i.test(it.title||"");
 return y&&z?like&&(later?z<=y:Math.abs(y-z)<=1):same}
/* ---------- 動畫電影：只列製作單位和導演，不列配音演員（Ming，2026-12-26） ----------
   迪士尼、皮克斯這類電影的類別是「電影」，要另外判斷。
   anIs(it)：資料庫裡或草稿上的作品是不是動畫，不用連線。類別是動畫，或類別是電影而且標了動畫公司 */
const ANS=/\banimation\b|\banimated\b|\bpixar\b|^illumination\b|\blaika\b|\baardman\b|^blue sky studios|^disneytoon|^cartoon saloon|^hanna-barbera|^rankin.bass|^amblimation/i,
 anIs=it=>it.kind==="動畫"||it.kind==="電影"&&(it.series||[]).some(n=>ANS.test(n)&&roOf(n).includes("stu")),ppVo=c=>/\([^)]*\bvoice\b|配音/i.test(c||"");
/* TMDB 的製作公司裡哪幾家是動畫公司。迪士尼動畫以前的名稱合成現在的，認不出來的取第一家，標「請確認」 */
const anCo=l=>{const N=[...new Set((l||[]).map(c=>c&&c.name).filter(Boolean).map(n=>/^walt disney (productions|feature animation)$/i.test(n)?"Walt Disney Animation Studios":/^pixar\b/i.test(n)?"Pixar":/^illumination\b/i.test(n)?"Illumination":n))],s=N.filter(n=>ANS.test(n)).slice(0,2);
 return s.length?s.map(n=>({n,r:"stu"})):N.slice(0,1).map(n=>({n:/^walt disney pictures$/i.test(n)?"Walt Disney Animation Studios":n,r:"stu",ask:true}))};
/* TMDB 的電影是不是動畫，是的話回傳製作單位，不是就回傳 null。真人和動畫混合的片也標成動畫類型，所以再看前五位演員是不是大多配音；
   完全沒有註明配音時，要有動畫公司才算。不確定的當真人 */
async function anTm(id,cast,g){if(g&&!g.includes(16))return null;const f=await tm(`/movie/${id}`);if(!(g||((f&&f.genres)||[]).map(x=>x.id)).includes(16))return null;
 const co=anCo(f&&f.production_companies),top=cast.slice(0,5),v=top.filter(p=>ppVo(p.character)).length;return v*2>top.length||!cast.some(p=>ppVo(p.character))&&co.some(o=>!o.ask)?co:null}
async function ppFind(e,k){const it=e.d,x=e.x||{};
 if(k==="動畫")return e.g==="a"?ppStaff(await ppAl(x.m?x.m.id:x.f&&x.f.id),ppFilm(it)):it.orig||it.title?ppAnime(it,!!pvS(e)):[];
 if(k!=="電影"&&k!=="影集")return[];
 if(e.g==="t"&&k==="影集"){const co=tvCo(it,null,x.sh),l=(await cvJSON(`https://api.tvmaze.com/shows/${x.sh.id}/cast`,{},1).catch(()=>null)||[]).filter(c=>c&&c.person&&!c.self&&!c.voice);return[...await co,...await ppNat(l.map(c=>({n:ppTrim(c.person.name),c:c.person.country&&c.person.country.code,r:"cast"})).filter((o,i,a)=>a.findIndex(z=>z.n===o.n)===i).slice(0,PPN))]}
 if(!tmKey())return[];const h=e.g==="m"?{type:x.mv?"movie":"tv",id:x.x.id,lang:x.x.original_language}:await tmIdOf(it);if(!h)return[];
 /* 用片名查到的要再核對，名稱或年份不對就不帶入，免得認錯片 */
 if(e.g!=="m"&&!await ppSame(h,it))return[];
 const mv=h.type==="movie",co=mv?[]:tvCo(it,h),d=await tm(mv?`/movie/${h.id}/credits`:`/tv/${h.id}/aggregate_credits`);if(!d)return[...await co];const c={ja:"JP",zh:"TW",cn:"HK"}[h.lang],one=r=>p=>({n:ppName(p.original_name,p.name),alt:[p.name],c,r}),by=(a,b)=>(a.order??99)-(b.order??99),ch=p=>p.character||((p.roles||[])[0]||{}).character;
 const cast=(d.cast||[]).slice().sort(by),an=mv?await anTm(h.id,cast,e.g==="m"?x.x.genre_ids:h.g):null;
 return[...await co,...(an&&!stHas(it,"stu")?an:[]),...await ppNat([...(mv?(d.crew||[]).filter(p=>p.job==="Director").slice(0,2).map(one("dir")):[]),...(an?[]:cast).filter(p=>!ppSelf(ch(p))).slice(0,PPN).map(one("cast"))])]}
/* 已經存過的人用原本的名稱；同一個人有兩種身分時合成一筆 */
function ppMerge(l){const out=[];for(const o of l){if(!o.n)continue;const n=[o.n,...(o.alt||[])].filter(Boolean).map(a=>crHave(a,o.tv?"tv":o.r)).find(Boolean)||o.n,h=out.find(z=>tgN(z.n)===tgN(n));if(o.tv)TVNEW.add(n);if(h){if(!h.rs.includes(o.r))h.rs.push(o.r)}else out.push({n,rs:[o.r],on:!o.ask,ask:!!o.ask})}return out}
function ppGo(e){const k=e.d.kind;if(e.pk===k)return e.pp;const off=new Set((e.ppl||[]).filter(p=>!p.on).map(p=>p.n));e.pk=k;e.pl=0;e.ppl=[];
 return e.pp=(async()=>{let l=[];try{l=ppMerge(await ppFind(e,k))}catch(_){}if(e.pk!==k)return;for(const p of l)if(off.has(p.n))p.on=false;e.ppl=l;e.pl=1;pvRe(e)})()}
pvOpen=(base=>function(list,o){const r=base(list,o);if(PV&&PV.list===list&&!PV.im)qaPool(list.map(e=>()=>PV&&PV.list===list?e.g==="w"?pvFill(e):ppGo(e):null),4);return r})(pvOpen);
const ppList=e=>(e.ppl||[]).filter(p=>!(e.d.series||[]).some(s=>tgN(s)===tgN(p.n)));
const ppAsk=e=>e.d.kind==="動畫"||e.d.kind==="電影"||e.d.kind==="影集";
/* 卡片上的「關聯」：已經標上的系列、人物、製作單位，加上查到的人物。系列、製作單位、創作者、演員各自一行；創作者依導演、作者、編劇的順序，其餘照名稱排。點一下拿掉，再點一下放回來 */
/* k 的整數是第幾行，小數是創作者的先後。同時是導演和演員的放創作者 */
const ppRk=rs=>rs.includes("stu")?1:rs.includes("dir")?2:rs.includes("org")?2.1:rs.includes("wri")?2.2:3,ppRank=n=>rtype(n)!=="person"?0:ppRk(roOf(n)),ppSort=l=>l.sort((a,b)=>a.k-b.k||nameCmp(a.n,b.n)),relSort=a=>ppSort((a||[]).map(n=>({n,k:ppRank(n)}))).map(x=>x.n);
const ppRows=(l,a,end)=>{const g=[0,1,2,3].map(k=>ppSort(l.filter(p=>Math.floor(p.k)===k))).filter(r=>r.length);return`<div class="pprs">${(g.length?g:[[]]).map((r,i)=>`<div class="ppl">${r.map(p=>ppChip(p,a)).join("")}${i===Math.max(0,g.length-1)?end:""}</div>`).join("")}</div>`};
function ppRel(e){const cur=e.d.series||[],gone=(e.gone||[]).filter(n=>!cur.includes(n)&&P("series").o.some(o=>o[0]===n)),l=[...cur.map(n=>[n,true]),...gone.map(n=>[n,false])].map(([n,on])=>({n,on,r:roName(n,[e.d]),ic:roIcon(n),k:ppRank(n)}));
 for(const p of ppList(e))if(!gone.some(n=>tgN(n)===tgN(p.n)))l.push({n:p.n,on:p.on,r:roLab(p.n,p.rs,[e.d])+(p.ask?" · 請確認":""),ic:p.rs.includes("stu")?RI.stu:RI.person,k:ppRk(p.rs)});return l}
const ppChip=(p,a)=>{const u=CV.get("ip:"+p.n),go=a==="rln";return`<button class="ppc${go||p.on?"":" off"}${p.k?"":" ppsr"}" data-${a}="${esc(p.n)}"${go?"":` aria-pressed="${p.on}"`} aria-label="${go?"前往 ":""}${esc(p.n)}，${p.r}"><i class="ppi${stuC(p.n,p.k===1)}">${u?`<img src="${esc(u)}" alt="">`:p.ic}</i><span><b>${tx(p.n)}</b><small>${tx(p.r)}</small></span><em>${ico(go?"next":"close")}</em></button>`};
function ppHtml(e){if(e.pk&&e.pk!==e.d.kind)queueMicrotask(()=>{if(PV&&PV.list.includes(e)&&e.pk!==e.d.kind){ppGo(e);pvRe(e)}});
 return`${gh("關聯")}${ppRows(ppRel(e),"ppn",`<button class="ppa" data-hk="series" title="編輯關聯" aria-label="編輯關聯">${ico("plus")}</button>${!e.pl&&e.g&&ppAsk(e)?`<span class="ppw">${tx("正在搜尋關聯⋯")}</span>`:""}`)}${e.pl&&e.g&&e.d.kind==="電影"&&!tmKey()&&!(e.ppl||[]).length?`<p class="gf">設定 TMDB 金鑰後，會列出導演和演員。</p>`:""}`}
pvm.addEventListener("click",ev=>{const b=ev.target.closest("[data-ppn]"),e=PV&&PV.list[PV.i];if(!b||!e||!b.closest(".pvc.on"))return;const n=b.dataset.ppn,s=e.d.series||[],p=(e.ppl||[]).find(p=>p.n===n);let on;
 if(s.includes(n)){e.d.series=s.filter(x=>x!==n);e.gone=[...new Set([...(e.gone||[]),n])];on=false}else if((e.gone||[]).includes(n)){e.d.series=[...s,n];e.gone=e.gone.filter(x=>x!==n);on=true}else if(p)on=p.on=!p.on;else return;
 b.classList.toggle("off",!on);b.setAttribute("aria-pressed",on)});
/* 作品頁的「關聯」：在封面和集數之間。點一下前往那個系列、人物或製作單位；要拿掉就按 ＋，用選單上方的 ✕ */
function rlHtml(it){const l=(it.series||[]).map(n=>({n,r:roName(n,[it]),ic:roIcon(n),k:ppRank(n)}));
 return`${gh("關聯")}${ppRows(l,"rln",`<button class="ppa" data-hk="series" title="編輯關聯" aria-label="編輯關聯">${ico("plus")}</button>`)}`}
peek.addEventListener("click",e=>{const b=e.target.closest("[data-rln]");if(b){const s=navSnap();PKB=null;closePeek();rlGo(b.dataset.rln,s)}});
/* 從網路補齊資料：選了結果之後，也補上缺少的關聯。已經有同一種身分的不動 */
/* 打勾之後才寫進關聯 */
function ppPut(e){if(e.pl&&e.pk===e.d.kind)for(const p of ppList(e))if(p.on)for(const r of p.rs)crTag(e.d,p.n,r)}
/* ---------- 補上關聯：確認後才寫進關聯 ----------
   先查資料庫裡每部作品的作者、導演、演員和製作單位，再查已存的人物還參與了哪些作品，兩邊的結果併在一起。
   預設只勾選已經存過的人，和出現在兩部以上作品的人；同一部影集或動畫的各季算一部 */
let FP=null;const fpKind=i=>i.kind==="動畫"||i.kind==="電影"||i.kind==="影集";
const fpm=dxModal("fpm","補上關聯");
winReg(fpm,{shut:()=>fpClose(),dirty:()=>FP&&(FP.hand?winLost:winSlow(FP)&&(FP.busy?["停止搜尋？","找到的關聯不會加入。"]:FP.ppl.size&&["捨棄找到的關聯？","下次需要重新搜尋。"]))});
/* 各季只查一次，用最早的那一季去查 */
function fpJobs(its){const m=new Map();for(const i of its){const k=i.kind+"|"+(i.kind==="電影"||i.fmt==="劇場版"?i.id:cvNorm(moBase(i.orig)||moBase(i.title)));m.has(k)?m.get(k).push(i):m.set(k,[i])}
 return[...m].map(([k,l])=>{l.sort((a,b)=>String(a.release||"9").localeCompare(String(b.release||"9")));return{k,kind:l[0].kind,its:l,it:l[0]}})}
const fpAlF="title{native romaji english} synonyms startDate{year} "+PP_ST;
function fpAlPick(it,ms){const ns=ppNames(it),y=+yOf(it.release)||0,ts=m=>[...Object.values(m.title||{}),...(m.synonyms||[])].filter(Boolean),near=m=>{const z=m.startDate&&m.startDate.year;return!y||!z||Math.abs(y-z)<=1},eq=ms.filter(m=>ts(m).some(t=>ns.some(n=>cvNorm(n)===cvNorm(t))));return eq.find(near)||eq[0]||ms.find(m=>near(m)&&ts(m).some(t=>ns.some(n=>cvDice(n,t)>=.8)))||null}
async function fpAl(l){const q=j=>moBase(String(j.it.orig||j.it.title).split(" / ")[0])||j.it.title,d=await alQ(`query(${l.map((_,i)=>`$q${i}:String`).join(",")}){${l.map((_,i)=>`a${i}:Page(perPage:4){media(search:$q${i},type:ANIME,sort:SEARCH_MATCH){${fpAlF}}}`).join(" ")}}`,Object.fromEntries(l.map((j,i)=>["q"+i,q(j)])));
 l.forEach((j,i)=>{const m=fpAlPick(j.it,(d["a"+i]&&d["a"+i].media)||[]);j.hit=!!m;j.r=ppMerge(ppStaff(m,ppFilm(j.it)))})}
async function fpTv(j){let l=[];const it=j.it;if(tmKey())l=await ppFind({g:"",x:{},d:it},j.kind);
 if(!l.some(o=>o.r==="cast")&&j.kind==="影集"){const s=await tvShow(it);if(s){const c=await ppFind({g:"t",x:{sh:s},d:it},"影集");l=[...l,...c.filter(o=>o.r==="cast"||!l.some(z=>z.r==="stu"))]}}
 j.hit=!!l.length;j.r=ppMerge(l)}
/* 還沒有製作單位的動畫一部一部對，不用同系列其他季的 */
const fpStu=its=>its.filter(i=>i.kind==="動畫"&&!stHas(i,"stu")).map(i=>({k:"stu|"+i.id,kind:"動畫",stu:1,its:[i],it:i}));
async function fpAlS(l){const r=await stAsk(l.map(j=>j.it));l.forEach((j,i)=>{const s=stPick(j.it,r[i]);j.hit=!!s.length;j.r=ppMerge(stO(s))})}
/* 把一部查到的人併進清單；已經標在作品上的不列 */
function fpPut(J,j){const P0=J.ppl;for(const p of j.r||[]){const ids=j.its.filter(i=>!(i.series||[]).some(s=>tgN(s)===tgN(p.n))).map(i=>i.id),k=tgN(p.n);let o=P0.get(k);if(!o)P0.set(k,o={n:p.n,rs:new Set(),jobs:new Set(),w:new Map(),off:new Set(),u:null,stu:p.rs.includes("stu"),has:P("series").o.some(x=>x[0]===p.n&&x[1]==="person")});if(p.ask)o.ask=true;p.rs.forEach(r=>o.rs.add(r));o.jobs.add(j.k);for(const id of ids)o.w.set(id,p.rs)}}
const fpDef=o=>!o.ask&&(o.has||o.jobs.size>1),fpOn=(J,o)=>o.u==null?fpDef(o):o.u,fpIds=o=>[...o.w.keys()].filter(id=>!o.off.has(id));
async function fpRun(jobs){const J=FP,live=()=>FP===J&&!J.stop;J.busy=true;J.stop=false;J.all=jobs.length;J.jobs=jobs;J.done=0;J.fail=[];const put=(j,bad)=>{J.done++;j.fin=!bad;if(bad)J.fail.push(j);else{if(!j.hit)J.none.push(j);fpPut(J,j)}fpTick()};fpDraw();
 const an=jobs.filter(j=>j.kind==="動畫"),tv=jobs.filter(j=>j.kind&&j.kind!=="動畫"),who=jobs.filter(j=>j.p),gap=window.FPMS??2100;
 await Promise.all([(async()=>{const go=l=>l[0].stu?fpAlS(l):fpAl(l),ls=[];for(const[a,n]of[[an.filter(j=>!j.stu),5],[an.filter(j=>j.stu),3]])for(let i=0;i<a.length;i+=n)ls.push(a.slice(i,i+n));for(const[i,l]of ls.entries()){if(!live())return;if(i)await sleep(gap);if(!live())return;try{await go(l);if(live())l.forEach(j=>put(j))}catch(e){for(const j of l){await sleep(gap);if(!live())return;let bad=false;try{await go([j])}catch(x){bad=true}if(live())put(j,bad)}}}})(),
  qaPool(tv.map(j=>async()=>{if(!live())return;const b=TGB;let bad=false;try{await fpTv(j)}catch(e){bad=true}if(!live())return;if(!j.hit&&TGB>b){bad=true;for(const i of j.its)TMID.delete(i.id)}put(j,bad)}),tmKey()?4:1)]);
 /* 已存的人物一次查一位，免得被網站限制次數；沒查完的等一下自動再試一次 */
 const ask=async(l,last)=>{const no=[];for(const j of l){if(!live())return;const r=await tgFind(j.p);if(!live())return;if(r.bad&&!last){no.push(j);continue}j.hit=!r.none;fpWho(J,j.p,tgHits(j.p,r.w));put(j,r.bad)}
  if(no.length){J.wait=no.length;fpTick();for(let t=(window.TGMS??35000);t>0&&live();t-=500)await sleep(500);J.wait=0;await ask(no,true)}};await ask(who);
 if(FP!==J)return;J.busy=false;J.ms=Date.now()-J.t0;if(J.stop)J.left=jobs.filter(j=>!j.fin);fpDraw()}
/* 一位人物參與的作品。已經列在同一位底下的不重複；不確定是哪一季的先不勾 */
function fpWho(J,n,hits){if(!hits.length)return;const k=tgN(n);let o=J.ppl.get(k);if(!o)J.ppl.set(k,o={n,rs:new Set(roOf(n)),jobs:new Set(),w:new Map(),off:new Set(),u:null,stu:roOf(n).includes("stu"),has:true});for(const[id,,on]of hits)if(!o.w.has(id)){o.w.set(id,[]);if(!on)o.off.add(id)}}
/* 查詢途中最多每 0.3 秒重畫一次 */
function fpTick(){const J=FP;if(!J||J.t)return;J.t=setTimeout(()=>{J.t=0;if(FP===J)fpDraw()},300)}
function fpOpen(){const its=D.items.filter(i=>fpKind(i)&&(i.kind!=="電影"||tmKey()));FP={t0:Date.now(),ppl:new Map(),none:[],fail:[],open:new Set(),nokey:!tmKey()&&D.items.some(i=>i.kind==="電影")};fpm.firstElementChild.innerHTML="";fpm.classList.add("open");fpRun([...fpJobs(its),...fpStu(its),...tgPeople().map(p=>({p,its:[]}))])}
function fpClose(){FP=null;fpm.classList.remove("open")}
const fpRo=o=>roLab(o.n,Object.keys(RON).filter(r=>o.rs.has(r)),[...o.w.keys()].map(find).filter(Boolean));
function fpGroups(J){const l=[...J.ppl.values()].filter(o=>o.w.size).sort((a,b)=>b.jobs.size-a.jobs.size||b.w.size-a.w.size||nameCmp(a.n,b.n));const h=l.filter(o=>!o.stu),s=l.filter(o=>o.stu);return[["已儲存的人物",h.filter(o=>o.has)],["出現在多部作品",h.filter(o=>!o.has&&o.jobs.size>1)],["只出現在一部作品",h.filter(o=>!o.has&&o.jobs.size<2)],["製作單位",s]].filter(g=>g[1].length)}
function fpDraw(){const J=FP;if(!J)return;const G=fpGroups(J),isOn=o=>fpOn(J,o)&&fpIds(o).length>0,sel=G.flatMap(g=>g[1]).filter(isOn),not=l=>l.slice(0,12).join("、")+(l.length>12?` 等 ${l.length} 個`:"");
 const st=J.stop&&J.busy?"正在停止⋯":J.wait?`${J.wait} 位稍後重試`:J.busy?winCnt(J.done,J.all):sel.length?`加入 ${sel.length} 個`:G.length?"沒有選取":"";
 const row=o=>{const k=tgN(o.n),on=isOn(o),ws=[...o.w.keys()].map(find).filter(Boolean).sort((a,b)=>String(a.release||"9").localeCompare(String(b.release||"9")));
  return ckFold(k,ckB(`data-fpc="${esc(k)}"`,on,o.n),on,facePic(o.n,CV.get("ip:"+o.n),stuC(o.n,!!o.stu)),o.n,[fpRo(o),ws.length>1?`${nm(ws[0])} 等\u00a0${ws.length}\u00a0部`:nm(ws[0])].filter(Boolean).join(" · "),ws.map(i=>ckSub(`data-fpw="${esc(k+"|"+i.id)}"`,on&&!o.off.has(i.id),nm(i),yOf(i.release))).join(""),o.ask)};
 const sec=([h,l],g)=>`<section class="tgs"><div class="tgh"><h3>${h}</h3></div><div class="card face">${l.length>1?ckAll(`data-fpa="${g}"`,l.every(isOn),l.filter(isOn).length,l.length):""}${l.map(row).join("")}</div></section>`;
 /* 搜尋途中照找到的順序往下加，不重新分組，正在看的列不會被推走 */
 const run=()=>{const cur=(J.jobs||[]).find(j=>!j.fin),l=[...J.ppl.values()].filter(o=>o.w.size);return`<section class="tgs">${l.length?`<div class="tgh"><h3>找到 ${l.length} 個</h3></div>`:""}<div class="card face">${ckRun("data-fpst","fp",J.done,J.all,J.stop)}${l.map(row).join("")}</div>${l.length?"":winBusy(cur?cur.p||nm(cur.it):"")}</section>`};
 const N=J.none,no=[["沒有找到這些作品的人物",N.filter(j=>!j.stu&&!j.p).map(j=>moBase(nm(j.it)))],["沒有找到這些作品的製作單位",N.filter(j=>j.stu).map(j=>nm(j.it))],["找不到這些人物",N.filter(j=>j.p).map(j=>j.p)]];
 winPut(fpm.firstElementChild,dxHd("補上關聯",st,"加入關聯",{off:!sel.length||J.busy})+`<div class="nfsc">${J.busy?run():G.map(sec).join("")||winNone(RI.person,"沒有可以補上的關聯")}${J.busy?"":(J.fail.length?winBad(`無法連線，${J.fail.length} 項未完成`,"data-fpre"):J.left&&J.left.length?winBad(`${J.left.length} 項還沒搜尋`,"data-fpre","繼續"):"")+no.map(([h,l])=>l.length?`<p class="gf">${h}：${tx(not(l))}</p>`:"").join("")+(J.nokey?`<p class="gf">設定 TMDB 金鑰後，才能搜尋電影的導演和演員。</p>`:"")}</div>`)}
function fpApply(){const J=FP;if(!J||J.busy)return;const l=fpGroups(J).flatMap(g=>g[1]).filter(o=>fpOn(J,o)&&fpIds(o).length);if(!l.length)return;snap();for(const o of l)for(const id of fpIds(o)){const it=find(id);if(!it)continue;for(const r of o.w.get(id))crTag(it,o.n,r);if(!(it.series||[]).some(s=>tgN(s)===tgN(o.n)))it.series=[...(it.series||[]),o.n]}
 fpClose();save();render();if(peekId)renderPeek();toast(`已補上 ${l.length} 個關聯`,true)}
fpm.addEventListener("click",e=>{const x=e.target,J=FP;if(!J)return;const d=k=>{const b=x.closest(`[data-${k}]`);return b&&b.dataset[k]};let v;
 if(x.closest("[data-dxok]"))return fpApply();if(x.closest("[data-fpst]")){J.stop=true;return fpDraw()}if(x.closest("[data-fpre]")){const l=J.left&&J.left.length?J.left:J.fail;J.left=null;return void fpRun(l)}
 if(v=d("fpc")){const o=J.ppl.get(v),on=fpOn(J,o)&&fpIds(o).length>0;o.u=!on;if(!on)o.off.clear()}
 else if(v=d("fpw")){const[k,id]=v.split("|"),o=J.ppl.get(k);if(!(fpOn(J,o)&&fpIds(o).length)){o.u=true;o.off=new Set([...o.w.keys()].filter(z=>z!==id))}else o.off.has(id)?o.off.delete(id):o.off.add(id)}
 else if(v=d("fpa")){const l=fpGroups(J)[+v][1],on=!l.every(o=>fpOn(J,o)&&fpIds(o).length);for(const o of l){o.u=on;if(on)o.off.clear()}}else return;J.hand=true;fpDraw()});
/* 補上關聯、檢查頭像、整理主創都在關聯頁右上的「整理」，手機上在 ⋯ 選單 */
const ipTools=()=>[...(D.items.some(fpKind)?[["fp","補上關聯⋯","",RI.work]]:[]),...(fkNames().length?[["fk","檢查頭像⋯","",RI.person]]:[]),...(crN()?[["cr","整理主創⋯","","edit",`<span class="m">${crN()} 部</span>`]]:[])];
const ipTool=a=>{if(a==="fp")fpOpen();if(a==="fk")fkOpen();if(a==="cr")crOpen()};
$("#pills").addEventListener("click",async e=>{const b=e.target.closest("[data-tgop]");if(b)ipTool(await menu(b,ipTools(),220))});

/* ---------- 系列頁：一排頭像，製作單位、導演、作者、編劇、主演、演員 ----------
   資料就是作品的關聯，不另外存。演員全部留著，出現越多排越前面。
   出現在系列至少三分之二的作品才叫「主演」，剛好三分之二也算，其他的叫「演員」（Ming，2026-12-26）。動畫和真人作品都有的系列只算真人的部數；
   其他至少三分之一的作品都有，單集導演不算代表。還查不到類型的寫「人物」，排最後。窄畫面左右滑動，寬畫面換行。
   影集只列電視公司和出資的平台，製作公司留在作品上但不列在這裡 */
const SCR=[["stu","製作單位"],["dir","導演"],["org","作者"],["wri","編劇"],["cast","主演"],["drv","車手"],["","人物"]];
function scOf(name,m){if(rtype(name)==="person")return[];const c=new Map(),lv=m.filter(i=>!anIs(i)),lb=lv.length?lv:m;let base=0;
 for(const i of m){let any=false;for(const n of new Set(i.series||[])){if(n===name||rtype(n)!=="person")continue;const rs=roOf(n);if(i.kind==="影集"&&rs.includes("stu")&&!tvIs(n))continue;const x=SCR.findIndex(([r])=>rs.includes(r)),k=x<0?SCR.length-1:x;any=true;const o=c.get(n)||{n,k,w:0,at:c.size};o.w++;c.set(n,o)}if(any)base++}
 return[...c.values()].filter(o=>/cast|drv/.test(SCR[o.k][0])||o.w*3>=base).map(o=>({...o,lead:lb.filter(i=>(i.series||[]).includes(o.n)).length*3>=lb.length*2})).sort((a,b)=>a.k-b.k||(SCR[a.k][0]==="cast"?b.lead-a.lead:0)||b.w-a.w||a.at-b.at)}
let scRole=o=>SCR[o.k][0]==="cast"&&!o.lead?RON.cast:SCR[o.k][1];
/* 人名一律分兩行：名一行，姓一行，整排才對齊（Ming，2026-12-26）。De、Van、the 這類字跟著姓，Jr. 不單獨一行。
   中日文名字和只有一個字的名字不拆，製作單位照寬度換行 */
const scNm=(n,s)=>{const w=n.trim().split(/\s+/),L=w.length;if(s||L<2||/[\u2E80-\u9FFF\uAC00-\uD7AF\uF900-\uFAFF]/.test(n))return[n];let k=w.findIndex((x,i)=>i&&i<L-1&&/^(de|del|della|der|di|da|dos|du|la|le|van|von|bin|al|st\.?|the)$/i.test(x));if(k<0)k=L>2&&/^(jr|sr)\.?$|^[IVX]+$/i.test(w[L-1])?L-2:L-1;return[w.slice(0,k).join(" "),w.slice(k).join(" ")]};
/* 欄寬要放得下人名的每一行和製作單位最長的英文字，不從字的中間斷行。用 rem 算，文字放大時跟著變寬 */
let scCx=null;function scFit(l){const x=scCx||(scCx=document.createElement("canvas").getContext("2d"));x.font="500 13px "+getComputedStyle(document.body).fontFamily;
 const w=Math.max(0,...l.flatMap(o=>SCR[o.k][0]==="stu"?o.n.match(/[^\s\/\-\u2E80-\uFFEF]+/g)||[]:scNm(o.n)).map(t=>x.measureText(t).width));return Math.min(10,Math.ceil(w*1.03+6)/16)}
function scHtml(name,m){const l=scOf(name,m);return l.length?`<div class="sxr" role="group" aria-label="製作和演員" style="--wd:${scFit(l)}rem">${l.map(o=>{const u=CV.get("ip:"+o.n),s=SCR[o.k][0]==="stu",r=scRole(o,name);
 return`<button data-scn="${esc(o.n)}" aria-label="前往 ${esc(o.n)}，${r}"><i class="ppi${stuC(o.n,s)}">${u?`<img src="${esc(u)}" alt="">`:s?RI.stu:RI.person}</i><b>${scNm(o.n,s).map(x=>tx(x).replace(/(\w)\/(?=\w)/g,"$1/<wbr>")).join("<br>")}</b><small>${tx(r)}</small></button>`}).join("")}</div>`:""}
out.addEventListener("click",e=>{const b=e.target.closest("[data-scn]");if(b&&!SELM)rlGo(b.dataset.scn)});
/* 補上還沒有的頭像，排在其他頁的前面；重畫時留在原本滑到的位置 */
render=(base=>function(){const a=out.querySelector(".sxr"),x=a&&a.scrollLeft,n=IPV;base.apply(this,arguments);const b=out.querySelector(".sxr");if(b&&x&&n===scLast)b.scrollLeft=x;scLast=IPV;if(b&&V().id==="ip"&&STATS==null&&!Q&&idb&&CV.size)ipWant([...[...b.querySelectorAll("[data-scn]")].map(e=>e.dataset.scn).reverse(),IPV],true)})(render);
var scLast=null;
/* ---------- 帶入資料：加入視窗裡，已在資料庫的作品可以用搜尋結果補上空白的欄位 ----------
   先列出要改什麼，打勾才寫入。評分、日期、短評、已看集數不動 */
const dxS=i=>itSeaN(i)||1,dxAn=x=>Math.max(cvSeason(x.m.title.native),cvSeason(x.m.title.romaji),cvSeason(x.m.title.english))||1;
const dxNm=(g,x)=>[...(g==="w"?[x.title,x.en,x.ja]:(g==="a"||g==="t")&&!x.zh?[]:[x.title]),x.f&&x.f.orig,...(x.m?[x.m.title.romaji]:[])].filter(Boolean).map(n=>cvNorm(moBase(n))).filter(Boolean);
const dxFm=x=>x.mv||!!x.f&&(x.f.kind==="電影"||x.f.fmt==="劇場版");
/* 只有名稱的作品（之前從 Netflix 加入的）：原文名稱是照抄片名，類別也可能不對，這兩項可以更正 */
const dxBare=i=>!i.release&&(!i.orig||cvNorm(moBase(i.orig))===cvNorm(moBase(i.title)));
/* 缺什麼。只看搜尋結果就知道的，用來決定要不要出現「帶入資料」 */
function dxMiss(it,g,x){const f=x.f||{};if(isBox(it)||g==="w")return false;const kd=dxBare(it)?f.kind||it.kind:it.kind,film=dxFm(x);
 return!cvOf(it)&&!!x.big||["orig","release","region"].some(k=>isEmpty(it[k])&&f[k]&&(k!=="release"||film||g==="a"||dxS(it)<2))||kd==="動畫"&&!it.fmt&&!!f.fmt||kd!==it.kind||!film&&!(+it.eps>0)&&(g!=="a"||f.eps>0)||dxBare(it)&&!!f.orig&&cvNorm(moBase(f.orig))!==cvNorm(moBase(it.orig))||g==="a"&&kd==="動畫"&&!stHas(it,"stu")&&stAll(x.m).length>0}
/* 季數也要相同，第 2 季不會被當成已有的第 1 季。TVmaze 和 TMDB 一筆就是整部影集，任何一季都算 */
function dxHave(g,x){const ns=dxNm(g,x),film=dxFm(x),y=+yOf(x.f&&x.f.release)||0,l=D.items.filter(i=>{if(!nfNames(i).some(n=>ns.includes(n)))return false;if(g==="w")return true;
  if((i.kind==="電影"||i.fmt==="劇場版")!==film&&!dxBare(i))return false;if(g==="a"&&!film&&!isBox(i)&&dxS(i)!==dxAn(x))return false;
  if(!dxBare(i)&&i.kind&&(i.kind==="動畫")!==(x.f.kind==="動畫"))return false;const z=+yOf(i.release)||0;return!y||!z||Math.abs(y-z)<2||!film&&(g!=="a"?z>y:false)}).sort((a,b)=>dxS(a)-dxS(b));
 if(!l.length)return null;const it=l.find(i=>dxMiss(i,g,x)),r=it||l[0];return{it:r,fix:!!it,same:g==="a"||film}}
/* 那一季的封面。沒有 TMDB 金鑰時，TVmaze 有各季自己的圖 */
async function dxCover(g,x,it,s,b){if(s&&s.n>1&&!tmKey()&&s.img)return s.img;if(b)try{const u=await cvAuto(it);if(u)return u}catch(e){}return cvFor(g,x,it)}
/* 還沒有的關聯：動畫找製作單位和作者，動畫電影再加上導演，電影找導演和演員（迪士尼這類動畫電影找製作單位和導演），影集找電視公司和演員 */
const dxNeed=it=>(it.kind==="動畫"?["stu","org",...(ppFilm(it)?["dir"]:[])]:it.kind==="電影"?anIs(it)?["stu","dir"]:["dir","cast"]:it.kind==="影集"?["stu","cast"]:[]).filter(r=>!stHas(it,r));
async function dxRel(it,g,x,gate,b){const an=it.kind==="動畫",need=dxNeed(it);if(!need.length)return[];const go=gate||(f=>f());let l=[];
 if(an)l=g==="a"?[...(b?[]:stO(stAll(x.m))),...(need.includes("org")||need.includes("dir")?ppStaff(await go(()=>ppAl(x.m.id)).catch(()=>null),ppFilm(it)):[])]:await go(()=>ppAnime(it));/* 同一部影集的各季只查一次 */else{const c=x.ppc||(x.ppc={});l=await(c[it.kind]||(c[it.kind]=ppFind({g,x,d:it},it.kind)))}
 return ppMerge(l).map(p=>({n:p.n,ask:p.ask,rs:p.rs.filter(r=>need.includes(r)||it.kind==="電影"&&r==="stu"||an&&r==="dir"&&need.includes("org")&&!(it.series||[]).some(s=>tgN(s)===tgN(p.n)))})).filter(p=>p.rs.length)}
/* 各季的集數和日期。同一筆搜尋結果只查一次 */
const dxSea=(g,x)=>x.seap||(x.seap=(async()=>{const e={g,x,d:{title:x.title,kind:(x.f||{}).kind,status:"",platforms:[],eps:null},o:"{}"};await pvSea(e);x.net=e.d.platforms;return e.sea||[]})());
/* 用一筆搜尋結果算出要改哪些欄位。step 在封面和關聯還沒查完時先交出已知的；live 是還要不要繼續 */
async function fxCalc(it,g,x,{step,live=()=>true,gate,cv}={}){const f={...x.f},n=dxS(it),film=dxFm(x),bare=dxBare(it);let s=null;
 if(!film&&(g==="t"||g==="m")){const ss=await dxSea(g,x);s=ss.find(z=>z.n===n)||(ss.length===1&&n<2?ss[0]:null);f.eps=s?s.eps:null;f.release=s?s.release:n<2?f.release:""}
 /* TMDB 的電影搜尋結果沒有地區 */
 else if(g==="m"&&!f.region&&isEmpty(it.region)){const d=await tm(`/movie/${x.x.id}`).catch(()=>null),o=d&&tmCt(d);if(o){f.region=o.r;f.rq=o.ask}}
 if(!live())return null;const l=[],add=(k,b)=>{if(b!=null&&b!==""&&!(OPTT.includes((P(k)||{}).t)&&!P(k).o.some(o=>o[0]===b)))l.push({k,n:pn(k),a:isEmpty(it[k])?"":it[k],b,on:true})};
 if(f.kind&&(isEmpty(it.kind)||bare&&f.kind!==it.kind))add("kind",f.kind);const kd=l.length?f.kind:it.kind;
 if(kd==="動畫"&&(!it.fmt||kd!==it.kind))add("fmt",f.fmt);if(isEmpty(it.orig)||bare&&f.orig&&cvNorm(moBase(f.orig))!==cvNorm(moBase(it.orig)))add("orig",f.orig);
 if(!film&&!(+it.eps>0)&&+f.eps>0)add("eps",f.eps);if(isEmpty(it.release))add("release",f.release);if(isEmpty(it.region)){add("region",f.region);const d=l.find(d=>d.k==="region");if(d&&f.rq)d.ask=true}
 /* 平台只在空白時帶入：影集用電視台或串流平台 */{const pf=(f.platforms||[]).length?f.platforms:x.net||[];if(!film&&!(it.platforms||[]).length&&pf.length)l.push({k:"platforms",n:pn("platforms"),a:"",b:pf.join("、"),p:pf,on:true})}
 const it2={...it};for(const d of l)if(d.k!=="platforms")it2[d.k]=d.b;if(step)step(l);
 const[u,rel]=await Promise.all([cv||cvOf(it)?null:dxCover(g,x,it2,s).catch(()=>x.big||null),dxRel(it2,g,x,gate).catch(()=>[])]);return live()?fxMore(l,u,rel,it2):null}
/* 加上封面和關聯 */
function fxMore(l,u,rel,it){if(u)l.unshift({k:"cv",n:"封面",a:"",b:u,on:true});for(const r of["stu","dir","org","cast","drv"]){for(const ask of[false,true]){const p=rel.filter(p=>p.rs.includes(r)&&!!p.ask===ask).map(p=>p.n);if(p.length)l.push({k:"rel",r,n:r==="cast"?[...new Set(p.map(n=>castNm(n,[it])))].join("、"):RON[r],a:"",b:p.join("、")+(ask?" · 請確認":""),p,on:!ask})}}return l}
/* 寫進作品，封面另外存 */
function fxPut(it,on){for(const d of on)if(d.k==="rel")for(const p of d.p)crTag(it,p,d.r);else if(d.k==="platforms")it.platforms=d.p.slice();else if(d.k!=="cv")it[d.k]=d.b;if(it.kind!=="動畫")it.fmt="";filmEps(it)}
const fxV=(k,a)=>k==="eps"?a+" 集":k==="release"?ddisp(a):String(a);
const fxRow=(d,at)=>`<button class="fr fxr${d.on?"":" off"}" ${at} role="checkbox" aria-checked="${d.on}">${ckI(d.on)}<span class="fxl">${tx(d.n)}</span><span class="fxv">${d.ask?`<em>${tx("請確認")}</em>`:""}${d.k==="cv"?tx("加入封面"):`${d.a!==""?`<s>${tx(fxV(d.k,d.a))}</s>`:""}<span>${tx(fxV(d.k,d.b))}</span>`}</span></button>`;
qam.addEventListener("click",e=>{if(!QA)return;const f=e.target.closest("[data-dxfill]"),m=e.target.closest("[data-dxmore]");
 if(f){const k=f.dataset.dxfill,g=k[0],x=(QA.res[{a:"al",t:"tv",m:"tm"}[g]]||[])[+k.slice(1)],h=x&&dxHave(g,x);if(h)bfOpen([h.it.id],{g,x})}
 /* 全部列出，畫面停在原本的位置 */
 if(m){const box=qam.querySelector(".qabox"),gs=()=>[...qam.querySelectorAll(".qar .qag")],k=gs().indexOf(m.closest(".qag")),at=()=>gs()[k].querySelectorAll(".qai")[5].getBoundingClientRect().top,y=at();QA.all=true;qaRes();for(const a of qam.getAnimations({subtree:true}))if(a.id==="uni")a.finish();box.scrollTop+=at()-y;
  if(!noMotion())gs().forEach(g=>[...g.querySelectorAll(".qai")].slice(6).forEach((r,i)=>r.animate([{opacity:0,transform:"translateY(-8px)"},{opacity:1,transform:"none"}],{duration:320,delay:Math.min(i,12)*30,fill:"backwards",easing:"cubic-bezier(.3,.7,.2,1)"})));
  const n=gs()[k].querySelectorAll(".qai")[6].querySelector("button");if(n)n.focus({preventScroll:true,focusVisible:false})}});
/* ---------- 尋找封面 ----------
   設定裡的：找出所有還沒有圖片的作品、系列、人物和製作單位，直接補上，不動已有的圖片。
   作品頁、關聯頁和選取多部作品後的：列出找到的幾張和目前的，選好按 ✓ 才更換，已有封面的預設維持目前的 */
const cgm=dxModal("cgm","尋找封面");let CG=null;
winReg(cgm,{shut:()=>cgShut(),dirty:()=>CG&&CG.mode==="pick"&&CG.list.some(j=>j.hand&&j.sel>=0)&&["捨棄選取的封面？","目前的封面不會改變。"]});
/* 一個項目目前的圖、名稱和可以選的圖。k：w 作品，s 系列或人物，d 還沒加入的作品 */
const cgNow=j=>j.k==="w"?CV.get(j.id):j.k==="d"?j.now:CV.get(ipK(j.id)),cgFace=j=>j.k==="s"&&rtype(j.id)==="person"&&!roOf(j.id).includes("stu"),cgLive=j=>j.k==="w"?!!find(j.id):j.k==="d"?!!PV:P("series").o.some(o=>o[0]===j.id);
async function cgFind(j){if(j.k!=="s")return cvCands(j.k==="d"?j.it:find(j.id));const r=await(rtype(j.id)==="person"?ipFaces(j.id):ipCands(j.id,ipOf(j.id)));if(!r.c.length&&r.err)throw new Error("net");return r.c}
function cgOne1(j){if(CG)CG.stop=true;CG={mode:"pick",phase:"run",i:0,list:[{c:null,sel:-1,...j}]};cgDraw();cgm.classList.add("open");cgPickRun()}
const CGK=[["w","作品"],["s","系列"],["p","人物"],["c","製作單位"]];
const cgMiss=()=>{const r={w:D.items.filter(i=>(i.orig||i.title)&&!CV.get(i.id)).map(i=>i.id),s:[],p:[],c:[]};for(const[n]of P("series").o)if(!CV.get(ipK(n))&&ipOf(n).length)r[rtype(n)!=="person"?"s":roOf(n).includes("stu")?"c":"p"].push(n);return r},
 cgAll=()=>Object.values(cgMiss()).reduce((n,l)=>n+l.length,0);
const cgName=j=>j.k==="w"?nm(find(j.id)||{title:""}):j.id,cgHas=j=>j.k==="w"?!find(j.id)||CV.get(j.id):CV.get(ipK(j.id))||!ipOf(j.id).length;
/* 設定裡的尋找要花一段時間，關掉視窗後繼續在背景找，再打開會看到進度 */
function cgShut(){if(!(CG&&CG.mode==="all"&&CG.phase==="run"))CG=null;cgm.classList.remove("open")}
function cvFind(){if(CG&&CG.phase==="run"&&CG.mode==="all"){cgDraw();return cgm.classList.add("open")}const by=cgMiss();CG={mode:"all",phase:"ask",by,on:new Set(CGK.map(([k])=>k).filter(k=>by[k].length)),i:0,got:0,list:[],miss:[]};cgDraw();cgm.classList.add("open")}
const cgBar=(J,n)=>pgBar("cg",J.i,n),cgOff=J=>J.off?winBad("無法連線","data-cgre"):"";
function cgDraw(){const J=CG;if(!J)return;const box=cgm.firstElementChild,n=J.list.length;
 if(J.mode==="pick"){const c=J.list.filter(j=>j.sel>=0).length,one=n===1,w=one&&J.list[0].k==="s"?cgFace(J.list[0])?"照片":"圖片":"封面",run=J.phase==="run";
  winPut(box,dxHd("選擇"+w,run?one?"":winCnt(J.i,n):c?one?"":`更換 ${c} 部`:one?"":"沒有選取","更換",{off:!c})+(run&&!one?winBusy(J.wait?`將在 ${J.wait} 秒後繼續`:nm(find((J.list[J.i]||J.list[n-1]).id)||{}),cgBar(J,n)):"")+`<div class="nfsc">${J.list.map((j,q)=>{if(!cgLive(j))return"";const now=cgNow(j),fc=cgFace(j),b=(k,src,lab,lo)=>`<button class="cgi" role="radio" aria-checked="${j.sel===k}" data-cgp="${q},${k}"><span class="cgim${lo?" lo":j.k==="s"&&LGC.get(src)?" lo "+LGC.get(src):""}"${j.k==="s"?" data-lgs":""}>${src?`<img src="${esc(src)}" alt=""${k<0?"":' loading="lazy"'}>`:`<i>${ico("photo")}</i>`}${j.sel===k?`<em class="pvck">${ico("check")}</em>`:""}</span><small>${tx(lab)}</small></button>`,no=!now&&one?"":b(-1,now,now?"目前":"沒有"+w);
   return`<section class="cgr${one?" one":""}${fc?" fc":""}">${one?"":`<h3 id="cgh${q}">${tx(nm(find(j.id)))}</h3>`}<div class="cgs" role="radiogroup"${one?` aria-label="${w}"`:` aria-labelledby="cgh${q}"`}>${no}${j.c?j.c.map((o,k)=>b(k,o.src,o.lab,o.logo)).join(""):""}${!j.c?run?one?winBusy(J.wait?`將在 ${J.wait} 秒後繼續`:"正在尋找⋯"):"":"<p>未完成</p>":j.c.length?"":`<p>${tx(`找不到其他${w}`)}</p>`}</div></section>`}).join("")}${run?"":cgOff(J)}</div>`);
  for(const m of box.querySelectorAll(".cgi img"))m.onerror=()=>{const b=m.closest(".cgi"),[q,k]=b.dataset.cgp.split(",").map(Number);if(k<0)return;b.remove();if(J.list[q].sel===k){J.list[q].sel=-1;if(CG===J)cgDraw()}}}
 else if(J.phase==="ask"){const m=[...J.on].reduce((s,k)=>s+J.by[k].length,0),ks=CGK.filter(([k])=>J.by[k].length);
  winPut(box,dxHd("尋找封面")+`<div class="nfsc">${ks.length?`<p class="gdp">${tx("為沒有圖片的項目尋找封面、標誌和頭像")}</p><div class="card cgc">${ks.map(([k,l])=>{const on=J.on.has(k);return ckSub(`data-cgk="${k}"`,on,l,J.by[k].length+(k==="w"?" 部":" 個"))}).join("")}</div><p class="gf">${tx("已有的圖片不會更換")}${m?`<br>${tx(`大約需要 ${Math.max(1,Math.round(m*3/60))} 分鐘`)}<br>${tx("可以先關閉視窗，但請保持此頁面開啟")}`:""}${tmKey()?"":`<br>${tx("設定 TMDB 金鑰後可以使用解析度較高的海報")}`}</p><div class="cga"><button class="fb pri" data-cggo${m?"":" disabled"}>${tx("開始")}</button></div>`:winNone("check","所有項目都有圖片")}</div>`)}
 else{const run=J.phase==="run",ms=J.miss.filter(j=>!cgHas(j));
  winPut(box,dxHd("尋找封面",run?winCnt(J.i,n):J.stopped?"已停止":"已完成")+`<div class="nfsc">${run?`${winBusy(J.wait?`將在 ${J.wait} 秒後繼續`:J.cur||"",cgBar(J,n))}<div class="cga"><button class="fb" data-cgstop>${tx("停止")}</button></div>`:`<p class="cgn">${tx(J.got?`已加入 ${J.got} 張圖片`:"沒有加入圖片")}</p>${cgOff(J)}${ms.length?`<h3 class="gh">${tx("找不到圖片")}</h3><div class="card">${ms.map(j=>`<button class="fr" data-cgo="${j.k},${esc(j.id)}"><span>${tx(cgName(j))}</span><span class="fv">${CGK.find(([k])=>k===j.k)[1]}</span>${ico("next")}</button>`).join("")}</div><p class="gf">${tx("打開項目後可以自己選擇圖片")}</p>`:""}`}</div>`)}}
/* 系列和頭像自己會處理錯誤，只回報有沒有找到；沒找到又沒留下「找過了」的記錄，就是連線有問題 */
async function cgOne(j){if(j.k==="w"){const it=find(j.id),u=it&&await cvAuto(it);if(u)await cvSave(j.id,u);return!!CV.get(j.id)}const b=(ipTry.get()[j.id]||[])[0],ok=await(j.k==="s"?ipAuto:faceAuto)(j.id);if(!ok&&!CV.get(ipK(j.id))&&(ipTry.get()[j.id]||[])[0]===b)throw new Error("net");return!!CV.get(ipK(j.id))}
async function cgRun(){const J=CG;J.phase="run";J.off=J.stopped=false;let bad=0;
 for(;J.i<J.list.length;J.i++){if(J.stop){J.stopped=true;break}const j=J.list[J.i];if(cgHas(j))continue;J.cur=cgName(j);if(CG===J)cgDraw();
  try{if(await cgOne(j)){if(++J.got%5===0)render()}else J.miss.push(j);bad=0}catch(e){J.miss.push(j);if(++bad>=3){J.off=true;J.miss.splice(-3);J.i-=2;break}}}
 J.phase="done";render();if(peekId)renderPeek();if(CG===J)cgDraw()}
/* 選取的作品 */
function cgPick(ids){ids=ids.filter(id=>find(id));if(!ids.length)return;if(CG)CG.stop=true;CG={mode:"pick",phase:"run",i:0,list:ids.map(id=>({k:"w",id,c:null,sel:-1}))};cgDraw();cgm.classList.add("open");cgPickRun()}
async function cgPickRun(){const J=CG;J.phase="run";J.off=false;cgDraw();let bad=0;
 for(J.i=0;J.i<J.list.length;J.i++){if(CG!==J)return;const j=J.list[J.i];if(j.c||!cgLive(j))continue;
  try{const b0=cvBad,c=(await cgFind(j)).slice(0,J.list.length>1?8:40);if(!c.length&&cvBad>b0)throw new Error("net");j.c=c;if(CG!==J)return;/* 還沒有圖的先選第一張 */if(!cgNow(j)&&j.c.length&&!j.hand)j.sel=0;bad=0}catch(e){if(++bad>=3||J.list.length===1){J.off=true;break}}
  if(CG===J)cgDraw()}
 if(CG!==J)return;if(J.list.some(j=>!j.c&&cgLive(j)))J.off=true;J.phase="done";cgDraw()}
async function cgApply(){const l=CG.list.filter(j=>j.sel>=0&&j.c&&cgLive(j));if(!l.length)return;cgShut();const pic=j=>j.c[j.sel];
 if(l[0].k==="d")return l[0].W.cover(l[0].id,pic(l[0]).src);
 const key=j=>j.k==="s"?ipK(j.id):j.id,ids=l.map(key);snap(ids.filter(id=>CV.get(id)),ids);if(SELM||SEL.size)selEnd(true);
 await qaPool(l.map(j=>async()=>{const o=pic(j),lb=o.logo&&await faceBlob(o);if(lb)await ipPut(j.id,lb);else await cvSave(key(j),o.src)}));render();if(peekId)renderPeek();toast(l.length>1?`已更換 ${l.length} 部作品的封面`:t("coverSaved"),true)}
cgm.addEventListener("click",e=>{const x=e.target,J=CG;if(!J)return;const d=k=>{const b=x.closest(`[data-${k}]`);return b&&b.dataset[k]};
 if(x.closest("[data-dxok]"))return void cgApply();
 let v=d("cgk");if(v){J.on.has(v)?J.on.delete(v):J.on.add(v);return cgDraw()}
 v=d("cgp");if(v){const[q,k]=v.split(",").map(Number);J.list[q].sel=k;J.list[q].hand=true;return cgDraw()}
 if(x.closest("[data-cggo]")){J.list=CGK.filter(([k])=>J.on.has(k)).flatMap(([k])=>J.by[k].map(id=>({k,id})));return void cgRun()}
 if(x.closest("[data-cgstop]")){J.stop=true;return}if(x.closest("[data-cgre]"))return void(J.mode==="pick"?cgPickRun():cgRun());
 v=d("cgo");if(v){const i=v.indexOf(","),id=v.slice(i+1);const y=cgm.querySelector(".nfsc")?.scrollTop||0,back=()=>{if(CG&&CG!==J)return;CG=J;cgDraw();cgm.classList.add("open");const s=cgm.querySelector(".nfsc");if(s)s.scrollTop=y},s=v[0]==="w"?null:navSnap(back);cgShut();s?navGo(id,s):pkFrom(id,back)}});
/* 選取列和右鍵選單的「封面」 */
async function cvBulk(an,ids){const a=await menu(an,[["find","尋找封面⋯","","cvs"],...(ids.some(id=>CV.get(id))?[["rm","移除封面","danger","cvdel"]]:[])],230);if(a==="find")cgPick(ids);if(a==="rm")cvDrop(ids)}
/* ---------- 帶入資料：從網路找缺少的封面、欄位和關聯 ----------
   作品頁、加入視窗和選取多部作品後的都用這個視窗。清單照選取的順序排，找到一部更新一列，不會重新排列。
   名稱、年份和季數都對得上的預設選取，其他標示「請確認」並預設不選。按 ✓ 才寫入，只補空白，評分、日期、短評和已看集數不動 */
const bfm=dxModal("bfm","帶入資料");let BF=null;
/* 加入預覽裡的草稿也用這個視窗：BF.ds 是那幾張卡片，帶入的內容寫回草稿，按 ✓ 加入才存 */
const bfE=id=>BF&&BF.ds&&BF.ds.find(e=>e.d.id===id),bfF=id=>{const e=bfE(id);return e?e.d:find(id)},bfCv=it=>{const e=bfE(it.id);return e?e.cv:cvOf(it)};
winReg(bfm,{shut:()=>bfShut(),busy:()=>BF&&!!BF.put,dirty:()=>{const J=BF;if(!J||!J.ws.length)return;return J.hand?winLost:winSlow(J)&&(J.busy?["停止搜尋？","找到的資料不會帶入。"]:bfN(J)&&winWait)}});
const bfFilm=it=>it.kind==="電影"||it.fmt==="劇場版",bfLack=(it,cv=cvOf(it),rel=true)=>!cv||["kind","orig","release","region"].some(k=>isEmpty(it[k]))||it.kind==="動畫"&&!it.fmt||!bfFilm(it)&&!(+it.eps>0)||rel&&dxNeed(it).length>0;
const bfOn=w=>w.on&&!w.busy&&!w.old&&w.l.some(d=>d.on),bfN=J=>J.ws.filter(bfOn).length;
/* 同一部影集的各季共用一次搜尋；動畫各季在 AniList 是不同筆，分開找 */
function bfJobs(ws){const m=new Map();for(const w of ws){const it=bfF(w.id);if(!it)continue;const o=String(it.orig||"").split(" / ")[0].trim(),an=it.kind==="動畫",q=(an?o:moBase(o))||moBase(it.title)||it.title,k=it.kind+"|"+cvNorm(q);m.has(k)?m.get(k).ws.push(w):m.set(k,{q,q2:moBase(it.title),an:an||(dxBare(it)||!it.kind?undefined:false),ws:[w]})}return[...m.values()]}
/* 搜尋結果裡可能是這部作品的，最像的排前面 */
function bfCands(it,r,q){const bare=dxBare(it),ns=nfNames(it).concat(q?cvNorm(moBase(q)):[]),full=[...String(it.orig||"").split(" / "),it.title].filter(Boolean).map(cvNorm),y=+yOf(it.release)||0,n=dxS(it),film=bfFilm(it),any=bare||it.kind==="紀錄片"||it.kind==="其他",ord=it.kind==="動畫"?"amt":"mta",out=[];
 for(const c of qaCands(r)){if(c.g==="w")continue;const f=c.x.f,cf=dxFm(c.x),z=+yOf(f.release)||0,nn=dxNm(c.g,c.x);
  if(!q&&(!any&&cf!==film||!bare&&it.kind&&(it.kind==="動畫")!==(f.kind==="動畫")))continue;
  const ex=c.g==="a"&&[c.x.m.title.native,c.x.m.title.romaji,c.x.m.title.english].some(t=>t&&full.includes(cvNorm(t)));
  if(!q&&c.g==="a"&&!cf&&!ex&&dxAn(c.x)!==n)continue;
  /* 影集後面幾季只知道首播在它之前 */
  if(!q&&y&&z&&(!cf&&c.g!=="a"&&n>1?z>y:Math.abs(y-z)>1))continue;
  c.eq=ex||nn.some(t=>ns.includes(t));if(!q&&!c.eq&&!nn.some(t=>ns.some(m=>cvDice(t,m)>=.75)))continue;
  c.dy=y&&z?Math.abs(y-z):9;c.ser=!cf&&c.g!=="a";out.push(c)}
 return out.sort((a,b)=>b.eq-a.eq||ord.indexOf(a.g)-ord.indexOf(b.g)||(a.ser?0:a.dy-b.dy)).slice(0,8)}
/* 挑一筆，並判斷能不能確定。同名的影集用那一季的年份分辨 */
async function bfPick(it,c){if(!c.length)return[-1,false];if(!c[0].eq)return[0,false];const y=+yOf(it.release)||0,n=dxS(it),same=c.filter(o=>o.eq&&o.g===c[0].g);
 if(c[0].ser){let bad=false;if(y)for(const o of same.slice(0,4)){const ss=await dxSea(o.g,o.x),s=ss.find(z=>z.n===n),z=s&&+yOf(s.release);if(z&&Math.abs(z-y)<2)return[c.indexOf(o),true];if(z||ss.length&&!s)bad=true}return[0,same.length===1&&!bad]}
 return[0,same.filter(o=>o.dy===c[0].dy).length===1]}
/* 算出一部作品要帶入什麼。沒有對到搜尋結果時，仍然找封面和關聯，這兩項自己會核對名稱和年份 */
async function bfCalc(J,w){const it=bfF(w.id),c=w.c[w.ci],live=()=>BF===J&&!!bfF(w.id);if(!it)return;let l;
 if(c)l=await fxCalc(it,c.g,c.x,{live,cv:bfCv(it),gate:it.kind==="動畫"?nfGate:null});
 else{const g=it.kind==="動畫"?nfGate:f=>f(),[u,rel]=await Promise.all([bfCv(it)?null:g(()=>cvAuto(it)).catch(()=>null),dxRel(it,"",{},g).catch(()=>[])]);l=live()?fxMore([],u,rel,it):null}
 /* 分成好幾季加入時，日期和集數由各季自己填 */const e=bfE(w.id);if(l)w.l=e&&pvS(e)?l.filter(d=>d.k!=="eps"&&d.k!=="release"):l}
async function bfRun(){const J=BF,live=()=>BF===J&&!J.stop;J.busy=true;J.stop=J.off=false;let bad=0;bfDraw();
 await qaPool(bfJobs(J.ws.filter(w=>!w.done)).map(j=>async()=>{if(!live())return;for(const w of j.ws){w.st="run";bfRe(w)}const b0=cvBad;let r=null;
  try{r=await qaSearch(j.q,nfGate,j.an);if(BF===J&&j.q2&&cvNorm(j.q2)!==cvNorm(j.q)&&!j.ws.some(w=>bfF(w.id)&&bfCands(bfF(w.id),r).length))r=await qaSearch(j.q2,nfGate,j.an)}catch(e){}if(BF!==J)return;
  const none=!r||!qaCands(r).some(c=>c.g!=="w");if(!r||none&&(r.err||cvBad>b0||!navigator.onLine)){for(const w of j.ws){w.st="bad";bfRe(w)}if(++bad>=3)J.off=J.stop=true;return}bad=0;
  /* 有日期的季先對，同一部影集的其他季就用同一筆 */j.ws.sort((a,b)=>!((bfF(a.id)||{}).release)-!((bfF(b.id)||{}).release));
  for(const w of j.ws){if(!live()){if(BF===J){w.st="";bfRe(w)}continue}const it=bfF(w.id);if(it)try{w.c=bfCands(it,r);[w.ci,w.sure]=await bfPick(it,w.c);const h=j.hit&&w.c.findIndex(c=>c.x===j.hit);if(!w.sure&&h>=0)[w.ci,w.sure]=[h,true];if(w.ci<0)w.sure=true;else if(w.sure&&w.c[w.ci].ser)j.hit=w.c[w.ci].x;await bfCalc(J,w);/* 類別會被更正的，也先讓人看過 */if(w.l.some(d=>d.k==="kind"&&d.a!==""))w.sure=false}catch(e){}if(BF!==J)return;w.on=(w.sure||bfOne(J))&&w.l.length>0;w.st="ok";w.done=true;bfRe(w);bfHead()}}),3);
 if(BF!==J)return;J.busy=false;J.ms=Date.now()-J.t0;for(const w of J.ws)if(!w.done&&w.st==="run")w.st="";bfDraw()}
const bfOne=J=>J.ws.length===1&&!J.many,bfHd=J=>{const n=bfN(J);return dxHd("帶入資料",J.put?bfOne(J)?"正在帶入⋯":`正在帶入 ${J.put[0]} / ${J.put[1]}`:bfOne(J)?"":J.busy?J.stop?"正在停止⋯":winCnt(J.ws.filter(w=>w.done).length,J.ws.length):"","帶入",{off:J.busy||!!J.put||!n})};
/* 一列：標題下面寫找到了什麼，展開後可以取消個別項目、改選其他搜尋結果或換名稱搜尋。只有一部時直接展開 */
const bfLab=c=>`${c.title}（${[c.x.f.kind==="動畫"?c.x.f.fmt||c.x.f.kind:c.x.f.kind,yOf(c.x.f.release)].filter(Boolean).join(" ")}）`;
function bfRow(w,q){const J=BF,one=bfOne(J),it=bfF(w.id);if(!it)return"";const cv=w.l.find(d=>d.k==="cv"),im=bfCv(it)||cv&&cv.b,on=bfOn(w),sum=[...new Set(w.l.map(d=>d.n))].join("、"),ask=w.done&&!w.sure&&w.ci>=0,info=[it.kind,yOf(it.release)].filter(Boolean).join(" · ");
 const s=w.busy?"正在搜尋⋯":w.st==="bad"?"無法連線":one||!w.done?info:sum||(w.ci<0?"找不到相符的作品":"沒有可以帶入的資料");
 const pic=winPic(im),head=`${pic}<span class="bfx"><b>${tx(nm(it))}</b>${ask?`<small class="bfq">${ico("warn")}<span>${one?"請確認搜尋結果":"請確認："+tx(bfLab(w.c[w.ci]))}</span></small>`:""}<small>${tx(s)}</small></span>`;
 if(!w.done)return one?`<div class="bfw np one" data-bfw="${q}"><div class="card"><div class="bfs">${head}</div></div>${w.st==="run"?winBusy("正在搜尋⋯"):""}</div>`:`<div class="bfw np off" data-bfw="${q}"><div class="bfs">${head}</div></div>`;
 const wait=w.busy||w.old,find1=`<div class="bfqr">${winFind(`data-bfq="${q}"`,w.q,"搜尋名稱",`data-bfx="${q}"`)}</div>`,
  res=w.c.length?`<label class="fr"><span class="fxl">搜尋結果</span><select data-bfs="${q}"${wait?" disabled":""}>${w.c.map((c,i)=>`<option value="${i}"${i===w.ci?" selected":""}>${esc(bfLab(c))}</option>`).join("")}</select></label>`:"",
  items=w.l.map((d,i)=>fxRow({...d,on:(one||on||wait&&w.on)&&d.on},`data-bfd="${q},${i}"${wait?" disabled":""}`)).join("")||(w.busy?"":`<p class="bfno">${w.ci<0?"找不到相符的作品，可以換名稱再搜尋。":"沒有可以帶入的資料。"}</p>`);
 if(one)return`<div class="bfw np one${wait?" old":""}" data-bfw="${q}"><div class="card"><div class="bfs">${head}</div><div class="bfd">${find1}${res}</div></div>${items?`<div class="card">${w.l.length>1?ckAll(`data-bfda="${q}"${wait?" disabled":""}`,w.l.every(d=>d.on),w.l.filter(d=>d.on).length,w.l.length):""}<div class="bfd">${items}</div></div>`:""}</div>`;
 return`<div class="bfw${on||wait&&w.on?"":" off"}${wait?" old":""}" data-bfw="${q}">${w.l.length&&!wait?ckB(`data-bfc="${q}"`,on,nm(it)):""}<details${w.open?" open":""}><summary class="bfs">${head}${ico("down")}</summary><div class="bfd">${find1}${res}${items}</div></details></div>`}
/* 只換一列，展開的狀態和焦點留著 */
function bfRe(w){const J=BF,q=J?J.ws.indexOf(w):-1,o=q>=0&&bfm.querySelector(`[data-bfw="${q}"]`);if(!o)return;const b=bfm.firstElementChild,h0=winH(b),a=document.activeElement,k=o.contains(a)&&["bfc","bfd","bfs","bfq"].find(k=>a.dataset[k]!=null),v=k&&a.dataset[k],sm=o.contains(a)&&a.tagName==="SUMMARY",dt=o.querySelector("details");if(dt)w.open=dt.open&&!dt.classList.contains("fshut");
 const kq=o.querySelector(".bfqr");if(kq&&kq.contains(a)&&w.done){const t=document.createElement("template");t.innerHTML=bfRow(w,q);const n=t.content.firstElementChild,m=n.querySelector(".bfqr");if(m){winKeep(o,n,kq,m);return winGrow(b,h0,bfOne(J))}}
 o.outerHTML=bfRow(w,q);const f=k?bfm.querySelector(`[data-${k}="${v}"]`):sm&&bfm.querySelector(`[data-bfw="${q}"] summary`);if(f)f.focus({preventScroll:true});winGrow(b,h0,bfOne(J))}
/* 標題、進度和全選。搜尋時全選的位置是「停止」 */
function bfHead(){const J=BF;if(!J)return;const box=bfm.firstElementChild,a=document.activeElement,k=a&&box.contains(a)&&["dxx","dxok","bfa"].find(k=>a.dataset[k]!=null);box.querySelector(".nfh").outerHTML=bfHd(J);box.querySelector("[data-dxx]").disabled=!!J.put;
 const p=box.querySelector(".pgw"),pg=J.put&&!bfOne(J)?pgBar("bf",...J.put):"";if(p)p.outerHTML=pg;else if(pg)box.querySelector(".nfh").insertAdjacentHTML("afterend",pg);
 const l=J.ws.filter(w=>w.l.length),t=box.querySelector(".bfa");if(t)t.innerHTML=J.busy?ckRun("data-bfstop","bf",J.ws.filter(w=>w.done).length,J.ws.length,J.stop):l.length>1||J.busy||J.put?ckAll(`data-bfa${J.busy||J.put||l.length<2?" disabled":""}`,l.length&&l.every(bfOn),bfN(J),J.ws.length):"";
 const f=k&&box.querySelector(`[data-${k}]`);if(f&&!f.disabled)f.focus({preventScroll:true})}
function bfDraw(){const J=BF;if(!J)return;const box=bfm.firstElementChild,h0=winH(box),sc=box.querySelector(".nfsc"),y=sc?sc.scrollTop:0,left=J.ws.filter(w=>!w.done).length,fix=J.ws.some(w=>w.l.some(d=>d.a!=="")),one=bfOne(J);
 for(const[q,w]of J.ws.entries()){const d=box.querySelector(`[data-bfw="${q}"] details`);if(d)w.open=d.open&&!d.classList.contains("fshut")}
 const no=(h,l)=>l.length?`<p class="gf">${h}：${tx(l.slice(0,12).map(i=>nm(i)).join("、")+(l.length>12?` 等 ${l.length} 部`:""))}</p>`:"";
 box.innerHTML=bfHd(J)+`<div class="nfsc">${J.ws.length?`${!J.busy&&left?winBad(one?"無法連線":J.off?`無法連線，${left} 部未完成`:`${left} 部未完成`,"data-bfre",J.off||one?"重試":"繼續"):""}${one?bfRow(J.ws[0],0):`<div class="card"><div class="bfa"></div>${J.ws.map(bfRow).join("")}</div>`}<p class="gf">${fix?"劃線的內容會被更正，其他項目只填入空白欄位。":"只填入空白欄位。"}評分、短評、已看集數，以及開始和看完的日期不會改變。</p>`:winNone("check",J.many?"選取的作品不缺資料":"這部作品不缺資料")}${J.ws.length&&J.full?`<p class="gf">另外 ${J.full} 部不缺資料。</p>`:""}${no("需要先拆開各季",J.box)}${!tmKey()&&J.ws.some(w=>w.done&&(bfF(w.id)||{}).kind==="電影"&&!w.l.some(d=>d.k==="rel"))?`<p class="gf">設定 TMDB 金鑰後，才能搜尋電影的上映日期、地區、導演和演員。</p>`:""}</div>`;
 bfHead();box.querySelector(".nfsc").scrollTop=y;winGrow(box,h0,one)}
/* p 是已經選好的搜尋結果，從加入視窗過來時使用 */
function bfOpen(ids,p,ds){const its=ds?ds.map(e=>e.d):ids.map(find).filter(Boolean),/* 卡片上已經查過關聯的，不因為缺關聯再列一次 */lack=i=>{const e=ds&&ds.find(e=>e.d===i);return e?bfLack(i,e.cv,!e.pl):bfLack(i)};if(!its.length)return;const box=its.filter(isBox),l=its.filter(i=>!isBox(i)&&(p||lack(i)));PGV.bf=0;
 BF={ds,t0:Date.now(),box,many:its.length>1,pre:p,full:its.length-box.length-l.length,ws:l.map(i=>({id:i.id,st:"",q:moBase(i.title)||i.title,c:[],ci:-1,l:[],on:false,sure:true}))};bfm.firstElementChild.innerHTML="";bfm.firstElementChild.style.minHeight="";bfm.firstElementChild._mh=0;bfm.classList.add("open");!l.length?bfDraw():p?bfPre():bfRun()}
/* 不用搜尋，直接用選好的那一筆 */
async function bfPre(){const J=BF,w=J.ws[0],c=qaCands({[{a:"al",t:"tv",m:"tm"}[J.pre.g]]:[J.pre.x]})[0];J.busy=true;w.st="run";bfDraw();w.c=[c];w.ci=0;try{await bfCalc(J,w)}catch(e){}if(BF!==J)return;J.busy=false;w.on=w.l.length>0;w.st="ok";w.done=true;bfDraw()}
/* 換名稱搜尋：結果都列出來，由使用者挑 */
async function bfAgain(w,q){const J=BF,it=bfF(w.id);clearTimeout(w.tm);if(!q.trim()||!it)return;const k=w.k=(w.k||0)+1,live=()=>BF===J&&w.k===k;w.q=q;q=q.trim();w.rq=q;w.old=false;w.busy=true;J.hand=true;bfRe(w);bfHead();let r=null;try{r=await qaSearch(q,nfGate,it.kind==="動畫"||(dxBare(it)||!it.kind?undefined:false))}catch(e){}if(!live())return;
 w.c=r?bfCands(it,r,q):[];w.l=[];[w.ci,w.sure]=await bfPick(it,w.c).catch(()=>[w.c.length?0:-1,false]);if(w.ci<0)w.sure=true;else try{await bfCalc(J,w)}catch(e){}if(!live())return;w.busy=false;w.on=w.l.length>0;w.open=true;bfRe(w);bfHead();if(!r)toast("無法連線")}
/* 沒有套用的搜尋結果不留著，之後尋找封面時重新比對 */
function bfShut(){if(BF)for(const w of BF.ws)TMID.delete(w.id);BF=null;bfm.classList.remove("open")}
/* 帶入草稿：算使用者選過的內容，之後自動查到的不會蓋掉 */
function bfDraft(J,l){const n=l.length;for(const w of l){const e=J.ds.find(e=>e.d.id===w.id),on=w.l.filter(d=>d.on),c=on.find(d=>d.k==="cv");fxPut(e.d,on);pvFix(e.d);if(c&&!e.cv){e.cv=c.b;e.cu=1}if(e.ask)for(const d of on)delete e.ask[d.k]}
 bfShut();if(PV){for(const w of l){const e=J.ds.find(e=>e.d.id===w.id);pvRe(e)}pvHead()}toast(n>1?`已為 ${n} 部作品帶入資料`:"已帶入資料")}
async function bfApply(){const J=BF,l=J.ws.filter(w=>bfOn(w)&&bfF(w.id));if(J.busy||J.put||!l.length)return;if(J.ds)return bfDraft(J,l);const cv=l.filter(w=>w.l.some(d=>d.on&&d.k==="cv")&&!CV.get(w.id));
 snap(null,cv.length?cv.map(w=>w.id):null);for(const w of l)fxPut(bfF(w.id),w.l.filter(d=>d.on));save();
 if(cv.length){let i=0;PGV.bf=0;J.put=[0,cv.length];bfHead();await qaPool(cv.map(w=>async()=>{try{await cvSave(w.id,w.l.find(d=>d.k==="cv").b)}finally{J.put[0]=++i;if(BF===J)bfHead()}}))}
 bfShut();if(SELM||SEL.size)selEnd(true);render();if(peekId)renderPeek();if(QA)qaRes();toast(l.length>1?`已為 ${l.length} 部作品帶入資料`:"已帶入資料",true)}
bfm.addEventListener("click",e=>{const x=e.target,J=BF;if(!J||J.put)return;const d=k=>{const b=x.closest(`[data-${k}]`);return b&&b.dataset[k]};
 if(x.closest("[data-dxok]"))return void bfApply();
 if(x.closest("[data-bfstop]")){J.stop=true;return bfHead()}if(x.closest("[data-bfre]"))return void bfRun();
 if(x.closest("[data-bfa]")){const l=J.ws.filter(w=>w.l.length),on=!l.every(bfOn);J.hand=true;for(const w of l)bfSet(w,on);return bfHead()}
 let v=d("bfx");if(v){const i=bfm.querySelector(`[data-bfq="${v}"]`);i.value="";i.focus();return bfType({target:i})}
 v=d("bfda");if(v){const w=J.ws[+v],on=!w.l.every(o=>o.on);J.hand=true;for(const o of w.l)o.on=on;bfRe(w);return bfHead()}
 v=d("bfc");if(v){const w=J.ws[+v];J.hand=true;bfSet(w,!bfOn(w));return bfHead()}
 v=d("bfd");if(v){const[q,i]=v.split(",").map(Number),w=J.ws[q];J.hand=true;if(!bfOne(J)&&!bfOn(w)){w.on=true;w.l.forEach((o,k)=>{o.on=k===i})}else w.l[i].on=!w.l[i].on;bfRe(w);bfHead()}});
function bfSet(w,on){w.on=on;if(on&&!w.l.some(d=>d.on))for(const d of w.l)d.on=true;bfRe(w)}
bfm.addEventListener("change",async e=>{const v=e.target.dataset.bfs,J=BF;if(v==null||!J)return;const w=J.ws[+v];J.hand=true;w.ci=+e.target.value;w.sure=w.busy=true;w.l=[];bfRe(w);bfHead();try{await bfCalc(J,w)}catch(x){}if(BF!==J)return;w.busy=false;w.on=w.l.length>0;bfRe(w);bfHead()});
/* 換名稱：一開始打字，舊的結果就變淡、不能帶入，停下來 0.5 秒後自動搜尋；注音選字中不算 */
function bfType(e){const v=e.target.dataset&&e.target.dataset.bfq,J=BF;if(v==null||!J||J.put)return;const w=J.ws[+v],s=e.target.value;if(e.isComposing||e.type==="input"&&s===w.q)return;w.q=s;w.k=(w.k||0)+1;clearTimeout(w.tm);J.hand=true;{w.busy=false;w.old=true;if(s.trim())w.tm=setTimeout(()=>{if(BF===J)bfAgain(w,w.q)},500)}bfRe(w);bfHead()}
bfm.addEventListener("input",bfType);bfm.addEventListener("compositionend",e=>setTimeout(()=>bfType(e)));
bfm.addEventListener("keydown",e=>{const v=e.target.dataset&&e.target.dataset.bfq;if(v!=null&&e.key==="Enter"&&!e.isComposing){e.preventDefault();bfAgain(BF.ws[+v],e.target.value)}});
/* ---------- 匯入確認：加入檔和 Excel 先列出會加入、更新和刪除什麼，按 ✓ 才寫入 ----------
   新作品點進去是加入預覽的卡片，可以先修改；現有作品展開後可以取消個別項目，跟「帶入資料」一樣。
   IM.sch 是加上檔案裡新關聯之後的選項，按 ✓ 才放進 D.schema */
const imm=dxModal("imm","確認匯入");let IM=null;
const imKey=i=>(i.title||"")+"|"+(i.orig||""),imEq=(a,b)=>isEmpty(a)&&isEmpty(b)||typeof a==="string"&&typeof b==="string"&&a.trim()===b.trim()||JSON.stringify(a)===JSON.stringify(b),imId=()=>"n"+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const imL=k=>k==="nfx"?"Netflix 獨佔":k==="note"?"短評":P(k)?pn(k):"其他資料",imV=(k,v)=>v==null||v===""?"":k==="nfx"?v?"是":"否":typeof v==="object"?Array.isArray(v)&&v.every(x=>typeof x==="string")?v.join("、"):"已填寫":k==="rating"?(+v).toFixed(1):["release","start","end"].includes(k)?ddisp(v):k==="ep"||k==="eps"?v+" 集":String(v);
/* 檔案可能被改過：先整理成認得的格式，畫面上才能安心顯示 */
function imNorm(i){const o={platforms:[],series:[],...jc(i)},S=["title","orig","kind","fmt","region","pos","season","status","start","end","release","credits","note"];for(const k of S)o[k]=o[k]==null||typeof o[k]==="object"?"":String(o[k]);for(const k of["start","end","release"])o[k]=normDate(o[k]);
 for(const k of["platforms","series"])o[k]=(Array.isArray(o[k])?o[k]:[o[k]]).filter(x=>typeof x==="string"&&x);for(const k of["ep","eps"])o[k]=o[k]!=null&&o[k]!==""&&+o[k]>=0&&+o[k]<=EPX?+o[k]:null;const r=parseFloat(o.rating);o.rating=r>=0&&r<=5?Math.round(r*10)/10:null;
 if(o.kind==="劇作")o.kind=o.fmt==="電影"?"電影":"影集";if(o.kind&&o.kind!=="動畫")o.fmt="";if(!P("status").o.some(s=>s[0]===o.status))o.status="未開始";filmEps(o);return o}
/* 資料庫裡已經有名稱相同、季數也相同的作品 */
const imFilm=i=>i.kind==="電影"||i.fmt==="劇場版",imNames=i=>[...new Set([i.title,...String(i.orig||"").split(" / ")].map(n=>cvNorm(moBase(n||""))).filter(Boolean))];
function imDups(){const m=new Map();for(const i of D.items)for(const n of imNames(i))m.has(n)?m.get(n).push(i):m.set(n,[i]);return it=>{const y=+yOf(it.release)||0;for(const n of imNames(it))for(const x of m.get(n)||[]){const z=+yOf(x.release)||0;if(dxS(x)===dxS(it)&&imFilm(x)===imFilm(it)&&(!y||!z||Math.abs(y-z)<2))return x}/* 名稱改過的：同一天上映，而且在同一個關聯裡 */return/^\d{4}-\d\d-\d\d$/.test(it.release)&&D.items.find(x=>x.release===it.release&&x.kind===it.kind&&(x.series||[]).some(s=>it.series.includes(s)))||null}}
const imNew=(name,sch)=>({name,sch,adds:[],chg:[],rem:[],ros:[],same:new Set(),miss:new Set(),nf:[],no:Math.max(0,...D.items.map(i=>+i.no||0)),foc:document.activeElement});
/* 一部現有作品要改的一項。add、del 是清單裡多一個或少一個，其他是換成 v */
function imAdd(J,it,d){let w=J.chg.find(w=>w.id===it.id);if(!w)J.chg.push(w={id:it.id,l:[],on:true});const same=w.l.find(x=>x.k===d.k&&x.add===d.add&&x.del===d.del);if(same){if(d.add==null&&d.del==null)same.v=d.v,same.b=d.b;return}w.l.push({on:true,...d})}
function imDiff(J,it,k,v){if(imEq(it[k],v))return;if(k==="platforms"||k==="series"){const a=it[k]||[];for(const x of v||[])if(!a.includes(x))imAdd(J,it,{k,add:x});for(const x of a)if(!(v||[]).includes(x))imAdd(J,it,{k,del:x});return}
 imAdd(J,it,{k,v,a:imV(k,it[k]),b:imV(k,v)})}
function imPut(it,d){if(d.add!=null)it[d.k]=[...new Set([...(it[d.k]||[]),d.add])];else if(d.del!=null)it[d.k]=(it[d.k]||[]).filter(x=>x!==d.del);else it[d.k]=d.v}
/* 現有作品：空著的欄位用檔案補上，平台和關聯合起來 */
function imFill(J,ex,i,put){for(const[k,v]of Object.entries(i)){if(["id","no","seasons","sinfo","wx","cur","seen","_d0"].includes(k)||isEmpty(v))continue;if(k==="platforms"||k==="series"){for(const x of v)if(!(ex[k]||[]).includes(x))put(ex,{k,add:x})}else if(isEmpty(ex[k])&&(typeof v==="string"||typeof v==="number")&&!(k==="ep"||k==="eps"?!+v:false))put(ex,{k,v,a:"",b:imV(k,v)})}}

/* 「加入」檔：名稱和原文名稱都一樣的視為同一部 */
function imPlan(raw,name){raw=f1Im(raw);const sch=jc(D.schema),J=imNew(name,sch),by=new Map(),dr=new Map(),dup=imDups(),S=sch.series.o,has=n=>S.some(o=>o[0]===n),hit=it=>J.same.add(it.id),put=(it,d)=>dr.has(imKey(it))&&dr.get(imKey(it))===it?imPut(it,d):imAdd(J,it,d);for(const i of D.items)if(!by.has(imKey(i)))by.set(imKey(i),i);
 if(raw.addOpts&&typeof raw.addOpts==="object")for(const[k,xs]of Object.entries(raw.addOpts)){const p=sch[k];if(p&&Array.isArray(p.o)&&Array.isArray(xs))for(const x of xs)if(Array.isArray(x)&&typeof x[0]==="string"&&x[0]&&!p.o.some(y=>y[0]===x[0]))p.o.push([x[0],p.t==="relation"?x[1]==="person"?"person":"work":COLORS.includes(x[1])?x[1]:"default"])}
 if(raw.roles&&typeof raw.roles==="object")for(const[n,rs]of Object.entries(raw.roles)){const ok=Array.isArray(rs)?rs.filter(r=>RON[r]):[],o=S.find(o=>o[0]===n);if(!ok.length||!o||o[1]!=="person"||(((sch.series.meta||{})[n]||{}).ro||[]).some(r=>RON[r]))continue;
  if(P("series").o.some(o=>o[0]===n))J.ros.push({n,ro:ok,on:true});else{const me=sch.series.meta=sch.series.meta||{};me[n]={...(me[n]||{}),ro:ok}}}
 /* tags 替現有作品加上關聯，untag 拿掉指定作品的指定關聯，其他作品上的不動 */
 for(const[g,un]of[["tags"],["untag",1]].flatMap(([k,un])=>(Array.isArray(raw[k])?raw[k]:[]).map(g=>[g,un]))){if(!g||!Array.isArray(g.series))continue;const l=D.items.filter(x=>g.in?(x.series||[]).includes(g.in)&&jlS(x)===g.s:x.title===g.title&&(x.orig||"")===(g.orig||"")&&(!g.kind||x.kind===g.kind));if(!l.length)J.miss.add(g.in?`${g.in} S${g.s}`:String(g.title||""));
  for(const x of l){hit(x);if(un){for(const s of g.series)if((x.series||[]).includes(s))imAdd(J,x,{k:"series",del:s});continue}for(const s of g.series)if(typeof s==="string"&&has(s)&&!(x.series||[]).includes(s))imAdd(J,x,{k:"series",add:s})}}
 for(const r of raw.items){if(!r||typeof r.title!=="string")continue;const box=isBox(r)&&D.items.find(x=>x.title===r.title+" S1");if(box){hit(box);continue}const i=imNorm(r),k=imKey(i);for(const s of i.series)if(!has(s))S.push([s,AUTH.has(s)?"person":"work"]);
  const ex=dr.get(k)||by.get(k);if(ex){if(!dr.has(k))hit(ex);imFill(J,ex,i,put);continue}i.id=imId();delete i.no;const d=dup(i);dr.set(k,i);J.adds.push({it:i,on:!d,d:d&&d.id})}
 for(const r of Array.isArray(raw.remove)?raw.remove:[]){const k=Array.isArray(r)?r[0]+"|"+(r[1]||""):"";for(const x of D.items)if(imKey(x)===k)J.rem.push({id:x.id,on:false})}
 const OKK=["nfx","release","start","end","platforms","season","region","note","rating"];
 for(const u of Array.isArray(raw.update)?raw.update:[]){if(!u||typeof u.title!=="string"||!u.fields||typeof u.fields!=="object")continue;const k=imKey(u),it=dr.get(k)||D.items.find(x=>imKey(x)===k&&(!u.kind||x.kind===u.kind));if(!it){J.miss.add(u.title);continue}if(!dr.has(k))hit(it);
  for(const[f,v]of Object.entries(u.fields)){if(!OKK.includes(f)||!(f==="nfx"?typeof v==="boolean":f==="platforms"?Array.isArray(v)&&v.every(x=>typeof x==="string"):v==null||typeof v==="string"||typeof v==="number"))continue;if(dr.has(k))it[f]=v;else imDiff(J,it,f,v)}}
 if(raw.nfmap&&typeof raw.nfmap==="object")for(const[n,r]of Object.entries(raw.nfmap)){const it=typeof r==="string"&&(dr.get(r)||by.get(r));if(it&&(D.nfmap||{})[n]!==it.id)J.nf.push([n,it.id])}
 return srImport(J)}
/* Excel：用內部 ID 對到現有的作品，只列出和資料庫不同的地方 */
function imPlanX(out,name){const J=imNew(name,jc(D.schema)),dup=imDups(),seen=new Set();J.x=true;
 for(const{it,ks}of out){const ex=find(it.id);if(!ex){const o=imNorm(it),d=dup(o);if(!/^[\w-]{1,64}$/.test(o.id||""))o.id=imId();J.adds.push({it:o,on:!d,d:d&&d.id,no:+it.no||0});continue}seen.add(ex.id);J.same.add(ex.id);for(const k of ks)imDiff(J,ex,k,it[k])}
 for(const i of D.items)if(!seen.has(i.id))J.rem.push({id:i.id,on:false});
 for(const k of ORDER){const p=J.sch[k];if(!OPTT.includes(p.t)||p.t==="status")continue;const add=v=>{if(v&&!p.o.some(o=>o[0]===v))p.o.push(p.t==="relation"?[v,AUTH.has(v)?"person":"work"]:[v,nextColor(p)])};for(const a of J.adds)[].concat(a.it[k]).forEach(add);for(const w of J.chg)for(const d of w.l)if(d.k===k)add(d.add??(typeof d.v==="string"?d.v:""))}return J}

/* 關聯寫出身分，例如「演員」「製作單位」 */
const imRo=(J,n,it)=>{if(f1Drv(n))return RON.drv;const o=J.sch.series.o.find(o=>o[0]===n);if(!o||o[1]!=="person")return"系列";const q=J.ros.find(r=>r.n===n),r=(q?q.ro:((J.sch.series.meta||{})[n]||{}).ro||[]).filter(r=>RON[r]);return r.length?roLab(n,r,it?[it]:undefined):"關聯"};
const imDL=(J,d,it)=>d.k==="series"?imRo(J,d.add??d.del,it):imL(d.k),imMore=(l,n,u)=>l.slice(0,n).join("、")+(l.length>n?` 等 ${l.length} ${u}`:"");
/* 一段一段換行，日期和人名不會從中間斷開 */
const imBits=l=>l.filter(Boolean).map((x,i,a)=>`<span class="nb">${tx(x)}${i<a.length-1?"\u00a0·":""}</span>`).join(" "),imCo=(l,on)=>ckN(l,on);
function imSum(J,l,it){const m=new Map();for(const d of l){const k=(d.del!=null?"移除":"")+imDL(J,d,it),v=d.add??d.del??(d.b===""?"清除":d.b.length>24?d.b.slice(0,24)+"⋯":d.b);m.has(k)?m.get(k).push(v):m.set(k,[v]);if(d.a&&d.a.length<=16)m.get(k).a=d.a}return[...m].slice(0,3).map(([k,v],i,a)=>`<span class="nb">${tx(k)} ${v.a?`<s>${tx(v.a)}</s> `:""}${tx(imMore(v,3,"項"))}${i<a.length-1?"\u00a0·":""}</span>`).join(" ")+(m.size>3?" ⋯":"")}
const imWOn=w=>w.on&&(!w.l||w.l.some(d=>d.on)),imCnt=J=>({a:J.adds.filter(imWOn).length,c:J.chg.filter(imWOn).length,o:J.ros.filter(imWOn).length,r:J.rem.filter(imWOn).length});
const imAny=J=>J.adds.length+J.chg.length+J.ros.length+J.rem.length>0;
const imTell=n=>[n.a?`加入 ${n.a} 部`:"",n.c?`更新 ${n.c} 部`:"",n.o?`設定 ${n.o} 個身分`:"",n.r?`刪除 ${n.r} 部`:""].filter(Boolean).join("，");
const IMG={a:["adds","新作品","部"],c:["chg","更新現有作品","部"],o:["ros","設定關聯的身分","個"],r:["rem","刪除","部"]};
const imCk=(g,q,on,l)=>`<button class="pvck" data-imc="${g},${q}" role="checkbox" aria-checked="${on}" aria-label="${esc(l)}">${on?ico("check"):""}</button>`,imPic=winPic;
function imRow(g,q){const J=IM,w=J[IMG[g][0]][q],on=imWOn(w),box=(n,h)=>`<div class="bfw${on?"":" off"}" data-imw="${g},${q}">${imCk(g,q,on,n)}${h}</div>`;
 if(g==="o")return`<div class="bfw imo${on?"":" off"}" data-imw="${g},${q}">${imCk(g,q,on,w.n)}<div class="bfs"><span class="bfx"><b>${tx(w.n)}</b><small>${tx(roLab(w.n,w.ro))}</small></span></div></div>`;
 if(g==="a"){const it=w.it,d=w.d&&find(w.d),n=nm(it);return box(n,`<button class="bfs" data-ime="${q}">${imPic(w.cv)}<span class="bfx"><b>${tx(n)}</b>${d?`<small class="bfq">${ico("warn")}<span>請確認：${tx(`資料庫已有「${nm(d)}」`)}</span></small>`:""}<small>${imBits([it.kind==="動畫"?it.fmt||it.kind:it.kind,yOf(it.release),it.region])||"沒有其他資料"}</small><small>${imBits([it.status,it.rating!=null?it.rating.toFixed(1)+" 分":"",imMore(relSort(it.series),2,"個關聯")])}</small></span>${ico("next")}</button>`)}
 const it=find(w.id);if(!it)return"";const n=nm(it),pic=imPic(cvOf(it));
 if(g==="r")return box(n,`<div class="bfs">${pic}<span class="bfx"><b>${tx(n)}</b><small>${tx([it.kind,yOf(it.release),it.status,it.rating!=null?it.rating.toFixed(1)+" 分":""].filter(Boolean).join(" · "))}</small></span></div>`);
 return box(n,`<details${w.open?" open":""}><summary class="bfs">${pic}<span class="bfx"><b>${tx(n)}</b><small>${imSum(J,w.l,find(w.id))}</small></span>${ico("down")}</summary><div class="bfd">${w.l.map((d,i)=>{const o=on&&d.on,old=d.del??d.a??"",now=d.del!=null?"移除":d.add??(d.b===""?"清除":d.b);return`<button class="fr fxr${o?"":" off"}" data-imd="${q},${i}" role="checkbox" aria-checked="${o}">${ckI(o)}<span class="fxl">${tx(imDL(J,d,find(w.id)))}</span><span class="fxv">${old!==""?`<s>${tx(old)}</s>`:""}<span>${tx(now)}</span></span></button>`}).join("")}</div></details>`)}
/* 只換一列，展開的狀態和焦點留著 */
function imRe(g,q){const o=imm.querySelector(`[data-imw="${g},${q}"]`),w=IM&&IM[IMG[g][0]][q];if(!o||!w)return;const a=document.activeElement,k=o.contains(a)&&["imc","imd","ime"].find(k=>a.dataset[k]!=null),v=k&&a.dataset[k],dt=o.querySelector("details");if(dt)w.open=dt.open&&!dt.classList.contains("fshut");o.outerHTML=imRow(g,q);const f=k&&imm.querySelector(`[data-${k}="${v}"]`);if(f)f.focus({preventScroll:true})}
const imHd=J=>dxHd("確認匯入",imTell(imCnt(J))||(imAny(J)?"沒有選取":""),"匯入");
function imHead(){const J=IM;if(!J)return;const box=imm.firstElementChild,a=document.activeElement,k=box.contains(a)&&["dxx","dxok"].find(k=>a.dataset[k]!=null),n=imCnt(J);box.querySelector(".nfh").outerHTML=imHd(J);const ok=box.querySelector("[data-dxok]");ok.disabled=!(n.a+n.c+n.o+n.r)&&!(J.nf.length&&!imAny(J));
 for(const[g,[p]]of Object.entries(IMG)){const b=box.querySelector(`[data-imall="${g}"]`);if(b)b.textContent=J[p].every(imWOn)?"取消全選":"全選";const c=box.querySelector(`[data-imco="${g}"]`);if(c)c.innerHTML=imCo(J[p],imWOn)}const f=k&&box.querySelector(`[data-${k}]`);if(f&&!f.disabled)f.focus({preventScroll:true})}
function imDraw(){const J=IM,box=imm.firstElementChild,ids=new Set(J.chg.map(w=>w.id)),same=[...J.same].filter(i=>!ids.has(i)).map(find).filter(Boolean),miss=[...J.miss].filter(Boolean);
 const sec=g=>{const[p,l,u]=IMG[g],L=J[p];return L.length?`<section class="tgs"><div class="tgh"><h3>${tx(`${l} ${L.length} ${u}`)}</h3></div><div class="card">${L.length>1?`<div class="pkh"><button data-imall="${g}"></button><small data-imco="${g}"></small></div>`:""}${L.map((_,q)=>imRow(g,q)).join("")}</div>${g==="r"?`<p class="gf">${J.x?"這些作品不在 Excel 檔案中。":"檔案要求刪除這些作品。"}選取後才會刪除。</p>`:g==="c"&&L.some(w=>w.l.some(d=>d.del!=null||d.a))?`<p class="gf">劃線的內容會被取代或移除。</p>`:""}</section>`:""};
 const list=(h,l)=>l.length?`<details class="iml"><summary class="fr"><span>${tx(h)}</span><span class="fv">${l.length} 部</span>${ico("down")}</summary><p>${tx(l.join("、"))}</p></details>`:"";
 const rest=list("不需變更",same.map(nm))+list("在資料庫中找不到",miss);
 box.innerHTML=imHd(J)+`<div class="nfsc">${J.name?`<p class="imf">${ico("imp")}<span>${tx(J.name)}</span></p>`:""}${imAny(J)?["a","c","o","r"].map(sec).join(""):`<div class="tge">${ico("check")}<b>${J.nf.length?"只會更新 Netflix 觀看記錄的對應作品":"沒有需要匯入的內容"}</b></div>`}${rest?`<div class="card imr">${rest}</div>`:""}</div>`;imHead()}
function imOpen(J){IM=J;const s=document.querySelector("#setm.open");if(s){J.set=true;s.classList.remove("open")}imDraw();imm.classList.add("open")}
/* 取消時回到設定原本的位置 */
winReg(imm,{shut:()=>imShut(),busy:()=>IM&&IM.busy,dirty:()=>IM&&IM.hand&&["捨棄這次匯入？","資料庫不會改變。"]});
function imShut(){const J=IM;IM=null;imm.classList.remove("open");if(J&&J.set){setm.classList.add("open");if(J.foc&&J.foc.isConnected)J.foc.focus({preventScroll:true})}}
/* 新作品的卡片。改的是草稿，按 ✓ 才留下 */
function imEdit(q){const J=IM,sch=JSON.stringify(D.schema);D.schema=jc(J.sch);imm.inert=true;
 pvOpen(J.adds.map(a=>({...pvE(null,null,null,jc(a.it)),on:a.on,cv:a.cv||""})),{sch,at:q,im:{dup:it=>IM&&IM===J?imDups()(it):null,
  ok(p){p.list.forEach((e,i)=>{const a=J.adds[i];pvFix(e.d);a.it=e.d;a.on=e.on;a.cv=e.cv;const d=imDups()(e.d);a.d=d&&d.id});J.hand=true;J.sch=jc(D.schema);D.schema=JSON.parse(p.sch);HIST.splice(0,HIST.length,...p.h);const at=p.i;pvShut();save();render();J.at=at},
  end(i){imm.inert=false;imm.style.setProperty("--pvi","1");void imm.offsetWidth;imm.style.removeProperty("--pvi");const go=()=>{if(IM!==J)return;const n=J.at??i;J.at=null;J.adds.forEach((_,k)=>imRe("a",k));imHead();const r=imm.querySelector(`[data-ime="${n}"]`);if(r){r.scrollIntoView({block:"nearest"});r.focus({preventScroll:true,focusVisible:false})}};setTimeout(go,0)}}})}
async function imApply(){const J=IM;if(!J||J.busy)return;const n=imCnt(J);if(!(n.a+n.c+n.o+n.r)&&!(J.nf.length&&!imAny(J)))return;const rem=J.rem.filter(imWOn).map(w=>find(w.id)).filter(Boolean);
 if(rem.length&&!await ask(`刪除 ${rem.length} 部作品？`,`「${imMore(rem.map(nm),3,"部").replace(/、/g,"」、「").replace(/( 等 \d+ 部)$/,"」$1")}${rem.length>3?"":"」"}的評分和觀看記錄會一起刪除。`,"匯入並刪除",true))return;if(IM!==J||J.busy)return;J.busy=true;imm.querySelector("[data-dxok]").disabled=true;
 const was=new Set(P("series").o.map(o=>o[0])),adds=J.adds.filter(imWOn);snap();D.schema=J.sch;let no=J.no;
 for(const w of J.chg)if(imWOn(w)){const it=find(w.id);if(it)for(const d of w.l)if(d.on)imPut(it,d)}
 const have=new Set(D.items.map(i=>i.id));for(const a of adds){if(have.has(a.it.id))a.it.id=imId();a.it.no=a.no||++no;have.add(a.it.id);D.items.push(a.it)}
 srTidy(J.srn);
 const gone=new Set(rem.map(i=>i.id));D.items=D.items.filter(i=>!gone.has(i.id));D.nfmap=D.nfmap||{};for(const k of Object.keys(D.nfmap))if(gone.has(D.nfmap[k]))delete D.nfmap[k];for(const[k,id]of J.nf)if(find(id))D.nfmap[k]=id;
 for(const r of J.ros)if(r.on)ipMeta()[r.n]={...(ipMeta()[r.n]||{}),ro:r.ro};
 /* 取消之後沒有作品用到的新關聯不留 */const used=new Set(D.items.flatMap(i=>i.series||[]));P("series").o=P("series").o.filter(o=>was.has(o[0])||used.has(o[0]));for(const k of Object.keys(ipMeta()))if(!was.has(k)&&!used.has(k))delete ipMeta()[k];normOpts();
 if(!store.set(KEY,D)){const o=JSON.parse(HIST.pop());D.items=o.items;D.schema=o.schema;D.nfmap=o.nfmap;store.set(KEY,D);J.sch=jc(J.sch);J.busy=false;imHead();return toast(svMsg)}
 for(const a of adds)if(a.cv)try{await cvSave(a.it.id,a.cv)}catch(e){}imDone(imTell(n)||"已更新 Netflix 觀看記錄")}
/* 跟匯入備份一樣，重新整理讓打開網頁時的檢查跑一次；還原可以退回匯入前 */
function imDone(msg){try{store.set(KEY+"-pre",JSON.parse(HIST[HIST.length-1]))}catch(e){}try{sessionStorage.setItem("kanei-imported",msg)}catch(e){}reLoad()}
function imSet(g,q,on){const w=IM[IMG[g][0]][q];w.on=on;if(on&&w.l&&!w.l.some(d=>d.on))for(const d of w.l)d.on=true;imRe(g,q)}
imm.addEventListener("click",e=>{const x=e.target,J=IM;if(!J||J.busy)return;const d=k=>{const b=x.closest(`[data-${k}]`);return b&&b.dataset[k]};
 if(x.closest("[data-dxok]"))return void imApply();
 if(d("imall")||d("imc")||d("imd"))J.hand=true;let v=d("imall");if(v){const L=J[IMG[v][0]],on=!L.every(imWOn);L.forEach((_,q)=>imSet(v,q,on));return imHead()}
 v=d("imc");if(v){const[g,q]=v.split(",");imSet(g,+q,!imWOn(J[IMG[g][0]][+q]));return imHead()}
 v=d("imd");if(v){const[q,i]=v.split(",").map(Number),w=J.chg[q];if(!imWOn(w)){w.on=true;w.l.forEach((o,k)=>{o.on=k===i})}else w.l[i].on=!w.l[i].on;imRe("c",q);return imHead()}
 v=d("ime");if(v)imEdit(+v)});
/* ---------- Netflix 觀看記錄的確認畫面 ----------
   跟匯入確認同一種列表：展開後可以改對應的作品、取消個別項目；新作品可以先打開預覽修改（g.dr 是改過的草稿）。
   J.off 記住每部作品取消了哪些項目。按 ✓ 才寫入 */
const NFK=[["start","開始日期"],["end","看完日期"],["ep","已看集數"],["status","狀態"],["pf","平台"]],nfIn=g=>!!g.to&&g.to!=="__new";
const nfC=(it,gs,J)=>{const c=nfPlan(it,gs),o=J.off&&J.off.get(it.id);if(o)for(const k of o)delete c[k];return c};
const nfV=(k,v)=>k==="pf"?NF&&NF.ba?BAP:"Netflix":k==="ep"?v+" 集":k==="status"?v:ddisp(v),nfSay=(c,o)=>NFK.filter(([k])=>c[k]!=null&&!(o&&o.has(k))).map(([,n])=>n).join("、");
/* 同一年的不重複寫年份 */
const nfDays=g=>g.first===g.last?ddisp(g.first):`${ddisp(g.first)}至${g.first.slice(0,4)===g.last.slice(0,4)?ddisp(g.last).replace(/^\d+年/,""):ddisp(g.last)}`;
const nfOf=(g,n)=>[cvNorm(g.show)===cvNorm(g.ba?moBase(n):n)?"":g.show,g.sea,g.film?"":`${g.eps.size} 集`,nfDays(g)].filter(Boolean);
const nfKinds=["影集","電影","動畫","紀錄片","其他"];
/* 對到資料庫的選項很多，展開時才放進去 */
function nfOpts(g,all){const o=(v,l,on)=>`<option value="${esc(v)}"${on?" selected":""}>${esc(l)}</option>`,cur=nfIn(g)&&find(g.to),lib=all?`<optgroup label="資料庫">${NF.lib.map(i=>o(i.id,nm(i)+(i.orig&&i.orig!==i.title?" ・ "+i.orig:""),i.id===g.to)).join("")}</optgroup>`:cur?o(cur.id,nm(cur),true):"";
 const du=g.c&&g.dup&&find(g.dup.id);return g.c?(du?`<optgroup label="資料庫可能已有">${o(du.id,nm(du),du.id===g.to)}</optgroup>`:"")+(g.c.length?`<optgroup label="搜尋結果">${g.c.map((c,i)=>o("@"+i,nfLab(c),i===g.ci)).join("")}</optgroup>`:"")+o("@-1","只加入名稱",g.ci<0)+lib:o("",t("nfSkip"),!g.to)+o("__new",t("nfNew"),false)+lib}
function nfRow(g){const J=NF,q=J.gs.indexOf(g),it=nfIn(g)&&find(g.to),c=g.c&&g.c[g.ci],on=!!(g.on&&g.to);let pic,name,ask="",say,ex="";
 if(it){const gs=J.gs.filter(o=>o.on&&o.to===it.id),mine=on?gs:[g],lead=!on||gs[0]===g,p=nfPlan(it,mine),off=J.off.get(it.id);pic=cvOf(it);name=nm(it);if(!g.sure)ask="是否為同一部作品";else if(g.was)ask=t("nfAgain");
  say=lead?nfSay(p,off)||(NFK.some(([k])=>p[k]!=null)?"沒有選取":"不需變更"):`和「${gs[0].show}${gs[0].sea?" "+gs[0].sea:""}」合併計算`;
  if(lead)ex=NFK.filter(([k])=>p[k]!=null).map(([k,n])=>{const x=on&&!(off&&off.has(k)),a=k==="pf"?"":it[k];return`<button class="fr fxr${x?"":" off"}" data-nfd="${q},${k}" aria-pressed="${x}"><span class="pvck">${x?ico("check"):""}</span><span class="fxl">${tx(n)}</span><span class="fxv">${a!=null&&a!==""?`<s>${tx(nfV(k,a))}</s>`:""}<span>${tx(nfV(k,p[k]))}</span></span></button>`}).join("")}
 else if(g.c){const d=g.dr;pic=g.cv||c&&(c.x.img||c.x.big);name=d?nm(d):c?nfName(g,J):g.show;if(!g.busy&&g.dup&&find(g.dup.id)&&!d)ask=`資料庫可能已有「${nm(g.dup)}」`;else if(!g.busy&&c&&!g.ok&&!d)ask="可能不是同一部作品";
  say=g.busy?"正在搜尋⋯":d?[d.kind==="動畫"?d.fmt||d.kind:d.kind,yOf(d.release),d.region,d.status].filter(Boolean).join(" · "):c?nfInfo(g)||nfLab(c):g.err?"無法連線，只會加入名稱":g.c.length?"只會加入名稱":"找不到資料，只會加入名稱";
  ex=(c&&c.g!=="w"||d?"":`<label class="fr"><span class="fxl">類別</span><select data-nfkind="${q}">${nfKinds.map(v=>`<option${g.kind===v?" selected":""}>${v}</option>`).join("")}</select></label>`)+`<button class="fr nfed" data-nfe="${q}"><span>修改內容</span>${ico("next")}</button>`}
 else{name=g.show;say="不匯入"}
 return`<div class="bfw${on?"":" off"}" data-nfr="${q}">${it||g.c?`<button class="pvck" data-nfck="${q}" role="checkbox" aria-checked="${on}" aria-label="${esc(name)}">${on?ico("check"):""}</button>`:""}<details${g.open?" open":""}><summary class="bfs">${imPic(pic)}<span class="bfx"><b>${tx(name)}</b>${ask?`<small class="bfq">${ico("warn")}<span>請確認：${tx(ask)}</span></small>`:""}<small>${tx(say)}</small><small>${imBits(nfOf(g,name)).replace(/至/g,"至<wbr>")}</small>${g.cut?"<small>更早的集數不在記錄中</small>":""}</span>${ico("down")}</summary><div class="bfd">${g.busy?"":`<label class="fr"><span class="fxl">對應作品</span><select data-nfsel="${q}">${nfOpts(g,g.open)}</select></label>${ex}`}</div></details></div>`}
const nfRoot=q=>nfm.querySelector(`[data-nfr="${q}"]`);
/* 記住哪些列是展開的；程式重畫後焦點回到原本那一個 */
function nfKeep(){for(const r of nfm.querySelectorAll("[data-nfr]")){const d=r.querySelector("details"),g=NF.gs[+r.dataset.nfr];if(g)g.open=d.open&&!d.classList.contains("fshut")}
 const a=document.activeElement,k=nfm.contains(a)&&[...a.attributes].find(x=>/^data-(nf|dx)/.test(x.name)),r=a&&a.tagName==="SUMMARY"&&a.closest("[data-nfr]");return()=>{const f=k?nfm.querySelector(`[${k.name}=${JSON.stringify(k.value)}]`):r&&nfRoot(r.dataset.nfr)&&nfRoot(r.dataset.nfr).querySelector("summary");if(f&&!f.disabled&&document.activeElement!==f)f.focus({preventScroll:true})}}
/* 只換一列；同一部作品的其他列一起換。正在用選單時等放開再換 */
function nfRe(g){const J=NF;if(!J||J.phase!=="ready")return;const a=document.activeElement,r=nfRoot(J.gs.indexOf(g));if(r&&g.busy===false&&r.contains(a)&&a.tagName==="SELECT"&&!g.now)return void setTimeout(()=>nfRe(g),400);g.now=false;const f=nfKeep();
 for(const o of J.gs)if(o===g||nfIn(g)&&o.to===g.to){const x=nfRoot(J.gs.indexOf(o));if(x)x.outerHTML=nfRow(o)}nfTop();f()}
const nfCnt=J=>{const l=J.gs.filter(g=>g.on&&g.to);return{a:l.filter(g=>!nfIn(g)).length,c:new Set(l.filter(nfIn).filter(g=>find(g.to)&&NFK.some(([k])=>nfC(find(g.to),l.filter(o=>o.to===g.to),J)[k]!=null)).map(g=>g.to)).size}};
function nfTop(){const J=NF,box=nfm.querySelector(".nfbox"),h=box.querySelector(".nfh"),b=J.gs.filter(g=>g.c),w=b.filter(g=>g.busy).length,s=imTell(nfCnt(J))||"只匯入開啟記錄",p=box.querySelector(".pgw"),pg=w?pgBar("nfs",b.length-w,b.length):"";
 h.querySelector(".nfhs").textContent=w?`已搜尋 ${b.length-w} / ${b.length}`:s;if(p)p.outerHTML=pg;else if(pg)h.insertAdjacentHTML("afterend",pg);
 for(const x of box.querySelectorAll("[data-nfall]")){const l=nfSec(x.dataset.nfall);x.textContent=l.every(g=>g.on)?"取消全選":"全選";const c=box.querySelector(`[data-nfco="${x.dataset.nfall}"]`);if(c)c.innerHTML=imCo(l,g=>g.on&&g.to)}}
const nfSec=k=>{const J=NF;return k==="n"?J.gs.filter(g=>!nfIn(g)&&g.c):k==="u"?J.up:[]};
function nfReady(){const J=NF,box=nfm.querySelector(".nfbox"),o=box.querySelector(".nfsc"),y=o?o.scrollTop:0,f=nfKeep(),xo=!!box.querySelector(".nfsm[open]");J.off=J.off||new Map();J.lib=[...D.items].sort((a,b)=>COLL.compare(a.title||"",b.title||""));
 const chg=g=>find(g.to)&&nfDesc(nfPlan(find(g.to),[g]));J.up=J.gs.filter(g=>nfIn(g)&&(g.on||chg(g)));const nw=J.gs.filter(g=>!nfIn(g)),none=J.gs.filter(g=>nfIn(g)&&!J.up.includes(g)),same=J.gs.filter(g=>g.on&&nfIn(g));
 /* 同一部作品的幾列排在一起 */J.up.sort((a,b)=>J.up.findIndex(g=>g.to===a.to)-J.up.findIndex(g=>g.to===b.to));
 const sec=(k,h,l,n)=>l.length?`<section class="tgs"><div class="tgh"><h3>${tx(`${h} ${l.length} 部`)}</h3></div><div class="card">${nfSec(k).length>1?`<div class="pkh"><button data-nfall="${k}"></button><small data-nfco="${k}"></small></div>`:""}${l.map(nfRow).join("")}</div>${n?`<p class="gf">${n}</p>`:""}</section>`:"";
 box.innerHTML=dxHd("確認匯入"," ","匯入")+`<div class="nfsc"><p class="imf">${ico("film")}<span>${tx(`${J.ba?"動畫瘋":"Netflix "}觀看記錄，共 ${J.n} 筆`)}</span></p>${sec("u","更新現有作品",J.up,"只填入空白欄位，並更新較早的開始日期、集數和狀態。評分和短評不會改變。")}${sec("n","新作品",nw,"選取的作品才會加入，封面和關聯會在加入後補上。")}${none.length?`<div class="card imr"><details class="iml nfsm"${xo?" open":""}><summary class="fr"><span>不需變更</span><span class="fv">${none.length} 部</span>${ico("down")}</summary><div class="nfsn">${none.map(nfRow).join("")}</div></details></div>`:""}</div>`;
 nfTop();box.querySelector(".nfsc").scrollTop=y;f()}
/* 用找到的資料做一份草稿。加入時也走這裡 */
function nfMake(g,J){const film=g.film,anime=g.kind==="動畫",name=g.show+(g.sea?" "+g.sea:""),it={id:imId(),no:0,kind:g.kind==="影集"&&film?"電影":g.kind,fmt:anime?(film?"劇場版":"TVアニメ"):"",region:"",title:name,orig:name,pos:"本番",season:"非當季",status:film?"已完成":"進行中",start:g.cut?"":g.first,end:film?g.last:"",release:"",rating:null,platforms:[nfPn(g)],series:[],ep:film?null:g.eps.size,eps:null,credits:"",note:""};
 if(g.c&&g.ci>=0&&!g.busy)nfFill(g,it,J);return it}
function nfEdit(g){const J=NF,l=J.gs.filter(o=>!nfIn(o)&&o.c&&!o.busy),sch=J.sch||JSON.stringify(D.schema),was=JSON.stringify(D.schema);D.schema=JSON.parse(sch);nfm.inert=true;
 pvOpen(l.map(o=>{const c=o.c[o.ci];return{...pvE(null,null,null,jc(o.dr||nfMake(o,J))),on:!!o.on,cv:o.cv||c&&(c.x.big||c.x.img)||""}}),{sch:was,at:l.indexOf(g),im:{dup:it=>imDups()(it),
  ok(p){p.list.forEach((e,i)=>{const o=l[i];pvFix(e.d);if(o.dr||pvEd(e).length||e.cu)o.dr=e.d;o.on=e.on;o.to=e.on?"__new":"";if(e.cu===1)o.cv=e.cv});J.sch=JSON.stringify(D.schema);D.schema=JSON.parse(p.sch);HIST.splice(0,HIST.length,...p.h);J.at=p.i;pvShut();save();render()},
  end(i){nfm.inert=false;nfm.style.setProperty("--pvi","1");void nfm.offsetWidth;nfm.style.removeProperty("--pvi");setTimeout(()=>{if(NF!==J)return;const o=l[J.at??i];J.at=null;nfReady();const r=nfRoot(J.gs.indexOf(o)),b=r&&(r.querySelector("details[open] [data-nfe]")||r.querySelector("summary"));if(r)r.scrollIntoView({block:"nearest"});if(b)b.focus({preventScroll:true,focusVisible:false})},0)}}})}
nfm.addEventListener("click",e=>{const x=e.target,J=NF;if(!J||J.phase!=="ready")return;const d=k=>{const b=x.closest(`[data-${k}]`);return b&&b.dataset[k]};let v;
 if(d("nfall")||d("nfck")||d("nfd"))J.hand=true;
 if(v=d("nfall")){const l=nfSec(v),on=!l.every(g=>g.on);for(const g of l){g.on=on;if(g.c)g.to=on?"__new":"";else if(on)J.off.delete(g.to)}return nfReady()}
 if(v=d("nfck")){const g=J.gs[+v];g.on=!(g.on&&g.to);if(g.c)g.to=g.on?"__new":"";else if(g.on&&!nfDesc(nfC(find(g.to),[g],J)))J.off.delete(g.to);return nfRe(g)}
 if(v=d("nfd")){const[q,k]=v.split(","),g=J.gs[+q],it=find(g.to),o=J.off.get(it.id)||new Set();if(!g.on){g.on=true;J.off.set(it.id,new Set(NFK.map(z=>z[0]).filter(z=>z!==k)))}else{o.has(k)?o.delete(k):o.add(k);J.off.set(it.id,o);const l=J.gs.filter(z=>z.on&&z.to===it.id);if(!nfDesc(nfC(it,l,J))){for(const z of l)z.on=false;J.off.delete(it.id)}}return nfRe(g)}
 if(v=d("nfe"))return nfEdit(J.gs[+v]);
 const s=x.closest("summary.bfs"),r=s&&s.closest("[data-nfr]");if(r){const z=r.querySelector("[data-nfsel]");if(z&&!z._a){z.innerHTML=nfOpts(J.gs[+r.dataset.nfr],true);z._a=1}}},true);
nfm.addEventListener("change",e=>{const J=NF,x=e.target;if(!J||J.phase!=="ready")return;if(x.dataset.nfkind!=null){const g=J.gs[+x.dataset.nfkind];g.kind=x.value;g.now=true;return nfRe(g)}if(x.dataset.nfsel==null)return;const g=J.gs[+x.dataset.nfsel],v=x.value;g.sure=true;g.was=0;g.dr=null;g.cv="";
 if(v[0]==="@"){g.ci=+v.slice(1);g.ok=true;g.to="__new";g.on=true;if(g.ci>=0)nfDet(g).then(()=>{g.now=true;nfRe(g)})}else if(v==="__new"){g.c=[];g.ci=-1;g.busy=true;g.to=v;g.on=true;nfFindAll(J,[g])}else{g.to=v;g.c=null;g.on=!!v}nfReady()});

/* ---------- 匯入海報前的確認：列出會換掉哪些封面，按 ✓ 才換 ---------- */
const pcm=dxModal("pcm","確認匯入");let PC=null;
const pcSay=l=>[["n","加入"],["c","取代"],["r","移除"]].map(([k,n])=>{const c=l.filter(w=>w.on&&w.k===k).length;return c?`${n} ${c} 張`:""}).filter(Boolean).join("，");
const pcRow=(w,q)=>{const n=nm(w.it),old=cvOf(w.it);return`<div class="bfw${w.on?"":" off"}" data-pcw="${q}"><button class="pvck" data-pcc="${q}" role="checkbox" aria-checked="${w.on}" aria-label="${esc(n)}">${w.on?ico("check"):""}</button><div class="bfs"><span class="bfx"><b>${tx(n)}</b><small>${tx(w.f?w.f.name:"不在這次的檔案夾中")}</small></span><span class="pcp">${old?imPic(old):""}${w.k==="c"?ico("next"):""}${w.u?imPic(w.u):""}</span></div></div>`};
function pcHead(){const l=PC.l,b=pcm.firstElementChild,h=b.querySelector(".nfh"),a=document.activeElement;h.querySelector(".nfhs").textContent=pcSay(l)||(l.length?"沒有選取":"");h.querySelector("[data-dxok]").disabled=!l.some(w=>w.on);for(const x of b.querySelectorAll("[data-pcall]"))x.textContent=l.filter(w=>w.k===x.dataset.pcall).every(w=>w.on)?"取消全選":"全選";for(const x of b.querySelectorAll("[data-pcco]")){const L=l.filter(w=>w.k===x.dataset.pcco);x.textContent=ckN(L,w=>w.on)}}
winReg(pcm,{shut:()=>pcEnd(false),dirty:()=>PC&&PC.hand&&["捨棄這次匯入？","封面不會改變。"]});
/* 回傳選取的項目；取消時是 null */
function pcAsk(l,same,bad){for(const w of l)if(w.f)w.u=URL.createObjectURL(w.f);const sec=(k,h,n)=>{const L=l.map((w,q)=>[w,q]).filter(([w])=>w.k===k);return L.length?`<section class="tgs"><div class="tgh"><h3>${tx(`${h} ${L.length} 張`)}</h3></div><div class="card">${L.length>1?`<div class="pkh"><button data-pcall="${k}"></button><small data-pcco="${k}"></small></div>`:""}${L.map(([w,q])=>pcRow(w,q)).join("")}</div>${n?`<p class="gf">${n}</p>`:""}</section>`:""};
 const list=(h,m)=>m.length?`<details class="iml"><summary class="fr"><span>${tx(h)}</span><span class="fv">${m.length} 張</span>${ico("down")}</summary><p>${tx(m.join("、"))}</p></details>`:"",rest=list("未變更",same)+list("找不到對應的作品",bad);
 pcm.firstElementChild.innerHTML=dxHd("確認匯入"," ","匯入")+`<div class="nfsc">${l.length?"":`${winNone("check","沒有需要匯入的海報")}`}${sec("n","加入封面")}${sec("c","取代現有封面","左邊是現有封面，右邊是匯入的海報。取代後無法還原。")}${sec("r","移除封面","選取後才會移除，移除後無法還原。")}${rest?`<div class="card imr">${rest}</div>`:""}</div>`;
 return new Promise(res=>{PC={l,res};pcHead();pcm.classList.add("open")})}
function pcEnd(ok){const J=PC;PC=null;pcm.classList.remove("open");for(const w of J.l)if(w.u)URL.revokeObjectURL(w.u);J.res(ok?J.l.filter(w=>w.on):null)}
pcm.addEventListener("click",e=>{const x=e.target;if(!PC)return;if(x.closest("[data-dxok]"))return pcEnd(true);const c=x.closest("[data-pcc]"),a=x.closest("[data-pcall]"),set=(q,on)=>{PC.hand=true;PC.l[q].on=on;pcm.querySelector(`[data-pcw="${q}"]`).outerHTML=pcRow(PC.l[q],q)};
 if(c){set(+c.dataset.pcc,!PC.l[+c.dataset.pcc].on);pcHead();pcm.querySelector(`[data-pcc="${c.dataset.pcc}"]`).focus({preventScroll:true})}if(a){const k=a.dataset.pcall,on=!PC.l.filter(w=>w.k===k).every(w=>w.on);PC.l.forEach((w,q)=>{if(w.k===k)set(q,on)});pcHead()}});
/* ---------- 加入前先補齊資料：搜尋結果常常缺地區、日期、集數和原文名稱，預覽打開後就先查好 ----------
   只填空白，使用者改過的不動。有好幾個可能的值先填最像的，並標示「請確認」。
   同一部作品只用編號對照（TMDB、IMDb、維基資料），不用名稱猜 */
const FL_CT={Q17:"JP",Q865:"TW",Q884:"KR",Q30:"US",Q145:"GB",Q148:"CN",Q8646:"HK",Q142:"FR",Q183:"DE",Q29:"ES",Q38:"IT",Q34:"SE",Q35:"DK",Q756617:"DK",Q20:"NO",Q33:"FI",Q55:"NL",Q29999:"NL",Q31:"BE",Q27:"IE",Q36:"PL",Q40:"AT",Q39:"CH",Q45:"PT",Q189:"IS",Q213:"CZ"};
/* 維基資料的條目可能是漫畫或小說，這幾個編號只有電影和節目才有 */
const flShow=en=>["P4947","P4983","P8600","P8729"].some(p=>wdC(en,p).length)||wdC(en,"P345").some(v=>/^tt/.test(v));
/* 日期只留到它知道的精確度。有好幾個時取標為首選的，再取最早的 */
function flDate(en,p){const l=((en.claims||{})[p]||[]).filter(c=>c.rank!=="deprecated"&&c.mainsnak&&c.mainsnak.datavalue),b=l.filter(c=>c.rank==="preferred");
 return(b.length?b:l).map(c=>c.mainsnak.datavalue.value).filter(v=>v.precision>=9&&/^\+\d{4}/.test(v.time)).map(v=>v.time.slice(1,v.precision>10?11:v.precision>9?8:5)).sort()[0]||""}
const flWd=async ids=>{ids=[...new Set(ids)].filter(Boolean);return ids.length?(await wdGet(ids).catch(()=>[]))[0]||null:null};
/* 用編號在維基資料找同一部 */
async function flWdBy(o){const q=Object.entries(o).filter(([,v])=>v).map(([p,v])=>`${p}=${v}`).join("|");if(!q)return null;const r=await wikiQ("www.wikidata.org",{action:"query",list:"search",srsearch:"haswbstatement:"+q,srlimit:"2"}).catch(()=>null);return flWd((((r||{}).query||{}).search||[]).slice(0,1).map(x=>x.title))}
/* 維基百科的結果：照條目上的編號換成 AniList、TMDB 或 TVmaze 的同一部，封面、各季和關聯就都能查 */
async function flSwap(e,en){const k=e.d.kind,one=p=>{const l=[...new Set(wdC(en,p).map(String))];return l.length===1?l[0]:""},t=e.x.title,z={title:t,zh:true};
 if(k==="動畫"&&one("P8729"))try{const m=await alById(+one("P8729"));if(m)return["a",{...z,m,f:alFill(m),img:m.coverImage&&m.coverImage.medium,big:m.coverImage&&(m.coverImage.extraLarge||m.coverImage.medium)}]}catch(_){}
 if(tmKey())for(const mv of k==="電影"?[true]:k==="影集"?[false]:[false,true]){const id=one(mv?"P4947":"P4983"),d=id&&await tm(`/${mv?"movie":"tv"}/${id}`);if(d&&d.id)return["m",{...qaTm({...d,media_type:mv?"movie":"tv",genre_ids:(d.genres||[]).map(g=>g.id)}),title:t}]}
 const id=k!=="電影"&&one("P8600"),sh=id&&await cvJSON("https://api.tvmaze.com/shows/"+id).catch(()=>null);return sh&&sh.id?["t",{...qaTvX(sh),...z}]:null}
/* 查一張卡片缺的資料，查過的不再查 */
function pvFill(e){return e.fl||(e.fl=(async()=>{let late=false;const w=e.g==="w",live=()=>!!PV&&PV.list.includes(e),its=()=>live()?[e.d]:(QGRP.get(e.d.id)||[e.d.id]).map(find).filter(Boolean);
 const lack=k=>{const l=its();return l.length>0&&isEmpty(l[0][k])};
 const put=(k,v,ask)=>{const p=P(k);if(!p||v==null||v===""||OPTT.includes(p.t)&&!p.o.some(o=>o[0]===v))return;
  if(live()){if(isEmpty(e.d[k])&&!pvEd(e).includes(k)){pvAuto(e,k,v);if(ask)(e.ask||(e.ask={}))[k]=v}}
  /* 等不及先加入的，查到後直接補進作品。不確定的不補；分成好幾季時，日期和集數各季不同，也不補 */
  else if(!ask){const l=its();if(l.length>1&&k!=="region"&&k!=="orig")return;for(const it of l)if(isEmpty(it[k])){it[k]=v;late=true}}};
 const ct=o=>{if(o.r)put("region",o.r,o.ask)};
 try{let en=null;
  if(w){en=await flWd([e.x.wd]);if(en&&!flShow(en))en=null;const s=en&&live()&&await flSwap(e,en);
   if(s&&live()){[e.g,e.x]=s;e.sp=null;e.sd=0;e.img=e.x.img||e.img;const f=e.x.f,fm=e.d.kind==="動畫"&&f.fmt;if(fm&&fm!==e.d.fmt&&!pvEd(e).includes("fmt"))pvAuto(e,"fmt",fm);
    for(const k of["orig","release","region","eps"])put(k,f[k]);
    /* 製作單位放進關聯，算查到的，不算使用者改的 */if(f.credits&&!stHas(e.d,"stu")){const o=JSON.parse(e.o);e.d.credits=f.credits;crMove(e.d);o.series=[...new Set([...(o.series||[]),...e.d.series.filter(n=>stAll(e.x.m).some(c=>tgN(c)===tgN(n)))])];o.credits=e.d.credits;e.o=JSON.stringify(o)}if(!e.d.platforms.length&&(f.platforms||[]).length)pvAuto(e,"platforms",f.platforms);
    if(e.d.status==="已完成"&&+e.d.eps>0&&!(+e.d.ep>0))pvAuto(e,"ep",+e.d.eps)}}
  if(w){ppGo(e);pvRe(e)}await pvSea(e);
  const x=e.x||{};
  if(e.g==="m"&&(lack("region")||lack("release"))){const d=await tm(`/${x.mv?"movie":"tv"}/${x.x.id}`);if(d){ct(tmCt(d));if(x.mv)put("release",d.release_date);else put("release",d.first_air_date)}}
  if(e.g==="t"&&lack("region")){const im=(x.sh.externals||{}).imdb;if(tmKey()&&im){const r=await tm("/find/"+im,{external_source:"imdb_id"}),h=((r&&r.tv_results)||[])[0];if(h)ct(tmCt(h))}
   if(lack("region"))en=await flWdBy({P8600:x.sh.id,P345:im})}
  if(en){if(lack("region"))ct(flCt(en));if(w&&!pvS(e)){if(lack("release"))put("release",e.d.kind==="影集"||e.d.kind==="動畫"&&!cvIsFilm(e.d)?flDate(en,"P580")||flDate(en,"P577"):flDate(en,"P577"));
     if(lack("eps")&&e.d.kind!=="電影"){const n=wdC(en,"P1113").map(v=>+v.amount).filter(n=>n>0);if(n.length===1)put("eps",n[0],e.g==="w")}}
   if(w&&lack("orig")){const o=wdC(en,"P1476")[0],r=(its()[0]||{}).region;put("orig",(o&&o.text)||(r==="日本"?x.ja:"")||x.en||x.ja)}}
 }catch(_){}
 e.fd=1;if(live()){pvRe(e);pvHead()}else if(late){save();render()}})())}
const flCt=en=>ctPick(wdI(en,"P495").map(q=>FL_CT[q]||q));
/* 查詢中寫在「資訊」旁邊；不確定的值在欄位名稱旁標示，改過就拿掉 */
pvDraw=(base=>function(i){base.apply(this,arguments);const e=PV&&PV.list[i],c=pvC(i);if(!e||!c||PV.im)return;
 if(e.g&&!e.fd){const h=[...c.querySelectorAll(".gh")].find(h=>h.textContent==="資訊");if(h)h.insertAdjacentHTML("beforeend",`<span class="flw">${tx("正在搜尋資料⋯")}</span>`)}
 for(const[k,v]of Object.entries(e.ask||{}))if(e.d[k]===v){const s=c.querySelector(`.fr[data-k="${k}"]>span`);if(s)s.insertAdjacentHTML("beforeend",`<small class="flq">${ico("warn")}${tx("請確認")}</small>`)}})(pvDraw);
/* 點開來看過或選過，就算確認了 */
pvm.addEventListener("click",ev=>{const r=ev.target.closest(".pvc.on .fr[data-k]"),e=PV&&PV.list[PV.i];if(r&&e&&e.ask)delete e.ask[r.dataset.k]},true);
/* ---------- Netflix 獨播：作品的 nfx 欄位，只在平台包含 Netflix 時有作用；圖示同 Icons/netflix-獨播.svg ---------- */
const isNx=it=>!!it.nfx&&(it.platforms||[]).includes("Netflix");
const NXI='<svg class="nxi" viewBox="0 0 100 100" role="img" aria-label="Netflix 獨佔" data-tip="Netflix 獨佔"><circle cx="50" cy="50" r="86" fill="none" pointer-events="all"/><circle cx="50" cy="50" r="47.5" fill="none" stroke="currentColor" stroke-width="5"/><path fill="currentColor" d="M48.47 62.22Q48.47 62.4 47.83 62.83Q47.19 63.26 46.18 63.56Q45.17 63.87 44.01 63.87H43.28V50.86V48.53L48.84 50.86H64.79V52.51H48.47ZM61.79 50.86 64.24 48.29 69.31 52.14Q69.12 52.38 68.67 52.66Q68.21 52.93 67.47 53.05V61.18Q67.47 61.36 66.74 61.73Q66.01 62.1 65.03 62.37Q64.05 62.65 63.2 62.65H62.28V50.86ZM48.23 38.02Q48.23 38.27 47.46 38.7Q46.7 39.12 45.57 39.46Q44.44 39.8 43.22 39.8H42.36V24.4V21.89L48.59 24.4H73.71V26.17H48.23ZM69.55 24.4 72.3 21.53 78.04 25.8Q77.56 26.6 76.09 26.84V37.41Q76.09 37.6 75.23 37.96Q74.38 38.33 73.22 38.64Q72.06 38.94 71.08 38.94H70.04V24.4ZM54.15 40.35Q53.97 40.84 53.39 41.17Q52.81 41.51 51.83 41.51Q49.69 45.23 46.24 48.93Q42.79 52.63 38.76 54.95L37.96 54.34Q39.61 52.32 41.11 49.57Q42.61 46.82 43.86 43.71Q45.11 40.59 45.85 37.66ZM61.24 62.46Q64.42 63.26 66.19 64.45Q67.96 65.64 68.6 66.96Q69.25 68.27 69.03 69.4Q68.82 70.53 67.96 71.23Q67.11 71.93 65.95 71.93Q64.79 71.93 63.63 70.9Q63.69 69.49 63.26 67.99Q62.83 66.5 62.13 65.15Q61.43 63.81 60.63 62.83ZM41.32 67.23Q43.46 67.17 47.13 66.89Q50.79 66.62 55.47 66.25Q60.14 65.89 65.09 65.4L65.21 66.19Q62.04 67.47 57.36 69.15Q52.69 70.84 46.03 72.97Q45.54 74.13 44.38 74.32ZM59.84 45.97Q59.78 46.4 59.47 46.73Q59.16 47.07 58.37 47.19V67.66L52.81 68.27V45.3ZM70.53 42.91 73.95 39.43 80 44.62Q79.63 44.99 79.05 45.26Q78.47 45.54 77.49 45.66Q77.43 53.6 77.31 59.13Q77.19 64.66 76.88 68.24Q76.58 71.81 76 73.89Q75.42 75.97 74.44 76.95Q73.1 78.29 71.23 78.69Q69.37 79.08 66.99 79.08Q66.99 77.92 66.77 77.1Q66.56 76.27 65.95 75.66Q65.27 74.93 63.96 74.47Q62.65 74.01 60.94 73.65V72.79Q61.98 72.85 63.26 72.94Q64.54 73.03 65.7 73.1Q66.86 73.16 67.47 73.16Q68.21 73.16 68.64 73Q69.06 72.85 69.37 72.48Q70.16 71.69 70.53 68.33Q70.9 64.97 71.02 58.68Q71.14 52.38 71.2 42.91ZM74.32 42.91V44.68H47.74L48.59 42.91ZM66.07 24.58V36.44H61.06V24.58ZM57.27 24.58V36.44H52.32V24.58ZM64.79 59.65V61.36H45.66V59.65ZM73.4 35.46V37.17H45.72V35.46ZM35.4 48.9Q33.87 51.04 31.58 53.18Q29.29 55.32 26.48 57.27Q23.67 59.23 20.55 60.75L20 60.14Q22.99 57.33 25.5 53.88Q28 50.43 29.87 46.67Q31.73 42.91 32.77 39.19ZM42.73 25.19Q42.48 25.62 41.97 25.9Q41.45 26.17 40.35 25.99Q38.45 28.8 35.76 32.04Q33.08 35.27 29.71 38.3Q26.35 41.32 22.38 43.71L21.77 43.03Q24.64 39.92 27.15 36.01Q29.65 32.1 31.58 28.13Q33.5 24.15 34.54 20.92ZM23.97 22.99Q28.68 25.87 31.64 29.26Q34.6 32.65 36.25 36.53Q37.9 40.41 38.57 44.71Q39.25 49.02 39.37 53.79Q39.55 57.88 39.28 61.95Q39 66.01 38.21 69.37Q37.41 72.73 35.89 74.99Q34.85 76.52 32.89 77.22Q30.94 77.92 28.19 77.92Q28.19 74.26 27.15 73.03Q26.72 72.48 25.77 71.93Q24.83 71.38 23.48 71.08V70.22Q23.48 70.22 24.49 70.29Q25.5 70.35 26.84 70.44Q28.19 70.53 29.16 70.53Q30.39 70.53 30.94 69.74Q31.73 68.51 32.19 66.04Q32.65 63.56 32.8 60.33Q32.95 57.09 32.95 53.73Q32.95 47.8 32.25 42.55Q31.55 37.29 29.5 32.56Q27.45 27.82 23.3 23.54Z"/></svg>';
/* 移到圖示上浮出說明；作品頁和加入預覽裡也可以點，手機沒有游標 */
showTip=(base=>function(a){const n=a.classList.contains("nxi");HT.classList.toggle("nx",n);base(a);if(n&&htA===a){HT.innerHTML='<svg viewBox="0 0 14 20" aria-hidden="true"><path fill="#B1060F" d="M0 0h4.4v19.5L0 20zM9.6 0H14v20l-4.4-.5z"/><path fill="#E50914" d="M0 0h4.4L14 20l-4.5-.5z"/></svg>'+a.dataset.tip;tipAt(a)}})(showTip);
document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest("#peek .nxi,#pvm .nxi");if(a){htA=a;showTip(a)}});
function nxTag(it){return isNx(it)?NXI:""}
/* 資料庫裡的小圖示；關聯頁不放 */
function nxLib(it){return V().id!=="ip"?nxTag(it):""}
/* 接在「Netflix」這個字後面 */
function nxIn(it,h,end=""){return isNx(it)?h.replace("Netflix"+end,m=>m+NXI):h}
function nxRow(it,k){return k==="platforms"&&(it.platforms||[]).includes("Netflix")?`<button class="fr nxr" role="switch" aria-checked="${!!it.nfx}" data-nx><span>Netflix 獨佔</span><span class="fv"></span><i class="nxs" aria-hidden="true"></i></button>`:""}
const nxSet=it=>{if(it.nfx)delete it.nfx;else it.nfx=true};
/* 開關不重畫整個面板，直接在原本的按鈕上改，滑動才接得起來，連按也會從目前位置折返 */
function nxFx(root,it){const b=root.querySelector("[data-nx]"),m=root.querySelector(".hmeta"),on=!!it.nfx;if(b)b.setAttribute("aria-checked",on);if(!m)return;let i=m.querySelector(".nxi:not(.out)");
 if(on&&!i){m.querySelectorAll(".nxi.out").forEach(x=>x.remove());m.insertAdjacentHTML("beforeend",NXI);i=m.lastElementChild;if(!noMotion())i.animate([{opacity:0,transform:"scale(1.5) rotate(-12deg)"},{opacity:1,transform:"none"}],{duration:360,easing:SPR()})}
 else if(!on&&i){if(noMotion())return i.remove();i.classList.add("out");i.animate([{opacity:1,transform:"none"},{opacity:0,transform:"scale(.7)"}],{duration:200,easing:"ease-out",fill:"forwards"}).onfinish=()=>i.remove()}}
peek.addEventListener("click",e=>{if(!e.target.closest("[data-nx]"))return;const it=find(peekId);if(!it)return;snap();nxSet(it);nxFx(peek,it);save();render()});
pvm.addEventListener("click",e=>{if(!PV||!e.target.closest("[data-nx]"))return;const i=PV.i,x=PV.list[i];nxSet(x.d);nxFx(pvC(i),x.d)});
for(const k of["獨佔","獨播"])QF_HAS[k]=QF_HAS["Netflix"+k]=isNx;
/* ---------- 示範作品：沒有作品時可以載入；作品帶 demo 標記，移除時只刪這些 ---------- */
const DMGH="吉卜力製作單位",DMFR="葬送的芙莉蓮",DMNO="Christopher Nolan",DMLD="Leonardo DiCaprio",DMMH="MADHOUSE";
const DMRO={宮崎駿:"dir",[DMNO]:"dir",[DMLD]:"cast",[DMGH]:"stu",[DMMH]:"stu","WIT STUDIO":"stu",CloverWorks:"stu",TRIGGER:"stu"};
/* 名稱、原文名稱、類別、播出形式、地區、上映、狀態、評分、看過、集數、幾天前開始、幾天前看完、平台、關聯 */
const DML=[
["葬送的芙莉蓮 S1","葬送のフリーレン","動畫","TVアニメ","日本","2023-09-29","已完成",5,28,28,250,210,[],[DMFR,DMMH]],
["葬送的芙莉蓮 S2","葬送のフリーレン 第2期","動畫","TVアニメ","日本","2026-01-16","已完成",4.5,10,10,120,105,[],[DMFR,DMMH]],
["葬送的芙莉蓮 S3","葬送のフリーレン 第3期 黄金郷編","動畫","TVアニメ","日本","2027-10","製作中",null,null,null,null,null,[],[DMFR,DMMH]],
["神隱少女","千と千尋の神隠し","動畫","劇場版","日本","2001-07-20","已完成",5,1,1,90,90,["Netflix"],["宮崎駿",DMGH]],
["龍貓","となりのトトロ","動畫","劇場版","日本","1988-04-16","已完成",4.5,1,1,76,76,["Netflix"],["宮崎駿",DMGH]],
["霍爾的移動城堡","ハウルの動く城","動畫","劇場版","日本","2004-11-20","未開始",null,null,1,null,null,["Netflix"],["宮崎駿",DMGH]],
["間諜家家酒 S1","SPY×FAMILY","動畫","TVアニメ","日本","2022-04-09","暫停",null,12,25,70,null,[],["WIT STUDIO","CloverWorks"]],
["電馭叛客：邊緣行者","サイバーパンク エッジランナーズ","動畫","OVA・ONA・SP","日本","2022-09-13","已完成",4.5,10,10,52,45,["Netflix"],["TRIGGER"],1],
["怪奇物語 S1","Stranger Things","影集","","美國","2016-07-15","進行中",null,3,8,9,null,["Netflix"],[],1],
["陰屍路 S1","The Walking Dead","影集","","美國","2010-10-31","放棄",2.5,2,6,160,null,[],[]],
["全面啟動","Inception","電影","","美國","2010-07-16","已完成",4.5,1,1,38,38,[],[DMNO,DMLD]],
["星際效應","Interstellar","電影","","美國","2014-11-07","已完成",5,1,1,24,24,[],[DMNO]],
["奧本海默","Oppenheimer","電影","","美國","2023-07-21","未開始",null,null,1,null,null,[],[DMNO]],
["鐵達尼號","Titanic","電影","","美國","1997-12-19","已完成",4,1,1,16,16,[],[DMLD]],
["14 Peaks","14 Peaks: Nothing Is Impossible","紀錄片","","英國","2021-11-29","已完成",4.5,1,1,62,62,["Netflix"],[],1]];
const dmAll=()=>D.items.filter(i=>i.demo),dmDay=n=>{if(n==null)return"";const d=new Date();d.setDate(d.getDate()-n);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
function dmLoad(){if(D.items.length)return;snap();const st=Date.now().toString(36);
 for(const[n,r]of[[DMFR,"work"],...Object.entries(DMRO)]){const o=P("series").o;if(!o.some(x=>x[0]===n)){o.push([n,r==="work"?"work":"person"]);if(r!=="work")roAdd(n,r)}}
 DML.forEach(([title,orig,kind,fmt,region,release,status,rating,ep,eps,a,b,platforms,series,nfx],i)=>{const it={platforms:[...platforms],series:[...series],no:i+1,id:"d"+st+i,kind,fmt,region,title,orig,pos:"本番",season:"非當季",status,start:dmDay(a),end:dmDay(b),release,rating,ep,eps,credits:"",note:"",demo:true};
  if(ep&&eps>1){it.wx={1:Array.from({length:ep},(_,k)=>k+1)};it.cur=[1,ep]}if(nfx)it.nfx=true;D.items.push(it)});
 for(const v of D.views)if(v.filters)v.filters=[];if(D.views.some(v=>v.id==="gal"))D.active="gal";save();render();scrollTo(0,0);dmCov()}
/* 封面不內建，載入後從網路逐一尋找；動畫和其他類別查的網站不同，分兩列同時進行。連續失敗就停，下次打開再試 */
let DMB=false,DMN=false;
async function dmCov(){if(DMB){DMN=true;return}DMB=true;const lane=async l=>{let bad=0;for(const{id}of l){const it=find(id);if(!it||CV.get(id))continue;
 try{const u=await cvAuto(it);bad=0;if(u&&find(id)&&!CV.get(id)){await cvSave(id,u);if(!find(id))delCover(id);else{render();if(peekId===id)renderPeek()}}}catch(e){if(++bad>=2)return}}};
 try{const l=dmAll().sort((a,b)=>(b.status==="進行中")-(a.status==="進行中"));await Promise.all([lane(l.filter(i=>i.kind==="動畫")),lane(l.filter(i=>i.kind!=="動畫"))])}finally{DMB=false}if(DMN){DMN=false;if(dmAll().length)dmCov()}}
async function dmDrop(){const l=dmAll();if(!l.length||!await ask("移除示範？",`將刪除 ${l.length} 部示範作品，保留你加入的作品。`,"移除",true))return;
 const ids=new Set(dmAll().map(i=>i.id));snap(ids);ids.forEach(id=>SEL.delete(id));D.items=D.items.filter(i=>!ids.has(i.id));for(const k of Object.keys(D.nfmap||{}))if(ids.has(D.nfmap[k]))delete D.nfmap[k];
 const used=new Set(D.items.flatMap(i=>i.series||[])),gone=new Set([DMFR,...Object.keys(DMRO)].filter(n=>!used.has(n)&&!ipNote(n))),m=ipMeta();P("series").o=P("series").o.filter(o=>!gone.has(o[0]));gone.forEach(n=>delete m[n]);
 if(peekId&&ids.has(peekId)){peekId=null;showPeek(false)}setm.classList.remove("open");save();render();toast(`已移除 ${ids.size} 部示範作品`,true)}
undo=(base=>function(){const r=base.apply(this,arguments);if(dmAll().length)dmCov();return r})(undo);
render=(base=>function(){base.apply(this,arguments);const n=dmAll().length,s=$("#lsub");if(n&&STATS==null&&!IPV&&s&&s.innerHTML)s.innerHTML=`<span>${s.innerHTML}</span><button class="dmx" data-dmx>${tx("移除示範")}</button>`})(render);
document.addEventListener("click",e=>{const x=e.target.closest&&e.target.closest("[data-dmx],[data-dml]");if(!x)return;x.matches("[data-dml]")?gdDemo(x):dmDrop()});
/* 新手教學裡示範作品的「載入」，像墨一樣流到標題下方，聚成「移除示範」。
   整團墨先往前湧，拉成一滴，尾端收尖跟上，落在終點攤平成新按鈕。
   每一格算出「離墨面多遠」，再描出等於零的那條線，所以相接處會自然黏在一起，頭尾剛好是兩顆按鈕 */
let DMF=null;
/* DMV 是播放速度，越大越快 */
const DMV=1.6,DMT=[740,900,1540],dmC=(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),dmSm=x=>x*x*(3-2*x);
const dmPath=(a,b)=>{const c=r=>[r.left+r.width/2,r.top+r.height/2],A=c(a),B=c(b),dx=B[0]-A[0],dy=B[1]-A[1],n=Math.hypot(dx,dy)||1;return{A,B,ra:a.height/2,rb:b.height/2,la:a.width/2-a.height/2,lb:b.width/2-b.height/2,n,Q:[A[0]+dx*.55,A[1]+dy*.18],x0:Math.min(a.left,b.left)-26,y0:Math.min(a.top,b.top)-26,x1:Math.max(a.right,b.right)+26,y1:Math.max(a.bottom,b.bottom)+26}};
/* 落地後的晃動：衝過頭、彈回、再小晃一次，1 是最扁最長，負的是縮回變高 */
const dmWob=t=>{const w=(t-DMT[0])/DMV/1000;return w<=0?0:Math.exp(-6.2*w)*Math.sin(w*25)*(1-dmC(t,DMT[2]-160,DMT[2]-10))};
/* 這一刻有哪些墨：每項是 [x1,y1,x2,y2,半徑1,半徑2]；S 是兩端的墨池，C 是中間的墨流 */
function dmInk(R,t){const S=[],C=[],at=u=>{const v=1-u;return[0,1].map(i=>v*v*R.A[i]+2*v*u*R.Q[i]+u*u*R.B[i])};
 const h=dmSm(dmC(t,10,540)),e=dmSm(dmC(t,140,660)),d=dmSm(dmC(t,40,430)),g=dmC(t,470,DMT[0]);
 if(d<1){const r=R.ra*Math.sqrt(1-d),l=R.la*(1-dmSm(dmC(t,20,330))),c=at(e*(.8+.2*d));if(r>.5)S.push([c[0]-l,c[1],c[0]+l,c[1],r,r])}
 if(h>0&&e<1){const st=h-e,z=R.ra+(R.rb-R.ra)*h,B=z*(.96-.2*st),A=z*(.72-.62*st)*(1-.35*e),N=14,P=Array.from({length:N+1},(_,i)=>{const v=i/N,q=at(e+(h-e)*v);return[q[0],q[1],A+(B-A)*Math.pow(v,1.25)]}),k=Math.min(1,dmC(t,10,120));for(let i=0;i<N;i++)C.push([P[i][0],P[i][1],P[i+1][0],P[i+1][1],P[i][2]*k,P[i+1][2]*k])}
 if(g>0){const b=dmWob(t),r=R.rb*Math.sqrt(dmSm(dmC(t,470,650)))*(1-.2*b),l=R.lb*Math.pow(dmC(t,450,DMT[0]),1.6)+10*b,x=R.B[0]+4*b*Math.sign(R.B[0]-R.A[0]);if(r>.5)S.push([x-l,R.B[1],x+l,R.B[1],r,r])}
 return[S,C]}
function dmShape(R,t){const[LS,LC]=dmInk(R,t),K=26*dmSm(dmC(t,0,130))*(1-dmSm(dmC(t,600,DMT[0]+20)))+.01,G=4,W=Math.ceil((R.x1-R.x0)/G)+1,H=Math.ceil((R.y1-R.y0)/G)+1,V=new Float32Array(W*H);
 const sd=([a,b,c,e,r0,r1],x,y)=>{const X=c-a,Y=e-b,m=X*X+Y*Y,u=m?Math.max(0,Math.min(1,((x-a)*X+(y-b)*Y)/m)):0;return Math.hypot(x-a-X*u,y-b-Y*u)-r0-(r1-r0)*u};
 const f=(x,y)=>{let d=1e3;for(const q of LC)d=Math.min(d,sd(q,x,y));for(const z of LS){const q=sd(z,x,y),h=Math.max(0,K-Math.abs(d-q))/K;d=Math.min(d,q)-h*h*K*.25}return d};
 for(let j=0;j<H;j++)for(let i=0;i<W;i++)V[j*W+i]=f(R.x0+i*G,R.y0+j*G);
 /* 邊的編號：橫的 2n，直的 2n+1；每格把進入的邊接到離開的邊，墨永遠在同一側 */
 const nx=new Map(),pt=e=>{const n=e>>1,i=n%W,j=(n-i)/W,o=e&1?n+W:n+1,q=V[n]/(V[n]-V[o]);return e&1?[R.x0+i*G,R.y0+(j+q)*G]:[R.x0+(i+q)*G,R.y0+j*G]};
 const T={1:[3,0],2:[0,1],3:[3,1],4:[1,2],6:[0,2],7:[3,2],8:[2,3],9:[2,0],11:[2,1],12:[1,3],13:[1,0],14:[0,3],5:[3,0,1,2],10:[0,1,2,3]};
 for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){const n=j*W+i,c=(V[n]<0)|(V[n+1]<0)<<1|(V[n+W+1]<0)<<2|(V[n+W]<0)<<3,q=T[c];if(!q)continue;const E=[2*n,2*(n+1)+1,2*(n+W),2*n+1];for(let k=0;k<q.length;k+=2)nx.set(E[q[k]],E[q[k+1]])}
 let D="";const F=v=>v.toFixed(2),M=(a,b)=>F((a[0]+b[0])/2)+" "+F((a[1]+b[1])/2);while(nx.size){const P=[];let e=nx.keys().next().value;while(nx.has(e)){P.push(pt(e));const z=nx.get(e);nx.delete(e);e=z}if(P.length>2)D+="M"+M(P[P.length-1],P[0])+P.map((p,i)=>"Q"+F(p[0])+" "+F(p[1])+" "+M(p,P[(i+1)%P.length])).join("")+"Z"}
 return D}
/* 流動時透一點光，像液態玻璃；起點和終點是實色 */
function dmDraw(el,R,t){const q=dmSm(dmC(t,60,260))*(1-dmSm(dmC(t,520,DMT[0])));el.setAttribute("d",dmShape(R,t));el.style.fillOpacity=(1-.34*q).toFixed(3);el.style.strokeOpacity=(.5*q).toFixed(3)}
/* go 做完事後，o.to 是落點，o.a、o.z 是起飛和落地的字，o.done 在落定或中斷時呼叫；新手教學也用這一套 */
function dmFly(btn,go=dmLoad,o={to:"[data-dmx]",a:btn.innerHTML,z:tx("移除示範"),fade:1}){const a=btn.getBoundingClientRect(),fs=getComputedStyle(btn).fontSize;go();if(DMF)DMF();const to=$("#lsub "+o.to);if(!to||noMotion()||!a.width)return o.done&&o.done();
 const b=to.getBoundingClientRect(),R=dmPath(a,b),g=document.createElement("div"),lb=(r,f,x)=>`<span style="left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;font-size:${f}">${x}</span>`;
 g.className="dmg";g.setAttribute("aria-hidden","true");g.innerHTML=`<svg><path/></svg>${lb(a,fs,o.a)}${lb(b,getComputedStyle(to).fontSize,o.z)}`;document.body.appendChild(g);document.body.classList.add("dmfly");to.classList.add("dmto");
 const pa=g.querySelector("path"),[t1,t2]=g.querySelectorAll(":scope>span");dmDraw(pa,R,0);
 t1.animate([{opacity:1,filter:"blur(0)"},{opacity:0,filter:"blur(3px)"}],{duration:150/DMV,easing:"ease-out",fill:"both"});t2.animate([{opacity:0,filter:"blur(3px)"},{opacity:1,filter:"blur(0)"}],{duration:260/DMV,delay:(DMT[0]-150)/DMV,easing:"ease-out",fill:"both"});
 if(o.fade)for(const s of["#cf","#nowband","#pills","#out"]){const e=$(s);if(e)e.animate([{opacity:0},{opacity:1}],{duration:620/DMV,easing:"ease-out"})}
 let t0=0,raf=0;const end=()=>{if(DMF!==end)return;DMF=null;cancelAnimationFrame(raf);removeEventListener("scroll",end,true);removeEventListener("resize",end);document.body.classList.remove("dmfly");for(const x of document.querySelectorAll(".dmto"))x.classList.remove("dmto");g.remove();o.done&&o.done()};
 const tick=n=>{if(DMF!==end)return;t0=t0||n;const t=(n-t0)*DMV;if(t>=DMT[2])return end();dmDraw(pa,R,t);const b=dmWob(t);t2.style.transform=b?`translateX(${(4*b*Math.sign(R.B[0]-R.A[0])).toFixed(2)}px) scale(${(1+.1*b).toFixed(3)},${(1-.16*b).toFixed(3)})`:"";raf=requestAnimationFrame(tick)};
 DMF=end;raf=requestAnimationFrame(tick);requestAnimationFrame(()=>requestAnimationFrame(()=>{if(DMF===end){addEventListener("scroll",end,true);addEventListener("resize",end)}}))}

/* ---------- 系列封面是標誌的時候：完整顯示，不裁切 ---------- */
/* lg 標誌、lgt 去背、dk 深色、lt 淺色；一般海報是空字串 */
const LGC=new Map();
function lgLook(im){const w=im.naturalWidth||im.width||1,h=im.naturalHeight||im.height||1,S=64,c=document.createElement("canvas"),x=c.getContext("2d",{willReadFrequently:true});c.width=c.height=S;x.drawImage(im,0,0,S,S);const d=x.getImageData(0,0,S,S).data;let a=0,l=0,ch=0,e=0,en=0;const r=[0,0,0],at=i=>[d[i],d[i+1],d[i+2]];
 for(let i=0;i<d.length;i+=4){const o=d[i+3]/255;a+=o;l+=o*(d[i]*.299+d[i+1]*.587+d[i+2]*.114);ch+=o*(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]))}
 if(a<S*S*.88){if(!a)return"";l/=a;ch/=a;/* 紅色這類鮮豔的顏色本來就暗，不算黑色標誌 */return"lg lgt"+(l<75&&(ch<100||l<25)?" dk":l>190?" lt":"")}
 if(w/h<1.15)return"";
 /* 不去背的橫式圖：四邊幾乎同一個顏色才當成標誌 */
 const ed=[];for(let k=0;k<S;k++)for(const[X,Y]of[[k,0],[k,S-1],[0,k],[S-1,k]])ed.push(at((Y*S+X)*4));for(const q of ed)for(let k=0;k<3;k++)r[k]+=q[k]/ed.length;for(const q of ed){en++;if(Math.max(...q.map((v,k)=>Math.abs(v-r[k])))>18)e++}return e/en<.06?"lg":""}
async function lgOf(im,u){if(LGC.has(u))return LGC.get(u);let r="";try{r=lgLook(im)}catch(_){try{const i=new Image;i.crossOrigin="anonymous";i.src=u;await i.decode();r=lgLook(i)}catch(_){}}LGC.set(u,r);return r}
const lgPut=(b,r)=>{for(const k of["lg","lgt","dk","lt"])b.classList.toggle(k,r.split(" ").includes(k))};
serOne=(base=>function(name,m,act){const h=base(name,m,act),r=!stuC(name)&&LGC.get(CV.get("ip:"+name));return r?h.replace('class="sst','class="'+r+' sst'):h})(serOne);
/* 首頁背景：標誌糊掉只剩一片黑，改用作品的封面 */
const lgBg=(s,n)=>{const m=ipOf(n),u=[serNext(m)||m[0],...m].map(i=>i&&cvOf(i)).find(Boolean);u?s.style.setProperty("--cvbg",`url("${u}")`):s.style.removeProperty("--cvbg")};
/* 封面格裡的標誌：任何地方的封面只要是去背的，都完整顯示，橫的符合寬度、直的符合高度；黑白標誌跟著深淺色換（Ming，2026-12-26）。
   系列頁的大封面（.ssc）、選擇圖片（.cgim）和製作單位有自己的樣子，不在這裡處理。看過的圖記在 LGC，重畫時在畫出來之前就套好，不會閃 */
const LGX=".nwbg,.sst:not(.face),.cvpi,.cgim[data-lgs],.stu,.jla,.stf,.stbr",cvKey=u=>{for(const[k,v]of CV)if(v===u)return k;return null},
 lgFit=(i,r)=>{const on=/\blgt\b/.test(r),b=i.parentElement;if(!on&&!i.classList.contains("lgi"))return;i.classList.toggle("lgi",on);for(const k of["dk","lt"])i.classList.toggle(k,on&&r.split(" ").includes(k));if(b)b.classList.toggle("lgp",on)},
 lgSee=async(i,now)=>{const u=i.getAttribute("src");if(!u||i.closest(LGX))return;if(LGC.has(u))return lgFit(i,LGC.get(u));if(now)return;const k=cvKey(u);if(!k||k.startsWith("ip:")&&rtype(k.slice(3))==="person")return;const r=await lgOf(i,u);if(i.isConnected&&i.getAttribute("src")===u)lgFit(i,r)};
document.addEventListener("load",e=>{if(e.target.tagName==="IMG")lgSee(e.target)},true);
new MutationObserver(l=>{for(const m of l)for(const n of m.addedNodes)if(n.nodeType===1){if(n.tagName==="IMG")lgSee(n,true);else for(const i of n.getElementsByTagName("img"))lgSee(i,true)}}).observe(document.body,{childList:true,subtree:true});
document.addEventListener("load",async e=>{const i=e.target;if(!i.matches)return;/* 選擇圖片的視窗：系列的標誌也完整顯示 */if(i.matches(".cgim[data-lgs]>img")){const r=await lgOf(i,i.getAttribute("src")),b=i.parentNode;if(r&&b){b.classList.add("lo");lgPut(b,r)}return}if(!i.matches(".ssc img,.cvpi img"))return;const u=i.getAttribute("src"),b=i.closest(".sst,.cvpi"),r=await lgOf(i,u);if(!r||!i.isConnected||b.matches(".face"))return;lgPut(b,r);const s=b.closest(".shr");if(s&&IPV&&u===CV.get("ip:"+IPV))lgBg(s,IPV)},true);
document.addEventListener("load",async e=>{const i=e.target,b=i.matches&&i.matches("img")&&i.closest(".stu");if(!b)return;const u=i.getAttribute("src"),c=await stlOf(i,u);if(i.getAttribute("src")!==u)return;b.classList.toggle("lo",!!c);b.classList.toggle("ld",/ld/.test(c));const k=[...CV].find(([k,v])=>v===u&&k.startsWith("ip:"));if(k)stuFix(k[0].slice(3),i)},true);
/* 去背的圖存成 PNG，不然透明的地方會變黑 */
shrink=(base=>async function(f){try{const bm=await createImageBitmap(f),S=48,c=document.createElement("canvas"),x=c.getContext("2d");c.width=c.height=S;x.drawImage(bm,0,0,S,S);const d=x.getImageData(0,0,S,S).data;let a=0;for(let i=3;i<d.length;i+=4)a+=d[i]<250;
  if(a>S*S*.12){const k=Math.min(1,960/Math.max(bm.width,bm.height));c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);x.drawImage(bm,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,"image/png"));if(b)return b}}catch(_){}return base(f)})(shrink);
/* ---------- SVG：保留向量，放多大都清楚。只當圖片用（<img>），不放進頁面；程式碼、外部連結和內嵌網頁先拿掉 ---------- */
/* SVGP：SVG 網址 → 同一張圖的 PNG，SVG 太大或讀不到時改用 */
const SVGP=new Map(),SVG_MAX=1.5e6;
async function svgTxt(f){if(!f||f.size>12e6)return null;if(!/svg/i.test(f.type||"")&&!/^$|xml|text|octet/i.test(f.type||""))return null;const s=await f.text();return/<svg[\s>]/i.test(s.slice(0,8000))?s:null}
const imgBlob=async b=>{const u=URL.createObjectURL(b);try{const i=new Image();i.src=u;await i.decode();return i}finally{setTimeout(()=>URL.revokeObjectURL(u),3e4)}};
/* 畫成最長邊 n 的點陣圖 */
function imgCv(im,n,up){const w=im.naturalWidth||im.width||300,h=im.naturalHeight||im.height||150,k=up?n/Math.max(w,h):Math.min(1,n/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));const x=c.getContext("2d",{willReadFrequently:true});x.drawImage(im,0,0,c.width,c.height);return c}
const cvPx=c=>c.getContext("2d").getImageData(0,0,c.width,c.height).data;
/* 有內容的範圍；is(i) 說明這一點算不算內容 */
function pxBox(c,is){const w=c.width,h=c.height;let l=w,t=h,r=-1,b=-1;for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4)if(is(i)){if(x<l)l=x;if(x>r)r=x;if(y<t)t=y;if(y>b)b=y}return r<0?null:[l,t,r-l+1,b-t+1]}
async function svgClean(s){const d=new DOMParser().parseFromString(s,"image/svg+xml"),R=d.documentElement;if(!R||R.localName!=="svg"||d.querySelector("parsererror"))return null;
 for(const e of [...d.querySelectorAll("*")]){if(/^(script|foreignObject|iframe|object|embed|audio|video|handler|listener|metadata|namedview)$/i.test(e.localName)){e.remove();continue}
  for(const a of [...e.attributes]){const v=a.value.trim();if(/^on/i.test(a.localName)||a.localName==="href"&&!/^(#|data:image\/(png|jpe?g|gif|webp))/i.test(v)||/url\(\s*["']?\s*(?!["'#]|data:)/i.test(v))e.removeAttributeNode(a)}
  if(e.localName==="style")e.textContent=e.textContent.replace(/@import[^;]*;?/gi,"").replace(/url\(\s*["']?\s*(?!["'#]|data:)[^)]*\)/gi,"none")}
 for(const n of [...d.childNodes])if(n!==R)n.remove();
 /* 大小一定要寫明，不然有的瀏覽器畫不出來；四周的空白裁掉 */
 const U={px:1,"":1,pt:4/3,pc:16,mm:96/25.4,cm:96/2.54,in:96},sz=k=>{const m=String(R.getAttribute(k)||"").trim().match(/^([\d.]+(?:e[-+]?\d+)?)([a-z]*)$/i);return m&&U[m[2].toLowerCase()]?m[1]*U[m[2].toLowerCase()]:0};
 let v=String(R.getAttribute("viewBox")||"").trim().split(/[\s,]+/).map(Number);if(v.length!==4||v.some(x=>!isFinite(x))||!(v[2]>0&&v[3]>0))v=[0,0,sz("width")||300,sz("height")||150];
 const put=()=>{const k=512/Math.max(v[2],v[3]);R.setAttribute("viewBox",v.map(x=>+x.toFixed(4)).join(" "));R.setAttribute("width",+(v[2]*k).toFixed(2));R.setAttribute("height",+(v[3]*k).toFixed(2));R.removeAttribute("x");R.removeAttribute("y");return new Blob([new XMLSerializer().serializeToString(d)],{type:"image/svg+xml"})};
 let b=put();const c=imgCv(await imgBlob(b),512),p=cvPx(c),B=pxBox(c,i=>p[i+3]>8);if(!B)return null;
 if(B[2]<c.width-3||B[3]<c.height-3){const k=v[2]/c.width,j=v[3]/c.height;v=[v[0]+B[0]*k,v[1]+B[1]*j,B[2]*k,B[3]*j];b=put()}
 return b}
/* 去背的 SVG 才是標誌 */
const svgSee=async b=>{try{return pxClear(cvPx(imgCv(await imgBlob(b),160)))>.12}catch(e){return false}};
/* 讀進來的檔案是 SVG 就整理好再存；太大的改存 PNG。不是 SVG 回傳 undefined */
async function svgOf(f){const s=await svgTxt(f);if(!s)return;try{const b=await svgClean(s);if(!b)return null;if(b.size<=SVG_MAX)return b;return await new Promise(r=>b&&imgBlob(b).then(i=>imgCv(i,960,true).toBlob(r,"image/png"),()=>r(null)))}catch(e){return null}}
shrink=(base=>async function(f){const s=await svgOf(f);return s===undefined?base(f):s})(shrink);

/* ---------- 製作單位的標誌：完整顯示，寬的窄的都一樣 ---------- */
const pxNear=(p,i,c,n)=>Math.abs(p[i]-c[0])<n&&Math.abs(p[i+1]-c[1])<n&&Math.abs(p[i+2]-c[2])<n;
/* 四邊（不是只看四個角）幾乎同一個顏色時，回傳那個顏色 */
function pxEdge(c,p){const w=c.width,h=c.height,I=[];for(let x=0;x<w;x++)I.push(x*4,((h-1)*w+x)*4);for(let y=0;y<h;y++)I.push(y*w*4,(y*w+w-1)*4);const md=k=>I.map(i=>p[i+k]).sort((a,b)=>a-b)[I.length>>1],m=[md(0),md(1),md(2)];return I.filter(i=>!pxNear(p,i,m,20)).length/I.length<.03?m:null}
const pxClear=p=>{let a=0;for(let i=3;i<p.length;i+=4)a+=p[i]<128;return a/(p.length/4)};
/* 存檔前整理：去背的裁掉四周空白；不去背、四邊同色的，標誌放在同色正方形的中間；其他照原樣 */
async function stuBlob(f){const s=await svgOf(f);if(s)return s;if(s===null)return null;try{const im=await imgBlob(f),c=imgCv(im,960),p=cvPx(c),out=(x,ty)=>new Promise(r=>x.toBlob(r,ty,.92)),cut=(B,S,bg)=>{const n=document.createElement("canvas"),x=n.getContext("2d");if(S){n.width=n.height=S;x.fillStyle=`rgb(${bg})`;x.fillRect(0,0,S,S);const k=S*.76/Math.max(B[2],B[3]);x.imageSmoothingQuality="high";x.drawImage(c,B[0],B[1],B[2],B[3],(S-B[2]*k)/2,(S-B[3]*k)/2,B[2]*k,B[3]*k)}else{n.width=B[2];n.height=B[3];x.drawImage(c,-B[0],-B[1])}return n};
  if(pxClear(p)>.015){const B=pxBox(c,i=>p[i+3]>8);return B?await out(cut(B),"image/png"):null}
  const e=pxEdge(c,p),r=c.width/c.height;if(e){const B=pxBox(c,i=>!pxNear(p,i,e,28));if(!B)return null;if(r<.9||r>1.12||Math.max(B[2]/c.width,B[3]/c.height)<.5)return await out(cut(B,640,e),"image/png")}
  return await out(c,pxClear(p)?"image/png":"image/jpeg")}catch(e){return null}}
/* 畫面上怎麼放：空字串是填滿；lo 完整放進白底；ld 淺色標誌改用深色底 */
const STL=new Map();
function stuLook(im){const w=im.naturalWidth||im.width||1,h=im.naturalHeight||im.height||1,c=imgCv(im,160,true),p=cvPx(c);let n=0,wt=0,bk=0;for(let i=0;i<p.length;i+=4)if(p[i+3]>127){n++;const l=p[i]*.299+p[i+1]*.587+p[i+2]*.114;wt+=l>205;bk+=l<70}
 if(!n)return"";if(pxClear(p)>.015)return wt/n>.3&&wt>bk?"lo ld":"lo";
 /* 不去背：裁成正方形時只會少掉同色的邊就填滿，不然完整顯示 */
 const W=c.width,H=c.height,s=Math.min(W,H),x0=(W-s)/2,y0=(H-s)/2;if(Math.max(w,h)/Math.min(w,h)<1.12)return"";const e=[p[0],p[1],p[2]];let bad=0,all=0;for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4)if(x<x0-1||x>=W-x0+1||y<y0-1||y>=H-y0+1){all++;bad+=!pxNear(p,i,e,24)}
 return all&&bad/all<.01?"":"lo"}
async function stlOf(im,u){if(STL.has(u))return STL.get(u);let r="";try{r=stuLook(im)}catch(_){try{const i=new Image;i.crossOrigin="anonymous";i.src=u;await i.decode();r=stuLook(i)}catch(_){r="lo"}}STL.set(u,r);return r}
/* 以前只看四個角決定底色，標誌剛好貼邊時會糊成一片（整片紅、整片黑）。確定是同一張標誌的，重新放一次；其他圖片不動 */
const SFK="kanei-stufix",sfGet=()=>{try{return JSON.parse(localStorage.getItem(SFK))||{}}catch(e){return{}}},SFQ=[];let sfBusy=false;
function stuOld(im){const w=im.naturalWidth,h=im.naturalHeight;if(w!==600||h!==900)return null;const c=imgCv(im,300),p=cvPx(c),I=[];for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(y<45||y>=c.height-45||x<6||x>=c.width-6)I.push((y*c.width+x)*4);const e=[p[0],p[1],p[2]];return Math.min(...e)<235&&I.every(i=>pxNear(p,i,e,14))?e:null}
async function stuFix(n,im){const u=CV.get(ipK(n)),bg=stuOld(im);if(!bg||sfGet()[n]||SFQ.some(q=>q.n===n))return;SFQ.push({n,u,bg});if(sfBusy)return;sfBusy=true;
 while(SFQ.length){const q=SFQ[0];try{const{c,err}=await ipFaces(q.n),old=await cvPrint(q.u);let done=!err;for(const o of c.filter(o=>o.logo&&!o.alt)){const g=await faceGet(o);if(!g){done=false;continue}const s=await svgOf(g)||g,i=await imgBlob(s),x=document.createElement("canvas"),y=x.getContext("2d");x.width=600;x.height=900;y.fillStyle=`rgb(${q.bg})`;y.fillRect(0,0,600,900);const k=Math.min(400/i.naturalWidth,400/i.naturalHeight),w=i.naturalWidth*k,h=i.naturalHeight*k;y.drawImage(i,(600-w)/2,(900-h)/2,w,h);
    if(!old||cvFar(await cvPrint(x.toDataURL()),old)>=2.5)continue;const b=await stuBlob(g);if(b&&CV.get(ipK(q.n))===q.u){await ipPut(q.n,b);render();done=true;break}}
   if(done){const m=sfGet();m[q.n]=1;try{localStorage.setItem(SFK,JSON.stringify(m))}catch(e){}}}catch(e){}SFQ.shift();await sleep(600)}sfBusy=false}

/* ---------- 通知中心：認出同一系列的作品，確認後才建立關聯 ---------- */
/* 從名稱認出同一系列：去掉季數、期數、劇場版和副標題，剩下的主名稱相同就是一組。片名和原文名稱都比 */
const ncN=s=>String(s||"").normalize("NFKC").toLowerCase().replace(/[\s・·‧\-‐–—_'’"“”.,。、!！?？☆★♪]/g,"");
const NCS=/\s*(?:[(（]?(?:第\s*[\d一二三四五六七八九十]+\s*(?:季|期|部|章|シリーズ|クール)|最終季|完結篇|完結編|(?:the\s+)?final\s+season|season\s*\d+|part\s*(?:\d+|one|two|three|four|five|[ivx]+)\b|vol(?:ume|\.)?\s*\d+|\d+(?:st|nd|rd|th)\s+season|S\d+)[)）]?).*$/i;
/* \b 只認得英文字母，中日文後面要自己寫 */
const NCM=/^(?:劇場版|電影版|映画|特別編集版)\s*|\s*(?:劇場版|電影版)(?![\u3400-\u9fff]).*$|\s*映画(?=[\s:：]).*$|\s*\b(?:the\s+movie|OVA|OAD)\b.*$/ig;
/* 續集常寫成「名稱 2：副標題」：數字後面接冒號時，名稱到數字之前為止 */
const NCD=/^(.{2,}?)(?<=\D)\s*(?:\d{1,2}(?:\.5)?|[ⅡⅢⅣⅤ]|\b(?:II|III|IV|V|VI))\s*[:：].*$/,NCE=/[\s:：~〜\-–—,，、]+$/,ncBC=new Map();
function ncBase(s){s=String(s||"");let r=ncBC.get(s);if(r==null){if(ncBC.size>5000)ncBC.clear();ncBC.set(s,r=ncBase1(s))}return r}
function ncBase1(s){let x=s.split(" / ")[0].replace(/[０-９Ａ-Ｚａ-ｚ]/g,c=>c.normalize("NFKC")).trim();const cut=(re,to="")=>{const y=x.replace(re,to).replace(NCE,"").trim();if(y)x=y};cut(NCM);cut(NCS);cut(NCD,"$1");
 const w=x.replace(/(?<=\D)\s*(?:\d{1,2}|[ⅡⅢⅣⅤ]|\b(?:II|III|IV|V|VI))$/,"").replace(NCE,"").trim();return w.length>=2?w:x}
/* 太短的名稱容易湊在一起：至少四個中日文字或六個英文字母才算數 */
const ncLong=n=>n.length>=(/[^\x00-\x7f]/.test(n)?4:6);
/* 副標題前面的部分 */
const ncHead=b=>{const h=b.split(/[:：~〜～\-–—]| (?=[^\x00-\x7f])/)[0].trim();return h!==b&&ncLong(ncN(h))?h:""};
/* 名稱是系列名稱再接上其他字，例如「BanG Dream! Ave Mujica」 */
const ncPre=(b,n)=>{b=b.normalize("NFKC").toLowerCase();n=n.normalize("NFKC").toLowerCase().trim();return b.length>n.length&&ncLong(ncN(n))&&b.startsWith(n)&&!(/[a-z0-9]$/.test(n)&&/^[a-z0-9]/.test(b.slice(n.length)))};
/* 完整名稱相同但不同年份的電影常是重拍，不同地區的同名作品常是兩部，都要請使用者確認 */
const ncTwin=(a,b)=>[a.title,a.orig].some(s=>s&&[b.title,b.orig].some(z=>z&&tgN(z)===tgN(s)))&&(a.region&&b.region&&a.region!==b.region||a.kind==="電影"&&b.kind==="電影"&&!!yOf(a.release)&&!!yOf(b.release)&&yOf(a.release)!==yOf(b.release));
/* 把同一系列的作品分成一組。names：已有的系列名稱，也拿來比對；link：編號 → [{k,name}]，網路上查到屬於同一系列的用同一個 k。
   回傳 [{l,to,sers,miss,sure,name,lev}]。lev：3 名稱或網路資料相同，2 副標題前相同，1 只有開頭相同或可能是同名的另一部 */
function ncGroup(items,isSer,names=[],link=new Map()){const S=names.map(n=>({id:"@"+n,title:n,orig:"",series:[n],ser:n})),all=[...items,...S],par=new Map(all.map(i=>[i.id,i.id])),f=x=>{while(par.get(x)!==x)x=par.get(x);return x},weak=new Set(),lev=new Map(),up=(id,v)=>{if((lev.get(id)||0)<v)lev.set(id,v)};
 const join=(a,b,w)=>{a=f(a);b=f(b);if(a!==b){par.set(b,a);if(w||weak.has(b))weak.add(a)}},put=(m,k,i)=>{const n=tgN(k);if(n.length<2)return;const l=m.get(n);if(!l)m.set(n,[i]);else if(!l.includes(i))l.push(i)};
 const K=new Map(),H=new Map(),L=new Map(),bs=i=>new Set([i.title,i.orig].filter(Boolean).map(ncBase));
 for(const i of all){for(const b of bs(i))put(K,b,i);for(const o of link.get(i.id)||[])L.has(o.k)?L.get(o.k).push(i):L.set(o.k,[i])}
 for(const i of all)for(const b of bs(i)){const h=ncHead(b);if(h)put(H,h,i)}
 for(const l of L.values())for(const i of l)if(l.length>1){up(i.id,3);join(l[0].id,i.id)}
 for(const l of K.values())for(const i of l)if(l.length>1){up(i.id,l.some(j=>j!==i&&!ncTwin(i,j))?3:1);join(l[0].id,i.id)}
 for(const[k,l]of H){const z=[...new Set([...(K.get(k)||[]),...l])];if(z.length>1)for(const i of z){up(i.id,2);join(z[0].id,i.id,true)}}
 for(const s of S)for(const i of items)if(f(i.id)!==f(s.id)&&[...bs(i)].some(b=>ncPre(b,s.ser))){up(i.id,1);join(s.id,i.id,true)}
 const G=new Map();for(const i of all){const r=f(i.id);G.has(r)?G.get(r).push(i):G.set(r,[i])}
 const out=[];for(const[r,g]of G){const l=g.filter(i=>!i.ser);if(g.length<2||!l.length)continue;const ser=new Map();for(const i of l)for(const s of i.series||[])if(isSer(s))ser.set(s,(ser.get(s)||0)+1);
  const nm=new Set(g.filter(i=>i.ser).map(i=>i.ser)),to=[...ser].sort((a,b)=>b[1]-a[1]||nm.has(b[0])-nm.has(a[0]))[0]||(nm.size?[[...nm][0]]:null),
   /* 已經在這一組其他系列裡的，不再加一個 */ok=new Set([...nm,...[...ser].filter(([,c])=>c>1).map(([s])=>s),...(to?[to[0]]:[])]),miss=l.filter(i=>!(i.series||[]).some(s=>ok.has(s)));
  let name=to&&to[0];if(!name){const cj=l.map(i=>ncBase(i.title)).filter(b=>/[^\x00-\x7f]/.test(b)),bb=(cj.length?cj:l.map(i=>ncBase(i.title))).sort((a,b)=>a.length-b.length),hd=bb.map(ncHead).find(Boolean),ln=l.flatMap(i=>link.get(i.id)||[]).map(o=>o.name).find(Boolean);
   name=bb.every(b=>ncN(b).startsWith(ncN(bb[0])))?bb[0]:hd&&bb.every(b=>ncN(b).startsWith(ncN(hd)))?hd:ln&&(!cj.length||/[^\x00-\x7f]/.test(ln))?ln:ln||!hd?ncBase([...l].sort((a,b)=>String(a.release||"9").localeCompare(String(b.release||"9")))[0].title):hd}
  out.push({l,to:to?to[0]:"",miss,sure:!weak.has(r)&&!miss.some(i=>lev.get(i.id)<2),name,lev})}
 return out}
/* items: 作品；isSer(name)：這個關聯是不是系列；skip：略過的組合。回傳 [{name,ids,to,sure}] */
function ncScan(items,isSer,skip=new Set(),names,link){const out=[];
 for(const g of ncGroup(items,isSer,names,link)){const miss=g.miss;if(!miss.length||!g.to&&g.l.length<2)continue;const id=(g.to?"+":"")+ncN(g.name)+"|"+miss.map(i=>i.id).sort().join(",");if(skip.has(id))continue;out.push({id,name:g.name,to:g.to,all:g.l.map(i=>i.id),ids:miss.map(i=>i.id),sure:g.sure})}
 return out.sort((a,b)=>b.sure-a.sure||b.ids.length-a.ids.length)}
const ncBell=document.createElement("div");ncBell.className="gl nct";ncBell.innerHTML=`<button id="bnt" aria-haspopup="dialog" aria-expanded="false" title="通知"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 10a6 6 0 0 1 12 0c0 4.6 1.9 6.2 1.9 6.8 0 .4-.3.7-.8.7H4.9c-.5 0-.8-.3-.8-.7 0-.6 1.9-2.2 1.9-6.8zM10 20.4a2.2 2.2 0 0 0 4 0"/></svg><i class="ncb" hidden></i></button>`;$(".gl.go").before(ncBell);
const ncm=dxModal("ncm","通知");
/* 忽略的組合，和建立時沒勾選的作品，都存在這個瀏覽器，下次不再問 */
const ncL=k=>new Set(Array.isArray(D[k])?D[k].filter(x=>typeof x==="string"):[]),NCI=ncL("ncx"),NCP=ncL("ncp"),ncKeep=()=>{D.ncx=[...NCI];D.ncp=[...NCP];store.set(KEY,D)};
let NCO=null,NCF=new Map(),NCL=[];
const ncBtn=$("#bnt"),ncOpen=()=>ncm.classList.contains("open"),ncShut=()=>{ncm.classList.remove("open");ncBtn.setAttribute("aria-expanded","false");ncBtn.focus({preventScroll:true,focusVisible:false})};
winReg(ncm,{shut:()=>ncShut()});
function ncUp(){NCL=ncScan(D.items,srIs,new Set([...NCI,...NCP]),srNames(),srLinks());const n=NCL.length,b=ncBtn.querySelector(".ncb");b.hidden=!n;b.textContent=n>99?"99+":n;ncBtn.setAttribute("aria-label",n?`通知，${n} 項`:"通知");if(ncOpen())ncDraw()}
const ncF=x=>{let f=NCF.get(x.id);if(!f)NCF.set(x.id,f={name:x.name,off:new Set()});return f};
function ncRow(x){const f=ncF(x),op=NCO===x.id,l=(x.to?x.ids:x.all).map(find),n=l.filter(i=>!f.off.has(i.id)).length,th=l.slice(0,3).map(i=>`<span>${cvOf(i)?`<img src="${esc(cvOf(i))}" alt="">`:""}</span>`).join("");
 return`<div class="ncr${op?" ncop":""}" data-nc="${esc(x.id)}"><div class="nch"><button class="ncx" data-nco aria-expanded="${op}"><span class="nci" data-n="${Math.min(3,l.length)}">${th}</span><span class="ncn"><b>${tx(f.name)}</b><small>${tx(x.to?`加入 ${n} 部`:`${n} 部`)}</small></span></button>
  <button class="nca" data-ncn title="忽略" aria-label="忽略「${esc(f.name)}」">${ico("close")}</button><button class="nca pri" data-ncy title="${x.to?"加入":"建立"}" aria-label="${x.to?"加入":"建立"}「${esc(f.name)}」"${n?"":" disabled"}>${ico("check")}</button></div>
  ${op?`<div class="ncd">${x.to?"":`<label><input data-ncname aria-label="關聯名稱" value="${esc(f.name)}" maxlength="60" autocomplete="off"></label>`}${l.map(i=>{const on=!f.off.has(i.id);return`<button class="ncw${on?"":" off"}" data-nci="${esc(i.id)}" aria-pressed="${on}"><span class="pvck">${on?ico("check"):""}</span><span>${tx(i.title)}</span><small>${tx((i.release||"").slice(0,4))}</small></button>`}).join("")}</div>`:""}</div>`}
const NCU=`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9.5h9.2a5.3 5.3 0 0 1 0 10.6H9M8.6 5.2L4.3 9.5l4.3 4.3"/></svg>`;
/* 一次處理整區之前的確認：列出會建立哪些 */
function ncAsk(title,l,ok){const r=ask(title,"",ok);alm.querySelector("h2").insertAdjacentHTML("afterend",`<ul class="alul">${l.map(([a,b])=>`<li><span>${tx(a)}</span><small>${tx(b)}</small></li>`).join("")}</ul>`);ncFit();return r}
/* 清單放不下時，最後一列只露出一半，看得出下面還有 */
function ncFit(){const u=alm.querySelector(".alul");if(!u)return;u.style.maxHeight="";u.removeAttribute("tabindex");const h=u.clientHeight;if(u.scrollHeight<=h+1)return;u.tabIndex=0;let m=0;for(const l of u.children){const x=l.offsetTop+l.offsetHeight*.5;if(x>h)break;m=x}if(m)u.style.maxHeight=m+"px"}
addEventListener("resize",()=>{if(alm.classList.contains("open"))ncFit()});
function ncDraw(){const box=ncm.firstElementChild,sc=box.querySelector(".nfsc"),y=sc?sc.scrollTop:0,A=NCL.filter(x=>x.sure),B=NCL.filter(x=>!x.sure);
 const sec=(h,l)=>l.length?`<h3 class="nch3"><span>${h}</span>${l.length>1?`<button class="ncal" data-ncall="${+l[0].sure}" aria-label="全部建立「${h}」的 ${l.length} 組">全部建立</button>`:""}</h3><div class="card">${l.map(ncRow).join("")}</div>`:"";
 box.innerHTML=dxHd("通知")+`<div class="nfsc">${NCL.length?sec("相同系列",A)+sec("可能相關",B):winNone("check","沒有新的通知")}</div>`;if(NCI.size)box.querySelector(".nfh").insertAdjacentHTML("beforeend",`<button class="nca ncbk" data-ncback title="顯示已忽略的" aria-label="重新顯示已忽略的 ${NCI.size} 組">${NCU}</button>`);box.querySelector(".nfsc").scrollTop=y}
function ncYes(l){snap();let n=0,nm="";for(const x of l){const f=ncF(x);let name=x.to||f.name.trim()||x.name;if(rtype(name)==="person"&&P("series").o.some(v=>v[0]===name))name+=" 系列";const ids=(x.to?x.ids:x.all).filter(i=>!f.off.has(i));if(!ids.length)continue;const o=P("series").o;if(!o.some(v=>v[0]===name))o.push([name,"work"]);for(const i of ids){const it=find(i);if(!(it.series||[]).includes(name))it.series=[...(it.series||[]),name]}n+=ids.length;nm=name;
  const rest=x.ids.filter(i=>f.off.has(i));if(rest.length)NCP.add("+"+ncN(name)+"|"+rest.sort().join(","))}
 if(!n)return HIST.pop(); NCO=null;ncKeep();save();render();ncUp();toast(l.length>1?`已建立 ${l.length} 個關聯，包含 ${n} 部作品`:`已將 ${n} 部作品加入「${nm}」`,true)}
const ncOut=(r,fn)=>{if(!r||noMotion())return fn();const h=r.offsetHeight;r.style.overflow="hidden";r.animate([{height:h+"px",opacity:1},{height:h+"px",opacity:0,offset:.4},{height:0,opacity:0}],{duration:300,easing:"cubic-bezier(.3,.7,.2,1)"}).onfinish=fn};
ncBtn.onclick=()=>{if(ncOpen())return ncShut();closePops();NCO=null;ncUp();ncDraw();ncm.classList.add("open");ncBtn.setAttribute("aria-expanded","true")};
ncm.addEventListener("click",e=>{const T=e.target;if(T.closest("[data-ncback]")){NCI.clear();ncKeep();return ncUp()}const al=T.closest("[data-ncall]");if(al){const l=NCL.filter(x=>x.sure===(al.dataset.ncall==="1")).map(x=>({x,n:(x.to?x.ids:x.all).filter(i=>!ncF(x).off.has(i)).length})).filter(o=>o.n);if(!l.length)return;return ncAsk(`建立 ${l.length} 個關聯？`,l.map(({x,n})=>[x.to||ncF(x).name,x.to?`加入 ${n} 部`:`${n} 部`]),"全部建立").then(ok=>ok&&ncYes(l.map(o=>o.x)))}
 const r=T.closest("[data-nc]"),x=r&&NCL.find(v=>v.id===r.dataset.nc);if(!x)return;if(T.closest("[data-nco]")){NCO=NCO===x.id?null:x.id;ncDraw();const b=ncm.querySelector(".ncr.ncop [data-nco]");if(b){b.focus({preventScroll:true,focusVisible:false});b.closest(".ncr").scrollIntoView({block:"nearest"})}return}
 const i=T.closest("[data-nci]");if(i){const f=ncF(x),k=i.dataset.nci;f.off.has(k)?f.off.delete(k):f.off.add(k);ncDraw();const b=ncm.querySelector(`[data-nci="${CSS.escape(k)}"]`);if(b)b.focus({preventScroll:true,focusVisible:false});return}
 if(T.closest("[data-ncn]"))return ncOut(r,()=>{NCI.add(x.id);ncKeep();ncUp()});if(T.closest("[data-ncy]"))ncOut(r,()=>ncYes([x]))});
ncm.addEventListener("input",e=>{if(e.target.matches("[data-ncname]")){const r=e.target.closest("[data-nc]"),f=NCF.get(r.dataset.nc);f.name=e.target.value;r.querySelector(".ncn b").textContent=f.name}});
/* 重畫完再算，連續重畫只算一次 */
let ncT=0;render=(base=>function(){const r=base.apply(this,arguments);clearTimeout(ncT);ncT=setTimeout(ncUp,30);return r})(render);
/* ---------- 離線使用：sw.js 留一份網頁；直接打開電腦上的檔案時不會用到 ---------- */
if("serviceWorker"in navigator&&location.protocol==="https:")addEventListener("load",()=>{navigator.serviceWorker.register("sw.js").then(()=>navigator.serviceWorker.ready).then(r=>setTimeout(()=>{const l=performance.getEntriesByType("resource").map(x=>x.name).filter(u=>/^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(u));if(r.active&&l.length)r.active.postMessage({fonts:l})},3000)).catch(()=>{})});
/* 狀態列的顏色跟著顯示模式 */
{const m=document.createElement("meta");m.name="theme-color";document.head.appendChild(m);const f=()=>{m.content=getComputedStyle(document.body).backgroundColor};f();new MutationObserver(f).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});matchMedia("(prefers-color-scheme:dark)").addEventListener("change",f)}
/* iPhone 主畫面的 App 沒有下載功能，匯出的檔案改用分享選單儲存 */
dlBlob=(base=>async function(name,blob){if(navigator.standalone===true&&navigator.canShare){const f=new File([blob],name,{type:blob.type||"application/octet-stream"});if(navigator.canShare({files:[f]}))try{await navigator.share({files:[f]});return true}catch(e){if(e&&e.name==="AbortError")return false}}return base(name,blob)})(dlBlob);
/* 摘要 → 關聯圖。圖放在 shadow root 裡，樣式和網頁互不影響；只讀資料，不寫入 */
/* 作品關聯圖。relGraph(容器, {items, schema}, {cover:作品=>圖片網址或 Promise, open:作品編號=>{}})。只讀資料，不寫入。 */
function relGraph(root,data,opt={}){
const KC={動畫:["#FF3B30","#FF453A"],影集:["#28A745","#30D158"],電影:["#E0A800","#FFD60A"],紀錄片:["#007AFF","#0A84FF"],其他:["#8E8E93","#98989D"],work:["#48484A","#E5E5EA"],person:["#8E8E93","#8E8E93"],platform:["#C7C7CC","#48484A"]},KN=["動畫","影集","電影","紀錄片","其他"],KX={其他:0,動畫:1,影集:2,電影:3,紀錄片:4},TN={work:"系列",person:"人物",stu:"製作單位",platform:"平台"};
const mq=matchMedia("(prefers-color-scheme:dark)"),dk=()=>opt.dark?opt.dark():mq.matches,TH=()=>dk()?{bg:"#000000",line:"#3A3A3C",on:"#AEAEB2",tx:"#F5F5F7",tx2:"#AEAEB2"}:{bg:"#F5F5F7",line:"#D1D1D6",on:"#636366",tx:"#1D1D1F",tx2:"#6E6E73"};let T=TH();const col=n=>KC[n.ck][+dk()];
/* 圖示和主網頁同一套 */
const GP={work:'<rect x="3" y="9.6" width="18" height="10.8" rx="2.8"/><path d="M5.2 6.5h13.6M7.6 3.5h8.8"/>',person:'<circle cx="12" cy="7.8" r="4"/><path d="M4.4 19.2c.5-3.6 3.7-5.4 7.6-5.4s7.1 1.8 7.6 5.4c.1.7-.4 1.2-1.1 1.2h-13c-.7 0-1.2-.5-1.1-1.2z"/>',stu:'<path d="M2.8 21.2C3.86 19.43 2.73 16.04 5.13 13.63C6.55 12.22 7.96 13.07 9.09 11.94L12.06 14.91C10.93 16.04 11.78 17.45 10.37 18.87C7.96 21.27 4.57 20.14 2.8 21.2zM9.09 11.94C11.64 8.83 15.88 6 18.85 3.59C19.98 2.6 21.4 4.02 20.41 5.15C18 8.12 15.17 12.36 12.06 14.91"/>',platform:'<rect x="3" y="4.6" width="18" height="12.4" rx="2.6"/><path d="M8.4 20.4h7.2"/>'};
const I={...GP,search:'<circle cx="10.4" cy="10.4" r="6.4"/><path d="M15.2 15.2 20.5 20.5"/>',set:'<path d="M4 7h9M19 7h1M4 17h1M11 17h9"/><circle cx="16" cy="7" r="2.6"/><circle cx="8" cy="17" r="2.6"/>',play:'<path class="fl" d="M8 5.2v13.6a.8.8 0 0 0 1.2.7l10.6-6.8a.8.8 0 0 0 0-1.400L9.200 4.500A.8.8 0 0 0 8 5.200z"/>',stop:'<rect class="fl" x="6.500" y="6.500" width="11" height="11" rx="2.400"/>',fit:'<path d="M4 9V6.200A2.200 2.200 0 0 1 6.200 4H9M15 4h2.800A2.200 2.200 0 0 1 20 6.200V9M20 15v2.800a2.200 2.200 0 0 1-2.200 2.200H15M9 20H6.200A2.200 2.200 0 0 1 4 17.800V15"/>',plus:'<path d="M12 4.500v15M4.500 12h15"/>',minus:'<path d="M5 12h14"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',lone:'<circle cx="12" cy="12" r="3.200"/><path d="M12 3.500v.01M20.500 12v.01M12 20.500v.01M3.500 12v.01" stroke-width="2.600"/>',file:'<path d="M3.500 8.500V7A2.500 2.500 0 0 1 6 4.500h3.200l2 2.300H18A2.500 2.500 0 0 1 20.500 9.300V17a2.500 2.500 0 0 1-2.500 2.500H6A2.500 2.500 0 0 1 3.500 17z"/><path d="M3.500 10.500h17"/>',star:'<path d="M12 3.600l2.500 5.200 5.700.8-4.100 4 1 5.700-5.100-2.700-5.100 2.700 1-5.700-4.100-4 5.700-.8z"/>'};
const ic=n=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`,esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const btn=(a,n,l,g="")=>`<button class="smb ${g}" data-${a} title="${l}" aria-label="${l}">${ic(n)}</button>`;
root.classList.add("sm");if(opt.input)root.classList.add("emb");const PD=opt.pad||(()=>[0,0]);
root.innerHTML=`<canvas tabindex="0" role="img" aria-label="作品關聯圖"></canvas><div class="smt"><div class="smh"><div><h1>關聯圖</h1><p aria-live="polite"></p></div>${opt.input?"":`<div class="smq"><label class="smg">${ic("search")}<input type="search" placeholder="搜尋" aria-label="搜尋作品、系列或人物" autocomplete="off"></label><div class="smr smg b" hidden></div></div>`}${opt.load?`<label class="smb smg" title="匯入" aria-label="匯入匯出檔" style="cursor:pointer">${ic("file")}<input type="file" accept=".json,application/json"></label>`:""}${btn("set","set","顯示方式","smg")}</div><div><div class="sms" role="group" aria-label="類別"></div></div></div>${opt.input?`<div class="smr smg b" hidden></div>`:""}<p class="sme" hidden>尚無作品</p><div class="smp smg b" role="dialog" aria-label="顯示方式" hidden></div><div class="smd smg b" role="region" aria-label="詳細資料" hidden></div><div class="smz">${btn("play","play","依時間播放","smg")}${btn("in","plus","放大","smg zm")}${btn("out","minus","縮小","smg zm")}${btn("fit","fit","顯示全部","smg")}</div><div class="smk smg"></div>`;
const $=s=>root.querySelector(s),cv=$("canvas"),g=cv.getContext("2d"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const gk=n=>n.g||n.t,O={work:true,person:true,stu:true,platform:false,lone:true,kind:"",size:1,line:1,label:1,pull:1,push:1,len:1};
let N=[],L=[],A=[],E=[],W=0,H=0,R=1,cam={x:0,y:0,k:1},to=null,alpha=0,hov=null,sel=null,adj=new Map(),tm=null,raf=0,last=0,dead=false,q="";
const O0={...O},old=new Map();
/* ---- 系列的封面、人物的頭像：先裁好幾種大小，畫的時候直接貼上 ---- */
const PX=new Map(),pic=n=>{if(n.t!=="work"&&n.t!=="person"||!opt.hub)return null;const u=opt.hub(n.name,n.t),s=n.t==="person"&&!!opt.stu&&opt.stu(n.name);if(!u)return null;let p=PX.get(n.id);if(p&&p.u===u&&p.s===s)return p.bad?null:p;p={u,t:p&&p.t||null,a:p&&p.t?p.a:0,w:n.t==="work",s};PX.set(n.id,p);const im=new Image;im.onload=async()=>{p.lg=(p.w||p.s)&&opt.logo&&await opt.logo(im,u,p.s)||"";if(PX.get(n.id)!==p)return;p.t=cutPic(im,p.w,p.lg,p.s);if(calm)p.a=1;kick()};im.onerror=()=>{if(PX.get(n.id)!==p)return;p.bad=1;p.t=null;for(const x of N)if(x.id===n.id)x.pic=null;view(.1)};im.src=u;return p};
function cutPic(im,w,lg,sq){/* 標誌：放在底色卡片中間，不裁切 */if(lg){const c=document.createElement("canvas"),x=c.getContext("2d"),iw=im.width||300,ih=im.height||150,ch=sq?512:768,k=Math.min((sq?420:448)/iw,(sq?420:640)/ih);c.width=512;c.height=ch;x.fillStyle=/\blt\b/.test(lg)?"#2C2C2E":"#fff";x.fillRect(0,0,512,ch);x.drawImage(im,(512-iw*k)/2,(ch-ih*k)/2,iw*k,ih*k);im=c}const out=[],as=w?2/3:1;let sw=im.width,sh=im.height;if(sw/sh>as)sw=sh*as;else sh=sw/as;let src=im,x0=(im.width-sw)/2,y0=(im.height-sh)*(w||sq?.5:.22);
 for(const h of[384,192,96,48]){const c=document.createElement("canvas"),x=c.getContext("2d");c.height=h;c.width=Math.round(h*as);x.imageSmoothingQuality="high";x.beginPath();if(w)x.roundRect(0,0,c.width,h,h*.075);else if(sq)x.roundRect(0,0,h,h,h*.22);else x.arc(h/2,h/2,h/2,0,7);x.clip();x.drawImage(src,x0,y0,sw,sh,0,0,c.width,h);out.push(c);src=c;x0=y0=0;sw=c.width;sh=h}return out}
/* 製作單位：圓角正方形，邊長的 22%，大小看起來和圓形一樣 */
const sqr=(n,r,o=0)=>{const h=r*.9+o;g.beginPath();g.roundRect(n.X-h,n.Y-h,h*2,h*2,h*.44)},HH=n=>n.K*(n.g==="stu"?.9:n.pic&&n.pic.w?1.22:1),shp=(n,r,o=0)=>{if(n.g==="stu")return sqr(n,r,o);g.beginPath();if(n.pic.w){const h=r*1.22+o,w=r*.8133+o;g.roundRect(n.X-w,n.Y-h,w*2,h*2,h*.15)}else g.arc(n.X,n.Y,r+o,0,7)};
/* ---- 資料變成圓點和連線 ---- */
const yr=s=>{const m=String(s||"").match(/(\d{4})(?:[-\/](\d{1,2}))?/);return m?+m[1]+(m[2]?(+m[2]-1)/12:.5):null};
function build(soft,heat=1){const kept=[];N=[];L=[];const hub=new Map(),ty=new Map(((data.schema&&data.schema.series&&data.schema.series.o)||[]).map(o=>[o[0],o[1]||"work"]));
 const H1=(t,n)=>{const id=t+":"+n;if(!hub.has(id)){hub.set(id,{id,t,name:n,deg:0,ck:t});}return hub.get(id)};
 for(const i of data.items||[]){const n={id:"i:"+i.id,t:"item",it:i,name:i.title||"未命名",deg:0,kind:KN.includes(i.kind)?i.kind:"其他",ck:KN.includes(i.kind)?i.kind:"其他",st:i.status,tm:yr(i.end)??yr(i.start)};N.push(n);
  for(const s of i.series||[])L.push([n,H1(ty.get(s)==="person"?"person":"work",s)]);for(const p of i.platforms||[])L.push([n,H1("platform",p)])}
 N.push(...hub.values());for(const n of hub.values()){n.pic=pic(n);if(n.t==="person"&&opt.stu&&opt.stu(n.name))n.g="stu"}for(const[a,b]of L){a.deg++;b.deg++}
 N.forEach((n,i)=>{const o=old.get(n.id),r=26*Math.sqrt(i+.5),th=i*2.39996;n.x=o?o.x:r*Math.cos(th);n.y=o?o.y:r*Math.sin(th);n.vx=n.vy=0;n.l=o?o.l:1;n.a=o?o.a:0;n.ph=i*1.7%6.28;if(soft&&o){n.had=1;kept.push(n)}old.set(n.id,n)});
 /* 有連結的從中間開始，沒有連結的從外圈開始 */
 for(const n of N)if(!n.had){const f=n.deg&&!(n.t==="item"&&!(n.it.series||[]).length)?.6:1.9;n.x*=f;n.y*=f}if(soft)A=kept;
 /* 作品先放在所屬系列旁邊，排開時比較快 */
 for(const[a,b]of L)if(b.t!=="platform"&&!a.put&&!a.had){a.put=1;a.x=b.x+(a.x-b.x)*.08;a.y=b.y+(a.y-b.y)*.08}
 const ks=KN.filter(k=>N.some(n=>n.kind===k));if(!ks.includes(O.kind))O.kind="";$(".sms").innerHTML=[["","全部"],...ks.map(k=>[k,k])].map(([k,l])=>`<button class="${k?"k"+KX[k]:"all"}" data-kind="${k}" aria-pressed="${O.kind===k}">${l}</button>`).join("");view(heat)}
function vis(n){if(n.t==="item"){if(O.kind&&n.kind!==O.kind)return false;if(tm&&!(n.tm!=null&&n.tm<=tm.t))return false;return O.lone||n.lk>0}return O[gk(n)]&&n.lk>0}
function view(heat){for(const n of N)n.lk=0;const okI=n=>(!O.kind||n.kind===O.kind)&&(!tm||(n.tm!=null&&n.tm<=tm.t));
 for(const[a,b]of L)if(O[gk(b)]&&okI(a)){a.lk++;b.lk++}
 const was=new Set(A);A=N.filter(vis);const S=new Set(A);E=L.filter(([a,b])=>S.has(a)&&S.has(b));adj=new Map(A.map(n=>[n,new Set()]));for(const[a,b]of E){adj.get(a).add(b);adj.get(b).add(a)}
 for(const n of A){if(!was.has(n)){n.a=calm?1:0;if(tm){const h=[...adj.get(n)].find(x=>was.has(x));if(h){n.x=h.x+(Math.sin(n.ph)*14);n.y=h.y+Math.cos(n.ph)*14}}}n.r=(n.t==="item"?3.6+Math.sqrt(n.lk)*.5:n.pic?17+Math.sqrt(n.lk)*2.6:6+Math.sqrt(n.lk)*1.7)*O.size}
 if(sel&&!S.has(sel))pick(null);if(hov&&!S.has(hov))hov=null;alpha=Math.max(alpha,heat);
 const c=A.filter(n=>n.t==="item").length;$(".smh p").textContent=`${c} 部作品`;$(".sme").hidden=!!(data.items||[]).length;kick()}
/* ---- 力：互斥、連線拉力、向心、碰撞 ---- */
/* 四元樹：遠處的一群點當成一個來算，作品上千部也順 */
const wt=n=>n.t==="item"?.55:n.pic?2.6:1.5;
function tree(){const[a,b,c,d]=boxOf(A),z=Math.max(c-a,d-b)+1,rt={x:a,y:b,z,m:0,cx:0,cy:0,k:null,p:null};
 const add=(t,n,q)=>{for(let dep=0;;dep++){const m=q;t.cx=(t.cx*t.m+n.x*m)/(t.m+m);t.cy=(t.cy*t.m+n.y*m)/(t.m+m);t.m+=m;if(!t.k&&!t.p){t.p=[n];return}if(!t.k){if(dep>18||t.p.length<4){t.p.push(n);return}const old=t.p;t.p=null;t.k=[];for(const o of old)put(t,o,wt(o))}t=kid(t,n)}},
 kid=(t,n)=>{const h=t.z/2,i=(n.x>=t.x+h?1:0)+(n.y>=t.y+h?2:0);return t.k[i]||(t.k[i]={x:t.x+(i&1?h:0),y:t.y+(i&2?h:0),z:h,m:0,cx:0,cy:0,k:null,p:null})},put=(t,n,q)=>add(kid(t,n),n,q);
 for(const n of A)add(rt,n,wt(n));return rt}
function step(){const rep=150*O.push,al=alpha,st=[];if(!A.length){alpha=0;return}const rt=tree();for(const a of A){st.length=0;st.push(rt);while(st.length){const t=st.pop();let dx=a.x-t.cx,dy=a.y-t.cy,d=dx*dx+dy*dy;
   if(t.k&&t.z*t.z<d*.8){if(d<360000){const w=rep*al*t.m/d;a.vx+=dx*w;a.vy+=dy*w}continue}if(t.k){for(const c of t.k)if(c)st.push(c);continue}
   for(const b of t.p){if(b===a)continue;dx=a.x-b.x;dy=a.y-b.y;d=dx*dx+dy*dy;if(d>360000)continue;if(d<1){dx=Math.cos(a.ph*7+a.x);dy=Math.sin(a.ph*7+a.x);d=1}const w=rep*al*wt(b)/Math.max(d,60);a.vx+=dx*w;a.vy+=dy*w;const m=a.r+b.r+5;if(d<m*m){const s=Math.sqrt(d),o=(m-s)/s*.25;a.vx+=dx*o;a.vy+=dy*o}}}}
 /* 有圖的圓點比較大，彼此多留一點距離，也不讓作品的點躲在圖後面 */
 const PN=A.filter(n=>n.pic);for(let i=0;i<PN.length;i++){const a=PN[i];for(let j=i+1;j<PN.length;j++){const b=PN[j];let dx=a.x-b.x,dy=a.y-b.y;const m=(a.r+b.r)*1.45+14;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const d=Math.hypot(dx,dy)||1;if(d<m){const o=(m-d)/d*.16*Math.min(1,al*4);a.vx+=dx*o;a.vy+=dy*o;b.vx-=dx*o;b.vy-=dy*o}}
  for(const b of A){if(b.pic)continue;const dx=b.x-a.x,dy=b.y-a.y,m=a.r*1.5+b.r+6;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const d=Math.hypot(dx,dy)||1;if(d<m){const o=(m-d)/d*.22*Math.min(1,al*4);b.vx+=dx*o;b.vy+=dy*o}}}
 for(const[a,b]of E){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,want=(b.t==="platform"?120:46+Math.sqrt(b.lk)*7)*O.len+(b.pic?b.r*1.1:0),s=(d-want)/d*al*(1/Math.max(1,Math.min(a.lk,b.lk)))*.9,f=a.lk/(a.lk+b.lk);a.vx+=dx*s*(1-f);a.vy+=dy*s*(1-f);b.vx-=dx*s*f;b.vy-=dy*s*f}
 const G=.045*O.pull*al,asp=W?Math.max(.7,Math.min(1.7,W/H)):1.4;for(const p of A){const q=p.lk?G*1.3:G*.8;p.vx-=p.x*q;p.vy-=p.y*q*asp;if(p.fx!=null){p.x=p.fx;p.y=p.fy;p.vx=p.vy=0}else{p.vx*=.6;p.vy*=.6;p.x+=p.vx;p.y+=p.vy}}
 alpha+=((drag&&drag.n?.25:0)-alpha)*.022;if(alpha<.004)alpha=0}
/* ---- 畫面 ---- */
function size(){const b=root.getBoundingClientRect();if(!b.width)return;const f=!W;W=b.width;H=b.height;R=Math.min(devicePixelRatio||1,2);cv.width=W*R;cv.height=H*R;if(f)fit(0);else if(auto)aim();kick()}
const GL=Object.fromEntries(Object.entries({work:"M5.800 9.600h12.400a2.800 2.800 0 0 1 2.800 2.800v5.200a2.800 2.800 0 0 1-2.800 2.800H5.800A2.800 2.800 0 0 1 3 17.600v-5.200A2.800 2.800 0 0 1 5.800 9.600zM5.200 6.500h13.600M7.600 3.500h8.800",person:"M16 7.800a4 4 0 1 1-8 0a4 4 0 1 1 8 0zM4.400 19.200c.5-3.600 3.700-5.400 7.600-5.400s7.100 1.800 7.600 5.400c.1.7-.4 1.200-1.100 1.200h-13c-.7 0-1.200-.5-1.100-1.200z",stu:"M2.8 21.2C3.86 19.43 2.73 16.04 5.13 13.63C6.55 12.22 7.96 13.07 9.09 11.94L12.06 14.91C10.93 16.04 11.78 17.45 10.37 18.87C7.96 21.27 4.57 20.14 2.8 21.2zM9.09 11.94C11.64 8.83 15.88 6 18.85 3.59C19.98 2.6 21.4 4.02 20.41 5.15C18 8.12 15.17 12.36 12.06 14.91",platform:"M5.600 4.600h12.800a2.600 2.600 0 0 1 2.600 2.600v7.200a2.600 2.600 0 0 1-2.600 2.600H5.600A2.600 2.600 0 0 1 3 14.400V7.200A2.600 2.600 0 0 1 5.600 4.600zM8.400 20.400h7.200"}).map(([k,d])=>[k,new Path2D(d)]));
const cut=t=>t.length>22?t.slice(0,21)+"…":t;
function draw(){g.setTransform(R,0,0,R,0,0);g.globalAlpha=1;g.fillStyle=T.bg;g.fillRect(0,0,W,H);
 const k=cam.k,ox=W/2-cam.x*k,oy=H/2-cam.y*k,F=hov||sel,near=F&&adj.get(F);
 for(const n of A){const want=!F||n===F||near.has(n)?1:.16;n.l+=(want-n.l)*(calm?1:.18);n.a+=(1-n.a)*.09;n.z=(n.z||1)+((n===sel?(n.pic?1.2:1.45):n===hov?1.18:1)-(n.z||1))*(calm?1:.2);n.X=ox+n.x*k;n.Y=oy+n.y*k;n.K=n.r*Math.pow(k,.72)*n.z}
 g.lineWidth=Math.max(.7,1.05*Math.pow(k,.5))*O.line;for(const[a,b]of E){if(Math.max(a.X,b.X)<0||Math.min(a.X,b.X)>W||Math.max(a.Y,b.Y)<0||Math.min(a.Y,b.Y)>H)continue;const on=F&&(a===F||b===F);g.strokeStyle=on?T.on:T.line;g.globalAlpha=(on?1:.75*Math.min(a.l,b.l))*Math.min(a.a,b.a);g.beginPath();g.moveTo(a.X,a.Y);g.lineTo(b.X,b.Y);g.stroke()}
 for(const n of A){if(n.X<-30||n.X>W+30||n.Y<-30||n.Y>H+30)continue;const r=n.K*(.4+.6*n.a);if(n.pic){const p=n.pic;g.globalAlpha=n.a;g.fillStyle=T.bg;shp(n,r,1.5);g.fill();if(p.t&&p.a<1)p.a=Math.min(1,p.a+.08);g.globalAlpha=n.a*Math.max(.22,n.l);if(p.a<1){g.fillStyle=T.line;shp(n,r);g.fill()}if(p.t){const h=r*(p.w?2.44:p.s?1.8:2),t=p.t.reduce((a,c)=>c.height>=h*R*.9?c:a,p.t[0]),w=h*t.width/t.height;g.globalAlpha*=p.a;g.imageSmoothingQuality="high";g.drawImage(t,n.X-w/2,n.Y-h/2,w,h);if(p.s){g.lineWidth=.75;g.strokeStyle=T.line;shp(n,r);g.stroke()}}if(n===F){g.globalAlpha=n.a;g.lineWidth=2;g.strokeStyle=T.on;shp(n,r,3);g.stroke()}continue}g.globalAlpha=n.l*n.a;g.fillStyle=col(n);if(n.g==="stu")sqr(n,r);else{g.beginPath();g.arc(n.X,n.Y,r,0,7)}g.fill();if(GP[n.t]&&r>9){const z=r*1.12/24;g.save();g.globalAlpha*=Math.min(1,(r-9)/2);g.translate(n.X-12*z,n.Y-12*z);g.scale(z,z);g.lineWidth=2;g.lineCap=g.lineJoin="round";g.strokeStyle=n.t==="work"&&dk()?"#1C1C1E":n.t==="platform"&&!dk()?"#1C1C1E":"#fff";g.stroke(GL[n.g||n.t]);g.restore()}}
 /* 名稱：重要的先寫，會疊在一起的就不寫 */
 const box=[],ls=[...A].sort((a,b)=>(b===F)-(a===F)||(near?near.has(b)-near.has(a):0)||(b.t!=="item")-(a.t!=="item")||b.lk-a.lk);g.textAlign="center";g.textBaseline="top";for(const n of A)if(n.pic&&(!F||n.l>.5)){const h=HH(n)-2,w=n.K*(n.pic.w?.81:1)-2;box.push([n.X-w,n.Y-h,n.X+w,n.Y+h])}
 for(const n of ls){if(n.X<-80||n.X>W+80||n.Y<-30||n.Y>H+20)continue;const nb=F&&(n===F||near.has(n)),h=n.t!=="item";let al=nb?1:h?Math.min(1,(k*O.label*(1+Math.min(n.lk,12)/9)-.42)/.15):Math.min(1,(k*O.label-1.15)/.4);if(al<=0.02)continue;al*=n.l*n.a;if(al<.05)continue;
  const fs=n===F?15:h?13:12;g.font=`${h||n===F?600:400} ${fs}px -apple-system,"SF Pro Text","PingFang TC",Inter,"Noto Sans TC","Noto Sans CJK TC",sans-serif`;const s=cut(n.name),w=g.measureText(s).width/2+1,x=n.X,rr=HH(n);let y=n.Y+rr+6;
  const hit=()=>box.some(b=>x-w<b[2]&&x+w>b[0]&&y<b[3]&&y+fs+4>b[1]);if(n!==F&&hit()){y=n.Y-rr-fs-8;if(hit())continue}box.push([x-w,y,x+w,y+fs+4]);g.globalAlpha=al;g.lineWidth=3.5;g.lineJoin="round";g.strokeStyle=T.bg;g.strokeText(s,x,y);g.fillStyle=h||n===F?T.tx:T.tx2;g.fillText(s,x,y)}
 g.globalAlpha=1}
const busy=()=>{const F=hov||sel,s=F&&adj.get(F);return A.some(n=>n.a<.98||n.pic&&n.pic.t&&n.pic.a<1||Math.abs(n.l-(!F||n===F||s&&s.has(n)?1:.16))>.02||Math.abs(n.z-(n===sel?(n.pic?1.2:1.45):n===hov?1.18:1))>.01)};
function frame(ts){raf=0;if(dead||off){last=0;return}const live=alpha>0||to||zm||drag||tm||busy();
 const raw=last?ts-last:16,dt=Math.min(60,raw);last=ts;if(tm)tick(Math.min(400,raw));if(alpha>0)step();if(auto&&alpha>0&&!drag)aim();
 if(to)zm=null;if(zm){/* 游標底下的點一直固定在原位 */const s=calm?1:1-Math.pow(.8,dt/16);let k=cam.k*Math.pow(zm.k/cam.k,s);if(Math.abs(zm.k/k-1)<.001)k=zm.k;cam={k,x:zm.wx-(zm.x-W/2)/k,y:zm.wy-(zm.y-H/2)/k};if(k===zm.k)zm=null}
 if(to){const s=calm?1:1-Math.pow(.86,dt/16);cam.x+=(to.x-cam.x)*s;cam.y+=(to.y-cam.y)*s;cam.k*=Math.pow(to.k/cam.k,s);if(Math.abs(to.k/cam.k-1)<.002&&Math.hypot(to.x-cam.x,to.y-cam.y)*cam.k<.4){cam={...to};to=null}}
 draw();if(live)raf=requestAnimationFrame(frame);else last=0}
let off=false;const kick=()=>{if(!raf&&!dead&&!off&&!document.hidden)raf=requestAnimationFrame(frame)};
/* ---- 視角 ---- */
let auto=true;function boxOf(l){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const n of l){a=Math.min(a,n.x);b=Math.min(b,n.y);c=Math.max(c,n.x);d=Math.max(d,n.y)}return[a,b,c,d]}
function aim(l=A,max=1.6){if(!l.length||!W)return;const[a,b,c,d]=boxOf(l),s=W<=600,open=!$(".smd").hidden,I0=s?[34,146,34,open?H*.46+24:40]:[open?400:56,132,84,48];I0[1]=opt.input&&H<500?70:I0[1]+PD()[0];I0[3]+=PD()[1];const iw=Math.max(120,W-I0[0]-I0[2]),ih=Math.max(120,H-I0[1]-I0[3]),k=Math.max(.08,Math.min(max,iw/Math.max(60,c-a),ih/Math.max(60,d-b)));to={x:(a+c)/2-(I0[0]-I0[2])/2/k,y:(b+d)/2-(I0[1]-I0[3])/2/k,k}}
function fit(an=1){auto=true;aim();if(!an&&to){cam={...to};to=null}kick()}
let zm=null;function zoom(f,x=W/2,y=H/2,an){auto=false;const k=Math.min(6,Math.max(.08,(an&&zm?zm.k:cam.k)*f)),wx=cam.x+(x-W/2)/cam.k,wy=cam.y+(y-H/2)/cam.k;to=null;if(an)zm={k,x,y,wx,wy};else{zm=null;cam={k,x:wx-(x-W/2)/k,y:wy-(y-H/2)/k}}kick()}
/* ---- 滑鼠、觸控 ---- */
let drag=null;const pts=new Map(),at=(x,y,m)=>{let b=null,bd=1e9;for(const n of A){const d=Math.hypot(n.X-x,n.Y-y);if(d<Math.max(n.K+5,m)&&d<bd){bd=d;b=n}}return b},xy=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
cv.addEventListener("pointerdown",e=>{const[x,y]=xy(e);zm=null;try{cv.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,[x,y]);cv.focus({preventScroll:true});shut();if(pts.size===2){if(drag&&drag.n)drag.n.fx=null;const[a,b]=[...pts.values()];drag={pinch:Math.hypot(a[0]-b[0],a[1]-b[1]),cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2,mv:9};return}
 drag={x,y,sx:x,sy:y,n:at(x,y,e.pointerType==="touch"?20:9),mv:0};to=null;kick()});
cv.addEventListener("pointermove",e=>{const[x,y]=xy(e);if(!drag){if(e.pointerType!=="touch"){const n=at(x,y,9);if(n!==hov){hov=n;cv.classList.toggle("pt",!!n);kick()}}return}
 if(!pts.has(e.pointerId))return;pts.set(e.pointerId,[x,y]);if(drag.pinch){if(pts.size<2)return;const[a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;cam.x-=(cx-drag.cx)/cam.k;cam.y-=(cy-drag.cy)/cam.k;zoom(d/drag.pinch,cx,cy);drag.pinch=d;drag.cx=cx;drag.cy=cy;return}
 drag.mv=Math.max(drag.mv,Math.hypot(x-drag.sx,y-drag.sy));if(drag.mv<4)return;auto=false;cv.classList.add("gr");if(drag.n){const n=drag.n;hov=n;n.fx=cam.x+(x-W/2)/cam.k;n.fy=cam.y+(y-H/2)/cam.k;n.x=n.fx;n.y=n.fy;alpha=Math.max(alpha,.2)}else{cam.x-=(x-drag.x)/cam.k;cam.y-=(y-drag.y)/cam.k}drag.x=x;drag.y=y;kick()});
const up=e=>{pts.delete(e.pointerId);if(!drag)return;const d=drag;if(d.pinch){if(!pts.size)drag=null;return}drag=null;cv.classList.remove("gr");if(d.n){d.n.fx=d.n.fy=null}if(e.type==="pointerup"&&d.mv<4)pick(d.n===sel?null:d.n,W<=600);if(e.pointerType==="touch")hov=null;kick()};
cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);cv.addEventListener("pointerleave",()=>{if(!drag&&hov){hov=null;kick()}});
/* 滾輪和觸控板只縮放，不捲動；資訊卡這類自己有內容可以捲的除外 */
root.addEventListener("wheel",e=>{if(!e.ctrlKey&&e.target.closest(".smd,.smp,.smr,.sms"))return;e.preventDefault();if(e.target!==cv||drag)return;const[x,y]=xy(e),d=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?H:1);if(d)zoom(Math.exp(-Math.max(-120,Math.min(120,d))*(e.ctrlKey?.012:.0022)),x,y,1)},{passive:false});
/* Mac Safari 的觸控板開合 */
let gs=1;for(const t of["gesturestart","gesturechange","gestureend"])root.addEventListener(t,e=>{e.preventDefault();if(pts.size||t==="gestureend")return;if(t==="gesturestart"){gs=e.scale||1;return}const[x,y]=xy(e);zoom(e.scale/gs,x,y,1);gs=e.scale},{passive:false});
cv.addEventListener("dblclick",e=>{const[x,y]=xy(e);if(!at(x,y,9))zoom(1.8,x,y,1)});
cv.addEventListener("keydown",e=>{const m={ArrowLeft:[-60,0],ArrowRight:[60,0],ArrowUp:[0,-60],ArrowDown:[0,60]}[e.key];if(m){e.preventDefault();auto=false;const c=to||{...cam};to={k:c.k,x:c.x+m[0]/c.k,y:c.y+m[1]/c.k};kick()}else if(e.key==="+"||e.key==="=")zoom(1.35,W/2,H/2,1);else if(e.key==="-")zoom(1/1.35,W/2,H/2,1);else if(e.key==="0")fit()});
/* ---- 詳細資料 ---- */
const mk=n=>`<svg class="mk k${KX[n.kind]}" viewBox="0 0 20 20" aria-hidden="true">${SM[n.st]||SM.未開始}</svg>`,yr4=n=>String(n.it.release||"").slice(0,4),bdg=n=>n.pic?`<span class="bdg im${n.pic.w?" po":n.pic.s?" sq":""}${n.pic.lg?" lo"+(/\blt\b/.test(n.pic.lg)?" ld":""):""}"><img src="${esc(n.pic.u)}" alt=""></span>`:`<span class="bdg${n.g==="stu"?" sq":""}">${n.t==="item"?mk(n):ic(n.g||n.t)}</span>`;
const row=n=>`<button class="smi" data-go="${esc(n.id)}">${bdg(n)}<span class="smx"><b>${esc(n.name)}</b><small>${n.t==="item"?esc([n.kind,yr4(n)].filter(Boolean).join(" · ")):`${TN[gk(n)]} · ${n.lk} 部`}</small></span></button>`;
const pst=(n,b)=>`<span class="pst k${KX[n.kind]}" data-cv="${esc(n.id)}"><span>${esc(b?n.it.orig||n.name:n.name)}</span></span>`,shelf=(t,l)=>l.length?`<h3 class="sgh">${t}</h3><div class="shf">${l.map(n=>`<button data-go="${esc(n.id)}" title="${esc(n.name)}">${pst(n)}<small>${mk(n)}${esc(yr4(n))}</small><b>${esc(n.name)}</b></button>`).join("")}</div>`:"";
const byY=(a,b)=>String(a.it.release||"9").localeCompare(String(b.it.release||"9"));
function pick(n,go){const was=sel;sel=n;const d=$(".smd");root.classList.toggle("det",!!n);if(!n){d.hidden=true;d.classList.remove("lg");kick();return}const nb=[...adj.get(n)],i=n.it,cl=btn("cls","close","關閉","cl");
 if(n.t==="item"){const by=nb.filter(x=>x.t!=="platform").map(h=>[h,[...adj.get(h)].filter(x=>x!==n).sort(byY)]);
  d.innerHTML=`<div class="gbr"></div><div class="hd">${pst(n,1)}<div class="hdx"><h2>${esc(n.name)}</h2><p>${esc([n.kind,yr4(n)].filter(Boolean).join(" · "))}</p><p>${mk(n)}${esc(n.st||"")}</p>${i.rating?`<p>${ic("star")}${(+i.rating).toFixed(1)}</p>`:""}</div>${cl}</div>${opt.open?'<button class="big" data-open>打開作品</button>':""}${nb.length?`<h3 class="sgh">連結</h3><div class="crd">${nb.map(h=>`<button class="row" data-go="${esc(h.id)}">${bdg(h)}<span>${esc(h.name)}</span><small>${h.lk}</small></button>`).join("")}</div>`:""}${by.map(([h,l])=>shelf(esc(h.name),l)).join("")}`}
 else{const l=nb.sort(byY);d.innerHTML=`<div class="gbr"></div><div class="hd">${bdg(n)}<div class="hdx"><h2>${esc(n.name)}</h2><p>${opt.tag&&n.t==="person"?opt.tag(n.name):TN[n.t]} · ${n.lk} 部作品</p></div>${cl}</div>${opt.go&&n.t!=="platform"?`<button class="big" data-hub>打開${n.t==="person"?"關聯":TN[n.t]}</button>`:""}${KN.map(k=>shelf(k,l.filter(x=>x.kind===k))).join("")}`}
 if(opt.cover)for(const e of d.querySelectorAll("[data-cv]")){const w=byId(e.dataset.cv);w&&Promise.resolve(opt.cover(w.it)).then(u=>{if(!u||!e.isConnected)return;const im=new Image;im.alt="";im.src=u;e.append(im)},()=>{})}
 if(!was){d.hidden=true;void d.offsetWidth}d.hidden=false;d.scrollTop=0;if(go){auto=false;aim([n,...nb],2.2)}kick()}
/* 手機：往上拉變大，往下拉變小或關閉 */
let gy=null;$(".smd").addEventListener("pointerdown",e=>{const b=e.target.closest(".gbr");if(b){gy=e.clientY;b.setPointerCapture(e.pointerId)}});$(".smd").addEventListener("pointerup",e=>{if(gy==null)return;const y=e.clientY-gy,d=$(".smd");gy=null;if(y<-24)d.classList.add("lg");else if(y>24)d.classList.contains("lg")?d.classList.remove("lg"):pick(null);else d.classList.toggle("lg")});
const byId=id=>A.find(n=>n.id===id);
$(".smd").addEventListener("click",e=>{const x=e.target;if(x.closest("[data-cls]"))return pick(null);if(x.closest("[data-open]"))return opt.open(sel.it.id);if(x.closest("[data-hub]"))return opt.go(sel.name);const b=x.closest("[data-go]");if(b){const n=byId(b.dataset.go);if(n){hov=null;pick(n,1)}}});
$(".smd").addEventListener("pointerover",e=>{const b=e.target.closest("[data-go]");hov=b&&e.pointerType!=="touch"?byId(b.dataset.go)||null:null;kick()});$(".smd").addEventListener("pointerleave",()=>{hov=null;kick()});
/* ---- 搜尋 ---- */
const qi=opt.input||$(".smq input"),qr=$(".smr"),norm=s=>String(s||"").toLowerCase().replace(/\s+/g,"");let qx=0,ql=[];
function seek(){if(off)return;const v=norm(qi.value);if(!v){qr.hidden=true;ql=[];return}ql=A.filter(n=>norm(n.name).includes(v)||n.it&&norm(n.it.orig).includes(v)).sort((a,b)=>(b.t!=="item")-(a.t!=="item")||b.lk-a.lk).slice(0,40);qx=0;qr.innerHTML=ql.map(row).join("")||`<p class="smn">沒有結果</p>`;mark();qr.hidden=false}
const mark=()=>[...qr.querySelectorAll(".smi")].forEach((b,i)=>{b.classList.toggle("on",i===qx);if(i===qx)b.scrollIntoView({block:"nearest"})});
const goto=n=>{if(!n)return;qr.hidden=true;if(opt.input)qi.value="";qi.blur();hov=null;pick(n,1)};
qi.addEventListener("input",seek);qi.addEventListener("focus",seek);qi.addEventListener("keydown",e=>{if(off)return;if(opt.input&&e.key==="Escape")return shut();if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();qx=Math.max(0,Math.min(ql.length-1,qx+(e.key==="ArrowDown"?1:-1)));mark()}else if(e.key==="Enter"&&!e.isComposing)goto(ql[qx])});
qr.addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(b)goto(byId(b.dataset.go))});
/* ---- 設定 ---- */
const pn=$(".smp"),sb=$("[data-set]");function shut(){pn.hidden=true;qr.hidden=true;sb.classList.remove("go");root.classList.remove("pan");sb.setAttribute("aria-expanded","false")}
function panel(){const cnt=t=>N.filter(n=>gk(n)===t).length,tg=(k,l,c)=>`<label class="row"><span class="bdg">${ic(k)}</span><span>${l}</span>${c!=null?`<small>${c}</small>`:""}<input type="checkbox" role="switch" data-o="${k}"${O[k]?" checked":""}></label>`,sl=(k,l,a,b)=>`<label class="row sld"><span>${l}</span><input type="range" data-r="${k}" min="${a}" max="${b}" step="any" value="${O[k]}" style="--v:${(O[k]-a)/(b-a)*100}%" aria-label="${l}"></label>`;
 pn.innerHTML=`<h2>顯示方式</h2><h3 class="sgh">連結</h3><div class="crd">${["work","person","stu","platform"].map(k=>tg(k,TN[k],cnt(k))).join("")}${tg("lone","沒有連結的作品")}</div><h3 class="sgh">外觀</h3><div class="crd">${sl("label","名稱",.3,3)}${sl("size","圓點大小",.5,2)}${sl("line","連線粗細",.3,3)}</div><h3 class="sgh">排列</h3><div class="crd">${sl("pull","聚集",.2,3)}${sl("push","分散",.2,3)}${sl("len","連線長度",.4,2.5)}</div><div class="crd" style="margin-top:18px"><button class="row rst" data-rst>還原預設值</button></div>`;same()}
const same=()=>{const b=pn.querySelector("[data-rst]");if(b)b.disabled=Object.keys(O0).every(k=>k==="kind"||O[k]===O0[k])};
sb.addEventListener("click",()=>{const o=pn.hidden;shut();if(o){panel();pn.hidden=false;pn.scrollTop=0;root.classList.add("pan");sb.classList.add("go");sb.setAttribute("aria-expanded","true")}});
pn.addEventListener("input",e=>{const o=e.target.dataset.o,r=e.target.dataset.r;if(o){O[o]=e.target.checked;auto=true;view(.5)}if(r){const x=e.target;O[r]=+x.value;x.style.setProperty("--v",(x.value-x.min)/(x.max-x.min)*100+"%");view(["pull","push","len"].includes(r)?.4:0)}same()});
pn.addEventListener("click",e=>{if(!e.target.closest("[data-rst]"))return;const k=O.kind;Object.assign(O,O0,{kind:k});const y=pn.scrollTop;panel();pn.scrollTop=y;auto=true;view(.6)});
$(".sms").addEventListener("click",e=>{const b=e.target.closest("[data-kind]");if(!b)return;O.kind=b.dataset.kind;for(const x of $(".sms").children)x.setAttribute("aria-pressed",x===b);b.scrollIntoView({block:"nearest",inline:"nearest"});if(tm)stop();auto=true;view(.5);aim()});
/* ---- 依時間播放：看完或開始看的日期 ---- */
const pb=$("[data-play]"),yk=$(".smk");function stop(){tm=null;yk.classList.remove("on");pb.innerHTML=ic("play");pb.title="依時間播放";pb.setAttribute("aria-label","依時間播放");auto=true;view(.3)}
function play(){if(tm)return stop();const t=N.filter(n=>n.tm!=null).map(n=>n.tm);if(!t.length)return;pick(null);shut();const now=new Date,a=Math.min(...t),b=Math.min(Math.max(...t),now.getFullYear()+1);tm={t:a-.01,a,b,ord:t.filter(x=>x<=b).sort((x,y)=>x-y),i:0,w:0};pb.innerHTML=ic("stop");pb.title="停止";pb.setAttribute("aria-label","停止");yk.classList.add("on");auto=true;A=[];view(.6)}
/* 每部作品出現的間隔大致相同，總長約 16 秒 */
function tick(dt){tm.w+=dt*tm.ord.length/16000;if(tm.i>=tm.ord.length){if((tm.w-=0)>tm.ord.length*1.08)stop();return}let ch=false;while(tm.i<tm.ord.length&&tm.i<tm.w){tm.t=tm.ord[tm.i++];ch=true}while(tm.i<tm.ord.length&&tm.ord[tm.i]===tm.t&&tm.i<tm.w)tm.i++;if(ch){yk.textContent=Math.floor(tm.t);view(.35)}}
pb.addEventListener("click",play);$("[data-fit]").addEventListener("click",()=>fit());$("[data-in]").addEventListener("click",()=>zoom(1.5,W/2,H/2,1));$("[data-out]").addEventListener("click",()=>zoom(1/1.5,W/2,H/2,1));
const esc1=()=>{if(!qr.hidden||!pn.hidden){shut();return true}if(sel){pick(null);return true}if(tm){stop();return true}return false};
const key=e=>{if(!root.isConnected||opt.input)return;if(e.key==="Escape"){if(!qr.hidden||!pn.hidden){shut();qi.blur()}else if(sel)pick(null);else if(tm)stop();else if(opt.close)opt.close()}else if(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();qi.focus()}};
addEventListener("keydown",key);document.addEventListener("visibilitychange",kick);const thm=()=>{T=TH();kick()};mq.addEventListener("change",thm);const ro=new ResizeObserver(size);ro.observe(root);
const fi=root.querySelector("input[type=file]");if(fi)fi.addEventListener("change",()=>{if(fi.files[0])opt.load(fi.files[0]);fi.value=""});
build();for(let i=0;i<140&&alpha>0;i++)step();for(const n of A)n.a=calm?1:0;size();
return{theme:thm,esc:esc1,seek,run(on){off=!on;if(on){size();kick()}else{if(tm)stop();shut();hov=null;cancelAnimationFrame(raf);raf=last=0}},sync(d,heat){data=d;const s=sel&&sel.id;hov=null;sel=null;drag=null;build(1,heat);const n=s&&byId(s);if(n){const y=$(".smd").scrollTop;sel=n;pick(n);$(".smd").scrollTop=y}else pick(null)},set(d){data=d;sel=hov=null;if(tm)stop();$(".smd").hidden=true;auto=true;build();for(let i=0;i<140;i++)step();fit()},destroy(){dead=true;cancelAnimationFrame(raf);ro.disconnect();mq.removeEventListener("change",thm);removeEventListener("keydown",key);document.removeEventListener("visibilitychange",kick);root.innerHTML="";root.classList.remove("sm","det")},state:()=>({N,A,E,O,cam,sel,hov,alpha,tm,auto}),pick,fit}}

const RG=(()=>{let G=null,box=null,on=false,sig="",st="";
 const D1=()=>({items:D.items,schema:D.schema}),S1=()=>JSON.stringify([D.items.map(i=>[i.id,i.kind,i.series,i.platforms]),P("series").o.map(o=>[o[0],o[1],roOf(o[0]).includes("stu")])]),hub=(n,t)=>{const u=CV.get("ip:"+n);if(u||t==="person")return u||null;const m=ipOf(n),f=m.length&&(serNext(m)||m[0]);return f&&(cvOf(f)||m.map(cvOf).find(Boolean))||null},HN=()=>[...new Set(D.items.flatMap(i=>i.series||[]))],S2=()=>JSON.stringify(D.items.map(i=>[i.title,i.orig,i.status,i.rating,i.start,i.end,i.release]))+HN().map(n=>hub(n,rtype(n))).join();
 const make=()=>{box=document.createElement("section");box.id="rg";box.setAttribute("aria-label","關聯圖");$("#statsp").after(box);const r=box.attachShadow({mode:"open"});r.innerHTML=`<style>/* 和主網頁同一套：玻璃只給浮在圖上的控制項，內容用群組清單，輔色是 graphite */
.sm{--page:light-dark(#F5F5F7,#000);--ink:light-dark(#1D1D1F,#F5F5F7);--mute:light-dark(#6E6E73,#98989D);--fill:light-dark(#636366,#6E6E73);--cell:light-dark(rgba(255,255,255,.78),rgba(118,118,128,.2));--ctl:light-dark(rgba(120,120,128,.14),rgba(120,120,128,.28));--seg:light-dark(#fff,#636366);--sep:light-dark(rgba(60,60,67,.18),rgba(84,84,88,.6));--hv:light-dark(rgba(0,0,0,.05),rgba(255,255,255,.08));
 --glass:light-dark(rgba(255,255,255,.62),rgba(38,38,42,.58));--glass2:light-dark(rgba(246,246,250,.82),rgba(30,30,33,.8));--hi:light-dark(rgba(255,255,255,.95),rgba(255,255,255,.42));--lo:light-dark(rgba(255,255,255,.35),rgba(255,255,255,.08));
 --lift:0 0 0 .5px light-dark(rgba(0,0,0,.08),rgba(0,0,0,.6)),0 1px 2px light-dark(rgba(0,0,0,.05),rgba(0,0,0,.3)),0 10px 30px light-dark(rgba(0,0,0,.13),rgba(0,0,0,.5));--inner:inset 0 1px 1px var(--hi),inset 0 -1px 1px var(--lo);
 --sp:cubic-bezier(.22,1,.36,1);--spb:cubic-bezier(.3,1.4,.5,1);--sans:-apple-system,BlinkMacSystemFont,"SF Pro Text","PingFang TC",Inter,"Noto Sans TC","Noto Sans CJK TC",sans-serif;
 position:relative;width:100%;height:100%;overflow:hidden;background:var(--page);color:var(--ink);font:400 1rem/1.4 var(--sans);-webkit-font-smoothing:antialiased;user-select:none;-webkit-user-select:none}
.sm{--sp:inherit;--spb:inherit}
.sm *{box-sizing:border-box}.sm canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;cursor:default;outline:none}.sm canvas.pt{cursor:pointer}.sm canvas.gr{cursor:grabbing}
.sm button,.sm input{font:inherit;color:inherit}.sm button{border:0;background:none;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}.sm button:focus-visible,.sm input[type=checkbox]:focus-visible,.sm input[type=range]:focus-visible{outline:2px solid var(--mute);outline-offset:2px}
.sm .ic{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;display:block;flex:none}.sm .ic .fl{fill:currentColor;stroke:none}.sm [hidden]{display:none!important}
.k0{--s:light-dark(#8E8E93,#98989D);--p:light-dark(#DCDCE1,#3A3A3C)}.k1{--s:light-dark(#FF3B30,#FF453A);--p:light-dark(#FAD3D0,#54201D)}.k2{--s:light-dark(#28A745,#30D158);--p:light-dark(#CBEBD3,#163F22)}.k3{--s:light-dark(#E0A800,#FFD60A);--p:light-dark(#F8EABB,#4A3F0E)}.k4{--s:light-dark(#007AFF,#0A84FF);--p:light-dark(#CBE1FB,#12365E)}
.mk{width:15px;height:15px;flex:none}.mk .f{fill:var(--s)}.mk .o{fill:none;stroke:var(--s);stroke-width:1.9}.mk .d{fill:none;stroke:var(--s);stroke-width:1.9;stroke-dasharray:2.6 2.43;stroke-linecap:round}
/* 玻璃和亮邊 */
.smg{position:relative;isolation:isolate;background:var(--glass);-webkit-backdrop-filter:blur(14px) saturate(190%);backdrop-filter:blur(14px) saturate(190%);box-shadow:var(--lift),var(--inner)}
.smg.b{background:var(--glass2);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%)}
.smg:not(.b)::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.2px;pointer-events:none;background:linear-gradient(135deg,var(--hi),var(--lo) 32%,transparent 50%,var(--lo) 68%,var(--hi));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0)}
/* 標題和工具列 */
.smt{position:absolute;z-index:3;inset:0 0 auto 0;padding:calc(12px + env(safe-area-inset-top)) calc(20px + env(safe-area-inset-right)) 28px calc(28px + env(safe-area-inset-left));pointer-events:none}.smt::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(color-mix(in srgb,var(--page) 88%,transparent),color-mix(in srgb,var(--page) 60%,transparent) 62%,transparent)}
.smt>div>*{pointer-events:auto}.smh{display:flex;gap:10px;align-items:flex-start}.smh>div:first-child{margin-right:auto;pointer-events:none;padding-top:22px;min-width:0}.smh h1{margin:0;font-size:2.25rem;font-weight:700;letter-spacing:-.022em;line-height:1.15;white-space:nowrap}.smh p{margin:4px 0 0;color:var(--mute);font-size:.9375rem;font-variant-numeric:tabular-nums}
.smb{width:44px;height:44px;border-radius:50%;display:grid!important;place-items:center;flex:none;transition:transform .5s var(--spb),background-color .18s}.smb:active{transform:scale(1.06)}.smb.go{background:var(--fill);color:#fff}
.smq{position:relative;width:260px}.smq>label{display:flex;align-items:center;gap:9px;height:44px;padding:0 14px;border-radius:22px;cursor:text}.smq label .ic{width:18px;height:18px;stroke-width:2.2;opacity:.75}.smq input{flex:1;min-width:0;border:0;outline:0;background:none;font-size:1rem}.smq input::placeholder{color:var(--mute)}.smq input::-webkit-search-cancel-button{display:none}.smq label:focus-within{background:light-dark(rgba(255,255,255,.9),rgba(58,58,62,.85))}
.smr{position:absolute!important;top:52px;right:0;width:320px;max-height:min(420px,56vh);overflow:auto;border-radius:20px;padding:7px;scrollbar-width:none;transform-origin:80% 0;animation:smpop .32s var(--sp)}.smr::-webkit-scrollbar,.smp::-webkit-scrollbar,.smd::-webkit-scrollbar,.shf::-webkit-scrollbar,.sms::-webkit-scrollbar{display:none}
.smi{display:flex!important;align-items:center;gap:12px;width:100%;min-height:48px;padding:6px 12px 6px 8px!important;border-radius:13px;text-align:left}.smi.on{background:var(--hv)}@media(hover:hover){.smi:hover{background:var(--hv)}}.smx{flex:1;min-width:0}.smx b{display:block;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.smx small{display:block;color:var(--mute);font-size:.8125rem;margin-top:1px}.smn{margin:0;padding:22px 12px;color:var(--mute);text-align:center}
.bdg{width:32px;height:32px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--ctl);color:var(--ink)}.bdg .ic{width:17px;height:17px}.bdg .mk{width:16px;height:16px}
/* 類別：和資料庫同一個分段控制項 */
.sms{position:relative;display:flex;width:max-content;max-width:100%;margin-top:14px;padding:2px;border-radius:18px;background:var(--ctl);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);overflow-x:auto;scrollbar-width:none}.sms button{position:relative;z-index:1;display:flex;align-items:center;gap:7px;height:32px;padding:0 14px;border-radius:16px;font-size:.875rem;font-weight:500;white-space:nowrap}.sms button::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--s)}.sms button.all::before{display:none}.sms button[aria-pressed=true]{z-index:0;isolation:isolate;font-weight:600}.sms button[aria-pressed=true]::after{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;background:var(--seg);box-shadow:0 1px 4px rgba(0,0,0,.14),0 0 0 .5px rgba(0,0,0,.04)}
/* 顯示方式 */
.smp{position:absolute!important;z-index:4;top:calc(64px + env(safe-area-inset-top));right:20px;width:340px;max-height:calc(100% - 84px);overflow:auto;border-radius:28px;padding:0 16px 18px;scrollbar-width:none;transform-origin:92% 0;animation:smpop .42s var(--sp)}
@keyframes smpop{from{opacity:0;transform:scale(.86)}}
.smp h2{margin:0 -16px;padding:18px 16px 4px;text-align:center;font-size:1.0625rem;font-weight:600}.sgh{margin:18px 0 0;padding:0 16px 7px;font-size:.9375rem;font-weight:600;color:var(--mute)}
.crd{background:var(--cell);border-radius:18px;overflow:hidden}.sm .row{position:relative;display:flex;align-items:center;gap:12px;min-height:48px;padding:0 14px 0 12px;width:100%;text-align:left}.row+.row::before{content:"";position:absolute;left:52px;right:0;top:0;border-top:.5px solid var(--sep)}.row>span:not(.bdg){flex:1}.row>small{color:var(--mute);font-size:.9375rem;font-variant-numeric:tabular-nums}.row .bdg{width:28px;height:28px}.row .bdg .ic{width:16px;height:16px}label.row{cursor:pointer}
.sld>span:not(.bdg){flex:0 0 88px}.sld+.sld::before{left:14px}.sm .sld{padding:0 14px}
.sm input[type=checkbox]{appearance:none;-webkit-appearance:none;width:51px;height:31px;margin:0;border-radius:16px;background:light-dark(rgba(120,120,128,.2),rgba(120,120,128,.36));position:relative;flex:none;cursor:pointer;transition:background-color .25s}.sm input[type=checkbox]::after{content:"";position:absolute;top:2px;left:2px;width:27px;height:27px;border-radius:50%;background:#fff;box-shadow:0 3px 8px rgba(0,0,0,.15),0 1px 1px rgba(0,0,0,.12);transition:transform .35s var(--sp)}.sm input[type=checkbox]:checked{background:light-dark(#636366,#8E8E93)}.sm input[type=checkbox]:checked::after{transform:translateX(20px)}
.sm input[type=range]{appearance:none;-webkit-appearance:none;flex:1;min-width:0;height:32px;margin:0;background:none;cursor:pointer}.sm input[type=range]::-webkit-slider-runnable-track{height:5px;border-radius:3px;background:linear-gradient(to right,var(--fill) var(--v,50%),var(--ctl) var(--v,50%))}.sm input[type=range]::-moz-range-track{height:5px;border-radius:3px;background:var(--ctl)}.sm input[type=range]::-moz-range-progress{height:5px;border-radius:3px;background:var(--fill)}.sm input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:20px;margin-top:-7.5px;border-radius:10px;background:#fff;box-shadow:0 0 0 .5px rgba(0,0,0,.06),0 2px 8px rgba(0,0,0,.22)}.sm input[type=range]::-moz-range-thumb{width:26px;height:20px;border:0;border-radius:10px;background:#fff;box-shadow:0 2px 8px rgba(0,0,0,.22)}
.rst{justify-content:center;font-weight:500}.rst:disabled{color:var(--mute);opacity:.6;cursor:default}
/* 右下：像地圖那樣直排 */
.smz{position:absolute;z-index:2;right:calc(20px + env(safe-area-inset-right));bottom:calc(20px + env(safe-area-inset-bottom));display:grid;gap:12px;justify-items:center}
.smk{position:absolute;z-index:2;left:50%;bottom:28px;transform:translateX(-50%);padding:8px 22px;border-radius:24px;font-size:1.375rem;font-weight:600;font-variant-numeric:tabular-nums;opacity:0;transition:opacity .3s;pointer-events:none}.smk.on{opacity:1}.smk{position:absolute!important}
/* 資料卡 */
.smd{position:absolute!important;z-index:3;left:calc(20px + env(safe-area-inset-left));bottom:20px;width:348px;max-height:calc(100% - 172px);overflow:auto;border-radius:28px;padding:16px;scrollbar-width:none;animation:smup .5s var(--sp)}@keyframes smup{from{opacity:0;transform:translateY(24px) scale(.97)}}
.smd .hd{display:flex;gap:14px;align-items:flex-start}.pst{width:84px;aspect-ratio:2/3;border-radius:12px;flex:none;overflow:hidden;background:var(--p,var(--ctl));display:grid;place-items:center;box-shadow:0 4px 14px rgba(0,0,0,.18);position:relative}.pst img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.pst span{padding:8px;font-size:.75rem;font-weight:600;line-height:1.3;place-self:start;display:-webkit-box;-webkit-line-clamp:5;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}
.hdx{flex:1;min-width:0;padding-top:4px}.hdx h2{margin:0;font-size:1.25rem;line-height:1.25;font-weight:700;letter-spacing:-.01em;overflow-wrap:anywhere}.hdx p{margin:5px 0 0;color:var(--mute);font-size:.9375rem;display:flex;align-items:center;gap:6px;flex-wrap:wrap}.hdx .ic{width:14px;height:14px;fill:currentColor}.smd .cl{width:32px;height:32px;background:var(--ctl)}.smd .cl .ic{width:15px;height:15px;stroke-width:2.6}.smd .hd .bdg{width:52px;height:52px}.smd .hd .bdg .ic{width:26px;height:26px}
.smd .big{width:100%;height:44px;margin-top:14px;border-radius:22px;background:var(--fill);color:#fff;font-weight:600}
.shf{display:flex;gap:12px;overflow-x:auto;margin:0 -16px;padding:2px 16px 6px;scrollbar-width:none;scroll-snap-type:x proximity;scroll-padding:16px}.shf button{flex:none;width:84px;text-align:left;scroll-snap-align:start}.shf .pst{box-shadow:none;transition:transform .4s var(--sp)}@media(hover:hover){.shf button:hover .pst{transform:scale(1.03)}}.shf small{display:flex;align-items:center;gap:5px;margin-top:7px;font-size:.8125rem;color:var(--mute)}.shf .mk{width:12px;height:12px}.shf b{display:block;margin-top:2px;font-size:.8125rem;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.gbr{display:none}
.sm input[type=file]{position:absolute;opacity:0;width:1px;height:1px}.sm.drop::after{content:"";position:absolute;inset:10px;border-radius:24px;border:2px dashed var(--mute);z-index:9;pointer-events:none}
@media(max-width:833.9px),(max-height:499.9px){.smt{padding-left:16px;padding-right:12px;padding-top:calc(8px + env(safe-area-inset-top))}.smh{align-items:center;gap:8px}.smh>div:first-child{padding:0}.smh h1{font-size:1.375rem}.smh p{display:none}.smq{width:auto;flex:1;max-width:240px;min-width:0}.smr{right:-104px;width:min(340px,calc(100vw - 24px))}.sms{margin-top:10px}.smp{right:12px;left:12px;width:auto;max-width:380px;margin-left:auto}.smz{right:calc(12px + env(safe-area-inset-right));bottom:calc(16px + env(safe-area-inset-bottom))}}
.sm.pan .smz{visibility:hidden}
@media(max-width:600px){.smd{left:8px;right:8px;bottom:calc(8px + env(safe-area-inset-bottom));width:auto;max-height:46%;padding-top:20px;border-radius:34px}.gbr{display:block;position:absolute;left:50%;top:0;width:80px;height:22px;margin-left:-40px;touch-action:none;cursor:grab}.gbr::after{content:"";position:absolute;left:21px;top:7px;width:38px;height:5px;border-radius:3px;background:light-dark(rgba(60,60,67,.32),rgba(235,235,245,.34))}.smd.lg{max-height:calc(100% - 128px)}.sm.det .smz{visibility:hidden}.smd{transition:max-height .5s var(--sp)}}
@media(prefers-reduced-motion:reduce){.sm *,.sm *::before,.sm *::after{animation:none!important;transition:none!important}}
@media(prefers-reduced-transparency:reduce){.smg,.smg.b{background:light-dark(#fff,#1C1C1E);-webkit-backdrop-filter:none;backdrop-filter:none}}
@media(prefers-contrast:more){.sm{--mute:light-dark(#48484A,#C7C7CC);--sep:light-dark(rgba(60,60,67,.4),rgba(235,235,245,.4))}}
/* 放在主網頁裡：上面讓出工具列，下面讓出分頁列，搜尋用網頁原本的 */
.emb{--tp:52px;--bt:var(--dock,0px)}.emb .smt{padding-top:calc(var(--st,0px) + 52px);padding-right:32px;padding-left:32px}.emb .smh>div:first-child{padding-top:18px}.emb .smh>.smb{margin-top:18px}
.sme{position:absolute;inset:0;display:grid;place-items:center;margin:0;color:var(--mute);pointer-events:none}
.emb>.smr{z-index:4;top:calc(var(--st,0px) + 62px);right:86px}.emb>.smp{top:calc(var(--st,0px) + 124px);right:32px;max-height:calc(100% - var(--st,0px) - 144px - var(--bt))}
.emb .smz{right:32px;bottom:calc(32px + var(--bt) + env(safe-area-inset-bottom))}.emb .smk{bottom:calc(32px + var(--bt) + env(safe-area-inset-bottom))}.emb .smd{left:32px;bottom:calc(20px + var(--bt));max-height:calc(100% - var(--st,0px) - 208px - var(--bt))}
@media(max-width:833.9px),(max-height:499.9px){.emb .smt{padding:calc(var(--st,0px) + 52px) calc(20px + env(safe-area-inset-right)) 24px calc(20px + env(safe-area-inset-left))}.emb .smh>div:first-child{padding-top:10px}.emb .smh>.smb{margin-top:0}.emb .smh h1{font-size:2.125rem}.emb .smh p{display:block;margin-top:0}.emb>.smr{right:12px}.emb>.smp{left:12px;right:12px}.emb .smz{right:calc(16px + env(safe-area-inset-right));bottom:calc(20px + var(--bt) + env(safe-area-inset-bottom))}}
@media(max-height:499.9px){.emb .smt{padding-top:calc(var(--st,0px) + 8px);padding-bottom:12px}.emb .smh{display:none}.emb .sms{margin:0 0 0 64px;max-width:calc(100% - 320px)}.emb .smz .zm{display:none!important}.emb .smd{bottom:calc(8px + var(--bt));max-height:calc(100% - 72px - var(--bt))}}
@media(max-width:600px){.emb .smd{left:8px;right:8px;bottom:calc(8px + var(--bt) + env(safe-area-inset-bottom));max-height:42%}.emb .smd.lg{max-height:calc(100% - var(--st,0px) - 72px - var(--bt))}}
/* 系列封面、人物頭像 */
.bdg.im{overflow:hidden;background:var(--ctl)}.bdg.im img{width:100%;height:100%;object-fit:cover;object-position:50% 22%;display:block}.sm .bdg.po{width:28px;height:42px;border-radius:6px;margin:3px 2px}.bdg.po img{object-position:50% 50%}.sm .row .bdg.po{width:24px;height:36px;border-radius:5px;margin:6px 2px}
.sm .smd .hd .bdg.im{width:84px;height:84px;box-shadow:0 4px 14px rgba(0,0,0,.18)}.sm .smd .hd .bdg.po{width:84px;height:126px;border-radius:12px;margin:0}
.bdg.sq{border-radius:22%}.bdg.sq img{object-position:50% 50%}.bdg.lo{background:#fff}.bdg.lo.ld{background:#2C2C2E}.bdg.lo img{object-fit:contain;padding:6%}
.smd,.smp,.smr,.sms{overscroll-behavior:contain}</style><div></div>`;
  G=relGraph(r.lastElementChild,D1(),{input:qi,dark:()=>UI.theme?UI.theme==="dark":matchMedia("(prefers-color-scheme:dark)").matches,hub,tag:n=>roName(n),stu:n=>roOf(n).includes("stu"),logo:async(im,u,s)=>{if(!s)return lgOf(im,u);const r=await stlOf(im,u);return r&&(/ld/.test(r)?"lg lt":"lg")},cover:i=>cvOf(find(i.id)||i),open:id=>openPeek(id),go:n=>jumpIP(n),
   pad:()=>{const c=getComputedStyle(document.documentElement);return[50+(parseFloat(c.getPropertyValue("--st"))||0),parseFloat(c.getPropertyValue("--dock"))||0]}});
  r.addEventListener("mouseover",e=>{const a=e.target.closest("[title],[data-tip]");if(a===htA)return;hideTip();if(!a)return;if(a.title){a.dataset.tip=a.title;a.removeAttribute("title")}htA=a;htT=setTimeout(()=>showTip(a),300)});r.addEventListener("mouseleave",hideTip);segWatch(r);
  new MutationObserver(()=>G.theme()).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  $("#qx").addEventListener("click",()=>{if(on)G.seek()});RG.G=G};
 return{esc:()=>on&&G.esc(),draw(){const s=S1(),t=S2(),was=on;on=true;if(!G){make();sig=s;st=t}else{box.hidden=false;if(!was)G.run(true);if(s!==sig||t!==st){const h=s!==sig?.35:0;sig=s;st=t;G.sync(D1(),h)}}if(!was){qi.value="";Q="";qOpen(false);anim(box)}if(idb&&CV.size)ipWant(HN())},
  hide(){if(!on)return;on=false;G.run(false);box.hidden=true;qi.value="";Q="";qOpen(false)}}})();
render=(base=>function(){const g=STATS==="graph";if(!g)RG.hide();document.body.classList.toggle("rgm",g);base.apply(this,arguments);if(g)$("#btitle").innerHTML=tx("關聯圖")})(render);
$("#figs").addEventListener("click",e=>{if(e.target.closest("[data-graph]"))openStats("graph")});

/* ---------- 加入作品時自動歸入系列 ----------
   名稱用通知中心的 ncGroup 比對。電影再用 TMDB 的電影系列、動畫再用 AniList 的續作和外傳對照，名稱不同也認得出來。
   確定的直接選取，列在預覽的「關聯」，按 ✓ 才寫入；不確定的標「請確認」，不先選取。
   現有的同系列作品還沒有系列時，會一起歸入。加入檔、Netflix 記錄和通知中心走同一套比對 */
const srIs=n=>rtype(n)==="work",srNames=()=>P("series").o.filter(o=>o[1]==="work").map(o=>o[0]),srHas=it=>(it.series||[]).some(srIs);
/* 名稱已經是人物或製作單位時，系列另外命名 */
const srFree=n=>P("series").o.some(o=>o[0]===n&&o[1]!=="work")?n+" 系列":n,srCol=n=>String(n||"").replace(IPCOL,"").trim();
/* 已有同名的系列就用它，或它的作品所在的系列；沒有就用這個名稱 */
function srName(n,e){n=srCol(n)||n;if(e&&(e.d.series||[]).some(s=>srIs(s)&&tgN(s)===tgN(n)))return e.d.series.find(s=>srIs(s)&&tgN(s)===tgN(n));const o=srNames().find(s=>s===n)||srNames().find(s=>tgN(ncBase(s))===tgN(ncBase(n)));if(o)return o;
 const g=ncGroup([...D.items,{id:"?",title:n,orig:"",series:[]}],srIs,srNames()).find(g=>g.l.some(i=>i.id==="?"));return g&&g.to&&g.lev.get("?")===3?g.to:srFree(n)}
/* TMDB 的電影系列：查過的存在這個瀏覽器，90 天後才再查一次。值是 [時間, 系列編號或 0, 名稱] */
const SRK="kanei-cols",srRead=()=>{try{const o=JSON.parse(localStorage.getItem(SRK)||"{}");return o&&typeof o==="object"?o:{}}catch(e){return{}}};let SRC=null;
const srC=()=>SRC||(SRC=srRead()),srKeep=()=>{const c=srC();for(const k of Object.keys(c))if(!find(k))delete c[k];try{localStorage.setItem(SRK,JSON.stringify(c))}catch(e){}};
const srLinks=()=>{const m=new Map();for(const[id,v]of Object.entries(srC()))if(Array.isArray(v)&&v[1])m.set(id,[{k:"c"+v[1],name:srCol(v[2])}]);return m};
/* 一張卡片在網路上的同系列作品：e.srk 是系列的編號和名稱，e.srm 是資料庫裡同系列的作品 */
async function srWeb(e){const x=e.x||{},film=D.items.filter(i=>i.kind==="電影"||i.fmt==="劇場版"),an=D.items.filter(i=>i.kind==="動畫");
 if(e.g==="m"&&x.mv&&tmKey()){const d=await tm(`/movie/${x.x.id}`),c=d&&d.belongs_to_collection;if(!c)return;e.srk=[{k:"c"+c.id,name:srCol(c.name)}];const p=await tm(`/collection/${c.id}`);
  e.srm=((p&&p.parts)||[]).filter(y=>y.id!==x.x.id).flatMap(y=>film.filter(i=>moEq(i,qaTm({...y,media_type:"movie"}))).map(i=>i.id))}
 if(e.g==="a"&&x.m&&x.m.id){const seen=new Map([[x.m.id,null]]);let q=[x.m.id];for(let k=0;k<3&&q.length&&seen.size<40;k++){const d=await alQ(`query($ids:[Int]){Page(perPage:20){media(id_in:$ids,type:ANIME){${AL_MF} relations{edges{relationType node{id type format}}}}}}`,{ids:q.slice(0,20)}),nx=[];
   for(const m of(d.Page&&d.Page.media)||[]){seen.set(m.id,m);for(const r of(m.relations&&m.relations.edges)||[]){const n=r.node;if(n&&n.type==="ANIME"&&n.format!=="MUSIC"&&MO_REL.has(r.relationType)&&!seen.has(n.id)){seen.set(n.id,null);nx.push(n.id)}}}q=nx}
  e.srk=[...seen.keys()].map(i=>({k:"a"+i,name:""}));const l=moAl([...seen.values()].filter(m=>m&&m.id!==x.m.id));e.srm=l.flatMap(o=>an.filter(i=>moEq(i,o.x)).map(i=>i.id))}}
function srGo(e){return e.srp||(e.srp=(async()=>{try{if(e.g==="w"&&e.fl)await e.fl;await srWeb(e)}catch(_){}e.srd=1;if(PV&&PV.list.includes(e)&&(e.srk||[]).length)srDiff()})())}
/* 只重畫系列有變的卡片 */
function srDiff(){const m=new Map(srPlan(PV.list.filter(e=>e.on)).map(x=>[x.e,x.name+"|"+x.on+"|"+x.ask+"|"+x.n]));for(const e of PV.list){const v=m.get(e)||"";if((e.srs||"")!==v){e.srs=v;pvRe(e)}}}
pvOpen=(base=>function(list,o){const r=base(list,o);if(PV&&PV.list===list&&!PV.im)qaPool(list.map(e=>()=>PV&&PV.list===list?srGo(e):null),3);return r})(pvOpen);
/* 這些卡片各自屬於哪個系列。回傳 [{e,name,on,ask,nw,n,mates}]：nw 是新系列，n 是加入後共幾部，mates 是要一起歸入的現有作品 */
function srPlan(list){const es=new Map(list.map(e=>[e.d.id,e])),link=srLinks(),add=(id,o)=>{const l=link.get(id)||[];if(!l.some(x=>x.k===o.k))link.set(id,[...l,o])};
 for(const e of list){for(const o of e.srk||[])add(e.d.id,o);const k=(e.srk||[])[0];if(k)for(const id of e.srm||[])add(id,k)}
 /* 各季一起加入時，名稱是整部的 */
 const G=ncGroup([...D.items,...list.map(e=>e.d)],srIs,srNames(),link),out=[];
 for(const e of list){const g=G.find(g=>g.l.includes(e.d)),S=pvS(e),lv=g?g.lev.get(e.d.id)||0:0,mine=(e.d.series||[]).filter(srIs);
  if(!S&&mine.length)continue;let name,ask=false,mates=[],l=[];
  if(g&&g.to&&(lv>1||!S)){name=g.to;ask=lv<2;l=[...D.items.filter(i=>(i.series||[]).includes(name)),e.d]}
  else if(g&&!g.to&&g.l.length>1&&(lv>2||!S)){name=srFree(g.name);l=g.l.filter(i=>es.has(i.id)||(g.lev.get(i.id)||0)>=Math.min(lv,2));ask=lv<3;mates=l.filter(i=>!es.has(i.id))}
  else if(S){name=srName(e.d.title,e);l=[e.d]}else continue;
  if(!name||mine.includes(name))continue;const u=(e.sru||{})[name];out.push({e,name,ask,on:u??!ask,nw:!srNames().includes(name),n:l.length,mates})}
 /* 新系列只剩一部要加入、又沒有現有作品時，不建立 */
 return out.map(x=>({...x,mates:x.on?x.mates:[]}))}
/* 卡片上的標籤。點一下拿掉，再點一下放回來 */
ppRel=(base=>function(e){const l=base(e);if(!PV||PV.im)return l;const x=srPlan(PV.list.filter(o=>o.on||o===e)).find(x=>x.e===e);if(x&&!l.some(p=>tgN(p.n)===tgN(x.name)&&!p.k))l.push({n:x.name,on:x.on,r:"系列"+(x.ask?" · 請確認":x.nw&&x.n>1?` · 共 ${x.n} 部`:""),ic:RI.work,k:0,sr:1});return l})(ppRel);
pvm.addEventListener("click",ev=>{const b=ev.target.closest("[data-ppn]"),e=PV&&PV.list[PV.i];if(!b||!e||PV.im||!b.closest(".pvc.on"))return;const n=b.dataset.ppn,x=srPlan(PV.list.filter(o=>o.on||o===e)).find(x=>x.e===e&&x.name===n);if(!x)return;ev.stopImmediatePropagation();(e.sru||(e.sru={}))[n]=!x.on;b.classList.toggle("off",x.on);b.setAttribute("aria-pressed",!x.on)},true);
/* 按 ✓ 時寫入 */
function srPut(e,l){const x=l.find(x=>x.e===e);if(!x){if(pvS(e))e.sro=(e.d.series||[]).find(srIs)||"";return}if(!x.on){e.sro="";return}e.sro=x.name;srTag(e.d,x.name)}
function srTag(it,n){if(!P("series").o.some(o=>o[0]===n))P("series").o.push([n,"work"]);if(!(it.series||[]).includes(n))it.series=[...(it.series||[]),n]}
/* 要一起歸入的現有作品列在「確認加入」的「更新現有作品」，可以取消。回傳清單有沒有變 */
function srUp(){const k=()=>JSON.stringify(PV.upd.filter(h=>h.sr).map(h=>[h.it.id,h.sr])),was=k(),off=PV.sroff||(PV.sroff=new Set());for(const h of PV.upd)if(h.sr&&h.off)off.add(h.it.id);else if(h.sr)off.delete(h.it.id);
 PV.upd=PV.upd.filter(h=>!h.only);for(const h of PV.upd)if(h.sr){h.l=h.l.filter(x=>!x.sr);h.sr=""}
 for(const x of srPlan(PV.list.filter(e=>pvN(e)>0)))for(const it of x.mates){const h=PV.upd.find(h=>h.it===it),l=Object.assign(["關聯",x.name],{sr:1});if(h){if(!h.sr){h.sr=x.name;h.l=[...h.l,l]}}else PV.upd.push({it,l:[l],sr:x.name,only:1,off:off.has(it.id),done(){}})}return was!==k()}
function srRe(){if(!srUp())return;const s=pzm.querySelector(".nfsc"),y=s.scrollTop,a=document.activeElement,k=pzm.contains(a)&&a.dataset.pzc;pzOpen();pzm.querySelector(".nfsc").scrollTop=y;const b=k&&pzm.querySelector(`[data-pzc="${k}"]`);if(b)b.focus({preventScroll:true})}
const srOn=e=>srPlan(PV.list.filter(o=>o.on||o===e)).filter(x=>x.e===e&&x.on).map(x=>x.name);
function srMates(l,p){const no=new Set(p.upd.filter(h=>h.off).map(h=>h.it.id));for(const x of l)for(const i of x.mates)if(!no.has(i.id))srTag(i,x.name);srTidy(l.filter(x=>x.nw&&!pvS(x.e)).map(x=>x.name))}
/* 自動建立的系列最後只有一部作品時不留 */
function srTidy(names){for(const n of new Set(names||[])){const l=D.items.filter(i=>(i.series||[]).includes(n));if(l.length>1)continue;for(const i of l)i.series=i.series.filter(s=>s!==n);P("series").o=P("series").o.filter(o=>o[0]!==n)}}
/* 已經放進資料庫的新作品（Netflix 記錄）：只歸入確定的 */
function srLib(ids){const S=new Set(ids);if(!S.size)return;for(const g of ncGroup(D.items,srIs,srNames(),srLinks())){const l=g.miss.filter(i=>S.has(i.id)&&(g.lev.get(i.id)||0)>=(g.to?2:3)&&!srHas(i));if(!l.length)continue;const n=g.to||srFree(g.name),all=g.to?l:g.miss.filter(i=>l.includes(i)||(g.lev.get(i.id)||0)>2);if(!g.to&&all.length<2)continue;for(const i of all)srTag(i,n)}}
/* 加入檔：檔案沒有寫系列的新作品先歸好，列在確認畫面，可以取消 */
function srImport(J){const o=J.sch.series.o,is=n=>o.some(x=>x[0]===n&&x[1]==="work"),nw=new Set(J.adds.filter(a=>a.on).map(a=>a.it));J.srn=[];if(!nw.size)return J;
 for(const g of ncGroup([...D.items,...nw],is,o.filter(x=>x[1]==="work").map(x=>x[0]),srLinks())){const has=i=>(i.series||[]).some(is)||J.chg.some(w=>w.id===i.id&&w.l.some(d=>d.k==="series"&&d.add&&is(d.add))),lv=i=>g.lev.get(i.id)||0,l=g.miss.filter(i=>nw.has(i)&&lv(i)>=(g.to?2:3)&&!has(i));if(!l.length)continue;
  let n=g.to||g.name;if(o.some(x=>x[0]===n&&x[1]!=="work"))n+=" 系列";const old=g.to?[]:g.miss.filter(i=>!nw.has(i)&&lv(i)>2&&!has(i));if(!g.to&&l.length+old.length<2)continue;
  if(!is(n)){o.push([n,"work"]);J.srn.push(n)}for(const i of l)i.series=[...i.series,n];for(const i of old)imAdd(J,i,{k:"series",add:n})}
 return J}
/* 資料庫裡的電影在背景查 TMDB 的電影系列，查到的列在通知中心。每部 90 天查一次，沒有金鑰或沒有連線時不查 */
let srB=false;async function srAuto(){if(srB||!tmKey()||!navigator.onLine||document.hidden)return;srB=true;let n=0;
 try{for(const i of D.items.filter(i=>i.kind==="電影"&&!i.demo)){const v=srC()[i.id];if(Array.isArray(v)&&Date.now()-v[0]<7776e6||!find(i.id))continue;if(!tmKey()||!navigator.onLine||document.hidden)break;while(PV||QA||NF||IM)await sleep(2000);
   const h=await tmIdOf(i),d=h&&!h.weak&&h.type==="movie"&&await tm(`/movie/${h.id}`);if(h&&!h.weak&&!d){if(++n>3)break;await sleep(2000);continue}n=0;const c=d&&d.belongs_to_collection;srC()[i.id]=[Date.now(),c?c.id:0,c?c.name:""];srKeep();if(c)ncUp();await sleep(500)}}catch(e){}srB=false}
let srT=0;render=(base=>function(){const r=base.apply(this,arguments);clearTimeout(srT);srT=setTimeout(srAuto,6000);return r})(render);
/* ---------- 新手教學：在真正的畫面上一步一步帶著做，做到了自動跳下一步 ----------
   每一課是一串步驟 {q:要指的按鈕, t:說明, ex:範例文字}。不記「第幾步」，而是看畫面上最後一個找得到的步驟，
   所以按錯、返回或關掉視窗都能接著走。d() 成立就是做完了 */
const gdm=dxModal("gdm","新手教學"),gdK=()=>{try{return new Set(JSON.parse(localStorage.getItem("kanei-guide")||"[]"))}catch(e){return new Set()}};
let GDD=gdK(),GD=null;
/* 目前最上層的視窗；底下被蓋住的按鈕不指 */
const gdTop=()=>POPS.length?POPS[POPS.length-1]:document.querySelector(".alert.open")||winTop()||document.querySelector("#peek.open"),
 gdSee=e=>{if(!e||e.disabled)return false;const L=gdTop(),r=e.getBoundingClientRect();return(!L||L.contains(e))&&r.width>0&&r.height>0&&e.checkVisibility({checkOpacity:true,checkVisibilityCSS:true})},
 gdQ=s=>()=>[...document.querySelectorAll(s)].find(gdSee),gdIf=(f,s)=>()=>f()?gdQ(s)():null;
const gdTap=()=>matchMedia("(pointer:coarse)").matches?"點一下":"按一下";
const GDS=(row,t)=>[...(compact()?[{q:gdQ("#bmore"),t:`${gdTap()}「更多」按鈕`},{q:gdQ('.pop [data-a="d"]'),t:"選擇「設定」"}]:[{q:gdQ("#bset"),t:"選擇「設定」"}]),{q:gdQ(`#setbox [data-set="${row}"]`),t}],
 gdAdd={q:gdQ("#bn"),t:()=>`${gdTap()}「加入」按鈕`},/* 預覽上面還有確認加入或帶入資料時，先指那一層的 ✓ */gdUp=()=>{const m=PV&&winTop();return m&&m!==pvm?m:null},gdOk={q:()=>gdUp()?[...gdUp().querySelectorAll("[data-dxok]")].find(gdSee):gdQ("#pvm [data-pvok]")()||(PV&&PV.list.length>1?[...document.querySelectorAll("[data-pvon]")].find(e=>{const r=e.getBoundingClientRect();return gdSee(e)&&r.left>=0&&r.right<=innerWidth}):null),t:()=>gdUp()?`檢查後${gdTap()} ✓`:PV&&PV.list.length>1?PV.list.some(e=>e.on)?`不想加入的作品可以取消選取\n左右滑動檢查後${gdTap()} OK`:"選取至少一部作品":`檢查資料後${gdTap()} OK`},
 gdHas=k=>(D.items||[]).filter(i=>!isBox(i)).some(QF_HAS[k]?i=>!QF_HAS[k](i):unfinished),
 gdFind=(word,has,t)=>[...(has?[{q:gdQ("#bq"),t:`${gdTap()}搜尋按鈕`},{q:gdIf(()=>document.querySelector("#qbox.open")&&Q!==word,"#q"),t:`輸入「${word}」來尋找作品`,ex:word}]:[]),{q:gdIf(()=>!has||Q===word,"#out [data-id]"),t}],
 gdN=()=>D.items.length,gdF=()=>D.items.reduce((n,i)=>n+Object.values(i).filter(v=>Array.isArray(v)?v.length:v!=null&&v!=="").length,0),gdR=()=>D.items.reduce((n,i)=>n+(i.series||[]).length,0);
/* 重複觀看：還沒打開時先帶到設定打開，已經打開就跳過 */
const RWI='<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 11a7.6 7.6 0 0 1 13.4-3.8L20 9.4M20 4.6v4.8h-4.8M19.5 13a7.6 7.6 0 0 1-13.4 3.8L4 14.6M4 19.4v-4.8h4.8"/></svg>',
 gdOnce=i=>i.status==="已完成"&&!isBox(i)&&!(i.rw||[]).some(p=>!p.end),gdSeen=()=>(D.items||[]).some(gdOnce),
 gdRw=()=>rwOn()?[]:[...(compact()?[{q:gdIf(()=>!rwOn(),"#bmore"),t:`${gdTap()}「更多」按鈕`},{q:gdIf(()=>!rwOn(),'.pop [data-a="d"]'),t:"選擇「設定」"}]:[{q:gdIf(()=>!rwOn(),"#bset"),t:"選擇「設定」"}]),{q:gdIf(()=>!rwOn(),"#setbox [data-rwsw]"),t:"打開「重複觀看」"},{q:gdIf(()=>!rwOn(),".alert.open .pri"),t:"選擇「打開」"},{q:gdIf(rwOn,"#setbox [data-setx]"),t:"關閉設定"}];
const GDL=[
 {k:"one",g:0,ic:"search",n:"搜尋片名",s:"加入一部作品",m:gdN,ok:"已加入作品",st:()=>[gdAdd,{q:gdQ(".qaq"),t:"輸入片名",ex:"龍貓"},{q:gdIf(()=>QA&&QA.q.trim()&&!QA.res&&!QA.busy,"[data-qago]"),t:`${gdTap()}搜尋按鈕`},{q:gdQ("[data-qaadd]"),t:"選擇要加入的作品"},gdOk]},
 {k:"list",g:0,ic:"list",n:"貼上清單",s:"一次加入多部作品",m:gdN,ok:"已加入作品",st:()=>[gdAdd,{q:gdQ('[data-qamode="list"]'),t:"選擇「貼上清單」"},{q:gdQ(".qalt"),t:"每行輸入一個片名",ex:"全面啟動\n星際效應\n怪奇物語"},{q:gdIf(()=>QA&&QA.ls.text.trim()&&!QA.ls.rows.length,"[data-lsgo]"),t:`${gdTap()}搜尋按鈕`},{q:gdIf(()=>QA&&QA.ls.rows.length&&!QA.ls.busy,"#qam [data-dxok]"),t:`選取作品後${gdTap()}右上角的 ✓`},gdOk]},
 {k:"ip",g:0,ic:RI.person,n:"系列或人物",s:"加入系列、人物或製作單位的作品",m:gdN,ok:"已加入作品",st:()=>[gdAdd,{q:gdQ('[data-qamode="ip"]'),t:"選擇「系列或人物」"},{q:gdQ(".qaq2"),t:"輸入系列、人物或製作單位的名稱",ex:"吉卜力"},{q:gdIf(()=>QA&&QA.ix.q.trim()&&!QA.ix.ents&&!QA.ix.busy,"[data-ixgo]"),t:`${gdTap()}搜尋按鈕`},{q:gdQ("[data-ixe]"),t:"選擇要查看的項目"},{q:gdQ("#qam [data-dxok]"),t:`選取作品後${gdTap()}右上角的 ✓`},gdOk]},
 {k:"nf",g:0,ic:"film",n:"Netflix 觀看記錄",s:"從觀看記錄加入作品",m:()=>(D.plays||[]).length,ok:"已加入觀看記錄",nil:"沒有新的觀看記錄",st:()=>[...GDS("nf","選擇「Netflix 觀看記錄」"),{q:gdQ("[data-nfpick]"),t:"選擇下載的檔案",up:1},{q:gdIf(()=>NF&&NF.gs&&!NF.gs.some(g=>g.busy),'[data-nfall="n"]'),t:"選取要加入的作品",side:"r"},{q:gdIf(()=>NF&&NF.gs&&!NF.gs.some(g=>g.busy)&&NF.gs.some(g=>g.on&&(g.to==="__new"||!document.querySelector('[data-nfall="n"]'))),"#nfm [data-dxok]"),t:`不想加入的作品可以取消選取\n檢查後${gdTap()} ✓`}]},
 {k:"data",g:1,ic:"lk",n:"缺少的資料",s:"補上集數和日期等資料",need:1,m:gdF,ok:"已帶入資料",nil:"沒有需要補上的資料",none:()=>bfm.classList.contains("open")&&BF&&!BF.busy&&!document.querySelector("#bfm [data-bfd]"),st:()=>[...gdFind("缺資料",gdHas("資料"),"打開作品"),{q:gdQ("#peek [data-plk]"),t:`${gdTap()}「帶入資料」按鈕`},{q:gdIf(()=>BF&&!BF.busy,"#bfm [data-bfq]"),t:"可以換名稱再搜尋"},{q:gdIf(()=>BF&&!BF.busy,"#bfm [data-dxok]"),t:`不需要的項目可以取消選取\n檢查後${gdTap()} ✓`}]},
 {k:"cv",g:1,ic:"photo",n:"封面",s:"尋找封面或選擇圖片",need:1,m:()=>[...CV].map(([k,v])=>k+(v||"").length+(v||"").slice(-40)).join(),ok:"已換上封面",st:()=>[...gdFind("沒封面",gdHas("封面"),"打開作品"),{q:gdQ("#peek [data-cvm]"),t:`${gdTap()}封面`},{q:gdQ('.pop [data-a="find"]'),t:"選擇「尋找封面」"},{q:gdIf(()=>CG&&CG.phase==="done",'#cgm [data-cgp]:not([data-cgp$=",-1"])'),t:"選擇封面"},{q:gdIf(()=>CG&&CG.list.some(j=>j.sel>=0),"#cgm [data-dxok]"),t:`檢查後${gdTap()} ✓`}]},
 {k:"rel",g:1,ic:"v_ip",n:"關聯",s:"加入導演、演員和製作單位",need:1,m:gdR,ok:"已補上關聯",nil:"沒有需要補上的關聯",none:()=>FP&&!FP.busy&&!document.querySelector("#fpm [data-fpc]"),st:()=>[{q:gdQ('#tabs [data-view="ip"]'),t:"選擇「關聯」"},{q:()=>V().id==="ip"&&!IPV?gdQ("[data-tgop]")()||gdQ("#bmore")():null,t:()=>gdTap()+(gdQ("[data-tgop]")()?"「整理」":"「更多」按鈕")},{q:gdQ('.pop [data-a="fp"]'),t:"選擇「補上關聯」"},{q:gdIf(()=>FP&&!FP.busy,"#fpm [data-fpc]"),t:"選取要加入的關聯"},{q:gdIf(()=>FP&&!FP.busy,"#fpm [data-dxok]"),t:`不想加入的關聯可以取消選取\n檢查後${gdTap()} ✓`}]},
 {k:"tm",g:1,ic:"key",n:"TMDB 金鑰",s:"使用解析度較高的海報",m:tmKey,ok:"已設定金鑰",st:()=>[...GDS("tm","選擇「TMDB 金鑰」"),{q:gdQ(".tmi"),t:"依照上方步驟取得金鑰後貼上"},{q:gdIf(()=>document.querySelector(".tmi")&&document.querySelector(".tmi").value.trim(),"#tmm [data-dxok]"),t:`${gdTap()} ✓`}]},
 {k:"rw",g:2,ic:RWI,n:"重複觀看",s:"記錄每次重看的日期和評分",can:gdSeen,m:()=>D.items.reduce((n,i)=>n+(i.rw||[]).length,0),ok:"已開始記錄這次重看\n看完後會獲得成就，不需要時可以移除",st:()=>[...gdRw(),{q:()=>rwOn()?[...document.querySelectorAll("#out [data-id]")].find(e=>{const i=find(e.dataset.id);return i&&gdOnce(i)&&gdSee(e)}):null,t:"打開一部看完的作品"},{q:gdQ("#peek [data-rwadd]"),t:`再看一次時${gdTap()} ＋`}]},
 {k:"ach",g:2,ic:'<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="14.500" r="6"/><path d="M8.500 9.600 5.500 3.500h4l2.500 5 2.500-5h4l-3 6.100"/></svg>',n:"重複觀看成就",s:"查看獲得成就的條件",can:gdSeen,m:()=>ACV.some(v=>v.v==="one")?1:0,ok:"成就也會顯示在作品頁和通知中心\n獲得後可以分享圖片",st:()=>[...gdRw(),...(compact()?[{q:gdIf(rwOn,"#bmore"),t:`${gdTap()}「更多」按鈕`},{q:gdIf(rwOn,'.pop [data-a="h"]'),t:"選擇「觀看記錄」"}]:[{q:gdIf(rwOn,"#figs [data-stats]"),t:"選擇「觀看記錄」"}]),{q:gdQ("#statsp .ach [data-acall]"),t:`${gdTap()}這裡查看全部成就`},{q:gdQ("#acbox [data-ac]"),t:"選擇一個成就"}]}];

/* 課程列表。沒有作品時，最上面可以先載入示範 */
function gdDraw(){const n=GDL.filter(l=>GDD.has(l.k)).length;
 const row=l=>{const off=l.need&&!D.items.length||l.can&&!l.can(),ok=GDD.has(l.k);return`<button class="fr gdr" data-gd="${l.k}"${off?" disabled":""}>${l.k==="nf"?NFI:`<i class="gdi">${l.ic[0]==="<"?l.ic:ico(l.ic)}</i>`}<span class="gdt"><b>${tx(l.n)}</b><small>${tx(l.s)}</small></span>${ok?`<i class="gdc" role="img" aria-label="已完成">${ico("check")}</i>`:ico("next")}</button>`};
 gdm.firstElementChild.innerHTML=dxHd("新手教學",n?`已完成 ${n} / ${GDL.length}`:"")+`<div class="nfsc">${D.items.length?"":`<div class="card gdhp"><div class="fr gdr"><i class="gdi">${ico("v_gal")}</i><span class="gdt"><b>${tx("示範作品")}</b><small>${tx("試用各項功能，隨時可以移除")}</small></span><button class="dmx" data-dml aria-label="載入示範作品">${tx("載入")}</button></div></div>`}<p class="gdp">${tx("選擇主題後依照畫面上的步驟操作")}</p>${["加入作品","補齊作品","重看作品"].map((h,g)=>`<h3 class="gh">${h}</h3><div class="card">${GDL.filter(l=>l.g===g).map(row).join("")}</div>${g===1&&!D.items.length?`<p class="gf">${tx("加入作品後即可使用前三個主題")}</p>`:g===2&&!gdSeen()?`<p class="gf">${tx("看完一部作品後即可使用")}</p>`:""}`).join("")}</div>`}
/* 教學開著的時候，標題下方亮著「教學中」，按一下就結束；空白資料庫的「新手教學」這時收起來，因為它已經流到標題下方 */
let GDO=false;const gdLamp=`<i class="gdlt" aria-hidden="true"></i>${tx("教學中")}`;
function gdSign(){const s=$("#lsub"),b=s.querySelector("[data-gdon]"),o=document.querySelector("#out .ob [data-obi]"),e=document.querySelector("#out .ob [data-gdo]");
 if(GDO&&!b){if(s.innerHTML&&!s.querySelector(".dmx"))s.innerHTML=`<span>${s.innerHTML}</span>`;s.insertAdjacentHTML("beforeend",`<button class="dmx gdon" data-gdon title="結束教學" aria-label="教學中，結束教學">${gdLamp}</button>`)}else if(!GDO&&b)b.remove();
 if(GDO&&e)e.remove();else if(!GDO&&o&&!e)o.insertAdjacentHTML("beforebegin",`<button class="lb" data-gdo>${tx("新手教學")}</button>`)}
function gdOff(){gdEnd();gdm.classList.remove("open");GDO=false;gdSign()}
function gdOpen(){gdEnd();GDO=true;gdSign();gdDraw();gdm.classList.add("open")}
winReg(gdm,{shut:()=>gdOff()});
gdm.addEventListener("click",e=>{const b=e.target.closest("[data-gd]");if(b)gdGo(b.dataset.gd)});

/* 指示：一個外框加一張說明，都不擋住操作 */
const gdr=document.createElement("div"),gdb=document.createElement("div");gdr.id="gdr";gdr.setAttribute("aria-hidden","true");gdb.id="gdb";gdb.setAttribute("role","region");gdb.setAttribute("aria-label","新手教學");
gdb.innerHTML=`<i class="gda" aria-hidden="true"></i><div class="gdh"><span class="gdn"></span><button class="gdx" data-gdx title="結束教學" aria-label="結束教學">${ico("close")}</button></div><p aria-live="polite"></p><div class="gdf"></div>`;document.body.append(gdr,gdb);
/* 回到起點：關掉開著的視窗，清掉搜尋，回資料庫 */
function gdHome(){PKB=null;closePops();if(PV)pvShut();if(QA)qaClose();if(FP)fpClose();if(BF)bfShut();if(ACV.length)acShut();if(NF){NF=null}if(IM)IM=null;if(PC)pcEnd(false);for(const m of document.querySelectorAll(".modal.open:not(.alert)"))m.classList.remove("open");if(peekId)closePeek();
 if(Q){qi.value="";Q="";qOpen(false)}IPV=null;if(D.active!=="gal"||STATS!=null)goView("gal");else render();scrollTo(0,0)}
function gdGo(k){const l=GDL.find(x=>x.k===k);if(!l)return;gdHome();$("#toast").classList.remove("on");GD={l,st:l.st(),m:l.m(),i:-1,el:null,t0:0};if(l.k==="tm"&&l.m())return gdDone("已設定金鑰");gdb.className="on";gdTick()}
function gdEnd(){if(!GD)return;cancelAnimationFrame(GD.raf);GD=null;gdr.className=gdb.className=""}
function gdDone(msg){const l=GD.l,nx=GDL.slice(GDL.indexOf(l)+1).concat(GDL).find(x=>!GDD.has(x.k)&&x!==l);GDD.add(l.k);try{localStorage.setItem("kanei-guide",JSON.stringify([...GDD]))}catch(e){}
 cancelAnimationFrame(GD.raf);GD.end=1;gdr.className="";gdb.className="on fin";gdb.style.cssText="";gdb.querySelector(".gdn").innerHTML=`<i class="gdc">${ico("check")}</i>${tx("完成")}`;gdb.querySelector("p").innerHTML=(msg||l.ok).split("\n").map(x=>tx(x)).join("<br>");
 gdb.querySelector(".gdf").innerHTML=nx?`<button data-gdl>${tx("所有教學")}</button><button class="pri" data-gdnx="${nx.k}">${tx("下一項："+nx.n)}</button>`:`<button data-gdl>${tx("所有教學")}</button>`}
/* 每一格畫面檢查一次：現在該指哪裡、做完了沒 */
function gdTick(){const G=GD;if(!G||G.end)return;G.raf=requestAnimationFrame(gdTick);const now=performance.now();
 if(!G.c||now-G.c>120){G.c=now;let i=G.st.length-1,el=null;for(;i>=0;i--){el=G.st[i].q();if(el)break}
  /* 正在搜尋時，不要退回輸入那一步 */
  const wait=!!(QA&&(QA.busy||QA.ls.busy||QA.ix.busy)||FP&&FP.busy||BF&&BF.busy||CG&&CG.phase==="run"||PV&&PV.busy||NF&&(NF.phase==="match"||NF.gs&&NF.gs.some(g=>g.busy)));if(wait&&i<=G.i)el=null;
  if(G.last&&G.l.m()!==G.m)return gdDone();/* 做完了但資料本來就齊全 */if(!wait&&(G.hit&&now-G.hit>6000||G.l.none&&G.l.none()))return gdDone(G.l.nil);
  if(el){G.lost=0;if(i===G.st.length-1)G.last=1;if(i!==G.i||el!==G.el||G.s){const mv=i!==G.i;G.i=i;G.el=el;if(mv)G.see=now+260;if(mv||G.s||typeof G.st[i].t==="function")gdSay()}}
  else{G.el=null;G.lost=G.lost||now;if(wait)G.lost=now;const s=wait?"w":now-G.lost>1200?"x":"";if(s&&s!==G.s)gdSay(s)}}
 if(G.see&&now>G.see&&G.el){G.see=0;const r=G.el.getBoundingClientRect();if(r.top<70||r.bottom>innerHeight-90||r.left<0||r.right>innerWidth)G.el.scrollIntoView({block:"center",inline:"nearest",behavior:noMotion()?"auto":"smooth"})}
 gdPlace()}
function gdSay(s){const G=GD,st=G.st[G.i]||G.st[0];G.s=s||"";const t0=s==="w"?"正在搜尋⋯":s==="x"?"教學已暫停":typeof st.t==="function"?st.t():st.t;
 gdb.querySelector(".gdn").textContent=`${G.l.n} · ${Math.max(0,G.i)+1} / ${G.st.length}`;gdb.querySelector("p").innerHTML=t0.split("\n").map(x=>tx(x)).join("<br>");
 gdb.querySelector(".gdf").innerHTML=s==="x"?`<button class="pri" data-gdre>${tx("重新開始")}</button>`:!s&&st.ex?`<button data-gdex>${tx("填入範例")}</button>`:"";}
/* 說明放在按鈕旁邊有空間的一側；都放不下就靠到離按鈕最遠的那一邊 */
/* 沒有底色的按鈕，框以裡面的文字或圖示為準，四邊留一樣的距離 */
const gdIn=b=>{const g=document.createRange(),l=[];for(const n of b.querySelectorAll("*"))if(!n.closest(".vh")&&(!n.children.length||n.tagName==="svg")){g.selectNodeContents(n);l.push(n.closest("svg")?n.closest("svg").getBoundingClientRect():g.getBoundingClientRect())}if(!l.length){g.selectNodeContents(b);l.push(g.getBoundingClientRect())}const v=l.filter(r=>r.width&&r.height),x=Math.min(...v.map(r=>r.left)),y=Math.min(...v.map(r=>r.top)),X=Math.max(...v.map(r=>r.right)),Y=Math.max(...v.map(r=>r.bottom));return new DOMRect(x,y,X-x,Y-y)};
function gdPlace(){const G=GD,el=G.el;if(!el||!el.isConnected){gdr.className="";gdb.classList.remove("ar");if(G.s){gdb.style.left=Math.round((innerWidth-gdb.offsetWidth)/2)+"px";gdb.style.top=Math.round(innerHeight-gdb.offsetHeight-(compact()?96:28))+"px"}return}
 const bx=el.matches(".qaq,.qaq2,.qalt,.tmi")&&el.closest(".qaf")||el,tight=bx.matches("[data-nfall],[data-tgop],[data-lsgo]"),r=tight?gdIn(bx):bx.getBoundingClientRect(),p=tight?10:bx.matches("#out [data-id]")?8:4,w=gdb.offsetWidth,h=gdb.offsetHeight,g=16,W=innerWidth,H=innerHeight,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rd=parseFloat(getComputedStyle(bx).borderTopLeftRadius)||10,round=Math.abs(r.width-r.height)<3&&(rd>=r.width/2-1||getComputedStyle(el).borderTopLeftRadius==="50%");
 const L=Math.max(3,r.left-p),T=Math.max(3,r.top-p),R=Math.min(W-3,r.right+p),B=Math.min(H-3,r.bottom+p);gdr.className="on";gdr.style.cssText=`left:${L}px;top:${T}px;width:${R-L}px;height:${B-T}px;border-radius:${round?"50%":Math.min(tight?99:rd+p,(B-T)/2)+"px"}`;
 const lb=el.closest(".mbox,#peek"),lr=lb&&lb.getBoundingClientRect(),inn=lr&&lr.width>=w+32,cx=cl(r.left+r.width/2-w/2,inn?Math.max(12,lr.left+16):12,inn?Math.min(W-w-12,lr.right-w-16):W-w-12),cy=cl(r.top+r.height/2-h/2,12,H-h-12),o=[["b",cx,B+g],["t",cx,T-g-h],["r",R+g,G.st[G.i].side?cl(B-h,12,H-h-12):cy],["l",L-g-w,cy]].sort((a,b)=>(b[0]===G.st[G.i].side)-(a[0]===G.st[G.i].side)).find(([,x,y])=>x>=12&&x+w<=W-12&&y>=12&&y+h<=H-12)||["",W-w-12,r.top+r.height/2<H/2?H-h-16:16];
 /* 加入多部作品時，移到卡片右上角的按鈕下面，不要蓋住它們 */
 const pl=el.closest("#pvm.many")&&el.matches("[data-pvok]")&&pvm.querySelector(".pvc.on .pvl");if(pl)o.splice(0,3,"",cx,pl.getBoundingClientRect().bottom+12);
 /* 需要看上方說明的步驟，移到視窗外面，不要蓋住 */
 const up=G.st[G.i].up&&el.closest(".mbox"),ut=up&&up.getBoundingClientRect().top-h-12;if(up&&ut>=12)o.splice(0,3,"",cx,ut);const[s,x,y]=o;
 gdb.classList.toggle("ar",!!s);gdb.style.left=x+"px";gdb.style.top=y+"px";const a=gdb.querySelector(".gda");if(s==="b"||s==="t")a.style.cssText=`left:${cl(r.left+r.width/2-x,20,w-20)}px;top:${s==="b"?0:h}px`;else a.style.cssText=`top:${cl(r.top+r.height/2-y,20,h-20)}px;left:${s==="r"?0:w}px`}
document.addEventListener("click",e=>{const G=GD;if(G&&!G.end&&G.l.nil&&G.el&&G.i===G.st.length-1&&G.el.contains(e.target))G.hit=performance.now()},true);
for(const k of["mousedown","pointerdown","touchstart"])gdb.addEventListener(k,e=>e.stopPropagation(),{passive:true});
gdb.addEventListener("click",e=>{const x=e.target,G=GD;if(!G)return;if(x.closest("[data-gdx]")){if(G.end&&/^(缺資料|沒封面)$/.test(Q)){qi.value="";Q="";qOpen(false);render()}return gdOff()}if(x.closest("[data-gdl]")){gdHome();return gdOpen()}const n=x.closest("[data-gdnx]");if(n)return gdGo(n.dataset.gdnx);if(x.closest("[data-gdre]"))return gdGo(G.l.k);
 if(x.closest("[data-gdex]")&&G.el){const i=G.el;i.focus({preventScroll:true});i.value=G.st[G.i].ex;i.dispatchEvent(new Event("input",{bubbles:true}));if(i===qi)return;/* 單行的搜尋欄直接開始找 */if(i.tagName==="INPUT"&&i.type==="search")i.dispatchEvent(new KeyboardEvent("keydown",{key:"Enter",bubbles:true,cancelable:true}))}});
/* 鍵盤：Tab 走完目前的視窗後會到說明，再回到視窗 */
addEventListener("keydown",e=>{if(!GD)return;if(e.key==="Escape"&&(!gdTop()||gdb.contains(document.activeElement))){e.preventDefault();e.stopImmediatePropagation();return gdOff()}if(e.key!=="Tab"||e.altKey||e.ctrlKey||e.metaKey)return;
 const w=gdTop(),f=n=>[...n.querySelectorAll("button,a[href],input,select,textarea,summary,[tabindex]")].filter(x=>x.tabIndex>=0&&!x.disabled&&x.checkVisibility({checkVisibilityCSS:true})),A=f(gdb),a=document.activeElement,k=A.indexOf(a),B=w?f(w):[];if(!A.length)return;const go=t=>{e.preventDefault();e.stopImmediatePropagation();t&&t.focus()};
 if(k>=0){if(e.shiftKey?k>0:k<A.length-1)return go(A[k+(e.shiftKey?-1:1)]);if(w)return go(e.shiftKey?B[B.length-1]:B[0]);if(GD.el)return go(GD.el.matches("button,input,textarea,[tabindex]")?GD.el:null);return}
 if(w&&B.length&&(e.shiftKey?a===B[0]||!w.contains(a):a===B[B.length-1]))return go(e.shiftKey?A[A.length-1]:A[0]);if(!w&&!e.shiftKey&&a===GD.el)go(A[0])},true);
/* 入口：沒有作品時的畫面，和使用手冊的最上方 */
render=(base=>function(){const r=base.apply(this,arguments);gdSign();return r})(render);
$("#help .ptop").insertAdjacentHTML("afterend",`<div class="card gdhp"><div class="fr gdr"><i class="gdi"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5 2.5 9.2 12 13.9l9.5-4.7zM6.5 11.3v4.6c1.6 1.5 3.4 2.2 5.5 2.2s3.9-.7 5.5-2.2v-4.6M21.5 9.2v5.3"/></svg></i><span class="gdt"><b>${tx("新手教學")}</b><small>${tx("瞭解如何加入、補齊和重看作品")}</small></span><button class="dmx" data-gdo aria-label="開始新手教學">${tx("開始")}</button></div></div>`);
/* 流動時按任何地方就直接到位 */
function gdFly(x,go,o){const skip=()=>{if(DMF)DMF()},off=()=>{removeEventListener("pointerdown",skip,true);removeEventListener("keydown",skip,true);if(GDO&&!GD)gdOpen()};dmFly(x,go,{...o,a:x.innerHTML,done:off});if(DMF){addEventListener("pointerdown",skip,true);addEventListener("keydown",skip,true)}}
/* 載入示範：按鈕流到標題下方變成「移除示範」，然後回到課程列表繼續 */
function gdDemo(x){gdFly(x,()=>{x.style.visibility="hidden";gdm.classList.remove("open");GDO=true;dmLoad();gdSign()},{to:"[data-dmx]",z:tx("移除示範"),fade:1})}
/* 和載入示範作品同一套流動：流到標題下方亮起來，落定後打開課程；途中按任何地方就直接打開 */
document.addEventListener("click",e=>{const x=e.target.closest&&e.target.closest("[data-gdo],[data-gdon]");if(!x)return;if(x.matches("[data-gdon]"))return gdOff();
 gdFly(x,()=>{$("#help").classList.remove("open");gdHome();GDO=true;gdSign()},{to:"[data-gdon]",z:gdLamp})});
/* ---------- 重複觀看：每一次重看各自記日期和評分。第一次用作品原本的欄位，之後的放在 rw：[{start,end,rating,w:[看過的集數]}] ---------- */
const rwR=n=>Array.from({length:n},(_,k)=>k+1),rwN=it=>1+(it.rw||[]).length,rwFilm=it=>it.kind==="電影"||it.fmt==="劇場版"||+it.eps===1;
/* 認定：看完之後，同一部又開啟。電影要相隔 7 天以上，影集和動畫要重看超過一半的集數 */
function rwFind(){const out=[],by=new Map();for(const r of D.plays||[]){const id=(D.nfmap||{})[r[1]],it=id&&find(id);if(it&&!isBox(it))by.has(it)?by.get(it).push(r):by.set(it,[r])}
 for(const[it,l]of by){const film=rwFilm(it),n=+it.eps||0,ps=[];let c=null;if(!film&&!n)continue;for(const r of l){const full=c&&(film||c.s.size>=n*.7);if(!c||full&&(film?plDiff(c.b,r[0])>=7:c.s.has(r[2]))){c={s:new Set(),a:r[0],b:r[0]};ps.push(c)}c.s.add(r[2]);c.b=r[0]}
  const old=it.status==="已完成"&&it.end&&ps[0]&&(film?plDiff(it.end.split(/[,、]\s*/).pop(),ps[0].a)>=7:tkey(it.end)<tkey(ps[0].a)),x=ps.slice(old?0:1).filter(c=>film||c.s.size>n/2).filter(c=>!(it.rw||[]).some(p=>p.start===c.a));
  if(x.length&&it.status==="已完成")out.push({id:"rw|"+it.id+"|"+x.map(c=>c.a).join(),it:it.id,ps:x.map(c=>({start:c.a,end:film||c.s.size>=n||plDiff(c.b,today())>30?c.b:"",rating:null,w:rwW([...c.s],film)}))})}return out}
/* 看過哪幾集：可以跳著看，所以記集數的清單，不只記看到第幾集 */
function rwW(l,film){if(film)return[1];const n=l.map(e=>plEp(e).no);return n.every(Boolean)?[...new Set(n)].sort((a,b)=>a-b):rwR(l.length)}
const rwTot=it=>rwFilm(it)?1:+it.eps||0,rwNext=(p,n)=>{const m=Math.max(0,...p.w),a=rwR(n).filter(e=>!p.w.includes(e));return a.find(e=>e>m)||a[0]};
/* 作品頁 */
const rwDate=(a,b)=>!a&&!b?"加入日期":a===b||!a?ddisp(b):b?`${ddisp(a)} – ${ddisp(b)}`:`${ddisp(a)} 開始`;
function rwHtml(it,opn=new Set()){if(!rwOn()||isBox(it)||it.status!=="已完成"&&!(it.rw||[]).length)return"";const n=rwTot(it),film=rwFilm(it)||!n,l=[{start:it.start,end:it.end,rating:it.rating,b:1},...(it.rw||[])],go=l.some(p=>!p.b&&!p.end);
 const row=(p,i)=>{const act=!p.b&&!p.end,nm=act?"正在重看":rwZ(i+1),op=opn.has(i-1),W=film?[]:p.b?[...s1W(it)]:p.w.filter(e=>e<=n),some=!film,k=W.length,nx=act&&!film?rwNext(p,n):0,dr=(f,l)=>`<button class="fr" data-rwf="${f}"><span>${l}</span><span class="fv">${tx(p[f]?ddisp(p[f]):"無")}</span>${ico("updn")}</button>`;
  return`<details class="rwi" data-rw="${i-1}"${op?" open":""}><summary class="rwr" data-rwo><span class="rwd"><b class="rwn">${nm}${ico("down")}</b><span class="rwm"><span>${tx(rwDate(p.start,p.end))}</span>${act&&some?`<span class="hpr">${pbar(k,n)}<span>${k} / ${n} 集</span></span>`:some?`<small>${k} / ${n} 集</small>`:""}</span></span>${act?`<button class="nca pri rwp" data-rwp title="${film?"看完了":`看了第 ${nx} 集`}" aria-label="${film?"看完了":`看了第 ${nx} 集`}">${ico(film?"check":"plus")}</button>`:`<span class="rwv">${ico("v_rb_f")}<input class="pvra" type="number" min="0" max="5" step="0.1" inputmode="decimal" data-rwv value="${p.rating!=null?(+p.rating).toFixed(1):""}" placeholder="評分" aria-label="${nm}的評分"${p.b?" disabled":""}></span>`}${p.b?"<i></i>":`<button class="nca rwx" data-rwx title="移除" aria-label="移除${nm}的記錄">${ico("close")}</button>`}</summary><div class="rwe">${film?"":`<div class="rwg"><span>集數</span>${act&&k?`<button class="nca" data-rwend title="看完了" aria-label="看完了">${ico("check")}</button>`:""}</div><div class="sedg rws">${rwR(n).map(e=>{const on=W.includes(e);return`<button class="sge${on?" on":""}" data-${p.b?"g1":"rwep"}="${e}" aria-pressed="${on}" aria-label="第 ${e} 集">${e}</button>`}).join("")}</div>`}<div class="rwf">${dr("start","開始日期")}${dr("end","完成日期")}</div></div></details>`};
 return`<div class="rwh">${gh("重複觀看")}${go?"":`<button class="nca" data-rwadd title="再看一次" aria-label="再看一次">${ico("plus")}</button>`}</div><div class="card rwc">${l.map(row).join("")}</div>`}
epPeek=(base=>function(it,p1,opn){return base(it,p1)+rwHtml(it,opn)})(epPeek);
heroInner=(base=>function(it){const h=base(it);return rwOn()&&(it.rw||[]).length?h.replace(/<\/p>/,` · <span class="rwt">${rwZ(rwDn(it))}</span></p>`):h})(heroInner);
const rwGo=W=>{const y=W.root().scrollTop;W.done();W.root().scrollTop=y};
let rwEnd=(it,i,W)=>{const p=it.rw[i];p.end=today();toast(rwZ(i+2),!W.draft)};
wkOn("click",(e,W)=>{const x=e.target,it=W.it();if(!it)return;if(x.closest("[data-rwadd]")){W.snap();it.rw=[...(it.rw||[]),{start:today(),end:"",rating:null,w:[]}];if(!rwFilm(it)&&rwTot(it))W.rwo.add(it.rw.length-1);rwGo(W);toast("已開始重看",!W.draft);return}
 const r=x.closest("[data-rw]");if(!r)return;const i=+r.dataset.rw,p=i<0?it:(it.rw||[])[i],n=rwTot(it)||1;if(!p||x.closest("[data-g1]"))return;
 const foc=s=>{const b=W.root().querySelector(`[data-rw="${i}"] ${s}`);if(b)b.focus({preventScroll:true,focusVisible:false})};
 if(x.closest("[data-rwp]")){W.snap();p.w=[...p.w,rwNext(p,n)].sort((a,b)=>a-b);if(p.w.length>=n)rwEnd(it,i,W);rwGo(W);return foc("[data-rwp]")}
 const ep=x.closest("[data-rwep]");if(ep){W.snap();const k=+ep.dataset.rwep,on=p.w.includes(k);p.w=on?p.w.filter(e=>e!==k):[...p.w,k].sort((a,b)=>a-b);if(!on&&!p.end&&p.w.length>=n)rwEnd(it,i,W);rwGo(W);return foc(`[data-rwep="${k}"]`)}
 if(x.closest("[data-rwend]")){W.snap();rwEnd(it,i,W);return rwGo(W)}
 if(x.closest("[data-rwx]")){W.snap();it.rw.splice(i,1);W.rwo=new Set([...W.rwo].filter(k=>k!==i).map(k=>k>i?k-1:k));rwGo(W);return toast("已移除",!W.draft)}
 const f=x.closest("[data-rwf]");if(f)return openDateEd(f,p,f.dataset.rwf);
 /* 開合交給共用的 53，這裡只記住哪幾段開著，重畫時照舊 */
 if(x.closest(".rwv")){if(!x.closest("input")){e.preventDefault();e.stopPropagation();x.closest(".rwv").querySelector("input").focus()}return}
 if(x.closest("[data-rwo]"))W.rwo.has(i)?W.rwo.delete(i):W.rwo.add(i)});
peek._rwo=new Set();
openPeek=(base=>function(){peek._rwo=new Set();return base.apply(this,arguments)})(openPeek);
wkOn("change",(e,W)=>{if(!e.target.matches("[data-rwv]"))return;const p=W.it().rw[+e.target.closest("[data-rw]").dataset.rw];W.snap();p.rating=e.target.value===""?null:Math.max(0,Math.min(5,Math.round(+e.target.value*10)/10));e.target.value=p.rating==null?"":p.rating.toFixed(1);W.save();W.draft||render()}); /* 不重畫作品頁，不然點別處來離開欄位時，那一下會沒反應 */
/* 資料庫封面右上角的次數 */
/* 封面右上角的數字：資料庫、列表、Cover Flow、進行中和觀看記錄都用這一個；n 是指定第幾次 */
function rwBd(it,n){n=n??(rwOn()&&(it.rw||[]).length?rwDn(it):0);return n>1?`<i class="rwb" aria-label="${rwZ(n)}">${n}</i>`:""}
/* 設定的開關 */
openMainMenu=(base=>async function(){await base.apply(this,arguments);const g=[...$("#setbox").querySelectorAll(".gh")].find(h=>h.textContent==="備份");if(!g)return;
 g.insertAdjacentHTML("beforebegin",`<h3 class="gh">觀看</h3><div class="card"><button class="fr nxr" role="switch" aria-checked="${rwOn()}" data-rwsw><i class="si" style="--c:#5856D6"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 11a7.6 7.6 0 0 1 13.4-3.8L20 9.4M20 4.6v4.8h-4.8M19.5 13a7.6 7.6 0 0 1-13.4 3.8L4 14.6M4 19.4v-4.8h4.8"/></svg></i><span>重複觀看</span><span class="fv"></span><i class="nxs" aria-hidden="true"></i></button></div><p class="gf">分別記錄每次重看的日期和評分<br>關閉後不會刪除記錄</p>`)})(openMainMenu);
const rwSet=v=>{D.rwOn=v?1:0;save();render();if(peekId)renderPeek()};
/* 打開前先問一句，關閉不用問 */
const rwAsk=()=>ask("看一次還不夠嗎？","打開「重複觀看」，重溫你熱愛的作品","打開");
setm.addEventListener("click",async e=>{const b=e.target.closest("[data-rwsw]");if(!b||!rwOn()&&!await rwAsk())return;rwSet(!rwOn());b.setAttribute("aria-checked",rwOn())});
/* 通知中心：關閉時只問一次要不要開啟，開啟後逐部確認 */
let RWL=[];ncUp=(base=>function(){RWL=rwFind().filter(x=>!NCI.has(x.id));base();const n=NCL.length+(rwOn()?RWL.length:RWL.length&&!NCI.has("rw")?1:0),b=ncBtn.querySelector(".ncb");b.hidden=!n;b.textContent=n>99?"99+":n;ncBtn.setAttribute("aria-label",n?`通知，${n} 項`:"通知")})(ncUp);
ncDraw=(base=>function(){base();const on=rwOn(),l=RWL;if(!l.length||!on&&NCI.has("rw"))return;const sc=ncm.querySelector(".nfsc"),y=sc.scrollTop,im=l=>`<span class="nci" data-n="${Math.min(3,l.length)}">${l.slice(0,3).map(i=>`<span>${cvOf(i)?`<img src="${esc(cvOf(i))}" alt="">`:""}</span>`).join("")}</span>`,
 row=(k,its,a,b,no,yes)=>`<div class="ncr" data-rwk="${esc(k)}"><div class="nch"><div class="ncx">${im(its)}<span class="ncn"><b>${tx(a)}</b><small>${tx(b)}</small></span></div><button class="nca" data-rwno title="忽略" aria-label="${k==="rw"?"不要"+esc(a):`忽略「${esc(a)}」`}">${ico("close")}</button><button class="nca pri" data-rwyes title="${yes}" aria-label="${k==="rw"?esc(a):`${yes}「${esc(a)}」`}">${ico("check")}</button></div></div>`;
 const h=on?`<h3 class="nch3"><span>重複觀看</span>${l.length>1?`<button class="ncal" data-rwall aria-label="全部加入重複觀看的 ${l.length} 部">全部加入</button>`:""}</h3><div class="card">${l.map(x=>{const it=find(x.it),p=x.ps[0];return row(x.id,[it],it.title||t("untitled"),`${p.end?rwZ(rwDn(it)+1):"正在重看"} · ${rwDate(x.ps[0].start,x.ps[0].end)}`,"","加入")}).join("")}</div>`:`<div class="card rw0">${row("rw",l.map(x=>find(x.it)),"打開重複觀看",`${l.length} 部可能重看過`,"","打開")}</div>`;
 const em=sc.querySelector(".nce");if(em)em.remove();sc.insertAdjacentHTML("afterbegin",h);sc.scrollTop=y})(ncDraw);
const rwAdd=x=>{const it=find(x.it);it.rw=[...(it.rw||[]),...x.ps].sort((a,b)=>a.start.localeCompare(b.start));return it};
ncm.addEventListener("click",e=>{if(e.target.closest("[data-rwall]")){const l=RWL;ncAsk(`加入 ${l.length} 部的重看記錄？`,l.map(x=>{const it=find(x.it);return[it.title||t("untitled"),x.ps[0].end?rwZ(rwDn(it)+1):"正在重看"]}),"全部加入").then(ok=>{if(!ok)return;snap();l.forEach(rwAdd);save();render();ncUp();toast(`已加入 ${l.length} 部的重看記錄`,true)});return}const r=e.target.closest("[data-rwk]");if(!r)return;const k=r.dataset.rwk;if(e.target.closest("[data-rwno]"))return ncOut(r,()=>{NCI.add(k);ncKeep();ncUp()});if(!e.target.closest("[data-rwyes]"))return;
 if(k==="rw")return void rwAsk().then(ok=>{if(!ok)return;rwSet(true);ncUp();toast("已打開「重複觀看」")});const x=RWL.find(x=>x.id===k);ncOut(r,()=>{snap();const it=rwAdd(x);save();render();ncUp();toast(`「${it.title}」的重看記錄已加入`,true)})},true);
/* ---------- 重複觀看成就 ----------
   全部從重看的日期、集數和評分算出來，不另外存資料，所以移除一次，成就也會跟著收回。
   只有打開「重複觀看」時才出現。要改名稱或條件，改 ACD 就好；圖案在 ACM，顏色在 ACT */
/* 每看完一次說的話：第 11 次以後都用最後一句 */
/* 每個次數都是一個成就，作品頁和分享圖用同一個名稱；10 次以上都是最後一個 */
const AC_SAY=["","","意猶未盡","這很瘋狂","停不下來","倒背如流","比演員還熟","常駐觀眾","收到新劇本","升任副導","導演換人當"];
const rwSay=n=>AC_SAY[Math.min(n,AC_SAY.length-1)];
/* 日期：k 用來排先後，t 用來算相隔幾天（只記到月的不算天數） */
const acDay=(s,last)=>{const d=tlD(s,last);return d?{k:d.y*1e4+d.m*100+d.d,y:d.y,t:d.m&&d.d?Date.UTC(d.y,d.m-1,d.d)/864e5:null}:null};
/* 一部作品看完的每一次，依看完的日期排 */
function acPass(it){const l=[];if(it.status==="已完成")l.push({n:1,a:acDay(it.start),b:acDay(it.end,true),end:it.end,rating:it.rating});
 (it.rw||[]).forEach((p,k)=>{if(p.end)l.push({n:k+2,a:acDay(p.start),b:acDay(p.end,true),end:p.end,rating:p.rating,w:p.w})});
 return l.map((p,i)=>({...p,it,i})).sort((x,y)=>(x.b?x.b.k:0)-(y.b?y.b.k:0)||x.i-y.i)}
/* W：每部作品的次數；E：每一次重看，由舊到新 */
function acData(){const W=D.items.filter(i=>(i.rw||[]).length&&!isBox(i)).map(it=>({it,l:acPass(it)})).filter(w=>w.l.length>1);
 return{W,E:W.flatMap(w=>w.l.slice(1).map((p,i)=>({...p,prev:w.l[i],no:i+2}))).sort((a,b)=>(a.b?a.b.k:0)-(b.b?b.b.k:0))}}
/* 條件的寫法：各自回傳達成的那幾次 h，還有目前進度 c */
const acTimes=n=>({W})=>({h:W.filter(w=>w.l.length>=n).map(w=>w.l[n-1]),c:Math.max(0,...W.map(w=>w.l.length))}),
 /* 累積的成就列出湊滿的每一部作品，同一部合成一列 */
 acGrp=(l,f,say)=>{const m=new Map();for(const e of l){const o=m.get(e.it.id);m.set(e.it.id,{...e,v:(o?o.v:0)+f(e)})}return[...m.values()].map(e=>({...e,sum:say(e.v)}))},
 acCnt=l=>acGrp(l,()=>1,v=>`重看 ${v} 次`),
 acSum=n=>({E})=>({h:E[n-1]?[E[n-1]]:[],c:E.length,l:acCnt(E.slice(0,n))}),
 acEach=f=>({E})=>{const s=new Set();return{h:E.filter(e=>f(e)&&!s.has(e.it.id)&&s.add(e.it.id))}},
 acGap=(e,lo,hi=1/0)=>{const a=e.a&&e.a.t,b=e.prev.b&&e.prev.b.t;return a!=null&&b!=null&&a-b>=lo&&a-b<=hi},
 acFirst=(E,key,need)=>{const s=new Set();for(const e of E){const k=key(e);if(k)s.add(k);if(s.size>=need)return[e]}return[]};
/* ---------- 聖誕題材電影 ----------
 名稱有「聖誕」或 Christmas 的都算，其餘照這份片單比對原文名稱；小鬼當家整個系列都算。
 只有場景剛好在聖誕節的不算（終極警探、鋼鐵人 3）。
 例外：La La Land（樂來越愛你）是指定要算的，不要拿掉 */
const acNm=s=>String(s||"").normalize("NFKD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^\p{L}\p{N}]/gu,""),
 AC_XM=new Set(`Home Sweet Home Alone|Elf|Klaus|Krampus|Violent Night|Red One|Holidate|Spirited|Scrooged|Love Actually|The Holiday|The Family Stone|Jingle All the Way|Fred Claus|Noelle|Deck the Halls|Happiest Season|Let It Snow|Love Hard|Single All the Way|Candy Cane Lane|Dear Santa|Bad Santa|Bad Santa 2|Get Santa|The Santa Clause|The Santa Clause 2|The Santa Clause 3: The Escape Clause|Fatman|The Night Before|The Best Man Holiday|Jingle Jangle|Trapped in Paradise|While You Were Sleeping|Serendipity|The Family Man|The Preacher's Wife|The Bishop's Wife|It's a Wonderful Life|Miracle on 34th Street|The Shop Around the Corner|Holiday Inn|Holiday Affair|Meet Me in St. Louis|The Holly and the Ivy|Remember the Night|It Happened on 5th Avenue|The Polar Express|The Snowman|Frosty the Snowman|Rudolph the Red-Nosed Reindeer|Rise of the Guardians|東京ゴッドファーザーズ|Tokyo Godfathers|The Grinch|How the Grinch Stole Christmas|The Nutcracker and the Four Realms|The Holdovers|Gremlins|Joyeux Noël|Un conte de Noël|Jack Frost|Prancer|Anna and the Apocalypse|The Little Drummer Boy|Better Watch Out|精靈總動員|北極特快車|愛是您，愛是我|戀愛沒有假期|美國情緣|La La Land|樂來越愛你|星聲夢裡人`.split("|").map(acNm)),
 acXmas=it=>{if(it.kind!=="電影"&&it.fmt!=="劇場版")return false;const N=[it.orig,it.title].map(acNm);if(N.some(n=>/mrlawrence|戰場上的快樂聖誕|戦場のメリークリスマス/.test(n)))return false;
  return N.some(n=>AC_XM.has(n)||/聖誕|圣诞|christmas|santaclaus|クリスマス|^homealone|^小鬼當家/.test(n))};

const AC_KIND=["動畫","影集","電影"],AC_KIND4=[...AC_KIND,"紀錄片"],acKinds=id=>id==="kind"?AC_KIND:id==="clo"?AC_KIND4:[],
 /* 每一類最先重看完的那一部，每完成一類就亮一個顏色 */
 acEvery=K=>({E})=>{const l=K.map(k=>E.find(e=>e.it.kind===k)).filter(Boolean);return{h:acFirst(E,e=>K.includes(e.it.kind)&&e.it.kind,K.length),c:l.length,on:l.map(e=>e.it.kind),l}};
/* 這一類重複觀看過幾部：同一部只算一次，列出全部，寫最近一次是第幾次 */
const acKind=k=>({E})=>{const l=E.filter(e=>e.it.kind===k),m=new Map(),h=[];for(const e of l){if(!m.has(e.it.id)&&m.size===4)h.push(e);m.set(e.it.id,e)}return{h,c:m.size,l:[...m.values()],all:1}},
 acEps=n=>({E})=>{let c=0,h=[],l=[];const f=e=>rwFilm(e.it)?0:(e.w||[]).length;for(const e of E){const w=f(e);if(!w)continue;if(c<n){l.push(e);if(c+w>=n)h=[e]}c+=w}return{h,c,l:acGrp(l,f,v=>`重看 ${v} 集`)}},
 acDow=t=>(t+4)%7,acMD=b=>b&&b.t!=null?b.k%1e4:0,
/* 整個系列：那時已看完的每一部都重看過，至少 n 部。之後再加入新的續集，不會收回 */
 acSer=n=>({E})=>{const h=[],S=new Map(),k1=it=>{const d=acDay(it.end,true);return d?d.k:0};let c=0,g=n;for(const it of D.items)if(it.status==="已完成"&&!isBox(it))for(const x of it.series||[])if(rtype(x)==="work")(S.get(x)||S.set(x,[]).get(x)).push(it);
  for(const[x,a]of S){const s=new Set();let ok=0;for(const e of E){if(!(e.it.series||[]).includes(x))continue;s.add(e.it.id);const k=e.b?e.b.k:0,due=a.filter(i=>k1(i)<=k||!k);if(!ok&&due.length>=n&&due.every(i=>s.has(i.id))){ok=1;h.push({...e,rel:x,rs:new Set(s)})}}
   const G=Math.max(n,a.length);if(s.size/G>c/g||s.size/G===c/g&&s.size>c){c=s.size;g=G}}return{h,c,g}},
 acRel=(f,n)=>({E})=>{let c=0;const h=[],m=new Map();for(const e of E)for(const x of e.it.series||[]){if(!f(x))continue;const s=m.get(x)||m.set(x,new Set()).get(x);if(s.has(e.it.id))continue;s.add(e.it.id);c=Math.max(c,s.size);if(s.size===n)h.push({...e,rel:x,rs:s})}return{h,c}};
/* 每一類：名稱，然後是 id、名稱、條件（| 是放不下時換行的地方）、等級（1 銅 2 銀 3 金 4 黑曜）、目標、算法、是否隱藏 */
const ACG=[
["次數",[
 ...AC_SAY.flatMap((x,n)=>x?[["r"+n,x,`看完同一部作品| ${n} 次`,n>9?4:n>4?3:n>2?2:1,n,acTimes(n)]]:[])]],
["累積",[
 ["s5","再度光臨","累積重看| 5 次",1,5,acSum(5)],
 ["s25","座上常客","累積重看| 25 次",2,25,acSum(25)],
 ["s100","無限循環","累積重看| 100 次",4,100,acSum(100)],
 ["e500","永不落幕","累積重看| 500 集",3,500,acEps(500)]]],
["類別",[
 ["k1","動畫迷","重看 5 部動畫",2,5,acKind("動畫"),0,"動畫"],
 ["k2","影集迷","重看 5 部影集",2,5,acKind("影集"),0,"影集"],
 ["k3","電影迷","重看 5 部電影",2,5,acKind("電影"),0,"電影"],
 ["k4","紀錄片迷","重看 5 部紀錄片",2,5,acKind("紀錄片"),0,"紀錄片"],
 ["kind","來者不拒","重看動畫、|影集和電影",2,3,acEvery(AC_KIND)],
 ["clo","幸運四葉草","重看動畫、|影集、|電影|和紀錄片",3,4,acEvery(AC_KIND4)]]],
["時間",[
 ["wk","欲罷不能","看完後 7 天內|再次觀看",1,1,acEach(e=>acGap(e,0,7))],
 ["yr","好久不見","相隔 1 年以上|再次觀看",1,1,acEach(e=>acGap(e,365))],
 ["ten","十年之約","相隔 10 年以上|再次觀看",4,1,acEach(e=>acGap(e,3652)),1],
 ["one","一氣呵成","在一天內|重看 6 集以上",2,1,acEach(e=>e.a&&e.b&&e.a.t!=null&&e.a.t===e.b.t&&!rwFilm(e.it)&&(e.w||[]).length>=6)],
 ["slow","慢慢欣賞","花 180 天以上|重看一部作品",1,1,acEach(e=>e.a&&e.b&&e.a.t!=null&&e.b.t!=null&&e.b.t-e.a.t>=180)],
 ["y3","年年相見","連續 3 年|看完同一部作品",3,3,({W})=>{let c=0;const h=[];for(const w of W){let run=0,y=0,hit=null;for(const p of w.l){const q=p.b&&p.b.y;if(!q||q===y)continue;run=q===y+1?run+1:1;y=q;c=Math.max(c,run);if(run>=3&&!hit)hit=p}if(hit)h.push(hit)}return{h,c}}]]],
["日子",[
 ["we","週末時光","在同一個週末|重看完一部作品",1,1,acEach(e=>e.a&&e.b&&e.a.t!=null&&e.b.t!=null&&e.b.t-e.a.t<=1&&e.b.t>=e.a.t&&[0,6].includes(acDow(e.a.t))&&[0,6].includes(acDow(e.b.t)))],
 ["same","同月同日生","在同月同日|再次看完同一部",3,1,({W})=>{const h=[];for(const w of W){const s=new Map();for(const p of w.l){const d=acMD(p.b);if(!d)continue;if(s.has(d)&&s.get(d)!==p.b.y){h.push(p);break}if(!s.has(d))s.set(d,p.b.y)}}return{h}}],
 ["ny","新年舊開始","在 1月1日至3日|重看一部作品",1,1,acEach(e=>{const d=acMD(e.b);return d>100&&d<104})],
 ["xm","聖誕經典","在 12月24日|至25日重看|聖誕題材電影",1,1,acEach(e=>{const d=acMD(e.b);return(d===1224||d===1225)&&acXmas(e.it)})],
 ["mon","月月重溫","連續 3 個月|都有重看作品",2,3,({E})=>{let c=0,run=0,l=0,h=[],r=[],R=[];for(const e of E){const d=e.b,m=d&&d.k%1e4>=100?d.y*12+Math.floor(d.k%1e4/100):0;if(!m||m===l)continue;run=m===l+1?run+1:1;r=run>1?[...r,e]:[e];l=m;c=Math.max(c,run);if(run>=3&&!h.length){h=[e];R=r}}return{h,c,l:R}}]]],
["評分",[
 ["up","漸入佳境","重看後的評分|高於上次",1,1,acEach(e=>e.rating!=null&&e.prev.rating!=null&&+e.rating>+e.prev.rating)],
 ["five","始終如一","重看後|再次給予 5 分",2,1,acEach(e=>+e.rating===5&&+e.prev.rating===5)],
 ["dn","今非昔比","重看後的評分|低於上次",1,1,acEach(e=>e.rating!=null&&e.prev.rating!=null&&+e.rating<+e.prev.rating),1],
 ["no","再給一次機會","重看評分低於| 3 分的作品",1,1,acEach(e=>e.prev.rating!=null&&+e.prev.rating<3),1]]],
["收藏",[
 ["long","馬拉松","重看完 24 集|以上的作品",2,1,acEach(e=>!rwFilm(e.it)&&(e.w||[]).length>=24)],
 ["e100","百集重溫","重看完 100 集|以上的作品",3,1,acEach(e=>!rwFilm(e.it)&&(e.w||[]).length>=100)],
 ["ser","全系列重溫","重看一整個|系列，|至少 3 部",3,3,acSer(3)],
 ["fan","忠實影迷","重看同一位|人物的 3 部作品",2,3,acRel(n=>rtype(n)==="person"&&!roOf(n).includes("stu"),3)]]]];
const ACD=ACG.flatMap(([g,l])=>l.map(([id,name,say,tier,goal,run,hid,kind])=>({id,g,name,say:say.replaceAll("|",""),br:say,tier,goal,run,hid,kind})));
const acOf=id=>ACD.find(d=>d.id===id);
function acAll(){const X=acData(),K=p=>p.b&&p.b.k||1/0;return ACD.map(d=>{const q=d.run(X),h=[...q.h].sort((a,b)=>K(a)-K(b)||0),got=h.length>0,goal=q.g||d.goal;/* h 由舊到新，第一個就是獲得的時候；l 是要列出來的 */return{...d,goal,h,got,on:q.on,all:q.all,multi:!!q.l,l:q.l||h,c:Math.min(goal,got?goal:q.c||0),k:got&&h[0].b?h[0].b.k:0,y:got&&h[0].b?h[0].b.y:0}})}
/* 最接近的下一個：進度最高的，隱藏的不提示 */
const acNext=l=>l.filter(a=>!a.got&&!a.hid&&a.goal>1).sort((a,b)=>b.c/b.goal-a.c/a.goal||a.goal-b.goal)[0];

/* ---------- 獎章：圖案盡量就是那個數字，兩圈是看兩次，25 點是 25 次 ---------- */
const ACT={1:["#F7D2B0","#B87445","#6B3819","#8D5230","#56290F","#FBDDC2"],2:["#FFFFFF","#AAB1BA","#5B626B","#79818B","#454B53","#F7F9FB"],3:["#FFF1BD","#D6A32B","#7A510E","#A67716","#62400A","#FFEFB8"],4:["#D9DCE6","#4A4D59","#0C0D11","#2A2C36","#0A0A0E","#DCD3FF"]};
const acArc=(r,a,len=300)=>{const p=d=>{const t=(d-90)*Math.PI/180;return`${(50+r*Math.cos(t)).toFixed(2)} ${(50+r*Math.sin(t)).toFixed(2)}`};return`<path d="M${p(a)}A${r} ${r} 0 ${len>180?1:0} 1 ${p(a+len)}"/>`};
const acRings=(n,sw)=>`<g stroke-width="${sw}">${Array.from({length:n},(_,i)=>acArc(+(34-i*(n>9?3.35:n>5?30/(n-.6):n>4?6.7:n>3?8.6:n>2?11.5:17)).toFixed(2),i*(n>5?36:70)+20)).join("")}</g>`;
const acDots=(n,c,r)=>`<g fill="currentColor" stroke="none">${Array.from({length:n},(_,k)=>{const q=c*Math.sqrt(k+.5),t=k*2.39996;return`<circle cx="${(50+q*Math.cos(t)).toFixed(2)}" cy="${(50+q*Math.sin(t)).toFixed(2)}" r="${r}"/>`}).join("")}</g>`;
const ACM={r2:acRings(2,7.5),r3:acRings(3,5.8),r5:acRings(5,3.7),r10:acRings(10,1.7),r4:acRings(4,4.8),r6:acRings(6,3.2),r7:acRings(7,2.7),r8:acRings(8,2.3),r9:acRings(9,2),s5:`<g fill="currentColor" stroke="none">${[[33,33],[67,33],[50,50],[33,67],[67,67]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="7.200"/>`).join("")}</g>`,s25:acDots(25,7,3.5),s100:acDots(100,3.6,1.75),
 wk:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M52 16c3 13 21 20 21 42c0 15-10 25-23 25S27 73 27 58c0-10 5-17 10-22c1 6 3 9 7 11c-1-12 1-23 8-31zM50 76c7 0 11-5 11-11c0-8-7-11-9-19c-6 6-13 11-13 19c0 6 4 11 11 11z"/>',
 yr:'<circle cx="50" cy="50" r="13" fill="currentColor" stroke="none"/><path stroke-width="3.6" d="M35 62.500C24 71 18.500 77.500 21 80.500C25 85 43 73 59 57S84 25 79.500 20.500C76.500 18 69 23.500 60 32"/><circle cx="26" cy="33" r="3" fill="currentColor" stroke="none"/><circle cx="74" cy="69" r="3" fill="currentColor" stroke="none"/>',
 one:'<path fill="currentColor" stroke-width="4" d="M56 18L29 54h18l-4 28 28-38H53z"/>',
 y3:'<path stroke-width="4" d="M26 74V60a5 5 0 0 1 5-5h38a5 5 0 0 1 5 5v14M20 75h60M26 63c4 5 8 5 12 0c4 5 8 5 12 0c4 5 8 5 12 0c4 5 8 5 12 0M36 54V42M50 54V42M64 54V42"/><path fill="currentColor" stroke="none" d="M36 22c4 5.500 5.500 8 5.500 10.500a5.500 5.500 0 0 1-11 0C30.500 30 32 27.500 36 22zM50 22c4 5.500 5.500 8 5.500 10.500a5.500 5.500 0 0 1-11 0C44.500 30 46 27.500 50 22zM64 22c4 5.500 5.500 8 5.500 10.500a5.500 5.500 0 0 1-11 0C58.500 30 60 27.500 64 22z"/>',
 ten:'<path stroke-width="7" d="M20.500 37l10-8v42"/><circle cx="59.500" cy="50" r="21" stroke-width="6"/><path stroke-width="4.500" d="M59.500 38v12l8 6"/>',
 up:'<path fill="currentColor" stroke="none" d="M27.00 55.50L28.98 60.27L34.13 60.68L30.21 64.04L31.41 69.07L27.00 66.38L22.59 69.07L23.79 64.04L19.87 60.68L25.02 60.27zM43.00 42.50L46.04 49.81L53.94 50.45L47.92 55.60L49.76 63.30L43.00 59.17L36.24 63.30L38.08 55.60L32.06 50.45L39.96 49.81zM67.00 23.50L71.63 34.63L83.64 35.59L74.49 43.43L77.29 55.16L67.00 48.88L56.71 55.16L59.51 43.43L50.36 35.59L62.37 34.63z"/><path stroke-width="4" d="M24 77L77 66"/>',
 dn:'<path stroke-width="4.200" d="M17 40h66M46 46c2.500-2.500 5.500-2.500 8 0M20 41v9c0 9 5 15 13 15s13-6 13-15v-9M54 41v9c0 9 5 15 13 15s13-6 13-15v-9"/><path stroke-width="2.600" d="M66 41l-4 8 7 4-4 11M62 49l-8 2M69 53l10-2"/><path fill="currentColor" stroke="none" d="M22.500 42.500h21V50c0 7.500-4 12.500-10.500 12.500S22.500 57.500 22.500 50z"/>',
 five:'<path stroke-width="3.600" d="M50 80C27 65 17 53 17 39.500C17 29 25 22 34 22c7 0 13 4 16 10c3-6 9-10 16-10c9 0 17 7 17 17.500C83 53 73 65 50 80z"/><path fill="currentColor" stroke="none" d="M50 36.500l4.200 8.600 9.500 1.300-6.900 6.600 1.700 9.400-8.500-4.500-8.500 4.500 1.700-9.400-6.900-6.600 9.500-1.300z"/>',
 long:'<path stroke-width="4" d="M16 56l18-24 11 14 9-11 30 21"/><path fill="currentColor" stroke="none" d="M50.500 56h5c4 5 3 7-4 10s-6 7 6 15l-17 3c-13-8-14-14-2-19c9-4 13-5 12-9z"/><path stroke-width="3.200" d="M21 66h12M66 66h13M69 74h9"/><circle cx="67" cy="27" r="5" fill="currentColor" stroke="none"/>',
 clo:'<path stroke-width="4.200" d="M50 53C50 65 50.800 76 54 86"/><g stroke="none"><path transform="rotate(-45 50 50) translate(0 -1.200)" d="M50 47.500C40.500 40 33.500 33.500 33.500 25.500C33.500 19.500 38 15.500 42.800 15.500C46.300 15.500 48.900 17.500 50 20.500C51.100 17.500 53.700 15.500 57.200 15.500C62 15.500 66.500 19.500 66.500 25.500C66.500 33.500 59.500 40 50 47.500Z" style="fill:var(--a1,currentColor)"/><path transform="rotate(45 50 50) translate(0 -1.200)" d="M50 47.500C40.500 40 33.500 33.500 33.500 25.500C33.500 19.500 38 15.500 42.800 15.500C46.300 15.500 48.900 17.500 50 20.500C51.100 17.500 53.700 15.500 57.200 15.500C62 15.500 66.500 19.500 66.500 25.500C66.500 33.500 59.500 40 50 47.500Z" style="fill:var(--a2,currentColor)"/><path transform="rotate(135 50 50) translate(0 -1.200)" d="M50 47.500C40.500 40 33.500 33.500 33.500 25.500C33.500 19.500 38 15.500 42.800 15.500C46.300 15.500 48.900 17.500 50 20.500C51.100 17.500 53.700 15.500 57.200 15.500C62 15.500 66.500 19.500 66.500 25.500C66.500 33.500 59.500 40 50 47.500Z" style="fill:var(--a3,currentColor)"/><path transform="rotate(225 50 50) translate(0 -1.200)" d="M50 47.500C40.500 40 33.500 33.500 33.500 25.500C33.500 19.500 38 15.500 42.800 15.500C46.300 15.500 48.900 17.500 50 20.500C51.100 17.500 53.700 15.500 57.200 15.500C62 15.500 66.500 19.500 66.500 25.500C66.500 33.500 59.500 40 50 47.500Z" style="fill:var(--a4,currentColor)"/></g>',
 kind:'<path stroke-width="4.500" d="M22 78L78 22"/><g stroke="none"><circle cx="68" cy="32" r="11.500" style="fill:var(--a1,currentColor)"/><circle cx="51.500" cy="48.500" r="11.500" style="fill:var(--a2,currentColor)"/><circle cx="35" cy="65" r="11.500" style="fill:var(--a3,currentColor)"/></g>',
 ser:'<path stroke-width="4" d="M20 78h60"/><g fill="currentColor" stroke="none"><path fill-rule="evenodd" d="M24 28a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v45H24zM28 33v4h8v-4zM28 61v4h8v-4z"/><path fill-rule="evenodd" d="M43 34a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v39H43zM47 39v4h6v-4zM47 61v4h6v-4z"/><path fill-rule="evenodd" d="M61.500 33.500a3 3 0 0 1 2.100-3.700l7.700-2a3 3 0 0 1 3.700 2.100L85.500 69.500 72 73zM66.500 36.500l1 3.900 6.800-1.800-1-3.900zM72.500 60l1 3.900 6.800-1.800-1-3.900z"/></g>',
 e100:'<path stroke-width="4" d="M50 20a30 30 0 1 0 0 60h25M50 20a30 30 0 0 1 23 49.300"/><g fill="currentColor" stroke="none"><circle cx="50" cy="50" r="4"/><circle cx="50" cy="34" r="6"/><circle cx="65.200" cy="45" r="6"/><circle cx="59.400" cy="63" r="6"/><circle cx="40.600" cy="63" r="6"/><circle cx="34.800" cy="45" r="6"/></g>',
 e500:'<circle cx="37" cy="33" r="11.500" stroke-width="4"/><circle cx="60" cy="35" r="9" stroke-width="4"/><circle cx="37" cy="33" r="3" fill="currentColor" stroke="none"/><circle cx="60" cy="35" r="2.600" fill="currentColor" stroke="none"/><path fill="currentColor" stroke="none" d="M27 48h40a4 4 0 0 1 4 4v3l10-6v22l-10-6v3a4 4 0 0 1-4 4H27a4 4 0 0 1-4-4V52a4 4 0 0 1 4-4z"/><path stroke-width="4" d="M38 73l-5 9M56 73l5 9"/>',
 k1:'<path fill="currentColor" stroke="none" d="M45 22c3 20 8 27 27 31c-19 4-24 11-27 31c-3-20-8-27-27-31c19-4 24-11 27-31zM71 18c1.300 8 3.500 10.500 11 12c-7.500 1.500-9.700 4-11 12c-1.300-8-3.500-10.500-11-12c7.500-1.500 9.700-4 11-12zM73 66c.9 5 2.400 6.700 7 7.700c-4.600 1-6.100 2.700-7 7.700c-.9-5-2.400-6.700-7-7.700c4.600-1 6.100-2.700 7-7.700z"/>',
 k2:'<rect x="19" y="27" width="62" height="41" rx="6" stroke-width="4.400"/><path stroke-width="4.400" d="M38 78h24"/><path fill="currentColor" stroke="none" d="M44 38.500c0-1.600 1.700-2.500 3-1.700l13 8.600c1.200.8 1.200 2.500 0 3.300l-13 8.600c-1.300.8-3-.1-3-1.700z"/>',
 k3:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M22 46h56v26a5 5 0 0 1-5 5H27a5 5 0 0 1-5-5zM33 57v3.500h34V57zM33 65.500V69h20v-3.500z"/><path fill="currentColor" stroke="none" fill-rule="evenodd" d="M20.800 36.500a4 4 0 0 1 3-4.900L70 20.800a4 4 0 0 1 4.800 3l1.700 7.300L22.500 43.800zM35.500 32.600l3.200 4.700 7-1.700-3.200-4.600zM52 28.800l3.200 4.600 7-1.600-3.200-4.700z"/>',
 k4:'<circle cx="50" cy="50" r="30" stroke-width="4"/><path stroke-width="3.400" d="M20 50h60M50 20c-19 17-19 43 0 60M50 20c19 17 19 43 0 60M25.500 34c14 7 35 7 49 0M25.500 66c14-7 35-7 49 0"/>',
 slow:'<path stroke-width="4" d="M17 73h50c9 0 13-6 13-14V44M80 44l-4-10M80 44l6-9M23 73c-3-3-4-7-4-12"/><path stroke-width="4" d="M45 73a22 22 0 1 1 22-22c0 9-7 15-15 15a14 14 0 0 1-14-14c0-6 4-9 8.500-9s7.500 3 7.500 7"/>',
 we:'<g transform="translate(50 50) scale(.8) translate(-50 -51)"><path fill="currentColor" stroke="none" d="M34 20h32a4 4 0 0 1 4 4.400L67.500 46h-35L30 24.400A4 4 0 0 1 34 20z"/><path fill="currentColor" stroke="none" d="M31 52h38l2 8a3 3 0 0 1-3 3.500H32a3 3 0 0 1-3-3.500z"/><path stroke-width="5" d="M19 45h9M72 45h9M24 45v37M76 45v37M28 82l40-18M72 82L32 64"/></g>',
 same:'<path stroke-width="4" d="M29 26h42a6 6 0 0 1 6 6v39a6 6 0 0 1-6 6H29a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6zM23 41h54M37 19v12M63 19v12"/><path fill="currentColor" stroke="none" d="M50 71C41 65 37.500 60.500 37.500 55.700a6.600 6.600 0 0 1 12.500-3a6.600 6.600 0 0 1 12.500 3C62.500 60.500 59 65 50 71z"/>',
 ny:`<path stroke-width="3.600" d="${Array.from({length:12},(_,i)=>{const t=i*30*Math.PI/180,o=i%2?25:33;return`M${(50+12*Math.sin(t)).toFixed(2)} ${(50-12*Math.cos(t)).toFixed(2)}L${(50+o*Math.sin(t)).toFixed(2)} ${(50-o*Math.cos(t)).toFixed(2)}`}).join("")}"/><g fill="currentColor" stroke="none"><circle cx="50" cy="50" r="4.500"/>${Array.from({length:6},(_,i)=>{const t=(i*60+30)*Math.PI/180;return`<circle cx="${(50+33*Math.sin(t)).toFixed(2)}" cy="${(50-33*Math.cos(t)).toFixed(2)}" r="2.600"/>`}).join("")}</g>`,
 xm:'<path fill="currentColor" stroke="none" d="M50 15l2.700 5.500 6 .9-4.400 4.200 1.100 6-5.400-2.900-5.400 2.900 1.100-6-4.400-4.200 6-.9z"/><path stroke-width="4" d="M50 33L36 48h6L29 61h7L24 73h52L64 61h7L58 48h6zM50 74v9"/><g fill="currentColor" stroke="none"><circle cx="48" cy="49" r="2.800"/><circle cx="56" cy="59" r="2.800"/><circle cx="43" cy="65" r="2.800"/></g>',
 mon:'<circle cx="25.5" cy="50" r="8.2" stroke-width="2.6"/><path fill="currentColor" stroke="none" d="M25.5 41.8A8.2 8.2 0 0 1 25.5 58.2z"/><circle cx="50" cy="50" r="12" fill="currentColor" stroke="none"/><circle cx="74.5" cy="50" r="8.2" stroke-width="2.6"/><path fill="currentColor" stroke="none" d="M74.5 41.8A8.2 8.2 0 0 0 74.5 58.2z"/>',
 no:'<path stroke-width="5" d="M27 39h34a16 16 0 0 1 0 32H37M39 26L26 39l13 13"/>',
 fan:'<circle cx="44" cy="37" r="12" stroke-width="4"/><path stroke-width="4" d="M20 77c1-15 10-22 24-22c5 0 9 .9 13 2.700M20 77h30"/><path fill="currentColor" stroke="none" d="M68 53l4.300 8.800 9.700 1.400-7 6.800 1.600 9.600L68 75.100l-8.600 4.500L61 70l-7-6.800 9.700-1.400z"/>',
 hid:'<path stroke-width="6" d="M38.500 40a11.500 11.500 0 1 1 17.500 9.800c-4 2.600-6 4.600-6 9.200"/><circle cx="50" cy="70" r="4" fill="currentColor" stroke="none"/>'};
/* 類別獎章填上類別色，外圈的金屬仍然代表難度；其他獎章都是金屬 */
const AC_KC={動畫:["#FF5A4F","#8E1610","#FFE9E6"],影集:["#3CC45B","#0E5423","#E9FBEE"],電影:["#F2BE1E","#8A6200","#FFF8DC"],紀錄片:["#3B9BFF","#0A3F86","#E6F2FF"]};
const acKC=a=>AC_KC[a.kind]||null;
/* 三色糰子和四葉草：動畫紅、影集綠、電影黃、紀錄片藍 */
const AC_K3=["#FF6B61","#4CD07D","#FFD23F","#58B0FF"],acK3=on=>AC_KIND4.map((k,i)=>on.includes(k)?`;--a${i+1}:${AC_K3[i]}`:"").join("");
let acU=0;
/* 沒獲得的畫成平面的灰色，獲得的才有金屬 */
/* 圖案離邊界要有固定的留白：最遠的一點不超過半徑 34（底色半徑 44.4）。值是縮放、原本的中心 */
const AC_FIT={r4:[0.911,49.9,50.9],r6:[0.931,49.9,50.9],r7:[0.937,49.9,50.9],r8:[0.942,49.9,50.9],r9:[0.946,49.9,50.9],r2:[0.879,49.9,50.9],r3:[0.896,49.9,51.0],r5:[0.924,49.9,50.9],r10:[0.950,49.9,50.9],s25:[0.884,51.3,48.8],s100:[0.905,49.7,49.8],wk:[1.000,49.9,49.4],yr:[0.775,50.5,50.5],one:[0.979,49.9,49.9],y3:[0.823,49.9,49.5],ten:[0.945,50.2,49.9],up:[0.853,51.7,51.2],dn:[0.909,49.9,52.4],five:[0.877,49.9,50.9],long:[0.929,49.9,52.9],kind:[0.812,49.9,49.9],ser:[0.797,51.6,52.4],e100:[0.829,49.9,49.9],e500:[0.902,51.9,51.6],k1:[0.877,49.9,50.9],k2:[0.853,49.9,52.4],k3:[0.892,49.2,48.7],slow:[0.793,51.4,50.9],we:[1.000,49.9,50.9],same:[0.870,49.9,47.9],ny:[0.955,49.9,49.9],xm:[0.928,49.9,50.0],mon:[1,50,50],clo:[0.874,49.9,52.5],no:[1.000,51.4,48.4],fan:[0.820,49.9,51.2]},acM=id=>{const f=AC_FIT[id];return f?`<g transform="translate(50 50) scale(${f[0]}) translate(${-f[1]} ${-f[2]})">${ACM[id]}</g>`:ACM[id]};
function acSvg({id,tier,...a},on=true){const kc=on&&acKC({...a,id});const m=acM(id),g=(c,x)=>`<g style="color:${c}" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"${x||""}>${m}</g>`,o=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100" aria-hidden="true">`;
 /* 顏色不透明，整組再一起變淡，重疊的地方才不會透出來；完成的那幾類疊在上面 */if(!on)return o+`<circle cx="50" cy="50" r="48.500" style="fill:var(--ctl)"/><g opacity=".5">${g("light-dark(#55555A,#B4B4BA)")}</g>${a.on&&a.on.length?g("transparent"+acK3(a.on)):""}</svg>`;
 const T=kc?[...ACT[tier].slice(0,3),...kc]:ACT[tier],u="ac"+ ++acU,lg=(k,a)=>`<linearGradient id="${u}${k}" x1=".15" y1="0" x2=".85" y2="1">${a.map(([p,c])=>`<stop offset="${p}" stop-color="${c}"/>`).join("")}</linearGradient>`;
 return o+`<defs>${lg("r",[[0,T[0]],[.32,T[1]],[.5,T[0]],[.72,T[2]],[1,T[1]]])}${lg("i",[[0,T[2]],[.55,T[1]],[1,T[0]]])}${lg("f",[[0,T[3]],[1,T[4]]])}<radialGradient id="${u}g" cx=".3" cy=".12" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs><circle cx="50" cy="50" r="49.500" fill="url(#${u}r)"/><circle cx="50" cy="50" r="45.800" fill="url(#${u}i)"/><circle cx="50" cy="50" r="44.400" fill="url(#${u}f)"/>${g("rgba(0,0,0,.5)",' transform="translate(0 1.100)"')}${g("rgba(255,255,255,.38)",' transform="translate(0 -.500)"')}${g((tier===4&&!kc?"#D3CBF5":T[5])+acK3(acKinds(id)))}<circle cx="50" cy="50" r="44.400" fill="url(#${u}g)"/></svg>`}

/* ---------- 觀看記錄：這一年獲得的成就，最新的在前面 ---------- */
const acTile=a=>`<button class="actl${a.got?"":" no"}" data-ac="${a.id}"><span class="acb">${acSvg(a,a.got)}</span><b>${tx(a.name)}</b><small>${a.br.replace(/ /g,"\u00a0").split("|").map(tx).join("<wbr>")}</small>${a.on&&!a.got?`<small class="acn">${a.c} / ${a.goal}</small>`:""}</button>`;
/* 系列和人物的成就：列出系列或人物本身，點選後打開它的頁面 */
const acRelSay=p=>[`重看 ${p.rs.size} 部`,acWhen(p)].filter(Boolean).join(" · "),
 /* 和資料庫一樣的封面格狀：封面、名稱，下面兩行是幾次和時間 */
 acCell=(k,v,cv,n,a,b)=>`<button class="acgi" data-${k}="${esc(v)}">${cv}<b class="acn">${tx(n)}</b><small>${[a,b].filter(Boolean).map(x=>`<span>${tx(x)}</span>`).join("")}</small></button>`,
 acRow=p=>{const n=p.rel,pe=rtype(n)==="person";return acCell("acip",n,`<span class="acrl${pe?" pe":""}">${pe&&!CV.get(ipK(n))?`<i>${tx([...n][0])}</i>`:/* 只用系列自己的封面，沒有時寫名稱，不拿單部作品的封面代替 */serOne(n,[])}</span>`,n,`重看 ${p.rs.size} 部`,acWhen(p))},
 acWork=p=>{const it=p.it,u=cvOf(it),n=it.title||t("untitled");return acCell("acit",it.id,`<span class="acv k-${colorOf("kind",it.kind)}">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:`<span class="act">${txo(it.orig||n)}</span>`}</span>`,n,p.sum||rwZ(p.n),acWhen(p))};
/* 要湊齊幾類的成就：列出哪些已完成 */
const acOn=a=>`<ul class="acon">${acKinds(a.id).map(k=>{const y=a.on.includes(k);return`<li class="${y?"on":""}" style="--c:${AC_KC[k][0]}" aria-label="${k}，${y?"已完成":"未完成"}"><i>${y?ico("check"):""}</i>${k}</li>`}).join("")}</ul>`;
const acBar=a=>`<span class="hpr">${pbar(a.c,a.goal)}<span>${a.c} / ${a.goal}</span></span>`;
drawStats0=(base=>function(){base();if(!rwOn()||!(STATS==="all"||STATS>0))return;const h=stBox.querySelector(":scope>.hd");if(!h)return;const L=acAll(),all=STATS==="all",cy=STATS===new Date().getFullYear(),G=L.filter(a=>a.got&&(all||a.y===STATS)).sort((a,b)=>b.k-a.k),n=L.filter(a=>a.got).length,nx=(all||cy)&&acNext(L);if(!G.length&&!nx)return;
 h.insertAdjacentHTML("afterend",`<div class="band"><div class="in tlin"><section class="stsec acs"><div class="ach"><h3>重複觀看成就</h3><button class="ncal" data-acall aria-label="全部成就，已獲得 ${n} 個，共 ${ACD.length} 個">${n} / ${ACD.length}</button></div>${G.length?`<div class="acr">${G.map(a=>acTile(a)).join("")}</div>`:""}${nx?`<button class="acnx" data-ac="${nx.id}"><span class="acb">${acSvg(nx,false)}</span><span class="acx"><b>${G.length?"下一個":"第一個成就"} ${tx(nx.name)}</b><small>${tx(nx.say)}</small></span>${acBar(nx)}</button>`:""}</section></div></div>`)})(drawStats0);

/* ---------- 成就視窗：全部、單一成就、分享 ---------- */
document.body.insertAdjacentHTML("beforeend",`<div class="modal" id="acm" role="dialog" aria-labelledby="act"><div class="mbox" id="acbox"></div></div>`);
const acm=$("#acm"),acbox=$("#acbox");let ACV=[],ACS=null;
const acTop=(title,share)=>dxHd(title,"","",{back:ACV.length>1,r:share?`<button class="nfb r" data-acsh title="分享" aria-label="分享">${ico("exp")}</button>`:""});
winReg(acm,{l:"重複觀看成就",shut:()=>acShut(),back:()=>ACV.length>1&&(acBack(),true)});
function acGo(v){if(ACV.length)ACV[ACV.length-1].y=acbox.scrollTop;ACV.push(v);acDraw();acm.classList.add("open");acbox.scrollTop=0;acFoc();if(!noMotion()&&ACV.length>1)acbox.lastElementChild.animate([{opacity:0,transform:"translateX(24px)"},{opacity:1,transform:"none"}],{duration:320,easing:FOLDE.easing})}
function acShut(){acm.classList.remove("open");ACV=[];acFree()}
function acBack(){if(ACV.length<2)return acShut();const o=ACV.pop();acFree();acDraw();acbox.scrollTop=ACV[ACV.length-1].y||0;const q=o.v==="share"?"[data-acsh]":`[data-ac="${o.id}"]`;acFoc(q);if(o.v==="one"){const b=acbox.querySelector(q);if(b)b.scrollIntoView({block:"nearest"})}}
const acFoc=q=>{const b=q&&acbox.querySelector(q)||acbox;acbox.tabIndex=-1;b.focus({preventScroll:true,focusVisible:false})};
function acFree(){if(ACS&&ACS.url)URL.revokeObjectURL(ACS.url);ACS=null}
const acWhen=p=>p.end?ddisp(String(p.end).split(/\s*[,、]\s*/).pop()):"";
/* 上一個和下一個：順序和全部成就一樣，還沒獲得的隱藏成就不列入 */
const acSib=(d,id,L=acAll().filter(a=>a.got||!a.hid))=>L[L.findIndex(a=>a.id===id)+d]||null,
 acPn=(d,id)=>{const n=d<0?"上一個":"下一個";return`<button class="nca acpn${d<0?"":" r"}" data-acpn="${d}" title="${n}" aria-label="${n}"${acSib(d,id)?"":" disabled"}>${ico(d<0?"prev":"next")}</button>`},
 acBody=()=>[...acbox.children].filter(x=>!x.matches(".ptop,.acnv"));
function acStep(d,from=0){const v=ACV[ACV.length-1],n=v&&v.v==="one"&&acSib(d,v.id);if(!n)return false;const f=acbox.contains(document.activeElement)&&document.activeElement.dataset.acpn;v.id=n.id;acDraw();acbox.scrollTop=0;const b=f&&acbox.querySelector(`[data-acpn="${f}"]`);acFoc(b&&!b.disabled?`[data-acpn="${f}"]`:"");
 if(!noMotion())for(const x of acBody())x.animate([{opacity:0,transform:`translateX(${d*(from?90:28)}px)`},{opacity:1,transform:"none"}],{duration:320,easing:FOLDE.easing});return true}
{/* 手指左右滑：內容跟著手指走，放開後換到上一個或下一個 */let g=null,mute=0;const one=()=>{const v=ACV[ACV.length-1];return v&&v.v==="one"?v:null},put=x=>{for(const e of acBody())e.style.transform=x?`translateX(${x}px)`:""};
 const back=()=>{const m=new Map(acBody().map(e=>[e,e.style.transform]));put(0);if(!noMotion())for(const[e,t]of m)if(t)e.animate([{transform:t},{transform:"none"}],{duration:260,easing:FOLDE.easing})};
 acbox.addEventListener("pointerdown",e=>{g=null;if(e.pointerType==="mouse"||!e.isPrimary||!one()||e.clientX<24)return;g={x:e.clientX,y:e.clientY,id:e.pointerId,t:e.timeStamp,on:false,dx:0}});
 acbox.addEventListener("pointermove",e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.on){if(Math.abs(dy)>10&&Math.abs(dy)>=Math.abs(dx)){g=null;return}if(Math.abs(dx)<10)return;g.on=true;try{acbox.setPointerCapture(g.id)}catch(_){}}g.dx=dx;put(acSib(dx<0?1:-1,one().id)?dx:dx*.25)});
 const end=e=>{if(!g||e.pointerId!==g.id)return;const q=g;g=null;if(!q.on)return;mute=e.timeStamp+80;const d=q.dx<0?1:-1,far=Math.abs(q.dx)>70||Math.abs(q.dx)>24&&Math.abs(q.dx)/(e.timeStamp-q.t)>.45;if(e.type==="pointerup"&&far&&acStep(d,1))return;back()};
 for(const k of["pointerup","pointercancel"])acbox.addEventListener(k,end);
 acbox.addEventListener("click",e=>{if(e.timeStamp<mute){e.stopPropagation();e.preventDefault()}},true);
 /* 觸控式軌跡板左右滑：一次手勢只換一個 */let sum=0,lock=false,tm=0;acbox.addEventListener("wheel",e=>{if(!one()||Math.abs(e.deltaX)<=Math.abs(e.deltaY)||e.ctrlKey)return;e.preventDefault();clearTimeout(tm);tm=setTimeout(()=>{sum=0;lock=false},140);if(lock)return;sum+=e.deltaX;if(Math.abs(sum)>60){lock=true;acStep(sum>0?1:-1)}},{passive:false})}
function acDraw(){const v=ACV[ACV.length-1],L=acAll();if(v.v==="all")acSaw(L.filter(a=>a.got).map(a=>a.id));else if(v.v==="one")acSaw([v.id]);
 if(v.v==="all"){const G=L.filter(a=>a.got),H=L.filter(a=>!a.got&&a.hid).length;
  acbox.innerHTML=acTop("重複觀看成就",G.length)+`<div class="acd"><p class="acsum">已獲得 ${G.length} 個，共 ${L.length} 個</p>${ACG.map(([g])=>{const l=L.filter(a=>a.g===g),s=l.filter(a=>a.got||!a.hid);return`<section aria-label="${g}"><h3 class="gh">${g}<small>${l.filter(a=>a.got).length} / ${s.length}</small></h3><div class="acg">${s.map(a=>acTile(a)).join("")}</div></section>`}).join("")}${H?`<section><h3 class="gh">隱藏<small>${H}</small></h3><div class="acg"><div class="actl no"><span class="acb">${acSvg({id:"hid",tier:1},false)}</span><b>隱藏成就</b><small>獲得後<wbr>才會顯示</small></div></div></section>`:""}</div>`;return}
 if(v.v==="one"){const a=L.find(a=>a.id===v.id);acbox.innerHTML=acTop("成就",a.got)+`<div class="acnv">${acPn(-1,a.id)}${acPn(1,a.id)}</div><div class="aco"><span class="acb">${acSvg(a,a.got)}</span><h2>${tx(a.name)}</h2><p>${tx(a.say)}</p>${a.got?"":(a.on?acOn(a):"")+(a.goal>1?acBar(a):"")}</div>${(a.got||a.on||a.all)&&a.l.length?`<h3 class="gh">達成${a.l[0].rel?rtype(a.l[0].rel)==="person"?"人物":"系列":"作品"}${a.l.length>1?`<small>${a.l.length}</small>`:""}</h3><div class="acgd">${a.l.map(p=>p.rel?acRow(p):acWork(p)).join("")}</div>`:""}`;return}
 const s=v.s;acbox.innerHTML=acTop("分享")+`<div class="acpv"><div class="aci"><img alt=""></div>${s.k==="all"?"":`<div class="card"><button class="fr nxr" role="switch" aria-checked="${s.show}" data-acshow><span>顯示作品</span><i class="nxs" aria-hidden="true"></i></button></div>`}<div class="acf">${acCan()?`<button class="fb pri" data-acdo="share">${ico("exp")}分享</button>`:`<button class="fb" data-acdo="copy">拷貝圖片</button><button class="fb pri" data-acdo="save">儲存圖片</button>`}</div></div>`;acMake(s)}
/* 從成就前往作品或關聯，返回時回到原本的成就 */
const acKeep=()=>{const l=ACV.map(v=>({...v})),y=acbox.scrollTop;return()=>{ACV=l;acDraw();acm.classList.add("open");acbox.scrollTop=y;acFoc()}};
const acOpen=v=>{ACV=[];acGo(v)},acShare=s=>acGo({v:"share",s:{show:true,...s}});
document.addEventListener("click",e=>{const x=e.target.closest&&e.target.closest("[data-acall],[data-ac],[data-rwsh]");if(!x)return;e.stopPropagation();e.preventDefault();if(x.dataset.rwsh)return acOpen({v:"share",s:{k:"work",id:x.dataset.rwsh,show:true}});const v=x.dataset.ac?{v:"one",id:x.dataset.ac}:{v:"all"};x.closest("#acm")?acGo(v):acOpen(v)},true);
acm.addEventListener("click",async e=>{const x=e.target;const v=ACV[ACV.length-1],pn=x.closest("[data-acpn]");if(pn)return void acStep(+pn.dataset.acpn);
 if(x.closest("[data-acsh]"))return acShare(v.v==="all"?{k:"all"}:{k:"one",id:v.id});const ip=x.closest("[data-acip]");if(ip){const n=ip.dataset.acip,s=navSnap(acKeep());acShut();return navGo(n,s)}const w=x.closest("[data-acit]");if(w){const id=w.dataset.acit,k=acKeep();acShut();return pkFrom(id,k)}
 const c=x.closest("[data-acshow]");if(c){v.s.show=!v.s.show;c.setAttribute("aria-checked",v.s.show);return acMake(v.s)}
 const b=x.closest("[data-acdo]");if(b&&ACS&&ACS.blob)acSend(b.dataset.acdo)});
document.addEventListener("keydown",e=>{if(!acm.classList.contains("open"))return;if((e.key==="ArrowLeft"||e.key==="ArrowRight")&&!e.metaKey&&!e.altKey&&!e.ctrlKey){/* 後面的作品頁不要跟著換 */e.preventDefault();e.stopImmediatePropagation();acStep(e.key==="ArrowLeft"?-1:1)}},true);

/* ---------- 分享圖片：在裝置上畫，按下分享才會送出去 ---------- */
const acFile=b=>new File([b],"重複觀看成就.png",{type:"image/png"});
const acCan=()=>{try{return!!(navigator.share&&navigator.canShare&&navigator.canShare({files:[acFile(new Blob(["x"],{type:"image/png"}))]}))}catch(e){return false}};
async function acSend(k){const b=ACS.blob;if(k==="copy"){try{await navigator.clipboard.write([new ClipboardItem({"image/png":b})]);toast("已拷貝圖片")}catch(e){toast("瀏覽器無法拷貝圖片，請改用「儲存圖片」")}return}
 if(k==="share")try{return await navigator.share({files:[acFile(b)]})}catch(e){if(e&&e.name==="AbortError")return}
 if(await dlBlob("重複觀看成就.png",b))toast("已儲存圖片")}
const acLogo=im=>{const k=Math.min(190/im.width,96/im.height);return[im.width*k,im.height*k]},
 acInk=(im,w,h,lk)=>{const c=document.createElement("canvas"),z=2;c.width=Math.max(1,w*z);c.height=Math.max(1,h*z);const y=c.getContext("2d");y.drawImage(im,0,0,c.width,c.height);if(/\blk\b|\bdk\b/.test(lk)){y.globalCompositeOperation="source-in";y.fillStyle="#fff";y.fillRect(0,0,c.width,c.height)}return c};
const acPic=u=>new Promise(r=>{if(!u)return r(null);const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=u});
const acSvgPic=s=>acPic("data:image/svg+xml,"+encodeURIComponent(s));
const AC_BG={1:["#4A2B18","#160C06"],2:["#3B4048","#0F1114"],3:["#4E390F","#150F04"],4:["#2C2A3A","#08080C"]};
/* 封面的主要顏色，壓暗後當背景 */
function acTint(im){const c=document.createElement("canvas"),x=c.getContext("2d",{willReadFrequently:true});c.width=c.height=8;x.drawImage(im,0,0,8,8);const d=x.getImageData(0,0,8,8).data;let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4){const w=8+Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2]);r+=d[i]*w;g+=d[i+1]*w;b+=d[i+2]*w;n+=w}const m=Math.max(r,g,b)/n||1,f=k=>`rgb(${[r,g,b].map(v=>Math.round(v/n/m*k)).join()})`;return[f(96),f(20)]}
const acMix=(h,k)=>`rgb(${[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k)).join()})`;
const AC_URL="coffeemameko.github.io/Checkpoint";
async function acPaint(s){const W=1080,H=1350,cv=document.createElement("canvas"),x=cv.getContext("2d");cv.width=W;cv.height=H;const L=acAll(),F=(n,w=600)=>`${w} ${n}px -apple-system,BlinkMacSystemFont,"PingFang TC","Noto Sans TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif`;
 const bg=([a,b],y=560)=>{const g=x.createRadialGradient(W/2,y,0,W/2,y,1050);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,W,H)};
 const arcs=(cy,r0,n,gap,sw,al,seg=300,fade)=>{const cv=document.createElement("canvas"),X=x;cv.width=W;cv.height=H;{const x=cv.getContext("2d");x.lineCap="round";x.lineWidth=sw;for(let i=0;i<n;i++){x.strokeStyle=`rgba(255,255,255,${typeof al==="function"?al(i):al})`;const a=(i*47-60)*Math.PI/180;x.beginPath();x.arc(W/2,cy,r0+i*gap,a,a+seg*Math.PI/180);x.stroke()}/* 文字後面不要有圈 */if(fade){const g=x.createLinearGradient(0,740,0,880);g.addColorStop(0,"#000");g.addColorStop(1,"transparent");x.globalCompositeOperation="destination-in";x.fillStyle=g;x.fillRect(0,0,W,H)}}X.drawImage(cv,0,0)};
 /* 一行放不下先縮小，再放不下就換成兩行，最後才截斷 */
 const text=(str,y,size,o={})=>{const w=o.w||920,al=o.al||"center",px=o.x??W/2;x.fillStyle=o.c||"#fff";x.textAlign=al;x.textBaseline="alphabetic";let z=size;x.font=F(z,o.f);while(z>size*.72&&x.measureText(str).width>w)x.font=F(z-=2,o.f);let l=[str];if(x.measureText(str).width>w){l=[""];for(const p of str.match(/[A-Za-z0-9'’.:-]+\s*|./gu)){if(x.measureText(l[l.length-1]+p).width>w)l.push("");l[l.length-1]+=p}if(l.length>2){l=l.slice(0,2);while(x.measureText(l[1]+"…").width>w)l[1]=l[1].slice(0,-1);l[1]+="…"}}l.forEach((q,i)=>x.fillText(q.trim(),px,y+i*z*1.28));return y+(l.length-1)*z*1.28};
 const cover=(im,cx,cy,w,h,r)=>{x.save();x.shadowColor="rgba(0,0,0,.45)";x.shadowBlur=w*.16;x.shadowOffsetY=w*.05;x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,r);x.fillStyle="#222";x.fill();x.restore();x.save();x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,r);x.clip();const k=Math.max(w/im.width,h/im.height);x.drawImage(im,cx-im.width*k/2,cy-im.height*k/2,im.width*k,im.height*k);x.restore()};
 const badge=async(a,cx,cy,z)=>{const im=await acSvgPic(acSvg(a).replace('width="100" height="100"',`width="${z}" height="${z}"`));if(!im)return;x.save();x.shadowColor="rgba(0,0,0,.5)";x.shadowBlur=z*.12;x.shadowOffsetY=z*.05;x.drawImage(im,cx-z/2,cy-z/2,z,z);x.restore()},MU="rgba(255,255,255,.72)";
 let alt="";
 if(s.k==="one"){const a=L.find(a=>a.id===s.id),p=a.h[0],it=p&&p.it;const kc=acKC(a);bg(kc?[acMix(kc[1],.62),acMix(kc[1],.16)]:AC_BG[a.tier],500);arcs(500,350,9,74,20,i=>.085-.008*i);await badge(a,W/2,500,560);const y=text(a.name,926,104,{f:700});text(a.say,y+76,44,{c:MU,f:400});alt=`成就「${a.name}」，${a.say}`;
  if(s.show&&a.l.length>1&&a.multi){/* 一起湊成的成就：每一部各放一張封面，最多六張 */const q=a.l.slice(-6),ts=q.map(p=>p.it.title||t("untitled")),im=(await Promise.all(q.map(p=>acPic(cvOf(p.it))))).filter(Boolean);if(im.length===q.length)im.forEach((m,i)=>cover(m,W/2+(i-(im.length-1)/2)*112,1150,84,126,10));else text(ts.join("、"),1160,38,{w:860});alt+=`，${ts.join("、")}`}
  else if(s.show&&it){/* 系列和人物只用自己的圖片，沒有就只寫名稱 */const n=p.rel,ru=n&&CV.get(ipK(n)),T=n||it.title||t("untitled"),lk=n&&LGC.get(ru)||"",im=await acPic(n?ru:cvOf(it));const S=n?acRelSay(p):[a.multi&&a.l[0]&&a.l[0].sum||rwZ(p.n),acWhen(p)].filter(Boolean).join(" · ");/* 寬度取片名和日期中較寬的一行，整塊才會置中 */x.font=F(30,400);const sw=x.measureText(S).width;x.font=F(38);const tw=Math.min(640,Math.max(sw,x.measureText(T).width)),cw=!im?0:lk?acLogo(im)[0]:84,x0=(W-tw-cw-(im?28:0))/2;x.font=F(26);const two=x.measureText(T).width>640;if(im&&lk){const[w,h]=acLogo(im);x.drawImage(acInk(im,w,h,lk),x0,1150-h/2,w,h)}else if(im)cover(im,x0+42,1150,84,126,10);const o=im?{al:"left",x:x0+cw+28,w:640}:{w:640};text(T,two?1124:1140,38,o);text(S,two?1206:1192,30,{...o,c:MU,f:400});alt+=`，${T}`}}
 else if(s.k==="work"){const it=find(s.id),n=acPass(it).length,T=it.title||t("untitled"),im=s.show?await acPic(cvOf(it)):null;bg(im?acTint(im):AC_BG[n>9?4:n>4?3:n>2?2:1],470);
  /* 看幾次就畫幾圈 */const m=Math.min(n,24),gap=Math.min(im?58:50,(im?380:210)/m),z=im?0:-150;arcs(470,im?372:180,m,gap,Math.max(5,gap*.4),i=>.34-.2*i/Math.max(1,m-1),300,im);
  if(im)cover(im,W/2,470,360,540,22);x.textAlign="center";const y=text(rwZ(n),1010+(im?0:-10),150,{f:700});text(rwSay(n),y+88,56);if(s.show)text(T,y+158,38,{c:MU,f:400,w:860});alt=`${s.show?T+"，":""}${rwZ(n)}，${rwSay(n)}`}
 else{const G=L.filter(a=>a.got).sort((a,b)=>b.tier-a.tier||b.k-a.k),E=acData().E.length,c=G.length<5?2:G.length<10?3:G.length<17?4:G.length<26?5:6,rows=Math.ceil(G.length/c),z=Math.min(300,860/c,850/rows)*.86,g=z/.86;bg(AC_BG[G[0].tier],700);arcs(720,430,8,80,20,i=>.07-.007*i);text(`${G.length} 個重複觀看成就`,176,84,{f:700});text(`累積重看 ${E} 次`,248,42,{c:MU,f:400});
  for(let i=0;i<G.length;i++){const r=Math.floor(i/c),k=r===rows-1?G.length-r*c:c;await badge(G[i],W/2+(i%c-(k-1)/2)*g,740+(r-(rows-1)/2)*g,z)}alt=`${G.length} 個重複觀看成就，累積重看 ${E} 次`}
 /* 標誌和網址排成一行，一起置中 */x.font=F(30,400);const uw=x.measureText(AC_URL).width,lx=(W-210-28-uw)/2;const lg=$("#home svg").cloneNode(true);lg.setAttribute("fill","#fff");lg.setAttribute("width","884");lg.setAttribute("height","246");const lp=await acSvgPic(new XMLSerializer().serializeToString(lg));if(lp){x.globalAlpha=.8;x.drawImage(lp,lx,1262,210,58.5);x.globalAlpha=1}text(AC_URL,1302,30,{c:MU,f:400,al:"left",x:lx+238});
 return{cv,alt}}
async function acMake(s){const me=acFree()||{};ACS=me;const box=acbox.querySelector(".aci"),bs=acbox.querySelectorAll("[data-acdo]");bs.forEach(b=>b.disabled=true);let r;try{r=await acPaint(s);me.blob=await new Promise(o=>r.cv.toBlob(o,"image/png"))}catch(e){console.error(e)}if(ACS!==me)return;if(!me.blob){box.innerHTML=`<p class="gf">無法產生圖片，請再試一次</p>`;return}me.url=URL.createObjectURL(me.blob);const im=box.querySelector("img");im.src=me.url;im.alt=r.alt;bs.forEach(b=>b.disabled=false)}

/* ---------- 作品頁：看完幾次說一句話，旁邊是分享 ---------- */
rwHtml=(base=>function(it,opn){const h=base(it,opn),n=h?acPass(it).length:0;if(n<2)return h;const l=acAll().filter(a=>/^r\d/.test(a.id)&&a.goal<=n),a=l.pop();/* a 是目前最高的，l 是之前獲得的，都留著 */
 /* 寬的時候成就在右邊，約 2:1；窄的時候在最上面 */return h.replace(/<div class="card rwc">([\s\S]*)<\/div>$/,(m,r)=>`<div class="rwbx"><div class="card rwc ac2"><div class="rwls">${r}</div><div class="acl"><button class="acb" data-ac="${a.id}" aria-label="成就「${esc(a.name)}」">${acSvg(a)}</button><span class="acx"><b>${tx(rwSay(n))}</b><small>看完 ${n} 次</small></span>${wkDraft(it)?"":`<button class="nca" data-rwsh="${esc(it.id)}" title="分享" aria-label="分享">${ico("exp")}</button>`}${l.length?`<div class="acpl">${l.map(a=>`<button class="acpi" data-tipb data-ac="${a.id}" title="${esc(a.say)}" aria-label="成就「${esc(a.name)}」，${esc(a.say)}"><span class="acb">${acSvg(a)}</span><span>${tx(a.name)}</span></button>`).join("")}</div>`:""}</div></div></div>`)})(rwHtml);
const wkDraft=it=>!D.items.includes(it);

/* ---------- 獲得時：把原本的短訊換成成就，還原照樣可以按 ---------- */
let AC0=null,ACI=null,acQ=0;
function acCheck(){acQ=0;if(!rwOn()){AC0=null;return}const L=acAll().filter(a=>a.got),now=new Set(L.map(a=>a.id)),was=AC0,same=ACI===D.items;AC0=now;ACI=D.items;if(!was||!same)return;const N=L.filter(a=>!was.has(a.id)).sort((a,b)=>b.tier-a.tier);if(!N.length)return;
 const un=$("#toast").classList.contains("on")&&!$("#undo").hidden,a=N[0];toast(a.name,un);if(SVF)return;$("#tmsg").innerHTML=`<button class="acto" ${N.length>1?"data-acall":`data-ac="${a.id}"`}><span class="acb">${acSvg(a)}</span><span class="acx"><b>${tx(a.name)}</b><small>${N.length>1?`獲得 ${N.length} 個成就`:"獲得成就"}</small></span></button>`;
 const b=$("#tmsg .acb");if(!noMotion())b.animate([{transform:"rotateY(-180deg) scale(.6)"},{transform:"none"}],{duration:700,easing:FOLDE.easing})}
render=(base=>function(){const r=base.apply(this,arguments);if(!acQ)acQ=setTimeout(acCheck,0);return r})(render);
rwEnd=(it,i,W)=>{const p=it.rw[i];p.end=today();toast(`${rwZ(i+2)} ${rwSay(acPass(it).length)}`,!W.draft)};

/* ---------- 通知中心：獲得的新成就 ----------
 D.acs 是看過的成就，只存在這個瀏覽器。第一次使用時，之前累積的成就合成一項，不會一次列出一大串 */
let ACNW=[];
function acFind(){if(!rwOn())return[];const G=acAll().filter(a=>a.got);if(!Array.isArray(D.acs)){if(G.length>1)return[{id:"*",n:G.length}];D.acs=[];store.set(KEY,D)}const S=new Set(D.acs);return G.filter(a=>!S.has(a.id)).sort((a,b)=>b.k-a.k)}
function acSaw(ids){if(!rwOn())return;const S=new Set(Array.isArray(D.acs)?D.acs:acAll().filter(a=>a.got).map(a=>a.id)),n=S.size,got=new Set(acAll().filter(a=>a.got).map(a=>a.id));for(const i of ids)if(got.has(i))S.add(i);if(Array.isArray(D.acs)&&S.size===n)return;D.acs=[...S];store.set(KEY,D);clearTimeout(ncT);ncT=setTimeout(ncUp,30)}
ncUp=(base=>function(){ACNW=acFind();base();const n=NCL.length+(rwOn()?RWL.length:RWL.length&&!NCI.has("rw")?1:0)+ACNW.length,b=ncBtn.querySelector(".ncb");b.hidden=!n;b.textContent=n>99?"99+":n;ncBtn.setAttribute("aria-label",n?`通知，${n} 項`:"通知")})(ncUp);
ncDraw=(base=>function(){base();if(!ACNW.length)return;const sc=ncm.querySelector(".nfsc"),y=sc.scrollTop,em=sc.querySelector(".nce");if(em)em.remove();
 sc.insertAdjacentHTML("afterbegin",`<h3 class="nch3"><span>新成就</span>${ACNW.length>1?'<button class="ncal" data-acnall aria-label="清除全部新成就通知">全部清除</button>':""}</h3><div class="card">${ACNW.map(a=>{const all=a.id==="*",m=all?acOf("r2"):a,nm=all?`已獲得 ${a.n} 個成就`:a.name;return`<div class="ncr" data-acn="${a.id}"><div class="nch"><button class="ncx" data-acno><span class="acb">${acSvg(m)}</span><span class="ncn"><b>${tx(nm)}</b><small>${tx(all?"來自之前的重看記錄":a.say)}</small></span></button><button class="nca" data-acnx title="清除" aria-label="清除「${esc(nm)}」">${ico("close")}</button></div></div>`}).join("")}</div>`);sc.scrollTop=y})(ncDraw);
ncm.addEventListener("click",e=>{const T=e.target;if(T.closest("[data-acnall]")){acSaw(ACNW.map(a=>a.id));return ncUp()}const r=T.closest("[data-acn]");if(!r)return;const id=r.dataset.acn;if(T.closest("[data-acno]")){ncShut();return acOpen(id==="*"?{v:"all"}:{v:"one",id})}if(T.closest("[data-acnx]"))ncOut(r,()=>{acSaw([id]);ncUp()})});
/* ---------- 位置：記住捲到哪裡、畫面上緣是哪一項、每一排左右滑到哪裡 ----------
   封面和頭像比較晚讀進來時，頁面會變高，只記捲動的數字會偏掉，所以回來後對齊原本那一項，直到使用者開始操作 */
const PSEL="[data-id],[data-ipv],[data-scn],h2,h3",PSX=".sxr,.sbc,.sbl,.tw,.stsec,.plheat,.ipty,#now";
const posRoot=()=>STATS==null?out:$("#statsp"),posKey=e=>{const d=e.dataset;return d.id?"i"+d.id:d.ipv?"v"+d.ipv:d.scn?"s"+d.scn:"h"+e.textContent},posDoc=e=>{let y=0;for(;e;e=e.offsetParent)y+=e.offsetTop;return y};
/* 用版面位置，不受換頁和重新排列的動畫影響 */
function posNow(){const r=posRoot(),y=scrollY,p={y,x:[...document.querySelectorAll(PSX)].filter(e=>e.scrollLeft>0).map(e=>[e.className||e.id,[...document.querySelectorAll(PSX)].filter(o=>(o.className||o.id)===(e.className||e.id)).indexOf(e),e.scrollLeft])};
 if(y>0&&STATS!=="graph"){const L=[...r.querySelectorAll(PSEL)],h0=$("#tbar").offsetHeight;let a=null;for(const e of L){const b=e.getBoundingClientRect();if(b.height&&b.bottom>h0&&b.top<innerHeight){if(b.top>=h0){a=e;break}a=a||e}}
  if(a){const k=posKey(a);p.a={k,n:L.filter(e=>posKey(e)===k).indexOf(a),d:posDoc(a)-y}}}return p}
let posN=0,posOn=0;function posPut(p){const n=++posN;for(const[c,i,x]of p&&p.x||[]){const e=[...document.querySelectorAll(PSX)].filter(o=>(o.className||o.id)===c)[i];if(e)e.scrollLeft=x}
 if(!p||!(p.y>0))return scrollTo(0,0);const r=posRoot();let el=null;
 const go=()=>{if(p.a&&!(el&&el.isConnected))el=[...r.querySelectorAll(PSEL)].filter(e=>posKey(e)===p.a.k)[p.a.n]||null;const y=Math.max(0,el?posDoc(el)-p.a.d:p.y);if(Math.abs(y-scrollY)>=1)scrollTo(0,y)};
 /* 瀏覽器自己的捲動校正先關掉，免得兩邊都調、調過頭 */const de=document.documentElement;posOn=n;de.style.overflowAnchor="none";go();const t0=performance.now(),ev=["wheel","touchstart","pointerdown","keydown"],ro=new ResizeObserver(()=>{if(n!==posN)stop();else go()}),stop=e=>{/* 觸控板滑回上一頁時，手指還會送出一點捲動 */if(e&&e.type==="wheel"&&performance.now()-t0<400)return;ro.disconnect();clearTimeout(tm);if(n===posN)posN++;if(posOn===n)de.style.overflowAnchor="";for(const x of ev)removeEventListener(x,stop,true)},tm=setTimeout(stop,10000);
 for(const x of ev)addEventListener(x,stop,{capture:true,passive:true});ro.observe(r);ro.observe($("#lead"));const f=()=>{if(n!==posN)return stop();go();if(performance.now()-t0<1500)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- 一層一層前往和返回 ----------
   往下走時把這一層留在 NAV：哪一頁、搜尋、篩選、排序、位置，還有打開的作品頁、觀看記錄或視窗。返回時照原樣放回去 */
let NAV=[],/* 打開觀看記錄之前的樣子 */SBK=null,/* 從視窗打開作品頁時，關掉後回到那個視窗 */PKB=null;
const NVK=["filters","iptype","qsort"],Y={};let QP=null,q0="",/* 視窗關掉後焦點要回去的地方 */fcLast=null;
const homeV=()=>STATS==null&&!IPV,posKeep=()=>{if(homeV()&&!Q)Y[D.active]=posNow()},qSet=q=>{if(!q&&document.activeElement===qi)qi.blur();Q=qi.value=q;qbox.classList.toggle("open",!!q);$("#qx").tabIndex=q?0:-1};
/* 現在在第幾層，跟瀏覽器的返回紀錄一一對應 */
const layN=()=>(peekId?1:0)+(PKB?1:0)+(STATS!=null?1:0)+(IPV&&Q&&STATS==null?1:0);
function navSnap(win){const v=V(),f=document.activeElement;return{a:D.active,ip:IPV,st:STATS,q:Q,qp:QP,v:JSON.stringify(NVK.map(k=>v[k]??null)),pos:posNow(),sb:SBK,jm:JLM.st(),win,d:layN()+(win?1:0),f:f&&posRoot().contains(f)&&f.matches(PSEL)?posKey(f):"",pk:peekId?{id:peekId,y:peek.scrollTop,b:PKB,rwo:peek._rwo,p1:peek._p1,pl:!!peek.querySelector("details.plk[open]")}:null}}
function navGo(n,s){if(n===IPV&&STATS==null&&!Q)return;s=s||navSnap();if(s.st==null&&!s.ip&&!s.q)Y[s.a]=s.pos;NAV.push(s);fcLast=null;if(NAV.length>60)NAV.shift();
 if(STATS!=null){STATS=null;document.body.classList.remove("stm")}SBK=null;QP=null;if(D.active!=="ip"){D.active="ip";V().filters=[]}qSet("");q0="";SEL.clear();SELM=false;IPV=n;save();render();posPut(null);push(1);layS()}
function navBack(){const ok=n=>P("series").o.some(o=>o[0]===n);let s=NAV.pop();while(s&&s.ip&&s.st==null&&!ok(s.ip))s=NAV.pop();SELM=false;SEL.clear();
 if(!s||!D.views.some(v=>v.id===s.a)){IPV=null;qSet("");q0="";render();posPut(Y[D.active]);push(-1);return layS()}
 D.active=s.a;IPV=s.ip;STATS=s.st;SBK=s.sb;QP=s.qp;const v=V();JSON.parse(s.v).forEach((x,i)=>{if(x==null)delete v[NVK[i]];else v[NVK[i]]=x});if(!v.filters)v.filters=[];
 document.body.classList.toggle("stm",STATS!=null);qSet(s.q);q0=Q;save();render();if(s.jm)JLM.re(s.jm);posPut(s.pos);
 /* 上面有作品頁或視窗時，後面那一頁不動，兩層一起淡入會疊在一起看不清楚 */if(s.pk&&find(s.pk.id))pkPut(s.pk);else if(!s.win)push(-1);if(s.win)s.win();
 if(s.f&&!s.pk&&!s.win){const f=[...posRoot().querySelectorAll(PSEL)].find(e=>posKey(e)===s.f);if(f)f.focus({preventScroll:true})}layS()}
/* 作品頁直接回到原本的樣子，不重新從下面升上來 */
function pkPut(p){const sc=$("#scrim");peek.style.transition=sc.style.transition="none";openPeek(p.id);PKB=p.b;peek._rwo=p.rwo;peek._p1=p.p1;peek._pl=p.pl;renderPeek();peek.scrollTop=p.y;void peek.offsetWidth;
 if(!noMotion()){peek.animate([{opacity:0},{opacity:1}],{duration:140,easing:"ease-out"});peek.animate([{translate:"-48px 0"},{translate:"0 0"}],{duration:460,easing:SPR()})};requestAnimationFrame(()=>{peek.style.transition=sc.style.transition=""})}
const pkFrom=(id,back)=>{openPeek(id);PKB=back;layS()};
closePeek=(base=>function(){const b=PKB;PKB=null;base.apply(this,arguments);if(b)b()})(closePeek);
const navRen=(a,b)=>{for(const s of NAV)if(s.ip===a)s.ip=b};
/* 換分頁時記得每一頁的位置；再按一次目前的分頁就回到最上面 */
goView=(base=>function(id){if(id===D.active&&homeV()&&!SELM){if(scrollY>0){posN++;scrollTo({top:0,behavior:noMotion()?"auto":"smooth"})}return}posKeep();NAV=[];SBK=null;base(id);posPut(Y[id]);layS()})(goView);
openStats=(base=>function(){if(STATS==null){posKeep();SBK={a:D.active,ip:IPV,q:Q,pos:posNow()}}posN++;if(SELM||SEL.size)selEnd();base.apply(this,arguments);layS()})(openStats);
closeStats=(base=>function(){const s=SBK;SBK=null;if(s&&s.a===D.active&&s.q&&!Q){qSet(s.q);q0=Q}base();posPut(s&&s.a===D.active&&s.ip===IPV?s.pos:Y[D.active]);layS()})(closeStats);
/* 開始搜尋時從第一個結果看起，清除搜尋後回到原本的位置 */
render=(base=>function(){const on=Q&&!q0&&STATS==null,off=!Q&&q0&&QP,k=D.active+"|"+IPV,p=on?{k,pos:posNow()}:null;const r=base.apply(this,arguments);if(on){QP=p;posN++;scrollTo(0,0)}else if(off){if(QP.k===k&&STATS==null)posPut(QP.pos);QP=null}q0=Q;
 /* 目前的關聯頁被刪除時，已經回到關聯，之前的層級不再有意義 */
 if(NAV.length&&!IPV&&STATS==null)NAV=[];if(!peekId)PKB=null;layS();return r})(render);

/* ---------- 返回鍵和從邊緣滑回：一次回一層，不會離開網站 ----------
   每一層都有自己的返回紀錄，連續返回時瀏覽器才不會跳過 */
var layT;/* 重新整理前先停下返回紀錄的整理，兩個一起跑會互相中斷 */function reLoad(){clearTimeout(layT);location.reload()}
function layS(){clearTimeout(layT);layT=setTimeout(()=>LAY.sync(),80)}
const LAY=(()=>{const want=()=>NAV.reduce((a,s)=>a+1+s.d,0)+layN()+document.querySelectorAll(".modal.open,#pvm.open,#cf.full").length+(SELM?1:0),at=()=>history.state&&+history.state.cp||0;let cur=at(),skip=false;
const mode=m=>{try{history.scrollRestoration=m}catch(e){}};
const up=()=>{if(IPV&&Q&&STATS==null&&!SELM&&!peekId&&!document.querySelector(".modal.open,#pvm.open")){qSet("");return render()}
 if(NAV.length&&IPV&&STATS==null&&!SELM&&!peekId&&!document.querySelector(".modal.open,#pvm.open"))return ipBack();document.body.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:true,cancelable:true}))};
addEventListener("popstate",()=>{const n=at();if(skip){skip=false;cur=n;return layS()}let k=cur-n;cur=n;if(k<0){skip=true;return history.go(k)}for(;k>0;k--)up();layS()});
return{sync(){if(skip)return;const w=want();try{if(w>cur){mode("manual");while(cur<w)history.pushState({cp:++cur},"")}else if(w<cur){skip=true;history.go(w-cur)}else if(!w)mode("auto")}catch(e){skip=false}}}})();
{const later=layS;
/* 焦點：打開時移進視窗，Tab 只在視窗裡循環，全部關掉後回到原本的位置 */
let had=false;/* 疊著好幾層時，最上面的那一層 */const top=()=>document.querySelector(".alert.open")||[...document.querySelectorAll(".modal.open,#pvm.open")].map(w=>[+getComputedStyle(w).zIndex||0,w]).reduce((a,b)=>!a||b[0]>=a[0]?b:a,null)?.[1]||document.querySelector("#peek.open"),box=w=>w.id==="peek"?w:w.querySelector(".mbox")||w;
document.addEventListener("focusin",e=>{if(!e.target.closest(".modal,.pop,#peek,#pvm"))fcLast=e.target});
const focus=()=>{const w=top(),a=document.activeElement;if(w){if(!had&&(!a||a===document.body))fcLast=fcLast&&fcLast.isConnected?fcLast:null;had=true;if(!w.contains(a)&&!(a&&a.closest(".pop"))){const b=box(w);b.tabIndex=-1;b.focus({preventScroll:true})}}
 else if(had){had=false;if(!a||a===document.body||a.closest(".modal,#peek,#pvm")){const id=fcLast&&fcLast.dataset&&fcLast.dataset.id,t=fcLast&&fcLast.isConnected?fcLast:id&&document.querySelector(`#out [data-id="${CSS.escape(id)}"]`);if(t)t.focus({preventScroll:true});else if(a)a.blur()}}};
document.addEventListener("keydown",e=>{if(e.key!=="Tab"||e.altKey||e.ctrlKey||e.metaKey)return;const w=POPS.length?POPS[POPS.length-1]:top();if(!w||!w.querySelectorAll)return;
 const L=[...w.querySelectorAll("button,a[href],input,select,textarea,summary,[tabindex]")].filter(x=>x.tabIndex>=0&&!x.disabled&&!x.closest("[inert]")&&x.checkVisibility({checkVisibilityCSS:true}));if(!L.length)return;
 const a=document.activeElement,i=L.indexOf(a);if(e.shiftKey?i<=0:i===L.length-1||!w.contains(a)){e.preventDefault();L[e.shiftKey?L.length-1:0].focus()}});
const mo=new MutationObserver(()=>{later();focus()});for(const w of document.querySelectorAll(".modal,#pvm,#peek,#cf,body"))mo.observe(w,{attributes:true,attributeFilter:["class"]});
for(const w of document.querySelectorAll(".modal,#peek")){w.setAttribute("aria-modal","true");if(w.id==="peek"){w.setAttribute("role","dialog");w.setAttribute("aria-label","作品")}}
later()}

/* ---------- 手機：每個視窗都能抓著上緣往下拉關閉，和作品頁一樣 ---------- */
{let d=null;const at=e=>e.target.closest&&e.target.closest(".modal.open:not(.alert)>.mbox>.ptop,#pvm.open .pvb"),end=e=>{if(!d||e.pointerId!==d.id)return;const{b,p,v}=d,y=e.clientY-d.y;d=null;b.style.transition="";
 if(e.type==="pointerup"&&(y>b.offsetHeight*.3||v>.5&&y>16))b.className==="pvw"?pvCancel():winOff(b.parentElement,true);requestAnimationFrame(()=>{b.style.transform=""})};
document.addEventListener("pointerdown",e=>{const p=at(e);if(!p||e.button||!compact()||e.target.closest("button"))return;const b=p.parentElement;d={b,p,y:e.clientY,ly:e.clientY,t:e.timeStamp,v:0,id:e.pointerId};try{p.setPointerCapture(e.pointerId)}catch(x){}b.style.transition="none"});
document.addEventListener("pointermove",e=>{if(!d||e.pointerId!==d.id)return;const dt=e.timeStamp-d.t;if(dt>0)d.v=.6*d.v+.4*(e.clientY-d.ly)/dt;d.t=e.timeStamp;d.ly=e.clientY;const y=e.clientY-d.y;d.b.style.transform=`translateY(${y>0?y:-Math.sqrt(-y)}px)`});
document.addEventListener("pointerup",end);document.addEventListener("pointercancel",end)}

/* ---------- 同時開著好幾個分頁：另一個分頁存過，就換成那一份，不會用舊資料蓋掉 ----------
   目前的畫面、篩選和排序留著自己的。還原記錄屬於舊資料，一起清掉 */
{const adopt=raw=>{let d;try{d=JSON.parse(raw)}catch(e){return}if(!d||!Array.isArray(d.items)||!d.schema)return;store.last=raw;
 /* 正在加入作品：預覽裡剛新增的關聯還沒存，帶過去 */
 if(PV){const o=d.schema.series.o,have=new Set(o.map(x=>x[0]));PV.sch=JSON.stringify(d.schema);PV.h=[];o.push(...P("series").o.filter(x=>!have.has(x[0])))}
 d.views=D.views;d.active=D.active;D=d;HIST.length=0;for(const[s,k]of[[NCI,"ncx"],[NCP,"ncp"]]){s.clear();for(const x of D[k]||[])s.add(x)}
 if(peekId&&!find(peekId))closePeek();if(IPV&&!P("series").o.some(o=>o[0]===IPV))ipBack();else render();if(peekId&&!inPeek())renderPeek();loadCovers()};
const look=()=>{let r=null;try{r=localStorage.getItem(KEY)}catch(e){}if(r&&store.last&&r!==store.last)adopt(r)};
addEventListener("storage",e=>{if(e.key===KEY&&e.newValue)look()});
/* 背景分頁可能收不到通知，回到畫面時再比對一次 */
document.addEventListener("visibilitychange",()=>{if(!document.hidden)look()});addEventListener("pageshow",look)}
/* ---------- Jet Lag: The Game：勝者、戰績和頒獎台。只有這個系列有 ----------
   作品欄位：jt＝分隊（全名），jw＝贏的是第幾隊；jw 是 null 表示清除過。沒有這兩個欄位時，用下面內建的結果。
   內建的只有 Ming 看完的季。沒有的季不要補上勝者，會劇透 */
const JL="Jet Lag: The Game",JLP=["Adam Chase","Ben Doyle","Sam Denby","Toby Hendy","Scotty Allen","Michelle Khare","Tom Scott","Michael Downie","Amy Muller"],JLCORE=JLP.slice(0,3);
const JLN={1:"Connect 4",2:"Circumnavigation",3:"Tag Eur It",4:"Battle 4 America",5:"Race to the End of the World",6:"Capture the Flag",7:"Tag Eur It 2",8:"Arctic Escape",9:"Hide + Seek",10:"Au$tralia",11:"Tag Eur It 3",12:"Hide + Seek Across Japan",13:"Schengen Showdown",14:"Snake: South Korea",15:"Tag Eur It: All Stars",16:"Hide + Seek United Kingdom",17:"Taiwan: Rail Rush",18:"Stateside Scramble",19:"Japanorama",20:"Hide and Seek: Expert Mode"};
const JLD={5:[[[0,1],[2,3]],1],6:[[[0,1],[2,4]],0],8:[[[0,1],[2,5]],1],9:[[[0],[1],[2]],0],10:[[[0,1],[2,3]],1],11:[[[0],[1],[2]],2],12:[[[0],[1],[2]],1],13:[[[0,1],[2,6]],0],14:[[[0],[1],[2]],0],16:[[[0],[1],[2]],0],17:[[[0,1],[2,7]],0],18:[[[0,1],[2,8]],0],19:[[[0,6],[1,2]],1]};
const JLPH={"Adam Chase":"https://static.tvmaze.com/uploads/images/medium_portrait/476/1192248.jpg","Ben Doyle":"https://static.tvmaze.com/uploads/images/medium_portrait/476/1192251.jpg","Sam Denby":"https://static.tvmaze.com/uploads/images/medium_portrait/476/1192247.jpg",
 "Tom Scott":"data:image/webp;base64,UklGRgYJAABXRUJQVlA4IPoIAACQRQCdASqwALAAPqFInEomJKKkqhUcOMAUCWMAxQzs0zX9rv/qnKYWP7LFT2CQ7TVo0JdLBGVyzPZGHiTehpeVFGR/Wo5jSuo/hU56InaAWc0OI8gqQxllTZZOQmK8edwg3qwavxiuSeY81xR0EYeEcVU9dBwmw3pIpJi5JjURhf1Wt5WcQaOgVp19gJLoew+dX8JiVqfbzNtrF+zi9ak/6flRXxy54WwnVTqv9nxnwiNbD61X9RcLSi2nQcxyzZ3OigU8ybkxmUjuKJ+ny1E9CPL0pUp5Q581Wf6BinvJ4HtanMBzfS3T6iuSAZF+lLq1uPLUzmlzUNv1bj36w0op83v6P7tZk6Fn3kXt6YFsBp3zpvRHdozEjOOkrq2vQz+Sm4ZEyQWHl6WVTQvflrvNQiVgASoLhzlyyuoqrIWBqCIuqFOsIU9PYYzxszpLBFCobfgia71S5TYgE0J13D3ao3cHedSo0KYCEfuMfu7aM5zPoQ0aXGAu6Z6lV0tJdGKIURmne7BEHSOltfhnA6jZ96dZRcKLSMH4KUK+0QlTTODlVyczuV0yJtXusj3OCHaJb0YtLPrT8hLG+MAHsDkPf22yzlA5yAUeGFeRlvzW+nrvKrqeN83Zoz5s0OTs3IiBhoPZFSerw19n66Yxg3rnuDI8C5IXzKuAQT1wa4ttZDFaxDxLaer6Vpdwtmxr3doJZRXbdzNlSAx2aAbCDWByNnZ6+GkVaCyMt1LaUel1yszQFiBAAP7xaDM9r7kbkvPjYxqBU2buSCr20FW65wcXqXPXPgXTD/5oIQzEXKxZqz/iiiyvGVcaO9zsw3N5X8Mpcv7vnZFPX6+Ii0HpT8W4q8lsVmWHX0jusVgHLQZO+7zh/j7ErNW5IQkj/Q7TG3JDn/GerYgAL7xaIEmRqE41/Lwq4pjKB7R+3YqAwDmnjEzjMVbbrDRL2lTDzV4mR3oIBtdcprQ5q7NK4WltIZu0L8B9cD9pr8aDUmuCzmtve66yVoHtBrFoh6F9CS6L1UsoHImNiLX4p48gRpUs8JbP2TiQmkdEL797EC1rC3yoW1irLeXpr9zAcQS2aqm8o1/FQ9G21c1SIY/isI9Jr/fzeAmKtYXVxQVI4boajF5sib3iz4b/kD7Ihs0ZXEUfmOAFSHHxTBWPTgrE7cJQ+UluAFGhy7zcA7S9yKtPV3EAqiR/o/tJqqJa5xkiju0PQuN34Ub9R+n0MRhR/yTTb3j8B+2l7WFEIz7nd8xvCAGhQBDS2B6k66y8o6PGWu81T3RV+ny1aafoS4Fz9vRIfRCTmX33KkriBo+DDBPV4AGfC7bUmtxH3RzkpvxznvfCZA/ygRKczOp5ptUDhxCnBh+/qGhN1v5j4IRG/AVy/lKtqTKR1yyXGjFF8w9mndIuQIq6cergvFSieWycdiQaw1A1r/9bjO9MXJREdx+0tl9d9z5YCnoe31Y7ctIEdJSiZu0y3kRbGcAddCFS82sLT7U4SKHdPAHGv64szeCoQukiLqbF9vg5IKsR8yB0oIzY/6eodvexDcpQIufhFsA7RM1H+2WGbO4T6WqeWdg+aCFjQUyG1TRn0Mf7Di81QZgeDK4yOdGkW+HO+J677LzdhNWo0mQihG7UbkAK0b0mETx6cc/YBc7Udizoiwinh/IyZ2758xXS+sgq6X8o7+ZdvmpNk/o+oLB/o3gqVht6jBv2Cen0qdDFpzwELopwBEL28pPkdppGmtQdRdlvRLKRMPMOOH0JXb2KXdui1bqXgQqHHgy+HVlZb1XdCQXMHrI3JzsUtuqCm5yya/8jB3VuFejKL24YCa7uTcKmfGhswwJfX1c7EzBToc1DlX+lg7oWCAonjcqDZDXhjzA1L4dZfldIjfff9qIrCSH/45oG5DH3EOo65YbCJQofyMZNmpJ3t5gMUMbz1y0mIJBPk3v1UQsuw5qRYfGg9zxTV1SUloGBKDNUXnsj0TDUBDThlUBNzq69noTfRwu11nHC60Y8IARSRgC1XvRaCxvQil+/Ud74WgQpYtDOr4+QPDqmT0a0mJmBfhHns23kt4upE1V34aCIhy+RTSwVjQ59uMwFK0IM6ggsUbNc2ote/lSBxaNzwwbK8lOagv4DW5kUOf0OcgE//DYX2U/RbU7yLCfpg7IXRNVkT4sEzs9iSf1ahLhGxBCG84352iBB0eklMIzQz30FKyboOC5zXNr/Ec13z+WhnT6TD+r5+5fq460zsmFMFbi44LortHcwx9DWlQ5eRrx1qNkdWOZunVZL5Rr+PGRB0H3d9GpAPLqNMfanD1xZAPxFecRDhL9db/ykdI9aOQ0qu+POEAra2dhv8hUbdqjryX1CE/yKGN0b/Rf5Ls3BTw68gZkWTp7G0cVzUEvU8IPU9dkh/3hllMblQzr9FMPTjsvhOS5vqYEtH2wCzLWA/5b/QrLUH1K0wrlSodi8yNxSYfepgnzquYujDm7Xc6yDMrg9qsW9ClMTBTjUvLIHhGPDWqFeLSGfR+nbHEPLK7Jv07/iha1xHtjsWmjQFeLMvf9k16PL+Mh892AClqZngV3/SSUzNt9t9TIPMAXk6UnhBnUxngA0BrSrF4NQsyPzSYnPeu1+C5p3C9A2+UTKM++GY9coM00lCiU6fmwfS82DgIkWTVzUShanY6J6JqRycg/aJrkayYRCYaW0EN+0fhtFvueCZhMiag96QjolTgQDcSr5ADEGgktx8hdl0jBzVI1nr9sYn+AacJYsJ3xWM8cBrV2jalIiYuNYMgcjKbVuM032VDuNo4WG6JTLgN1qrvySj4awQeNlIZ8JNhlXqkkbrKo1kpFKrJfdBM8xMfNjkM/xMKiQWeQImNgLHkjdUSrXf5sVSXm1wEkraf6lNMPFBmGcQ1cLEmPzIe0I3dpCVmh03BJFVZibisWwHKo//uzKcALnt8QwoDZj8hvXMn2G7OSmSTO5cThBp/v4bAF79SvviUwVoOZzaoFXi4BpJYVpfilLAy/levGHSPx3Sc1RwDMOAMUot4tgPysCrjapax80ErH4aik6MuxjpP533RsuBAsfHvUSgAA=",
 "Toby Hendy":"data:image/webp;base64,UklGRqgOAABXRUJQVlA4IJwOAAAQSQCdASqwALAAPqFCnEmmI6KiKpIOgMAUCUAY+321a/UpHfcwQ3BDsn+otVW/LvG51JjlHI7bbAuYiPuptxRetDuXSjllsww1b7uCGz0ZrkAP3xbYcRbAwfavEu0QldvGS0BDcJ2qJyZZ7UGiigC/7S9FIsgYURRFmduss1sUhWqHupnD7tko8nTLoN898c+iso3AmA42r8MxDw2GZspDHbK46eadQ1TPy0RKk6lMZCtEmqg+4UteTZWTkpQv1c5PVFLm8tbN8VVMMWZmPjo+ffV0Tib5TrPf1e1fFB7CvOiY/c7X9eZXfHDf0WxJQGsHZCW3G9z12L0BnKa+bYDs6eUgSyha+cc3zbE0L11zPG9EVzD5qKLt6m+qOv60AfVhWyHxgs5/6wTe3yIU17Swc17G+ZNfi97ssw6DIU7MDtLhVd3DAMGcZtORm1yyMJLv49t8Gq3fuRMv0E6f+C8Ejuj0y1z+KfR8thbXNuiSF5ThO7wJxOkEMdAhJoD9USdgpXRazbn7bk3y7C6MBMVFPBpBDzHFS5uQar4MKrBbHnlr/j0x8pL35pKWC8kiLAak4ag5e3i7nbco1C/t9GdwJaqgWsc/YzGreFM+BvnlsWMcGRlPXOtNMHg3VDPAaoDmpKoawavAG4MUPFvn2HBfXwssFBQpPJK2SkuaDXOcCRH2JdIKfFyDl5yxQk0w0EUOxinXTF2Q+EWred3aJjLJNPmvf53WUQU7OdpuIy0OEk++F2Wz7dG+1RCcXUg2/KTa2RtSQio6HCdJKYjVaXbhgAD++tcOCjWv7RFVb/6o0dmDMzCRnDYxLSGAxvvmUSiG3YrrsC6wHa1ANh94UnR6UOSnyu+mLzSaum3R/v/IXTU2Tfut3MuuFjzEvInuB4R5BeZjUbixo03tgOPDFRNS2zWkzHTTJaT558H9v4Q3JaonyAhJB5eGcbxJDHefUVM0SDqN+d1xd3kfx/EL+qnp8HHbWNAVdeG+p3e419XBhYiI4m1ckYlTf1fT0AlEe9iDzHjAnE9h2O6geybJ1lmopAgJsu0ID6jJFGDtH9Qz8q6GEF/cPXDhtt3IgAjViSiIwU0WkB6QI874yU+7ZxXQKS5UiV/1p9vq8DUttjhDouhfeogJLNn1yPKV6mtw1ADQ20OSVrC9tplE2BYSGm1sh/4AIXCYy4WiPr6MzD6liyMKTdfZC2d508rStOTJqHz2c8U2GMja586fVlTlssgOiD4+ywTLDa49Dl//r/2Kiy042B/Ed9h5WcHyDX/xVcqy+lvFLsVvbIoW+QaWRSpI4qu4wYmQwmZH0x8w6Pr3DJ3XurHWjdH+taKHu1DXZ8PUzXGq8NI5X/nDClmnfenMK2+NJhWmeb2bzaxyrQWINxTcIl3jV8iVe6y3wZXE6fhw5d8kANVjR+rgNbWUsqs/ryjhx5yjojTGnSkPPXHIHtXioABlyEa5C8XHDDbjt3SZ+IXyGeEcVi0km4p35g6y0sz8uxuRzpUHmIq1OCLZuxdgxI8LY/EE9Q87Q9TGGZ5eFnBsk/6cMHQwqq1ZPy/dzktHGNVuSLa3EKhVKxymYjgiJbXRNCoxaxSQ2qtWAUr+788J1XWcLwdTXgmnw6lI+6BMnoQBFda76ogXR34+VX4TDrwJtBKcjQ0TVwFIXf8e7H1sc4bTP7el4GRaZnNQu4M41RF6IuJJijfgCpv8wVO5q6WSiDOYRwqgGWwYTRpt415ozDeObT3lJWAVemiI+WqBJQEgPi9ebQNsmfv8WZI8ITk4edBm+tRqxp+gfiTSfYoYXB8HeVEHbTc6HWwvuNVTzXohsP4NULdP5R9+umlYM3OVuG8dqQzPiAWT5Qa0WapAwsJzf4+w5Jc7FE97KR9nDEBeVx4pDpK3LbhAZfyx0s+uBamRo6Uh4C6/WzqXOX/+lKegxchQ6bb1DsIUicsyVq+tryGRG7CZL5dWDqA64uBsWpYeQ+tehmk+sASsaF2EDsHWHKWoVcBZORvolPUwY289DPWT2eS7ijY3TM78tt2r8R16FxH7mLJOK0Ao2uQ5lnNBA8MEMg7qGqje2lW30EGg3crpEd6k2UBBxJfn599IjBlRVpIvk0B9tSoOWBKaMIAR/vZGXcYVojrlQf0yq/byWULZvNUhMBPNfsdWpiQI9KVugxdT1PSvOq1Rq+Xb3sIxXMWE1NTgQmmZz+VI/LVtkEUXMsMP/q0wTfcas3m6noWttPHUUmvqmbzsj1jmffvu6HU05qrHw+g5XdPUkEh7Orh3vs2MeHhs+bHNo2FfIFZldE0oGT7xUmAQeCbgdZaM38c5Vkyjb4Ph2QrXdaYSjXOjV+xY5q2aFqXpr8SIgnWEIRTmQvYmcRbxVnPFJPbeXcr9P5mKml7U8V8kxdkuP7xGNBiHQeK/xODhouH5sxwRoHT7QTuwHAsSuY34pUHZWs3heMGODB0Eo6k8IGCdo3JBlw9AU9RHnkzJPmoBkbLrz8a9ez7Iet5a+f6LYRYaKdUNvLSQYfTy1u2p/HTX9RrCnBlhhQ1Y9l3w0hHRvAszf1qJ0mE0DiXShUPTPFuxLrv6bwDOtJwicyNrTUv05lySBrE365QJmxdm7bavPP65Og4TJ1yixnEUumCHJ7y7SyfkNLC/WW3utK8JrWK+SZW/8JBtOPSNcy4H8qBbAqltyGU/DbjW8VyIeotzb9x7JfeMg0O829DSZJi3hppmS7PUz+9S/sW7VYYttd8Hugtr3jcUgdXd8XofwzE14Z4AiBUFg9ysjzMK2omzMStZzdc8Vq9W5czoO5qhTFOkQD+hCFPAiizcPCl9c008CF6mydOdG1fK8qD4bz3nh/jGIVhBqNNuOP45mr6YIXe95KY1BqmixF+2MTO8OQSYijxKRB/whEectHA32Gwdy/Fd2YUpAGJ3mKqCU28VktaTEo7QiIg30+kMxWbybMBuxwu8AX+OQE97fDdFn6AzFi3EENfSLXd6JRzL9k25pZx2AAMDyCeJVN3KFrrVwW57Lv1mtOTDAMKu7SWlzZLlSnSjh18Suy6nIL/50bI92yfw6qcrpinC7NM5treLsUTPmPLuSDCarc+UeNKjbGRkeu7jNsTlvuW8+xmwLMY8UN3SdPoBv2AAaYGp1M7Ss8wiDqD5hrY3rOGC4EKZx8QTPztr2nb3+FD9r3DswbP6B53bJvc9guhyVUqMPATyQpcTOJJ9GdJFxRWefuBpWp2KNwu5/1cCxUhEbxhjIHcP/iyn+r0ISdH61joCErE9hz+sfeO1zVeR+NlciTABBpzUcd1MO+eK3XlEvypNNsDy11IYpD2V9vN5RDXrcbQ5+rQVBjsWUnJHTSsqrCm+xpr4//Bk9AHC3pee3E47PM2gJ0O2jnDmb8OaWyVr0BEO3ifgSYvwhTeCx0TNer1B4KUaFZHmpz4S/+o5LljdhBd4kpheZ496N9IwrjyvwKQKqR0v/0AH6y+TXtb92YiGWsi25+6KVaZyKIFpPBfIAVVnbtIfHqm1dDzh/k1QDZSMMkArPmsJlT4mh2VaccpxCGNpIMvAP/ueaILvIqdd18Z6eReLFb26nBYI57JQuCojmk2fUqJyrnrJfnvhlJQDQmi39B4jznyoRt04xv7zDVkXVtLomQR1EFy4hQ3KPEKOli3evjzbKck2AwwSdEBcmZodkvWHe9j4UmeKW6eLMBn6JiLkcDVVaLNsy6HAyGcB8z4zqyTSdNH0g7Ny67f+dXMtHe1VRTfXTiqXSKygj2JvWTHuENGEXLfZxF7HAdyz4x/AOhaL3TARccTiotq0560rTmP622f3OXQoiRvweSQAwLsSmB6Y2TW5eGmQy02+YAXiN7jxOl+gbv0qPfiW0pJWZ+QqXXyhwGIZM9Of95lfoPcq1H05hHyo6WXwCXVR8xmHLmuyNLmg/E9EpRHaA1L6CiLzAjaDRuLKRkBLJEtCTr2JIXEeorsy6FwhzCPcIurIjJWUFibxM9oROQ8woXa4AN665svDj+iomZpPXzmuFfBTxra8nT8HNFJsuwcs7YyvQvKhjkKzjXZMY8UCNMWIZV40oK446JUDeSU2rzi0kmmN4eP71IpQeuX4189oiZVVIA09246LdBpf3B42j4ATJhkIFVmIpfZLGpynzOhee+MAvrX6H/KG5uoP7cInCMzzZ9AboKWaJT5ILXr8cHrVo5vvAT+D4pixqQMxB+6cnpyCgXheCOC9jK8k7Gsry0t1ZD6o0AF69jycr+s78LdldDwV9Eh6fonj2myfI3wUyAR0H79AYr+AyjocCAGyzJInmzbUZIBFgAPDalg5FWNDC28PgM8aSN/ict2Z6ZBB1BMfnx6xWBPDR3MaSa4/szkPDIrYE1QNuE47x1p8wqUsidUpQCONgqunnvuZXwAdARwymQs6XrbT2W5UslnZGhmdxFGlOCrfPIiDfeqLzdZTIM3HRfBX0Kd3ugkubDLZ0a9NoLJ6SQwBY/MoQyJ8Mt3kbUN6sL0N7qwxw82HwiaQCk5ks3gj1krRyTMEnm46VT97P69VVv+CYKe8bpRfSORYJ6a721TJxGWyRW8hCyzT+TcveMRCiFp4odtP5viu4k7Uv8UQ3siYoIY0h9MR5ZKT8Xcn9mqXeC05mnA87eK1D3bke2DTZTAtJm1C0pkStots6+Hh6YK8bD11jJH+GQRn9qI9ykrudHs2tRRzVgM5fFslH9YAA8SJXq1yEwN4HZCvXV5rb+FYKtfvQ2x6+zDs9yztUZdRkvTPLxjCPK5KgRVJVAB7i+zPNr3m2Ze+8wncYaC6VdIA/rzGHLbGRhCzu7+eQlvq198o1J8SFOIE7G9A4whgkWwsZ2qObrIPYmatIMi1fKd7yzXS2Ma0BY3n6VT/WdtOzd9jB3nlPImk4br5ohB5F1vm3AGn7Kfg8PCU9XDcnhIO3OvEvbb9+DEREQ7k7GXWa8Mm0XQqVwyElAkxCijbeAFJ7Ytg2ym/go/EKLepyQAAAA=="};
IC.p1='<circle cx="12" cy="7.8" r="3.9"/><path d="M4.6 20.2c0-4 3.3-6.4 7.4-6.4s7.4 2.4 7.4 6.4z"/>';IC.p2='<circle cx="8.6" cy="8.2" r="3.5"/><path d="M2 19.8c0-3.7 2.9-5.9 6.6-5.9s6.6 2.2 6.6 5.9z"/><path d="M14.6 4.9a3.5 3.5 0 1 1 1 6.7M17 14.1c2.9.5 5 2.5 5 5.7h-3.4"/>';
const JLSVG=`<svg viewBox="2 0 60 72" aria-hidden="true"><clipPath id="jlhc"><path d="M29.2 4.7a6 6 0 0 1 5.6 0L55.4 16a6 6 0 0 1 3.1 5.3v29.4a6 6 0 0 1-3.1 5.3L34.8 67.3a6 6 0 0 1-5.6 0L8.6 56a6 6 0 0 1-3.1-5.3V21.3A6 6 0 0 1 8.6 16z"/></clipPath><path d="M29.2 4.7a6 6 0 0 1 5.6 0L55.4 16a6 6 0 0 1 3.1 5.3v29.4a6 6 0 0 1-3.1 5.3L34.8 67.3a6 6 0 0 1-5.6 0L8.6 56a6 6 0 0 1-3.1-5.3V21.3A6 6 0 0 1 8.6 16z" fill="#F6F4F1"/><g clip-path="url(#jlhc)"><g fill="none"><path d="M0 43.8H10Q25 43.8 25 31v-3M64 43.8H54Q39 43.8 39 31v-3" stroke="#E5482F" stroke-width="7"/><path d="M0 40.2H9.5Q20 40.2 20 30.5V28.5M64 40.2H54.5Q44 40.2 44 30.5V28.5" stroke="#F58A3C" stroke-width="4.6"/><path d="M0 36.2H8.5Q15.9 36.2 15.9 30V29M64 36.2H55.5Q48.1 36.2 48.1 30V29" stroke="#FBC36B" stroke-width="4.2"/></g><path d="M32 7.5c2 0 3.2 2.3 3.2 5v7.3L48 27.2v4L36 28.6v5C36 42 44 47 64 47v25H0V47c20 0 28-5 28-13.4v-5l-12 2.6v-4l12.8-7.4v-7.3c0-2.7 1.2-5 3.2-5z" fill="#1E2D3D"/></g><path d="M29.2 4.7a6 6 0 0 1 5.6 0L55.4 16a6 6 0 0 1 3.1 5.3v29.4a6 6 0 0 1-3.1 5.3L34.8 67.3a6 6 0 0 1-5.6 0L8.6 56a6 6 0 0 1-3.1-5.3V21.3A6 6 0 0 1 8.6 16z" fill="none" stroke="#F6F4F1" stroke-width="4"/></svg>`;
const jlHas=i=>(i.series||[]).includes(JL),jlSh=n=>n.split(" ")[0],jlNm=a=>a.map(jlSh).join(" & "),jlP=(w,p)=>p?Math.round(w/p*100):0;
/* 第幾季：原名、片名、備註裡的 S20、Season 20、第 20 季都認得，放在哪裡都可以；系列名稱後面直接接 20 也可以；沒寫季數時用季名找 */
const JLNO=/(?<![a-z0-9])(?:season\s*|s)0*(\d+(?:\.\d+)?)(?!\d)|第\s*(\d+(?:\.\d+)?|[一二三四五六七八九十]+)\s*季/i,JLN1=/^[\s:：\-–—]*0*(\d{1,2}(?:\.\d+)?)(?=\s*(?:[:：\-–—]|$))/,JLRN=/jet\s*lag\s*[:：]?\s*(?:the\s*game)?/ig;
const jlCn=c=>{if(/\d/.test(c))return+c;const[a,b]=c.includes("十")?c.split("十"):["",c],d=x=>"一二三四五六七八九".indexOf(x)+1;return c.includes("十")?(a?d(a):1)*10+(b?d(b):0):d(b)};
const jlKey=t=>String(t).replace(JLRN," ").toLowerCase().replace(/united kingdom/g,"uk").replace(/new york( city)?/g,"nyc").replace(/\b(across|in|the|and|tag)\b/g," ").replace(/[^a-z0-9$]/g,"");
const JLKS=new Map([...Object.entries(JLN).map(([s,n])=>[jlKey(n),+s]),["hideseekswitzerland",9],["australia",10],["hideseeknyc",13.5],["snake",14],["railrush",17],["hideseekitaly",20]]);
/* 片名裡其他位置的數字。Eur-It 2、Battle 4、Connect 4 的數字是季名的一部分，年份和集數也不算；有好幾個時，後面接冒號的先，再來是最前面的 */
const jlAny=x=>{const l=[...String(x||"").replace(JLRN," ").replace(/\b(?:eur[\s-]*it|battle|connect|part|episode|ep?)[\s.]*\d+/ig," ").replace(/第\s*\d+\s*[集部話]|\d+\s*[集月日天]/g," ").matchAll(/(?<![\d.a-z$])0*(\d{1,2}(?:\.\d)?)(?![\d.]*\d|[a-z])\s*([:：])?/ig)].filter(m=>+m[1]>0),m=l.find(m=>m[2])||l[0];return m?+m[1]:0};
/* 原名優先：原名裡有季數或季名就只看原名，標題可以隨意改；原名沒有時才看標題，最後看備註 */
const jlNo=(x,note)=>{if(!x)return 0;const m=String(x).match(JLNO);if(m)return m[1]?+m[1]:jlCn(m[2]);const n=!note&&String(x).replace(JLRN," ").match(JLN1);return n?+n[1]:JLKS.get(jlKey(x))||(note?0:jlAny(x))};
const jlS=i=>jlNo(i.orig)||jlNo(i.title)||jlNo(i.note,true);
/* 季名：去掉系列名稱和季數。同樣是原名優先，再來是標題和備註 */
const jlSub=i=>{const f=x=>String(x||"").replace(JLRN," ").replace(JLNO," ").replace(/[(（]\s*[)）]/g," ").replace(JLN1," ").replace(/^[\s:：\-–—·|,，]+|[\s:：\-–—·|,，]+$/g,"").trim();return f(i.orig)||f(i.title)||f(i.note)};
/* 找封面：一樣用原名認出的季數，不受標題影響 */
cvView=(base=>it=>{if(!jlHas(it))return base(it);const n=jlS(it);return{...it,title:JL,orig:n>0&&n%1===0?`${JL} Season ${n}`:JL}})(cvView);
/* 一季的結果 {t:分隊,k:贏的隊}；沒看完、清除過或不知道時是 null */
const jlRes=i=>{if(!jlHas(i)||i.status!=="已完成"||i.jw===null)return null;if(Array.isArray(i.jt)&&i.jt[i.jw])return{t:i.jt,k:i.jw};const d=JLD[jlS(i)];return d?{t:d[0].map(t=>t.map(x=>JLP[x])),k:d[1]}:null},jlWin=i=>{const r=jlRes(i);return r&&r.t[r.k]};
/* 系列裡的季。同一季重複加入時只算一部：選過勝者的優先，再來是看完的、正在看的 */
const jlIts=()=>{const m=new Map(),v=i=>i.status==="已完成"?"jw"in i?3:2:i.status==="進行中"?1:0;for(const i of D.items)if(jlHas(i)){const k=jlS(i)||i.id,o=m.get(k);if(!o||v(i)>v(o))m.set(k,i)}return[...m.values()]};
const jlA=(n,c)=>{const u=CV.get("ip:"+n)||JLPH[n];return`<span class="jla ${c}" aria-hidden="true"><em>${esc(n[0])}</em>${u?`<img src="${esc(u)}" alt="">`:""}</span>`};
/* 封面左下角的勝者頭像，游標移過去顯示名字 */
acard=(base=>function(it){const h=base(it),w=IPV&&jlWin(it);return w?h.replace(/<\/div>\s*<div class="acn">/,`<span class="jlo" aria-label="勝者：${esc(jlNm(w))}"><span class="jlof">${w.map(n=>jlA(n,"c")).join("")}</span><span class="jlon"><span>${w.map(n=>tx(jlSh(n))).join("<br>")}</span></span></span></div><div class="acn">`):h})(acard);
/* 戰績 */
const jlRec=(l,n)=>{const g=solo=>{const p=l.filter(r=>(r.t[0].length===1)===solo&&r.t.some(t=>t.includes(n)));return{n:p.length,w:p.filter(r=>r.t[r.k].includes(n)).length}},s=g(true),t=g(false);return{n,s,t,w:s.w+t.w,p:s.n+t.n}};
function jlData(){const l=jlIts().map(i=>{const r=jlRes(i);return r&&{...r,s:jlS(i)}}).filter(Boolean).sort((a,b)=>a.s-b.s),v=x=>x.p?x.w/x.p:0,me=JLCORE.map(n=>jlRec(l,n)).sort((a,b)=>v(b)-v(a)),m=new Map();
 for(const r of l)r.t.forEach((t,k)=>{if(t.length!==2)return;const x=t.join("|"),o=m.get(x)||{a:t,w:0,p:0,last:0};o.p++;if(k===r.k){o.w++;o.last=r.s}m.set(x,o)});
 return{l,me,duo:[...m.values()].sort((a,b)=>b.w-a.w||a.p-b.p||b.last-a.last||a.a[0].localeCompare(b.a[0])||a.a[1].localeCompare(b.a[1]))}}
/* 還沒看完的季也列出來，但不顯示勝者，用標語擋住。JLQS 依那一季的玩法寫，之後的新季還沒寫時才用旅遊類的 JLQ */
const JLQ=["結果還在託運","機長說先別問","卡在海關，看完放行","劇透禁止登機","行李未到，看完再領","前方亂流，禁止劇透","登機門還沒開","安全帶請繫好","行程保密中"];
const JLQS={1:"還沒連成四格",2:"地球還沒繞完",3:"鬼還在歐洲抓人",4:"還有幾州沒搶完",5:"離世界盡頭還有一段路",6:"旗子還藏在販賣機裡",7:"又要當鬼了，快跑",8:"還在北極等班機",9:"躲在瑞士山裡，別出聲",10:"還在澳洲存錢搶地盤",11:"鬼從義大利追出來了",12:"詛咒卡還沒抽完",13:"申根國家還沒搶完",13.5:"躲在紐約地鐵站，噓",14:"蛇還在韓國鐵路上爬",15:"這次來賓也來抓人",16:"躲在英國，先喝杯茶",17:"台灣的車站還沒搶完",18:"美加各州還在搶",19:"還在往北海道的路上",20:"躲在義大利，別出聲"};
/* 新的季：從季名找出地點和玩法，自動組成標語 */
const JLPL=[["northern ireland","北愛爾蘭"],["great britain|england","英國"],["scotland","蘇格蘭"],["wales","威爾斯"],["ireland","愛爾蘭"],["uk","英國"],["usa|u\\.s\\.|america","美國"],["korea","韓國"],["au\\$tralia","澳洲"],["czechia|czech republic","捷克"],["turkey","土耳其"],["scandinavia|nordics?","北歐"],["balkans?","巴爾幹"],["baltics?","波羅的海"],["benelux","荷比盧"],["alps","阿爾卑斯山"],["schengen","申根區"],["africa","非洲"],["asia","亞洲"],["europe|eur","歐洲"],["arctic","北極"],["nyc|new york","紐約"],["london","倫敦"],["paris","巴黎"],["berlin","柏林"],["tokyo","東京"],["osaka","大阪"],["hokkaido","北海道"],["kyushu","九州"],["seoul","首爾"],["taipei","台北"],["california","加州"],["texas","德州"],["alaska","阿拉斯加"],["hawaii","夏威夷"],["chicago","芝加哥"],["toronto","多倫多"],["sydney","雪梨"]];
const JLGM=[[/\b(hide|seek)\b|躲貓貓|捉迷藏/i,p=>p?`躲在${p}，別出聲`:"還在躲，別出聲"],[/\btag\b|鬼抓人/i,p=>`鬼還在${p}抓人`],[/snake|貪吃蛇/i,p=>`蛇還在${p||"鐵路上"}爬`],[/flag|搶旗/i,p=>p?`旗子還藏在${p}`:"旗子還沒找到"],[/circumnavigat|around the world|環遊/i,()=>"地球還沒繞完"],[/\b(battle|showdown|scramble|connect|claim|conquer|rail rush)\b|爭奪/i,p=>p?`${p}還沒搶完`:"地盤還沒搶完"],[/\b(race|rush|escape|dash|run)\b|競速/i,p=>p?`還在${p}趕路`:"離終點還有一段路"],[/./,p=>p?`還在${p}，沒那麼快回來`:""]];
let JLCN;const jlPlace=t=>{if(!JLCN){JLCN=JLPL.map(([e,z])=>[new RegExp(`(?<![a-z])(?:${e})(?![a-z])`,"i"),z]);
 try{const e=new Intl.DisplayNames(["en"],{type:"region"}),z=new Intl.DisplayNames(["zh-TW"],{type:"region"}),A="ABCDEFGHIJKLMNOPQRSTUVWXYZ";for(const a of A)for(const b of A){const c=a+b,n=e.of(c);if(n===c||/^(EU|EZ|UN|ZZ|QO|XA|XB)$/.test(c))continue;JLCN.push([new RegExp(`(?<![a-z])${n.replace(/[^\w ]/g,"\\$&")}(?![a-z])`,"i"),z.of(c)])}}catch(e){}}
 let r="",k=-1;for(const[x,z]of JLCN){const m=t.match(x),v=m?m[0].length:z.length>1&&t.includes(z)?z.length:-1;if(v>k)k=v,r=z}return r.length>5?"":r};
const jlAuto=i=>{const t=jlSub(i).replace(/\d+/g," ").trim();return t?JLGM.find(g=>g[0].test(t))[1](jlPlace(t)):""};
const jlHush=(s,i)=>i&&i.status==="已完成"?"尚未選擇勝者":JLQS[s]||i&&jlAuto(i)||(i&&i.status==="進行中"?"還在空中，尚未降落":JLQ[Math.floor(Math.max(0,s-1))%JLQ.length]);
/* 每季勝者：人物橫排，季由新到舊往下排。預設最近五季，點一下往下展開；資料庫裡沒有的季也列出來 */
let JLX=false;const jlLab=n=>tx(n>5&&!JLX?"最近 5 季":`全部 ${n} 季`);
function jlTile(me){const its=jlIts(),have=new Set(its.map(jlS)),l=[...its.map(i=>[jlS(i),i]),...Object.keys(JLN).map(Number).filter(s=>!have.has(s)).map(s=>[s,null])].sort((a,b)=>b[0]-a[0]),more=l.length>5;
 const row=([s,i])=>{const u=i&&cvOf(i),w=i&&jlWin(i),h=jlHush(s,i),t=i&&jlSub(i)||JLN[s]||(i?i.note||nm(i):"");return`<button class="jler" ${i?`data-jc="${esc(i.id)}"`:"data-jcm"} title="${esc(t)}" aria-label="${esc(`${s?"S"+s+" ":""}${t}，${w?`勝者：${jlNm(w)}`:h}`)}"><span class="jlec">${u?`<img src="${esc(u)}" alt="" loading="lazy">`:JLSVG}</span><span class="jlet"><b>${s?"S"+s:tx(nm(i))}</b>${s&&(i&&jlSub(i)||JLN[s])?`<small>${tx(t)}</small>`:""}</span>${w?me.map(x=>`<i class="${w.includes(x.n)?"on":""}"></i>`).join(""):`<span class="jleh">${tx(h)}</span>`}</button>`};
 return`<div class="jlc jlsq${more?" can":""}${JLX?" open":""}"><button class="jlsh"${more?` aria-expanded="${JLX}"`:" disabled"}><h3>每季勝者</h3><span>${jlLab(l.length)}</span>${more?ico("down"):""}</button>
 <div class="jlek"><span></span>${me.map(x=>`<span>${jlA(x.n,"e")}${jlSh(x.n)}</span>`).join("")}</div><div>${l.slice(0,5).map(row).join("")}</div>${more?`<div class="jlem"${JLX?"":" inert"}><div>${l.slice(5).map(row).join("")}</div></div>`:""}</div>`}
function jlToggle(){JLX=!JLX;const a=$(".jlsq"),h=a.querySelector(".jlsh");a.classList.toggle("open",JLX);h.setAttribute("aria-expanded",JLX);h.querySelector("span").innerHTML=jlLab(a.querySelectorAll(".jler").length);a.querySelector(".jlem").inert=!JLX}
/* 個人賽、團隊賽：一季一格，贏的填滿 */
const jlPips=x=>`<div class="jlg">${[["個人賽",x.s,"p1"],["團隊賽",x.t,"p2"]].filter(([,g])=>g.n).map(([n,g,ic])=>`<span title="${n} ${g.w} 勝 / ${g.n} 季" aria-label="${n} ${g.w} 勝，共 ${g.n} 季" role="img">${ico(ic)}<span class="jlgp">${Array.from({length:g.n},(_,k)=>`<i class="${k<g.w?"on":""}"></i>`).join("")}</span></span>`).join("")}</div>`;
/* 組合頒獎台：贏最多季的前三組，沒贏過的不上台 */
const jlDuo3=t=>t.length?`<div class="jly">${[1,0,2].map(k=>{const o=t[k];return o?`<div class="jlz z${k+1}" title="${esc(`${jlNm(o.a)}，${o.w} 勝 / ${o.p} 季，勝率 ${jlP(o.w,o.p)}%`)}"><span class="jl2a">${o.a.map(n=>jlA(n,"z")).join("")}</span><span class="jln">${tx(jlNm(o.a))}</span><span class="jlzs"><b>${o.w}<i>${o.w===1?"win":"wins"}</i></b><small>${jlP(o.w,o.p)}%</small></span></div>`:"<div></div>"}).join("")}</div>`:"";
function jlStats(){const{l,me,duo}=jlData();if(!l.length)return"";const top=duo.filter(o=>o.w).slice(0,3);return`<section class="jls" id="jls"><h2 class="jlh">戰績<small>${tx(`已看完 ${l.length} 季`)}</small></h2>
 <div class="jlt">${me.map(x=>`<div class="jlc"><div class="jlp">${jlAB(x.n,"m")}<div><span class="jln">${jlSh(x.n)}</span><p>${tx(`${x.w} 勝 / ${x.p} 季`)}</p></div><b>${jlP(x.w,x.p)}<i>%</i></b></div><span class="jlb"><i style="width:${jlP(x.w,x.p)}%"></i></span>${jlPips(x)}</div>`).join("")}</div>
 <div class="jl2">${jlTile(me)}${duo.length?`<div class="jlc jlduo"><h3>組合</h3>${jlDuo3(top)}<div class="jld">${duo.slice(top.length).map(o=>`<div><span class="jl2a">${o.a.map(n=>jlA(n,"s")).join("")}</span><span>${tx(jlNm(o.a))}</span><em>${tx(`${o.w} 勝 / ${o.p} 季`)}</em></div>`).join("")}</div></div>`:""}</div></section>`}
/* 頭像：關聯裡有這個人就能點進他的頁面，返回時一步一步回到原本的位置 */
const jlAB=(n,c,lab)=>{const h=jlA(n,c)+(lab?`<span class="jln">${tx(jlSh(n))}</span>`:"");return P("series").o.some(o=>o[0]===n)&&ipOf(n).length?`<button class="jlab" data-jlwho="${esc(n)}" aria-label="${esc(n)}">${h}</button>`:`<span class="jlab">${h}</span>`};
const jlGo=n=>navGo(n),rlGo=(n,s)=>navGo(n,s);
/* 頒獎台：勝率第一在中間，第二在左，第三在右；同勝率同名次、同高度 */
const jlMini=()=>{const{l,me}=jlData();if(!l.length)return"";const v=x=>x.p?x.w/x.p:0;return`<div class="jlx">${[1,0,2].map(k=>{const x=me[k],r=1+me.filter(y=>v(y)>v(x)).length;return`<div class="jlq r${r}">${jlAB(x.n,"l",true)}<button class="jls1" data-jlgo aria-label="${esc(`第 ${r} 名 ${jlSh(x.n)}，勝率 ${jlP(x.w,x.p)}%，查看戰績`)}"><b>${jlP(x.w,x.p)}<i>%</i></b><small>${x.w} ${x.w===1?"win":"wins"}</small></button></div>`}).join("")}</div>`};
/* 個人頁：整體勝率和每個搭檔的勝率。右上角的飛機開關它，固定班底預設開，來賓預設關，存在 series.meta[名稱].jl */
const jlShow=n=>{const m=ipMeta()[n];return m&&m.jl!=null?!!m.jl:JLCORE.includes(n)};
const jlMe=n=>{const{l,duo}=jlData(),x=jlRec(l,n);if(!x.p)return"";const on=jlShow(n),tg=`<button class="jltg${on?" on":""}" data-jltg="${esc(n)}" aria-pressed="${on}" title="${on?"隱藏":"顯示"} Jet Lag 戰績" aria-label="Jet Lag 戰績">${JLSVG}</button>`;if(!on)return tg;
 const d=duo.filter(o=>o.a.includes(n)).map(o=>({n:o.a.find(k=>k!==n),w:o.w,p:o.p})).sort((a,b)=>b.p-a.p||b.w-a.w||a.n.localeCompare(b.n));
 return tg+`<div class="jlv"><button class="jlvh" data-jlwho="${esc(JL)}"><span>${JL}</span>${ico("down")}</button><div class="jlv1"><b>${jlP(x.w,x.p)}<i>%</i></b><div><p>${tx(`${x.w} 勝 / ${x.p} 季`)}</p>${jlPips(x)}</div></div>
 ${d.length?`<div class="jlv2" role="group" aria-label="搭檔勝率">${d.map(o=>`<div title="${esc(`和 ${jlSh(o.n)} 搭檔 ${o.w} 勝 / ${o.p} 季`)}">${jlAB(o.n,"v")}<span class="jln">${tx(jlSh(o.n))}</span><span class="jlvp"><b>${jlP(o.w,o.p)}%</b> <small>${o.w}/${o.p}</small></span></div>`).join("")}</div>`:""}</div>`};
/* 系列頁的頭像：固定的三位是玩家，排在來賓前面 */
scOf=(base=>function(n,m){const l=base(n,m);return n===JL?l.map(o=>({...o,lead:JLCORE.includes(o.n)})).sort((a,b)=>a.k-b.k||(SCR[a.k][0]==="cast"?b.lead-a.lead:0)):l})(scOf);
scRole=(base=>(o,n)=>n===JL&&SCR[o.k][0]==="cast"?o.lead?"玩家":"來賓":base(o))(scRole);
serWall=(base=>function(n,m){return base(n,m)+(n===JL?jlStats():"")})(serWall);
serHero=(base=>function(n,m){const h=base(n,m),v=n===JL?jlMini():rtype(n)==="person"&&m.some(jlHas)?jlMe(n):"";return v?h.replace(/<\/section>$/,()=>v+"</section>").replace('class="shr"','class="shr jlhx"'):h})(serHero);
/* 作品頁的勝者：狀態右邊的大頭像。還沒看完是問號和標語；看完還沒選，或點一下頭像，就換成全部參賽者。
   預設依來賓判斷：沒有來賓是個人賽，選一位；有來賓是兩人一隊，選兩位，剩下的是另一隊。旁邊的圖示可以切換 */
const jlCast=i=>{const r=jlRes(i),d=JLD[jlS(i)],g=(i.series||[]).filter(n=>rtype(n)==="person"&&(!roSet(n).length||roSet(n).includes("cast")));return[...new Set([...JLCORE,...(r?r.t.flat():d?d[0].flat().map(x=>JLP[x]):[]),...g])]};
let JLED=null; /* 正在選勝者：{id,p:已選的人,m:一隊幾人} */
const jlNeed=(i,c)=>{if(JLED&&JLED.id===i.id&&JLED.m)return JLED.m;const r=jlRes(i);return r?r.t.some(t=>t.length>1)?2:1:c.length>3?2:1};
function jlHero(W=WP){const r=W.root(),h=r&&r.querySelector(".hero .hbd"),i=h&&!(W.draft&&W.its().length>1)&&W.it();if(!h)return;let e=h.querySelector(".jlhw");
 if(!i||!jlHas(i)){if(e)e.remove();return}
 if(!e){e=document.createElement("div");e.className="jlhw";h.append(e)}
 let n;if(i.status!=="已完成")n=`<div class="jlhl"><span>勝者</span></div><div class="jlhz" aria-hidden="true"><span>?</span><span>?</span></div><span class="jleh">${tx(jlHush(jlS(i),i))}</span>`;
 else{const w=jlWin(i),c=jlCast(i),need=jlNeed(i,c),ed=JLED&&JLED.id===i.id?JLED.p:w?null:[];
  n=ed?`<div class="jlhl"><span>${ed.length?"再選擇一位":"選擇"}</span><span class="jlmd" role="group" aria-label="賽制">${[[1,"p1","個人賽"],[2,"p2","團隊賽"]].map(([k,ic,t])=>`<button data-jlmd="${k}" class="${need===k?"on":""}" aria-pressed="${need===k}" title="${t}" aria-label="${t}">${ico(ic)}</button>`).join("")}</span>${w?`<button data-jlclr>清除</button>`:""}</div><div class="jlhe${c.length>4?" jlhn":""}" role="group" aria-label="選擇勝者">${c.map(x=>`<button class="${ed.includes(x)?"on":""}" data-jlw="${esc(x)}" aria-pressed="${ed.includes(x)}">${jlA(x,"w")}<span>${tx(jlSh(x))}</span></button>`).join("")}</div>`
   :`<div class="jlhl"><span>勝者</span></div><button class="jlhb" data-jled aria-label="${esc(`勝者：${jlNm(w)}，更改`)}">${w.map((x,k)=>`<span>${jlA(x,"h")}<b>${tx(jlSh(x))}${k===w.length-1?ico("edit"):""}</b></span>`).join("")}</button>`}
 if(e._h!==n)e.innerHTML=e._h=n}
renderPeek=(base=>function(){const r=base.apply(this,arguments);jlHero();return r})(renderPeek);
render=(base=>function(){const r=base.apply(this,arguments);if(peekId)jlHero();return r})(render);
closePeek=(base=>function(){JLED=null;return base.apply(this,arguments)})(closePeek);
function jlTap(i,n,W=WP){const c=jlCast(i),need=jlNeed(i,c);let p=JLED&&JLED.id===i.id?JLED.p:[];p=p.includes(n)?p.filter(x=>x!==n):[...p,n];
 if(p.length<need){JLED={id:i.id,p,m:need};return jlHero(W)}
 W.snap();const w=c.filter(x=>p.includes(x));i.jt=need===1?c.map(x=>[x]):[w,c.filter(x=>!w.includes(x))];i.jw=need===1?c.indexOf(w[0]):0;JLED=null;W.save();W.draft||render();jlHero(W)}
document.addEventListener("click",e=>{const W=wkOf(e.target),q=s=>e.target.closest&&e.target.closest(s),fo=s=>{const f=$(s);if(f)f.focus({preventScroll:true})};let b;
 if(b=q("[data-jltg]")){const n=b.dataset.jltg,m=ipMeta(),y=scrollY;m[n]={...m[n],jl:!jlShow(n)};save();render();scrollTo(0,y);fo(".jltg");const v=$(".jlv");if(v&&v.animate&&!matchMedia("(prefers-reduced-motion:reduce)").matches)v.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:180,easing:"ease-out"})}
 else if(b=q("[data-jlwho]"))jlGo(b.dataset.jlwho);
 else if(q("[data-jlgo]"))$("#jls").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});
 else if(JLX&&(b=q("[data-jc]")))openPeek(b.dataset.jc);
 else if(JLX&&q("[data-jcm]"))moOpen(JL);
 else if(q(".jlsq.can"))jlToggle();
 else if(b=q("[data-jlw]")){const i=W.it(),n=b.dataset.jlw,r=W.root();if(i){jlTap(i,n,W);const f=[...r.querySelectorAll("[data-jlw]")].find(x=>x.dataset.jlw===n)||r.querySelector(".jlhb");if(f)f.focus({preventScroll:true})}}
 else if(b=q("[data-jlmd]")){const m=+b.dataset.jlmd;JLED={id:W.it().id,p:[],m};jlHero(W);W.root().querySelector(`[data-jlmd="${m}"]`)?.focus({preventScroll:true})}
 else if(q("[data-jled]")){JLED={id:W.it().id,p:[]};jlHero(W);W.root().querySelector(".jlhe button")?.focus({preventScroll:true})}
 else if(q("[data-jlclr]")){const i=W.it();W.snap();i.jw=null;delete i.jt;JLED=null;W.save();W.draft||render();jlHero(W)}
 else if(JLED&&!q(".jlhw")){JLED=null;jlHero(PV?WV:WP)}});
/* ---------- Jet Lag 拍攝地圖：封面上方可以切換。畫面放在 shadow root 裡，樣式不影響其他地方 ----------
   形狀由 mockups/jet-lag-map/src 的 geo.js、geo.py 產生。地點來自維基百科，新的一季會自動讀進來；不讀勝者 */
const JLM=(()=>{const G={"d":{"sf":"M526.8 369.1Q524.0 369.8 522.8 369.8Q521.5 369.8 520.8 369.5Q520.0 369.2 519.3 368.6Q518.6 368.0 518.2 367.1Q517.7 366.2 517.5 363.4Q517.3 360.5 515.8 356.9Q514.3 353.2 512.4 350.0Q510.5 346.8 509.9 344.6Q509.4 342.5 508.6 336.8Q507.8 331.0 504.7 324.6Q501.7 318.2 501.5 316.7Q501.2 315.2 503.6 315.0Q506.0 314.9 507.8 315.2Q509.5 315.6 513.4 315.6Q517.2 315.6 521.1 316.5Q525.0 317.4 526.5 317.4Q528.0 317.3 528.9 317.0Q529.8 316.7 530.0 316.3Q530.3 316.0 530.3 315.5Q530.3 315.0 529.6 312.8Q528.9 310.5 528.9 307.9Q528.9 305.2 529.2 304.2Q529.5 303.2 531.4 302.3Q533.2 301.3 534.1 299.4Q535.0 297.5 535.5 297.2Q536.0 297.0 537.9 297.6Q539.8 298.3 542.9 298.9Q546.0 299.5 546.5 294.7Q547.0 289.9 547.8 289.1Q548.5 288.2 550.0 287.7Q551.5 287.1 556.5 289.7Q561.6 292.2 562.5 294.2Q563.5 296.2 564.2 296.8Q565.0 297.3 567.5 297.4Q570.0 297.6 574.3 296.2Q578.7 294.8 578.9 301.1Q579.1 307.5 578.8 308.8Q578.4 310.0 576.9 312.0Q575.4 314.0 572.4 315.7Q569.5 317.4 566.6 320.4Q563.7 323.5 563.4 324.5Q563.2 325.5 563.8 328.4Q564.4 331.2 564.1 334.0Q563.8 336.8 563.3 337.5Q562.8 338.3 560.2 340.0Q557.7 341.8 556.8 345.5Q555.8 349.2 552.8 353.7Q549.8 358.1 547.5 360.6Q545.2 363.1 542.6 364.9Q540.0 366.7 537.1 367.5Q534.2 368.3 531.9 368.4Q529.5 368.4 526.8 369.1ZM591.5 340.6Q590.0 341.3 589.1 341.3Q588.2 341.3 587.2 340.8Q586.2 340.4 585.6 339.6Q585.0 338.8 584.7 337.9Q584.4 337.0 584.0 334.1Q583.7 331.2 584.0 330.0Q584.2 328.8 585.2 326.8Q586.3 324.8 586.6 323.6Q586.8 322.5 586.5 320.1Q586.1 317.8 586.3 316.6Q586.5 315.5 587.4 313.8Q588.2 312.1 591.5 310.2Q594.8 308.4 597.5 304.7Q600.2 301.0 601.1 300.7Q602.0 300.5 602.5 300.8Q603.0 301.2 603.4 302.0Q603.8 302.8 604.2 306.0Q604.5 309.2 599.8 323.4Q595.0 337.5 594.0 338.8Q593.1 340.0 591.5 340.6Z","wa":"M593.3 221.3Q587.5 223.6 587.0 223.4Q586.4 223.2 585.0 221.1Q583.7 219.0 583.2 215.0Q582.7 211.0 580.2 206.5Q577.8 202.0 575.7 199.5Q573.6 197.0 572.4 193.2Q571.2 189.5 569.4 187.5Q567.7 185.5 565.6 181.8Q563.5 178.2 562.1 176.8Q560.8 175.4 560.7 172.3Q560.6 169.2 559.5 166.6Q558.5 164.0 559.0 163.0Q559.5 162.0 560.6 158.5Q561.6 155.0 561.7 154.0Q561.8 153.0 561.5 151.4Q561.2 149.8 560.2 149.4Q559.2 149.0 557.4 149.9Q555.5 150.9 553.4 149.9Q551.2 148.9 548.8 149.3Q546.2 149.6 543.8 148.9Q541.2 148.1 539.6 145.9Q537.9 143.8 537.0 140.4Q536.0 137.0 536.6 135.0Q537.2 133.0 538.1 132.3Q539.0 131.6 540.4 131.3Q541.8 130.9 542.8 132.1Q543.8 133.3 545.9 133.3Q548.0 133.4 550.8 132.3Q553.5 131.2 555.0 131.0Q556.5 130.9 561.4 132.4Q566.2 133.8 568.5 133.9Q570.8 133.9 571.8 133.6Q572.8 133.3 573.3 132.5Q573.8 131.8 573.6 131.1Q573.5 130.5 572.5 129.4Q571.5 128.2 572.1 128.1Q572.8 127.9 574.6 128.0Q576.5 128.2 579.9 129.1Q583.2 130.0 585.9 131.5Q588.5 133.0 589.4 133.1Q590.2 133.1 591.5 132.6Q592.8 132.2 594.3 134.3Q595.8 136.5 595.4 138.8Q594.9 141.0 595.0 142.1Q595.2 143.2 595.8 144.0Q596.4 144.8 598.3 145.8Q600.2 146.9 601.8 147.1Q603.2 147.3 604.0 147.0Q604.8 146.8 605.4 146.2Q606.0 145.7 606.9 145.6Q607.8 145.5 609.4 144.7Q611.0 144.0 612.6 143.8Q614.2 143.7 617.2 144.7Q620.2 145.8 622.2 147.0Q624.1 148.2 624.8 149.1Q625.5 149.9 625.9 150.9Q626.3 152.0 625.8 153.6Q625.2 155.2 625.2 156.1Q625.2 157.0 625.8 159.6Q626.5 162.2 627.5 163.9Q628.5 165.5 628.5 167.8Q628.5 170.0 629.1 171.0Q629.6 172.0 631.1 173.4Q632.5 174.8 633.1 176.4Q633.6 178.0 632.7 179.5Q631.7 181.0 631.2 182.7Q630.8 184.3 627.2 183.8Q623.8 183.3 621.5 182.7Q619.2 182.0 618.8 182.4Q618.4 182.8 618.7 183.9Q619.0 185.0 619.4 185.6Q619.9 186.2 622.2 187.5Q624.5 188.7 625.6 190.0Q626.8 191.2 627.1 192.5Q627.4 193.8 627.0 194.9Q626.6 196.0 624.6 199.5Q622.6 203.0 619.5 206.0Q616.3 209.0 613.8 210.0Q611.2 211.0 609.0 213.1Q606.8 215.2 604.9 215.9Q603.0 216.7 601.0 217.8Q599.1 219.0 593.3 221.3ZM609.2 186.1Q610.8 186.0 612.0 185.2Q613.1 184.5 614.8 182.6Q616.4 180.8 616.4 180.5Q616.3 180.2 614.2 180.0Q612.0 179.8 610.2 179.1Q608.5 178.4 606.0 176.7Q603.5 175.0 601.6 172.4Q599.8 169.9 599.1 169.6Q598.5 169.4 597.8 169.5Q597.0 169.7 596.6 170.5Q596.2 171.2 596.9 173.0Q597.7 174.8 599.9 177.4Q602.1 180.0 603.5 181.0Q604.9 182.0 605.6 183.8Q606.4 185.5 606.9 185.8Q607.5 186.1 609.2 186.1Z","sea":"M785.9 289.6Q784.5 289.8 783.0 289.8Q781.5 289.8 780.2 289.1Q779.0 288.3 777.1 288.6Q775.2 288.9 771.4 288.5Q767.5 288.1 765.2 287.4Q763.0 286.7 760.0 286.3Q757.0 285.9 755.6 285.2Q754.2 284.5 753.5 283.8Q752.7 283.0 752.1 281.9Q751.6 280.8 749.7 279.7Q747.8 278.6 746.1 277.1Q744.5 275.6 742.7 273.4Q740.9 271.2 739.4 268.0Q737.9 264.8 735.7 261.1Q733.5 257.5 731.3 254.5Q729.1 251.5 727.3 249.6Q725.6 247.8 725.4 246.8Q725.2 245.8 725.6 245.2Q726.0 244.7 728.4 245.1Q730.8 245.5 731.6 246.0Q732.4 246.5 733.7 248.1Q735.1 249.8 736.7 251.1Q738.2 252.4 738.8 252.7Q739.3 253.0 739.6 252.8Q740.0 252.7 738.6 247.8Q737.2 243.0 736.2 241.4Q735.3 239.8 733.8 237.9Q732.2 236.0 732.2 232.4Q732.1 228.8 731.7 225.5Q731.3 222.2 729.8 217.6Q728.3 213.0 727.4 212.2Q726.5 211.4 724.8 212.3Q723.0 213.1 722.2 213.1Q721.5 213.1 720.9 212.8Q720.2 212.5 719.9 211.7Q719.5 211.0 719.4 209.4Q719.3 207.8 718.9 206.5Q718.4 205.2 715.2 201.1Q712.0 197.0 712.9 195.0Q713.8 193.0 714.2 190.8Q714.7 188.5 715.6 186.9Q716.5 185.2 717.1 182.5Q717.7 179.8 719.2 178.2Q720.8 176.6 721.4 175.5Q722.0 174.4 722.9 174.6Q723.8 174.7 724.9 175.9Q726.0 177.1 726.3 177.9Q726.6 178.8 726.6 179.9Q726.6 181.0 726.1 182.9Q725.5 184.8 725.6 185.2Q725.7 185.8 727.2 187.1Q728.6 188.5 730.4 191.1Q732.2 193.8 733.0 194.2Q733.8 194.5 734.5 194.6Q735.2 194.6 736.9 193.3Q738.5 192.0 742.5 191.2Q746.5 190.4 747.8 190.9Q749.0 191.5 751.2 193.6Q753.4 195.8 753.4 196.1Q753.4 196.5 751.8 198.5Q750.3 200.5 750.1 201.8Q750.0 203.0 751.4 205.2Q752.9 207.5 755.7 210.4Q758.5 213.2 759.8 216.1Q761.0 219.0 761.3 221.2Q761.6 223.5 761.2 225.0Q760.8 226.5 760.3 227.2Q759.8 227.9 755.9 231.1Q752.0 234.3 751.5 234.4Q751.0 234.6 750.5 234.3Q750.0 234.1 749.2 232.5Q748.3 231.0 746.8 229.8Q745.2 228.6 743.5 226.5Q741.8 224.4 740.4 223.7Q739.0 223.0 738.4 222.9Q737.8 222.9 737.4 223.2Q737.1 223.5 736.2 226.5Q735.4 229.5 735.5 230.2Q735.6 231.0 736.6 232.6Q737.6 234.2 738.5 236.5Q739.5 238.8 741.8 240.6Q744.1 242.5 745.6 244.4Q747.0 246.2 747.4 248.8Q747.7 251.2 748.5 253.6Q749.3 256.0 749.3 256.9Q749.3 257.8 748.9 259.0Q748.4 260.2 748.7 261.6Q749.0 263.0 749.7 264.4Q750.5 265.9 752.2 266.6Q754.0 267.4 754.8 268.7Q755.6 270.0 754.9 272.1Q754.2 274.2 754.1 276.6Q754.1 279.0 758.2 280.6Q762.2 282.3 765.0 282.1Q767.8 281.9 769.8 282.4Q771.8 283.0 772.8 283.5Q773.8 284.0 776.4 286.0Q779.0 288.0 782.0 287.6Q785.0 287.1 785.9 287.4Q786.8 287.6 787.2 288.0Q787.7 288.5 787.5 288.9Q787.2 289.3 785.9 289.6ZM806.5 242.3Q805.2 243.8 804.1 243.7Q803.0 243.5 801.5 241.6Q800.0 239.7 798.5 239.1Q796.9 238.5 796.9 237.9Q797.0 237.2 797.8 235.8Q798.6 234.2 797.7 233.1Q796.8 232.0 795.9 229.5Q794.9 227.0 795.2 226.3Q795.5 225.7 796.7 225.2Q797.9 224.8 797.9 224.4Q798.0 224.0 797.6 223.1Q797.1 222.2 796.4 221.8Q795.8 221.4 795.2 221.5Q794.8 221.5 793.9 222.3Q793.0 223.0 792.1 222.8Q791.2 222.6 789.3 218.2Q787.4 213.8 787.7 209.8Q787.9 205.8 788.2 205.2Q788.5 204.7 789.1 204.3Q789.8 204.0 791.0 204.3Q792.2 204.7 792.9 205.6Q793.5 206.5 793.9 208.0Q794.4 209.5 793.8 211.8Q793.1 214.0 793.6 215.1Q794.0 216.2 796.4 217.6Q798.8 218.9 799.6 220.5Q800.5 222.0 802.0 222.8Q803.5 223.5 803.9 224.1Q804.4 224.8 804.5 226.0Q804.6 227.2 804.4 229.1Q804.2 231.0 805.2 231.7Q806.2 232.4 806.8 233.1Q807.3 233.8 808.0 235.9Q808.6 238.0 808.2 239.4Q807.8 240.8 806.5 242.3ZM800.8 234.1Q801.3 234.2 802.2 233.6Q803.1 233.0 803.2 232.4Q803.3 231.8 802.5 231.9Q801.8 232.1 801.1 232.7Q800.4 233.2 800.4 233.6Q800.3 234.0 800.8 234.1ZM780.5 273.6Q779.5 274.3 778.4 274.3Q777.2 274.3 775.8 273.7Q774.2 273.0 772.0 272.7Q769.8 272.5 767.6 271.7Q765.5 270.9 763.8 267.3Q762.1 263.8 761.8 262.4Q761.4 261.0 761.4 259.8Q761.4 258.5 762.2 257.4Q763.0 256.2 764.6 255.9Q766.2 255.5 767.5 254.3Q768.7 253.0 770.6 251.9Q772.5 250.8 773.8 249.2Q775.0 247.6 776.8 246.2Q778.5 244.9 779.8 243.1Q781.1 241.2 782.1 240.8Q783.0 240.4 783.9 241.0Q784.9 241.5 786.6 243.4Q788.3 245.2 788.2 245.9Q788.2 246.5 786.9 249.0Q785.7 251.5 786.8 255.0Q787.8 258.5 786.8 259.9Q785.8 261.2 785.4 262.8Q784.9 264.2 783.9 266.0Q782.8 267.8 782.2 270.3Q781.5 272.9 780.5 273.6ZM813.6 260.4Q812.8 261.8 812.2 261.7Q811.7 261.5 811.4 260.1Q811.1 258.8 811.4 257.8Q811.8 256.9 812.4 256.7Q813.0 256.4 813.5 256.8Q814.1 257.2 814.2 258.1Q814.4 259.0 813.6 260.4ZM802.2 260.6Q801.2 261.0 797.0 260.9Q792.8 260.8 792.5 260.3Q792.2 259.8 792.7 259.1Q793.2 258.4 793.9 258.2Q794.5 257.9 797.0 258.4Q799.5 258.9 801.5 258.7Q803.5 258.6 803.6 258.9Q803.7 259.2 803.5 259.7Q803.2 260.1 802.2 260.6ZM846.0 287.9Q845.5 289.6 844.2 288.9Q843.0 288.2 841.5 288.2Q840.0 288.1 839.3 287.8Q838.7 287.5 838.4 286.9Q838.2 286.2 838.9 284.5Q839.6 282.8 839.1 281.2Q838.5 279.7 836.9 278.5Q835.2 277.3 830.4 275.5Q825.6 273.8 825.0 272.9Q824.4 272.0 823.9 270.4Q823.3 268.8 821.9 267.2Q820.4 265.8 820.3 265.1Q820.1 264.5 820.3 264.0Q820.5 263.5 823.0 263.2Q825.5 262.9 826.8 263.3Q828.0 263.6 828.8 264.4Q829.6 265.2 830.1 267.2Q830.7 269.2 831.4 269.8Q832.0 270.3 832.8 270.1Q833.5 269.9 834.5 268.7Q835.5 267.5 837.2 266.9Q839.0 266.4 843.3 268.0Q847.7 269.5 847.1 277.9Q846.6 286.2 846.0 287.9ZM792.6 277.4Q791.5 279.0 790.9 279.0Q790.2 279.0 789.9 278.6Q789.5 278.2 789.3 276.4Q789.1 274.5 788.5 273.0Q787.9 271.5 788.1 270.2Q788.2 269.0 788.9 266.9Q789.7 264.8 790.5 264.0Q791.2 263.3 792.6 263.8Q794.0 264.4 796.5 264.2Q799.0 264.0 799.4 264.4Q799.8 264.8 799.9 265.2Q799.9 265.8 798.8 266.6Q797.8 267.5 797.5 268.1Q797.3 268.8 798.5 272.2Q799.6 275.8 799.5 276.8Q799.3 277.8 798.9 278.1Q798.5 278.5 798.0 278.5Q797.5 278.5 795.6 277.1Q793.8 275.7 792.6 277.4ZM818.4 272.5Q818.0 272.8 816.1 272.8Q814.2 272.8 813.6 272.3Q813.0 271.8 813.6 271.2Q814.2 270.7 815.5 270.6Q816.8 270.4 817.8 271.0Q818.8 271.5 818.7 271.9Q818.7 272.2 818.4 272.5ZM804.5 291.4Q801.8 293.3 801.0 293.3Q800.2 293.2 800.1 292.6Q799.9 292.0 800.3 291.2Q800.6 290.5 801.6 289.6Q802.5 288.6 803.8 288.2Q805.0 287.7 806.0 287.6Q807.0 287.6 807.4 287.8Q807.7 288.0 807.5 288.8Q807.3 289.5 804.5 291.4ZM790.9 292.4Q790.5 292.8 789.7 292.4Q789.0 292.0 788.9 291.1Q788.7 290.2 789.9 289.2Q791.0 288.1 792.1 288.0Q793.2 288.0 793.5 288.5Q793.7 289.0 792.5 289.6Q791.4 290.2 791.3 291.1Q791.3 292.0 790.9 292.4Z","sa":"M323.0 432.4Q321.8 433.0 320.5 433.1Q319.2 433.1 316.9 432.4Q314.5 431.8 310.5 429.9Q306.4 428.0 303.2 424.5Q299.9 421.0 297.7 417.5Q295.6 414.0 295.2 412.9Q294.9 411.8 295.0 410.1Q295.0 408.5 294.3 407.5Q293.5 406.5 293.3 405.9Q293.1 405.2 293.6 401.4Q294.1 397.5 293.2 396.0Q292.2 394.5 291.4 391.6Q290.7 388.8 290.6 386.6Q290.5 384.5 289.6 381.8Q288.7 379.0 289.3 373.9Q289.9 368.8 289.9 366.8Q289.9 364.8 289.0 361.1Q288.2 357.5 287.9 354.5Q287.6 351.5 287.7 347.1Q287.9 342.8 287.4 338.9Q286.9 335.0 287.0 332.6Q287.1 330.2 286.5 326.2Q285.8 322.2 285.3 320.9Q284.8 319.5 283.7 318.2Q282.6 317.0 281.2 315.9Q279.8 314.7 276.3 312.7Q272.9 310.8 271.0 308.9Q269.0 307.1 268.1 304.8Q267.2 302.5 264.9 298.6Q262.6 294.8 261.0 291.4Q259.4 288.0 258.2 286.1Q257.0 284.2 255.9 283.0Q254.7 281.8 254.1 280.4Q253.4 279.0 253.2 277.6Q252.9 276.2 253.9 273.9Q254.8 271.5 254.2 269.2Q253.7 267.0 253.9 265.8Q254.2 264.5 255.2 262.1Q256.1 259.8 257.4 258.3Q258.8 256.8 260.8 253.8Q262.8 250.8 263.0 246.8Q263.1 242.8 262.7 241.1Q262.3 239.5 263.2 238.4Q264.2 237.2 264.6 235.8Q265.0 234.4 266.3 233.4Q267.6 232.5 268.9 230.3Q270.2 228.1 275.0 226.1Q279.8 224.0 280.3 224.1Q280.8 224.2 281.5 224.9Q282.2 225.6 284.1 225.4Q286.0 225.2 288.5 226.8Q291.0 228.3 294.1 228.9Q297.2 229.4 298.8 228.8Q300.2 228.2 301.1 228.2Q302.0 228.1 304.0 228.7Q306.0 229.3 307.0 230.1Q308.1 231.0 308.8 232.5Q309.5 234.0 311.5 235.5Q313.5 236.9 314.7 238.6Q315.9 240.2 316.9 241.1Q317.9 242.0 319.0 242.4Q320.0 242.8 322.0 242.9Q324.0 243.0 324.8 243.4Q325.5 243.8 325.8 244.5Q326.1 245.2 326.0 246.8Q325.9 248.2 326.1 250.1Q326.4 252.0 326.7 252.7Q327.0 253.3 327.8 253.4Q328.5 253.5 330.0 251.8Q331.4 250.0 332.1 249.7Q332.8 249.4 333.1 249.6Q333.5 249.7 335.3 253.2Q337.0 256.8 337.3 258.4Q337.6 260.0 338.1 260.6Q338.7 261.2 340.2 262.1Q341.8 263.0 344.0 263.6Q346.2 264.2 347.9 264.9Q349.5 265.7 351.2 267.1Q353.0 268.5 355.8 269.2Q358.5 269.8 360.6 270.0Q362.8 270.2 364.0 270.6Q365.2 271.1 368.5 273.7Q371.8 276.3 374.0 277.2Q376.2 278.2 377.0 280.2Q377.8 282.2 378.0 284.6Q378.1 287.0 377.6 288.8Q377.0 290.5 374.7 293.6Q372.5 296.8 370.3 300.5Q368.2 304.2 368.2 310.2Q368.1 316.2 367.4 319.6Q366.8 323.0 365.2 326.9Q363.5 330.8 362.3 332.0Q361.0 333.2 358.5 333.8Q356.0 334.5 353.5 335.7Q351.0 337.0 349.4 338.4Q347.9 339.8 347.2 341.5Q346.4 343.2 346.6 345.1Q346.9 347.0 346.7 348.5Q346.5 350.0 345.2 352.9Q343.8 355.8 342.2 358.1Q340.7 360.5 339.1 364.0Q337.5 367.5 336.9 368.4Q336.3 369.2 335.7 369.7Q335.0 370.2 332.9 370.4Q330.8 370.7 330.0 371.1Q329.2 371.5 329.3 372.2Q329.4 373.0 330.1 374.5Q330.8 376.0 330.4 377.8Q330.0 379.5 329.3 380.4Q328.6 381.2 327.9 381.7Q327.2 382.1 324.1 383.0Q320.9 384.0 320.5 384.8Q320.0 385.5 319.5 387.2Q319.1 389.0 317.3 390.0Q315.5 391.0 316.2 392.1Q316.9 393.2 317.0 393.9Q317.1 394.5 316.3 397.4Q315.5 400.2 314.4 401.8Q313.2 403.2 313.1 403.9Q312.9 404.5 313.5 405.4Q314.1 406.2 315.6 407.2Q317.1 408.2 317.4 409.2Q317.6 410.2 316.7 412.2Q315.7 414.2 314.9 416.8Q314.2 419.2 315.5 421.7Q316.8 424.1 318.0 425.4Q319.2 426.6 321.9 428.4Q324.5 430.2 324.6 430.6Q324.7 431.0 324.5 431.4Q324.2 431.8 323.0 432.4ZM338.2 422.5Q337.5 423.0 336.4 422.9Q335.2 422.8 334.9 422.1Q334.6 421.5 335.3 421.1Q336.0 420.7 337.1 420.7Q338.2 420.7 338.6 421.4Q339.0 422.0 338.2 422.5Z","se":"M531.3 146.0Q529.5 148.0 528.8 148.0Q528.0 148.1 527.2 147.7Q526.5 147.3 525.2 145.5Q524.0 143.8 522.1 140.4Q520.2 137.0 520.0 135.2Q519.8 133.5 519.4 132.7Q519.0 131.9 518.4 131.3Q517.8 130.7 515.2 129.4Q512.8 128.0 510.0 125.6Q507.3 123.2 506.3 122.8Q505.2 122.3 504.8 122.6Q504.4 123.0 504.5 123.6Q504.6 124.2 506.6 127.0Q508.7 129.8 510.7 130.9Q512.8 132.1 514.4 133.6Q516.1 135.0 516.5 135.6Q516.8 136.2 516.1 137.4Q515.3 138.5 514.8 140.1Q514.3 141.8 513.1 142.8Q512.0 143.8 511.1 145.4Q510.2 147.1 509.1 147.3Q508.0 147.6 506.9 147.1Q505.8 146.5 505.0 145.8Q504.3 145.0 504.4 144.5Q504.5 144.0 505.1 143.6Q505.8 143.2 508.4 142.8Q511.0 142.5 511.3 141.8Q511.6 141.0 511.3 140.0Q511.0 139.0 510.1 138.0Q509.1 137.0 504.3 133.6Q499.6 130.2 498.8 129.4Q498.0 128.6 497.2 127.3Q496.5 126.0 495.6 125.7Q494.8 125.4 493.5 125.9Q492.2 126.4 491.9 126.3Q491.6 126.2 490.9 124.9Q490.2 123.5 490.3 122.1Q490.5 120.8 491.2 120.1Q492.0 119.5 494.1 119.0Q496.2 118.5 498.8 117.6Q501.2 116.6 503.6 117.1Q506.0 117.6 509.2 117.2Q512.5 116.8 514.2 118.1Q516.0 119.3 518.6 119.2Q521.2 119.1 521.8 119.3Q522.3 119.5 524.9 121.9Q527.4 124.2 527.9 125.9Q528.3 127.5 528.4 129.0Q528.5 130.5 528.9 131.2Q529.4 132.0 530.3 132.5Q531.2 133.0 534.0 133.5Q536.8 134.0 536.3 135.2Q535.8 136.5 534.5 136.5Q533.2 136.5 532.2 137.4Q531.2 138.2 531.2 138.9Q531.2 139.5 532.0 140.8Q532.8 142.0 532.9 143.0Q533.1 144.0 531.3 146.0ZM461.0 149.4Q460.0 150.0 458.5 150.0Q457.0 150.1 456.0 148.9Q455.0 147.7 453.2 147.4Q451.5 147.0 450.9 146.4Q450.2 145.8 449.6 143.2Q448.9 140.8 449.8 138.1Q450.6 135.5 450.6 132.2Q450.7 129.0 451.3 128.0Q451.9 127.0 453.2 126.4Q454.5 125.9 458.0 126.1Q461.5 126.4 464.9 126.3Q468.2 126.2 470.2 127.5Q472.2 128.8 476.7 129.5Q481.1 130.2 481.1 130.8Q481.1 131.2 480.7 131.9Q480.4 132.5 477.9 134.1Q475.5 135.6 474.8 136.5Q474.0 137.4 473.2 140.1Q472.3 142.8 471.1 144.2Q469.9 145.8 468.3 146.8Q466.8 147.9 464.4 148.3Q462.0 148.7 461.0 149.4ZM496.2 139.9Q495.5 140.5 494.6 140.4Q493.8 140.2 493.3 139.2Q492.9 138.2 493.0 136.9Q493.1 135.5 493.8 134.5Q494.5 133.4 495.4 133.6Q496.2 133.7 496.8 135.2Q497.3 136.8 497.1 138.0Q496.8 139.2 496.2 139.9Z","oc":"M870.0 294.3Q869.2 294.5 866.6 293.9Q864.0 293.3 863.2 292.6Q862.4 292.0 860.8 289.9Q859.1 287.8 857.9 287.2Q856.8 286.7 855.6 287.1Q854.5 287.5 853.5 288.7Q852.5 289.9 851.6 290.3Q850.8 290.8 849.6 290.9Q848.5 291.1 847.2 290.7Q846.0 290.2 845.8 289.9Q845.7 289.5 846.3 286.4Q846.9 283.2 847.1 277.9Q847.4 272.5 847.7 271.2Q848.0 269.9 848.4 269.9Q848.8 269.8 852.6 271.5Q856.5 273.2 857.9 274.2Q859.4 275.2 860.6 276.8Q861.8 278.4 863.3 279.3Q864.9 280.2 865.1 280.8Q865.3 281.2 865.0 282.4Q864.7 283.5 864.7 284.4Q864.8 285.2 866.0 287.0Q867.1 288.8 869.2 290.6Q871.3 292.5 871.0 293.2Q870.8 294.0 870.0 294.3ZM872.8 281.3Q872.0 281.5 870.6 281.4Q869.2 281.2 868.8 280.8Q868.2 280.5 868.1 280.0Q868.0 279.5 868.5 279.1Q869.0 278.7 871.2 278.1Q873.5 277.6 875.1 276.3Q876.8 275.0 877.5 275.0Q878.2 275.0 878.3 275.6Q878.3 276.2 877.4 277.6Q876.5 278.9 875.0 279.9Q873.5 281.0 872.8 281.3ZM940.6 317.6Q940.0 318.3 939.6 318.1Q939.1 318.0 938.9 317.5Q938.7 317.0 939.1 316.5Q939.5 316.0 940.0 316.0Q940.5 315.9 940.9 316.5Q941.2 317.0 940.6 317.6ZM905.6 329.3Q905.5 329.8 904.3 329.0Q903.1 328.2 902.8 327.6Q902.5 327.0 902.6 326.6Q902.8 326.3 903.2 326.3Q903.8 326.3 904.3 326.8Q904.9 327.2 905.3 328.0Q905.8 328.8 905.6 329.3Z","ca2":"M630.4 151.4Q629.2 152.0 627.9 151.9Q626.6 151.8 625.9 150.5Q625.1 149.2 624.2 148.5Q623.2 147.7 621.5 146.6Q619.8 145.6 617.1 144.6Q614.5 143.7 613.2 143.7Q612.0 143.7 609.9 144.6Q607.8 145.5 606.9 145.4Q606.0 145.3 605.8 143.9Q605.5 142.5 604.1 139.6Q602.7 136.8 603.2 135.1Q603.7 133.5 600.5 130.6Q597.2 127.6 596.4 126.2Q595.5 124.8 595.6 123.6Q595.7 122.5 597.4 121.0Q599.1 119.5 599.2 118.9Q599.3 118.2 598.5 117.7Q597.8 117.2 596.5 117.2Q595.2 117.1 593.4 117.8Q591.5 118.5 590.3 116.9Q589.1 115.2 587.2 113.8Q585.2 112.2 584.9 110.9Q584.6 109.5 584.9 108.6Q585.2 107.7 586.4 107.1Q587.6 106.5 589.3 105.0Q591.0 103.5 592.2 103.0Q593.5 102.6 595.5 102.8Q597.5 103.0 600.5 104.0Q603.5 105.1 605.5 104.7Q607.5 104.4 611.1 104.7Q614.8 105.0 615.3 104.8Q615.8 104.5 615.9 104.0Q616.1 103.5 615.3 102.1Q614.5 100.8 615.3 98.8Q616.1 96.8 616.5 96.2Q616.9 95.8 624.7 93.7Q632.5 91.6 633.8 91.9Q635.0 92.2 636.8 93.5Q638.5 94.7 641.1 95.5Q643.8 96.3 646.0 95.8Q648.2 95.2 649.0 95.3Q649.8 95.5 651.9 96.8Q654.0 98.1 657.1 101.0Q660.2 103.8 662.6 104.3Q665.0 104.8 667.1 104.9Q669.2 105.0 671.4 106.3Q673.5 107.6 676.0 108.7Q678.5 109.8 677.5 112.6Q676.5 115.5 674.4 116.3Q672.2 117.2 671.6 118.9Q671.0 120.6 669.5 121.8Q668.1 123.0 668.0 123.6Q667.9 124.2 668.4 126.0Q668.9 127.8 668.9 128.6Q668.8 129.5 668.5 130.4Q668.1 131.2 666.1 132.8Q664.0 134.3 662.2 135.2Q660.5 136.0 658.9 136.5Q657.2 137.0 656.5 137.7Q655.8 138.5 655.9 139.6Q656.0 140.8 657.3 142.2Q658.6 143.8 658.6 144.8Q658.6 145.8 655.3 146.3Q652.0 146.8 650.9 145.6Q649.8 144.4 649.2 144.3Q648.8 144.1 646.0 145.4Q643.2 146.6 640.6 146.3Q638.0 145.9 637.2 146.0Q636.5 146.2 635.7 146.6Q635.0 147.0 633.2 148.9Q631.5 150.9 630.4 151.4Z","ca":"M263.3 238.1Q262.2 239.3 260.9 237.5Q259.5 235.7 258.9 235.9Q258.2 236.1 257.4 237.4Q256.5 238.6 255.9 238.9Q255.2 239.1 254.6 239.0Q254.0 238.9 251.1 237.5Q248.2 236.0 246.9 234.6Q245.5 233.1 244.1 232.2Q242.6 231.2 241.7 228.9Q240.8 226.5 239.1 224.4Q237.5 222.4 232.8 220.5Q228.0 218.6 225.0 215.8Q222.0 213.1 221.1 212.9Q220.2 212.6 218.5 213.1Q216.8 213.6 215.1 213.4Q213.5 213.3 209.2 211.2Q205.0 209.2 201.2 206.9Q197.5 204.6 196.1 203.2Q194.6 201.8 194.3 201.0Q194.0 200.2 194.3 197.5Q194.6 194.8 194.3 193.1Q193.9 191.5 191.1 187.1Q188.3 182.8 187.4 180.4Q186.5 178.0 184.8 175.8Q183.0 173.5 182.6 173.6Q182.2 173.8 182.2 174.5Q182.2 175.2 184.0 181.6Q185.8 188.0 185.7 188.6Q185.5 189.2 185.1 189.5Q184.8 189.8 184.2 189.7Q183.8 189.5 182.0 187.6Q180.3 185.8 179.9 183.5Q179.6 181.2 178.0 179.6Q176.4 178.0 176.1 177.2Q175.7 176.5 176.2 174.8Q176.8 173.0 175.7 170.5Q174.7 168.0 174.4 164.5Q174.1 161.0 176.8 160.8Q179.5 160.7 182.9 162.1Q186.2 163.5 187.9 164.0Q189.5 164.4 191.5 164.4Q193.5 164.4 195.4 163.9Q197.2 163.4 198.5 163.4Q199.8 163.4 200.8 164.1Q201.9 164.8 203.6 167.6Q205.2 170.4 206.0 170.6Q206.8 170.8 208.4 170.2Q210.0 169.6 210.9 169.9Q211.9 170.2 212.6 171.2Q213.3 172.2 214.5 175.8Q215.7 179.2 216.2 179.8Q216.8 180.3 218.3 181.0Q219.9 181.8 218.7 185.0Q217.5 188.2 217.1 190.0Q216.7 191.8 216.6 193.1Q216.6 194.5 216.8 195.6Q217.0 196.8 217.8 199.0Q218.7 201.2 219.2 202.0Q219.7 202.8 220.5 203.3Q221.2 203.8 222.8 204.1Q224.2 204.3 227.2 203.5Q230.2 202.7 231.0 202.0Q231.8 201.2 233.0 199.0Q234.2 196.7 235.2 196.1Q236.2 195.5 238.4 194.9Q240.5 194.4 241.9 194.8Q243.3 195.2 243.6 195.8Q243.8 196.2 243.8 196.9Q243.8 197.5 241.6 202.1Q239.5 206.8 239.0 208.9Q238.5 211.0 239.4 211.5Q240.2 212.1 243.6 212.2Q247.0 212.2 248.4 213.1Q249.9 214.0 250.3 215.2Q250.8 216.5 249.9 220.9Q248.9 225.2 248.9 226.6Q248.9 228.0 249.2 228.8Q249.4 229.5 250.7 231.1Q252.0 232.6 253.0 233.1Q254.0 233.5 256.9 232.8Q259.8 232.1 262.1 233.1Q264.5 234.0 264.7 234.5Q264.8 235.0 264.6 236.0Q264.3 237.0 263.3 238.1ZM181.1 170.0Q181.7 170.2 182.0 169.8Q182.3 169.2 182.3 168.4Q182.3 167.5 182.1 166.8Q181.8 166.0 181.3 165.7Q180.8 165.4 180.2 165.8Q179.7 166.2 179.7 167.2Q179.7 168.2 180.1 169.0Q180.5 169.8 181.1 170.0ZM274.5 199.9Q273.8 200.5 271.2 200.4Q268.8 200.3 266.1 197.9Q263.5 195.6 259.6 194.1Q255.8 192.7 254.0 193.1Q252.2 193.5 251.9 193.3Q251.6 193.0 251.6 192.6Q251.6 192.2 252.4 191.6Q253.2 191.0 255.5 190.3Q257.8 189.7 260.2 190.1Q262.8 190.5 265.1 191.5Q267.5 192.5 270.9 194.9Q274.4 197.2 274.8 197.8Q275.3 198.2 275.3 198.8Q275.3 199.2 274.5 199.9ZM286.5 205.8Q283.5 206.5 282.1 206.4Q280.8 206.3 279.4 205.5Q278.0 204.8 278.5 202.9Q279.0 201.0 279.5 200.5Q280.0 200.0 281.8 199.8Q283.5 199.6 284.5 199.8Q285.5 200.0 286.6 200.5Q287.8 201.0 288.8 202.0Q289.9 203.0 290.1 203.5Q290.2 204.0 289.9 204.5Q289.5 205.0 286.5 205.8Z","us":"M177.5 93.0Q176.0 93.8 174.9 93.6Q173.8 93.4 173.2 92.9Q172.7 92.5 172.0 88.2Q171.3 84.0 170.3 82.3Q169.2 80.6 167.5 79.8Q165.8 79.0 163.0 78.7Q160.2 78.3 158.1 77.6Q156.0 76.9 155.4 76.9Q154.8 77.0 153.0 77.8Q151.2 78.5 148.1 79.2Q145.0 79.8 142.9 79.6Q140.8 79.4 140.1 79.6Q139.4 79.8 138.7 80.2Q138.0 80.7 136.8 82.8Q135.6 85.0 134.2 85.8Q132.8 86.5 132.0 86.7Q131.2 86.9 129.0 86.5Q126.8 86.2 123.2 87.2Q119.8 88.2 115.9 89.9Q112.0 91.5 111.1 91.5Q110.2 91.5 110.0 91.1Q109.7 90.8 110.1 90.3Q110.5 89.9 111.9 89.6Q113.2 89.3 114.8 88.5Q116.2 87.7 117.9 87.3Q119.5 86.8 121.2 85.4Q123.0 84.0 122.8 83.3Q122.5 82.5 120.6 81.8Q118.8 81.1 117.3 79.4Q115.9 77.8 115.8 76.9Q115.7 76.0 116.2 74.8Q116.7 73.5 117.7 72.6Q118.8 71.7 121.5 70.3Q124.2 69.0 126.6 68.5Q129.0 68.0 129.8 67.6Q130.5 67.2 130.4 66.9Q130.2 66.6 128.8 66.2Q127.2 65.9 126.7 65.4Q126.2 65.0 125.9 64.2Q125.7 63.5 126.2 62.6Q126.7 61.8 130.1 60.7Q133.5 59.7 135.9 59.7Q138.2 59.7 138.4 59.1Q138.6 58.5 138.3 56.9Q137.9 55.2 138.2 54.7Q138.5 54.2 139.1 53.8Q139.8 53.5 142.4 53.0Q145.0 52.5 148.8 51.1Q152.5 49.7 155.9 48.9Q159.2 48.2 163.0 47.6Q166.8 47.1 170.9 48.0Q175.0 48.8 180.2 49.5Q185.5 50.1 187.6 50.1Q189.8 50.2 191.0 50.7Q192.2 51.2 191.6 52.3Q191.0 53.4 182.8 61.6Q174.6 69.8 172.4 72.5Q170.1 75.2 170.2 76.1Q170.3 77.0 171.4 78.2Q172.4 79.5 173.2 79.8Q174.0 80.1 175.8 79.8Q177.5 79.5 178.2 80.0Q178.8 80.5 179.2 81.4Q179.5 82.2 180.2 86.2Q180.8 90.2 179.9 91.2Q179.1 92.2 177.5 93.0ZM263.3 182.9Q262.5 183.8 262.0 183.8Q261.5 183.8 261.0 183.5Q260.5 183.2 259.6 181.6Q258.7 180.0 258.3 178.6Q257.9 177.2 258.0 175.0Q258.1 172.8 257.7 171.8Q257.3 170.8 256.6 170.4Q256.0 170.0 254.8 169.9Q253.5 169.8 252.0 169.1Q250.5 168.5 247.8 168.6Q245.0 168.7 243.0 170.2Q241.0 171.6 239.8 171.6Q238.5 171.6 235.9 171.0Q233.2 170.4 231.5 170.6Q229.8 170.8 226.6 172.8Q223.5 174.7 222.6 175.5Q221.8 176.4 221.0 178.8Q220.3 181.2 220.0 181.3Q219.8 181.4 218.4 180.9Q217.0 180.4 216.4 179.9Q215.8 179.3 214.5 175.8Q213.3 172.2 212.6 171.2Q211.9 170.2 210.9 169.9Q210.0 169.6 208.4 170.2Q206.8 170.8 206.0 170.6Q205.2 170.4 204.0 168.2Q202.8 165.9 201.5 164.8Q200.2 163.6 198.9 163.5Q197.5 163.4 195.6 163.9Q193.8 164.3 191.5 164.3Q189.2 164.3 187.8 163.9Q186.2 163.5 183.0 162.1Q179.8 160.7 176.9 160.7Q174.0 160.6 173.2 159.3Q172.5 157.9 170.6 156.6Q168.8 155.3 168.4 154.7Q168.0 154.0 167.4 152.1Q166.9 150.2 166.3 145.5Q165.7 140.8 165.9 138.8Q166.2 136.8 167.8 132.8Q169.5 128.8 172.5 124.1Q175.6 119.5 176.8 116.0Q178.0 112.4 179.9 112.1Q181.8 111.8 183.0 111.1Q184.2 110.5 185.1 110.3Q186.0 110.1 217.8 110.1Q249.5 110.1 253.6 111.4Q257.8 112.6 261.5 112.7Q265.2 112.9 267.8 114.5Q270.4 116.0 272.3 118.6Q274.2 121.2 274.4 122.0Q274.6 122.8 274.4 123.8Q274.3 124.8 273.1 127.4Q271.9 130.0 272.0 130.4Q272.0 130.8 272.4 130.9Q272.8 131.1 275.5 130.5Q278.2 129.8 280.1 128.4Q282.0 127.0 284.5 126.4Q287.0 125.8 289.8 124.3Q292.5 122.7 296.0 122.5Q299.5 122.3 300.8 122.0Q302.0 121.6 303.1 120.9Q304.1 120.2 305.8 118.4Q307.5 116.5 308.1 116.2Q308.8 115.9 309.6 116.0Q310.5 116.2 310.8 116.7Q311.1 117.2 311.1 118.8Q311.2 120.2 311.5 121.6Q311.8 123.0 311.7 123.5Q311.5 123.9 307.8 125.3Q304.0 126.7 303.0 127.6Q302.0 128.5 301.5 130.2Q301.0 132.0 300.6 132.6Q300.2 133.1 296.1 134.9Q292.0 136.6 287.9 141.2Q283.7 145.8 283.1 148.2Q282.5 150.8 282.0 151.6Q281.4 152.5 274.9 157.0Q268.4 161.5 267.0 163.0Q265.5 164.4 264.9 166.0Q264.4 167.5 264.7 173.5Q265.1 179.5 264.6 180.8Q264.1 182.0 263.3 182.9Z","uk":"M469.9 106.0Q466.2 106.3 465.0 106.3Q463.8 106.3 463.4 105.8Q463.1 105.2 463.2 103.2Q463.2 101.2 463.7 99.8Q464.2 98.2 465.0 97.1Q465.8 96.0 465.7 95.4Q465.6 94.8 464.5 94.3Q463.5 93.9 462.4 94.9Q461.2 95.8 459.8 95.1Q458.2 94.4 457.9 93.6Q457.5 92.8 457.7 92.0Q458.0 91.2 459.3 90.6Q460.5 90.0 460.4 87.5Q460.4 85.0 460.6 84.5Q460.8 84.0 462.6 83.0Q464.5 82.0 465.9 81.8Q467.2 81.6 467.9 82.0Q468.5 82.4 469.6 83.8Q470.7 85.2 470.7 87.0Q470.7 88.8 471.1 89.6Q471.5 90.5 473.7 93.6Q475.9 96.8 477.1 98.0Q478.3 99.2 478.3 101.0Q478.4 102.8 477.9 103.6Q477.5 104.4 476.5 105.1Q475.5 105.9 474.5 105.8Q473.5 105.6 469.9 106.0Z","ee":"M537.6 132.6Q536.5 133.5 535.4 133.6Q534.2 133.6 532.0 133.0Q529.8 132.4 529.1 131.4Q528.5 130.5 528.4 129.0Q528.3 127.5 528.0 126.0Q527.6 124.5 525.6 122.5Q523.6 120.5 522.6 119.8Q521.5 119.2 519.4 119.4Q517.2 119.6 515.9 119.1Q514.5 118.5 513.6 117.6Q512.8 116.8 513.2 115.0Q513.6 113.2 513.1 112.4Q512.6 111.5 511.8 111.2Q511.0 110.9 509.2 111.0Q507.5 111.0 505.9 110.0Q504.2 109.1 504.0 107.9Q503.8 106.7 505.9 104.9Q508.1 103.0 507.8 99.9Q507.4 96.8 507.7 95.6Q507.9 94.5 511.2 93.6Q514.5 92.7 515.5 92.6Q516.5 92.6 517.8 92.8Q519.0 92.9 521.0 93.8Q523.0 94.6 524.9 94.4Q526.8 94.3 528.0 94.8Q529.2 95.3 530.0 95.3Q530.8 95.3 531.8 94.8Q532.8 94.4 534.3 92.6Q535.9 90.8 537.0 90.0Q538.0 89.2 538.4 89.2Q538.8 89.2 540.9 89.8Q543.0 90.5 543.6 90.9Q544.2 91.4 545.8 93.7Q547.4 96.0 547.6 97.5Q547.7 99.0 548.1 99.5Q548.5 100.1 550.4 100.5Q552.2 101.0 555.1 103.4Q558.0 105.8 561.5 106.8Q565.0 107.7 566.0 108.3Q567.0 108.9 567.3 109.7Q567.6 110.5 567.4 111.6Q567.3 112.8 565.3 115.1Q563.2 117.5 561.9 117.8Q560.5 118.0 559.5 118.7Q558.5 119.4 556.4 119.3Q554.2 119.2 553.0 119.6Q551.8 120.1 550.4 119.5Q549.0 118.9 548.2 119.1Q547.5 119.2 546.8 120.0Q546.0 120.7 545.0 122.3Q543.9 124.0 543.0 126.2Q542.0 128.5 541.9 129.5Q541.8 130.6 540.2 131.2Q538.8 131.7 537.6 132.6Z","ef":"M572.8 296.8Q570.2 297.5 568.2 297.6Q566.2 297.6 565.1 297.2Q564.0 296.8 562.8 294.5Q561.6 292.2 558.5 290.8Q555.5 289.4 553.7 288.2Q552.0 287.0 550.7 283.8Q549.4 280.5 548.8 274.9Q548.1 269.2 549.2 265.0Q550.2 260.8 551.6 258.4Q553.0 256.0 552.8 254.0Q552.5 252.0 552.0 251.0Q551.5 249.9 550.8 249.3Q550.0 248.7 548.1 248.4Q546.2 248.0 545.4 247.5Q544.6 247.0 539.9 240.8Q535.2 234.5 536.0 233.0Q536.9 231.5 537.7 231.0Q538.5 230.4 540.5 231.2Q542.5 232.0 543.6 232.2Q544.8 232.4 546.0 232.3Q547.2 232.3 548.8 231.6Q550.2 230.9 551.8 230.8Q553.2 230.8 554.1 230.3Q554.9 229.8 556.2 227.9Q557.5 226.0 558.9 227.5Q560.2 229.0 561.1 228.9Q562.1 228.8 564.4 224.5Q566.8 220.2 567.1 217.4Q567.4 214.5 568.0 212.2Q568.6 210.0 569.2 209.2Q569.8 208.4 571.2 207.3Q572.8 206.3 573.1 206.5Q573.4 206.8 575.0 210.0Q576.6 213.2 578.9 215.3Q581.2 217.4 582.4 218.1Q583.5 218.8 585.1 221.1Q586.6 223.5 586.7 224.9Q586.7 226.2 587.5 227.1Q588.2 228.0 589.6 228.2Q591.0 228.3 598.1 226.8Q605.2 225.2 606.1 225.8Q606.9 226.5 607.0 228.1Q607.1 229.8 606.5 232.1Q605.8 234.5 603.7 239.1Q601.7 243.8 600.0 246.6Q598.3 249.5 596.4 251.8Q594.5 254.1 591.1 257.1Q587.6 260.0 582.9 266.2Q578.1 272.5 577.0 275.4Q576.0 278.2 575.9 279.6Q575.9 281.0 576.1 285.0Q576.4 289.0 577.4 291.8Q578.3 294.5 576.8 295.3Q575.2 296.0 572.8 296.8Z","nf":"M536.1 232.8Q535.2 234.0 534.9 234.0Q534.5 234.0 534.2 233.5Q533.8 233.0 531.7 227.4Q529.6 221.8 529.7 220.8Q529.7 219.8 530.4 217.8Q531.0 215.9 532.5 213.7Q534.1 211.5 534.1 207.8Q534.1 204.0 533.8 203.0Q533.6 202.0 532.2 200.7Q530.8 199.5 522.2 194.7Q513.8 190.0 513.0 190.0Q512.2 190.0 510.9 190.5Q509.5 191.1 506.5 190.3Q503.5 189.4 502.6 189.6Q501.8 189.7 496.5 193.2Q491.2 196.8 489.0 198.8Q486.8 200.8 485.8 201.3Q484.8 201.8 483.1 202.1Q481.5 202.3 478.2 200.1Q475.0 197.9 473.8 196.5Q472.5 195.1 465.2 189.3Q457.8 183.5 454.3 181.2Q450.8 178.9 449.1 180.0Q447.5 181.0 445.4 181.2Q443.2 181.4 442.2 181.8Q441.2 182.2 440.8 183.0Q440.4 183.8 440.1 185.9Q439.8 188.0 438.7 189.5Q437.7 191.0 437.2 192.6Q436.8 194.2 436.4 194.8Q436.0 195.3 435.1 195.6Q434.2 195.8 430.4 196.1Q426.5 196.3 426.3 195.9Q426.1 195.5 426.3 194.6Q426.5 193.8 430.1 187.1Q433.7 180.5 435.8 177.9Q437.9 175.2 439.8 174.1Q441.8 173.0 443.5 171.5Q445.1 170.0 445.6 169.0Q446.0 168.0 446.2 166.1Q446.5 164.2 447.3 162.4Q448.2 160.5 449.0 159.6Q449.8 158.6 451.9 157.2Q454.1 155.8 455.5 153.0Q457.0 150.2 458.4 150.2Q459.8 150.2 460.2 150.7Q460.8 151.3 461.6 151.6Q462.5 151.8 464.8 151.8Q467.0 151.8 470.6 150.2Q474.2 148.5 477.6 147.7Q481.0 146.9 489.1 146.4Q497.2 145.9 498.0 146.3Q498.8 146.6 499.1 147.2Q499.5 147.8 499.9 149.9Q500.3 152.0 499.9 153.9Q499.6 155.8 500.2 156.6Q500.9 157.5 501.7 158.0Q502.5 158.5 505.6 159.4Q508.8 160.2 509.8 160.8Q510.8 161.4 511.9 162.6Q513.0 163.8 516.4 165.1Q519.8 166.4 520.4 166.4Q521.0 166.4 521.4 166.1Q521.8 165.8 522.1 164.1Q522.5 162.5 523.1 161.6Q523.8 160.6 525.5 159.9Q527.2 159.2 528.1 159.4Q529.0 159.5 533.1 161.3Q537.2 163.0 540.8 163.9Q544.2 164.8 545.5 164.8Q546.8 164.8 548.5 164.2Q550.2 163.6 552.8 164.0Q555.2 164.4 556.8 164.3Q558.2 164.2 559.0 165.5Q559.8 166.8 560.3 168.6Q560.8 170.5 560.8 173.1Q560.8 175.8 560.2 176.4Q559.7 177.0 559.8 177.9Q560.0 178.8 562.1 183.0Q564.2 187.2 564.6 188.6Q565.1 190.0 566.8 192.4Q568.4 194.8 569.1 198.1Q569.7 201.5 571.2 203.8Q572.7 206.0 571.2 207.2Q569.6 208.5 569.1 209.2Q568.6 210.0 568.0 212.2Q567.4 214.5 567.1 217.4Q566.8 220.2 564.4 224.5Q562.1 228.8 561.1 228.9Q560.2 229.0 558.9 227.5Q557.5 226.0 556.2 227.9Q554.9 229.8 554.1 230.3Q553.2 230.8 551.8 230.8Q550.2 230.9 548.8 231.6Q547.2 232.3 546.0 232.3Q544.8 232.4 543.6 232.2Q542.5 232.0 540.5 231.2Q538.5 230.4 537.7 231.0Q536.9 231.5 536.1 232.8Z","wf":"M491.5 248.6Q490.2 248.8 488.2 248.7Q486.2 248.5 484.5 246.2Q482.8 243.9 481.6 243.4Q480.5 242.9 478.1 243.0Q475.8 243.2 470.9 245.2Q466.0 247.1 461.8 246.9Q457.5 246.6 453.8 247.6Q450.0 248.6 449.0 248.3Q447.9 248.0 446.9 247.4Q445.9 246.8 441.0 242.5Q436.0 238.3 434.9 235.5Q433.8 232.8 430.3 228.9Q426.9 225.0 426.3 223.6Q425.7 222.2 425.3 219.2Q424.9 216.2 426.4 211.4Q427.9 206.5 427.6 203.1Q427.3 199.8 426.9 198.2Q426.4 196.8 426.8 196.5Q427.2 196.2 430.8 196.0Q434.2 195.8 435.2 195.5Q436.2 195.1 437.0 193.0Q437.7 191.0 438.7 189.5Q439.8 188.0 440.1 185.8Q440.5 183.5 441.0 182.8Q441.4 182.0 444.3 181.6Q447.2 181.1 448.6 180.1Q450.0 179.1 450.9 179.2Q451.8 179.2 462.1 187.2Q472.5 195.1 473.8 196.5Q475.0 197.9 478.2 200.1Q481.5 202.3 483.1 202.1Q484.8 201.8 485.8 201.3Q486.8 200.8 489.0 198.8Q491.2 196.8 496.5 193.2Q501.8 189.7 502.6 189.6Q503.5 189.4 506.9 190.4Q510.2 191.4 511.3 194.9Q512.3 198.5 512.4 200.5Q512.4 202.5 512.0 205.8Q511.5 209.0 509.8 211.8Q508.1 214.5 507.5 216.0Q506.9 217.5 507.8 221.5Q508.8 225.5 505.2 232.6Q501.5 239.8 500.9 240.1Q500.2 240.5 499.1 240.6Q498.0 240.7 497.2 241.0Q496.5 241.4 495.5 242.6Q494.6 243.8 493.7 246.1Q492.8 248.5 491.5 248.6Z","nea":"M806.3 164.3Q805.8 164.8 805.0 164.8Q804.2 164.8 803.6 164.1Q803.0 163.5 801.7 161.6Q800.5 159.8 800.6 158.6Q800.7 157.5 803.2 154.6Q805.8 151.7 809.0 150.8Q812.2 149.9 813.2 148.4Q814.2 147.0 815.5 146.0Q816.9 145.0 817.5 143.8Q818.1 142.5 818.2 141.8Q818.3 141.0 817.7 138.9Q817.2 136.8 817.1 135.4Q817.0 134.0 815.9 132.6Q814.7 131.2 814.4 130.5Q814.2 129.8 814.6 128.0Q815.1 126.2 815.1 124.3Q815.0 122.4 815.8 122.2Q816.5 121.9 818.8 123.0Q821.0 124.0 823.3 124.5Q825.6 125.0 826.1 125.8Q826.6 126.5 826.2 127.6Q825.8 128.6 824.4 129.7Q823.0 130.8 821.1 131.2Q819.2 131.5 819.0 131.9Q818.7 132.2 818.8 132.6Q818.9 133.0 820.9 134.9Q822.9 136.8 823.4 137.8Q824.0 138.8 824.2 141.5Q824.4 144.2 825.0 147.1Q825.6 150.0 825.5 151.0Q825.4 152.0 824.5 152.8Q823.5 153.7 821.0 154.5Q818.5 155.2 817.1 156.3Q815.8 157.4 814.1 157.7Q812.5 158.0 810.6 159.0Q808.8 160.0 808.2 160.5Q807.7 161.0 807.2 162.4Q806.8 163.8 806.3 164.3ZM794.8 154.3Q792.8 155.3 792.1 155.3Q791.5 155.3 790.8 154.8Q790.2 154.2 788.6 150.1Q787.0 146.0 785.3 145.0Q783.5 144.0 782.7 142.2Q781.8 140.5 780.8 139.5Q779.7 138.5 780.3 137.1Q781.0 135.8 782.1 134.6Q783.2 133.4 785.0 132.6Q786.8 131.8 788.1 130.8Q789.5 129.7 790.2 129.5Q791.0 129.3 791.7 130.0Q792.5 130.8 792.0 133.0Q791.5 135.2 790.6 136.7Q789.8 138.2 789.7 138.8Q789.7 139.5 792.7 142.7Q795.8 145.9 796.7 148.1Q797.6 150.2 797.6 151.2Q797.5 152.2 797.2 152.8Q796.9 153.2 794.8 154.3ZM787.4 191.4Q786.8 192.3 786.1 192.3Q785.5 192.3 785.1 191.9Q784.6 191.5 784.2 190.1Q783.7 188.8 784.1 187.1Q784.6 185.5 785.4 184.8Q786.2 184.1 786.9 184.3Q787.6 184.5 788.0 185.5Q788.4 186.5 788.2 188.5Q788.0 190.5 787.4 191.4Z","we":"M457.2 101.6Q454.5 102.8 453.4 102.8Q452.2 102.8 451.6 102.3Q451.0 101.8 451.2 99.0Q451.5 96.2 452.0 95.3Q452.5 94.4 454.9 92.8Q457.2 91.3 457.6 92.6Q457.9 94.0 459.6 95.0Q461.3 96.0 461.3 96.9Q461.3 97.8 460.5 99.1Q459.8 100.5 457.2 101.6ZM481.6 129.2Q481.0 130.1 476.6 129.4Q472.2 128.8 470.6 127.7Q469.0 126.6 468.8 126.3Q468.6 126.0 469.2 124.0Q469.9 122.0 469.7 120.6Q469.5 119.2 468.4 117.6Q467.2 115.9 465.4 114.7Q463.6 113.5 463.4 113.0Q463.2 112.5 463.3 112.0Q463.5 111.5 464.1 111.1Q464.8 110.6 466.5 110.3Q468.2 109.9 469.5 109.1Q470.8 108.2 472.5 107.8Q474.2 107.3 476.2 105.4Q478.2 103.4 479.2 103.2Q480.2 103.0 481.2 102.4Q482.2 101.9 484.5 99.4Q486.8 97.0 489.8 96.1Q492.8 95.2 493.4 94.1Q494.0 92.9 495.5 92.9Q497.0 92.9 499.0 93.3Q501.0 93.6 503.4 93.2Q505.8 92.8 506.7 93.7Q507.6 94.5 507.5 95.6Q507.4 96.8 507.9 99.5Q508.3 102.2 507.8 103.2Q507.2 104.1 505.6 105.3Q503.9 106.5 503.8 107.2Q503.7 108.0 504.2 108.8Q504.6 109.5 505.7 110.1Q506.8 110.8 509.0 110.8Q511.2 110.9 511.9 111.2Q512.6 111.5 513.1 112.4Q513.6 113.2 513.2 114.8Q512.8 116.2 512.4 116.5Q512.0 116.8 510.0 117.2Q508.0 117.6 504.5 117.1Q501.0 116.7 498.6 117.6Q496.2 118.5 494.0 119.1Q491.8 119.6 491.1 120.2Q490.5 120.8 490.2 121.5Q490.0 122.2 490.7 124.2Q491.5 126.2 491.4 126.6Q491.2 126.9 489.8 127.6Q488.2 128.3 485.8 128.2Q483.2 128.0 482.8 128.2Q482.2 128.4 481.6 129.2ZM496.0 132.0Q495.8 133.3 495.0 133.2Q494.3 133.0 494.3 131.9Q494.2 130.8 494.7 130.3Q495.2 129.8 495.8 130.3Q496.3 130.8 496.0 132.0Z","ne":"M513.5 32.6Q511.0 34.3 509.5 34.2Q508.0 34.0 504.5 32.0Q501.0 30.0 500.5 29.4Q500.0 28.8 500.1 28.1Q500.2 27.5 501.6 27.0Q503.0 26.4 505.5 26.5Q508.0 26.6 511.5 26.0Q515.0 25.4 519.5 25.4Q524.0 25.4 525.5 25.9Q526.9 26.5 526.7 27.2Q526.5 27.9 524.9 28.7Q523.3 29.5 523.1 30.6Q523.0 31.8 522.6 32.1Q522.2 32.5 521.1 32.5Q520.0 32.5 518.8 31.8Q517.5 31.0 516.8 30.9Q516.0 30.9 513.5 32.6ZM531.9 94.8Q531.0 95.3 530.1 95.3Q529.2 95.3 528.2 94.9Q527.2 94.4 526.4 93.3Q525.5 92.1 523.8 91.4Q522.0 90.8 521.9 90.5Q521.8 90.2 522.0 88.6Q522.2 86.9 524.2 83.3Q526.1 79.8 524.2 78.1Q522.3 76.5 521.9 73.4Q521.4 70.2 521.8 69.4Q522.2 68.5 523.9 67.5Q525.5 66.5 526.3 65.8Q527.1 65.0 527.2 64.4Q527.3 63.8 527.0 63.4Q526.8 63.1 525.9 63.0Q525.0 62.9 524.3 63.2Q523.7 63.5 522.4 65.6Q521.0 67.8 519.1 68.7Q517.2 69.7 516.2 70.6Q515.2 71.5 514.8 73.0Q514.5 74.5 515.8 76.0Q517.0 77.5 517.2 78.1Q517.3 78.8 516.8 79.8Q516.4 80.8 515.0 82.0Q513.7 83.2 513.2 85.6Q512.6 88.0 509.2 90.3Q505.8 92.5 503.8 93.0Q501.8 93.5 497.8 93.1Q493.8 92.6 493.5 90.4Q493.2 88.2 493.8 87.2Q494.5 86.1 495.5 85.7Q496.5 85.2 497.2 85.2Q498.0 85.2 498.5 85.6Q499.0 86.0 499.5 87.1Q500.0 88.2 500.4 88.5Q500.8 88.7 501.3 88.3Q501.9 88.0 501.9 87.2Q501.8 86.5 500.7 84.5Q499.5 82.5 499.1 82.2Q498.8 81.9 498.0 81.9Q497.2 82.0 494.8 83.0Q492.2 84.1 491.2 84.0Q490.2 83.8 489.3 83.3Q488.4 82.8 487.7 81.8Q487.1 80.8 486.7 79.5Q486.4 78.2 486.5 75.5Q486.7 72.8 487.5 71.9Q488.2 71.0 491.0 69.4Q493.8 67.8 495.4 67.2Q497.0 66.5 498.4 65.4Q499.8 64.4 502.7 61.2Q505.6 58.0 506.5 56.2Q507.5 54.5 508.1 53.9Q508.8 53.3 512.6 51.8Q516.5 50.2 518.2 50.0Q520.0 49.8 523.8 48.9Q527.5 47.9 530.9 47.9Q534.2 47.9 536.2 48.4Q538.2 48.9 539.2 49.7Q540.2 50.5 538.7 51.9Q537.1 53.2 536.9 54.1Q536.7 55.0 537.2 56.2Q537.8 57.5 538.7 61.1Q539.7 64.8 541.2 67.6Q542.6 70.5 542.2 71.2Q541.9 72.0 539.9 73.8Q538.0 75.7 537.4 77.0Q536.7 78.2 536.8 81.4Q536.9 84.5 537.5 86.8Q538.0 89.0 535.4 91.6Q532.9 94.2 531.9 94.8ZM438.4 68.5Q436.2 69.0 434.6 68.8Q433.0 68.5 431.3 67.8Q429.6 67.0 428.4 65.2Q427.2 63.5 427.4 62.4Q427.7 61.2 428.6 60.8Q429.5 60.4 432.0 60.8Q434.5 61.1 439.1 60.5Q443.8 59.9 444.9 60.2Q446.0 60.6 446.8 61.3Q447.5 62.0 447.8 62.9Q448.0 63.8 447.3 64.8Q446.5 65.8 443.5 66.9Q440.5 68.0 438.4 68.5Z","soa":"M688.0 242.4Q687.0 243.3 686.0 243.3Q685.0 243.3 684.3 242.6Q683.7 242.0 683.2 240.0Q682.7 238.0 682.5 235.6Q682.3 233.2 680.0 234.9Q677.8 236.6 676.9 236.5Q676.0 236.4 675.2 235.7Q674.5 235.0 670.9 226.6Q667.4 218.2 665.8 215.0Q664.2 211.8 662.4 204.7Q660.5 197.6 658.6 197.7Q656.8 197.8 655.3 197.1Q653.9 196.5 653.1 195.5Q652.2 194.5 651.4 192.8Q650.5 191.0 646.9 187.7Q643.2 184.3 642.5 184.1Q641.8 183.9 637.8 184.1Q633.8 184.4 632.5 184.2Q631.2 184.0 631.4 182.6Q631.6 181.2 632.5 180.0Q633.3 178.8 633.5 178.0Q633.6 177.2 633.0 176.0Q632.5 174.7 631.1 173.3Q629.6 172.0 629.1 171.0Q628.5 170.0 628.5 167.9Q628.6 165.8 627.4 163.6Q626.2 161.5 625.7 158.5Q625.2 155.5 625.8 153.8Q626.5 152.1 627.8 152.1Q629.0 152.1 629.8 151.8Q630.5 151.5 633.2 148.9Q636.0 146.3 637.0 146.1Q638.0 145.9 640.6 146.3Q643.2 146.6 646.0 145.4Q648.8 144.1 649.2 144.3Q649.8 144.4 650.9 145.6Q652.0 146.8 655.5 146.4Q659.0 146.0 661.6 148.2Q664.2 150.5 666.4 151.6Q668.6 152.8 669.5 153.8Q670.4 154.8 671.3 156.8Q672.3 158.8 672.5 160.9Q672.7 163.0 673.2 163.8Q673.7 164.5 675.5 165.7Q677.2 166.8 679.6 167.6Q682.0 168.3 687.6 171.4Q693.2 174.5 694.6 174.8Q696.0 175.1 698.1 175.1Q700.2 175.1 702.1 174.8Q704.0 174.4 706.1 174.7Q708.2 175.1 709.0 174.9Q709.8 174.6 711.9 173.2Q714.0 171.7 715.2 171.4Q716.5 171.1 717.5 171.4Q718.5 171.6 720.0 172.9Q721.5 174.2 721.1 175.4Q720.8 176.5 719.3 178.1Q717.7 179.8 717.1 182.5Q716.5 185.2 715.6 186.9Q714.7 188.5 714.2 190.8Q713.8 193.0 713.0 194.6Q712.2 196.1 711.9 196.2Q711.6 196.2 710.9 195.3Q710.2 194.4 709.8 194.1Q709.2 193.9 704.8 194.9Q700.2 196.0 699.4 197.6Q698.6 199.2 696.9 200.8Q695.1 202.2 691.6 206.6Q688.0 210.9 686.0 212.7Q683.9 214.5 683.8 215.8Q683.6 217.0 684.0 219.1Q684.4 221.2 683.8 226.5Q683.2 231.8 684.3 232.2Q685.5 232.7 686.3 233.5Q687.1 234.2 688.2 236.8Q689.3 239.2 689.2 240.4Q689.0 241.5 688.0 242.4Z","cf":"M529.1 316.9Q528.2 317.3 525.6 317.2Q523.0 317.1 520.2 316.4Q517.5 315.7 513.5 315.6Q509.5 315.6 505.4 315.1Q501.2 314.5 501.3 313.1Q501.4 311.8 502.3 308.0Q503.2 304.2 504.7 301.6Q506.2 299.0 506.4 297.6Q506.6 296.2 505.9 293.9Q505.2 291.5 505.1 289.2Q505.0 287.0 503.4 282.2Q501.8 277.5 498.6 273.2Q495.5 269.0 494.7 267.1Q493.9 265.2 494.9 260.4Q495.8 255.5 495.9 254.2Q495.9 253.0 495.6 252.2Q495.3 251.5 494.1 250.0Q492.9 248.5 493.7 246.2Q494.5 243.9 495.1 243.0Q495.8 242.1 496.7 241.4Q497.7 240.8 499.0 240.6Q500.2 240.5 500.9 240.1Q501.5 239.8 505.2 232.6Q508.8 225.5 507.8 221.5Q506.9 217.5 507.4 216.1Q507.9 214.8 509.4 212.6Q510.8 210.5 511.3 209.2Q511.8 208.0 512.1 203.4Q512.4 198.8 511.4 195.1Q510.4 191.5 510.6 191.1Q510.8 190.7 511.6 190.3Q512.5 189.9 513.8 190.2Q515.0 190.5 518.4 192.3Q521.8 194.2 526.2 196.8Q530.8 199.5 532.0 200.5Q533.3 201.5 533.7 202.6Q534.1 203.8 534.2 207.0Q534.3 210.2 534.1 211.2Q533.8 212.2 532.6 213.6Q531.5 215.0 531.0 216.1Q530.5 217.2 530.0 218.8Q529.6 220.2 529.8 221.6Q530.0 223.0 532.1 228.4Q534.2 233.8 539.6 240.5Q544.9 247.2 545.6 247.6Q546.2 248.0 547.9 248.3Q549.5 248.5 550.4 249.1Q551.2 249.6 551.8 250.4Q552.3 251.2 552.7 252.9Q553.1 254.5 553.0 255.4Q552.9 256.2 551.6 258.5Q550.2 260.8 549.2 264.9Q548.1 269.0 548.8 274.8Q549.4 280.5 550.5 282.9Q551.5 285.2 551.6 286.0Q551.7 286.8 550.1 287.5Q548.5 288.2 547.8 289.1Q547.0 289.9 546.5 294.7Q546.0 299.5 542.9 298.9Q539.8 298.3 537.9 297.6Q536.0 297.0 535.5 297.2Q535.0 297.5 534.1 299.4Q533.2 301.3 531.4 302.3Q529.5 303.2 529.2 304.2Q528.9 305.2 528.9 308.0Q528.9 310.8 529.6 313.2Q530.4 315.8 530.2 316.1Q530.0 316.5 529.1 316.9Z","nz":"M880.2 405.9Q878.2 406.8 877.1 406.8Q876.0 406.8 875.0 406.4Q873.9 406.0 873.5 405.1Q873.2 404.2 873.7 403.2Q874.2 402.2 877.1 400.4Q880.0 398.5 884.5 396.2Q889.0 394.0 892.4 391.4Q895.8 388.7 896.6 388.4Q897.5 388.1 899.2 388.7Q901.0 389.2 901.5 389.1Q902.0 388.9 902.5 388.1Q903.0 387.2 903.2 385.4Q903.3 383.5 904.7 382.0Q906.0 380.5 906.9 378.9Q907.8 377.2 908.0 376.4Q908.1 375.5 908.0 373.4Q907.8 371.2 908.3 370.8Q908.8 370.4 909.4 370.6Q910.0 370.8 910.4 371.4Q910.8 372.0 911.0 373.8Q911.2 375.5 911.7 376.4Q912.1 377.2 912.7 377.8Q913.2 378.4 914.6 378.9Q916.0 379.5 915.8 380.5Q915.6 381.5 911.1 385.3Q906.5 389.0 905.4 389.7Q904.2 390.3 902.6 390.4Q901.0 390.5 897.0 394.0Q893.0 397.5 890.4 398.9Q887.8 400.2 885.0 402.6Q882.2 405.0 880.2 405.9Z","ea":"M760.8 204.6Q760.0 205.3 758.9 205.2Q757.8 205.0 757.1 204.1Q756.5 203.2 756.5 202.6Q756.5 202.0 757.4 200.4Q758.3 198.8 758.1 198.0Q757.9 197.2 757.1 196.6Q756.2 196.0 754.9 195.9Q753.5 195.8 750.6 193.3Q747.8 190.7 746.4 190.6Q745.0 190.4 741.9 191.2Q738.8 191.9 737.0 193.2Q735.2 194.6 734.5 194.6Q733.8 194.5 732.9 194.1Q732.0 193.6 730.3 191.1Q728.6 188.5 727.2 187.1Q725.7 185.8 725.6 185.2Q725.5 184.8 726.1 182.8Q726.6 180.8 726.6 179.8Q726.6 178.8 726.2 177.8Q725.8 176.8 724.8 175.8Q723.8 174.8 722.8 174.5Q721.7 174.2 720.0 172.9Q718.2 171.5 717.5 171.3Q716.8 171.1 715.6 171.3Q714.5 171.5 712.1 173.0Q709.8 174.6 709.0 174.9Q708.2 175.1 706.0 174.7Q703.8 174.4 702.1 174.8Q700.5 175.1 698.1 175.1Q695.8 175.1 693.9 174.6Q692.0 174.1 687.0 171.2Q682.0 168.3 679.6 167.5Q677.1 166.8 675.3 165.5Q673.5 164.3 673.1 163.5Q672.7 162.8 672.5 160.8Q672.3 158.8 671.4 156.8Q670.5 154.9 669.6 153.9Q668.8 152.9 666.5 151.7Q664.2 150.5 661.7 148.3Q659.2 146.1 658.9 144.8Q658.5 143.5 657.2 142.1Q656.0 140.8 655.8 139.9Q655.6 139.0 656.3 138.1Q657.0 137.1 660.5 135.7Q664.0 134.3 666.1 132.8Q668.1 131.2 668.5 130.4Q668.8 129.5 668.9 128.6Q668.9 127.8 668.4 126.0Q667.9 124.2 668.0 123.6Q668.1 123.0 669.5 121.8Q671.0 120.6 671.6 118.9Q672.2 117.2 674.4 116.3Q676.5 115.5 677.8 112.8Q679.0 110.0 680.8 109.5Q682.5 108.9 685.8 107.2Q689.0 105.4 690.5 105.4Q692.0 105.4 694.6 106.3Q697.2 107.3 699.4 107.4Q701.5 107.5 702.3 107.0Q703.0 106.5 703.1 104.6Q703.2 102.8 704.0 102.3Q704.8 101.9 707.4 102.4Q710.0 103.0 712.6 104.6Q715.2 106.3 719.1 106.3Q723.0 106.4 726.0 107.6Q729.0 108.9 730.8 109.2Q732.5 109.6 734.9 109.3Q737.2 109.0 739.8 108.0Q742.2 106.9 746.5 107.5Q750.8 108.1 751.5 107.7Q752.2 107.2 752.6 106.4Q753.0 105.5 753.2 103.8Q753.4 102.0 753.2 100.2Q753.0 98.5 753.6 98.0Q754.2 97.5 755.8 97.2Q757.2 96.9 759.6 97.4Q762.0 98.0 763.4 98.6Q764.8 99.2 769.2 103.5Q773.7 107.8 776.8 108.9Q780.0 110.0 782.4 111.8Q784.8 113.6 785.6 113.8Q786.5 114.1 788.8 113.5Q791.0 112.9 791.8 113.3Q792.6 113.8 793.0 115.0Q793.3 116.2 793.3 118.0Q793.3 119.8 791.9 121.5Q790.4 123.2 790.9 125.2Q791.3 127.2 791.3 128.1Q791.2 129.0 787.2 131.2Q783.2 133.4 782.1 134.6Q781.0 135.8 780.1 137.4Q779.2 139.1 776.6 139.8Q774.0 140.5 773.5 140.1Q773.0 139.8 772.5 138.5Q772.0 137.2 771.5 137.1Q771.0 136.9 770.4 137.3Q769.8 137.6 768.2 139.3Q766.7 141.0 766.9 141.7Q767.0 142.4 768.5 143.5Q770.0 144.7 772.2 144.5Q774.5 144.4 775.5 144.7Q776.5 145.1 777.0 145.5Q777.5 146.0 777.4 146.8Q777.3 147.5 775.8 149.2Q774.2 151.0 774.1 152.0Q773.9 153.0 777.9 157.8Q781.9 162.5 782.4 164.5Q783.0 166.5 783.9 168.1Q784.8 169.8 784.8 171.1Q784.8 172.5 783.8 175.2Q782.7 178.0 782.1 180.6Q781.5 183.2 780.5 184.8Q779.5 186.3 777.1 188.7Q774.8 191.0 768.4 193.7Q762.0 196.4 761.6 197.2Q761.2 198.0 761.7 199.2Q762.3 200.5 762.3 201.5Q762.3 202.5 761.9 203.2Q761.6 204.0 760.8 204.6Z","cd":"M276.0 130.4Q273.5 131.0 272.9 131.0Q272.2 131.0 272.1 130.5Q271.9 130.0 273.1 127.4Q274.3 124.8 274.4 123.8Q274.6 122.8 274.4 121.9Q274.2 121.0 272.3 118.5Q270.4 116.0 267.8 114.5Q265.2 112.9 261.5 112.7Q257.8 112.6 253.6 111.4Q249.5 110.1 217.8 110.1Q186.0 110.1 183.4 111.1Q180.8 112.0 179.5 112.0Q178.2 112.1 176.9 110.0Q175.6 108.0 175.3 107.0Q175.0 106.0 175.8 104.1Q176.6 102.2 176.6 101.2Q176.6 100.2 176.1 98.6Q175.7 97.0 175.7 95.6Q175.7 94.2 177.5 93.2Q179.2 92.1 180.0 91.1Q180.8 90.0 180.4 88.2Q179.9 86.5 179.8 84.5Q179.6 82.5 179.2 81.5Q178.8 80.5 178.2 80.0Q177.6 79.5 175.8 79.8Q174.0 80.1 173.2 79.8Q172.4 79.5 171.3 78.1Q170.2 76.8 170.2 75.9Q170.2 75.0 172.4 72.4Q174.5 69.9 182.7 61.7Q190.9 53.5 191.8 52.3Q192.8 51.0 196.6 52.0Q200.5 52.9 202.6 52.3Q204.8 51.7 209.9 50.9Q215.0 50.2 218.1 50.0Q221.2 49.9 222.6 50.4Q224.0 50.9 227.5 50.8Q231.0 50.7 235.4 51.7Q239.8 52.8 240.5 52.3Q241.2 51.8 241.6 50.8Q242.0 49.8 242.1 49.0Q242.1 48.2 241.8 47.7Q241.5 47.2 241.0 47.0Q240.5 46.9 238.0 47.5Q235.5 48.1 234.4 48.1Q233.2 48.1 232.3 47.4Q231.4 46.8 231.2 46.0Q231.0 45.2 231.7 44.4Q232.4 43.5 235.6 41.5Q238.7 39.5 239.7 39.2Q240.8 38.9 242.9 38.9Q245.0 38.9 248.4 39.3Q251.8 39.7 253.6 40.9Q255.5 42.0 257.8 42.6Q260.0 43.1 262.6 43.2Q265.2 43.3 267.1 42.5Q269.0 41.7 270.5 41.4Q272.0 41.2 272.5 41.3Q273.0 41.5 273.2 42.1Q273.4 42.8 272.7 44.0Q272.0 45.2 271.8 46.4Q271.6 47.5 272.7 49.5Q273.8 51.5 273.5 52.0Q273.3 52.5 271.8 53.8Q270.2 55.0 270.7 55.3Q271.2 55.6 272.1 55.6Q273.0 55.6 273.6 55.3Q274.2 55.1 275.2 54.0Q276.2 52.9 277.2 52.3Q278.2 51.7 279.0 51.4Q279.8 51.1 281.1 51.2Q282.5 51.3 283.0 50.8Q283.5 50.3 283.7 49.8Q283.8 49.2 283.7 48.8Q283.5 48.3 281.5 47.3Q279.4 46.2 278.8 45.2Q278.1 44.2 278.4 43.8Q278.7 43.2 280.6 42.1Q282.5 41.0 284.6 40.1Q286.8 39.2 286.4 38.6Q286.1 38.0 284.2 37.0Q282.4 36.0 282.3 35.5Q282.2 35.0 282.4 34.5Q282.7 34.0 284.6 34.2Q286.5 34.3 288.8 33.6Q291.0 33.0 292.1 33.3Q293.2 33.7 294.4 34.7Q295.5 35.7 296.1 35.7Q296.8 35.8 297.3 35.3Q297.8 34.8 298.3 32.4Q298.8 30.0 299.7 29.3Q300.5 28.7 301.9 29.2Q303.2 29.6 304.5 31.3Q305.8 33.0 306.6 33.3Q307.5 33.6 308.0 33.5Q308.5 33.4 308.9 33.1Q309.3 32.8 309.3 32.2Q309.3 31.8 307.8 30.2Q306.2 28.6 306.1 27.8Q305.9 27.0 306.2 26.3Q306.5 25.7 307.9 24.9Q309.2 24.2 311.6 23.7Q314.0 23.1 316.4 23.6Q318.8 24.1 320.9 23.0Q323.0 21.9 329.6 21.5Q336.2 21.1 339.5 20.5Q342.8 19.9 353.8 19.9Q364.8 19.9 367.0 20.2Q369.2 20.5 370.5 21.0Q371.8 21.5 371.7 21.9Q371.5 22.2 370.6 22.6Q369.8 23.0 366.5 23.6Q363.2 24.2 360.8 25.2Q358.2 26.3 350.9 27.9Q343.5 29.5 339.4 30.8Q335.2 32.2 331.1 34.6Q327.0 37.0 326.2 38.2Q325.5 39.5 325.6 39.9Q325.8 40.4 327.0 41.1Q328.2 41.9 330.2 43.7Q332.2 45.5 333.9 46.0Q335.5 46.6 338.2 48.0Q341.0 49.4 341.5 50.3Q342.0 51.2 342.1 53.0Q342.2 54.7 345.1 56.5Q348.0 58.2 348.4 58.7Q348.8 59.2 348.8 59.8Q348.8 60.2 348.3 60.9Q347.9 61.5 345.7 62.8Q343.5 64.0 342.4 64.0Q341.2 64.0 340.0 63.3Q338.8 62.5 338.3 62.5Q337.9 62.5 337.8 62.9Q337.7 63.2 338.5 64.5Q339.3 65.8 339.3 66.8Q339.4 67.8 339.0 68.6Q338.5 69.5 338.0 70.0Q337.5 70.4 335.4 71.5Q333.2 72.5 331.9 72.6Q330.5 72.6 327.4 71.6Q324.2 70.5 322.9 68.9Q321.6 67.2 320.9 66.8Q320.2 66.4 316.4 66.4Q312.5 66.3 312.4 65.5Q312.2 64.8 312.7 64.1Q313.2 63.5 314.5 63.1Q315.8 62.7 316.8 62.8Q317.8 62.9 319.0 62.6Q320.2 62.3 322.6 60.1Q325.0 58.0 324.6 57.6Q324.2 57.2 322.6 57.7Q321.0 58.3 320.1 57.9Q319.2 57.6 319.1 57.1Q319.0 56.5 319.8 55.2Q320.6 54.0 320.3 53.4Q320.0 52.7 316.8 52.6Q313.5 52.4 313.0 52.8Q312.5 53.2 310.6 56.0Q308.8 58.8 305.6 60.5Q302.5 62.2 302.5 62.9Q302.5 63.5 303.5 65.1Q304.5 66.8 304.3 67.4Q304.0 68.0 301.9 68.3Q299.8 68.5 298.8 69.5Q297.8 70.6 295.8 69.8Q293.9 69.0 292.6 68.1Q291.2 67.2 288.5 67.6Q285.8 68.0 281.8 69.9Q277.9 71.8 275.4 73.2Q273.0 74.7 271.2 76.2Q269.5 77.6 269.0 78.6Q268.5 79.5 269.2 81.8Q270.0 84.0 270.4 84.5Q270.8 85.0 273.1 85.8Q275.5 86.5 278.4 88.3Q281.2 90.0 283.6 90.6Q286.0 91.2 286.7 91.6Q287.3 92.0 287.6 92.8Q287.9 93.5 287.8 96.9Q287.7 100.2 288.0 100.8Q288.2 101.3 288.9 101.4Q289.5 101.6 290.1 101.4Q290.8 101.1 291.3 100.4Q291.9 99.8 293.0 96.4Q294.0 93.1 294.9 92.5Q295.8 91.8 298.0 90.8Q300.2 89.8 301.3 88.9Q302.3 88.0 302.7 86.9Q303.1 85.8 302.8 83.4Q302.5 81.0 303.7 79.4Q305.0 77.8 306.0 75.2Q307.0 72.8 308.1 71.6Q309.2 70.5 310.2 70.3Q311.2 70.2 315.2 70.8Q319.2 71.5 321.6 73.5Q324.0 75.5 324.2 76.0Q324.4 76.5 324.2 78.1Q324.0 79.8 324.9 80.6Q325.8 81.5 327.0 81.4Q328.2 81.2 330.5 79.4Q332.8 77.7 333.8 77.6Q334.8 77.5 335.4 78.4Q336.1 79.2 336.8 81.2Q337.5 83.2 338.1 86.4Q338.7 89.5 341.1 91.3Q343.5 93.1 344.9 95.2Q346.4 97.2 346.3 98.6Q346.3 100.0 345.1 103.1Q343.9 106.2 344.2 106.8Q344.5 107.3 345.8 108.0Q347.0 108.7 347.4 109.4Q347.9 110.0 348.1 112.2Q348.4 114.5 348.1 115.3Q347.8 116.1 347.2 116.5Q346.8 116.8 346.1 116.9Q345.5 116.9 340.5 115.8Q335.5 114.8 334.8 114.4Q334.2 114.0 334.2 112.9Q334.2 111.8 336.2 109.0Q338.3 106.2 338.3 105.7Q338.2 105.2 335.5 106.1Q332.8 107.0 330.9 107.3Q329.0 107.5 327.6 108.5Q326.2 109.6 324.4 108.6Q322.5 107.7 321.8 107.6Q321.0 107.5 320.5 107.9Q320.1 108.2 321.0 109.0Q321.8 109.8 322.0 110.4Q322.1 111.0 321.3 112.6Q320.5 114.2 320.6 115.2Q320.7 116.2 321.2 116.7Q321.8 117.2 323.0 117.6Q324.2 118.0 325.0 118.1Q325.8 118.1 327.0 117.7Q328.2 117.3 328.8 117.8Q329.3 118.2 329.0 119.2Q328.8 120.1 326.4 121.5Q324.0 122.8 319.8 124.6Q315.5 126.4 314.6 126.3Q313.8 126.3 312.8 125.0Q311.8 123.8 311.4 120.2Q310.9 116.8 310.6 116.4Q310.2 116.0 309.5 116.0Q308.8 115.9 308.0 116.3Q307.2 116.6 305.8 118.4Q304.2 120.1 303.2 120.8Q302.2 121.5 300.9 121.9Q299.5 122.3 296.8 122.4Q294.0 122.4 293.0 122.6Q292.0 122.9 289.5 124.3Q287.0 125.8 284.5 126.4Q282.0 127.0 280.2 128.3Q278.5 129.7 276.0 130.4ZM293.4 32.1Q292.5 32.3 291.8 32.3Q291.0 32.4 289.7 31.8Q288.4 31.2 287.8 30.6Q287.2 30.0 287.3 29.2Q287.4 28.5 288.1 28.1Q288.8 27.7 290.0 27.7Q291.2 27.6 292.9 28.2Q294.6 28.8 295.0 29.2Q295.5 29.8 295.5 30.2Q295.5 30.8 294.9 31.3Q294.2 31.9 293.4 32.1ZM266.2 39.3Q263.0 40.0 261.6 39.9Q260.2 39.8 255.5 38.2Q250.8 36.5 250.2 36.3Q249.6 36.0 249.5 35.6Q249.3 35.2 249.9 34.8Q250.4 34.2 252.7 33.5Q255.0 32.7 257.8 32.4Q260.5 32.1 264.2 34.0Q268.0 35.9 268.6 36.0Q269.2 36.1 270.0 35.3Q270.8 34.5 270.8 33.9Q270.8 33.2 270.3 32.6Q269.9 32.0 270.1 31.5Q270.2 30.9 271.8 30.3Q273.2 29.7 274.0 29.7Q274.8 29.7 275.1 30.0Q275.5 30.2 275.1 31.9Q274.7 33.5 276.0 34.8Q277.3 36.0 277.3 36.8Q277.2 37.5 275.4 38.3Q273.5 39.1 271.5 38.9Q269.5 38.6 266.2 39.3ZM303.3 41.7Q303.9 41.8 304.4 41.5Q305.0 41.2 305.0 40.9Q305.0 40.5 303.8 40.0Q302.5 39.6 302.0 38.5Q301.4 37.5 301.1 37.4Q300.8 37.3 300.5 37.8Q300.3 38.2 300.5 38.8Q300.7 39.2 301.7 40.5Q302.8 41.7 303.3 41.7ZM290.5 41.5Q291.1 41.8 292.1 41.0Q293.1 40.2 293.0 39.5Q293.0 38.8 292.0 38.9Q291.0 39.0 290.4 39.4Q289.8 39.8 289.9 40.5Q290.0 41.2 290.5 41.5ZM299.8 54.8Q300.6 54.8 301.4 54.3Q302.2 53.9 302.7 53.1Q303.2 52.2 301.5 50.6Q299.8 49.0 299.8 46.8Q299.8 44.5 299.0 44.3Q298.2 44.2 296.6 44.6Q295.0 45.0 294.5 45.4Q294.0 45.8 293.7 46.5Q293.4 47.2 293.8 49.4Q294.2 51.5 295.7 52.3Q297.2 53.2 298.1 54.0Q299.0 54.8 299.8 54.8ZM171.9 97.7Q171.2 98.6 170.8 98.4Q170.3 98.2 170.2 97.6Q170.0 97.0 170.2 96.4Q170.5 95.7 171.1 95.4Q171.8 95.2 172.1 95.5Q172.5 95.8 172.5 96.2Q172.6 96.8 171.9 97.7Z","gl":"M381.4 77.9Q380.5 78.5 379.4 78.5Q378.2 78.5 374.5 77.1Q370.8 75.6 369.8 74.4Q368.8 73.1 367.6 70.3Q366.5 67.5 365.8 64.1Q365.1 60.8 365.5 59.4Q365.9 58.0 367.1 56.1Q368.3 54.2 367.9 52.8Q367.4 51.2 367.9 49.9Q368.3 48.5 368.2 46.9Q368.1 45.2 368.5 43.5Q368.9 41.8 368.3 40.2Q367.8 38.8 367.0 38.0Q366.2 37.2 364.9 36.7Q363.5 36.2 357.4 36.1Q351.2 36.1 350.4 35.9Q349.5 35.7 348.0 34.3Q346.5 33.0 346.1 32.1Q345.7 31.2 345.7 30.2Q345.8 29.2 350.3 28.2Q354.8 27.2 356.1 27.2Q357.5 27.3 358.4 26.5Q359.2 25.7 360.4 25.2Q361.5 24.7 365.6 23.9Q369.8 23.0 371.1 22.4Q372.5 21.7 384.9 21.4Q397.2 21.1 401.8 20.2Q406.2 19.4 417.5 19.0Q428.8 18.6 431.5 18.9Q434.2 19.2 437.2 19.8Q440.2 20.5 442.4 21.4Q444.5 22.3 449.6 22.4Q454.8 22.4 455.7 22.8Q456.6 23.2 456.6 23.6Q456.6 24.0 456.0 24.4Q455.5 24.8 451.0 26.3Q446.4 27.8 445.2 28.8Q443.9 29.8 443.7 30.4Q443.4 31.0 443.8 32.4Q444.1 33.8 443.3 35.9Q442.4 38.0 441.3 39.3Q440.2 40.6 438.0 42.1Q435.8 43.7 435.5 44.3Q435.2 45.0 435.0 46.9Q434.9 48.8 434.1 49.6Q433.3 50.5 429.0 52.5Q424.8 54.5 417.9 55.7Q411.0 57.0 407.5 59.1Q404.0 61.3 398.8 62.6Q393.6 64.0 391.8 66.2Q390.0 68.4 388.1 70.2Q386.1 72.0 384.2 74.6Q382.2 77.3 381.4 77.9Z","au":"M838.5 381.6Q836.2 382.8 835.5 382.8Q834.8 382.8 833.2 382.4Q831.8 381.9 830.0 382.2Q828.2 382.6 825.5 381.5Q822.7 380.5 822.0 379.4Q821.2 378.2 821.0 376.1Q820.8 374.0 819.6 372.9Q818.4 371.8 818.0 370.8Q817.5 369.9 815.6 369.6Q813.8 369.3 812.4 366.2Q811.1 363.0 810.3 362.5Q809.5 362.0 807.4 361.3Q805.2 360.7 803.2 360.8Q801.2 360.9 796.5 362.1Q791.8 363.2 789.8 364.1Q787.8 365.1 785.9 366.3Q784.0 367.5 780.2 367.8Q776.5 368.0 772.1 369.6Q767.8 371.3 766.5 371.1Q765.2 370.8 764.2 369.9Q763.1 369.0 762.9 368.4Q762.6 367.8 762.8 367.0Q763.0 366.2 763.9 364.9Q764.8 363.5 765.2 362.0Q765.6 360.5 765.6 356.5Q765.6 352.5 765.1 347.8Q764.7 343.0 765.1 341.6Q765.6 340.2 765.9 338.1Q766.1 336.0 766.9 334.0Q767.7 332.0 768.2 331.2Q768.8 330.5 772.1 328.3Q775.5 326.1 781.0 324.4Q786.5 322.8 787.5 322.3Q788.5 321.8 789.9 320.3Q791.3 318.8 792.3 316.8Q793.4 314.8 795.4 313.4Q797.5 312.1 799.6 309.7Q801.8 307.3 802.9 306.4Q804.0 305.6 805.6 305.1Q807.2 304.6 809.1 305.6Q811.0 306.6 811.9 306.5Q812.8 306.3 814.5 303.7Q816.3 301.0 817.1 299.2Q818.0 297.3 819.5 297.5Q821.0 297.6 822.6 297.4Q824.2 297.2 828.6 298.3Q833.0 299.4 833.3 299.8Q833.6 300.2 833.6 301.0Q833.6 301.8 833.1 303.2Q832.7 304.8 831.9 305.9Q831.2 307.0 831.2 307.6Q831.2 308.2 833.5 310.4Q835.7 312.5 837.7 313.8Q839.8 315.0 840.2 315.1Q840.8 315.1 841.5 314.6Q842.2 314.1 842.8 313.2Q843.4 312.2 845.1 305.9Q846.7 299.5 847.6 298.0Q848.4 296.5 849.0 296.3Q849.5 296.2 850.2 296.8Q850.9 297.5 851.7 301.1Q852.6 304.8 853.8 306.1Q855.0 307.4 855.3 308.1Q855.5 308.8 856.2 314.2Q857.0 319.8 859.1 322.1Q861.3 324.5 862.1 326.8Q862.8 329.0 863.7 330.2Q864.5 331.4 865.1 333.1Q865.7 334.8 867.0 337.0Q868.3 339.2 868.4 340.6Q868.6 342.0 867.7 346.6Q866.8 351.2 863.8 356.4Q860.9 361.5 858.4 363.9Q855.9 366.2 851.2 372.4Q846.5 378.5 845.6 379.0Q844.8 379.5 842.8 380.0Q840.8 380.5 838.5 381.6ZM831.5 396.6Q830.0 397.3 829.1 397.1Q828.2 397.0 827.6 396.1Q827.0 395.2 827.1 393.4Q827.2 391.5 827.5 390.4Q827.9 389.2 828.8 388.7Q829.8 388.1 833.0 388.5Q836.2 388.9 836.5 389.6Q836.8 390.2 836.3 391.5Q835.8 392.8 834.4 394.3Q833.0 395.9 831.5 396.6Z","sib":"M661.4 29.0Q660.8 29.5 657.9 29.4Q655.0 29.3 651.2 28.5Q647.5 27.6 646.8 27.2Q646.1 26.8 645.9 26.1Q645.7 25.5 646.1 24.9Q646.5 24.4 647.2 24.1Q648.0 23.7 649.1 23.5Q650.2 23.4 651.4 23.5Q652.5 23.7 656.8 25.2Q661.0 26.7 661.5 27.6Q662.0 28.5 661.4 29.0ZM793.8 129.9Q793.0 130.3 792.2 129.8Q791.5 129.2 790.9 126.6Q790.4 124.0 790.5 123.2Q790.7 122.5 791.7 121.7Q792.8 120.9 793.0 120.3Q793.3 119.8 793.3 118.0Q793.3 116.2 792.8 114.8Q792.2 113.4 791.2 113.1Q790.2 112.9 788.4 113.5Q786.5 114.1 785.6 113.8Q784.8 113.6 782.4 111.8Q780.0 110.0 776.8 108.9Q773.7 107.8 769.2 103.5Q764.8 99.2 761.9 98.2Q759.0 97.2 757.1 97.2Q755.2 97.2 754.2 97.7Q753.2 98.2 753.1 101.8Q753.1 105.2 752.9 106.0Q752.6 106.8 751.9 107.3Q751.2 107.9 750.1 108.0Q749.0 108.1 745.6 107.5Q742.2 106.9 739.8 108.0Q737.2 109.0 735.6 109.3Q734.0 109.6 731.8 109.3Q729.5 109.0 726.2 107.7Q723.0 106.4 719.2 106.4Q715.5 106.4 712.8 104.7Q710.0 103.0 707.5 102.4Q705.0 101.9 704.1 102.3Q703.2 102.8 703.1 104.6Q703.0 106.5 702.3 107.0Q701.5 107.5 699.4 107.4Q697.2 107.3 694.6 106.3Q692.0 105.4 690.5 105.4Q689.0 105.4 685.8 107.2Q682.5 108.9 680.8 109.4Q679.0 109.8 676.5 108.8Q674.0 107.8 671.6 106.4Q669.2 105.0 667.1 104.9Q665.0 104.8 662.6 104.3Q660.2 103.8 657.1 101.0Q654.0 98.1 651.9 96.8Q649.8 95.5 649.0 95.3Q648.2 95.2 646.6 95.8Q645.0 96.3 644.2 96.3Q643.5 96.3 641.0 95.5Q638.5 94.7 636.8 93.5Q635.0 92.2 633.9 91.9Q632.8 91.6 625.1 93.5Q617.5 95.5 616.9 96.0Q616.2 96.5 615.4 98.5Q614.5 100.5 613.4 100.4Q612.2 100.3 611.2 99.5Q610.2 98.8 609.8 96.8Q609.4 94.8 608.3 93.8Q607.2 92.8 607.4 91.5Q607.5 90.2 606.2 89.0Q605.0 87.8 605.7 85.0Q606.4 82.2 605.8 80.6Q605.2 79.0 605.1 77.1Q605.1 75.2 604.1 71.5Q603.2 67.8 603.3 66.6Q603.4 65.5 604.1 64.7Q604.8 63.9 608.5 60.9Q612.2 58.0 612.2 57.4Q612.3 56.8 611.4 54.6Q610.5 52.5 611.0 52.0Q611.6 51.5 611.5 49.5Q611.5 47.4 613.1 44.9Q614.8 42.5 615.6 42.2Q616.5 41.9 617.5 42.2Q618.5 42.5 619.5 43.0Q620.5 43.5 621.9 44.6Q623.2 45.8 624.4 45.1Q625.5 44.4 627.2 44.6Q629.0 44.8 631.6 44.1Q634.2 43.3 636.1 42.0Q638.0 40.7 640.5 40.5Q643.0 40.3 644.4 39.0Q645.8 37.7 647.1 37.2Q648.5 36.7 654.0 35.6Q659.5 34.4 662.8 34.3Q666.0 34.3 667.0 33.8Q668.0 33.3 668.2 32.7Q668.5 32.0 666.7 31.5Q665.0 31.0 664.4 30.3Q663.9 29.5 664.3 28.9Q664.7 28.2 665.6 27.9Q666.5 27.6 668.5 28.0Q670.5 28.5 672.3 29.6Q674.2 30.8 677.8 32.0Q681.5 33.3 685.0 33.3Q688.5 33.4 690.9 34.1Q693.2 34.7 694.1 35.3Q695.0 35.9 695.9 37.7Q696.7 39.5 698.0 40.1Q699.2 40.8 703.6 41.0Q708.0 41.2 711.8 41.9Q715.5 42.6 718.1 41.8Q720.8 40.9 724.0 41.2Q727.2 41.4 728.6 41.8Q730.0 42.2 732.4 44.1Q734.8 46.0 736.1 46.7Q737.5 47.3 739.4 46.9Q741.2 46.4 746.1 46.2Q751.0 46.0 751.8 45.5Q752.5 45.0 752.8 44.2Q753.1 43.5 753.0 42.4Q752.9 41.2 753.4 41.1Q754.0 40.9 757.0 42.1Q760.0 43.3 763.6 43.8Q767.2 44.3 769.2 44.4Q771.2 44.4 776.8 46.1Q782.2 47.8 786.6 47.6Q791.0 47.4 793.5 47.8Q796.0 48.2 798.6 49.5Q801.2 50.8 802.4 51.1Q803.5 51.3 808.6 51.4Q813.8 51.4 815.4 51.1Q817.0 50.8 819.0 51.1Q821.0 51.4 822.8 50.9Q824.5 50.4 829.6 50.6Q834.8 50.9 841.9 52.6Q849.0 54.2 855.2 56.1Q861.5 58.0 864.5 58.4Q867.5 58.7 869.9 59.7Q872.3 60.8 872.6 61.6Q872.9 62.5 872.6 63.6Q872.3 64.8 872.0 65.2Q871.8 65.6 871.1 65.8Q870.5 66.1 868.2 65.7Q866.0 65.3 863.4 64.3Q860.8 63.4 858.6 63.6Q856.5 63.7 856.1 64.2Q855.7 64.8 855.7 65.2Q855.7 65.8 857.8 67.6Q859.8 69.5 859.8 70.2Q859.8 70.9 856.6 72.1Q853.5 73.2 851.0 75.4Q848.5 77.5 846.0 77.3Q843.5 77.2 840.6 77.9Q837.8 78.7 837.2 79.1Q836.6 79.5 836.4 80.1Q836.1 80.8 836.3 81.4Q836.5 82.0 838.9 84.6Q841.3 87.2 841.9 89.8Q842.6 92.2 842.1 93.9Q841.7 95.5 841.3 98.6Q841.0 101.8 840.7 102.5Q840.4 103.2 839.7 103.7Q839.0 104.2 838.2 103.8Q837.5 103.4 832.8 98.3Q828.1 93.2 826.8 91.1Q825.4 89.0 825.2 87.2Q825.0 85.5 827.1 81.0Q829.3 76.5 829.4 75.6Q829.6 74.8 829.3 74.4Q829.0 74.0 827.0 74.9Q825.0 75.9 822.8 74.8Q820.5 73.7 819.0 73.9Q817.4 74.0 816.6 74.9Q815.9 75.8 815.6 77.9Q815.3 80.0 814.8 80.5Q814.2 80.9 813.5 81.1Q812.8 81.3 811.6 81.3Q810.5 81.3 807.9 80.6Q805.2 79.9 802.0 80.2Q798.8 80.6 795.9 80.5Q793.0 80.4 791.5 80.9Q790.0 81.4 787.6 85.7Q785.2 90.0 785.1 91.0Q785.0 92.0 787.4 93.3Q789.8 94.6 791.9 94.5Q794.0 94.4 796.4 95.3Q798.8 96.3 800.1 96.1Q801.5 95.9 802.4 96.3Q803.2 96.6 807.8 102.1Q812.2 107.5 812.4 108.5Q812.6 109.5 812.1 111.4Q811.7 113.2 813.1 114.3Q814.5 115.4 814.9 116.2Q815.3 117.0 815.2 117.4Q815.0 117.9 814.5 118.2Q814.0 118.5 813.2 118.1Q812.5 117.8 811.8 115.5Q811.1 113.2 809.9 112.2Q808.6 111.2 806.9 108.6Q805.2 105.9 804.6 105.6Q804.0 105.2 804.8 107.6Q805.5 110.0 805.6 111.1Q805.6 112.2 804.9 116.0Q804.3 119.8 803.1 122.8Q802.0 125.8 801.4 126.8Q800.9 127.8 800.1 128.4Q799.2 129.0 796.9 129.2Q794.5 129.4 793.8 129.9ZM753.3 38.8Q752.2 39.8 747.8 39.4Q743.2 39.0 742.2 38.5Q741.1 38.0 740.8 37.2Q740.5 36.5 740.9 36.0Q741.2 35.5 741.9 35.3Q742.5 35.1 745.8 35.3Q749.0 35.4 751.1 35.8Q753.2 36.2 753.7 36.5Q754.1 36.8 754.2 37.2Q754.3 37.8 753.3 38.8Z","ru":"M584.4 25.9Q583.2 26.5 581.9 26.2Q580.5 25.9 580.0 25.2Q579.5 24.5 580.0 24.0Q580.5 23.5 581.2 23.2Q582.0 23.0 583.0 23.1Q584.0 23.2 584.7 23.7Q585.4 24.2 585.5 24.8Q585.6 25.2 584.4 25.9ZM589.6 49.3Q589.0 49.5 588.0 49.6Q587.0 49.6 584.9 48.9Q582.8 48.3 581.9 47.8Q581.1 47.2 580.8 46.6Q580.5 46.0 581.3 44.1Q582.2 42.2 584.1 40.1Q586.0 37.9 587.9 36.9Q589.8 36.0 592.2 35.3Q594.8 34.7 596.9 34.7Q599.0 34.8 602.2 34.0Q605.5 33.2 606.4 33.5Q607.2 33.8 607.3 34.3Q607.4 34.8 607.0 35.2Q606.5 35.7 602.2 36.6Q598.0 37.5 594.8 39.3Q591.5 41.1 590.2 42.7Q589.0 44.2 589.0 45.0Q589.0 45.8 589.7 47.0Q590.4 48.2 590.3 48.6Q590.2 49.0 589.6 49.3ZM591.2 132.6Q590.5 133.0 589.5 133.0Q588.5 133.0 585.9 131.5Q583.2 130.0 580.4 129.2Q577.5 128.4 576.1 128.1Q574.8 127.9 572.8 128.0Q570.8 128.0 567.1 125.7Q563.5 123.4 562.9 122.7Q562.2 122.0 562.2 121.6Q562.2 121.2 562.8 120.2Q563.3 119.2 563.3 118.4Q563.4 117.5 565.4 115.0Q567.4 112.5 567.5 111.4Q567.6 110.2 567.3 109.6Q567.0 108.9 566.0 108.3Q565.0 107.7 561.5 106.8Q558.0 105.8 555.1 103.4Q552.2 101.0 550.4 100.5Q548.5 100.1 548.1 99.5Q547.7 99.0 547.6 97.5Q547.4 96.0 545.8 93.7Q544.2 91.4 543.6 90.9Q543.0 90.5 540.6 89.6Q538.2 88.8 537.5 86.6Q536.9 84.5 536.8 81.4Q536.7 78.2 537.4 77.0Q538.0 75.7 539.9 73.8Q541.9 72.0 542.2 71.1Q542.6 70.2 541.2 67.5Q539.7 64.8 538.7 61.1Q537.8 57.5 537.2 56.2Q536.7 55.0 536.9 54.1Q537.1 53.2 538.7 52.0Q540.2 50.7 541.1 50.7Q542.0 50.7 546.6 51.7Q551.2 52.7 555.2 54.1Q559.2 55.5 560.1 55.9Q561.0 56.4 562.1 57.8Q563.2 59.2 563.6 59.4Q564.0 59.6 565.4 59.3Q566.8 59.0 567.2 57.2Q567.6 55.5 568.4 55.0Q569.2 54.4 570.3 54.7Q571.3 55.0 572.0 56.3Q572.8 57.5 573.4 57.7Q574.0 57.9 576.5 56.4Q579.0 55.0 582.2 54.3Q585.5 53.6 587.1 53.9Q588.8 54.1 591.0 54.0Q593.2 53.8 594.8 53.4Q596.2 53.0 597.6 52.2Q599.0 51.4 600.1 51.1Q601.2 50.9 603.5 51.0Q605.8 51.2 608.0 51.8Q610.3 52.5 611.2 54.4Q612.1 56.2 612.1 57.1Q612.2 58.0 608.4 61.0Q604.6 64.0 603.9 65.1Q603.2 66.2 603.3 67.6Q603.4 69.0 604.2 72.1Q605.1 75.2 605.1 77.1Q605.2 79.0 605.8 80.6Q606.4 82.2 605.6 84.9Q604.9 87.5 605.2 88.0Q605.4 88.5 606.5 89.4Q607.5 90.2 607.4 91.5Q607.2 92.8 608.3 93.8Q609.4 94.8 609.8 96.8Q610.2 98.8 610.9 99.3Q611.5 99.9 613.0 100.5Q614.5 101.2 615.3 102.1Q616.0 103.0 616.0 103.5Q616.1 104.0 615.2 104.6Q614.2 105.1 611.6 104.7Q609.0 104.4 606.2 104.7Q603.5 105.1 600.5 104.0Q597.5 103.0 595.4 102.8Q593.2 102.7 592.1 103.1Q591.0 103.5 589.3 105.0Q587.6 106.5 586.4 107.1Q585.2 107.8 584.9 109.0Q584.6 110.2 584.9 111.2Q585.2 112.2 587.2 113.8Q589.1 115.2 590.3 117.0Q591.5 118.8 589.9 120.2Q588.4 121.8 588.1 122.5Q587.9 123.2 588.9 125.9Q589.9 128.5 591.0 130.0Q592.1 131.5 592.0 131.9Q591.9 132.2 591.2 132.6ZM553.2 64.8Q553.8 64.8 554.9 64.2Q556.0 63.7 557.2 63.7Q558.5 63.8 558.9 63.5Q559.3 63.2 559.4 62.9Q559.4 62.5 555.9 61.9Q552.5 61.4 551.6 61.6Q550.8 61.8 550.6 62.3Q550.5 62.8 550.9 63.4Q551.2 64.1 551.9 64.5Q552.5 64.8 553.2 64.8ZM557.6 123.0Q555.8 124.0 555.1 123.9Q554.5 123.8 553.9 123.3Q553.4 122.8 552.7 121.5Q552.0 120.2 553.1 119.7Q554.2 119.2 556.6 119.3Q558.9 119.5 559.2 120.2Q559.6 121.0 559.6 121.5Q559.5 122.0 557.6 123.0Z","kg":"M525.9 94.3Q525.2 94.5 523.4 94.4Q521.5 94.3 520.7 93.9Q519.9 93.5 519.8 93.1Q519.6 92.8 520.5 91.9Q521.5 91.0 522.0 91.0Q522.5 91.0 523.8 91.4Q525.0 91.8 525.6 92.3Q526.1 92.8 526.3 93.4Q526.5 94.0 525.9 94.3Z"},"pt":{"1":[258.17,131.68],"2":[214.44,138.22],"3":[485.26,107.98],"4":[291.02,135.44],"5":[907.89,368.9],"6":[823.35,151.18],"7":[485.26,107.98],"8":[166.22,47.65],"9":[493.59,116.19],"10":[854.42,367.19],"11":[501.49,122.91],"12":[823.35,151.18],"13":[474.15,102.79],"14":[789.09,145.44],"15":[485.26,107.98],"16":[474.15,102.79],"17":[786.86,184.3],"18":[290.99,135.54],"19":[805.02,165.16],"20":[503.71,130.02],"13.5":[291.03,135.47]},"rg":{"3":"M481.2 128.5Q480.5 129.3 476.4 128.7Q472.2 128.0 471.1 127.3Q469.9 126.5 469.7 126.1Q469.5 125.8 470.1 123.9Q470.6 122.0 470.5 120.6Q470.3 119.2 469.3 117.6Q468.4 116.0 466.3 114.5Q464.2 113.0 464.0 112.6Q463.9 112.2 464.0 112.0Q464.2 111.8 464.7 111.5Q465.2 111.2 466.6 111.0Q468.0 110.8 469.4 109.9Q470.8 109.0 472.6 108.5Q474.4 108.0 476.7 106.0Q479.0 103.9 479.6 103.8Q480.2 103.8 481.1 103.4Q482.0 103.0 484.0 103.4Q486.0 103.9 486.8 103.9Q487.5 103.8 488.1 103.6Q488.8 103.3 489.5 102.5Q490.2 101.8 490.7 100.9Q491.2 100.0 491.3 98.4Q491.5 96.8 492.5 96.2Q493.5 95.6 494.1 94.6Q494.8 93.7 495.9 93.7Q497.0 93.7 499.0 94.0Q501.0 94.4 502.9 93.9Q504.8 93.5 505.1 93.6Q505.5 93.7 506.2 94.3Q506.8 95.0 506.8 95.9Q506.7 96.8 507.1 99.4Q507.6 102.0 507.2 102.8Q506.9 103.5 505.6 104.3Q504.2 105.1 503.6 105.9Q503.0 106.8 503.0 107.4Q503.0 108.0 503.6 109.5Q504.3 111.0 504.0 111.6Q503.8 112.2 503.3 112.7Q502.8 113.2 501.6 113.5Q500.5 113.8 497.1 113.6Q493.8 113.4 492.6 113.7Q491.5 114.0 490.6 114.5Q489.8 115.0 489.2 115.9Q488.6 116.8 488.5 117.4Q488.4 118.0 488.8 120.4Q489.2 122.8 489.8 124.6Q490.5 126.5 489.4 127.0Q488.2 127.6 485.8 127.4Q483.2 127.2 482.6 127.5Q481.9 127.8 481.2 128.5Z","7":"M480.9 127.8Q480.0 128.6 476.1 127.9Q472.2 127.3 471.5 126.8Q470.7 126.2 470.6 125.9Q470.5 125.5 470.9 123.6Q471.4 121.8 471.4 121.0Q471.3 120.2 471.1 119.4Q470.8 118.5 470.0 117.2Q469.2 115.9 468.4 115.1Q467.6 114.2 466.3 113.5Q465.0 112.8 464.9 112.5Q464.9 112.2 466.8 111.8Q468.8 111.3 469.9 110.5Q471.0 109.7 472.8 109.3Q474.5 108.8 476.9 106.8Q479.2 104.9 479.5 104.9Q479.8 105.0 480.8 106.0Q481.8 107.1 482.8 107.8Q483.8 108.4 484.8 108.8Q485.8 109.1 486.5 108.9Q487.2 108.8 488.1 108.0Q489.0 107.2 489.2 106.1Q489.3 105.0 489.0 104.4Q488.8 103.8 488.2 103.1Q487.6 102.5 486.3 101.9Q485.1 101.2 485.5 100.5Q485.9 99.8 486.6 99.1Q487.2 98.4 490.2 97.5Q493.2 96.7 494.2 95.6Q495.2 94.4 496.1 94.4Q497.0 94.4 499.0 94.8Q501.0 95.1 502.9 94.7Q504.8 94.3 505.0 94.3Q505.2 94.4 505.7 95.0Q506.1 95.5 506.1 97.1Q506.2 98.8 506.5 100.4Q506.8 102.0 506.5 102.5Q506.2 103.1 505.1 103.7Q504.0 104.4 503.2 105.3Q502.4 106.2 502.3 107.0Q502.2 107.8 502.8 109.4Q503.5 111.0 503.4 111.4Q503.2 111.8 502.8 112.2Q502.2 112.6 501.4 112.8Q500.5 113.1 497.1 112.9Q493.8 112.7 492.2 113.1Q490.8 113.5 490.1 113.8Q489.5 114.2 488.9 114.9Q488.2 115.6 487.9 116.7Q487.6 117.8 488.5 122.0Q489.4 126.2 488.7 126.6Q488.0 126.9 485.6 126.7Q483.2 126.5 482.5 126.7Q481.7 127.0 480.9 127.8Z","11":"M513.3 141.6Q512.8 142.3 512.5 142.3Q512.3 142.2 512.3 141.1Q512.3 140.0 511.8 139.1Q511.2 138.1 510.4 137.3Q509.6 136.5 506.5 134.5Q503.5 132.5 501.9 131.2Q500.2 129.9 499.5 129.1Q498.7 128.2 498.0 127.0Q497.2 125.7 496.1 125.1Q495.0 124.6 493.7 125.1Q492.5 125.5 492.1 125.4Q491.8 125.3 491.3 124.4Q490.9 123.5 490.4 120.9Q489.9 118.2 489.9 117.6Q490.0 117.0 490.2 116.6Q490.5 116.2 491.4 115.7Q492.2 115.2 493.5 115.2Q494.8 115.2 497.0 116.2Q499.2 117.3 500.6 117.3Q502.0 117.4 503.8 117.9Q505.5 118.3 507.7 118.4Q509.8 118.5 509.9 118.8Q510.0 119.0 509.6 119.4Q509.2 119.8 506.7 120.9Q504.2 122.0 504.0 122.4Q503.7 122.8 503.7 123.2Q503.7 123.8 503.9 124.4Q504.2 125.0 506.2 127.7Q508.2 130.3 510.2 131.4Q512.1 132.5 514.0 134.2Q516.0 136.0 516.0 136.2Q516.0 136.5 515.3 137.5Q514.6 138.5 514.2 139.8Q513.9 141.0 513.3 141.6ZM495.9 139.3Q495.5 139.8 494.9 139.7Q494.2 139.7 493.9 138.8Q493.6 138.0 493.8 136.6Q494.0 135.2 494.2 134.8Q494.5 134.3 494.8 134.2Q495.0 134.1 495.5 134.4Q496.0 134.6 496.3 135.7Q496.6 136.8 496.4 137.8Q496.3 138.8 495.9 139.3ZM509.9 146.3Q509.5 146.8 508.8 146.8Q508.0 146.8 507.1 146.4Q506.2 146.0 505.7 145.5Q505.2 145.0 505.2 144.6Q505.2 144.2 505.5 144.1Q505.8 143.9 508.2 143.7Q510.8 143.5 510.9 143.6Q511.0 143.8 510.6 144.8Q510.3 145.8 509.9 146.3Z","13":"M510.0 147.1Q509.5 147.5 508.6 147.5Q507.8 147.5 506.8 147.0Q505.8 146.5 505.1 145.9Q504.5 145.3 504.4 144.9Q504.3 144.5 504.5 144.1Q504.7 143.8 505.1 143.5Q505.5 143.2 507.9 143.0Q510.2 142.8 510.6 142.7Q511.0 142.5 511.3 141.8Q511.6 141.0 511.3 140.0Q511.0 139.0 510.1 138.0Q509.1 137.0 506.0 135.0Q503.0 133.0 501.4 131.7Q499.8 130.4 498.9 129.5Q498.0 128.6 497.4 127.4Q496.8 126.2 496.4 126.0Q496.0 125.7 495.5 125.5Q495.0 125.4 494.4 125.5Q493.8 125.6 491.0 127.0Q488.2 128.3 485.8 128.2Q483.2 128.0 482.7 128.2Q482.2 128.5 481.7 129.2Q481.2 130.0 480.9 130.1Q480.5 130.1 476.4 129.5Q472.2 128.8 471.2 128.3Q470.2 127.8 469.6 127.1Q468.9 126.5 468.8 126.1Q468.7 125.8 469.3 123.9Q469.9 122.0 469.7 120.6Q469.5 119.2 468.9 118.1Q468.3 117.0 467.8 116.4Q467.2 115.9 465.4 114.7Q463.6 113.5 463.4 112.8Q463.2 112.0 463.7 111.4Q464.2 110.8 466.2 110.4Q468.2 109.9 469.4 109.1Q470.5 108.3 472.2 107.9Q474.0 107.4 474.5 106.8Q475.1 106.2 474.8 106.0Q474.6 105.8 474.2 105.7Q473.8 105.6 472.0 105.9Q470.2 106.1 469.2 106.0Q468.2 105.9 467.0 106.1Q465.8 106.4 464.6 106.2Q463.5 106.1 463.3 105.7Q463.1 105.2 463.1 103.4Q463.2 101.5 463.7 99.9Q464.2 98.2 465.0 97.1Q465.8 96.0 465.8 95.5Q465.8 95.0 465.4 94.6Q465.0 94.2 464.4 94.0Q463.8 93.9 463.4 94.0Q463.0 94.2 462.3 95.0Q461.6 95.8 460.8 95.5Q460.0 95.3 458.9 94.5Q457.8 93.8 457.7 92.8Q457.7 91.8 458.0 91.4Q458.2 91.0 459.1 90.8Q460.0 90.5 460.3 90.3Q460.5 90.0 460.4 87.5Q460.4 85.0 460.6 84.5Q460.8 84.0 462.6 83.0Q464.5 82.0 465.2 81.8Q466.0 81.6 466.9 81.7Q467.8 81.7 469.2 83.6Q470.8 85.4 470.7 87.1Q470.7 88.8 471.1 89.6Q471.5 90.5 473.7 93.6Q475.9 96.8 477.1 98.0Q478.3 99.2 478.4 101.0Q478.5 102.8 479.1 103.0Q479.8 103.1 480.4 102.9Q481.0 102.7 481.8 102.1Q482.6 101.5 484.0 99.8Q485.4 98.0 486.1 97.5Q486.8 97.0 489.1 96.4Q491.5 95.8 492.3 95.4Q493.1 95.0 493.4 94.2Q493.6 93.5 493.4 90.9Q493.2 88.2 493.4 87.6Q493.7 87.0 494.2 86.5Q494.7 86.0 495.6 85.6Q496.5 85.2 497.1 85.2Q497.8 85.2 498.4 85.6Q499.0 85.9 499.6 87.2Q500.2 88.5 500.9 88.5Q501.5 88.5 501.8 88.1Q502.0 87.8 501.8 87.0Q501.7 86.2 500.3 84.1Q499.0 82.0 498.1 82.0Q497.2 82.0 495.6 82.8Q494.0 83.7 493.1 83.9Q492.2 84.1 491.2 84.0Q490.2 83.8 489.2 83.1Q488.1 82.5 487.6 81.5Q487.0 80.5 486.7 79.2Q486.4 78.0 486.4 75.8Q486.4 73.5 487.1 72.4Q487.8 71.4 490.8 69.6Q493.8 67.8 495.4 67.2Q497.0 66.5 498.4 65.4Q499.8 64.4 502.7 61.2Q505.6 58.0 506.5 56.2Q507.5 54.5 508.1 53.9Q508.8 53.3 510.1 52.9Q511.5 52.5 514.0 51.4Q516.5 50.2 518.4 50.0Q520.2 49.8 522.4 49.1Q524.5 48.4 526.1 48.1Q527.8 47.9 529.4 48.0Q531.0 48.1 532.4 48.0Q533.8 47.9 535.4 48.2Q537.0 48.5 537.9 48.8Q538.8 49.2 539.4 49.7Q540.1 50.2 539.9 50.8Q539.6 51.2 538.4 52.2Q537.1 53.2 536.9 54.0Q536.6 54.8 537.2 56.1Q537.8 57.5 538.7 61.1Q539.7 64.8 541.1 67.2Q542.5 69.8 542.5 70.2Q542.5 70.8 542.3 71.3Q542.0 71.8 539.0 74.7Q536.0 77.7 531.6 78.5Q527.2 79.3 526.6 79.3Q526.0 79.3 524.7 78.5Q523.4 77.8 523.0 77.2Q522.5 76.8 521.9 74.4Q521.4 72.0 521.4 71.1Q521.4 70.2 521.7 69.5Q522.0 68.7 523.9 67.5Q525.8 66.4 526.5 65.4Q527.3 64.5 527.3 64.0Q527.2 63.5 526.9 63.2Q526.5 63.0 525.8 62.9Q525.0 62.9 524.4 63.2Q523.8 63.5 523.2 64.0Q522.7 64.5 521.9 66.1Q521.0 67.8 518.8 69.0Q516.5 70.2 515.7 71.2Q514.8 72.2 514.6 73.4Q514.5 74.5 514.8 75.1Q515.2 75.8 516.1 76.6Q517.0 77.5 517.2 78.1Q517.3 78.8 516.8 79.8Q516.4 80.8 515.4 81.5Q514.5 82.2 514.1 82.8Q513.7 83.2 513.5 84.8Q513.3 86.2 513.1 87.0Q512.8 87.8 512.1 88.4Q511.5 89.0 510.2 89.6Q509.0 90.2 507.5 91.4Q506.0 92.5 506.1 92.9Q506.2 93.2 506.9 93.9Q507.6 94.5 507.5 95.6Q507.4 96.8 507.6 97.9Q507.7 99.0 508.2 100.8Q508.8 102.6 509.4 103.4Q510.0 104.1 511.2 104.8Q512.5 105.6 514.2 106.2Q515.8 106.8 517.3 107.5Q518.8 108.3 519.6 108.6Q520.5 108.8 521.6 108.9Q522.8 108.9 524.0 109.2Q525.2 109.5 525.8 110.1Q526.4 110.8 526.7 111.8Q527.1 112.8 526.9 113.5Q526.7 114.2 525.8 115.5Q525.0 116.8 524.5 117.3Q524.0 117.9 523.4 118.2Q522.8 118.5 520.0 119.0Q517.2 119.6 516.2 119.3Q515.2 119.0 514.0 118.3Q512.8 117.5 511.8 117.3Q510.8 117.1 509.0 117.6Q507.2 118.1 506.6 118.8Q505.9 119.5 505.6 120.7Q505.2 122.0 504.8 122.5Q504.4 123.0 504.6 123.8Q504.7 124.5 506.7 127.2Q508.8 129.8 510.8 131.0Q512.8 132.1 514.4 133.6Q516.1 135.0 516.5 135.6Q516.8 136.2 516.7 136.6Q516.6 137.0 516.0 137.8Q515.3 138.5 514.8 140.1Q514.3 141.8 513.1 142.7Q512.0 143.7 511.3 145.2Q510.5 146.8 510.0 147.1ZM531.8 94.8Q530.8 95.3 530.2 95.3Q529.8 95.3 529.0 95.0Q528.2 94.8 526.9 93.4Q525.6 92.0 523.8 91.1Q522.1 90.2 522.0 89.7Q522.0 89.2 523.2 88.8Q524.5 88.4 526.0 88.3Q527.5 88.1 529.5 88.4Q531.5 88.7 532.5 89.2Q533.5 89.7 533.9 90.4Q534.3 91.0 534.3 91.8Q534.2 92.5 533.5 93.4Q532.8 94.4 531.8 94.8ZM496.1 140.0Q495.5 140.5 494.9 140.5Q494.2 140.5 493.9 140.3Q493.6 140.0 493.3 139.2Q493.0 138.5 492.9 137.9Q492.9 137.2 492.9 136.6Q493.0 136.0 493.6 134.4Q494.3 132.8 494.2 131.8Q494.2 130.8 494.5 130.4Q494.7 130.0 495.1 129.9Q495.5 129.8 495.9 130.2Q496.3 130.5 496.2 131.9Q496.2 133.2 496.6 134.2Q497.0 135.2 497.2 136.1Q497.4 137.0 497.1 138.2Q496.8 139.4 496.1 140.0Z","15":"M480.6 127.0Q479.8 127.8 476.6 127.3Q473.5 126.8 472.5 126.3Q471.5 125.9 471.8 123.9Q472.1 122.0 472.0 120.5Q471.8 119.0 471.0 117.5Q470.3 116.0 468.7 114.5Q467.2 113.0 467.2 112.8Q467.2 112.6 468.4 112.2Q469.5 111.8 470.4 111.2Q471.2 110.5 473.1 110.0Q475.0 109.4 477.0 107.7Q479.0 106.0 481.6 107.8Q484.2 109.6 485.6 110.0Q487.0 110.4 487.9 110.1Q488.8 109.9 489.6 109.0Q490.5 108.0 490.7 106.1Q490.9 104.2 491.7 102.5Q492.5 100.8 492.7 99.4Q492.9 98.0 494.2 96.7Q495.5 95.5 496.1 95.3Q496.8 95.1 499.0 95.5Q501.2 95.9 503.1 95.5Q505.0 95.2 505.2 95.5Q505.3 95.8 505.4 97.2Q505.4 98.8 505.7 100.4Q506.1 102.0 505.9 102.3Q505.8 102.5 504.8 103.1Q503.8 103.6 502.7 104.7Q501.7 105.8 501.6 106.8Q501.4 107.8 502.0 109.2Q502.5 110.8 502.5 111.1Q502.4 111.5 500.0 112.4Q497.5 113.2 496.8 113.9Q496.1 114.5 495.6 115.5Q495.0 116.4 492.9 117.0Q490.8 117.6 489.8 118.4Q488.9 119.2 488.5 119.8Q488.2 120.2 488.0 121.2Q487.7 122.2 488.1 123.9Q488.5 125.5 488.4 125.7Q488.2 126.0 487.6 126.0Q487.0 126.1 485.2 125.9Q483.5 125.7 482.5 125.9Q481.5 126.2 480.6 127.0Z","18":"M263.3 182.9Q262.5 183.8 262.0 183.8Q261.5 183.8 261.0 183.5Q260.5 183.2 259.6 181.6Q258.7 180.0 258.3 178.6Q257.9 177.2 258.0 175.0Q258.1 172.8 257.7 171.8Q257.3 170.8 256.6 170.4Q256.0 170.0 254.8 169.9Q253.5 169.8 252.0 169.1Q250.5 168.5 247.8 168.6Q245.0 168.7 243.0 170.2Q241.0 171.6 239.8 171.6Q238.5 171.6 235.9 171.0Q233.2 170.4 231.5 170.6Q229.8 170.8 226.6 172.8Q223.5 174.7 222.6 175.5Q221.8 176.4 221.0 178.8Q220.3 181.2 220.0 181.3Q219.8 181.4 218.4 180.9Q217.0 180.4 216.4 179.9Q215.8 179.3 214.5 175.8Q213.3 172.2 212.6 171.2Q211.9 170.2 210.9 169.9Q210.0 169.6 208.4 170.2Q206.8 170.8 206.0 170.6Q205.2 170.4 204.0 168.2Q202.8 165.9 201.5 164.8Q200.2 163.6 198.9 163.5Q197.5 163.4 195.6 163.9Q193.8 164.3 191.5 164.3Q189.2 164.3 187.8 163.9Q186.2 163.5 183.0 162.1Q179.8 160.7 176.9 160.7Q174.0 160.6 173.2 159.3Q172.5 157.9 170.6 156.6Q168.8 155.3 168.4 154.7Q168.0 154.0 167.4 152.1Q166.9 150.2 166.3 145.6Q165.7 141.0 165.9 138.9Q166.2 136.8 167.8 132.8Q169.5 128.8 172.5 124.2Q175.5 119.6 176.7 116.2Q177.9 112.8 177.8 112.0Q177.7 111.2 176.6 109.6Q175.6 108.0 175.3 107.1Q175.0 106.2 175.8 104.2Q176.6 102.2 176.1 98.4Q175.6 94.5 174.1 93.4Q172.6 92.2 172.0 88.2Q171.3 84.2 170.9 83.2Q170.5 82.2 169.9 81.4Q169.2 80.6 168.2 80.1Q167.2 79.5 165.9 79.1Q164.5 78.7 162.4 78.5Q160.2 78.3 158.4 77.7Q156.5 77.0 155.8 76.9Q155.0 76.9 153.1 77.7Q151.2 78.5 148.1 79.2Q145.0 79.8 142.9 79.6Q140.8 79.4 140.0 79.6Q139.2 79.8 138.6 80.3Q138.0 80.8 136.8 82.9Q135.6 85.0 134.2 85.8Q132.8 86.5 132.0 86.7Q131.2 86.9 129.0 86.5Q126.8 86.2 123.2 87.2Q119.8 88.2 115.9 89.9Q112.0 91.5 111.1 91.5Q110.2 91.5 110.0 91.1Q109.7 90.8 110.0 90.4Q110.2 90.0 114.9 88.4Q119.5 86.8 121.3 85.4Q123.0 84.0 122.9 83.3Q122.8 82.7 120.9 82.0Q119.0 81.3 117.4 79.5Q115.9 77.8 115.8 76.9Q115.7 76.0 116.2 74.8Q116.7 73.5 117.7 72.6Q118.8 71.7 121.4 70.4Q124.0 69.1 127.1 68.3Q130.3 67.5 130.4 67.2Q130.6 67.0 130.4 66.8Q130.2 66.6 128.8 66.2Q127.2 65.9 126.7 65.4Q126.2 65.0 125.9 64.4Q125.7 63.8 125.8 63.1Q126.0 62.5 127.1 61.7Q128.2 61.0 130.2 60.5Q132.2 59.9 135.2 59.8Q138.2 59.7 138.4 59.1Q138.6 58.5 138.3 57.0Q137.9 55.5 138.3 54.7Q138.8 54.0 139.6 53.6Q140.5 53.2 142.8 52.9Q145.0 52.5 148.2 51.2Q151.5 50.0 155.4 49.1Q159.2 48.2 163.1 47.7Q167.0 47.2 171.0 48.0Q175.0 48.8 180.2 49.5Q185.5 50.1 187.6 50.1Q189.8 50.2 194.6 51.5Q199.5 52.9 207.2 51.5Q215.0 50.2 217.6 50.0Q220.2 49.9 222.1 50.4Q224.0 50.9 227.5 50.8Q231.0 50.7 235.2 51.8Q239.5 52.8 240.1 52.6Q240.8 52.3 241.1 51.8Q241.5 51.2 241.8 50.0Q242.1 48.8 241.8 48.0Q241.5 47.2 241.0 47.0Q240.5 46.9 238.0 47.5Q235.5 48.1 234.4 48.1Q233.2 48.1 232.3 47.4Q231.4 46.8 231.2 46.0Q231.0 45.2 231.7 44.4Q232.4 43.5 235.6 41.5Q238.7 39.5 239.7 39.2Q240.8 38.9 242.9 38.9Q245.0 38.9 248.4 39.3Q251.8 39.7 253.6 40.9Q255.5 42.0 257.8 42.6Q260.0 43.1 262.6 43.2Q265.2 43.3 267.1 42.5Q269.0 41.7 270.5 41.4Q272.0 41.2 272.5 41.3Q273.0 41.5 273.2 42.1Q273.4 42.8 272.7 44.0Q272.0 45.2 271.8 46.4Q271.6 47.5 272.7 49.5Q273.8 51.5 273.5 52.0Q273.3 52.5 271.8 53.8Q270.2 55.0 270.7 55.3Q271.2 55.6 272.1 55.6Q273.0 55.6 273.6 55.3Q274.2 55.1 275.2 54.0Q276.2 52.9 277.2 52.3Q278.2 51.7 279.0 51.4Q279.8 51.1 281.1 51.2Q282.5 51.3 283.0 50.8Q283.5 50.3 283.7 49.8Q283.8 49.2 283.7 48.8Q283.5 48.3 281.5 47.3Q279.4 46.2 278.8 45.2Q278.1 44.2 278.4 43.8Q278.7 43.2 280.6 42.1Q282.5 41.0 284.6 40.1Q286.8 39.2 286.4 38.6Q286.1 38.0 284.2 37.0Q282.4 36.0 282.3 35.5Q282.2 35.0 282.4 34.5Q282.7 34.0 284.6 34.2Q286.5 34.3 288.8 33.6Q291.0 33.0 292.1 33.3Q293.2 33.7 294.4 34.7Q295.5 35.7 296.1 35.7Q296.8 35.8 297.3 35.3Q297.8 34.8 298.3 32.4Q298.8 30.0 299.7 29.3Q300.5 28.7 301.9 29.2Q303.2 29.6 304.5 31.3Q305.8 33.0 306.6 33.3Q307.5 33.6 308.0 33.5Q308.5 33.4 308.9 33.1Q309.3 32.8 309.3 32.2Q309.3 31.8 307.8 30.2Q306.2 28.6 306.1 27.8Q305.9 27.0 306.2 26.3Q306.5 25.7 307.9 24.9Q309.2 24.2 311.6 23.7Q314.0 23.1 316.4 23.6Q318.8 24.1 320.9 23.0Q323.0 21.9 329.6 21.5Q336.2 21.1 339.5 20.5Q342.8 19.9 351.5 19.8Q360.2 19.6 364.0 19.9Q367.8 20.2 369.8 20.8Q371.8 21.4 371.6 21.8Q371.5 22.2 370.6 22.6Q369.8 23.0 366.5 23.6Q363.2 24.2 360.8 25.2Q358.2 26.3 350.9 27.9Q343.5 29.5 339.4 30.8Q335.2 32.2 331.1 34.6Q327.0 37.0 326.2 38.2Q325.5 39.5 325.6 39.9Q325.8 40.4 327.0 41.1Q328.2 41.9 330.2 43.7Q332.2 45.5 333.9 46.0Q335.5 46.6 338.2 48.0Q341.0 49.4 341.5 50.3Q342.0 51.2 342.1 53.0Q342.2 54.7 345.1 56.5Q348.0 58.2 348.4 58.7Q348.8 59.2 348.8 59.8Q348.8 60.2 348.3 60.9Q347.9 61.5 345.7 62.8Q343.5 64.0 342.4 64.0Q341.2 64.0 340.0 63.3Q338.8 62.5 338.3 62.5Q337.9 62.5 337.8 62.9Q337.7 63.2 338.5 64.5Q339.3 65.8 339.3 66.8Q339.4 67.8 339.0 68.6Q338.5 69.5 338.0 70.0Q337.5 70.4 335.4 71.5Q333.2 72.5 331.9 72.6Q330.5 72.6 327.4 71.6Q324.2 70.5 322.9 68.9Q321.6 67.2 320.9 66.8Q320.2 66.4 316.4 66.4Q312.5 66.3 312.4 65.5Q312.2 64.8 312.7 64.1Q313.2 63.5 314.5 63.1Q315.8 62.7 316.8 62.8Q317.8 62.9 319.0 62.6Q320.2 62.3 322.6 60.1Q325.0 58.0 324.6 57.6Q324.2 57.2 322.6 57.7Q321.0 58.3 320.1 57.9Q319.2 57.6 319.1 57.1Q319.0 56.5 319.8 55.2Q320.6 54.0 320.3 53.4Q320.0 52.7 316.9 52.6Q313.8 52.4 313.2 52.7Q312.6 53.0 310.7 55.9Q308.8 58.8 305.6 60.5Q302.5 62.2 302.5 62.9Q302.5 63.5 303.5 65.1Q304.5 66.8 304.1 67.5Q303.8 68.2 301.8 68.3Q299.8 68.5 298.8 69.5Q297.8 70.6 295.8 69.8Q293.9 69.0 292.6 68.1Q291.2 67.2 288.5 67.6Q285.8 68.0 280.1 70.8Q274.5 73.7 271.9 75.9Q269.2 78.0 268.8 79.0Q268.4 80.0 269.6 82.5Q270.7 85.0 273.1 85.7Q275.5 86.5 278.4 88.3Q281.2 90.0 283.6 90.6Q286.0 91.2 286.7 91.6Q287.3 92.0 287.6 92.8Q287.9 93.5 287.8 96.9Q287.7 100.2 288.0 100.8Q288.2 101.3 288.9 101.4Q289.5 101.6 290.1 101.4Q290.8 101.1 291.3 100.4Q291.9 99.8 293.0 96.4Q294.0 93.1 294.9 92.5Q295.8 91.8 298.0 90.8Q300.2 89.8 301.3 88.9Q302.3 88.0 302.7 86.9Q303.1 85.8 302.8 83.4Q302.5 81.0 303.7 79.4Q305.0 77.8 306.0 75.2Q307.0 72.8 308.1 71.6Q309.2 70.5 310.2 70.3Q311.2 70.2 315.2 70.8Q319.2 71.5 321.6 73.5Q324.0 75.5 324.2 76.0Q324.4 76.5 324.2 78.1Q324.0 79.8 324.9 80.6Q325.8 81.5 327.0 81.4Q328.2 81.2 330.5 79.4Q332.8 77.7 333.8 77.6Q334.8 77.5 335.4 78.4Q336.1 79.2 336.8 81.2Q337.5 83.2 338.1 86.4Q338.7 89.5 341.0 91.2Q343.4 93.0 344.8 95.0Q346.3 97.0 346.4 97.6Q346.6 98.2 346.4 99.1Q346.3 100.0 345.1 103.1Q343.9 106.2 344.2 106.8Q344.5 107.3 345.8 108.0Q347.0 108.7 347.4 109.2Q347.8 109.8 348.1 112.2Q348.4 114.8 347.9 115.6Q347.4 116.5 346.7 116.7Q346.0 116.9 340.2 115.6Q334.4 114.2 334.2 113.9Q333.9 113.5 334.0 112.8Q334.1 112.0 336.2 109.1Q338.3 106.2 338.3 105.7Q338.2 105.2 335.5 106.1Q332.8 107.0 330.9 107.3Q329.0 107.5 327.6 108.5Q326.2 109.6 324.4 108.6Q322.5 107.7 321.4 107.7Q320.2 107.8 320.2 108.1Q320.2 108.5 320.9 109.0Q321.6 109.5 321.9 110.0Q322.1 110.5 322.0 111.1Q321.9 111.8 321.2 113.0Q320.5 114.2 320.6 115.2Q320.7 116.2 321.2 116.7Q321.8 117.2 323.1 117.6Q324.5 118.1 326.5 117.7Q328.5 117.3 328.9 117.8Q329.3 118.2 329.2 119.0Q329.1 119.8 326.5 121.3Q324.0 122.8 319.5 124.7Q315.0 126.5 314.4 126.4Q313.7 126.2 312.6 125.2Q311.5 124.1 308.4 125.1Q305.2 126.1 303.6 127.3Q302.0 128.4 301.5 130.2Q301.0 132.0 300.6 132.6Q300.2 133.1 297.6 134.1Q295.0 135.1 293.4 136.0Q291.8 136.9 287.7 141.3Q283.7 145.8 283.1 148.2Q282.5 150.8 282.0 151.6Q281.4 152.5 274.9 157.0Q268.4 161.5 266.9 163.0Q265.5 164.5 264.9 166.1Q264.4 167.8 264.7 173.6Q265.1 179.5 264.6 180.8Q264.1 182.0 263.3 182.9ZM293.4 32.1Q292.5 32.3 291.8 32.3Q291.0 32.4 289.7 31.8Q288.4 31.2 287.8 30.6Q287.2 30.0 287.3 29.2Q287.4 28.5 288.1 28.1Q288.8 27.7 290.0 27.7Q291.2 27.6 292.9 28.2Q294.6 28.8 295.0 29.2Q295.5 29.8 295.5 30.2Q295.5 30.8 294.9 31.3Q294.2 31.9 293.4 32.1ZM266.2 39.3Q263.0 40.0 261.6 39.9Q260.2 39.8 255.5 38.2Q250.8 36.5 250.2 36.3Q249.6 36.0 249.5 35.6Q249.3 35.2 249.9 34.8Q250.4 34.2 252.7 33.5Q255.0 32.7 257.8 32.4Q260.5 32.1 264.2 34.0Q268.0 35.9 268.6 36.0Q269.2 36.1 270.0 35.3Q270.8 34.5 270.8 33.9Q270.8 33.2 270.3 32.6Q269.9 32.0 270.1 31.5Q270.2 30.9 271.8 30.3Q273.2 29.7 274.0 29.7Q274.8 29.7 275.1 30.0Q275.5 30.2 275.1 31.9Q274.7 33.5 276.0 34.8Q277.3 36.0 277.3 36.8Q277.2 37.5 275.4 38.3Q273.5 39.1 271.5 38.9Q269.5 38.6 266.2 39.3ZM303.3 41.7Q303.9 41.8 304.4 41.5Q305.0 41.2 305.0 40.9Q305.0 40.5 303.8 40.0Q302.5 39.6 302.0 38.5Q301.4 37.5 301.1 37.4Q300.8 37.3 300.5 37.8Q300.3 38.2 300.5 38.8Q300.7 39.2 301.7 40.5Q302.8 41.7 303.3 41.7ZM290.5 41.5Q291.1 41.8 292.1 41.0Q293.1 40.2 293.0 39.5Q293.0 38.8 292.0 38.9Q291.0 39.0 290.4 39.4Q289.8 39.8 289.9 40.5Q290.0 41.2 290.5 41.5ZM299.8 54.8Q300.6 54.8 301.4 54.3Q302.2 53.9 302.7 53.1Q303.2 52.2 301.5 50.6Q299.8 49.0 299.8 46.8Q299.8 44.5 299.0 44.3Q298.2 44.2 296.6 44.6Q295.0 45.0 294.5 45.4Q294.0 45.8 293.7 46.5Q293.4 47.2 293.8 49.4Q294.2 51.5 295.7 52.3Q297.2 53.2 298.1 54.0Q299.0 54.8 299.8 54.8ZM171.9 97.7Q171.2 98.6 170.8 98.4Q170.3 98.2 170.2 97.6Q170.0 97.0 170.2 96.4Q170.5 95.7 171.1 95.4Q171.8 95.2 172.1 95.5Q172.5 95.8 172.5 96.2Q172.6 96.8 171.9 97.7ZM63.1 201.1Q63.0 201.8 62.6 201.9Q62.2 202.0 62.0 201.7Q61.7 201.5 61.7 201.0Q61.7 200.5 62.0 200.3Q62.2 200.0 62.8 200.3Q63.3 200.5 63.1 201.1Z","2":"M177.5 92.8Q176.0 93.6 174.9 93.3Q173.8 93.1 173.4 92.8Q173.0 92.5 172.3 88.2Q171.5 84.0 170.4 82.2Q169.2 80.4 167.5 79.6Q165.8 78.7 163.0 78.4Q160.2 78.1 158.1 77.4Q156.0 76.6 155.4 76.7Q154.8 76.7 153.0 77.5Q151.2 78.3 148.1 78.9Q145.0 79.6 142.9 79.4Q140.8 79.2 140.1 79.3Q139.4 79.5 138.6 80.1Q137.8 80.7 136.6 82.7Q135.5 84.8 134.1 85.5Q132.8 86.3 132.0 86.4Q131.2 86.6 129.0 86.3Q126.8 85.9 123.2 86.9Q119.8 88.0 115.9 89.6Q112.0 91.3 111.2 91.3Q110.5 91.3 110.2 91.0Q110.0 90.8 110.2 90.4Q110.5 90.1 111.9 89.8Q113.2 89.5 114.8 88.8Q116.2 88.0 117.9 87.5Q119.5 87.1 121.4 85.5Q123.2 84.0 123.0 83.2Q122.8 82.4 120.8 81.7Q118.9 81.0 117.5 79.3Q116.0 77.5 116.0 76.8Q115.9 76.0 116.4 74.8Q117.0 73.5 117.9 72.7Q118.8 72.0 121.5 70.6Q124.2 69.2 126.6 68.7Q129.0 68.3 129.9 67.8Q130.8 67.3 130.5 66.8Q130.2 66.3 128.3 65.7Q126.4 65.0 126.2 64.2Q125.9 63.5 126.3 62.8Q126.7 62.0 130.1 61.0Q133.5 59.9 135.9 60.0Q138.3 60.0 138.6 59.2Q138.9 58.5 138.5 56.9Q138.2 55.2 138.4 54.8Q138.7 54.2 139.2 54.0Q139.8 53.7 142.4 53.2Q145.0 52.8 148.8 51.4Q152.5 50.0 155.9 49.2Q159.2 48.4 163.0 47.9Q166.8 47.4 170.9 48.2Q175.0 49.1 180.2 49.7Q185.5 50.4 187.6 50.4Q189.8 50.4 190.8 50.8Q191.9 51.2 191.3 52.3Q190.8 53.4 182.6 61.6Q174.4 69.8 172.1 72.5Q169.9 75.2 170.0 76.2Q170.2 77.2 171.4 78.5Q172.5 79.8 173.2 80.1Q174.0 80.4 175.8 80.0Q177.5 79.7 178.3 80.6Q179.0 81.5 179.8 85.9Q180.5 90.2 179.8 91.1Q179.1 92.0 177.5 92.8ZM488.6 102.1Q487.8 102.8 485.9 102.7Q484.0 102.6 483.4 102.2Q482.7 101.8 484.7 99.5Q486.7 97.2 488.3 96.8Q490.0 96.4 490.1 98.1Q490.3 99.8 489.8 100.6Q489.4 101.5 488.6 102.1ZM226.5 214.7Q225.8 215.8 225.4 215.7Q225.0 215.6 224.0 214.5Q223.0 213.5 222.0 213.0Q221.0 212.5 218.6 212.9Q216.2 213.4 214.2 213.0Q212.2 212.5 208.6 210.7Q205.0 208.9 201.2 206.6Q197.5 204.4 196.2 203.1Q194.9 201.8 194.6 201.0Q194.2 200.2 194.5 197.6Q194.9 195.0 194.6 193.3Q194.2 191.7 193.3 189.8Q192.3 188.0 190.5 185.5Q188.7 183.0 188.0 181.0Q187.3 179.0 186.0 176.9Q184.6 174.8 183.8 174.0Q183.0 173.3 182.5 173.5Q182.0 173.8 182.0 174.6Q182.0 175.5 183.8 181.9Q185.6 188.2 185.2 188.9Q184.8 189.6 184.3 189.4Q183.8 189.2 182.2 187.6Q180.7 186.0 180.3 183.6Q179.8 181.2 178.1 179.4Q176.3 177.5 176.1 176.8Q176.0 176.0 176.5 174.5Q177.0 173.0 176.0 170.6Q175.0 168.2 174.4 163.9Q173.8 159.5 173.1 158.6Q172.5 157.6 170.7 156.4Q169.0 155.2 168.6 154.6Q168.2 154.0 167.7 152.1Q167.2 150.2 166.5 145.5Q165.9 140.8 166.2 138.8Q166.5 136.8 168.1 132.8Q169.7 128.8 172.7 124.2Q175.8 119.6 177.0 116.1Q178.2 112.6 180.0 112.3Q181.8 112.0 183.0 111.4Q184.2 110.7 185.1 110.6Q186.0 110.4 217.8 110.4Q249.5 110.4 253.6 111.6Q257.8 112.8 261.5 113.0Q265.2 113.2 267.8 114.7Q270.4 116.2 272.2 118.7Q274.0 121.2 274.2 122.0Q274.4 122.8 274.2 123.8Q274.0 124.8 272.8 127.4Q271.7 130.0 271.8 130.5Q271.9 131.0 272.3 131.2Q272.8 131.4 275.5 130.7Q278.2 130.0 280.1 128.6Q282.0 127.2 284.5 126.6Q287.0 126.0 289.8 124.5Q292.5 123.0 296.0 122.8Q299.5 122.6 300.8 122.2Q302.0 121.9 303.1 121.2Q304.1 120.5 305.8 118.6Q307.5 116.7 308.1 116.4Q308.8 116.2 309.5 116.2Q310.2 116.3 310.5 116.8Q310.8 117.2 311.2 120.4Q311.5 123.5 307.7 125.0Q303.9 126.5 302.8 127.5Q301.7 128.5 301.0 130.7Q300.2 132.8 296.1 134.6Q292.0 136.4 287.7 141.1Q283.5 145.8 282.9 148.2Q282.3 150.8 281.7 151.6Q281.1 152.5 274.8 156.9Q268.4 161.2 266.8 162.8Q265.2 164.4 264.7 166.0Q264.1 167.5 264.5 173.5Q264.8 179.5 264.4 180.6Q264.0 181.8 263.4 182.5Q262.8 183.3 261.8 183.3Q260.9 183.2 259.9 181.6Q259.0 180.0 258.5 178.6Q258.1 177.2 258.2 175.0Q258.3 172.8 257.8 171.6Q257.3 170.5 256.7 170.1Q256.0 169.7 254.8 169.6Q253.5 169.5 251.9 168.8Q250.2 168.2 247.6 168.3Q245.0 168.5 243.0 169.9Q241.0 171.3 239.8 171.3Q238.5 171.3 235.9 170.7Q233.2 170.1 231.6 170.3Q230.0 170.5 226.8 172.5Q223.5 174.5 222.4 175.5Q221.4 176.5 220.7 179.0Q220.0 181.5 218.6 184.9Q217.2 188.2 216.8 190.1Q216.4 192.0 216.5 194.4Q216.7 196.8 217.6 199.0Q218.4 201.2 219.1 202.2Q219.8 203.1 221.4 203.9Q223.0 204.6 226.0 204.1Q229.0 203.5 230.4 202.5Q231.9 201.5 233.0 199.4Q234.1 197.2 234.9 196.6Q235.8 195.9 238.4 195.3Q241.0 194.6 241.9 194.9Q242.8 195.1 243.2 195.7Q243.6 196.2 243.5 196.9Q243.5 197.6 241.8 201.3Q240.0 205.0 236.0 206.0Q231.9 207.0 231.5 207.5Q231.0 208.0 230.6 209.5Q230.2 211.0 228.7 212.3Q227.2 213.6 226.5 214.7ZM509.9 147.0Q509.5 147.3 508.8 147.3Q508.0 147.3 507.0 146.9Q506.0 146.4 505.3 145.5Q504.5 144.5 505.0 144.0Q505.5 143.5 507.9 143.3Q510.2 143.1 510.8 142.8Q511.2 142.6 511.6 141.8Q511.9 141.0 511.6 140.0Q511.3 139.0 510.2 137.9Q509.1 136.8 504.3 133.4Q499.6 130.0 498.1 127.9Q496.5 125.7 495.6 125.4Q494.8 125.1 493.2 125.6Q491.7 126.0 491.0 124.2Q490.2 122.5 490.4 121.8Q490.6 121.0 491.0 120.5Q491.5 120.0 493.9 119.4Q496.2 118.8 498.6 117.8Q501.0 116.9 502.5 117.3Q504.0 117.7 504.6 118.6Q505.1 119.5 505.1 120.6Q505.1 121.8 504.6 122.4Q504.2 123.0 504.3 123.8Q504.5 124.5 506.5 127.2Q508.6 130.0 510.6 131.1Q512.5 132.2 514.4 133.9Q516.3 135.5 516.4 136.1Q516.5 136.8 515.8 137.6Q515.1 138.5 514.6 140.1Q514.0 141.8 513.0 142.6Q511.9 143.5 511.1 145.1Q510.3 146.8 509.9 147.0ZM496.1 139.6Q495.5 140.3 494.8 140.2Q494.0 140.1 493.6 139.2Q493.2 138.2 493.3 136.8Q493.5 135.2 494.1 134.4Q494.8 133.6 495.5 133.8Q496.2 134.0 496.6 135.4Q497.1 136.8 496.9 137.9Q496.7 139.0 496.1 139.6ZM181.1 170.3Q181.7 170.5 182.1 169.9Q182.5 169.2 182.6 168.4Q182.6 167.5 182.3 166.8Q182.1 166.0 181.4 165.6Q180.8 165.2 180.1 165.7Q179.5 166.2 179.5 167.2Q179.4 168.2 180.0 169.2Q180.5 170.1 181.1 170.3ZM62.9 201.1Q62.8 201.6 62.3 201.4Q61.9 201.2 62.1 200.8Q62.2 200.3 62.6 200.4Q63.0 200.5 62.9 201.1ZM838.5 381.4Q836.2 382.5 835.5 382.6Q834.8 382.6 833.2 382.1Q831.8 381.6 830.0 382.0Q828.2 382.3 825.5 381.3Q822.8 380.3 822.1 379.3Q821.5 378.2 821.3 376.1Q821.1 374.0 819.8 372.8Q818.5 371.5 818.1 370.6Q817.7 369.8 815.9 369.5Q814.0 369.2 812.6 366.1Q811.2 362.9 810.4 362.3Q809.5 361.7 807.4 361.1Q805.2 360.4 803.2 360.5Q801.2 360.7 796.5 361.8Q791.8 363.0 789.8 363.9Q787.8 364.8 785.9 366.1Q784.0 367.3 780.2 367.5Q776.5 367.7 772.1 369.4Q767.8 371.1 766.5 370.8Q765.2 370.5 764.3 369.8Q763.4 369.0 763.1 368.4Q762.9 367.8 763.1 367.0Q763.2 366.2 764.1 364.9Q765.0 363.5 765.5 362.0Q765.9 360.5 765.9 356.5Q765.9 352.5 765.4 347.8Q764.9 343.0 765.4 341.6Q765.8 340.2 766.2 338.0Q766.5 335.8 767.3 333.8Q768.1 331.8 768.8 330.9Q769.5 330.1 772.6 328.2Q775.8 326.2 781.1 324.6Q786.5 323.0 787.5 322.5Q788.5 322.0 790.0 320.4Q791.5 318.8 792.6 316.8Q793.6 314.8 795.6 313.6Q797.5 312.4 799.1 310.5Q800.8 308.6 802.4 307.2Q804.0 305.8 805.6 305.4Q807.2 304.9 809.1 305.9Q811.0 306.8 811.9 306.7Q812.8 306.6 814.6 303.8Q816.5 301.0 817.3 299.3Q818.0 297.6 819.5 297.7Q821.0 297.9 822.6 297.6Q824.2 297.4 828.5 298.5Q832.8 299.5 833.1 299.9Q833.3 300.2 833.3 301.0Q833.3 301.8 832.9 303.2Q832.4 304.8 831.7 305.9Q831.0 307.0 831.0 307.6Q831.0 308.2 833.3 310.5Q835.7 312.8 837.7 314.0Q839.8 315.3 840.2 315.3Q840.8 315.4 841.6 314.7Q842.5 314.1 843.1 313.2Q843.7 312.2 845.3 305.9Q847.0 299.5 847.7 298.1Q848.5 296.8 849.0 296.6Q849.5 296.4 850.1 297.2Q850.8 298.0 851.6 301.4Q852.3 304.8 853.5 306.1Q854.8 307.4 855.0 308.1Q855.3 308.8 856.0 314.2Q856.7 319.8 858.9 322.1Q861.1 324.5 861.8 326.8Q862.6 329.0 863.4 330.2Q864.2 331.4 864.8 333.1Q865.4 334.8 866.7 337.0Q868.0 339.2 868.2 340.6Q868.3 342.0 867.4 346.6Q866.5 351.2 863.6 356.4Q860.6 361.5 858.1 363.9Q855.6 366.2 851.1 372.2Q846.5 378.2 845.6 378.8Q844.8 379.3 842.8 379.7Q840.8 380.2 838.5 381.4ZM940.5 317.5Q940.0 318.0 939.6 317.9Q939.2 317.8 939.1 317.4Q938.9 317.0 939.2 316.6Q939.5 316.2 940.0 316.2Q940.5 316.2 940.7 316.6Q941.0 317.0 940.5 317.5ZM831.4 396.4Q830.0 397.0 829.1 396.9Q828.2 396.8 827.7 396.0Q827.2 395.2 827.3 393.4Q827.4 391.5 827.8 390.4Q828.2 389.2 829.0 388.8Q829.8 388.4 832.9 388.7Q836.0 389.0 836.3 389.6Q836.6 390.2 836.0 391.5Q835.5 392.8 834.2 394.3Q832.8 395.8 831.4 396.4Z"},"eu":{"008":"M522.8 137.9Q522.0 138.5 521.5 138.4Q521.0 138.3 520.6 137.6Q520.2 137.0 519.9 134.9Q519.6 132.8 520.4 131.8Q521.2 130.8 522.0 131.1Q522.7 131.5 523.3 133.6Q524.0 135.8 523.8 136.5Q523.6 137.2 522.8 137.9Z","040":"M510.8 116.6Q508.8 117.5 507.1 117.6Q505.5 117.6 502.4 116.9Q499.2 116.3 498.9 115.9Q498.5 115.5 500.6 114.8Q502.8 114.2 504.4 112.9Q506.0 111.7 508.2 111.2Q510.5 110.7 511.8 111.1Q513.0 111.5 513.4 112.4Q513.9 113.2 513.3 114.5Q512.8 115.8 510.8 116.6Z","056":"M487.4 106.9Q486.8 107.8 485.6 107.5Q484.5 107.3 483.0 106.3Q481.4 105.2 481.1 104.1Q480.7 103.0 483.0 103.0Q485.2 102.9 486.1 103.3Q487.0 103.6 487.6 104.8Q488.1 106.0 487.4 106.9Z","070":"M518.6 127.5Q517.2 129.3 516.4 129.1Q515.6 129.0 514.2 127.1Q512.7 125.2 512.3 124.2Q511.9 123.2 512.3 122.6Q512.7 122.0 515.0 122.0Q517.2 121.9 518.4 122.6Q519.5 123.2 519.8 124.5Q520.0 125.8 518.6 127.5Z","100":"M538.4 132.1Q535.2 133.5 533.0 133.3Q530.8 133.0 529.9 132.5Q529.1 132.0 528.8 131.1Q528.4 130.2 528.7 128.1Q529.0 126.0 531.5 126.1Q534.0 126.1 536.6 125.6Q539.2 125.1 541.0 125.7Q542.7 126.2 542.1 128.5Q541.5 130.8 538.4 132.1Z","112":"M545.6 101.8Q544.5 102.8 537.1 102.3Q529.8 101.8 529.3 101.1Q528.9 100.5 529.1 98.8Q529.2 97.0 529.6 96.5Q530.0 95.9 531.4 95.2Q532.8 94.5 535.0 92.2Q537.2 89.9 538.5 89.8Q539.8 89.6 541.5 90.0Q543.2 90.5 545.6 93.6Q547.9 96.8 547.3 98.8Q546.8 100.8 545.6 101.8Z","191":"M515.2 128.8Q515.2 129.3 513.0 128.0Q510.8 126.6 508.5 124.6Q506.2 122.5 506.2 122.1Q506.2 121.8 508.0 121.2Q509.8 120.6 511.2 119.5Q512.8 118.4 515.4 119.3Q518.0 120.3 518.0 120.9Q518.0 121.5 515.9 121.6Q513.8 121.7 513.0 122.2Q512.2 122.8 512.2 123.5Q512.3 124.2 513.8 126.2Q515.2 128.2 515.2 128.8Z","203":"M512.0 110.7Q508.8 111.0 507.8 111.0Q506.8 110.9 505.4 110.0Q504.1 109.0 503.8 108.2Q503.4 107.5 503.7 106.8Q504.0 106.0 505.2 105.4Q506.5 104.7 507.9 104.6Q509.2 104.4 512.5 105.6Q515.8 106.7 516.4 107.4Q517.0 108.0 516.8 108.8Q516.5 109.5 515.9 109.9Q515.2 110.4 512.0 110.7Z","208":"M502.9 92.5Q502.0 93.5 498.0 93.1Q494.0 92.7 493.6 91.4Q493.1 90.0 493.5 88.4Q493.9 86.8 494.8 86.1Q495.8 85.5 496.8 85.3Q497.8 85.2 498.4 85.6Q499.0 85.9 499.6 87.2Q500.2 88.5 501.5 88.7Q502.8 88.9 503.3 90.2Q503.8 91.5 502.9 92.5Z","233":"M536.0 84.3Q535.5 84.8 533.1 84.3Q530.8 83.9 527.9 83.9Q525.0 83.9 524.8 83.6Q524.6 83.2 525.5 81.5Q526.5 79.7 529.1 79.0Q531.8 78.4 533.4 78.4Q535.0 78.4 535.6 78.7Q536.3 79.0 536.6 79.8Q536.9 80.5 536.7 82.1Q536.5 83.8 536.0 84.3Z","246":"M532.0 78.2Q527.8 79.0 526.9 79.1Q526.0 79.2 524.2 78.0Q522.5 76.8 522.0 73.4Q521.5 70.0 521.8 69.2Q522.2 68.5 524.0 67.4Q525.8 66.4 526.5 65.4Q527.3 64.5 526.3 59.8Q525.2 55.0 527.1 54.4Q529.0 53.8 530.3 52.5Q531.7 51.2 533.0 51.2Q534.2 51.2 535.0 51.7Q535.8 52.2 535.9 53.4Q536.0 54.6 536.9 55.8Q537.8 57.0 538.6 60.6Q539.5 64.2 541.2 67.4Q542.8 70.5 539.5 73.9Q536.2 77.3 532.0 78.2Z","250":"M481.9 129.0Q480.5 130.0 476.8 129.5Q473.0 129.0 471.2 128.2Q469.5 127.4 469.1 126.6Q468.8 125.8 469.3 124.0Q469.8 122.2 469.7 120.8Q469.5 119.2 468.8 117.9Q468.0 116.6 466.0 115.2Q464.0 113.9 463.6 113.2Q463.2 112.5 463.6 111.7Q464.0 111.0 468.9 109.3Q473.8 107.6 476.5 105.5Q479.2 103.4 481.9 105.4Q484.5 107.3 487.9 108.8Q491.2 110.2 491.6 110.7Q491.9 111.2 491.7 112.2Q491.6 113.2 490.2 115.4Q488.9 117.5 490.1 122.1Q491.2 126.8 489.8 127.6Q488.2 128.3 485.8 128.2Q483.2 128.0 481.9 129.0ZM496.0 132.0Q495.8 133.3 495.0 133.2Q494.3 133.0 494.3 131.9Q494.2 130.8 494.7 130.3Q495.2 129.8 495.8 130.3Q496.3 130.8 496.0 132.0Z","276":"M502.4 114.0Q501.0 114.5 496.9 114.2Q492.8 113.8 492.2 112.2Q491.8 110.7 490.5 109.4Q489.2 108.0 488.9 105.9Q488.7 103.8 489.6 101.8Q490.5 99.8 490.6 98.0Q490.7 96.2 491.8 95.7Q493.0 95.1 493.5 94.0Q494.0 92.9 497.6 93.4Q501.2 93.9 503.4 93.4Q505.5 92.9 506.4 93.7Q507.3 94.5 507.8 98.8Q508.3 103.0 506.0 104.6Q503.7 106.2 503.6 107.1Q503.5 108.0 504.4 109.6Q505.3 111.2 504.5 112.4Q503.8 113.5 502.4 114.0Z","300":"M531.3 146.0Q529.5 148.0 528.6 148.0Q527.8 148.0 527.0 147.5Q526.2 147.0 523.9 142.9Q521.6 138.8 523.4 137.1Q525.2 135.5 526.9 134.7Q528.5 134.0 530.0 133.5Q531.5 133.1 533.9 133.4Q536.2 133.7 536.5 134.1Q536.7 134.5 536.2 135.3Q535.8 136.1 534.5 136.3Q533.2 136.5 532.2 137.4Q531.2 138.2 532.2 141.1Q533.1 144.0 531.3 146.0Z","348":"M521.0 118.8Q518.0 119.5 517.1 119.5Q516.2 119.5 515.1 118.8Q513.9 118.0 513.5 117.1Q513.1 116.2 513.6 115.4Q514.0 114.5 518.5 113.2Q523.0 111.9 524.8 112.3Q526.6 112.8 526.6 113.5Q526.7 114.2 525.3 116.2Q524.0 118.1 521.0 118.8Z","352":"M441.4 67.4Q436.2 69.0 434.6 68.8Q433.0 68.5 431.3 67.8Q429.6 67.0 428.4 65.2Q427.2 63.5 427.4 62.4Q427.7 61.2 428.6 60.8Q429.5 60.4 432.0 60.8Q434.5 61.1 439.1 60.5Q443.8 59.9 444.9 60.2Q446.0 60.6 446.8 61.3Q447.5 62.0 447.8 62.9Q448.0 63.8 447.3 64.8Q446.5 65.8 441.4 67.4Z","372":"M456.8 101.9Q454.5 102.8 453.4 102.8Q452.2 102.8 451.6 102.3Q451.0 101.8 451.3 98.6Q451.7 95.5 453.9 93.6Q456.2 91.8 457.0 91.5Q457.8 91.2 457.8 92.7Q457.9 94.2 459.6 95.2Q461.3 96.2 461.2 97.5Q461.0 98.8 460.0 99.9Q459.0 101.0 456.8 101.9Z","380":"M510.8 145.6Q509.5 147.5 507.6 147.0Q505.8 146.5 505.0 145.5Q504.3 144.5 504.9 143.9Q505.5 143.2 508.3 142.9Q511.0 142.5 511.3 141.8Q511.6 141.0 511.3 140.0Q511.0 139.0 505.3 134.6Q499.6 130.2 498.1 128.1Q496.5 126.0 495.6 125.7Q494.8 125.4 493.5 125.9Q492.2 126.4 491.8 126.2Q491.4 126.0 490.6 124.2Q489.9 122.5 490.1 121.6Q490.2 120.8 490.7 120.2Q491.2 119.7 493.6 119.2Q496.0 118.6 498.2 117.6Q500.5 116.7 501.8 116.8Q503.0 116.9 504.1 117.6Q505.3 118.2 505.5 119.0Q505.6 119.8 505.0 121.4Q504.4 123.0 504.6 123.8Q504.7 124.5 506.7 127.2Q508.8 129.8 510.8 131.0Q512.8 132.1 514.8 134.2Q516.8 136.2 515.6 139.0Q514.3 141.8 513.1 142.7Q512.0 143.7 510.8 145.6ZM496.2 139.9Q495.5 140.5 494.6 140.4Q493.8 140.2 493.3 139.2Q492.9 138.2 493.0 136.9Q493.1 135.5 493.8 134.5Q494.5 133.4 495.4 133.6Q496.2 133.7 496.8 135.2Q497.3 136.8 497.1 138.0Q496.8 139.2 496.2 139.9Z","428":"M536.9 89.3Q536.0 90.0 533.0 89.2Q530.0 88.4 526.4 88.5Q522.8 88.6 522.4 88.3Q522.0 88.0 523.1 86.0Q524.2 84.0 526.1 84.3Q528.0 84.6 529.8 84.3Q531.5 83.9 534.2 85.1Q537.0 86.2 537.4 87.3Q537.8 88.5 536.9 89.3Z","440":"M532.0 94.9Q531.2 95.3 529.9 95.2Q528.5 95.0 527.4 93.8Q526.2 92.5 524.2 91.5Q522.2 90.6 522.1 89.9Q522.0 89.2 524.4 88.7Q526.8 88.1 529.1 88.4Q531.5 88.7 532.6 89.2Q533.8 89.7 534.2 90.2Q534.6 90.8 534.5 91.5Q534.4 92.2 533.6 93.4Q532.8 94.5 532.0 94.9Z","498":"M543.4 118.5Q542.5 119.3 541.9 119.1Q541.3 119.0 540.0 116.6Q538.8 114.2 538.7 113.6Q538.5 113.0 538.8 112.6Q539.2 112.2 540.7 112.7Q542.2 113.2 543.2 114.5Q544.1 115.8 544.2 116.8Q544.3 117.8 543.4 118.5Z","499":"M520.4 130.5Q519.5 131.6 519.0 131.5Q518.5 131.4 518.1 130.7Q517.7 130.0 518.2 129.0Q518.8 127.9 519.5 127.8Q520.2 127.7 520.8 128.6Q521.3 129.5 520.4 130.5Z","528":"M489.1 101.6Q487.8 103.3 485.6 103.2Q483.5 103.1 482.9 102.5Q482.3 102.0 484.5 99.5Q486.7 97.0 488.5 96.6Q490.2 96.2 490.6 96.8Q490.9 97.5 490.7 98.8Q490.5 100.0 489.1 101.6Z","578":"M497.0 82.1Q492.8 84.0 491.0 83.7Q489.2 83.3 488.3 82.3Q487.3 81.2 486.9 79.6Q486.4 78.0 486.5 75.4Q486.7 72.8 487.5 71.9Q488.2 71.0 492.6 68.8Q497.0 66.5 498.4 65.4Q499.8 64.4 502.7 61.2Q505.6 58.0 507.0 55.8Q508.4 53.5 512.5 51.9Q516.5 50.2 522.0 49.1Q527.5 47.9 531.6 48.0Q535.8 48.2 537.9 49.2Q540.1 50.2 539.8 50.9Q539.5 51.6 538.8 52.0Q538.0 52.3 535.2 51.7Q532.5 51.2 530.1 52.7Q527.8 54.3 526.1 54.3Q524.5 54.3 522.6 53.9Q520.8 53.4 516.5 55.0Q512.2 56.6 510.1 59.2Q508.0 61.8 506.9 63.9Q505.9 66.0 504.3 67.2Q502.8 68.5 502.6 69.2Q502.4 70.0 502.9 72.9Q503.3 75.8 502.3 78.0Q501.3 80.2 497.0 82.1Z","616":"M526.9 108.9Q526.2 109.3 523.1 109.0Q520.0 108.8 514.9 106.4Q509.8 104.1 508.7 101.6Q507.7 99.0 507.8 96.9Q507.8 94.8 511.0 93.7Q514.2 92.7 515.4 92.7Q516.5 92.6 522.1 94.0Q527.8 95.3 528.4 96.4Q529.0 97.5 529.0 99.5Q528.9 101.5 529.5 103.2Q530.1 105.0 528.8 106.8Q527.6 108.5 526.9 108.9Z","620":"M455.2 140.2Q453.5 147.3 452.0 146.8Q450.5 146.2 449.7 143.6Q449.0 141.0 449.8 138.2Q450.6 135.5 450.6 133.6Q450.7 131.8 451.0 131.6Q451.2 131.4 453.2 131.6Q455.2 131.7 456.0 132.4Q456.8 133.0 455.2 140.2Z","642":"M543.9 123.9Q542.8 126.1 541.0 125.6Q539.2 125.1 536.6 125.6Q534.0 126.1 532.1 125.8Q530.2 125.5 527.4 123.5Q524.6 121.5 524.2 120.2Q523.7 119.0 525.1 116.9Q526.5 114.7 527.4 114.1Q528.2 113.6 532.6 113.3Q537.0 113.0 538.5 114.5Q540.0 116.0 540.8 118.2Q541.5 120.4 543.3 121.1Q545.1 121.8 543.9 123.9Z","688":"M527.9 128.6Q527.5 129.5 526.8 129.5Q526.0 129.5 523.5 128.3Q520.9 127.0 520.3 124.4Q519.7 121.8 519.8 120.6Q520.0 119.4 521.2 119.4Q522.5 119.5 525.0 121.7Q527.5 123.9 527.9 125.8Q528.4 127.8 527.9 128.6Z","703":"M521.2 112.7Q517.2 113.8 516.4 113.6Q515.5 113.5 514.9 112.8Q514.4 112.0 515.9 110.6Q517.5 109.1 521.0 109.1Q524.5 109.2 525.3 109.7Q526.0 110.2 525.6 110.9Q525.2 111.6 521.2 112.7Z","705":"M509.6 120.3Q508.2 121.0 507.3 120.8Q506.4 120.5 506.4 119.5Q506.4 118.5 508.7 118.0Q511.0 117.5 510.9 118.5Q510.9 119.5 509.6 120.3Z","724":"M460.9 149.4Q459.8 150.0 458.3 150.0Q456.9 150.0 455.6 148.4Q454.2 146.8 454.7 142.9Q455.2 139.0 456.0 136.0Q456.8 133.0 456.3 132.4Q455.8 131.9 453.3 131.4Q450.8 131.0 450.7 129.9Q450.7 128.8 451.3 127.9Q451.9 127.0 453.2 126.4Q454.5 125.9 461.2 126.1Q468.0 126.3 470.0 127.5Q472.0 128.8 476.6 129.5Q481.2 130.2 480.7 131.5Q480.1 132.8 477.9 134.1Q475.7 135.5 474.8 136.5Q474.0 137.4 473.2 140.1Q472.3 142.8 471.1 144.2Q469.9 145.8 468.3 146.8Q466.8 147.9 464.4 148.3Q462.0 148.7 460.9 149.4Z","752":"M509.1 90.2Q505.8 92.3 504.7 91.5Q503.7 90.8 501.6 86.5Q499.6 82.2 501.3 79.6Q503.1 77.0 502.9 72.8Q502.7 68.5 504.3 67.2Q505.9 66.0 506.8 64.0Q507.7 62.0 510.0 59.2Q512.2 56.5 516.1 55.3Q520.0 54.2 521.8 54.7Q523.5 55.2 524.6 56.6Q525.8 58.0 526.1 60.2Q526.5 62.3 525.0 63.0Q523.5 63.6 522.3 65.7Q521.0 67.8 518.1 69.6Q515.2 71.5 514.8 72.9Q514.4 74.2 515.8 76.0Q517.2 77.8 517.1 78.8Q517.0 79.8 515.4 81.5Q513.7 83.2 513.1 85.7Q512.5 88.1 509.1 90.2Z","756":"M494.4 118.7Q492.0 119.3 491.1 119.2Q490.2 119.0 489.6 118.4Q489.0 117.8 489.7 116.4Q490.5 115.1 492.2 114.6Q494.0 114.1 495.3 114.8Q496.6 115.5 497.0 116.2Q497.4 117.0 497.1 117.6Q496.8 118.1 494.4 118.7Z","804":"M546.8 120.1Q545.2 121.3 544.1 120.8Q543.0 120.3 543.7 118.4Q544.3 116.5 543.6 115.1Q542.9 113.8 542.1 113.2Q541.2 112.6 539.8 112.2Q538.2 111.9 535.6 112.8Q533.0 113.6 531.1 113.3Q529.2 113.0 528.4 112.5Q527.5 112.1 527.6 110.4Q527.7 108.8 528.8 107.2Q529.8 105.8 530.4 104.0Q530.9 102.2 532.6 101.9Q534.2 101.6 539.1 102.2Q544.0 102.9 545.6 102.0Q547.2 101.2 549.5 100.9Q551.8 100.7 554.8 103.2Q557.8 105.8 561.5 106.8Q565.2 107.7 566.3 108.4Q567.3 109.0 567.4 110.9Q567.5 112.8 565.4 115.0Q563.2 117.3 560.9 118.2Q558.5 119.1 555.0 119.5Q551.5 119.8 549.9 119.4Q548.2 118.9 546.8 120.1Z","807":"M527.0 134.4Q526.0 134.8 525.0 134.6Q524.0 134.3 523.7 133.5Q523.5 132.8 524.4 131.9Q525.2 131.1 526.4 131.0Q527.5 131.0 528.0 131.4Q528.5 131.8 528.7 132.4Q528.8 133.0 528.4 133.5Q528.0 134.0 527.0 134.4Z","826":"M470.8 106.0Q466.2 106.3 465.0 106.3Q463.8 106.3 463.4 105.8Q463.1 105.2 463.2 103.2Q463.2 101.2 464.5 98.6Q465.8 96.0 465.7 95.4Q465.6 94.8 464.5 94.3Q463.5 93.9 462.1 94.8Q460.8 95.6 459.2 95.1Q457.8 94.5 457.4 93.9Q457.1 93.2 457.8 92.2Q458.5 91.1 459.5 90.5Q460.5 90.0 460.6 87.0Q460.8 84.0 462.6 83.0Q464.5 82.0 465.9 81.8Q467.2 81.6 469.0 83.4Q470.7 85.2 470.7 87.0Q470.7 88.8 471.1 89.6Q471.5 90.5 474.9 94.9Q478.3 99.2 478.3 100.9Q478.4 102.5 477.8 103.5Q477.2 104.5 476.2 105.2Q475.2 105.8 470.8 106.0Z","Kosovo":"M524.8 130.4Q524.5 130.8 523.7 130.6Q523.0 130.5 523.1 129.6Q523.2 128.8 524.0 128.9Q524.8 129.0 524.9 129.5Q525.1 130.0 524.8 130.4Z"},"lab":{"2":[819.29,339.55],"3":[467.78,113.01],"7":[487.55,99.56],"11":[511.78,134.09],"13":[526.75,57.31],"15":[503.77,110.6],"18":[256.88,78.16]},"bb":{"sf":[501.2,287.0,604.5,369.8],"wa":[536.0,128.0,633.5,223.8],"sea":[712.0,174.5,847.8,293.2],"sa":[253.0,224.0,378.0,433.0],"se":[449.0,116.8,536.8,150.0],"oc":[845.8,269.8,941.2,329.8],"ca2":[584.8,91.8,678.8,152.0],"ca":[174.0,160.8,290.2,239.5],"us":[109.8,47.2,311.8,183.8],"uk":[457.5,81.8,478.2,106.2],"ee":[503.8,89.2,567.5,133.5],"ef":[535.2,206.2,607.0,297.8],"nf":[426.2,146.0,572.8,234.2],"wf":[425.0,179.0,512.2,248.8],"nea":[779.8,122.0,826.5,192.2],"we":[451.0,91.2,513.5,133.2],"ne":[427.2,25.5,542.5,95.2],"soa":[625.2,144.2,721.5,243.5],"cf":[492.8,190.0,553.0,317.2],"nz":[873.2,370.5,916.0,406.8],"ea":[655.8,97.0,793.2,205.2],"cd":[170.0,19.8,372.0,131.0],"gl":[345.5,18.8,456.8,78.5],"au":[762.8,296.2,868.5,397.2],"sib":[603.2,23.5,872.8,130.5],"ru":[536.8,23.0,616.0,133.0],"kg":[519.2,90.8,526.5,94.5],"r3":[463.9,93.5,507.6,129.3],"r7":[464.9,94.3,506.8,128.6],"r11":[489.9,115.2,516.0,146.8],"r13":[457.7,47.9,542.5,147.5],"r15":[467.2,95.1,506.1,127.8],"r18":[61.7,19.6,371.8,202.0],"r2":[61.9,47.4,941.0,397.0]},"c":{"sf":[540.1,328.5],"wa":[590.1,170.6],"sea":[740.4,225.5],"sa":[312.1,308.4],"se":[514.4,130.0],"oc":[856.2,282.7],"ca2":[632.4,120.4],"ca":[213.0,195.1],"us":[228.5,140.0],"uk":[468.1,95.1],"ee":[534.3,109.5],"ef":[570.7,251.0],"nf":[510.1,183.6],"wf":[467.4,216.6],"nea":[815.8,145.4],"we":[488.5,111.5],"ne":[516.7,71.4],"soa":[669.5,183.3],"cf":[522.1,260.0],"nz":[895.8,391.2],"ea":[730.0,144.6],"cd":[266.0,77.4],"gl":[398.4,41.4],"au":[819.0,340.8],"sib":[722.7,72.9],"ru":[575.0,84.4],"kg":[523.1,92.9]}};
const host=document.createElement("div"),low=document.createElement("div");host.className="jlmap";low.className="jllow";const r1=host.attachShadow({mode:"open"}),r2=low.attachShadow({mode:"open"});
r1.innerHTML=`<style>:host{display:block;container-type:inline-size;line-height:1.35;color:var(--ink);--page:light-dark(#F5F5F7,#000);--paper:light-dark(#fff,#1C1C1E);--ink:light-dark(#1D1D1F,#F5F5F7);--mute:light-dark(#636368,#A1A1A6);--ter:light-dark(#B4B4BA,#5E5E63);--sep:light-dark(rgba(60,60,67,.16),rgba(84,84,88,.55));--ctl:light-dark(rgba(120,120,128,.14),rgba(120,120,128,.28));
--glass:light-dark(rgba(250,250,252,.74),rgba(34,34,38,.7));--lift:0 6px 24px light-dark(rgba(0,0,0,.12),rgba(0,0,0,.45)),0 1px 3px light-dark(rgba(0,0,0,.08),rgba(0,0,0,.4));--inner:inset 0 0 0 .5px light-dark(rgba(255,255,255,.9),rgba(255,255,255,.16)),inset 0 1px 1px light-dark(#fff,rgba(255,255,255,.14));
--sea:light-dark(#E2E7EF,#111522);--land:light-dark(#FAFAF8,#2E323D);--c1:light-dark(#F6E6BC,#5C4C26);--c2:light-dark(#F0D38C,#8C7134);--c3:light-dark(#E8BE5E,#D0A64A);--ln:light-dark(#2B3A5C,#E2BC68);--lt:light-dark(#fff,#1D1D1F);--dim:light-dark(#8E95A3,#767C8A);--ez:cubic-bezier(.22,1,.36,1);--sp:cubic-bezier(.3,1.35,.5,1)}
*{box-sizing:border-box}
button{font:inherit;color:inherit;border:0;background:none;padding:0;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:2.5px solid var(--ink);outline-offset:2px}
.gl{background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);box-shadow:var(--lift),var(--inner)}
.card{position:relative;height:560px;border-radius:28px;overflow:hidden;background:var(--sea);isolation:isolate}
.map{position:absolute;inset:0;overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}.map.in{touch-action:none}.map.drag{cursor:grabbing}
svg.w,svg.ld{position:absolute;inset:0;width:100%;height:100%;display:block}svg.w{will-change:transform}svg.ld{pointer-events:none;transition:opacity .2s}
svg.w path{fill:var(--land);stroke:var(--sea);stroke-width:1.4;stroke-linejoin:round;vector-effect:non-scaling-stroke;transition:fill .25s}
svg.w path.n1{fill:var(--c1)}svg.w path.n2{fill:var(--c2)}svg.w path.n3{fill:var(--c3)}svg.w path[data-r]{cursor:pointer}.sel svg.w path[data-r]:not(.on){fill:var(--land)}
svg.ld line{stroke:var(--ink);stroke-width:1.5;stroke-linecap:round}svg.ld circle{fill:var(--ink);stroke:var(--paper);stroke-width:1.5}
.pn{position:absolute;left:0;top:0;width:46px;height:69px;margin:-34.5px 0 0 -23px;will-change:transform}.pn.bye{pointer-events:none;z-index:-1}.pn.gone{visibility:hidden}.pn.tp{z-index:1}.pn em:empty{display:none}.pn:focus-visible{outline:0}.pn:focus-visible>span{outline:2.5px solid var(--ink);outline-offset:2px}
.pn>span{display:block;position:relative;width:100%;height:100%;border-radius:6px;background:var(--paper);box-shadow:0 0 0 .5px rgba(0,0,0,.16),0 4px 12px rgba(0,0,0,.24);transition:transform .3s var(--sp)}
.pn img,.pn .no{width:100%;height:100%;border-radius:6px;object-fit:cover;display:block;pointer-events:none}.pn .no{display:grid;place-items:center;background:var(--ctl);font-size:.75rem;font-weight:600}
.pn.un img{opacity:.45}.pn em{position:absolute;right:-8px;top:-8px;min-width:22px;height:22px;padding:0 6px;border-radius:11px;display:grid;place-items:center;background:var(--ink);color:var(--paper);font-size:.75rem;font-weight:600;font-style:normal;line-height:1;font-variant-numeric:tabular-nums}
.pn.on{z-index:3}.pn.on>span{transform:scale(1.14)}.pn:active>span{transform:scale(.95)}
@media(hover:hover){.pn:hover{z-index:4}.pn:hover:not(:active)>span{transform:scale(1.08)}.row:hover,.it:not(.lit):hover,.ph button:hover{background:var(--ctl)}}
svg.w path.rg{fill:var(--c3);fill-opacity:.6;stroke:var(--ln);stroke-width:2;opacity:0;visibility:hidden;pointer-events:none;transition:opacity .2s,fill-opacity .2s,stroke .2s}.xe svg.w path.rg{opacity:1;visibility:visible}.xe svg.w path.rg.hid{display:none}.xe svg.w path.rg.off{fill-opacity:0;stroke:var(--dim);stroke-width:1.2;opacity:.5;pointer-events:auto;cursor:pointer}
.rl{position:absolute;left:0;top:0;height:24px;padding:0 9px;border-radius:12px;background:var(--ln);color:var(--lt);font-size:.75rem;font-weight:600;opacity:0;pointer-events:none;transition:opacity .2s,background-color .2s,color .2s}.rl::after{content:"";position:absolute;inset:-10px -5px}.xe .rl{opacity:1;pointer-events:auto;z-index:1}.xe .rl.hid{opacity:0;pointer-events:none}.xe .rl.off{background:var(--paper);color:var(--mute);z-index:0}
#pins{isolation:isolate;transition:opacity .2s}.xe #pins,.xe svg.ld{opacity:0;pointer-events:none}.xe .pn{pointer-events:none}
.ct{position:absolute;left:12px;border-radius:22px;z-index:5}.ct button{width:44px;height:44px;display:grid;place-items:center;transition:opacity .2s,transform .3s var(--sp)}.ct button:active svg{transform:scale(.86)}.ct svg{width:20px;transition:transform .3s var(--sp)}.ct button:disabled{opacity:.28;cursor:default}
.mb{left:auto;right:12px;top:12px;opacity:0;pointer-events:none;transition:opacity .2s}.mb.on{opacity:1;pointer-events:auto}.mb button{display:flex;align-items:center;gap:6px;width:auto;height:44px;padding:0 12px 0 16px;border-radius:22px;font-size:.9375rem;font-weight:600}/* 箭頭往上往下都從左邊轉過去 */.mb svg{width:16px;rotate:0deg;transition:rotate .32s var(--ez)}.mb [aria-expanded=true] svg{rotate:180deg}
.side.mn{top:64px;max-height:min(calc(100% - 76px),60vh);width:min(300px,calc(100% - 24px));transform-origin:100% 0;transform:translateY(-8px) scale(.94);opacity:0;visibility:hidden;transition:transform .28s var(--ez),opacity .18s,visibility .28s}.side.mn.op{transform:none;opacity:1;visibility:visible}.fx .side.mn>*{animation:none}
#bk{top:12px;opacity:0;transform:scale(.8);pointer-events:none;transition:opacity .2s,transform .3s var(--sp)}.zoom #bk{opacity:1;transform:none;pointer-events:auto}
/* 視窗和「地區」按鈕互相變形時的替身 */.mg{position:absolute;z-index:6;overflow:hidden;pointer-events:none}.mi{position:absolute;top:0;right:0}.mi.p{display:flex;flex-direction:column;padding:6px}.mi .bd{overflow:hidden}.mo .side{opacity:0!important;transition:none!important}.mo.mq .mb{opacity:0;transition:none}
.side{position:absolute;z-index:5;right:12px;top:12px;max-height:calc(100% - 24px);width:300px;border-radius:18px;padding:6px;overflow:auto;overscroll-behavior:contain;scrollbar-width:none}.side::-webkit-scrollbar,.sheet::-webkit-scrollbar{display:none}
.row{position:relative;width:100%;display:flex;align-items:center;gap:12px;min-height:44px;padding:0 10px 0 12px;border-radius:12px;font-size:.9375rem}
.row i{width:10px;height:10px;border-radius:50%;flex:none}.row em{margin-left:auto;font-style:normal;color:var(--mute);font-variant-numeric:tabular-nums}.row svg,.it>svg{width:8px;color:var(--ter);flex:none}
.row+.row::before,.it+.it::before{content:"";position:absolute;top:0;right:10px;left:34px;border-top:.5px solid var(--sep)}.it+.it::before{left:68px}
.i1{background:var(--c1)}.i2{background:var(--c2)}.i3{background:var(--c3)}.i1,.i2,.i3{box-shadow:0 0 0 .5px rgba(0,0,0,.18)}.i0{box-shadow:inset 0 0 0 1.5px var(--mute)}.ix{background:var(--ln)}
.ph{display:grid;grid-template-columns:36px 1fr 36px;align-items:center;min-height:48px;padding:0 4px;text-align:center}.ph{flex:none;transition:box-shadow .2s}.ph.ln{box-shadow:0 .5px 0 var(--sep)}.ph div{display:flex;align-items:baseline;justify-content:center;gap:6px;min-width:0}.ph b{font-size:1rem;font-weight:600;letter-spacing:-.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph small{flex:none;font-size:.8125rem;color:var(--mute);font-variant-numeric:tabular-nums}:is(.side,.sheet):has(.bd){display:flex;flex-direction:column;overflow:hidden}.bd{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none}.bd::-webkit-scrollbar{display:none}
.ph button{width:36px;height:36px;border-radius:50%;display:grid;place-items:center}.ph svg{width:18px}
.it{position:relative;width:100%;display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 12px;border-radius:12px;transition:opacity .2s}
.it img,.it .no{width:44px;height:66px;object-fit:cover;border-radius:5px;display:block}.it .no{background:var(--ctl);display:grid;place-items:center;font-size:.6875rem;font-weight:600;color:var(--mute)}
.it.un img{opacity:.4}.it b{display:block;font-size:.9375rem;font-weight:600}.it small{display:block;font-size:.8125rem;color:var(--mute)}.go{position:relative;display:grid}.go svg{width:8px;color:var(--ter)}.go::after{content:"";position:absolute;inset:-34px -12px -34px -18px}.it[data-g]{transition:background-color .2s,color .2s}.it.lit{--ter:rgba(29,29,31,.75);--mute:rgba(29,29,31,.78);--sep:transparent;background:light-dark(#E8BE5E,#E2BC68);color:#1D1D1F}.it.lit+.it{--sep:transparent}.it.lit img{opacity:1}.row:active,.it:not(.lit):active{background:var(--ctl)}
.fx .side>*{animation:in .28s var(--ez)}@keyframes in{from{opacity:0;transform:translateX(10px)}}
.src{margin:10px 6px 0;font-size:.8125rem;color:var(--mute)}.src a{color:inherit;text-underline-offset:2px;margin:0 1px}
@container(max-width:639.9px){.card{height:auto;background:none;overflow:visible;border-radius:0}.map{position:relative;height:320px;border-radius:24px;background:var(--sea);isolation:isolate}
 .pn{width:36px;height:54px;margin:-27px 0 0 -18px}.pn>span,.pn img{border-radius:5px}.side.mn{max-height:52vh}
}
@media(prefers-reduced-transparency:reduce){.gl{background:var(--paper)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
@media(prefers-reduced-motion:reduce){*,*::before{transition:none!important;animation:none!important}}</style><section class="card" id="card"><div class="map" id="map"><svg class="w" aria-hidden="true"><g id="g"></g></svg><svg class="ld" id="ld" aria-hidden="true"></svg><div id="lb"></div><div id="pins"></div>
<div class="ct gl" id="bk"><button id="back" aria-label="全世界" title="全世界"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.6"/><path d="M3.4 12h17.2M12 3.4c2.6 2.4 3.8 5.3 3.8 8.6s-1.2 6.2-3.8 8.6c-2.6-2.4-3.8-5.3-3.8-8.6s1.2-6.2 3.8-8.6z"/></svg></button></div></div><div class="ct gl mb" id="mb"><button id="mn" aria-expanded="false" aria-controls="side">地區<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.500l6 6 6-6"/></svg></button></div><div class="side gl" id="side"></div></section><p class="src">地點來自<a href="https://en.wikipedia.org/wiki/Jet_Lag:_The_Game" target="_blank" rel="noopener">維基百科</a>（CC BY-SA 4.0）<span id="wkd"></span></p>`;
r2.innerHTML=`<style>:host{position:fixed;inset:auto 0 0 0;height:0;z-index:24;display:block;line-height:1.35;color:var(--ink);--page:light-dark(#F5F5F7,#000);--paper:light-dark(#fff,#1C1C1E);--ink:light-dark(#1D1D1F,#F5F5F7);--mute:light-dark(#636368,#A1A1A6);--ter:light-dark(#B4B4BA,#5E5E63);--sep:light-dark(rgba(60,60,67,.16),rgba(84,84,88,.55));--ctl:light-dark(rgba(120,120,128,.14),rgba(120,120,128,.28));
--glass:light-dark(rgba(250,250,252,.74),rgba(34,34,38,.7));--lift:0 6px 24px light-dark(rgba(0,0,0,.12),rgba(0,0,0,.45)),0 1px 3px light-dark(rgba(0,0,0,.08),rgba(0,0,0,.4));--inner:inset 0 0 0 .5px light-dark(rgba(255,255,255,.9),rgba(255,255,255,.16)),inset 0 1px 1px light-dark(#fff,rgba(255,255,255,.14));
--sea:light-dark(#E2E7EF,#111522);--land:light-dark(#FAFAF8,#2E323D);--c1:light-dark(#F6E6BC,#5C4C26);--c2:light-dark(#F0D38C,#8C7134);--c3:light-dark(#E8BE5E,#D0A64A);--ln:light-dark(#2B3A5C,#E2BC68);--lt:light-dark(#fff,#1D1D1F);--dim:light-dark(#8E95A3,#767C8A);--ez:cubic-bezier(.22,1,.36,1);--sp:cubic-bezier(.3,1.35,.5,1)}
*{box-sizing:border-box}
button{font:inherit;color:inherit;border:0;background:none;padding:0;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}button:focus-visible{outline:2.5px solid var(--ink);outline-offset:2px}
.gl{background:var(--glass);-webkit-backdrop-filter:blur(30px) saturate(190%);backdrop-filter:blur(30px) saturate(190%);box-shadow:var(--lift),var(--inner)}
.ph{display:grid;grid-template-columns:36px 1fr 36px;align-items:center;min-height:48px;padding:0 4px;text-align:center}.ph{flex:none;transition:box-shadow .2s}.ph.ln{box-shadow:0 .5px 0 var(--sep)}.ph div{display:flex;align-items:baseline;justify-content:center;gap:6px;min-width:0}.ph b{font-size:1rem;font-weight:600;letter-spacing:-.01em;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ph small{flex:none;font-size:.8125rem;color:var(--mute);font-variant-numeric:tabular-nums}:is(.side,.sheet):has(.bd){display:flex;flex-direction:column;overflow:hidden}.bd{min-height:0;overflow:auto;overscroll-behavior:contain;scrollbar-width:none}.bd::-webkit-scrollbar{display:none}
.ph button{width:36px;height:36px;border-radius:50%;display:grid;place-items:center}.ph svg{width:18px}
.it{position:relative;width:100%;display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 12px;border-radius:12px;transition:opacity .2s}
.it>svg{width:8px;color:var(--ter);flex:none}.it+.it::before{content:"";position:absolute;top:0;right:10px;left:68px;border-top:.5px solid var(--sep)}
.it img,.it .no{width:44px;height:66px;object-fit:cover;border-radius:5px;display:block}.it .no{background:var(--ctl);display:grid;place-items:center;font-size:.6875rem;font-weight:600;color:var(--mute)}
.it.un img{opacity:.4}.it b{display:block;font-size:.9375rem;font-weight:600}.it small{display:block;font-size:.8125rem;color:var(--mute)}.go{position:relative;display:grid}.go svg{width:8px;color:var(--ter)}.go::after{content:"";position:absolute;inset:-34px -12px -34px -18px}.it[data-g]{transition:background-color .2s,color .2s}.it.lit{--ter:rgba(29,29,31,.75);--mute:rgba(29,29,31,.78);--sep:transparent;background:light-dark(#E8BE5E,#E2BC68);color:#1D1D1F}.it.lit+.it{--sep:transparent}.it.lit img{opacity:1}.row:active,.it:not(.lit):active{background:var(--ctl)}
@media(prefers-reduced-transparency:reduce){.gl{background:var(--paper)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}}
@media(prefers-reduced-motion:reduce){*,*::before{transition:none!important;animation:none!important}}
@media(hover:hover){.it:not(.lit):hover,.ph button:hover{background:var(--ctl)}}
 .sheet{position:fixed;z-index:10;left:8px;right:8px;max-width:480px;margin:auto;bottom:max(8px,env(safe-area-inset-bottom));max-height:50vh;overflow:auto;overscroll-behavior:contain;border-radius:30px;padding:0 8px;transform:translateY(calc(100% + 24px));visibility:hidden;transition:transform .42s var(--ez),visibility .42s}.sheet.open{transform:none;visibility:visible}.sheet.drag{transition:none}
 .sheet .bd{padding-bottom:10px}.sheet .ph{position:relative;padding:14px 4px 4px;touch-action:none}.sheet .ph::before{content:"";position:absolute;left:50%;top:6px;width:36px;height:5px;margin-left:-18px;border-radius:3px;background:var(--ter)}.sheet .ph button{grid-column:3;grid-row:1;background:var(--ctl);width:32px;height:32px}.sheet .ph div{grid-column:2;grid-row:1}.sheet .ph button::after{content:"";position:absolute;width:44px;height:44px}</style><div class="sheet gl" id="sheet" role="dialog" aria-label="這裡的作品"></div>`;
let IT=new Map();const un=n=>{const i=IT.get(n);return!i||i.status==="未開始"},cov=n=>{const i=IT.get(n);return i&&cvOf(i)},sub=n=>{const i=IT.get(n);return i&&jlSub(i)||JLN[n]||""};
/* 大區名稱。季由 PL 決定 */
const RN={us:"美國",cd:"加拿大",gl:"格陵蘭",ca:"中美",sa:"南美",nf:"北非",wf:"西非",cf:"中非",ef:"東非",sf:"南非",uk:"英國",we:"西歐",ne:"北歐",se:"南歐",ee:"東歐",ru:"俄羅斯",kg:"加里寧格勒",sib:"西伯利亞",ea:"東亞",nea:"東北亞",wa:"西亞",ca2:"中亞",soa:"南亞",sea:"東南亞",au:"澳洲",nz:"紐西蘭",oc:"大洋洲"};
/* 每一季：[國家, 大區] */
const PL={1:["美國",["us"]],2:["環遊世界",["us","ca","we","se","au","oc","sea"]],3:["歐洲跨國",["we"]],4:["美國",["us"]],5:["紐西蘭",["nz"]],6:["日本",["nea"]],7:["歐洲跨國",["we"]],8:["美國",["us"]],9:["瑞士",["we"]],10:["澳洲",["au"]],11:["歐洲跨國",["se","we"]],12:["日本",["nea"]],13:["英歐跨國",["uk","we","ne","se","ee"]],13.5:["美國",["us"]],14:["韓國",["nea"]],15:["歐洲跨國",["we"]],16:["英國",["uk"]],17:["台灣",["nea"]],18:["美加跨國",["us","cd"]],19:["日本",["nea"]],20:["義大利",["se"]]};
const EU=["uk","we","ne","se","ee"],RL=G.lab;
const R={};let ks,SS,LS;
const $=i=>r1.getElementById(i)||r2.getElementById(i),lv=n=>n>3?3:n>1?2:1,mob=()=>host.clientWidth<640,/* 窄的時候清單收進右上角的按鈕，地圖佔滿寬度 */nar=()=>host.clientWidth<1000,map=$("map"),calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const lvl=k=>lv(R[k][1].length);
/* 清單的順序：專程去的在前面，跨國路過的在後面，各自新的在上 */
const own=l=>[...l.filter(n=>!G.rg[n]),...l.filter(n=>G.rg[n])];
/* 從 PL 重新整理：哪一區有哪幾季。維基百科帶來新的季時再跑一次 */
function build(){for(const k in R)delete R[k];const S=f=>Object.keys(PL).map(Number).filter(f).sort((a,b)=>b-a);
 for(const k in RN){const l=S(n=>PL[n][1].includes(k));if(l.length)R[k]=[RN[k],own(l)]}
 const x=S(n=>G.rg[n]||!PL[n][1].length);if(x.length)R.xe=["跨國系列",x];
 ks=Object.keys(R).filter(k=>RN[k]);SS=S(()=>1);unit();LS=Object.keys(R).sort((a,b)=>(a==="xe")-(b==="xe")||R[b][1].length-R[a][1].length);
 $("g").innerHTML=Object.keys(RN).map(k=>`<path data-k="${k}" ${R[k]?`data-r="${k}" class="n${lvl(k)}"`:""} d="${G.d[k]}"/>`).join("")+Object.keys(G.rg).map(k=>`<path class="rg" data-g="${k}" d="${G.rg[k]}"/>`).join("");
 $("lb").innerHTML=Object.keys(RL).map(k=>`<button data-g="${k}" class="rl">S${k}</button>`).join("")}
const I=d=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`,back=I("M15 5l-7 7 7 7"),x=I("M7 7l10 10M17 7L7 17"),chev=`<svg viewBox="0 0 8 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1.5 1.5L7 7l-5.500 5.500"/></svg>`;
/* sel：{n:名稱, s:季, k:地區} */
let hm=true,sel=null,op=false,v={k:1,x:0,y:0},raf=0;
/* 電腦上右邊浮著清單，地圖以左邊空出來的地方為準 */
const W=()=>map.clientWidth-(mob()||nar()&&!sel?0:324),H=()=>map.clientHeight,BX=[92,14,946,436],/* 左右多留一點，最邊邊的海報才不會被切到或被清單蓋住 */
PD=()=>mob()?[6,14]:[12,48],k0=()=>Math.min((W()-PD()[0]-PD()[1])/(BX[2]-BX[0]),H()/(BX[3]-BX[1])),KM=9;
const clamp=o=>{const k=Math.max(k0(),Math.min(k0()*KM,o.k)),f=(t,a,b,L)=>(b-a)*k<=L?(L-(a+b)*k)/2:Math.min(-a*k,Math.max(L-b*k,t));return{k,x:f(o.x,BX[0]-PD()[0]/k,BX[2]+PD()[1]/k,W()),y:f(o.y,BX[1],BX[3],H())}};
const home=()=>clamp({k:0,x:0,y:0});
/* 經緯度換成地圖座標，算法和 geo.js 一樣 */
const geoXY=(lo,la)=>{let l=lo-11;if(l<-180)l+=360;l*=Math.PI/180;const p=la*Math.PI/180,a=p*p,b=a*a;return[500+176*l*(.8707-.131979*a+b*(-.013791+b*(.003971*a-.001529*b))),262-176*p*(1.007226+a*(.015085+b*(-.044475+.028874*a-.005916*b)))]};
/* 海報放在哪：[經度, 緯度, 寬度, 放不下時往哪邊拉, 一半寬]。國家在畫面上放得下時，海報並排在正中心；放不下就移到旁邊，用線連到國家中間 */
const SM={歐洲跨國:[4.7,49.8,0,-74,76,4],英歐跨國:[2.9,52.8,999,0,0],環遊世界:[-122,-4,999,0,0],美國:[-98,38.3,130,0,70],美加跨國:[-103,60.5,64,0,-24,0],加拿大:[-106,57,190,0,-60],澳洲:[134,-25,105,0,70],韓國:[127.8,36.3,14,-62,-4],台灣:[121,23.7,9,44,52],日本:[138,36.4,45,66,-22],瑞士:[8.2,46.8,12,68,-30],英國:[-1.8,53,0,-64,-26,8],義大利:[12.6,42.8,38,54,62],紐西蘭:[172.5,-42,38,26,-68],新加坡:[103.8,1.35,3,-50,50],香港:[114.2,22.3,3,40,56],荷蘭:[5.5,52.2,8,-60,-46],比利時:[4.6,50.6,7,-66,10],奧地利:[14,47.6,14,66,-30],捷克:[15.4,49.8,14,66,-30],丹麥:[9.4,56,10,-56,-40],葡萄牙:[-8,39.6,15,-60,14],愛爾蘭:[-8,53.2,12,-62,-10],冰島:[-18.6,65,20,-60,-10],法國:[2.5,46.6,28,-64,20],德國:[10.4,51,24,64,-30],西班牙:[-3.6,40.2,28,-64,20],瑞典:[15,61,20,62,0],挪威:[9,61,14,-62,-20],芬蘭:[26,64,22,62,0],波蘭:[19.3,52,24,64,-20],墨西哥:[-102,24,50,-50,60],巴西:[-52,-10,105,0,70],阿根廷:[-65,-35,32,62,0],印度:[79,22,60,0,70],泰國:[101,15.5,18,-62,10],越南:[107,16,12,62,10],印尼:[118,-2,110,0,64],馬來西亞:[102,4,14,-60,30],菲律賓:[122,12,20,62,0],南非:[24,-29,40,0,66],埃及:[30,26.5,30,0,-60],摩洛哥:[-6.5,32,20,-62,0],土耳其:[35,39,40,0,-60],中國:[103,35.5,120,0,70],希臘:[22.5,39.2,20,40,62],斯里蘭卡:[80.7,7.8,11,50,46]};
G.bb.us[0]-=16;G.bb.us[1]-=16;G.bb.nea[2]+=6;G.bb.nea[3]+=14;const cl=x=>Math.max(0,Math.min(1,x));
/* 同一個地方的幾季是一組。Arctic 從阿拉斯加出發，留在起點；S13 從倫敦出發去歐洲，放在英國和歐洲之間 */
/* 縮小時和放大時放在不同地方的：放大後的 [經度, 緯度]。美加那季縮小時在加拿大，放大後在兩國邊界 */
const SM2={美加跨國:[-100,49]};RL[18]=geoXY(...SM2.美加跨國);
let UN=[];const unit=()=>{const u=new Map();for(const n of[...SS].sort((a,b)=>a-b)){const k=n===8?"8":PL[n][0];if(!u.has(k))u.set(k,{s:[],k});u.get(k).s.push(n)}
 UN=[...u.values()].map(o=>{const m=SM[o.k];return{...o,m:m||[0,0,999,0,0],c:m?geoXY(m[0],m[1]):G.pt[o.s[0]],c2:SM2[o.k]&&geoXY(...SM2[o.k])}})};
/* 每一組先試著並排，太擠就疊成一張加上數字，還是擠就和隔壁合在一起。單位是畫面上的像素 */
function groups(k){const p=mob(),w=p?36:46,h=p?54:69,st=w+(p?4:6),gx=p?6:8,gy=p?4:6,z=k>k0()*1.8,mv=cl((k/k0()-1.3)/.5);
 const put=(u,row)=>{const m=p&&row&&u.m[3]?[...u.m.slice(0,3),0,64]:u.m/* 手機左右不夠寬，排成一排的放下面 */,rw=row?(u.s.length-1)*st:0,f=cl((rw+w+44-m[2]*k)/20)*cl((k-.6)/.15),q=p?.78:1,hw=(m[5]??m[2]*.3)*k+w/2+14,hh=m[5]===0?0:(m[5]??m[2]*.2)*k+h/2+14,X=Math.abs(m[3])>=Math.abs(m[4]),C=u.c2?u.c.map((a,i)=>a+(u.c2[i]-a)*mv):u.c,e=u.c2?f*(1-mv):f;
  const o=[e*(X?Math.sign(m[3])*(Math.max(Math.abs(m[3])*q,hw)+rw/2):m[3]*q),e*(X?m[4]*q:Math.sign(m[4])*Math.max(Math.abs(m[4])*q,hh))];return{u,s:u.s,row,rw,f:u.c2?0:f,a:C,o,x:C[0]*k+o[0],y:C[1]*k+o[1]}};
 const g=UN.map(u=>put(u,u.s.length>1&&(z||u.m[2]*k>=(u.s.length-1)*st+w+44)));
 for(;;){let q=null,d=1e9;for(let i=0;i<g.length;i++)for(let j=i+1;j<g.length;j++){const a=g[i],b=g[j],x=Math.abs(a.x-b.x)-(a.rw+b.rw)/2,y=Math.abs(a.y-b.y);if(x<w+gx&&y<h+gy){const t=Math.hypot(Math.max(0,x),y);if(t<d){d=t;q=[i,j]}}}if(!q)break;
  const[i,j]=q,a=g[i],b=g[j];if(a.row||b.row){const t=a.rw>=b.rw?i:j;g[t]=put(g[t].u,false);continue}
  const n=a.s.length,m=b.s.length,M=(p,q)=>(p*n+q*m)/(n+m);g[i]={s:[...a.s,...b.s],row:false,rw:0,f:0,a:a.a.map((t,i)=>M(t,b.a[i])),o:a.o.map((t,i)=>M(t,b.o[i])),x:M(a.x,b.x),y:M(a.y,b.y)};g.splice(j,1)}
 const o=[];for(const a of g){if(a.row)[...a.s].reverse().forEach((s,i)=>o.push({a:a.a,o:[a.o[0]-a.rw/2+i*st,a.o[1]],x:(a.x-a.rw/2+i*st)/k,y:a.y/k,s:[s]}));else o.push({a:a.a,o:a.o,x:a.x/k,y:a.y/k,s:[...a.s].sort((p,q)=>q-p)})}
 o.ld=g.filter(a=>a.f>=.05).map(a=>({k:a.u.k,s:a.s,c:a.u.c,a:a.a,o:a.o,f:a.f}));return o}
const top1=s=>s.find(n=>cov(n)&&!un(n))||s.find(n=>cov(n))||s[0];
/* 每一季的海報從頭到尾是同一個元素，不會重新建立，圖片就不用重新解碼，縮放時才不會閃。
   位置 = 地圖上的點 a × 縮放 + 螢幕上的位移 o；換排法時從當下的位置滑過去（r 是還差多少），疊起來的滑到最上面那張後面再藏起來 */
let PINS=new Map(),LD=new Map(),tk=0,lt0=0;
const MS=380,ez=u=>1-Math.pow(1-cl(u),3);
/* FK：飛過去的途中用終點的排法，只在出發時分開一次。LK：用手縮放時，縮放差不到一成五就沿用同一個排法，停下來才重新排，不會在分開和疊起來之間跳來跳去 */
let FK=null,LK=0,GZ=0,rq=0;
const hold=()=>{clearTimeout(GZ);GZ=setTimeout(()=>{GZ=0;draw()},140)},req=()=>{rq||=requestAnimationFrame(()=>{rq=0;draw()})};
const tick=()=>{tk||=requestAnimationFrame(()=>{tk=0;raf?tick():draw(true)})};
function pinOf(n){let e=PINS.get(n);if(e)return e;const b=document.createElement("button");b.innerHTML=`<span>${cov(n)?`<img src="${esc(cov(n))}" alt="" draggable="false" decoding="sync">`:`<span class="no">S${n}</span>`}<em></em></span>`;$("pins").append(b);PINS.set(n,e={b,r:[0,0],t:-1e9,h:-1e9});return e}
function place(gs){const now=performance.now(),still=calm();let go=false;
 for(const g of gs){const t=top1(g.s),key=g.s.join();for(const n of g.s){const e=pinOf(n),lead=n===t,x=g.a[0]*v.k+v.x+g.o[0],y=g.a[1]*v.k+v.y+g.o[1];
  if(e.a&&!still){const dx=e.a[0]*v.k+v.x+e.o[0]-x,dy=e.a[1]*v.k+v.y+e.o[1]-y;if(Math.hypot(dx,dy)>1){const q=1-ez((now-e.t)/MS);e.r=[dx+e.r[0]*q,dy+e.r[1]*q];e.t=now}}
  if(e.lead!==lead){e.h=e.a&&!still?now:-1e9;e.lead=lead}
  if(e.key!==key||e.top!==lead){e.key=key;e.top=lead;const m=g.s.length>1,l=lead?g.s:[n];if(lead)e.b.dataset.s=key;else delete e.b.dataset.s;e.b.lastChild.lastChild.textContent=lead&&m?g.s.length:"";e.b.setAttribute("aria-label",`${name(l)}，${l.length} 季`);e.b.title=name(l);if(lead&&m)e.z=true}
  Object.assign(e,{a:g.a,o:g.o});const q=still?0:1-ez((now-e.t)/MS),mv=q>0,gone=!lead&&now-e.h>=MS&&!mv;if(mv||!lead&&!gone)go=true;if(!mv&&(!lead||g.s.length<2))e.z=false;e.p=[x+e.r[0]*q,y+e.r[1]*q];
  e.b.style.transform=`translate(${e.p[0]}px,${e.p[1]}px)`;const c="pn"+(lead?" pin":" bye")+(gone?" gone":"")+(e.z&&lead?" tp":"")+((lead?g.s.every(un):un(n))?" un":"")+(lead&&sel&&!sel.k&&sel.s.join()===key?" on":"");if(e.c!==c)e.b.className=e.c=c}}
 /* 連到國家中間的線：終點跟著海報走，出現和消失都是淡入淡出 */
 const dt=Math.min(50,now-lt0),L=new Map(gs.ld.map(g=>[g.k,g]));lt0=now;for(const k of L.keys())if(!LD.has(k)){const g=document.createElementNS("http://www.w3.org/2000/svg","g");g.innerHTML='<line/><circle r="3.6"/>';$("ld").append(g);LD.set(k,{g,p:0})}
 for(const[k,l]of LD){const w=L.get(k),f=w?w.f:0;if(w)l.w=w;l.p+=(f-l.p)*(still?1:1-Math.exp(-dt/70));if(Math.abs(f-l.p)<.02)l.p=f;else go=true;if(!w&&!l.p){l.g.remove();LD.delete(k);continue}
  const c=l.w.c,P=l.w.s.map(n=>PINS.get(n).p),A=(e,o)=>{for(const i in o)e.setAttribute(i,o[i])},X=c[0]*v.k+v.x,Y=c[1]*v.k+v.y,m=i=>P.reduce((t,q)=>t+q[i],0)/P.length;l.g.setAttribute("opacity",l.p);A(l.g.firstChild,{x1:X,y1:Y,x2:m(0),y2:m(1)});A(l.g.lastChild,{cx:X,cy:Y})}
 if(go)tick()}
/* lite 是途中的畫面，只移動位置 */
function draw(lite){$("g").setAttribute("transform",`translate(${v.x} ${v.y}) scale(${v.k})`);LK=FK||(GZ&&LK&&Math.abs(Math.log(v.k/LK))<.15?LK:v.k);place(groups(LK));
 const xe=sel&&sel.k==="xe";if(lite&&!xe)return;const on=sel&&!xe?sel.k?[sel.k]:ks.filter(k=>sel.p.some(n=>PL[n][1].includes(k)&&!(G.rg[n]&&sel.p.length>1&&k!==PL[n][1][0]))):[];
 for(const p of $("g").querySelectorAll("[data-r]"))p.classList.toggle("on",on.includes(p.dataset.r));$("card").classList.toggle("xe",!!xe);$("pins").inert=!!xe;
 for(const p of[...r1.querySelectorAll("[data-g]"),...r2.querySelectorAll("[data-g]")]){const l=!!sel&&+p.dataset.g===sel.f;p.classList.toggle("off",!!sel&&!l);if(p.matches(".rg"))p.classList.toggle("hid",!!xe&&!sel.s.includes(+p.dataset.g));if(p.matches(".it")){p.classList.toggle("lit",l);p.setAttribute("aria-pressed",String(l))}}
 for(const e of $("lb").children){const c=RL[e.dataset.g];e.style.transform=`translate(${c[0]*v.k+v.x}px,${c[1]*v.k+v.y}px) translate(-50%,-50%)`;const X=c[0]*v.k,Y=c[1]*v.k;e._p=[X,Y]}
 /* 季數標籤：亮的優先，會疊在一起的先不顯示 */
 const lp=[];for(const e of[...$("lb").children].sort((a,b)=>(+b.dataset.g===sel?.f)-(+a.dataset.g===sel?.f))){const h=!!xe&&!sel.s.includes(+e.dataset.g)||lp.some(q=>Math.abs(q[0]-e._p[0])<42&&Math.abs(q[1]-e._p[1])<26);if(!h)lp.push(e._p);e.classList.toggle("hid",h);e.inert=!xe||h}
 const z=v.k>k0()*1.02;hm=!z;$("card").classList.toggle("sel",on.length>0||!!xe);$("card").classList.toggle("zoom",z);map.classList.toggle("in",z);$("back").inert=!z;}
const name=s=>{const n=[...new Set(s.flatMap(q=>PL[q][0].split("、")))];return n.length<3?n.join("、"):`${n.slice(0,2).join("、")}等 ${n.length} 地`};
/* 跨國各季到過的國家，和 geo.js 的 V 一樣。維基百科帶來的新季不在這裡，改看國家中間點在不在那一季的範圍裡 */
const VS={2:"美國、墨西哥、荷蘭、義大利、澳洲、斐濟、新加坡",3:"法國、比利時、德國",7:"法國、德國、荷蘭、盧森堡",11:"義大利、斯洛維尼亞、瑞士",13:"英國、法國、比利時、荷蘭、瑞士、德國、奧地利、匈牙利、捷克、斯洛伐克、列支敦斯登、義大利、摩納哥、丹麥、瑞典、芬蘭、挪威",15:"法國、瑞士、德國",18:"美國、加拿大"};
const been=(n,c)=>{if(!G.rg[n])return false;if(VS[n])return VS[n].split("、").includes(c);const m=SM[c],e=m&&$("g").querySelector(`.rg[data-g="${n}"]`);return!!e&&e.isPointInFill(new DOMPoint(...geoXY(m[0],m[1])))};
/* 點海報時列出同一個地方的每一季，不只點到的那張，跨國時到過的也算。整區就是一個國家的（美國、英國），和從清單點進去一樣 */
const same=s=>{const P=n=>PL[n][0].split("、"),q=[...new Set(s.flatMap(P))],k=q.length===1&&Object.keys(R).find(k=>RN[k]===q[0]);return own(SS.filter(n=>q.some(c=>P(n).includes(c)||been(n,c))||k&&R[k][1].includes(n)))};
const stop=()=>{cancelAnimationFrame(raf);raf=0;FK=null},set=o=>{stop();if(Math.abs(o.k/v.k-1)>1e-6)hold();v=clamp(o);req()};
/* 縮放時中心點沿直線移動，縮放比例用指數變化，看起來才平順 */
function fly(o,ms=480){o=clamp(o);stop();if(calm()){v=o;return draw()}const a=v,cx=W()/2,cy=H()/2,p=(o,k)=>[(cx-o.x)/k,(cy-o.y)/k],A=p(a,a.k),B=p(o,o.k),t0=performance.now(),r=o.k/a.k;FK=o.k;draw();
 const f=t=>{const u=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-u,3),k=a.k*Math.pow(r,e),m=Math.abs(r-1)<.001?e:(1/a.k-1/k)/(1/a.k-1/o.k),X=A[0]+(B[0]-A[0])*m,Y=A[1]+(B[1]-A[1])*m;v=u<1?{k,x:cx-X*k,y:cy-Y*k}:o;if(u===1)FK=null;draw(u<1);raf=u<1?requestAnimationFrame(f):0};raf=requestAnimationFrame(f)}
const at=(o,X,Y,r)=>{const k=Math.max(k0(),Math.min(k0()*KM,o.k*r)),q=k/o.k;return{k,x:X-(X-o.x)*q,y:Y-(Y-o.y)*q}};
const fit=([a,b,c,d])=>{const k=Math.min(k0()*KM,W()*(mob()?.72:.8)/(c-a),H()*.8/(d-b));return{k,x:W()/2-(a+c)/2*k,y:H()/2-(b+d)/2*k}};
const list=()=>LS.map(k=>`<button class="row" data-r="${k}"><i class="${RN[k]?"i"+lvl(k):k==="xe"?"ix":"i0"}"></i>${R[k][0]}<em>${R[k][1].length}</em>${chev}</button>`).join("");
const panel=()=>`<div class="ph"><button data-x aria-label="${nar()?"關閉":"返回"}">${nar()?x:back}</button><div><b>${esc(sel.n)}</b><small>${sel.s.length} 季</small></div></div><div class="bd">`+sel.s.map(s=>{const g=sel.k==="xe"&&G.rg[s];return`<button class="it${un(s)?" un":""}" data-s="${s}"${g?` data-g="${s}"`:""}>${cov(s)?`<img src="${esc(cov(s))}" alt="" decoding="sync">`:`<span class="no">S${s}</span>`}<span><b>S${s}</b><small>${esc(sub(s))}${sel.k==="xe"?"":"<br>"+esc(PL[s][0])}</small></span>${g?`<span class="go" data-o title="打開作品頁">${chev}</span>`:chev}</button>`}).join("")+"</div>";
/* 收起來的清單：op 是有沒有展開 */
function menu(o){op=o;const m=nar()&&(mob()||!sel),c=$("side").classList;c.toggle("mn",m);c.toggle("op",m&&op);$("side").inert=m&&!op;$("mb").classList.toggle("on",m&&!sel);$("mb").inert=!(m&&!sel);$("mn").setAttribute("aria-expanded",String(m&&op));KD=!nar()||mob()?"":sel?"panel":op?"menu":"btn"}
let KD="",MG=null;
/* 關掉選取。窄畫面的地圖會變寬，原本在最小的就跟著放滿 */
const world=()=>{sel=null;op=false;show();fly(home())};
const drop=()=>{const h=hm;sel=null;show();if(nar()&&!mob())fly(h||v.k<k0()?home():v)};
/* 中等寬度：視窗關掉時縮成「地區」按鈕，打開時從按鈕長出來。用一個替身從舊的大小變到新的大小，裡面的內容交換淡入淡出；做到一半又按就從當下的大小接著變 */
function morph(a){if(MG){MG.e.remove();MG.a.onfinish=null}const card=$("card"),C=card.getBoundingClientRect(),t=KD==="btn"?$("mb"):$("side"),z=t.getBoundingClientRect(),e=document.createElement("div");e.className="mg gl";e.setAttribute("aria-hidden","true");e.inert=true;
 const box=(k,h,q,y)=>{const i=document.createElement("div");i.className="mi "+(k==="btn"?"mb":"p");i.style.cssText=`width:${q.width}px;height:${q.height}px;${k==="btn"?"opacity:1;transition:none":""}`;i.innerHTML=h.replace(/ (?:data-\w+|id)(?:="[^"]*")?(?=[ >])/g,"");e.append(i);const b=i.querySelector(".bd");if(b)b.scrollTop=y;return i};
 const A=box(a.k,a.h,a.k==="panel"&&MG?MG.z:a.r,a.y),B=box(KD,t.innerHTML,z,0),f=(q,r)=>({top:q.top-C.top+"px",right:C.right-q.right+"px",width:q.width+"px",height:q.height+"px",borderRadius:r}),R=k=>k==="btn"?"22px":"18px";
 card.classList.add("mo");card.classList.toggle("mq",a.k==="btn"||KD==="btn");card.append(e);A.animate([{opacity:1},{opacity:0}],{duration:150,fill:"both"});B.animate([{opacity:0},{opacity:1}],{duration:200,delay:110,fill:"both"});
 const m=e.animate([f(a.r,R(a.k)),f(z,R(KD))],{duration:400,easing:"cubic-bezier(.22,1,.36,1)",fill:"both"});MG={e,a:m,z};
 m.onfinish=()=>{const b=$("mb");b.style.transition="none";card.classList.remove("mo","mq");e.remove();MG=null;b.offsetWidth;b.style.transition=""}}
function show(){const k=KD,S0=$("side"),b0=S0.querySelector(".bd"),w0=k&&{r:(MG?MG.e:k==="btn"?$("mb"):S0).getBoundingClientRect(),h:k==="btn"?$("mb").innerHTML:S0.innerHTML,k,y:b0?b0.scrollTop:0};if(sel||!nar())op=false;menu(op);if(mob()){$("side").innerHTML=list();if(sel){$("sheet").innerHTML=panel();const r=host.getBoundingClientRect(),S=$("sheet").style,w=document.documentElement.clientWidth;S.left=Math.max(8,innerWidth<640?8:r.left)+"px";S.right=Math.max(8,innerWidth<640?8:w-r.right)+"px"}$("sheet").classList.toggle("open",!!sel);$("sheet").inert=!sel}else{$("side").innerHTML=sel?panel():list();$("side").scrollTop=0;$("card").classList.add("fx")}draw();if(k&&KD&&k!==KD&&(k==="panel"||KD==="panel")&&!calm())morph(w0)}
const seen=()=>{if(mob()){const r=map.getBoundingClientRect();if(r.top<60||r.bottom>innerHeight*.52)scrollTo({top:scrollY+r.top-72,behavior:calm()?"auto":"smooth"})}};
/* 跨國的季一次只亮一季，其他只留淡淡的邊界。先亮最近看完的那一季 */
const lit=s=>s.find(n=>!un(n))??s[0];
const pick=(k,go,a)=>{const l=R[k][1],m=k==="xe";sel={n:R[k][0],s:l,k,f:m?lit((a||l).filter(n=>G.rg[n])):null};show();seen();if(go)fly(fit(G.bb[m?"r"+sel.f:k]))};
const focus=n=>{if(!sel||sel.k!=="xe"){sel={n:R.xe[0],s:R.xe[1],k:"xe",f:n};show();seen()}else{sel.f=n;draw()}fly(fit(G.bb["r"+n]))};
/* 點海報：放大到這些季所在的地區。已經放得更大時不縮回去，只移到海報那裡 */
const near=s=>{const b=s.flatMap(n=>G.rg[n]?[G.bb["r"+n]]:PL[n][1].map(k=>G.bb[k])).filter(Boolean);if(!b.length)return fly(home());
 const m=(i,f)=>f(...b.map(q=>q[i])),o=fit([m(0,Math.min),m(1,Math.min),m(2,Math.max),m(3,Math.max)]);if(o.k>=v.k)return fly(o);
 const g=groups(v.k).filter(g=>g.s.some(n=>s.includes(n))),c=["x","y"].map(i=>g.reduce((t,e)=>t+e[i],0)/g.length);fly({k:v.k,x:W()/2-c[0]*v.k,y:H()/2-c[1]*v.k})};
let moved=false;
const tap=e=>{const q=s=>e.target.closest(s);let b;
 if(q("#map")&&moved&&e.detail)return;
 if(b=q(".pin")){const s=b.dataset.s.split(",").map(Number);if(s.every(n=>G.rg[n]))return s.length>1?pick("xe",true,s):focus(s[0]);sel={n:name(s),s:same(s),p:s};show();seen();return near(s)}
 if(b=q(".it")){/* 跨國的季：先在地圖上亮起來，點箭頭或再點一次才打開作品頁 */if(b.dataset.g&&!q("[data-o]")&&+b.dataset.g!==sel.f)return focus(+b.dataset.g);const i=IT.get(+b.dataset.s);e.stopPropagation();return i?openPeek(i.id):moOpen(JL)}
 if(b=q("[data-g]"))return focus(+b.dataset.g);
 if(b=q("[data-r]"))return pick(b.dataset.r,true);
 if(q("#back"))return world();
 if(q("#mn")){const o=!op;if(sel)drop();return menu(o)}
 if(op&&q("#map"))return menu(false);if(q("[data-x]"))return drop();/* 點海或沒去過的地方：關掉視窗，縮回整張地圖 */if(q("#map")&&(sel||!hm))world()};
r1.addEventListener("click",tap);r2.addEventListener("click",tap);
document.addEventListener("click",e=>{if(sel&&mob()&&host.isConnected&&e.target!==host&&e.target!==low&&!document.querySelector("#peek.open,.modal.open,#pvm.open")&&!e.target.closest("#peek,.modal,#pvm"))drop()});
document.addEventListener("pointerdown",e=>{if(op&&e.target!==host)menu(false)});
addEventListener("keydown",e=>{if(e.key!=="Escape"||!host.isConnected||POPS.length||document.querySelector("#peek.open,.modal.open,#pvm.open"))return;if(op){e.stopPropagation();e.preventDefault();menu(false);$("mn").focus()}else if(sel){e.stopPropagation();e.preventDefault();drop()}else if(v.k>k0()*1.02&&document.activeElement===host){e.stopPropagation();fly(home())}},true);
/* 拖曳、兩指縮放、觸控板縮放、連點兩下放大 */
const pt=new Map();let g0=null,vel=[0,0,0];const loc=e=>{const r=map.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},mid=()=>{const a=[...pt.values()];return a.length>1?[(a[0][0]+a[1][0])/2,(a[0][1]+a[1][1])/2,Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1])]:[...a[0],0]};
const base=()=>{g0=pt.size?{v:{...v},m:mid()}:null};
map.addEventListener("pointerdown",e=>{if(e.button||e.target.closest(".ct"))return;if(!pt.size){moved=false;stop()}pt.set(e.pointerId,loc(e));vel=[0,0,0];base()});
addEventListener("pointermove",e=>{if(!pt.has(e.pointerId))return;const o=pt.get(e.pointerId),n=loc(e);pt.set(e.pointerId,n);const m=mid(),d=Math.hypot(m[0]-g0.m[0],m[1]-g0.m[1]);if(!moved&&(d>5||pt.size>1)){moved=true;map.classList.add("drag")}if(!moved)return;
 const z=g0.m[2]&&m[2]?at(g0.v,g0.m[0],g0.m[1],m[2]/g0.m[2]):g0.v;v=clamp({k:z.k,x:z.x+m[0]-g0.m[0],y:z.y+m[1]-g0.m[1]});vel=[n[0]-o[0],n[1]-o[1],e.timeStamp];if(pt.size>1)hold();req()});
const up=e=>{if(!pt.delete(e.pointerId))return;if(pt.size)return base();map.classList.remove("drag");if(moved&&e.type==="pointerup"&&e.timeStamp-vel[2]<60&&!calm()){let[a,b]=vel;const f=()=>{a*=.93;b*=.93;v=clamp({k:v.k,x:v.x+a,y:v.y+b});draw();raf=Math.hypot(a,b)>.4?requestAnimationFrame(f):0};f()}};
addEventListener("pointerup",up);addEventListener("pointercancel",up);
map.addEventListener("wheel",e=>{const z=v.k>k0()*1.02;if(e.ctrlKey){e.preventDefault();set(at(v,...loc(e),Math.exp(-e.deltaY*.01)))}else if(z&&Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();set({...v,x:v.x-e.deltaX})}},{passive:false});
let gs;map.addEventListener("gesturestart",e=>{e.preventDefault();if(pt.size)return;gs={v:{...v},p:loc(e)}});map.addEventListener("gesturechange",e=>{e.preventDefault();if(gs&&!pt.size)set(at(gs.v,...gs.p,e.scale))});map.addEventListener("gestureend",e=>{e.preventDefault();gs=null});
/* 清單捲動後，標題列下面多一條細線 */
for(const r of[r1,r2])r.addEventListener("scroll",e=>{const b=e.target;if(b.classList&&b.classList.contains("bd"))b.previousElementSibling.classList.toggle("ln",b.scrollTop>1)},true);
/* 手機的清單可以往下拖來關閉 */
{const S=$("sheet");let y0=null,t0=0;S.addEventListener("pointerdown",e=>{if(!e.target.closest(".ph")||e.target.closest("button"))return;y0=e.clientY;t0=e.timeStamp;S.setPointerCapture(e.pointerId);S.classList.add("drag")});
 S.addEventListener("pointermove",e=>{if(y0!=null)S.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`});
 const end=e=>{if(y0==null)return;const d=e.clientY-y0,q=d/Math.max(1,e.timeStamp-t0);y0=null;S.classList.remove("drag");S.style.transform="";if(e.type==="pointerup"&&(d>90||d>24&&q>.5))drop()};S.addEventListener("pointerup",end);S.addEventListener("pointercancel",end)}
let ww=0;new ResizeObserver(()=>{if(!host.isConnected||!map.clientWidth)return;stop();const w=host.clientWidth,z=!ww||hm;if(w!==ww){ww=w;v=z?home():clamp(v);show()}else{v=z?home():clamp(v);draw()}}).observe(map);
build();
/* ---------- 維基百科：新的一季自動加進地圖 ----------
   只讀季名、地點、首播日和起點那句，不讀勝者那一欄。一天最多讀一次，結果留在瀏覽器裡；離線或讀不到時用內建的和上次的。 */
const WK={u:"https://en.wikipedia.org/w/api.php",page:"Jet Lag: The Game",key:"jl-wiki"};
const wkGet=async q=>{const r=await fetch(WK.u+"?"+new URLSearchParams({action:"query",format:"json",formatversion:"2",origin:"*",redirects:"1",...q}));if(!r.ok)throw r.status;return(await r.json()).query};
const wkTx=t=>t.replace(/<!--.*?-->/gs,"").replace(/<ref[^>]*\/>|<ref.*?<\/ref>/gs,"").replace(/\{\{(?:[^{}]|\{\{[^{}]*\}\})*\}\}/g,"").replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g,"$1").replace(/''+|<[^>]+>/g,"").replace(/&amp;/g,"&").trim();
const areaOf=([x,y])=>{const P=[...$("g").querySelectorAll("[data-k]")],h=P.find(p=>p.isPointInFill(new DOMPoint(x,y)));if(h)return h.dataset.k;let q=null,d=12;for(const k in RN){const n=G.d[k].match(/-?[\d.]+/g);for(let i=0;i+1<n.length;i+=2){const t=Math.hypot(n[i]-x,n[i+1]-y);if(t<d){d=t;q=k}}}return q};
const ZH=(()=>{const m={"south korea":"韓國","new york city":"美國"};try{const e=new Intl.DisplayNames(["en"],{type:"region"}),z=new Intl.DisplayNames(["zh-TW"],{type:"region"}),A=[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"];for(const a of A)for(const b of A){const c=a+b,n=e.of(c);if(n!==c)m[n.toLowerCase()]??=z.of(c)}}catch(e){}return m})();
const wkCo=async l=>{const o={};for(let i=0;i<l.length;i+=50){const q=await wkGet({titles:l.slice(i,i+50).join("|"),prop:"coordinates",colimit:"max"}),t={};for(const x of[...(q.normalized||[]),...(q.redirects||[])])t[x.from]=x.to;const P=Object.fromEntries(q.pages.map(p=>[p.title,p.coordinates&&[p.coordinates[0].lon,p.coordinates[0].lat]]));for(const n of l.slice(i,i+50)){let k=n;while(t[k]&&t[k]!==k)k=t[k];if(P[k])o[n]=P[k]}}return o};
/* 跨國的新季：到過的國家各畫一塊，同一個顏色 */
const wkRange=ps=>{const h=[];for(const n in G.eu){const e=document.createElementNS("http://www.w3.org/2000/svg","path");e.setAttribute("d",G.eu[n]);$("g").append(e);if(ps.some(p=>e.isPointInFill(new DOMPoint(...p))))h.push([n,e.getBBox()]);e.remove()}if(!h.length)return null;const b=h.map(x=>x[1]),T=h.map(x=>x[1]).sort((a,c)=>a.y-c.y)[0];
 return{d:h.map(x=>G.eu[x[0]]).join(""),b:[Math.min(...b.map(q=>q.x)),Math.min(...b.map(q=>q.y)),Math.max(...b.map(q=>q.x+q.width)),Math.max(...b.map(q=>q.y+q.height))],t:[T.x+T.width/2,T.y+T.height*.3]}};
async function wkRead(known){const pg=(await wkGet({titles:WK.page,prop:"revisions",rvprop:"content|timestamp",rvslots:"main"})).pages[0].revisions[0],t=pg.slots.main.content,out=[],F=(k,n)=>(t.match(new RegExp(`\\|\\s*${k}${n}\\s*=\\s*([^\\n]*)`))||[])[1]||"";
 for(const m of t.matchAll(/\|\s*link(\w+)\s*=\s*#Season ([\d.]+)/g)){const s=+m[2];if(known.has(s))continue;const pl=wkTx(F("infoA",m[1]));if(!pl)continue;
  const sec=(t.split(new RegExp(`id="Season ${m[2].replace(".","\\.")}"`))[1]||"").split(/\n==/)[0].replace(/<ref[^>]*\/>|<ref.*?<\/ref>/gs,""),st=sec.match(/start(?:ing|s|ed|ing point) (?:and ending )?(?:in|at|from) (?:\[\[([^\]|]+)[^\]]*\]\]|((?:[A-Z][\w'’.-]*(?: (?=[A-Z]))?)+))/i);
  out.push({s,n:wkTx(F("auxA",m[1])),pl,st:st&&(st[1]||st[2]).trim(),ln:[...new Set([...sec.replace(/[^.]*\b(?:aim(?:ing|ed)? for|destinations?)\b[^.]*\./gi,"").matchAll(/\[\[([^\]|#]+)/g)].map(x=>x[1]))]})}
 const world=/world/i,names=x=>x.pl.split(/\s*(?:&|,|\band\b)\s*/).filter(Boolean),wide=x=>/europe|schengen/i.test(x.pl),co=out.length?await wkCo([...new Set(out.flatMap(x=>[x.st,...names(x),...(wide(x)?x.ln:[])]).filter(Boolean))]):{};
 for(const x of out){const c=co[x.st]||names(x).map(n=>co[n]).find(Boolean);x.c=c||null;x.zh=wide(x)?"歐洲跨國":world.test(x.pl)?"環遊世界":names(x).map(n=>ZH[n.toLowerCase()]||n).join("、");x.w=world.test(x.pl);x.e=wide(x);
  /* 跨國的季沒有單一地點，用那一節提到的歐洲地點找出到過的國家。只提目的地的句子不算 */
  x.v=wide(x)?x.ln.map(n=>co[n]).filter(p=>p&&p[0]>-12&&p[0]<35&&p[1]>35&&p[1]<71):[];x.a=world.test(x.pl)||wide(x)?[]:names(x).map(n=>co[n]).filter(Boolean);delete x.ln}
 return{at:Date.now(),rev:pg.timestamp,add:out}}
function wkUse(w){let ch=false;for(const x of w.add){if(PL[x.s]||!x.c)continue;ch=true;G.pt[x.s]=geoXY(...x.c);JLN[x.s]??=x.n;
  PL[x.s]=[x.zh,x.w?[]:[...new Set([x.c,...x.a,...x.v].map(p=>areaOf(geoXY(...p))).filter(Boolean))]];
  const h=x.e&&wkRange([x.c,...x.v].map(p=>geoXY(...p)));if(h){G.rg[x.s]=h.d;G.bb["r"+x.s]=h.b;RL[x.s]=h.t}}
 if(ch){build();show()}
 $("wkd").textContent=`，${new Date(w.at).toLocaleDateString("zh-TW")} 讀取`}
const BUILTIN=new Set(Object.keys(PL).map(Number));
let wkOn=false;const wkGo=async()=>{if(wkOn)return;wkOn=true;let c=null;try{c=JSON.parse(localStorage.getItem(WK.key))}catch(e){}if(c&&c.add)wkUse(c);if(c&&Date.now()-c.at<864e5)return;
 try{const w=await wkRead(BUILTIN);try{localStorage.setItem(WK.key,JSON.stringify(w))}catch(e){}wkUse(w)}catch(e){}};
/* 放進頁面：每次畫面重畫後放回原位，縮放和選取都留著；封面或狀態變了才重畫縮圖 */
let sig="";let old=false;const hide=force=>{if((sel||op)&&(force||!host.isConnected)){old=true;sel=null;op=false;$("sheet").classList.remove("open");$("sheet").inert=true}};
return{host,hide,/* 返回時回到原本選的地區 */st:()=>sel&&host.isConnected?{...sel}:null,re(s){if(s&&host.isConnected){sel=s;show()}},close:()=>{if(op&&host.isConnected){menu(false);return true}if(sel&&mob()&&host.isConnected){drop();return true}return false},
 put(p){p.replaceWith(host);if(!low.isConnected)document.body.append(low);IT=new Map(jlIts().map(i=>[jlS(i),i]));const g=SS.map(n=>{const i=IT.get(n);return i?i.id+i.status+(cvOf(i)||"").length+sub(n):""}).join("|");if(g!==sig){sig=g;$("pins").innerHTML="";PINS.clear();$("ld").innerHTML="";LD.clear();if(map.clientWidth&&ww)show()}else if(old&&ww)show();old=false;wkGo()}}})();
/* 封面和地圖的切換 */
serWall=(base=>function(n,m){if(n!==JL)return base(n,m);const on=!!UI.jlm&&!SELM,sg=SELM?"":`<div class="jlsg"><div class="seg" role="group" aria-label="顯示方式">${[[0,"封面"],[1,"地圖"]].map(([k,l])=>`<button class="pill${+on===k?" on":""}" data-jlmv="${k}" aria-pressed="${+on===k}">${l}</button>`).join("")}</div></div>`;
 if(!on){const h=base(n,m),t=jlStats();return sg+(sg&&h.endsWith(t)?`<div class="jlw">${h.slice(0,h.length-t.length)}</div>`+t:h)}for(const i of m)ORD.push(i.id);return sg+'<div id="jlmp"></div>'+jlStats()})(serWall);
render=(base=>function(){const r=base.apply(this,arguments),p=$("#jlmp");if(p)JLM.put(p);else JLM.hide();return r})(render);
ipBack=(base=>function(){if(JLM.close())return;base()})(ipBack);
/* 切換動畫：滑塊用全站共用的動畫（js/52），舊的往一側淡出，新的從另一側滑進來，下面的戰績跟著移到新位置。
   不重畫整頁，封面牆收起來留著下次用；動畫做到一半又切換，就從當下的樣子接著走，所以連按也不會閃 */
let JLW=null;
function jlmGo(map){const sg=$(".jlsg"),y=scrollY,st=$("#jls"),cur=e=>{const c=getComputedStyle(e),o={opacity:+c.opacity,transform:c.transform};for(const a of e.getAnimations())a.cancel();return o};
 const old=map?$(".jlw"):JLM.host;let nw=map?JLM.host:JLW&&JLW.sg===sg?JLW.w:null;UI.jlm=map;uiSave();
 if(!old||!st||!nw){render();scrollTo(0,y);const f=$(`[data-jlmv="${+map}"]`);if(f)f.focus({preventScroll:true});nw=map?JLM.host:$(".jlw");if(nw&&!noMotion())nw.animate([{opacity:0},{opacity:1}],{duration:200});return}
 const t0=st.getBoundingClientRect().top,from=nw.isConnected?cur(nw):null,c0=cur(old),a=old.getBoundingClientRect(),d=map?1:-1,E="cubic-bezier(.22,1,.36,1)";for(const g of document.querySelectorAll(".jlgh"))g.remove();
 for(const b of sg.querySelectorAll("[data-jlmv]")){const on=b.dataset.jlmv===String(+map);b.classList.toggle("on",on);b.setAttribute("aria-pressed",String(on))}
 const w=document.createElement("div");w.className="jlgh";w.inert=true;w.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`;w.append(old);
 if(map){JLW={sg,w:old};const p=document.createElement("div");sg.after(p);JLM.put(p)}else{sg.after(nw);JLM.hide(true)}
 scrollTo(0,y);if(noMotion())return;sg.after(w);
 /* 淡出做完要取消，不然「透明」會留在封面牆或地圖上，下次切回來就整片空白 */
 const out=old.animate([c0,{opacity:0,transform:`translateX(${-24*d}px)`}],{duration:180,easing:"ease-out",fill:"forwards"});out.finished.then(()=>{w.remove();out.cancel()},()=>{});
 nw.animate([from||{opacity:0,transform:`translateX(${32*d}px)`},{opacity:1,transform:"none"}],{duration:320,easing:E});
 for(const x of st.getAnimations())x.cancel();const m=innerHeight,q=Math.max(-m,Math.min(m,t0-st.getBoundingClientRect().top));if(q)st.animate([{transform:`translateY(${q}px)`},{transform:"none"}],{duration:380,easing:E})}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-jlmv]");if(b&&!!UI.jlm!==(b.dataset.jlmv==="1"))jlmGo(b.dataset.jlmv==="1")});
{const s=document.createElement("style");s.textContent=".jlsg{display:flex;justify-content:center;padding:14px 0 0}.jlsg .pill{width:88px;padding:0;justify-content:center}.jlgh{position:fixed;z-index:1;pointer-events:none}.jlgh>*{margin:0!important}.jlmap{position:relative;z-index:1;margin:14px calc(var(--gx) + var(--sr)) 0 calc(var(--gx) + var(--sl))}";document.head.append(s)}
/* ---------- Jet Lag 說明：使用手冊裡的彩蛋 ----------
   手冊最底下有一架淡淡的飛機，點了會往上飛，飛過的地方換成這一頁。說明只寫在這裡，手冊看得到的地方不要再寫一份。
   前半頁是給沒看過的人的節目介紹，目的是讓人想去看；後半頁才是專屬功能的用法。
   節目資料來自維基百科（2026-12 查證）。不能爆雷：不要寫任何一季的勝者。新的一季在 JGG 對應的玩法加上 [季數, 地點]。樣式在 style.css 的「Jet Lag 說明」。要換成別的打開方式時，呼叫 jgOpen() 就好 */
const JGP='<path d="M32 7.5c2 0 3.2 2.3 3.2 5v7.3L48 27.2v4l-12.8-2.6v8l4 3.2v3L32 41l-7.2 1.8v-3l4-3.2v-8L16 31.200v-4l12.8-7.400v-7.300c0-2.700 1.200-5 3.200-5z"/>';
const JGT=[
["系列頁",["完成一個季度並選擇勝者後，會顯示頒獎台和「戰績」。","<b>頒獎台</b>：依勝率排列三位固定班底，勝率相同時名次相同。選擇照片來前往該人物的頁面，或選擇勝率來檢視「戰績」。","<b>戰績</b>：分別顯示個人賽和團隊賽。每一格代表一季，填滿表示獲勝。","<b>每季勝者</b>：顯示最近五季。點一下來展開所有季度，再選擇一季來打開作品。","<b>組合</b>：顯示每個雙人組合的戰績，依獲勝季數排列。","已完成的季度會在封面左下角顯示勝者的照片。將游標移到照片上來檢視名稱。"]],
["拍攝地圖",["若要檢視拍攝地點，請選擇封面上方的「地圖」。","選擇地區或海報來放大，並檢視該地區的作品。選擇海域來返回整張地圖。你也可以開合手指來縮放。","選擇「跨國系列」來檢視一季到訪的所有國家。選擇箭頭來打開作品。"]],
["避免劇透",["只有狀態為「已完成」的季度會顯示勝者，並計入戰績。","尚未完成的季度會以標語代替勝者，標語與該季度的地點或玩法有關。","地圖不會顯示勝者。"]],
["選擇勝者",["部分季度已內建勝者，會在你完成該季度後自動顯示。若為其他季度，請在完成後前往作品頁選擇勝者。","個人賽可選擇一位勝者，團隊賽可選擇兩位。選擇圖示來切換個人賽或團隊賽。","若要更改勝者，請選擇勝者的照片。若要移除勝者，請選擇「清除」。","來賓來自作品的「關聯」。若未列出來賓，請先將來賓加入「關聯」。"]],
["參賽者頁面",["參賽者加入作品的「關聯」後，會有自己的頁面。","檢視參賽者的整體勝率，以及與每位搭檔的勝率。","若要顯示或隱藏戰績，請選擇 ＋ 下方的飛機。預設會顯示玩家的戰績，並隱藏來賓的戰績。"]],
["季數和新季度",["季數和封面會依原名辨識，例如「Jet Lag: The Game 3: Tag: Eur-It」、「S20」或「第 20 季」。你可以自由更改標題。","重複加入的季度只會計算一次。","新季度會依季名自動加上標語，並從維基百科加入地圖。資料每天最多更新一次。"]]];
/* 玩法：[名稱, 說明, [[季數, 地點]…]]，季由新到舊 */
const JGG=[
["躲貓貓","一個人躲在某個車站附近，其他人用問題和火車把他找出來。",[[20,"義大利"],[16,"英國"],[12,"日本"],[9,"瑞士"]]],
["搶地盤","搭車趕到、完成挑戰，那裡就是你的。比誰搶得多。",[[18,"美加"],[17,"台灣"],[13,"申根國家"],[10,"澳洲"],[4,"美國"]]],
["鬼抓人","一個人往自己的終點逃，另外兩個人搭火車追。",[[15,"歐洲"],[11,"歐洲"],[7,"歐洲"],[3,"歐洲"]]],
["長途競速","從一端趕到另一端，路上靠挑戰換車票和時間。",[[19,"日本"],[8,"阿拉斯加到佛羅里達"],[5,"紐西蘭"],[2,"環遊世界"]]],
["桌遊變成真的","貪吃蛇、搶旗子和四子棋，換成在整個國家玩。",[[14,"韓國"],[6,"日本"],[1,"美國"]]]];
const jgw=$("#help .hbox"),jgTop=jgw.querySelector(".ptop"),jgT=$("#hlt"),jgT0=jgT.textContent;
/* 左上的 ✕ 在這一頁變成返回 */const jgB=jgTop.querySelector("[data-dxx]"),jgNav=on=>{const l=on?"返回":"關閉";jgB.innerHTML=ico(on?"back":"close");jgB.setAttribute("aria-label",l);if(jgB.dataset.tip)jgB.dataset.tip=l;else jgB.title=l};
const jgE=document.createElement("button");jgE.className="jge";jgE.setAttribute("aria-label","飛機");jgE.innerHTML=`<svg viewBox="14 5 36 40" aria-hidden="true">${JGP}</svg><i></i>`;jgw.append(jgE);
const jgP=document.createElement("div");jgP.className="jgp";jgP.hidden=true;jgP.innerHTML=`<div class="jgh">${JLSVG.replaceAll("jlhc","jghc")}</div><h2>${JL}</h2><p class="jgl">整個世界都是遊戲場</p>
<div class="jgc"><a class="jgy" href="https://www.youtube.com/c/jetlagthegame" target="_blank" rel="noopener noreferrer">在 YouTube 上觀看</a><button class="jga"></button></div>
<p class="jgk">不需要 TMDB 金鑰也能加入。若要讓每一季顯示各自的海報，請先<button>設定 TMDB 金鑰</button>。</p>
<div class="jgw"></div>
<p class="jgi">小時候的躲貓貓和鬼抓人，被三個好朋友搬到一整個國家裡玩。看 Adam、Ben 和 Sam 追著火車跑，你會比他們還緊張。有些季度會有特殊來賓一起狂奔！</p>
<h3 class="gh">依遊戲類型瀏覽</h3><div class="card jgg">${JGG.map(([h,d,l])=>`<div><h4>${h}</h4><p>${d}</p><ul>${l.map(([n,w])=>`<li><b>S${n}</b> ${w}</li>`).join("")}</ul></div>`).join("")}</div>
<p class="jgn">每一季都是一場獨立的遊戲，不用從第一季看起。一季 3 到 8 集，英文發音。新的一集會先在 <a href="https://nebula.tv/jetlag" target="_blank" rel="noopener noreferrer">Nebula</a> 推出，一週後在 YouTube 免費觀看。</p>
<h3 class="gh">在存檔點中記錄</h3><div class="card"><ul><li>完成一季後，封面會顯示勝者的照片，並自動更新勝率。</li><li>在地圖上檢視每一季的拍攝地點。</li><li>尚未完成的季度不會顯示勝者。</li></ul></div>
<h3 class="gh">進一步瞭解</h3><p class="jgn jgu">將這個系列加入資料庫後，即可使用以下功能。</p><div class="card">${JGT.map(([h,l])=>`<details class="hp"><summary><span>${h}</span></summary><div><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul></div></details>`).join("")}</div>
<div class="jgz"><p>這一頁純屬粉絲的私心推薦，與節目官方沒有合作關係。</p><p>Jet Lag: The Game 的節目資料和拍攝地點整理自<a href="https://en.wikipedia.org/wiki/Jet_Lag:_The_Game" target="_blank" rel="noopener noreferrer">維基百科</a>（<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>），地圖輪廓改自 <a href="https://www.naturalearthdata.com" target="_blank" rel="noopener noreferrer">Natural Earth</a>。</p></div>`;jgw.append(jgP);
/* 資料庫裡已經有這個系列就前往系列頁，沒有就打開 ＋ 找各季 */
const jgHas=()=>D.items.some(jlHas),jgBtn=()=>{jgP.querySelector(".jga").textContent=jgHas()?"前往系列頁":"加入資料庫";jgP.querySelector(".jgu").hidden=jgHas();jgP.querySelector(".jgk").hidden=jgHas()||!!tmKey();/* 照片在封面讀進來之後才有，所以打開時才畫 */const w=jgP.querySelector(".jgw"),h=JLCORE.map(n=>`<span>${jlA(n,"m")}<b>${jlSh(n)}</b></span>`).join("");if(w._h!==h)w.innerHTML=w._h=h};
jgP.querySelector(".jga").onclick=()=>{const y=jgw.scrollTop,s=navSnap(()=>{$("#help").classList.add("open");jgSet(true);jgw.scrollTop=y});$("#help").classList.remove("open");if(jgHas()){PKB=null;if(peekId)closePeek();navGo(JL,s)}else moOpen(JL)};
/* 還沒有這個系列時：找到之後直接打開預覽，加入後前往系列頁。找不到時可以再試一次 */
moPut=(base=>function(w,o){base(w,o);if(o.name!==JL||jgHas())return;const X=QA.ix,i=X.works.findIndex((w,i)=>w.g==="t"&&!X.have[i]&&cvNorm(w.x.f.orig)===cvNorm(JL));if(i>=0){X.sel=new Set([i]);ixAdd()}})(moPut);
pvOpen=(base=>function(){const go=QA&&QA.ctx===JL&&!jgHas(),r=base.apply(this,arguments);if(go&&PV){const e=PV.end;PV.end=()=>{e&&e();if(jgHas()){qaClose();jumpIP(JL)}}}return r})(pvOpen);
ixRes=(base=>function(){base();if(!QA||QA.ctx!==JL||jgHas())return;const X=QA.ix,m=qam.querySelector(".ixr .qam");if(X.busy||!X.works||X.works.length||!m)return;m.innerHTML=`${tx("無法取得這個系列的資料。請檢查網路連線，然後再試一次。")}<br><button class="qabt jgr">再試一次</button>`;m.querySelector(".jgr").onclick=()=>moOpen(JL)})(ixRes);
/* 金鑰視窗疊在手冊上面，關掉後回到這一頁 */
$("#help").after(tmm);jgP.querySelector(".jgk button").onclick=()=>tmOpen();new MutationObserver(()=>{if(!tmm.classList.contains("open")&&!jgP.hidden)jgBtn()}).observe(tmm,{attributes:true,attributeFilter:["class"]});
let jgY=0,jgA=[];
const jgStop=()=>{jgA.forEach(a=>a.cancel());jgA=[];jgw.querySelectorAll(".jgf").forEach(x=>x.remove());jgP.classList.remove("fly");jgP.style.top=jgP.style.height=""};
const jgSet=on=>{jgStop();jgBtn();jgw.classList.toggle("jgon",on);jgP.hidden=!on;jgNav(on);jgT.textContent=on?"It's time to... go go go!":jgT0;jgw.scrollTop=on?0:jgY};
/* 飛機從原本的位置往上飛，後面拖著標誌的三條線，新的一頁跟著飛機露出來 */
function jgOpen(){if(!$("#help").classList.contains("open"))$("#bhelp").click();if(!jgP.hidden)return;jgY=jgw.scrollTop;
 if(noMotion()||!jgP.animate){jgSet(true);jgB.focus({preventScroll:true});return}
 const H=jgw.clientHeight,w=jgw.getBoundingClientRect(),b=jgE.getBoundingClientRect(),y0=b.width&&b.top<w.bottom?b.top-w.top+b.height/2:H,o={duration:900,easing:"cubic-bezier(.5,.05,.4,1)",fill:"both"};
 jgBtn();jgP.hidden=false;jgP.classList.add("fly");jgP.style.top=jgY+"px";jgP.style.height=H+"px";jgNav(true);jgT.textContent="It's time to... go go go!";
 const f=document.createElement("div");f.className="jgf";f.setAttribute("aria-hidden","true");f.style.top=jgY+"px";f.style.height=H+"px";f.innerHTML=`<div><svg viewBox="14 5 36 40">${JGP}</svg><i></i></div>`;jgw.append(f);jgE.classList.add("gone");
 const end=-H*.9-60;const m=f.firstChild.animate([{transform:`translateY(${y0}px)`},{transform:`translateY(${end}px)`}],o);jgA.push(m,
  jgP.animate([{clipPath:`inset(${y0}px 0 0 0)`},{clipPath:`inset(${end}px 0 0 0)`}],o));
 m.onfinish=()=>{jgSet(true);jgE.classList.remove("gone");if($("#help").classList.contains("open"))jgB.focus({preventScroll:true})}}
function jgBack(){if(jgP.hidden)return;jgE.classList.remove("gone");jgSet(false);if(!noMotion())for(const x of jgw.children)if(x!==jgTop&&x!==jgP&&x.animate)x.animate([{opacity:0},{opacity:1}],{duration:180,easing:"ease-out"});jgE.focus({preventScroll:true})}
jgE.onclick=jgOpen;WINS.get($("#help")).back=()=>!jgP.hidden&&(jgBack(),true);
/* Esc、返回鍵和邊緣滑回：先回到手冊。關掉手冊後，下次打開是原本的手冊 */
new MutationObserver(()=>{if(!$("#help").classList.contains("open")&&!jgP.hidden)setTimeout(()=>{if(!$("#help").classList.contains("open")){jgE.classList.remove("gone");jgY=0;jgSet(false)}},350)}).observe($("#help"),{attributes:true,attributeFilter:["class"]});
/* 打開手冊、第一次看到飛機時，它從左邊飛進來再轉成朝上，讓人注意到。每次打開只飛一次 */
let jgSeen=false;const jgIn=()=>{if(jgSeen||noMotion()||!jgP.hidden||!jgE.animate)return;jgSeen=true;const x=-jgw.clientWidth/2-40,o={duration:1100,delay:250,easing:"cubic-bezier(.2,.7,.2,1)",fill:"backwards"};
 jgE.firstChild.animate([{transform:`translateX(${x}px) rotate(90deg)`},{transform:"translateX(0) rotate(90deg)",offset:.75},{transform:"none"}],o);
 jgE.lastChild.animate([{transform:`translateX(${x}px)`,opacity:1},{transform:"translateX(0)",opacity:1,offset:.6},{transform:"translateX(0) scaleX(0)",opacity:0}],o)};
new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)&&$("#help").classList.contains("open"))jgIn()},{threshold:.6}).observe(jgE);
new MutationObserver(()=>{if(!$("#help").classList.contains("open"))jgSeen=false}).observe($("#help"),{attributes:true,attributeFilter:["class"]});
/* ---------- Formula 1: Drive to Survive：每季冠軍、當季車手和個人成績。只有這個系列有 ----------
   第 N 季拍的是 2017+N 年。加入某一季就連結那一年所有出賽過的車手，包括代打。
   車手存在作品的關聯，類型是車手，系列頁的演員列不顯示他們。
   F1D 依年終排名：車手,車隊,積分,勝場。待過兩支車隊的寫成 a/b，主要的那隊在前面。沒有積分的年份只有名單，還沒播出的季不要補上成績 */
const F1S="Formula 1: Drive to Survive",F1U="Formula 1",F1T={mer:["Mercedes","#00A19B"],fer:["Ferrari","#DC0000"],rbr:["Red Bull","#2B4C9B"],mcl:["McLaren","#FF8000"],ren:["Renault","#E6B800"],fi:["Force India","#F596C8"],haa:["Haas","#8E9196"],sau:["Sauber","#52A02E"],kic:["Kick Sauber","#2FB52B"],tr:["Toro Rosso","#3B5FCC"],wil:["Williams","#1868DB"],rp:["Racing Point","#F596C8"],alf:["Alfa Romeo","#A12039"],at:["AlphaTauri","#4E6E8E"],alp:["Alpine","#0093CC"],am:["Aston Martin","#22805F"],rb:["Racing Bulls","#6C7FF0"],aud:["Audi","#8E9196"],cad:["Cadillac","#8E9196"]};
/* 簡寫：姓 → 關聯用的全名 */
const F1N={HAM:"Lewis Hamilton",VET:"Sebastian Vettel",RAI:"Kimi Räikkönen",VER:"Max Verstappen",BOT:"Valtteri Bottas",RIC:"Daniel Ricciardo",HUL:"Nico Hülkenberg",PER:"Sergio Pérez",MAG:"Kevin Magnussen",SAI:"Carlos Sainz Jr.",ALO:"Fernando Alonso",OCO:"Esteban Ocon",LEC:"Charles Leclerc",GRO:"Romain Grosjean",GAS:"Pierre Gasly",VAN:"Stoffel Vandoorne",ERI:"Marcus Ericsson",STR:"Lance Stroll",HAR:"Brendon Hartley",SIR:"Sergey Sirotkin",ALB:"Alex Albon",NOR:"Lando Norris",KVY:"Daniil Kvyat",GIO:"Antonio Giovinazzi",KUB:"Robert Kubica",RUS:"George Russell",LAT:"Nicholas Latifi",AIT:"Jack Aitken",FIT:"Pietro Fittipaldi",TSU:"Yuki Tsunoda",MSC:"Mick Schumacher",MAZ:"Nikita Mazepin",ZHO:"Zhou Guanyu",DEV:"Nyck de Vries",PIA:"Oscar Piastri",LAW:"Liam Lawson",SAR:"Logan Sargeant",BEA:"Ollie Bearman",COL:"Franco Colapinto",DOO:"Jack Doohan",ANT:"Kimi Antonelli",HAD:"Isack Hadjar",BOR:"Gabriel Bortoleto",LIN:"Arvid Lindblad",HIR:"Ryo Hirakawa",CAM:"Rafael Câmara"};
const F1D={
2018:"HAM,mer,408,11;VET,fer,320,5;RAI,fer,251,1;VER,rbr,249,2;BOT,mer,247,0;RIC,rbr,170,2;HUL,ren,69,0;PER,fi,62,0;MAG,haa,56,0;SAI,ren,53,0;ALO,mcl,50,0;OCO,fi,49,0;LEC,sau,39,0;GRO,haa,37,0;GAS,tr,29,0;VAN,mcl,12,0;ERI,sau,9,0;STR,wil,6,0;HAR,tr,4,0;SIR,wil,1,0",
2019:"HAM,mer,413,11;BOT,mer,326,4;VER,rbr,278,3;LEC,fer,264,2;VET,fer,240,1;SAI,mcl,96,0;GAS,rbr/tr,95,0;ALB,tr/rbr,92,0;RIC,ren,54,0;PER,rp,52,0;NOR,mcl,49,0;RAI,alf,43,0;KVY,tr,37,0;HUL,ren,37,0;STR,rp,21,0;MAG,haa,20,0;GIO,alf,14,0;GRO,haa,8,0;KUB,wil,1,0;RUS,wil,0,0",
2020:"HAM,mer,347,11;BOT,mer,223,2;VER,rbr,214,2;PER,rp,125,1;RIC,ren,119,0;SAI,mcl,105,0;ALB,rbr,105,0;LEC,fer,98,0;NOR,mcl,97,0;GAS,at,75,1;STR,rp,75,0;OCO,ren,62,0;VET,fer,33,0;KVY,at,32,0;HUL,rp,10,0;RAI,alf,4,0;GIO,alf,4,0;RUS,wil/mer,3,0;GRO,haa,2,0;MAG,haa,1,0;LAT,wil,0,0;AIT,wil,0,0;FIT,haa,0,0",
2021:"VER,rbr,395.5,10;HAM,mer,387.5,8;BOT,mer,226,1;PER,rbr,190,1;SAI,fer,164.5,0;NOR,mcl,160,0;LEC,fer,159,0;RIC,mcl,115,1;GAS,at,110,0;ALO,alp,81,0;OCO,alp,74,1;VET,am,43,0;STR,am,34,0;TSU,at,32,0;RUS,wil,16,0;RAI,alf,10,0;LAT,wil,7,0;GIO,alf,3,0;MSC,haa,0,0;KUB,alf,0,0;MAZ,haa,0,0",
2022:"VER,rbr,454,15;LEC,fer,308,3;PER,rbr,305,2;RUS,mer,275,1;SAI,fer,246,1;HAM,mer,240,0;NOR,mcl,122,0;OCO,alp,92,0;ALO,alp,81,0;BOT,alf,49,0;RIC,mcl,37,0;VET,am,37,0;MAG,haa,25,0;GAS,at,23,0;STR,am,18,0;MSC,haa,12,0;TSU,at,12,0;ZHO,alf,6,0;ALB,wil,4,0;LAT,wil,2,0;DEV,wil,2,0;HUL,am,0,0",
2023:"VER,rbr,575,19;PER,rbr,285,2;HAM,mer,234,0;ALO,am,206,0;LEC,fer,206,0;NOR,mcl,205,0;SAI,fer,200,1;RUS,mer,175,0;PIA,mcl,97,0;STR,am,74,0;GAS,alp,62,0;OCO,alp,58,0;ALB,wil,27,0;TSU,at,17,0;BOT,alf,10,0;HUL,haa,9,0;RIC,at,6,0;ZHO,alf,6,0;MAG,haa,3,0;LAW,at,2,0;SAR,wil,1,0;DEV,at,0,0",
2024:"VER,rbr,437,9;NOR,mcl,374,4;LEC,fer,356,3;PIA,mcl,292,2;SAI,fer,290,2;RUS,mer,245,2;HAM,mer,223,2;PER,rbr,152,0;ALO,am,70,0;GAS,alp,42,0;HUL,haa,41,0;TSU,rb,30,0;STR,am,24,0;OCO,alp,23,0;MAG,haa,16,0;ALB,wil,12,0;RIC,rb,12,0;BEA,haa/fer,7,0;COL,wil,5,0;ZHO,kic,4,0;LAW,rb,4,0;BOT,kic,0,0;SAR,wil,0,0;DOO,alp,0,0",
2025:"NOR,mcl,423,7;VER,rbr,421,8;PIA,mcl,410,7;RUS,mer,319,2;LEC,fer,242,0;HAM,fer,156,0;ANT,mer,150,0;ALB,wil,73,0;SAI,wil,64,0;ALO,am,56,0;HUL,kic,51,0;HAD,rb,51,0;BEA,haa,41,0;LAW,rb/rbr,38,0;OCO,haa,38,0;STR,am,33,0;TSU,rbr/rb,33,0;GAS,alp,22,0;BOR,kic,19,0;COL,alp,0,0;DOO,alp,0,0",
2026:"ANT,mer;VER,rbr;RUS,mer;NOR,mcl;HAM,fer;LEC,fer;PIA,mcl;HAD,rbr;LAW,rb/rbr;GAS,alp;LIN,rb;COL,alp;BEA,haa;BOR,aud;HUL,aud;SAI,wil;OCO,haa;ALO,am;ALB,wil;TSU,rb;HIR,haa;STR,am;BOT,cad;PER,cad;CAM,haa"};
/* 車隊年終積分，由高到低 */
const F1C={2018:"mer,655;fer,571;rbr,419;ren,122;fi,111;haa,93;mcl,62;sau,48;tr,33;wil,7",2019:"mer,739;fer,504;rbr,417;mcl,145;ren,91;tr,85;rp,73;alf,57;haa,28;wil,1",2020:"mer,573;rbr,319;mcl,202;rp,195;ren,181;fer,131;at,107;alf,8;haa,3;wil,0",2021:"mer,613.5;rbr,585.5;fer,323.5;mcl,275;alp,155;at,142;am,77;wil,23;alf,13;haa,0",2022:"rbr,759;fer,554;mer,515;alp,173;mcl,159;alf,55;am,55;haa,37;at,35;wil,8",2023:"rbr,860;mer,409;fer,406;mcl,302;am,280;alp,120;wil,28;at,25;alf,16;haa,12",2024:"mcl,666;fer,652;rbr,589;mer,468;am,94;alp,65;haa,58;rb,46;wil,17;kic,4",2025:"mcl,833;mer,469;rbr,451;fer,398;wil,137;rb,92;am,89;haa,79;kic,70;alp,22"};
/* 每年的桿位次數，依官方認定：罰退後由遞補的人算，2022 年聖保羅站算 Magnussen */
const F1P={2018:"HAM11 VET5 RIC2 BOT2 RAI1",2019:"LEC7 HAM5 BOT5 VET2 VER2",2020:"HAM10 BOT5 STR1 VER1",2021:"VER10 HAM5 BOT4 LEC2 NOR1",2022:"LEC9 VER7 SAI3 PER1 RUS1 MAG1",2023:"VER12 LEC5 PER2 SAI2 HAM1",2024:"VER8 NOR8 RUS4 LEC3 SAI1",2025:"VER8 NOR7 PIA6 RUS2 LEC1"};
/* 每年上頒獎台的次數，只算正賽前三名，不含衝刺賽 */
const F1O={2018:"HAM17 VET12 RAI12 VER11 BOT8 RIC2 PER1",2019:"HAM17 BOT15 LEC10 VER9 VET9 GAS1 KVY1 SAI1",2020:"HAM14 BOT11 VER11 PER2 LEC2 STR2 ALB2 RIC2 GAS1 SAI1 OCO1 NOR1 VET1",2021:"VER18 HAM17 BOT11 PER5 SAI4 NOR4 OCO1 RIC1 VET1 LEC1 RUS1 GAS1 ALO1",2022:"VER17 LEC11 PER11 SAI9 HAM9 RUS8 NOR1",2023:"VER21 PER9 ALO8 NOR7 HAM6 LEC6 SAI3 PIA2 RUS2 OCO1 GAS1",2024:"VER14 NOR13 LEC13 SAI9 PIA8 HAM5 RUS4 PER4 OCO1 GAS1",2025:"NOR18 PIA16 VER15 RUS9 LEC7 ANT3 SAI2 HUL1 HAD1"};
const f1Po=(y,c,m=F1P)=>+((m[y]||"").match(new RegExp(c+"(\\d+)"))||[0,0])[1];
const f1Y=(y,al=f1Al())=>(F1D[y]||"").split(";").filter(Boolean).map((s,k)=>{const[c,t,p,w]=s.split(",");return{n:f1Nm(F1N[c],al),q:f1Po(y,c),o:f1Po(y,c,F1O),t:t.split("/"),p:p==null?null:+p,w:+w||0,r:k+1}}),f1Tm=y=>(F1C[y]||"").split(";").filter(Boolean).map((s,k)=>{const[t,p]=s.split(",");return{t,p:+p,r:k+1}});
/* 車手可以改名字。成績照英文名對應，所以改名後把原本的英文名記在 meta[名稱].f1，畫面上都換成改過的名字。
   f1Key 從畫面上的名字找英文名，不是車手就是空字串；f1Nm 反過來 */
const f1Key=n=>(ipMeta()[n]||{}).f1||(F1ALL.has(n)||F1X.has(n)?n:""),f1Al=()=>{const o={};for(const[n,m]of Object.entries(ipMeta()))if(m&&m.f1)o[m.f1]=n;return o},f1Nm=(k,al=f1Al())=>al[k]||k;
function f1Tie(n,k){const me=ipMeta();if(n!==k)me[n]={...me[n],f1:k};else if(me[n]){delete me[n].f1;if(!Object.keys(me[n]).length)delete me[n]}}
/* F1 作品裡的車手。同名的其他人不算 */
const f1Drv=n=>!!f1Key(n)&&D.items.some(i=>(i.series||[]).includes(n)&&(f1Is(i)||i.series.includes(F1U)));
/* 匯入檔寫的是英文名：已經改過名字的，換成改過的，才不會變成兩個人 */
function f1Im(raw){const al=f1Al(),h=n=>al[n]&&!P("series").o.some(o=>o[0]===n)?al[n]:n;if(!raw||!Object.keys(al).length)return raw;const r={...raw},L=l=>Array.isArray(l)?l.map(g=>g&&Array.isArray(g.series)?{...g,series:g.series.map(h)}:g):l;
 for(const k of["items","tags","untag","update"])if(r[k])r[k]=L(r[k]);if(r.roles&&typeof r.roles==="object")r.roles=Object.fromEntries(Object.entries(r.roles).map(([n,x])=>[h(n),x]));if(r.addOpts&&Array.isArray(r.addOpts.series))r.addOpts={...r.addOpts,series:r.addOpts.series.map(x=>Array.isArray(x)?[h(x[0]),...x.slice(1)]:x)};return r}
const F1ALL=new Set(Object.values(F1N)),f1Is=i=>(i.series||[]).includes(F1S)||/formula (1|one)\s*:?\s*drive to survive/i.test((i.title||"")+" "+(i.orig||"")),f1No=i=>jlNo(i.title)||jlNo(i.orig)||jlNo(i.note,true)||Math.max(0,+yOf(i.release)-2018)||0,f1Yr=i=>2017+f1No(i),f1Top=y=>F1C[y]?f1Y(y)[0]:null;
/* 系列裡的季，同一季只算一部 */
const f1Its=()=>{const m=new Map();for(const i of D.items)if((i.series||[]).includes(F1S)){const k=f1No(i);if(k&&!m.has(k))m.set(k,i)}return[...m.values()].sort((a,b)=>f1No(a)-f1No(b))};
const f1Lb=y=>`S${y-2017}`,f1Pt=p=>`${p}\u00a0Pts`,f1Tn=t=>F1T[t][0],f1Sn=n=>/^(Juan (Manuel|Pablo)|José Froilán) /.test(n)?n.split(" ").pop():/[\u2E80-\u9FFF\uAC00-\uD7AF]/.test(n)?n.split(/[\s·・‧]+/).pop():n.split(" ").slice(1).join(" ").replace(/ Jr\.$/,"")||n,f1A=(n,c)=>{const u=CV.get("ip:"+n);return`<span class="jla ${c}"${u?"":` data-f1n="${esc(n)}"`} aria-hidden="true"><em>${esc(n.startsWith("Zhou")?"Z":f1Sn(n)[0].toUpperCase())}</em>${u?`<img src="${esc(u)}" alt="">`:""}</span>`};
/* 畫面上還沒有照片的車手都去找，看得到的排前面，其餘照頁面順序 */
function f1Want(el,now){if(!idb||!now&&!CV.size)return;const a=[...el.querySelectorAll("[data-f1n]")],see=x=>{const r=x.getBoundingClientRect();return r.width>0&&r.bottom>0&&r.top<innerHeight},s=a.map(see),l=a.filter((x,k)=>s[k]).concat(a.filter((x,k)=>!s[k]));if(l.length)ipWant([...new Set(l.map(x=>x.dataset.f1n))].reverse(),true)}
const f1Go=n=>P("series").o.some(o=>o[0]===n)&&ipOf(n).length?` data-jlwho="${esc(n)}"`:"";
/* 加入某一季時帶入當季車手。拿掉的人不會再加回來（跟其他關聯一樣，由加入預覽處理） */
ppFind=(base=>async function(e,k){return f1Is(e.d)?f1Y(f1Yr(e.d)).map(d=>({n:d.n,alt:[d.n],r:"drv"})):base(e,k)})(ppFind);
/* 系列頁（包括收錄所有 F1 作品的 Formula 1）的演員列不列車手；最常觀看不算車手 */
scOf=(base=>function(n,m){const l=base(n,m);return n===F1S||n===F1U?l.filter(o=>SCR[o.k][0]!=="drv"):l})(scOf);
const f1Dr=n=>!!f1Key(n)&&ipOf(n).some(f1Is);
/* 封面左下角：當季冠軍 */
acard=(base=>function(it){const h=base(it),w=IPV&&f1Is(it)&&f1Top(f1Yr(it));return w?h.replace(/<\/div>\s*<div class="acn">/,`<span class="jlo" aria-label="${f1Yr(it)} 年冠軍：${esc(w.n)}"><span class="jlof">${f1A(w.n,"c")}</span><span class="jlon"><span>${scNm(w.n).map(tx).join("<br>")}</span></span></span></div><div class="acn">`):h})(acard);
/* 成績只算資料庫裡有的那幾季，不是生涯成績。中間有缺的年份就一年一年列出來 */
const f1Rg=()=>{const a=f1Its().map(f1Yr).filter(y=>F1C[y]),b=a[a.length-1];return a.length<2?String(a[0]||""):b-a[0]===a.length-1?`${a[0]}–${b}`:a.join("、")},f1Nt=()=>`只計入 ${f1Rg()} 年的成績，不是生涯成績。`;
/* 頒獎台：一階是一種冠軍次數，最多的在中間。次數相同的頭像疊在同一階，先拿到的在前；兩位列出名字，三位以上寫第一位和人數 */
function f1Mini(){const m=new Map();for(const i of f1Its()){const w=f1Top(f1Yr(i));if(w)m.set(w.n,(m.get(w.n)||0)+1)}return f1Pod(m,f1Rg())}
function f1Pod(m,rg){if(!m.size)return"";
 const l=[...new Set(m.values())].sort((a,b)=>b-a).slice(0,3).map(c=>[c,[...m].filter(x=>x[1]===c).map(x=>x[0])]),sn=n=>tx(f1Sn(n));
 return`<div class="f1p"><div class="jlx">${[1,0,2].map(k=>{if(!l[k])return"<div></div>";const[c,a]=l[k],q=a.length;return`<div class="jlq r${k+1}"><div class="f1st${q>1?` s${Math.min(q,3)}`:""}">${a.slice(0,q>3?2:3).map(n=>`<button class="jlab"${f1Go(n)} title="${esc(n)}" aria-label="${esc(n)}">${f1A(n,"l")}</button>`).join("")}${q>3?`<button class="jlab" data-f1to aria-label="另外 ${q-2} 位，查看賽季"><span class="jla l"><em>+${q-2}</em></span></button>`:""}</div><span class="jln">${q<3?a.map(sn).join("<br>"):`${sn(a[0])}<br>等 ${q} 位`}</span><button class="jls1" data-f1to aria-label="${esc(`${a.join("、")}，${c} 座冠軍，查看賽季`)}"><b>${c}</b></button></div>`}).join("")}</div><p class="f1cap">World Drivers' Championship<span>${rg}</span></p></div>`}
/* 累計排行：Wins 和 Poles 各前五名，中等寬度時和每季冠軍並排，位置夠就列到第十名；同數同名次。點車手前往個人頁 */
function f1Rank(){const m=new Map();for(const y of f1Its().map(f1Yr).filter(y=>F1C[y]))for(const d of f1Y(y)){const o=m.get(d.n)||{n:d.n,w:0,q:0};o.w+=d.w;o.q+=d.q;m.set(d.n,o)}
 const col=(k,t)=>{const l=[...m.values()].filter(o=>o[k]).sort((a,b)=>b[k]-a[k]||nameCmp(a.n,b.n)).slice(0,10);return l.length?`<div><h3>${t}</h3>${l.map(o=>`<button class="f1x"${f1Go(o.n)} title="${esc(o.n)}" aria-label="${esc(`${o.n}，${o[k]} ${t}`)}">${f1A(o.n,"d")}<span>${tx(f1Sn(o.n))}</span><b>${o[k]}</b></button>`).join("")}</div>`:""};return`<div class="jlc f1rk">${col("w","Wins")}${col("q","Poles")}</div>`}
/* 車隊冠軍：主題色和名稱。現在的車隊用 F1T 的顏色，以前的照當年車身的配色 */
const F1TH={Vanwall:"#2F7D4E",Cooper:"#3C6E47",BRM:"#6B7F4A",Lotus:"#1F8A3B",Brabham:"#B8962E",Matra:"#2A6FDB",Tyrrell:"#3D5FB0",Benetton:"#3BA7E0",Brawn:"#B4C400"},f1Tc=n=>(Object.values(F1T).find(t=>t[0]===n)||[])[1]||F1TH[n]||"transparent",f1Ct=n=>`<span class="f1c"${n?` style="--tc:${f1Tc(n)}"`:""}><b>${n?tx(n):"—"}</b></span>`;
/* 賽季：左邊每季冠軍，點一季，右邊換成那一年的車隊和車手 */
let F1Q=0;
function f1Rost(y){const d=f1Y(y),ts=f1Tm(y),its=f1Its().map(f1Yr),k=its.indexOf(y),nav=(o,ic,l)=>`<button class="f1n" data-f1y="${its[k+o]||""}"${its[k+o]?"":" disabled"} title="${l}" aria-label="${l}">${ico(ic)}</button>`;
 return`<div class="f1h"><div><h3>${f1Lb(y)} <i>${y}</i></h3><span>${d.length} Drivers</span></div>${nav(-1,"prev","上一季")}${nav(1,"next","下一季")}</div>
 <div class="f1g">${ts.map(t=>{const l=d.filter(x=>x.t[0]===t.t);return`<section class="f1t" style="--tc:${F1T[t.t][1]}"><h4><span>${tx(f1Tn(t.t))}</span><small>${f1Pt(t.p)}</small></h4>${l.map(x=>`<button class="f1d"${f1Go(x.n)} title="${esc(x.t.length>1?`也為 ${x.t.slice(1).map(f1Tn).join("、")} 出賽`:x.n)}" aria-label="${esc(`${x.n}，${f1Tn(t.t)}，第 ${x.r} 名，${f1Pt(x.p)}`)}">${f1A(x.n,"d")}<span class="f1dn">${tx(x.n)}</span><b>P${x.r}</b><small>${x.p}</small></button>`).join("")}</section>`}).join("")}</div>`}
function f1Stats(){const its=f1Its().filter(i=>F1C[f1Yr(i)]);if(!its.length)return"";const ys=its.map(f1Yr);if(!ys.includes(F1Q))F1Q=ys[ys.length-1];
 return`<section class="jls f1s" id="f1s"><h2 class="jlh">賽季<small>${f1Rg()}</small></h2><div class="f12"><div class="f1lc"><div class="jlc f1l"><h3>Championship</h3><div class="f1ch" aria-hidden="true"><span>Driver</span><span>Constructor</span></div>${its.slice().reverse().map(i=>{const y=f1Yr(i),w=f1Top(y),c=f1Tm(y)[0],u=cvOf(i);return`<button class="f1r${y===F1Q?" on":""}" data-f1y="${y}" aria-pressed="${y===F1Q}" aria-label="${esc(`${f1Lb(y)}，${y} 年，車手冠軍 ${w.n}，車隊冠軍 ${f1Tn(c.t)}`)}"><span class="f1y"><b>${f1Lb(y)}</b><small>${y}</small></span>${f1A(w.n,"e")}<span class="f1w"><b>${tx(w.n)}</b><small>${tx(`${f1Tn(w.t[0])} · ${w.w}\u00a0${w.w===1?"Win":"Wins"}`)}</small></span>${f1Ct(f1Tn(c.t))}</button>`}).join("")}</div>${f1Rank()}</div><div class="jlc f1o" aria-live="polite">${f1Rost(F1Q)}</div></div><p class="f1src">${tx(f1Nt())}</p></section>`}
/* 個人頁：每一季的車隊、名次和積分 */
function f1Me(n){const its=f1Its(),l=its.map(i=>({y:f1Yr(i),x:f1Y(f1Yr(i)).find(d=>d.n===n)})).filter(o=>o.x&&o.x.p!=null);if(!l.length)return"";const c=l.filter(o=>o.x.r===1).length,w=l.reduce((a,o)=>a+o.x.w,0),q=l.reduce((a,o)=>a+o.x.q,0),o3=l.reduce((a,o)=>a+o.x.o,0),b=Math.min(...l.map(o=>o.x.r));
 return`<div class="jlv f1v"><button class="jlvh" data-jlwho="${F1S}"><span>${F1S}</span>${ico("down")}</button><div class="f1k">${[[c||"P"+b,c?"WDC":"Best WDC"],[w,w===1?"Win":"Wins"],[o3,o3===1?"Podium":"Podiums"],[q,q===1?"Pole":"Poles"],[l.length,l.length===1?"Season":"Seasons"]].map(([v,t])=>`<div><b>${v}</b><small>${t}</small></div>`).join("")}</div><div class="f1m">${l.slice().reverse().map(({y,x})=>`<button data-f1at="${y}" aria-label="${esc(`${y} 年，${x.t.map(f1Tn).join("、")}，第 ${x.r} 名，${f1Pt(x.p)}`)}"><i aria-hidden="true">${x.t.map(t=>`<u style="--tc:${F1T[t][1]}"></u>`).join("")}</i><b>${y}</b><span>${x.t.map(t=>`<span>${tx(f1Tn(t))}</span>`).join("")}</span><em>P${x.r}</em><small>${x.p}</small></button>`).join("")}</div><p class="f1nt">${tx(f1Nt())}</p></div>`}
/* Formula 1 收錄所有 F1 作品。Drive to Survive 收成一張大卡片，點了前往它自己的頁面；選取作品時照常列出每一季 */
function f1Big(){const l=f1Its();if(l.length<2)return"";const u=CV.get("ip:"+F1S)||cvOf(l[l.length-1]),d=l.filter(i=>i.status==="已完成").length,y=l.map(i=>yOf(i.release)).filter(Boolean),w=l.map(i=>({y:f1Yr(i),w:f1Top(f1Yr(i))})).filter(o=>o.w);
 return`<div class="f1u"><button class="jlc f1ub"${f1Go(F1S)} aria-label="${esc(`${F1S}，${l.length} 季，已看完 ${d} 季，前往系列頁`)}"><span class="f1uc">${u?`<img src="${esc(u)}" alt="">`:ico("photo")}</span><span class="f1ut"><span class="f1uh"><b>${F1S.replace(": ",":<br>")}</b>${ico("down")}</span><small>${tx(`紀錄片 · ${y[0]}–${y[y.length-1]} · ${l.length} 季`)}</small><span class="f1up"><i><u style="width:${d/l.length*100}%"></u></i><small>${tx(`已看完 ${d} / ${l.length} 季`)}</small></span></span><span class="f1uw">${w.map(o=>`<span>${f1A(o.w.n,"d")}<b>${tx(f1Sn(o.w.n))}</b><small>${o.y}</small></span>`).join("")}</span></button></div>`}
serWall=(base=>function(n,m){if(n===F1U&&!SELM){const b=f1Big();if(b){const s=new Set(f1Its().map(i=>i.id)),o=m.filter(i=>!s.has(i.id));return b+(o.length?base(n,o):"")}}return base(n,m)+(n===F1S?f1Stats():"")})(serWall);
serShort=(base=>function(it,n){return n===F1U&&(it.series||[]).includes(F1S)?(innerWidth<381?"":"DTS ")+base(it,F1S):base(it,n)})(serShort);
serHero=(base=>function(n,m){const h=base(n,m),v=n===F1S?f1Mini():f1Key(n)?f1Me(n):"";return v?h.replace(/<\/section>$/,()=>v+"</section>").replace('class="shr"','class="shr jlhx"'):h})(serHero);
/* F1 車隊自己的標誌（不是汽車廠牌的），圖在維基百科，看到時才載入；沒有標誌或載入失敗時顯示字首和主題色 */
const F1LG=Object.fromEntries("Mercedes=commons/f/fc/Mercedes-AMG_Petronas_F1_Team_logo_%282026%29.svg;Ferrari=en/d/df/Scuderia_Ferrari_HP_logo_24.svg;Red Bull=en/f/fa/Red_Bull_Racing_Logo_2026.svg;McLaren=commons/2/20/McLaren_Racing_logo.png;Renault=en/1/1d/Renault_F1_Team_logo_2019.svg;Williams=commons/1/12/Atlassian_Williams_F1_Team_logo.svg;Vanwall=en/5/58/Vanwall_logo.jpg;Cooper=commons/b/b0/Cooper_car_company.png;BRM=en/b/bd/BritishRacingMotorsLogo.png;Lotus=commons/9/9e/TeamLotus.jpg;Brabham=en/1/1c/Brabham_racing_organisation_logo.png;Tyrrell=commons/5/5e/Tyrrell.svg;Benetton=en/5/54/Benetton_Formula_logo.jpg;Brawn=commons/2/24/Brawn_GP_logo.svg".split(";").map(s=>{const[n,u]=s.split("=");return[n,"https://upload.wikimedia.org/wikipedia/"+u]}));
document.addEventListener("error",e=>{const b=e.target.closest&&e.target.closest(".f1lg");if(b)b.classList.add("no")},true);
/* 作品頁：狀態右邊並排放當季的車手冠軍和車隊冠軍 */
const f1Lg=n=>F1LG[n]?`<i class="f1lg${n==="Red Bull"?" nv":""}"><img src="${esc(F1LG[n])}" alt=""><u>${esc(n[0])}</u></i>`:`<i class="f1lg no"><u>${esc(n[0])}</u></i>`,f1Hc=(y,n)=>n?`<div class="f1hc"><span>${y?y+" ":""}WCC</span>${f1Lg(n)}<b style="--tc:${f1Tc(n)}">${tx(n)}</b></div>`:"",f1Hd=(y,n,c)=>`<div class="f1hd2"><div class="jlhl"><span>${y?y+" ":""}WDC</span></div><button class="jlhb"${f1Go(n)&&` data-rln="${esc(n)}"`} aria-label="${esc(n)}"><span>${f1A(n,"h")}<b>${scNm(n).map(x=>tx(x)).join("<br>")}</b></span></button></div>${f1Hc(y,c)}`;
function f1Hero(W=WP){const r=W.root(),h=r&&r.querySelector(".hero .hbd"),i=h&&!(W.draft&&W.its().length>1)&&W.it();if(!h)return;let e=h.querySelector(".f1hw");const w=i&&f1Is(i)&&f1Top(f1Yr(i));if(!w){if(e)e.remove();return}
 if(!e){e=document.createElement("div");e.className="jlhw f1hw";h.append(e)}const n=f1Hd(f1Yr(i),w.n,f1Tn(f1Tm(f1Yr(i))[0].t));if(e._h!==n)e.innerHTML=e._h=n;f1Want(e)}
renderPeek=(base=>function(){const r=base.apply(this,arguments);f1Hero();return r})(renderPeek);
render=(base=>function(){const r=base.apply(this,arguments);if(peekId)f1Hero();if(IPV&&V().id==="ip"&&STATS==null&&!Q)f1Want(out);return r})(render);
/* 換季只換右邊那一塊，不重畫整頁 */
function f1Pick(y,fo){F1Q=y;const s=$("#f1s");if(!s)return;const o=s.querySelector(".f1o");o.innerHTML=f1Rost(y);s.querySelectorAll(".f1r").forEach(b=>{const on=+b.dataset.f1y===y;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});
 if(fo){const f=o.querySelector(`.f1n[aria-label="${fo}"]`);(f&&!f.disabled?f:o.querySelector(".f1n:not(:disabled)"))?.focus({preventScroll:true})}
 if(!matchMedia("(prefers-reduced-motion:reduce)").matches)o.querySelector(".f1g").animate([{opacity:0},{opacity:1}],{duration:160,easing:"ease-out"});f1Want(o,true)}
const f1Sc=e=>e&&e.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion:reduce)").matches?"auto":"smooth",block:"start"});
document.addEventListener("click",e=>{const q=s=>e.target.closest&&e.target.closest(s);let b;if(SELM)return;
 if(b=q("[data-f1y]")){if(!b.dataset.f1y)return;f1Pick(+b.dataset.f1y,b.classList.contains("f1n")?b.getAttribute("aria-label"):"");if(b.classList.contains("f1r")&&innerWidth<1400)f1Sc($(".f1o"))}
 else if(q("[data-f1to]"))f1Sc($("#f1s"));
 else if(b=q("[data-f1at]")){F1Q=+b.dataset.f1at;jlGo(F1S);setTimeout(()=>f1Sc($("#f1s")),60)}});
/* ---------- Formula 1: Drive to Survive 說明：使用手冊裡的第二個彩蛋 ----------
   手冊最底下、飛機上方有一台淡淡的側面賽車。點了會往左開走，這一頁跟在後面從右邊蓋進來。
   前半頁給沒看過的人，後半頁是功能用法。說明和資料來源只寫在這裡，網站其他地方不要提 */
const F1CAR='<path d="M128.5 6.2L131.5 6.1L134.5 6.1L139 6.4L139 4.2L134.5 3.8L130 3.6L125.5 3.9L121 4.6L121 7L124 6.6zM64.8 9.6L62.6 10.1L60.6 10.6L58.8 11.3L57.1 12.1L55.7 13L54.4 14L53.3 15.1L52.3 16.2L51.6 17.3L38.6 19.4L39.6 20.4L40.1 21.2L41.1 22.8L41.6 24.7L41.8 25.6L41.8 27L46.5 26.9L54 27L54 26.4L57 28L60 30.2L104 30.2L108.3 29.4L108 28.2L107.8 26.2L107.8 25.2L108.2 23.2L108.6 22.3L109.5 20.5L110.8 19L112.1 17.9L105.5 16.5L101.5 15.6L98 11.6L79 8.7L76.9 8.2L75.7 8.2L74.6 8.4L73.5 8.7L72.5 9.4L70 9.3L67.3 9.4zM66.5 11.6L66.1 11.1L68 11L71.4 11L70.9 12.3L70.5 13.8L70 17.2L54.6 17.2L56.1 15.4L57 14.5L58.1 13.7L59.8 12.8L59.7 13.7L59.9 14.8L60.3 15.8L60.9 16.4L65.9 16.4L66.7 15.4L66.9 14.8L67.1 14.1L67 13L66.8 12.3zM79 20.7L83.3 20.5L85.5 20.6L90 20.9L94.5 21.6L96.7 22.1L101 23.3L103 24L97.3 23.9L90.9 24L84.5 24.3L78.4 24.8L77 21zM23.1 22.4L9.5 25.4L4 26.6L4.6 28.2L9 28.1L9 28.9L12 28.9L15.1 29.2L18.4 29.7L22 30.6L22 29.8L19.9 29.1L16.6 28.3L13.8 28L22.3 27.7L22.2 26.6L22.4 24.7L22.6 23.8zM130.3 23.8L131 23.6L130.6 22.3L131.1 20.4L136 20.4L139 17.4L139 7.6L123.5 8.2L126.4 20L126.1 20L127 21.4L127.4 22.3L127.8 23.2L128.1 25L130 25zM127.4 30.2L126.5 31.9L125.6 33L128 33L132.5 29L131 27.6zM50 33L110.4 33L109.5 31.9L109.1 31.2L47 31.2zM15 30L11.6 29.6L8.2 29.5L4.8 29.6L1.6 30L2.6 33.6L22 33.6L22 31.4L18.5 30.6z"/><path class="w" d="M23.6 26.6a8.4 8.4 0 1 0 16.8 0a8.4 8.4 0 1 0 -16.8 0zM31.3 24.7L29.8 22.1A5 5 0 0 1 34.2 22.1L32.7 24.7zM33.6 25.4L35.6 23.1A5 5 0 0 1 37.0 27.3L34.0 26.7zM33.7 27.7L36.4 28.9A5 5 0 0 1 32.9 31.5L32.6 28.5zM31.4 28.5L31.1 31.5A5 5 0 0 1 27.6 28.9L30.3 27.7zM30.0 26.7L27.0 27.3A5 5 0 0 1 28.4 23.1L30.4 25.4z"/><path class="w" d="M109.2 26.2a8.8 8.8 0 1 0 17.6 0a8.8 8.8 0 1 0 -17.6 0zM117.3 24.3L115.8 21.7A5 5 0 0 1 120.2 21.7L118.7 24.3zM119.6 25.0L121.6 22.7A5 5 0 0 1 123.0 26.9L120.0 26.3zM119.7 27.3L122.4 28.5A5 5 0 0 1 118.9 31.1L118.6 28.1zM117.4 28.1L117.1 31.1A5 5 0 0 1 113.6 28.5L116.3 27.3zM116.0 26.3L113.0 26.9A5 5 0 0 1 114.4 22.7L116.4 25.0z"/>',F1VB='0 2 141 34',F1TT="Lights out and away we go!";
/* 從哪一季看起：[名稱, 說明, [季數…]] */
const F1G=[["從頭開始","Mercedes 和 Ferrari 這一季沒有參與拍攝，鏡頭都留給中段車隊。",[1]],["爭到最後一站","年度冠軍到最後一場比賽才分出勝負。",[8,4]],["車手大風吹","轉隊、換人、搶席次，場外和場內一樣激烈。",[7,6,5,2]],["不一樣的一年","疫情打亂賽程，全年只跑了 17 站。",[3]]];
const F1W=[["WDC","車手年度總冠軍"],["WCC","車隊年度總冠軍"],["Constructor","車隊"],["Pole","桿位，正賽從第一個位置起跑"],["P1","第一名，P2 是第二名，依此類推"],["Pts","積分"]];
const F1H=[
["系列頁",["<b>頒獎台</b>：依車手總冠軍的次數排列。選擇照片來前往該車手的頁面。","<b>Championship</b>：左邊是車手冠軍，右邊是車隊冠軍。選擇一季，旁邊會顯示那一年的車隊、車手、名次和積分。","<b>Wins</b> 和 <b>Poles</b>：列出累計最多的車手。","封面左下角是那一年的車手總冠軍。將游標移到照片上來檢視名稱。"]],
["車手頁面",["檢視每一年的車隊、名次和積分。選擇年份來回到那一季。","一年待過兩支車隊時，兩支車隊都會列出。","選擇「編輯」可以更改名字，F1 的頁面會一起換成新的名字，成績不變。"]],
["新的季度",["加入一季時，會自動帶入那一年所有出賽過的車手，包括代打的車手。","不需要的車手可以在加入前取消選取。"]],
["Formula 1 系列",["在 Drive to Survive 的頁面選擇「對 F1 有興趣嗎？」，即可將所有 F1 作品集中在同一頁。Drive to Survive 會收成一張卡片。","<b>歷年紀錄</b>：檢視 1950 年起每個年代的車手冠軍和車隊冠軍，以及生涯排行。"]],
["賽季觀看記錄",["在 Formula 1 系列頁選擇右上角的賽車，即可記錄看過的正賽。再選一次會收起來，記錄會保留。","選擇賽季名稱來切換年份，從 1950 年開始。標示一站後，那一季才會加入資料庫。","看過的站會顯示冠軍。整季看完後，會顯示當年的 WDC 和 WCC。"]],
["車手不計入的地方",["<b>最常觀看</b>：「觀看記錄」的演員排行不計入車手，只看這部作品不會讓車手佔滿排行。系列本身照常計入。","<b>系列頁</b>：車手不會列在「主演」和「演員」中。","<b>關聯</b>：加入 F1 作品後會出現「車手」分類，不和演員混在一起。"]],
["成績的範圍",["只計入資料庫裡各季對應的年份，不是生涯成績。","Drive to Survive 沒看完的季度也會顯示冠軍。"]]];
const f1gE=document.createElement("button");f1gE.className="jge f1e";f1gE.setAttribute("aria-label","賽車");f1gE.innerHTML=`<svg viewBox="${F1VB}" aria-hidden="true">${F1CAR}</svg><i></i>`;
const f1gR=document.createElement("div");f1gR.className="eggs";jgE.before(f1gR);f1gR.append(f1gE,jgE);
const f1gP=document.createElement("div");f1gP.className="jgp";f1gP.hidden=true;f1gP.innerHTML=`<div class="f1li" aria-hidden="true">${[0,1,2,3,4].map(k=>`<i style="--k:${k}"></i>`).join("")}</div><h2>${F1S}</h2><p class="jgl">時速 300 公里背後的故事</p>
<div class="jgc"><a class="f1nf" href="https://www.netflix.com/title/80204890" target="_blank" rel="noopener noreferrer">在 Netflix 上觀看</a><button class="jga"></button></div><div class="jgw"></div>
<p class="jgi">比賽只是週日的兩個小時，剩下的日子才是重頭戲。鏡頭跟著車手和車隊走進維修站和會議室，看他們搶席次、談合約、和隊友較勁。不懂賽車也看得下去，看完還會想熬夜等下一場！</p>
<h3 class="gh">從哪一季看起</h3><div class="card jgg">${F1G.map(([h,d,l])=>`<div><h4>${h}</h4><p>${d}</p><ul>${l.map(n=>`<li><b>S${n}</b> ${2017+n}</li>`).join("")}</ul></div>`).join("")}</div>
<p class="jgn">每一季回顧前一年的賽季，一季 8 到 10 集，英文發音。</p>
<h3 class="gh">看懂縮寫</h3><div class="card"><dl>${F1W.map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div>
<h3 class="gh">進一步瞭解</h3><p class="jgn jgu">將這個系列加入資料庫後，即可使用以下功能。</p><div class="card">${F1H.map(([h,l])=>`<details class="hp"><summary><span>${h}</span></summary><div><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul></div></details>`).join("")}</div>
<div class="jgz"><p>這一頁純屬粉絲的私心推薦，與節目官方和 Formula 1 沒有合作關係。</p><p>成績資料整理自 <a href="https://github.com/jolpica/jolpica-f1" target="_blank" rel="noopener noreferrer">Jolpica F1</a>（<a href="https://creativecommons.org/licenses/by-nc-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-NC-SA 4.0</a>），賽程和各站冠軍整理自 <a href="https://github.com/f1db/f1db" target="_blank" rel="noopener noreferrer">F1DB</a>（<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>），車隊標誌、歷年紀錄、桿位和節目資料整理自<a href="https://en.wikipedia.org/wiki/Formula_1:_Drive_to_Survive" target="_blank" rel="noopener noreferrer">維基百科</a>（<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a>）。</p></div>`;jgw.append(f1gP);
const f1Has=()=>D.items.some(i=>(i.series||[]).includes(F1S)),f1gL=f1gP.querySelector(".f1li"),f1gBtn=()=>{f1gP.querySelector(".jga").textContent=f1Has()?"前往系列頁":"加入資料庫";f1gP.querySelector(".jgu").hidden=f1Has();const w=f1gP.querySelector(".jgw"),h=["VER","LEC","HUL"].map(c=>`<span>${f1A(f1Nm(F1N[c]),"m")}<b>${tx(f1Sn(f1Nm(F1N[c])))}</b></span>`).join("");if(w._h!==h)w.innerHTML=w._h=h};
let f1gY=0,f1gA=[];
const f1gStop=()=>{f1gA.forEach(a=>a.cancel());f1gA=[];jgw.querySelectorAll(".f1f").forEach(x=>x.remove());f1gP.classList.remove("fly","f1i");f1gP.style.top=f1gP.style.height="";f1gE.classList.remove("gone")};
const f1gSet=on=>{f1gStop();f1gBtn();jgw.classList.toggle("jgon",on);f1gP.hidden=!on;jgNav(on);jgT.textContent=on?F1TT:jgT0;jgw.scrollTop=on?0:f1gY};
/* 在別的畫面上看到車手時（彩蛋頁、作品頁），照片找到後只更新那一塊 */
function f1See(){return!f1gP.hidden&&$("#help").classList.contains("open")||!!peekId}
function f1Re(){if(!f1gP.hidden)f1gBtn();if(peekId)f1Hero()}
/* 五盞紅燈一盞一盞漸亮，一起熄滅，一直循環。減少動態時直接亮著 */
const f1gLit=()=>{f1gL.classList.remove("go","on");void f1gL.offsetWidth;f1gL.classList.add(noMotion()?"on":"go")};
f1gP.querySelector(".jga").onclick=()=>{const y=jgw.scrollTop,s=navSnap(()=>{$("#help").classList.add("open");f1gSet(true);jgw.scrollTop=y});$("#help").classList.remove("open");if(f1Has()){PKB=null;if(peekId)closePeek();navGo(F1S,s)}else moOpen(F1S)};
function f1gOpen(){if(!$("#help").classList.contains("open"))$("#bhelp").click();if(!f1gP.hidden)return;f1gY=jgw.scrollTop;setTimeout(()=>f1Want(f1gP,true));
 if(noMotion()||!f1gP.animate){f1gSet(true);f1gLit();jgB.focus({preventScroll:true});return}
 const H=jgw.clientHeight,W=jgw.clientWidth,w=jgw.getBoundingClientRect(),b=f1gE.firstChild.getBoundingClientRect(),see=b.width&&b.top<w.bottom,cw=Math.min(240,W*.56),x0=see?b.left-w.left+b.width/2:W+cw/2,y0=Math.min(see?b.bottom-w.top:H*.6,H-24),k=see?b.width/cw:1;
 f1gBtn();f1gP.hidden=false;f1gP.classList.add("fly","f1i");f1gP.style.top=f1gY+"px";f1gP.style.height=H+"px";jgNav(true);jgT.textContent=F1TT;
 const f=document.createElement("div");f.className="jgf f1f";f.setAttribute("aria-hidden","true");f.style.top=f1gY+"px";f.style.height=H+"px";f.innerHTML=`<div style="width:${cw}px;margin:0 0 0 ${-cw/2}px"><svg viewBox="${F1VB}">${F1CAR}</svg><i></i></div>`;jgw.append(f);f1gE.classList.add("gone");
 const c=f.firstChild,at=(x,s)=>`translate(${x}px,${y0-c.offsetHeight}px) scale(${s})`,m=f1gP.animate([{transform:`translateX(${W+40}px)`},{transform:"none"}],{duration:820,delay:90,easing:"cubic-bezier(.5,0,.15,1)",fill:"both"});
 f1gA.push(m,c.animate([{transform:at(x0,k)},{transform:at(x0-(x0+cw)*.2,(1+k)/2),offset:.4},{transform:at(-cw,1)}],{duration:720,easing:"cubic-bezier(.45,0,.8,.65)",fill:"both"}));f1gLit();
 m.onfinish=()=>{f1gSet(true);if($("#help").classList.contains("open"))jgB.focus({preventScroll:true})}}
function f1gBack(){if(f1gP.hidden)return;f1gSet(false);if(!noMotion())for(const x of jgw.children)if(x!==jgTop&&x!==jgP&&x!==f1gP&&x.animate)x.animate([{opacity:0},{opacity:1}],{duration:180,easing:"ease-out"});f1gE.focus({preventScroll:true})}
f1gE.onclick=f1gOpen;WINS.get($("#help")).back=(b=>()=>!f1gP.hidden?(f1gBack(),true):b())(WINS.get($("#help")).back);
/* 第一次看到時，從右邊往左開進來，停在中間。每次打開手冊只開一次；關掉手冊後回到原本的手冊 */
let f1gSeen=false;const f1gIn=()=>{if(f1gSeen||noMotion()||!f1gP.hidden||!f1gE.animate)return;f1gSeen=true;const o={duration:1350,delay:250,fill:"backwards",easing:"cubic-bezier(.16,.7,.3,1)"};
 f1gE.firstChild.animate([{transform:`translateX(${jgw.clientWidth/2+80}px)`},{transform:"none"}],o);f1gE.querySelectorAll(".w").forEach(x=>x.animate([{transform:"rotate(0)"},{transform:"rotate(-1440deg)"}],o))};
new IntersectionObserver(l=>{if(l.some(x=>x.isIntersecting)&&$("#help").classList.contains("open"))f1gIn()},{threshold:.6}).observe(f1gE);
new MutationObserver(()=>{if($("#help").classList.contains("open"))return;f1gSeen=false;if(!f1gP.hidden)setTimeout(()=>{if(!$("#help").classList.contains("open")){f1gY=0;f1gSet(false)}},350)}).observe($("#help"),{attributes:true,attributeFilter:["class"]});
/* Drive to Survive 頁上的入口：還沒有 Formula 1 系列時，打開加入視窗，列出資料庫裡的每一季和 F1 電影；已經有了就直接前往 */
const f1Uh=()=>ipOf(F1U).length>0,f1Un=()=>!!QA&&QA.ctx===F1U&&!f1Uh();
serHero=(base=>function(n,m){const h=base(n,m);return n===F1S?h.replace("<span>編輯</span></button></div>",s=>s.slice(0,-6)+`<button class="big sec f1in" data-f1in><svg viewBox="0 0 320 80" fill="#DE1101" aria-hidden="true"><path d="M45.2583 80L80.7417 45.575H80.7333C94.7167 32.0167 100.392 29.9583 127.058 29.9583H233.408L264.008 0H123.025C87.3333 0 77.2417 3.4 56.3083 24.1167L0 80H45.2583ZM127.7 34.7417H228.842L200.792 62.7917H128.225C114.925 62.7917 111.983 63.4167 105.383 70.0167L95.4 80H53.4333L84.4583 48.975C96.6417 36.8 100.842 34.7417 127.7 34.7417ZM320 0L239.783 80H190.175L270.175 0H320Z"/></svg><span>${f1Uh()?"前往 Formula 1":"對 F1 有興趣嗎？"}</span></button></div>`):h})(serHero);
out.addEventListener("click",e=>{if(e.target.closest("[data-f1in]"))f1Uh()?navGo(F1U):moOpen(F1U)});
/* F1 的電影：TMDB 編號、片名、原名、類別、上映日、Wikidata 編號。資料庫裡沒有的，加入前會補齊資料 */
const F1Mv=[[96721,"決戰終點線","Rush","電影","2013-09-12","Q1768437"],[58496,"Senna","Senna","紀錄片","2010-10-07","Q534785"],[911430,"F1電影","F1","電影","2025-06-25","Q114246242"]];
moRel=(base=>async function(n,mem){const b=await base(n,mem);if(n!==F1U)return b;const own=i=>({g:"w",x:{x:{id:i.id},title:i.title,img:cvOf(i)||"",f:{orig:i.orig&&i.orig!==F1S?i.orig:i.title,release:i.release,kind:i.kind,fmt:""}}});
 return[...await Promise.all(F1Mv.map(async([id,title,orig,kind,release,wd])=>{const i=D.items.find(i=>[i.orig,i.title].some(s=>[orig,title].some(o=>cvNorm(s)===cvNorm(o)))&&Math.abs(yOf(i.release)-yOf(release))<=1);if(i)return own(i);
  try{const x=await tm("/movie/"+id);if(x&&x.id)return{g:"m",x:qaTm({...x,media_type:"movie",genre_ids:(x.genres||[]).map(g=>g.id)})}}catch(e){}
  return{g:"w",x:{x:{id:wd},wd,title,en:orig,img:"",f:{orig,release,kind,fmt:"",region:id===911430?"美國":"英國",eps:1}}}})),...f1Its().map(own),...b]})(moRel);
qaMakeX=(base=>(g,x,k,ex)=>g==="w"&&!k&&x.f?qaMake({...x.f,title:x.title,...ex}):base(g,x,k,ex))(qaMakeX);
moShow=(base=>async(n,mem)=>n===F1U&&!mem.length?[]:base(n,mem))(moShow);moMore=(base=>async n=>n===F1U&&!f1Uh()?[]:base(n))(moMore);
/* 只是把作品放進系列，不需要搜尋、狀態和平台 */
ixRes=(base=>function(){base();const b=qam.querySelector(".qabox"),on=f1Un(),r=on&&qam.querySelector(".ixr");if(b)b.classList.toggle("f1as",on);if(r&&QA.ix.works&&!r.querySelector(".f1an"))r.insertAdjacentHTML("afterbegin",`<p class="f1an">${tx("在同一頁檢視所有 F1 作品，還有歷年的車手冠軍和車隊冠軍。原本的系列不變。")}</p>`)})(ixRes);
/* 加入後前往系列頁。都已經在資料庫時不會打開預覽，所以兩條路都要接 */
function f1Jn(){qaClose();navGo(F1U)}
pvOpen=(base=>function(){const go=f1Un(),r=base.apply(this,arguments);if(go&&PV){const e=PV.end;PV.end=()=>{e&&e();if(f1Uh())f1Jn()}}return r})(pvOpen);
pvMany=(base=>function(r){const go=f1Un(),x=base(r);if(go&&!PV&&f1Uh()){f1Jn();toast(`已將 ${r.length} 部作品加入「${F1U}」`,true)}return x})(pvMany);
/* 兩個系列名稱相近，但本來就是分開的，不問要不要合併 */
ipAfterNew=(base=>n=>n===F1U&&P("series").o.some(o=>o[0]===F1S)?undefined:base(n))(ipAfterNew);
/* ---------- Formula 1 系列頁：1950 年起的歷年紀錄 ----------
   Drive to Survive 頁只算節目那幾年，這裡是全部年份的生涯成績。每年賽季結束後更新 F1W0（年,車手冠軍,車隊,車隊冠軍）和 F1R0。
   來源：維基百科的歷年冠軍和車手紀錄列表。1954 年 Fangio 換過車隊；車隊冠軍從 1958 年開始 */
const F1W0="1950,Giuseppe Farina,Alfa Romeo,;1951,Juan Manuel Fangio,Alfa Romeo,;1952,Alberto Ascari,Ferrari,;1953,Alberto Ascari,Ferrari,;1954,Juan Manuel Fangio,Maserati/Mercedes,;1955,Juan Manuel Fangio,Mercedes,;1956,Juan Manuel Fangio,Ferrari,;1957,Juan Manuel Fangio,Maserati,;1958,Mike Hawthorn,Ferrari,Vanwall;1959,Jack Brabham,Cooper,Cooper;1960,Jack Brabham,Cooper,Cooper;1961,Phil Hill,Ferrari,Ferrari;1962,Graham Hill,BRM,BRM;1963,Jim Clark,Lotus,Lotus;1964,John Surtees,Ferrari,Ferrari;1965,Jim Clark,Lotus,Lotus;1966,Jack Brabham,Brabham,Brabham;1967,Denny Hulme,Brabham,Brabham;1968,Graham Hill,Lotus,Lotus;1969,Jackie Stewart,Matra,Matra;1970,Jochen Rindt,Lotus,Lotus;1971,Jackie Stewart,Tyrrell,Tyrrell;1972,Emerson Fittipaldi,Lotus,Lotus;1973,Jackie Stewart,Tyrrell,Lotus;1974,Emerson Fittipaldi,McLaren,McLaren;1975,Niki Lauda,Ferrari,Ferrari;1976,James Hunt,McLaren,Ferrari;1977,Niki Lauda,Ferrari,Ferrari;1978,Mario Andretti,Lotus,Lotus;1979,Jody Scheckter,Ferrari,Ferrari;1980,Alan Jones,Williams,Williams;1981,Nelson Piquet,Brabham,Williams;1982,Keke Rosberg,Williams,Ferrari;1983,Nelson Piquet,Brabham,Ferrari;1984,Niki Lauda,McLaren,McLaren;1985,Alain Prost,McLaren,McLaren;1986,Alain Prost,McLaren,Williams;1987,Nelson Piquet,Williams,Williams;1988,Ayrton Senna,McLaren,McLaren;1989,Alain Prost,McLaren,McLaren;1990,Ayrton Senna,McLaren,McLaren;1991,Ayrton Senna,McLaren,McLaren;1992,Nigel Mansell,Williams,Williams;1993,Alain Prost,Williams,Williams;1994,Michael Schumacher,Benetton,Williams;1995,Michael Schumacher,Benetton,Benetton;1996,Damon Hill,Williams,Williams;1997,Jacques Villeneuve,Williams,Williams;1998,Mika Häkkinen,McLaren,McLaren;1999,Mika Häkkinen,McLaren,Ferrari;2000,Michael Schumacher,Ferrari,Ferrari;2001,Michael Schumacher,Ferrari,Ferrari;2002,Michael Schumacher,Ferrari,Ferrari;2003,Michael Schumacher,Ferrari,Ferrari;2004,Michael Schumacher,Ferrari,Ferrari;2005,Fernando Alonso,Renault,Renault;2006,Fernando Alonso,Renault,Renault;2007,Kimi Räikkönen,Ferrari,Ferrari;2008,Lewis Hamilton,McLaren,Ferrari;2009,Jenson Button,Brawn,Brawn;2010,Sebastian Vettel,Red Bull,Red Bull;2011,Sebastian Vettel,Red Bull,Red Bull;2012,Sebastian Vettel,Red Bull,Red Bull;2013,Sebastian Vettel,Red Bull,Red Bull;2014,Lewis Hamilton,Mercedes,Mercedes;2015,Lewis Hamilton,Mercedes,Mercedes;2016,Nico Rosberg,Mercedes,Mercedes;2017,Lewis Hamilton,Mercedes,Mercedes;2018,Lewis Hamilton,Mercedes,Mercedes;2019,Lewis Hamilton,Mercedes,Mercedes;2020,Lewis Hamilton,Mercedes,Mercedes;2021,Max Verstappen,Red Bull,Mercedes;2022,Max Verstappen,Red Bull,Red Bull;2023,Max Verstappen,Red Bull,Red Bull;2024,Max Verstappen,Red Bull,McLaren;2025,Lando Norris,McLaren,McLaren;2026,Kimi Antonelli,Mercedes,Mercedes",F1R0={w:"Lewis Hamilton:106,Michael Schumacher:91,Max Verstappen:76,Sebastian Vettel:53,Alain Prost:51,Ayrton Senna:41,Fernando Alonso:32,Nigel Mansell:31,Jackie Stewart:27,Jim Clark:25,Niki Lauda:25",o:"Lewis Hamilton:209,Michael Schumacher:155,Max Verstappen:141,Sebastian Vettel:122,Alain Prost:106,Fernando Alonso:106,Kimi Räikkönen:103,Ayrton Senna:80,Rubens Barrichello:68,Valtteri Bottas:67",q:"Lewis Hamilton:105,Michael Schumacher:68,Ayrton Senna:65,Sebastian Vettel:57,Max Verstappen:51,Jim Clark:33,Alain Prost:33,Nigel Mansell:32,Nico Rosberg:30,Juan Manuel Fangio:29"};
const F1W1=F1W0.split(";").map(s=>{const[y,n,t,c]=s.split(",");return{y:+y,k:n,get n(){return f1Nm(n)},t:t.split("/"),c}}),F1R1=Object.fromEntries(Object.entries(F1R0).map(([k,s])=>[k,s.split(",").map(x=>x.split(":"))])),F1END=F1W1[F1W1.length-1].y,F1X=new Set([...F1W1.map(o=>o.k),...Object.values(F1R1).flat().map(x=>x[0])]);
let F1DC=Math.floor(F1END/10)*10;
let f1Cnt=k=>{const m=new Map();for(const o of F1W1)if(o[k])m.set(o[k],(m.get(o[k])||0)+1);return m},f1Ln=n=>tx(f1Sn(n));
/* 資料庫裡有的車手可以點，沒有的只顯示 */
const f1El=(n,c,l,h)=>{const g=f1Go(n);return g?`<button class="${c}"${g} title="${esc(n)}" aria-label="${esc(l)}">${h}</button>`:`<div class="${c} f1no" title="${esc(n)}">${h}</div>`};
function f1Dec(){const l=F1W1.filter(o=>Math.floor(o.y/10)*10===F1DC).reverse(),nav=(d,ic,t)=>`<button class="f1n" data-f1dc="${d}" aria-label="${t}"${F1DC+d<1950||F1DC+d>F1END?" disabled":""}>${ico(ic)}</button>`;
 return`<div class="f1h"><div><h3>Championship</h3><span>${F1DC}–${Math.min(F1DC+9,F1END)}</span></div>${nav(-10,"prev","上一個年代")}${nav(10,"next","下一個年代")}</div><div class="f1ch f1chy" aria-hidden="true"><span>Driver</span><span>Constructor</span></div>${l.map(o=>f1El(o.n,"f1r",`${o.y} 年，車手冠軍 ${o.n}${o.c?`，車隊冠軍 ${o.c}`:""}`,`<span class="f1y"><b>${o.y}</b></span>${f1A(o.n,"e")}<span class="f1w"><b>${tx(o.n)}</b><small>${tx(o.t.join("、"))}</small></span>${f1Ct(o.c)}`)).join("")}${F1DC===1950?`<p class="f1nt">車隊冠軍從 1958 年開始頒發。</p>`:""}`}
function f1All(){const T=[...f1Cnt("c")].sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>1),mx=T[0][1],col=(k,t)=>`<div><h3>${t}</h3>${F1R1[k].map(([n,v])=>[f1Nm(n),v]).map(([n,v])=>f1El(n,"f1x",`${n}，${v} ${t}`,`${f1A(n,"d")}<span>${f1Ln(n)}</span><b>${v}</b>`)).join("")}</div>`;
 return`<section class="jls f1s" id="f1s"><h2 class="jlh">歷年紀錄<small>1950–${F1END}</small></h2><div class="f12 f1al"><div class="jlc f1l f1dc" aria-live="polite">${f1Dec()}</div><div class="jlc f1rk f1r3">${col("w","Wins")}${col("o","Podiums")}${col("q","Poles")}</div><div class="jlc f1tw"><h3>Constructors' Championship</h3><div class="f1tc">${T.map(([n,v])=>`<div><span>${tx(n)}</span><i><u style="width:${v/mx*100}%"></u></i><b>${v}</b></div>`).join("")}</div></div></div><p class="f1src">${tx(`生涯成績，計入 1950–${F1END} 年的所有賽季。`)}</p></section>`}
serWall=(base=>function(n,m){return base(n,m)+(n===F1U&&!SELM?f1All():"")})(serWall);
serHero=(base=>function(n,m){const h=base(n,m);return n===F1U?h.replace(/<\/section>$/,()=>f1Pod(f1Cnt("n"),`1950–${F1END}`)+"</section>").replace('class="shr"','class="shr jlhx"'):h})(serHero);
render=(base=>function(){const r=base.apply(this,arguments);if(IPV===F1U&&V().id==="ip"&&STATS==null&&!Q&&idb&&CV.size)ipWant([F1U],true)/* 系列的標誌排在車手照片前面 */;return r})(render);
out.addEventListener("click",e=>{const b=e.target.closest("[data-f1dc]");if(!b)return;const d=+b.dataset.f1dc,c=b.closest(".f1dc");F1DC+=d;c.innerHTML=f1Dec();const n=c.querySelector(`[data-f1dc="${d}"]`);(n.disabled?c.querySelector(".f1n:not(:disabled)"):n).focus({preventScroll:true});f1Want(c,true)});
/* ---------- F1 賽季的觀看記錄 ----------
   一個賽季是一部作品，一站是一集，只記正賽。進度、日期、評分和統計都用原本的功能，這裡只換掉集數的名稱和畫面。
   F1K 一年一行，一站一組：大獎賽、賽道、月日、冠軍，各是 F1GP F1L F1V 的編號，都用 36 進位，月和日各一位；兩人合開奪冠的有兩位冠軍。
   名稱一律用英文。取消的站不列。還沒看的站不顯示冠軍，整季看完才顯示年度冠軍。不評分，也不記開始和看完日期。
   來源：F1DB（github.com/f1db/f1db，CC BY 4.0），用 hist.py 和 enc.py 產生，每年賽季結束後重跑一次 */
const FOM="Formula One Management",F1FM=2007;/* FOM 從 2007 年起製作大部分大獎賽的轉播，之前多由各國電視台負責 */
/*F1K<*/const F1GP="Britain|British;Monaco;Indianapolis|=Indianapolis 500;Switzerland|Swiss;Belgium|Belgian;France|French;Italy|Italian;Germany|German;Spain|Spanish;Netherlands|Dutch;Argentina|Argentine;Pescara;Portugal|Portuguese;Morocco|Moroccan;USA|United States;South Africa|South African;Mexico|Mexican;Austria|Austrian;Canada|Canadian;Brazil|Brazilian;Sweden|Swedish;Long Beach|=United States Grand Prix West;Japan|Japanese;San Marino;Caesars Palace;Detroit;Europe|European;Dallas;Australia|Australian;Hungary|Hungarian;Pacific;Luxembourg;Malaysia|Malaysian;Bahrain;China|Chinese;Turkey|Turkish;Singapore;Abu Dhabi;Korea|Korean;India|Indian;Russia|Russian;Azerbaijan;Styria|Styrian;70th Anniv.|70th Anniversary;Tuscany|Tuscan;Eifel;Emilia Romagna;Sakhir;Mexico City;São Paulo;Qatar;Saudi Arabia|Saudi Arabian;Miami;Las Vegas;Barcelona|Barcelona-Catalunya".split(";"),F1L="Silverstone Circuit;Circuit de Monaco;Indianapolis Motor Speedway;Circuit Bremgarten;Circuit de Spa-Francorchamps;Reims-Gueux;Monza Circuit;Nürburgring;Pedralbes Circuit;Rouen-Les-Essarts;Circuit Zandvoort;Autódromo Juan y Oscar Gálvez;Aintree Motor Racing Circuit;Pescara Circuit;Circuito da Boavista;Ain-Diab Circuit;AVUS;Circuito de Monsanto;Sebring International Raceway;Riverside International Raceway;Watkins Glen International;Prince George Circuit;Autódromo Hermanos Rodríguez;Brands Hatch;Zeltweg Air Base;Charade Circuit;Kyalami Racing Circuit;Bugatti Circuit, Le Mans;Mosport Park;Circuito del Jarama;Circuit Mont-Tremblant;Circuito de Montjuïc;Hockenheimring;Österreichring;Circuit Paul Ricard;Nivelles-Baulers;Interlagos Circuit;Circuit Zolder;Anderstorp Raceway;Dijon-Prenois;Long Beach Street Circuit;Fuji Speedway;Jacarepaguá Circuit;Circuit Île Notre-Dame;Imola Circuit;Caesars Palace;Detroit Street Circuit;Circuit Gilles Villeneuve;Fair Park;Autódromo do Estoril;Adelaide Street Circuit;Circuito de Jerez;Hungaroring;Suzuka Circuit;Phoenix Street Circuit;Circuit de Nevers Magny-Cours;Circuit de Barcelona-Catalunya;Donington Park;TI Circuit Aida;Albert Park Circuit;A1-Ring;Sepang International Circuit;Bahrain International Circuit;Shanghai International Circuit;Istanbul Park;Valencia Street Circuit;Marina Bay Street Circuit;Yas Marina Circuit;Korea International Circuit;Buddh International Circuit;Circuit of the Americas;Red Bull Ring;Sochi Autodrom;Baku City Circuit;Mugello Circuit;Algarve International Circuit;Lusail International Circuit;Jeddah Corniche Circuit;Miami International Autodrome;Las Vegas Strip Circuit;Madring".split(";"),F1V="Giuseppe Farina;Juan Manuel Fangio;Johnnie Parsons;Lee Wallard;Luigi Fagioli;José Froilán González;Alberto Ascari;Piero Taruffi;Troy Ruttman;Bill Vukovich;Mike Hawthorn;Maurice Trintignant;Bob Sweikert;Stirling Moss;Luigi Musso;Pat Flaherty;Peter Collins;Sam Hanks;Tony Brooks;Jimmy Bryan;Jack Brabham;Rodger Ward;Jo Bonnier;Bruce McLaren;Jim Rathmann;Phil Hill;Wolfgang von Trips;Giancarlo Baghetti;Innes Ireland;Graham Hill;Jim Clark;Dan Gurney;John Surtees;Lorenzo Bandini;Jackie Stewart;Richie Ginther;Ludovico Scarfiotti;Pedro Rodríguez;Denny Hulme;Jacky Ickx;Jo Siffert;Jochen Rindt;Clay Regazzoni;Emerson Fittipaldi;Mario Andretti;Peter Gethin;François Cevert;Jean-Pierre Beltoise;Ronnie Peterson;Peter Revson;Carlos Reutemann;Niki Lauda;Jody Scheckter;Carlos Pace;Jochen Mass;James Hunt;Vittorio Brambilla;John Watson;Gunnar Nilsson;Jacques Laffite;Alan Jones;Patrick Depailler;Gilles Villeneuve;Jean-Pierre Jabouille;René Arnoux;Nelson Piquet;Didier Pironi;Alain Prost;Riccardo Patrese;Patrick Tambay;Elio de Angelis;Keke Rosberg;Michele Alboreto;Ayrton Senna;Nigel Mansell;Gerhard Berger;Thierry Boutsen;Alessandro Nannini;Michael Schumacher;Damon Hill;Jean Alesi;Johnny Herbert;David Coulthard;Jacques Villeneuve;Olivier Panis;Heinz-Harald Frentzen;Mika Häkkinen;Eddie Irvine;Rubens Barrichello;Ralf Schumacher;Juan Pablo Montoya;Kimi Räikkönen;Giancarlo Fisichella;Fernando Alonso;Jarno Trulli;Jenson Button;Felipe Massa;Lewis Hamilton;Robert Kubica;Heikki Kovalainen;Sebastian Vettel;Mark Webber;Nico Rosberg;Pastor Maldonado;Daniel Ricciardo;Max Verstappen;Valtteri Bottas;Charles Leclerc;Pierre Gasly;Sergio Pérez;Esteban Ocon;Carlos Sainz Jr.;George Russell;Lando Norris;Oscar Piastri;Kimi Antonelli".split(";"),F1K={
1950:"00005d00 01015l01 02025u02 03036400 04046i01 05057201 06069300",
1951:"03035r01 02025u03 04046h00 0505710401 00007e05 07077t06 06069g06 0808as01",
1952:"03035i07 02025u08 04046m06 05097606 00007j06 07078306 090a8h06 06069706",
1953:"0a0b1i06 02025u09 090a6706 04046l06 0505750a 00007i06 07078200 03038n06 06069d01",
1954:"0a0b1h01 02025v09 04046k01 05057401 00007h05 07078101 03038m01 06069501 0808ao0a",
1955:"0a0b1g01 01015m0b 02025u0c 04046501 090a6j01 000c7g0d 06069b01",
1956:"0a0b1m0e01 01015d0d 02025u0f 0404630g 0505710g 00007e01 07078501 0606920d",
1957:"0a0b1d01 01015j01 02025u0h 05097701 000c7k0i0d 07078401 0b0d8i0d 0606980d",
1958:"0a0b1j0d 01015i0b 090a5q0d 02025u0j 04046f0i 0505760a 00007j0g 0707830i 0c0e8o0d 0606970i 0d0faj0d",
1959:"01015a0k 02025u0l 090a5v0m 0505750i 000c7i0k 070g820i 0c0h8n0d 06069d0d 0e0icc0n",
1960:"0a0b270n 01015t0d 02025u0o 090a660k 04046j0k 0505730k 00007g0k 0c0e8e0k 0606940p 0e0jbk0d",
1961:"01015e0d 090a5m0q 04046i0p 0505720r 000c7f0q 0707860d 06069a0p 0e0ka80s",
1962:"090a5k0t 0101630n 04046h0u 0509780v 000c7l0u 0707850t 06069g0t 0e0ka70u 0f0lct0t",
1963:"01015q0t 0404690u 090a6n0u 05056u0u 00007k0u 0707840w 0606980u 0e0ka60t 0g0mar0u 0f0lcs0u",
1964:"01015a0t 090a5o0u 04046e0u 05096s0v 000n7b0u 0707820w 0h0o8n0x 0606960w 0e0ka40t 0g0map0v",
1965:"0f0l110u 01015u0t 04046d0u 050p6r0u 00007a0u 090a7i0u 0707810u 06069c0y 0e0ka30t 0g0mao0z",
1966:"01015m0y 04046c0w 0505730k 000n7g0k 090a7o0k 0707870k 06069410 0e0ka20u 0g0man0w",
1967:"0f0q1211 01015712 090a640u 04046i0v 050r720k 00007f0u 07078612 0i0s8r0k 06069a0w 0e0ka10u 0g0mam0u",
1968:"0f0q110u 080t5c0t 01015q0t 0404690n 090a6n0y 05097713 000n7k14 0707840y 06069812 0i0u9m12 0e0ka60y 0g0mb30t",
1969:"0f0q310y 080v540y 01015i0t 090a6l0y 050p760y 00007j0y 07078313 0606970y 0i0s9k13 0e0ka515 0g0maj12",
1970:"0f0q370k 080t4j0y 01015a15 04046711 090a6l15 050p7515 000n7i15 070w8215 0h0x8g13 06069616 0i0u9k13 0e0ka417 0g0map13",
1971:"0f0q3618 080v4i0y 01015n0y 090a6k13 050y740y 00007h0y 0707810y 0h0x8f14 06069519 0i0s9j0y 0e0ka31a",
1972:"0a0b1n0y 0f0q3412 080t5117 01015e1b 040z6417 050p720y 000n7f17 07077u13 0h0x8d17 06069a17 0i0s9o0y 0e0ka80y",
1973:"0a0b1s17 0j102b17 0f0q330y 080v4t17 04115k0y 0101630y 0k126h12 050y711c 00007e1d 090a7t0y 0707850y 0h0x8j1c 0606991c 0i0s9n1d 0e0ka71c",
1974:"0a0b1d12 0j101r17 0f0q3u1e 080t4s1f 040z5c17 01015q1c 0k12691g 090a6n1f 0513771c 000n7k1g 07078416 0h0x8i1e 0606981c 0i0s9m17 0e0ka61e",
1975:"0a0b1c17 0j101q1h 0f0q311g 080v4r1i 01015b1f 04115p1f 0k12681f 090a6m1j 050y761f 00007j17 0707831e 0h0x8h1k 06069716 0e0ka51f",
1976:"0j101p1f 0f0q361f 0l143s16 080t521j 04115g1f 01015u1f 0k126d1g 050y741j 000n7i1f 0707811j 0h0x8f1l 090a8t1j 06069c1c 0i0sa31j 0e0kaa1j 0m15ao18",
1977:"0a0b191g 0j101n1e 0f0q351f 0l144318 080t5818 01015m1g 0411651m 0k126j1n 05137318 00007g1j 070w7v1f 0h0x8e1o 090a8s1f 06069b18 0e0ka21j 0i0sa91g 0m15an1j",
1978:"0a0b1f18 0j161t1e 0f0q341c 0l14421e 0101571p 04115l18 080t6418 0k126h1f 050y7218 000n7g1e 070w7u18 0h0x8d1c 090a8r18 06069a1f 0e0ka11e 0i17a81q",
1979:"0a0b1l1n 0j10241n 0f0q331q 0l14481q 080t4t1p 04115d1g 01015r1g 0513711r 00007e16 070w7t1o 0h0x8c1o 090a8q1o 0606991g 0i179u1o 0e0ka71q",
1980:"0a0b1d1o 0j101r1s 0f0q311s 0l143u1t 0411541u 01015i1e 050y6t1o 000n7d1o 070w8a1n 0h0x8h1r 090a8v1t 06189e1t 0i179s1o 0e0ka51o",
1981:"0l143f1o 0j163t1e 0a0b4c1t 0n18531t 04115h1e 01015v1q 080t6l1q 0513751v 00007i1l 070w821t 0h0x8g1n 090a8u1v 06069d1v 0i179r1n 0o19ah1o",
1982:"0f0q1n1v 0j163l1v 0l14441f 0n184p1u 0411591l 01015n1w 0p1a661l 0i1b6d1t 090a731u 000n7i1f 050y7p1s 070w881x 0h0x8f1y 03138t1z 06069c1s 0o199p20",
1983:"0j163d1t 0l143r1l 050y4h1v 0n18511x 01015f1z 04045m1v 0p1a6520 0i1b6c1s 00007g1v 070w871s 0h0x8e1v 090a8s1s 06069b1t 0q0n9p1t 0f0qaf1w",
1984:"0j163p1v 0f0q471f 04114t20 0n18561v 05135k1f 0101631v 0i1b6h1t 0p1a6o1t 0r1c781z 000n7m1f 070w851v 0h0x8j1f 090a8q1v 0606991f 0q07a71v 0c1dal1v",
1985:"0j16471v 0c1d4l21 0n18551y 01015j1v 0i1b6g20 0p1a6n1z 050y771t 00007l1v 07078420 0h0x8i1v 090a8p1f 0606981v 04049f21 0q0na622 0f0qaj22 0s1eb31z",
1986:"0j163n1t 081f4d21 0n184r1v 01015b1v 04045p22 0i1b6f22 0p1a6m21 050y7622 000n7d22 070w7r1t 0t1g8a1t 0h0x8h1v 0606971t 0c1d9l22 0g0mac23 0s1eaq1v",
1987:"0j164c1v 0n185322 04045h1v 01015v21 0p1a6l21 050y7522 00007c22 070w7q1t 0t1g891t 0h0x8g22 0606961t 0c1d9k1v 081f9r22 0g0mai22 0m1hb123 0s1ebf23",
1988:"0j16431v 0n185121 01015f1v 0g0m5t1v 0i1b6c21 0p1a6j21 050y731v 00007a21 070w7o21 0t1g8721 04048s21 06069b23 0c1d9p1v 081fa21v 0m1hau21 0s1ebd1v",
1989:"0j163q22 0n184n21 01015721 0g0m5s21 0e1i641v 0i1b6i24 050y791v 00007g1v 070w7u21 0t1g8d22 04048r21 06069a1v 0c1d9o23 081fa121 0m1ham25 0s1eb524",
1990:"0e1i3b21 0j103p1v 0n185d1w 01015r21 0i1b6a21 0g0m6o1v 050y781v 00007f1v 070w7t21 0t1g8c24 04048q21 06069921 0c1d9n22 081f9u1v 0m1hal1t 0s1eb41t",
1991:"0e1i3a21 0j103o21 0n184s21 01015c21 0i1b621t 0g0m6g1w 051j7722 00007e22 070w7s22 0t1g8b21 04048p21 06069822 0c1d9m1w 081k9t22 0m1hak23 0s1eb321",
1992:"0f0q3122 0g0m3m22 0j104522 081k5322 0n185h22 01015v21 0i1b6e23 051j7522 00007c22 070w7q22 0t1g8g21 04048u26 06069d21 0c1d9r22 0m1hap1w 0s1eb823",
1993:"0f0q3e1v 0j103s21 0q1l4b21 0n184p1v 081k591v 01015n21 0i1b6d1v 051j741v 00007b1v 070w7p1v 0t1g8f27 04048t27 06069c27 0c1d9q26 0m1hao21 0s1eb721",
1994:"0j103r26 0u1m4h26 0n185126 01015f26 081k5t27 0i1b6c26 051j7326 00007a27 070w7v23 0t1g8e26 04048s27 06069b27 0c1d9p27 0q1fag26 0m1hb627 0s1ebd22",
1995:"0j103q26 0a0b4927 0n184u27 081k5e26 01015s26 0i1b6b28 051j7226 00007g29 070w7u26 0t1g8d27 04048r26 06069a29 0c1d9o2a 0q07a126 0u1mam26 0m1hat26 0s1ebc27",
1996:"0s1n3a27 0j103v27 0a0b4727 0q074s2b 0n185527 01015j2c 081k6226 0i1b6g27 051j6u27 00007e2b 070w7s27 0t1g8b2b 04048p26 06069826 0c1d9m2b 0m1had27",
1997:"0s1n392a 0j103u2b 0a0b4d2b 0n184r2d 01015b26 081k5p2b 0i1b6f26 051j6t26 00007d2b 070w7r23 0t1g8a2b 04048o26 0606972a 0h1o9l2b 0v079s2b 0m1hac26 0q1faq2e",
1998:"0s1n382e 0j103t2e 0a0b4c26 0n184q2a 081k5a2e 01015o2e 0i1b6726 051j6s26 00007c26 0h1o7q2e 070w822e 0t1g8g26 04048u27 06069d26 0v079r2e 0m1hb12e",
1999:"0s1n372f 0j104b2e 0n185226 01015g26 081k5u2e 0i1b6d2e 051j6r2d 00007b2a 0h1o7p2f 070w812f 0t1g8f2e 04048t2a 06069c2d 0q079q29 0w1pah2f 0m1hav2e",
2000:"0s1n3c26 0j103q26 0n184926 00004n2a 081k572e 0q075l26 0101642a 0i1b6i26 051j722a 0h1o7g2e 070w7u2g 0t1g8d2e 04048r2e 06069a26 0e029o26 0m1ha826 0w1pam26",
2001:"0s1n3426 0w1p3i26 0j10412a 0n184f2h 081k4t26 0h1o5d2a 01015r26 0i1b6a2h 0q076o26 051j7126 00007f2e 070w7t2h 0t1g8j26 04049226 06069g2i 0e029u2e 0m1hae26",
2002:"0s1n3326 0w1p3h2h 0j103v26 0n184e26 081k4s26 0h1o5c26 01015q2a 0i1b6926 0q076n2g 00007726 051j7l26 070w7s26 0t1g8i2g 04049126 06069f2g 0e029t2g 0m1had26",
2003:"0s1n392a 0w1p3n2j 0j10462k 0n184k26 081k5426 0h1o5i26 0101612i 0i1b6f26 0q076t2h 051j762h 00007k2g 070w832i 0t1g8o2l 06069e26 0e029s26 0m1hac2g",
2004:"0s1n3726 0w1p3l26 0x1q4426 0n184p26 081k5926 01015n2m 0q075u26 0i1b6d26 0e026k26 051j7426 00007b26 070w7p26 0t1g8f26 04048t2j 06069c2g 0y1r9q2g 0m1haa26 0j10ao2i",
2005:"0s1n362k 0w1p3k2l 0x1q432l 0n184o2l 081k582j 01015m2j 0q075t2l 0i1b6c2j 0e026j26 051j732l 00007a2i 070w7o2l 0t1g7v2j 0z1s8l2j 0606942i 04049b2j 0j109p2i 0m1ha92j 0y1rag2l",
2006:"0x1q3c2l 0w1p3j2k 0s1n422l 0n184n26 0q075726 081k5e2l 01015s2l 00006b2l 0i1b6p2l 0e027226 051j7g26 070w7u26 0t1g862n 0z1s8r2o 06069a26 0y1ra126 0m1ha82l 0j10am2o",
2007:"0s1n3i2j 0w1p482l 0x1q4f2o 081k5d2o 01015r2l 0i1b6a2p 0e026h2p 051j712j 0000782j 0q077m2l 0t1g852p 0z1s8q2o 0606992l 04049g2j 0m159u2p 0y1ra72j 0j10al2j",
2008:"0s1n3g2p 0w1p3n2j 0x1q462o 081k4r2j 0z1s5b2o 01015p2p 0i1b682q 051j6m2o 0000762p 070w7k2p 0t1g832r 0q1t8o2o 0404972o 06069e2s 101u9s2l 0m15ac2l 0y1raj2p 0j10b22o",
2009:"0s1n3t2n 0w1p452n 0y1r4j2s 0x1q4q2n 081k5a2n 01015o2n 0z1s672n 00006l2s 07077c2t 0t1g7q2p 0q1t8n2g 04048u2j 06069d2g 101u9r2p 0m1ha42s 0j10ai2t 111vb12s",
2010:"0x1q3e2l 0s1n3s2n 0w1p442s 0y1r4i2n 081k592t 01015g2t 0z1s5u2p 0i1b6d2p 0q1t6r2s 00007b2t 070w7p2l 0t1g812t 04048t2p 06069c2l 101u9q2l 0m1haa2s 121wao2l 0j10b72s 111vbe2s",
2011:"0s1n3r2s 0w1p4a2s 0y1r4h2p 0z1s582s 081k5m2s 01015t2s 0i1b6c2n 0q1t6q2s 00007a2l 07077o2p 0t1g7v2n 04048s2s 06069b2s 101u9p2s 0m1ha92n 121wag2s 131xau2s 111vbd2p 0j10br2t",
2012:"0s1n3i2n 0w1p3p2l 0y1r4f2u 0x1q4m2s 081k5d2v 01015r2t 0i1b6a2p 0q1t6o2l 0000782t 070w7m2l 0t1g7t2p 0404922n 0606992p 101u9n2s 0m1ha72s 121wae2s 131xas2s 111vb42j 0e1ybi2p 0j10bp2n",
2013:"0s1n3h2j 0w1p3o2s 0y1r4e2l 0x1q4l2s 081k5c2l 01015q2u 0i1b692s 00006u2u 0707772s 0t1g7s2p 04048p2s 0606982s 101u9m2s 121wa62s 0m1had2s 131xar2s 111vb32s 0e1ybh2s 0j10bo2s",
2014:"0s1n3g2u 0w1p3u2p 0x1q462p 0y1r4k2p 081k5b2p 01015p2u 0i1b682w 0h1z6m2u 0000762p 070w7k2u 0t1g7r2w 04048o2w 0606972p 101u9l2p 0m1ha52p 1420ac2p 0e1yb22p 0j10b92u 111vbn2p",
2015:"0s1n3f2p 0w1p3t2s 0y1r4c2p 0x1q4j2p 081k5a2u 01015o2u 0i1b672p 0h1z6l2u 0000752p 0t1g7q2s 04048n2p 0606962p 101u9k2s 0m1h9r2p 1420ab2p 0e1yap2p 0g0mb12u 0j10bf2u 111vbt2u",
2016:"0s1n3k2u 0x1q432u 0y1r4h2u 1420512u 081k5f2x 01015t2p 0i1b6c2p 0q216j2u 0h1z732p 00007a2p 0t1g7o2p 070w7v2p 04048s2u 0606942u 101u9i2u 0w1pa22w 0m1ha92u 0e1yan2p 0g0mau2p 0j10bd2p 111vbr2p",
2017:"0s1n3q2s 0y1r492p 0x1q4g2s 14204u2y 081k5e2p 01015s2s 0i1b6b2p 15216p2w 0h1z792y 00007g2p 0t1g7u2s 04048r2p 0606932p 101u9h2p 0w1pa12x 0m1ha82p 0e1yam2p 0g0mat2x 0j10bc2s 111vbq2y",
2018:"0s1n3p2s 0x1q482s 0y1r4f2w 15214t2p 081k5d2p 01015r2w 0i1b6a2s 050y6o2p 0h1z712x 0000782s 070w7m2p 0t1g7t2p 04048q2s 0606922p 101u9g2p 14209u2p 0m1ha72p 0e1yal2j 0g0mas2x 0j10bb2p 111vbp2p",
2019:"0s1n3h2y 0x1q3v2p 0y1r4e2p 15214s2y 081k5c2p 01015q2p 0i1b692p 050y6n2p 0h1z6u2x 00007e2p 070w7s2x 0t1g842p 0404912z 0606982z 101u9m2s 14209t2p 0m1had2y 0g0mar2p 0e1yb32y 0j10bh2x 111vc12p",
2020:"0h1z752y 161z7c2p 0t1g7j2p 0000822p 1700892x 081k8g2p 04048u2p 06069630 18229d2p 14209r2y 1907ab2p 0c23ap2p 1a18b12p 0z1sbf2p 0x1qbt2p 1b1qc631 111vcd2x",
2021:"0x1q3s2p 1a184i2x 0c23522p 081k592p 01015n2x 15216631 050y6k2x 161z6r2x 0h1z742x 00007i2p 0t1g8132 04048t2x 090a952x 06069c2w 14209q2p 0z1saa2y 0e1yao2x 1c0mb72x 1d10be2p 1e24bl2p 1f25c52p 111vcc2x",
2022:"0x1q3k2z 1f253r2x 0s1n4a2z 1a184o2x 1g26582x 081k5m2x 01015t31 15216c2x 0i1b6j2x 00007333 0h1z7a2z 050y7o2x 0t1g7v2x 04048s2x 090a942x 06069b2x 101ua231 0m1ha92x 0e1yan2x 1c0mau2x 1d10bd34 111vbk2x",
2023:"0x1q352x 1f253j31 0s1n422x 15214u31 1g26572x 01015s2x 081k642x 0i1b6i2x 0h1z722x 0000792x 0t1g7n2x 04047u2x 090a8r2x 0606932x 101u9h33 0m1h9o2x 1e24a82x 0e1yam2x 1c0mat2x 1d10b52x 1h27bi2x 111vbq2x",
2024:"0x1q322x 1f25392x 0s1n3o33 0m1h472x 0y1r4l2x 1g265535 1a185j2x 01015q2z 0i1b692x 081k6n2x 0h1z6u34 0000772p 0t1g7l36 04047s2p 090a8p35 0606912z 15219f36 101u9m35 0e1yak2z 1c0mar33 1d10b32x 1h27bn34 1e24c12x 111vc835",
2025:"0s1n3g35 0y1r3n36 0m1h462x 0x1q4d36 1f254k36 1g265436 1a185i2x 01015p35 081k6136 0i1b6f34 0h1z6t35 00007635 04047r36 0t1g8335 090a8v36 0606972x 15219l2x 101ua534 0e1yaj2x 1c0maq35 1d10b935 1h27bm2x 1e24bu2x 111vc72x",
2026:"0s1n3834 0y1r3f37 0m1h3t37 1g265337 0i1b5o37 01016737 1i1k6e2p 0h1z6s34 0000752z 04047j37 0t1g7q35 090a8n35 06069637 08289d37 15219q34 0x1pa42x 101uab2x 0e1yap37 1c0mb12x 1d10b835 1h27bl2x 1e24bt37 111vc62x"};/*>F1K*/
const F1M={},F1Z=Object.keys(F1K).map(Number),f1I=x=>parseInt(x,36);
const f1Rs=y=>F1M[y]||(F1M[y]=(F1K[y]||"").split(" ").filter(Boolean).map((c,k)=>{const[s,a=s]=F1GP[f1I(c.slice(0,2))].split("|"),x=a[0]==="=",n=x?a.slice(1):a+" Grand Prix",m=f1I(c[4]),d=f1I(c[5]),ws=c.slice(6).match(/../g).map(v=>F1V[f1I(v)]);
 return{k:k+1,s,n,g:n.replace("Grand Prix","GP"),m,d,iso:`${y}-${p2(m)}-${p2(d)}`,c:F1L[f1I(c.slice(2,4))],get ws(){const al=f1Al();return ws.map(k=>f1Nm(k,al))},get w(){return this.ws[0]},get wn(){return this.ws.join("、")},get wl(){return this.ws.map(f1Sn).join(" / ")}}}));
/* 各站冠軍也算車手，照片和改名都跟其他車手一樣 */
for(const n of F1V)F1X.add(n);
/* 這部作品是哪一年的賽季，不是賽季就回傳 0。名稱可以改，原文名稱對得上就算 */
function f1Ry(it){if(!it||!(it.series||[]).includes(F1U)||(it.series||[]).includes(F1S))return 0;for(const s of[it.orig,it.title]){const m=String(s||"").match(/(?:19|20)\d\d/);if(m&&F1K[m[0]]&&/championship|賽季|season/i.test(s))return+m[0]}return 0}
/* 作品的集數單位 */
function epU(it){return f1Ry(it)?"站":"集"}
function epNm(it,n){const r=f1Rs(f1Ry(it))[n-1];return r?r.g:`第 ${n} 集`}
/* 還沒舉行的站不能標示 */
function epOk(it,n){const r=f1Rs(f1Ry(it))[n-1];return!r||r.iso<=f1Td()}
const f1Td=()=>{const d=new Date();return`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`},f1Dn=it=>it.eps>0&&s1W(it).size>=it.eps;
/* 下一站：沿用原本的順序。還沒舉行的站不能先標示 */
const f1Nx=it=>{const y=f1Ry(it),g=y&&f1Nx0(it),r=g&&f1Rs(y)[+(g.match(/\d+/)||[0])[0]-1];return r||null};
var f1Nx0=nextEp;
nextEp=function(it){if(!f1Ry(it))return f1Nx0(it);const r=f1Nx(it);return r&&r.iso<=f1Td()?` ${r.g} `:null};
serShort=(base=>function(it,n){const y=n===F1U&&f1Ry(it);return y?String(y):base(it,n)})(serShort);
heroInner=(base=>function(it){const h=base(it);return f1Ry(it)?h.replace(/集(?=<)/g,"站").replace('class="hact"','class="hact f1ha"'):h})(heroInner);
/* 沒有自己選封面時，畫一張有年份的 */
const f1Cv=y=>"data:image/svg+xml,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600" width="400" height="600"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#2C2C32"/><stop offset="1" stop-color="#101013"/></linearGradient></defs><path fill="url(#a)" d="M0 0h400v600H0z"/><g font-family="-apple-system,BlinkMacSystemFont,Helvetica Neue,Arial,sans-serif" font-weight="800" fill="#fff" font-size="236" letter-spacing="-12" text-anchor="middle"><text x="194" y="232">${String(y).slice(0,2)}</text><text x="194" y="424">${String(y).slice(2)}</text></g><path d="M0 548.500h400" stroke="#fff" stroke-opacity=".28" stroke-width="3"/><g fill="#DE1101" transform="translate(48 463) scale(2.150)">${F1CAR.replace(/ class="w"/g,"")}</g></svg>`);
cvOf=(base=>function(it){const u=base(it);if(u)return u;const y=f1Ry(it);return y?f1Cv(y):u})(cvOf);
/* 切換觀看狀態的動畫：標示後站名往下讓位，冠軍從上面進來；取消時反過來。「接著看」換站和進度條也一起移動。
   每次重畫都是新的元素，所以重畫前先記下舊的位置，畫完再從那裡接著移。連續點選時，還沒播完的會接著播 */
const F1mvT=360,F1mvR=new Map();let f1mvS=null;
const f1mvG=[[".f1rw",e=>"c"+e.closest("[data-f1rc]").dataset.f1rc],[".f1sc",e=>"p"+e.dataset.f1sc]];
const f1mvP=c=>{const on=c.classList.contains("on"),b=c.querySelector(":scope>b:not(.f1gs)"),m=c.querySelector(":scope>small:not(.f1ci):not(.f1gs)");return{pic:c.querySelector(":scope>.jla:not(.f1gs)"),race:on?m:b,win:on?b:null,date:on?null:m}};
function f1mvM(e,c){if(!e)return null;const r=e.getBoundingClientRect(),q=c.getBoundingClientRect(),s=getComputedStyle(e),m=e.querySelector("em");return{e:e.cloneNode(true),x:r.left-q.left,z:q.right-r.right,y:r.top-q.top,w:r.width,h:r.height,fs:parseFloat(s.fontSize)*(e.offsetWidth?r.width/e.offsetWidth:1),fw:s.fontWeight,st:{font:s.font,"text-align":s.textAlign,color:s.color,background:s.background,"box-shadow":s.boxShadow},em:m&&getComputedStyle(m).color}}
/* 重畫前叫一次。同一輪不管畫幾次，只記最早的樣子 */
function f1mvA(){if(f1mvS||noMotion()||!document.body.animate)return;const m=f1mvS=new Map();
 for(const[q,key]of f1mvG)for(const g of document.querySelectorAll(q)){if(!g.offsetWidth)continue;const k=key(g),n=g.querySelectorAll(":scope>.on").length;
  g.querySelectorAll(":scope>button").forEach((c,i)=>{const o=f1mvP(c),v={on:c.classList.contains("on")};for(const j in o)v[j]=f1mvM(o[j],c);m.set(k+"/"+i,v)});
  const d=q===".f1rw"&&g.closest(".f1rc"),x=d&&d.querySelector(".f1nx"),u=d&&d.querySelector(".f1up u");if(u)m.set(k+"/u",{on:n,w:u.getBoundingClientRect().width/u.parentElement.getBoundingClientRect().width*100});
  if(x){const l=x.querySelectorAll(":scope>span>:not(:first-child)");m.set(k+"/n",{on:l[0].textContent,n,l:[...l].map(e=>f1mvM(e,x))})}}
 queueMicrotask(()=>{f1mvS=null;f1mvZ(m)})}
function f1mvO(o,c,y,at){if(!o)return;const e=o.e.cloneNode(true);for(const k in o.st)e.style.setProperty(k,o.st[k],"important");const m=e.querySelector("em");if(m)m.style.setProperty("color",o.em,"important");e.classList.add("f1gs");e.setAttribute("aria-hidden","true");for(const[k,v]of[["right",o.z],["top",o.y],["width",o.w],["height",o.h]])e.style.setProperty(k,v+"px","important");c.append(e);
 const a=e.animate([{opacity:1,transform:"none"},{opacity:0,transform:`translateY(${y}px)`}],{duration:F1mvT*(y?.4:.6),easing:"ease-out",fill:"forwards"});a.currentTime=at;a.onfinish=()=>e.remove()}
/* w 是晚一點才進來，讓原本的字先移開 */const f1mvI=(e,f,at,w=0)=>{if(e)e.animate([f,{}],{duration:F1mvT-w,delay:w,fill:"backwards",easing:FOLDE.easing}).currentTime=at};
function f1mvZ(m){const now=performance.now();for(const[k,v]of F1mvR)if(now-v.t>=F1mvT)F1mvR.delete(k);
 const rec=(k,on)=>{const v=m.get(k);if(!v)return null;if(v.on!==on)F1mvR.set(k,{t:now,v});const r=F1mvR.get(k);return r&&{v:r.v,at:now-r.t}};
 for(const[q,key]of f1mvG)for(const g of document.querySelectorAll(q)){if(!g.offsetWidth)continue;const k=key(g),n=g.querySelectorAll(":scope>.on").length;
  g.querySelectorAll(":scope>button").forEach((c,i)=>{const on=c.classList.contains("on"),r=rec(k+"/"+i,on);if(!r)return;const o=f1mvP(c),v=r.v,at=r.at,a=v.race,b=f1mvM(o.race,c);if(!a||!b)return;
   f1mvI(o.race,{transform:`translate(${a.x+a.w/2-b.x-b.w/2}px,${a.y+a.h/2-b.y-b.h/2}px) scale(${a.fs/b.fs})`,color:a.st.color,fontWeight:a.fw},at);
   f1mvI(o.win,{opacity:0,transform:"translateY(-10px)"},at,70);f1mvI(o.date,{opacity:0,transform:"translateY(10px)"},at,70);f1mvI(o.pic,{opacity:0},at);
   f1mvO(v.pic,c,0,at);f1mvO(v.win,c,-10,at);f1mvO(v.date,c,10,at)});
  const d=q===".f1rw"&&g.closest(".f1rc"),x=d&&d.querySelector(".f1nx"),u=d&&d.querySelector(".f1up u"),ru=u&&rec(k+"/u",n),l=x&&[...x.querySelectorAll(":scope>span>:not(:first-child)")],rx=x&&rec(k+"/n",l[0].textContent);
  if(ru)f1mvI(u,{width:ru.v.w+"%"},ru.at);
  if(rx){const y=n>=rx.v.n?12:-12;l.forEach(e=>f1mvI(e,{opacity:0,transform:`translateY(${y}px)`},rx.at,70));rx.v.l.forEach(o=>f1mvO(o,x,-y,rx.at))}
  const w=d&&d.querySelector(".f1cw");if(w&&m.has(k+"/n"))f1mvI(w,{opacity:0,transform:"translateY(12px)"},0)}}
/* 最近看的一站：取看過的最後一站。取消標示後，下一站要跟著回來 */
s1Last=(base=>it=>f1Ry(it)?Math.max(0,...s1W(it)):base(it))(s1Last);
/* 作品頁：排法和系列頁的大卡片一樣，只是更大更寬。沒看的是號碼和日期，看過的換成冠軍，站名在下面。完整站名在提示裡 */
epPeek=(base=>function(it,p1,rw){const y=f1Ry(it);if(!y)return base(it,p1,rw);f1mvA();const w=s1W(it),nk=f1Nx(it)?.k,td=f1Td(),R=f1Rs(y).slice(0,s1E(it));
 return`<div class="f1gh">${gh("賽程")}${eph("",w.size,R.length).replace('<span class="c">集</span>','<span class="c">站</span>')}</div>${p1?`<p class="gf in">選擇目前看到的那一站</p>`:""}<div class="f1sc${p1?" pick":""}" data-f1sc="${esc(it.id||"")}">${R.map(r=>{const on=w.has(r.k),no=r.iso>td,h=`${r.m}月${r.d}日`;
  return`<button class="f1sb${on?" on":nk===r.k?" nx":""}" data-g1="${r.k}" aria-pressed="${on}" title="${esc(`${r.n} · ${h} · ${r.c}`)}" aria-label="${esc(`第 ${r.k} 站，${r.n}，${h}，${r.c}${on?`，冠軍 ${r.wn}`:no?"，尚未舉行":""}`)}"${no?" disabled":""}>${on?f1A(r.w,"rc"):`<span class="jla rc"><em>${r.k}</em></span>`}<b>${tx(on?r.wl:r.s)}</b><small>${tx(on?r.s:h)}</small><small class="f1ci">${tx(r.c)}</small></button>`}).join("")}</div><p class="gf">只記錄正賽，日期是當地時間。標示為已看後才會顯示冠軍。</p>`})(epPeek);
/* 作品頁開頭：整季看完才顯示年度冠軍 */
const f1Wc=y=>F1W1.find(o=>o.y===y);
function f1Hr(W=WP){const r=W.root(),h=r&&r.querySelector(".hero .hbd"),it=h&&W.it(),y=it&&f1Ry(it),w=y&&f1Wc(y);if(!h||!w)return;const on=f1Dn(it),e=document.createElement("div");e.className="jlhw f1hw f1hr";
 e.innerHTML=on?f1Hd("",w.n,w.c):`<div class="jlhl"><span>WDC</span></div><div class="f1hq"><span class="jla h">${RI.person}</span><small>整季看完後顯示</small></div>`;h.querySelector(".f1hw")?.remove();h.append(e)}
f1Hero=(base=>function(W=WP){base(W);f1Hr(W)})(f1Hero);
/* 系列頁最上面的按鈕留給其他作品，賽季在自己的卡片上標示 */
serNext=(base=>function(m,pe){const l=m.filter(i=>!f1Ry(i));return base(l.length?l:m,pe)})(serNext);
/* 系列頁的大卡片：一次顯示一年，按標題換年份。還沒加入的年份也看得到賽程，標示第一站時才加入資料庫 */
const f1Seas=()=>{const m=new Map();for(const i of D.items){const y=f1Ry(i);if(y&&!m.has(y))m.set(y,i)}return m};
const f1New=y=>{const R=f1Rs(y);return{title:`F1 ${y}`,orig:`${y} F1 World Championship`,kind:"其他",fmt:"",pos:"本番",season:y===new Date().getFullYear()?"當季":"非當季",status:"未開始",start:"",end:"",release:R[0].iso,series:y<F1FM?[F1U]:[F1U,FOM],rating:null,platforms:[],region:"英國",ep:null,eps:R.length,credits:"",note:""}};
function f1Cy(){if(F1K[UI.f1y])return+UI.f1y;const l=[...f1Seas()].sort((a,b)=>b[0]-a[0]);return(l.find(x=>x[1].status==="進行中")||l[0]||[F1Z[F1Z.length-1]])[0]}
/* 看完最後一站後，「接著看」的位置放當年的車手冠軍和車隊冠軍 */
const f1Ch=y=>{const w=f1Wc(y);if(!w)return"";const g=f1Go(w.n),u=g?"button":"span";return`<div class="f1cw"><${u} class="f1cu"${g} aria-label="${esc(`${y} 年車手冠軍 ${w.n}`)}" title="${esc(w.n)}">${f1A(w.n,"d")}<span><small>WDC</small><b>${tx(f1Sn(w.n))}</b></span></${u}>${w.c?`<span class="f1cu">${f1Lg(w.c)}<span><small>WCC</small><b>${tx(w.c)}</b></span></span>`:""}</div>`};
function f1Card(){f1mvA();const y=f1Cy(),old=f1Seas().get(y),it=old||f1New(y),R=f1Rs(y).slice(0,s1E(it)),w=s1W(it),nx=f1Nx(it),can=nx&&nx.iso<=f1Td(),u=cvOf(it),lb=nx&&epAct(` ${nx.g} `);if(old)ORD.push(it.id);
 return`<div class="f1u"><div class="jlc f1ub f1rc" data-f1rc="${y}"><button class="f1uc" data-f1op aria-label="打開 ${esc(nm(it))}"><img src="${esc(u)}" alt=""></button><div class="f1ut"><button class="f1uh" data-f1yp aria-haspopup="dialog" aria-label="${esc(nm(it))}，選擇年份"><b>${tx(nm(it))}</b>${ico("updn")}</button><small>${tx(`${y}年${R[0].m}月至${R[R.length-1].m}月`)}</small><span class="f1up"><i><u style="width:${w.size/R.length*100}%"></u></i><small>${tx(`已看 ${w.size} / ${R.length} 站`)}</small></span></div>
 ${nx?`<div class="f1nx"><span><small>${can?"接著看":"下一站"}</small><b>${tx(nx.n)}</b><small>${nx.m}月${nx.d}日</small></span>${can?`<button ${old?`data-plus="${esc(it.id)}"`:`data-f1p1="${y}"`} title="${esc(lb)}" aria-label="${esc(lb)}">${ico("plus")}</button>`:""}</div>`:f1Dn(it)?f1Ch(y):""}
 <div class="f1rw" role="group" aria-label="賽程">${R.map(r=>{const on=w.has(r.k);return`<button data-f1jp="${r.k}" title="${esc(on?`${r.n} · ${r.wn}`:r.n)}" class="${on?"on":nx&&nx.k===r.k?"nx":""}"${on?` aria-label="${esc(`${r.n}，冠軍 ${r.wn}`)}"`:` aria-label="${esc(`${r.n}，未看`)}"`}>${on?f1A(r.w,"d"):`<span class="jla d"><em>${r.k}</em></span>`}<b>${tx(on?r.wl:r.s)}</b>${on?`<small>${tx(r.s)}</small>`:""}</button>`}).join("")}</div></div></div>`}
serWall=(base=>function(n,m){if(n!==F1U||SELM||!f1On())return base(n,m);const s=new Set(f1Seas().values()),h=f1Card();return h+base(n,m.filter(i=>!s.has(i)))})(serWall);
/* 選年份：一排十年，最近的在最上面。看完的填滿，看到一半的有進度線 */
function f1Yp(a){const S=f1Seas(),cy=f1Cy();let n=0,f=0;for(const[y,i]of S){n+=s1W(i).size;f+=f1Dn(i)}const ds=[...new Set(F1Z.map(y=>Math.floor(y/10)))].reverse();
 const el=mkPop(`<div class="f1yh"><b>選擇年份</b><span>${tx(n?`已看 ${n} 站`+(f?`，看完 ${f} 季`:""):`${F1Z[0]}–${F1Z[F1Z.length-1]}`)}</span></div><div class="f1yg" role="group" aria-label="年份">${ds.map(d=>`<div>${F1Z.filter(y=>Math.floor(y/10)===d).map(y=>{const i=S.get(y),c=i?s1W(i).size:0,e=f1Rs(y).length,dn=i&&f1Dn(i);return`<button data-f1yr="${y}" class="${dn?"on":""}${y===cy?" cur":""}"${y===cy?' aria-current="true"':""} aria-label="${esc(`${y}年${dn?"，已看完":c?`，已看 ${c} / ${e} 站`:""}`)}"><span>${y}</span>${c&&!dn?`<i><u style="width:${c/e*100}%"></u></i>`:""}</button>`}).join("")}</div>`).join("")}</div>`,innerWidth<600?340:560);
 el.classList.add("f1yp");place(el,a.getBoundingClientRect(),false,a);const c=el.querySelector(".cur");if(c){const g=el.querySelector(".f1yg");g.scrollTop=c.offsetTop-g.offsetTop-g.clientHeight/2+c.offsetHeight/2;c.focus({preventScroll:true})}
 el.addEventListener("keydown",e=>{const b=e.target.closest("[data-f1yr]"),k={ArrowLeft:-1,ArrowRight:1,ArrowUp:10,ArrowDown:-10}[e.key];if(!b||!k)return;const t=el.querySelector(`[data-f1yr="${+b.dataset.f1yr+k}"]`);e.preventDefault();e.stopPropagation();if(t)t.focus()});
 el.addEventListener("click",e=>{const b=e.target.closest("[data-f1yr]");if(!b)return;closePops("enter");UI.f1y=+b.dataset.f1yr;uiSave();const y=scrollY;f1Sx=null;render();scrollTo(0,y);f1Fd();out.querySelector(".f1uh[data-f1yp]")?.focus({preventScroll:true})})}
const f1Fd=()=>{const c=out.querySelector(".f1rc");if(c&&c.animate&&!noMotion())c.animate([{opacity:.3},{opacity:1}],{duration:200,easing:"ease-out"})};
/* 加入賽季。k 是要順便標示的站。製作單位是 FOM，負責製作大獎賽的轉播，只標在 F1FM 年以後的賽季 */
function f1Add(y,k){const p=P("series"),it={id:imId(),no:Math.max(0,...D.items.map(i=>i.no||0))+1,...f1New(y)};snap();if(it.series.includes(FOM)&&!p.o.some(o=>o[0]===FOM)){p.o.push([FOM,"person"]);ipMeta()[FOM]={...(ipMeta()[FOM]||{}),ro:["stu"]}}
 if(k)s1Mark(it,k,true);D.items.push(it);save();render();toast(k?`已標示「${f1Rs(y)[k-1].g}」`:`已加入「${it.title}」`,true);return it}
/* 製作單位通常要出現在三分之一以上的作品，賽季的 FOM 不受這個限制 */
scOf=(base=>function(n,m){const l=base(n,m);if(n===F1U&&!l.some(o=>o.n===FOM)){const w=m.filter(i=>f1Ry(i)&&(i.series||[]).includes(FOM)).length;if(w)l.unshift({n:FOM,k:0,w,at:-1,lead:false})}return l})(scOf);
/* 避免爆雷：最新的賽季還沒看完，歷年紀錄先不列那一年的冠軍。以前的年份照常顯示 */
const f1Hid=()=>{const i=f1Seas().get(F1END);return new Set((i?!f1Dn(i):f1On())&&F1K[F1END]?[F1END]:[])};
f1Cnt=k=>{const m=new Map(),h=f1Hid();for(const o of F1W1)if(o[k]&&!h.has(o.y))m.set(o[k],(m.get(o[k])||0)+1);return m};
f1Dec=(base=>function(){const h=f1Hid();let s=base();for(const y of h)s=s.replace(new RegExp(`<(button|div) class="f1r[^>]*>\\s*<span class="f1y"><b>${y}</b>[\\s\\S]*?</\\1>`),`<div class="f1r f1no f1hd"><span class="f1y"><b>${y}</b></span><span class="jla e">${RI.person}</span><span class="f1w"><small>整季看完後顯示</small></span></div>`);return s})(f1Dec);
/* 那一年的勝場、頒獎台和竿位也先扣掉，不然總數會透露結果。只列榜上可能出現的車手 */
const F1Y={2026:{w:{"Max Verstappen":5,"Lewis Hamilton":1},o:{"Max Verstappen":14,"Lewis Hamilton":7},q:{"Max Verstappen":3,"Lewis Hamilton":1}}};
const f1Yl=s=>f1Hid().has(F1END)?s.replace(new RegExp(`(1950(?:</span>)?–(?:<span class="d">)?)${F1END}`,"g"),(_,a)=>a+(F1END-1)):s;
f1All=(base=>function(){const h=[...f1Hid()].filter(y=>F1Y[y]);if(!h.length)return f1Yl(base());const o={...F1R1};
 for(const k in o)F1R1[k]=o[k].map(([n,v])=>[n,v-h.reduce((a,y)=>a+(F1Y[y][k][n]||0),0)]).sort((a,b)=>b[1]-a[1]);
 try{return f1Yl(base())}finally{Object.assign(F1R1,o)}})(f1All);
serHero=(base=>function(n,m){const h=base(n,m);return n===F1U?f1Yl(h):h})(serHero);
/* 右上角的小車：打開才有賽季的觀看記錄，做法和 Jet Lag 的飛機一樣。打開只是顯示卡片，標示了才會加入資料庫；關掉只是收起來，記錄都留著 */
const F1SVG=`<svg viewBox="${F1VB}" fill="#DE1101" aria-hidden="true">${F1CAR}</svg>`;
const f1On=()=>{const o=(ipMeta()[F1U]||{}).fr;return o==null?D.items.some(f1Ry):o};
/* 資料來源要標明：F1DB 用 CC BY 4.0 授權 */
f1All=(base=>function(){const h=base();return f1On()?h.replace(/<\/p><\/section>$/,()=>`<br>${tx("賽程和各站冠軍來自")} <a href="https://github.com/f1db/f1db" target="_blank" rel="noopener">F1DB</a>${tx("，依")} <a href="https://creativecommons.org/licenses/by/4.0/deed.zh-hant" target="_blank" rel="noopener">CC BY 4.0</a> ${tx("授權使用，部分名稱經過調整。")}</p></section>`):h})(f1All);
const f1Vm=m=>f1On()?m:m.filter(i=>!f1Ry(i));
serWall=(base=>function(n,m){return base(n,n===F1U?f1Vm(m):m)})(serWall);
serHero=(base=>function(n,m){if(n!==F1U)return base(n,m);const on=f1On();return base(n,f1Vm(m)).replace("</h1>",()=>`</h1><button class="jltg f1tg${on?" on":""}" data-f1tg aria-pressed="${on}" title="${on?"隱藏":"顯示"}賽季觀看記錄" aria-label="賽季觀看記錄">${F1SVG}</button>`)})(serHero);
function f1Tg(){const on=f1On(),y=scrollY;const m=ipMeta();m[F1U]={...m[F1U],fr:!on};save();render();
 scrollTo(0,y);out.querySelector(".f1tg")?.focus({preventScroll:true});const c=out.querySelector(".f1u:has(>.f1rc)");if(c&&c.animate&&!noMotion())c.animate([{opacity:0,transform:"translateY(6px)"},{opacity:1,transform:"none"}],{duration:180,easing:"ease-out"})}
/* 真實的賽季不評分，也不記日期 */
rate=(base=>(it,ro)=>f1Ry(it)?"":base(it,ro))(rate);
wkBody=(base=>(it,o)=>base(it,f1Ry(it)?{...o,skip:[...(o.skip||[]),"start","end"]}:o))(wkBody);
vRGal=(base=>function(v,arr){return base(v,arr.filter(i=>!f1Ry(i)))})(vRGal);
/* 操作 */
plusEp=(base=>function(id,W=WP){const it=W.draft?W.it():find(id),r=it&&f1Ry(it)&&f1Nx(it);if(!r)return base(id,W);if(r.iso>f1Td())return;const fc=document.activeElement?.closest(".f1nx");base(id,W);if(fc)out.querySelector(".f1nx button,.f1rc:not(:has(.f1nx button)) .f1uh")?.focus({preventScroll:true});toast(it.status==="已完成"?t("autoDone"):`已標示「${r.g}」`,true)})(plusEp);
/* 從第 1 站照順序看完一季，完成日期跟其他作品一樣自動處理 */
out.addEventListener("click",e=>{const q=x=>e.target.closest(x);if(q("[data-f1tg]"))return f1Tg();const c=q("[data-f1rc]");if(!c)return;const y=+c.dataset.f1rc,b=q("[data-f1yp]"),g=q("[data-f1jp]"),p=q("[data-f1p1]");if(b)return f1Yp(b);
 if(p){f1Add(y,f1Nx(f1New(y)).k);return out.querySelector(".f1nx button,.f1rc:not(:has(.f1nx button)) .f1uh")?.focus({preventScroll:true})}
 if(q("button")&&!g&&!q("[data-f1op]"))return;const id=(f1Seas().get(y)||f1Add(y)).id;g?f1Jp(id,g.dataset.f1jp):openPeek(id)});
/* 點大卡片上的某一站：打開作品頁，停在那一站，底色亮一下 */
function f1Jp(id,k){openPeek(id);const b=peek.querySelector(`.f1sb[data-g1="${k}"]`);if(!b)return;const a=peek.getBoundingClientRect(),c=b.getBoundingClientRect();peek.scrollTop+=c.top+c.height/2-a.top-a.height/2;b.classList.add("f1jp");setTimeout(()=>b.classList.remove("f1jp"),1600);(b.disabled?peek:b).focus({preventScroll:true})}
/* 窄畫面的賽程左右滑動，一開始就停在接著要看的那一站；標示後滑到下一站 */
let f1Sx=null;
render=(base=>function(){const a=out.querySelector(".f1rw"),x=a?a.scrollLeft:null;base.apply(this,arguments);const b=out.querySelector(".f1rw");if(!b){f1Sx=null;return}if(b.scrollWidth<=b.clientWidth)return;
 const n=b.querySelector(".nx"),to=n?Math.max(0,n.offsetLeft-b.offsetLeft-n.offsetWidth-6):0,k=n?n.getAttribute("aria-label"):"";if(f1Sx===null||x===null)b.scrollLeft=to;else{b.scrollLeft=x;if(k!==f1Sx)b.scrollTo({left:to,behavior:noMotion()?"auto":"smooth"})}f1Sx=k})(render);
/* 從 Drive to Survive 頁加入時，賽季觀看記錄一起打開 */
f1Jn=(base=>function(){const m=ipMeta();m[F1U]={...m[F1U],fr:true};save();base()})(f1Jn);
/* ---------- 啟動 ---------- */
applyStatic();render();loadCovers();if(dmAll().length)setTimeout(dmCov,4000);
/* 匯入之後重新整理過：舊檔已經照現在的格式轉好，復原可以退回匯入前 */
try{const n=sessionStorage.getItem("kanei-imported");if(n!=null){sessionStorage.removeItem("kanei-imported");const pre=store.get(KEY+"-pre");localStorage.removeItem(KEY+"-pre");
 if(pre&&Array.isArray(pre.items))HIST.push(JSON.stringify({items:pre.items,schema:pre.schema,plays:pre.plays||[],nfmap:pre.nfmap||{}}));toast(isNaN(n)?"已匯入："+n:t("imported",+n),!!pre)}}catch(e){}
{let rz;addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(()=>{if(V().type==="table")render()},150)})}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{MW.clear();render()});
}