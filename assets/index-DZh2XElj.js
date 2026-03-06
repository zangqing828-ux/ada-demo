const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/GlobalStrategyWorkflow-CZdpO3Yo.js","assets/react-vendor-CTJUxz_o.js","assets/MessageHousePreview-BSF0f3sm.js","assets/ui-vendor-B5gctCDY.js","assets/data-vendor-CdLiokGX.js","assets/utils-2dOUpm6k.js","assets/chart-vendor-CV-HiMW6.js","assets/index-B09pWzAh.js","assets/virtual-scroll-Ct-DK5V2.js","assets/validation-Ao-13y0f.js","assets/router-DyCeM9Do.js","assets/LocalizationWorkflow-B3yqx51K.js","assets/index-DEfkPlqS.js","assets/ConfirmDialog-tpT1hln9.js","assets/DemoPages-BfREm6gU.js","assets/VisionAnalysis-DJr6Rfap.js","assets/SkillsPage-CbvSLSSA.js","assets/useV2Api-oa4XWOX9.js","assets/auth.service-Cd5QTUOQ.js","assets/TeamsPage-6N0s4J2X.js","assets/LoginPage-BzFrbL_t.js","assets/Ada2Layout-DamVXnDU.js","assets/Ada2Layout-Bkf1erIa.css"])))=>i.map(i=>d[i]);
import{r as i,j as e,a as Le,R as Pe}from"./react-vendor-CTJUxz_o.js";import{X as fe,ac as be,ad as je,w as Ie,ae as $,C as V,V as z,af as me,S as xe,ag as _e,ah as Re,D as ve,k as te,r as ue,G as De,ai as Oe,E as Me,$ as ze,aj as Ge,s as Ve,z as Be,ak as Ue,al as Fe,u as He,am as $e,F as he,j as ce,f as de,A as qe,x as Ke}from"./ui-vendor-B5gctCDY.js";import{F as Ye}from"./virtual-scroll-Ct-DK5V2.js";import{o as k,_ as re,s as p,n as q,r as K,a as ae,u as Y,b as ge,Z as We}from"./validation-Ao-13y0f.js";import{d as Qe,Q as Je,e as Ze}from"./data-vendor-CdLiokGX.js";import{u as Xe,a as es,R as ss,b as le,B as ts}from"./router-DyCeM9Do.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const l of r)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&n(d)}).observe(document,{childList:!0,subtree:!0});function a(r){const l={};return r.integrity&&(l.integrity=r.integrity),r.referrerPolicy&&(l.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?l.credentials="include":r.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function n(r){if(r.ep)return;r.ep=!0;const l=a(r);fetch(r.href,l)}})();const ye=i.createContext({logs:[],addLog:()=>{},clearLogs:()=>{}});function as({children:s}){const[t,a]=i.useState([]),n=i.useCallback((l,d,g)=>{const b=new Date().toLocaleTimeString("zh-CN",{hour12:!1});a(o=>[...o,{timestamp:b,agentName:l,message:d,type:g}])},[]),r=i.useCallback(()=>{a([])},[]);return e.jsx(ye.Provider,{value:{logs:t,addLog:n,clearLogs:r},children:s})}function rs(){const s=i.useContext(ye);if(!s)throw new Error("useAgentLogs must be used within AgentLogProvider");return s}const ns="modulepreload",ls=function(s){return"/ada-demo/"+s},pe={},E=function(t,a,n){let r=Promise.resolve();if(a&&a.length>0){let b=function(o){return Promise.all(o.map(m=>Promise.resolve(m).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};document.getElementsByTagName("link");const d=document.querySelector("meta[property=csp-nonce]"),g=d?.nonce||d?.getAttribute("nonce");r=b(a.map(o=>{if(o=ls(o),o in pe)return;pe[o]=!0;const m=o.endsWith(".css"),h=m?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${h}`))return;const N=document.createElement("link");if(N.rel=m?"stylesheet":ns,m||(N.as="script"),N.crossOrigin="",N.href=o,g&&N.setAttribute("nonce",g),document.head.appendChild(N),m)return new Promise((c,v)=>{N.addEventListener("load",c),N.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${o}`)))})}))}function l(d){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=d,window.dispatchEvent(g),!g.defaultPrevented)throw d}return r.then(d=>{for(const g of d||[])g.status==="rejected"&&l(g.reason);return t().catch(l)})},is=i.createContext(void 0);function os({children:s}){const[t,a]=i.useState({skills:{},variants:{},bindings:{"product-deconstructor":{agentType:"product-deconstructor",skillIds:[],priorities:{},enabled:!0},"strategy-architect":{agentType:"strategy-architect",skillIds:[],priorities:{},enabled:!0},"critical-challenger":{agentType:"critical-challenger",skillIds:[],priorities:{},enabled:!0},refiner:{agentType:"refiner",skillIds:[],priorities:{},enabled:!0}}}),[n]=i.useState(!1),[r]=i.useState(null),l=i.useCallback(x=>{a(x)},[]),d=i.useCallback(x=>t.skills[x]||null,[t.skills]),g=i.useCallback(x=>{a(f=>({...f,skills:{...f.skills,[x.id]:x}}))},[]),b=i.useCallback(x=>{a(f=>{const u={...f.skills};delete u[x];const j={};return Object.entries(f.bindings).forEach(([w,T])=>{j[w]={...T,skillIds:T.skillIds.filter(B=>B!==x),priorities:{...T.priorities}},delete j[w].priorities[x]}),{...f,skills:u,bindings:j}})},[]),o=i.useCallback(x=>{const f=t.bindings[x];return!f||!f.enabled?[]:f.skillIds.map(u=>t.skills[u]).filter(u=>u!==void 0&&u.enabled).sort((u,j)=>(f.priorities[j.id]||0)-(f.priorities[u.id]||0))},[t.bindings,t.skills]),m=i.useCallback(x=>Object.values(t.skills).filter(f=>f.enabled&&(!f.productCategories||f.productCategories.length===0||f.productCategories.includes(x))),[t.skills]),h=i.useCallback((x,f,u=0)=>{a(j=>{const w=j.bindings[x];return w?{...j,bindings:{...j.bindings,[x]:{...w,skillIds:w.skillIds.includes(f)?w.skillIds:[...w.skillIds,f],priorities:{...w.priorities,[f]:u}}}}:j})},[]),N=i.useCallback((x,f)=>{a(u=>{const j=u.bindings[x];if(!j)return u;const w={...j.priorities};return delete w[f],{...u,bindings:{...u.bindings,[x]:{...j,skillIds:j.skillIds.filter(T=>T!==f),priorities:w}}}})},[]),c=i.useCallback(x=>t.bindings[x]||null,[t.bindings]),v={library:t,updateLibrary:l,getSkill:d,upsertSkill:g,removeSkill:b,getSkillsForAgent:o,getSkillsForCategory:m,bindSkillToAgent:h,unbindSkillFromAgent:N,getAgentBinding:c,loading:n,error:r};return e.jsx(is.Provider,{value:v,children:s})}const vt=i.memo(function({isOpen:t,onClose:a,title:n,children:r,className:l,size:d="lg",...g}){i.useEffect(()=>{const o=m=>{m.key==="Escape"&&t&&a()};return document.addEventListener("keydown",o),()=>document.removeEventListener("keydown",o)},[t,a]),i.useEffect(()=>(t?document.body.style.overflow="hidden":document.body.style.overflow="unset",()=>{document.body.style.overflow="unset"}),[t]);const b=i.useMemo(()=>({sm:"max-w-md",md:"max-w-lg",lg:"max-w-4xl",xl:"max-w-6xl"})[d],[d]);return t?e.jsxs("div",{className:"fixed inset-0 z-50 flex items-center justify-center",children:[e.jsx("div",{className:"absolute inset-0 bg-black/50 backdrop-blur-sm animate-fade-in",onClick:a}),e.jsxs("div",{className:y("relative w-full bg-white rounded-lg shadow-xl animate-slide-in mx-4",b,l),...g,children:[n&&e.jsxs("div",{className:"flex items-center justify-between p-6 border-b",children:[e.jsx("h2",{className:"text-lg font-semibold text-gray-900",children:n}),e.jsx("button",{onClick:a,className:"p-1 hover:bg-gray-100 rounded-md transition-colors","aria-label":"关闭",children:e.jsx(fe,{className:"w-5 h-5 text-gray-500"})})]}),e.jsx("div",{className:"p-6 overflow-auto max-h-[calc(100vh-200px)]",children:r})]})]}):null});function y(...s){return be(je(s))}function S({className:s,children:t,...a}){return e.jsx("div",{className:y("rounded-lg border bg-white text-gray-950 shadow-sm",s),...a,children:t})}function L({className:s,children:t,...a}){return e.jsx("div",{className:y("flex flex-col space-y-1.5 p-6",s),...a,children:t})}function P({className:s,children:t,...a}){return e.jsx("h3",{className:y("text-lg font-semibold leading-none tracking-tight",s),...a,children:t})}function U({className:s,children:t,...a}){return e.jsx("p",{className:y("text-sm text-gray-500",s),...a,children:t})}function A({className:s,children:t,...a}){return e.jsx("div",{className:y("p-6 pt-0",s),...a,children:t})}function I({className:s,variant:t="default",children:a,...n}){const r={default:"bg-blue-500 text-white hover:bg-blue-600",secondary:"bg-gray-100 text-gray-900 hover:bg-gray-200",outline:"border border-gray-200 bg-transparent text-gray-900"};return e.jsx("div",{className:y("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",r[t],s),...n,children:a})}function W({className:s,variant:t="default",size:a="default",children:n,...r}){const l={default:"bg-blue-500 text-white hover:bg-blue-600",outline:"border border-gray-200 bg-transparent hover:bg-gray-100",ghost:"hover:bg-gray-100"},d={default:"h-10 px-4 py-2",sm:"h-9 px-3",lg:"h-11 px-8"};return e.jsx("button",{className:y("inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 disabled:pointer-events-none disabled:opacity-50",l[t],d[a],s),...r,children:n})}function yt({className:s,children:t,...a}){return e.jsx("div",{className:y("overflow-auto",s),...a,children:t})}function Nt({className:s,value:t=0,...a}){return e.jsx("div",{className:y("relative h-2 w-full overflow-hidden rounded-full bg-gray-200",s),...a,children:e.jsx("div",{className:"h-full bg-blue-500 transition-all",style:{width:`${t}%`}})})}const Ne=i.createContext(null);function we(){const s=i.useContext(Ne);if(!s)throw new Error("Tabs components must be used within a Tabs component");return s}function cs({className:s,value:t,onValueChange:a,children:n,...r}){const l={value:t,onValueChange:a};return e.jsx(Ne.Provider,{value:l,children:e.jsx("div",{className:y("",s),"data-value":t,...r,children:n})})}function ds({className:s,children:t,...a}){return e.jsx("div",{className:y("inline-flex h-10 items-center justify-center rounded-md bg-gray-100 p-1 text-gray-500",s),...a,children:t})}function X({className:s,value:t,children:a,disabled:n,...r}){const{value:l,onValueChange:d}=we(),g=t===l,b=()=>{!n&&d&&d(t)};return e.jsx("button",{className:y("inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-white transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-white data-[state=active]:text-gray-950 data-[state=active]:shadow-sm",s),disabled:n,"data-value":t,"data-state":g?"active":void 0,onClick:b,...r,children:a})}function ee({className:s,value:t,children:a,...n}){const{value:r}=we();return t===r?e.jsx("div",{className:y("mt-2 ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2",s),"data-value":t,...n,children:a}):null}function us({className:s,type:t,...a}){return e.jsx("input",{type:t,className:y("flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",s),...a})}function wt({className:s,checked:t,onCheckedChange:a,...n}){const r=l=>{a&&a(l.target.checked)};return e.jsx("input",{type:"checkbox",checked:t,onChange:r,className:y("h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",s),...n})}const Ce=i.createContext(null);function ne(){const s=i.useContext(Ce);if(!s)throw new Error("Select components must be used within a Select component");return s}function ms({value:s="",onValueChange:t,children:a,...n}){const[r,l]=i.useState(!1),d=i.useRef(null),[g,b]=i.useState(new Map),[o,m]=i.useState(s);i.useEffect(()=>{m(s)},[s]),i.useEffect(()=>{const c=v=>{d.current&&!d.current.contains(v.target)&&l(!1)};if(r)return document.addEventListener("mousedown",c),()=>document.removeEventListener("mousedown",c)},[r]);const N={open:r,setOpen:l,value:o,onValueChange:t,selectRef:d,itemLabels:g,registerItem:(c,v)=>{b(x=>new Map(x).set(c,v))}};return e.jsx(Ce.Provider,{value:N,children:e.jsx("div",{ref:d,className:"relative","data-value":s,...n,children:a})})}function xs({className:s,children:t,...a}){const{open:n,setOpen:r}=ne(),l=()=>{r(!n)};return e.jsxs("div",{className:y("flex h-10 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer",s),onClick:l,...a,children:[t,e.jsx(Ie,{className:`h-4 w-4 transition-transform ${n?"rotate-180":""}`})]})}function hs({className:s,placeholder:t,...a}){const{value:n,itemLabels:r}=ne();return e.jsx("div",{className:y("",s),...a,children:n&&r.has(n)?r.get(n):t})}function gs({className:s,children:t,...a}){const{open:n}=ne();return e.jsx("div",{className:y("absolute z-50 min-w-[8rem] mt-1 overflow-hidden rounded-md border bg-white text-gray-950 shadow-md",!n&&"hidden",s),...a,children:t})}function se({className:s,value:t,children:a,...n}){const{onValueChange:r,setOpen:l,registerItem:d}=ne();i.useEffect(()=>{typeof a=="string"&&d(t,a)},[t,a,d]);const g=()=>{r&&r(t),l(!1)};return e.jsx("div",{className:y("relative flex w-full cursor-pointer select-none items-center rounded-sm py-1.5 pl-8 pr-2 text-sm outline-none hover:bg-gray-100 focus:bg-gray-100",s),"data-value":t,onClick:g,...n,children:a})}function Ct({className:s,children:t,...a}){return e.jsx("table",{className:y("w-full caption-bottom text-sm",s),...a,children:t})}function St({className:s,children:t,...a}){return e.jsx("thead",{className:y("[&_tr]:border-b",s),...a,children:t})}function kt({className:s,children:t,...a}){return e.jsx("tbody",{className:y("[&_tr:last-child]:border-0",s),...a,children:t})}function At({className:s,children:t,...a}){return e.jsx("tr",{className:y("border-b transition-colors hover:bg-gray-50",s),...a,children:t})}function Et({className:s,children:t,...a}){return e.jsx("th",{className:y("h-12 px-4 text-left align-middle font-medium text-gray-900 [&:has([role=checkbox])]:pr-0",s),...a,children:t})}function Tt({className:s,children:t,...a}){return e.jsx("td",{className:y("p-4 align-middle [&:has([role=checkbox])]:pr-0",s),...a,children:t})}function Lt({className:s,children:t,...a}){return e.jsx("div",{className:y("relative w-full rounded-lg border border-blue-200 bg-blue-50 p-4",s),...a,children:t})}function Pt({className:s,children:t,...a}){return e.jsx("div",{className:y("text-sm",s),...a,children:t})}function G(...s){return be(je(s))}const ps=({index:s,style:t,data:a})=>{const n=a.projects[s],{onProjectClick:r,viewMode:l,getStatusBadge:d,calculateProgress:g,formatDate:b}=a,o=g(n);return e.jsx("div",{style:t,className:`p-4 hover:bg-gray-50 transition-colors border-b border-gray-100 cursor-pointer ${l==="list"?"":"hover:shadow-md"}`,onClick:()=>r(n),children:l==="list"?e.jsxs("div",{className:"grid grid-cols-12 gap-4 items-center",children:[e.jsxs("div",{className:"col-span-4",children:[e.jsx("h3",{className:"font-semibold text-gray-900",children:n.name}),e.jsxs("p",{className:"text-sm text-gray-600",children:[n.productName," · ",n.regionName]})]}),e.jsxs("div",{className:"col-span-3",children:[e.jsxs("div",{className:"flex justify-between text-sm mb-1",children:[e.jsx("span",{className:"text-gray-600",children:"进度"}),e.jsxs("span",{className:"font-medium",children:[o,"%"]})]}),e.jsx("div",{className:"w-full bg-gray-200 rounded-full h-2",children:e.jsx("div",{className:"bg-blue-500 h-2 rounded-full transition-all",style:{width:`${o}%`}})})]}),e.jsx("div",{className:"col-span-2",children:d(n.status)}),e.jsx("div",{className:"col-span-2 text-sm text-gray-600",children:n.metrics&&e.jsxs("div",{children:[e.jsxs("div",{children:[n.metrics.agentIterations," 次迭代"]}),e.jsxs("div",{className:"text-xs text-gray-500",children:[Math.round(n.metrics.timeSpent/60)," 分钟"]})]})}),e.jsx("div",{className:"col-span-1 text-sm text-gray-500",children:b(n.updatedAt)})]}):e.jsxs("div",{className:"flex items-start justify-between",children:[e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[e.jsx("h3",{className:"font-semibold text-gray-900 truncate",children:n.name}),d(n.status)]}),e.jsxs("p",{className:"text-sm text-gray-600 mb-2",children:[n.productName," · ",n.regionName]}),e.jsxs("div",{className:"mb-2",children:[e.jsxs("div",{className:"flex justify-between text-sm mb-1",children:[e.jsx("span",{className:"text-gray-600",children:"进度"}),e.jsxs("span",{className:"font-medium",children:[o,"%"]})]}),e.jsx("div",{className:"w-full bg-gray-200 rounded-full h-1.5",children:e.jsx("div",{className:"bg-blue-500 h-1.5 rounded-full transition-all",style:{width:`${o}%`}})})]}),e.jsxs("div",{className:"flex flex-wrap gap-1",children:[n.phases.slice(0,3).map((m,h)=>e.jsx(I,{variant:m.status==="completed"?"default":"outline",className:"text-xs",children:m.name},h)),n.phases.length>3&&e.jsxs(I,{variant:"outline",className:"text-xs",children:["+",n.phases.length-3]})]})]}),e.jsx("div",{className:"text-xs text-gray-500 ml-4",children:b(n.updatedAt)})]})})};function fs({projects:s,filteredProjects:t,onProjectClick:a,viewMode:n}){const r=n==="list"?80:100,l=Math.min(600,window.innerHeight*.6),o={onProjectClick:a||(()=>{}),viewMode:n,getStatusBadge:m=>{const h={in_progress:{label:"进行中",className:"bg-blue-100 text-blue-700 border-blue-200",icon:e.jsx(z,{className:"w-3 h-3"})},completed:{label:"已完成",className:"bg-green-100 text-green-700 border-green-200",icon:e.jsx(V,{className:"w-3 h-3"})},archived:{label:"已归档",className:"bg-gray-100 text-gray-700 border-gray-200",icon:e.jsx($,{className:"w-3 h-3"})}},{label:N,className:c,icon:v}=h[m];return e.jsx(I,{variant:"outline",className:G("border",c),children:e.jsxs("span",{className:"flex items-center gap-1",children:[v,N]})})},calculateProgress:m=>{const h=m.phases.filter(N=>N.status==="completed").length;return Math.round(h/m.phases.length*100)},formatDate:m=>m.toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"})};return e.jsxs("div",{className:"rounded-lg border border-gray-200 overflow-hidden",children:[e.jsx("div",{className:"bg-gray-50 px-4 py-3 border-b border-gray-200",children:e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("h3",{className:"font-medium text-gray-900",children:["项目列表 (",t.length," / ",s.length,")"]})})}),t.length>0?e.jsx(Ye,{height:l,itemCount:t.length,itemSize:r,itemData:{projects:t,...o},width:"100%",children:ps}):e.jsxs("div",{className:"p-12 text-center bg-white",children:[e.jsx("div",{className:"text-gray-400 mb-4",children:e.jsx($,{className:"w-12 h-12 mx-auto"})}),e.jsx("h3",{className:"text-lg font-medium text-gray-900 mb-2",children:"未找到匹配的项目"}),e.jsx("p",{className:"text-sm text-gray-600",children:"请调整搜索条件或筛选器"})]})]})}function bs({projects:s,isLoading:t=!1,onProjectClick:a,useVirtualScroll:n=!1}){if(t)return e.jsx("div",{className:"py-8 text-center text-gray-500",children:"加载中..."});const[r,l]=i.useState(""),[d,g]=i.useState("all"),[b,o]=i.useState("grid"),m=i.useMemo(()=>s.filter(u=>{const j=r===""||u.name.toLowerCase().includes(r.toLowerCase())||u.productName.toLowerCase().includes(r.toLowerCase())||u.regionName.toLowerCase().includes(r.toLowerCase()),w=d==="all"||u.status===d;return j&&w}),[s,r,d]),h=i.useMemo(()=>{const u=new Date,j=new Date(u.getTime()-720*60*60*1e3);return{total:s.length,inProgress:s.filter(w=>w.status==="in_progress").length,completedThisMonth:s.filter(w=>w.status==="completed"&&w.completedAt&&w.completedAt>=j).length,archived:s.filter(w=>w.status==="archived").length}},[s]),N=u=>{const j={in_progress:{label:"进行中",className:"bg-blue-100 text-blue-700 border-blue-200",icon:e.jsx(z,{className:"w-3 h-3"})},completed:{label:"已完成",className:"bg-green-100 text-green-700 border-green-200",icon:e.jsx(V,{className:"w-3 h-3"})},archived:{label:"已归档",className:"bg-gray-100 text-gray-700 border-gray-200",icon:e.jsx($,{className:"w-3 h-3"})}},{label:w,className:T,icon:B}=j[u];return e.jsx(I,{variant:"outline",className:G("border",T),children:e.jsxs("span",{className:"flex items-center gap-1",children:[B,w]})})},c=u=>{const j=u.phases.filter(w=>w.status==="completed").length;return Math.round(j/u.phases.length*100)},v=u=>u.toLocaleDateString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit"}),x=u=>e.jsxs(S,{className:"p-4 hover:shadow-md transition-shadow cursor-pointer",onClick:()=>a?.(u),children:[e.jsxs("div",{className:"flex items-start justify-between mb-3",children:[e.jsxs("div",{className:"flex-1",children:[e.jsx("h3",{className:"font-semibold text-lg text-gray-900 mb-1",children:u.name}),e.jsxs("p",{className:"text-sm text-gray-600",children:[u.productName," · ",u.regionName]})]}),N(u.status)]}),e.jsxs("div",{className:"mb-3",children:[e.jsxs("div",{className:"flex justify-between text-sm mb-1",children:[e.jsx("span",{className:"text-gray-600",children:"执行进度"}),e.jsxs("span",{className:"font-medium",children:[c(u),"%"]})]}),e.jsx("div",{className:"w-full bg-gray-200 rounded-full h-2",children:e.jsx("div",{className:"bg-blue-500 h-2 rounded-full transition-all",style:{width:`${c(u)}%`}})})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 mb-3",children:[u.phases.slice(0,3).map((j,w)=>e.jsx(I,{variant:j.status==="completed"?"default":"outline",className:"text-xs",children:j.name},w)),u.phases.length>3&&e.jsxs(I,{variant:"outline",className:"text-xs",children:["+",u.phases.length-3]})]}),e.jsxs("div",{className:"flex justify-between items-center pt-3 border-t border-gray-100 text-xs text-gray-500",children:[e.jsxs("span",{children:["创建于 ",v(u.createdAt)]}),e.jsxs("span",{children:["更新于 ",v(u.updatedAt)]})]})]},u.id),f=u=>e.jsx(S,{className:"p-4 hover:shadow-md transition-shadow cursor-pointer",onClick:()=>a?.(u),children:e.jsxs("div",{className:"grid grid-cols-12 gap-4 items-center",children:[e.jsxs("div",{className:"col-span-4",children:[e.jsx("h3",{className:"font-semibold text-gray-900",children:u.name}),e.jsxs("p",{className:"text-sm text-gray-600",children:[u.productName," · ",u.regionName]})]}),e.jsxs("div",{className:"col-span-3",children:[e.jsxs("div",{className:"flex justify-between text-sm mb-1",children:[e.jsx("span",{className:"text-gray-600",children:"进度"}),e.jsxs("span",{className:"font-medium",children:[c(u),"%"]})]}),e.jsx("div",{className:"w-full bg-gray-200 rounded-full h-2",children:e.jsx("div",{className:"bg-blue-500 h-2 rounded-full transition-all",style:{width:`${c(u)}%`}})})]}),e.jsx("div",{className:"col-span-2",children:N(u.status)}),e.jsx("div",{className:"col-span-2 text-sm text-gray-600",children:u.metrics&&e.jsxs("div",{children:[e.jsxs("div",{children:[u.metrics.agentIterations," 次迭代"]}),e.jsxs("div",{className:"text-xs text-gray-500",children:[Math.round(u.metrics.timeSpent/60)," 分钟"]})]})}),e.jsx("div",{className:"col-span-1 text-sm text-gray-500",children:v(u.updatedAt)})]})},u.id);return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-4 gap-4",children:[e.jsx(S,{className:"p-4",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-2xl font-bold text-gray-900",children:h.total}),e.jsx("div",{className:"text-sm text-gray-600 mt-1",children:"总项目数"})]}),e.jsx("div",{className:"w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center",children:e.jsx(me,{className:"w-6 h-6 text-blue-600"})})]})}),e.jsx(S,{className:"p-4",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-2xl font-bold text-blue-600",children:h.inProgress}),e.jsx("div",{className:"text-sm text-gray-600 mt-1",children:"进行中"})]}),e.jsx("div",{className:"w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center",children:e.jsx(z,{className:"w-6 h-6 text-blue-600"})})]})}),e.jsx(S,{className:"p-4",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-2xl font-bold text-green-600",children:h.completedThisMonth}),e.jsx("div",{className:"text-sm text-gray-600 mt-1",children:"本月完成"})]}),e.jsx("div",{className:"w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center",children:e.jsx(V,{className:"w-6 h-6 text-green-600"})})]})}),e.jsx(S,{className:"p-4",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-2xl font-bold text-gray-600",children:h.archived}),e.jsx("div",{className:"text-sm text-gray-600 mt-1",children:"已归档"})]}),e.jsx("div",{className:"w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center",children:e.jsx($,{className:"w-6 h-6 text-gray-600"})})]})})]}),e.jsx(S,{className:"p-4",children:e.jsxs("div",{className:"flex gap-4 items-center flex-wrap",children:[e.jsxs("div",{className:"flex-1 min-w-[200px] relative",children:[e.jsx(xe,{className:"absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400"}),e.jsx(us,{placeholder:"搜索项目名称、产品或区域...",value:r,onChange:u=>l(u.target.value),className:"pl-10"})]}),e.jsxs("div",{className:"flex gap-2 items-center",children:[e.jsxs(ms,{value:d,onValueChange:u=>g(u),children:[e.jsx(xs,{className:"w-[140px]",children:e.jsx(hs,{placeholder:"状态筛选"})}),e.jsxs(gs,{children:[e.jsx(se,{value:"all",children:"全部状态"}),e.jsx(se,{value:"in_progress",children:"进行中"}),e.jsx(se,{value:"completed",children:"已完成"}),e.jsx(se,{value:"archived",children:"已归档"})]})]}),e.jsxs("div",{className:"flex border border-gray-200 rounded-md",children:[e.jsx(W,{variant:b==="grid"?"default":"ghost",size:"sm",onClick:()=>o("grid"),className:"rounded-r-none",children:e.jsx(me,{className:"w-4 h-4"})}),e.jsx(W,{variant:b==="list"?"default":"ghost",size:"sm",onClick:()=>o("list"),className:"rounded-l-none",children:e.jsx(_e,{className:"w-4 h-4"})})]})]})]})}),e.jsxs("div",{className:"text-sm text-gray-600",children:["显示 ",m.length," 个项目，共 ",s.length," 个"]}),m.length>0?n?e.jsx(fs,{projects:s,filteredProjects:m,onProjectClick:a,viewMode:b}):b==="grid"?e.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4",children:m.map(x)}):e.jsx("div",{className:"space-y-3",children:m.map(f)}):e.jsxs(S,{className:"p-12 text-center",children:[e.jsx("div",{className:"text-gray-400 mb-4",children:e.jsx(xe,{className:"w-12 h-12 mx-auto"})}),e.jsx("h3",{className:"text-lg font-medium text-gray-900 mb-2",children:"未找到匹配的项目"}),e.jsx("p",{className:"text-sm text-gray-600 mb-4",children:r||d!=="all"?"尝试调整搜索条件或筛选器":"项目中还没有内容"})]})]})}function js({project:s,onBack:t}){const[a,n]=i.useState("overview"),r=()=>{const c={in_progress:{label:"进行中",className:"bg-blue-100 text-blue-700 border-blue-200",icon:e.jsx(z,{className:"w-4 h-4"})},completed:{label:"已完成",className:"bg-green-100 text-green-700 border-green-200",icon:e.jsx(V,{className:"w-4 h-4"})},archived:{label:"已归档",className:"bg-gray-100 text-gray-700 border-gray-200",icon:e.jsx($,{className:"w-4 h-4"})}},{label:v,className:x,icon:f}=c[s.status];return e.jsx(I,{variant:"outline",className:G("border px-3 py-1",x),children:e.jsxs("span",{className:"flex items-center gap-2",children:[f,v]})})},l=c=>c?c.toLocaleDateString("zh-CN",{year:"numeric",month:"long",day:"numeric",hour:"2-digit",minute:"2-digit"}):"-",d=c=>c?`${Math.round(c/60)} 分钟`:"-",g=c=>{const v={pending:{label:"待开始",className:"bg-gray-100 text-gray-700"},in_progress:{label:"进行中",className:"bg-blue-100 text-blue-700"},completed:{label:"已完成",className:"bg-green-100 text-green-700"}},{label:x,className:f}=v[c.status];return e.jsx(I,{className:G("text-xs",f),children:x})},b=()=>{if(!s.phases.length)return 0;const c=s.phases.filter(v=>v.status==="completed").length;return Math.round(c/s.phases.length*100)},o=()=>e.jsxs("div",{className:"space-y-6",children:[e.jsxs(S,{children:[e.jsx(L,{children:e.jsx(P,{children:"项目信息"})}),e.jsx(A,{children:e.jsxs("div",{className:"grid grid-cols-2 gap-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-gray-600 mb-1",children:"产品"}),e.jsx("div",{className:"font-medium",children:s.productName})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-gray-600 mb-1",children:"目标区域"}),e.jsx("div",{className:"font-medium",children:s.regionName})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-gray-600 mb-1",children:"策略方案"}),e.jsx("div",{className:"font-medium",children:s.strategy})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-sm text-gray-600 mb-1",children:"状态"}),e.jsx("div",{children:r()})]})]})})]}),e.jsxs(S,{children:[e.jsx(L,{children:e.jsx(P,{children:"执行进度"})}),e.jsxs(A,{children:[e.jsxs("div",{className:"mb-4",children:[e.jsxs("div",{className:"flex justify-between text-sm mb-2",children:[e.jsx("span",{className:"text-gray-600",children:"总体进度"}),e.jsxs("span",{className:"font-semibold",children:[b(),"%"]})]}),e.jsx("div",{className:"w-full bg-gray-200 rounded-full h-3",children:e.jsx("div",{className:"bg-blue-500 h-3 rounded-full transition-all",style:{width:`${b()}%`}})})]}),e.jsx("div",{className:"space-y-3",children:s.phases.map((c,v)=>e.jsxs("div",{className:"flex items-center justify-between p-3 bg-gray-50 rounded-lg",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm font-medium text-blue-700",children:v+1}),e.jsxs("div",{children:[e.jsx("div",{className:"font-medium",children:c.name}),c.duration&&e.jsxs("div",{className:"text-xs text-gray-500",children:["耗时 ",d(c.duration)]})]})]}),g(c)]},v))})]})]}),s.metrics&&e.jsxs(S,{children:[e.jsx(L,{children:e.jsx(P,{children:"执行指标"})}),e.jsx(A,{children:e.jsxs("div",{className:"grid grid-cols-3 gap-4",children:[e.jsxs("div",{className:"text-center p-4 bg-blue-50 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-blue-600",children:s.metrics.agentIterations}),e.jsx("div",{className:"text-sm text-gray-600 mt-1",children:"Agent 迭代次数"})]}),e.jsxs("div",{className:"text-center p-4 bg-green-50 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-green-600",children:d(s.metrics.timeSpent)}),e.jsx("div",{className:"text-sm text-gray-600 mt-1",children:"总耗时"})]}),e.jsxs("div",{className:"text-center p-4 bg-purple-50 rounded-lg",children:[e.jsx("div",{className:"text-2xl font-bold text-purple-600",children:s.metrics.userSatisfaction||"-"}),e.jsx("div",{className:"text-sm text-gray-600 mt-1",children:"用户满意度"})]})]})})]})]}),m=()=>e.jsx("div",{className:"space-y-6",children:e.jsxs(S,{children:[e.jsxs(L,{children:[e.jsx(P,{children:"阶段执行详情"}),e.jsx(U,{children:"各阶段的执行过程和时间线"})]}),e.jsx(A,{children:e.jsxs("div",{className:"relative",children:[e.jsx("div",{className:"absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"}),e.jsx("div",{className:"space-y-6",children:s.phases.map((c,v)=>e.jsxs("div",{className:"relative pl-12",children:[e.jsx("div",{className:G("absolute left-2.5 w-3 h-3 rounded-full border-2",c.status==="completed"&&"bg-green-500 border-green-500",c.status==="in_progress"&&"bg-blue-500 border-blue-500",c.status==="pending"&&"bg-white border-gray-300")}),e.jsxs(S,{className:"p-4",children:[e.jsxs("div",{className:"flex items-start justify-between mb-2",children:[e.jsxs("div",{children:[e.jsx("h4",{className:"font-semibold text-lg",children:c.name}),c.duration&&e.jsxs("p",{className:"text-sm text-gray-600",children:["执行时间: ",d(c.duration)]})]}),g(c)]}),c.status==="completed"&&e.jsx("div",{className:"mt-3 p-3 bg-green-50 rounded-lg border border-green-200",children:e.jsx("p",{className:"text-sm text-green-800",children:"该阶段已成功完成，所有 Agent 协作任务均已执行"})}),c.status==="in_progress"&&e.jsx("div",{className:"mt-3 p-3 bg-blue-50 rounded-lg border border-blue-200",children:e.jsx("p",{className:"text-sm text-blue-800",children:"该阶段正在执行中，Agent 正在处理相关任务"})}),c.status==="pending"&&e.jsx("div",{className:"mt-3 p-3 bg-gray-50 rounded-lg border border-gray-200",children:e.jsx("p",{className:"text-sm text-gray-600",children:"该阶段待开始，需要前置阶段完成后才能启动"})})]})]},v))})]})})]})}),h=()=>e.jsxs("div",{className:"space-y-6",children:[s.outputs.coreConcept&&e.jsxs(S,{children:[e.jsx(L,{children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsx(P,{children:"核心概念"}),e.jsxs(W,{variant:"outline",size:"sm",children:[e.jsx(ve,{className:"w-4 h-4 mr-2"}),"导出"]})]})}),e.jsx(A,{children:e.jsx("div",{className:"p-4 bg-blue-50 rounded-lg border border-blue-200",children:e.jsx("p",{className:"text-gray-900",children:s.outputs.coreConcept})})})]}),s.outputs.selectedMessages&&s.outputs.selectedMessages.length>0&&e.jsxs(S,{children:[e.jsxs(L,{children:[e.jsx(P,{children:"选定信息"}),e.jsx(U,{children:"用于市场营销的核心信息点"})]}),e.jsx(A,{children:e.jsx("div",{className:"space-y-3",children:s.outputs.selectedMessages.map((c,v)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-gray-50 rounded-lg",children:[e.jsx("div",{className:"w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center text-sm font-medium flex-shrink-0",children:v+1}),e.jsx("p",{className:"text-gray-900 flex-1",children:c})]},v))})})]}),s.outputs.localizationAdaptations&&s.outputs.localizationAdaptations.length>0&&e.jsxs(S,{children:[e.jsxs(L,{children:[e.jsx(P,{children:"本地化适配"}),e.jsx(U,{children:"针对目标市场的本地化调整建议"})]}),e.jsx(A,{children:e.jsx("div",{className:"space-y-3",children:s.outputs.localizationAdaptations.map((c,v)=>e.jsxs("div",{className:"flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200",children:[e.jsx(te,{className:"w-5 h-5 text-green-600 flex-shrink-0 mt-0.5"}),e.jsx("p",{className:"text-gray-900 flex-1",children:c})]},v))})})]}),s.outputs.finalRecommendations&&e.jsxs(S,{children:[e.jsxs(L,{children:[e.jsx(P,{children:"最终建议"}),e.jsx(U,{children:"基于 Agent 协作的综合建议"})]}),e.jsx(A,{children:e.jsx("div",{className:"p-4 bg-purple-50 rounded-lg border border-purple-200",children:e.jsx("p",{className:"text-gray-900 whitespace-pre-wrap",children:s.outputs.finalRecommendations})})})]})]}),N=()=>e.jsx("div",{className:"space-y-4",children:e.jsxs(S,{children:[e.jsxs(L,{children:[e.jsx(P,{children:"操作日志"}),e.jsx(U,{children:"记录所有系统、Agent 和用户操作"})]}),e.jsx(A,{children:e.jsx("div",{className:"space-y-4",children:s.activityLogs.map((c,v)=>e.jsxs("div",{className:"relative",children:[v<s.activityLogs.length-1&&e.jsx("div",{className:"absolute left-4 top-8 bottom-0 w-0.5 bg-gray-200"}),e.jsxs("div",{className:"flex items-start gap-4",children:[e.jsxs("div",{className:G("w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0",c.type==="system"&&"bg-blue-100",c.type==="agent"&&"bg-green-100",c.type==="user"&&"bg-purple-100"),children:[c.type==="system"&&e.jsx(z,{className:"w-4 h-4 text-blue-600"}),c.type==="agent"&&e.jsx(V,{className:"w-4 h-4 text-green-600"}),c.type==="user"&&e.jsx(te,{className:"w-4 h-4 text-purple-600"})]}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsx("p",{className:"font-medium text-gray-900",children:c.source}),e.jsx("p",{className:"text-xs text-gray-500",children:l(c.timestamp)})]}),e.jsx("p",{className:"text-sm text-gray-700",children:c.message}),c.details&&e.jsx("div",{className:"mt-2 p-3 bg-gray-50 rounded-lg",children:e.jsx("pre",{className:"text-xs text-gray-600 whitespace-pre-wrap",children:JSON.stringify(c.details,null,2)})})]})]})]},c.id))})})]})});return e.jsxs("div",{className:"space-y-6",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsxs(W,{variant:"ghost",size:"sm",onClick:t,className:"gap-2",children:[e.jsx(Re,{className:"w-4 h-4"}),"返回列表"]}),e.jsxs("div",{className:"flex-1",children:[e.jsx("h1",{className:"text-2xl font-bold text-gray-900",children:s.name}),e.jsxs("p",{className:"text-sm text-gray-600 mt-1",children:[s.productName," · ",s.regionName]})]}),r()]}),e.jsx(S,{children:e.jsx(A,{className:"pt-6",children:e.jsxs("div",{className:"grid grid-cols-3 gap-6 text-sm",children:[e.jsxs("div",{children:[e.jsx("div",{className:"text-gray-600 mb-1",children:"创建时间"}),e.jsx("div",{className:"font-medium",children:l(s.createdAt)})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-gray-600 mb-1",children:"更新时间"}),e.jsx("div",{className:"font-medium",children:l(s.updatedAt)})]}),e.jsxs("div",{children:[e.jsx("div",{className:"text-gray-600 mb-1",children:"完成时间"}),e.jsx("div",{className:"font-medium",children:l(s.completedAt)})]})]})})}),e.jsxs(cs,{value:a,onValueChange:n,children:[e.jsxs(ds,{className:"grid w-full grid-cols-4",children:[e.jsx(X,{value:"overview",children:"概览"}),e.jsx(X,{value:"execution",children:"执行过程"}),e.jsx(X,{value:"outputs",children:"产出结果"}),e.jsx(X,{value:"activity",children:"操作日志"})]}),e.jsx(ee,{value:"overview",className:"mt-6",children:o()}),e.jsx(ee,{value:"execution",className:"mt-6",children:m()}),e.jsx(ee,{value:"outputs",className:"mt-6",children:h()}),e.jsx(ee,{value:"activity",className:"mt-6",children:N()})]})]})}var Q=(s=>(s.ANALYSIS="analysis",s.STRATEGY="strategy",s.VALIDATION="validation",s.LOCALIZATION="localization",s.OPTIMIZATION="optimization",s))(Q||{}),_=(s=>(s.PRODUCT_DECONSTRUCTOR="product-deconstructor",s.MARKET_INTELLIGENCE="market-intelligence",s.GTM_STRATEGIST="gtm-strategist",s.CRITICAL_THINKER="critical-thinker",s))(_||{}),J=(s=>(s.GLOBAL="global",s.REGION="region",s.SCENARIO="scenario",s))(J||{});const vs={metadata:{id:"preset-product-feature-analysis",name:"产品特征深度分析",description:"对产品功能进行全面深度分析，识别核心竞争力、差异化优势以及潜在改进空间。通过多维度评估框架，系统化地解构产品特征。",category:Q.ANALYSIS,agentTypes:[_.PRODUCT_DECONSTRUCTOR,_.CRITICAL_THINKER],productCategories:["智能家电","消费电子","家居用品","厨房电器"],targetRegions:["全球","中国大陆","北美","欧洲"],priceRange:{min:100,max:1e4,currency:"CNY"},version:"1.0.0",createdAt:new Date("2025-01-15"),updatedAt:new Date("2025-01-15")},definition:{coreCapability:`## 产品特征深度分析能力

本技能提供系统化的产品功能分析框架，能够：

1. **特征识别与分类**：自动识别并分类产品的核心功能、辅助功能、差异化功能
2. **竞争力评估**：基于市场基准，评估各功能的市场竞争力水平
3. **用户体验分析**：从用户视角评估功能的易用性、实用性和创新性
4. **技术可行性评估**：分析技术实现难度和成熟度
5. **商业价值量化**：估算每个功能对产品整体价值的贡献度

适用场景：
- 新产品发布前的功能清单梳理
- 竞品功能对比分析
- 产品迭代规划中的功能优先级排序
- 产品定位和卖点提炼`,workflow:`## 标准分析流程

### 阶段 1: 信息收集 (5-10 分钟)
1. 收集产品完整功能列表（规格书、官网、说明书）
2. 收集竞品功能对比数据
3. 收集用户反馈和评价数据

### 阶段 2: 特征分类 (10-15 分钟)
1. **核心特征**：产品存在的基础功能（如冰箱的制冷功能）
2. **增强特征**：提升用户体验的功能（如智能控制）
3. **差异化特征**：区别于竞品的独特功能（如专利技术）
4. **潜在特征**：未来可以开发的功能方向

### 阶段 3: 多维度评估 (15-20 分钟)
对每个特征进行五维度打分（1-10分）：
- **创新性**：技术或应用的创新程度
- **实用性**：解决实际问题的能力
- **稀缺性**：市场竞品的拥有情况
- **成熟度**：技术实现的稳定程度
- **可传播性**：用户理解和传播的难易度

### 阶段 4: 综合分析输出 (10 分钟)
1. 生成特征竞争力矩阵
2. 标识核心卖点和差异化优势
3. 提出功能改进建议
4. 输出 GTM 策略建议`,keyPrinciples:["客观性原则：基于事实和数据进行分析，避免主观臆断","系统性原则：全面覆盖产品功能，不遗漏重要特征","对比性原则：所有评估都应基于市场竞品基准","用户视角原则：始终从最终用户角度评估功能价值","可量化原则：尽可能量化分析结果，便于决策","动态性原则：考虑技术演进和市场变化的影响"],examples:[`## 示例 1: 智能冰箱产品分析

**产品**: 某品牌智能对开门冰箱

**核心特征识别**:
- 制冷系统（双循环、变频压缩机）
- 储物空间（总容量 520L，分区设计）
- 智能控制（手机 App 控制、语音控制）
- 保鲜技术（真空保鲜、湿度控制）
- 节能技术（一级能效、智能变频）

**竞争力评估**:
| 特征 | 创新性 | 实用性 | 稀缺性 | 成熟度 | 可传播性 | 综合得分 |
|------|--------|--------|--------|--------|----------|----------|
| 真空保鲜 | 9 | 8 | 8 | 7 | 8 | 8.0 |
| 智能控制 | 7 | 6 | 5 | 9 | 9 | 6.8 |
| 变频压缩机 | 5 | 9 | 3 | 10 | 5 | 6.4 |

**GTM 建议**:
- 主推卖点：真空保鲜技术（差异化优势明显）
- 次要卖点：大容量 + 一级能效（实用性强）
- 智能功能作为辅助卖点，不作为核心差异化`,`## 示例 2: 扫地机器人产品分析

**产品**: 某品牌激光导航扫地机器人

**特征分类**:
- **核心特征**: 清洁能力（吸力 2700Pa）、导航系统（LDS 激光）
- **增强特征**: 智能分区、禁区设置、定时清扫
- **差异化特征**: AI 视觉识别（避障、宠物识别）、自动集尘
- **待开发特征**: 拖地自动清洗、自动倒垃圾

**关键洞察**:
1. AI 视觉识别是最大差异化优势（稀缺性得分 9）
2. 吸力参数虽然高，但与竞品差距不大（稀缺性得分 4）
3. 自动集尘功能实用性强，但技术门槛低（稀缺性得分 5）

**GTM 建议**:
- 核心传播点：AI 智能识别，看得见的智能
- 场景化营销：宠物家庭、有小孩的家庭
- 价格定位：中高端（3000-4000 元）`]},config:{parameters:{analysisDepth:{type:"string",description:"分析深度级别",default:"standard",required:!1,validation:{options:["quick","standard","comprehensive"]}},includeCompetitorAnalysis:{type:"boolean",description:"是否包含竞品对比分析",default:!0,required:!1},scoringWeight:{type:"object",description:"各维度权重配置",default:{innovation:.2,practicality:.25,scarcity:.25,maturity:.15,communicability:.15},required:!1}},weights:{featureCompleteness:.3,competitiveAdvantage:.4,userValue:.3},rules:[]},inheritance:{modificationLevel:J.GLOBAL}},ys={metadata:{id:"preset-se-asia-adaptation",name:"东南亚市场适配策略",description:"针对东南亚市场的本地化策略制定，涵盖文化适配、渠道选择、定价策略、合规要求等关键维度。支持印尼、泰国、越南、马来西亚、菲律宾、新加坡等主要国家。",category:Q.LOCALIZATION,agentTypes:[_.GTM_STRATEGIST,_.MARKET_INTELLIGENCE],productCategories:["消费电子","智能家电","家居用品","美妆护肤"],targetRegions:["印尼","泰国","越南","马来西亚","菲律宾","新加坡"],priceRange:{min:50,max:5e3,currency:"CNY"},version:"1.2.0",createdAt:new Date("2025-01-10"),updatedAt:new Date("2025-01-20")},definition:{coreCapability:`## 东南亚市场本地化能力

本技能提供专业的东南亚市场本地化策略框架，深度覆盖：

1. **文化适配**：宗教习俗、节日营销、语言本地化、色彩和符号偏好
2. **渠道策略**：电商生态（Shopee, Lazada, Tokopedia）、线下零售、社交电商
3. **定价策略**：购买力分析、价格敏感度、分期付款需求
4. **合规要求**：认证标准（Halal, SNI, TISI）、进口关税、数据隐私
5. **物流配送**：岛屿物流挑战、最后一公里解决方案

国家特色覆盖：
- **印尼**：穆斯林市场、Halal 认证必需、价格敏感
- **泰国**：佛教文化、节日营销重要、社交媒体活跃
- **越南**：年轻化市场、快速移动通信普及、中低价位偏好
- **马来西亚**：多元文化、中高收入、线上线下融合
- **菲律宾**：英语普及、电商快速发展、社交媒体重度用户
- **新加坡**：高端市场、品质导向、成熟零售体系`,workflow:`## 本地化策略制定流程

### 阶段 1: 市场调研 (2-3 小时)
1. **宏观环境**：GDP、人均收入、互联网渗透率、电商增长率
2. **文化分析**：宗教构成、主要节日、消费习惯、禁忌事项
3. **竞争格局**：主要竞品、价格区间、市场份额
4. **渠道调研**：主流平台、费用结构、入驻要求

### 阶段 2: 文化适配设计 (1-2 小时)
1. **宗教适配**：
   - 检查产品是否符合 Halal 标准（印尼、马来西亚）
   - 避免宗教禁忌元素
   - 考虑节日营销时机（Ramadan, Songkran, Lunar New Year）

2. **语言本地化**：
   - 产品描述翻译（印尼语、泰语、越南语等）
   - 注意文化差异的表达方式
   - 避免直译导致的误解

3. **视觉设计适配**：
   - 色彩偏好（金色=繁荣，红色=幸运）
   - 模特选择（本地化面孔、多样化）
   - 包装设计（考虑本地审美）

### 阶段 3: 渠道与定价策略 (1-2 小时)
1. **渠道选择**：
   - 电商优先：Shopee, Lazada（跨境首选）
   - 社交电商：TikTok Shop, Instagram Shopping
   - 线下渠道：当地经销商、零售连锁

2. **定价策略**：
   - 购买力定价法：参考当地人均可支配收入
   - 竞争导向定价：分析竞品价格区间
   - 分期付款：考虑是否提供 0% 分期

### 阶段 4: 合规与物流 (1 小时)
1. **认证清单**：
   - 印尼：Halal, SNI (强制)
   - 泰国：TISI 认证
   - 越南：质量声明 (QCVN)
   - 马来西亚：SIRIM, Halal

2. **物流方案**：
   - 评估物流时效要求
   - 选择第三方物流 (3PL) 合作伙伴
   - 计算物流成本占比

### 阶段 5: 策略整合输出 (30 分钟)
生成完整的 GTM 本地化策略文档，包含：
- 市场进入优先级排序
- 分阶段实施路线图
- 预算分配建议
- KPI 和监控指标`,keyPrinciples:["本地化优先原则：尊重当地文化，避免直接复制中国策略","渐进式渗透原则：先单一国家验证，再扩展到整个区域","合作伙伴原则：依靠本地合作伙伴加速市场进入","灵活定价原则：根据不同国家购买力差异化定价","社交驱动原则：利用社交媒体和 KOL 营销","合规先行原则：提前完成认证，避免合规风险"],examples:[`## 示例 1: 智能扫地机器人进入印尼市场

**产品**: 3000 元价位激光导航扫地机器人

**文化适配要点**:
1. **Halal 认证**：虽然产品本身不需要，但营销材料需符合伊斯兰教义
2. **语言**：提供印尼语产品手册和 App 界面
3. **节日营销**：重点投入 Ramadan 期间营销（斋月前清洁需求激增）

**渠道策略**:
- **首选**: Shopee Indonesia (最大电商平台，42% 市场份额)
- **次选**: Tokopedia (本土平台，用户信任度高)
- **社交**: TikTok Shop (短视频演示清洁效果)

**定价调整**:
- 原价 3000 元 → 约 6,500,000 印尼盾
- 考虑印尼消费者价格敏感，推出 12 期 0% 分期
- 月供约 540,000 印尼盾（可接受范围）

**合规要点**:
- 进口关税：约 10-15%
- SDP1 认证（电子设备强制认证）
- 印尼语标签要求

**营销策略**:
- 突出：解放双手做祷告、清洁效率高
- KOL 合作：选择本地家庭主妇网红
- 促销：Ramadan 期间买赠活动`,`## 示例 2: 美妆产品进入泰国市场

**产品**: 中国品牌护肤品套装（单价 500 元）

**文化适配**:
1. **节日营销**：Songkran (泼水节) 是重点营销节点（4 月）
2. **本地化成分**：强调热带地区适用的清爽配方
3. **包装设计**：使用泰语标签，保持高端质感

**渠道策略**:
- **线上**: Shopee Thailand, Lazada Thailand
- **社交**: Instagram, TikTok (泰国社交媒体渗透率极高)
- **线下**: Central World, Siam Paragon 等高端百货

**定价策略**:
- 原价 500 元 → 约 2,500 泰铢
- 定位中高端，低于韩国品牌，高于泰国本土品牌
- 推出旅行装 (399 泰铢) 降低试用门槛

**合规要点**:
- FDA 认证（泰国食品药品监督管理局）
- 成分申报要求
- 泰语标签法规

**营销策略**:
- 重点卖点：适合热带气候、清爽不油腻
- KOL 策略：合作泰国美妆博主
- 促销：Songkram 期间"清凉一夏"主题活动`]},config:{parameters:{targetCountries:{type:"array",description:"目标国家列表",default:["印尼","泰国","越南"],required:!0,validation:{options:["印尼","泰国","越南","马来西亚","菲律宾","新加坡"]}},adaptationLevel:{type:"string",description:"本地化程度",default:"full",required:!1,validation:{options:["basic","standard","full"]}},includeHalalGuidance:{type:"boolean",description:"是否包含 Halal 认证指导",default:!0,required:!1}},weights:{culturalFit:.3,channelSelection:.3,pricingStrategy:.25,compliance:.15},rules:[]},inheritance:{modificationLevel:J.REGION,overrideRatio:.5}},Ns={metadata:{id:"preset-high-value-pricing",name:"高性价比产品定价策略",description:"针对高性价比定位产品的定价策略制定，平衡价格竞争力与利润空间。通过成本分析、竞品对标、价值感知优化，找到最佳定价点。",category:Q.STRATEGY,agentTypes:[_.GTM_STRATEGIST,_.CRITICAL_THINKER],productCategories:["智能家电","消费电子","家居用品","厨房电器"],targetRegions:["中国大陆","全球"],priceRange:{min:200,max:5e3,currency:"CNY"},version:"1.1.0",createdAt:new Date("2025-01-05"),updatedAt:new Date("2025-01-18")},definition:{coreCapability:`## 高性价比定价策略能力

本技能专门针对"高性价比"定位的产品，提供科学定价框架：

1. **成本结构分析**：BOM 成本、制造成本、运营成本、渠道费用
2. **竞品价格对标**：同价位竞品功能对比、价格-性能曲线分析
3. **价值感知优化**：通过功能配置和营销提升用户价值感知
4. **价格弹性测试**：不同价位段的市场需求预测
5. **促销策略设计**：日常价 vs 活动价、满减/折扣策略

适用场景：
- 新品定价（高性价比定位）
- 价格调整（应对市场竞争）
- 产品线定价（多型号价格梯度）
- 促销活动定价`,workflow:`## 定价策略制定流程

### 阶段 1: 成本分析 (30 分钟)
1. **BOM 成本核算**：
   - 核心部件成本（压缩机、芯片、电机等）
   - 辅助材料成本
   - 组装和测试成本

2. **运营成本估算**：
   - 研发分摊
   - 营销费用（通常占售价 15-25%）
   - 渠道费用（电商佣金 5-15%，线下更高）
   - 售后成本（维修、退换货）

3. **成本结构表**：
   | 成本项 | 金额 | 占售价比例 |
   |--------|------|------------|
   | BOM 成本 | 800 | 40% |
   | 制造成本 | 200 | 10% |
   | 营销费用 | 400 | 20% |
   | 渠道费用 | 200 | 10% |
   | 售后成本 | 100 | 5% |
   | **总成本** | **1700** | **85%** |
   | **目标利润** | **300** | **15%** |
   | **建议售价** | **2000** | - |

### 阶段 2: 竞品对标 (1 小时)
1. **选择对标竞品**：
   - 高端品牌：同功能产品的价格（如 3000-5000 元）
   - 主要竞品：同价位竞品的功能对比
   - 低端竞品：更低价格的产品功能缺失

2. **价格-性能分析**：
   - 绘制价格-性能曲线
   - 识别"甜蜜点"：性价比优势明显的价位
   - 评估价格战风险

3. **差异化价值评估**：
   - 哪些功能是同价位独有的？
   - 哪些性能指标超越竞品？
   - 品牌溢价能力如何？

### 阶段 3: 消费者心理分析 (30 分钟)
1. **价格锚定**：
   - 高端产品价格作为锚点（如 5000 元）
   - 突出"仅需 40% 价格获得 80% 功能"

2. **价格门槛**：
   - 消费者心理价位分段（如 1000-2000, 2000-3000）
   - 避免卡在价格边界

3. **价值感知提升**：
   - 功能对比表（vs 高端产品）
   - 参数可视化（性能、容量、能效等）
   - 用户证言和测评

### 阶段 4: 定价方案设计 (1 小时)
设计 3 套定价方案：

**方案 A：激进定价（快速抢占市场）**
- 售价：1799 元（低于成本价，战略性亏损）
- 目标：快速提升市场份额
- 风险：利润压力，可能引发价格战

**方案 B：标准定价（平衡利润与竞争力）** ⭐ 推荐
- 售价：2199 元（15% 利润率）
- 目标：可持续发展，逐步建立品牌
- 风险：市场渗透速度较慢

**方案 C：高端定价（品牌溢价）**
- 售价：2599 元（20% 利润率）
- 目标：树立品牌形象
- 风险：性价比优势减弱

### 阶段 5: 价格测试与调整 (持续)
1. **A/B 测试**：不同渠道测试不同价格
2. **促销策略**：
   - 日常价：2199 元
   - 大促价：1999 元（618, 双11）
   - 秒杀价：1899 元（限时限量）
3. **动态调整**：根据销量和库存调整价格`,keyPrinciples:["成本底线原则：定价不能低于可变成本（避免做一单亏一单）","价值对等原则：价格与用户感知价值相匹配","竞品导向原则：参考竞品定价，避免脱离市场","渠道差异原则：线上线下可以有不同定价","价格刚柔并济原则：日常价稳定，促销价灵活","长期主义原则：避免恶性价格战，保持合理利润"],examples:[`## 示例 1: 智能扫地机器人定价

**产品背景**:
- BOM 成本：1200 元
- 制造成本：200 元
- 目标利润率：15%
- 定位：高性价比，对标 3000 元竞品

**竞品对标**:
| 品牌 | 型号 | 价格 | 核心参数 |
|------|------|------|----------|
| 科沃斯 | T10 | 2999 | 吸力 5000Pa, LDS 激光 |
| 石头 | G10 | 3299 | 吸力 2500Pa, 激光导航 |
| 云鲸 | J2 | 2999 | 自动洗拖布 |
| **我们的产品** | - | **待定** | 吸力 2700Pa, LDS+AI 视觉 |

**成本分析**:
- 总成本：1400 元 (BOM 1200 + 制造 200)
- 营销费用：400 元 (20%)
- 渠道费用：200 元 (10%)
- 售后成本：100 元 (5%)
- **成本合计：2100 元**

**定价方案**:
- **方案 A**: 2299 元（利润率 8%，性价比极致）
- **方案 B**: 2499 元（利润率 16%，平衡）⭐ 推荐
- **方案 C**: 2699 元（利润率 22%，品牌溢价）

**最终定价: 2499 元**

**价值感知塑造**:
- 对比科沃斯 T10："性能 90%，价格 83%"
- 独卖点：AI 视觉避障（竞品在这个价位没有）
- 促销策略：日常 2499，大促 2299

**结果**：
- 首月销量 5000 台，超出预期
- 用户评价：性价比之王`,`## 示例 2: 空气净化器定价

**产品背景**:
- BOM 成本：600 元
- 制造成本：100 元
- 目标利润率：20%
- 定位：中端高性价比

**竞品对标**:
| 品牌 | 价格 | CADR 值 | 噪音 | 滤网成本 |
|------|------|---------|------|----------|
| 小米 | 899 | 400 | 33dB | 199/年 |
| 飞利浦 | 1999 | 500 | 35dB | 399/年 |
| **我们的产品** | **待定** | 450 | 32dB | 199/年 |

**成本分析**:
- 总成本：700 元
- 营销费用：150 元 (15%)
- 渠道费用：100 元 (10%)
- 售后成本：50 元 (5%)
- **成本合计：1000 元**

**定价思考**:
- 低端市场（800-1200 元）：竞争激烈，利润微薄
- 中端市场（1500-2000 元）：空间较大
- 高端市场（2500+ 元）：品牌溢价高

**定价方案**:
- **方案 A**: 1399 元（渗透定价，快速抢占市场）
- **方案 B**: 1599 元（标准定价，利润率 18%）⭐ 推荐
- **方案 C**: 1799 元（高端化，利润率 25%）

**最终定价: 1599 元**

**差异化价值**:
- 性能优于小米（Cadr 450 vs 400）
- 价格低于飞利浦（1599 vs 1999）
- 滤网成本低（199 元 vs 399 元）
- 噪音最低（32 dB）

**营销策略**:
- 口号："高端性能，一半价格"
- 对比表：vs 飞利浦（参数对比）
- 用户证言：使用 3 个月评测`]},config:{parameters:{targetMargin:{type:"number",description:"目标利润率 (%)",default:15,required:!1,validation:{min:5,max:30}},pricingStrategy:{type:"string",description:"定价策略类型",default:"balanced",required:!1,validation:{options:["aggressive","balanced","premium"]}},includePromotionPlan:{type:"boolean",description:"是否包含促销计划",default:!0,required:!1}},weights:{costRecovery:.4,competitiveness:.4,profitability:.2},rules:[]},inheritance:{modificationLevel:J.GLOBAL}},ws={metadata:{id:"preset-compliance-checklist",name:"合规性检查清单",description:"全面的 GTM 合规性检查清单，覆盖产品认证、标签规范、广告合规、数据隐私、进口法规等关键领域。确保产品顺利进入目标市场，避免法律风险。",category:Q.VALIDATION,agentTypes:[_.CRITICAL_THINKER,_.MARKET_INTELLIGENCE],productCategories:["智能家电","消费电子","厨房电器","家居用品"],targetRegions:["中国大陆","欧盟","北美","东南亚","日本"],priceRange:{min:100,max:1e4,currency:"CNY"},version:"1.0.0",createdAt:new Date("2025-01-12"),updatedAt:new Date("2025-01-12")},definition:{coreCapability:`## GTM 合规性检查能力

本技能提供全面的合规性检查框架，涵盖：

1. **产品认证**：强制认证、自愿认证、行业认证
2. **标签规范**：产品标签、包装标识、使用说明书
3. **广告合规**：广告法、虚假宣传、 Comparative Advertising
4. **数据隐私**：GDPR、个人信息保护法、数据跨境传输
5. **进口法规**：关税、配额、原产地证明
6. **环保要求**：RoHS、WEEE、能效标识

国家/地区特色：
- **中国大陆**: 3C 认证、能效标识、广告法
- **欧盟**: CE 认证、GDPR、RoHS 指令
- **北美**: FCC、UL、FDA、FTC 法规
- **日本**: PSE 认证、JIS 标准
- **东南亚**: 各国认证标准（Halal, SNI, TISI）`,workflow:`## 合规性检查流程

### 阶段 1: 市场准入认证检查 (1-2 小时)

**中国大陆**:
- [ ] 3C 认证（强制）- 电子电器产品
- [ ] 能效标识（强制）- 高能耗产品
- [ ] 环保标识（CQC 自愿）
- [ ] 网络安全审查 - 智能联网设备

**欧盟**:
- [ ] CE 认证（强制）- 安全、健康、环保
- [ ] CE 符合性声明
- [ ] GDPR 合规 - 数据处理和隐私
- [ ] RoHS 符合 - 有害物质限制
- [ ] WEEE 符合 - 电子废弃物处理

**北美（美国）**:
- [ ] FCC 认证（强制）- 电磁兼容
- [ ] UL 认证（自愿）- 安全标准
- [ ] FDA 认证（如适用）- 食品接触类产品
- [ ] FTC 法规 - 广告和标签

**日本**:
- [ ] PSE 认证（强制）- 电气用品安全
- [ ] JIS 标准（自愿）
- [ ] Radio Law - 无线设备

**东南亚**:
- [ ] 印尼：SNI（强制）、Halal（穆斯林产品）
- [ ] 泰国：TISI 认证
- [ ] 马来西亚：SIRIM 认证
- [ ] 越南：质量声明（QCVN）

### 阶段 2: 标签和说明书检查 (30-45 分钟)

**产品标签检查**:
- [ ] 产品名称和型号
- [ ] 制造商信息（名称、地址）
- [ ] 原产地标识（Made in China）
- [ ] 认证标识（3C, CE, UL 等）
- [ ] 警示标识（如适用）
- [ ] 电气参数（电压、电流、功率）
- [ ] 生产日期或批号

**使用说明书检查**:
- [ ] 官方语言版本（当地语言）
- [ ] 安全警告和注意事项
- [ ] 使用方法和维护指南
- [ ] 故障排除指南
- [ ] 保修信息
- [ ] 退换货政策

**包装标识检查**:
- [ ] 环保标识（可回收符号）
- [ ] 产品条形码
- [ ] 物流信息（重量、尺寸）
- [ ] 储运条件

### 阶段 3: 广告和营销合规检查 (30-45 分钟)

**广告内容检查**:
- [ ] 避免绝对化用语（最佳、第一、顶级）
- [ ] 避免虚假宣传（无依据的性能声称）
- [ ] 避免 Comparative Advertising（恶意竞品对比）
- [ ] 数据真实性（测试数据、认证标识）
- [ ] 用户真实评价（非虚构）

**中国广告法特别检查**:
- [ ] 无"国家级"、"最高级"等禁用词
- [ ] 无明示或暗示保证功效
- [ ] 专利标注真实有效
- [ ] 认证标识使用规范
- [ ] 引用数据有出处

**欧美广告检查**:
- [ ] FTC Guide：真实、有证据支持
- [ ] GDPR：用户数据使用同意
- [ ] Comparative Advertising：客观、有据

### 阶段 4: 数据隐私合规检查 (30 分钟)

**数据收集和使用**:
- [ ] 用户同意机制（隐私政策、用户协议）
- [ ] 数据最小化（仅收集必要数据）
- [ ] 数据用途明确说明
- [ ] 数据存储安全（加密、访问控制）
- [ ] 用户权利（访问、更正、删除）

**GDPR 合规（欧盟）**:
- [ ] 合法性基础（用户同意、合同必需等）
- [ ] 隐私政策透明性
- [ ] 数据主体权利
- [ ] 数据保护官（DPO）（如适用）
- [ ] 数据泄露通知机制

**中国个保法合规**:
- [ ] 处理个人信息合法性基础
- [ ] 个人信息处理规则
- [ ] 敏感个人信息单独同意
- [ ] 境外提供安全评估

### 阶段 5: 进口和贸易合规检查 (30 分钟)

**关税和税费**:
- [ ] HS 编码确认
- [ ] 关税税率查询
- [ ] 增值税/消费税
- [ ] 优惠贸易协定（RCEP, FTA）

**原产地证明**:
- [ ] 原产地证明书
- [ ] 原产地规则符合性
- [ ] 价值增值比例

**配额和限制**:
- [ ] 进口配额（如适用）
- [ ] 许可证要求
- [ ] 贸易管制措施

### 阶段 6: 环保合规检查 (15-30 分钟)

**有害物质限制**:
- [ ] RoHS 符合（欧盟）
- [ ] REACH 符合（欧盟化学品）
- [ ] 无铅、无汞等

**能效和环保标识**:
- [ ] 能效标识分级（中国、欧盟）
- [ ] 能源之星（Energy Star，美国）
- [ ] 生态标识（Eco-label）

**废弃物处理**:
- [ ] WEEE 符合（欧盟电子废弃物）
- [ ] 回收标识和说明
- [ ] 废旧电池处理`,keyPrinciples:["预防优先原则：提前合规检查，避免事后整改","本地化原则：遵守目标市场的具体法规要求","文档完整原则：保留所有认证和合规文件","持续更新原则：关注法规变化，及时更新","专业审核原则：关键认证由专业机构审核","风险控制原则：对高风险领域重点检查"],examples:[`## 示例 1: 智能冰箱进入欧盟市场

**产品**: 智能对开门冰箱，带联网功能

**认证检查**:
- [x] CE 认证（低电压指令 LVD）
- [x] CE 认证（电磁兼容指令 EMC）
- [x] CE 认证（能效标识 ERP）
- [x] CE 认证（无线电设备指令 RED）- 联网功能
- [x] RoHS 符合声明
- [ ] GDPR 合规评估 ⚠️ 待完善

**发现问题**:
1. **数据隐私风险**：
   - App 收集用户使用数据（温度设置、开关机时间）
   - 未明确告知用户数据用途
   - 未提供用户数据删除功能

2. **标签问题**：
   - 英文说明书不完整
   - 缺少法语、德语版本

**整改措施**:
1. 更新隐私政策，明确数据收集和使用
2. 添加用户数据删除功能
3. 补充多语言说明书
4. 在 App 中添加 GDPR 合规流程

**整改后状态**: 合规完成，可进入市场`,`## 示例 2: 扫地机器人进入美国市场

**产品**: 激光导航扫地机器人

**认证检查**:
- [x] FCC 认证（电磁兼容）
- [ ] UL 认证 - 未申请 ⚠️
- [x] FDA 检查（不适用，非食品接触类）

**广告合规检查**:
- [x] FTC 广告指南检查
- [ ] 性能声称验证 ⚠️

**发现问题**:
1. **UL 认证缺失**：
   - 非强制认证，但大型零售商要求
   - 影响渠道拓展

2. **广告用语问题**：
   - 宣传"行业最强吸力"（无依据）
   - 对比竞品"比科沃斯强 30%"（数据未验证）

**整改措施**:
1. 申请 UL 认证（预计 4-6 周）
2. 修改广告用语：
   - "行业最强" → "高达 5000Pa 大吸力"
   - 移除与竞品直接对比
3. 添加测试报告支撑性能声称

**整改后状态**: 合规完成，可进入市场`]},config:{parameters:{targetMarket:{type:"array",description:"目标市场",default:["中国大陆"],required:!0,validation:{options:["中国大陆","欧盟","北美","日本","东南亚"]}},productType:{type:"string",description:"产品类型",default:"consumer-electronics",required:!0,validation:{options:["consumer-electronics","home-appliance","kitchen-appliance","smart-home"]}},checklistLevel:{type:"string",description:"检查清单详细程度",default:"comprehensive",required:!1,validation:{options:["basic","standard","comprehensive"]}}},weights:{mandatoryCompliance:.5,recommendedCompliance:.3,bestPractice:.2},rules:[]},inheritance:{modificationLevel:J.GLOBAL}},Cs=[vs,ys,Ns,ws];class D extends Error{constructor(t,a,n){super(t),this.statusCode=a,this.details=n,this.name="ApiError"}}async function Ss(){const t=localStorage.getItem("gtm_auth_token");if(!t)return null;try{return t}catch{return t}}function ks(s,t,a){const n=new URL(t,s);return a&&Object.entries(a).forEach(([r,l])=>{l!==void 0&&n.searchParams.append(r,String(l))}),n.toString()}function As(s,t){return Promise.race([s,new Promise((a,n)=>setTimeout(()=>n(new Error("请求超时")),t))])}class Es{baseURL;defaultTimeout;constructor(t,a){this.baseURL=t||"http://localhost:3001",this.defaultTimeout=a||1e4}async request(t,a,n,r){const l=await Ss(),d=ks(this.baseURL,a,r?.params),g={"Content-Type":"application/json",...r?.headers||{}};l&&(g.Authorization=`Bearer ${l}`);const b=r?.timeout||this.defaultTimeout;try{const o=await As(fetch(d,{method:t,headers:g,body:n?JSON.stringify(n):void 0,...r}),b);if(o.status===401)throw localStorage.removeItem("gtm_auth_token"),window.location.pathname.includes("/login")||(window.location.href="/login"),new D("请重新登录",401);if(!o.ok){let h="请求失败，请稍后重试",N;try{const c=await o.json();h=c.error||c.message||h,N=c}catch{h=o.statusText||h}throw o.status===403?h="没有权限执行此操作":o.status===404?h="请求的资源不存在":o.status>=500&&(h="服务器错误，请稍后重试"),new D(h,o.status,N)}const m=await o.json();if(typeof m=="object"&&m!==null&&"success"in m){const h=m;if(!h.success)throw new D(h.error||"请求失败",o.status);return h.data||m}return m}catch(o){throw o instanceof D?o:o instanceof Error?o.message==="请求超时"?new D("请求超时，请检查网络连接",408):navigator.onLine?new D(`网络错误: ${o.message}`,0):new D("网络未连接，请检查网络设置",0):new D("未知错误",0)}}async validatedRequest(t,a,n,r,l){const d=await this.request(t,a,r,l);return n.parse(d)}async get(t,a){return this.request("GET",t,void 0,a)}async post(t,a,n){return this.request("POST",t,a,n)}async put(t,a,n){return this.request("PUT",t,a,n)}async patch(t,a,n){return this.request("PATCH",t,a,n)}async delete(t,a){return this.request("DELETE",t,void 0,a)}async getValidated(t,a,n){return this.validatedRequest("GET",t,a,void 0,n)}async postValidated(t,a,n,r){return this.validatedRequest("POST",t,a,n,r)}async putValidated(t,a,n,r){return this.validatedRequest("PUT",t,a,n,r)}async deleteValidated(t,a,n){return this.validatedRequest("DELETE",t,a,void 0,n)}}const M=new Es;k({page:q().int().positive().optional(),limit:q().int().positive().max(100).optional(),sortBy:p().optional(),sortOrder:re(["asc","desc"]).optional()});const It=k({email:p().email("请输入有效的邮箱地址"),password:p().min(6,"密码至少需要6个字符")}),_t=k({email:p().email("请输入有效的邮箱地址"),password:p().min(6,"密码至少需要6个字符"),name:p().optional()}),Rt=k({id:p(),email:p().email(),name:p().nullable(),role:p(),preferences:K(p(),Y()).optional(),createdAt:p().optional(),lastLoginAt:p().optional()}),ie=k({id:p(),name:p().min(1,"项目名称不能为空"),description:p().nullable(),productId:p(),status:re(["DRAFT","IN_PROGRESS","COMPLETED","ARCHIVED"]),currentPhase:p().nullable(),globalStrategy:K(p(),Y()).nullable(),localizationStrategy:K(p(),Y()).nullable(),userId:p(),createdAt:p(),updatedAt:p(),completedAt:p().nullable()}),Ts=k({name:p().min(1,"项目名称不能为空"),description:p().optional(),productId:p().min(1,"请选择产品")}),Dt=k({id:p(),name:p().min(1,"技能名称不能为空"),description:p().nullable(),category:re(["AGENT_BEHAVIOR","DATA_PROCESSING","STRATEGY_BUILDING","ANALYSIS","CUSTOM"]),config:K(p(),Y()),isBase:ge(),parentSkillId:p().nullable(),agentCompatibility:ae(p()),productCategories:ae(p()),enabled:ge(),priority:q().int().min(0).max(100),version:p(),userId:p().nullable(),createdAt:p(),updatedAt:p()}),Ot=k({name:p().min(1,"技能名称不能为空"),description:p().optional(),category:re(["AGENT_BEHAVIOR","DATA_PROCESSING","STRATEGY_BUILDING","ANALYSIS","CUSTOM"]),config:K(p(),Y()).optional(),agentCompatibility:ae(p()).optional(),productCategories:ae(p()).optional(),priority:q().int().min(0).max(100).optional()});class Ls{async getProjects(t){return M.get("/api/projects",{params:t})}async getProject(t){return M.getValidated(`/api/projects/${t}`,k({project:ie}))}async createProject(t){const a=Ts.parse(t);return M.postValidated("/api/projects",k({project:ie}),a)}async updateProject(t,a){return M.putValidated(`/api/projects/${t}`,k({project:ie}),a)}async deleteProject(t){return M.delete(`/api/projects/${t}`)}async getProjectLogs(t){return M.get(`/api/projects/${t}/logs`)}async getProjectStats(){return M.get("/api/projects/stats")}}const Z=new Ls;async function Ps(s){try{return(await Z.getProjects(s)).projects||[]}catch(t){throw console.error("Failed to fetch projects:",t),t}}async function Is(s){try{const t=await Z.getProject(s);if(!t.project)throw new Error("Project not found");return t.project}catch(t){throw console.error("Failed to fetch project:",t),t}}async function _s(s){try{return await Z.createProject(s)}catch(t){throw console.error("Failed to create project:",t),t}}async function Rs(s,t){try{return await Z.updateProject(s,t)}catch(a){throw console.error("Failed to update project:",a),a}}async function Ds(s){try{await Z.deleteProject(s)}catch(t){throw console.error("Failed to delete project:",t),t}}function F(s,t="操作失败"){return s instanceof Error?s.message:typeof s=="string"?s:t}const Se=Qe()(s=>({projects:[],currentProject:null,isLoading:!1,error:null,fetchProjects:async t=>{s({isLoading:!0,error:null});try{const a=await Ps(t);s({projects:a,isLoading:!1})}catch(a){throw s({error:F(a,"加载项目失败"),isLoading:!1}),a}},fetchProject:async t=>{s({isLoading:!0,error:null});try{const a=await Is(t);s({currentProject:a,isLoading:!1})}catch(a){throw s({error:F(a,"加载项目详情失败"),isLoading:!1}),a}},createProject:async t=>{s({isLoading:!0,error:null});try{const n=(await _s(t)).project;return s(r=>({projects:[n,...r.projects],isLoading:!1})),n}catch(a){throw s({error:F(a,"创建项目失败"),isLoading:!1}),a}},updateProject:async(t,a)=>{s({isLoading:!0,error:null});try{const r=(await Rs(t,a)).project;s(l=>({projects:l.projects.map(d=>d.id===t?r:d),currentProject:l.currentProject?.id===t?r:l.currentProject,isLoading:!1}))}catch(n){throw s({error:F(n,"更新项目失败"),isLoading:!1}),n}},deleteProject:async t=>{s({isLoading:!0,error:null});try{await Ds(t),s(a=>({projects:a.projects.filter(n=>n.id!==t),currentProject:a.currentProject?.id===t?null:a.currentProject,isLoading:!1}))}catch(a){throw s({error:F(a,"删除项目失败"),isLoading:!1}),a}},setCurrentProject:t=>s({currentProject:t}),clearError:()=>s({error:null})}));function Os(){const s=Xe(),{projects:t}=Se(),a=t.some(C=>C.status==="COMPLETED"),[n,r]=i.useState("global"),[l,d]=i.useState(a),[g,b]=i.useState(!1),[o,m]=i.useState(Cs),[h,N]=i.useState(null),[c,v]=i.useState(null),{logs:x,addLog:f}=rs(),u=i.useCallback(C=>{d(!0),C&&(N({productId:C.productId,selectedOption:C.selectedOption,completedAt:new Date}),f("系统",`已保存全球策略（产品: ${C.productId}, 方案: ${C.selectedOption}）`,"success")),f("系统","恭喜！区域适配功能已解锁","success"),a||r("localization")},[f,a]),j=i.useCallback(C=>{f("系统",`技能 "${C.metadata.name}" 创建成功`,"success"),m(R=>[...R,C])},[f]),w=i.useCallback(C=>{f("系统",`技能 "${C.metadata.name}" 更新成功`,"success"),m(R=>R.map(O=>O.metadata.id===C.metadata.id?C:O))},[f]),T=i.useCallback(C=>{const R=o.find(O=>O.metadata.id===C);R&&(f("系统",`技能 "${R.metadata.name}" 已删除`,"info"),m(O=>O.filter(Te=>Te.metadata.id!==C)))},[f,o]),B=i.useCallback((C,R)=>{if(C==="localization"&&!l){f("系统","请先完成 GTM 产品故事 Agent 协作","warning");return}r(C),R?.skipNavigate||s({global:"/",localization:"/localization",skills:"/skills",projects:"/projects",simulation:"/simulation","demo-pages":"/demo-pages",vision:"/vision","v2-skills":"/v2/skills","v2-teams":"/v2/teams"}[C])},[l,f,s]),Ae=i.useCallback(C=>{v(C)},[]),Ee=i.useCallback(()=>{v(null)},[]);return{currentModule:n,isLocalizationUnlocked:l,showSkillWizard:g,skills:o,globalStrategyState:h,selectedProject:c,logs:x,setShowSkillWizard:b,handleLocalizationUnlock:u,handleSkillCreated:j,handleSkillUpdate:w,handleSkillDelete:T,handleModuleChange:B,handleProjectClick:Ae,handleBackToProjects:Ee,addLog:f}}function Ms({currentModule:s,onModuleChange:t,isLocalizationUnlocked:a=!1}){const n=[{id:"global",label:"产品故事",icon:e.jsx(Oe,{className:"w-5 h-5"}),value:"global"},{id:"vision",label:"视觉分析",icon:e.jsx(Me,{className:"w-5 h-5"}),value:"vision"},{id:"simulation",label:"策略模拟",icon:e.jsx(ze,{className:"w-5 h-5"}),value:"simulation",disabled:!1},{id:"localization",label:"区域适配",icon:e.jsx(Ge,{className:"w-5 h-5"}),value:"localization",disabled:!a},{id:"demo-pages",label:"演示页面",icon:e.jsx(te,{className:"w-5 h-5"}),value:"demo-pages"},{id:"skills",label:"技能库",icon:e.jsx(Ve,{className:"w-5 h-5"}),value:"v2-skills"},{id:"teams",label:"团队协作",icon:e.jsx(Be,{className:"w-5 h-5"}),value:"v2-teams"},{id:"projects",label:"项目列表",icon:e.jsx(Ue,{className:"w-5 h-5"}),value:"projects",disabled:!1},{id:"settings",label:"设置",icon:e.jsx(Fe,{className:"w-5 h-5"}),value:null,disabled:!0}];return e.jsxs("div",{className:"w-64 bg-white border-r border-gray-200 flex flex-col",children:[e.jsx("div",{className:"h-20 flex items-center justify-center px-4 border-b border-gray-200 bg-white",children:e.jsxs("div",{className:"flex flex-col items-center",children:[e.jsx("div",{className:"text-2xl font-bold text-gray-900 leading-tight",children:"Ada"}),e.jsx("p",{className:"text-xs text-gray-500 mt-1",children:"GTM Strategy Agent"})]})}),e.jsx("nav",{className:"flex-1 p-4 space-y-1",children:n.map(r=>{const l=s===r.value,d=r.disabled;return e.jsxs("button",{onClick:()=>!d&&r.value&&t(r.value),disabled:d,className:y("w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",l&&"bg-blue-50 text-blue-700 border-2 border-blue-500",!l&&!d&&"text-gray-700 hover:bg-gray-100 border-2 border-transparent",d&&"text-gray-400 cursor-not-allowed opacity-50"),children:[r.icon,e.jsx("span",{className:"flex-1 text-left",children:r.label}),!d&&r.value&&e.jsx(ue,{className:"w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity"})]},r.id)})}),e.jsx("div",{className:"p-4 border-t border-gray-200",children:e.jsx("div",{className:"bg-gradient-to-br from-orange-50 to-amber-50 rounded-lg p-4",children:e.jsxs("div",{className:"flex items-start gap-3",children:[e.jsx("div",{className:"w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0",children:e.jsx(De,{className:"w-4 h-4 text-orange-600"})}),e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsx("p",{className:"text-xs font-semibold text-gray-900 mb-1",children:"当前模式"}),e.jsx("p",{className:"text-xs text-gray-600",children:s==="global"?"产品故事生成":s==="vision"?"产品图片 AI 视觉分析":s==="simulation"?"策略市场反应模拟":s==="localization"?"区域本地化适配":s==="demo-pages"?"演示页面管理":s==="projects"?"项目历史管理":"Agent 技能管理"})]})]})})})]})}function zs({title:s,subtitle:t,breadcrumb:a,onNavigate:n,children:r,className:l,...d}){return e.jsxs("div",{className:y("flex-1 flex flex-col bg-gray-50 overflow-hidden",l),...d,children:[(s||a)&&e.jsxs("div",{className:"bg-white border-b border-gray-200 px-8 py-4",children:[a&&a.length>0&&e.jsxs("nav",{className:"flex items-center gap-2 text-sm mb-2",children:[e.jsx(He,{className:"w-4 h-4 text-gray-400"}),a.map((g,b)=>e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(ue,{className:"w-4 h-4 text-gray-400"}),e.jsx("span",{className:y(b===a.length-1?"text-gray-900 font-medium":"text-gray-500 hover:text-gray-700 cursor-pointer"),onClick:()=>{b<a.length-1&&g.path&&n&&n(g.path)},children:g.label})]},b))]}),s&&e.jsx("div",{className:"flex items-center justify-between",children:e.jsxs("div",{children:[e.jsx("h1",{className:"text-2xl font-bold text-gray-900",children:s}),t&&e.jsx("p",{className:"text-sm text-gray-500 mt-1",children:t})]})})]}),e.jsx("div",{className:"flex-1 overflow-auto p-8",children:r})]})}function Gs({logs:s,agentDetails:t,defaultOpen:a=!0,className:n,...r}){const[l,d]=i.useState(a),[g,b]=i.useState("all"),o=i.useRef(null);i.useEffect(()=>{o.current&&l&&(o.current.scrollTop=o.current.scrollHeight)},[s,l]);const m=i.useMemo(()=>s.filter(x=>g==="all"||x.type===g),[s,g]),h=i.useMemo(()=>({total:s.length,info:s.filter(x=>x.type==="info").length,success:s.filter(x=>x.type==="success").length,warning:s.filter(x=>x.type==="warning").length,error:s.filter(x=>x.type==="error").length}),[s]),N=x=>{switch(x){case"success":return e.jsx(V,{className:"w-3 h-3 text-green-600"});case"warning":return e.jsx(qe,{className:"w-3 h-3 text-yellow-600"});case"error":return e.jsx(de,{className:"w-3 h-3 text-red-600"});default:return e.jsx(ce,{className:"w-3 h-3 text-blue-600"})}},c=x=>{switch(x){case"success":return"text-green-700 bg-green-50";case"warning":return"text-yellow-700 bg-yellow-50";case"error":return"text-red-700 bg-red-50";default:return"text-blue-700 bg-blue-50"}},v=()=>{const x=s.map(j=>`[${j.timestamp}]${j.agentName?` [${j.agentName}]`:""} ${j.message}`).join(`
`),f=new Blob([x],{type:"text/plain"}),u=URL.createObjectURL(f);try{const j=document.createElement("a");j.href=u,j.download=`gtm-logs-${new Date().toISOString().slice(0,10)}.txt`,document.body.appendChild(j),j.click(),document.body.removeChild(j)}finally{URL.revokeObjectURL(u)}};return e.jsxs("div",{className:y("bg-white border-l border-gray-200 flex flex-col transition-all duration-300",l?"w-80":"w-12",n),...r,children:[e.jsx("button",{onClick:()=>d(!l),className:"absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-12 bg-white border border-gray-200 rounded-l-lg flex items-center justify-center hover:bg-gray-50 transition-colors shadow-sm z-10","aria-label":l?"折叠面板":"展开面板",children:l?e.jsx(ue,{className:"w-4 h-4 text-gray-500"}):e.jsx($e,{className:"w-4 h-4 text-gray-500"})}),l?e.jsxs(e.Fragment,{children:[e.jsxs("div",{className:"h-auto px-4 py-3 border-b border-gray-200 space-y-2",children:[e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx(z,{className:"w-4 h-4 text-blue-500"}),e.jsx("h2",{className:"text-sm font-semibold text-gray-900",children:"实时日志"}),s.length>0&&e.jsx(I,{variant:"secondary",className:"text-xs",children:s.length})]}),e.jsx(W,{variant:"ghost",size:"sm",onClick:v,className:"h-7 px-2",title:"导出日志",children:e.jsx(ve,{className:"w-3 h-3"})})]}),s.length>0&&e.jsxs("div",{className:"flex items-center gap-1.5 flex-wrap",children:[e.jsx(he,{className:"w-3 h-3 text-gray-400"}),e.jsxs("button",{onClick:()=>b("all"),className:y("px-2 py-0.5 text-xs rounded transition-colors",g==="all"?"bg-gray-800 text-white":"bg-gray-100 text-gray-600 hover:bg-gray-200"),children:["全部 (",h.total,")"]}),e.jsxs("button",{onClick:()=>b("info"),className:y("px-2 py-0.5 text-xs rounded transition-colors",g==="info"?"bg-blue-100 text-blue-700":"bg-gray-100 text-gray-600 hover:bg-gray-200"),children:["信息 (",h.info,")"]}),e.jsxs("button",{onClick:()=>b("success"),className:y("px-2 py-0.5 text-xs rounded transition-colors",g==="success"?"bg-green-100 text-green-700":"bg-gray-100 text-gray-600 hover:bg-gray-200"),children:["成功 (",h.success,")"]}),e.jsxs("button",{onClick:()=>b("warning"),className:y("px-2 py-0.5 text-xs rounded transition-colors",g==="warning"?"bg-yellow-100 text-yellow-700":"bg-gray-100 text-gray-600 hover:bg-gray-200"),children:["警告 (",h.warning,")"]}),e.jsxs("button",{onClick:()=>b("error"),className:y("px-2 py-0.5 text-xs rounded transition-colors",g==="error"?"bg-red-100 text-red-700":"bg-gray-100 text-gray-600 hover:bg-gray-200"),children:["错误 (",h.error,")"]})]})]}),e.jsx("div",{className:"flex-1 overflow-hidden flex flex-col",children:e.jsx("div",{ref:o,className:"flex-1 overflow-auto p-3 space-y-1.5 bg-slate-50",children:s.length===0?e.jsx("div",{className:"flex items-center justify-center h-full",children:e.jsxs("div",{className:"text-center max-w-xs",children:[e.jsx(te,{className:"w-12 h-12 mx-auto mb-3 text-gray-300"}),e.jsx("p",{className:"text-sm font-medium text-gray-600 mb-2",children:"暂无日志"}),e.jsx("p",{className:"text-xs text-gray-500",children:"GTM 产品故事 Agent 的协作过程将在这里实时显示"})]})}):m.length===0?e.jsx("div",{className:"flex items-center justify-center h-full",children:e.jsxs("div",{className:"text-center",children:[e.jsx(he,{className:"w-8 h-8 mx-auto mb-2 text-gray-300"}),e.jsx("p",{className:"text-sm text-gray-500",children:"没有符合条件的日志"})]})}):m.map((x,f)=>e.jsx("div",{className:y("text-xs font-mono leading-relaxed p-2 rounded animate-fade-in",c(x.type)),children:e.jsxs("div",{className:"flex items-start gap-1.5",children:[e.jsx("span",{className:"text-gray-500 flex-shrink-0",children:x.timestamp}),N(x.type),x.agentName&&e.jsxs("span",{className:"font-semibold text-orange-600",children:["[",x.agentName,"]"]}),e.jsx("span",{className:"flex-1 break-words",children:x.message})]})},f))})}),t&&e.jsx("div",{className:"border-t border-gray-200",children:e.jsxs("div",{className:"p-4",children:[e.jsxs("div",{className:"flex items-center gap-2 mb-3",children:[e.jsx(ce,{className:"w-4 h-4 text-blue-500"}),e.jsx("h3",{className:"text-sm font-semibold text-gray-900",children:"Agent 详情"})]}),t]})})]}):e.jsx("div",{className:"flex items-center justify-center h-full py-4",children:e.jsxs("div",{className:"text-center",children:[e.jsxs("div",{className:"w-8 h-8 mx-auto mb-1 rounded-full bg-blue-100 flex items-center justify-center relative",children:[e.jsx(z,{className:"w-4 h-4 text-blue-600"}),h.error>0&&e.jsx("div",{className:"absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"})]}),s.length>0&&e.jsxs("div",{className:"space-y-0.5",children:[e.jsx("span",{className:"text-xs font-bold text-gray-700",children:s.length}),h.error>0&&e.jsxs("div",{className:"text-xs text-red-600",children:[h.error," 错误"]})]})]})})]})}function Vs(){const[s,t]=i.useState({isDemoMode:!1,reason:""});return i.useEffect(()=>{(async()=>{try{const r=await(await fetch("/api/health/demo-status")).json();t({isDemoMode:r.isDemoMode||!1,reason:r.reason||""})}catch{}})()},[]),s.isDemoMode?e.jsxs("div",{className:"bg-amber-500 text-white px-4 py-2 text-center text-sm font-medium flex items-center justify-center gap-2",children:[e.jsx("svg",{className:"w-4 h-4",fill:"none",stroke:"currentColor",viewBox:"0 0 24 24",children:e.jsx("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,d:"M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"})}),e.jsx("span",{children:s.reason==="development"?"Development Mode - Using mock data for demonstration":"Demo Mode - AI responses are simulated for demonstration purposes"})]}):null}function Bs({currentModule:s,isLocalizationUnlocked:t,logs:a,breadcrumb:n,title:r,subtitle:l,onModuleChange:d,onNavigate:g,children:b}){return e.jsxs("div",{className:"flex flex-col h-screen bg-gray-50",children:[e.jsx(Vs,{}),e.jsxs("div",{className:"flex flex-1 overflow-hidden",children:[e.jsx(Ms,{currentModule:s,onModuleChange:d,isLocalizationUnlocked:t}),e.jsx(zs,{title:r,subtitle:l,breadcrumb:n,onNavigate:g,children:b}),e.jsx(Gs,{logs:a,defaultOpen:!0})]})]})}function Us({size:s="md",color:t="primary",className:a,...n}){const r={sm:"w-4 h-4 border-2",md:"w-8 h-8 border-3",lg:"w-12 h-12 border-4"},l={primary:"border-blue-200 border-t-blue-500",secondary:"border-gray-200 border-t-gray-500","agent-product":"border-indigo-200 border-t-indigo-500","agent-market":"border-cyan-200 border-t-cyan-500","agent-gtm":"border-blue-200 border-t-blue-500","agent-critical":"border-rose-200 border-t-rose-500","agent-local":"border-teal-200 border-t-teal-500"};return e.jsx("div",{className:y("rounded-full animate-spin",r[s],l[t],a),role:"status","aria-label":"加载中",...n,children:e.jsx("span",{className:"sr-only",children:"加载中..."})})}function oe(){return e.jsx("div",{className:"flex items-center justify-center h-64",children:e.jsxs("div",{className:"text-center",children:[e.jsx(Us,{size:"lg",color:"primary"}),e.jsx("p",{className:"mt-4 text-sm text-gray-600",children:"加载中..."})]})})}function Fs(s){return{global:[{label:"Ada",path:"global"}],vision:[{label:"Ada",path:"global"},{label:"视觉分析",path:"vision"}],simulation:[{label:"Ada",path:"global"},{label:"策略模拟",path:"simulation"}],localization:[{label:"Ada",path:"global"},{label:"区域适配",path:"localization"}],"demo-pages":[{label:"Ada",path:"global"},{label:"演示页面",path:"demo-pages"}],projects:[{label:"Ada",path:"global"},{label:"项目列表",path:"projects"}],skills:[{label:"Ada",path:"global"},{label:"技能管理",path:"skills"}],"v2-skills":[{label:"Ada",path:"global"},{label:"技能库",path:"v2-skills"}],"v2-teams":[{label:"Ada",path:"global"},{label:"团队协作",path:"v2-teams"}]}[s]||[{label:"Ada",path:"global"}]}function Hs(s){return{global:"产品故事",vision:"视觉分析",simulation:"策略模拟",localization:"区域适配","demo-pages":"演示页面",projects:"项目列表",skills:"技能管理","v2-skills":"技能库","v2-teams":"团队协作"}[s]||"Ada"}function $s(s){return{global:"从产品解构到 GTM 策略生成的完整 AI 协作流程",vision:"AI 驱动的产品图片智能分析",simulation:"批量消费者测试，评估 GTM 策略市场反应",localization:"基于全球策略的本地化适配","demo-pages":"从模板创建演示页面或管理现有页面",projects:"查看和管理历史执行项目",skills:"可视化配置 AI Agent 技能与绑定关系","v2-skills":"管理和定制 AI 技能","v2-teams":"团队协作与权限管理"}[s]||""}function qs(s){switch(s){case"COMPLETED":return"completed";case"ARCHIVED":return"archived";default:return"in_progress"}}function H(s,t){if(!s)return;const a=s[t];return typeof a=="string"?a:void 0}function Ks(s){const t=s.localizationStrategy,a=s.globalStrategy,n=H(t,"targetRegion")||H(t,"region")||"unknown",r=H(t,"regionName")||n,l=H(a,"strategy")||H(a,"selectedOption")||"option1";return{id:s.id,name:s.name,productId:s.productId,productName:s.productId,targetRegion:n,regionName:r,strategy:l,status:qs(s.status),createdAt:new Date(s.createdAt),updatedAt:new Date(s.updatedAt),completedAt:s.completedAt?new Date(s.completedAt):void 0,phases:[],outputs:{},activityLogs:[]}}const Ys=i.lazy(()=>E(()=>import("./GlobalStrategyWorkflow-CZdpO3Yo.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10])).then(s=>({default:s.GlobalStrategyWorkflow}))),Ws=i.lazy(()=>E(()=>import("./LocalizationWorkflow-B3yqx51K.js"),__vite__mapDeps([11,1,2,3,8,9,4,10])).then(s=>({default:s.LocalizationWorkflow}))),Qs=i.lazy(()=>E(()=>import("./index-DEfkPlqS.js"),__vite__mapDeps([12,1,8,3,13,9,4,10])).then(s=>({default:s.SkillManagementDashboard}))),Js=i.lazy(()=>E(()=>import("./index-B09pWzAh.js").then(s=>s.i),__vite__mapDeps([7,1,3])).then(s=>({default:s.StrategySimulation}))),Zs=i.lazy(()=>E(()=>import("./DemoPages-BfREm6gU.js"),__vite__mapDeps([14,1,5,3,10,13,8,9,4]))),Xs=i.lazy(()=>E(()=>import("./VisionAnalysis-DJr6Rfap.js"),__vite__mapDeps([15,1,4,3,8,9,10]))),et=i.lazy(()=>E(()=>import("./SkillsPage-CbvSLSSA.js"),__vite__mapDeps([16,1,17,4,18,9,3,8,10]))),st=i.lazy(()=>E(()=>import("./TeamsPage-6N0s4J2X.js"),__vite__mapDeps([19,1,17,4,18,9,3,8,10]))),tt=i.lazy(()=>E(()=>import("./LoginPage-BzFrbL_t.js"),__vite__mapDeps([20,1,4,18,9,10,3,8]))),at=i.lazy(()=>E(()=>import("./Ada2Layout-DamVXnDU.js"),__vite__mapDeps([21,1,4,3,22])));function rt(){const s=es(),{currentModule:t,isLocalizationUnlocked:a,skills:n,globalStrategyState:r,selectedProject:l,handleLocalizationUnlock:d,handleSkillUpdate:g,handleSkillDelete:b,handleModuleChange:o,handleProjectClick:m,handleBackToProjects:h}=Os(),{projects:N,fetchProjects:c,isLoading:v}=Se(),x=i.useMemo(()=>N.map(Ks),[N]);i.useEffect(()=>{t==="projects"&&c()},[t,c]);const f={"/":"global","/localization":"localization","/skills":"skills","/projects":"projects","/simulation":"simulation","/demo-pages":"demo-pages","/vision":"vision","/v2/skills":"v2-skills","/v2/teams":"v2-teams"};i.useEffect(()=>{const j=s.pathname,w=f[j];w&&w!==t&&o(w,{skipNavigate:!0})},[s.pathname,t,o]);const u=i.useCallback(j=>{o(j)},[o]);return e.jsxs(ss,{children:[e.jsx(le,{path:"/login",element:e.jsx(i.Suspense,{fallback:e.jsx(oe,{}),children:e.jsx(tt,{})})}),e.jsx(le,{path:"/ada2",element:e.jsx(i.Suspense,{fallback:e.jsx(oe,{}),children:e.jsx(at,{})})}),e.jsx(le,{path:"/*",element:e.jsx(Bs,{currentModule:t,isLocalizationUnlocked:a,logs:[],breadcrumb:Fs(t),title:Hs(t),subtitle:$s(t),onModuleChange:o,onNavigate:u,children:e.jsx(i.Suspense,{fallback:e.jsx(oe,{}),children:t==="v2-skills"?e.jsx(et,{}):t==="v2-teams"?e.jsx(st,{}):t==="global"?e.jsx(Ys,{onLocalizationUnlock:d}):t==="vision"?e.jsx(Xs,{}):t==="simulation"?e.jsx(Js,{}):t==="localization"?e.jsx(Ws,{isUnlocked:a,globalStrategyState:r,onNavigateToGlobal:()=>o("global")}):t==="demo-pages"?e.jsx(Zs,{}):t==="projects"?l?e.jsx(js,{project:l,onBack:h}):e.jsx(bs,{projects:x,isLoading:v,onProjectClick:m}):e.jsx(os,{children:e.jsx(Qs,{unifiedSkills:n,onCreateSkill:()=>{},onSkillUpdate:g,onSkillDelete:b})})})})})]})}function nt(){return e.jsx(as,{children:e.jsx(rt,{})})}const ke=i.createContext(void 0);function Mt(){const s=i.useContext(ke);if(!s)throw new Error("useToast must be used within ToastProvider");return s}function lt({children:s}){const[t,a]=i.useState([]),n=i.useCallback(o=>{a(m=>m.filter(h=>h.id!==o))},[]),r=i.useCallback((o,m,h=3e3)=>{const N=Math.random().toString(36).substring(7),c={id:N,type:o,message:m,duration:h};a(v=>[...v,c]),h>0&&setTimeout(()=>n(N),h)},[n]),l=i.useCallback((o,m)=>{r("success",o,m)},[r]),d=i.useCallback((o,m)=>{r("error",o,m)},[r]),g=i.useCallback((o,m)=>{r("info",o,m)},[r]),b=i.useCallback((o,m)=>{r("warning",o,m)},[r]);return e.jsxs(ke.Provider,{value:{showToast:r,success:l,error:d,info:g,warning:b},children:[s,e.jsx(it,{toasts:t,onRemove:n})]})}function it({toasts:s,onRemove:t}){const a={success:e.jsx(Ke,{className:"w-5 h-5 text-green-600"}),error:e.jsx(de,{className:"w-5 h-5 text-red-600"}),info:e.jsx(ce,{className:"w-5 h-5 text-blue-600"}),warning:e.jsx(de,{className:"w-5 h-5 text-yellow-600"})},n={success:"bg-green-50 border-green-200",error:"bg-red-50 border-red-200",info:"bg-blue-50 border-blue-200",warning:"bg-yellow-50 border-yellow-200"};return s.length===0?null:e.jsx("div",{className:"fixed top-4 right-4 z-50 flex flex-col gap-2",children:s.map(r=>e.jsxs("div",{className:y("flex items-start gap-3 p-4 rounded-lg border shadow-lg animate-slide-in min-w-[300px] max-w-md",n[r.type]),children:[e.jsx("div",{className:"flex-shrink-0 mt-0.5",children:a[r.type]}),e.jsx("div",{className:"flex-1",children:e.jsx("p",{className:"text-sm font-medium text-gray-900",children:r.message})}),e.jsx("button",{onClick:()=>t(r.id),className:"flex-shrink-0 text-gray-400 hover:text-gray-600 transition-colors",children:e.jsx(fe,{className:"w-4 h-4"})})]},r.id))})}const ot=()=>new Ze({defaultOptions:{queries:{staleTime:300*1e3,gcTime:600*1e3,retry:1,retryDelay:s=>Math.min(1e3*2**s,3e4),refetchOnWindowFocus:!1,refetchOnReconnect:!0,refetchOnMount:!0},mutations:{retry:0,retryDelay:1e3}}});function ct({children:s}){const[t]=i.useState(()=>ot());return e.jsx(Je,{client:t,children:s})}const dt={BASE_URL:"/ada-demo/",DEV:!1,MODE:"production",PROD:!0,SSR:!1,VITE_API_BASE_URL:"http://localhost:3001",VITE_API_TIMEOUT:"10000",VITE_API_URL:"http://localhost:3001",VITE_APP_NAME:"Ada 2.0",VITE_APP_VERSION:"2.0.0",VITE_ENABLE_ANALYTICS:"false",VITE_ENABLE_DEBUG:"true",VITE_ENCRYPTION_KEY:"ada2-demo-encryption-key-32chars",VITE_TOKEN_KEY:"gtm_auth_token"},ut=k({VITE_API_BASE_URL:p().url("API Base URL 必须是有效的 URL").default("http://localhost:3001"),VITE_API_TIMEOUT:p().transform(s=>Number(s)).pipe(q().positive().max(6e4)).default(()=>1e4),VITE_TOKEN_KEY:p().min(1,"Token Key 不能为空").default("gtm_auth_token"),VITE_ENCRYPTION_KEY:p().min(16,"Encryption Key 至少需要 16 个字符").refine(s=>!["gtm-agent-encryption-key-2024","your-strong-encryption-key-at-least-16-chars-long","gtm-agent-local-dev-key-2024-safe-for-development","gtm-agent-dev-only-key-change-in-production","change-this-key-in-production","dev-key-please-change"].includes(s),"请设置一个唯一的加密密钥，不要使用示例中的默认值。生产环境请使用: openssl rand -base64 32"),VITE_ENABLE_ANALYTICS:p().default("false").transform(s=>s==="true"),VITE_ENABLE_DEBUG:p().default("false").transform(s=>s==="true"),VITE_SENTRY_DSN:p().url().optional(),VITE_GOOGLE_ANALYTICS_ID:p().optional(),VITE_APP_NAME:p().default("GTM Strategy AI"),VITE_APP_VERSION:p().default("1.0.0")});function mt(){try{return ut.parse(dt)}catch(s){if(s instanceof We){const t=s.issues.map(a=>`  - ${a.path.join(".")}: ${a.message}`).join(`
`);throw console.error(`
❌ 环境变量验证失败：
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`+t+`
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

请检查 .env 文件并确保所有必需的环境变量都已正确配置。
可以参考 .env.example 文件中的示例配置。
`),new Error("环境变量验证失败，应用无法启动")}throw console.error("❌ 解析环境变量时发生未知错误:",s),s}}mt();class xt extends i.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,a){console.error("Error caught by boundary:",t,a)}render(){return this.state.hasError?e.jsx("div",{className:"min-h-screen flex items-center justify-center bg-gray-50",children:e.jsxs("div",{className:"text-center p-8",children:[e.jsx("h1",{className:"text-2xl font-bold text-gray-900 mb-2",children:"出错了"}),e.jsx("p",{className:"text-gray-600 mb-4",children:"应用遇到了一些问题，请刷新页面重试"}),e.jsx("button",{onClick:()=>window.location.reload(),className:"px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600",children:"刷新页面"}),this.state.error&&e.jsxs("details",{className:"mt-4 text-left",children:[e.jsx("summary",{className:"text-sm text-gray-500 cursor-pointer",children:"错误详情"}),e.jsx("pre",{className:"mt-2 text-xs text-red-600 bg-red-50 p-2 rounded overflow-auto",children:this.state.error.toString()})]})]})}):this.props.children}}Le.createRoot(document.getElementById("root")).render(e.jsx(Pe.StrictMode,{children:e.jsx(xt,{children:e.jsx(ts,{basename:"/ada-demo",children:e.jsx(ct,{children:e.jsx(lt,{children:e.jsx(nt,{})})})})})}));export{Lt as A,I as B,S as C,St as D,At as E,Et as F,kt as G,Tt as H,us as I,U as J,yt as K,cs as L,vt as M,ds as N,X as O,Nt as P,ee as Q,ms as S,Ct as T,E as _,W as a,xs as b,hs as c,gs as d,se as e,G as f,M as g,Ot as h,L as i,P as j,A as k,It as l,y as m,F as n,Se as o,rs as p,J as q,_t as r,Dt as s,_ as t,Rt as u,Q as v,Us as w,Mt as x,Pt as y,wt as z};
