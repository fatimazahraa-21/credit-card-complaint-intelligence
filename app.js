"use strict";
const $=id=>document.getElementById(id);
const nav=document.querySelector(".header nav");
const menu=document.querySelector(".menu-button");
menu.addEventListener("click",()=>{let open=menu.getAttribute("aria-expanded")==="true";menu.setAttribute("aria-expanded",String(!open));nav.classList.toggle("open",!open)});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{menu.setAttribute("aria-expanded","false");nav.classList.remove("open")}));
const data=[
 ["Dec ’25",7859,2452],["Jan ’26",9516,2939],["Feb ’26",7401,2426],["Mar ’26",8326,2838],["Apr ’26",8229,2884],["May ’26",7924,2681],["Jun ’26",7466,2607],["Jul ’26",8129,2696],["Aug ’26",8436,2867],["Sep ’26",8691,3034],["Oct ’26",9745,3455]
];
let currentMode="volume";
const countFormat=new Intl.NumberFormat("en-US");
function renderTrend(mode){
 currentMode=mode;
 document.querySelectorAll("[data-mode]").forEach(b=>{let active=b.dataset.mode===mode;b.classList.toggle("selected",active);b.setAttribute("aria-pressed",String(active))});
 let counts=mode==="volume", vals=data.map(d=>counts?d[1]:d[2]/d[1]*100);
 let ticks=counts?[7000,8000,9000,10000]:[30,32,34,36], min=ticks[0], max=ticks.at(-1), left=54,right=616,top=21,bottom=219;
 const x=i=>left+i*(right-left)/(data.length-1), y=v=>bottom-(v-min)/(max-min)*(bottom-top);
 const display=v=>counts?countFormat.format(v):v.toFixed(2)+"%";
 const line=vals.map((v,i)=>(i?"L":"M")+x(i).toFixed(2)+","+y(v).toFixed(2)).join(" ");
 let html='<defs><linearGradient id="areaGradient" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="#7cba9a" stop-opacity=".32"/><stop offset="100%" stop-color="#7cba9a" stop-opacity=".025"/></linearGradient></defs>';
 ticks.forEach(t=>{html+='<line x1="'+left+'" y1="'+y(t)+'" x2="'+right+'" y2="'+y(t)+'" stroke="#dfe8e1" stroke-width="1" stroke-dasharray="4 4"/><text x="'+(left-10)+'" y="'+(y(t)+4)+'" text-anchor="end">'+(counts?t/1000+"k":t+"%")+'</text>'});
 html+='<path d="'+line+' L'+right+','+bottom+' L'+left+','+bottom+' Z" fill="url(#areaGradient)"/>';
 html+='<path d="'+line+'" fill="none" stroke="#277b65" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>';
 if(counts){let rolling=vals.map((v,i)=>vals.slice(Math.max(i-2,0),i+1).reduce((a,b)=>a+b,0)/Math.min(i+1,3));let d=rolling.map((v,i)=>(i?"L":"M")+x(i).toFixed(2)+","+y(v).toFixed(2)).join(" ");html+='<path d="'+d+'" fill="none" stroke="#a0ae92" stroke-width="2.3" stroke-dasharray="6 5"/>';}
 vals.forEach((v,i)=>{let month=data[i][0].slice(0,3);html+='<text x="'+x(i)+'" y="'+(bottom+23)+'" text-anchor="middle">'+month+'</text>';html+='<circle class="chart-point" data-index="'+i+'" tabindex="0" role="button" aria-label="'+data[i][0]+': '+display(v)+'" cx="'+x(i)+'" cy="'+y(v)+'" r="6" fill="#fff" stroke="#277b65" stroke-width="2.3"><title>'+data[i][0]+': '+display(v)+'</title></circle>'});
 if(counts){html+='<line x1="65" y1="261" x2="91" y2="261" stroke="#277b65" stroke-width="3"/><text x="97" y="264">Monthly volume</text><line x1="235" y1="261" x2="261" y2="261" stroke="#a0ae92" stroke-width="2.5" stroke-dasharray="5 4"/><text x="267" y="264">3-month rolling average</text>'}
 else{html+='<line x1="65" y1="261" x2="91" y2="261" stroke="#277b65" stroke-width="3"/><text x="97" y="264">Purchase-related share of monthly complaints</text>'}
 const svg=$("trend-chart");svg.setAttribute("viewBox","0 0 640 280");svg.innerHTML=html;svg.setAttribute("aria-label",counts?"Monthly complaint count and three-month rolling average":"Monthly percentage of complaints related to purchase statements");
 function detail(i){$("trend-detail").textContent=data[i][0]+"  ·  "+display(vals[i])+(counts?" complaints":" of complaints")}
 svg.querySelectorAll(".chart-point").forEach(c=>{let i=Number(c.dataset.index);c.addEventListener("mouseenter",()=>detail(i));c.addEventListener("focus",()=>detail(i));c.addEventListener("click",()=>detail(i));c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();detail(i)}})});
 detail(10);
 $("trend-note").textContent=counts?"Overall volume trend: +73.44 complaints per month, p = 0.3286. Not statistically significant.":"Purchase-issue share rose from 31.20% to 35.45% (+0.355 percentage points per month; p = 0.0056). Exploratory trend.";
}
document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>renderTrend(b.dataset.mode)));renderTrend("volume");
const reports={
 overview:{title:"Complaint Overview",description:"Monthly volume, rolling averages, leading issues, submission channels and interactive filters in the original report.",img:"assets/overview.png",alt:"Original Power BI complaint overview dashboard showing KPIs, complaint volume and leading issues",caption:"Original Power BI screenshot · static preview"},
 issuer:{title:"Issuer Comparison",description:"Timely responses and monetary relief among the ten issuers with the most complaints, compared using outcome rates.",img:"assets/issuer.png",alt:"Original Power BI issuer comparison dashboard showing monetary relief and timely response across leading issuers",caption:"Original Power BI screenshot · static preview"},
 financial:{title:"Financial Business Case",description:"Low, base and high scenarios, break-even and sensitivity based on the original Excel model. The supplemental chart corrects the original report's ROI formatting.",img:"assets/financial.png",alt:"Supplemental financial model visualization showing illustrative scenario ROI and annual savings",caption:"Supplemental financial visualization · verified Excel assumptions"}
};
const reportTabs=Array.from(document.querySelectorAll("[data-report]"));let activeReport="overview";
function changeReport(key,focus=false){activeReport=key;let r=reports[key];reportTabs.forEach(b=>{let selected=b.dataset.report===key;b.setAttribute("aria-selected",String(selected));b.tabIndex=selected?0:-1;if(selected&&focus)b.focus()});$("report-panel").setAttribute("aria-labelledby","tab-"+key);$("report-title").textContent=r.title;$("report-description").textContent=r.description;$("report-image").src=r.img;$("report-image").alt=r.alt;$("report-caption").textContent=r.caption}
reportTabs.forEach((b,i)=>{b.addEventListener("click",()=>changeReport(b.dataset.report));b.addEventListener("keydown",e=>{let next;if(e.key==="ArrowRight")next=(i+1)%reportTabs.length;else if(e.key==="ArrowLeft")next=(i+reportTabs.length-1)%reportTabs.length;else if(e.key==="Home")next=0;else if(e.key==="End")next=reportTabs.length-1;else return;e.preventDefault();changeReport(reportTabs[next].dataset.report,true)})});
function zoom(){const r=reports[activeReport];$("dialog-image").src=r.img;$("dialog-image").alt=r.alt;$("dialog-title").textContent=r.title;$("image-dialog").showModal()}
$("zoom-button").addEventListener("click",zoom);$("report-image-button").addEventListener("click",zoom);$("close-dialog").addEventListener("click",()=>$("image-dialog").close());$("image-dialog").addEventListener("click",e=>{if(e.target===$("image-dialog"))$("image-dialog").close()});
const currency=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:2});
const dollars=new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:0});
const reduction=$("reduction"),handling=$("handling");
function updateModel(){
 const r=Number(reduction.value),c=Number(handling.value),annual=4839*r/100*c-10000,total=3*annual-50000,roi=total/80000*100,be=(50000/3+10000)/(4839*c)*100,margin=r-be;
 $("reduction-out").textContent=r.toLocaleString("en-US",{maximumFractionDigits:1})+"%";$("handling-out").textContent=dollars.format(c);
 $("roi").textContent=roi.toFixed(2)+"%";$("net-total").textContent=currency.format(total);$("net-annual").textContent=currency.format(annual);$("payback").textContent=annual>0?(50000/annual).toFixed(2)+" years":"No payback";
 $("break-even").textContent=be.toFixed(2)+"%";$("case-status").textContent=total>=0?"Meets break-even":"Below break-even";$("case-status").classList.toggle("loss",total<0);
 $("break-fill").style.width=(r/25*100)+"%";$("break-marker").style.left=Math.min(100,be/25*100)+"%";$("break-marker").title="Required reduction: "+be.toFixed(2)+"%";
 $("case-name").textContent=c===75&&[5,10,20].includes(r)?({5:"Low case",10:"Base case",20:"High case"})[r]:"Custom scenario";
 $("break-summary").textContent=margin>=0?"Scenario exceeds the threshold by "+margin.toFixed(2)+" percentage points.":"Scenario falls short of the threshold by "+Math.abs(margin).toFixed(2)+" percentage points."+(be>25?" Required reduction exceeds the slider range.":"");
 document.querySelectorAll("[data-reduction]").forEach(b=>{let match=Number(b.dataset.reduction)===r;b.classList.toggle("selected",match);b.setAttribute("aria-pressed",String(match))});
}
[reduction,handling].forEach(input=>input.addEventListener("input",updateModel));
document.querySelectorAll("[data-reduction]").forEach(b=>b.addEventListener("click",()=>{reduction.value=b.dataset.reduction;updateModel()}));$("reset-case").addEventListener("click",()=>{reduction.value=10;handling.value=75;updateModel()});updateModel();
$("copy-sql").addEventListener("click",async()=>{let btn=$("copy-sql"),val=$("sql-code").textContent;try{await navigator.clipboard.writeText(val);btn.textContent="Copied!";setTimeout(()=>btn.textContent="Copy SQL",1500)}catch(e){let range=document.createRange();range.selectNodeContents($("sql-code"));let sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);btn.textContent="Select & copy";setTimeout(()=>btn.textContent="Copy SQL",2000)}});
