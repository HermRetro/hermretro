/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 88f62240c9533ae7d9deaa966b3c0bb5746696a1c956bf0164c07490c890f366
 * body: sha256 dcc81533c99d64877c677d631b8b6ac31b0d6efadc2778c8b77b429ded9f1178
 */
var Fk=Object.defineProperty;var o=(e,t)=>Fk(e,"name",{value:t,configurable:!0});import{atom as ye,Button as U,Codicon as G,CopyButton as Vo,Dialog as ht,DialogContent as gt,DialogFooter as zt,DialogHeader as at,DialogTitle as lt,host as D,Input as Ka,ListRow as Pf,MessageTextContent as oi,
PALETTE_AREA as _f,randomUuid as Hn,ROUTES_AREA as Tf,SandboxedFrame as If,ScrollArea as Df,SegmentedControl as Of,SIDEBAR_NAV_AREA as Gf,Tip as Ct,useQuery as Ke,useQueryClient as Ue,useTheme as Lf,useValue as de}from"@hermes/plugin-sdk";
import{createContext as Rt,createElement as H2,memo as Ar,useCallback as Re,useContext as He,useEffect as I,useId as Na,useLayoutEffect as me,useMemo as pe,useRef as L,useState as N,useSyncExternalStore as Ff}from"react";
import{Fragment as Ve,jsx as a,jsxs as f}from"react/jsx-runtime";function zk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(zk,"createEv\
ents");var si=zk(),Jo=o((e,t)=>si.on(e,t),"on"),Yn=o((e,t)=>si.emit(e,t),"emit");function Cn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(Cn,"createRegistration");var H="hermretro",Xo="/hermretro",kt="demo",fo={id:kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Pe="hermretro",zf=`hermes plugins enable ${H}`,Zo=`/settings?tab=plugins&agent=${H}&profi\
le=${Pe}`,Ba="/settings?tab=providers",es=`/capabilities?tab=plugins&plugin=${H}`,Se="HermRetro";function Ra(e="accounts",t=Pe,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:provid\
ers",agentProfile:t,pview:e});return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(Ra,"providerSettings");var we=Object.freeze({asset:`plugin.${H}.asset`,asset_info:`plugin.${H}.asset_info`,asset_restore:`plugin.${H}.asset_restore`,assets:`plugin.${H}.assets`,benchmark:`plugin.${H}.benchmark`,benchmark_batch_delete:`\
plugin.${H}.benchmark_batch_delete`,benchmark_compare:`plugin.${H}.benchmark_compare`,benchmark_cover:`plugin.${H}.benchmark_cover`,benchmark_export:`plugin.${H}.benchmark_export`,benchmark_keep:`plug\
in.${H}.benchmark_keep`,benchmark_lineup_delete:`plugin.${H}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${H}.benchmark_lineup_save`,benchmark_play:`plugin.${H}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${H}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${H}.benchmark_prompt_save`,benchmark_rate:`plugin.${H}.benchmark_rate`,benchmark_run:`plugin.${H}.benchmark_run`,benchmark_run_start:`\
plugin.${H}.benchmark_run_start`,benchmark_run_stop:`plugin.${H}.benchmark_run_stop`,benchmark_runs:`plugin.${H}.benchmark_runs`,benchmark_setup_save:`plugin.${H}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${H}.benchmark_timeline`,benchmark_transcript:`plugin.${H}.benchmark_transcript`,build:`plugin.${H}.build`,build_restore:`plugin.${H}.build_restore`,builds:`plugin.${H}.builds`,capture_image:`p\
lugin.${H}.capture_image`,captures:`plugin.${H}.captures`,device_install:`plugin.${H}.device_install`,doctor:`plugin.${H}.doctor`,first_run:`plugin.${H}.first_run`,game_build_status:`plugin.${H}.game_\
build_status`,game_check_updates:`plugin.${H}.game_check_updates`,game_delete:`plugin.${H}.game_delete`,game_go_back:`plugin.${H}.game_go_back`,game_image:`plugin.${H}.game_image`,game_inspect:`plugin\
.${H}.game_inspect`,game_install:`plugin.${H}.game_install`,game_jobs:`plugin.${H}.game_jobs`,game_share:`plugin.${H}.game_share`,game_share_setup:`plugin.${H}.game_share_setup`,game_thumb:`plugin.${H}\
.game_thumb`,game_update:`plugin.${H}.game_update`,game_updates:`plugin.${H}.game_updates`,games:`plugin.${H}.games`,install:`plugin.${H}.install`,page_art:`plugin.${H}.page_art`,player:`plugin.${H}.p\
layer`,plugin_setting:`plugin.${H}.plugin_setting`,presentations:`plugin.${H}.presentations`,releases:`plugin.${H}.releases`,remove_tools:`plugin.${H}.remove_tools`,reset:`plugin.${H}.reset`,reset_plan:`\
plugin.${H}.reset_plan`,skins_folder:`plugin.${H}.skins_folder`,status:`plugin.${H}.status`,studio_claude_sign_in:`plugin.${H}.studio_claude_sign_in`,studio_profile:`plugin.${H}.studio_profile`}),jf=we.
asset,Uf=we.asset_info,Wf=we.asset_restore,qf=we.assets,$f=we.benchmark,Hf=we.benchmark_batch_delete,Yf=we.benchmark_compare,Qf=we.benchmark_cover,Vf=we.benchmark_export,Jf=we.benchmark_keep,Xf=we.benchmark_lineup_delete,
Zf=we.benchmark_lineup_save,em=we.benchmark_play,tm=we.benchmark_prompt_delete,nm=we.benchmark_prompt_save,rm=we.benchmark_rate,om=we.benchmark_run,Ma=we.benchmark_run_start,sm=we.benchmark_run_stop,im=we.
benchmark_runs,am=we.benchmark_setup_save,lm=we.benchmark_timeline,Ad=we.benchmark_transcript,cm=we.build,dm=we.build_restore,pm=we.builds,um=we.capture_image,fm=we.captures,mm=we.device_install,ii=we.
doctor,Qn=we.first_run,hm=we.game_build_status,gm=we.game_check_updates,ai=we.game_delete,bm=we.game_go_back,xm=we.game_image,mo=we.game_inspect,li=we.game_install,ym=we.game_jobs,ci=we.game_share,ho=we.
game_share_setup,wm=we.game_thumb,Sd=we.game_update,eR=we.game_updates,vm=we.games,Vn=we.install,km=we.page_art,sn=we.player,Am=we.plugin_setting,Pa=we.presentations,Sm=we.releases,di=we.remove_tools,
Em=we.reset,Ed=we.reset_plan,Cm=we.skins_folder,Mt=we.status,pi=we.studio_claude_sign_in,_a=we.studio_profile;var jk=Cn(),go,Uk=0,Ta,jt=ye(0),Ia=ye(0),ts=new Map,Jn=new Map;function Km(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Km,"newDiscovery");function ns(){try{
return D.state.profile?.get?.()??null}catch{return null}}o(ns,"activeProfile");var Xt=o(()=>D.activeConnectionId?.()??D.state.connectionId?.get()??null,"ambientConnection");function _e(){let e=Xt(),t=ns();
if(go?.connectionId!==e||go?.profile!==t){let n=go,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?ts.set(n.key,s):ts.delete(n.key)}go=
{connectionId:e,profile:t,key:r,id:++Uk,stamp:Symbol(),discovery:Km(ts.get(r))},n&&Ta?.(n)}return go}o(_e,"routingVisit");var Ga={get:_e,listen(e){let t=D.state.connectionId?.listen?.(e),n=D.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Nm(e,t){Ta=t;let n=jk(e,()=>{let r=go;go=void 0,Ta=void 0,ts.clear();for(let{pending:s}of Jn.values())for(let i of s)i();Jn.clear(),r&&t(r)});n.add(D.state.
connectionId?.listen?.(_e)),n.add(D.state.profile?.listen?.(_e))}o(Nm,"watchRouting");var bt=o(()=>_e().discovery,"currentRouting");function Bm({owner:e=_e(),rescan:t=!1}={}){if(e!==_e())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Km(null,t?0:r,n),Ta?.(e),e.discovery}o(Bm,"forgetRoute");var Cd=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Da=o((e,t)=>Cd(t?.connectionId??
e.connectionId,et(t)??e.profile),"targetRouteKey"),Oa=o((e,t)=>(Jn.get(e)?.deletedAt??0)>t,"deletedAfter"),Nn=o((e,t,n=0)=>!Oa(Da(e,t),n),"routeStillPresent");async function Kd(e,t,n={},r,s=jt.get()){
let i=Da(e,t),l=o(()=>!Oa(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Jn.get(i)??{deletedAt:0,pending:new Set};Jn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h=t?D.requestProfile(t,Mt,n,r):D.request(Mt,n,r);u=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Jn.get(i)===c&&Jn.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(Kd,"readRouteStatus");function Rm(e,t){let n=_e(),r=Cd(t?.connectionId??e.connectionId,et(t)??Pe),s=Jn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=jt.
get()+1,Jn.set(r,s);let i=o((c,d)=>c?.route&&Cd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of ts)i(d)&&ts.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();jt.set(s.deletedAt)}o(Rm,"forgetDeletedStudio");var Kn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Mm(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ia.set(Ia.get()+1))}o(Mm,"setAmbientStudio");function xt(){
let{selection:e,ambientStudio:t}=bt();return e?.profile===Pe?e:t||ns()===Pe?{route:null,profile:null}:null}o(xt,"studioTarget");var Pm=3e4;function et(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(et,"routeProfile");async function Wk(e,t){if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return[];let n=await D.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(et(s)===Pe)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(Wk,"profileRoutes");async function*_m(e,t,n){let r=jt.get(),s=new Set;
for(;t();){let i=jt.get(),l=await Wk(e,t),c=n?l.filter(d=>et(d)===Pe):l.filter(d=>(d?.profile??et(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=Da(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await Kd(e,d,{},void 0,r),m=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;h()&&m&&(yield{data:u,route:d,profile:et(
d),stillPresent:h,revision:r})}catch{}if(n&&!Oa(p,r))return}}if(!c.some(d=>Oa(Da(e,d),i)))return}}o(_m,"probeRoutes");async function Nd(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=Nd(e),"resume")}}o(Nd,"nextCandidate");function Tm(e,t){return Nd(_m(e,t,!1))}o(Tm,"findRoute");function Im(e,t){return Nd(_m(e,t,!0))}o(Im,"readStudioRoute");var za=Rt(()=>!0);function ve(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ve,"describeRequestError");var Dm=ye(
null);function Gm(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ns(),connectionId:Xt()}}o(Gm,"backendTarget");async function Bd(e,t,n,r,s=null,i=null){let l=Gm(
s,i);return t===Mt?{...await Kd(e,s,n,r),profile:i,target:l}:{data:s?await D.requestProfile(s,t,n,r):await D.request(t,n,r),profile:i,target:l}}o(Bd,"requestBackend");function Ut(e,t={},n){let r=_e(),
s=r.discovery;return Lm(r,s,()=>bt()===s,e,t,n)}o(Ut,"callBackend");function Om(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Om,"keepFallbackProbe");async function qk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Pm)return;t.scannedAt=Date.now(),Om(t,Tm(e,()=>bt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Om(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(qk,"discoverFallback");async function Lm(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Pe)try{return await Bd(e,r,s,i,l.route,l.profile)}catch(d){if(!ve(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Bd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Mt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ve(d).notLoaded||!n()||!t.selection?.route&&(await qk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await Bd(e,r,s,i,p.route,p.profile)}catch(u){throw ve(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Lm,"callDiscoveredBackend");async function $k(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Lm(e,t,n,Mt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Pe){
let p=t.adoption??={first:Im(e,()=>bt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Pe&&(t.scan=null,t.selection={route:u.route,profile:Pe}),t.selection.route===u.route))return{data:{...u.data,via_profile:Pe,doctorTarget:Gm(u.
route,Pe)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o($k,"fetchStatus");var Bn=[H,"status"],
bo=[H,"doctor"],Hk=Cn(),La;function Rd(e,t){return!t?.doctorTarget||Nn(e,t.doctorTarget.route,t.routeRevision)}o(Rd,"statusTargetPresent");function Md(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Md,"statusMatchesSelectio\
n");function Fm(e){Nm(e,n=>{La?.cancelQueries({queryKey:Bn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),Hk(e,()=>{La=void 0}).add(jt.listen(()=>{La?.invalidateQueries(
{queryKey:Bn,predicate:o(({queryKey:n,state:r})=>!Rd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Fm,"startBackend");function Fa({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Fa,"cancelQuery");async function Yk(e,t,n){let r=_e();if(r.profile!==t||r.connectionId!==n)return Fa(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>bt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await $k(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(Yk,"fetchStatusForQuery");async function ui(e,t,n){
if(!t())return Fa(e),null;try{let r=await n();return t()?r:null}finally{t()||Fa(e)}}o(ui,"fetchWhileCurrent");async function Qk(e,t){if(e?.route)return D.requestProfile(e.route,ii,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return ui(t,()=>e.profile===ns()&&e.connectionId===Xt(),()=>D.request(ii,{},6e4))}o(Qk,"fetchDoctor");function Pd(e,t=ns()){let n=e?.doctorTarget;return{queryKey:[
...bo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>Qk(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Pd,"doctorQueryOptions");function Vk(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:Bn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(Vk,"lastStatu\
s");function zm({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0}){let s=Ue();I(()=>{La=s},[s]);let i=de(D.state.gateway);de(D.state.connectionId??Dm),de(D.state.profile??Dm),de(jt);let l=_e(),{connectionId:c,
profile:d}=l,p=de(D.state.focusedSessionId),u=i==="open",h=o(()=>l===_e(),"isCurrentGateway"),m=[...Bn,p??null,d,c],g=Ke({queryKey:m,queryFn:o(v=>Yk(v,d,c),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:
3e4,staleTime:2e3,placeholderData:o(()=>Vk(s,d,c),"placeholderData"),retry:!1}),b=g.data,x=!!b?.ok,y=b?.doctorTarget,A=o(()=>h()&&n&&u&&x&&!g.isError&&Rd(l,b)&&(!y||Md(l,y)&&(b.routeVisit===l.stamp||!!y.
route)),"canOpenPlayer"),w=!!(y&&Rd(l,b)&&(y.route||y.connectionId===c&&y.profile===d)),S=Ke({...Pd(g.data,d),enabled:n&&r&&u&&x&&!g.isError&&w,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
k="checking";return u?g.isError?k=ve(g.error).notLoaded?"unavailable":"failed":g.data&&!g.data.ok?k="error":x&&(k="ok"):k="offline",{backend:k,canOpenPlayer:A,connected:u,doctor:S,gateway:i,isCurrentGateway:h,
status:g,statusKey:m}}o(zm,"useBackend");async function yt(e,t={},n){let r=bt().selection?.route;return r?D.requestProfile(r,e,t,n):D.request(e,t,n)}o(yt,"callStudio");function ja(e,t){let n=_e();return r=>n!==
_e()||!t()?(Fa(r),null):yt(sn,{id:e},3e4)}o(ja,"studioPlayerRequest");async function _d(e=yt,{catalog:t=!1}={}){let n=await e(vm,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(_d,"readGamesShelf");async function De(e,t={},n,r){let s=xt();if(!s)throw new Kn;return s.route?r?D.requestProfile(s.route,
e,t,n,r):D.requestProfile(s.route,e,t,n):D.request(e,t,n)}o(De,"callStudioOnly");function Je(e,t){let{message:n,notLoaded:r}=ve(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Je,"studioError");function We(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(We,"stored");function ke(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(ke,"remember");var fi=null;function jm(e){return fi=e,()=>{fi===e&&(fi=null)}}o(jm,"lendGo");async function Id(e,t){try{return await D.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Id,"insertText");
async function Jk(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Id(t,n))return!0}return!1}o(Jk,"insertWhenMount\
ed");function Ua(e,t){return{target:{profile:e?Pe:null,chatRoute:e},canUseBackend:t}}o(Ua,"studioChat");var Td=o(()=>D.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Dd(e,t,{
fresh:n=!1,target:r=xt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);D.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Id(null,t)){Td();return}if(!s())return;
let c=D.state.focusedSessionId.get();if(c&&await Id(c,t)){Td();return}}if(!s())return;if(typeof D.newChat=="function")try{if(await(i?D.newChat(r.chatRoute??i):D.newChat()),await Jk(e,"new",t,s)){Td();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);D.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Dd,"sendPromptToChat");var Pt=o(e=>!!e&&e.id!==kt&&e.source!==!0,"chatless");function Ht(e,t,n=null,r=()=>!0){if(r()){if(t.id===
kt)return n?Dd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Pt(t)){if(n&&Yn("games.chatPromptRequested",{game:t,prompt:n}),fi){fi("build",t.id);return}ke(e,"page","build")&&ke(e,"buildSelected",t.id),D.
navigate(Xo)}}}o(Ht,"openGameChat");var Um=5e3,Wm="modelCatalogs",Xk=4,Od=new Map,Gd=null,mi=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Wa=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Ld=o((e,t)=>Wa(e).find(n=>n?.slug===
t.slug),"rowOf");function qm(e){Gd=e??null,Od.clear()}o(qm,"keepCatalogs");function $m(){let e=We(Gd,Wm);return Array.isArray(e)?e.filter(Array.isArray):[]}o($m,"saved");var Hm=o(e=>Od.get(e)??{providers:$m().
find(([t])=>t===e)?.[1]},"settledOn");function Ym(e,t){let n=mi(e),r=mi(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Ym,"keepListed");function Zk(e,t){let n=Hm(e),r=Wa(t).map(s=>s.total_models>mi(s).length?Ym(Ld(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Od.set(e,{providers:r}),ke(Gd,Wm,[...$m().filter(([s])=>s!==e).slice(1-Xk),[e,r]])}o(Zk,"settle");var eA=o((e,t)=>Wa(
t).length?{...t,providers:t.providers.map(n=>Ym(Ld(e,n),n))}:t,"keepModels"),tA=o((e,t)=>Wa(t).some(n=>mi(Ld(e,n)).some(r=>!mi(n).includes(r))),"leavesOut");function qa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Hm(l),since:null},u=await r(),h=p.since!==null,m=h&&c-p.
since<Um;return h&&!m&&!tA(p.first,u)?(s?.promise===i&&Zk(l,u),{answer:u,source:l,since:null}):{answer:eA(p.answer,u),source:l,since:m?p.since:Date.now(),first:m?p.first:h?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Um:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(qa,"catalogRead");var _t=ye(null),$a=new Set,hi=new Map;function Ha(e,t=()=>{}){let n=[...$a].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(Ha,"afterSaves");var Kt=o((e,t=()=>{})=>{if(_t.get()!==e&&!hi.has(e)){let n=o(s=>()=>{hi.delete(e),s()},
"settled"),r=Ha(n(()=>_t.set(e)),n(t));r&&hi.set(e,r)}},"claimLive"),Zt=o(e=>{hi.get(e)?.(),hi.delete(e),_t.get()===e&&_t.set(null)},"releaseLive"),rs=o((e,t)=>_t.get()===e?Ha(t):t(),"leaveLive");var os=ye({});function Qm({gameId:e,...t}){os.set({...os.get(),[e]:t})}o(Qm,"notePresented");function Vm(e=null,t=void 0){let n=ye(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=De(
Pa,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(ve(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:os.get(),since:n,
capture:s,startedChat:e}}o(Vm,"selectionState");async function Fd(e,t){let n=Vm(e,t);return await n.capture(),n}o(Fd,"playerSelection");function Jm(){let e=ye(Vm()),t=ye(null),n=null,r=o(i=>rs(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Fd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Jm,"createBuildPlayerVisit");var Xm=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
ting-conic-gradient(var(--ui-bg-quaternary)
0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 8px 8px;border:0;border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);cursor:zoom-in;display:inline-flex;flex:none;height:40px;justify-cont\
ent:center;
overflow:hidden;padding:0;transition:box-shadow .15s ease,transform .15s ease;width:40px}.cs-b-th:hover{box-shadow:inset 0 0 0 1px var(--ui-accent);transform:translateY(-1px)}.cs-b-th img{height:100%;\

image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-spr{display:block;height:100%;image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:100%}.cs-b-th.xs{border-ra\
dius:4px;
height:20px;width:20px}.cs-b-th.lg{border-radius:8px;height:84px;width:112px}.cs-b-th.screen{aspect-ratio:160 / 144;border-radius:4px;height:auto;width:100%}.cs-b-th.fresh{animation:cs-b-pop .35s ease\
-out;
box-shadow:inset 0 0 0 1px var(--ui-accent),0 0 0 3px color-mix(in srgb,var(--ui-accent) 22%,transparent)}.cs-b-th.loading{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaterna\
ry);
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Zm=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var eh=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var th=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
argin:0}
.cs-b{display:grid;grid-template-columns:minmax(0,1fr);height:calc(100svh - 130px);min-height:480px;position:relative}.cs-b-library-error{padding:0 24px}.cs-b-game{align-items:center;appearance:none;b\
ackground:transparent;
border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;gap:8px;padding:7px 8px;text-align:left;transition:background .12s ease}.cs-b-game[aria-current]{back\
ground:var(--ui-bg-quaternary);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-game:hover,.cs-b-game:focus-visible{background:var(--ui-bg-quaternary)}.cs-b-game .nm{display:flex;flex:1;flex-direction:co\
lumn;
min-width:0}.cs-b-game .nm b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-game .nm small{color:var(--ui-text-quaternary);font-size:11px;overflow:hidden;text-overflow\
:ellipsis;
white-space:nowrap}.cs-b-game.wait .nm small{color:var(--ui-yellow)}.cs-b-game .dot{background:var(--ui-text-quaternary);border-radius:50%;flex:none;height:6px;width:6px}.cs-b-game .dot.new{background\
:var(--ui-accent);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-accent) 25%,transparent);height:7px;width:7px}.cs-b-game .dot.wait{animation:cs-b-pulse-y 1.6s infinite;background:var(--ui-yellow);height:7px;width:7px\
}
.cs-b-spin{animation:cs-b-spin .9s linear infinite;border:2px solid var(--ui-accent);border-radius:50%;border-right-color:transparent;display:inline-block;flex:none;height:10px;width:10px}@keyframes c\
s-b-spin{to{
transform:rotate(360deg)}}`;var zd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},ee="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ye="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var nh="96px",rh=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${nh}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${nh}) +
140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-items:center;display:flex;flex-direction:column;pointer-events:auto;text-align:center;width:100px}.cs-b-shelf-cart .cs\
-cart{
filter:drop-shadow(0 6px 6px color-mix(in srgb,black 45%,transparent));width:100px}.cs-b-shelf-cart .cs-cart:hover,.cs-b-shelf-cart .cs-cart:focus-visible{transform:translateY(-10px) rotate(-2deg)}.cs\
-b-shelf-cart
.cap{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;gap:2px;height:var(--cs-b-cap);justify-content:flex-start;padding-top:3px}.cs-b-shelf-cart .cap b,.cs-b-shelf-cart .cap\

small{background:color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 80%,transparent);max-width:120px;overflow:hidden;padding:0 6px;text-overflow:ellipsis;white-space:nowrap}.cs-b-shelf-cart .cap b\
{
color:var(--ui-text-primary);font-size:12px;font-weight:600;line-height:16px}.cs-b-shelf-cart:has(.cs-cart:hover) .cap b,.cs-b-shelf-cart:has(.cs-cart:focus-visible) .cap b{color:var(--ui-accent)}.cs-\
b-shelf-cart
.cap small{align-items:center;color:var(--ui-text-secondary);display:inline-flex;font-size:10.5px;gap:5px;line-height:15px}.cs-b-shelf-cart.wait .cap small{color:var(--ui-yellow)}.cs-b-shelf-cart .cap\

small .dot{border-radius:50%;flex:none;height:7px;width:7px}.cs-b-shelf-cart .cap small .dot.wait{background:var(--ui-yellow)}.cs-b-shelf-cart .cap small .dot.new{background:var(--ui-accent)}.cs-b-she\
lf-cart
.cap small .cs-b-spin{height:8px;width:8px}.cs-b-shelf-more{align-items:center;aspect-ratio:299 / 340;background:color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 55%,transparent);border:2px dash\
ed
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${ee};justify-content:center;width:100px}.cs-b-shelf-more:\
hover,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var ss=[],jd=new Set,oh=o(()=>{for(let e of jd)e()},"changed");function Ud(){return ss.length?ss[ss.length-1].id:null}o(Ud,"wantedBackground");function sh(e){return jd.add(e),()=>jd.delete(e)}o(sh,"on\
BackgroundChange");function Sr({id:e}){return me(()=>{let t={id:e};return ss.push(t),oh(),()=>{ss.splice(ss.indexOf(t),1),oh()}},[e]),null}o(Sr,"Background");var is=ye(null);function gi(e,t){if(e!==_e())return;let n=is.get();t?.length?(n?.owner!==e||JSON.stringify(t)!==JSON.stringify(n.ids))&&is.set({owner:e,ids:t,token:Symbol()}):n&&is.set(null)}o(gi,"rec\
ordProviders");function as(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&
i.aliases?.includes(t));return s.length===1?s[0]:null}o(as,"confirmedProvider");function ih(e,t){if(!t||t.owner!==_e())return e;let n=Array.isArray(e?.providers)?e.providers:[],r=new Map(t.ids.map(l=>[
l,as(n,l)])),s=new Set(r.values()),i=n.filter(l=>s.has(l));return{...e,providers:i,resolved:r,token:t.token}}o(ih,"selectedCatalog");function Wd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;
if(!e?.resolved)return!0;let n=e.resolved.get(t.provider)??e.providers.find(r=>r.slug===t.provider);return n?.authenticated&&n.models?.includes(t.model)}o(Wd,"allowedDraft");function ah(e,t){let n=is.
get();if(!(!n&&!e?.token)&&(n?.owner!==_e()||n.token!==e?.token||!Wd(e,t)))throw new Error("Choose an available model from your selected providers.")}o(ah,"requireDraftRoute");var lh=o(()=>xt()?.route?.connectionId??Xt(),"answering");function Er(e,t=!0,n={}){let r=de(is),s=de(D.state.gateway);de(jt),de(Ia);let i=xt(),l=lh(),c=qa(Ue(),[H,"models",l,e??"profile"],()=>l,()=>De(
"model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),d=Ke({...c,queryFn:o(u=>ui(u,()=>lh()===l,c.queryFn),"queryFn"),enabled:t&&s==="open"&&!!i,staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1,...n}),p=pe(()=>e?d.data:ih(d.isError||d.isPending?null:d.data,r),[e,d.data,d.isError,d.isPending,r]);return!e&&r?.owner===_e()?{...d,data:p}:d}o(Er,"useModelOptions");var nA="/settings?tab=providers";function rA(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(rA,"noProviderReady");function ch(){
let e=Er(null,!0,{refetchOnMount:"always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!rA(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(G,{name:"\
warning",size:14}),f("span",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Pe} profile yet.`}),` ${Se} needs one to answer. Your idea stays here until you sen\
d it.`,` In Settings › Providers, check that “Applies to” is ${Pe}.`]}),f(U,{onClick:o(()=>D.navigate?.(nA),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"settings-gear",size:14}),"\
Open provider settings"]})]})}o(ch,"ProviderNotice");var dh="buildStartWith",xo=ye(!1),qd=null,ph=null;function uh(e){ph=e}o(uh,"setStartPlanListener");function fh(e){qd=e??null;try{xo.set(qd?.storage?.get(dh,null)==="plan")}catch{}}o(fh,"restoreStartPl\
an");function mh(){let e=o(t=>{xo.set(t),ke(qd,dh,t?"plan":"build"),ph?.(t)},"choose");return[de(xo),e]}o(mh,"useStartPlan");var Xn=ye({idea:"",plan:!1,rev:0}),bi=ye(!1),hh="buildNewGame",$d=null,oA=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function sA(e){
ke($d,hh,e.idea||e.plan!==xo.get()?{idea:e.idea,plan:e.plan}:null)}o(sA,"save");function gh(e){$d=e??null,fh(e),uh(t=>{Xn.get().idea||xi({plan:t})});try{let t=$d?.storage?.get(hh,null);Xn.set({...oA(t&&
typeof t=="object"?t:{plan:xo.get()}),rev:Xn.get().rev})}catch{}}o(gh,"restoreNewGameDraft");function xi(e){let t=Xn.get(),n={...t,...e,rev:t.rev+1};Xn.set(n),sA(n)}o(xi,"editNewGameDraft");function bh(e){
Xn.get().rev===e&&xi({idea:"",plan:xo.get()})}o(bh,"clearNewGameDraft");var iA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ya({draftFocus:e,onStart:t,picker:n=null,updating:r=!1}){let s=de(Xn),i=s.idea,l=s.plan?"plan":"build",c=o(g=>xi({idea:g}),
"setIdea"),d=o(g=>xi({plan:g==="plan"}),"setMode"),p=de(bi),u=L(null);me(()=>{let g=u.current;g&&(g.style.height="auto",g.style.height=`${Math.min(Math.max(g.scrollHeight,66),220)}px`)},[i]),me(()=>{let g=u.
current;if(!(!g||!e)){if(e.current){let{start:b,end:x,direction:y}=e.current;e.current=null,g.focus(),g.setSelectionRange(b,x,y)}return()=>{!t&&g.ownerDocument.activeElement===g&&(e.current={start:g.selectionStart,
end:g.selectionEnd,direction:g.selectionDirection})}}},[]);let h=o(async()=>{if(!t||bi.get()||!i.trim()||r)return;let{rev:g}=Xn.get();bi.set(!0);try{await t({idea:i,name:"",plan:l==="plan"})===!0&&bh(
g)}finally{bi.set(!1)}},"start"),m=o(g=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.key)){g.preventDefault();let b=l==="build"?"plan":"build";d(b),g.currentTarget.parentElement?.querySelector(
`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"\
making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:p,onChange:o(g=>c(g.target.value),"onChange"),onKeyDown:o(g=>{g.key==="Enter"&&!g.shiftKey&&
!g.nativeEvent?.isComposing&&(g.preventDefault(),h())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:u,rows:3,value:i}),f("div",{className:"\
cs-b-comp-row",children:[n,a("span",{className:"cs-grow"}),a("button",{"aria-label":l==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:!t||p||r||!i.trim(),onClick:o(()=>{h()},
"onClick"),title:t?r?"hermretro is updating. You can start in a moment.":l==="plan"?"Start planning":"Start building":"Installing game tools",type:"button",children:[a(G,{name:"arrow-up",size:14},"ico\
n"),a("span",{className:"cs-sr",children:p?"Starting…":"Start"},"label")]})]})]}),t&&a(ch,{},"providers"),a("div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:iA.map(
g=>f("button",{"aria-checked":l===g.id,className:l===g.id?"cs-b-opt on":"cs-b-opt","data-mode":g.id,onClick:o(()=>d(g.id),"onClick"),onKeyDown:m,role:"radio",tabIndex:l===g.id?0:-1,type:"button",children:[
a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:g.title}),a("span",{children:g.text}),a("em",{children:g.ends})]})]},g.id))})]})}o(Ya,"BuildNewGame");function Qa(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Qa,"backgroundOf");var aA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,lA=/^#[0-9a-f]{6}$/i;var Cr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),yi=o(e=>typeof e=="string"&&e.length<=4e6&&aA.test(e)?e:"","cleanImage"),xh=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&lA.test(t)):null,"cleanColors");function yh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Cr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Cr(
n,600)]))}o(yh,"cleanMetadata");function cA(e,t){let n=xh(e?.colors),r=xh(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Cr(e?.id,200),name:Cr(e?.name,120),role:Cr(e?.role,40),
metadata:yh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:yi(e?.image)}}o(cA,"cleanMark");var Hd=o(e=>Array.isArray(e)?e.slice(0,20).map(cA).filter(t=>t.id):[],"cleanMarks");function wh(e){
return{target:{name:Cr(e?.target?.name,120),role:Cr(e?.target?.role,40),metadata:yh(e?.target?.metadata)},note:Cr(e?.note,2e3),image:yi(e?.image)}}o(wh,"cleanNote");var vh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},kh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},Ah=o(e=>Object.hasOwn(kh,e)?kh[e]:e.length===1?e.toUpperCase():e,"cap"),dA=new Set(["shift","control","alt","meta","tab","escape"]);function Yd(e){
let t=new Map;for(let[r,s]of Object.entries(vh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!dA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(vh).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(Ah(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Yd,"bindingsFor");var Sh=Yd(),wi=Sh.buttons;function Eh(e,t=Sh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?Ah(n):null}
o(Eh,"gameKey");var ct=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Tt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),MM=Object.freeze(["full","screen","device"]),PM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),yo=160,an=144,Ch=850/1440,Kh=.621177;var uA="input, textarea, select, [contenteditable]",fA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",mA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Nh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),hA=2500;function gA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Qa(e.parentElement,getComputedStyle).css,ink:t.color}}o(gA,"appColours");function bA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(bA,"themeCss");function Qd(e,t){let n=e.target;return!Eh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(uA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(fA):!e.key.startsWith("Arrow")||!n?.closest?.(mA)}o(Qd,"forwardsGameKey");function Rn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=N(!1),[
d,p]=N(Nh),[u,h]=N([]),m=L(new Map),g=L(0),b=L({}),x=L(),y=L(!s),A=L(!1),w=L(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let S=Re(R=>{try{t.current?.contentWindow?.postMessage(R,"*")}catch{}},
[]),k=Re((R,T={})=>S({cs:"cmd",...T,type:R}),[]),v=Re(()=>k(b.current.visible?ct.RELEASE:ct.HOLD),[]),E=L(""),M=Re(R=>{let T=t.current?bA(gA(t.current)):"";T&&!(R&&T===E.current)&&(E.current=T,k(ct.THEME,
{css:T}))},[]),K=Re(()=>{for(let{key:R,code:T}of w.current.values())k(ct.KEY,{key:R,code:T,down:!1});w.current.clear()},[]),B=Re(()=>{x.current=void 0,p(Nh),h([]),w.current.clear(),A.current=!1;for(let R of m.
current.values())R();m.current.clear()},[]);I(B,[i,B]),I(()=>{if(!s)return;let R=o(T=>{y.current=!!(s.current&&T.target&&s.current.contains(T.target)),y.current||K()},"arm");return window.addEventListener(
"pointerdown",R,!0),window.addEventListener("focusin",R,!0),()=>{window.removeEventListener("pointerdown",R,!0),window.removeEventListener("focusin",R,!0)}},[]);let C=Re((R,T,F=hA)=>new Promise(z=>{let j=++g.
current;m.current.set(j,(V=T)=>z(V)),k(R,{id:j}),e.setTimeout(()=>{m.current.has(j)&&(m.current.delete(j),z(T))},F)}),[]);I(()=>{let R=o((z,j)=>{let V=m.current.get(z);V&&(m.current.delete(z),V(j))},"\
answer"),T={[Tt.LISTENING]:z=>{B(),A.current=z.saves===!0,v(),M(!1)},[Tt.FOCUS]:z=>c(!!z.value),[Tt.SNAP]:z=>R(z.id,yi(z.url)),[Tt.STATE]:z=>{M(!1),x.current=Yd(z.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!z.paused,muted:!!z.muted,annotating:!!z.annotating,recording:!!z.recording})},[Tt.MARKS]:z=>h(Hd(z.marks)),[Tt.TAKEN]:z=>R(z.id,{image:yi(z.image),marks:Hd(z.marks)}),
[Tt.FLUSHED]:z=>R(z.id,z.kept===!0),[Tt.NOTE]:z=>{b.current.onAnnotate?.(wh(z))},[Tt.LOG]:z=>z.level==="error"&&console.warn("[Chromatic player]",String(z.text??"").slice(0,500))},F=o(z=>{let j=t.current,
V=z.data;j&&z.source===j.contentWindow&&V&&typeof V=="object"&&T[V.cs]?.(V)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),I(()=>{if(!n)return;
let R=o(T=>{let F=T.type==="keydown",z=T.code||T.key,j=w.current.get(z);if(!F&&j){w.current.delete(z),k(ct.KEY,{...j,down:!1});return}!t.current||!y.current||!Qd(T,x.current)||(T.preventDefault(),T.repeat||
(F&&w.current.set(z,{key:T.key,code:T.code}),k(ct.KEY,{key:T.key,code:T.code,down:F})))},"forward");return window.addEventListener("keydown",R),window.addEventListener("keyup",R),window.addEventListener(
"blur",K),()=>{window.removeEventListener("keydown",R),window.removeEventListener("keyup",R),window.removeEventListener("blur",K),K()}},[n]),I(()=>{if(!n||!i||typeof MutationObserver!="function")return;
M(!0);let R=new MutationObserver(()=>M(!0));return R.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>R.disconnect()},[n,i]),
I(v,[n,i]),I(()=>{let R=o(()=>A.current?{kept:C(ct.FLUSH,!1),resume:o(()=>k(ct.RESUME),"resume")}:null,"save");return $a.add(R),()=>$a.delete(R)},[]);let O=Re(R=>k(ct.PRESS,{action:R}),[]),P=Re(()=>C(
ct.SNAP,""),[]),_=Re(()=>C(ct.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:O},marks:u,snap:P,send:k,press:O,takeMarks:_}}o(Rn,"usePlayerBridge");function xA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(xA,"createSlots");var Vd=xA();
function Kr({name:e,props:t={},slots:n=Vd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Kr,"Slot");var Bh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Xe({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Bh,pathLength:100}),a("path",{className:"run",d:Bh,pathLength:100})]}),a("span",{children:e})]})}
o(Xe,"Working");var Yt=Rt(null),np=Rt(!1),Zn=new Map,Mn=new Map,Ja=new Set,Nr=new Set,Zd=ye(0),Rh=200,Jd=32*1024*1024,yA=15e3,vi={state:"loading"},Mh={state:"none"},Va=0,Xd=0,ep=!1,Ph=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),tp=o(e=>Zn.get(e)??Mn.get(e),"findAsset"),_h=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>yA,"expired");function rp(e){let t=Mn.get(e);t&&(Va-=t.bytes,Mn.delete(e),Ja.delete(e))}o(rp,"dropCac\
hedAsset");function wA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Mn.size<Rh&&Va+r<=Jd;if(!(r>Jd||!e.listeners.size&&!s))for(e.bytes=r,Mn.set(e.
key,e),e.listeners.size||Ja.add(e.key),Va+=r;Mn.size>Rh||Va>Jd;)rp(Ja.values().next().value??Mn.keys().next().value)}o(wA,"keepCachedAsset");async function vA(e){let{path:t,version:n,root:r}=e,s=Mh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await De(jf,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(Zn.get(e.key)===e&&!(!e.listeners.size&&(Zn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),wA(e);for(let i of e.listeners)i(s)}}o(vA,"loadAsset");
function kA(){for(ep=!1;Xd<4&&Nr.size;){let e=Nr.values().next().value;if(Nr.delete(e),!e.listeners.size){Zn.delete(e.key);continue}Xd+=1,vA(e).finally(()=>{Xd-=1,Th()})}}o(kA,"pumpAssets");function Th(){
!ep&&Nr.size&&(ep=!0,queueMicrotask(kA))}o(Th,"scheduleAssetPump");function op(e,t,n,r){let s=Ph(e,t,n),i=tp(s),l=_h(i);if(i?l?(rp(s),i.result=vi,i.failedAt=0,Nr.add(i)):Mn.delete(s)&&(Mn.set(s,i),Ja.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:vi,failedAt:0},Nr.add(i)),Zn.set(s,i),i.listeners.add(r),Th(),l)for(let c of i.listeners)c(i.result);else i.result!==vi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Zn.get(s)!==i||(Nr.delete(i)||i.result!==vi)&&Zn.delete(s)})}}o(op,"subscribeAsset");function Xa(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Mn)n(s)&&rp(r);for(let[r,s]of Zn)n(s)&&(Zn.delete(r),Nr.delete(s));Zd.set(Zd.get()+1)}o(Xa,"forgetAsset");
function sp(){return de(Zd)}o(sp,"usePutBack");function It(e,t){let n=sp(),r=He(Yt),s=He(np),i=e?Ph(e,t,r):null,l=i&&!s?_h(tp(i)):!1,c=Re(d=>e&&!s?op(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Ff(c,()=>i?tp(
i)?.result??vi:Mh)}o(It,"useAsset");function Br(e,t){let n=He(Yt),r=It(e,t),{state:s,asset:i}=r,l=L(null);me(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Br,"useAssetPreview");var ip=ye(!1);function Dt(){return!!ip.get()}o(Dt,"isUpdating");function Za(){return!!de(ip)}o(Za,"useUpdating");function ln(e){ip.set(!!e)}o(ln,"setUpdating");var cn="hermretro is updating. You can s\
tart again in a moment.";var Rr=o(e=>e.key??e.path,"attachmentKey");function ap(e,t){let n=new Set(e.map(Rr));return[...e,...t.filter(r=>!n.has(Rr(r)))]}o(ap,"mergeAttachments");var Ih=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var lp=new Set(["openai-codex","openai-api"]),wo=o((e,t)=>lp.has(e)&&t?.fast===!0,"hasFastMode"),ki=o((e,t)=>({model:t.model,provider:t.provider,...e&&!wo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Ai="chromatic_present_game",vo="chromatic_rom_build",Dh=new Set([vo,"chromatic_web_preview"]),el="chromatic_build_report",Mr="delegate_task";var tl=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],dp="async_delegation_complete",AA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ze=o(e=>typeof e=="string"?e:"","text"),dn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),er=o((e,t=220)=>{let n=Ze(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Si(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Si,"helperStatus");var Gh=o(e=>e.status!=="working","settled");function SA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(SA,"withTail");
function EA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(EA,"activityOf");function Lh(e={},t,n=Date.now()){let r=t.payload??{},s=Ze(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Gh(i))return e;let c=t.type==="subagent.complete",d=c?Si(Ze(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ze(r.tool_name)?{name:r.tool_name,text:er(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&er(r.text)?{text:er(r.
text)}:null,h=dn(r.duration_seconds),m={id:s,parentId:Ze(r.parent_id)||i?.parentId||null,depth:dn(r.depth)??i?.depth??1,goal:Ze(r.goal)||i?.goal||"",model:Ze(r.model)||i?.model||null,delegationId:Ze(r.
delegation_id)||i?.delegationId||null,childSession:Ze(r.child_session_id)||i?.childSession||null,taskIndex:dn(r.task_index)??i?.taskIndex??0,taskCount:dn(r.task_count)??i?.taskCount??1,status:d,activity:EA(
i?.activity??null,t.type,p,u),tail:p?SA(i?.tail??[],p):i?.tail??[],summary:c&&er(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:m},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Lh,"reduceHelpers");function Fh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ze(s?.subagent_id),l=r[i];
if(!i||l&&Gh(l))continue;let c=Si(Ze(s.status)),d=dn(s.started_at),p=Ze(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ze(s.parent_id)||l?.parentId||null,depth:dn(s.depth)??l?.depth??1,goal:Ze(s.goal)||l?.goal||"",model:Ze(s.model)||l?.model||null,delegationId:Ze(s.delegation_id)||l?.delegationId||null,childSession:Ze(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Fh,"rosterHelpers");function Oh(e,t){return{
index:dn(e.task_index)??t,status:Si(Ze(e.status)||(e.error?"failed":"completed"),!0),summary:er(e.summary||e.error,400)||null,duration:dn(e.duration_seconds),subagentId:Ze(e.subagent_id)||null,model:Ze(
e.model)||null}}o(Oh,"outcomeOf");var cp=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function zh(e){if(!e||typeof e!="object")return null;let t=cp(e.results),n=Ze(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>er(d,400)):[],s=cp(e.refused).map(Oh),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ze(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:cp(e.units).
map(d=>({delegationId:Ze(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>dn(p)!=null):[]})),results:t.map(Oh)}}o(zh,"delegationOf");var CA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},KA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,NA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function BA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(BA,"metadataOf");function RA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(NA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Si(l[2],!0),summary:er(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Si(t,!0),summary:er(
r,400)||null,duration:s?Number(s):null}]:[]}o(RA,"noticeTasks");function nl(e){return e?.display_kind?e.display_kind===dp:AA.test(Ze(e?.text??e?.content))}o(nl,"isHelperNotice");function rl(e,t=Ze(e?.
text)||Ze(e?.content)){let n=BA(e),r=Ze(e?.display_text)||Ze(n.display_text),s=KA.exec(r.trim()),i=RA(t),l=dn(n.task_count)??(i.length||1),d=(dn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?CA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ze(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:er(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(rl,"helperNotice");function ol(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(ol,"noticesOf");function sl(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(sl,"noticedTask");var MA=new Set(["added","changed","removed"]),PA=new Set(["passed","failed","not run","blocked","needs review"]),_A=100,TA=9,IA=160,Qt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),ls=o((e,t,n)=>Array.isArray(e)?e.map(r=>Qt(r,n)).filter(Boolean).slice(0,t):[],"lines");function pp(e,t,n=null){let r=Qt(e,IA);return r?{reason:r,notVerified:ls(t,8,300),notCurrent:Qt(n,300)}:null}
o(pp,"normalizeUnfinished");function up(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(up,"mergeUnfinished");function fp(e){if(!e||typeof e!="object")return null;let t=Qt(e.title,60),n=Qt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Qt(s?.id,TA),text:Qt(s?.text,100),result:PA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,_A);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:MA.has(s?.kind)?s.kind:"changed",text:Qt(s?.text,140),asset:Qt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Qt(s?.
check,80),question:Qt(s?.question,140),works:Qt(s?.works,32),issues:ls(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:ls(e.tested,6,100),untested:ls(e.untested,6,100),
checks:r,difficulty:Qt(e.difficulty,240),notes:ls(e.notes,3,200),suggestions:ls(e.suggestions,4,60),unfinished:pp(e.unfinished,e.notVerified)}}o(fp,"normalizeReport");var Ei=o(e=>`${e.id} · ${e.text}`,
"checkLine");function jh(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Ei)],failed:t.filter(r=>r.result==="failed").map(
Ei),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Ei(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(jh,"reportLines");var cs=o((e,t)=>String(e??"")===el?fp(t):null,"rep\
ortOf");function Pn(e){if(e&&typeof e=="object")return e._multimodal?Pn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(Pn,"toolResultObject");function Wh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Wh,"toolBuildRef");function qh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(qh,"jsonValue");function Uh(e){let t=qh(e);return t&&typeof t=="object"?t:null}o(Uh,"callArgs");function pn(e,t,n){let r=Uh(n);if(t==="to\
ol_call"){let s=qh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Uh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(pn,"unwrapCalls");function il(e){let t=Pn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(il,"toolFailed");function DA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(DA,
"engineError");var OA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],GA=16;function ko(e){
if(!e||typeof e!="object")return null;let t={};for(let n of OA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,GA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(ko,"stepArgs");function al(e,t,n=!0){let r=Pn(t),s=n&&e===vo?Wh(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===el&&i.ok===!0?fp(i.report):null,
u=String(e??"")===Ai&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),m=String(e??"")===Mr?zh(i):null;return{error:(c(i.error)??DA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?pp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...m?{helpers:m}:{}}}o(al,"stepInfo");function tr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(tr,"withInfo");var ll=ye(null),mp=o(()=>ll.get(),"buildShowing"),Pr=ye({});function ps(e,t){let n=Pr.get();Pr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(ps,"injectBuildDraft");var Ge=ye({}),cl=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),_r=ye(new Set),Vt=new Map,Ci=o(e=>Vt.has(e),"isBuildSession"),ds=new Map,$h=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...tl],us=ye(null),dl=o((e,{key:t,id:n,origin:r})=>us.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),pl=o(()=>us.set(null),
"closeHelperPanel"),Hh=o(()=>typeof Hn=="function"?Hn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function hp(){let e=xt()?.route;if(!e||
typeof D.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Xt(),et(e)??"default"]),n=ds.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>D.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{ds.get(t)===r&&ds.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ve(s).message)});ds.set(t,r),await r}o(hp,"retainChatRoute");function ul(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(ul,"detachedChat");function Yh(){for(let n of ds.values())n.then(r=>r?.()).catch(
()=>{});ds.clear(),Vt.clear();let e=Ge.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=ul(s);Ge.set(n)}}o(Yh,"releaseBuildChats");async function tt(e,t={},n){
let r=xt();if(!r)throw new Kn;let{route:s}=r;return s?D.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):D.request(e,t,n)}o(tt,"chatRequest");function Qh(e=[]){let t=new Set(e);for(let[n,r]of Vt)t.
has(r)&&Vt.delete(n);for(let n of t)Ge.get()[n]&&Le(n,r=>({...ul(r),busy:!1,missing:!0,deleted:!0}))}o(Qh,"forgetDeletedChats");function Le(e,t){let n=Ge.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ge.set({...n,[e]:s})}o(Le,"patchChat");function Vh(e,t){return ah(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&lp.has(e?.provider)?{fast:e.fast}:
{}}}o(Vh,"newChatChoice");var Jh=new Map;async function fl(e,t){let n=Ge.get()[e];return n?.runtime?(Le(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:nr(e)):{ok:!1}}o(fl,"pic\
kBuildModel");async function nr(e,{confirmed:t=!1}={}){let n=Ge.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Le(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await tt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Le(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Le(e,c=>tr(c,{model:r.model,provider:r.provider}))}r.effort&&(await tt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Le(e,l=>tr(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await tt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Le(e,l=>tr(l,{fast:s}))),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=Ge.get()[e];return i?.
heldPick&&!i.busy&&nr(e),{ok:!0}}catch(s){let{message:i}=ve(s);return Jh.set(e,Date.now()),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),D.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(nr,"applyBuildPick");async function Xh(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ge.get()[e];if((Jh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await nr(e)}return{ok:!0}}o(Xh,"settleBuildPick");function Zh(e){Le(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(Zh,"cancelBuildPick");var LA=200;function FA(e){let t=ol(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Mr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!sl(t,
s,i)))}))}o(FA,"helpersMayRun");async function eg(e){let t=Ge.get()[e];if(!(!t?.runtime||!FA(t.items??[])))try{let n=await tt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Le(e,
r=>({...r,helpers:Fh(r.helpers,n.subagents)}))}catch{}}o(eg,"refreshHelpers");async function ml(e,t){let n=Ge.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>tt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>ve(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&D.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(ml,"stopHelpers");async function tg(e,t,n=null){let r=Ge.get()[e]?.runtime;return r?tt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:LA,...n?{cursor:n}:{}}):
null}o(tg,"readHelperTranscript");var zA=new Set(["signature","projection","data","type"]);function gp(e,t){if(Array.isArray(e))e.forEach(n=>gp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))zA.has(n)||gp(r,t)}}o(gp,"nestedReasoning");function jA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),gp(s,r);return n.join(`

`)}o(jA,"detailsText");function ng(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(ng,"displayRows");function rg(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??jA(n?.reasoning_details)}o(rg,"storedThough\
t");function bp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(bp,"settledThoughts");function og(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(og,"thoughtBeforeWords");function UA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(UA,"messageText");function WA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(WA,"matchingStep");function rr(e,t=!1,n=null,r=!1,s=!1){let i=[],l=ng(n),c=new Map,d=!1,p=null,u=0,h=0,m=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,A,w,S,k)=>{let v={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:ko(y.args),report:cs(y.name,y.args),state:y.name===vo?"unknown":"done",startedAt:A},E=i[i.length-1];return r&&Object.assign(v,{sent:y.args,call:`${S}:${w}`,member:k}),E?.kind==="to\
ols"?E.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=UA(y),w=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,S=w===null?null:w*1e3;if(y.role==="user"){if(!A.trim())continue;if(nl({...y,text:A})){let v=rl(y,A);b(),i.push({kind:"user",text:v.title,at:S,notice:v});continue}let k=y.display_kind===
"steer";k||b(),i.push({kind:"user",text:A,at:S,followup:k})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:S,took:S&&m?(S-m)/1e3:null});let k=rg(y,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:S}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:S});for(let v of Array.isArray(y.tool_calls)?y.tool_calls:[]){let E=v?.id??null,M=v?.function?.name??v?.name,K=g?.get(
E)??0,B=pn(E,M,v?.function?.arguments??v?.args).map((C,O)=>x(C,S,E,K,O));g?.set(E,K+1),E&&c.set(E,{name:M,steps:B,finished:new Set})}}else if(y.role==="tool"){d=!0;let k=y.tool_call_id??null,v=y.name??
y.tool_name,E=c.get(k),M=pn(k,v,y.args),K=A||y.content,B=Pn(K),C=il({result:B}),O=M.length===1&&(!E||E.steps.length===1),P=E?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
_;P&&(O||C)?_=E.steps.filter(R=>!E.finished.has(R)):_=M.map((R,T)=>{let F=WA(E,R,T,M.length)??x(R,S,k,(g?.get(k)??0)-1);return F.args=F.args??ko(R.args),r&&(F.sent=F.sent??R.args),F});for(let R of _)R.
finishedAt=S,S&&R.startedAt&&(R.duration=Math.max(0,(S-R.startedAt)/1e3)),O&&typeof k=="string"&&w!==null&&(R.resultCall={id:k,timestamp:w}),K&&(r&&(R.returned=K),R.info=al(R.name,K,O)??R.info,C?R.state=
"failed":R.state==="unknown"&&(R.info?.buildRef||B?.ok===!0||B?.structuredContent?.success===!0)&&(R.state="done")),E?.steps.includes(R)&&E.finished.add(R);E&&(P||E.finished.size===E.steps.length)&&c.
delete(k)}S&&(p=S),s&&(m=S)}if(t)for(let[y,{steps:A,finished:w}]of c)for(let S of A.filter(k=>!w.has(k)))Object.assign(S,{state:"running",callId:y,turn:null});else b();return i}o(rr,"historyItems");async function hl(e,t){let n=await De(pm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(hl,"requestBuildSnapshots");function gl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(gl,"snapshotFor");var qA=400;async function sg(e){let t=(await tt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(sg,"thoughtsShown");async function $A(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===vo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await hl(t,e).catch(()=>!1);return new Set(
r.filter(i=>gl(i,s)))}o($A,"confirmedBuilds");function ig(e,t,n,r){return[r.some(s=>s.held)?sg(n).then(s=>({shown:s,confirmed:new Set})):null,$A(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(ig,"historyAnswers");function ag(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=Ge.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,qA);Promise.all(t).then(r)})}o(ag,"answersSo\
on");function lg(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:bp(r,t)}o(
lg,"answered");async function cg(e,t){if(!Ge.get()[e]?.items.some(r=>r.held))return;let n=await sg(t);n!==null&&Le(e,r=>({...r,items:bp(r.items,n)}))}o(cg,"settleThoughts");var fs=o(e=>e.items[e.items.length-1],"lastItem");function it(e){let t=fs(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(it,"sea\
lText");function dg(e,t,n,r){let s=fs(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...it(e).items,{kind:t,open:!0,text:n,at:r}]}}o(dg,"appendTe\
xt");function xp(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(xp,"updateTool");function Ao(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Ao,"touched");function HA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Mr&&r.state==="running"))return!0}return!1}o(HA,"waitsOnHelpers");function Ki(e,t){return e.activity===t?e:{...e,activity:t}}o(Ki,"withActi\
vity");function ms(e,t,n=Date.now()){let r=it(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
ms,"endTurn");function bl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(bl,"lostTurns");function pg(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>nl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(pg,"queuedTurns");var yp=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function ug(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&fs(e)?.kind===
"end"))return e;if(tl.includes(t.type)){let i=Lh(e.helpers,t,s);return i===e.helpers?e:HA(e)?Ao({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||fs(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===dp){let d=rl(n);e={...it(e),items:[...it(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...it(e),items:[...it(e).items,d],queued:c}}return{...it(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return it(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?Ao(Ki({...dg(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Ao(Ki(i?dg(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?Ao({...e,items:og(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?Ao(Ki(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Ki(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?it(e):{...it(e),items:[...it(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Ao(Ki(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&xp(e,n.tool_id,p=>p)!==e)return e;let i=it(e),l=pn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:ko(p.args),report:cs(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=fs(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Ao(xp(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=pn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??ko(n.args),report:p.report??cs(p.name,i[0]?.args),state:il(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:al(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=xp(e,n.tool_id,l);return{...c!==
e?c:{...it(e),items:[...it(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:ko(p.args),report:cs(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&fs(e)?.kind==="end")return e;let i=it(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),ms(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...it(e),waiting:!0,lastEventAt:s,items:[...it(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=tr(e,n);if(!Array.isArray(n.pending))return i;let l=bl(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...it(e),items:[...it(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?ms(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(ug,"reduceChat");var or=null;function fg(){or??=new Map}o(fg,"startPromptChecks");function mg(){for(let e of or.values())clearTimeout(e);or=null}o(mg,"stopPromptChecks");function YA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(YA,"toolRunning");function QA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(QA,"mergeOpenRequests");async function VA(e,t){if(or!==t)return;
t.delete(e);let n=Ge.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await tt("session.resume",{session_id:e,omit_messages:!0});if(or!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Le(e,i=>{let l=QA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?ms(l,"complete"):
l}),or===t&&!Ge.get()[e]?.busy&&Ge.get()[e]?.heldPick&&nr(e)}catch{if(or!==t)return;Le(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}or===t&&Ge.get()[e]?.busy&&hs(e,YA(Ge.get()[e])?2500:4e3)}}o(VA,"\
checkOpenRequests");function hs(e,t=1200){let n=or;n&&!n.has(e)&&n.set(e,setTimeout(()=>{VA(e,n)},t))}o(hs,"schedulePromptCheck");var Ni={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function xl(e,t){let n=Ge.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ge.get()[e]?.openId===r,"active");Le(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await hp(),!s())return;let i=await tt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Vt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!Ge.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=rr(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Le(e,g=>({...tr(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:pg(d,p),lost:bl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&hs(e),eg(e);let m=ig(e,t,l,u);for(let g of m)g.then(b=>{s()&&Le(e,x=>({...x,items:lg(x.items,b)}))});if(h){if(await ag(e,m),!s())return;Le(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=ve(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Le(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(xl,"openBuildChat");
async function Bi(e){if(!Ge.get()[e]?.opening){for(let[n,r]of Vt)r===e&&Vt.delete(n);Le(e,ul),await xl(e)}}o(Bi,"reopenBuildChat");async function wp(e,t,n){await hp();let r=Vh(t,n),s=await tt("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Vt.set(l,i),Le(i,d=>({...tr(d,c),runtime:l,title:e,items:[]})),i}o(wp,"createBuildChat");async function So(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1}={}){if(Dt())return D.notify({kind:"warning",message:cn}),!1;if(!Ge.get()[e]?.runtime&&(await xl(e),Dt()))return D.notify({kind:"warning",message:cn}),
!1;let c=Ge.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await Xh(e):{ok:!0},p=Ge.get()[e];if(i&&(p?.assetChange!==i||!cl(p)))return!1;let u=Date.now(),h=!!p?.runtime,m=!!p?.lost?.length,g=!!p?.busy||m,
b=Hh(),x={kind:"user",text:n,at:u,submission:b,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Le(e,A=>({...A,
busy:h&&!m,activity:h&&!m?"thinking":A.activity,turnStartedAt:h&&!m?A.busy&&A.turnStartedAt?A.turnStartedAt:u:A.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...it(A).items,x]}));function y(A){let w={
kind:"error",text:A};l||(w.resend={text:t,shown:n,attachments:r}),Le(e,S=>{let k=ms({...S,items:[...S.items,w]},"error");return{...k,failedTurn:[{...x,followup:!1},w,k.items.at(-1)]}})}if(o(y,"failed"),
!p?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;hs(e);try{let A=r.
length?`${r.map(Ih).join(`
`)}
${t}`:t,w=await tt("prompt.submit",{session_id:p.runtime,submission_id:b,text:A});g&&(w?.status==="queued"||w?.status==="streaming")&&Le(e,S=>{let k=S.items.findIndex(B=>B.submission===b);if(k===-1)return S;
let v={...S.items[k],followup:!1},E=S.items.filter(B=>B.submission!==b);if(w.status==="queued")return{...S,items:E,queued:[...S.queued??[],v]};let M=E.findIndex((B,C)=>C>=k&&B.kind==="end"),K=M===-1?k:
M+1;return{...S,items:[...E.slice(0,K),v,...E.slice(K)]}})}catch(A){let{message:w}=ve(A);return y(w),/not.?found|4007|unknown session/i.test(w)&&Bi(e),!s}return!0}o(So,"sendBuildChat");async function vp(e){
let t=Ge.get()[e];t?.runtime&&await tt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(vp,"stopBuildChat");async function hg(e){let t=Ge.get()[e];if(!(!t?.runtime||t.resuming)){if(Dt()){D.
notify({kind:"warning",message:cn});return}Le(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await tt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of bl(s)){if(Dt()){Le(e,c=>({...c,resuming:!1})),D.notify({kind:"warning",message:cn});return}await tt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Le(e,l=>({...l,lost:[],resuming:!1})),i||await So(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Le(e,r=>({...r,resuming:!1,lostFailure:ve(n).message}))}}}o(hg,"resumeBuildChat");async function kp(e,t,n){let r=Ge.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await tt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ve(l).notLoaded)throw l;if((await tt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=tt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=tt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ni[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Le(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){D.notify({kind:"error",
message:`Could not answer Hermes: ${ve(l).message}`})}}o(kp,"answerBuildPrompt");function _n(e){let t=xt();t&&typeof D.openSession=="function"&&D.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>D.notify({kind:"error",message:`Could not open the chat: ${ve(n).message}`}))}o(_n,"openInFullChat");var Ap=o(e=>cl(e)&&!e.assetChange,"canSendAssetChange");async function gg(e,t,n,r){if(!Ap(Ge.get()[e]))return!1;let s={path:r[0].path,text:n};Le(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=Ge.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Xa(s.path),Le(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=Ge.
listen(d);try{return c=await So(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(gg,"sendAssetChange");async function bg(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await De(dm,{game:e,...t},6e4)}catch(d){return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ve(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return D.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return D.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return D.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ve(d).message}`}),!0}return D.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(bg,"restoreProjectBuild");function xg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(xg,"ago");function un(e,t=1e3){let[n,
r]=N(()=>Date.now());return I(()=>{if(!e)return;let s=null,i=o(()=>{s!==null&&(clearInterval(s),s=null)},"stop"),l=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"){i();return}r(Date.
now()),s===null&&(s=setInterval(()=>r(Date.now()),t))},"sync");return l(),typeof document<"u"&&document.addEventListener("visibilitychange",l),()=>{i(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",l)}},[e,t]),n}o(un,"useNow");function gs(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.
floor(n/60)}h ${n%60}m`}o(gs,"spanWords");function Ri(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Ri,"clock");function bs(e){if(!e)return"";try{
return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(bs,"timeOfDay");function xs({since:e}){let t=un(!!e);return e?Ri(t-e):""}o(xs,"Elapsed");function yg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(xs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(yg,"BuildPill");var JA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function wg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=N(!1),[d,p]=N(null),[u,h]=N(null),[m,g]=N(!1),b=L(null);I(()=>{
if(!l){h(null);return}let k=!0;p(null),hl(n.id,r).then(M=>k&&p(M)).catch(()=>k&&p(!1));let v=o(M=>{b.current&&!b.current.contains(M.target)&&c(!1)},"onDown"),E=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",E),()=>{k=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",E)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(k=>({build:k,snapshot:gl(k,d),key:k.key})),A=y.find(({build:k,snapshot:v})=>k.state==="built"||k.state==="unknown"&&v)?.build??null,w=new Set(y.map(k=>k.snapshot?.
id)),S=[];for(let k of Array.isArray(d)?d:[]){let v=String(k.id),E=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,M=k.reason==="before-restore"||Number.isFinite(k.backup?.at),K=Number.isFinite(
k.backup?.at)?k.backup.at:k.at,B=new Date(K);(M||E&&!w.has(v))&&Number.isFinite(K)&&Number.isFinite(B.getTime())&&S.push({key:`snapshot:${v}`,snapshot:{id:v},at:K,savedAt:JA.format(B),backup:M})}return y.
push(...S.sort((k,v)=>v.at-k.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(G,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(G,{name:"chevron-down",size:11})]}),l?f("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:k,snapshot:v,key:E,savedAt:M,
backup:K})=>{let B=k===x,C=k===A,O=!k||k.state!=="failed"&&!(C&&B&&n.state!=="changed"),P=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,_=k?.title??(K?"Before-restore backup":"Saved snaps\
hot"),R=k?`build #${k.n}`:`${_.toLowerCase()} from ${M}`,T=k?[k.endAt?bs(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!v?"outcome unknown":C?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):K?`${M} · ${v.id}`:M;return f("div",{className:B?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`\
cs-b-bn${k.state==="failed"?" bad":B?"":" old"}`,children:`#${k.n}`}):a(G,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:_}),a("small",{children:T})]}),u?.key===
E?f("span",{className:"cs-b-brow-acts",children:[a(U,{"aria-label":m?"Restoring…":`Restore ${R}`,disabled:m||t||!P||!O,onClick:o(async()=>{g(!0);try{await i(v,R,k?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:m?"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(U,{disabled:m,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"\
cs-b-brow-acts",children:[k?a(U,{onClick:o(()=>{c(!1),s(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,O?a(Ct,{label:t?`Wait until ${Se} finishes`:v?`Put the game back to ${R}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||m||!v,onClick:o(
()=>h({key:E,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(wg,"BuildsMenu");var yl=new Map,Mi;function XA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Mi??=new IntersectionObserver(n=>{for(let r of n)yl.get(r.target)?.(r.isIntersecting)}),yl.set(e,t),Mi.
observe(e),()=>{yl.delete(e),Mi.unobserve(e),yl.size||(Mi.disconnect(),Mi=null)}}o(XA,"observe");function ys(e=!0){let t=L(null),[n,r]=N(!1);return I(()=>e&&t.current?XA(t.current,r):void 0,[e]),[t,n]}
o(ys,"useOnScreen");var ZA={get:o(()=>null,"get")};function vg(e,t){let n=de(D.state.profile??ZA),r=bt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ke({queryKey:[H,"gameImage",r,i,s],queryFn:o(async()=>{let c=await yt(
xm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(vg,"useGameImageQuery");function Tr(e,t){return vg(e,t).image}o(Tr,"useGameImage");function Ir(e){let[t,n]=ys(!!e?.imageVersion),{image:r,pending:s}=vg(
e,n);return[t,r,s]}o(Ir,"useVisibleGameImage");function ws({game:e,...t}){let[n,r,s]=Ir(e);return a(Jt,{...t,image:r,imageRef:n,pending:s})}o(ws,"Cartridge");function Jt({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,m=L(!1);return m.current||=n,f("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:m.current?"late":void 0,draggable:!1,src:u}):f("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?f("span",{className:"nocover",children:[a(G,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(G,{name:"play",
size:22})})},"hov"):null]})}o(Jt,"CartridgeButton");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Nt,"watchSize");function At(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(At,"formatBytes");var Sp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Pi(e){return`Build ${Sp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Pi,"buildPrompt");var Ep={gbstudio:"GB Studio",gbdk:"GBDK"},_i={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function kg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Ep[e.kind]??e.kind??null:null,e.rom?.size?At(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${xg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(kg,"gameMeta");function Ag(e){return`The last build of ${Sp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(Ag,"fixPrompt");function Sg({game:e}){let[t,n]=Ir(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(G,{name:e?"game":"sparkle",size:12})})}o(Sg,"SwitcherThumb");function Eg(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Se} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(_i[i.state]??_i.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(Eg,"switcherEntries");var Cp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Se} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),eS=o(e=>(_i[e.state]??_i.unbuilt)[1],"libraryWhen");function Cg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=N(!1),[m,g]=N("menu");I(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,x]=N(""),[y,A]=N(null),w=L(null),S=L(null),k=e.filter(q=>q.key!==n),v=k.filter(q=>q.state?.waiting).length,E=k.filter(q=>q.state?.busy&&!q.
state?.waiting).length,M=k.some(q=>q.state?.unread),K=b.trim().toLowerCase(),B=K?t.filter(q=>q.title.toLowerCase().includes(K)):t,C=o(()=>{h(!1),g("menu"),x(""),A(null)},"close");I(()=>{if(!u)return;let q=o(
()=>[...w.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),W=o($=>{w.current&&!w.current.contains($.target)?C():y&&!$.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),Y=o($=>{if($.key==="Escape")$.preventDefault(),y?A(null):m==="library"?(g("menu"),x("")):(C(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if($.key==="ArrowDown"||$.key==="\
ArrowUp"){let ae=q(),ce=ae.indexOf(document.activeElement);$.preventDefault(),ae[(ce+($.key==="ArrowDown"?1:-1)+ae.length)%ae.length]?.focus?.()}},"key");return document.addEventListener("mousedown",W),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",W),window.removeEventListener("keydown",Y)}},[u,m,!!y]),I(()=>{if(u)if(y)w.current?.querySelector?.(".cs-b-ctx button\
:not(:disabled)")?.focus?.();else if(m==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let q=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(q.find(W=>W.
getAttribute("aria-current")==="true")??q[0])?.focus?.()}},[u,m,y?.key]);let O=o(q=>{C(),s(q)},"pick"),P=o((q,W,Y)=>{if(!q.stored)return;let $=S.current?.getBoundingClientRect?.();A({key:q.key,x:$?W-$.
left:16,y:$?Y-$.top:16})},"openMenuAt"),_=y?e.find(q=>q.key===y.key):null,R=_?f("div",{"aria-label":`${_.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
f("button",{onClick:o(()=>{C(),i(_.stored)},"onClick"),role:"menuitem",type:"button",children:[a(G,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!_.
state?.busy,onClick:o(()=>{C(),_.pending?c(_.pending):l(_.game)},"onClick"),role:"menuitem",title:_.state?.busy?`Wait for ${Se} to finish first`:void 0,type:"button",children:[a(G,{name:"close",size:12}),
_.pending?"Discard":"Stop editing"]})]}):null,F=e.filter(q=>q.game).map(q=>q.title),z=F.length?F.length===1?`${F[0]} is already open above.`:F.length===2?`${F[0]} and ${F[1]} are already open above.`:
`${F.length} games you’re editing are already open above.`:null,j=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>O("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(G,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(G,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(G,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((q,W)=>f("button",{"aria-current":n===q.key?"true":void 0,className:`cs-b-game${q.
state?.waiting?" wait":""}`,onClick:o(()=>O(q.key),"onClick"),onContextMenu:o(Y=>{q.stored&&(Y.preventDefault(),P(q,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:o(Y=>{if(q.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let $=Y.currentTarget.getBoundingClientRect();P(q,$.left+40,$.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Sg,{game:q.game}),
f("span",{className:"nm",children:[a("b",{children:q.title}),a("small",{children:q.sub})]}),Cp(q.state),W<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",W+1]}):null]},q.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],V=[f("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(G,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(q=>x(q.target.value),"onChange"),onKeyDown:o(q=>{q.key==="Enter"&&B[0]&&(q.preventDefault(),O(B[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:B.map(q=>f("button",{className:"cs-b-game",onClick:o(()=>O(q.id),"onClick"),role:"menuitem",type:"button",children:[a(Sg,{game:q}),f("span",{className:"nm",children:[a("b",{children:q.
title}),a("small",{children:eS(q)})]}),a("span",{className:"go",children:"Start editing"})]},q.id))},"shelf"),B.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:K?"No game by that name.":
"Every game is already open above."},"none"),z?a("p",{className:"cs-b-sw-foot",children:z},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:w,children:[f("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?C():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(G,{name:"chevr\
on-down",size:14})]}),v?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:k.filter(q=>q.state?.waiting).map(q=>q.title).join(", "),type:"button",children:`${v} needs you`}):E?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):M?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?f("div",{"aria-label":m===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${m==="library"?" lib":""}`,ref:S,role:"menu",children:[...m==="library"?V:j,R]}):null]})}o(Cg,"BuildSwitcher");var Kp=126,Kg=560;function tS(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(tS,"shelfOrder");function nS(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(nS,"labelNote");function rS(e,t,n){let r=Math.max(1,Math.floor((e+26)/Kp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(rS,"shelfFit");function Ng({entries:e,others:t,onSelect:n,onAll:r}){let s=L(
null),[i,l]=N({width:5*Kp,height:Kg});I(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*Kp),height:u.clientHeight}),
"measure");return h(),Nt(h,u)},[]);let c=tS(e);if(!c.length||i.height<Kg)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,rS(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>f("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(ws,{game:u.game,label:`${u.title}, ${u.sub}`,note:nS(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),f("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),f("small",{
children:[Cp(u.state),u.sub]})]})]},u.key)),p?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(Ng,"CartShelf");var Eo=new Map;function Np(e,t){e===t||!Eo.has(e)||(Eo.set(t,Eo.get(e)),Eo.delete(e))}o(Np,"moveKeptState");function Ti(e,t){let[n,r]=N(()=>e!=null&&Eo.has(e)?Eo.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&Eo.set(e,c),c}),"set")]}o(Ti,"useKeptState");var wt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),vs=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ks=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function wl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||wt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(G,{name:"close",size:10})}):null]})}o(wl,"AttachmentCh\
ip");var As=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Bg=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Rg=new WeakMap;function Dr(e,t){let n=t?t.join(","):"plain",r=Rg.get(e);if(r||(r=new Map,Rg.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&Bg.has(u)){let h=d[Bg.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Dr,"paintSheet");function Bp(e){return e<16?0:e/2-8}o(Bp,"spriteOriginX");function sr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Bp(r);for(let u of n??[]){let h=p+(Number(u.x)||0),m=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,x=s-16-m;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(sr,"drawSpriteFrame");function vl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(vl,"spriteAnimations");function Ss(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Ss,"spriteFrameMs");function Ii({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Br(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Or,{animate:n==="lg",loaded:i})})}o(Ii,"AssetThumb");function Mp(e,t){let[n,r]=N(0);return I(()=>{if(!e)return;let s=typeof window<"u"?window.matchMedia?.("(prefers-reduced-mo\
tion: reduce)"):null,i=null,l=o(()=>{i!==null&&(clearInterval(i),i=null)},"stop"),c=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||s?.matches){l();return}i===null&&(i=setInterval(
()=>r(d=>d+1),t))},"sync");return c(),typeof document<"u"&&document.addEventListener("visibilitychange",c),s?.addEventListener?.("change",c),()=>{l(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",c),s?.removeEventListener?.("change",c)}},[e,t]),n}o(Mp,"useSpriteTick");function oS({loaded:e,animate:t=!1}){let n=L(null),r=Co(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?
s.moving:null,l=t&&i?i.frames:null,c=Mp(!!l,Ss(s.animSpeed)),d=l?l[c%l.length]:s.standing?.tiles,p=l?!!i.flip:!!s.standing?.flip,u=s.canvasWidth??s.frameWidth??16,h=s.canvasHeight??s.frameHeight??16;return me(
()=>{let m=n.current,g=m?.getContext?.("2d");if(!g||!r)return;let b=4,x=u*b,y=h*b;m.width!==x&&(m.width=x),m.height!==y&&(m.height=y),g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height);let A=Dr(
r,s.palette??null);d?.length?sr(g,A,d,{flip:p,height:h,left:0,scale:b,top:0,width:u}):g.drawImage(A,0,0,s.frameWidth??u,s.frameHeight??h,0,0,u*b,h*b)},[r,d,p,u,h,s.palette?.join(",")]),a("canvas",{"ar\
ia-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${u} / ${h}`}})}o(oS,"SpriteImage");function Or({loaded:e,animate:t=!1}){return e.sprite?a(oS,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,
src:e.dataUrl})}o(Or,"SheetFrame");function Es({asset:e}){let{state:t,asset:n}=It(e.path,e.version);return t==="ok"?a(Or,{loaded:n}):null}o(Es,"AssetImage");function Mg({assets:e,onOpen:t,size:n="sm",
freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return f("span",{className:"cs-b-strip",children:[...s.map(i=>a(Ii,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}\
#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Mg,"AssetStrip");var Rp=new WeakMap;function Co(e,t=null){let[n,r]=N(()=>(t&&Rp.get(t))??
null);return I(()=>{let s=(t&&Rp.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Rp.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Co,"useImage");
function Pg({image:e,frame:t,scale:n}){let r=L(null);return me(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;s.width!==l&&(s.width=l),
s.height!==c&&(s.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Pg,"FrameCanvas");var kl={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var _g=/(^|\s)@([^\s@]{0,40})$/;function Tg({items:e,query:t,index:n,onPick:r,onHover:s}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(sS,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:kl[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Se} draws them.`}):null]})}o(Tg,"MentionPicker");function Cs(e,t){let[n,r]=N(null);return I(()=>{if(!e){r(!1);
return}let s=!0;return De(qf,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Cs,"useProjectAssets");function sS({asset:e}){let{state:t,
asset:n}=It(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Or,{loaded:n}):null})}o(sS,"AssetTile");function Ig(e,t){Np(`draft:${e}`,`draft:${t}`),Np(`attached:${e}`,`attached:${t}`)}o(Ig,"moveBuildDraft");function Al(e,t,n=""){let r=Pr.get(),s=r[e];Pr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(Al,"attachToBuild");function Dg({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:m=null}){let[g,b]=Ti(
m&&`draft:${m}`,""),[x,y]=Ti(m&&`attached:${m}`,[]),[A,w]=N(null),[S,k]=N(0),v=de(Pr)[i??""]??null,E=L(null),M=Cs(A&&d?d.id:null,A?"open":"closed"),K=(A?.query??"").toLowerCase(),B=Array.isArray(M)?M.
filter(R=>!K||String(R.name).toLowerCase().includes(K)||String(R.file??"").toLowerCase().includes(K)).slice(0,8):M===!1?[]:null;I(()=>{v&&!v.used&&(Pr.set({...Pr.get(),[i??""]:{...v,used:!0}}),v.attach?.
length&&y(R=>ap(R,v.attach)),v.text&&b(R=>R.trim()?`${R.trimEnd()}
${v.text}`:v.text),As(()=>E.current?.focus?.()))},[v?.seq,i]),me(()=>{let R=E.current;R&&(R.style.height="auto",R.style.height=`${Math.min(R.scrollHeight,200)}px`)},[g]);let C=o((R,T)=>{let F=d?_g.exec(
R.slice(0,T??R.length)):null;F?(w({start:(T??R.length)-F[2].length-1,query:F[2]}),k(0)):w(null)},"track"),O=o(R=>{if(!R||!A||t)return;let T=E.current,F=T?.selectionStart??g.length,z=`${g.slice(0,A.start)}${g.
slice(F)}`.replace(/^\s+$/,"");b(z),y(j=>ap(j,[{path:R.path,name:R.name}])),w(null),As(()=>{T?.focus?.(),T?.setSelectionRange?.(A.start,A.start)})},"choose"),P=o(()=>{let R=E.current,T=R?.selectionStart??
g.length,F=g.slice(0,T),z=F&&!/\s$/.test(F)?" @":"@",j=`${F}${z}${g.slice(T)}`;b(j),w({start:T+z.length-1,query:""}),k(0),As(()=>{R?.focus?.(),R?.setSelectionRange?.(T+z.length,T+z.length)})},"openPic\
ker"),_=o(async()=>{let R=g.trim();!R&&!x.length||t||p&&!await r(R,x)||(b(""),y([]),w(null),p||r(R,x))},"send");return u?f("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ct,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[l,h,A&&d&&!t?a(Tg,{index:S,items:B,onHover:k,onPick:O,query:A.query}):null,x.length?a("div",{className:"\
cs-b-chips",children:x.map(R=>a(wl,{item:R,disabled:t,onRemove:o(T=>y(F=>F.filter(z=>Rr(z)!==Rr(T))),"onRemove")},Rr(R)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(R=>{b(R.target.value),C(R.target.value,R.target.selectionStart)},"onChange"),onKeyDown:o(R=>{if(A&&d){let T=B?.length??0;if(R.key==="Escape"){R.preventDefault(),w(null);return}if(T&&
(R.key==="ArrowDown"||R.key==="ArrowUp")){R.preventDefault(),k(F=>(F+(R.key==="ArrowDown"?1:T-1))%T);return}if(T&&(R.key==="Enter"||R.key==="Tab")&&!R.shiftKey){R.preventDefault(),O(B[Math.min(S,T-1)]);
return}}R.key==="Enter"&&!R.shiftKey&&!R.nativeEvent?.isComposing&&(R.preventDefault(),_())},"onKeyDown"),placeholder:n,ref:E,rows:1,value:g}),f("div",{className:"cs-b-comp-row",children:[d?a(Ct,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(U,{"aria-label":"Mention an asset",disabled:t,onClick:P,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(Ct,{label:`Stop ${Se}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:_,type:"button",children:[
a(G,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Dg,"BuildComposer");var Gr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Lr=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Fr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Gr,["ultra","Ultra","Maximum reasoning"]]:Gr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Fr,"effort\
Levels");var Ks=o(e=>Gr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function dt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(dt,"modelName");
var Ns=o(e=>{let{name:t,tags:n}=dt(e);return[t,...n].join(" ")},"modelTitle"),Og=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function zr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(zr,
"providerMarks");var iS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
name:"Fireworks AI",light:"fireworks.svg",dark:"fireworks.svg",source:"https://fireworks.ai/icon.svg"},openrouter:{name:"OpenRouter",light:"openrouter.svg",dark:"openrouter-dark.svg",source:"https://o\
penrouter.ai/brand"},novita:{name:"Novita AI",light:"novita.svg",dark:"novita.svg",plate:"dark",source:"https://novita.ai/logo/logo_small.svg"},lmstudio:{name:"LM Studio",light:"lmstudio.png",dark:"lm\
studio.png",source:"https://lmstudio.ai/brand"},anthropic:{name:"Anthropic",light:"anthropic.svg",dark:"anthropic-dark.svg",source:"https://www.anthropic.com/press-kit"},claude:{name:"Claude",light:"c\
laude.png",dark:"claude.png",source:"https://www.anthropic.com/press-kit"},openai:{name:"OpenAI",light:"openai.png",dark:"openai-dark.png",source:"https://openai.com/brand/"},xai:{name:"xAI (Grok)",light:"\
xai.svg",dark:"xai-dark.svg",source:"https://x.ai/legal/brand-guidelines"},qwen:{name:"Qwen",light:"qwen.svg",dark:"qwen.svg",plate:"dark",source:"https://github.com/QwenLM/qwen-code"},alibabacloud:{name:"\
Alibaba Cloud",light:"alibabacloud.png",dark:"alibabacloud.png",source:"https://www.alibabacloud.com/"},xiaomimimo:{name:"Xiaomi MiMo",light:"xiaomimimo.png",dark:"xiaomimimo.png",source:"https://plat\
form.xiaomimimo.com/"},tencentcloud:{name:"Tencent Cloud",light:"tencentcloud.png",dark:"tencentcloud.png",source:"https://cloud.tencent.com/"},nvidia:{name:"NVIDIA",light:"nvidia.png",dark:"nvidia.pn\
g",source:"https://www.nvidia.com/"},huggingface:{name:"Hugging Face",light:"huggingface.png",dark:"huggingface.png",source:"https://huggingface.co/brand"},gemini:{name:"Google AI Studio",light:"gemin\
i.png",dark:"gemini.png",source:"https://aistudio.google.com/"},vertexai:{name:"Google Cloud Vertex AI",light:"vertexai.png",dark:"vertexai.png",source:"https://cloud.google.com/icons"},deepseek:{name:"\
DeepSeek",light:"deepseek.png",dark:"deepseek.png",source:"https://github.com/deepseek-ai/awesome-deepseek-integration/tree/main/docs/_logo%20svg"},zai:{name:"Z.AI",light:"zai.png",dark:"zai.png",source:"\
https://z.ai/"},kimi:{name:"Kimi (Moonshot AI)",light:"kimi.png",dark:"kimi-dark.png",source:"https://moonshotai.github.io/Branding-Guide/scenarios/04-k-only/"},stepfun:{name:"StepFun",light:"stepfun.\
svg",dark:"stepfun.svg",plate:"light",source:"https://www.stepfun.com/"},minimax:{name:"MiniMax",light:"minimax.png",dark:"minimax.png",source:"https://agent.minimax.io/"},ollama:{name:"Ollama",light:"\
ollama.png",dark:"ollama.png",source:"https://ollama.com/"},arcee:{name:"Arcee AI",light:"arcee.svg",dark:"arcee.svg",source:"https://www.arcee.ai/"},gmi:{name:"GMI Cloud",light:"gmi.png",dark:"gmi.pn\
g",source:"https://www.gmicloud.ai/"},kilocode:{name:"Kilo Code",light:"kilocode.svg",dark:"kilocode.svg",source:"https://kilo.ai/"},opencode:{name:"OpenCode",light:"opencode.png",dark:"opencode-dark.\
png",source:"https://opencode.ai/brand"},bedrock:{name:"Amazon Bedrock",light:"bedrock.png",dark:"bedrock.png",source:"https://aws.amazon.com/architecture/icons/"},azurefoundry:{name:"Microsoft Foundr\
y",light:"azurefoundry.png",dark:"azurefoundry.png",source:"https://learn.microsoft.com/en-us/azure/architecture/icons/"},vercel:{name:"Vercel",light:"vercel.svg",dark:"vercel-dark.svg",source:"https:\
//vercel.com/geist/brands"},actual:{name:"Actual",light:"actual.png",dark:"actual-dark.png",source:"https://actual.inc/favicon.svg"},commandcode:{name:"Command Code",light:"commandcode.png",dark:"comm\
andcode.png",source:"https://commandcode.ai/brand"},deepinfra:{name:"DeepInfra",light:"deepinfra.png",dark:"deepinfra.png",source:"https://deepinfra.com/media-center"},meta:{name:"Meta",light:"meta.pn\
g",dark:"meta.png",source:"https://dev.meta.ai/"},nebius:{name:"Nebius",light:"nebius.png",dark:"nebius.png",source:"https://nebius.com/"},ramp:{name:"Ramp",light:"ramp.png",dark:"ramp.png",source:"ht\
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},aS={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},lS=new Map(Object.entries(aS).flatMap(([e,t])=>t.map(n=>[n,e]))),Gg=o(e=>iS[lS.get(String(e??"").toLowerCase())]??null,"providerBrand");var cS=[`${H}-session`,"page-art"];function fn(e=null){let{data:t}=Ke({queryKey:cS,queryFn:o(()=>e(km,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(fn,"usePageArt");function Sl(e){let t=fn()?.logos,n=Gg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Sl,"useProvider\
Logo");function en({slug:e,letters:t,className:n,fallback:r}){let s=Sl(e),i=Lf().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(en,"ProviderMark");var Fg="buildModel",Pp=ye({saves:0,unsaved:null});function dS(e){let t=We(e,Fg);return t&&typeof t=="object"?t:{}}o(dS,"saved");function Tp(e,t){Pp.set({saves:Pp.get().saves+1,unsaved:ke(e,Fg,t)?null:
t})}o(Tp,"saveDraftModel");var pS=o((e,t)=>!e||!Lr(e)&&Fr(e).some(([n])=>n===t),"effortAllowed");function Lg({effort:e,...t},n){return e&&pS(n,e)?{...t,effort:e}:t}o(Lg,"withEffort");var El=o(e=>Array.
isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Cl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.
is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),_p=o((e,t,n)=>Cl(e,t)?.capabilities?.[n]??null,"modelCaps"),Kl=o((e,t)=>!!(e.model&&e.provider)&&
!t.isPending,"effortReady");function Ip(e,t){let{unsaved:n}=de(Pp),r=Er(null,t),s=n??dS(e),i=[s,r.data].find(u=>Wd(r.data,u)),l=El(r.data),c=_p(l,i?.provider,i?.model),d=Lg({...r.data?.resolved&&i!==s?
{}:s,model:i?.model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!Kl(u,r)||Tp(e,Lg(u,_p(l,u.provider,u.model)))},"update"),r]}o(Ip,"useDraftPick");function Nl(e){let[t,n,r]=Ip(
e,!0),s=pe(()=>El(r.data),[r.data]),i=Cl(s,t.provider)?.slug??t.provider,l=_p(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:wo(i,l),effortOpen:Kl(t,r),change:o(c=>n({...t,...c}),
"change"),chooseModel:o((c,d)=>n({...t,...ki(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Nl,"useNewChatModel");var Ko="*starred",jr=o((e,t)=>`${e}:${t}`,"starKey");function zg(e,t,n,r){return pe(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||dt(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Ko)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(jr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(zg,"useModelRows");function jg({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Ko,"Starred",a(G,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(en,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
G,{name:"add",size:14})}):null]})}o(jg,"ProviderRail");function uS({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=dt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(G,{name:"check",size:11}):null}):null,a(en,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(G,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(G,{name:i?"star-full":"star-empty",size:12})})]})}o(uS,"ModelRow");function Ug({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:m,empty:g,withProvider:b}){let x=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(G,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),h(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(uS,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:h,onStar:m,row:A,starred:u.has(jr(A.provider,A.model)),withProvider:b},jr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Ug,"ModelList");
var Di=o(e=>()=>{e(),D.navigate?.("/settings?tab=providers")},"connectProvider");function Bl(e){let[t,n]=N(()=>{let s=We(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),ke(e,"buildModelStars",[...i])},
"toggle")]}o(Bl,"useModelStars");function Rl(e,t,n=null){let[r,s]=N(null),[i,l]=N(""),c=r===Ko||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=zg(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(Rl,"useModelBrowse");function fS({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Ko)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(fS,"listHead");function mS({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Ko?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(mS,"\
listEmpty");function Ml({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:m,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:A,needle:w,openTab:S,query:k,setQuery:v}=e,E=t.find(M=>M.slug===y)??null;return[a(jg,{marks:n,onConnect:d,onTab:S,providers:t,tab:w?null:y},"rail"),a(Ug,{empty:mS(e,u,h,m),full:x,groups:A,
head:fS(e,E,g,p),many:b,marks:n,onChoose:c,onStar:o(M=>s(jr(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:v,stars:r,withProvider:!w&&y===Ko},"list")]}o(
Ml,"ModelBrowser");var Dp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Pl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Dp[e.key]&&r.length?r[(s+Dp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Pl,"moveFocus");function Oi(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Dp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Oi,"radioProps");var hS="Quicker replies. Uses more of your plan";function Wg({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=Lr(e),l=Fr(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:dt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>f("button",{...Oi(l.map(([m])=>m),t.effort,h,m=>m!==t.effort&&s(m),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(G,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Wg,"EffortColumn");function qg({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(G,{name:"zap",size:11},"zap"),"Fast"],hS]].map(([c,d,p,u],h)=>a("button",{...Oi(["normal","fast"],t?"fast":"normal",h,m=>m==="fast"!==t&&i(m==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Se} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(G,{name:"chevron-right",size:11},"go")]})]})}o(qg,"SpeedBar");var gS=560,bS=500,xS=440;function yS(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(yS,"panelArea");function $g({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:m=!1,up:g=!0,draft:b=!1}){let[x,y]=N(!1),[A,w]=Bl(e),S=L(null),k=L(null),v=i?.data,E=pe(()=>El(v),[v]),M=b?null:v,
K={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},B=pe(()=>zr(E),[E]),C=Cl(E,K.provider),O=C?.
slug??K.provider,P=!!(v&&K.provider&&!C&&Array.isArray(v.providers)),_=C?.capabilities?.[K.model]??null,R=Rl(E,A,C?.slug),T=!R.needle&&R.activeTab===O&&wo(O,_),F=K.model?dt(K.model).name:"Default mode\
l",[z,j]=N(null),V=!!(z&&z.width<bS),q=!!(z&&z.width<xS);me(()=>{if(!x||!S.current?.getBoundingClientRect){j(null);return}let $=o(()=>{if(!S.current)return null;let ne=S.current.getBoundingClientRect().
left,{start:fe,end:Z,clip:Q}=yS(S.current),ie=Math.min(gS,Z-fe-24),ue=Math.max(fe+12-ne,Math.min(0,Z-12-ne-ie));return j(xe=>xe&&xe.left===ue&&xe.width===ie?xe:{left:ue,width:ie}),Q},"measure"),ae=$(),
ce=typeof ResizeObserver=="function"&&ae?new ResizeObserver(()=>$()):null;return ce?.observe(ae),window.addEventListener("resize",$),()=>{ce?.disconnect(),window.removeEventListener("resize",$)}},[x]),
I(()=>{if(!x)return;R.openTab(null),As(()=>k.current?.focus?.());let $=o(ce=>{S.current&&!S.current.contains(ce.target)&&y(!1)},"away"),ae=o(ce=>{ce.key==="Escape"&&(ce.preventDefault(),y(!1))},"key");
return document.addEventListener("mousedown",$),window.addEventListener("keydown",ae),()=>{document.removeEventListener("mousedown",$),window.removeEventListener("keydown",ae)}},[x]),I(()=>{s&&y(!0)},
[s?.message]);let W=o($=>{y(!1),!h&&(b||$.model!==K.model||$.provider!==O)&&l(ki(K.fast,$),$)},"choose"),Y=o(()=>y(!1),"close");return f("div",{className:"cs-b-mp",ref:S,children:[f("button",{"aria-ex\
panded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${P?" warn":""}`,disabled:h,onClick:o(()=>y(!x),"onClick"),title:K.model?`${K.model} · ${C?.name??K.provider??""}`:"Model and \
effort",type:"button",children:[P?a(G,{name:"warning",size:12}):a(en,{className:"cs-b-mp-mark",letters:B.get(C?.slug)??Og(O),slug:O}),a("span",{className:"cs-b-mp-name",children:P?`${K.provider} is si\
gned out`:F}),P?null:a("span",{className:"cs-b-mp-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Ks(K.effort)}),!P&&K.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(G,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Se} finishes this turn`,children:"next message"}):null,
a(G,{name:"chevron-down",size:11})]}),x?f("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${V?" narrow":""}${q?" tiny":""}`,role:"dialog",style:z?{left:z.left,width:z.width}:
void 0,children:[s?f("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(U,{onClick:p,size:"sm",children:"Use it"}),a(U,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,f("div",{className:"cs-b-mp-body",children:[a(Ml,{browse:R,failed:i?.isError,known:!!v,marks:B,narrow:V,onChoose:W,onConnect:Di(Y),onStar:w,picked:o($=>$.model===K.model&&
$.provider===O,"picked"),providers:E,search:k,stars:A,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Wg,{caps:_,disabled:h||m,narrow:V,onEffort:c,shown:K})]}),
a(qg,{disabled:h||!!s,fast:K.fast,held:r,narrow:V,onFast:o($=>d($,{model:K.model,provider:K.provider}),"onFast"),onManage:Di(Y),speed:T})]}):null]})}o($g,"ModelPicker");function Hg({ctx:e,stored:t,chat:n,
disabled:r}){let s=Er(n?.runtime??null);return a($g,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Zh(
t),"onCancelConfirm"),onConfirm:o(()=>{nr(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{fl(t,{effort:i})},"onEffort"),onFast:o(i=>{fl(t,{fast:i})},"onFast"),onPick:o((i,l)=>{fl(t,{...i,fastOk:wo(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Hg,"ChatModelPicker");function Op({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a($g,{ctx:e,draft:!0,disabled:i,effortLocked:!Kl(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Op,"DraftModelPicker");var Gp={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to share"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Yg=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Lp=o((e,t,n="a file")=>r=>{let s=wt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
wS={music:"music",sound:"sound","music sound":"music and sound"},vS=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?wS[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),kS={...Gp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:vS,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
"Writing music","Wrote music"],asset_update:["Updating the art","Updated the art"],asset_delete:["Removing art","Removed art"],sprite_edit:["Tuning a sprite","Tuned a sprite"],sprite_inspect:["Looking\
 at a sprite","Looked at a sprite"],sprite_preview:["Previewing a sprite","Previewed a sprite"],sprite_contact_sheet:["Laying out the animation","Laid out the animation"],palette_create:["Making a pal\
ette","Made a palette"],palette_update:["Changing a palette","Changed a palette"],palette_assign:["Colouring the scene","Coloured the scene"],palette_paint:["Painting colours","Painted colours"],palette_inspect:[
"Looking at the palettes","Looked at the palettes"],graphics_analyze:["Checking the graphics limits","Checked the graphics limits"],graphics_reduce:["Fitting a picture","Fitted a picture"],graphics_to_c:[
"Making a picture into C","Made a picture into C"],graphics_analyze_scene:["Checking the scene’s graphics","Checked the scene’s graphics"],graphics_preview_scene:["Rendering the scene","Rendered t\
he scene"],collision_edit:["Drawing walls","Drew walls"],collision_inspect:["Checking walls","Checked walls"],variable_set:["Setting a variable","Set a variable"],variable_inspect:["Reading a variable",
"Read a variable"],variable_delete:["Removing a variable","Removed a variable"],settings_update:["Changing game settings","Changed game settings"],engine_field_update:["Tuning the engine","Tuned the e\
ngine"],engine_field_inspect:["Reading engine settings","Read engine settings"],tilemap_atlas_create:["Making a tile set","Made a tile set"],tilemap_create:["Building the map","Built the map"],tilemap_edit:[
"Editing the map","Edited the map"],tilemap_compile:["Compiling the map","Compiled the map"],tilemap_inspect:["Checking the map","Checked the map"],world_dependencies:["Tracing how scenes connect","Tr\
aced how scenes connect"],rom_build:["Building the game","Built the game"],rom_inspect:["Checking the ROM","Checked the ROM"],web_build:["Building the playable copy","Built the playable copy"],web_preview:[
"Getting the player ready","Got the player ready"],web_preview_close:["Closing the player","Closed the player"],emulator_run:["Starting the emulator","Started the emulator"],emulator_replay:["Replayin\
g the playtest","Replayed the playtest"],emulator_step:["Playing the game","Played the game"],emulator_observe:["Looking at the screen","Looked at the screen"],emulator_inspect:["Reading the game’s me\
mory","Read the game’s memory"],emulator_audio:["Checking game audio","Checked game audio"],emulator_debug:["Checking the game state","Checked the game state"],emulator_checkpoint:["Saving a checkpo\
int","Saved a checkpoint"],emulator_clip:["Recording a clip","Recorded a clip"],emulator_review:["Reviewing the playtest","Reviewed the playtest"],emulator_recording:["Saving the recording","Saved the\
 recording"],emulator_status:["Checking the emulator","Checked the emulator"],emulator_close:["Closing the emulator","Closed the emulator"],toolchain_prepare:["Installing the toolchain","Installed the\
 toolchain"],toolchain_doctor:["Checking the toolchain","Checked the toolchain"],device:["Checking the Chromatic","Checked the Chromatic"],device_capture:["Opening the Chromatic feed","Opened the Chro\
matic feed"],play:["Streaming to the Chromatic","Streamed to the Chromatic"],flash:["Writing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:o(
e=>[`Reading the ${Yg(e)} guide`,`Read the ${Yg(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Lp("Writing","Wro\
te"),patch:Lp("Editing","Edited"),read_file:Lp("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=wt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Gi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Gp))t===null&&Gi.add(e);var Fp=new Set(["rom_build","web_build","web_preview","present_game"]),zp=/\.(png|gif|jpe?g|webp)$/i,
ft=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Ot(e){let t=ft(e.name),n=kS[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Ot,"stepWords");function Qg(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(ft(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Qg,"stepDetail");function Vg(e,t){return typeof e!="string"||!zp.test(e)?null:vs(e)?e.replace(/^file:\/\//,""):ks(t,e)}o(Vg,"image\
Path");function Jg(e,t){return e.state!=="done"||!ft(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Vg(n,t)).filter(n=>n&&ir(n)==="Playtest frame")}o(Jg,"capturedFrames");function Xg(e,t){
let n=[],r=o(s=>{let i=Vg(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Xg,"stepImages");function ir(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(ir,"assetKind");var AS=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Zg(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(AS)){let i=s[2].trim().replace(/^file:\/\//,""),l=vs(i)?
i:ks(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Zg,"replySegments");function Li(e,t){return e.flatMap(n=>Zg(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:ir(r.path),step:"In th\
e reply",at:n.at??null})))}o(Li,"replyAssets");function SS({asset:e,line:t,onOpen:n,featured:r}){let s=Na(),{state:i,code:l,asset:c}=Br(e.path,e.version);if(i==="none")return oi?a(oi,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Or,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(SS,"ReplyImage");var tn=Ar(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Zg(e.text,t),i=Li(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(m=>m.path===c.path),u=a(SS,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(oi?a(oi,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var _l=Rt(!1),Bs=Rt({aside:null,tail:null}),Fi=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Tn=Object.fromEntries(Fi),No=["style","title","cover"],Tl="Approved: ",ES=new RegExp(`^${Tl}(${Fi.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),eb=o(e=>ES.test(e),"isApproval");function tb(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}o(tb,"planStep");var nb=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function ar(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(ar,"deriveTurns");function zi(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(E=>E.kind==="clarify");for(let E of e.items)if((E.
kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",item:E});else if(E.kind==="tools")for(let M of E.tools){let K=ft(M.name),B=K==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;B&&(l=B,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!Gi.has(K)&&!(K==="clarify"&&d)&&n.push({type:"step",tool:M})}else E.kind==="cla\
rify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?s.push(E):E.kind==="end"&&(i=E);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
E=>E.type!=="text"),h=u===-1||u>=p?p:u,m=Math.max(h,n.slice(0,p).findLastIndex(E=>E.type!=="text")+1),g=n.slice(0,h),b=n.slice(m,p),x=[...n.slice(h,m),...n.slice(p)].map(E=>E.type==="text"?{type:"note",
item:E.item}:E),y=x.filter(E=>E.type==="step").map(E=>E.tool),A=[],w=[];for(let E of y){let M=Jg(E,t),K=new Map;for(let B of Xg(E,t)){let C=A.findIndex(_=>_.path===B),O=KS.test(ft(E.name))&&(C===-1||A[C].
looked);C!==-1&&A.splice(C,1);let P={path:B,version:E.id,kind:ir(B),step:Ot(E)[1],at:E.startedAt??null,looked:O};A.push(P),K.set(B,P),!M.length&&!O&&P.kind==="Playtest frame"&&w.push(P)}for(let B of M)
w.push(K.get(B))}let S=y.filter(E=>Fp.has(ft(E.name))),k=S[S.length-1]??null,v=[...y].reverse().find(E=>ft(E.name)==="present_game"&&E.state==="done")??null;return{intro:g.map(E=>E.item),outro:b.map(E=>E.
item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:A,frames:w,built:S.some(E=>E.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??
"The build failed.":null,buildState:Up(jp(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:up(l?.unfinished,v?.info?.unfinished),running:y.find(E=>E.state==="running")??null}}o(zi,"turnPart\
s");var CS=new Set(["rom_build","web_build"]);function jp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)CS.has(ft(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(jp,"lastCompile");function Up(e){return e?e.state==="done"?"built":e.state:null}o(Up,"compileState");function rb(e){return ft(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(rb,"isGameBuild");function Il(e){let t=[];return e.forEach((n,r)=>{let s=jp(n),i=Up(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let m of n.items)if(m.kind==="end")d=m.at??d;else if(m.kind===
"tools")for(let g of m.tools){ft(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:ft(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])ir(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=eb(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!up(l?.unfinished,c),buildRef:rb(s)?s.info?.buildRef??
null:null,resultCall:rb(s)?s.resultCall??null:null,thumb:p})}),t}o(Il,"buildHistory");function ob(e){let t=Up(jp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Fp.has(ft(r.name))))}o(ob,"turnBuilt");var KS=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Dl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Li(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Dl,"madeAssets");var NS={failed:"error",stopped:"debug-stop",unknown:"question"},BS=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Bo=Ar(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Ot(t),d=t.state==="running",p=Qg(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(G,{name:NS[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:ft(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(Mg,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:gs(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),BS);var RS=[];function sb(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Bo,{assets:RS,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(tn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Gi.has(ft(l.name))));return s(),n}o(sb,"workBlo\
cks");var MS=o(e=>e.name===Mr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),ab=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(MS):[]),"spawnSteps"),Ol=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),ib=o((e,t)=>!!Ol(e)&&Ol(e).slice(0,400)===Ol(t).slice(0,400),"sameGoal");function lb(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ol(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(lb,"helperOf");function PS(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(E=>E.index===g)??null,x=i?.results.find(E=>E.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,A=c[g]??"",w=o(E=>y?E.id===y:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?ib(E.goal,A):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&ib(E.goal,A)),"matc\
hes"),S=b?null:t.find(E=>!n.has(E.id)&&w(E))??null;S&&n.add(S.id);let k=i?sl(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:A};h.push(lb(`${e.id}:${g}`,g,A,{found:S,task:k,result:x,id:y,origin:v,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(PS,"spawnHelpers");function _S(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(_S,"noticedHelper");function TS(e){let t=e.flatMap(ab).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(TS,"namedIds");function Gl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:TS(e),notices:ol(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=ab(d).reverse().map(u=>PS(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>lb(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
m=>m.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:_S(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(m=>m.stepId),notice:h})}return c}o(
Gl,"helperGroups");var IS=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Ll(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&IS(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Ll,"findHelper");function cb(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(cb,
"withoutHelperSteps");var DS=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function OS(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return DS.find(([l])=>l.test(i))?.[1]??null}o(OS,"helperProvider");var GS=o(()=>null,"NO\
NE"),ji=Rt(GS);function Fl(e){let n=Er(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return pe(()=>{let i={model:r,provider:s};return l=>OS(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(Fl,"useHelperProviders");var db=o(e=>He(ji)(e),"useHelperProvider");function Ro({status:e,model:t=null}){let n=db(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(en,{className:"cs-b-hp-logo",slug:n,fallback:a(G,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(Ro,"HelperAvatar");var pb="buildHelperWidth",zl=320,hb=420,ub=16,fb=o(e=>Number.isInteger(e)&&e>=zl?e:null,"saved"),mb=o((e,t)=>Math.round(Math.max(zl,Math.min(e,t-hb))),"fitWidth");function gb(e){let[t,n]=N(()=>fb(We(e,
pb))),r=Re((s,i=!0)=>{let l=fb(s);n(l),i&&ke(e,pb,l)},[]);return[t,r]}o(gb,"useHelperWidth");var bb=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function LS(e){let[t,n]=N({now:null,max:null});return me(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(zl,i.clientWidth-hb);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Nt(l,s,i)},[]),t}o(LS,"useBounds");function xb({width:e,onWidth:t}){let n=L(null),r=L(null),[s,i]=N(!1),l=LS(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":zl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?ub:p.key==="ArrowRight"?-ub:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:m}=d(p.currentTarget),g=mb(m+u,h);g!==m&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=mb(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(xb,"PanelEdge");var jl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function yb({name:e,text:t},n){let r=Ot({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(wt(t))?`${r} · ${t}`:r}o(yb,"toolLine");function wb(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?yb(t,!t.done):t?.text??""}o(wb,"helperLine");function vb(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>yb(n,t&&r===e.tail.length-1))}o(vb,"helperTail");function lr(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(lr,"helperElapsed");function kb(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>lr(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&lr(l,t)!=null?l.startedAt+lr(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(kb,"groupElapsed");var Ur=o(e=>e==null?"":gs(e),"elapsedWords");var FS=2500,zS=10;function jS(e,t,n,r){let[s,i]=N([]);return I(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let m=0;m<zS;m++){let g=await tg(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(m){h=!ve(m).notLoaded}!l&&r&&h&&(c=setTimeout(u,
FS))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(jS,"useHelperTranscript");function Ab({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=He(Yt),l=e?.items,c=e?.helpers,d=pe(()=>ar(
l??[]),[l]),p=pe(()=>Ll(Gl(d,c),n),[d,c,n]),u=p?.status==="working",h=un(u),m=Fl(e),g=jS(t,e?.runtime??null,p?.id??null,u),b=pe(()=>rr(g,u).filter(S=>S.kind!=="user"),[g,u]),x=L(null),y=L(!0);if(me(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),I(()=>{p||pl()},[p]),!p)return null;let A=jl[p.status],w=Ur(lr(p,h));return a(ji.Provider,{value:m,children:f("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(xb,{onWidth:s,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Ro,{model:p.model,status:p.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${dt(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:pl,type:"button",children:a(G,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:o(
S=>{let k=S.currentTarget;y.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:x,children:[p.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...sb(b,i),!u&&p.summary&&!b.some(S=>S.kind==="assistant")?a(tn,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(Ro,{model:p.model,status:p.status}),a("span",{children:[A,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(U,{onClick:o(()=>{ml(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:pl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(Ab,"HelperPanel");async function In(e){let t=await De(cm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(In,"buildRpc");var Wp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],US=["Right","Left","Up","Down"],WS=/^(.*?)\s*\b(right|left|up|down)$/i,Ui=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function Sb(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Wp.some(([p])=>p===d.kind)).map(d=>i(Ui(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Wp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(Sb,"pieceSections");function Ul(e){let t=[];for(let n of e){let r=n.name.match(WS),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Ul,"spriteStates");var Wl=o(e=>US.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Rs=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Eb(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(Eb,"livelyState");var Cb=o(e=>Wp.find(([t])=>t===e)?.[1]??null,"sectionName");function Ms({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=L(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return me(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
let m=d*s,g=p*s;u.width!==m&&(u.width=m),u.height!==g&&(u.height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let b=Dr(e,i);l&&(h.globalAlpha=.28,sr(h,b,l,{flip:r,height:p,left:0,scale:s,
top:0,width:d}),h.globalAlpha=1),sr(h,b,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Ms,"SpriteFrameCanvas");function cr(e=t=>t.parentElement){let t=L(null),[n,r]=N(typeof IntersectionObserver!="function");return I(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(cr,"useInList");function qS({piece:e}){let{asset:t}=It(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??wt(e.path)})}o(qS,"PieceName");function qp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Es,{asset:e}):null})}o(qp,"PieceThumb");function $S({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=cr();return I(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(G,{name:r?"chevron-down":"chevron-right",size:12}):null,a(qp,{near:l||
t,piece:e}),l||t?a(qS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??wt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o($S,"P\
ieceRow");function HS({sprite:e,state:t,position:n}){let r=Rs(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Ms,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(HS,"StateRow");function Kb({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
$S,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(HS,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(Kb,"PieceList");var YS=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function Nb({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:YS.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(Nb,"ArtRail");var Wr=Rt(()=>{});function $p({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o($p,"artMarks");function ql({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=cr(),
l=He(Wr),c=Ui(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[f("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(Es,{asset:c}):null,...$p({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(ql,"ArtTile");function $l(e,t){let n=He(Yt),[r,s]=N(null);return I(()=>{if(!e){s(null);return}let i=!0;return De(Uf,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o($l,"useAssetInfo");function Bb(e,t){let n=He(Yt),r=sp(),[s,i]=N({}),l=e.join(`
`);return I(()=>{let c=!0;i({});let d=e.map(p=>op(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(m=>({...m,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(Bb,"useImages");function Rb({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=Rs(e,Wl(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return f("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Ms,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(Rb,"StateTile");function Mb({asset:e,awake:t}){let n=He(Wr),r=Ui(e),[s,i]=N(t);t&&!s&&i(!0);let l=$l(s?e.path:null,e.modifiedAt),{asset:c}=It(t?r.path:null,r.version),d=Co(c?.dataUrl,c),p=l?.sprite??null,u=pe(()=>Ul(
vl(p)),[p]),h=t&&u.some(g=>Object.values(g.byDirection).some(b=>b.frames.length>1)),m=Mp(h,Ss(p?.animSpeed));return a("div",{className:"cs-b-pm-states",children:u.length?u.map((g,b)=>a(Rb,{colors:l?.palette?.
colors??null,image:d,onOpen:o(x=>n({assets:[r],index:0,opener:x,state:g.name}),"onOpen"),sprite:p,state:g,tick:m},b)):a(ql,{asset:e,awake:t})})}o(Mb,"SpriteSet");function Pb({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=cr();return a("div",{className:"cs-b-pm-set",ref:s,children:[f("b",{children:[a("span",{children:e.name},"name"),...$p({fresh:n,noted:r})]},"nam\
e"),i?a(Mb,{asset:e,awake:t},"states"):null]})}o(Pb,"SpriteRow");var Hp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],QS=["all","new","noted"],_b=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),Tb=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function VS(e,t,n){let r=(e||[]).filter(s=>Hp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(Hp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(VS,"artFilters");function Ib({game:e,notes:t,since:n}){let r=Cs(e?.
id,e?.sourceDigest),[s,i]=N("all"),[l,c]=cr(()=>null),d=L(null),p=VS(r,t,n),u=new Set(p.new.map(m=>m.path)),h=o(m=>({asset:m,awake:c,fresh:u.has(m.path),noted:!!t[m.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),I(()=>{d.current&&(d.current.scrollTop=0)},[s]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?f("div",{className:"cs-b-pm-art",children:[a(Nb,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Hp.flatMap(([m,g])=>{
let b=p[s].filter(x=>x.kind===m);return b.length?[QS.includes(s)?a("small",{children:g},`h:${m}`):null,...b.map(x=>a(m==="sprite"?Pb:ql,h(x),x.path))]:[]})})]}):null]})}o(Ib,"ArtCard");var Ps={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function mn({ctx:e,href:t,children:n,variant:r="link"}){return f(U,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(G,{name:"link-external",size:12})]})}o(mn,"ExternalLink");function Db({command:e}){return f("div",{style:{...zd.row,gap:4},children:[a("code",{className:"font-mono",style:zd.code,children:e}),
a(Vo,{appearance:"icon",label:"Copy command",text:e})]})}o(Db,"CommandLine");async function Dn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
D.notify({kind:"info",message:s?n:t})}}o(Dn,"revealOrCopy");function Ob({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(mn,{ctx:e,href:Ps.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Ob,"Footer");function Hl({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(Hl,"PageHead");function _s({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=N(!1);return a(Ct,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(G,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(_s,"AsyncButton");function St({children:e}){return a("p",{className:"cs-lede",children:e})}o(St,"Lede");function Gb({tone:e="",children:t}){return f("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Gb,"Chip");
function qr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(qr,"Small");function Lb({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Lb,"Facts");function Yp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Yp,"playableSha");function JS(e){return e?.web?.buildId??Yp(e)}o(JS,"playableIdentity");function Ts(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=JS(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Ts,"playableUpdate");function zb(e,t){return t?.isError?ve(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Je(t.error,"run the player"):e?.
id===kt&&t?.data?.error?String(t.data.error):null}o(zb,"playerFailure");function On({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||zb(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(U,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(G,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(On,"PlayerNotice");function Fb({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Xe,{children:`Starting the player for ${e.title}…`})})}o(Fb,"Starting");
var XS=8e3;function ZS(e,t){let[n,r]=N(null);return I(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),XS);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(ZS,"useFrameShown");function Gn({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let m=ZS(c??null,s),g=null;if(e){let b=n?.data;zb(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(St,{children:b.error}),Pt(e)?null:a(_s,{icon:"comme\
nt-discussion",run:o(()=>Ht(p,e,Pi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[m?null:a(Fb,{game:e},"starting"),a(If,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Fb,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Xe,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":m||void 0,ref:l,children:[g,h]})}o(Gn,"PlayerStage");function $r({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(St,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(U,{onClick:t,size:"sm",variant:"default",children:[a(G,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o($r,"PlayerAway");function jb({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(jb,"Screen");function Ln(e,t=!1){return!!(e?.webExport&&Yp(e)||t&&e?.rom)}o(Ln,"canPlayInBuild");function eE({game:e}){let[t,n]=Ir(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(jb,{className:"cs-b-p\
c-img",game:e,image:n})})}o(eE,"PlayScreen");function Mo({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(eE,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(G,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Mo,"PlayCard");var tE={done:"Done",now:"Building",next:"Next"};function nE(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Ot(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(nE,"doing");function rE({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(ws,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Ln(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Kr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(rE,"Ready");function Ub({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(rE,{ctx:r,game:s,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>f("li",{className:p.state,
children:[f("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:nE(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(G,{name:"check",
size:12}):null,a("em",{children:tE[p.state]})]},u))})]})}o(Ub,"BuildProgress");function oE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(oE,"sections");function Wb({plan:e}){let t=No.map(n=>[n,e.approved.includes(n)?nb(e,n):null]).filter(
([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...oE(e.sheet).map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Tn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${Se}`})]})]})}o(Wb,"PlanSheet");function qb({plan:e,work:t,onWork:n}){let r=Fi.findIndex(([s])=>s===tb(e));return f("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Fi.map(([s,i],l)=>f("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(G,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(qb,"PlanTrack");var sE=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function $b({questions:e,onSend:t}){let[n,r]=N(0),[s,i]=N(()=>e.map(()=>"")),l=L(null),c=n===e.length-1;I(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,m)=>m===n?p:h);i(
u),c?t(sE(e,u)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o($b,"QuestionForm");function iE({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Tn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>f("li",{children:[a("i",{}),Tn[s]]},s))}),f("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(iE,"SkipDialog");function Hb({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:Tn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(iE,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Hb,"Revie\
wBar");var aE={...wi,"D-pad":["←","↑","↓","→"]},Yb=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function lE({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:Yb(aE[t.
button]??[])}),a("td",{children:Yb([t.button])})]},n)),f("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(lE,"Controls");var Qb=o((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Vb({brief:e}){return f("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Qb("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Qb("Controls",a(lE,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Vb,"BriefCard");var cE="ABCDEFGHIJKL";function dE({stage:e,option:t}){return e==="cover"?a(Jt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(dE,"Pictu\
re");function Jb({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Tn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(dE,{option:i,stage:e}),f("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:cE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Jb,"OptionsCard");function Qp({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Qp,"LevelCard");function Xb({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(Vb,{brief:c}):null:l==="art"?a(Ib,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(Qp,{tuning:c.tuning}):null:c.options?.length?a(Jb,{onPick:No.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Xb,"StageCard");function Zb({children:e}){let t=L(null);return I(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Zb,"PlanTa\
il");function pE(e,t,n){let r=No.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Tn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Tl}${s}. Skip the rest of the reviews and build the\
 game.`:`${Tl}${s}.`}o(pE,"approvalMessage");var uE=150;function fE(e,t,n){let[r,s]=N(null),i=e?JSON.stringify(e):null,l=pe(()=>({key:i,seq:0}),[i]),c=L(null);me(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=L(""),p=L({key:null,busy:!1}),u=o(()=>{if(c.current!==l)return Promise.resolve();let h=++l.seq;return i?In({action:"plan",...JSON.parse(i)}).then(m=>{if(c.current!==l||h!==l.seq)return;let g=m?.
ok?{key:i,...m.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,s(g))}).catch(()=>{}):(d.current="",s(null),Promise.resolve())},"load");return I(()=>{let h=p.current.key===i&&p.current.
busy&&t;if(p.current={key:i,busy:t},!h){u();return}let m=setTimeout(()=>{u()},uE);return()=>clearTimeout(m)},[i,t,n]),[r?.key===i&&r.all?r:null,u]}o(fE,"usePlan");function ex({ctx:e,game:t,pending:n,chat:r,
send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,m]=fE(p,u,p&&u?r?.items?.length??0:0),[g,b]=N(!1),[x,y]=N(
null),[A,w]=N({}),S=h?.shown??null;I(()=>{y(null),w({})},[S]),I(()=>{p&&!u&&c()},[u]);let k=h,v=k&&No.includes(S)?k.cards[S]?.options??[]:[],E=!!(k&&S)&&!u,M=Object.keys(A).length,K=E&&S==="art",B=E&&
S==="level"?k.cards.level?.tuning??[]:null,C=pe(()=>B?.length?a(Qp,{tuning:B}):null,[B]),O=k&&E&&!k.building?Tb(r?.items):null,P=pe(()=>{if(!k)return null;let T=null;return k.building?T=a(Ub,{busy:u,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):E&&!(l&&B?.length)&&(T=a(Xb,{game:t,notes:A,onPick:y,pick:x,plan:k,since:O})),T?a(Zb,{children:T},k.building?"build":S):null},[k,u,k?.building?r:null,e,t,d,
i,E,l,B,A,x,O,S]),_=pe(()=>({aside:C,tail:P}),[C,P]);if(!k)return null;let R=o(async T=>{let F=await In({action:"approve",...p,pick:x,rest:T,review:k.review,stage:S}).catch(()=>null);F?.ok?s(pE(k,x,T)):
D.notify({kind:"error",message:F?.error??"Could not approve it."}),m()},"approve");return{ask:k.questions.length&&!u?a($b,{onSend:o(T=>{s(T)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:K?A:null,onNotes:K?w:null,placeholder:E?"Or say what to change…":null,review:E?a(Hb,{notes:M,onApprove:o(T=>{R(T)},"onApprove"),onNotes:o(()=>{s(_b(A)),w({})},"onNotes"),plan:k,ready:!v.
length||x!=null}):null,sheet:a(Wb,{plan:k}),track:a(qb,{onWork:o(()=>b(!g),"onWork"),plan:k,work:g}),quiet:!g,view:_}}o(ex,"usePlanSession");var tx=0,Wi=Rt(!0),Hr=Rt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),nx=ye(null),ox=ye(null),sx=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function mE(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||D.state.gateway.get()!=="open"||!t.isActive()||sx(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?D.requestProfile(i.route,sn,c,d):D.request(sn,c,d),"queryFn")}).catch(
()=>{})}o(mE,"recoverOpen");function ix(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[H,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:sx(l)+ +(l.state.fetchStatus!=="idle")}]));ox.set({target:t,isCurrent:n,attempts:i})}
o(ix,"recoverPlayerOpens");function rx(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(rx,"unavailable");function Is({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=He(Wi)&&d,h=Ue(),m=de(ox);de(D.state.connectionId??nx),de(D.state.profile??nx);let g=_e(),[b,x]=N(null),[y,A]=N(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:rx(s,null),
key:++tx})),[w,S]=N(null),k=b?.key===y.key?b:null,v=rx(s,k),E=l&&u?Ts(s,k):null,K=y.visit!==g&&(!k||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==v||E&&E!==y.build,B=K&&r&&!!k&&w!==y.key,C=K&&!B?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:E,key:++tx}:y;C!==y&&A(C),I(()=>{B&&Ha(()=>S(y.key))},[B,y.key,c,t,n,E]);let O=pe(
()=>[H,"player",...e?[e]:[],C.id,C.reload,C.key],[e,C]),P=Ke({queryKey:O,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:_,buildId:R,romSha256:T,builtAt:F}=P.
data??{};return I(()=>{if(!r||!u||!m)return;let z=h.getQueryCache().find({queryKey:O,exact:!0}),j=m.attempts.get(z);j&&(m.attempts.delete(z),mE(h,z,C.id,j,m))},[r,u,m,h,O,C.id]),I(()=>{r&&_&&x({key:C.
key,url:_,buildId:R,romSha256:T,builtAt:F})},[C.key,r,_,R,T,F]),{player:P,opened:`${C.target}:${C.id}:${C.reload}`}}o(Is,"usePlayerQuery");var hE={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Vp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(Vp,"targetKind");function Yl(e,t){let n=Vp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":hE[n]??"Part of the screen"}o(Yl,"targetLabel");function ax(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(ax,"targetRect");async function Yr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await yt(um,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Je(n,"save screenshots")}}}o(Yr,"saveCapture");function gE(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(gE,"annotationText");async function Ql(e,t,n,r=()=>!0){if(!t||Pt(t)||!r())return;let{path:s,failure:i}=await Yr(t,typeof n.image=="string"?n.image:"");r()&&(await Ht(e,t,gE(t,n,s),r),i&&D.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(Ql,"annotateGame");async function Vl(e,t,n,r=()=>!0){if(!t||Pt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Yr(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Ht(e,t,c,r),l&&D.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Vl,"askAboutGame");function lx(e){let[t,n]=N({}),r=e.frame.annotating;return I(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Re((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(ct.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(ct.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(ct.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(ct.MARK_REMOVE,{id:s}),"remove")}}o(lx,"useA\
nnotate");function cx(e){let t=ax(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(cx,"markPosition");function bE(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Vp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(bE,"markDetail");async function dx({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){D.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Yr(t,d.image)),!!l())){if(!i()){c(u);return}xE({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(dx,"sendMarks");function xE({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${Yl(u.
name,u.role)}`,image:u.image,detail:bE(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Al(e,d,p),l&&D.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(xE,"attachMarks");var px="[role^=menuitem]";function Jp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=N(!1),d=L(null),p=L(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return I(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),m=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(px)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",m,!0)}},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[
f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(G,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):Pl(h,h.currentTarget,px),"onKeyDown"),role:"menu",children:r.map(h=>f("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(G,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(G,{name:"check",size:12}):null]},h.id))}):null]})}o(Jp,"BarMe\
nu");var Qr=Object.freeze(["fit",2,3,4]),Jl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),yE=o(e=>({width:yo*e,height:an*e}),"screenAt"),wE=o(e=>{let t=yo*e/Kh;return{width:t,height:t/Ch}},"deviceAt");function vE(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(vE,"largestStep");function ux(e,t,n){let r=e==="device"?wE:yE,s=vE(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Qr.filter(l=>l==="fit"||l<=s)}}o(ux,"playerSize");function Fn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(G,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(Fn,"BarButton");function fx({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:m,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
Jp,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(Fn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Fn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Se}`,onClick:u}),a(Fn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(Fn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(Fn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(Jp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Qr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:Jl(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Se}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{Qr.includes(y)?r({scale:y}):y==="ask"?p():m(y)},"onPick")}),a(Fn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Fn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(fx,"ControlBar");function mx({title:e,count:t,busy:n,onCancel:r,onDone:s}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(G,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Fn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Fn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(mx,"AnnotateBar");function kE({mark:e,onColor:t}){let n=L(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(kE,"Colors");function AE({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:Yl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:cx(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(G,{name:"close",size:12})})]}),e.colors?.length?
a(kE,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(AE,"MarkCard");function hx({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(AE,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Se}. Change its colours here to try them on the frozen frame.`})]})}o(
hx,"AnnotatePanel");var SE=12,gx=o(e=>String(e).trim().toLowerCase(),"keyOf"),EE={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},bx={failed:0,untested:1,review:1,todo:2};function CE(e){
let t=o((s,i)=>(s??[]).map(l=>({key:gx(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${gx(s.id)}`,text:Ei(s),state:EE[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>bx[s.state]-bx[i.state])}o(CE,"reportChecks");var Xp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function xx(e,t,n={}){
let r=n[t]??Xp(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,m])=>Number(h)>=Number(l)&&Number(h)<t&&m.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of CE(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(xx,"checklist");function yx(e,t,n,r){let s=e[t]??Xp(),i={...s.ticks};return r?i[n]=!0:delete i[n],vx(
{...e,[t]:{...s,ticks:i}})}o(yx,"withTick");function wx(e,t,n,r){let s=e[t]??Xp(),i={...s.ticks};return delete i[n],vx({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(wx,"withReport");function vx(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,SE).map(n=>[n,e[n]]))}o(vx,"trim");function kx(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(kx,"promptFor");function Ax(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(Ax,"messageFor");var Sx="playtest",KE=40,Ex=o(e=>{let t=e.storage.get(Sx,null);return t&&typeof t=="object"?t:{}},"readAll"),dr=new Map,Zp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function Cx(e,t,n){for(let[
r,s]of[...dr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(dr.delete(r),dr.set(Zp(e,t,n,d,p),s))}}o(Cx,"bindPlaytest");function NE(e){let t=dr.get(e)??ye({entries:[],sending:!1});return dr.delete(
e),dr.set(e,t),dr.size>6&&dr.delete(dr.keys().next().value),t}o(NE,"sessionFor");function BE(e,t,n,r){let s=Ex(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?yx(i,n,c.key,!0):wx(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(Sx,Object.fromEntries([...l.slice(-(KE-1)),[t,i]]))}o(BE,"remember");function Kx({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=N(()=>NE(s)),{entries:p,sending:u}=de(d),h=L(!1);I(()=>(h.current=!0,()=>{h.current=!1}),[]);let m=p.map(([,w])=>w).filter(w=>w.text.trim()),g=Ex(e)[t.id],
b=pe(()=>xx(r,n,n?g:{}),[r,n,g]),x=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),y=o((w,S)=>{let k=d.get();if(k.sending)return;let v=new Map(k.entries);S?v.set(w,S):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),A=o(async()=>{if(!l()||d.get().sending||!m.length)return!1;let w=c.current,S=o(()=>h.current&&w&&c.current===w&&l(),"current"),k=[];d.set({entries:p,sending:!0});
try{for(let[M,K]of m.entries()){if(!K.image)continue;if(!S())return!1;let{path:B,failure:C}=await Yr(t,K.image);if(!B)return D.notify({kind:"warning",message:"Could not attach frame: "+C}),!1;let O="F\
rame "+(M+1);k.push({path:B,name:O,image:K.image,detail:O+" for item "+(M+1)+": "+B})}if(!S())return!1;let v=Ax(t,n,m);return await i(v,v,k,{mustLand:!0,retryInPlayer:!0,onBound:Ig})?(d.set({entries:[],
sending:!1}),n&&BE(e,t.id,n,m),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:m,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:A}}o(Kx,"usePlaytest");var qi=o((e,t)=>({x:Math.max(0,Math.min(yo-1,Math.floor(e))),y:Math.max(0,Math.min(an-1,Math.floor(t)))}),"position");function eu({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
yo*100+"%",top:(e.y+.5)/an*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(eu,"Pin");function Nx({capture:e,cancel:t}){let[n,r]=N(e.pin),s=L(null);return I(()=>{s.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??qi(80,72);r(qi(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??qi(80,72):qi(yo*(c.clientX-d.left)/d.width,an*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(eu,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:qi(80,72)),children:[a(G,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(Nx,"PinEditor");var zn={key:null,text:"Report issue"},Bx={text:"",image:"",pin:null},RE=o(e=>e.state!=="done"&&e.state!=="reported","available");function Rx({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(eu,{point:e.pin})]}):null}o(Rx,"Thumbnail");function ME({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return f(Ve,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(Rx,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??zn),children:a(G,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(G,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(G,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(G,{name:"send",size:14}),
"Send feedback"]})]})]})}o(ME,"Review");function PE({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(RE(i)?i.
state==="todo"?1:0:2)===r);return s.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(G,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(PE,"CheckList");function Mx(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:m,items:g,pending:b,update:x,send:y,sending:A}=Kx(e),[w,S]=N("question"),[k,v]=N(null),[E,M]=N(!1),K=L(null),[B,C]=N(!1),O=L(null),P=L(null),_=b.filter(re=>!m.get(re.key)?.text.trim()),R=k??_[0]??
b[0]??zn,T=R===zn,F=m.get(R.key)??Bx,z=T?{text:zn.text,replies:[]}:kx(R,s),j=w==="review"&&h.length>0,V=w==="list"||!j&&!k&&!b.length&&g.length>0,q=b.findIndex(re=>re.key===R.key),W=!E&&!T&&b.slice(q+
1).find(re=>!m.get(re.key)?.text.trim()),Y=h.length,$=A||B,ae=c&&T&&!V&&!j;me(()=>{ae&&(K.current=m.get(null))},[ae]);let ce=o((re,le=!1)=>{v(re),M(le),S("question"),d(!0)},"select"),ne=o(()=>{S("revi\
ew"),d(!0)},"showReview"),fe=o(re=>{v(R);let le={item:T?null:R,question:z.text,...F,...re},ge=le.choice==="Other"?"":le.choice;le.text=[ge,le.note?.trim()].filter(Boolean).join(" · "),x(R.key,le)},"c\
hange"),Z=o(()=>{W?ce(W):Y?ne():(v(null),d(!1))},"next"),Q=o(async(re,le=R)=>{let ge=p.current,qe=m.get(le.key);C(!0);try{let Me=re&&qe?.image||await t.snap();if(!ge||p.current!==ge)return;if(!Me){D.notify(
{kind:"warning",message:"The game frame could not be captured."});return}let ze=o(se=>x(le.key,{...Bx,item:le===zn?null:le,question:le===zn?zn.text:z.text,...qe,image:Me,pin:se}),"apply");v(le),re?l({
image:Me,pin:qe?.pin,apply:ze}):ze(null)}finally{C(!1)}},"capture"),ie=o(()=>{ce(zn),n&&!m.get(null)?.image&&Q(!1,zn)},"reportIssue"),ue=o(()=>{x(null,K.current),v(null),E?ne():d(!1)},"cancelIssue"),xe=o(
async()=>{await y()&&(v(null),S("question"),d(!1))},"submit");I(()=>{if(!c||!P.current)return;let re=P.current,le=re.closest(".cs-ip"),ge=re.closest(".cs-b-tx"),qe=le.offsetHeight;return Nt(Me=>{let ze=le.
offsetHeight-qe;if(qe=le.offsetHeight,!Me.some(se=>se.target===re)){if(ze<=0)return;let se=re.getBoundingClientRect(),be=ge.getBoundingClientRect();if(se.top-ze>=be.bottom||se.bottom-ze<=be.top)return}
re.scrollIntoView?.({block:"nearest"})},re,le)},[c]);let Oe=T||F.choice==="Other"||F.addNote||F.image||E;I(()=>{c&&Oe&&!$&&!j&&!V&&O.current?.focus()},[c,Oe,$,j,V,R.key]);let J=Y?f("button",{type:"but\
ton",className:"cs-b-link",onClick:ne,children:[a(G,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"cs-b-\
pm-btn","aria-label":"Playtest",onClick:()=>ce(null),children:[a(G,{name:"checklist",size:14}),"Playtest",_.length?a("span",{className:"cs-pt-badge",children:_.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),J,f("button",{type:"button",className:"cs-ip-btn",disabled:$,onClick:ie,children:[a(G,{name:"flag",size:14}),"Report issue"]})]});
let oe=o(()=>{_.length?ce(_[0]):g.length?S("list"):d(!1)},"back"),X=o(re=>{x(re.item?.key??null,null),Y===1&&ce(re.item??zn)},"remove");return f("fieldset",{ref:P,className:"cs-pt-panel",disabled:$,"a\
ria-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:j?"Review feedback":V?"All checks":T?"Report issue":"Playtest"}),j&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!V&&!j&&q>=0?f("span",{className:"cs-pt-progress",children:[q+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!j&&!V&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>S("list"),children:["All checks (",g.length,")"]}):null,j?null:J,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(G,{name:"\
chevron-down",size:14})})]}),j?a(ME,{answers:h,edit:re=>ce(re,!0),remove:X,send:xe,enabled:u,back:oe}):V?a(PE,{items:g,choose:re=>ce(re)}):f(Ve,{children:[T?null:f(Ve,{children:[a("div",{className:"cs\
-pt-question",children:z.text}),a("div",{className:"cs-pt-row",children:[...z.replies,"Other"].map((re,le)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":F.choice===re,onClick:()=>fe(
{choice:re,outcome:re==="Other"?null:le===0?"works":"issue"}),children:re},re))})]}),Oe?f("div",{className:"cs-pt-entry",children:[a(Rx,{answer:F}),a("textarea",{ref:O,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:F.note??"",onChange:re=>fe({note:re.target.value,addNote:!0})}),F.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>fe({image:"",pin:null}),children:a(G,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
Q(!0)},children:[a(G,{name:"location",size:14}),F.pin?"Edit pin":"Pinpoint"]}),F.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{Q(!1)},
children:a(G,{name:"device-camera",size:14})}),!Oe&&F.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>fe({addNote:!0}),children:[a(G,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),T?a("button",{type:"button",className:"cs-ip-btn",onClick:ue,children:"Cancel"}):F.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(R.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:Z,children:"Skip"}),F.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:Z,children:[W?"Save & next":"Review",a(G,{
name:"arrow-right",size:14})]}):null]})]})]})}o(Mx,"PlaytestPanel");var _E=["Left","Up","Down","Right"],TE=["A","B","Start","Select"];function IE(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of _E){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===wi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...TE.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(IE,"rows");function Px({controls:e,bindings:t=wi,frameRef:n,active:r,stacked:s}){
let[i,l]=N([]);return I(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===Tt.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
Tt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(G,{name:"record-keys",size:16}),"PC controls"]}),IE(e,t).map(({label:c,button:d,keys:p,pad:u})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(h=>a("div",{className:u?
"cs-pc-pad":"",children:h.map(m=>a("kbd",{className:r&&i.includes(m)?"held":"",children:m},m))},h[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(Px,"PcControls");var Ix="inlinePlayer",_x={view:"screen",scale:"fit",finish:"",panel:!1},tu=ye(null);function Dx(e){let t={..._x,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Qr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:_x.finish,panel:t.panel===!0}}o(Dx,"clean");var Tx=o(e=>tu.get()??Dx(e.storage.get(Ix,null)),"current");function Xl(e){
let t=de(tu)??Tx(e),n=Re(r=>{let s=Dx({...Tx(e),...r});e.storage.set(Ix,s),tu.set(s)},[]);return[t,n]}o(Xl,"usePlayerPrefs");async function DE({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Yr(e,n);s()&&(i?Al(t,[{key:i,path:i,name:"this frame"}],r):(ps(t,r),D.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(DE,"attachFrame");async function Ox({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await DE({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Ox,"askAboutMoment");var OE=300,GE=220,Gx=176,nu=16,LE=40,FE=760,zE=.74;function jE(e,t,n){let[r,s]=N({width:0,height:an});return me(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let h=Math.round(window.innerHeight*(t?.38:zE));if(t&&n==="screen"){let m=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-m-2*nu-LE,x=Math.min(h,3*an);h=Math.max(x,Math.min(b,4*an))}s({width:i.clientWidth,height:h})},"measure"),u=Nt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(jE,"useRoom");function UE(e){let[t,n]=N(!1);return I(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(UE,"useFullScreen");function Ds({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=de(_t),h=u===p,m=He(za);I(()=>{(u===null||u==="page")&&Kt(p)},[u,p]),I(()=>()=>Zt(p),[p]);let[g,b]=N(0),[x,y]=Xl(e),A=m(),w=He(Wi)&&A,{key:S,canUseBackend:k}=He(Hr),
{player:v,opened:E}=Is({scope:"build",id:t.id,reload:g,game:t,queryFn:ja(t.id,m),enabled:h,canRequest:A,followBuild:!0,target:S}),M=L(null),K=L(null),B=Re(Be=>{K.current=Be,d(Be)},[d]),C=L(null),O=`${E}\
:${v.data?.buildId??v.data?.romSha256}`,P=h&&v.data?.url?`${O}:${v.data.url}`:null,_=L([]);I(()=>{let Be=_.current.filter(Fe=>Fe.frame===K.current);if(_.current=w?[]:Be,w)for(let Fe of Be)Fe.submit()},
[P,w]);let[R,T]=N(null),F=R&&R.frame===P&&h?R:null,z=Rn({ctx:e,frameKey:P,frameRef:K,scopeRef:M,visible:h&&!F}),j=lx(z),{aside:V}=He(Bs),[q,W]=N(()=>!V&&x.panel),[Y,$]=N(!1),ae=q&&!F&&!j.active,ce=jE(
M,ae,x.view),ne=UE(C),fe=!!V&&!j.active&&!q,Z=ce.width<(j.active?FE:Gx+320+2*nu),Q=Zp(S,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),ie=L(x.panel);I(()=>{ie.current!==x.panel&&(ie.current=x.panel,W(
x.panel))},[x.panel]),I(()=>T(null),[P,Q]),I(()=>{if(!j.active)return;let Be=o(Fe=>{Fe.key==="Escape"&&!Fe.target?.closest?.("textarea, input")&&j.cancel()},"escape");return window.addEventListener("k\
eydown",Be),()=>window.removeEventListener("keydown",Be)},[j.active]);let ue=v.data?.skins??[],xe=L(null),Oe=o(Be=>ue.some(Fe=>Fe.id===Be),"has"),J=xe.current?.frame===P?xe.current.id:null,oe=Oe(x.finish)?
x.finish:J??v.data?.skin??"";Oe(oe)&&(xe.current={frame:P,id:oe});let X=pe(()=>`view=${x.view}&color=${oe}`,[P]),re=!!v.data?.url&&z.frame.ready,le=o(()=>{z.send(ct.VIEW,{view:x.view}),z.send(ct.FINISH,
{id:oe})},"sync");I(()=>{re&&le()},[re,x.view,oe]);let ge=Z?0:fe?GE:j.active?OE:Gx,qe=ne?{width:screen.width,height:screen.height}:{width:Math.max(160,ce.width-ge-2*nu),height:Math.max(an,ce.height)},
Me=ux(x.view,x.scale,qe);I(()=>{fe&&M.current?.scrollIntoView?.({block:"end"})},[fe,Me.height]);let ze={onAsk:o(()=>{Ox({bridge:z,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:j.start,onShot:o(
()=>z.press("screenshot"),"onShot")},se=o(async()=>{let Be=K.current;if(Be){$(!0);try{await dx({bridge:z,build:i?.n??null,game:t,notes:j.notes,stored:n,canUseBackend:k,sameFrame:o(()=>K.current===Be,"\
sameFrame"),defer:o(Fe=>_.current.push({frame:Be,submit:Fe}),"defer")})}finally{$(!1)}}},"done"),be=a(Px,{controls:t.card?.controls,bindings:z.frame.buttons,frameRef:K,active:re&&!F&&!z.frame.paused,stacked:ae&&
!Z},O),Ie=j.active?a(hx,{annotate:j,layout:Z?"tabs":"side"}):fe?f("div",{className:"cs-ip-aside",children:[be,V]}):be,Ce=v.data?.url&&a(Mx,{bridge:z,build:i?.n,canUseBackend:k,ctx:e,enabled:w&&re,frameRef:K,
game:t,note:r,onSend:l,open:q,ready:re,report:s,sessionKey:Q,setOpen:W,onPin:o(Be=>T({...Be,frame:P}),"onPin")},Q),$e=j.active?a(mx,{busy:Y,count:j.marks.length,onCancel:j.cancel,onDone:o(()=>{se()},"\
onDone"),title:t.title}):a(fx,{...ze,fits:Me.fits,finish:oe,frame:z.frame,build:i?.n,onClose:c,onFull:o(()=>{C.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Be=>Be==="restart"?z.
press("restart"):z.press("record-video"),"onMore"),prefs:x,ready:re,setPrefs:y,skins:ue,title:t.title}),he=h?f("div",{className:F?"cs-ip-stage marking":"cs-ip-stage",children:[a(On,{game:t,onRefresh:o(
()=>b(Be=>Be+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:F?!0:void 0,ref:C,children:a("div",{className:"cs-ip-fit",style:{width:`${Me.
width}px`,height:`${Me.height}px`},children:a(Gn,{ctx:e,frameKey:O,frameRef:B,game:t,player:v,query:X,ready:re,visible:!0})})}),F?a(Nx,{capture:F,cancel:o(()=>T(null),"cancel")}):null]}):a($r,{onBring:o(
()=>Kt(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Z?" narrow":""}${ae?" testing":""}`,ref:M,children:[F?null:$e,f("div",{className:"\
cs-ip-body",children:[he,Z?null:Ie]}),Z?Ie:null,a("div",{hidden:!!(F||j.active||!h),children:Ce})]})}o(Ds,"InlinePlayer");var WE=new Set(["project_create","project_create_blank","project_select"]);function Lx(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(WE.has(ft(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Lx,"rootOf");var Zl=/\s*\((recommended|suggested)\)\s*$/i;function qE({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=N({}),[l,c]=N({}),[d,p]=N(!1),u=r.every(b=>s[b.qid]),h=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),m=L(null);I(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(x.key),w=r.find(k=>!s[k.qid])??r[r.length-1],S=Array.isArray(w?.choices)?w.choices:[];A>=1&&A<=S.length&&(x.preventDefault(),h(w.qid,S[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await kp(e,t,s)}finally{p(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:m,children:[...r.map((b,x)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,A)=>{let w=Zl.test(y),S=y.replace(Zl,"");return f("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:S}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let A=y.target.value;c(w=>({...w,[b.qid]:A})),h(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(U,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Se} is waiting for you`}),a(U,{onClick:o(()=>_n(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(qE,"BuildQuestions");function Fx({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ni[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(G,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Se} needs your OK`:`${Se} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...s.map(i=>a(U,
{onClick:o(()=>{kp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ni[i]},i)),a("span",{className:"cs-grow"}),a(U,{onClick:o(()=>_n(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(qE,{item:t,stored:e})]})}o(Fx,"BuildPromptCard");function zx({chat:e,onStop:t}){let n=un(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(m=>m.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${Se} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${Se} is ${Ot(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${Se} is writing`:e.activity==="compacting"?`${Se} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Se} is getting the next step ready`:`${Se} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${Se} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Ri(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:o(()=>_n(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(zx,"BuildStatus");var $E=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function jx(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}o(jx,"firstVisibleTurn");function Ux(e,t,n,r){if(!t)return null;
let s=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let p of e[d].querySelectorAll($E)){let u=p.getBoundingClientRect();!s&&u.top>=n&&u.top<r&&(s=p,i=u.top),u.top<n&&u.
bottom>n&&(l=p,c=u.top)}return s?{node:s,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}o(Ux,"placeFromTurns");function Wx(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return Ux(r,jx(r,t),t,n)}o(Wx,"readingPlace");var $i=new Map;function qx(e,t,n){if(n)return $i.delete(e),null;let{top:r,bottom:s}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=jx(i,r);return e&&l?$i.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):$i.delete(e),Ux(i,l,r,s)}o(qx,"trackScrollPlace");function ru(e,t,n){let r=t.findIndex(s=>s.key===$i.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}o(ru,"placeLimit");function $x(e,t){let n=$i.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.
scrollTop+=s.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o($x,"returnToPlace");function Hx(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
o(Hx,"firstSend");function Yx(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Yx,"settleEntries");var HE={added:"+",changed:"~",removed:"−"};function Qx(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(vs(r)?r:ks(t,r));return s?{path:s,version:n,kind:ir(s),step:e.text}:null}o(Qx,"changeImage");
function Vx(e,t){let n=Dl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Qx(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&zp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:wt(u),unlisted:!0,image:Qx({asset:u,text:wt(u)},t,c)}))],edited:l,primary:i}}o(Vx,"buildCardArt");function YE({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Br(t?e:null,c),u=Br(e,d),h=He(Yt),[m,g]=N(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let S=await De(Wf,{path:e,root:h,version:p.asset.versionId},2e4);if(!S?.ok)throw new Error(S?.error??"It could not be put back.");Xa(e,S.path),g("undone")}catch(S){g(null),
D.notify({kind:"error",message:`Could not undo ${x}: ${ve(S).message}`})}},"undo"),A=o((S,k,v)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(E=>i?.({path:e,version:v?d:c,kind:ir(e),step:k},E.currentTarget),"onClick"),type:"button",children:a(Or,{loaded:S})}),"side"),w=b&&r&&m!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),w&&m!=="undone"?a(U,{disabled:m==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&m!==
"undone"?a(U,{disabled:m==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:m==="busy"?"Undoing…":"Undo"}):null]}),w&&m==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(U,{onClick:o(()=>l?.(`I put back the earlier version of ${wt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(YE,"BeforeAfter");function Jx({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:HE[e.kind]??"~"}),e.image?a(Ii,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Jx,"ChangeRow");function QE({change:e,onOpen:t}){let{state:n}=Br(e.image.path,
e.image.version);return n==="none"?null:a(Jx,{change:e,onOpen:t})}o(QE,"UnlistedRow");function VE({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?QE:
Jx,{change:n,onOpen:t},r))})}o(VE,"ChangeList");function Xx({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(G,{name:e,size:13})})}o(Xx,"Mark");function ou({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>f("li",{children:[a(Xx,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(ou,"Lines");function Os({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Os,"Section");function Zx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:m,playLabel:g}){let[b,x]=N(!1),y=s?.state==="failed",{changes:A,edited:w}=e,{tested:S,failed:k,untested:v}=jh(l),E=l?.notes??
[],M=l?.difficulty,K=i.unfinished,B=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?wt(t):"Done"),C=l?.summary,O=[...new Set([t,...w])].filter(Boolean),P=[[S.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([F])=>F),_=C||A.length||P.length||M||K||n,R=O.map(F=>a(YE,
{actions:d&&!u,alone:!s&&F===t,from:i.startedAt,onOpen:h,onSend:m,path:F,to:i.endedAt},F)),T=p&&!y;return f("div",{className:y?"cs-b-bc bad":T?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...T?R:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:T?B:void 0,children:B}),y?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?bs(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,K?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...T?[]:R,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([F,z,j,V])=>f("li",{children:[a(Xx,{icon:z,tone:j}),a("b",{children:F}),a("span",{children:V})]},V))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>m?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null,_?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(G,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[C?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:C}):null,K?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[K.reason,K.notCurrent,...K.notVerified].
filter(Boolean).map((F,z)=>a("p",{children:F},z))]}):null,A.length?a(Os,{heading:A.every(F=>F.kind==="added")?"Made":"Changed",wide:!0,children:a(VE,{changes:A,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,S.length?a(Os,{heading:"Play-tested",wide:!0,children:a(ou,{icon:"check",lines:S,tone:"ok"})}):null,k.length?a(Os,{heading:"Failed",wide:!0,children:a(ou,{icon:"close",
lines:k,tone:"bad"})}):null,v.length?a(Os,{heading:"Not tested",children:a(ou,{icon:"circle-large",lines:v,one:!0})}):null,E.length?a(Os,{heading:"You might notice",children:E.map((F,z)=>a("p",{children:F},
z))}):null,M?a(Os,{heading:"Difficulty",children:a("p",{children:M})}):null]}):null]})}o(Zx,"BuildCard");function ey({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>ps(e,n),"onClick"),type:"button",children:n},n))})}o(ey,"NextSteps");function ty({frames:e,onOpen:t}){let[n,r]=N(0),[s,i]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=It(c.path,c.version),p=l===e.length-1;return I(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Ii,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(G,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(ty,"FrameReplay");function ny({helper:e,now:t}){let n=lr(e,t),r=vb(e),s=[e.model?["Model",dt(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Ur(n)]:null].filter(Boolean);return f("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(ny,"HelperCard");function ec({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=wb(e),time:c=null}){let[d,p]=N(!1),u=jl[e.status];return f("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(Ro,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Ur(lr(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
G,{name:"chevron-right",size:12})})]}),d&&s?a(ny,{helper:e,now:t}):null]})}o(ec,"HelperRow");function JE({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(JE,"Summary");function ry({helpers:e,stored:t,picked:n=null}){
let[r,s]=N(!1),i=e.some(d=>d.status==="working"),l=un(i),c=e.map(d=>a(ec,{helper:d,now:l,onOpen:o(()=>dl(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[f("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Ro,{model:d.model,status:d.status},d.key))}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(JE,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Ur(kb(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(G,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(ry,"HelperGroup");function oy({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(ec,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>dl(n,e.helper):null,time:bs(t),title:s})})}o(oy,"HelperNotice");function sy({helpers:e,stored:t}){let[n,r]=N(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await ml(t,s)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(U,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(sy,"HelperWaiting");var XE="800px 0px",iy=new WeakMap;function ZE(e,t){let n=e.closest(".cs-b-tx"),r=iy.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:XE})},iy.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(ZE,"whenNear");function ay(){let e=L(null),[t,n]=N(
typeof IntersectionObserver!="function");return I(()=>t||!e.current?void 0:ZE(e.current,()=>n(!0)),[t]),[e,t]}o(ay,"useNearView");var eC=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function ly(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
eC()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(ly,"useFoldBody");var tc="cs-b-fold";function tC({text:e}){let t=L(null),[n,r]=N(!1),[s,i]=N(!1),l=L(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");me(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),me(()=>Nt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(tc,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(tC,"Thought");function nc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(G,{name:t?"thinking":"comment",size:12})}),t?a(tC,{text:e.text.trim()}):
a(tn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(nc,"Said");function nC({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(G,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(Zl,"")},r))}):null]})}o(nC,"Answered");function Po({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Ri(e-t):""}),n]})}o(Po,
"TraceRow");function rC({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Es,{asset:n})},`${n.path}\
#${n.version}`))})}o(rC,"AssetStack");function Hi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Na(),[u,h]=Ti(c&&`fold:${c}`,null),m=u?.live===
t?u.shown:t&&!d,g=ly(m&&e.entries.length>0),b=L(null),x=L(!1);me(()=>{let B=b.current?.parentElement.nextElementSibling;!m&&x.current&&(x.current=!1,b.current.focus()),B&&(B.inert=!m)},[m]);let y=e.steps.
length,A=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(G,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),S=n&&r?gs(r-n):null,k=t?e.running?Ot(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(B=>B.type==="thought")?"Thought":"Activity",E=new Map;for(let B of e.assets){let C=E.get(B.version)??
[];C.push(B),E.set(B.version,C)}let M=Dl(e,i),K=g.drawn?e.entries.map((B,C)=>B.type==="step"?a(Po,{at:B.tool.startedAt,since:n,children:a(Bo,{assets:E.get(B.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:B.tool})},B.tool.id??`step${C}`):a(Po,{at:B.item.at,since:n,children:B.type==="asked"?a(nC,{item:B.item}):a(nc,{item:B.item,onOpenAsset:l,root:i,thought:B.type==="thought"})},`${B.type}${C}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":m?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":m,title:m?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!m}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),k?a("b",{children:k}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(xs,{since:n})}):S?a("span",{className:"cs-b-dur",children:S}):null,a(G,{name:m?"chevron-down":"chevron-right",size:12})]}),M.length&&!m?f("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(B=>l?.(M[0],B.currentTarget),"onClick"),type:"button",children:[a(rC,{assets:M}),a("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":m?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:K})})}):null]})}o(Hi,"Worked");function cy({user:e,notice:t=null,stored:n}){return e.notice?a(oy,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(wl,{item:r},Rr(r)))}):null,a("span",{children:e.text})]})}o(cy,"UserMessage");function oC({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:m,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:A,helpers:w=null,pickedHelper:S=null}){let k=w?.helpers??[],v=cb(zi(e,d),w?.stepIds??
[]),E=k.filter(oe=>oe.status==="working"&&(oe.waited||!t)),M=e.user,K=v.end,B=K?.at??null,C=t||e.items.length>0,O=M?.at??K?.startedAt??null,P=He(_l),_=t||!P&&v.entries.length>0,R=K?.status==="complete"&&
l?.state==="failed"?"error":K?.status??null,T=v.report,F=!t&&(l||T),z=t?null:Vx(v,d),j=l?.state==="failed"?null:z?.primary,V=v.frames,q=V.at(-1)??null,W=[...v.assets];for(let oe of[...V,...Li(v.replies,
d),...z?.changes.map(X=>X.image)??[]])oe&&!W.some(X=>X.path===oe.path&&X.version===oe.version)&&W.push(oe);let Y=L(null);Y.current=W;let $=Re((oe,X)=>{let re=Y.current,le=re.findIndex(ge=>ge.path===oe.
path&&ge.version===oe.version);le===-1?x([...re,oe],re.length,X):x(re,le,X)},[x]),ae=h&&!s,[ce,ne]=ay(),fe=!t&&l?.state!=="failed"&&!j&&q?a(ty,{frames:V,onOpen:$}):null,Z=j?l?[]:[j]:fe?V.map(oe=>oe.path):
[],Q=null,ie=null;i&&c&&(s?ie=F?a("span",{children:`Playable again when ${Se} finishes`}):null:ae?Q=a(Ds,{onSend:y,build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:T,stored:u},`player:${c.id}`):
Ln(c)?Q=a(Mo,{game:c,onPlay:m,state:"ready"}):Q=a(Mo,{game:c,state:"unplayable"}));let ue=ae||F||j?null:Q,xe=F||j?a(Zx,{art:z,primary:j,replay:fe,play:ae?null:Q,at:B,build:l,chatBusy:s,isLast:A,line:!!l&&
!i,onOpenAsset:$,onSend:y,parts:{...v,startedAt:O??null,endedAt:K?.at??null},playLabel:ie,report:T}):fe,Oe=v.outro.map((oe,X)=>a(tn,{item:oe,featuredPaths:Z,onOpenAsset:$,root:d},`o${X}`)),J=f("sectio\
n",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ce,children:[M?a(cy,{notice:w?.notice,stored:u,user:M}):null,...e.items.filter(oe=>oe.kind==="user"&&oe.followup).map((oe,X)=>a(cy,
{user:oe},oe.submission??`followup${X}`)),C?f("div",{className:"cs-b-her",children:[M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${dt(M.model).
name}${M.effort?` · ${Ks(M.effort)}`:""}`}):null,...v.intro.map((oe,X)=>a(tn,{item:oe,featuredPaths:Z,onOpenAsset:$,root:d},`i${X}`)),_?a(Hi,{endedAt:K?.at??null,folded:P,foldKey:u&&`${u}:${e.key}`,live:t,
onOpenAsset:$,parts:v,root:d,startedAt:O??n??(t?Date.now():null),status:R},"worked"):null,k.length?a(ry,{helpers:k,picked:S,stored:u},"helpers"):null,E.length?a(sy,{helpers:E,stored:u},"waiting"):null,
...Oe,xe,ae?Q:null,ue&&v.note?f("div",{className:"cs-b-bc",children:[ue,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):ue,...v.errors.map((oe,X)=>f("\
div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(G,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:oe.text}),A&&
!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(oe.text)&&a(U,{size:"sm",variant:"outline",onClick:o(()=>D.navigate(Ra(/api key/i.test(oe.text)?
"keys":"accounts",void 0,Xt())),"onClick"),children:"Reconnect provider"}),A&&!s&&oe.resend?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y(oe.resend.text,oe.resend.shown,oe.resend.attachments??
[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${X}`)),v.buildFailed&&!t&&!F?f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(G,{name:"\
error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(U,{onClick:o(()=>y("The build failed. Please \
fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Se} to fix it`})}):null]}):null,K?.status==="interrupted"&&A&&!s?f("div",{className:"cs-b-stopped",children:[a("span",{
children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(U,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):
null,A&&!s&&!t?a(ey,{stored:u,suggestions:T?.suggestions}):null]}):null]});return a(np.Provider,{value:!ne,children:J})}o(oC,"TurnView");var sC=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"\
sameItems"),dy=Ar(oC,(e,t)=>sC(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Gs=40,py=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function uy({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:h}){
let m=He(Bs),g=t?.items??[],b=pe(()=>ar(g),[g]),x=L(new Map),y=pe(()=>{let Z=new Map;for(let Q of Il(b)){let ie=JSON.stringify(Q),ue=x.current.get(Q.key),xe=ue&&ue.sig===ie?ue.build:Q;x.current.set(Q.
key,{sig:ie,build:xe}),Z.set(Q.index,xe)}return Z},[b]),A=L(new Map),w=pe(()=>{let Z=new Map;for(let[Q,ie]of Gl(b,t?.helpers)){let ue=JSON.stringify(ie),xe=A.current.get(Q);A.current.set(Q,xe&&xe.sig===
ue?xe:{sig:ue,bundle:ie}),Z.set(Q,A.current.get(Q).bundle)}return Z},[b,t?.helpers]),S=de(us),k=pe(()=>S?.stored===n?Ll(w,S):null,[w,S,n]),v=He(Yt),E=L(null),M=L(!0),[K,B]=N(!1),[C,O]=N(()=>ru(n,b,Gs)??
Gs),P=L(!1),_=!!t?.busy;me(()=>{let Z=ru(n,b,Gs);P.current=Z!==null,M.current=Z===null,O(Z??Gs),B(Z!==null)},[n]),me(()=>{Hx(g)||Yx(E.current)},[n,C]);let R=L(null);me(()=>{let Z=E.current;Z&&(P.current?
(P.current=!1,$x(n,Z),F()):R.current!=null?(Z.scrollTop=Z.scrollHeight-R.current,R.current=null):M.current?Z.scrollTop=Z.scrollHeight:B(!0))},[g,t?.queued,C]);let T=L(null),F=o(()=>{T.current=Wx(E.current)},
"noteReading");I(()=>{let Z=E.current,Q=Z?.firstElementChild;if(!Q||typeof ResizeObserver!="function")return;let ie=new ResizeObserver(()=>{let xe=T.current;R.current==null&&(M.current?Z.scrollTop=Z.scrollHeight:
xe?.node.isConnected&&(Z.scrollTop+=xe.node.getBoundingClientRect().top-Z.getBoundingClientRect().top-xe.offset,M.current=!!xe.closing&&py(Z),B(Oe=>Oe&&!M.current)))}),ue=o(xe=>{M.current=!1,T.current=
{...xe.detail,node:xe.target,offset:xe.target.getBoundingClientRect().top-Z.getBoundingClientRect().top}},"hold");return ie.observe(Q),Z.addEventListener(tc,ue),()=>{ie.disconnect(),Z.removeEventListener(
tc,ue)}},[n]);let z=o(()=>{let Z=E.current;Z&&(M.current=py(Z),T.current=qx(n,Z,M.current),M.current&&K&&B(!1))},"onScroll"),j=o(()=>{let Z=E.current;M.current=!0,B(!1),Z?.scrollTo?.({behavior:"smooth",
top:Z.scrollHeight})},"jump"),[V,q]=N(null);I(()=>{if(!u)return;let Z=b.findIndex(ie=>ie.key===u.key);if(Z===-1)return;if(Z<b.length-C){O(b.length-Z);return}let Q=E.current?.querySelector?.(`[data-tur\
n="${u.key}"]`);Q&&(h(null),M.current=!1,Q.scrollIntoView?.({block:"start"}),F(),q({node:Q}))},[u,C,b,h]),I(()=>{if(!V)return;let{node:Z}=V;Z.setAttribute("data-flash","true");let Q=setTimeout(()=>Z.removeAttribute(
"data-flash"),1600);return()=>{clearTimeout(Q),Z.removeAttribute("data-flash")}},[V]);let W=He(Wr),Y=Re((Z,Q,ie)=>W({assets:Z,index:Q,opener:ie}),[W]),$=pe(()=>{for(let Z=b.length-1;Z>=0;Z-=1)if(ob(b[Z]))
return Z;return-1},[b]),ae=Math.max(0,b.length-C),ce=b.length-1,ne=pe(()=>{let Z=[],Q=null;return b.forEach((ie,ue)=>{Z[ue]=Q,ie.user?.model&&(Q={model:ie.user.model,effort:ie.user.effort??""})}),Z},[
b]),fe=Fl(t);return a(ji.Provider,{value:fe,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:z,ref:E,children:f("div",{className:"cs-b-col",children:[ae>0?a("d\
iv",{className:"cs-b-earlier",children:a(U,{onClick:o(()=>{let Z=E.current;R.current=Z?Z.scrollHeight-Z.scrollTop:null,O(Q=>Q+Gs)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(ae,Gs)}\
 earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ae).map((Z,Q)=>{let ie=ae+Q;return a(dy,{build:y.get(ie)??null,chatBusy:_,ctx:e,game:ie===$?r:null,isLast:ie===ce,helpers:w.get(Z.key)??
null,pickedHelper:w.get(Z.key)?.helpers.includes(k)?k:null,latestBuild:ie===$,live:_&&ie===ce,turnStartedAt:_&&ie===ce?t?.turnStartedAt??null:null,previousModel:ne[ie]??null,onClosePlayer:l,onFrame:c,
onOpenAsset:Y,onPlay:i,onSend:d,playerOpen:ie===$&&s,root:v,stored:n,turn:Z},Z.key)}),...yp(t).map((Z,Q)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.
length?"Waiting · sent when you continue":`Queued · ${Se} reads this when it finishes`}),a("span",{children:Z.text})]},`q${Q}`)),t?.lost?.length&&!_?a(iC,{chat:t,stored:n},"lost"):null,$===-1&&(s||Ln(
r))&&b.length&&!_?a("div",{className:"cs-b-her",children:s?a(Ds,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(Mo,{game:r,onPlay:i,state:"ready"})}):null,m.tail]})}),
K?f("button",{className:"cs-b-jump",onClick:j,type:"button",children:[a(G,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(uy,"Transcript");function iC({chat:e,stored:t}){let n=yp(e).length,r=Za();
return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(G,{name:"debug-pause",size:14}),a("b",{children:`${Se} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${Se} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${Se} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(U,{disabled:!!(e.resuming||r),onClick:o(
()=>{hg(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(iC,"LostTurnCard");function fy({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=He(Hr),d=de(t),p=Re(k=>t.set(k?l:null),[t,l]),{openFor:u,since:h,capture:m}=de(e),g=de(h),b=de(os),x=b[l],y=x?.fromHistory?x:null;
I(()=>{m()},[m,y]),I(()=>{if(!l||s?.busy||s?.opening)return;let k=e.get(),v=x&&x.seq>(k.seen[l]?.seq??0),E=k.startedChat&&[x?.sessionId,x?.conversationId].some(K=>K===k.startedChat||Vt.get(K)===k.startedChat),
M=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;k.since===h&&v&&(E||M)&&e.set({...k,openFor:l,seen:b})},[e,l,b,x,y,h,g,s?.busy,s?.opening]);let A=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(A&&w&&l&&u===l&&Ln(r,d===l)),onBound:o(k=>Cx(c,l,k),"onBound"),onFrame:p,onPlay:Re(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:os.get()})),"onClosePlayer")}}o(fy,"useInlinePlayer");function my(e,t,n){let[r]=N(()=>t!==null?t:We(e,"buildSelected","new")||"new"),s=t??r;return I(()=>{if(t===null){n(s);return}ke(e,"buildSelected",t)},[e,n,s,t]),s}o(my,"useBuildSelection");function hy({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let m=de(Ge),g=de(_r),[b,x]=N({
bound:{},released:{}}),y=my(n,u,c),A=pe(()=>r.map(se=>{let be=se.session&&b.released[se.id]!==se.session.storedId?se.session:null,Ie=b.bound[se.id],Ce=be?.storedId,$e=(!Ce||Ce===Ie?.replaces?Ie?.stored:
null)??Ce??null;return{...se,session:be,title:se.displayTitle||se.title,buildSession:$e}}),[r,b.bound,b.released]),w=pe(()=>[...Array.isArray(d)?d:[],...i.filter(se=>!(d??[]).some(be=>be.storedId===se.
storedId))].filter(se=>!A.some(be=>be.buildSession===se.storedId)),[d,i,A]),S=y.startsWith("pending:")?y.slice(8):null,k=S?A.find(se=>se.buildSession===S):null;I(()=>{k&&c(k.id)},[k?.id]),I(()=>{w.some(
se=>m[se.storedId]?.busy===!1)&&l()},[w.map(se=>m[se.storedId]?.busy).join(",")]);let v=k??A.find(se=>se.id===y)??null,E=w.find(se=>se.storedId===S)??null,M=y!=="new"&&!v&&!E,K=s&&M&&!S&&h.includes(y),
B=s&&M&&(S?!m[S]?.busy:!K),C=M&&(!s||!S),O=o(se=>{e&&p.choose(se===y?null:()=>c(se))},"select");I(()=>{B&&O("new")},[B,y]),I(()=>(ll.set(v?.id??null),()=>ll.set(null)),[v?.id]);let P=!!(v?.session&&v.
session.thisProfile===!1),_=P?null:v?.buildSession??E?.storedId??null,R=_?m[_]:null,[T,F]=N({}),z=v&&_&&T[v.id]===_?_:null,j=!!(v&&!P&&(!_||z));I(()=>{F(se=>{let be=Object.entries(se).filter(([Ie,Ce])=>A.
some($e=>$e.id===Ie&&$e.buildSession===Ce));return be.length===Object.keys(se).length?se:Object.fromEntries(be)})},[A]);let[V,q,W]=Ip(n,y==="new"||j),Y=g.has(v?.id),$=!!(R?.opening||_&&!j&&!R?.runtime&&
!R?.failure&&!R?.missing&&!R?.deleted);I(()=>{_&&R?.runtime&&cg(_,R.runtime)},[_]),I(()=>{!_||R?.runtime||R?.opening||R?.failure||R?.deleted||(v?.session?.storedId===_&&v.session.exists===!1?Le(_,se=>se.
missing?se:{...se,missing:!0}):xl(_,v?.id))},[_,R?.runtime]),I(()=>{_&&R&&!R.busy&&(R.lastCompleteAt??0)>(R.seenAt??0)&&Le(_,se=>({...se,seenAt:Date.now()}))},[_,R?.lastCompleteAt,R?.busy]);let ae=fy(
p,v,R,!C&&!P),ce=o(()=>Dt()?(D.notify({kind:"warning",message:cn}),!0):!1,"refuseWhileUpdating"),ne=o(async({idea:se,name:be,plan:Ie})=>{if(ce())return!1;let Ce=null;try{Ce=await wp(be.trim()||"New ga\
me",V,W.data);let $e=await In({action:"start",stored:Ce,name:be.trim()||null,plan:Ie}),he=await Fd(Ce,$e?.pending?.createdAt);if(!await So(Ce,se.trim(),se.trim(),[],{mustLand:!0}))return In({action:"c\
ancel",stored:Ce}).catch(()=>{}),Dt()||D.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Be={storedId:Ce,name:be.trim()||null,createdAt:Date.
now()/1e3};return t(Fe=>[...Fe,Be]),p.accept(he,()=>c(`pending:${Ce}`)),l(),!0}catch($e){return D.notify({kind:"error",message:`Could not start the conversation: ${ve($e).message}`}),Ce&&In({action:"c\
ancel",stored:Ce}).catch(()=>{}),!1}},"startGame"),fe=o(async se=>{try{await In({action:"cancel",stored:se.storedId})}catch(be){D.notify({kind:"error",message:`Could not discard it: ${ve(be).message}`});
return}t(be=>be.filter(Ie=>Ie.storedId!==se.storedId)),O("new"),l()},"discard"),Z=j?null:_,Q=Z?R:null,ie=Q?.unsettled?null:Q?.items??null,ue=b.bound[v?.id],xe=ue&&ue.stored===_?ue.replaces??v.id:_??v?.
id??"",Oe=L(null);(!Q?.busy||Oe.current===null)&&(Oe.current=ie);let J=pe(()=>Il(ar(Oe.current??[])),[Oe.current]),oe=o(async(se,be=[],Ie=se,Ce)=>{if(ce())return!1;let $e=p.state.get().capture();if(!j)
return $e&&await $e,_?So(_,se,Ie,be,Ce):!1;let{id:he,title:Be}=v;if(_r.get().has(he))return!1;_r.set(new Set([..._r.get(),he]));try{let Fe=await wp(Be,V,W.data);return ce()?!1:(await Promise.all([In({
action:"bind",game:he,stored:Fe,...z?{replace:z}:{}}),$e]),ae.onBound(Fe),Ce?.onBound?.(_??he,Fe),x(An=>({...An,bound:{...An.bound,[he]:{stored:Fe,replaces:_}}})),l(),await So(Fe,se,Ie,be,Ce))}catch(Fe){
return D.notify({kind:"error",message:`Could not start the conversation: ${ve(Fe).message}`}),!1}finally{_r.set(new Set([..._r.get()].filter(Fe=>Fe!==he)))}},"send"),X=o(()=>{v&&_&&R?.missing&&!_r.get().
has(v.id)&&F(se=>({...se,[v.id]:_}))},"startOver"),re=o(async se=>{let be=se?.buildSession;if(be){try{await In({action:"unbind",game:se.id,stored:be})}catch(Ie){D.notify({kind:"error",message:`Could n\
ot stop editing ${se.title}: ${ve(Ie).message}`});return}tt("session.set_hidden",{session_id:be,hidden:!1}).catch(Ie=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ve(
Ie).message)),x(Ie=>{let Ce={...Ie.bound};return delete Ce[se.id],{...Ie,bound:Ce,released:{...Ie.released,[se.id]:be}}}),y===se.id&&O("new"),l()}},"stopEditing"),le=L({key:"",value:{}}),ge=pe(()=>{let se={};
for(let[Ie,Ce]of Object.entries(m))se[Ie]={busy:!!Ce?.busy,waiting:!!Ce?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:Ie!==_&&(Ce?.lastCompleteAt??0)>(Ce?.seenAt??
0)};let be=JSON.stringify(se);return be!==le.current.key&&(le.current={key:be,value:se}),le.current.value},[m,_]),qe=v?.title??E?.name??(C?"Build":"New game"),Me=pe(()=>Eg(A,w,ge,y),[A,w,ge,y]),ze=pe(
()=>A.filter(se=>!se.buildSession&&se.id!==y),[A,y]);return I(()=>{if(!e)return;let se=o(be=>{if(!(be.ctrlKey||be.metaKey)||be.altKey||be.shiftKey||!/^[1-9]$/.test(be.key))return;let Ie=Me[Number(be.key)-
1];Ie&&(be.preventDefault(),O(Ie.key))},"onKey");return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[Me,e]),{builds:J,composerKey:xe,discard:fe,draftOptions:W,draftPick:V,
elsewhere:P,entries:Me,fresh:j,game:v,inlinePlayer:ae,library:ze,opening:$,pendingItem:E,refuseWhileUpdating:ce,select:O,selected:y,send:oe,setDraftPick:q,shownChat:Q,shownStored:Z,startGame:ne,startingGame:Y,
startOver:X,stopEditing:re,stored:_,title:qe,unreadable:K,waitingForSelection:C}}o(hy,"useBuildConversation");function gy({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=Bb(s,`scene:${r}`),l=L(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return me(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let m of e.actors??[]){let g=i[m.sprite];if(!g)continue;let b=(Number(m.x)||0)*8-Bp(m.canvasWidth),x=((Number(m.y)||0)+
1)*8-m.canvasHeight;sr(u,Dr(g,m.palette?.colors),m.tiles,{flip:m.flip,height:m.canvasHeight,left:b*t,scale:t,top:x*t,width:m.canvasWidth}),n&&m.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,m.canvasWidth*t+6,m.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(gy,"SceneCanvas");function by({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(by,"CoverInGame");function xy({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}o(xy,"HintBar");function su({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=N(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(su,"NoteBar");var hn={width:160,height:144};function yy({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=L(null),{asset:d}=It(e.path,e.version),p=Co(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return me(()=>{let m=c.current,g=m?.getContext?.("2d");if(g&&(m.width=hn.width*l,m.height=hn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,m.width,m.height),p&&g.drawImage(p,0,0,hn.width,hn.height,
0,0,hn.width*l,hn.height*l),n&&i)){let b=Math.floor((hn.width-u)/2),x=Math.floor((hn.height-h)/2);sr(g,Dr(n,r),i,{flip:s?.flip,height:h,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(yy,"OnBackground");function aC({background:e,on:t,onPick:n}){let[r,s]=cr();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(qp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(aC,"BackgroundChoice");function wy({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(aC,{background:r,on:r===t,onPick:n},r.key))]})}o(wy,"BackgroundStrip");var lC=[["½×",.5],["1×",1],["2×",2]];function cC({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(cC,"Scrubber");function vy({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(G,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(G,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(G,{name:"debug-step-over",size:14})}),a(cC,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:lC.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(vy,"PlaybackBar");var dC={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function ky(e,t){let n=L(e);n.current=e,I(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=dC[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(ky,"usePopupKeys");var Ay=[1,2,3,4,6,8,12,16],Yi=o(e=>Ay.find(t=>t>e)??16,"zoomIn"),Qi=o(e=>[...Ay].reverse().find(t=>t<e)??1,"zoomOut");function Sy(e){let[t,n]=N({width:0,height:0});return me(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Nt(s,r)},[]),t}o(Sy,"useBoxSize");function Ey(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(Ey,"fitScale");function Cy({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Pg,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(Cy,"ImageStage");function pC({scale:e,setZoom:t}){return f("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(Qi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(Yi(e)),"onClick"),type:"button",children:"+"})]})}o(pC,"ZoomControl");function Ky({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=L(null);return I(
()=>{let u=l.current;if(!u||!d)return;let h=o(m=>{m.preventDefault(),i(m.deltaY<0?Yi(s):Qi(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(G,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(G,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(pC,{scale:s,setZoom:i}):null,c?f("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Se} is working on it`})]}):null]})}o(Ky,"StageViewport");function Ny(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(Ny,"isCurr\
ent");var jn="On a background";function rc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(rc,"Segment");function By({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=Cs(
i?.id,i?.sourceDigest),h=s?.lastAssetChange,[m,g]=N(()=>({last:h,paths:new Set}));h&&m.last!==h&&g({last:h,paths:new Set(m.paths).add(h.path)});let b=pe(()=>Sb(e,e[t],u,m.paths),[e,t,u,m.paths]),x=b.flatMap(
([,Ae])=>Ae),[y,A]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=x.find(Ae=>Ae.key===y.key)??x.find(Ae=>Ae.path===y.path)??null,S=y.path,{state:k,asset:v}=It(S,m.paths.
has(S)?null:y.version),E=Co(v?.dataUrl,v),M=s?.lastCompleteAt??0,K=$l(S,M),B=K?.kind??(v?.sprite?"sprite":v?.kind)??"image",C=B==="sprite"?K?.sprite??null:null,O=pe(()=>Ul(vl(C)),[C]),P=K?.scenes??[],
_=x.filter(Ae=>Ae.kind==="background"),R=B==="sprite"?["Alone",...C&&_.length?[jn]:[],...P.length?["In game"]:[]]:B==="cover"?["Image","In game"]:B==="background"?["Image",...P.length?["In game"]:[]]:
[],[T,F]=N(null),z=R.includes(T)?T:R[0]??"Image",[j,V]=N(null),[q,W]=N(null),[Y,$]=N(0),[ae,ce]=N(!0),[ne,fe]=N(1),[Z,Q]=N("fit"),[ie,ue]=N(null),[xe,Oe]=N(0),J=L(null),oe=L(null),X=L(null),re=Sy(X),le=O[j]??
O.find(Ae=>Ae.name===y.state)??O[Eb(O)]??null,ge=Wl(le),qe=ge.includes(q)?q:ge[0]??"",Me=Rs(le,qe),ze=Me?.frames??[],se=ze.length?Y%ze.length:0,be=(z==="Alone"||z===jn)&&ze.length>1,Ie=z==="Alone"&&ze.
length>1,Ce=K?.palette?.colors??null,$e=_.find(Ae=>Ae.key===ie)??_[0]??null,he=P[xe]??P[0]??null,Be=s?.assetChange?.path===S,Fe=!!c,$t=Ny(v,K)&&(Fe||!!(d&&Ap(s))),Qe=w?.name??v?.name??wt(S),mt=C?.name||
Qe,Ee=B==="sprite"?[mt,O.length>1?le?.name:""].filter(Boolean).join(" "):Qe;I(()=>{F(null),Q("fit"),$(0),V(null),Oe(0),ce(!0)},[S,y.version]),I(()=>$(0),[j,qe]),I(()=>{if(!be||!ae)return;let Ae=setInterval(
()=>$(on=>(on+1)%ze.length),Ss(C?.animSpeed)/ne);return()=>clearInterval(Ae)},[be,ae,ze.length,C?.animSpeed,ne]),me(()=>{let Ae=r??document.activeElement,on=J.current;return on?.focus({preventScroll:!0}),
()=>{let ri=document.activeElement;Ae?.isConnected&&(on?.contains(ri)||ri===document.body)&&Ae.focus({preventScroll:!0})}},[r]);let st=[E?.naturalWidth??0,E?.naturalHeight??0,48];z===jn?st=[hn.width,hn.
height,48]:z==="In game"&&he?st=[(Number(he.width)||20)*8,(Number(he.height)||18)*8,48]:Me&&(st=[C.canvasWidth,C.canvasHeight,140]);let Bt=Z==="fit"?Ey(re,...st):Z,Sn=z!=="In game"||B!=="cover",Ca=o(Ae=>{
F(Ae),Q("fit")},"showView"),ti=o(Ae=>A({key:Ae.key,path:Ae.path,version:Ae.version}),"pick"),ni=o(Ae=>ti(x[(x.indexOf(w)+Ae+x.length)%x.length]),"stepPiece"),po=o(Ae=>{ce(!1),$((se+Ae+ze.length)%ze.length)},
"stepFrame"),kr=x.length>1&&w;ky({background:R.includes(jn)?()=>Ca(z===jn?"Alone":jn):null,close:p,note:$t?()=>oe.current?.focus():null,piece:kr?ni:null,play:be?()=>ce(Ae=>!Ae):null,side:Ie?po:kr?ni:null,
zoom:Sn?Ae=>Q(Ae>0?Yi(Bt):Qi(Bt)):null},oe);let En;k==="loading"||!E&&k!=="none"?En=a("span",{className:"cs-b-th lg loading"}):E?z===jn?En=a(yy,{animation:Me,background:$e,colors:Ce,image:E,scale:Bt,sprite:C,
tiles:ze[se]}):z==="In game"&&B==="cover"?En=a(by,{game:i,image:E}):z==="In game"&&he?En=a(gy,{highlight:C?.id??null,refresh:M,scale:Bt,scene:he}):Me?En=a(Ms,{colors:Ce,flip:Me.flip,image:E,scale:Bt,sprite:C,
tiles:ze[se]}):En=a(Cy,{image:E,scale:Bt}):En=a("p",{className:"cs-small",children:"This picture could not be loaded."});let uo=null;z==="In game"&&B!=="cover"&&P.length>1?uo=a(rc,{labels:P.map(Ae=>Ae.
name),onPick:Oe,value:P.indexOf(he)}):z!=="In game"&&ge.length>1&&(uo=a(rc,{labels:ge,onPick:o(Ae=>W(ge[Ae]),"onPick"),value:ge.indexOf(qe)}));let Ne=z!=="In game"&&O.length>1?a(rc,{className:"cs-v-st\
ates",labels:O.map(Ae=>Ae.name||mt),onPick:V,value:O.indexOf(le)}):null,nt=o(Ae=>{let{[S]:on,...ri}=l;return c(Ae?{...ri,[S]:{name:Qe,text:Ae}}:ri),!1},"saveNote");return a("div",{className:"cs-b-dim",
onClick:p,children:f("div",{"aria-label":Ee,"aria-modal":"true",className:"cs-v",onClick:o(Ae=>Ae.stopPropagation(),"onClick"),ref:J,role:"dialog",tabIndex:-1,children:[f("div",{className:"cs-v-top",children:[
a("span",{className:"cs-v-crumb",children:B==="sprite"?`Sprites / ${mt}`:Cb(B)??kl[B]??"Image"}),a("h2",{className:"cs-v-name",title:S,children:Ee}),a("span",{className:"cs-grow"}),a("button",{"aria-l\
abel":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(G,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(Kb,{notes:l,onPick:ti,sections:b,selected:w,sprite:C&&O.length?
{colors:Ce,direction:qe,image:E,info:C,onState:V,stateIndex:O.indexOf(le),states:O}:null}),f("div",{className:"cs-v-main",children:[R.length>1||uo||Ne?f("div",{className:"cs-v-views",children:[R.length>
1?a(rc,{labels:R,onPick:o(Ae=>Ca(R[Ae]),"onPick"),value:R.indexOf(z)}):null,Ne,a("span",{className:"cs-grow"}),uo]}):null,a(Ky,{dark:z===jn,frameTag:Ie?`Frame ${se+1} / ${ze.length}`:null,onStep:kr?ni:
null,scale:Bt,setZoom:Q,stageRef:X,working:Be,zoomable:Sn,children:En}),z===jn?a(wy,{backgrounds:_,onPick:o(Ae=>ue(Ae.key),"onPick"),picked:$e}):null,Ie?a(vy,{frame:se,frames:ze.length,onFrame:o(Ae=>{
ce(!1),$(Ae)},"onFrame"),onPlaying:ce,onSpeed:fe,onStep:po,playing:ae,speed:ne}):null,Fe?a(su,{action:"Save note",disabled:!$t,initial:l[S]?.text??"",inputRef:oe,onSubmit:nt,placeholder:"Note on this \
piece"},S):a(su,{action:"Send",disabled:!$t,inputRef:oe,onSubmit:o(Ae=>!!Ae&&d(Ae,Ae,[{path:S,name:v?.name??wt(S)}]),"onSubmit"),placeholder:"Ask for a change"},S),a(xy,{hints:[kr?["↑ ↓","Pieces"]:
null,Ie?["← →","Frames"]:kr?["← →","Pieces"]:null,be?["Space","Play"]:null,Sn?["+ −","Zoom"]:null,R.includes(jn)?["B","Background"]:null,$t?["N",Fe?"Note":"Change"]:null,["Esc","Close"]].filter(
Boolean)})]})]})]})})}o(By,"AssetPopup");function Ry({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:h,playerVisit:m,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=de(us),[A,w]=gb(e),[S,k]=N(null),[v,E]=N(null),M=hy({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:s,pendingGames:i,playerVisit:m,
selection:r,unavailable:u}),{builds:K,composerKey:B,discard:C,draftOptions:O,draftPick:P,elsewhere:_,entries:R,fresh:T,game:F,inlinePlayer:{onClosePlayer:z,onFrame:j,onPlay:V,playerOpen:q},library:W,opening:Y,
pendingItem:$,refuseWhileUpdating:ae,select:ce,selected:ne,send:fe,setDraftPick:Z,shownChat:Q,shownStored:ie,startGame:ue,startingGame:xe,startOver:Oe,stopEditing:J,stored:oe,title:X,unreadable:re,waitingForSelection:le}=M,
[ge,qe]=N(null);I(()=>qe(null),[ie,F?.id]);let Me=o((Qe,mt,Ee,st)=>fe(Qe,Ee??[],mt??Qe,st),"sendFromTurn"),ze=a(Cg,{entries:R,library:W,onRequestSeen:o(()=>E(null),"onRequestSeen"),request:v,onDiscard:o(
Qe=>C(Qe),"onDiscard"),onOpenChat:_n,onSelect:ce,onStop:J,selected:ne,title:X}),se=ex({chat:Q,ctx:e,game:F,hardwareOn:g,onLibraryChanged:h,onPlay:V,pending:$,playing:q,send:o(Qe=>fe(Qe),"send")}),be=ne===
"new"?a("header",{className:"cs-b-head",children:ze}):f("header",{className:"cs-b-head",children:[ze,se?se.track:a(yg,{builds:K,chat:Q,game:F}),se?null:a("span",{className:"cs-grow"}),F&&!_?a(Kr,{name:"\
build.gameActions",props:{ctx:e,game:F,busy:!!(x||Q?.busy)}}):null,F&&!_?a(wg,{builds:K,busy:!!(Q?.busy||Q?.opening||Q?.missing||Q?.failure||xe||x),game:F,stored:ie,onRestore:o((Qe,mt,Ee)=>!ae()&&bg(F.
id,Qe,mt,Ee,(st,Bt)=>fe(st,[],Bt,{mustLand:!0}),h),"onRestore"),onShow:o(Qe=>k({key:Qe,stored:ie}),"onShow")},F.id):null,$&&!Q?.busy?a(U,{onClick:o(()=>{C($)},"onClick"),size:"sm",variant:"ghost",children:"\
Discard"}):null]}),Ie=Q?.runtime&&Q.busy?Q.items?.find(Qe=>(Qe.kind==="clarify"||Qe.kind==="approval")&&!Qe.answered):null,Ce=a("div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[
a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Se} what to make or change in ${X}.`}),Y?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):
null]})}),$e=p||(re?"Could not read the selected game.":null),he=$e?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:$e},"library-error"):null,Be;le?Be=$e?null:a("div",{className:"\
cs-b-empty",children:a(Xe,{quiet:!0,children:"Reading your games…"})}):_?Be=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversation is in the ${F.session.
profileName?`“${F.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):Q?.missing?Be=f("div",{className:"cs-b-empty",children:[a("p",{className:"\
cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),F?a(U,{disabled:xe,onClick:Oe,size:"sm",children:"Start a new conversation"}):null]}):Q?.failure?Be=
f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${Q.failure}`}),a(U,{onClick:o(()=>{Bi(ie)},"onClick"),size:"sm",variant:"outline",children:"\
Try again"})]}):(!Q?.items?.length||Q.unsettled)&&!Q?.busy?Be=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b-col",children:[Ce,(q||Ln(F))&&!Y?a("div",{className:"cs-b-her",children:q?a(
Ds,{ctx:e,game:F,onSend:Me,note:null,onClose:z,onFrame:j,stored:ie},`player:${F.id}`):a(Mo,{game:F,onPlay:V,state:"ready"})}):null]})}):Be=a(uy,{chat:Q,ctx:e,empty:Ce,game:F,onClosePlayer:z,onFrame:j,
onPlay:V,onSend:Me,focusTurn:S?.stored===ie?S:null,onFocusHandled:k,playerOpen:q,stored:ie},ie??"none");let Fe=!le&&a(Dg,{busy:!!Q?.busy,game:F,fresh:T,disabled:!!(!b||x||xe||_||Q?.opening||Q?.missing||
Q?.failure||!T&&!Q?.runtime),onSend:fe,onStop:o(()=>{vp(ie)},"onStop"),picker:_||Q?.missing?null:T?a(Op,{ctx:e,disabled:xe||x,onPick:Z,options:O,pick:P}):ie?a(Hg,{chat:Q,ctx:e,disabled:!Q?.runtime,stored:ie}):
null,placeholder:x?"hermretro is updating. You can send again in a moment.":xe?"Starting the conversation…":Q?.busy?`Reply to ${Se}…`:se?.placeholder??`Tell ${Se} what to change in ${X}…`,status:Q?
a(zx,{chat:{...Q,stored:ie},onStop:o(()=>{vp(ie)},"onStop")}):null,ask:Ie&&ie?a(Fx,{item:Ie,stored:ie},Ie.requestId??"prompt"):se?.ask??null,review:se?.review??null,stored:ie,draftKey:oe??F?.id??null},
`composer:${B}`),An=ne==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Sr,{id:"platformer"},"level"),be,he,a(Ya,{draftFocus:t,onStart:ue,updating:x,picker:a(Op,{ctx:e,onPick:Z,options:O,
pick:P,up:!1})},"new"),a(Ng,{entries:R,onAll:o(Qe=>E(mt=>({view:Qe,seq:(mt?.seq??0)+1})),"onAll"),onSelect:ce,others:W},"shelf")]}):f("div",{className:"cs-b-chat",children:[be,he,f("div",{className:"c\
s-b-body",children:[...se?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(Bs.Provider,{value:se.view,children:a(_l.Provider,{value:se.quiet,children:Be})},"bo\
dy"),Fe]},"main"),se.sheet]},"plan")]:[Be,Fe],ge?a(By,{...ge,chat:Q,game:F,notes:se?.notes,onClose:o(()=>qe(null),"onClose"),onNotes:se?.onNotes,onSend:ie?(...Qe)=>gg(ie,...Qe):null},"popup"):null]})]}),
$t=ne!=="new"&&Q&&y?.stored===ie?a(Ab,{chat:Q,onWidth:w,picked:y,stored:ie,width:A},`helper:${ie}:${y.key}`):null;return a(Yt.Provider,{value:Lx(F,Q?.items??[]),children:a(Wr.Provider,{value:qe,children:f(
"div",{className:"cs-b","data-helper":$t?"true":void 0,style:$t?bb(A):void 0,children:[An,$t]})})})}o(Ry,"BuildPage");async function uC(e){if(Dt())throw new Error(cn);let{data:t}=await Ut(_a,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(uC,"createStudioProf\
ile");var iu=null;function au(e){return iu??=uC(e).finally(()=>{iu=null}),iu}o(au,"createStudioProfileOnce");var sc=[H,"install"],Vi="installStartPending",My="start_admitted",fC=6e4,mC=new Set(["idle","running","done","failed","cancelled","interrupted"]),bn="The install status could not be confirmed.",hC="Th\
e game tools are being installed.";function Ls(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&mC.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Ls,"confirmedInstall");function gn(e){return e.storage.get(Vi,null)}o(gn,"pendingStart");function _y(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(_y,"validAdmission");function Vr(e,t){return _y(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(Vr,"sameAdmission");function lu(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(lu,"installBusy");async function Py(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ut(Vn,s,3e4);if(Ls(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=ve(s);n={error:i,unsupported:l}}let r=e.getQueryData(sc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||bn}}o(Py,"fetchInstall");function oc(e,t){return e&&t?.ok===!0&&Vr(e.admission,t.expired_admission)}o(oc,"expired");function cu({ctx:e,
enabled:t,polling:n}){let r=Ue(),s=L(!1),[i,l]=N(null),c=gn(e),d=Ke({queryKey:sc,queryFn:o(()=>Py(r,gn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let S=w?.state?w.state.data:w;return gn(e)||S?.ok===
!1||lu(S)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Ls(d.data),u=lu(d.data),h=c&&!oc(c,d.data),m=i===!0||!!h&&Vr(i,c.admission),g=d.isError?ve(d.error).message:d.data?.error,b=h&&(c.error||
bn)||!p&&(g||d.data&&bn)||null,x=!h&&!u&&p;return I(()=>{oc(c,d.data)&&Vr(c.admission,gn(e)?.admission)&&e.storage.set(Vi,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
gn(e)||Dt())return null;s.current=!0,l(!0);let w=null;try{let{data:S}=await Ut(Vn,{action:"prepare_start"},3e4);if(S?.ok!==!0||!_y(S.admission))return{ok:!1,error:S?.error||bn};if(gn(e)||Dt())return null;
if(e.storage.set(Vi,{admission:S.admission}),!Vr(S.admission,gn(e)?.admission))return{ok:!1,error:bn};w=S.admission}catch(S){return{ok:!1,error:ve(S).message||bn}}finally{s.current=!1,l(w)}try{let S;try{
S=(await Ut(Vn,{action:My,admission:w},fC)).data}catch(E){S={error:ve(E).message}}let k=Vr(w,S?.admission)&&Ls(S,!0),v=S?.ok===!1&&(Vr(w,S.admission)&&typeof S.code=="string"&&!!S.code&&S.code!=="UNAV\
AILABLE"||S.error===`Unknown action '${My}'.`);if(!Vr(w,gn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:sc}),!Vr(w,gn(e)?.admission))return null;r.setQueryData(sc,S)}if(k||v)e.storage.
set(Vi,null);else{let E=S?.error||bn;e.storage.set(Vi,{admission:w,error:E}),S={...S,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),S}finally{l(S=>S===w?null:S)}},"start"),starting:m,unavailable:b,
confirmIdle:o(async()=>{let w=gn(e),S=await Py(r,w),k=gn(e);return s.current||lu(S)?hC:w&&!oc(w,S)||k&&!oc(k,S)?k?.error||w?.error||bn:Ls(S)?null:S.error},"confirmIdle"),updateBlock:b||(p?null:bn)}}o(
cu,"useInstall");function gC(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(gC,"nodeState");var Ty=["firmware","devmode","devicecli","hardware"],bC=["profile","toolchain",...Ty],xC={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Fs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Ji(e){let[t,n]=N(()=>({...We(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return ke(e,"setup",l),l}),"update")]}o(Ji,"useSetupMemory");function yC(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(yC,
"toolchainState");function Xi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?gC(s.node).ok?yC(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return bC.map(c=>({id:c,title:xC[c],hardware:Ty.includes(c),manual:c in Fs,state:l[c],
complete:l[c]==="done"}))}o(Xi,"computeSteps");var zs={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var wC=66e4;function vC(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(vC,"needsClaude");function kC(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(kC,"signInError");function du({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=N([]),l=L(null);me(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await yt(pi,{},wC);if(u?.claude_login?.signed_in!==!0)throw new Error(kC(u));let h=l.current;if(h?.scope!==p)return;D.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(u){l.current?.scope===p&&D.notify({kind:"error",message:Je(u,"sign in to Claude")})}finally{i(u=>u.filter(h=>h!==p))}},"signIn")}}o(du,"useClaudeSignIn");
function AC(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${zs[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${zs[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>D.navigate(Zo),"onClick"),children:"Repair"}}}o(AC,"ban\
nerParts");function pu({step:e,profile:t,signIn:n}){let{text:r,button:s}=AC(e,vC(e,t),n);return f("div",{className:"cs-repair",role:"status",children:[a(G,{name:"warning",size:14}),a("span",{children:r}),
a(U,{...s,size:"sm",variant:"outline"})]})}o(pu,"RepairBanner");var Iy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
y6sFLPF9IbsRJb8RIb8UeLlIwO6ei","pcAUIDwZcuVugX4HDiEaJ0Q2T3kA//9/f3//AP8AAAA0VJUvTIkrMlItRXdGOFlCZrU6XKNFVnM+UHcqKlH+2ZQdKFA+YatJ","aJZoSWJWQV2hg5dmW4cpOmUeMFdHbcIOGDF0U2r956NKcckSHkqUhY7ZmYtTY3lsd4hSR\
2krZHWReZDjp45PWoeomo3yx5Jr","pKP+4ZdvZ4vqtpBqaXcLFi0MFy+NZ3ILFSxmRV2zpJEMFy4XITv+86hNEj1kAAAAYHRSTlMe/+ce/17//5z////y///T//0d","5KRc/xck/wz//1jOnZMF/7MD/0VhhAECAQD+/v7///7+///+//7+/v/////+//77///+///\
///////////////////9wsf9P","//+Q+/+RVpqaAAAkVUlEQVR42u2dC0MaydL3HVxR1OBqErPJZvfsOe/zvFenZ2AG5KYoJCFACLhhiUSj3/9bvNX37pmeK+S2","a+8G0SDhN/+q6qrunu6Nk39Y23gAfgB+AH4AfgB+AH4AfgB+AP5egP/fb0//WcC/vH79++/7v\
x1tHv3yjwD+5V+vSbusXj75","7enTfwDwa639/uTJ06PNzc1/CvAlFbu6//Tp1ubfHvgSt9dV8gUsfP8JqP33A/5Nist5+f9E62r16eZ3beIZgTd/V8yZMler","mJOwkq/42ZOtra2/B/B/qQb9mkh7yVm1dlnd39nZ+g7Fzgh8FBT4NZc4onkeiL354wL/i6nLQtY\
ldtvLGF7aDnZA7R8V+JIC","C4OOAG7iP6R5XpNKfXCATfzZjwZc5cgsQEfpS4gZs2yevQMm/uKHAcadUpWqy7vfy0uDC3N9PY7sgdDQsNwAfXBwsPOt4ll2","4Mvqa8kb58DNJgaX4jYJMEP3bNs++BbxLDOwyK2YNV9G0zKBVUzxlTDD/ySevXjx4vsEPvrXa27HT\
N4ofZvMonnY8oLNtgmx","TaSG9tW67I2siTROJ6uvuQPH9kbSmo3EsrFvQO2tZ98ZMO2QqkzkuIyDalwltCZkCauxH2DqzS9o4nkUFt3RJY/ITE/CRn/E","ablhG0zajmnoi8WzTMBPeHym7kueeE3Nhllo4oGZPQZphcZx1Die7fz72YtvCHzALfk1rQ+qAWAKLcG\
iHNj2ZLSKafQVa87P","MgH/7lWV/og8NBmWatlBC6bfN3X/TQEsuRFWe/OrA//ye9UmBa/SHYFUIl2WYbkqoOlHDqub5MQmEz+gBefXA376+tLzqP+K","Lon6o+7HTenEekBOG7Li22rxLBMw+K5NvFcFxiChIqEZ0+2uwKrFs80Xm18Y+LfXgliMaxCCZjXgsibkN\
XCG2k52tTMAH/2O","02hi1HJAgwI3DamUsdlfhnrziwD/QuYbSNwKAtOuVo9OXwFVukj6rDQLMMuuVKO2GTA1ZY/9815EgDYnVWtTenPNwE9ZUgkx","SiAbgHOIidBaqPeP1gr8X7/zBNoWvVCT/EMsQDWreYHXJHYrDfFGlpjFcqym7QVcmAEzE+aWzBiQ/ZVaq3X\
4bJ0mffma14O2","bQT2EP2O97XSb9dks4nA3cfP1gf82+vwEKXuwhSTADfDiQZhRl8W2LlIJN7IMiR9ySqk15casLBomlUSaonmydD0haVutdyG","8/jFuoB3qqEhjqYGzHy3KSIXYsBIjUkuQ/4C6GDSjYvu4401AT/xQiM6WlfLvms2hZUHU2fEQKnSvK3VpBsN1\
7leD/DTS8+u","pgb2TLWCAEbYvJFLnrprhIZ36wLwv9cEXBW9UdXswrYI0k1J6XmiZ6KPLtMVUMXHpKKvizp2rCA18NYlSyojgHkqWQ3FLMTM","mPbJHpeUAFNKKrO7RrF3IuuJjdTLlSA+e/oAVjOYLHs8ZmGFkSlmEWsmpDa1bAXelq69BuSDo9WAj2hS6YVcODQ\
+R3/Y5HGa","+znrhxG2afgjeikkfi4T60zUXjNTZr2RvlTCQ3a2AVgzbOWDsCRTKRAoNeKwAWDGiERsw66NUgA3IzLrF6sAb9I+SYvUXtpq","FX/hwIj3wW4Q2OXEIbFj3z4CGLVaxqwrLfC/eAHsydkGL2P0JNRIdsVSRwrsuiobEm7PXmMU14scJIvIrNMC79OkU\
jdqL2vt","p/gnC9JI5tk2i2dSXRnv2F8EuGHwMDpjw4mmgTgLMOuKZDXsGetZFFvps7SDxzBp4rZOhDSX5mmKbuKJwE6YOCXw0b7S+QaT","acVokd5ianwRs9Rs05a/JIHF14Dc0KKBkd2yGxcXbiiz3kidZ/FxLD3DbLI6H4nPa2gRLs1hXAU7NOyjfeUXgxPHKNx\
q1QC4","63xeAVidHFWWr5Ci0LajaCO4keq6BDsQs5Bq9IHiEqUBdrHCeYG3LqsmYjYdTGaT0kFHqi3qijAwD+ooDOzFuDAo7LhOYSMP","8NGBZwam/3l8MpjkGmZQ13VdNwobBeE97SIgmqCGgL1Y4O4qwEpS6WmrsTy5+sxT1ySx0o9AuloT8TZuyNYLxipkAoYKL\
Rp4","ChbtuI1PuUz6l2rTNiziUKZIPQ1YhjI3onHsuA7MDrg50vqDeOBWa3px0eh2e/mAcTFsR6/SoUtXgvNLNqeOZHajqXWBRccl","XQDRwYaoqECAL/ICH+G0I1T+N3m1JBZz6MuweA0RSy0dO25OwgDMBkijgUmvlBP43/skydCjlqeO5LCpltBCHS8wAhPPHG3\
h","ro2UwRJcTcN/zdg8q0uAr/MlHqEUS9aGsgjWpviVRTqevTq1kmaxAjMeeEqDdLfxOVdq+VStlMJJpYIsrJhNuESPtsWGsoSa","kEJ7TRtFxywAbnTdu3zAT6qhpJIVufCerB/xTKWqlzBnaIpjyQbOOyUv2vWn2IUx8MdVgIlR076IAnff4AZXsuu6eYcYI8WO",
"z81obqKUk4bEEj5XIVd5+H+eKLVhUyjsoV7jDWsNQo1WGFDO5Nfh8tmcSTfyAT9VIpUnXdjrvgm0RuMxaI3Sz/rmCuJipNN1","44Gd1YFFpCaj7Y/fGFoDU3PPzmPibmKPLZPzqPSUZ9KrA7NemI5IN95ENmzibqDgW4OFi/SMPouMarT6N2TSqYA3n4RXQ5P3","1\
RDro4aJehWx3YQWN61m0zxrIxewYfU3iVk6ncOfUNQGfsRP6g4O4uvVGsW4rwR21wTcpFl0s6tIiTkpn7lh6rVpjZKuH+LD","HfmAj8ICkzTqMeaLZpSwdYXaXQd10lsgPFOMFb7OBfwkeH8Oc+F6I1V748+1q1KnFp47UUnxohYBdrrhPCs7MF0LTd43Wt16","Vzf\
n9Vp4mqUAeC1A1+2tCtzkyCRmOX6Uxr6VRv16fQULT1Y4NzAfg28KYFr5d7tWNEsjdVvJwmNjFgB/ygO8FfDfKgd+08jR","6kTaOnmQzVmv1gzYuLwlK7BwYc9djTHcIvprlBMY8qxcwJvBIN1kxb8VLTHHS2Q0Uq8azWQmnQ9YHaOkvAQY1UOMGdEya50e","uEYz6\
Y1cwE1tsqHJXNhz33TnlNH8ycd+PO/4P04OC091Efg8Wi8ncJOv3SHqcuBufWyRD+aOjJ/XtxIU7ua38ARsCuzmA/6/","T7T7Kasi7XCyu6fhZ6NWmt/sdsPFL0qMWfmAX+yzSRXl7naaWGbmtcYGw3aTrhC7TA7XOtGoccwiLuxc5zLpA977asAeqq9F","4ajXOY6\
D//BHh7I7TlcdVogcwGtdYOC7T3mWLR1xcatsEpjHrIxY3ai/5XiCsa5y6k3R2o0ERmwezZhnJQPvsPyKzfQ3RWJp","gHpDDNeJsWfH8rmlMtAcjVw/FJdYRsyjZQJWtiGxdWBHEA66Jg25LuR/vxJST7xFJmg3DrhLM+mNPMBPquLu4KYapKWsc4tn","HCMnGG2UT\
8jpAh/8Mb4Ij31r4VfgeWrqupOwMN6wnCUV8CaXlYcsNkmqxCyqESdN8MKAtm9ms8XitFws37/6UC4+L3Xo26X4","1W4kL5lHaziGaaU0wFt8wpvty8Filu0yZ9XCTWof5KY8vn316v4e/ryi7f6++DgKty5+lQauBODuKsBioEPctAJB2v+PNNNs","7ueMHWwRfr1\
UxpQfTk/hf2gf4JvT2WI8n8oeqR52DtwqFTemG7adi7zAz7aq6rIGviKLJJZTwQsROAvwSxyxHR8r+oqiyobF","9nmMk3jsoQKNPaD46h+ACxs5gDeFA4u7+mViKRSbJlh0UJ8uaPacmPFpqMEPreelMeVkjBWnXgm2uDyLVP+GWZZUwFW+hUFT","TSxRqF+J4/X1G\
I2ttHN7/yokL2v39/e7j1U4p79wArzd5Oo/J3AzCMxjVoYQNX9ZdxQrrdSdRdko7yn35dNiXUF0RoN6WmAk","Fmh9zgO8FdrMgKcdSQasJhP0scKstFLvz6Ll5Xa9qKjEQYErblSNiOgsi9PtbeQB3lE7JSlwCJj2THUVV3BWKvrHdSrF+xh9","GXG5oxEbgCNjlk3\
m/nMCB/ar8EQx7IicONQJVypaxAm2egd4PnyIBcZWfdsx/z65ACge2DyPlgy8eVCV264olYMdDLzxiNrP","nUo/3p5Fn7yrCOvwt2FXFCVk0jmBt7SNSETaYSPWMUZaXIB37stX1LEDnyY2bPQdfhnlxWTv8zJ6pT2dVnKdjyd5geX2lASY","rIirpG9Y/vFYAS6+S\
gMMKQiN1EarGSfMsjjGWZYUwFVts5kmvxGrm4E3YNJ1p5zCoqlRz+pR7+rmmlZKBD7CQdqThT9PLO0M","AteteV1xZKfzPJW+xKhPF1HvGhuz6HBHLmCxb2FTLA5OBHbqmg06L7nIY+yMJKVMCwxGnREYJWXS8cCbYj87uT0WWSEVa8Jj","ZslqOozTKwunS2k9mNr\
0/W3Ev5KQScOi0uuTfMByBz+2hDQyZjk8QFlKCFfFHuMrUT9N58FM4pmZd5wE7OYDPhBbgeEbgqVF","dwVfqL9IauNX6YEhUC/qkTELmW/+iptHSwHMVruzxd8i7YjNMqJbf1xZpLZoIvFz+CVrbACOvx/NuCItJbAnt2rEGqOMQVpr","Vr/+PBvwfb8ynozjYhbKM\
I+WBLwpwhWhbaaJWQmdcv32Pj0wTi+VX+6Qhw58GSPlbtsM82hJwDtNsd8bv6WBrFMOXvGxwehC","L4GH5dvdZTGLwh9elTms1saR93Ci2Hm0VMD6rRvkjUPAk2TgOX5Y7hbfvn3//q+rtMD3xY7Kyp+PkR3pwrAdD3bhjye5FfZC","wC9zm3S9Mj69+uv927fFv66\
u+GBlbAFxqwBjSxIKG1eCIDKPFjmtlAC8KbYwFDth2/YqMavS7lT693ikEqCBOlFq0hFLfbEl","kWeubdgMgdz4sRLwlicsuqkKPI3iGczNP++wh07xbfHt1Wn5FKp/EBeoi4Q6UmsA3lUUFq6MbMOaALIIkwXpnMBN1YObAng+","Mef0Ly0dWPmEzP/GbfDiIjBSa\
TGloI7sloIRi7iw7sPihgA38vasFMCbW8GQxRLLyVkgSLH+ojLphz6b/JDn4w553eyeejFl","pCM91K3ZT/RxnkplHnpXkwtTYJFnfc6xF8+mpwOLWzImZ2fHBJJJKCSoGNQQH3I0Bgde9itlOmCp2PMHwn1FqOl1+CBiFnRL","fd8EbEcDR8+jJQGHNyMlLnx2dqZ\
ddClB2xp3Ylplwqz3FRAG7Tms9SmpljoGkzYN0boSuLsCsLobNrPoFgBP2sqn6AvK8QI/","HUdRV0bzTn8JSO/fDm6pkB8YI1OW/IRq/f49hLf75wouedv2uHOjujAKANNi+O5TDuCd0KkM9CbHOQCfHY8r4eDZ6ZBquFA3","G3aFVsowwnP1aNkXCQjXWir7gVyGv\
0D8v86WfQh343a7jf/QdmNKKulNPXxRaeEkL7A8k4JumERd+Gxw1g/zdMb1Qq9QKI0O","jcBQD3d2d5ftfhmYHj3qX10JZTk0VZZpDR58tdyFl5wpsO0KoAdWpiHVhWOnlRKAm+oRFJ7YGQsDB4yaaNvr1UvOYs+yrLJR","4srcunlL8o2f905/frT7nNvze9pNMQO\
/YinJFR7hgVylD9dIaYv2zdiYdqwMvHnQDO2Sha/rdECABwGcQs9/XijvlfxZp3DX","q4doX46xYeJcugjAVz8/ejTmyp71j5VeSQlmV29BTnAYidvpWxg4HLMQA57STPo6B/CW4VAGGqQJ8UC36Uqv55cO9/Y6hUK9","V+j1QJo2DjEQY+ChAjIt+uObMTzv7z463\
fsZFF4y6/350XL3lEcqnnZ9+FA+/esMX55d1aDb8AZYYWUbKiQFdkX1v7EisK3s","9TanwJB80KBZ4cCF3qLs3/WcvfJh7+6ud8eEgSg+mcxA0t1+u7MEgD4FfvToLW6PTstAPPjAIhXvnMnqAHiH3V3Ng0lTlx/q","QTrmfrQUwE3hvJ4aHkZn1KTPJtBRVCZWhXy\
eSt3vWYMCaNvz96y70p5VcNjnO4bXPsJeu2xXdt+/f1989OoVAPdvTzEek3t2","daV0xYT6tEj74CDvWG7mEXBhN2keLQ54c4eft6Egy5iFkZcdbmSVdmGxV9jrlDoAXBhYTu92r9TrkL+dDACYhKlH/XEfV8Tv","IUaDC7/FjKc/lwn9cZEYOE+7wJ5xCD9bLtvBd\
jM23U2s9kpuXCYdDewpO4ErvPaZaBP8z9/gD2H1eyWr1+mVS8BLZC5ZVo/Y","cxtfmhmVsY+/H4MXP4fnUERgHX9+VYa/Wp69ZY0kYtieTxek0uh3QsBaqYT0bpjMo919PMkJLPYwlG/e4rhTKJo6BPemPen3","CtbgrlR0Slap5AA0/F/HF2NJem3mtbsQyUb9zvj\
luN/epQnWW6r9I557COgizdXb4Ta2Dfs2IWrRCdNKscC2F9gMnMcs0kY+","/APj8Rigbvr98bjXOxwMyoVeea+8t1e+Beie029je8amQL12uZRydXbL5VdlSDV+JpeizxIQiNVFRl3cXe62TW1f2woRaS68","AvCBtg24AEY4Zg0GU9+t4TYet8+hzQG4tz0EW97j0\
IXeeH7Ors7gbRm7bX9y3GlTZLhMlcouXoP3Aeu7u6CMEKnwGN8VGfl6","X3z/dmkAVrbKQ3zskgPTTDqm+k8G5jLznUjBRAcTkLdG2/ScAHd7tDkQne+gN15YEK3xX9A+e4Cj1HIJCemN8sn7t3gpT3H3","eX9W1uz5VbEN0e0MoCOAlU23smbSscCefkgQSTsAeC5\
wazWXEM/rBQpcAnu29vZKt4OeQy4Fi+mDfn95jI1bJV70b/qn9+UF","WcJElMX2TIIZ2DM4RB8/tA29Uqhf0hPLPNstb/GNR3SLJjHLl7w11yfEd9hpcbsDa94rl/cW9TnVngFPjin6sRJuB5Ob9nOr","zJaWwmq0MhTKbCS3CBl1cXmTKmatBXgneCSSZ7OYNVF5g\
Rhr7PfKC6pxHXit0l4JhnTOVWLR+jrES5xrzoqn97PlrNxvLwkj","6a2LxfdFg8C4G9ZLB4RkYpmcSccDB7bZwHmWas/cqknMoq0ABr03K/XOeZtPNN5BiGEEEewlRHqI9/+RV+OmDZMURWsyoVZ9","Ix+QYb9aCjxlmfTdSV5gQ6809YO8tZo/xcCOc0dsGoBLBed\
cEg804EkQuG98ir8bSJOY4+8n4ZilZtIoeR4tGnhL2UdF3T3Y","dsO8JHKNiQkTRz4sOc78fCqYjwM2HbRR49P2zfKMVCkDHOj6Fg5hFrkk+gZLSAvSdsI8WgywYZskuoV/zdR8fwqePO3We3Wa","Wlp7Vn3KgCdnmsZnjEsFnffbwevQl65wjP+238cZDjRa/dNN5\
g29krMGYC8RGEIXQPsgb5llWf9tTaO8eEJNk3rzDXmc9xcj","rGEff4cf+0v1l3bbfdF87sJIORSFj1jS+9E+Zgfe3Ik6OKYW3Vy30et1Srd7s97YKbyUXjxRYbHaRC1rOYGQtHsGcblPgdqj","BX5yfq7jYmIJzBNLzapFYklW0X7KHrQ2Dbsi8d1UXTdCZUi/cJg\
u3N3V5/NzpQmLnszBDObzCXAfH3NDx4FYNPoL/UmwL5PN","tEcaUoCTEsu0wKxU+snabvm4bnB9P6Sww/PL8bnWWJweTKZujXw0H2MOJiJ+HzOJ+/w3pgEvWJqBEQpU/0707VnxwEdmYLT/","E27W9qjlh7T273hf7Li+TnxMoy3v0Vx/PoLLMD+f0BFfLrJ6jSZRE\
iub84rdrLV5tIRzPMzAkS68bQHwr78S6n0KXfOZQcvk","w61NdWI86AH2LL2dX5E5I5v0zwPXSI/sEyVmaeNZSBmxTJ5WSg/MEkv8jrUSpv6VSr1NpaYU3d4drv3rTo9l2LJRe1ZTcJXs","eDI/D7YIo/ZNpRJSp5Uan9eoMF5MCPsbOIf+9vZPrGEDJ8y+XyiV756\
XZlYPZNe9GFccvp6dyW4rTBsmPpNBOiJm4Uw6aR4t","CnjzIJBI82KYr38n2zoclqiBY+ptbNpu4Xm5sLc3wvSuJvF8Mgll4P55fNMVPpvs9nehqS4cDNKs+t/IDrxlsmgUuFmJYB/6","mBqYQeSpAwO1nb29OdZS55mODRk4Tc/OyYOBfjII5CuYt2/aiFypDeHso\
cLJisBKnuWGb9kB+3YOh6C06zv+oeXDCAANxhqx","75qzM0xNkjR3GgLWiw4gFsCqvkgHdtz6ysCMOQKYQm9jo4YEGo9Hl7mzKgK7MfkZhw8BnwUbaOyHRjsQCix2yAHMXFg9dkR3","4XCzfv1pWLirk6qhy/opLtrUj+FVw1h81AKNj5fTqNrQFfejfcwBHLUbbDT\
w4U+/bt/1DofQC3d5GubH2bO5yNRCtkw+BuwP","DIbHJJYpppWyANuhmKVZNQ7Y1k8wx1LY5hkJYJ9PQd9a2jYG4u0/t7dH83nAqCeMfcI31lY3Ts8wrZQR2I2/qdInvdQ2TcO2","CTTQptUXS3yOgUnD1MymceoJnXgLag4OjCIVzgd8kA9Y9s2/soxkf1iLrK0iv\
PhP2ba3rcEA4875XoeTCdJONtGB6TaHhfUA","J7iw1k0dAjVPw36C5DOmogwlI/M/g217xG3Ed1tTvVeiYvMgTbY5TI5ZScCevJwp7xemadhQpmG4zkjpxa3t7e0AcU0Z9Uf6","WQhInQpPM61kBt4y7IecELPM2Ic1loZBS6kxRPb5/r7KvK3+ogSW4ztoZeCdfC5\
stm+IZf+9TZLtWhp/xl3Tu9r29rsDrrQR","mJ37Y8qkvymw0BrnJT5pSdTudPqu9ud27d272rvDfaDeV19uB4/QQ4G5/8b1SWbgX3YixrOc/K0GXbQvWi2Oedp69+7Pg3e0","kVzbYNGhicOU00pG4C17hSAdZdnb266vtyipz4dgzu84sPYiH8m0Q45K65n0dwDcW\
DwXlGT0uubGQfvv3m3/KYDH2l+hwGk8","CIUWaH1aB7C3kgu7i8EAOOH/4WwwAle2BiNCSy+BWwtYOI5ZNSNwTemFhdZZM+kQ8AtzzEJZgUFG9xAecbFbW8wGC0AtDazZ","bFAa3JYAFX4Agg/9Wk3V2gXWP+OAlVOXUGBaqZE4y2IC3rRjxrPSN91hh6PBbIbzTHi\
6YBZ9i9lLs9vZQjXwMQEWJq1ZdE3G","aCTXd8iJQ2eNwChd3gFuJIGHQxmhwG9vrSH3YvKj4S20gb8YLdRLA8CH24cm3pqvHOork2mxQCt6m8PswPQf6ibvRuO7wp6x","rKN9hrEY1mqLgT+YWSOCTx4WAyKuKy4K+fLu3UFEzFJ6JWV6SWTSaWNWEHjHeNgRsR83y\
Y3dFrHMQ7c1ag1V3cBwIV651m1x","Bk47mix8dzAoaVZvzQYMePvPWhKwmg6JaaVG8rRSBmAlkYvsfw4Vpx3uj0b+SFKDnBZxZQuAZ9BuIX7NLM3NObB04bHWb/HI","jIIL4dcPbLtIn3CPiMtanNr3B9w9h4PSUNgy6aFGgyG+CkoiQk0axD3kLvyO+78Ss5DSBct\
zTuI2DE8A3jywI24KCi5gdWN4","W1jg0bAmGAdg1MMh8NdKWHa35tf8YCtZHF0D5tSuG8o7lFW06ebRDMBbkWeWaRsfk6QdU3d5tqwCEFxovj8YLWDqBdx1WLyF","4QvQCtuzNQjRDoe4T5aAPJNWmh0GDtyelTitlAWYn16PQmeLgldfUPfdbykErf3BwB9Zs1sIW\
LNSbQFGDEkX1nc4sgRbjZnz","4JamYfR94A+EeBb4htRmfNuwAu/LAvOZOnVGWqR4FFIBJh0x9L/DgcX6IezLoO+iJrPpRWkxo6TDEpg9U35E3mefdmvQu41a","2GTsqCWHYh4tB3CEC5sOTVaPCWbf1ES6MWyJPhi8VjFVfCUUUx3Nbkn+ASmoW6Niwm+CMwxHLew\
UXOR9+BrolZC6Io3GrLuN","7MCZzoEyUbewXZNeqSVtVs0sfDWzqtWGYOuzUc1nsYw6wz55hLAHNsP79FrCotKLFPNoKwDLmWiT1C0iFEkgS0ORWJRwuYBT","ymFNK4wJJY5lo0DHRq8ZQfdFJq0d2hKYR3uWGXjLtvOcaqdJTS8B7JdK+hroj0T9cAvxeYE9eaTlY\
UOL5SbWMBC5W8oLbT3v","QNoCLZJY1q+zAx/Ydu6j/LQz3Ng3YMbDhVASzNe6LeFeeTab1KSVl9hIjquGvGAzLTkMzKNtnHwlYM2+kSY8fu6H3BjkxJeh","Bl6KMy8IWTAqsJD+jgNWi2RrMicPBWm9+m+kq/7XCCxTPYVaZEfhxIoAMysfzmBsAArkkdqPs2jPgp8\
fGbMyTCuFgLcyHJaR","RWpXdls6MfHt24W/wOY8HIG5g6ZDHZq9VHb5SNx1qGbSuYB31nb+j0atungAekTDUk084JjcEsAk3xruBxLL0HCHQ4+D/4bA","AWg+EqVmKLxSxkM9fnSDCzDUM2lkuj3rwkkz6RAEFgN43heg5sy6feMBPVoJG7yc1B9azNJK4ezzaEHgr\
fXqq6TcAhqJrpoa","uMtZoT4etlrB7kh+L37dVjxZLCr9JsDIlG9rbiyPSA9JPYR4PYN51dEwwrSDtWF4Hq2w8S0V5r4bPFXWAE2lHs6gXhpo9oyd","lwW1UCaNUGBaqdu4PvmWwMgNHJ+rJZ/KwfAiQ2lR+x4G7HkYrv717XeyzKMFgTcP1k4sh7UjoNXMlBxZoNq\
xHP0M9Ep6Jp0f","eOsLAAd6JXXwwA10W+G+GvfE0oUDt9EG5tE+Zgc+OXrSWi+xEFb9GlrqrL1Gz8CHbBAAofDKcDWxdNLmWYFceo3ESD8OGqGo","M9C1AI5QMC0b4uGOmvEc8Sy3Z0WOS/9vfDyT3Vonsd5JhddKekGpNfuHCqulDJ4hZaoly+1Z0fPDf3QxMqZeS\
9fEXBTFH3If","NHBbScuQHCJF4Xk0m52elXR7VjTwsz8cGPF07dWhVYmDnVNUxaWGMnahVGs37VVChztSTTqYV/EAMaRqMJ3uriq1iEZ2Gn2N","CTjSBxOQkkjnmFaKWIn37A+YT7iA1UYw2+vaK0htiFvp62otQUH61LBe/V+sCnyy8b8acA4bX0Uo7Lu1ArFt2qo\
gw7gRPhMO","2dqOtMrtWRky6Yi7Szc+FcjRc4CNpcaH701zQHvdWHlTlSOBYX9b3F2qrFeCo3c+n6wEDD/+/PlzAZYOYmYCDRbu1mzGjHIY","9QqjRlpsVkaOsk4rJe1Nu/Hp0/VjegK0w6jheSuL1O5K+uqbSCFbBHxlWinl/Whpz2qBv/38+RqkpuZN7FuEshS6K\
F1TtJRa","sqnOhcp10fqL1Hk0Oq2UOpNOdWj6ycbHj9eACszMqeG5S6WeJkitzkDFGLDxHFalVPDUCQcUqP7xirSTtQLjl0H7H4Veo6tI","3XWSQxnSTpVNPF82+lBSFLgOWjHspA/SJ+lfiRuWmkSybpcqLaSOyZ3WMWgkBqORaXOWLwdMpP6ff9DwheP3BXmaMZT\
FhWX9","bujoX9JW0X5JYNYglN2RY2KZ1M5F186Qn6DkCYzAGLT2BQXn0T6dfGlgaJ8+iVDGOy1u36uUHciO2hBdjNEiOcsyzTKPtiIw","te+PsK8DEZrFb3zIpgxlKGsyGRHEUfC+4VzzaKsDM6k/EvumUtNQ1pWhDKV1YITC3yFtCbNhU7huytuz1gpMtf5YeEzCl\
xLK","7FbLgK0MZcakkJHdNQrGrIssacfagKnUn695KGP1pQhl6c0aGSVXR/BEZtliiWXvWwGzUNZrMKkveCgzS52pt5Kr/7VFpd8e","mL4lC2WivpShLLEkSpy2CizQ+g6ARSjrwemIrsy/+VBCoKcx51W63xp3duDHhXULJ98DMOu1HpOkjNeXjgxl+YrizPtnf1V\
g","Hso+FxwWyhpsqKxmDmUoQuzV70f7msB0KAGHMjp+4vCig0utd1ChkVwPsdsrlVfxxNL5ToHpP7RxfV1wlKyMDCWIUBZYWGgO","Z0gHtrOsSPvawHwoIThUpoQy/f5+pA1D29qtw+r9aE7vOwZmoez68V2dZ2UNOuqvFB1I3x4sGMtR7nm0bwQs6kvYicrhPTV8",
"8gttqAxF5+B8PibzPNo3BWajorS+dFn+3dDqS8PMKq8ptPvRPv8owGxU9LpQ0IbKQPYpCWUHwbPvxDeZtjn8roDVUVE6VOaE","hsoMKVjOebTvBliMit6lGyoTwx0/MLAMZdqoKADVakqlpe9Fm+H2rO8VmNSXn/4goUxKjeWcsgiOkFoMZ86zvkNgJrU+lEAK","T\
EVqmqwkno/2AwGT+hJCWZ1CO43AqChuNXrT8N8GGNoLfVTUoQUm5N9krZFDNwzf+BsBi/qS2rfLpMbrdiBZgS+ZM+kfAlgO","lZHOmmdlDbpeqfD3BCaf9NP1x4+swAT7hmgGOjf+vsAiK6NDCa5Lho4yDeD9iMByggcHsEbveuPvD8xDGR5M+Lxx8k8BZmKf","/LO\
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Dy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var js="Restart Hermes to load the updated plugin.";function SC(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(SC,"requireAnswer");function _o({owner:e,route:t,revision:n}){return e===_e()&&Nn(e,t,n)}o(_o,"bindingCurrent");function Jr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(Jr,"repairable");async function Oy(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>_o(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await D.requestProfile(s,t,n,r):await D.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(Oy,"readAt");async function pt(e,t,n,r){
return SC(await Oy(e,t,n,r))}o(pt,"requestAt");async function ic(e){return!!(await pt(e,Mt,{sync:!1})).restart_needed}o(ic,"restartNeeded");async function Zi(e){let t=jt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await pt(n,Qn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ve(c).notLoaded)throw c}let i=((typeof D.profileRoutes=="function"?await D.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(et(d)===Pe)-+(et(c)===Pe)),l=!1;for(let c of i){if(r&&et(c)!==Pe)continue;let d={owner:e,revision:t,route:c},
p;try{p=await pt(d,Qn)}catch(u){if(ve(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&et(c)===Pe};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>et(d)===Pe),null,...i.filter(d=>et(d)!==Pe)]){let d={owner:e,revision:t,route:c};try{let p=await pt(d,Mt,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=et(c)??p.profile?.name??e.profile,h=i.find(m=>m.connectionId===(e.connectionId??"local")&&m.targetProfile===u&&m.profile===(c?.profile??e.profile));return{...d,activationRoute:h,
data:{state:"legacy",status:p}}}}catch(p){if(!ve(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(Zi,"readFirstRun");async function uu(e,t=!1){let n=await Zi(
_e());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await Oy(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error(
"Studio models are unavailable.");return r.providers}o(uu,"studioModels");var To={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},EC={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Gy(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(Gy,"componentState");var Ly={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function fu(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=o(p=>n.reduce((u,h)=>u+(h[p]??0),0),"sum"),l=i("bytes"),c=n.every(p=>p.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(p=>To[p.id]).join(" + "),detail:At(l)+(c?" / "+At(c):"")+(d?" · "+At(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=Ly[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+To[r.id]}}o(fu,"instal\
lActivity");function CC(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(CC,"statusLabel");function mu({flow:e,onBuild:t}){
let[n,r]=N(!1),[s,i]=N(!1),[l,c]=N(""),d=L(null),{data:p,progress:u,retry:h}=e,m=Object.keys(To).find(E=>Gy(u,E)==="failed"),g=fu(u),b=u?.run?.staged?g?.percent:Number.isFinite(u?.fraction)?Math.round(
u.fraction*100):null,x=e.state==="error"||e.state==="offline",y=CC(e,m,b,g);I(()=>{if(!n)return;let E=o(M=>{d.current?.contains(M.target)||r(!1)},"close");return document.addEventListener("pointerdown",
E),()=>document.removeEventListener("pointerdown",E)},[n]);let A=o(async E=>{i(!0),c("");try{await E(),e.reload()}catch(M){c(M.message)}finally{i(!1)}},"act"),w=o((E,M,K=!1)=>a("button",{type:"button",
disabled:s||K,onClick:o(()=>{A(M)},"onClick"),children:E},E),"action"),S=u?.state==="cancelled",k=m&&u.run.components[m].error,v=l||e.error||h&&(k||!S&&u.error);return e.state==="ready"&&t?a("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:o(E=>{E.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
f("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||h),onClick:o(()=>r(!n),"onClick"),children:[a(G,{name:x||h?"warning":"cloud-download",size:14}),a(
"span",{role:"status",children:y}),a(G,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Game tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(To).map(([E,M])=>{let K=Gy(u,E);return f("div",{children:[M,a("span",{"data-state":K,children:K==="running"&&Ly[u.run?.
components?.[E]?.activity?.stage]||EC[K]})]},E)}),v&&a("p",{role:"alert",children:v}),x?a("button",{type:"button",onClick:e.reload,children:"Check again"}):h?w(m&&!S?"Retry "+To[m]:"Resume install",()=>e.
request("retry_install")):u?.state==="running"&&u.run_id===p.operation&&w("Pause",e.cancel,!!u.cancel_requested_at),Jr(p)&&w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(mu,
"InstallStatus");var ac=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Xr="update",xn="updatePending",KC=3e5;function nn(e,t,n,r){return e.route?D.requestProfile(
e.route,t,n,r):D.request(t,n,r)}o(nn,"requestOn");async function hu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=D.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return null;let s=(await D.profileRoutes().catch(()=>[])??[]).find(i=>et(i)===t);return s?{route:s,profile:t}:
null}o(hu,"installTarget");async function lc(e=!1){let t=_e(),n=xt();if(n)return{route:n.route,profile:Pe,owner:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await D.profileRoutes()??[]).find(i=>et(i)===Pe&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Pe,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(lc,"studioReloadTarget");var NC=new Set(["starting","working","waiting","streaming"]);async function yn(e){
if(!e)return[];let t=await nn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>NC.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(yn,"busyChats");function Us(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Us,"busySentence");function Fy(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===H||n?.key===H)??null}o(Fy,"pluginRow");async function cc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(cc,"refreshDesktopHalf");async function BC(e){if(e.owner&&e.owner!==_e())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof D.profileRoutes!="function")return!1;
let i=et(t)??e.profile??s.profile;if(t=(await D.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&et(c)===i),!t||s!==_e())return!1}let n=o(s=>D.requestProfile(t,"plugins.manage",{action:"\
toggle",name:H,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(BC,"reloadStudio");async function zy({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Pe&&e.profile!==Pe){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await nn(e,_a,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await BC(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(zy,"loadIntoStudio");async function dc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:m=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(w=>(r||p(),w),"refuse"),y;try{y=await nn(e,"plugins.manage",{action:"update",name:H,...n},KC)}catch(w){let S=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?x({kind:"failed",error:S}):{kind:"partial",error:`Hermes's answer was lost (${S}), so the update may not have finished`}}if(y?.scan_blocked){let w=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await zy({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:m});if(!w.ok)return{kind:"partial",error:w.error};A=!w.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await cc()}}o(dc,"runUpdate");async function pc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await zy({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await cc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(pc,"runReload");async function RC(e){let{status:t}=e.data,n=et(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Pe)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(js);let s={profile:n,route:r},i=await pc({install:null,studio:s,busy:o(()=>yn(s),"busy"),loadedNow:o(()=>{if(!_o(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await pt({...e,route:r},Vn,{action:"status"});return Ls(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:bn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Us(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
js)}o(RC,"activate");function jy({binding:e,reload:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async()=>{r(!0);try{await RC(e),_o(e)&&t()}catch(c){_o(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>D.navigate(es),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(jy,"LegacyGateway");var uc=o(e=>"pendingProviderDefault:"+e,"key");function Uy(e,t,n,r,s){let i=We(e,uc(t));if(i?.visit===n&&i.localOnly===s&&JSON.stringify(i.pick)===JSON.stringify(r))return i.id;let l=Date.now().toString(
36)+"-"+Math.random().toString(36).slice(2),c={visit:n,id:l,pick:r,localOnly:s,before:We(e,"buildModel")};if(!ke(e,uc(t),c))throw new Error("Could not save model preferences.");return l}o(Uy,"stagePre\
ference");function Zr(e,{session:t,provider_finish:n}){if(!e||!t||!n)return;let r=We(e,uc(t));!r||r.visit!==n.visit||r.id!==n.id||(JSON.stringify(We(e,"buildModel"))===JSON.stringify(r.before)&&Tp(e,r.
pick),ke(e,uc(t),null))}o(Zr,"reconcilePreference");function pr({id:e,label:t}){let n=Sl(e);return n?f("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(pr,"ProviderLogo");function Wy({connections:e,models:t,save:n,refresh:r,back:s,localOnly:i}){let[l,c]=N(null),d=e.map(w=>({...w,studio:as(t,w.provider)})).filter(w=>w.studio?.authenticated&&w.studio.models?.length),p=l?
d.find(w=>w.provider===l.provider):d[0],u=p?.studio,h=l?u?.models.includes(l.model)?l.model:"":u?.models[0],m=u?.capabilities?.[h],g=!h||Lr(m)?[]:Fr(m),b=l?.effort??"",x=h&&(!b||g.some(([w])=>w===b)),
y=o(()=>{if(!x)return;let w={provider:p.provider,model:h,...b?{effort:b}:{}};c(w),n(w)},"submit"),A=o(w=>{let S=d.find(k=>k.provider===w);c({provider:w,model:S.studio.models[0]})},"chooseProvider");return f(
Ve,{children:[a("h2",{children:"Model defaults"}),d.length?f(Ve,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:p?.provider??"",onChange:w=>A(w.target.value),children:[
!p&&a("option",{disabled:!0,value:"",children:"Choose a provider"}),d.map(w=>f("option",{value:w.provider,children:[w.label," · ",w.profile]},w.provider))]})]}),u&&f("label",{className:"cs-fr-field",
children:["Default model",f("select",{value:h,onChange:w=>c({provider:p.provider,model:w.target.value}),children:[!h&&a("option",{disabled:!0,value:"",children:"Choose a model"}),u.models.map(w=>a("op\
tion",{value:w,children:Ns(w)},w))]})]}),!!h&&(!!g.length||!x)&&f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-effor\
ts",children:[["","Default"],...g].map(([w,S])=>a("button",{"aria-pressed":w===b,onClick:()=>c({provider:p.provider,model:h,effort:w}),children:S},w))})]})]}):a("p",{role:"status",children:"No studio \
models available"}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:s,children:"Back"}),a("button",{onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:"Ski\
p for now"}),!!d.length&&a("button",{className:"cs-fr-primary",disabled:!x,onClick:y,children:i?"Use for new games":"Save defaults"})]})]})}o(Wy,"ProviderDefaults");var Ws={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable",plugin:"Hermes plugin",native:"Hermes sign-in",local:"Local",browser_key:"\
Browser key",external_process:"External sign-in",aws_sdk:"AWS identity",vertex:"Google identity",oauth_device_code:"Device code",oauth_external:"Account",oauth_minimax:"Device code"},gu=o(e=>`${Ws[e.kind]}\
 · ${e.profile}`,"sourceLabel"),qs=o((e,t)=>e.length?["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),qy=o((e,t)=>{Promise.resolve().then(
()=>e("skip_providers",{visit:t})).catch(()=>{})},"leave");function fc({ctx:e,request:t,restartNeeded:n,onDone:r,ready:s=!0,skipOnLeave:i=!1}){let[l,c]=N(null),[d,p]=N({}),[u,h]=N({}),[m,g]=N(null),[b,
x]=N(null),[y,A]=N(""),[w,S]=N(""),[k,v]=N(!1),[E,M]=N(0),[K,B]=N(null),[C,O]=N(!1),[P,_]=N(!1),R=L(null);I(()=>{if(!s)return;let W=!0;return c(null),g(null),p({}),h({}),A(""),B(null),S(""),O(!1),_(!1),
n().then(Y=>{if(Y)throw new Error(js);return W&&t("manage_providers")}).then(Y=>{if(Y){if(!Y.visit)throw new Error(js);if(!W){i&&qy(t,Y.visit);return}return Zr(e,Y),R.current=Y.visit,O(!0),t("discover\
_providers",{visit:Y.visit,connections:!0}).then($=>{W&&(Array.isArray($.connections)&&g({...$,session:Y.session}),x($.model_revision),c($.providers))})}}).catch(Y=>{W&&S(Y.message)}),()=>{W=!1,i&&R.current&&
qy(t,R.current),R.current=null}},[t,E,s]);let T=o(W=>W.sources.find(Y=>Y.id===u[W.provider])??W.sources.find(Y=>Y.kind!=="unavailable")??W.sources[0],"sourceFor"),F=(l??[]).filter(W=>d[W.provider]).map(
T).filter(W=>W.kind!=="unavailable"),z=F.flatMap(W=>W.models.map(Y=>({source:W.id,model:Y}))),j=z.find(W=>JSON.stringify(W)===y),V=o(async W=>{let Y=R.current;if(Y){v(!0),S("");try{W==="skip_providers"?
await t(W,{visit:Y}):await t(W,{visit:Y,source:K?.source,sources:F.map($=>$.id),default_model:j?{...j,revision:b}:null},W==="provider_sign_in"?315e3:void 0),R.current===Y&&(R.current=null,O(!1)),r()}catch($){
S($.message),B($.code==="SIGN_IN_REQUIRED"?$:null),$.code==="PROVIDERS_REOPENED"&&_(!0)}finally{v(!1)}}},"perform"),q=o(()=>{B(null),P||S("")},"revise");return{rows:l,picked:d,model:y,setModel:A,error:w,
busy:k,login:K,opened:C,sourceFor:T,selected:F,opts:z,choice:j,perform:V,inventory:m,visit:R,request:t,onDone:r,toggle:o(W=>{q(),p({...d,[W]:!d[W]})},"toggle"),pickSource:o((W,Y)=>{q(),h({...u,[W]:Y})},
"pickSource"),reload:o(()=>{q(),M(W=>W+1)},"reload")}}o(fc,"useProviderPicker");var bu="claude-subscription-directsdk-experimental",yu=o(e=>Ws[e.method]??Ws[e.kind]??"Hermes","label"),wu=o(e=>[e.profile,e.account].filter(Boolean).join(" · "),"profileLabel"),$y=o(e=>["api_key","t\
oken","browser_key"].includes(e.method),"keyMethod"),MC=o(e=>$y(e)?"keys":e.method==="local"?"custom-endpoints":"accounts","menu");function mc(e){let t=e.method==="shared_oauth"?"default":H;D.navigate(
Ra(MC(e),t,Xt()))}o(mc,"openProvider");function Hy(e,t){return e.sources.find(n=>n.id===t[e.provider])??e.sources.find(n=>n.kind!=="unavailable")??e.sources[0]}o(Hy,"sourceFor");function PC({rows:e,selected:t,
sources:n,change:r,warnings:s}){let[i,l]=N(""),c=e.filter(d=>d.label.toLowerCase().includes(i.trim().toLowerCase()));return f(Ve,{children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Import providers"}),f("span",{children:[e.length," found"]})]}),e.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:d=>l(d.target.value)}),
a("div",{className:"cs-fr-list",children:c.map(d=>{let p=Hy(d,{...n,...t}),u=t[d.provider]===p.id;return f("div",{className:"cs-fr-row cs-fr-select","data-picked":u||void 0,children:[a("button",{type:"\
button","aria-pressed":u,"aria-label":(u?"Remove ":"Add ")+d.label,disabled:p.kind==="unavailable",onClick:()=>r(d,u?null:p.id),children:u?"✓":"+"}),a(pr,{id:d.provider,label:d.label}),f("div",{children:[
a("strong",{children:d.label}),p.plugin&&a("small",{children:p.plugin})]}),d.sources.length===1?a("small",{children:wu(p)}):a("select",{"aria-label":"Source for "+d.label,value:p.id,onChange:h=>r(d,h.
target.value,!0),children:d.sources.map(h=>f("option",{value:h.id,children:[wu(h)," · ",yu(h)]},h.id))}),a("small",{title:p.reason||void 0,children:p.kind==="unavailable"?p.reason:yu(p)})]},d.provider)})}),
!c.length&&a("p",{role:"status",children:e.length?"No matching providers":"No provider connections found"}),!!s.length&&f("p",{role:"alert",children:["Could not scan ",s.join(", ")]})]})}o(PC,"Selecti\
on");function xu({row:e,action:t,skip:n,status:r,retry:s}){return f("div",{className:"cs-fr-row cs-fr-act",children:[a(pr,{id:e.provider,label:e.label}),f("div",{children:[a("strong",{children:e.label}),
a("small",{children:[yu(e),wu(e)].join(" · ")}),r&&a("small",{role:"status",children:r})]}),f("span",{children:[t&&a("button",{type:"button",onClick:t.run,children:t.label}),s&&a("button",{type:"butt\
on",onClick:s,children:"Check again"}),n&&a("button",{type:"button",onClick:n,children:"Skip"})]})]})}o(xu,"Account");function hc({ctx:e,picker:t,read:n,settings:r}){let{inventory:s,request:i,visit:l,
onDone:c,perform:d}=t,p=Ue(),u="providerSelection:"+s.session,[h,m]=N(s),[g,b]=N(()=>We(e,u,{})??{}),[x,y]=N({}),[A,w]=N(s.connections.length&&!Object.keys(g).length?"accounts":"select"),[S,k]=N([]),[
v,E]=N(null),[M,K]=N([]),[B,C]=N(!1),[O,P]=N(!1),[_,R]=N(""),T=L(!1),[F,z]=N(0),j=l.current,V=o(()=>l.current===j&&!!j,"current"),q=o((J,oe={},X)=>{if(!V())throw new Error("Provider setup changed.");return i(
J,{visit:j,connections:!0,...oe},X)},"call"),W=o(async J=>{if(!(T.current||!V())){T.current=!0,P(!0),R("");try{await J()}catch(oe){V()&&R(oe.message)}finally{T.current=!1,P(!1)}}},"run"),Y=h.providers,
$=Y.map(J=>({...J,...Hy(J,{...x,...g})})).filter(J=>J.id===g[J.provider]&&J.kind!=="unavailable"),ae=o((J,oe,X=!1)=>{X&&y({...x,[J.provider]:oe});let re={...g};oe&&(!X||g[J.provider])?re[J.provider]=oe:
delete re[J.provider],b(re),ke(e,u,re)},"change"),ce=o(async()=>{let J=await q("discover_providers");return V()&&m(J),J},"scan"),ne=o(async(J=!1)=>{let oe=await uu(s.session,J);return V()&&(K(oe),z(X=>X+
1)),oe},"catalog");I(()=>{A==="accounts"&&W(()=>ne())},[]),I(()=>{if(!F||O||A!=="defaults"&&A!=="accounts")return;let J=!0,oe=setTimeout(async()=>{if(!(!V()||T.current))try{let X=await uu(s.session);J&&
V()&&!T.current&&K(X)}catch{}},5e3);return()=>{J=!1,clearTimeout(oe)}},[F,O,A,j]);let fe=o(async J=>{try{let oe=_e(),X=J?Uy(e,s.session,j,J,B):null,re=await q("finish_providers",{preference_id:X,default_model:J&&
!B?{provider:J.provider,model:J.model,revision:h.model_revision}:null});V()&&X&&Zr(e,{session:s.session,provider_finish:{visit:j,id:X}}),V()&&re.provider_ids&&gi(oe,re.provider_ids)}catch(oe){throw J&&
oe.code==="IMPORT_CONFLICT"&&C(!0),oe}V()&&(ke(e,u,{}),l.current=null,p.invalidateQueries({queryKey:[H,"models"]}),c())},"done"),Z=o(async(J,oe=!1)=>{if(["native","existing"].includes(J.kind)&&(oe&&J.
plugin===bu&&await n(pi,{},66e4),!as(await ne(J.kind==="native"),J.provider)?.authenticated))throw new Error("Sign in to "+J.label+" in HermRetro.");let X=oe&&J.kind==="sign_in"?"provider_sign_in":"im\
port_providers";await q(X,{sources:[J.id],source:J.id,stage:!0,profile:J.profile,studio_provider:J.provider},oe?315e3:void 0),V()&&(b(re=>{let le={...re};return delete le[J.provider],ke(e,u,le),le}),m(
re=>({...re,connections:[...re.connections.filter(le=>le.provider!==J.provider),J]})),k(re=>re.filter(le=>le.id!==J.id)))},"connect"),Q=o(async()=>{await ce(),C(!1),w("defaults"),await ne(!0)},"defaul\
ts"),ie=o(async()=>{if(!$.length)return fe();w("connect"),k($);let J=[];for(let oe of $)if(!["plugin","native","sign_in"].includes(oe.kind))try{await Z(oe)}catch(X){J.push(oe.label+" · "+X.message)}J.
length?R(J.join(" ")):$.some(oe=>["plugin","native","sign_in"].includes(oe.kind))?await ce():await Q()},"start"),ue=o(async J=>{await q("enable_provider_plugin",{sources:[J.id]},24e4);let oe=await ce();
if(E(null),!V())return;let X={...g},re=!1,le=S.map(ge=>{if(ge.kind!=="plugin")return ge;let qe=oe.providers.find(ze=>ze.provider===ge.provider)?.sources??[];if(ge!==J&&qe.some(ze=>ze.id===ge.id))return ge;
let Me=qe.filter(ze=>ge.plugin_source&&ze.plugin_source===ge.plugin_source);return Me.length!==1||["plugin","unavailable"].includes(Me[0].kind)?(delete X[ge.provider],re=!0,ge):(X[ge.provider]=Me[0].id,
{...ge,...Me[0]})});if(b(X),ke(e,u,X),re)throw w("select"),new Error("Review the changed provider connections.");k(le)},"enable"),xe=o(J=>{if(J.kind==="existing")return{label:"Check again",run:o(()=>W(
()=>Z(J)),"run")};if(J.kind==="plugin")return{label:"Enable plugin",run:o(()=>E(J),"run")};if(J.kind==="native"&&J.plugin!==bu)return{label:"Open Hermes",run:o(()=>mc(J),"run")};let oe=["native","sign\
_in"].includes(J.kind);return{label:oe?"Sign in":"Import",run:o(()=>W(()=>Z(J,oe)),"run")}},"actionFor"),Oe=o(()=>{ke(e,u,{}),d("skip_providers")},"skip");return f("section",{className:"cs-fr-provider\
s","aria-label":"Model providers",onKeyDown:J=>{J.key!=="Escape"&&J.stopPropagation()},children:[a("fieldset",{disabled:O||t.busy||!V(),children:v?f(Ve,{children:[a("h2",{children:"Enable provider plu\
gin?"}),f("div",{className:"cs-fr-one",children:[a(pr,{id:v.provider,label:v.label}),f("div",{children:[a("strong",{children:v.plugin}),f("small",{children:[v.profile," → HermRetro"]})]})]}),f("div",
{className:"cs-fr-actions",children:[a("button",{onClick:()=>E(null),children:"Cancel"}),a("button",{className:"cs-fr-primary",onClick:()=>W(()=>ue(v)),children:"Enable in HermRetro"})]})]}):A==="sele\
ct"?f(Ve,{children:[a(PC,{rows:Y,sources:x,warnings:h.skipped_profiles??[],selected:g,change:ae}),f("div",{className:"cs-fr-actions",children:[a("button",{className:"cs-fr-primary",disabled:!!Y.length&&
!$.length,onClick:()=>W(ie),children:qs(Y,$)}),a("button",{onClick:()=>W(ce),children:"Refresh"}),a("button",{onClick:()=>mc({}),children:"Hermes Accounts"}),h.connections.length?a("button",{onClick:()=>w(
"accounts"),children:"Back"}):a("button",{onClick:Oe,children:r?"Close":"Skip for now"})]})]}):A==="connect"?f(Ve,{children:[a("h2",{children:"Connect providers"}),f("div",{className:"cs-fr-list",children:[
h.connections.filter(J=>!S.some(oe=>oe.provider===J.provider)).map(J=>a(xu,{row:J,status:"Imported"},J.provider)),S.map(J=>a(xu,{row:J,action:xe(J),retry:J.kind==="native"?()=>W(()=>Z(J)):null,skip:()=>{
ae(J,null),k(S.filter(oe=>oe!==J))}},J.id))]}),f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>w("select"),children:"Back"}),a("button",{className:"cs-fr-primary",disabled:!!S.length,
onClick:()=>W(Q),children:"Choose defaults"}),a("button",{onClick:()=>W(()=>fe()),children:"Finish later"}),_&&a("button",{onClick:()=>mc(S[0]??{}),children:"Hermes Accounts"})]})]}):A==="accounts"?f(
Ve,{children:[a("h2",{children:"Model providers"}),a("div",{className:"cs-fr-list",children:h.connections.map(J=>{let X=as(M,J.provider)?.authenticated?"Connected":"Check connection",re=o(()=>J.plugin===
bu?W(async()=>{await n(pi,{},66e4),await ne(!0)}):mc(J),"reconnect");return a(xu,{row:J,status:X,action:{label:$y(J)?"Manage key":J.method==="local"?"Manage endpoint":"Sign in again",run:re}},J.provider)})}),
f("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>w("select"),children:"Import providers"}),a("button",{onClick:()=>W(()=>ne(!0)),children:"Refresh"}),a("button",{className:"cs-fr-p\
rimary",onClick:()=>W(Q),children:"Choose defaults"}),a("button",{onClick:()=>W(()=>fe()),children:r?"Done":"Continue"})]})]}):a(Wy,{localOnly:B,connections:h.connections,models:M,save:J=>W(()=>fe(J)),
refresh:()=>W(()=>ne(!0)),back:()=>w(h.connections.length?"accounts":"select")})}),O&&a("small",{role:"status",children:"Checking providers…"}),(_||t.error)&&a("p",{role:"alert",children:_||t.error}),
_&&a("button",{disabled:O,onClick:t.reload,children:"Rescan providers"})]})}o(hc,"ProviderConnections");function gc({ctx:e,request:t,read:n,restartNeeded:r,onDone:s,skipOnLeave:i}){fn(n);let[l,c]=N(""),d=fc({ctx:e,request:t,restartNeeded:r,onDone:s,skipOnLeave:i});if(d.inventory)return a(hc,{picker:d,ctx:e,
read:n,settings:i});let{rows:p,picked:u,model:h,setModel:m,error:g,busy:b,login:x,sourceFor:y,selected:A,opts:w,choice:S,perform:k,toggle:v,pickSource:E,reload:M,opened:K}=d,B=(p??[]).filter(C=>C.label.
toLowerCase().includes(l.trim().toLowerCase()));return f("section",{className:"cs-fr-providers","aria-label":"Model providers",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Model providers"}),p&&a("span",{children:`${p.length} found`})]}),p?.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:l,onChange:o(C=>c(C.target.
value),"onChange")}),a("div",{className:"cs-fr-list",children:B.map(C=>{let O=y(C),P=!!u[C.provider];return f("div",{className:"cs-fr-row","data-picked":P||void 0,children:[a(pr,{id:C.provider,label:C.
label}),f("div",{children:[a("strong",{children:C.label}),C.sources.length>1?a("select",{"aria-label":`Source for ${C.label}`,disabled:b,value:O.id,onChange:o(_=>E(C.provider,_.target.value),"onChange"),
children:C.sources.map(_=>a("option",{value:_.id,children:_.profile},_.id))}):a("small",{children:O.profile})]}),a("small",{title:O.reason||void 0,children:Ws[O.kind]}),a("button",{type:"button",disabled:b||
O.kind==="unavailable","aria-label":`${P?"Remove":"Add"} ${C.label}`,"aria-pressed":P,onClick:o(()=>v(C.provider),"onClick"),children:O.kind==="unavailable"?"–":P?"✓":"+"})]},C.provider)})}),p&&!B.
length&&a("p",{children:p.length?"No matching providers":"No provider connections found"}),!p&&!g&&a("p",{role:"status",children:"Finding providers…"}),!!w.length&&f("label",{className:"cs-fr-model",
children:["Default model",f("select",{value:S?h:"",disabled:b,onChange:o(C=>m(C.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...w.map(C=>a("option",{value:JSON.
stringify(C),children:C.model},JSON.stringify(C)))]})]}),g&&a("p",{role:"alert",children:g}),f("div",{className:"cs-fr-actions",children:[x?.browser&&a("button",{type:"button",disabled:b||!K,onClick:o(
()=>{k("provider_sign_in")},"onClick"),children:"Sign in"}),p&&a("button",{type:"button",className:"cs-fr-primary",disabled:b||!K||p.length>0&&!A.length,onClick:o(()=>{k("import_providers")},"onClick"),
children:qs(p,A)}),g&&a("button",{type:"button",disabled:b,onClick:M,children:"Refresh"}),a("button",{type:"button",disabled:b||!K,onClick:o(()=>{k("skip_providers")},"onClick"),children:"Skip for now"})]})]})}
o(gc,"ProviderPicker");var Io=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
l{width:100%;
min-width:0;display:flex;flex-direction:column;margin:0 auto;padding:clamp(20px,4cqi,52px);position:relative;isolation:isolate}.cs-fr-manual:before{content:"";position:absolute;inset:0;z-index:-1;poin\
ter-events:none;
opacity:var(--cs-fr-veil,1);transition:opacity 1.3s linear;background:linear-gradient(to bottom,color-mix(in srgb,var(--ui-bg-editor) 97%,transparent) 5%,color-mix(in srgb,var(--ui-bg-editor) 83%,tran\
sparent)
64%,transparent)}.cs-fr-title{font:700 clamp(25px,4.5cqi,52px)/1 system-ui,sans-serif;letter-spacing:-.055em;display:flex;align-items:baseline;gap:.21em;margin:0;border-bottom:3px solid var(--ui-text-\
secondary);
padding-bottom:.5em}.cs-fr-title span{background:currentColor;image-rendering:pixelated;mask-repeat:no-repeat;mask-size:contain;mask-position:left bottom;width:5.35em;height:1.06em}.cs-fr-title:after{\

content:"";margin-left:auto;align-self:center;width:1.6em;height:.46em;background:repeating-linear-gradient(120deg,var(--ui-accent) 0 4px,transparent 4px 8px)}.cs-fr-columns{display:grid;grid-template\
-columns:minmax(0,1fr)
minmax(0,1.15fr);gap:clamp(16px,4cqi,50px);align-items:center;flex:1;padding-block:24px}.cs-fr-cart{display:block;margin:auto;width:clamp(112px,27cqi,340px);max-height:37vh;object-fit:contain;image-re\
ndering:pixelated}
:is(.cs-fr,.cs-fr-providers) h2{font:700 17px/1.3 system-ui,sans-serif;margin:0}:is(.cs-fr,.cs-fr-providers) p{margin:.25em 0 .75em;color:var(--ui-text-secondary);line-height:1.45}.cs-fr-intro section\
{
border-bottom:1px solid var(--ui-stroke-secondary);margin-bottom:10px}.cs-fr-spec,.cs-fr-actions,.cs-fr-model,.cs-fr-list-head,.cs-fr-progress{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.\
cs-fr-spec{
justify-content:space-between}.cs-fr-spec span,:is(.cs-fr,.cs-fr-providers) small,.cs-fr-list-head span{font-size:11px;color:var(--ui-text-secondary)}:is(.cs-fr,.cs-fr-providers) :is(button,select,inp\
ut){
font:inherit;color:var(--ui-text-primary);background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:3px}:is(.cs-fr,.cs-fr-providers) button{cursor:pointer;padding:7px\

12px;font-weight:650}:is(.cs-fr,.cs-fr-providers) button:disabled{opacity:.52;cursor:default}:is(.cs-fr,.cs-fr-providers) button.cs-fr-primary{background:var(--ui-accent);color:var(--ui-bg-editor)}:is\
(.cs-fr,
.cs-fr-providers) :is(button,select,input):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-fr-providers{min-width:0}.cs-maintenance .cs-fr-providers{margin-block:14px}.cs-fr-li\
st-head{
justify-content:space-between;border-bottom:2px solid currentColor;padding-bottom:6px}.cs-fr-list{max-height:clamp(135px,37vh,360px);overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable\
}
.cs-fr-row{display:grid;grid-template-columns:20px minmax(0,1fr) auto 29px;align-items:center;gap:9px;padding:6px 1px;border-bottom:1px solid var(--ui-stroke-secondary)}.cs-fr-row strong,.cs-fr-row sm\
all{
display:block}.cs-fr-row>b{text-align:center}.cs-fr-logo img{width:18px;height:18px;object-fit:contain}.cs-fr-logo img+img{display:none}[data-hermes-mode=dark] .cs-fr-logo img:first-child{display:none\
}
[data-hermes-mode=dark] .cs-fr-logo img+img{display:block}.cs-fr-row button{padding:3px;color:var(--ui-accent)}.cs-fr-row[data-picked] button{background:var(--ui-accent);color:var(--ui-bg-editor)}:is(\
.cs-fr,
.cs-fr-providers) select{max-width:100%;font-size:12px}:is(.cs-fr,.cs-fr-providers) input{margin-top:8px;width:100%;padding:5px}.cs-fr-model{margin-block:8px;justify-content:space-between;font-size:12\
px}
.cs-fr-actions{margin-top:8px}.cs-fr-one{display:grid;grid-template-columns:30px minmax(0,1fr) minmax(0,auto);gap:14px;align-items:center;padding:16px;margin-top:12px;border:1px solid var(--ui-stroke-\
secondary);
border-radius:3px;background:color-mix(in srgb,var(--ui-bg-secondary) 72%,transparent)}.cs-fr-one .cs-fr-logo img{width:28px;height:28px}.cs-fr-one>b{font-size:18px;text-align:center}.cs-fr-one strong\
{
display:block;font-size:15px}.cs-fr-one small{font-size:11px;color:var(--ui-accent)}.cs-fr-one select{max-width:min(100%,280px);justify-self:end}.cs-fr-providers .cs-fr-toggle{display:flex;justify-con\
tent:space-between;
align-items:center;width:100%;padding:11px 1px;border:0;border-bottom:1px solid var(--ui-stroke-secondary);border-radius:0;background:none;font:inherit;font-size:12px;font-weight:400;color:var(--ui-te\
xt-secondary);
cursor:pointer}.cs-fr-group{font:700 11px/1 system-ui,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:var(--ui-text-secondary);padding:14px 1px 5px;border-bottom:1px solid var(--ui-stro\
ke-secondary)}
.cs-fr-row.cs-fr-act{grid-template-columns:20px minmax(0,1fr) auto;min-height:39px}.cs-fr-act>span:last-child{display:flex;gap:6px}.cs-fr-row.cs-fr-act button{padding:3px 10px;font-size:12px;color:var\
(--ui-text-primary)}
.cs-fr-providers fieldset{padding:0;border:0;margin:0;min-width:0}.cs-fr-providers .cs-fr-select{grid-template-columns:26px 20px minmax(0,1fr) minmax(0,.75fr) minmax(0,.8fr);padding:9px;margin-block:6\
px;
border:1px solid var(--ui-stroke-secondary);border-radius:6px;background:var(--ui-bg-secondary)}.cs-fr-select[data-picked]{border-color:var(--ui-accent);background:color-mix(in srgb,var(--ui-accent) 1\
4%,var(--ui-bg-editor))}
.cs-fr-select small,.cs-fr-act small{overflow-wrap:anywhere}.cs-fr-select button{height:26px;padding:0}.cs-fr-providers .cs-fr-field{display:grid;gap:6px;margin-block:15px;font-weight:600}.cs-fr-provi\
ders
.cs-fr-field select{width:100%;font-size:14px;padding:10px}.cs-fr-efforts{display:flex;gap:4px;flex-wrap:wrap}.cs-fr-providers .cs-fr-efforts button{padding:8px;flex:auto;font-size:12px}.cs-fr-efforts\

button[aria-pressed=true]{color:var(--ui-accent);border-color:var(--ui-accent)}.cs-fr-providers .cs-fr-actions{margin-top:14px}.cs-fr-providers .cs-fr-actions .cs-fr-primary{flex:1;min-height:38px}.cs\
-fr-providers
.cs-fr-act>span:last-child{flex-wrap:wrap;justify-content:end}.cs-opt-body:has(.cs-fr-providers) .cs-opt-list:empty{display:none}@container (max-width:740px){.cs-fr-providers .cs-fr-select{grid-templa\
te-columns:26px
20px minmax(0,1fr) minmax(0,1fr)}.cs-fr-select>:last-child{grid-column:3/-1}}.cs-fr-key{display:flex;gap:8px;align-items:center;padding:7px 1px 9px 30px;border-bottom:1px solid var(--ui-stroke-seconda\
ry)}
.cs-fr-providers .cs-fr-key input{margin:0;flex:1;min-width:0;width:auto;font:12px monospace;padding:6px 8px}.cs-fr-progress{border-top:1px solid var(--ui-stroke-secondary);padding-top:12px}.cs-fr-pro\
gress
div{flex:1;display:grid;grid-template-columns:1fr auto;font:12px monospace}.cs-fr progress{grid-column:1/-1;width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr[data-scene=checking]{align-items:\
center;
justify-content:center}@container (max-width:520px){.cs-fr-columns{grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}.cs-fr-list\
{
max-height:30vh}}`;var _C=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],Yy={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connect\
ing to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function TC({
manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[..._C.map(([s,i])=>f("section",{children:[a("h2",{children:s}),a("p",{children:i})]},s)),f("div",{className:"cs-\
fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${At(e.bytes,{approx:!0})} download · ${At(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-pri\
mary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(TC,"Welcome");function vu({flow:e,ctx:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){
i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,u=fu(p),h=p?.run?.staged?u?.percent??null:Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,m=p?.active?.length?p.active:p?.
current?[p.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scene":c,children:[a("style",{children:Io}),a(Xe,{quiet:!0,children:Yy.checking})]}):f("main",{className:"\
cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:void 0,children:[a("style",{children:Io}),a(Sr,{id:"platformer"}),f("div",{className:"cs-fr-manua\
l",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Dy}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",
{src:Iy,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(TC,{manifest:d.manifest,blocker:d.blocker,busy:n,begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(jy,{binding:e.binding,reload:e.
reload}):g&&d.provider_decision==="pending"?a(gc,{ctx:t,request:e.request,read:e.read,restartNeeded:e.restartNeeded,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"\
status",children:Yy[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||e.error}),g&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Pr\
eparing your game tools…"}),Jr(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("butto\
n",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&
a("p",{role:"alert",children:s}),g&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?p.state==="cancelled"?"Paused":p.error||"Installation p\
aused":u?u.label:m.length?`Installing ${m.map(b=>To[b]??b).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u?.detail??(h===null?"":`${h}%`)}),a("progres\
s",{max:100,value:h??void 0,"aria-label":u?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):p.state===
"running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(vu,"FirstRunScreen");var IC=new Set(["failed","cancelled","interrupted"]),Qy="Restart Hermes to finish.",ea=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),DC={state:"checking"},$s=null;function ta(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(ta,"canDraft");function ku(e,t,n){let r=!!(ta(
t)&&t.studio_route&&t.build_ready&&!ea(t)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(n));return r&&gi(e,t.provider_ids),{buildReady:r,arrived:r}}o(ku,"buildAccess");function Vy(e,t){return!!(e?.
operation&&e.operation===t.operation&&e.installation===t.installation&&e.session===t.session)}o(Vy,"sameOperation");function Au(e){let t=de(D.state.gateway),n=de(jt),r=de(Ga),s=L(null),[i,l]=N(null),[
c,d]=N(0),p=Re(()=>d(v=>v+1),[]),u=Re(async(v,E={},M)=>{let K=s.current;if(!K||K.owner!==r)throw new Error("Reconnect to the current studio.");let{session:B,operation:C,snapshot:O}=K.data;if(v==="main\
tain"&&(!K.data.studio_route||!K.data.completed||(await yn(K)).length))throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return pt(K,Qn,{session:B,operation:C,snapshot:O,...E,
action:v},M)},[r]),h=Re(async()=>{if(s.current?.owner!==r)throw new Error("Reconnect to the current studio.");return ic(s.current)},[r]),m=L(null),g=L(null),b=L(null),x=L(null);I(()=>{let v=o(()=>{x.current=
s.current?.data},"online"),E=o(()=>{x.current=null},"offline");return window.addEventListener("online",v),window.addEventListener("offline",E),()=>{window.removeEventListener("online",v),window.removeEventListener(
"offline",E)}},[]),I(()=>{let v=!0,E,M,K=!1,B=!1,C="",O=o(T=>{if(v){if(T.state==="ready"){let F=JSON.stringify([r,n,T.arrived??!1,T.data]);if(F===C)return;C=F}else C="";l({owner:r,revision:n,...T})}},
"publish"),P=o(T=>{v&&(clearTimeout(E),B=T===3e4,E=setTimeout(R,T))},"later"),_=o(()=>{if(v){if(document.visibilityState==="hidden"){B&&(clearTimeout(E),K=!0);return}K&&(K=!1,P(0))}},"onVisibility");typeof document<
"u"&&document.addEventListener("visibilitychange",_);async function R(){B=!1;let T=!1,F=!1;try{let z=M?{...M,data:await pt(M,Qn)}:await Zi(r);if(!v)return;s.current=z;let j=z.data;if(Vy(x.current,j)||
(x.current=null),Zr(e,j),M){let fe=M.data;if(z.data.installation===fe.installation&&z.data.state===fe.state&&z.data.snapshot===fe.snapshot&&z.data.studio_route===fe.studio_route&&z.data.session===fe.session&&
z.data.operation===fe.operation){O({state:"error",data:j,...ku(r,j),error:M.problem||"Studio verification could not be confirmed."}),P(4e3);return}M=null}let V=j.state;if((V!=="ready"||!j.studio_route)&&
($s=null),V==="ready"&&j.studio_route){gi(r,j.provider_ids),$s={owner:r,revision:n,data:j},O({data:j,state:V,arrived:!!(j.session&&m.current===j.session)}),typeof document<"u"&&document.visibilityState===
"hidden"?K=!0:P(3e4);return}if(["welcome","conflict","legacy","repair_profile"].includes(V)){O({data:j,state:V,shown:z}),P(4e3);return}if(!j.completed&&j.session&&j.provider_decision!=="legacy"&&(m.current=
j.session),V==="recover"||V==="installing"&&j.profile_state==="missing"){O({data:j,state:"profile"}),await u("profile"),P(0);return}if(V==="verify"||V==="connect"){if(z.stale){O({data:j,state:"error",
error:Qy}),P(1800);return}O({data:j,state:"connect"}),j.studio_route&&(T=!0,await u("verify")),P(j.studio_route?0:1800);return}if(!["installing","repair"].includes(V))throw new Error("Reconnect to the\
 updated HermRetro plugin.");let q=(await pt(z,Vn,{action:"status"})).install;if(!v)return;if(!q||typeof q.state!="string")throw new Error("The installer could not be reached.");let W=q.state==="runni\
ng"||q.elsewhere||q.worker_left,Y=q.state==="interrupted"&&q.resumable,$=q.state==="failed"&&q.code==="NETWORK"&&q.retry_network&&Vy(x.current,j)&&window.navigator.onLine!==!1,ae=j.admitted&&q.run_id===
j.operation&&(Y||$),ce=V==="repair"&&!["cancelled","interrupted"].includes(q.state);if(!W&&(ce||ae)&&!q.cancel_requested_at&&!j.repair_paused&&g.current!==j.operation){x.current=null,g.current=j.operation;
let fe=await u("retry_install",{automatic:!0});g.current=fe.operation??j.operation,P(0);return}if(!W&&V==="installing"&&(!j.admitted||q.run_id!==j.operation)&&(q=(await u("install")).install,!v))return;
let ne=!W&&(IC.has(q.state)||V==="repair");if(z.stale&&q.state==="done"&&!W&&!ne&&!ea(j)){O({data:j,state:"error",error:Qy}),P(1500);return}if(O({data:j,state:"installing",progress:q,retry:ne,...ku(r,
j)}),ta(j)&&j.image_decision==="pending"){F=!0,await u("skip_image"),P(0);return}if(ta(j)&&j.studio_route&&j.build_ready===!1&&!ea(j)&&q.state!=="done"&&q.run_id===j.operation&&!q.worker_left&&b.current!==
j.operation&&["gbdk","cli"].every(fe=>q.run?.components?.[fe]?.state==="done")){await u("verify_build"),b.current=j.operation,P(0);return}if(ne){P(4e3);return}q.state==="done"&&j.studio_route&&!ea(j)&&
!W?(T=!0,await u("verify"),P(0)):P(j.build_ready===!1&&!ea(j)?500:1500)}catch(z){if(z.code==="SETUP_CHANGED"||z.code==="INSTALL_IN_PROGRESS")P(1500);else if(v){$s=null,C="";let j=s.current,V=j?.owner===
r&&j.revision===n?j.data:null,q=ku(r,V,z.code);l(W=>W?.owner===r&&W.revision===n&&!T&&!F&&W.state==="installing"&&W.data.session===V?.session&&W.data.operation===V?.operation&&W.data.installation===V?.
installation&&W.data.snapshot===V?.snapshot&&W.buildReady===q.buildReady?W:{owner:r,revision:n,state:"error",error:z.message,data:V,...q}),T&&(!z.answered||q.buildReady)&&(M={...j,problem:z.message}),
(!T||M)&&P(4e3)}}}return o(R,"tick"),t==="open"&&R(),()=>{v=!1,clearTimeout(E),typeof document<"u"&&document.removeEventListener("visibilitychange",_)}},[t,r,n,c,u]);let y=i?.owner===r&&i.revision===n,
A=!i&&$s?.owner===r&&$s.revision===n,w=y?i:A?{data:$s.data,state:"ready"}:DC,S=!y&&i?.state==="ready",k=y?s.current:null;return{...w,reconciling:S,state:t==="open"||w.state==="ready"?w.state:"offline",
request:u,reload:p,restartNeeded:h,binding:k,read:k?(v,E,M)=>pt(k,v,E,M):null,adopt:o(()=>pt(w.shown,Qn,{action:"adopt",session:w.data.session,snapshot:w.data.snapshot,adoptable:w.data.adoptable}),"ad\
opt"),cancel:o(async()=>{let v=s.current;if(!v||w.progress?.run_id!==v.data.operation)throw new Error("This install changed.");await pt(v,Vn,{action:"cancel",run_id:v.data.operation}),p()},"cancel")}}
o(Au,"useFirstRun");function Su(e,t,n){let[r,s]=N(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Dd(e,t,n)}finally{s(!1)}}},"send")}}o(Su,"useSendPrompt");function OC({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=Su(e,t,n);return f("div",{className:"cs-actions",children:[f(U,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(G,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Vo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(OC,"PromptActions");function Jy({ctx:e,prompt:t,chat:n,label:r}){
return f("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(OC,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Jy,"PromptBlock");var Eu="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function Zy({step:e,update:t}){return e.state==="done"?a(U,{onClick:o(()=>t({[Fs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):f(U,{onClick:o(()=>t({[Fs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(G,{name:"check",size:14}),"I've done this"]})}o(
Zy,"Confirm");function e0({ctx:e,step:t,update:n}){return f("div",{className:"cs-content",children:[a(St,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),f("div",{className:"cs-actions",children:[a(mn,{ctx:e,href:Ps.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(Zy,{step:t,update:n})]})]})}o(e0,"FirmwareBody");function Xy({keys:e}){return f("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(Xy,"Keys");function t0({step:e,update:t}){return f("div",{className:"cs-content",children:[a(St,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),f("div",{className:"cs-row",style:{gap:10},children:[a(Xy,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(Xy,{keys:["⌘","I"]})]}),a(qr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),f("div",{className:"cs-warnline",children:[a("span",{children:a(
G,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(Zy,{step:e,update:t})})]})}
o(t0,"DevModeBody");function n0({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(St,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(qr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):f("div",{className:"cs-content",children:[
a(St,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Lb,{rows:[["Source",f("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(mn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Jy,{ctx:e,chat:r,label:"Install in chat",prompt:Eu})]}):a(qr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(n0,"DeviceSoftwareBody");var GC=["Detect the device","Stream","Flash a cartridge","Capture"];function r0({step:e}){let t=e.
state==="done";return f("div",{className:"cs-content",children:[a(St,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:GC.map(n=>a(Gb,{tone:t?"good":"",children:n},n))}),a(qr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:f(U,{onClick:o(()=>D.navigate(Zo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(G,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(r0,"HardwareBody");var Cu="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Ku({status:e,removeTools:t}){let n=Ue(),[r,s]=N("idle"),i=Za(),l=o(async()=>{if(Dt()){
D.notify({kind:"error",message:cn}),s("idle");return}s("working");try{let c=t?await t():(await Ut(di,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");D.notify({kind:"\
success",message:`Downloaded tools removed (${At(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=ve(c);D.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:bo})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Ku,"useRemoveTools");function o0({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Ku({
status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-actions",children:[a("span",{children:Cu}),a(U,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(o0,"RemoveTools");function bc({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return f("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(bc,"ImageKeyForm");var rn=o(e=>e.status==="ready","readyImage"),xc=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),s0=o(e=>e.default??e.models[0]?.id??"","defaultModel");function yc({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=N(null),[i,l]=N(null),[c,d]=N(null),[p,u]=N(""),[h,m]=N(null),[g,b]=N({}),[x,y]=N(""),[A,w]=N(!1),[S,k]=N(0),v=L(null);I(()=>{if(!t)return;let C=!0;return s(null),l(null),m(null),
b({}),y(""),e("image_options").then(O=>{C&&(v.current=O.selected,s(O.providers),l((O.providers.find(P=>P.id===O.selected.provider&&rn(P))??(n?O.providers.find(rn):null))?.id??null))},O=>{C&&y(O.message)}),
()=>{C=!1}},[e,S,t]),I(()=>{if(!i)return;let C=!0;return d(null),u(""),e("image_models",{provider:i}).then(O=>{if(!C)return;let P=v.current.provider===i&&O.models.some(_=>_.id===v.current.model);d(O.models),
u(P?v.current.model:s0(O))},O=>{C&&y(O.message)}),()=>{C=!1}},[e,i]);let E=o(async C=>{w(!0),y("");try{return await C()}catch(O){y(O.message)}finally{w(!1)}},"run"),M=o(async(C,O,P=e)=>{await P("image\
_select",{provider:C,model:O}),v.current={provider:C,model:O}},"select"),K=o((C,O=e)=>E(async()=>{let P;for(let R of C.keys)g[R]?.trim()&&(P=await O("image_key",{provider:C.id,name:R,value:g[R]}));if(!P)
return!1;s(P.providers),b({});let _=P.providers.some(R=>R.id===C.id&&rn(R));return _&&m(null),_}),"saveKeys"),B=r?.find(C=>C.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:h,
setAdding:m,keys:g,setKeys:b,error:x,busy:A,run:E,saveKeys:K,chosen:B,others:(r??[]).filter(C=>C!==B),reload:o(()=>k(C=>C+1),"reload"),choose:o(C=>E(async()=>{await M(i,C),u(C)}),"choose"),use:o((C,O=e)=>E(
async()=>(await M(C,s0(await O("image_models",{provider:C})),O),l(C),!0)),"use")}}o(yc,"useImagePicker");function i0({request:e,read:t,onDone:n,onCancel:r}){fn(t);let[s,i]=N(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:h,adding:m,setAdding:g,keys:b,setKeys:x,error:y,busy:A,run:w,saveKeys:S,
chosen:k,others:v,reload:E}=yc({request:e}),M=o(C=>rn(C)?a("button",{type:"button",disabled:A,onClick:o(()=>d(C.id),"onClick"),children:"Use"}):f("span",{children:[!!C.keys.length&&m!==C.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{x({}),g(C.id)},"onClick"),children:"Add key"}),C.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>D.navigate(Ba),"onClick"),children:"Sign in"})]}),
"actions"),K=o(C=>[f("div",{className:"cs-fr-row cs-fr-act",children:[a(pr,{id:C.id,label:C.label}),a("strong",{children:C.label}),M(C)]},C.id),m===C.id&&a(bc,{row:C,keys:b,setKeys:x,busy:A,onSave:o(async()=>{
await S(C)&&d(C.id)},"onSave")},`${C.id}-key`)],"line"),B=o((C,O)=>O.length?[a("div",{className:"cs-fr-group",children:C},C),...O.flatMap(K)]:[],"group");return f("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[f("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(rn).length} ready`})]}),!l&&!y&&a(Xe,{quiet:!0,
children:"Finding image providers…"}),k&&f("div",{className:"cs-fr-one",children:[a(pr,{id:k.id,label:k.label}),f("div",{children:[a("strong",{children:k.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(C=>h(C.target.value),"onChange"),children:(p??[]).map(C=>a("option",{value:C.id,children:xc(C)},C.id))})]}),k&&!!v.length&&f("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${v.length} ${s?"⌄":"›"}`})]}),l&&(s||!k)&&a(
"div",{children:[...B("Ready",v.filter(rn)),...B("Needs setup",v.filter(C=>!rn(C)))]}),y&&a("p",{role:"alert",children:y}),f("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!k||!u,onClick:o(()=>{w(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:"Save"}),y&&a("button",{type:"button",disabled:A,onClick:E,children:"\
Refresh"}),a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"})]})]})}o(i0,"ImagePicker");function a0(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return pt(e,Qn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(a0,"sender");function eo({ctx:e,checks:t=!0}={}){let[
n,r]=N(null),[s,i]=N(""),[l,c]=N(!1),d=de(D.state.connectionId),p=de(D.state.profile),u=L(null),h=L(0),m=Re(async()=>{let S=++h.current;try{let k=await Zi(_e()),v,E;t&&k.data.completed&&k.data.studio_route&&
(v=await pt(k,Mt,{sync:!1}),E=await pt(k,ii)),S===h.current&&(Zr(e,k.data),u.current=k,r({first:k.data,data:v,report:E}),i(""))}catch(k){S===h.current&&i(k.message)}},[t]);I(()=>(u.current=null,r(null),
m(),()=>{h.current++}),[m,d,p]);let g=Re((...S)=>a0(u.current)(...S),[]),b=o(async S=>{c(!0);try{await S(),await m()}catch(k){i(k.message)}finally{c(!1)}},"act"),x=Re(()=>ic(u.current),[]),y=Re(()=>pt(
u.current,di,{},12e4),[]),A=Re((S,k,v)=>pt(u.current,S,k,v),[]);return{state:n,error:s,busy:l,binding:u,connection:d,profile:p,refresh:m,request:g,read:A,act:b,removeTools:y,hold:o(()=>{let S=u.current;
return{request:a0(S),removeTools:o(()=>pt(S,di,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}o(eo,"useStudioSetup");var l0=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
6G1heHAAPQAkAAAO1AAAACBuYW1l","Djgh+gAADvQAAADGcG9zdP+zAFAAAA+8AAAAIAAEAfECvAAFAAAB9AH0AAAASwH0AfQAAAFeAFABaAAAAAAAAAAAAAAAAAAA","AAEAAAAAAAAAAAAAAABOT05FACAAIAB6AyD/OAAAAyAAyAAAAAEAAAAAAtAC0AAAACAAAQ\
AAAAEAAwABAAAADAAEAMAAAAAs","ACAABAAMACAAIQAiACYAJwApACoAKwAsAC0ALgAvADkAOwA9AD8AWgBbAF0AXwB6//8AAAAgACEAIgAmACcAKAAqACsALAAt","AC4ALwAwADoAPQA/AEEAWwBdAF8AYf///+EABgAJAA0AAwAIAAoAB//9////+gAA/+z/8//4\
/+f/wf/c/9v/1/+hAAEAAAAA","AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAHgAtAACwAPAAAxETM1IRUzESMRIxERMzUj","UAFAUKCgoKACgFBQ/YABQP7AAZDwAAADAAAAAAHgAtAACwAPABMAADERIRUzFSMVMxUjFSczNS\
M1MzUjAZBQUFBQ8KCgoKAC","0FDwUPBQUPBQ8AABAAAAAAHgAtAAEwAANREzNSEVMxUjNSMRMzUzFSMVITVQAUBQoKCgoFD+wFACMFBQoKD90KCgUFAAAgAA","AAAB4ALQAAcACwAAMREhFTMRIxUnMxEjAZBQUPCgoALQUP3QUFACMAABAAAAAAHgAtAACwAAMREh\
FSEVMxUjFSEVAeD+wPDw","AUAC0FDwUPBQAAABAAAAAAHgAtAACQAAMREhFSEVMxUjEQHg/sDw8ALQUPBQ/sAAAAEAAAAAAeAC0AATAAA1ETM1IRUzFSM1","IxEzNSM1MxEhNVABQFCgoKBQ8P5wUAIwUFCgoP3Q8FD+cFAAAAEAAAAAAeAC0AALAAAxETMRMxEzES\
MRIxGgoKCgoALQ/sAB","QP0wAUD+wAAAAQAAAAABQALQAAsAADE1MxEjNSEVIxEzFVBQAUBQUFACMFBQ/dBQAAEAAAAAAeAC0AANAAA1NTMVMxEjNSER","IxUhNaCgoAFAUP7AUPDwAjBQ/YBQUAABAAAAAAHgAtAAGwAAMREzFTM1MzUzFSMVIxUjFTMVMxUzFSM1\
IzUjFaBQUKBQUFBQ","UFCgUFAC0PCgUFCgUFBQoFBQoPAAAQAAAAAB4ALQAAUAADERMxEhFaABQALQ/YBQAAEAAAAAAjAC0AATAAAxETMVMxUzNTM1","MxEjESMVIzUjEaBQUFCgoFBQUALQUKCgUP0wAZBQUP5wAAABAAAAAAHgAtAADwAAMREzFTMVMzUzESMRIz\
UjEaBQUKCgUFAC","0FCg8P0wAUBQ/nAAAAIAAAAAAeAC0AALAA8AADURMzUhFTMRIxUhNTMzESNQAUBQUP7AUKCgUAIwUFD90FBQAjAAAAIAAAAA","AeAC0AAJAA0AADERIRUzFSMVIxERMzUjAZBQUPCgoALQUPBQ/sABkPAAAAEAAAAAAeAC0AAXAAA1ETM1IRUz\
ESMVMxUjNSM1","MxEjETMVIzVQAUBQUFCgUFCgUKBQAjBQUP5woFBQ8AFA/dBQUAAAAgAAAAAB4ALQABMAFwAAMREhFTMVIxUjFTMVMxUjNSM1","IxURMzUjAZBQUFBQUKBQUKCgAtBQ8FBQoFBQoPABkPAAAQAAAAAB4ALQABsAADU1MxUzNSM1IzUzNSEVMxUjNS\
MVMxUzFSMV","ITWgoPBQUAFAUKCg8FBQ/sBQoKDwUPBQUKCg8FDwUFAAAQAAAAAB4ALQAAcAABE1IRUjESMRAeCgoAKAUFD9gAKAAAEAAAAA","AeAC0AALAAA1ETMRMxEzESMVITWgoKBQ/sBQAoD9gAKA/YBQUAAAAQAAAAAB4ALQAA8AADURMxEzETMRIxUjFSM1\
IzWgoKBQ","UKBQ8AHg/iAB4P4goFBQoAABAAAAAAIwAtAAEwAAMREzETM1MxUzETMRIzUjNSMVIxWgUFBQoKBQUFAC0P5wUFABkP0wUKCg","UAAAAQAAAAAB4ALQABsAADE1MzUzNSM1IzUzFTM1MxUjFSMVMxUzFSM1IxVQUFBQoKCgUFBQUKCg8FBQUPDw8PBQUF\
Dw8PAA","AAEAAAAAAeAC0AAPAAARNTMVMzUzFSMVIxEjESM1oKCgUFCgUAHg8PDw8FD+cAGQUAAAAQAAAAAB4ALQABcAADE1MzUzNTM1","MzUhNSEVIxUjFSMVIxUhFVBQUFD+wAHgUFBQUAFA8FBQUKBQ8FBQUKBQAAMAAAAAAeAC0AALABEAFwAANREzNSEVMxEj\
FSE1","MzM1IxUjNTM1MzUjUAFAUFD+wFCgUFBQUKBQAjBQUP3QUFDwUKBQoAABAAAAAAFAAtAACwAAMTUzESM1MzUzETMVUFBQoFBQ","AZCgUP2AUAAAAQAAAAAB4ALQABkAADE1MzUzNTM1IxUjNTM1IRUzFSMVIxUjFSEVUFCgoKBQAUBQUKBQAUDwUFDwoKBQUP\
BQ","UKBQAAABAAAAAAHgAtAAEwAAMTUhNSM1MzUhNSEVMxUjFTMVIxUBQPDw/sABkFBQUFBQ8FDwUFDwUPBQAAIAAAAAAeAC0AAP","ABMAADU1MzUzNTM1MxEzFSMVIzUnMzUjUFBQoFBQoFBQUPCgUKBQ/nBQ8PBQUAABAAAAAAHgAtAAEwAANTUzFTMRIREhFSEV",
"MxUzESMVITWgoP7AAeD+wPBQUP7AUKCgAUABQFCgUP7AUFAAAAIAAAAAAeAC0AAPABMAADURMzUhFSMVMxUzFSMVITUzMzUj","UAFA8PBQUP7AUKCgUAIwUFDwUPBQUPAAAAEAAAAAAeAC0AARAAARNSEVIxUjFSMRIxEzNTM1MzUB4FBQUKBQUFACgFDwUFD+","w\
AFAUFCgAAMAAAAAAeAC0AATABcAGwAANTUzNSM1MzUhFTMVIxUzFSMVITUzMzUjNTM1I1BQUAFAUFBQUP7AUKCgoKBQ8FDw","UFDwUPBQUPBQ8AACAAAAAAHgAtAADwATAAARNTM1IRUzESMVITUzNSM1MzM1I1ABQFBQ/sDw8FCgoAGQ8FBQ/dBQUPBQ8AAC","AAA\
AAAHgAtAAEQAVAAARNTM1IRUzFSMVIxUjNTM1IxURNTMVUAFAUFBQoKCgoAHgoFBQ8FBQoPCg/iBQUAAAAgAAAAAAoALQ","AAMABwAAMTUzFScRMxGgoKBQUPAB4P4gAAEAAAAAAKAAUAADAAAxNTMVoFBQAAABAAAAAACgAPAABQAAMTUzFSMVoFDwoFAA","AAEAA\
AGQAKAC0AAFAAARETMVIxWgUAGQAUDwUAACAAABkAGQAtAABQALAAARETMVIxUzETMVIxWgUKCgUAGQAUDwUAFA8FAA","AAEAAAFAAUABkAADAAARNSEVAUABQFBQAAIAAABQAKACgAADAAcAADU1MxUDNTMVoKCgUPDwAUDw8AACAAAAAACgAoAABQAJ","AAAxETM\
VIxUDNTMVoFBQoAFA8FABkPDwAAEAAAAAAeAC0AATAAAxNTM1MzUzNTM1MxUjFSMVIxUjFVBQUFCgUFBQUPBQUFDw","8FBQUPAAAAEAAAAAAUAC0AATAAA1NTM1MzUzFSMVIxUzFTMVIzUjNVBQoFBQUFCgUPDwoFBQoPCgUFCgAAEAAAAAAUAC0AAT","AAAxNTM1M\
zUjNSM1MxUzFTMVIxUjFVBQUFCgUFBQUFCg8KBQUKDwoFAAAAEAAABQAeACgAALAAARNTM1MxUzFSMVIzWgoKCg","oAFAUPDwUPDwAAACAAAAAAHgAtAAHQAhAAA1NTM1IzUzNTMVMxUjFTM1MxEjNSM1IzUjFTMVIzUTMzUjUFBQ8FBQUFBQUFBQ","oPBQUFBQ8KC\
gUFCgoFD+cFCgUPBQUAGQoAAAAQAAAFAB4AKAABsAADU1MzUjNTM1IzUzFTM1MxUjFTMVIxUzFSM1IxVQUFBQ","oKCgUFBQUKCgUKBQUFCgoKCgUFBQoKCgAAIAAADwAeAB4AADAAcAADU1IRUlNSEVAeD+IAHg8FBQoFBQAAEAAAAAAeAAUAAD","AAAxNSEVAeBQU\
AABAAAAAAFAAtAABwAAMREhFSMRMxUBQKCgAtBQ/dBQAAEAAAAAAUAC0AAHAAAxNTMRIzUhEaCgAUBQAjBQ","/TAAAAABAAAAAQAAV1Vtf18PPPUACwPoAAAAAAAAAAAAAAAAAAAAAAAAAAACMALQAAEACAACAAEAAAAAAAEAAAMg/zgAAAKA","AAAAUAIwAAEAAAA\
AAAAAAAAAAAAAAAA5APAAAADwAAACMAAAAjAAAAIwAAACMAAAAjAAAAIwAAACMAAAAjAAAAGQAAACMAAA","AjAAAAIwAAACgAAAAjAAAAIwAAACMAAAAjAAAAIwAAACMAAAAjAAAAIwAAACMAAAAoAAAAIwAAACMAAAAjAAAAIwAAABkAAA","AjAAAAIwAAACMAAAA\
jAAAAIwAAACMAAAAjAAAAIwAAACMAAAAPAAAADwAAAA8AAAAPAAAAHgAAABkAAAAPAAAADwAAACMAAA","AZAAAAGQAAACMAAAAjAAAAIwAAACMAAAAjAAAAGQAAABkAAAAAAAAAAAAAAAAAAAAAAANgAAAHIAAACsAAAA2AAAAQIAAAEo","AAABZAAAAZAAAAG4AAA\
B5gAAAiwAAAJIAAACggAAArQAAALqAAADGgAAA14AAAOgAAAD6AAABAoAAAQ2AAAEaAAABKIAAATo","AAAFGgAABVoAAAWgAAAFyAAABgwAAAZEAAAGfgAABrwAAAb4AAAHLgAAB3oAAAe2AAAH9gAACBgAAAguAAAISAAACGQAAAiQ","AAAIqAAACMoAAAjwAAAJJ\
gAACVwAAAmSAAAJugAAChIAAApYAAAKfAAACpIAAAqyAAAK0gABAAAAOQAiAAMAAAAAAAIAAAAA","AAAAAAAAAAAAAAAAAAAABQBCAAMAAQQJAAEAHgAAAAMAAQQJAAIADgAeAAMAAQQJAAMAHgAsAAMAAQQJAAQAHgBKAAMAAQQJ","AAYAHABoAEgAZQByAG0AcgB\
lAHQAcgBvACAAUABpAHgAZQBsAFIAZQBnAHUAbABhAHIASABlAHIAbQByAGUAdAByAG8AIABQ","AGkAeABlAGwASABlAHIAbQByAGUAdAByAG8AIABQAGkAeABlAGwASABlAHIAbQByAGUAdAByAG8AUABpAHgAZQBsAAAAAwAA","AAAAAP+wAFAAAAAAAAAAAAAAA\
AAAAAAAAAAAAA=="].join("");var wc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${l0}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${ee};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acc\
ent)}
.cs-word{color:var(--ui-text-primary);font-family:${Ye};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${ee}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0\
}
.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${ee};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--\
ui-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${ee};letter-spacing:.12em;text-transform:uppercase}.cs-fa\
cts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${ee};letter-spacing:.1em;padding:\
10px;
text-align:center;text-transform:uppercase}`;var c0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${ee}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var LC={firmware:e0,devmode:t0,devicecli:n0,hardware:r0};function Nu({ctx:e}){let[t,n]=N(!1),[r,s]=N(!1),[i,l]=Ji(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:m,refresh:g,request:b,read:x,
act:y,removeTools:A,restartNeeded:w}=eo({ctx:e});I(()=>{n(!1),s(!1)},[h,m]);let S=u.current,k=S?.data.studio_route?Ua(S.route,()=>u.current===S&&_o(S)):void 0,v={data:c?.data,refetch:g},E={data:c?.report},
M=(c?.report?.components??[]).filter(B=>B.detected),K=Xi({backend:c?.data?"ok":"checking",status:v,doctor:E,memory:i});return f("section",{className:"cs-maintenance",children:[a("style",{children:wc+c0+
Io}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(
B=>`${B.label??B.id} ${B.detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:p,onClick:o(()=>{y(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Chec\
k again"}),c?.first.state==="repair"&&a(U,{disabled:p,onClick:o(()=>{y(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),Jr(c?.first)&&a(U,{disabled:p,onClick:o(()=>{y(()=>b("repair_p\
rofile",{},24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&f("div",{children:[t?a(gc,{ctx:e,request:b,read:x,restartNeeded:w,skipOnLeave:!0,onDone:o(()=>{
n(!1),g()},"onDone")}):a(U,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(i0,{request:b,read:x,onDone:o(()=>{s(!1),
g()},"onDone"),onCancel:o(()=>s(!1),"onCancel")}):a(U,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(o0,{status:v,removeTools:A}),f("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...K.filter(B=>B.hardware).map(B=>f("section",{children:[a("h4",{children:B.title}),a(LC[B.id],{ctx:e,step:B,status:v,update:l,chat:k})]},
B.id))]})]})]})}o(Nu,"SetupSettings");function d0({status:e}){let t=e.data?.profile,[n,r]=N(!1),[s,i]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await au(t),D.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(St,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Xe,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(Xe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(d0,"StudioNeeded");function p0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(p0,"blockRetainedControls");function FC(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Qd(e)||p0(e)}o(FC,"blockRetainedKeys");function u0({shell:e}){if(!e.preparing)return a(zC,{shell:e});let t=We(e.ctx,"buildModel"),n=t?.model&&e.preparing.
provider_ids?.includes(t.provider);return a("div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Sr,{id:"platformer"}),a(Ya,{draftFocus:e.draftFocus,picker:n&&a("sp\
an",{className:"cs-chip",children:[t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(u0,"Build");function zC({shell:e}){let t=pe(()=>e.gameList.filter(s=>!Pt(s)),[e.gameList]);if(!e.retainingBuild&&
!xt()&&!e.ambientStudio)return a(d0,{status:e.status},"studio-needed");let n=a(Ry,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&
!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
p0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?FC:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(zC,"ConnectedBuild");var na=new Map,to=null,jC=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Bu(){to=null;let e=[...na];na.clear();
for(let[t,n]of e){Le(t,s=>n.reduce(ug,s));let r=Ge.get()[t];r&&!r.busy&&r.heldPick&&nr(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&hs(t)}}o(Bu,"flushChat\
Events");function UC(e,t){let n=na.get(e);if(n?n.push(t):na.set(e,[t]),!jC.has(t.type)){to&&to.cancel(),Bu();return}if(!to)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Bu);to={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Bu,50);to={cancel:o(()=>clearTimeout(s),"cancel")}}}o(UC,"queueChatEvent");var WC=Cn();
function f0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;fg();let n=WC(e,()=>{mg(),to?.cancel(),to=null,na.clear(),Yh()});if(t)for(let r of $h)n.add(t(r,
s=>{if(!n.active())return;let i=Vt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Bi(i);return}UC(i,s)}}))}o(f0,"watchBuildChats");var m0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
;gap:8px;
margin:0 clamp(14px,3cqi,28px) 16px;max-width:var(--cs-b-width);padding:9px 9px 9px 14px;width:calc(100% - 2 * clamp(14px,3cqi,28px))}.cs-b-comp.asking{gap:4px;padding:10px 10px 8px 12px}.cs-b-comp:fo\
cus-within{
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 60%,var(--ui-stroke-secondary))}.cs-b-comp textarea{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;font-size:13\
.5px;
line-height:1.5;max-height:200px;min-height:22px;outline:none;padding:4px 0;resize:none}.cs-b-send,.cs-b-stop{align-items:center;appearance:none;border:0;border-radius:50%;cursor:pointer;display:inlin\
e-flex;
flex:none;height:30px;justify-content:center;transition:opacity .15s ease,transform .1s ease;width:30px}.cs-b-send{background:var(--ui-accent);color:white}.cs-b-send:disabled{background:var(--ui-bg-qu\
aternary);
color:var(--ui-text-quaternary);cursor:default}.cs-b-send:not(:disabled):active,.cs-b-stop:active{transform:scale(.94)}.cs-b-stop{background:var(--ui-text-primary)}.cs-b-stop i{background:var(--ui-bg-\
editor);
border-radius:2px;height:10px;width:10px}.cs-b-status{align-items:center;animation:cs-b-in .18s ease-out;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;font-size:12px;ga\
p:8px;
margin:-1px -1px 0 -6px;padding:0 0 8px}.cs-b-status b{color:var(--ui-text-primary);font-weight:600}.cs-b-status.wait b{color:var(--ui-yellow)}.cs-b-status.stuck b{color:var(--ui-red)}.cs-b-pulse{anim\
ation:cs-b-pulse
1.6s infinite;background:var(--ui-green);border-radius:50%;flex:none;height:7px;width:7px}.cs-b-pulse.wait{animation-name:cs-b-pulse-y;background:var(--ui-yellow)}.cs-b-pulse.off{animation:none;backgr\
ound:var(--ui-text-quaternary)}
@keyframes cs-b-pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--ui-green) 55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@keyframes cs-b-pulse-y{0%{box-shadow:0 0 0 0 color-mix(in srg\
b,var(--ui-yellow)
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}`;var h0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var g0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
inline-flex;
font:inherit;font-size:12px;gap:6px;max-width:100%;min-width:0;padding:4px 8px 4px 5px;transition:background .12s ease,color .12s ease;white-space:nowrap}.cs-b-mp-chip:hover,.cs-b-mp-chip.open{backgro\
und:var(--ui-bg-quaternary);
color:var(--ui-text-primary)}.cs-b-mp-chip.open{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-mp-chip:disabled{cursor:default;opacity:.55}.cs-b-mp-chip.warn{color:var(--ui-yellow)}.cs-b-\
mp-name{
overflow:hidden;text-overflow:ellipsis}.cs-b-mp-dot{color:var(--ui-text-quaternary)}.cs-b-mp-next{border:1px solid color-mix(in srgb,var(--ui-accent) 50%,transparent);border-radius:4px;color:var(--ui-\
accent);
font-size:10px;line-height:15px;padding:0 5px}.cs-b-mp-mark{align-items:center;background:color-mix(in srgb,var(--ui-accent) 22%,var(--ui-bg-quaternary));border-radius:4px;color:var(--ui-text-primary)\
;
display:inline-flex;flex:none;font:800 9px/1 var(--dt-font-sans, inherit);height:16px;justify-content:center;width:16px}.cs-b-logo{align-items:center;background:none;display:inline-flex;justify-conten\
t:center}
.cs-b-logo img{display:block;max-height:100%;max-width:100%;object-fit:contain}.cs-b-logo.plate{background:var(--ui-text-primary);border-radius:4px;padding:2px}.cs-b-mp-pmark{display:inline-flex}.cs-b\
-mp-pmark.cs-b-logo{
height:18px;width:18px}.cs-b-mp-glyph.cs-b-logo{height:14px}.cs-b-mp-bolt{align-items:center;color:var(--ui-yellow);display:inline-flex;flex:none}.cs-b-mp-pop{animation:cs-b-in .14s ease-out;backgroun\
d:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;left:0;max-width:calc(100vw - 24px);overflow:\
hidden;
position:absolute;top:calc(100% + 6px);width:560px;z-index:30}.cs-b-mp-pop.up{bottom:calc(100% + 8px);top:auto}.cs-b-mp-body{display:flex;height:304px;min-height:0}.cs-b-mp-rail{align-items:center;bor\
der-right:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;flex-direction:column;gap:4px;overflow-y:auto;padding:8px 0;scrollbar-width:none;width:46px}.cs-b-mp-tile{align-items:center;appearance:none;back\
ground:transparent;
border:0;border-radius:7px;color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;font:800 12px/1 var(--dt-font-sans, inherit);height:30px;justify-content:center;position:relative;width:3\
0px}
.cs-b-mp-tile:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-mp-tile[aria-pressed=true]{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-mp-tile[aria-\
pressed=true]::before{
background:var(--ui-accent);border-radius:0 2px 2px 0;content:"";height:18px;left:-8px;position:absolute;top:6px;width:2px}.cs-b-mp-sep{background:var(--ui-stroke-tertiary);flex:none;height:1px;margin\
:2px
0;width:22px}.cs-b-mp-models{display:flex;flex:1;flex-direction:column;min-width:0}.cs-b-mp-search{align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);color:var(--ui-text-quaternary)\
;
display:flex;gap:8px;margin:8px 10px 2px;padding:5px 6px}.cs-b-mp-search:focus-within{border-bottom-color:var(--ui-accent)}.cs-b-mp-search input{background:transparent;border:0;color:var(--ui-text-pri\
mary);
flex:1;font:inherit;font-size:13px;min-width:0;outline:none}.cs-b-mp-head{color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font-size:11px;gap:0 5px;min-width:0;padding:6px 16px 2px}.cs-b-mp\
-head
b{color:var(--ui-text-secondary);font-weight:600;min-width:0;overflow-wrap:anywhere}.cs-b-mp-head span{white-space:nowrap}.cs-b-mp-list{display:flex;flex:1;flex-direction:column;gap:1px;min-height:0;-\
webkit-mask-image:linear-gradient(black
calc(100% - 28px),transparent);mask-image:linear-gradient(black calc(100% - 28px),transparent);overflow-y:auto;overscroll-behavior:contain;padding:4px 8px 24px}.cs-b-mp-list>.cs-faint{margin:0;padding\
:10px
8px}.cs-b-mp-group{color:var(--ui-text-quaternary);flex:none;font:700 9.5px/1.3 var(--dt-font-mono, ui-monospace, monospace);letter-spacing:.12em;padding:8px 8px 3px;text-transform:uppercase}.cs-b-mp-\
item{
align-items:center;border-radius:7px;display:flex;flex:none;min-width:0}.cs-b-mp-item:hover{background:var(--ui-bg-quaternary)}.cs-b-mp-item.on{background:color-mix(in srgb,var(--ui-accent) 12%,transp\
arent)}
.cs-b-mp-row{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-primary);cursor:pointer;display:flex;flex:1;font:inherit;font-size:13px;gap:8px;min-width:0;padding:\
6px
4px 6px 8px;text-align:left}.cs-b-mp-glyph{color:var(--ui-text-quaternary);flex:none;font:800 10px/1 var(--dt-font-sans, inherit);text-align:center;width:16px}.cs-b-mp-label{min-width:0;overflow-wrap:\
anywhere}
.cs-b-mp-tag{border:1px solid var(--ui-stroke-secondary);border-radius:4px;color:var(--ui-text-tertiary);flex:none;font-size:10px;line-height:15px;padding:0 5px}.cs-b-mp-tick{align-items:center;border\
:1px
solid var(--ui-stroke-secondary);border-radius:4px;color:var(--ui-bg-secondary);display:inline-flex;flex:none;height:14px;justify-content:center;width:14px}.cs-b-mp-row[aria-selected=true] .cs-b-mp-ti\
ck{
background:var(--ui-accent);border-color:var(--ui-accent)}.cs-b-mp-row:disabled{cursor:default;opacity:.45}.cs-b-mp-check{color:var(--ui-text-secondary);display:inline-flex;flex:none}.cs-b-mp-label.tw\
o{
display:flex;flex-direction:column;white-space:normal}.cs-b-mp-label.two>span{overflow-wrap:anywhere}.cs-b-mp-from{color:var(--ui-text-quaternary);font-size:11px;line-height:1.3}.cs-b-mp-star{align-it\
ems:center;
appearance:none;background:transparent;border:0;border-radius:5px;color:var(--ui-text-quaternary);cursor:pointer;display:inline-flex;flex:none;height:24px;justify-content:center;margin-right:4px;opaci\
ty:0;
width:24px}.cs-b-mp-item:hover .cs-b-mp-star,.cs-b-mp-item.on .cs-b-mp-star,.cs-b-mp-star:focus-visible,.cs-b-mp-item.starred .cs-b-mp-star{opacity:1}.cs-b-mp-star:hover{color:var(--ui-text-primary)}.\
cs-b-mp-item.starred
.cs-b-mp-star{color:var(--ui-yellow)}.cs-b-mp-effort{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;flex-direction:column;min-height:0;padding:8px 0 0;width:172px}.cs-b-mp-ehea\
d{
align-items:baseline;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size:12px;gap:0 8px;padding:5px 14px 6px}.cs-b-mp-emodel{color:var(--ui-text-quaternary);font-size:11px;margin-left:\
auto;
min-width:0;overflow-wrap:anywhere;text-align:right}.cs-b-mp-levels{display:flex;flex-direction:column}.cs-b-mp-levels button{align-items:center;appearance:none;background:transparent;border:0;color:v\
ar(--ui-text-primary);
cursor:pointer;display:flex;font:inherit;font-size:13px;justify-content:space-between;padding:5px 14px;text-align:left;white-space:nowrap}.cs-b-mp-levels button:hover:not(:disabled){background:var(--u\
i-bg-quaternary)}
.cs-b-mp-levels button[aria-checked=true]{background:color-mix(in srgb,var(--ui-accent) 10%,transparent)}.cs-b-mp-levels button:disabled{color:var(--ui-text-quaternary);cursor:default}.cs-b-mp-enote{b\
order-top:1px
solid var(--ui-stroke-tertiary);color:var(--ui-text-tertiary);font-size:11px;line-height:1.35;margin-top:auto;padding:8px 14px 10px}.cs-b-mp-enote b{color:var(--ui-text-primary);display:block;font-siz\
e:12px;
font-weight:500}.cs-b-mp-bar{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);display:flex;gap:10px;min-height:44px;padding:7px 10px}.cs-b-seg{background:var(--ui-bg-quaternary);borde\
r-radius:8px;
display:flex;gap:2px;padding:2px}.cs-b-seg button{align-items:center;appearance:none;background:transparent;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;\

font:inherit;font-size:12px;gap:4px;padding:4px 10px;transition:background .12s ease,color .12s ease;white-space:nowrap}.cs-b-seg button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-b-seg but\
ton[aria-checked=true]{
background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary)}.cs-b-seg button.cs-b-mp-fast[aria-checked=true]{box-shadow:inset 0 0 0 1px color-m\
ix(in
srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-yellow)}.cs-b-seg button:disabled{cursor:default;opacity:.5}.cs-b-mp-manage{align-items:center;appearance:none;background:transparent;border:0;bor\
der-radius:6px;
color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;gap:4px;padding:4px 6px;white-space:nowrap}.cs-b-mp-manage:hover{background:var(--ui-bg-quaternary);color:v\
ar(--ui-text-primary)}
.cs-b-mp-held{color:var(--ui-text-tertiary);font-size:11.5px;white-space:nowrap}.cs-b-mp-confirm{align-items:center;background:color-mix(in srgb,var(--ui-yellow) 10%,var(--ui-bg-secondary));border-bot\
tom:1px
solid var(--ui-stroke-tertiary);display:flex;font-size:12px;gap:8px;padding:8px 12px}.cs-b-mp-pop.narrow .cs-b-mp-effort{width:120px}.cs-b-mp-pop.narrow .cs-b-mp-emodel{display:none}.cs-b-mp-pop.tiny \
.cs-b-mp-body{
flex-wrap:wrap;height:auto}.cs-b-mp-pop.tiny .cs-b-mp-rail,.cs-b-mp-pop.tiny .cs-b-mp-models{height:250px}.cs-b-mp-pop.tiny .cs-b-mp-effort{border-left:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex-basis:100%;padding:4px 8px 8px;width:auto}.cs-b-mp-pop.tiny .cs-b-mp-ehead{padding:4px 6px}.cs-b-mp-pop.tiny .cs-b-mp-levels{flex-direction:row;flex-wrap:wrap;gap:2px}.cs-b-mp-pop.tiny .cs-b-mp-l\
evels
button{border-radius:6px;gap:4px;justify-content:center;padding:4px 8px}.cs-b-comp-row{align-items:center;display:flex;gap:8px;min-width:0}@container (max-width: 560px){.cs-b-mp-name,.cs-b-mp-dot{disp\
lay:none}}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inher\
it;
font-size:12px;padding:0}`;var b0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
-text-primary);
cursor:pointer;display:inline-flex;gap:8px;margin-left:-8px;min-width:0;padding:3px 8px;transition:background .12s ease}.cs-b-sw:hover,.cs-b-sw.open{background:var(--ui-bg-quaternary)}.cs-b-sw h2{marg\
in:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-sw>.codicon{color:var(--ui-text-tertiary)}.cs-b-sw-pop{animation:cs-b-in .14s ease-out;background:linear-gradient(var(--ui-bg-secondary)\
,var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:2px;left:-8px;max-width:calc(100vw - 24px\
);
padding:6px;position:absolute;top:calc(100% + 6px);width:340px;z-index:30}.cs-b-sw-pop>.cs-eyebrow{padding:8px 8px 2px}.cs-b-sw-list{display:flex;flex-direction:column;gap:2px;max-height:min(60svh,460\
px);
overflow-y:auto;overscroll-behavior:contain}.cs-b-sw-pop .cs-b-game{outline:none;width:100%}.cs-b-sw-new{color:var(--ui-accent)}.cs-b-sw-thumb{align-items:center;aspect-ratio:160 / 144;background:var(\
--ui-bg-quaternary);
border-radius:4px;color:var(--ui-text-tertiary);display:inline-flex;flex:none;font-size:0;height:28px;image-rendering:pixelated;justify-content:center;object-fit:cover;overflow:hidden;width:auto}.cs-b\
-sw-thumb.add{
background:transparent;border:1px dashed var(--ui-stroke-secondary);color:var(--ui-accent)}.cs-b-sw-key{color:var(--ui-text-quaternary);flex:none;font:600 10px var(--dt-font-mono, ui-monospace, monosp\
ace);
margin-left:4px}.cs-b-sw-empty{margin:0;padding:8px}.cs-b-sw-pop.lib{width:400px}.cs-b-sw-thumb.edit{background:transparent;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-accent)\
}
.cs-b-sw-go{color:var(--ui-text-tertiary);flex:none}.cs-b-sw-back{align-items:center;appearance:none;background:transparent;border:0;border-radius:6px;color:var(--ui-text-primary);cursor:pointer;displ\
ay:flex;
font:inherit;font-weight:600;gap:8px;outline:none;padding:6px 8px;text-align:left}.cs-b-sw-back>.codicon{color:var(--ui-text-tertiary)}.cs-b-sw-back:hover,.cs-b-sw-back:focus-visible{background:var(--\
ui-bg-quaternary)}
.cs-b-sw-search{align-items:center;background:var(--ui-bg-editor);border-radius:7px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-quaternary);display:flex;gap:8px;margin:2p\
x
2px 4px;padding:6px 9px}.cs-b-sw-search:focus-within{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-sw-search input{background:transparent;border:0;color:var(--ui-text-primary);flex:1;font:inherit;\

font-size:12.5px;min-width:0;outline:none}.cs-b-sw-pop .cs-b-game .go{color:var(--ui-accent);flex:none;font-size:11.5px;opacity:0}.cs-b-sw-pop .cs-b-game:hover .go,.cs-b-sw-pop .cs-b-game:focus-visibl\
e
.go{opacity:1}.cs-b-sw-foot{border-top:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-quaternary);font-size:11px;margin:4px 0 0;padding:7px 8px 3px}.cs-b-needs{appearance:none;background:var(\
--ui-yellow);
border:0;border-radius:999px;color:var(--ui-bg-editor);cursor:pointer;flex:none;font:700 11px/18px inherit;padding:0 9px;white-space:nowrap}.cs-b-others{align-items:center;color:var(--ui-text-tertiary\
);
display:inline-flex;flex:none;font-size:11.5px;gap:6px;white-space:nowrap}.cs-b-otherdot{background:var(--ui-accent);border-radius:50%;box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-accent) 25%,trans\
parent);
flex:none;height:7px;width:7px}.cs-b-ctx{animation:cs-b-in .1s ease-out;background:linear-gradient(var(--ui-bg-tertiary, var(--ui-bg-secondary)),var(--ui-bg-tertiary, var(--ui-bg-secondary))),var(--ui\
-bg-editor);
border-radius:8px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;min-width:180px;padding:4px;position:a\
bsolute;
z-index:40}.cs-b-ctx button{align-items:center;appearance:none;background:transparent;border:0;border-radius:5px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;font-size:12px;\

gap:8px;outline:none;padding:6px 9px;text-align:left}.cs-b-ctx button:hover:not(:disabled),.cs-b-ctx button:focus-visible{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-ctx butt\
on.danger{
color:var(--ui-red)}.cs-b-ctx button:disabled{cursor:default;opacity:.45}.cs-b-ctx hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);margin:3px 2px}.cs-b-pill{align-items:center;border-radius\
:999px;
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);display:inline-flex;flex:none;font-size:11.5px;gap:6px;padding:2px 10px;white-space:nowrap}.cs-b-pill-dot{background\
:currentColor;
border-radius:50%;flex:none;height:7px;width:7px}.cs-b-pill.good{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-green) 35%,transparent);color:var(--ui-green)}.cs-b-pill.warn{box-shadow:inset 0 \
0
0 1px color-mix(in srgb,var(--ui-yellow) 35%,transparent);color:var(--ui-yellow)}.cs-b-pill.bad{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-red) 40%,transparent);color:var(--ui-red)}.cs-b-pi\
ll.busy{
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 40%,transparent);color:var(--ui-accent);font-variant-numeric:tabular-nums}.cs-b-pill .cs-b-spin{height:8px;width:8px}.cs-b-sw-pop.cs-b-bui\
lds{
left:auto;right:0;width:420px}.cs-b-brow{align-items:center;border-radius:8px;display:flex;gap:10px;padding:7px 8px}.cs-b-brow.on{background:var(--ui-bg-quaternary)}.cs-b-brow .cs-col{gap:0;min-width:\
0}
.cs-b-brow b{font-size:12.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-brow small{color:var(--ui-text-quaternary);font-size:11px}.cs-b-brow-acts{display:flex;fle\
x:none;
gap:4px}`;var x0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
isplay:flex;
flex:none;gap:10px;height:50px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(--u\
i-stroke-secondary);
color:var(--ui-text-tertiary);cursor:default;display:inline-flex;font-size:11px;gap:5px;margin-left:10px;min-width:0;overflow:hidden;padding:1px 9px 1px 7px;white-space:nowrap}.cs-top-profile>.codicon\
{
flex:none}.cs-b-body{display:flex;flex:1;flex-direction:column;min-height:0;position:relative}.cs-b-txwrap{display:flex;flex:1;flex-direction:column;min-height:0;position:relative}.cs-b-tx{flex:1;-web\
kit-mask-image:linear-gradient(transparent,black
18px);mask-image:linear-gradient(transparent,black 18px);min-height:0;overflow-anchor:none;overflow-y:auto;overscroll-behavior:contain;scrollbar-gutter:stable}.cs-b-chat{--cs-b-width: 56rem}.cs-b-col{\

box-sizing:border-box;display:flex;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 2 * clamp(14px,3cqi,28px));padding:22px clamp(14px,3cqi,28px) 18px;width:100%}.cs-b-earlier{di\
splay:flex;
justify-content:center}.cs-b-turn{display:flex;flex-direction:column;gap:14px;min-width:0}.cs-b-turn+.cs-b-turn,.cs-b-turn+.cs-b-user,.cs-b-earlier{margin-block-start:18px}.cs-b-turn:not([data-live]){\

contain:layout style}.cs-b-user{align-self:flex-end;animation:cs-b-in .18s ease-out;background:var(--ui-bg-quaternary);border-radius:16px 16px 4px 16px;display:flex;flex-direction:column;gap:6px;line-\
height:1.55;
max-width:min(78%,640px);overflow-wrap:anywhere;padding:9px 14px;white-space:pre-wrap}.cs-b-user.queued{background:transparent;border:1px dashed var(--ui-stroke-secondary);color:var(--ui-text-secondar\
y)}
.cs-b-qlabel{color:var(--ui-text-quaternary);font-size:11px}.cs-b-her{animation:cs-b-in .2s ease-out;display:flex;flex-direction:column;gap:10px;min-width:0}.cs-b-who{color:var(--ui-text-quaternary);f\
ont-size:11.5px}
.cs-b-agent{color:var(--ui-text-primary);line-height:1.65;min-width:0;overflow-wrap:anywhere}.cs-b-user,.cs-b-agent,.cs-b-card p,.cs-b-qt{-webkit-user-select:text;user-select:text}.cs-b-agent .aui-md \
:where(p,
[data-tool-media-paragraph]){margin-block:var(--paragraph-gap, 0.7rem) 0}.cs-b-agent .aui-md>:first-child{margin-top:0}.cs-b-agent .aui-md [data-slot=aui_markdown-image] img{margin:0}@keyframes cs-b-i\
n{from{
opacity:0;transform:translateY(4px)}}`;var y0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
;display:flex;
flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-hp-edge{bottom:0;cursor:col-resize;left:-4px;position:absolute;top:0;touch-action:none;width:7px;z-index:2}.cs-b-hp-edge::after{b\
ackground:var(--ui-accent);
bottom:0;content:"";left:3px;opacity:0;position:absolute;top:0;transition:opacity .12s;width:2px}.cs-b-hp-edge:hover::after,.cs-b-hp-edge:focus-visible::after,.cs-b-hp-edge[data-dragging]::after{opaci\
ty:1}
.cs-b-hp-edge:focus-visible{outline:none}.cs-b:has(.cs-b-hp-edge[data-dragging]){cursor:col-resize;user-select:none;-webkit-user-select:none}.cs-b-hp-panel-head{align-items:center;border-bottom:1px so\
lid
var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${50}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance:none;\

background:none;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;padding:4px}.cs-b-hp-x:hover{color:var(--ui-text-primary)}.cs-b-hp-panel-body{display:flex;f\
lex:1;
flex-direction:column;gap:12px;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px}.cs-b-hp-task{background:var(--ui-bg-quaternary);border-radius:10px;color:var(--ui-text-secondary);\

font-size:12px;line-height:1.55;overflow-wrap:anywhere;padding:9px 12px;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-b-hp-task b{color:var(--ui-text-tertiary);display:block;font-\
size:10.5px;
font-weight:600;letter-spacing:.04em;margin-bottom:3px;text-transform:uppercase}.cs-b-hp-steps{display:flex;flex-direction:column;gap:2px}.cs-b-hp-panel-foot{align-items:center;border-top:1px solid va\
r(--ui-stroke-tertiary);
color:var(--ui-text-tertiary);display:flex;font-size:11.5px;gap:10px;padding:10px 16px}@container (max-width: 760px){.cs-b[data-helper]{grid-template-columns:minmax(0,1fr)}.cs-b[data-helper]>.cs-b-cha\
t{
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var w0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
3cqi,28px);
width:100%}.cs-b-new .cs-title{margin:0;text-align:center}.cs-b-new .cs-b-comp{margin:0;max-width:none;width:100%}.cs-b-new .cs-b-comp textarea{max-height:220px;min-height:66px}.cs-b-opts{display:grid\
;
gap:10px;grid-template-columns:1fr 1fr}@container (max-width: 560px){.cs-b-opts{grid-template-columns:1fr}}.cs-b-opt{align-items:flex-start;background:transparent;border:0;box-shadow:inset 0 0 0 1px v\
ar(--ui-stroke-secondary);
color:inherit;cursor:pointer;display:flex;font:inherit;gap:10px;padding:12px 14px;text-align:left}.cs-b-opt:hover{box-shadow:inset 0 0 0 1px var(--ui-stroke-primary, var(--ui-text-tertiary))}.cs-b-opt\
:focus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 8%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-opt-dot{border-radius\
:50%;
box-shadow:inset 0 0 0 1px var(--ui-text-tertiary);flex:none;height:12px;margin-top:3px;width:12px}.cs-b-opt.on .cs-b-opt-dot{background:radial-gradient(var(--ui-accent) 42%,transparent 48%);box-shado\
w:inset
0 0 0 1px var(--ui-accent)}.cs-b-opt b{color:var(--ui-text-primary);display:block;font-size:13.5px;font-weight:600}.cs-b-opt span span{color:var(--ui-text-tertiary);display:block;font-size:12.5px;line\
-height:1.45;
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${ee};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase\
}
.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var v0=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${Ye};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
accent)}
.cs-pc-row{align-items:center;display:flex;font-size:12.5px;gap:6px;justify-content:space-between;padding:10px 0}.cs-pc-row+.cs-pc-row{border-top:1px solid var(--ui-stroke-tertiary)}.cs-pc-row:last-ch\
ild{
padding-bottom:0}.cs-pc-name{font-weight:600;line-height:1.4;min-width:0;overflow-wrap:anywhere}.cs-pc-name span{color:var(--ui-text-tertiary);display:block;font-size:11.5px;font-weight:400}.cs-pc-cap\
s{
display:grid;flex:none;gap:4px;max-width:100%}.cs-pc-caps>div{display:flex;flex-wrap:wrap;gap:3px}.cs-pc-caps kbd{background:var(--ui-bg-tertiary);border:1px solid var(--ui-stroke-secondary);border-bo\
ttom-width:2px;
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${ee};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
border-color:var(--ui-accent);color:white;transform:translateY(1px)}.cs-ip:not(.narrow) .cs-pc-row:has(.cs-pc-pad){flex-direction:column;text-align:center}.cs-ip:not(.narrow) .cs-pc-caps:has(.cs-pc-pa\
d){
display:flex;gap:12px}.cs-ip:not(.narrow) .cs-pc-caps .cs-pc-pad{display:grid;gap:2px;grid-template-columns:repeat(3,21px)}.cs-ip:not(.narrow) .cs-pc-pad kbd:nth-child(2){grid-area:1 / 2}.cs-ip:not(.n\
arrow)
.cs-pc-pad kbd:first-child{grid-area:2 / 1}.cs-ip:not(.narrow) .cs-pc-pad kbd:nth-child(3){grid-area:2 / 2}.cs-ip:not(.narrow) .cs-pc-pad kbd:last-child{grid-area:2 / 3}.cs-ip-stage+.cs-pc.stacked{ali\
gn-items:safe
center;contain:size;overflow-y:auto}.cs-pc.stacked .cs-pc-heading{border:0;padding-bottom:8px}.cs-pc.stacked .cs-pc-row{flex-wrap:wrap;font-size:13px;gap:6px;padding-top:12px}.cs-pc.stacked .cs-pc-row\
:has(.cs-pc-pad){
align-items:stretch;text-align:left}.cs-pc.stacked .cs-pc-caps:has(.cs-pc-pad){flex-wrap:wrap;gap:8px;justify-content:space-between}.cs-pc.stacked kbd{height:auto;min-height:23px;overflow-wrap:anywher\
e}
.cs-pc-action{color:var(--ui-text-secondary);flex-basis:100%;line-height:1.4;overflow-wrap:anywhere;text-wrap:pretty}.cs-ip.narrow .cs-pc{border:0;border-top:1px solid var(--ui-stroke-tertiary);paddin\
g:10px;
width:100%}.cs-ip.narrow .cs-pc-heading{display:none}.cs-ip.narrow .cs-pc-inner{display:flex;flex-wrap:wrap;gap:8px 14px;justify-content:space-evenly}.cs-ip.narrow .cs-pc-row{border:0;flex-direction:c\
olumn-reverse;
font-size:11.5px;gap:4px;padding:0;text-align:center}.cs-ip.narrow .cs-pc-caps{display:flex;gap:7px}.cs-ip.narrow .cs-pc-caps .cs-pc-pad:last-child kbd:nth-child(2){order:-1}.cs-ip.narrow .cs-pc-caps \
kbd{
height:21px;min-width:18px;padding:0 3px}.cs-pt-footer,.cs-pt-row,.cs-pt-entry{align-items:center;display:flex;gap:8px}.cs-pt-footer,.cs-pt-row{flex-wrap:wrap}.cs-pt-footer,.cs-pt-panel{background:var\
(--ui-bg-secondary);
border:0;border-top:1px solid var(--ui-stroke-tertiary);margin:0;min-width:0;padding:10px 14px}.cs-pt-footer .cs-b-pm-btn,.cs-pt-panel .cs-b-pm-btn,.cs-pt-editor .cs-b-pm-btn,.cs-pt-panel .cs-b-link,.\
cs-pt-footer
.cs-b-link{align-items:center;display:inline-flex;gap:6px}.cs-pt-note{color:var(--ui-text-secondary);flex:1 1 110px;font-size:12px;overflow-wrap:anywhere}.cs-pt-note+.cs-grow{display:none}.cs-pt-badge\
{
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${ee};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-m\
argin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${ee}}.cs-pt-question{font-size:14.5px;font-weight:600\
;
line-height:1.4;overflow-wrap:anywhere}.cs-pt-panel .cs-b-sugg-chip{font-size:12.5px;overflow-wrap:anywhere;padding:6px 12px}.cs-pt-panel .cs-b-sugg-chip[aria-pressed=true]{background:color-mix(in srg\
b,var(--ui-accent)
15%,transparent);border:1px solid var(--ui-accent);color:var(--ui-text-primary)}.cs-pt-entry{background:var(--ui-bg-editor);border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);padd\
ing:8px
10px}.cs-pt-entry:focus-within{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-pt-entry textarea{background:none;border:0;color:inherit;flex:1;font:inherit;min-width:0;outline:none;padding:0;resize:ve\
rtical}
.cs-pt-thumb{flex:none;position:relative;width:50px}.cs-pt-thumb img,.cs-pt-image img{border-radius:5px;display:block;image-rendering:pixelated;width:100%}.cs-pt-answer{border-bottom:1px solid var(--u\
i-stroke-tertiary);
padding:10px 0}.cs-pt-answer .cs-grow{min-width:80px;overflow-wrap:anywhere;white-space:pre-wrap}.cs-pt-list{max-height:260px;overflow-y:auto}.cs-pt-list .cs-b-pm-eyebrow{display:block;margin:10px 0 5\
px}
.cs-pt-check{align-items:center;background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;gap:8px;justify-content:space-between;overflow-wrap:a\
nywhere;
padding:7px;text-align:left;width:100%}.cs-pt-check:hover{background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-stage.marking{position:relative}.cs-ip-stage.marking .cs-ip-screen{visibi\
lity:hidden}
.cs-pt-editor{align-items:center;container-type:size;background:var(--ui-bg-editor);display:flex;flex-direction:column;gap:12px;inset:0;justify-content:center;padding:12px;position:absolute}.cs-pt-ima\
ge{
aspect-ratio:10 / 9;background:transparent;border:0;cursor:crosshair;display:block;padding:0;position:relative;width:min(100cqw,calc((100cqh - 48px) * 10 / 9))}.cs-pt-pin{background:color-mix(in srgb,\
var(--ui-accent)
15%,transparent);border:2px solid white;border-radius:4px;box-shadow:0 0 0 2px var(--ui-accent);height:8%;left:50%;pointer-events:none;position:absolute;top:50%;transform:translate(-50%,-50%);width:7.\
2%}
.cs-pt-pin .cs-ip-n{box-shadow:0 0 0 1px white;position:absolute;right:-10px;top:-10px}.cs-pt-thumb .cs-pt-pin{background:var(--ui-accent);border-radius:50%;height:8px;width:8px}.cs-pt-thumb .cs-ip-n{\

display:none}@container (max-width: 460px){.cs-ip-bar .cs-b-bn,.cs-ip-bar .cs-ip-sep{display:none}.cs-ip-bar{gap:1px;padding-left:8px}.cs-ip-bar .cs-ip-btn{padding:0 5px}.cs-pt-panel,.cs-pt-footer{pad\
ding:10px}
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var k0=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
:0;border-radius:8px;
cursor:pointer;display:block;overflow:hidden;padding:0;width:100%}.cs-b-pc-screen:disabled{cursor:default;opacity:.62}.cs-b-pc-img{aspect-ratio:160 / 144;display:block;image-rendering:pixelated;object\
-fit:cover;
width:100%}.cs-b-pc-go{align-items:center;appearance:none;backdrop-filter:blur(6px);background:color-mix(in srgb,black 62%,transparent);border:0;border-radius:999px;bottom:8px;color:white;cursor:point\
er;
display:inline-flex;font:inherit;font-size:12.5px;font-weight:600;gap:6px;left:8px;padding:6px 13px 6px 10px;position:absolute;transition:background .12s ease}.cs-b-pc-go:hover{background:color-mix(in\

srgb,black 78%,transparent)}.cs-b-pc-wait{color:var(--ui-text-tertiary);font-size:12px}.cs-b-live{background:var(--ui-text-quaternary);border-radius:50%;flex:none;height:7px;transition:background .2s \
ease;
width:7px}.cs-b-live.on{animation:cs-b-pulse 1.6s infinite;background:var(--ui-green)}.cs-ip{animation:cs-b-in .22s ease-out;background:color-mix(in srgb,var(--ui-bg-editor) 70%,black);border-radius:1\
2px;
box-shadow:0 0 0 1px color-mix(in srgb,var(--ui-accent) 55%,transparent),0 14px 36px color-mix(in srgb,black 35%,transparent);container-type:inline-size;display:flex;flex-direction:column;overflow:hid\
den}
.cs-ip-bar{align-items:center;background:var(--ui-bg-secondary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:4px;min-height:40px;padding:5px 8px 5px 12px;white-space:nowrap}.cs-i\
p-bar.annotating{
background:color-mix(in srgb,var(--ui-accent) 14%,var(--ui-bg-secondary))}.cs-ip-title{font-size:12.5px;margin-left:4px;overflow:hidden;text-overflow:ellipsis}.cs-ip-hint{font-size:12px;margin-left:6p\
x;
overflow:hidden;text-overflow:ellipsis}.cs-ip-hint.marked{color:var(--ui-accent);font-weight:600}.cs-ip-ann-ic{color:var(--ui-accent);display:inline-flex}.cs-ip-sep{background:var(--ui-stroke-secondar\
y);
height:16px;margin:0 4px;width:1px}.cs-ip-btn{align-items:center;background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:inline-flex;flex:none;font:inherit;fon\
t-size:12px;
gap:5px;height:28px;padding:0 7px}.cs-ip-btn:hover:not(:disabled){background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-btn:disabled{cursor:default;opacity:.45}.cs-ip-btn[aria-pressed=t\
rue]{
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 55%,transparent);color:var(--ui-text-primary)}.cs-ip-btn.primary{background\
:var(--ui-accent);
color:white}.cs-ip-btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--ui-accent) 85%,white);color:white}.cs-ip-menu{flex:none;position:relative}.cs-ip-pop{background:linear-gradient(v\
ar(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:9px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb,black 35%,transparent);display:flex;flex-direction:column;max-height:300px;min-width:170px;overflow-y:au\
to;
padding:4px;position:absolute;right:0;top:calc(100% + 6px);z-index:20}.cs-ip-pop-row{align-items:center;background:none;border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display\
:flex;
font:inherit;font-size:12.5px;gap:8px;padding:6px 8px;text-align:left}.cs-ip-pop-row:hover{background:var(--ui-bg-tertiary);color:var(--ui-text-primary)}.cs-ip-pop-row>span{flex:1}.cs-ip-swatch{border\
-radius:4px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 25%,transparent);display:block;height:14px;width:14px}.cs-ip-body{display:flex;min-height:0}.cs-ip-aside{border-left:1px solid var(--ui-stroke-tertia\
ry);
box-sizing:border-box;display:flex;flex:none;flex-direction:column;gap:12px;overflow-y:auto;padding:12px;width:220px}.cs-ip-stage{align-items:center;background:radial-gradient(ellipse at center,color-\
mix(in
srgb,var(--ui-bg-editor) 85%,black),color-mix(in srgb,var(--ui-bg-editor) 55%,black) 75%);display:flex;flex:1;flex-direction:column;justify-content:center;min-width:0;padding:16px}.cs-ip-screen{flex:n\
one;
max-width:100%;position:relative}.cs-ip-screen[data-view=screen]{border-radius:4px;box-shadow:0 0 0 1px color-mix(in srgb,white 8%,transparent),0 20px 50px color-mix(in srgb,black 55%,transparent);ove\
rflow:hidden}
.cs-ip-screen:fullscreen{align-items:center;background:black;border-radius:0;display:flex;height:100%;justify-content:center;width:100%}.cs-ip-fit{flex:none;max-width:100%}.cs-ip-fit>.cs-rp-stage{heig\
ht:100%;
width:100%}.cs-ip-panel{background:var(--ui-bg-secondary);border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;flex-direction:column;gap:4px;font-size:12.5px;overflow-y:auto;padding:\
12px
14px;width:300px}.cs-ip-panel.tabs{border-left:0;border-top:1px solid var(--ui-stroke-tertiary);padding-top:0;width:auto}.cs-ip-sec{display:flex;flex-direction:column;gap:6px}.cs-ip-sh{align-items:cen\
ter;
color:var(--ui-text-quaternary);display:flex;font:700 10px ${ee};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pan\
el>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${ee};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shad\
ow:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var A0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${ee};padding:4px 6px}.cs-b-bn.\
old{
color:var(--ui-text-tertiary)}.cs-b-bn.bad{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-red) 55%,transparent);color:var(--ui-red)}.cs-b-bc-unfinished{border-radius:5px;box-shadow:inset 0 0 0 \
1px
color-mix(in srgb,var(--ui-yellow) 45%,transparent);color:var(--ui-yellow);flex:none;font-size:11px;font-weight:600;padding:2px 6px}.cs-b-bc-unfinished-why .cs-eyebrow{color:var(--ui-yellow)}.cs-b-bc-\
note{
color:var(--ui-text-secondary);font-size:12.5px;line-height:1.45;margin:0}.cs-b-bc .cs-b-cmd{align-self:stretch}.cs-b-bc-counts,.cs-b-bc-lines{color:var(--ui-text-tertiary);display:grid;gap:6px 20px;l\
ist-style:none;
margin:0;padding:0}.cs-b-bc-counts{font-size:13px}.cs-b-bc-counts li,.cs-b-bc-lines li{align-items:flex-start;display:flex;gap:8px;min-width:0}.cs-b-bc-counts b{color:var(--ui-text-primary);font-weigh\
t:600;
margin-right:-3px}.cs-b-bc-lines{color:var(--ui-text-secondary);grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr));line-height:20px;margin-top:6px}.cs-b-bc-lines.one{grid-template-col\
umns:1fr}
.cs-b-bc-ico{align-items:center;color:var(--ui-text-tertiary);display:inline-flex;flex:none;height:20px;justify-content:center;width:14px}.cs-b-bc-ico.ok{color:var(--ui-green)}.cs-b-bc-ico.bad{color:v\
ar(--ui-red)}
.cs-b-bc-ico.warn{color:var(--ui-yellow)}.cs-b-bc-more{align-items:center;display:inline-flex;font-size:13px;gap:3px}.cs-b-bc-details{align-self:stretch;border-left:2px solid var(--ui-stroke-tertiary)\
;
display:grid;flex:1 1 100%;font-size:12.5px;gap:14px 20px;grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr));margin-left:2px;padding:2px 0 2px 14px}.cs-b-bc-wide{grid-column:1 / -1}.cs\
-b-bc-details
p{color:var(--ui-text-secondary);line-height:1.5;margin:6px 0 0}.cs-b-bc-details .cs-b-bc-sum{margin:0}.cs-b-bc-changes{display:flex;flex-wrap:wrap;font-size:12.5px;gap:8px 20px;list-style:none;margin\
:6px
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${ee};text-align:cente\
r;
width:10px}.cs-b-bc-changes li[data-kind=added] .cs-b-bc-mark{color:var(--ui-green)}.cs-b-bc-changes li[data-kind=removed] .cs-b-bc-mark{color:var(--ui-red)}.cs-b-ba{display:flex;flex-direction:column\
;
gap:8px}.cs-b-ba-pair{align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px}.cs-b-ba-side{align-items:center;appearance:none;background:repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%,var\
(--ui-bg-editor)
0 50%) 0 0 / 10px 10px;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);box-sizing:border-box;cursor:zoom-in;display:flex;flex:none;height:52px;justify-content:center;pa\
dding:4px;
width:52px}.cs-b-ba-side:not(.now){opacity:.72}.cs-b-ba-side img,.cs-b-ba-side .cs-b-spr{height:100%;image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:auto}.cs-b-ba-cap\
{
color:var(--ui-text-secondary);font-size:12px}.cs-b-ba-arrow{color:var(--ui-text-quaternary);flex:none;font-size:15px}.cs-b-ba-side.now+button{margin-left:8px}.cs-b-replay{align-items:center;display:f\
lex;
flex-wrap:wrap;gap:16px;max-width:565px}.cs-b-replay .cs-b-th{aspect-ratio:160 / 144;height:auto;max-width:100%;padding:0;width:160px}.cs-b-replay .cs-b-th img{image-rendering:pixelated;object-fit:con\
tain}
.cs-b-replay .cs-b-link{align-items:center;align-self:flex-start;display:inline-flex;gap:4px}.cs-b-replay input{accent-color:var(--ui-accent);max-width:120px}.cs-b-bc.line{align-items:stretch;containe\
r-type:inline-size;
flex-direction:column;flex-wrap:nowrap;gap:10px}.cs-b-bc.line .cs-b-bc-info{align-items:baseline;flex:none;flex-direction:row;gap:4px 20px}.cs-b-bc.line .cs-b-bc-info>*{flex:none}.cs-b-bc.line .cs-b-b\
c-title{
flex:0 1 auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-bc.line .cs-b-bc-meta{flex-wrap:nowrap;margin-top:0;white-space:nowrap}.cs-b-bc.line .cs-b-bc-counts{display:flex}.cs-b-bc\
.line
.cs-b-bc-counts li{white-space:nowrap}@container (max-width: 700px){.cs-b-bc.line .cs-b-bc-info,.cs-b-bc.line .cs-b-bc-meta,.cs-b-bc.line .cs-b-bc-counts{flex-wrap:wrap}.cs-b-bc.line .cs-b-bc-info>*{f\
lex:0
1 auto;max-width:100%}.cs-b-bc.line .cs-b-bc-title{white-space:normal}}.cs-b-next-steps{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end}.cs-b-sugg-chip{appearance:none;background:transpar\
ent;
border:1px dashed var(--ui-stroke-secondary);border-radius:14px;color:var(--ui-text-secondary);cursor:pointer;font:inherit;font-size:13px;line-height:1.4;padding:6px 13px;text-align:left;transition:bo\
rder-color
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var S0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
ap:8px;padding:2px
0}.cs-b-comp .cs-b-card>.cs-row:first-child{color:var(--ui-text-tertiary);font-size:12px}.cs-b-comp .cs-b-card>.cs-row:first-child b{font-weight:500}.cs-b-card.warn>.cs-row:first-child>.codicon{color:\
var(--ui-yellow)}
.cs-b-card.bad,.cs-b-tx .cs-b-card.warn{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);border-radius:0;gap:6px;padding:2px 0 2px 12px}.cs-b-tx .cs-b-card.warn{border-left-color\
:color-mix(in
srgb,var(--ui-yellow) 70%,transparent)}.cs-b-card.bad>.cs-row>.codicon{color:var(--ui-red)}.cs-b-card p{margin:0}.cs-b-qs{display:flex;flex-direction:column;gap:14px}.cs-b-q{display:flex;flex-directio\
n:column;
gap:7px}.cs-b-qt{font-weight:600;margin:0}.cs-b-choices{display:flex;flex-direction:column;gap:2px}.cs-b-choice{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;col\
or:var(--ui-text-secondary);
cursor:pointer;display:flex;font:inherit;gap:10px;padding:6px 8px;text-align:left;transition:background .12s ease,color .12s ease}.cs-b-choice:hover{background:var(--ui-bg-quaternary);color:var(--ui-t\
ext-primary)}
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${ee};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${ee};margin:0;overflow:aut\
o;
padding:8px 10px;white-space:pre-wrap}.cs-b-chips{display:flex;flex-wrap:wrap;gap:6px}.cs-b-chip{align-items:center;background:var(--ui-bg-secondary);border-radius:999px;box-shadow:inset 0 0 0 1px var\
(--ui-stroke-secondary);
color:var(--ui-text-secondary);display:inline-flex;font-size:11.5px;gap:5px;max-width:100%;overflow:hidden;padding:2px 9px;text-overflow:ellipsis;white-space:nowrap}.cs-b-chip.pic{padding-left:3px}.cs\
-b-chip.pic
img{border-radius:4px;display:block;flex:none;height:20px;image-rendering:pixelated;object-fit:contain;width:20px}.cs-b-tool .cs-b-chips{padding-left:22px}.cs-b-stopped{align-items:center;color:var(--\
ui-text-tertiary);
display:flex;flex-wrap:wrap;font-size:12px;gap:10px}.cs-b-empty{align-content:center;display:grid;flex:1;gap:12px;justify-items:start;padding:24px}.cs-b-hello{padding:30px 0 4px}.cs-b-skel{display:fle\
x;
flex-direction:column;gap:10px;margin-top:18px}.cs-b-skel i{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaternary);border-radius:8px;display:block;height:14px}.cs-b-skel i:nt\
h-child(1){
align-self:flex-end;height:34px;width:46%}.cs-b-skel i:nth-child(2){width:82%}.cs-b-skel i:nth-child(3){width:64%}.cs-b-jump{align-items:center;appearance:none;background:var(--ui-bg-secondary);border\
:0;
border-radius:999px;bottom:12px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary),0 6px 18px color-mix(in srgb,black 30%,transparent);color:var(--ui-text-primary);cursor:pointer;display:inline-fle\
x;
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var E0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
ta-settled]:hover,
.cs-b-hp-group[data-settled]:focus-within{opacity:1}.cs-b-hp-item{position:relative}.cs-b-hp-group:has(.cs-b-hp-card){opacity:1;position:relative;z-index:2}.cs-b-hp-head,.cs-b-hp-row{align-items:cente\
r;
appearance:none;background:none;border:0;border-radius:9px;color:inherit;cursor:pointer;display:flex;font:inherit;gap:10px;padding:8px 12px;text-align:start;width:100%}.cs-b-hp-head:hover,.cs-b-hp-row\
:hover:not(:disabled){
background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-b-hp-row:disabled{cursor:default}.cs-b-hp-row:disabled .cs-b-hp-chev{visibility:hidden}.cs-b-hp-head+.cs-b-hp-item,.cs-b-hp-item\
+
.cs-b-hp-item{border-top:1px solid var(--ui-stroke-tertiary)}.cs-b-hp-head[aria-expanded=true]{border-radius:9px 9px 0 0}.cs-b-hp-head+.cs-b-hp-item .cs-b-hp-row,.cs-b-hp-item+.cs-b-hp-item .cs-b-hp-r\
ow{
border-radius:0}.cs-b-hp-item:last-child .cs-b-hp-row{border-end-end-radius:9px;border-end-start-radius:9px}.cs-b-hp-row[aria-pressed=true]{background:color-mix(in srgb,var(--ui-accent) 9%,transparent\
)}
.cs-b-hp-stack{display:flex;flex:none}.cs-b-hp-stack .cs-b-hp-av+.cs-b-hp-av{margin-left:-7px}.cs-b-hp-av{align-items:center;background:var(--ui-bg-quaternary);border-radius:50%;box-shadow:0 0 0 2px v\
ar(--ui-bg-editor);
color:var(--ui-text-secondary);display:inline-flex;flex:none;height:24px;justify-content:center;position:relative;width:24px}.cs-b-hp-logo.cs-b-logo{height:14px;width:14px}.cs-b-hp-logo.cs-b-logo.plat\
e{
box-sizing:border-box;height:16px;width:16px}.cs-b-hp-dot{border-radius:50%;bottom:-1px;box-shadow:0 0 0 2px var(--ui-bg-editor);height:7px;position:absolute;right:-1px;width:7px;background:var(--ui-t\
ext-quaternary)}
.cs-b-hp-dot[data-status=working]{animation:cs-b-hp-pulse 1.4s ease-in-out infinite;background:var(--ui-accent)}.cs-b-hp-dot[data-status=done]{background:var(--ui-green)}.cs-b-hp-dot[data-status=faile\
d]{
background:var(--ui-red)}@keyframes cs-b-hp-pulse{50%{opacity:.35}}.cs-b-hp-main{display:flex;flex:1;flex-direction:column;min-width:0}.cs-b-hp-title{color:var(--ui-text-primary);font-size:12.5px;font\
-weight:600;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-hp-line,.cs-b-hp-sum{color:var(--ui-text-tertiary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-hp-s\
um
b{color:var(--ui-accent);font-weight:600}.cs-b-hp-word{color:var(--ui-text-tertiary);flex:none;font-size:11px}.cs-b-hp-word[data-status=working]{color:var(--ui-accent)}.cs-b-hp-word[data-status=done]{\

color:var(--ui-green)}.cs-b-hp-word[data-status=failed]{color:var(--ui-red)}.cs-b-hp-time{color:var(--ui-text-quaternary);flex:none;font-size:11px;font-variant-numeric:tabular-nums;min-width:44px;text\
-align:right}
.cs-b-hp-chev{color:var(--ui-text-quaternary);display:inline-flex;flex:none}.cs-b-hp-card{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:10px;box-shadow:0 \
10px
30px color-mix(in srgb,var(--ui-bg-editor) 60%,transparent);display:flex;flex-direction:column;font-size:11.5px;gap:6px;padding:10px 12px;pointer-events:none;position:absolute;right:24px;top:calc(100%\

- 6px);width:min(300px,80%);z-index:3}.cs-b-hp-card dl{display:grid;gap:3px 10px;grid-template-columns:auto 1fr;margin:0}.cs-b-hp-card dt{color:var(--ui-text-quaternary)}.cs-b-hp-card dd{color:var(--u\
i-text-secondary);
margin:0}.cs-b-hp-card pre{background:var(--ui-bg-quaternary);border-radius:6px;color:var(--ui-text-secondary);font:10.5px/1.5 var(--dt-font-mono, monospace);margin:2px 0 0;overflow:hidden;padding:6px\

8px;white-space:pre-wrap}.cs-b-hp-wait{align-items:center;color:var(--ui-text-secondary);display:flex;font-size:12px;gap:8px}@media(prefers-reduced-motion:reduce){.cs-b-hp-dot[data-status=working]{ani\
mation:none}
.cs-b-hp-group{transition:none}}`;var C0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
start;appearance:none;
background:transparent;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;flex-wrap:wrap;font:inherit;font-size:12px;gap:7px;margin-left:-6px;max-width:100%;pa\
dding:4px
8px 4px 6px;transition:background .12s ease,color .12s ease}.cs-b-wk-head:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-secondary)}.cs-b-wk-head b{color:var(--ui-text-secondary);font-we\
ight:600}
.cs-b-ico{align-items:center;color:var(--ui-green);display:inline-flex;flex:none;height:14px;justify-content:center;width:14px}.cs-b-ico.interrupted{color:var(--ui-text-tertiary)}.cs-b-ico.error{color\
:var(--ui-red)}
.cs-b-wk-body{border-left:2px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:3px;margin:6px 0 2px 6px;padding-left:10px}.cs-b-wk-fold{display:grid;grid-template-rows:1fr;transi\
tion:grid-template-rows
.18s ease}.cs-b-wk-fold[data-open=false]{grid-template-rows:0fr}.cs-b-wk-fold>div{min-height:0;overflow:hidden}@starting-style{.cs-b-wk-fold.moved{grid-template-rows:0fr}}.cs-b-wk.live .cs-b-wk-body{b\
order-left-color:color-mix(in
srgb,var(--ui-accent) 55%,transparent)}.cs-b-tr{align-items:start;display:grid;gap:0 10px;grid-template-columns:5ch minmax(0,1fr)}@container (max-width: 520px){.cs-b-tr .cs-b-tool-line:not(.cs-b-said)\
{
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${ee};font-variant-numeric:tabular-nums;padd\
ing-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${ee}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-\
text-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${ee}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${ee};
font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;max-width:220px;overflow:hidden}.cs-b-bar i{background:var(--ui-accent);dis\
play:block;
height:100%;transition:width .3s ease}.cs-b-shimmer{animation:cs-b-sheen 2.2s linear infinite;background:linear-gradient(90deg,var(--ui-text-secondary) 0%,var(--ui-text-primary) 40%,var(--ui-text-seco\
ndary)
60%) 0 0 / 200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}@keyframes cs-b-sheen{to{background-position:-200% 0}}.cs-b-wk-assets{align-items:center;appearance:none;backgr\
ound:transparent;
border:0;border-radius:6px;color:var(--ui-accent);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;gap:7px;padding:3px 7px 3px 4px;transition:background .12s ease}.cs-b-wk-assets:hover{b\
ackground:var(--ui-bg-quaternary)}
.cs-b-stack{align-items:center;display:inline-flex}.cs-b-stack-i{background:repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 6px 6px;border-radius:4px;box-sha\
dow:0
0 0 1.5px var(--ui-bg-editor);display:inline-flex;height:20px;overflow:hidden;width:20px}.cs-b-stack-i+.cs-b-stack-i{margin-left:-6px}.cs-b-stack-i img{height:100%;image-rendering:pixelated;object-fit\
:cover;
width:100%}.cs-b-rimgs{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}.cs-b-rchip{align-items:center;appearance:none;background:var(--ui-bg-secondary);border:0;border-radius:8px;box-shadow:inse\
t
0 0 0 1px var(--ui-stroke-secondary);color:inherit;cursor:zoom-in;display:inline-flex;font:inherit;gap:9px;max-width:280px;min-width:0;padding:5px 12px 5px 5px;text-align:left;transition:box-shadow .1\
5s
ease}.cs-b-rchip:hover{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-rchip .cs-col{gap:0;line-height:1.35;min-width:0}.cs-b-rchip b{font-size:12.5px;font-weight:600;overflow:hidden;text-overflow:e\
llipsis;
white-space:nowrap}.cs-b-rchip .cs-col>span{color:var(--ui-text-tertiary);font-size:11px}.cs-b-rchip.loading{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaternary);height:50p\
x;
width:180px}.cs-b-rchip .cs-b-th{pointer-events:none}.cs-b-turn[data-flash] .cs-b-her{animation:cs-b-flash 1.6s ease-out;border-radius:10px}@keyframes cs-b-flash{0%,40%{box-shadow:0 0 0 6px color-mix(\
in
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var K0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",N0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${ee};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${Ye};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${ee};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v\
-row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${ee};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${K0} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${ee};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-\
text-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${Ye};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${K0}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${ee};letter-spacing:.1em;padding:7px 8px;text-\
transform:uppercase}
.cs-v-screen{box-shadow:0 0 0 6px color-mix(in srgb,black 70%,var(--ui-bg-secondary)),0 0 0 7px var(--ui-stroke-secondary);flex:none}.cs-v-bar{align-items:center;border-top:1px solid var(--ui-stroke-s\
econdary);
display:flex;flex:none;flex-wrap:wrap;gap:10px;margin:0;padding:10px 16px}.cs-v-time{cursor:pointer;flex:1;min-width:120px;padding:8px 0;touch-action:none}.cs-v-time>div{background:var(--ui-stroke-sec\
ondary);
height:4px;position:relative}.cs-v-time i{background:var(--ui-accent);inset:0 auto 0 0;position:absolute}.cs-v-time b{background:var(--ui-text-primary);height:12px;margin-left:-2px;position:absolute;t\
op:-4px;
width:4px}.cs-v-input{background:var(--ui-bg-secondary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);flex:1;font:inherit;font-size:13.5px;height:36px;min\
-width:0;
outline:none;padding:0 12px}.cs-v-input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-bar .cs-v-b.go{height:30px}.cs-v-keys{align-items:center;border-top:1px solid var(--ui-stroke-secondary)\
;
color:var(--ui-text-tertiary);display:flex;flex:none;flex-wrap:wrap;font-size:11.5px;gap:6px 14px;padding:8px 14px}.cs-v-keys kbd{background:var(--ui-bg-secondary);box-shadow:inset 0 -2px 0 var(--ui-s\
troke-secondary),inset
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${ee};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary)\
;
display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${ee};
letter-spacing:.08em;max-width:70px;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-v-bg.on .cs-v-th{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-v-bg.on>span\
:last-child{
color:var(--ui-text-primary)}.cs-v-working{align-items:center;background:var(--ui-bg-secondary);bottom:16px;box-shadow:0 0 0 1px var(--ui-accent),0 8px 24px color-mix(in srgb,black 35%,transparent);di\
splay:flex;
gap:10px;left:50%;padding:8px 14px;position:absolute;transform:translateX(-50%);white-space:nowrap;z-index:3}.cs-v-ph{background:var(--ui-bg-quaternary);display:block;height:100%;width:100%}.cs-v-inga\
me{
align-items:center;display:flex;flex-wrap:wrap;gap:36px;justify-content:center}.cs-v-ingame figure{align-items:center;display:flex;flex-direction:column;gap:8px;margin:0}.cs-v-ingame figcaption{color:\
var(--ui-text-tertiary);
font-size:12px}.cs-v-gcard{background:var(--ui-bg-secondary);border-radius:12px;box-shadow:0 0 0 1px var(--ui-stroke-secondary);overflow:hidden;width:230px}.cs-v-gcard img,.cs-v-gcard .cs-v-ph{aspect-\
ratio:160
/ 144;display:block;height:auto;image-rendering:pixelated;width:100%}.cs-v-device{background:linear-gradient(color-mix(in srgb,var(--ui-accent) 62%,black),color-mix(in srgb,var(--ui-accent) 40%,black)\
);
border-radius:20px 20px 52px 20px;box-shadow:inset 0 0 0 3px color-mix(in srgb,white 8%,transparent);display:flex;flex-direction:column;height:350px;padding:24px 26px;width:240px}.cs-v-device-screen{a\
spect-ratio:160
/ 144;background:color-mix(in srgb,black 88%,white);border-radius:9px;box-sizing:content-box;padding:12px}.cs-v-device-screen img{display:block;height:100%;image-rendering:pixelated;width:100%}.cs-v-d\
evice-name{
color:color-mix(in srgb,white 82%,var(--ui-accent));font:700 12px/1 system-ui,sans-serif;letter-spacing:.18em;margin-top:12px;text-align:center}.cs-v-device-pad{align-items:center;display:flex;justify\
-content:space-between;
margin-top:auto;padding:0 4px 6px}.cs-v-device-pad .dpad{background:linear-gradient(var(--cs-v-dpad),var(--cs-v-dpad)) center / 20px 62px no-repeat,linear-gradient(var(--cs-v-dpad),var(--cs-v-dpad)) c\
enter
/ 62px 20px no-repeat;--cs-v-dpad: color-mix(in srgb, black 86%, white);display:block;height:62px;width:62px}.cs-v-device-pad span{display:flex;gap:9px}.cs-v-device-pad span i{background:var(--ui-red)\
;
border-radius:50%;display:block;height:27px;width:27px}.cs-v-device-pad span i:last-child{margin-top:-24px}@container cs-v (max-width: 640px){.cs-v-cols{grid-template-columns:minmax(0,1fr)}.cs-v-list,\

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var $C="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",B0=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${ee};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui\
-text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${ee};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;colo\
r:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${$C};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${ee};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic\
>
i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5px;width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-pm-set,.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only\
-child{
min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${Ye};gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-tr\
ansform:uppercase}
.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set b>i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-\
pm-states{
display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .cs-b-pm-pic{height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);gri\
d-template-rows:auto
minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-right:0;flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:c\
olumn}}`;var R0=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${ee};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;\

flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${ee};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{colo\
r:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${ee};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:re\
lative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${Ye};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${ee};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
ul{display:flex;flex-direction:column;gap:3px;line-height:1.45;list-style:square;margin:0;padding-left:16px}.cs-b-pm-ctl{border-collapse:collapse;width:100%}.cs-b-pm-ctl th{color:var(--ui-text-tertiar\
y);
font-size:12px;font-weight:400;padding:0 0 6px;text-align:left}.cs-b-pm-ctl td{border-top:1px solid var(--ui-stroke-tertiary);padding:5px 0}.cs-b-pm-ctl td:first-child{width:30%}.cs-b-pm-ctl td:nth-ch\
ild(2){
width:40%}.cs-b-pm-ctl td.wide{color:var(--ui-text-secondary)}.cs-b-pm-rows{display:grid;gap:7px 16px;grid-template-columns:max-content 1fr;margin:0}.cs-b-pm-rows dt{color:var(--ui-text-tertiary);font\
-size:12.5px}
.cs-b-pm-rows dd{line-height:1.45;margin:0}.cs-b-pm-shots{display:grid;gap:12px;grid-template-columns:repeat(3,1fr)}.cs-b-pm-shots.n1{grid-template-columns:minmax(0,320px)}.cs-b-pm-shots.n2{grid-templ\
ate-columns:repeat(2,1fr)}
.cs-b-pm-shot{appearance:none;background:transparent;border:0;color:inherit;display:flex;flex-direction:column;font:inherit;gap:7px;min-width:0;padding:0;text-align:left}button.cs-b-pm-shot{cursor:poi\
nter}
.cs-b-pm-shot>img{background:var(--ui-bg-editor);display:block;image-rendering:pixelated;width:100%}.cs-b-pm-shot b{font-weight:600}.cs-b-pm-shot>span{color:var(--ui-text-tertiary);font-size:12.5px;li\
ne-height:1.4}
.cs-b-pm-shot.pick>img,.cs-b-pm-shot.pick>.cs-cart{outline:2px solid var(--ui-accent);outline-offset:3px}.cs-b-pm-shot .cs-cart{pointer-events:none}.cs-b-pm-letter{color:var(--ui-accent);font:400 16px\
/1
${Ye};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${Ye};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${Ye};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
e;
margin:0;padding:0}.cs-b-pm-pop li{align-items:center;display:flex;gap:9px}.cs-b-pm-pop li i{box-shadow:inset 0 0 0 1px var(--ui-text-tertiary);display:block;height:6px;width:6px}.cs-b-pm-form{display\
:flex;
flex-direction:column;margin:-10px -10px -8px -12px}.cs-b-pm-one{border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:14px;padding:20px 20px 16px}.cs-b-pm-one label\
{
font-size:17px;line-height:1.4}.cs-b-pm-one textarea{min-height:84px}.cs-b-pm-foot{align-items:center;display:flex;gap:8px;padding:10px 12px 10px 16px}.cs-b-pm-dots{display:flex;gap:5px}.cs-b-pm-dots \
i{
background:var(--ui-stroke-secondary);display:block;height:6px;width:18px}.cs-b-pm-dots i.done{background:var(--ui-green)}.cs-b-pm-dots i.now{background:var(--ui-accent)}.cs-b-pm-sheet{border-left:1px\

solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;flex-direction:column;font-size:13.5px;gap:16px;overflow-y:auto;padding:0 20px 16px;width:340px}.cs-b-pm-sheet h3{border-bo\
ttom:1px
solid var(--ui-stroke-tertiary);font:400 17px/1 ${Ye};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
pm-sec
p{align-items:baseline;display:flex;gap:8px;line-height:1.45;margin:0}.cs-b-pm-sec p::before{background:var(--ui-accent);content:"";flex:none;height:5px;transform:translateY(-2px);width:5px}.cs-b-pm-s\
ec
p.agent::before{background:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec p.open{color:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec p.open::before{background:transp\
arent;
box-shadow:inset 0 0 0 1px var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-sec img{align-self:flex-start;height:72px;image-rendering:pixelated}.cs-b-pm-key{border-top:1px solid var(--ui-st\
roke-tertiary);
color:var(--ui-text-tertiary);display:flex;font-size:11.5px;gap:14px;padding-top:12px}.cs-b-pm-key span::before{background:var(--ui-accent);content:"";display:inline-block;height:5px;margin-right:6px;\

transform:translateY(-1px);width:5px}.cs-b-pm-key span+span::before{background:var(--ui-text-quaternary, var(--ui-text-tertiary))}.cs-b-pm-spin{animation:cs-b-pm-spin .9s linear infinite;border:2px so\
lid
color-mix(in srgb,var(--ui-accent) 30%,transparent);border-radius:50%;border-top-color:var(--ui-accent);display:block;flex:none;height:9px;width:9px}@keyframes cs-b-pm-spin{to{transform:rotate(360deg)\
}}
.cs-b-pm-bar{background:var(--ui-stroke-tertiary);height:6px}.cs-b-pm-bar i{background:var(--ui-accent);display:block;height:100%;transition:width .3s ease}.cs-b-pm-bar i.on{animation:cs-b-pm-slide .8\
s
linear infinite;background:repeating-linear-gradient(115deg,var(--ui-accent) 0 8px,color-mix(in srgb,var(--ui-accent) 62%,transparent) 8px 14px);background-size:28px 100%}@keyframes cs-b-pm-slide{to{b\
ackground-position:28px
0}}.cs-b-pm-jobs{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-b-pm-jobs li{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);color:var(--ui-text-tertiary);\

display:flex;gap:12px;padding:9px 0}.cs-b-pm-jobs li>div{display:flex;flex:1;flex-direction:column;gap:3px;min-width:0}.cs-b-pm-jobs li small{color:var(--ui-text-tertiary);font-size:12px}.cs-b-pm-jobs\

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${ee};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-job\
s
li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function M0({game:e,prompt:t}){if(Pt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;ps(n?e.session.storedId:"",t)}o(M0,"coverRequested");var P0={id:"build",label:"Build",
Page:u0,pad:"build",css:[th,w0,x0,C0,Xm,N0,k0,S0,m0,g0,A0,b0,h0,Zm,rh,E0,y0,R0,B0,v0,eh],register:o(e=>{f0(e),gh(e),qm(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active \
local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":M0,"games.chatPromptRequested":M0,"emulator.presented":o(e=>Qm(e),"emulator.presented"),"games.removed":o(e=>Qh(e?.deleted),"g\
ames.removed")}};var _0="gameJobs",ra=ye(null),Ru=new Set,Do=ye({}),Oo=ye(0),HC={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},oo=o(e=>HC[e?.
kind]??"Working…","jobLabel"),rt=o(e=>e?.state==="running","running");function T0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&Mu(e,n.payload)}),t("plugin.hermretro.updates",()=>Oo.set(Oo.get()+1)))}o(T0,"watchJobs");function Mu(e,t){let n=Do.get()[t.id];Do.set({...Do.get(),[t.id]:t}),!rt(t)&&n?.state!==
t.state&&(Oo.set(Oo.get()+1),YC(t),QC(e,t))}o(Mu,"record");function YC(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Yn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Yn("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}o(YC,"removed");function QC(e,t){no(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&D.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&D.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&ro(e,t.id))}o(QC,"settle");function no(e){return ra.get()===null&&
ra.set(e.storage.get(_0,{})??{}),ra.get()}o(no,"started");function Pu(e,t){e.storage.set(_0,t),ra.set(t)}o(Pu,"keep");function ro(e,t){let{[t]:n,...r}=no(e);Pu(e,r)}o(ro,"forget");function Go(e){return no(
e),de(ra)}o(Go,"useStarted");async function Un(e,t,n){let r=Hn();Pu(e,{...no(e),[r]:{method:t,params:n}}),Ru.add(r);let s;try{s=await De(t,{...n,requestId:r})}catch(i){return i instanceof Kn||ve(i).notLoaded?
(ro(e,r),{error:Je(i,"install games")}):{requestId:r}}finally{VC(e,r)}return s?.ok===!0&&s.job?(Mu(e,s.job),{job:s.job}):(ro(e,r),{error:s?.error||"The change could not start."})}o(Un,"startJob");function VC(e,t){
Ru.delete(t);let n=no(e)[t];n&&Pu(e,{...no(e),[t]:{...n,sentAt:Date.now()}})}o(VC,"sent");function JC(e,t,n){return!Ru.has(t)&&(no(e)[t]?.sentAt??0)<n}o(JC,"couldSee");function vc(e,t,n){let r=Ue(),s=de(
Do),i=de(Oo),l=Go(e),d=Object.keys(l??{}).some(u=>!s[u])||Object.values(s).some(rt)||(n??[]).some(u=>rt(u.job)),p=Ke({queryKey:[H,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await De(
ym,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return I(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.
jobs.map(b=>b.id)),h=p.data.askedAt??0,m=o(b=>!u.has(b)&&JC(e,b,h),"gone");for(let b of p.data.jobs)Mu(e,b);for(let b of Object.keys(no(e)))m(b)&&ro(e,b);let g=Object.values(Do.get()).filter(b=>rt(b)&&
m(b.id));g.length&&(Do.set(Object.fromEntries(Object.entries(Do.get()).filter(([b])=>!g.some(x=>x.id===b)))),Oo.set(Oo.get()+1))},[p.data]),I(()=>{i&&(r.invalidateQueries({queryKey:[H,"games"]}),r.invalidateQueries(
{queryKey:[H,"gameBuildStatus"]}))},[i]),s}o(vc,"useJobs");function so(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&rt(r))??n}o(so,"jobFor");function I0({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=N(null),[l,c]=N("");async function d(p){c("");try{let u=await De(ho,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Je(u,"sign in"))}}return o(d,"signIn"),I(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),f("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?f(Ve,{children:[s.userCode?f(Ve,{children:[a("code",{children:s.userCode}),a(Vo,{label:"Copy code",text:s.userCode}),a(mn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(U,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(U,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):f(Ve,{children:[a(U,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),f(mn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):f(Ve,{children:[t.installer?a(U,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(mn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(I0,"GithubSetup");function kc({ctx:e,game:t,busy:n}){let[r,s]=N(!1),i=L(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),f(Ve,{children:[f(U,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(G,{name:"link-external",size:13}),"Share"]}),a(ht,{open:r,onOpenChange:s,children:r?a(nK,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(kc,"S\
hareButton");function D0(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(D0,"size");function _u({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>f("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(G,{name:l,size:14}):null,i]},s))})}o(_u,"Choices");
function ur({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(ur,"Row");function XC({game:e,report:t,github:n}){let r=Tr(e,!0),s=fn(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&D0(i.reduce((d,p)=>d+p.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(Jt,{disabled:!0,image:r,title:l}):a(G,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(G,{name:"globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(G,{name:"shield",size:14}),
"No GitHub access"]})]})}o(XC,"GameSummary");function Tu(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(Tu,"setupProblem");function ZC({files:e,changed:t,warnings:n}){let[r,s]=N(null),i=L(
null),l=r==="files"&&t?new Set(t):null;I(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[
f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(G,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(G,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(ur,{name:d.path,children:f("code",{children:[l?.has(d.path)?"Changed · ":"",D0(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(ZC,"ReviewDetails");function eK({ctx:e,result:t,close:n}){let r=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),f("code",{children:[r.path||r.repo," · v",r.version]}),f("div",{className:"cs-share-actions",children:[r.url?a(mn,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(U,{variant:"outline",onClick:()=>{Dn(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(U,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(U,{onClick:n,children:"Done"})]})]})}o(eK,"Result");var tK={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function nK({ctx:e,game:t,close:n,opener:r}){let s=vc(e,"share",[t]),i=Go(e),[l,c]=N(()=>Object.keys(i||{}).find(X=>i[X].params.id===t.id&&[ci,ho].includes(i[X].method))),
d=s[l],[p,u]=N(()=>i?.[l]?.params.kind||(i?.[l]?.method===ho?"publish":"export")),h=p==="publish",[m,g]=N({mode:"source",format:"folder"}),[b,x]=N(null),[y,A]=N(!1),[w,S]=N(null),[k,v]=N(!1),[E,M]=N(""),
[K,B]=N(!1),[C,O]=N(0),P=L(0),_=o(()=>O(X=>X+1),"refresh"),R=!!(l&&(!d||rt(d))),T=["installCli","installGit"].includes(d?.kind),F=d?.result&&!T?d.result:b?.settled?b:null;I(()=>{d?.state==="failed"?(M(
d.error?.error||"Try again."),c(null),A(!1),x(null)):T&&d?.state==="succeeded"?(c(null),_()):l&&!d&&!i?.[l]&&(c(null),M("Connection lost. Check the destination before retrying."))},[l,d,i,T]);async function z(X){
let re=++P.current;B(!0),M("");try{if(h&&!X){let ge=await De(ho,{action:"status"});if(re!==P.current)return;if(!ge?.ok)throw new Error(ge?.error||"Could not check GitHub setup.");if(S(ge),!ge.git||!ge.
gh){x(null);return}}let le=await De(ci,{...m,id:t.id,kind:p,action:"review"});if(re!==P.current)return;if(!le||le.error){M(le?.error||"Could not review the game."),x(ge=>ge&&{...ge,review:null});return}
h&&le.blocking?.some(Tu)?v(!0):h&&le.github?.signedIn&&v(!1),x(le),A(!!(X&&le.review))}catch(le){re===P.current&&M(Je(le,"review the game"))}finally{re===P.current&&B(!1)}}o(z,"review"),I(()=>(l||z(!1),
()=>{P.current+=1}),[p,C]);function j(X,re){P.current+=1,B(!1),M(""),A(!1),x(le=>le&&{...le,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(le=>({...le,[X]:re,...X==="account"?{repo:void 0,
copyright:void 0}:{}})),["mode","format","account","bump"].includes(X)&&_()}o(j,"change");function V(){v(!1),x(X=>X&&{...X,blocking:X.blocking?.filter(re=>!Tu(re))}),_()}o(V,"signedIn");function q(X){
X!==p&&(x(null),S(null),v(!1),A(!1),u(X))}o(q,"tab");async function W(X){B(!0),M("");let re=X!=="confirm",le=await Un(e,re?ho:ci,re?{action:X,id:t.id}:{action:X,id:t.id,kind:p,review:b.review});B(!1),
le.error?(M(le.error),A(!1),x(null)):c(le.job?.id||le.requestId)}o(W,"begin");async function Y(){try{let X=await De(ci,{action:"cancel",id:t.id,requestId:l});X?.ok||M(X?.error)}catch(X){M(Je(X,"cancel\
 sharing"))}}o(Y,"cancel");async function $(){let X=await e.os.pickOpenPath({directories:!0,title:"Export destination"});X&&j("destination",X)}o($,"browse");function ae(X,re,le,ge){let qe=(y&&re!=="bu\
mp"?le:m[re])??le??"";return a(ur,{name:X,children:re==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"aria-label":X,value:qe,onChange:Me=>j(re,Me.target.value)}),
f("button",{type:"button",onClick:()=>{$()},children:[a(G,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:qe}):ge?a("select",{"aria-label":X,value:qe,onChange:Me=>j(re,Me.target.value),
children:ge.map(Me=>a("option",{value:Me,children:Me},Me))}):a("input",{"aria-label":X,value:qe,maxLength:re==="changes"?300:void 0,onChange:Me=>j(re,Me.target.value)})})}o(ae,"field");let ce=b?.manifest,
ne=[...new Set([b?.github?.login,...w?.accounts||[]].filter(Boolean))],fe=b?.blocking||[],Z=h&&w&&(!w.gh||!w.git||k),Q=Z?fe.filter(X=>!Tu(X)):fe,ie=b?.warnings?.find(X=>X.code==="PUBLIC_HISTORY"),ue=(b?.
warnings||[]).filter(X=>X.code!=="PUBLIC_HISTORY"),xe=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",Oe=m.format==="zip"?"Export ZIP":"Export folder",J=b?.review&&
(!h||y);function oe(X){r.current?.isConnected&&(X.preventDefault(),r.current.focus({preventScroll:!0}))}return o(oe,"restoreFocus"),f(gt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:oe,children:[f(at,{children:[a(lt,{children:"Share game"}),!F&&!R?f(Ve,{children:[a(_u,{label:"Destination",value:p,change:q,choices:[["export","Export","desktop-dow\
nload"],["publish","GitHub","github"]]}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
F?a(eK,{ctx:e,result:F,close:n}):R?f("div",{className:"cs-share-result",role:"status",children:[tK[d?.step]||"Connecting…",d&&!T&&["starting","checking"].includes(d.step)?a(U,{variant:"outline",onClick:()=>{
Y()},children:"Cancel"}):null,E]}):f(Ve,{children:[f("div",{className:"cs-share-body",children:[a(XC,{game:t,report:b,github:h}),a(ur,{name:"Contents",children:y?a("strong",{children:m.mode==="source"?
"Source":"Game only"}):a(_u,{label:"Contents",value:m.mode,change:X=>j("mode",X),choices:[["source","Source"],["game","Game only"]]})}),ce?a(ur,{name:"ROM",children:a("code",{children:b.rom||"Not incl\
uded"})}):null,h?Z?f(Ve,{children:[w.git&&w.gh&&ne.length?a(ur,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:X=>j("account",X.target.value),children:[a("option",{value:"",
disabled:!0,children:"Choose account"}),ne.map(X=>a("option",{value:X,children:X},X))]})}):null,a(I0,{ctx:e,setup:w,install:W,refresh:V})]}):b?.github?.signedIn?f(Ve,{children:[ne.length>1&&!y?ae("Acc\
ount","account",b.github.login,ne):f(ur,{name:"Account",children:["@",b.github.login]}),b.published||y?a(ur,{name:"Repository",children:a("code",{children:b.repo.name})}):ae("Repository","repo",b.repo.
name),ae("License","license",b.licence,b.licenses),ae("Copyright","copyright",b.copyright),b.published?ae("Version bump","bump","patch",["patch","minor","major"]):null,ae("Changelog","changes",b.changes||
m.changes),b.published?f("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(X=>a(ur,{name:"v"+X.version,children:f("code",{children:[X.commit.slice(
0,8)," · ",X.source?"Source":"Game only"]})},X.commit))]}):null]}):null:f(Ve,{children:[a(ur,{name:"Format",children:a(_u,{label:"Format",value:m.format,change:X=>j("format",X),choices:[["folder","Fo\
lder"],["zip","ZIP"]]})}),ae("Destination","destination",b?.destination),ae("Name","name",b?.name)]}),E?a("div",{role:"alert",children:E}):null,Q.map((X,re)=>a("div",{role:"alert",children:X.message},
re)),ie?a("div",{className:"cs-share-warn",children:ie.message}):null,b?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.
map(X=>a("div",{children:X},X))]}):null,ce||ue.length?a(ZC,{files:ce,changed:h&&b.changed,warnings:ue}):null]},p),f("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>A(
!1):n,children:y?"Back":"Cancel"}),Z?a("button",{type:"button",disabled:K,onClick:_,children:"Check again"}):f("button",{type:"button",className:"cs-share-primary",disabled:K||h&&b?.github?.signedIn&&
!m.changes?.trim()&&!E,onClick:()=>J?void W("confirm"):void z(!0),children:[a(G,{name:h?"cloud-upload":"desktop-download",size:15}),K?"Checking…":J?h?xe:Oe:h?"Review upload":"Review export"]})]})]})]})}
o(nK,"SharePanel");var O0=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
g-overlay].cs-share-overlay{
backdrop-filter:blur(2px);background:color-mix(in srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none\
;
max-height:calc(100% - 32px);inset:50% auto auto 50%;translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-prim\
ary);
font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:co\
lumn;
gap:0;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px s\
olid
var(--ui-stroke-secondary)}.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${Ye};margin:0;text-transform:upperca\
se;
color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-s\
hare-options{
display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;just\
ify-content:center;
align-items:center;gap:7px;font:700 11px/1.3 ${ee};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-seco\
ndary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${Ye};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${ee};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${ee};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${Ye};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
hare-path{
width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-\
secondary);
border-radius:0;font:12px/1.4 ${ee};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:st\
icky;
top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var\
(--ui-accent)}
.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${ee}}.cs-\
share-actions{
justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid var(--ui-stroke-secondary)}.cs-share-actions button,.cs-share-path button{color:var(--ui-text-secondary);border:1px sol\
id
var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.cs-share-path button{height:32px;padding:0 8px}.cs-share-actions button:hover,.cs-share-path button:hover{background:var(-\
-ui-bg-quaternary);
color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${Ye};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-act\
ions
.cs-share-primary:hover{background:color-mix(in srgb,var(--ui-accent) 85%,var(--ui-text-primary));color:var(--ui-bg-editor)}.cs-share-actions button:disabled{opacity:.5;cursor:default;pointer-events:n\
one}
.cs-share :is(button,select,input,summary):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share-setup,.cs-share-warn,.cs-share [role=alert]{padding:7px 0}.cs-share .cs-share-w\
arn{
color:var(--ui-yellow)}.cs-share [role=alert]{color:var(--ui-red)}.cs-share-result{display:grid;gap:16px;padding:20px var(--share-pad);overflow:auto;overflow-wrap:anywhere}.cs-share-result .cs-share-a\
ctions{
padding:14px 0 0}@media(max-width:566px),(max-height:580px){:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 14px;--share-heading: 26px}.cs-share [data-slot=dialog-header]{padding:1\
4px
16px 12px;gap:6px;font-size:12px}.cs-share-game{padding:10px 0;gap:10px}.cs-share-game .cs-cart{width:45px}.cs-share-actions{padding-block:10px}.cs-share-actions button,.cs-share-actions .cs-share-pri\
mary,
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var G0=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
width:8px}
.cs-dev.on .dot{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-dev .nm{color:var(--ui-text-primary);font-weight:600}.cs-shelf{display:grid;gap:c\
lamp(18px,2.2cqi,36px)
clamp(16px,2cqi,30px);grid-template-columns:repeat(auto-fill,minmax(min(100%,clamp(200px,15cqi,300px)),1fr))}.cs-gcard{display:grid;gap:10px;grid-template-rows:auto 1fr auto;min-width:0}.cs-cart{all:u\
nset;
aspect-ratio:299 / 340;container-type:inline-size;cursor:pointer;display:block;position:relative;transition:transform .16s ease;width:100%}.cs-cart::before{background:var(--cs-cart) center / 100% 100%\

no-repeat;content:"";inset:0;position:absolute}.cs-gcard:hover .cs-cart,.cs-cart:focus-visible{transform:translateY(-5px) rotate(-1deg)}.cs-cart:focus-visible{outline:2px solid var(--ui-accent);outlin\
e-offset:4px}
.cs-cart .slot{border-radius:1.5cqw;display:grid;height:56.76%;left:13.38%;overflow:hidden;place-items:center;position:absolute;top:28.82%;width:73.24%}.cs-cart .slot img{display:block;height:100%;ima\
ge-rendering:pixelated;
object-fit:cover;width:100%}.cs-cart .slot img.late{animation:cs-watch-in .2s ease-out}.cs-cart .ph{align-content:center;background:var(--ui-bg-elevated);color:var(--ui-text-tertiary);display:grid;fon\
t:700
5cqw/1.3 ${ee};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart\

.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${Ye};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${ee};gap:4px 12px;min-height:18px}.cs-gst{align-ite\
ms:center;
display:inline-flex;font:700 10px/1 ${ee};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good\
{
color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${ee};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transfor\
m:uppercase}
.cs-split{display:inline-flex;position:relative}.cs-split>button,.cs-split>span>button{align-items:center;appearance:none;border:1px solid transparent;cursor:pointer;display:inline-flex;font:500 12.5p\
x/1
inherit;gap:6px;height:30px;padding:0 12px;white-space:nowrap}.cs-split .main{border-radius:6px 0 0 6px}.cs-split .caret{border-radius:0 6px 6px 0;padding:0 8px}.cs-split .solid{background:var(--ui-ac\
cent);
color:var(--ui-bg-editor)}.cs-split .caret.solid{border-left-color:color-mix(in srgb,var(--ui-bg-editor) 35%,transparent)}.cs-split .solid:hover:not(:disabled){filter:brightness(1.08)}.cs-split .outli\
ne{
background:transparent;border-color:var(--ui-stroke-secondary);color:var(--ui-text-primary)}.cs-split .caret.outline{border-left-width:0}.cs-split .outline:hover:not(:disabled){background:var(--ui-bg-\
quaternary)}
.cs-split button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-split button:disabled{cursor:default;opacity:.6}.cs-gmenu{animation:cs-b-in .1s ease-out;background:linear-grad\
ient(var(--ui-bg-tertiary,
var(--ui-bg-secondary)),var(--ui-bg-tertiary, var(--ui-bg-secondary))),var(--ui-bg-editor);border-radius:8px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb,black 45%,tra\
nsparent);
display:flex;flex-direction:column;gap:1px;left:0;min-width:230px;padding:4px;position:absolute;top:calc(100% + 6px);z-index:40}.cs-gmenu button{align-items:center;appearance:none;background:transpare\
nt;
border:0;border-radius:5px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;outline:none;padding:7px 9px;text-align:left;white-space:nowrap}.cs-gmenu bu\
tton:hover:not(:disabled),
.cs-gmenu button:focus-visible{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-gmenu button:disabled{color:var(--ui-text-quaternary);cursor:default}.cs-gmenu em{color:var(--ui-text\
-quaternary);
font-size:11px;font-style:normal;margin-left:auto;padding-left:12px}.cs-hwchip{align-items:center;appearance:none;background:transparent;border:1px solid var(--ui-stroke-tertiary);border-radius:999px;\

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${ee};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var L0=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${ee};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-tex\
t-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function fr(e,t={},n){try{return await De(mm,{action:e,...t},n)}catch(r){return{ok:!1,error:Je(r,"install on your Chromatic")}}}o(fr,"askDevice");var Iu=ye(0),Du=ye(0),oa=new Map,rK=["scanning","dispatching","flashing"],oK={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},sK=o(
()=>Iu.set(Iu.get()+1),"followFlashes"),F0=o(()=>Du.set(Du.get()+1),"forgetDeviceStatus");function z0(e){e?.requestId&&oa.set(e.requestId,wn(e)?"following":"told"),sK()}o(z0,"followFlash");var wn=o(e=>!!e&&
e.phase!=="settled","writing");function Ac(e){return wn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":oK[e?.outcome]??null}o(Ac,"flashLabel");function j0(e){e.outcome===
"succeeded"?D.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&D.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(j0,"tell");function iK(e){for(let t of e){let n=oa.get(t.requestId);wn(t)?n!=="told"&&oa.set(t.requestId,"following"):n==="following"&&(oa.set(t.requestId,"told"),j0(t))}}o(iK,
"observe");function Ou(e){let t=Ue(),n=de(Iu),r=de(Du),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ke({queryKey:[H,"deviceInstall",r],queryFn:o(()=>fr("status"),"queryFn"),enabled:n>
0||s.some(wn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(wn)||rK.includes(u?.session?.state)||s.some(wn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return I(()=>{n>0&&i.refetch?.()},[n]),I(()=>{iK(l),l.some(p=>p.phase==="\
settled"&&oa.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[H,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await fr("check",{game:p.id});u.ok!==!0?D.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?D.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&j0(u.record),t.invalidateQueries({queryKey:[
H,"games"]}),i.refetch?.()},"check")}}o(Ou,"useDeviceOps");function U0(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(U0,"Art");function W0({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(U,{onClick:o(()=>{Dn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(W0,"GamesFolder");var Lo=ye(null),q0=o(()=>de(Lo),"useFlash"),aK={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Sc(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?aK[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Sc,"installBlocked");var Gu=o(e=>Lo.get()===e,"current");function Hs(e,t){let n={...e,...t};return Lo.set(n),n}o(Hs,"show");async function sa(e,t){let n=Hs({surface:t,game:e},{step:"finding"}),r=await fr(
"devices",{game:e.id},12e4);if(!Gu(n)){r.session&&fr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?Hs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Lo.set(null),D.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=Hs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Lu(i,s[0].choice)}o(sa,"startFlash");async function Lu(e,t){let n=Hs(e,{step:"reading"}),r=await fr("confirm",{session:e.session,choice:t});if(Gu(n)){if(r.ok!==!0){
Ec(),D.notify({kind:"error",message:r.error||"The game could not be read."});return}Hs(n,{step:"confirm",facts:r})}}o(Lu,"chooseDevice");async function $0(e){let t=Hs(e,{step:"sending"}),n=await fr("f\
lash",{session:e.session,confirm:e.facts.confirm});Gu(t)&&Lo.set(null),z0(n.record),n.ok!==!0&&D.notify({kind:"error",message:n.error||"Install failed."})}o($0,"confirmFlash");function Ec(){let e=Lo.get();
!e||e.step==="sending"||(Lo.set(null),e.session&&fr("cancel",{session:e.session}))}o(Ec,"closeFlash");var lK=36e5;function H0(e){let t=Ue();Ke({queryKey:[H,"gameUpdates",e],queryFn:o(async()=>{let n=await De(gm,{});return n&&t.invalidateQueries({queryKey:[H,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:lK,refetchOnWindowFocus:!1,retry:!1})}o(H0,"useUpdateCheck");function Y0(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}o(Y0,"updateLabel");var V0="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Q0={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function cK(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Pt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>Ht(e,t,Ag(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:o(()=>Ht(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:o(()=>Ht(e,t,Pi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Se} shows it beside \
the chat when it is built.`,run:o(()=>Ht(e,t,Pi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:o(()=>n(t.id),"run")}}o(cK,"primaryAction");function dK(e,t,n,r){
let s=t.install;if(n&&t.imported&&!s&&t.source)return[r("tools","Build ROM",()=>n.build(t))];if(!s||!n)return[];let i=s.previous,l=i?.mode&&i.mode!==s.mode?i.mode==="game"?"Game only":"Source":i?.playable===
!1?"Source only":null,c=[i?.version,l].filter(Boolean).join(" · "),d=s.origin?.startsWith("https://github.com/")?s.origin.replace(/\.git$/,""):null;return[s.mode==="game+source"?r("tools","Build ROM",
()=>n.build(t)):null,s.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,d||s.local?r("cloud-download",s.local?"Import another version":s.mode==="game"?"Download source":"Review\
 download",()=>n.preview(t,!!(d&&s.mode==="game"))):null,d?r("github","View on GitHub",()=>e.os.openExternal(d)):null,d?r("history","Version history",()=>e.os.openExternal(d+"/commits/"+encodeURIComponent(
s.branch||"HEAD"))):null,s.update?.available?r("cloud-download","Update",()=>n.update(t)):null,i?r("history",c?`Go back to ${c}`:"Go back",()=>n.goBack(t)):null,s.repair?r("refresh","Reinstall",()=>d||
s.local?n.preview(t):n.reinstall(t)):null]}o(dK,"changeRows");function pK({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[m,
g]=N(!1),[b,x]=N(!1),y=L(null),A=t.displayTitle||t.title,w=cK(e,t,u),S=!["failed","unbuilt","romChanged"].includes(t.state),k=t.card??null,v=n?.cover??t.cover,E=k?.complete&&(t.imageVersion?v:!0),M=!Pt(
t),K=Sc(t,{hardwareOn:l,busy:r});I(()=>{if(!m)return;let P=o(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),_=o(T=>{y.current&&!y.current.contains(T.target)&&g(
!1)},"onDown"),R=o(T=>{if(T.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(T.key==="ArrowDown"||T.key==="ArrowUp"){let F=P(),z=F.indexOf(document.activeElement);T.
preventDefault(),F[(z+(T.key==="ArrowDown"?1:F.length-1))%F.length]?.focus?.()}},"onKey");return P()[0]?.focus?.(),window.addEventListener("mousedown",_),window.addEventListener("keydown",R),()=>{window.
removeEventListener("mousedown",_),window.removeEventListener("keydown",R)}},[m]);let B=o(async P=>{g(!1),x(!0);try{await P()}finally{x(!1)}},"run"),C=o((P,_,R,{disabled:T=!1,why:F}={})=>f("button",{disabled:T,
onClick:o(()=>{B(R)},"onClick"),role:"menuitem",title:F,type:"button",children:[a(G,{name:P,size:13}),a("span",{children:_}),F&&T?a("em",{children:F}):null]},_),"item"),O=[...dK(e,t,s,C),t.state==="ch\
anged"&&t.webExport?C("play","Play last build",()=>u(t.id)):null,S?C("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!K,why:K??void 0}):null,i?.outcome==="unknown"&&d?C("question","Check",
()=>d(t)):null,M?C("comment-discussion","Open its chat",()=>Ht(e,t)):null,M&&!E&&h?C("sparkle",v?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?C("folder-opened","Show in folder",()=>Dn(e,
t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?C("trash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(Kr,{name:"games.cardMenu",props:{ctx:e,
game:t,hardwareOn:l,item:C}},"more")].filter(Boolean);return f("div",{className:"cs-split",ref:y,children:[a(Ct,{label:w.title,children:f("button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.
disabled===!0,onClick:o(()=>{B(w.run)},"onClick"),type:"button",children:[a(G,{name:w.icon,size:13}),w.label]})}),a("button",{"aria-expanded":m,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`\
caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!m),"onClick"),type:"button",children:a(G,{name:"chevron-down",size:12})}),m&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"me\
nu",children:O}):null]})}o(pK,"GameActions");function uK({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.
map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(uK,"LayoutTag");function fK({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(fK,"DuplicateTag");var mK={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function hK({game:e,job:t,deviceOp:n}){if(rt(t))return f("span",{className:"\
cs-gst change warn",children:[a("i",{}),oo(t)]});let r=Ac(n),s=o((i,l)=>f("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return wn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",Y0(e.install.update)):r?s(mK[n.outcome]??"bad",r):null}o(hK,"ChangeTag");function J0({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,m,g]=Ir(t),b=t.displayTitle||t.title,x=t.card??null,y=rt(n)||wn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!y,[S,k]=Q0[t.state]??
(t.state==="unchecked"?[]:Q0.unbuilt),v=k?kg(t,{kind:!1}):[],E=v[v.length-1];return f("article",{className:"cs-gcard",children:[a(Jt,{disabled:!w,image:m,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),f("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:v.join(" · "),children:[k?f("span",{className:`cs-gst ${S}`,children:[a("i",
{}),k]}):null,a("span",{children:E}),a(hK,{deviceOp:s,game:t,job:n}),a(uK,{layout:t.layout}),a(fK,{folders:t.duplicateId})]})]}),f("div",{className:"cs-game-actions",children:[a(pK,{ctx:e,game:t,image:m,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(kc,{ctx:e,game:t,busy:y})]})]})}o(J0,"GameCard");var io=ye(null),gK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Z0(e){let t={
game:e,plan:null};io.set(t);let n;try{n=await De(ai,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Je(r,"delete games")}}if(io.get()===t){if(n?.ok!==!0){io.set(null),D.notify({kind:"error",message:n?.
error||"The game could not be read."});return}io.set({game:e,plan:n})}}o(Z0,"askDelete");var X0=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function bK(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:gK[e.code]??"Not now"}o(bK,"why");function ew({ctx:e}){let t=de(io),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{io.
set(null);let c=await Un(e,ai,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&D.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=bK(l,n);return a(U,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[X0(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):X0(l.part,
n.choices.length===1)},l.part)}):[];return a(ht,{open:!!t,onOpenChange:o(l=>{l||io.set(null)},"onOpenChange"),children:t?f(gt,{className:"cs-delete",children:[a(at,{children:a(lt,{children:`Delete ${r}\
?`})}),n?null:a(Xe,{quiet:!0,children:"Reading the game…"}),a(zt,{children:[...i,a(U,{onClick:o(()=>io.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(ew,
"DeleteDialog");var tw=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function xK(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(xK,"lastFlashedLine");function Cc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(Cc,"Fact");function Kc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(Kc,"Notes");function yK(e){if(e.step==="finding")return a(Xe,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Kc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:o(()=>{Lu(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:tw(t)},t.choice))}),a(Kc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Cc,{label:"Version",value:t.version??"—"}),a(Cc,{label:"Device",value:tw(t.device)}),
a(Cc,{label:"ROM size",value:At(t.sizeBytes,{unit:"KB"})}),a(Cc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:xK(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Kc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(Xe,{children:"Re\
ading the game…"}),a(Kc,{diagnostics:e.diagnostics})]})}o(yK,"body");function wK(e){let t=a(U,{disabled:e.step==="sending",onClick:Ec,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:o(()=>{sa(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{$0(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(wK,"actions");function Fu({surface:e}){let t=q0(),n=!!(t&&t.surface===e);return a(ht,{open:n,onOpenChange:o(
r=>{r||Ec()},"onOpenChange"),children:n?f(gt,{className:"cs-flash",children:[a(at,{children:a(lt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),yK(t),a(zt,{children:wK(t)})]}):null})}
o(Fu,"FlashDialog");function vK(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(vK,"blocker");var kK=60,nw=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function AK(e,t){return[...e].length>kK?"Too long":t.some(n=>nw(n)===nw(e))?"Taken":null}o(AK,"titleBlocker");var SK=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function zu({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(zu,"List");function EK({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(zu,{items:[...e.deleted,...n?[SK(n,"chat")]:[]],title:"Deleted"}),a(zu,{items:e.replaced,title:"Replaced"}),a(zu,{items:e.added,title:"Added"})]})}
o(EK,"Changes");function rw({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=N(()=>new Set);I(()=>h(new Set),[e]),I(()=>Jo("game\
s.removed",S=>{S?.left&&h(k=>new Set(k).add(S.id))}),[]);let m=o(()=>{i(null),r()},"close"),g=o(S=>{i(null),n(S)},"choose"),b=o(async()=>{let S={plan:null};i(S);let k;try{k=await De(ai,{action:"plan",
id:l.id})}catch(v){k={ok:!1,error:Je(v,"overwrite games")}}if(k?.ok!==!0){m(),D.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(v=>v===S?{plan:k}:v)},"overwrite"),x=o(()=>[
a(at,{children:a(lt,{children:`You already have ${l.title}`})},"head"),a(zt,{children:[a(U,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:m,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let S=p?vK(
p):null;return[a(at,{children:a(lt,{children:`Overwrite ${l.title}?`})},"head"),p?a(EK,{changes:d,plan:p},"changes"):a(Xe,{quiet:!0,children:"Reading the game…"},"reading"),a(zt,{children:[a(U,{disabled:!p||
!!S,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:S??void 0,variant:"destructive",children:S?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:S})]}):"Overwrite"},"overwrite"),a(U,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let S=s.title.trim(),k=AK(S,c.taken.filter(M=>!u.
has(M.id)).map(M=>M.title)),v=!!S&&!k,E=o(()=>{v&&g({choice:"rename",holder:l.id,title:S})},"submit");return[a(at,{children:a(lt,{children:"Rename"})},"head"),a(Ka,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>i({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),E())},"onKeyDown"),value:s.title},"\
title"),a(zt,{children:[a(U,{disabled:!v,onClick:E,size:"sm",title:k??void 0,variant:"default",children:k?f("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
U,{onClick:m,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(ht,{open:!!(t&&d),onOpenChange:o(S=>{S||m()},"onOpenChange"),children:t&&d?a(gt,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?A():y(),"shown")()}):null})}o(rw,"ConflictDialog");var mr="game+source",ow=o(e=>e.version&&"v"+e.version,"version"),Uu=o(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),sw=o(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),ju=o(e=>e.filter(Boolean).join(" · "),"join"),Nc=o(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function iw({game:e,library:t}){let n=fn(),
r=Tr(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Jt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}o(iw,"Cart");function Fo({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(Fo,"Row");function aw({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(iw,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:ju([e.author,ow(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:ju([sw(e),Uu(e),e.licence])})]})]})}o(aw,"Hero");function CK({report:e}){let[t,n]=N(!1);if(!e?.ok)return null;let r=e.files??[];return f(Ve,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(G,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Nc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(s=>f("div",{className:"dl-fs",children:[a(G,{name:"file",size:14}),a("span",{children:s.path}),a("code",{children:Nc(s.size)})]},s.path))}):
null]})}o(CK,"Files");function lw({answer:e,mode:t,setMode:n,edit:r,account:s,busy:i}){let{source:l,modes:c,rom:d,local:p}=e,u=c[t],h=["game",mr].filter(x=>c[x]?.ok),m=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[mr]?.ok&&!d))],g=[...new Set(m.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return f(Ve,{children:[f("div",{className:"\
dl-origin",children:[a(G,{name:p?"file-zip":b?"github":"link",size:17}),a("span",{children:p?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),p?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:p?"Change":"Edit"})]}),a(aw,{game:e}),h.length?a(Fo,{name:"Contents",children:h.length===1?a("div",{className:"dl-label",children:h[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:h.map(x=>a("button",{disabled:i,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,a(Fo,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(G,{name:"check",size:15}),d.path," · ",Nc(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===mr&&e.project?a(Fo,{name:"Project",children:a("code",{children:e.project})}):null,p?null:a(Fo,{name:b?"GitHub account access":"Connection",children:f("div",{className:"dl-yes",children:[a(G,{name:"\
shield",size:15}),b?s?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===mr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(CK,{report:u}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(x=>a("li",{children:x},x))}):null]})}o(lw,"PackageDetails");function cw({answer:e,mode:t,
result:n}){let r=t===mr;return f("div",{className:"dl-hero",children:[a(iw,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:ju([ow(e),r?Uu(e):sw(e),Nc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(G,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}o(cw,"Ready");function dw({game:e,approval:t}){return f(Ve,
{children:[a(aw,{game:{...e,...t},library:e}),a(Fo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Fo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Fo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Uu(t)})}),f("div",{className:"dl-warn",children:[a(G,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}o(dw,"BuildDetails");var KK=64*1024*1024,Wu=192*1024;function pw(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}o(pw,"selected");async function NK(e){let t=[...e.items??[]].map(s=>s.webkitGetAsEntry?.());
if(!t.some(s=>s?.isDirectory))return pw(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(s,i){let l=i+s.name;if(s.isFile){let d=await new Promise((p,u)=>s.
file(p,u));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=s.createReader();for(;;){let d=await new Promise((p,u)=>c.readEntries(p,u));if(!d.length)return;
for(let p of d)await r(p,l+"/")}}return o(r,"visit"),await r(t[0],""),n}o(NK,"dropped");async function BK(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}o(BK,"encode");async function uw(e,t,n,r){let s=await e;if(!s.length)throw new Error("The folder is empty.");let i=s[0].path.includes("/");if(!i&&s.length!==1)throw new Error(
"Choose one game at a time.");let l=s.reduce((m,{file:g})=>m+g.size,0);if(l>KK||s.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],p=0,u=0;async function h(){if(!n())throw new Error("\
Cancelled");let m=await De(mo,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!m?.ok)throw new Error(m?.error||"Choose the game again.");u+=p,n()&&r(Math.round(100*u/(l||1))),d=[],p=0}o(h,"flus\
h");try{for(let{file:m,path:g}of s)for(let b=0;b<m.size||b===0;b+=Wu){if(!n())return null;let x=m.slice(b,b+Wu);(p+x.size>Wu||d.length>=64)&&await h(),d.push({path:g,offset:b,data:await BK(x)}),p+=x.size}
return d.length&&await h(),n()?await De(mo,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&De(mo,{action:"discard",requestId:t}).catch(()=>{})}}o(uw,"transferF\
iles");function fw({select:e}){let t=L(null),n=L(null),r=o(s=>{s.target.files.length&&e(pw(s.target.files)),s.target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:s=>s.preventDefault(),
onDrop:s=>{s.preventDefault(),e(NK(s.dataTransfer))},children:[a(G,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),f("div",{className:"dl-buttons",children:[f(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(G,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(G,{name:"\
folder",size:15}),"Choose folder"]})]})]})}o(fw,"Import");function RK(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}o(RK,"origin");var mw=o(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),hw=o(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function ia({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(G,{name:e,size:16}),t]})}o(ia,"Primary");function gw({ctx:e,initial:t,close:n,
jobs:r,games:s,onPlay:i,onReview:l}){let[c,d]=N(!!(t.game?.install?.local&&!t.build)),[p,u]=N(()=>RK(t.game)),[h,m]=N(null),[g,b]=N(null),[x,y]=N(null),[A,w]=N("game"),[S,k]=N(!1),[v,E]=N(null),[M,K]=N(
null),[B,C]=N(!1),[O,P]=N(!1),[_,R]=N(null),[T,F]=N(t.build?t.game:null),[z,j]=N(null),V=L(0),q=Go(e),W=r[_],Y=W?.state==="succeeded"&&W.result?.id?W.result:null,$=mw(x),ae=s.find(he=>he.id===($?.id??
x?.conflict?.holder.id)),ce=Object.values(r).find(he=>he.kind==="install"&&he.game===x?.id&&rt(he)),ne=O||rt(W)||!!(_&&!W&&q[_]),fe=ne||!!ce||ae&&rt(so(r,ae)),Z=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(
W?.error?.code),Q=$&&$.commit===x.commit&&(x.local||$.ref===x.source.ref)&&$.mode===A,ie=Q&&($.repair??ae?.install?.repair),ue=Q&&!ie,xe=c?"Import":"Download",Oe=ie?"Restore ROM":ue?"Installed":$?.mode===
A?"Update":xe+(A===mr?" source":" game"),J=Y&&!T,oe=Y?.playable===!0,X=T?"Allow build?":J?(oe?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function re(){V.current++,k(!1),E(null),y(null),
m(null),b(null),K(null),R(null),l(null)}o(re,"reset");async function le({selection:he,access:Be=null,build:Fe,chooseAccount:An=!1}={}){re();let $t=V.current,Qe=o(()=>$t===V.current,"active");k(!0),m(Be);
try{if(An){let st=await De(mo,{action:"accounts"});if(!Qe())return;st?.accounts?.length?b(st.accounts):K({message:st?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let mt=Fe?
{action:"buildPreview",id:Fe.id}:{previewLink:p.trim(),...Be?{account:Be}:{}},Ee=he?await uw(he,Hn(),Qe,E):await De(mo,mt,66e4);if(!Qe())return;if(Ee?.ok)if(Fe)j(Ee.approval);else{let st=mw(Ee),Sn=t.source&&
st&&st.id===t.game.id&&!Ee.local?mr:st?.mode??"game";w(Ee.modes[Sn]?.ok?Sn:Ee.modes.game?.ok?"game":mr),y(Ee),l(Ee.id)}else{let st=mt.previewLink&&mt.previewLink.length<=2048&&Ee?.code==="BAD_PARAMS";
K({message:st?"Reload HermRetro to preview this game.":hw(Ee),code:Ee?.code})}}catch(mt){Qe()&&K({message:he?mt.message:Je(mt,"read game links")})}finally{Qe()&&k(!1)}}o(le,"preview"),I(()=>(t.build?le(
{build:t.game}):p&&le(),()=>{V.current++}),[]),I(()=>{(W?.state==="needsChoice"||W?.state==="succeeded"&&(!Y||T))&&n()},[W?.state]);async function ge(he){if(ne)return;if(!T&&x.conflict&&!he){C(!0);return}
C(!1),P(!0),K(null);let Be=T?{action:"build",id:T.id,approval:z}:{reviewedSource:x.source,commit:x.commit,mode:A,title:x.title,identity:x.id,...$?{holder:$.id,reviewedMode:!0}:{},...he?{conflict:he}:{}},
Fe=await Un(e,li,Be);P(!1),Fe.error?K({message:Fe.error}):R(Fe.job?.id??Fe.requestId)}o(ge,"start");async function qe(){if(!ne||T)return n();if(rt(W))try{let he=await De(li,{action:"cancel",requestId:W.
id,game:W.game});he?.ok?n():K({message:hw(he)})}catch(he){K({message:Je(he,"cancel download")})}}o(qe,"cancel");function Me(he){re(),d(he)}o(Me,"tab");function ze(he){re(),u(he)}o(ze,"change");function se(){
n(),oe?i(Y.id):Ht(e,{id:Y.id,source:!0})}o(se,"finish");function be(){let he=s.find(Be=>Be.id===Y.id)??{...x,id:Y.id};F(he),le({build:he})}o(be,"build");let Ie=M?.message||W?.error?.error,Ce=/^(ssh:\/\/|[^/]+@)/.
test(p.trim()),$e=S&&v!==null&&v<100?"Importing "+v+"%":"Reading…";return a(ht,{open:!0,onOpenChange:he=>{he||n()},children:f(gt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:he=>{he.preventDefault(),t.opener?.focus?.()},children:[f(at,{children:[a(lt,{children:X}),!J&&!T?f("div",{className:"cs-share-options",children:[f("button",{disabled:ne,
"aria-pressed":!c,onClick:()=>Me(!1),children:[a(G,{name:"github",size:16}),"GitHub"]}),f("button",{disabled:ne,"aria-pressed":c,onClick:()=>Me(!0),children:[a(G,{name:"folder-opened",size:16}),"Impor\
t"]})]}):null]}),f("div",{className:"cs-share-body",children:[T?z?a(dw,{game:T,approval:z}):null:J?a(cw,{answer:x,mode:A,result:Y}):x?a(lw,{answer:x,mode:A,setMode:w,edit:re,account:h,busy:ne}):c?S?null:
a(fw,{select:he=>le({selection:he})}):f("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(G,{name:"link",size:15}),a("input",{"aria-l\
abel":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:he=>ze(he.target.value),onKeyDown:he=>{he.key==="Enter"&&p.trim()&&!S&&le()}}),p?a("button",{"aria-label":"\
Clear link",onClick:()=>ze(""),children:a(G,{name:"close",size:15})}):null]}),f("div",{className:"dl-yes dl-access",children:[a(G,{name:"shield",size:15}),Ce?"SSH":h?"@"+h:"No GitHub account access"]}),
g?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(he=>f("button",{className:"dl-browse",onClick:()=>le({access:he}),children:[
"@",he]},he))})]}):null]}),S&&(c||T)?a("p",{role:"status",children:$e}):null,ce&&!ne?a("p",{role:"status",children:oo(ce)}):null,Ie?a("p",{role:"alert",children:Ie}):null]}),f("div",{className:"cs-sha\
re-actions",children:[a("button",{disabled:ne&&!rt(W),onClick:qe,children:J?"Done":T?ne?"Close":"Not now":"Cancel"}),ne&&!T?a("button",{onClick:n,children:"Hide"}):null,T?a(ia,{icon:"tools",disabled:!z||
ne,onClick:()=>ge(),children:ne?"Building…":"Allow build"}):J?f("div",{className:"dl-buttons",children:[oe?null:f("button",{onClick:be,children:[a(G,{name:"tools",size:15}),"Build ROM"]}),a(ia,{icon:oe?
"play":"folder-opened",onClick:se,children:oe?"Play":"Open project"})]}):Z?a(ia,{icon:"refresh",onClick:()=>c?re():le(),children:c?"Choose again":"Preview again"}):x?a(ia,{icon:"cloud-download",disabled:fe||
ue||!x.modes[A]?.ok,onClick:()=>ge(),children:ne?oo(W):Oe}):c?null:f("div",{className:"dl-buttons",children:[M?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>le({chooseAccount:!0}),children:"Use GitH\
ub account"}):null,a(ia,{icon:"arrow-right",disabled:S||!p.trim(),onClick:()=>le(),children:S?$e:"Preview"})]})]}),x?.conflict?a(rw,{conflict:x.conflict,mode:B?A:null,onChoose:ge,onClose:()=>C(!1)}):null]})})}
o(gw,"DownloadDialog");var MK=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function PK(e,t,n){let r=t.expect?.baseline??{},s=e?so(n,e):null;return!e||rt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(PK,"changedSince");function _K(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}o(_K,"choiceTitle");function bw({ctx:e,jobs:t,games:n}){let r=Go(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?
n.find(d=>d.id===s.game)??null:null,l=s?PK(i,s,t):!1;I(()=>{s&&l&&ro(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(ro(e,s.id),d==="keep_mine"||!p)return;let u=await Un(e,p.method,{...p.params,
choice:d,expect:s.expect});u.error&&D.notify({kind:"error",message:u.error})},"choose");return a(ht,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&ro(e,s.id)},"onOpenChange"),children:f(gt,{className:"cs-d\
l-choice",children:[a(at,{children:a(lt,{children:_K(s?.expect)})}),a(zt,{children:MK.map(([d,p])=>a(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},
d))})]})})}o(bw,"ChoiceDialog");async function Bc(e,t,n){let r=await Un(e,t,n);r.error&&D.notify({kind:"error",message:r.error})}o(Bc,"changeGame");var xw=o((e,t)=>({preview:o((n,r=!1)=>t({game:n,source:r}),"preview"),build:o(n=>t({
game:n,build:!0}),"build"),remix:o(n=>Bc(e,li,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:o(n=>Bc(e,Sd,{updateId:n.id}),"update"),goBack:o(n=>Bc(e,bm,{id:n.id}),"goBack"),reinstall:o(
n=>Bc(e,Sd,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function TK({job:e}){return f("article",{className:"cs-gcard",children:[a(ws,{disabled:!0,game:null,label:e.title,title:e.title}),f(
"div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gst warn",children:[a("i",{}),oo(e)]})})]})]})}o(TK,"Installin\
g");function IK({jobs:e,games:t}){let n=Object.fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>so(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(rt).map(s=>`${n[s.
game]??s.title}: ${oo(s)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(IK,"Announcer");function yw({ctx:e,cards:t=[],games:n,jobs:r,reviewing:s}){let i=Object.
values(r).filter(l=>l.kind==="install"&&rt(l)&&l.game!==s);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||i.length?a("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(TK,{job:l},l.id))]}):null,a(bw,{ctx:e,games:n,jobs:r}),a(IK,{games:n,jobs:r})]})}o(yw,"Downloaded");function DK({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(DK,"DeviceStrip");function ww({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Ou([e]),s=Sc(e,{hardwareOn:t,busy:rt(e.job)||wn(r[e.id]??e.deviceOp)});return[a(_s,{disabled:!!s,
icon:"desktop-download",run:o(()=>sa(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Fu,{surface:"bar"},"dialog")]}o(ww,"InstallButton");function OK({hardwareOn:e,onSetUpDevice:t}){
return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(OK,"DeviceChip");function GK({games:e,ops:t}){let n=e.map(r=>[r,Ac(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(GK,"FlashAnnouncer");function LK({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(G,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(LK,"NewGameCard");function FK({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(W0,{ctx:e,path:t.data?.gamesDir},"folder"),[m,g]=N(null),[b,x]=N(null),y=xw(e,g),A=f(U,{onClick:o(M=>g({opener:M.currentTarget}),"onClick"),size:"sm",variant:"outline",children:[a(G,{name:"\
cloud-download",size:14}),"Download"]},"download"),w=f(U,{onClick:c,size:"sm",variant:"default",children:[a(G,{name:"add",size:14}),"New game"]}),S=[m?a(gw,{ctx:e,initial:m,games:u??[],jobs:n,onPlay:l,
onReview:x,close:o(()=>{g(null),x(null)},"close")},"download"):null,a(Fu,{surface:"shelf"},"flash"),a(ew,{ctx:e},"delete"),a(GK,{games:u??[],ops:r.ops},"announce")],k=o(M=>a(J0,{ctx:e,game:M,job:so(n,
M),changes:y,deviceOp:r.ops[M.id]??M.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Z0,onInstall:o(K=>sa(K,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},M.id),"card"),v=a(yw,{ctx:e,reviewing:b,cards:(u??
[]).filter(M=>M.section==="downloaded").map(k),games:u??[],jobs:n},"downloaded"),E=s?a(St,{children:s}):null;return s&&!u?.length?[a(Hl,{title:"Your games"},"head"),f("div",{className:"cs-col",style:{
gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:E}),a("div",{children:w})]},"err")]:u?u.length?[a(Hl,{title:"Your games",children:[a(OK,{hardwareOn:i,onSetUpDevice:d},"hw"),A,a("span",
{style:{display:"contents"},children:w},"new")]},"head"),E?a("div",{role:"alert",children:E},"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-tit\
le",children:"My games"}),f("div",{className:"cs-shelf",children:[...u.filter(M=>M.section!=="downloaded").map(k),a(LK,{onNewGame:c},"new")]})]},"mine"),v,h,...S]:[a(DK,{hardwareOn:i,onSetUpDevice:d},
"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(St,{children:"Games you make with Hermes land here\
, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[A,a(U,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",
{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(U0,{})]},"empty"),v,...S]:[a(Hl,{title:"Your games"},"head"),a(Xe,{quiet:!0,children:"\
Reading your games…"},"wait")]}o(FK,"GamesPage");function vw({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=vc(e.ctx,e.viaProfile,e.games.
data?.games),s=Ou(e.games.data?.games);return H0(e.viaProfile),a(FK,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Yn("games.coverReq\
uested",{game:i,prompt:V0}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,onSetUpDevice:e.setUpDevice})}o(vw,"Games");var kw=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${ee};letter-spacing:.1e\
m;margin:0;
text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-a\
ctions{
align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 \
0
0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direct\
ion:column;
gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${ee};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:f\
lex;
flex-direction:column;font:12px ${ee};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-downl\
oad
.cs-share-game .cs-cart{width:132px;flex:none}.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-tit\
le
p{font-size:14px;color:var(--ui-text-primary);line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${ee};color:var(--ui-text-secondary)\
}
.cs-download .cs-share-title{flex:1;min-width:0}.cs-download .dl-origin,.cs-download .dl-plain,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons,.cs-download \
.dl-choice{
display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;margin:20px 0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${ee}}
.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button,.cs-download .dl-plain{color:var(--ui-accent);background:none;border:0;padding:0;font:600 12px/1 ${ee}}.cs-download .cs-share-review{\

position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-review code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.c\
s-download
.cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 12px/1.5 ${ee};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{
font:12px/1.3 ${ee};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:16px}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,va\
r(--ui-accent)
75%,transparent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-s\
ize:24px}
.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-download .dl-browse{font:600 12px/1.2 ${ee};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--u\
i-stroke-secondary)}
.cs-download .dl-status{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px/1.4 ${ee};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-lin\
k-entry
h3{font-size:19px;color:var(--ui-text-secondary);margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-\
download
.dl-warn{font-size:14px;line-height:1.5;display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-butto\
ns{
justify-content:center}.cs-download .dl-label{font:12px/1.5 ${ee}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;
justify-items:center;gap:15px;padding:26px 0}.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-download .dl-hero code{line-height:1}.cs-download .cs-share\
-actions
.dl-plain{color:var(--ui-accent);border:none;padding:0}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;bo\
rder:0}
.cs-download .dl-origin>button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-download .dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert\
]{
color:var(--ui-yellow)}.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-wrap:anywhere}.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disable\
d{
cursor:default}@media(max-width:530px),(max-height:600px){.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-game{gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:2\
2px}
.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Aw={id:"games",label:"Games",Page:vw,css:[G0,kw,L0,O0],register:T0,listens:{"games.removed":F0},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[kc],"emulator.barActions":[ww]}};async function Rc(e,t){let n=await e(hm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Rc,"readGameBuildStatus");function zK({game:e,open:t}){let n=Ke({queryKey:[H,"captures",e?.id??null],queryFn:o(()=>yt(fm,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(qr,{children:Je(n.error,"list captures")}):r.length?r.map(s=>f("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(qr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(zK,"Captures");function Mc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===kt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ct,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Kr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Pt(t)?null:a(_s,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ct,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(U,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(G,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ct,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(G,{name:"screen-full",size:14})})})})]},"bar"),a(zK,{game:t,
open:p&&i},"caps")]}o(Mc,"EmulatorBar");function Pc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(U,{onClick:n,size:"sm",
variant:"default",children:[a(G,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Pc,"OverPlayer");var Sw=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function _c(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(_c,"rngOf");var ut=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Gt=32;function Ew(e){let t=Math.ceil(e.W/Gt)+1,n=Math.ceil((e.H+64)/Gt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Gt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Gt)),p=Math.max(0,Math.floor((l.y+64)/Gt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Gt));for(let h=p;h<=u;h++)for(let m=c;m<=d;m++)i[h*t+m].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(Ew,"indexColliders");function zo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Gt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Gt)),d=Math.max(0,Math.floor((n.y-8+64)/Gt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Gt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let m of t[u*e.gw+h])m._st!==i&&(m._st=i,s.push(m));if(r)for(let u of r)s.push(u);return s}o(zo,"near");function Lt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
zo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?zo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let m of c)ut(t,m)&&(t.vx>0&&p+t.w<=m.x+.01?(t.x=m.x-t.w,l=!0):t.vx<0&&p>=m.x+m.w-.01&&(t.x=m.x+m.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let m of c)ut(t,m)&&(t.vy>0&&u<=m.y+.01?(t.y=m.y-t.h,t.vy=0,s=m):t.vy<0&&h>=m.y+m.h-.01&&(t.y=m.y+m.h,t.vy=0,i=m));if(!n&&t.vy>=0)for(let m of d){let g=m.
y;t.x+t.w>m.x&&t.x<m.x+m.w&&u<=g+.01+Math.max(0,m.dy||0)+(m.dy<0?-m.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=m)}return{ground:s,bumped:i,wall:l}}o(Lt,"physStep");function Cw(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of zo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of zo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(Cw,"solidAt");var jo=2,Kw=1e3/60,jK=150,UK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function WK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/jo),Math.ceil((i.right-n.left)/jo)])}return r}o(WK,"flatSpans");function Nw({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:m,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,A="",w="",
S="",k=null,v=null,E=null,M=0,K=null,B=null,C=o(()=>!!m?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*jo}px`);let O=o(()=>{k!==null&&l(k),k=null,E=null},"pause"),P=o(V=>{if(k=null,g()||
C()){O();return}M+=Math.min(100,V-(E??V)),E=V;let q=0;for(;M>=Kw&&q<4;)y.step(),M-=Kw,q++;q&&y.render(),k=i(P)},"frame"),_=o(()=>{if(v=null,g())return;let V={width:e.offsetWidth,height:e.offsetHeight};
if(V.width<40||V.height<40){O();return}let q=Math.ceil(V.width/jo),W=Math.ceil(V.height/jo),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),$=WK(e,t),ae=JSON.stringify($),ce=Qa(e,u),ne=UK(ce.rgb);if(ce.
css!==S&&e.style.setProperty("--cs-at-bg",ce.css),S=ce.css,!y||y.W!==q||y.H!==W||A!==ae){let fe=y;if(y=n(s),y.build(q,W,{flat:$}),A=ae,t.style.width=`${q*jo}px`,t.style.height=`${W*jo}px`,y.attach(t,ne),
C())for(let Z=0;Z<90;Z++)y.step();fe&&Object.assign(y,{score:fe.score,coinsGot:fe.coinsGot}),(Y||fe?.arriving)&&(y.arrive(),y.arriving=Y),y.render()}else w!==ne&&(y.setPalette(ne),y.render());!!y.arriving!==
Y&&(Y&&y.arrive(),y.arriving=Y,y.render()),w=ne,!C()&&k===null&&(k=i(P))},"sync"),R=o((V,q=!y)=>{g()||v!==null||K||(q?K=p(()=>{K=null,_()}):v=c(_,V))},"schedule"),T=o(()=>{K?.(),K=null,v!==null&&d(v),
v=null},"cancelSync"),F=o(()=>{(g()||C())&&O(),!K&&(T(),R(0))},"motionChanged"),z=o(()=>{if(g())O(),e.style.removeProperty("--cs-at-bg"),S="",B?.(),B=null;else if(!B){let V=h("data-at-flat",()=>R(jK)),
q=x(()=>R(0));B=o(()=>{V(),q()},"unwatchPage")}T(),R(0,!0)},"visibilityChanged"),j=b(z);return m?.addEventListener("change",F),z(),()=>{O(),T(),B?.(),j(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),m?.removeEventListener("change",F)}}o(Nw,"runAttract");function Rw(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of qK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(Rw,"buildSurfaces");function qK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of zo(e,e.sGrid,d))if(ut(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(qK,"standRuns");function $K(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of zo(e,e.sGrid,c))if(ut(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o($K,"trimSpan");function Wo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Wo,"surfaceAt");function hr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,m=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=m*1.4;let g=Lt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(m===0)return null;continue}if(u===0)continue;return{s:Wo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(hr,"simulate");function Mw(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Lt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(Mw,"trail");function $u(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Lt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Wo(e,r.x+10/2,r.y+28)}return null}o($u,"landsFrom");var Bw=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Pw(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),m=n.get(c.s.id);(!m||h<m.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Bw)r(hr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Bw)r(hr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(hr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(hr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(Pw,"edgesFor");function Ic(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Ic,"withoutMovers");function _w(e){Ic(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Pw(e,t))})}o(_w,"buildEdges");function Tw(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of qo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,E)=>E.y-v.y);if(!p.length)break;let u=p[0],
h=s(u.y),m=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((v,E)=>{if(v>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let M=E;M<E+3;M++)if(!t(M,v)||e.at(M,v)!==0||e.at(M,v-1)!==0||e.at(M,v-2)!==0||e.
at(M,v+1)!==0||M>0&&e.at(M-1,v)!==0&&M===E||e.at(M+1,v)!==0&&M===E+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let E of[m-1,g-1,m-3,g+1,Math.floor((m+g)/2)-1,m-4,g+2])if(x(h+v,E)){b={r:h+v,c:E};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:A}=b;for(let v=A;v<A+3;v++)e.grid[y*e.cols+v]=5;let w={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let S=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Gt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Gt));v++)for(let E=Math.max(0,Math.floor(w.x/Gt));E<=Math.min(S-1,Math.floor((w.x+w.w)/Gt));E++)e.oGrid[v*S+E].push(w);let k={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!$K(e,k)){i.add(u.id);continue}e.surfaces.push(k),Ic(e,()=>{for(let v of e.surfaces)(v===k||Math.abs(v.y-k.y)<160&&v.x1>k.x0-160&&v.x0<k.x1+160)&&e.edges.
set(v.id,Pw(e,v))}),l++}return l}o(Tw,"connect");function qo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(qo,"shortest");function Iw(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(Iw,"firstEdge");function Dw(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(ut({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ut({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let A of b){
let w={x:A.x,y:A.y,w:12,h:16};if(i(w)||c(w))return null;y.push(A)}for(let A of y)x&&(A.arc=x),e.coinSpots.push(A);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Ic(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=x.y+4).sort(()=>t()-.5);for(let A of y){
let w=Mw(e,A.tx,x.y,A.lx);if(!w)continue;let S=[],k=null;for(let B of w)(!k||Math.hypot(B.x-k.x,B.y-k.y)>=30)&&(S.push({x:Math.round(B.x)-6,y:Math.round(B.y)-8}),k=B);let v=S.slice(1,-1).filter(B=>!i(
{x:B.x,y:B.y,w:12,h:16}));if(v.length<3)continue;let E=Math.floor((v.length-Math.min(4,v.length))/2),M={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},K=d(v.slice(E,E+Math.min(4,v.length)),M);if(K){M.coins=
K,e.arcs.push(M);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),m=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&m[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of m)b.sort(()=>t()-
.5);let g=[];for(let b=0;m.some(x=>x.length);b++){let x=m[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let A=0;A<x&&e.coinSpots.length<h;A++){let w=b.l+A*y,S=w+y,k=S-w>=90&&t()<.6?3:2,v=30,E=t()<.25?52:0,M=(k-1)*v,K=w+M/2+t()*Math.max(
0,S-w-M);d(Array.from({length:k},(B,C)=>({x:Math.round(K+(C-(k-1)/2)*v)-6,y:b.y-22-E})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let S of e.surfaces)
b.x+6>=S.l-1&&b.x+6<=S.r+1&&S.y>=b.y+16&&(!y||S.y<y.y)&&(y=S);if(!y)return!1;let A={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ut(A,x))return!0;let w={...A,vy:-6.6};for(let S=0;S<90;S++){if(Lt(e,w,
!1),ut(w,x))return!0;if(w.vy===0&&S>2)break}return!1})}o(Dw,"placeCoins");function Ow(e,t,n,{flat:r=[]}={}){let s=_c(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((P,_)=>P<0||P>=i||_<0||_>=l?0:d[_*i+P],"at"),u=o((P,_,R)=>{P>=0&&P<i&&
_>=0&&_<l&&(d[_*i+P]=R)},"set"),h=o(P=>c+P*24,"cellY"),m=o((P,_)=>_>=1,"free"),g=l-2;for(let P=0;P<i;P++)u(P,g,1),u(P,g+1,2);let b=new Uint8Array(i),x=o((P,_)=>{for(let R=Math.max(0,P);R<=Math.min(i-1,
_);R++)b[R]=1},"claim"),y=o((P,_)=>{for(let R=P;R<=_;R++)if(R<2||R>i-3||b[R])return!1;return!0},"open"),A=[],w=o((P,_,R)=>{for(let T=1;T<=R;T++)u(P,g-T,6),u(P+1,g-T,6);A.push({c:P,dir:_,h:R,x:P*24,y:h(
g-R),timer:60+Math.floor(s()*300)}),x(P-1,P+2)},"pipe");for(let[P,_]of r)x(Math.floor(P/24)-1,Math.ceil(_/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),x(i-5,i-1));
let P=Math.floor(i/26);for(let _=0;_<P*3&&A.length<2+P;_++){let R=4+Math.floor(s()*(i-8));y(R-1,R+2)&&w(R,s()<.5?-1:1,2)}}let S=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let _=0;_<P*6&&S.length<
P;_++){let T=3+Math.floor(s()*(i-6-2));if(y(T-2,T+2+1)){for(let F=T;F<T+2;F++)u(F,g,0),u(F,g+1,0);S.push({c0:T,c1:T+2-1}),x(T-2,T+2+1)}}}if(l>=9){let P=Math.floor(i/22);for(let _=0,R=0;_<P*6&&R<P;_++){
let T=2+Math.floor(s()*2),F=3+Math.floor(s()*(i-6-2*T));if(y(F-1,F+2*T)){for(let z=0;z<T;z++)for(let j=0;j<=z;j++)u(F+z,g-1-j,8),u(F+2*T-1-z,g-1-j,8);x(F-1,F+2*T),R++}}}if(l>=18){let P=Math.floor(i/30);
for(let _=0,R=0;_<P*8&&R<P;_++){let T=4+Math.floor(s()*Math.min(6,l/4)),F=4+Math.floor(s()*(i-9)),z=y(F-1,F+2);for(let j=1;j<=T+2&&z;j++)for(let V=F-1;V<=F+2;V++)(!m(V,g-j)||p(V,g-j)!==0)&&(z=!1);if(z){
for(let j=1;j<=T;j++)u(F,g-j,8),u(F+1,g-j,8);u(F-1,g-T,5),u(F+2,g-T,5),x(F-1,F+2),R++}}}let k=[],v=o((P,_,R=3)=>{for(let T=0;T<=R;T++)if(p(P,_+T)!==0&&T>0)return!1;return p(P,_)===0},"clear");{let P=[];
for(let _=g-3;_>=1;_-=3)P.push(_);P[P.length-1]>1&&P.push(1),P.forEach((_,R)=>{let T=R===P.length-1,F=(R%2?0:3)+Math.floor(s()*2),z="";for(;F<i;){let j=T?3+Math.floor(s()*3):3+Math.floor(s()*2),V=[];for(let ne=F;ne<
Math.min(i,F+j);ne++)V.push(ne);let q=o(ne=>p(ne,_-1)===0&&(_<2||p(ne,_-2)===0),"head"),W=V.filter(ne=>m(ne,_)&&p(ne,_)===0&&q(ne)&&v(ne,_,2)),Y=V.filter(ne=>m(ne,_)&&p(ne,_)===0&&q(ne)&&v(ne,_,2)),$=s();
(T||R===0)&&($=0);let ae=$<.52?"ledge":$<.84?"brick":"qline";ae===z&&ae!=="ledge"&&(ae="ledge"),ae==="island"&&(_>g-4||Y.length<3||Y.some(ne=>!m(ne,_+1)||p(ne,_+1)!==0))&&(ae="ledge"),(ae==="brick"||ae===
"qline")&&Y.length<3&&(ae="ledge");let ce=!1;if(ae==="ledge")for(let ne of W)u(ne,_,5),ce=!0;else if(ae==="brick"){for(let fe of Y)u(fe,_,3);let ne=Y[1+Math.floor(s()*(Y.length-2))];u(ne,_,4),ce=!0}else if(ae===
"island"){for(let ne of Y)u(ne,_,1),u(ne,_+1,2);ce=!0}else{for(let ne=0;ne<Y.length;ne+=2)u(Y[ne],_,4);ce=!0}ce&&(z=ae),F+=j+(ce?2+Math.floor(s()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let P of[1,-1]){
let _=Math.max(4,Math.floor(i/4)),R=[];for(let z=3;z<g-3;z++)for(let j=0;j<_;j++){let V=P>0?i-1-j:j;(p(V,z)===5||p(V,z)===3)&&p(V,z-1)===0&&p(V-P,z-1)===0&&m(V,z-1)&&R.push([V,z])}if(!R.length)continue;
let[T,F]=R[Math.floor(s()*R.length)];u(T,F-1,7),E.push({c:T,r:F-1,x:T*24,y:h(F-1),timer:100+Math.floor(s()*200),dir:-P})}let M=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(p(P,g)===1&&p(P,g-1)===0&&p(P+
1,g-1)===0){M={x:P*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let P of S){let _=g-3,R=P.c0*24-40,T=(P.c1+1)*24-8+48;for(let F=Math.floor(R/24)-1;F<=Math.ceil(T/24);F++)for(let z of[_,_-1])p(F,z)===
5&&u(F,z,0);for(let F=Math.floor(R/24)-2;F<=Math.ceil(T/24)+1;F++)for(let z of[_-2,_-3])(p(F,z)===3||p(F,z)===4)&&u(F,z,5)}let K=[],B=[];for(let P=0;P<l;P++){let _=0;for(;_<i;){let R=p(_,P);if(R===1||
R===2||R===3||R===6||R===7||R===8){let T=_;for(;T+1<i&&[1,2,3,6,7,8].includes(p(T+1,P));)T++;K.push({x:_*24,y:h(P),w:(T-_+1)*24,h:24,kind:"tile"}),_=T+1}else if(R===4){let T={c:_,r:P,x:_*24,y:h(P),active:!0,
bump:0,reset:0};k.push(T),K.push({x:T.x,y:T.y,w:24,h:24,kind:"block",ref:T}),_++}else if(R===5){let T=_;for(;T+1<i&&p(T+1,P)===5;)T++;B.push({x:_*24,y:h(P),w:(T-_+1)*24,h:8,kind:"ledge"}),_=T+1}else _++}}
let C=[];for(let P of S){let _=h(g-3);if(_<48)continue;let R=P.c0*24-40,T=(P.c1+1)*24-8,F={x:R,y:_,w:48,h:8,x0:R,x1:T,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};C.push(F),B.push(F)}let O={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:K,oneways:B,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:S,movers:C,cannons:E,flag:M,rng:s,groundY:h(g)};Ew(O),Rw(O),_w(O),O.steps=Tw(O,m),Dw(O,s),O.decos=[];for(let P=0;P<
i;P++){if(p(P,g)!==1||p(P,g-1)!==0)continue;let _=s();_<.22?O.decos.push({type:"bush",x:P*24,y:O.groundY}):_<.36?O.decos.push({type:"flower",x:P*24+4,y:O.groundY,ph:Math.floor(s()*60)}):_<.42&&O.decos.
push({type:"tree",x:P*24,y:O.groundY})}return O}o(Ow,"buildLevel");var Gw={pickGoal(e){let t=this.L,n=this.girl,r=qo(t,e.id),s=[],i=o((h,m,g)=>{let b=null;for(let x of t.surfaces)h>=x.x0-2&&h<=x.x1+2&&x.y>=m&&x.y-m<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let m=i(h.x+6,h.y+16,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:m,x:h.x+6,jump:h.y+16<m.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let m=h.live.filter(b=>b.on).length;if(!m||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*m)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let m=i(
h.x+24/2,h.y+24,70);if(!m)continue;let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"block",ref:h,s:m,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let m=i(h.x+11,h.y+h.h-1,40);if(!m)continue;
let g=r.dist.get(m.id);g!==void 0&&s.push({kind:"item",ref:h,s:m,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let m=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,m/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,x=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let m=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));m>u&&(u=m,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let m=l.y+28,g=Lt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ut(l,p)){if(!(r.stompable&&l.vy>0&&m<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ut(l,x))&&!!Wo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if($u(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if($u(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Wo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Wo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=hr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=qo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Wo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let m=hr(
t,r,s,"jump",h);return m&&m.s&&m.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=qo(t,c.id),e.pathsFrom=c.id);let h=Iw(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let m=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of m){let x=hr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let x=hr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Lt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ut(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ut(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var HK=[-1,1],YK=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],QK={bug:[20,15],spiny:[20,14],blob:[18,13]},Lw={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Lt(t,s,!1);if(c.wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Lt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=QK[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Lt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;Cw(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ut(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!ut(c,d)||Math.abs(c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};ut(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let s=!1;for(let i of this.bullets)i.x+=i.vx,ut(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(s=!0);s&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of HK)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of YK)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Fw={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Dc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Fw,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Fw,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var VK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Hu=VK.map(e=>[...e].reverse().join("")),JK=22,Oc=12,Gc=15,Yu=o(([e,t])=>[JK-1-e,t],"ngM"),Qu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Yu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Yu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Yu)},zw=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],XK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Ww(){return Array.from({length:40},()=>Array(30).fill("."))}o(Ww,"ngGrid");function gr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(gr,"ngPut");function la(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&gr(e,n+l,r+i,s[l])})}o(la,"ngStamp");function Vu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;gr(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Vu,"ngLine");function ca(e,t,n,r,s,i){
Vu(e,t,n,r,s,i),Vu(e,t+1,n,r+1,s,i)}o(ca,"ngThick");var Lc=o(e=>e*Math.PI/180,"ngRad");function jw(e,t,n,r,s,i){let l=e+Math.sin(Lc(n))*s,c=t+Math.cos(Lc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Lc(
d))*i,ey:c+Math.cos(Lc(d))*i}}o(jw,"ngLimb");function qw(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(qw,"ngOutline");function Fc(e,t,n=()=>!0){let r=Ww();t(r),qw(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Fc,"n\
gLayer");var $o={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Uw(e){let t=Ww(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(K=>{let[B,C]=e.legs[K];return{k:K,...jw(n+(K==="f"?1:-2),i,B,-C,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(K=>K.ey)):-e.lift;i+=c;for(let K of l)K.ky+=c,K.ey+=c;let d=e.lean||0,p=i-2,u=p-zw.length,h=u+1,m=n-Oc+d,g=u-Hu.length+1+(e.lag||0),b=o(K=>{let B=n+d+(K==="\
f"?$o.dx:-$o.dx),[C,O]=e.arms[K];return{sx:B,...jw(B,h+1,C,O,$o.upper,$o.fore)}},"arm"),x=o((K,B)=>{let C=$o.thick?ca:Vu,O=$o.ink||"W";C(K,B.sx,h+1,B.kx,B.ky,O),C(K,B.kx,B.ky,B.ex,B.ey,O),$o.hand&&gr(
K,B.ex,B.ey+1,"W")},"drawArm"),y=o((K,B,C)=>{let O=Math.round(B.ex),P=Math.round(B.ey)+1;for(let _=-1;_<=(C?2:1);_++)gr(K,O+_,P,"K");gr(K,O,P-1,"K"),gr(K,O+1,P-1,"K")},"shoe"),A=Hu.slice(Gc),w=A.map(K=>K.
slice(0,Oc-1)),S=A.map(K=>".".repeat(Oc-1)+K.slice(Oc-1));la(t,w,m,g+Gc);let k=b("b");Fc(t,K=>x(K,k));let v=l[0];Fc(t,K=>{ca(K,n-2,i,v.kx,v.ky,"W"),ca(K,v.kx,v.ky,v.ex,v.ey,"W")}),y(t,v,!1),la(t,XK[e.
skirt||"still"],n-6,p),la(t,zw,n-5+d,u);let E=l[1];if(Fc(t,K=>{ca(K,n+1,i+1,E.kx,E.ky,"W"),ca(K,E.kx,E.ky,E.ex,E.ey,"W")},(K,B,C)=>!(C==="K"&&B<i+1)),y(t,E,!0),la(t,Hu.slice(0,Gc),m,g),la(t,S,m,g+Gc),
e.blink)for(let[K,B]of Qu.open)gr(t,m+K,g+B,"W");if(e.eyes==="x"){for(let[K,B]of Qu.hurtW)gr(t,m+K,g+B,"W");for(let[K,B]of Qu.hurtK)gr(t,m+K,g+B,"K")}let M=b("f");return Fc(t,K=>x(K,M)),qw(t),t.map(K=>K.
join(""))}o(Uw,"ngDraw");var ZK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function $w(){let e={};for(let[t,n]of Object.entries(ZK))e[t]=Array.isArray(n)?n.
map(Uw):Uw(n);return e}o($w,"ngFrames");var Hw=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Yw=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Qw=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Ju=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Vw=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Jw=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Xu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Xw=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Zw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],ev=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],tv=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],nv=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],rv=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],ov=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function yr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(yr,"canvas");function xr(e,t){let n=yr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(xr,"sprite");function eN(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(eN,"outlined");function br(e,t){let n=xr(e,t);return[n,sv(n)]}o(br,"pair");function sv(e){let t=yr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(sv,"flipped");var tN=$w();function iv(e){let t=Dc[e],n=o((i,l)=>{let c=i[0].length+2,d=xr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
eN(d,t.girlLine),[d,sv(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(tN).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:Zw.map(i=>br(i,t.bug)),bugFlat:br(ev,t.bug),spiny:tv.map(i=>br(i,t.spiny)),blob:nv.map(i=>br(i,t.blob)),blobFlat:br(rv,t.blob),bat:ov.map(i=>br(i,t.bat)),bullet:br(Yw,t.bullet),cannon:br(
Vw,t.cannon),coin:Hw.map(i=>xr(i,t.coin)),coinHud:xr(Jw,t.coin),wing:br(Qw,t.wing),heart:xr(Xu,{K:t.hud[0],R:t.hud[2]}),heartOff:xr(Xu,{K:t.hud[0],R:t.hud[4]}),spark:Xw.map(i=>xr(i,{W:t.spark})),q:xr(
Ju,{K:t.block[3]}),qHi:xr(Ju,{K:t.block[2]})}}o(iv,"makeSprites");var nN={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},rN={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},da=new Map;function av(e,t){return da.has(e)||(da.size>300&&da.clear(),da.set(e,t())),
da.get(e)}o(av,"remember");function zc(e,t){return av(`t|${e}|${t}`,()=>{let n=yr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(nN[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(zc,"pixelText");function lv(e,t){return av(`s|${e}|${t}`,()=>{let n=yr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=rN[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(lv,"smal\
lText");function cv(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=zc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=zc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=zc("DEMO PLAY",n.hud[3]),u=zc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let m=Math.round(r/2-d.width/2);m>l+8&&m+d.width<h-8&&t.drawImage(d,m,s+2),r>420&&
l+14+u.width<m-12&&t.drawImage(u,l+14,s+2)}o(cv,"drawHud");var oN=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),sN=[[3,3],[20,3],[3,20],[20,20]],iN=[[4,4],[19,4],[4,19],[19,19]],aN=[0,0,1,2,3],lN=[-6,-2,2,6],cN=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],dv={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Dc[e],this.spr=iv(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=yr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-
u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=yr(n,r),i=s.getContext("2d");{let m=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(oN);for(let x=0;x<r;x++){let y=x/r*m,A=Math.min(
m-1,Math.floor(y)),w=y-A;for(let S=0;S<n;S++){let k=A;A<m-1&&w>.78&&(k=(S+x)%2===0?A+1:A),A<m-1&&w>.9&&(k=A+1-((S+x*3)%4===0?1:0));let v=(x*n+S)*4,E=b[k];g.data[v]=E[0],g.data[v+1]=E[1],g.data[v+2]=E[2],
g.data[v+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let x=0;x<r*.6;x+=4)for(let y=x/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,x,1,1);if(t.moon){let x=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let A=-9;A<=9;A++)for(let w=-9;w<=9;w++)w*w+A*A<=81&&(w+4)**2+(A-2)**2>40&&i.fillRect(x+w,y+A,1,1)}}this.stars=[];let l=[];if(t.stars){let m=Math.round(n*r/1500);for(let g=0;g<
m;g++){let b=this.rng(),x={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};x.tw?this.
stars.push(x):l.push(x)}}let c=e.groundY,d=o((m,g,b,x,y,A)=>{i.fillStyle=A;for(let w=0;w<n;w++){let S=Math.round(g+m*(.5+.5*Math.sin(w*b+y))+m*.35*Math.sin(w*x+y*2));i.fillRect(w,c-S,1,S)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let m=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:m,i.fillRect(
g.x,g.y,1,1)}let p=this.tiles=yr(n,r),u=p.getContext("2d"),h=o(m=>m===1||m===2||m===3||m===4||m===6||m===7||m===8,"isSolidTop");for(let m of e.decos)m.type==="tree"&&this.drawTree(u,m.x,m.y);for(let m=0;m<
e.rows;m++)for(let g=0;g<e.cols;g++){let b=e.at(g,m),x=g*24,y=e.oy+m*24;b===1?this.drawGround(u,x,y,!h(e.at(g,m-1)),e.at(g-1,m)===0,e.at(g+1,m)===0):b===2?this.drawDirt(u,x,y,e.at(g-1,m)===0,e.at(g+1,
m)===0,m<e.gTop&&e.at(g,m+1)===0):b===3?this.drawBrick(u,x,y):b===5?this.drawLedge(u,x,y,e.at(g-1,m)!==5,e.at(g+1,m)!==5):b===8&&this.drawStone(u,x,y)}for(let m of e.pipes)this.drawPipe(u,m.x,m.y,m.h);
for(let m of e.cannons)this.drawCannon(u,m.x,m.y,m.dir);e.flag&&this.drawPole(u,e.flag);for(let m of e.decos)m.type==="bush"&&this.drawBush(u,m.x,m.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,s=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(s+c.ph)%c.per,p=d<48;e.fillStyle=p?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),p&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let p=0;p<24;p++){let u=Math.round(Math.sin(s*.12-p*.5)*1.5*(p/18));this.px(e,p<1?n.hud[0]:n.block[0],c+p,d+u,1,18-Math.floor(p/2)),this.px(e,n.hud[0],
c+p,d+u+18-Math.floor(p/2),1,1),this.px(e,n.hud[0],c+p,d+u-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[u,h]of sN)
this.px(e,n.block[3],c.x+u,d+h,1,1);let p=(s>>4)%6===0;e.drawImage(p?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[p,u]of iN)this.px(e,n.used[1],
c.x+p,d+u,2,2)}}for(let c of t.pits){let d=c.c0*24,p=(c.c1-c.c0+1)*24,u=t.groundY+14;this.px(e,n.water[0],d,u,p,this.H-u);for(let h=0;h<p;h++)(h+(s>>3))%6<2&&this.px(e,n.water[1],d+h,u,1,1);for(let h=0;h<
p;h+=1)(h*3+(s>>4))%11===0&&this.px(e,n.water[1],d+h,u+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=s+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=s>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&s&4)continue;let d=aN[(s+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let p=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((s>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(p)-6),Math.round(l.y-10-22*Math.sin(p)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&s&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(s>>2)%2?r.girl.inv:r.girl,p;this.arriving?p=d.cheer[s>>4&1]:l.stun>0?p=d.hurt:l.ground?l.cheerT>0?p=d.cheer[l.cheerT>>3&1]:l.landT>0?p=d.land:l.skidT>0&&l.vx!==0?p=d.skid:
l.vx!==0?p=d.run[Math.floor((l.dist||0)/3)%8]:p=l.blinkT<8?d.blink:d.idle[(s>>4)%4]:p=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[s>>3&1];let u=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(p=d.jumpTop);let h=p[u>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(lv(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of lN)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||cv(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,
r,s,i)},drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of cN)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
px(e,l.dirt[2],t+c,n+d+1,1,1);r&&this.px(e,l.dirt[2],t,n,1,24),s&&this.px(e,l.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.
px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),
this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+18,n+12,5,1)},drawLedge(e,t,n,r,s){let i=this.p;this.px(e,i.ledge[0],t,n,24,
1),this.px(e,i.ledge[1],t,n+1,24,6),this.px(e,i.ledge[2],t,n+7,24,1),this.px(e,i.ledge[0],t,n+2,24,1);for(let l=3;l<24;l+=8)this.px(e,i.ledge[2],t+l,n+4,2,2),this.px(e,i.ledge[0],t+l,n+4,1,1);r&&(this.
px(e,i.ledge[2],t,n,1,8),this.px(e,i.ledge[2],t+3,n+8,3,4),this.px(e,i.ledge[2],t+4,n+12,1,2)),s&&(this.px(e,i.ledge[2],t+24-1,n,1,8),this.px(e,i.ledge[2],t+24-6,n+8,3,4),this.px(e,i.ledge[2],t+24-5,n+
12,1,2))},drawPipe(e,t,n,r=2){let s=this.p,i=48,l=12,c=r*24-l;this.px(e,s.pipe[3],t,n,i,l),this.px(e,s.pipe[0],t+1,n+1,i-2,l-2),this.px(e,s.pipe[2],t+5,n+1,4,l-2),this.px(e,s.pipe[1],t+i-9,n+1,7,l-2),
this.px(e,s.pipe[3],t+3,n+l,i-6,c),this.px(e,s.pipe[0],t+4,n+l,i-8,c),this.px(e,s.pipe[2],t+8,n+l,4,c),this.px(e,s.pipe[1],t+i-13,n+l,7,c)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],
r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],
t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,
n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(
e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLLDD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((i,l)=>{for(let c=0;c<24;c++){let d=i[c];d!=="."&&this.px(e,d==="L"?r.deco[0]:r.deco[1],t+c,n-7+l,1,1)}})},drawTree(e,t,n){let r=this.p;this.
px(e,r.dirt[2],t+6,n-22,4,22);for(let s=-40;s<-16;s++)for(let i=-6;i<22;i++){let l=i-8,c=s+28;l*l/160+c*c/120<=1&&this.px(e,c>4||l>6?r.deco[1]:r.deco[0],t+i,n+s)}},drawEnemy(e,t){let n=this.spr,r=t.kind||
"bug",s=(r==="blob"?t.dir||1:t.vx)>0?0:1,i=Math.round(t.x-1),l=Math.round(t.y+t.h),c;if(r==="bug"?c=t.state==="squish"?n.bugFlat[s]:n.bug[t.state==="flip"?0:(t.t>>3)%4][s]:r==="spiny"?c=n.spiny[t.state===
"flip"?0:t.t>>3&1][s]:c=t.state==="squish"?n.blobFlat[s]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][s],t.state==="flip"){e.save(),e.translate(i,l),e.scale(1,-1),e.drawImage(c,0,0),
e.restore();return}e.drawImage(c,i,l-c.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let s=this.p;this.px(e,s.ledge[0],t,n,r,1),this.px(e,s.ledge[1],t,n+1,r,6),this.px(e,s.ledge[0],
t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,s.ledge[2],t+i,n+4,2,2)}};var pa=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=_c(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Ow(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=qo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let s of t.movers){let i=s.x+s.vx;(i<s.x0||i>s.x1)&&(s.vx=-s.vx),s.dx=s.vx,s.x+=s.vx}for(let s of this.
clouds)s.x+=s.vx,s.x>this.W+4&&(s.x=-s.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let s of t.blocks)s.bump>0&&s.bump--;let n=!1;for(let s of this.coins){if(!s.on){s.loose?n=!0:
s.pending&&--s.t<=0&&(s.on=!0,s.pending=!1,this.sparkle(s.x+2,s.y+4));continue}s.loose&&(s.rest||(Lt(t,s,!1).ground&&(s.rest=!0,s.vx=0),s.vx*=.96),(--s.life<=0||s.y>this.H)&&(s.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(s=>s.on||!s.loose));let r=0;for(let s=0;s<this.parts.length;s++){let i=this.parts[s];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(pa.prototype,Gw,Lw,dv);var pv={id:"platformer",css:[Sw],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=Nw({host:e,canvasEl:r,
makeWorld:o(i=>new pa(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var jc=[pv];var uv=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var fv=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var mv=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${ee};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vi\
sible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt-lock,.cs-opt-lock>[data-slot=scroll-\
area-viewport]{
overflow-y:hidden!important}.cs-opt-lock>[data-slot=scroll-area-scrollbar]{display:none}.cs-opt{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:color-mix(in srgb,black 38%,trans\
parent);
height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:color-mix(in srgb,var(--ui-bg-editor) 94%,transparent);\

box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;padding:30px 40px;position:relative;width:calc(1\
00%
- 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Ye};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(--ui-text-tertiary);font-style:normal}
.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;fo\
nt:700
15px/1 ${Ye};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-und\
erline-offset:6px}
.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:\
grid;
gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:aut\
o;
overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:pointer;display:gr\
id;
font:700 19px/1 ${Ye};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{grid-template-\
columns:var(--cs-opt-mark)
minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:hidden;text-overflow:ellipsis}.cs-opt-row:\
has(>
b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${ee};letter-spacing:.12em;margin-top:4px;white-space:normal}\

.cs-opt-row>span{align-items:center;color:var(--ui-text-primary);display:inline-flex;gap:14px;padding-left:14px}.cs-opt-row button{appearance:none;background:none;border:0;color:var(--ui-text-quaterna\
ry,
var(--ui-text-tertiary));cursor:pointer;font:inherit;padding:0}.cs-opt-row>span.cs-opt-dim,.cs-opt-row>span.cs-opt-picked{display:block;overflow:hidden;text-overflow:ellipsis}.cs-opt-row>span.cs-opt-d\
im{
color:var(--ui-text-tertiary)}.cs-opt-row>span.cs-opt-picked,.cs-opt-row>span.cs-opt-good{color:var(--ui-green)}.cs-opt-row>span.cs-opt-warn{color:var(--ui-yellow)}.cs-opt-row.on{background:color-mix(\
in
srgb,var(--ui-accent) 14%,transparent)}.cs-opt-row.on>i,.cs-opt-row.on button{color:var(--ui-accent)}.cs-opt-row.on>b{color:var(--ui-text-primary)}.cs-opt-row>span.cs-opt-danger,.cs-opt-row>span.cs-op\
t-danger
button,.cs-opt-row:has(>span.cs-opt-danger)>b,.cs-opt-row.on:has(>span.cs-opt-danger)>i{color:var(--ui-red)}.cs-opt-row.on:has(>span.cs-opt-danger){background:color-mix(in srgb,var(--ui-red) 14%,trans\
parent)}
.cs-opt-main{display:contents}.cs-opt-dlg{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 55%,transparent);display:flex;inset:0;justify-content:center;position:absolute;z-index:1}.\
cs-opt-dlg-box{
background:var(--ui-bg-editor);box-shadow:inset 0 0 0 3px var(--ui-red),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);display:grid;gap:22px;padding:32px 40px;text-align:center;width\
:min(440px,calc(100%
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Ye};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${ee};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${Ye};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${ee};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${Ye};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1 ${ee};
gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);co\
lor:var(--ui-text-primary);
font:inherit;margin-right:6px;padding:3px 6px}.cs-opt-aside{align-items:center;display:flex;justify-content:center}.cs-opt-device{aspect-ratio:850 / 1440;filter:drop-shadow(0 6px 0 color-mix(in srgb,b\
lack
35%,transparent));overflow:hidden;position:relative;width:176px}.cs-opt-shell{left:-44.7059%;max-width:none;position:absolute;top:-5.20833%;width:188.235%}.cs-opt-screen{aspect-ratio:10 / 9;image-rend\
ering:pixelated;
left:18.3529%;object-fit:contain;position:absolute;top:11.5278%;width:62.1177%}.cs-opt-device[data-skin^=transparent-] .cs-opt-screen{top:10.75%}.cs-opt-device[data-skin=supply-co] .cs-opt-shell{heigh\
t:135.02%;
left:-66.3%;top:-16.37%;width:230.55%}.cs-opt-preview{aspect-ratio:1230 / 776;box-shadow:0 0 0 3px var(--ui-accent);justify-self:center;overflow:hidden;width:min(444px,100%)}.cs-opt-preview.blank{back\
ground:var(--ui-bg-editor)}
.cs-bg-frame{height:100%;overflow:hidden;width:100%}.cs-bg-preview{height:776px;isolation:isolate;overflow:hidden;position:relative;transform-origin:0 0;width:1230px}@media(max-height:820px){.cs-opt-l\
ist{
max-height:calc(41px * 8)}}@media(max-height:640px){.cs-opt-list{max-height:calc(41px * 6)}}@container (max-width: 600px){.cs-opt-gear{padding:0 7px}.cs-opt-gear-label{display:none}.cs-opt-box{padding\
:24px
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var hv=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
x solid var(--ui-stroke-secondary);
background:var(--ui-bg-editor);color:var(--ui-text-primary);font:600 12px/1.2 system-ui,sans-serif;cursor:pointer;white-space:nowrap}.cs-fr-chip:hover,.cs-fr-install section button:hover{border-color:\
var(--ui-accent)}
.cs-fr-install section{position:absolute;top:calc(100% + 9px);right:0;box-sizing:border-box;width:min(300px,85cqi);max-height:65svh;overflow:auto;background:var(--ui-bg-editor);border:1px solid var(--\
ui-stroke-secondary);
box-shadow:0 12px 28px color-mix(in srgb,black 26%,transparent);padding:16px;display:grid;gap:12px;font-size:13px}.cs-fr-install progress{width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr-ins\
tall
section div{display:flex;justify-content:space-between;gap:8px}.cs-fr-install section span{color:var(--ui-text-tertiary)}.cs-fr-install [data-state=done]{color:var(--ui-green)}.cs-fr-install [data-sta\
te=running],
.cs-fr-chip .codicon{color:var(--ui-accent)}.cs-fr-install [data-state=failed],.cs-fr-install p,.cs-fr-chip[data-problem=true]{color:var(--ui-yellow);overflow-wrap:anywhere;margin:0}.cs-refresh{border\
:0;
background:transparent;color:var(--ui-text-secondary);cursor:pointer;padding:4px}.cs-top{align-items:center;background:var(--ui-bg-editor);border-bottom:1px solid var(--ui-stroke-tertiary);display:gri\
d;
gap:24px;grid-template-columns:minmax(max-content,1fr) auto minmax(max-content,1fr);padding:14px clamp(16px,3.5cqi,64px);position:sticky;top:0;z-index:10}.cs-brand{all:unset;color:var(--ui-text-primar\
y);
cursor:pointer;font:700 18px/.9 ${Ye};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${ee};gap:7px;letter-spacing:.12em;\

padding:7px 16px;text-transform:uppercase;white-space:nowrap}.cs-seg button+button{box-shadow:inset 1px 0 0 var(--ui-stroke-secondary)}.cs-seg button:hover{background:var(--ui-bg-quaternary);color:var\
(--ui-text-primary)}
.cs-seg button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:-2px}.cs-seg button[aria-current]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-seg button[ar\
ia-current]:focus-visible{
outline-color:var(--ui-bg-editor)}.cs-seg .live{background:var(--ui-green);border-radius:50%;box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent);height:6px;width:6px}.cs-seg button\
[aria-current]
.live{background:var(--ui-bg-editor);box-shadow:none}.cs-top-start{align-items:center;display:flex;min-width:0}.cs-top-end{align-items:center;display:flex;gap:8px;justify-content:flex-end;justify-self\
:end;
margin-right:var(--window-controls-right, 0px)}.cs-pad{display:flex;flex:1;flex-direction:column;gap:28px;isolation:isolate;padding:26px clamp(16px,3.5cqi,64px) 36px;position:relative}.cs-bg{inset:0;o\
verflow:hidden;
pointer-events:none;position:absolute;z-index:-1}.cs-bg[hidden]{display:none!important}.cs-pad.flush{gap:0;padding:0}.cs-chip{align-items:center;background:var(--ui-bg-quaternary);color:var(--ui-text-\
secondary);
display:inline-flex;font:400 11px/1 ${ee};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgr\
ound:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${ee};letter-spacing:.1em;padding:4px 6px;
text-transform:uppercase;white-space:nowrap}.cs-tag.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent);color:var(--ui-green)}.cs-tag.warn{background:color-mix(in srgb,var(--ui-yellow) \
12%,transparent);
color:var(--ui-yellow)}.cs-tag.bad{background:color-mix(in srgb,var(--ui-red) 13%,transparent);color:var(--ui-red)}.cs-tag.quiet{box-shadow:inset 0 0 0 1px var(--ui-stroke-tertiary);color:var(--ui-tex\
t-tertiary)}
.cs-tag.accent{background:var(--ui-bg-secondary);color:var(--ui-accent)}.cs-art{aspect-ratio:3 / 4;background:var(--ui-accent);flex:none;justify-self:center;max-width:440px;pointer-events:none;width:1\
00%;
-webkit-mask:var(--cs-hermes) center top / contain no-repeat,linear-gradient(currentColor 0 74%,transparent);-webkit-mask-composite:source-in;mask:var(--cs-hermes) center top / contain no-repeat,linea\
r-gradient(currentColor
0 74%,transparent);mask-composite:intersect}.cs-page-head{align-items:end;display:grid;gap:16px 28px;grid-template-columns:minmax(0,1fr) auto}.cs-page-head>.cs-col{gap:12px}.cs-tabs{border-bottom:1px \
solid
var(--ui-stroke-tertiary);display:flex;gap:4px;margin-top:-10px}.cs-tabs button{appearance:none;background:none;border:0;border-bottom:2px solid transparent;color:var(--ui-text-tertiary);cursor:pointe\
r;
font:700 10.5px/1 ${ee};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:\
var(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var gv=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
ansform:uppercase}
.cs-upd-chip.accent{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-upd-chip.accent>i{box-shadow:0 0 0\

3px color-mix(in srgb,var(--ui-accent) 25%,transparent)}.cs-upd-chip.good{background:color-mix(in srgb,var(--ui-green) 13%,transparent)}.cs-upd-chip.warn{background:color-mix(in srgb,var(--ui-yellow) \
12%,transparent)}
.cs-upd-chip.bad{background:color-mix(in srgb,var(--ui-red) 12%,transparent)}.cs-upd-chip:hover{filter:brightness(1.15)}.cs-upd-chip:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px\
}
.cs-upd-scrim{align-items:center;background:color-mix(in srgb,black 55%,transparent);backdrop-filter:blur(2px);display:flex;inset:0;justify-content:center;padding:24px;position:fixed;z-index:80}.cs-up\
d-dlg{
background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);border-radius:10px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 24px 60px color-mix(in srgb,black 55%\
,transparent);
display:flex;flex-direction:column;max-height:min(640px,calc(100vh - 48px));overflow:hidden;width:min(520px,100%)}.cs-upd-card{bottom:20px;position:fixed;right:20px;width:min(380px,calc(100vw - 32px))\
;
z-index:70}.cs-upd-card .cs-upd-dlg{max-height:min(460px,calc(100vh - 120px));width:100%}.cs-upd-head{display:flex;flex-direction:column;gap:10px;padding:22px 24px 16px;position:relative}.cs-upd-head \
h2{
font-size:30px;padding-right:24px}.cs-upd-card .cs-upd-head{padding:16px 18px 12px}.cs-upd-card .cs-upd-head h2{font-size:22px}.cs-upd-head h2 span{color:var(--ui-accent)}.cs-upd-ver{align-items:cente\
r;
color:var(--ui-text-secondary);display:flex;font:700 11px ${ee};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--u\
i-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${ee};letter-spacing:.08em}.cs-upd-\
relh
span{color:var(--ui-text-tertiary);font:11px ${ee}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${ee};letter-spacing:.14em;\

padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${ee};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;heigh\
t:100%;
transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:var(--ui-text-primary);display:flex;font-size:13px;gap:8\
px;
line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-card .cs-upd-wait{margin:0 18px 12px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px\

solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:fl\
ex;
font-size:13.5px;gap:10px}.cs-upd-steps li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text\
-secondary)}
.cs-upd-steps li[data-state=done]>:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:1\
1.5px/1.5
${ee};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Uc="",Zu=new WeakMap,bv="hermretro-page-style";function dN(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[wc,hv,gv,mv,fv,...jc.flatMap(n=>n.css??[]),...e.flatMap(
t),uv].join("")}o(dN,"composeStyles");function xv(e){Uc=dN(e)}o(xv,"installPageStyles");function Wc(){return me(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Zu.get(e);if(!t){let n=e.
getElementById(bv);n||(n=e.createElement("style"),n.id=bv,e.head.appendChild(n)),t={count:0,node:n},Zu.set(e,t)}return t.node.textContent!==Uc&&(t.node.textContent=Uc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Zu.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Uc}):null}o(Wc,"PageStyle");var yv=ye(!0),wr=ye(0),ua=ye({}),qc=ye({}),Ys=new Map,$c=new Set,ef=o(e=>`side:${e}`,"sideSurface"),wv=o(e=>`${H}.emulator.${e}`,"sideKey");var Hc=o((e,t)=>qc.set({...qc.get(),[e]:t}),"wait");function Yc(e,t){if(!t||typeof D.openWorkspace!="function")return!1;let n=wv(t.id),r=ef(t.id),s=document.documentElement.dataset.shell==="portal";s?
Hc(t.id,!0):Kt(r);try{let i=D.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(G,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(uN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Ys.delete(t.id),Hc(t.id,!1),Zt(r)},"onClose")});return Ys.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Hc(t.id,!1),Zt(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Yc,"openSideEmulator");function pN(e){let[t,n]=N(typeof ResizeObserver!=
"function");return I(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(pN,"useOnScreen");function uN({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===kt,i=ef(r),l=de(_t),c=de(wr),[d]=N(()=>typeof D.
paneVisibility=="function"?D.paneVisibility(n):yv),p=L(null),u=pN(p),h=de(d)!==!1&&u,m=!!de(qc)[r],g=l===i,b=g&&h&&!s;I(()=>{h&&(m||l===null)&&(Hc(r,!1),Kt(i))},[l,h,m]),I(()=>()=>Zt(i),[]);let x=Ke({
queryKey:[H,"gameBuildStatus","side",r],queryFn:o(()=>Rc(yt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=L({checking:b,tick:c}),A=x.data?.code==="NO_GAME";I(()=>Jo("game\
s.removed",$=>$?.id===r&&void x.refetch?.()),[r]),I(()=>{A&&!x.isError&&!x.isFetching&&Ys.get(r)?.()},[A,x.isError,x.isFetching]),I(()=>{let $=y.current;y.current={checking:b,tick:c},b&&(!$.checking||
c!==$.tick)&&x.refetch?.({cancelRefetch:$.checking})},[b,c]);let w=s?fo:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[S,k]=N(0),[v,E]=N(null),[M,K]=N(!1),B=de(ua)[r]??null,C=L(B?.seq??
0),[O,P]=N(null);I(()=>{let $=B?.seq??0;$!==C.current&&(C.current=$,E(null),k(ae=>ae+1))},[B?.seq]);let _=B?.note&&O!==B.seq?B.note:null,{player:R,opened:T}=Is({scope:"side",id:r,reload:S,game:x.data?.
game,queryFn:o(async()=>(await Ut(sn,{id:r},3e4)).data,"queryFn"),enabled:g}),F=L(null),z=L(null),j=x.isError?null:Ts(x.data?.game,R.data),V=!!(g&&j&&v!==j),q=g&&R.data?.url?`${T}:${R.data.url}`:null,
W=Rn({ctx:e,frameKey:q,frameRef:F,onAnnotate:o($=>Ql(e,w,$),"onAnnotate"),scopeRef:p,visible:g&&h}),Y=!!x.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulato\
r",ref:p,children:[a(Wc,{},"style"),...g?[a(Mc,{capturesOpen:M,ctx:e,focused:W.focused,game:w,hardwareOn:Y,onAsk:o(()=>Vl(e,w,W.snap),"onAsk"),onFull:o(()=>{z.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:o(()=>K($=>!$),"onToggleCaptures"),player:R},"bar"),_?f("div",{className:"cs-side-note",role:"note",children:[a(G,{name:"comment",size:14}),a("span",{className:"cs-side-note\
-text",children:_}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>P(B.seq),"onClick"),title:"Dismiss",type:"button",children:a(G,{name:"close",size:12})})]},"note"):
null,a(On,{game:w,onRefresh:o(()=>k($=>$+1),"onRefresh"),player:R,refreshing:R.isFetching},"notice"),a(Gn,{ctx:e,frameKey:q,frameRef:F,game:w,player:R,ready:W.frame.ready,stageRef:z,visible:!0,over:a(
Pc,{game:w,onLater:o(()=>E(j),"onLater"),onReload:o(()=>k($=>$+1),"onReload"),rebuilt:V},"over")},"player")]:[a($r,{onBring:o(()=>Kt(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(uN,"SideE\
mulator");function vv({ctx:e,game:t,canMovePlayer:n}){let r=typeof D.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(U,{onClick:o(()=>{n()&&Yc(e,t)&&document.documentElement.dataset.shell==="portal"&&rs("page",()=>D.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(G,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(vv,"SideEmulatorRow");function fN(e){let t=e?.name==="tool_call"?pn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Ai||e.error)return null;let n=Pn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(fN,"presentedGame");function kv(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
$c.has(p))return!1;$c.add(p);let u=ua.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let m={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return ua.set(
{...u,[t]:m}),Yn("emulator.presented",{gameId:t,...m,fromHistory:l,sessionId:c,conversationId:d}),wr.set(wr.get()+1),i||mp()===t?!1:Yc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(kv,"presentGame");
var mN=Cn();function Av(e){let t=mN(e,()=>{$c.clear();for(let l of[...Ys.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?pn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Dh.has(p))wr.set(wr.get()+1);else if(p===Ai){let u=fN(c);u&&kv(e,u,{fromBuild:u.buildConversation===!0||Ci(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;wr.set(wr.get()+1);let p,u=s;try{p=(await Ut(Pa,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),m=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of m)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||Ci(b.sessionId)||Ci(b.conversationId);kv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(Av,"watchBuilds");function Sv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=He(Hr);return[a(Mc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(On,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(Sv,"Emulator");function Ev({shell:e}){let{player:t}=e;return a(Pc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(Ev,"EmulatorOverPlayer");var Cv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${ee};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:va\
r(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${ee};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));posit\
ion:relative}
.cs-rp-stage.off{height:600px;left:-99999px;pointer-events:none;position:absolute;top:0;visibility:hidden;width:900px}.cs-rp-stage>iframe{border:0;display:block;height:100%;opacity:0;position:relative\
;
width:100%}.cs-rp-stage[data-shown]>iframe{opacity:1;transition:opacity .15s ease-out}.cs-rp-starting{inset:0;position:absolute}.cs-rp-stage:fullscreen{background:var(--ui-bg-editor)}.cs-rp-note{align\
-items:center;
background:var(--ui-bg-secondary);border-left:2px solid var(--ui-red);display:flex;flex-wrap:wrap;gap:8px 14px;margin:10px clamp(12px,2cqi,32px) 0;padding:10px 14px}.cs-rp-note>div{display:grid;flex:1\

1 320px;gap:2px;min-width:0}.cs-rp-note b{color:var(--ui-text-primary);font-size:13px}.cs-rp-note span{color:var(--ui-text-secondary);font-size:12px;line-height:1.45}.cs-rp-void{background:var(--ui-bg\
-quaternary);
height:100%;opacity:.5}.cs-pad.flush>.cs-rp-stage:not(.off){height:max(500px,calc(100svh - 230px))}.cs-rp-foot{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:\
wrap;
gap:6px 12px;padding:6px clamp(12px,2cqi,32px)}.cs-rp-hint{color:var(--ui-text-tertiary);font-size:12px}.cs-side-note{align-items:center;background:var(--ui-bg-secondary);border-bottom:1px solid var(-\
-ui-stroke-tertiary);
color:var(--ui-text-secondary);display:flex;font-size:12px;gap:8px;line-height:1.4;padding:5px clamp(10px,2cqi,20px)}.cs-side-note>.codicon{color:var(--ui-accent);flex:none}.cs-side-note-text{flex:1;m\
in-width:0;
overflow-wrap:anywhere}.cs-side-note-x{background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;flex:none;padding:2px}.cs-side-note-x:hover{color:var\
(--ui-text-primary)}
.cs-rp-msg.cs-rp-away{justify-items:center;text-align:center}.cs-rp-away .cs-eyebrow{justify-content:center}.cs-side{height:100%;min-height:0;overflow:hidden auto}.cs-side .cs-rp-stage{flex:1 1 auto;h\
eight:auto;
min-height:360px}.cs-side .cs-rp-bar,.cs-side .cs-reload{padding-left:10px;padding-right:10px}.cs-side .cs-rp-note{margin:8px 10px 0}.cs-rp-msg{align-content:center;display:grid;gap:14px;height:100%;j\
ustify-items:start;
margin:0 auto;max-width:560px;padding:24px}`;function hN({shell:e,canMovePlayer:t}){return a(vv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(hN,"BelowPlayer");function gN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(gN,"EmulatorBadge");var Kv={id:"emulator",label:"Emulator",Page:Sv,Badge:gN,pad:"flush",BelowPlayer:hN,OverPlayer:Ev,css:[Cv],register:Av,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var ma={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},lo=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Ho(e){if(!lo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Ho,"d\
uration");var ha=o(e=>lo(e)?`$${e.toFixed(2)}`:"—","usd"),Et=o(e=>lo(e)?e.toLocaleString("en-US"):"—","count");function Qc(e){return lo(e)?e<1e4?Et(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(Qc,"compact");function Ft(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Ft,"batchTitle");var nf={gbdk:"GBDK",gbstudio:"GB Studio"},Wn=o(e=>lo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Wt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Ho},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:ha},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:Et},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:Et},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:Et}],fa=o((e,t)=>lo(e.of(t))?e.of(t):null,"reported"),tf=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Vc=o(e=>tf(e)===0,"isRanked");
function rf(e,t){let n=t.filter(r=>Vc(r)&&fa(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(rf,"best");function Nv(e,t,n){let r=Math.max(0,...n.map(i=>fa(e,i)??0)),s=fa(e,t);
return s===null||r===0?0:s/r}o(Nv,"share");function Bv(e,t,n){let r=o(s=>fa(t,s),"value");return[...e].sort((s,i)=>tf(s)-tf(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(Bv,"boardOrder");
var Rv=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:lo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Mv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>fa(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Wt[0]),usd:n(Wt[1])}}o(Mv,"totals");var bN=[{label:"\
Fastest",metric:Wt[0]},{label:"Cheapest to finish",metric:Wt[1]},{label:"Fewest mistakes",metric:Wt[3]}],Pv=o(e=>bN.map(({label:t,metric:n})=>({label:t,run:rf(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function _v(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(lo(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(_v,"toolRows");function of(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?ma.stopped:
`${t} of ${e.runs.length} finished`}}o(of,"batchState");function Jc({batch:e}){let{state:t,told:n}=of(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Jc,"BatchState");function sf({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ke({enabled:s,queryKey:[H,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Qf,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(sf,"useCover");function Xc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>dt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Xc,"run\
Labels");function Qs({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=sf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Jt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?ma[r.state]:"No game"})}o(Qs,"RunCart");function Vs({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(en,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Vs,"RunName");var Zc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:ma[e.state]??e.state}),"RunState");function ed({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=sf({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=dt(r.model);return a(
Jt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(ed,"StripCart");function Tv({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=ys(),d=Ft(n),p=Wn(n);return f("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(ed,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Jc,{batch:n})]})}o(Tv,"BatchRow");function qt({call:e,store:t,reread:n}){let[r,s]=N(!1),[i,l]=N(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(qt,"useStoreChange");function td({target:e,store:t,reread:n,onDeleted:r}){let s=qt({call:e.call,store:t,reread:n}),[i,l]=N(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Hf,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(ht,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?f(gt,{children:[a(at,{children:a(lt,{children:`Delete ${i.title}?`})}),a(zt,{children:[a(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(td,"useDeleteBatches");var xN=8;function Iv({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=N(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),h=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),m=td({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(A=>!x.includes(A))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;m.ask(u,x?Ft(x):`${u.length} batches`)},"askDelete"),b=d?[a(U,{disabled:m.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(U,{disabled:u.
length<2||u.length>xN,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(U,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(U,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"\
cs-bm-top",children:[a(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),m.problem?a("p",{className:"cs-bm-note",role:"alert",children:m.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(Tv,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>h(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),m.dialog]})}o(
Iv,"AllBatches");var yN=5,Dv=212,wN=40,vN=6,kN=o(e=>Math.max(0,Math.min(vN,Math.floor((e+wN)/Dv)-1)),"stacksThatFit");function AN({target:e,store:t,batch:n,onOpen:r}){let[s,i]=ys(),l=Ft(n);return f("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,yN).map(c=>a(ed,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-lab\
el":`${l}, ${Wn(n)}, ${of(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Jc,{batch:n})]})]})}o(AN,"BatchStack");function Ov({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=L(null),[l,c]=N(5*Dv);return I(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Nt(p,d)},
[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,kN(l)).map(d=>a(AN,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),f("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(Ov,"BatchShelf");var af="benchmark",SN=2e4,EN=3e3,Gv=o(e=>Kt(af,e),"takePlayer"),ga=o(({onClick:e})=>f(U,{onClick:e,size:"sm",variant:"default",children:[a(G,{name:"play",size:14}),"Play"]}),"PlayButton");function Lv({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=de(_t)===af,[d,p]=N(0),[u,h]=N(null),m=L(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};I(()=>()=>Zt(af),[]);
let b=L(c);I(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=N({attempt:-1}),A=x.attempt===d?x:{isFetching:!0};I(()=>{let K=c;return K&&t.call(em,{store:n,batch:r.id,run:s.folder}).then(B=>({data:B?.
ok?B:{error:B?.error||"This game could not be played."}}),B=>({isError:!0,error:B})).then(B=>K&&y({attempt:d,...B})),()=>{K=!1}},[d,c]);let w=c&&A.data?.url?`${d}:${A.data.url}`:null,k=Rn({ctx:e,frameKey:w,
frameRef:m,visible:c}).frame.ready,v=o(()=>p(K=>K+1),"again"),E=L({heard:!1,wait:null});I(()=>{let K=E.current={heard:!1,wait:null},B=o(C=>{m.current&&C.source===m.current.contentWindow&&C.data?.cs===
Tt.LISTENING&&(K.heard=!0)},"listen");return window.addEventListener("message",B),()=>{window.removeEventListener("message",B),clearTimeout(K.wait)}},[w]);let M=o(()=>{let K=E.current,B=o(()=>{K.heard||
h(w),K.heard=!1},"judge");clearTimeout(K.wait),K.heard?B():K.wait=setTimeout(B,EN)},"onLoad");return I(()=>{if(!w||k)return;let K=setTimeout(()=>h(w),SN);return()=>clearTimeout(K)},[w,k]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(On,{game:g,onRefresh:v,
player:A,refreshing:A.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ga,{onClick:v})]})}):a(Gn,{ctx:e,frameKey:w,frameRef:m,game:g,onLoad:M,player:A,ready:k,visible:!0})]})}o(Lv,"PlayView");var CN=[1,2,3,4,5];function nd({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=qt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(rm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:CN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(nd,"Stars");var Fv=o(e=>e.stopPropagation(),"keep"),KN={key:"time",down:!1};function NN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Nv(e,t,n)*100)}%`}})})]})}o(NN,"Measure");function BN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Wt.map(s=>t?r(s.label):r(f("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(G,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(BN,"Head");function RN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:Fv,role:"cell",children:!i&&r.result?a(nd,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Fv,role:"cell",children:r.game?.playable?a(ga,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(RN,"After");function zv({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=KN,onSort:p,onRun:u,onPlay:h,refresh:m,reread:g}){let b=Wt.
find(w=>w.key===d.key),x=c?r:Bv(r,b,d.down),y=new Map(Wt.map(w=>[w.key,c?null:rf(w,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(BN,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((w,S)=>f("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Vc(w)?S+1:""}),a("span",{role:"cell",children:a(Qs,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(Vs,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Zc,{run:w})]}),...Wt.map(k=>a(NN,{metric:k,off:!c&&!Vc(w),run:w,runs:r,top:y.get(k.key)===w},k.key)),a(RN,{batch:n,label:s.get(w.folder),onPlay:h,refresh:m,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(zv,"Board");var jv="Other",Uv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],MN=o(e=>Uv.find(([,t])=>t.test(e))?.[0]??jv,"kindOf"),PN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Wv(e){let t=_v(e);return[...Uv.map(([n])=>n),jv].map(n=>({name:n,tools:t.
filter(r=>MN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>PN(n.tools.map(i=>i.counts[s])))}))}o(Wv,"toolKinds");var _N=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function TN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(G,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:_N(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(TN,"kindRows");function qv({runs:e,labels:t,open:n=[],onOpen:r}){let s=Wv(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>TN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(qv,"ToolTable");function IN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=Pv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(Qs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(IN,"Verdicts");
function DN({batch:e,runs:t}){let n=Mv(t),r=e.effort?Gr.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Ho(n.seconds)],["Cost",
ha(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(DN,"Asked");function $v({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:m,onRun:g,refresh:b,reread:x,again:y}){let A=qt(
{call:t.call,store:n,reread:x}),w=td({target:t,store:n,reread:x,onDeleted:h}),S=A.busy||w.busy,k=A.problem||w.problem,v=r.state==="running",E=un(v),{runs:M}=r,K=M.filter(_=>!["waiting","running"].includes(
_.state)).length,B=v?M.map(_=>Rv(_,E)):M,C=o(async()=>{await A.ask(sm,{batch:r.id}),b()},"stop"),O=o(async()=>{let _=await A.ask(Vf,{batch:r.id});_&&await Dn(e,_.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=o(async()=>{let _=await A.ask(Ma,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:R,model:T})=>({provider:R,model:T})),effort:r.effort,turns:r.turns});_?y.started(_.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(U,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Ft(
r)}),a("span",{className:"cs-bm-note",children:Wn(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(K+1,M.length)}\
 of ${M.length}`:r.state}),v?a(U,{disabled:S,onClick:C,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(U,{disabled:S,onClick:O,size:"sm",variant:"outline",children:"Export"}),v?null:a(U,{disabled:S,
onClick:o(()=>w.ask([r.id],Ft(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(U,{disabled:S||y.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(DN,{batch:r,
runs:B})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,v?null:a(IN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(zv,{batch:r,catalog:i,labels:s,marks:l,onPlay:m,onRun:g,onSort:o(_=>p(
{sort:_}),"onSort"),refresh:b,reread:x,running:v,runs:B,sort:c.sort,store:n,target:t}),v?null:a(qv,{labels:s,onOpen:o(_=>p({open:_}),"onOpen"),open:c.open,runs:M}),w.dialog]})}o($v,"BatchView");var ON="custom";function rd(e){let t=Ke({...qa(Ue(),[H,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return pe(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==ON&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(rd,"useCatalog");var Yv=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Qv=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function GN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Wt.map(c=>[c.key,
Yv(l.map(c.of).filter(Qv))])),rating:Yv(i.map(c=>c.rating).filter(Qv))}})}o(GN,"modelRows");var LN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Vv({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ke({queryKey:[H,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Yf,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=pe(()=>l.data?.ok?l.data.batches.map(m=>({...m,kind:m.kind??"gbstudio"})):null,[l.data]),d=pe(()=>GN(c??[]),[c]),p=pe(()=>Xc([...new Map(d.map(m=>[m.run.folder,m.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(m=>f("li",{children:[a("b",{children:Ft(m)}),a("span",{className:"cs-bm-note",children:Wn(m)}),a("span",{className:"cs-bm-note",children:nf[m.kind]})]},
m.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Wt.map(m=>a("th",{scope:"col",children:m.label},m.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(m=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Vs,{catalog:r,label:p.get(m.run.folder),marks:s,run:m.run},"name"),a("span",{className:"cs-bm-note",children:nf[m.kind]},"kind")]})}),a("td",{children:`${Et(m.finished)} of ${Et(
m.runs)}`}),...Wt.map(g=>a("td",{className:LN(d.filter(b=>b.kind===m.kind),g.key)===m?"best":"",children:m.values[g.key]===null?"—":g.show(m.values[g.key])},g.key)),a("td",{children:m.rating===null?
"—":`${m.rating.toFixed(1)} ★`})]},m.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Xe,{quiet:!0,children:"Reading the batches…"},"wait")]}o(Vv,"CompareVie\
w");var Jv=o((e,t)=>e.map((n,r)=>a(tn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Xv({items:e,running:t}){let n=ar(e);return n.flatMap((r,s)=>{let i=zi(r,null),l=t&&
s===n.length-1;return[...Jv(i.intro,`i${r.key}`),i.entries.length||l?a(Hi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Jv(i.outro,`o${r.key}`)]})}o(Xv,"SimpleChat");var FN=6,zN=600,jN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,lf=o(e=>e<10?`${e.toFixed(1)} s`:Ho(e),"stepSeconds");function UN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(UN,"sentCode");function WN(e){let t=Pn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(WN,"returnedCode");function qN(e){let t=e.split(jN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(qN,"colored");function Zv({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=N(!1),c=e.split(`
`,FN).join(`
`).slice(0,zN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?qN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Zv,"Clamped");var e1=o(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),t1=Ar(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=N(null),h=p??{args:t,returned:n},m=UN(e,h.args),g=pe(()=>typeof h.returned=="string"&&h.returned?WN(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(xs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${lf(d)}`}):null,g?a("span",{children:`returned ${Qc(r??n.length)} characters`}):null]}),a(e1,
{label:"Sent",children:m?a(Zv,{code:m,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(e1,{label:"Returned",children:a(Zv,{bad:l==="failed",code:g,more:b})}):null]})});var $N=[];function HN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Po,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(Bo,{assets:$N,named:!0,tool:e}),a(t1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(HN,"stepView");function YN(e){return a(Po,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${lf(e.took)}`}):null]})},`call${e.number}`)}o(YN,"callView");function QN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>HN(s,n,r)):e.kind==="call"?YN(e):e.kind==="thought"||e.
kind==="assistant"?a(Po,{at:e.at,since:n,children:a(nc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(QN,"itemView");function n1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>QN(s,i,n,r))})})}o(n1,"TechnicalChat");var VN=2e3,JN=200,XN=32e3,ZN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function eB(e){let{message:t,notLoaded:n}=ve(e);return n||e?.code===4007||ZN.test(t.trim())}o(eB,"ref\
used");function tB(e,t,n){let[r,s]=N([]),[i,l]=N(!1),c=L(e.call),d=L({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,I(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,m=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:JN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),m=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(eB(x)){l(!0);return}m+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(VN*2**m,XN)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(tB,"useChatRows");var r1=[["s\
imple","Simple"],["technical","Technical"]],nB=r1.map(([e])=>e);function o1({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=tB(e,t,n),d=pe(()=>rr(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=N("simple"),m=L(null),g=L(!0);return me(()=>{g.current&&m.current&&(m.current.scrollTop=m.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:r1.map(([b,x],y)=>a("button",{...Oi(nB,u,y,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:m,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Xv,{items:d,running:n}):a(n1,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(o1,"LiveChat");async function rB(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Ad,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(rB,"readStored");function s1({target:e,store:t,batch:n,run:r}){
let s=L(e.call);s.current=e.call;let i=pe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ke({enabled:!!(r.result&&r.watch),queryKey:[H,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>rB(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=pe(()=>c?rr(c.messages,!1,null,!0,!0):null,[c]),p=Re(async u=>{let h=await s.current(Ad,{...i,call:u.call}).catch(()=>null),
m=h?.ok?h.call:null;return m&&{args:pn(u.call.replace(/^-?\d+:/,""),m.name,m.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:m.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(s1,"useStoredChat");function oB(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(oB,"clockAt");var sB=o(e=>Ot({name:e})[1],"words");function i1({target:e,store:t,batch:n,run:r}){let s=Ke({enabled:!!r.result,queryKey:[H,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(lm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(i1,"useTimeline");function a1({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:oB(t.at)}),a("span",{children:sB(t.tool)}),t.calls>1?a("small",{children:`×${Et(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${Et(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${Et(e.more)} more`}):null]}):null}o(a1,"Timeline");var iB=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],l1=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Et(n)]),"byUse"),Yo=o(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function cf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(cf,"List");function aB({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(Yo,{label:"Time",value:Ho(t)}),a(Yo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ha(e.cost?.usd)}),a(Yo,{label:"Model calls",value:Et(e.calls)}),a(Yo,{label:"Tool calls",value:Et(e.tool_calls)}),a(Yo,{bad:e.tool_errors>0,label:"Mistakes",value:Et(e.tool_errors)}),a(Yo,
{label:"Builds",value:Et(e.builds)}),e.kind?a(Yo,{label:"Made with",value:Ep[e.kind]}):null]})}o(aB,"Facts");function c1({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=Ue(),m=qt({call:e.call,store:t,reread:u}),g=i1({target:e,store:t,batch:n.id,run:r}),b=s1({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",A=x??r.live,w=un(y),S=o(
async()=>{await m.ask(Jf,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[H,"games"]}),p())},"keep"),k=x?x.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=l1(A?.tools),
E=l1(g?.errors),M=a(a1,{data:g}),K=[r.game?.playable?a(ga,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:m.busy||r.kept,onClick:S,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(U,{onClick:o(()=>_n(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Ft(n)} · ${Wn(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(Qs,{batch:n.id,
label:s,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(Vs,{catalog:i,label:s,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Zc,{run:r}),x?a(nd,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),K.length?a("div",{className:"cs-bm-bar",children:K}):null,m.problem?a("p",{className:"cs-bm-note",role:"alert",
children:m.problem}):null]}),A?a(aB,{numbers:A,seconds:k}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(o1,{
fallback:M,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):M,f("aside",{className:"cs-bm-side",children:[A?a(cf,{label:"Tokens",rows:iB.map(([B,C])=>[B,Qc(A.tokens?.[C])])}):
null,v.length?a(cf,{label:"Tools",rows:v}):null,E.length?a(cf,{label:"Mistakes",rows:E}):null]})]})]})}o(c1,"RunView");var lB=600,cB=new Set(["STORE_CHANGED","FLAG_OFF"]),ba={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},d1=o(e=>Object.keys(ba).find(t=>ba[t].fields.includes(e)),"groupOf"),dB={prompt:null,text:"",models:[],
effort:"high"},df=new Map;function pB(e,t){let n=new Set,r=new Set,s={...dB,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,m=0,g=0,b=0,x=0,y=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=o(v=>{let E=JSON.stringify(s.models);for(let[M,{fields:K}]of Object.entries(ba))r.has(M)||(s={...s,...Object.fromEntries(K.filter(B=>B in v).
map(B=>[B,v[B]]))});g+=JSON.stringify(s.models)===E?0:1},"refresh");async function S(){if(u){h=!0;return}if(p||!c||!r.size)return;let v=[...r],E=Object.fromEntries(v.flatMap(B=>ba[B].fields.map(C=>[C,
s[C]]))),M=[];r.clear(),u=!0,h=!1;try{let B=await c(am,{store:e,...E});if(B?.ok){i=null,M=v.filter(O=>!ba[O].kept(B.setup,E));let C=g;w(Object.fromEntries(Object.entries(B.setup).filter(([O])=>!v.includes(
d1(O))))),b=g===C?b:Date.now()}else M=v,cB.has(B?.code)?(p=!0,d()):i=B?.error||"The benchmark could not be saved.";A()}catch{M=v}finally{u=!1,x=Date.now()}let K=r.size>0||h;M.forEach(B=>r.add(B)),K&&S()}
o(S,"send");let k=o(()=>{clearTimeout(y),y=setTimeout(()=>{S()},lB)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{m+="prompt"in v?1:0,Object.keys(v).
forEach(E=>r.add(d1(E))),s={...s,...v},A(),k()},"change"),choices:o(()=>m,"choices"),flush:o(()=>{clearTimeout(y),S()},"flush"),reach:o((v,E)=>{c=v,d=E},"reach"),answered:o((v,E)=>{p=!1,!u&&E>x&&(w(v),
A()),r.size&&k()},"answered")}}o(pB,"makeDraft");function p1(e,t){let n=JSON.stringify([e,t.store]);return df.has(n)||df.set(n,pB(t.store,t.setup)),df.get(n)}o(p1,"draftFor");function xa({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
G,{name:"check",size:13}):null},"tick"),r]})}o(xa,"MenuChoice");var pf="[role^=menuitem]";function od(){let[e,t]=N(!1),n=L(null),r=L(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return I(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(pf))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(od,"usePop");var sd=o(e=>e.target.matches(pf)?Pl(e,e.currentTarget,pf):null,"menuKeys");function u1({effort:e,onChange:t}){let n=od(),r=Gr.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return f("span",{className:"cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(G,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:sd,role:"menu",children:Gr.map(([i,l])=>a(xa,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(u1,"EffortMenu");function f1({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Bl(e),d=L(null),{providers:p}=t,u=pe(()=>zr(p),[p]),h=pe(()=>new Set(n.map(g=>jr(g.provider,g.model))),[n]),m=Rl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Ml,{browse:m,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Di(()=>{}):null,onStar:c,picked:o(g=>h.has(jr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(f1,"ModelPanel");var uB=80;function id({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let m=od(),[g,b]=N(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,A=i||c;I(()=>{m.open||(b(null),h())},[m.open]);let w=o(async M=>{let K=m.opening(),B=await M;K()?B&&m.close():h()},"answered"),S=o((M,K)=>{w(p(M,K))},"save"),k=o(M=>{m.close(),d(M)},"\
choose"),v=o((M,K,B)=>f("button",{disabled:K,onClick:B,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),E=g===null?[n?v("Save changes",A||!r||!s,()=>S(
n.name,n.id)):null,v("Save as new",A||!r,()=>b("")),n?v("Delete",A,()=>{w(u())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:uB,onChange:o(
M=>b(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&g.trim()&&!A&&S(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(U,{disabled:A||!g.trim(),onClick:o(()=>S(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:m.root,children:[f("button",{"aria-expanded":m.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:m.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(G,{name:"chevron-down",size:12})]}),m.open?f("div",{className:"cs-bm-menu",onKeyDown:sd,role:"menu",children:[
f("div",{className:"cs-bm-choices",children:[...t.map(M=>a(xa,{disabled:A,on:M.id===n?.id,onClick:o(()=>k(M.id),"onClick"),children:M.name},M.id)),a(xa,{disabled:A,on:!n,onClick:o(()=>k(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(id,"SavedMenu");var m1=24,fB=6,g1=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(G,{name:"warning",size:12})}),"NotAvailable"),h1=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function mB({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=dt(e.model);return f("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(g1,{}):a(en,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(G,{name:"close",size:11})})]})}o(mB,"ModelChip");function b1({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=qt({call:l,store:n.store,reread:c}),[m,g]=N(!1),b=L(null),[x,y]=N(null),A=n.lineups!==null&&n.asked>=s.alone,w=A?p.find(C=>x?C.id===x.id:h1(C.models,
u))??null:null;I(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let S=pe(()=>zr(i.providers),[i.providers]),k=o(C=>{let O=u.filter(P=>P.provider!==C.provider||P.model!==C.model);(O.length<u.length||u.length<
m1)&&(y({id:w?.id??null}),r.change({models:O.length<u.length?O:[...u,C]}))},"toggle"),v=o(async(C,O)=>{let P=await h.ask(Zf,{id:O,name:C,models:u});return P&&(d({lineups:P.lineups}),y({id:P.lineup})),
!!P},"save"),E=o(async()=>{let C=await h.ask(Xf,{id:w.id});return C&&(d({lineups:C.lineups}),y({id:null})),!!C},"remove"),M=o(C=>{let O=p.find(P=>P.id===C);y({id:O?.id??null}),O&&r.change({models:O.models})},
"choose"),K=o(C=>S.get(C.provider)??C.provider.slice(0,1).toUpperCase(),"mark"),B=o(C=>`${C.provider}:${C.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,fB).map(C=>a("i",{children:a(en,{className:"cs-bm-chip-mark",letters:K(C),slug:C.
provider})},B(C)))},"marks"):null,u.every(i.available)?null:a(g1,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(G,{name:"chevron-down",
size:12},"more")]},"pill"),a(ht,{open:m,onOpenChange:g,children:m?f(gt,{className:"cs-bm-sheet",onCloseAutoFocus:o(C=>{C.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(at,{children:a(lt,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(id,{busy:h.busy,changed:w?!h1(w.models,u):!0,chosen:w,items:p,off:!A,onChoose:M,onClosed:h.forget,onDelete:E,onSave:v,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(C=>a(mB,{mark:K(C),missing:!i.available(C),onRemove:o(()=>k(C),"onRemove"),pair:C,provider:i.providers.find(O=>O.slug===C.provider)},B(C)))}),a(
f1,{catalog:i,ctx:e,full:u.length>=m1,models:u,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}o(b1,"ModelsBox");var hB=8e3;function x1({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=qt({call:r,store:e.store,reread:s}),d=l.find(m=>m.id===n.prompt)??null,p=o(async(m,g)=>{let b=t.choices(),x=await c.
ask(nm,{id:g,name:m,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:m}=d,g=await c.ask(tm,{id:m});return g&&(i({prompts:g.
prompts}),t.get().prompt===m&&t.change({prompt:null})),!!g},"remove"),h=o(m=>{let g=l.find(b=>b.id===m);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(id,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:hB,onChange:o(m=>t.change({text:m.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(x1,"PromptBox");function y1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ma,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(G,{name:"play",size:13}),"Run"]})}o(y1,"RunBox");function w1({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=p1(t.key,n),c=de(l),d=rd(t),p=qt({call:t.call,reread:r,store:n.store});return I(()=>l.reach(t.call,r)),I(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),I(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(x1,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(
b1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(u1,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(y1,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(w1,"Setup");function v1(){let e=_e(),t=xt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new Kn;if(_e()!==e)throw new Error(
"The connection changed.");return n?D.requestProfile(n,s,i):D.request(s,i)},"call")}}o(v1,"benchmarkTarget");var k1=2e3,ad="plugin.hermretro.benchmark";function A1({target:e,store:t,open:n}){let r=Ke({queryKey:[H,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(im,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?k1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ke({enabled:!!n,queryKey:[H,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(om,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?k1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");I(()=>typeof D.
onEvent=="function"?D.onEvent(ad,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return I(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(A1,"useWatch");var gB=o(()=>Hn().replaceAll("-","").slice(0,16),"requestId");function bB({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=N(void 0),[d,p]=N(null),[u,h]=N(null),[m,g]=N(!1),[b,x]=N({}),y=L(
null),[A]=N(()=>Date.now()),w=rd(t),S=pe(()=>zr(w.providers),[w.providers]),{history:k,batch:v,refresh:E}=A1({target:t,store:n.store,open:l?.batch??null}),M=k.data?.ok?k.data.batches:null,K=M?.find(Y=>Y.
state==="running")??null,B=!!M&&k.dataUpdatedAt>=A;I(()=>{l===void 0&&B&&c(K?{batch:K.id}:null)},[l,B,K]);let C=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,O=C&&l.run?C.runs.find(Y=>Y.folder===
l.run):null,P={catalog:w,marks:S,store:n.store,target:t},_=o(Y=>(y.current?.asked!==Y&&(y.current={asked:Y,request:gB()}),y.current.request),"requestFor"),R=o(Y=>{y.current=null,E(),c({batch:Y.id})},"\
started"),T=o(Y=>{c(null),h(Y)},"compare"),F=o(Y=>{c($=>$&&Y.includes($.batch)?null:$),p($=>$&&Y.includes($.batch)?null:$),h($=>$?.some(ae=>Y.includes(ae))?null:$)},"close"),z=o(Y=>{E(),F(Y)},"left");
I(()=>typeof D.onEvent=="function"?D.onEvent(ad,Y=>Y?.payload?.deleted&&F(Y.payload.batches??[Y.payload.batch])):void 0,[]),I(()=>{M&&!M.length&&g(!1)},[M]);let j=pe(()=>Xc(C?.runs??[],w),[C,w]),V=m?"\
All batches":"Benchmark",q=d&&C?.id===d.batch?C.runs.find(Y=>Y.folder===d.run):null,W=o(Y=>{Gv(()=>p(null)),p({batch:C.id,run:Y})},"onPlay");if(q)return a(Lv,{...P,back:O?j.get(O.folder):Ft(C),batch:C,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:q},`play ${q.folder}`);if(O)return a(c1,{...P,batch:C,label:j.get(O.folder),onBack:o(()=>c({batch:C.id}),"onBack"),onPlay:W,refresh:E,reread:r,run:O},"run");
if(C)return a($v,{...P,again:{off:!!K,requestFor:_,started:R},arranged:b.batch===C.id?b:{},back:V,batch:C,ctx:e.ctx,labels:j,onArrange:o(Y=>x($=>({...$.batch===C.id?$:{},...Y,batch:C.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:z,onPlay:W,onRun:o(Y=>c({batch:C.id,run:Y}),"onRun"),refresh:E,reread:r},"batch");if(u&&!l)return a(Vv,{...P,ids:u,onBack:o(()=>h(null),"onBack")},"compare");if(l){
let Y=v.data?.error||v.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${V}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(Xe,{quiet:!0,children:"Reading the batch…"},"wait")]}return m&&M?.length?a(Iv,{batches:M,onBack:o(()=>g(!1),"onBack"),onCompare:T,onDeleted:z,onOpen:o(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Sr,{id:"platformer"},"level"),i,a(w1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:B,
running:!!K,requestFor:_,started:R,refresh:E}},"setup"),M?.length?a(Ov,{batches:M,onAll:o(()=>g(!0),"onAll"),onOpen:o(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(bB,"Views");var uf=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function S1({shell:e}){let t=Ue(),n=v1(),r=[H,"benchmark",n.key],s=Ke({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call($f),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(I(()=>typeof D.onEvent=="function"?D.onEvent(ad,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return uf(a(bB,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?uf([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):uf([i,a(Xe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(S1,"Benchmark");var E1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${ee};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-r\
adius:7px;
display:flex;flex-wrap:wrap;padding:2px}.cs-bm-effort button{appearance:none;background:transparent;border:0;border-radius:5px;color:var(--ui-text-tertiary);cursor:pointer;font:inherit;font-size:12px;\

padding:3px 9px}.cs-bm-effort button:hover{color:var(--ui-text-primary)}.cs-bm-effort button[aria-checked=true]{background:var(--ui-bg-secondary);box-shadow:0 0 0 1px var(--ui-stroke-secondary);color:\
var(--ui-text-primary)}
.cs-bm-chips{align-items:center;display:flex;flex-wrap:wrap;gap:6px}.cs-bm-chip{align-items:center;background:var(--ui-bg-quaternary);border-radius:7px;color:var(--ui-text-primary);display:inline-flex\
;
font-size:13px;gap:7px;max-width:100%;min-width:0;padding:4px 4px 4px 8px}.cs-bm-chip-mark{align-items:center;color:var(--ui-text-tertiary);display:inline-flex;flex:none;font:800 10px/1 var(--dt-font-\
sans,
inherit);height:14px;justify-content:center;min-width:14px}.cs-bm-chip-name{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-chip.missing{box-shadow:inset 0 0 0 1px color-m\
ix(in
srgb,var(--ui-yellow) 55%,transparent)}.cs-bm-chip.missing .cs-bm-chip-mark{color:var(--ui-yellow)}.cs-bm-chip button{align-items:center;appearance:none;background:transparent;border:0;border-radius:5\
px;
color:var(--ui-text-quaternary);cursor:pointer;display:inline-flex;height:20px;justify-content:center;width:20px}.cs-bm-chip button:hover{background:var(--ui-bg-secondary);color:var(--ui-text-primary)\
}
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${ee};lette\
r-spacing:.06em;
text-transform:uppercase;white-space:nowrap}.cs-bm-state[data-state=running]{color:var(--ui-accent)}.cs-bm-state[data-state=finished]{color:var(--ui-green)}.cs-bm-state[data-state=incomplete]{color:va\
r(--ui-yellow)}
.cs-bm-state[data-state=failed],.cs-bm-state[data-state=interrupted]{color:var(--ui-red)}.cs-bm-state[data-state=stopped]{color:var(--ui-yellow)}.cs-bm-compared{display:flex;flex-direction:column;gap:\
4px;
list-style:none;margin:0;padding:0}.cs-bm-compared li{align-items:baseline;display:flex;gap:10px}.cs-bm-compared b{color:var(--ui-text-primary);font-size:14px}.cs-bm-models tbody th{font:inherit;white\
-space:normal}
.cs-bm-models .cs-bm-run-col{padding:2px 0}.cs-bm-models td.best{color:var(--ui-accent);font-weight:700}.cs-bm-batch{display:flex;flex-direction:column;gap:22px}.cs-bm-run-col>button:not(.cs-cart){mar\
gin-top:6px}
.cs-bm-top{align-items:center;display:flex;flex-wrap:wrap;gap:12px}.cs-bm-top .cs-title{font-size:clamp(22px,2.6cqi,40px)}.cs-bm-scroll{max-width:100%;overflow-x:auto;padding-bottom:6px}.cs-bm-run-col\
{
align-items:flex-start;display:flex;flex-direction:column;gap:6px;min-width:0;padding-bottom:8px}.cs-bm-model{color:var(--ui-text-primary);font-size:14px;font-weight:700;margin-top:6px;overflow-wrap:a\
nywhere}
.cs-bm-by{align-items:center;color:var(--ui-text-tertiary);display:inline-flex;font-size:12px;gap:6px}.cs-bm-tools{border-collapse:collapse;font-size:12.5px}.cs-bm-tools th,.cs-bm-tools td{border-top:\
1px
solid var(--ui-stroke-tertiary);color:var(--ui-text-secondary);font-weight:400;padding:5px 18px 5px 0;text-align:left;white-space:nowrap}.cs-bm-tools thead th{border-top:0;color:var(--ui-text-primary)\
;
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${ee}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${ee};text-align:right}.cs-bm-play{display:flex;flex-dir\
ection:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${ee};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-te\
rtiary);
font:12px ${ee}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var C1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${ee};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${ee};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:a\
uto}
.cs-bm-row{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);cursor:pointer;display:grid;gap:0 18px;grid-template-columns:18px 46px minmax(190px,1.7fr) repeat(5,minmax(70px,1fr)) 96px \
70px;
min-width:980px;padding:9px 16px}.cs-bm-row:hover{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-bm-row[data-state=not_run]{opacity:.45}.cs-bm-row.head{border-top:0;color:var(\
--ui-text-tertiary);
cursor:default;font-size:11.5px}.cs-bm-row.head:hover{background:none}.cs-bm-row.head button{align-items:center;appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:inline-fle\
x;
font:inherit;gap:4px;justify-self:start;padding:0}.cs-bm-row.head button:hover,.cs-bm-row.head button.on{color:var(--ui-text-primary)}.cs-bm-row.head button.on{font-weight:600}.cs-bm-row.head button:f\
ocus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${Ye};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
grid-template-columns:auto minmax(0,1fr);min-width:0;row-gap:3px}.cs-bm-who .cs-bm-model{grid-column:1 / -1;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-state{a\
lign-items:center;
display:inline-flex;font:600 11.5px/1.2 var(--dt-font-sans, inherit);gap:6px;grid-column:1;grid-row:2;letter-spacing:0;text-transform:none}.cs-bm-who .cs-bm-state::before{background:currentColor;borde\
r-radius:50%;
content:"";height:6px;width:6px}.cs-bm-who .cs-bm-by{display:block;grid-column:2;grid-row:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-chip-mark{margin-right:6px;verti\
cal-align:-2px}
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${ee}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pr\
imary)
7%,transparent);border-radius:2px;display:block;height:4px}.cs-bm-measure u{background:color-mix(in srgb,var(--ui-text-primary) 34%,transparent);border-radius:2px;display:block;height:100%;min-width:2\
px}
.cs-bm-measure.best u{background:var(--ui-accent)}.cs-bm-measure.off b{color:var(--ui-text-tertiary);font-weight:400}.cs-bm-measure.off u{background:color-mix(in srgb,var(--ui-text-primary) 16%,transp\
arent)}
.cs-bm-row .cs-bm-stars button{font-size:15px;padding:1px}.cs-bm-row .cs-bm-stars [role=alert]{font-size:11.5px}.cs-bm-error{color:var(--ui-red);font-size:12px;grid-column:span 2;line-height:1.4}.cs-b\
m-kinds{
border-collapse:collapse;font-size:13px;min-width:100%;table-layout:fixed;width:calc(180px + var(--cs-bm-runs) * 120px)}.cs-bm-kinds th,.cs-bm-kinds td{font-weight:400;padding:3px 0 3px 8px;text-align\
:right}
.cs-bm-kinds th:first-child{padding-left:0;text-align:left;width:180px}.cs-bm-kinds thead th{color:var(--ui-text-tertiary);font-size:11.5px;overflow:hidden;padding-block:0 8px;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-bm-kinds thead th:first-child{font-weight:600}.cs-bm-kinds tbody th{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-kind{border-top:1px solid var(--ui-stroke-tertiary)}.cs-bm-kind\

button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:pointer;display:inline-flex;font:inherit;gap:6px;padding:0;text-align:left}.cs-bm-kind button:foc\
us-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${ee};min-height:24px;padding:5px 9px}.cs-bm-kind-tool\

code{color:var(--ui-text-tertiary);font:11.5px ${ee};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked\
{
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var K1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${ee};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-temp\
late-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${ee};padding:3px 0;text-a\
lign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${ee};gap:\
14px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${ee};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:i\
nherit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${ee};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,\
var(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var xB="96px",yB="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",wB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",N1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${yB}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
ion:column;
gap:10px;padding:14px;position:relative;z-index:1}.cs-bm-box:focus-within{box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-accent) 70%,transparent)}.cs-bm-prompt{align-items:flex-start;display:fl\
ex;
flex-direction:column;gap:6px}.cs-bm-prompt textarea{background:none;border:0;box-sizing:border-box;color:var(--ui-text-primary);display:block;field-sizing:content;font:inherit;font-size:16px;line-hei\
ght:1.65;
max-height:min(420px,38svh);min-height:120px;outline:none;padding:4px 12px 10px;resize:none;width:100%}.cs-bm-prompt textarea::placeholder,.cs-bm-naming input::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-bm-foot{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-pop{display:inline-flex;max-width:100%;position:relative}.cs-bm-name,.cs-bm-pill{align-items:center;appearance:none;border:0;c\
olor:var(--ui-text-primary);
cursor:pointer;display:inline-flex;font:inherit;max-width:100%;min-width:0}.cs-bm-name{background:transparent;border-radius:8px;color:var(--ui-text-secondary);font-size:13px;font-weight:600;gap:6px;pa\
dding:5px
9px}.cs-bm-name:hover:not(:disabled),.cs-bm-name[aria-expanded=true]{background:var(--cs-bm-soft);color:var(--ui-text-primary)}.cs-bm-name:disabled{cursor:default;opacity:.5}.cs-bm-name>span{overflow:\
hidden;
text-overflow:ellipsis;white-space:nowrap}.cs-bm-pill{background:var(--ui-bg-quaternary);border-radius:999px;font-size:13.5px;font-weight:500;gap:9px;height:38px;padding:0 14px}.cs-bm-pill:hover,.cs-b\
m-pill[aria-expanded=true]{
box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-bm-pill>.codicon:last-child{color:var(--ui-text-tertiary)}.cs-bm-name:focus-visible,.cs-bm-pill:focus-visible{outline:2px solid var(--ui-accen\
t);
outline-offset:1px}.cs-bm-marks{display:inline-flex;margin-left:-6px}.cs-bm-marks i{align-items:center;background:var(--ui-bg-elevated);border-radius:50%;box-shadow:0 0 0 2px var(--ui-bg-quaternary);d\
isplay:inline-flex;
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${wB}border:1px solid var(--ui-stroke-secondary);
border-radius:14px;box-shadow:0 18px 50px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;left:0;max-width:min(380px,calc(100cqi - 64px));min-width:230px;padding:6px;positi\
on:absolute;
top:calc(100% + 6px);z-index:5}.cs-bm-choices{display:flex;flex-direction:column;max-height:204px;overflow-y:auto}.cs-bm-menu.up{bottom:calc(100% + 6px);min-width:170px;top:auto}.cs-bm-menu button[rol\
e^=menuitem]{
align-items:center;appearance:none;background:transparent;border:0;border-radius:9px;color:var(--ui-text-primary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13.5px;gap:8px;min-height\
:34px;
overflow-wrap:anywhere;padding:6px 12px 6px 8px;text-align:left}.cs-bm-menu button[role^=menuitem]:hover:not(:disabled),.cs-bm-menu button[role^=menuitem]:focus-visible{background:var(--cs-bm-soft);ou\
tline:none}
.cs-bm-menu button[role^=menuitem]:disabled{color:var(--ui-text-quaternary);cursor:default}.cs-bm-menu hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);margin:6px 4px;width:auto}.cs-bm-tick{\

color:var(--ui-accent);display:inline-flex;flex:none;width:16px}.cs-bm-naming{align-items:center;display:flex;gap:6px;padding:2px}.cs-bm-naming input{background:var(--ui-bg-quaternary);border:1px soli\
d
transparent;border-radius:8px;color:var(--ui-text-primary);flex:1;font:inherit;font-size:13px;height:32px;min-width:0;padding:0 10px}.cs-bm-menu .cs-bm-note{color:var(--ui-text-primary);overflow-wrap:\
anywhere;
padding:6px 8px 4px}.cs-bm-naming input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-sheet{max-width:none;width:min(720px,calc(100vw - 32px))}.cs-bm-sheet .cs-bm-panel{he\
ight:min(340px,44svh)}
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${xB}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
op:12px;
width:auto}.cs-bm-stack,.cs-bm-all-open{align-items:center;display:flex;flex:none;flex-direction:column;position:relative;text-align:center}.cs-bm-stack .cs-bm-strip{display:flex;transition:transform \
.16s
ease}.cs-bm-stack .cs-cart{filter:drop-shadow(0 6px 6px color-mix(in srgb,black 45%,transparent));width:84px}.cs-bm-stack .cs-cart+.cs-cart{margin-left:-62px}.cs-bm-stack:has(.cs-bm-open:hover) .cs-bm\
-strip,
.cs-bm-stack:has(.cs-bm-open:focus-visible) .cs-bm-strip{transform:translateY(-8px)}@media(prefers-reduced-motion:reduce){.cs-bm-stack .cs-bm-strip{transition:none}}.cs-bm-open,.cs-bm-all-open{appeara\
nce:none;
background:transparent;border:0;color:var(--ui-text-primary);cursor:pointer;font:inherit;padding:0}.cs-bm-open::after{content:"";inset:0;position:absolute;z-index:1}.cs-bm-open:focus-visible::after,.c\
s-bm-all-open:focus-visible{
border-radius:8px;outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-open:focus-visible{outline:none}.cs-bm-stack .cs-bm-open,.cs-bm-all-open>b{align-items:center;box-sizing:border-box;displ\
ay:flex;
flex-direction:column;gap:2px;height:var(--cs-bm-cap);padding-top:4px}.cs-bm-stack b,.cs-bm-stack .cs-bm-state,.cs-bm-all-open>b{font-size:12.5px;font-weight:600;line-height:17px}.cs-bm-stack b,.cs-bm\
-stack
.cs-bm-state{background:color-mix(in srgb,var(--cs-bm-page) 80%,transparent);max-width:160px;overflow:hidden;padding:0 6px;text-overflow:ellipsis;white-space:nowrap}.cs-bm-stack .cs-bm-state,.cs-bm-li\
sted
.cs-bm-state{font-family:inherit;font-size:11.5px;letter-spacing:normal;line-height:15px;text-transform:none}.cs-bm-all-tile{align-items:center;aspect-ratio:299 / 340;background:color-mix(in srgb,var(\
--cs-bm-page)
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${ee};justify-co\
ntent:center;
width:84px}.cs-bm-all-open:hover .cs-bm-all-tile{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-bm-all-batches{align-self:center;display:flex;flex-direction:column;gap:14px;max-width:900px;m\
in-width:0;
width:100%}.cs-bm-rows{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-listed{align-items:center;border-radius:10px;display:grid;gap:20px;grid-template-columns:minmax(0,1f\
r)
fit-content(45%) 130px;padding:13px 10px;position:relative}.cs-bm-listed.picking{grid-template-columns:auto minmax(0,1fr) fit-content(45%) 130px}.cs-bm-listed+.cs-bm-listed{border-top:1px solid var(--\
ui-stroke-tertiary)}
.cs-bm-listed:hover{background:var(--cs-bm-soft)}.cs-bm-listed input{accent-color:var(--ui-accent);margin:0;position:relative;z-index:2}.cs-bm-listed .cs-bm-open{display:flex;flex-direction:column;min\
-width:0;
text-align:left}.cs-bm-listed .cs-bm-open b{font-size:14.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-listed .cs-bm-open span{color:var(--ui-text-tertiary);font\
-size:12.5px}
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var B1={id:"benchmark",label:"Benchmark",Page:S1,pad:"flush",css:[E1,N1,C1,K1],flag:"benchmark"};var ff=[P0,Aw,Kv,B1];var R1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),M1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var vB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),kB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),P1=/^[a-z][a-z0-9-]*$/,AB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Js=o(e=>typeof e=="function","isFunction");function SB(e,t=R1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!P1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Js(l.Page)&&p.length>
0&&p.every(m=>m?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(..._1(l,d,
vB,n,t,u).map(m=>({...m,owner:l.id}))),!Js(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let m of p){let g=`${d} (tab ${m?.id})`;(!P1.test(m?.id??"")||h.
has(m.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Js(m?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(m?.id),i.push(..._1(m??{},g,kB,n,t,u||m?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!AB.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Js(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Js))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(SB,"pageProblems");function _1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Js(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(_1,"describe");function EB(e,{events:t,slots:n}){let r=SB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(EB,"wirePages");var mf=EB(ff,{events:si,slots:Vd});xv(ff);var T1=mf.pages,hf=o(e=>T1.find(t=>t.id===e)??null,"pageById");function I1(e,t=T1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(I1,"visiblePages");var CB=Cn();function D1(e){let t=CB(e);for(let n of mf.
registers)n(e);for(let{name:n,fn:r}of mf.listeners)t.add(si.on(n,s=>{t.active()&&r(s,e)}))}o(D1,"startPages");var ld=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
}.cs-rst-card{
border-radius:8px;box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-red) 40%,transparent);padding:0 14px}.cs-rst-dlg{width:min(560px,calc(100vw - 32px))}.cs-rst-parts{display:flex;flex-direction:c\
olumn;
gap:6px;list-style:none;margin:0;padding:0}.cs-rst-part{align-items:center;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;gap:12px;padding:9px 12px}.cs-rst-name{d\
isplay:flex;
flex:1;flex-direction:column;min-width:0}.cs-rst-name b{color:var(--ui-text-primary);font-weight:500}.cs-rst-name span{color:var(--ui-text-tertiary);font-size:12px}.cs-rst-part>:last-child{flex:none;w\
idth:140px}
.cs-rst-cols{display:grid;gap:16px;grid-template-columns:1fr 1fr}.cs-rst-col h4{font-size:11.5px;letter-spacing:.06em;margin:0 0 4px;text-transform:uppercase}.cs-rst-col[data-kind=delete] h4{color:var\
(--ui-red)}
.cs-rst-col[data-kind=keep] h4{color:var(--ui-green)}.cs-rst-col ul,.cs-rst-steps{list-style:none;margin:0;padding:0}.cs-rst-col li{border-bottom:1px dashed var(--ui-stroke-secondary);display:flex;fon\
t-size:12.5px;
justify-content:space-between;padding:5px 2px}.cs-rst-col li span:last-child,.cs-rst-done dd{color:var(--ui-text-tertiary)}.cs-rst-type{display:flex;flex-direction:column;gap:6px;margin-top:14px}.cs-r\
st-type>
span{color:var(--ui-text-tertiary);font-size:12px}.cs-rst-type b{color:var(--ui-text-primary)}.cs-rst-bar{background:var(--ui-bg-quaternary);border-radius:99px;height:4px;margin-bottom:12px;overflow:h\
idden}
.cs-rst-bar i{background:var(--ui-red);display:block;height:100%;transition:width .3s}.cs-rst-steps{display:flex;flex-direction:column;gap:8px}.cs-rst-steps li{align-items:center;color:var(--ui-text-t\
ertiary);
display:flex;font-size:13px;gap:10px}.cs-rst-steps li>:first-child{border-radius:50%;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-rst-steps li[data-st\
ate=done]{
color:var(--ui-text-secondary)}.cs-rst-steps li[data-state=done]>:first-child{color:var(--ui-green)}.cs-rst-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-rst-done{margin:0}\

.cs-rst-done div{border-bottom:1px dashed var(--ui-stroke-secondary);display:flex;font-size:12.5px;gap:16px;justify-content:space-between;padding:6px 2px}.cs-rst-done dd{margin:0;text-align:right}.cs-\
rst-done
[data-error] dd,.cs-rst-note[data-error]{color:var(--ui-red)}.cs-rst-note{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;margin:0}.cs-rst-foot .cs-rst-left{margin-right:auto}@m\
edia(max-width:520px){
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Qo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],KB=["games","benchmark"],cd=Object.fromEntries(Qo.map(e=>[e.id,KB.includes(e.id)?"keep":"delete"])),yf=o(
e=>Qo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function wa(e){return e?.route?.connectionId||D.activeConnectionId?.()||"local"}o(wa,"connectionOf");function wf(){try{return D.
state.profile?.get?.()??null}catch{return null}}o(wf,"appProfile");var ya="resetDone",bf=["history","logs","games","benchmark","chats","settings","toolchain"],NB=6e5,xf=o(e=>Qo.find(t=>t.id===e)?.label??
e,"label");function O1(e,t={},n=Qo){let r={...e},s={};for(let{id:c}of Qo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(O1,"settleChoices");function vf(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...bf.filter(t).map(n=>({id:n,label:xf(n)})),...t("profile")?[{id:"profile",label:xf("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(vf,"resetSteps");
async function BB(e,t){if(typeof D.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await D.deleteProfile(e.route??Pe),Rm(
t,e.route)}o(BB,"deleteStudioProfile");async function gf(e,t,n={}){let r=await nn(e,Em,{part:t,...n},NB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${xf(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(gf,"backendPart");function G1(e){let t=We(e,ya);return t&&typeof t=="object"?t:null}o(G1,"pendingReset");function kf(e){ke(
e,ya,null)}o(kf,"forgetReset");function RB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===wa(t)}o(RB,"sameInstall");async function L1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=_e(),h=vf(t),m=new Set,g=o(()=>yf(d).filter(y=>!m.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,A]of h.entries()){p(y);try{if(A.id!=="update"&&!m.has("profile")){let w=await yn(i);if(w.length)throw new Error(Us(w,"reset hermretro"))}if(A.
id==="stop")await gf(s,"stop",{parts:h.map(w=>w.id).filter(w=>bf.includes(w))});else if(bf.includes(A.id))b.deleted+=await gf(s,A.id);else if(A.id==="profile")await BB(i,u),m.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Pe&&(b.ambient="default"),l&&await gf(l,"links");else if(l){let w=We(e,xn);if(w&&!RB(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let S=o(k=>ke(e,xn,{at:Date.now(),error:k,connectionId:wa(l),profile:l.profile}),"mark");ke(e,ya,b),b.update=await dc({install:l,resume:!!w,studio:x?null:i,busy:o(
()=>yn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>S(null),"installed"),refused:o(()=>ke(e,xn,null),"refused"),remember:o(k=>{ke(e,xn,null),ke(e,Xr,{...k,
from:c}),ke(e,ya,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&S(b.update.error??null)}}catch(w){b.failed={step:A.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(m.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(m.add(A.id),b.kept=g())}return b.update&&ke(e,ya,b),b}o(L1,"runReset");var Af=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],z1="reset",dd=o(e=>e.typed.trim().toLowerCase()===z1,"typedReset");function MB(e,t){let n=t[e]??{},r=n.bytes>0?At(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(MB,"detail");function PB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[MB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Of,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Af,sizing:"equal",value:e.choices[n]})})]},n))})}o(PB,"Choose");function F1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:Qo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?At(r[i].bytes):
"")})]},i))})]})}o(F1,"Column");function _B({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(F1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(F1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:z1})]}),a(Ka,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(_B,"Confirm");function TB({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(G,{name:"check",size:13}):n===e.step?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(TB,"Steps");function IB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(IB,"versionLine");function DB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",At(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",IB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(DB,"Done");function OB(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(G,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(PB,{reset:e});case"confirm":return a(_B,{reset:e});case"running":return a(TB,{
reset:e});default:return a(DB,{reset:e})}}o(OB,"body");function GB(e){let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:!dd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(GB,"footer");var LB={running:"Resetting hermretro",done:"hermretro is reset"};function pd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(ht,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(gt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(at,{children:a(
lt,{children:n?"The reset stopped":LB[e.phase]??"Factory reset hermretro"})}),OB(e),a(zt,{className:"cs-rst-foot",children:GB(e)})]})})}o(pd,"ResetDialog");var FB="No studio profile",zB="Not made by hermretro";async function Sf(e,t){let r=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).find(s=>et(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Sf,"profileOn");async function j1(e,t,n=[]){let s=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(et),
i=[...new Set([Pe,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Sf(l,e);if(c)try{let d=await nn(c,Mt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(j1,"\
statusOn");async function U1(e){let t;try{t=await nn(e,Ed,{},12e4)}catch(n){throw ve(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(U1,"readPlan");async function jB(){let e=wa({route:null}),t=wf(),n=await j1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Pe?s:await Sf(Pe,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await U1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await j1(e,t,[Pe]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await U1(d)}let h=r.plugin?.installed_in??null,m=h?.linked?null:h?.profile??null,g=m?await Sf(m,e):null;if(m&&
!g)throw new Error(`The ${m} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await nn(g,Ed,{},12e4).then(A=>!!A?.ok,()=>!1):!1,x=c?null:u?zB:FB,y=!!h?.linked||h?.profile===
Pe;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof D.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${m??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(jB,"readContext");
function ud(e){let t=Ue(),[n,r]=N(()=>{let A=G1(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=N(cd),[l,c]=N(!1),[d,p]=N(""),u=n.context??null,h=yf(u?.parts),m=O1(s,u?.locked,h);I(()=>{
if(n.phase!=="loading")return;let A=!0;return jB().then(w=>A&&r({phase:"choose",context:w}),w=>A&&r({phase:"failed",error:String(w?.message??w)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";I(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&nn(A,Mt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(S=>({...S,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=vf(m.choices);r(S=>({...S,phase:"running",steps:A,step:0})),ln(!0);let w;try{w=await L1({ctx:e,choices:m.choices,...u,onStep:o(S=>r(k=>({...k,step:S})),"onStep")})}finally{ln(!1),m.choices.toolchain===
"delete"&&t.resetQueries({queryKey:bo})}r(S=>({...S,phase:"done",summary:w}))},"run"),x=o(()=>{n.phase!=="running"&&(kf(e),i(cd),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(A&&wa({route:null})!==A||w&&wf()!==w)throw new Error("Hermes is on another connection now.");await D.restartGateway()!==!1&&(kf(e),await cc())}catch(A){
D.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:m.choices,forced:m.forced,notes:m.notes,typed:d,type:p,
choose:o((A,w)=>{p(""),i(S=>({...S,[A]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(cd).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof D.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(ud,"useReset");function W1({ctx:e}){let t=ud(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:ld}),a(Nu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Pf,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(pd,{reset:t})]})}o(W1,"SettingsPage");var q1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
WNK2ebsvR1BBUrNySZIZsMW0hFTVQ","ZkAr9hmVYcZZzvV/MQOiDPW8/M8LPnC4znX9rn35XQP8f/9h/2//D/qHV7zPmE03H8m9Iw2t+78dKlTs9qjXk/rVRvwtM96n","7roFXSf7G64VraaIvzubwov0tVC7+gIAMGCpd2i3VuS6/uJ6A2PovEXxz0SZS2cn4pQTk\
Ax/RxRLz5c2QALg+dGbePm4yj6G","in8Eu6ZM4ZBj8Dzie4B1MhVccZchdrHgEbC917OllnaYXUHKfyIKP/9CRftACZDgg2jnJ6ZKe5gq1Cldbwq+Dc5R2qzdW8D/","g7Er5SqyueI9mNS9myflaXNcrFrqpCj5Vtq083qZUCD+PVGmxlFC1AT1Pzhj68q+N7TWLlk\
wvZAdo//dbCOJ610YAICB06xa","PUWw/xAIYjSyk0hiPKhYrnc1VK8kC3xbehfqNuHCkJGWIHglwsPlE5vKcZDc+eQBY3vxBYAz/hTZP41lDBYABEDt0+oUZuul","VD3p1P+g/IOOhaVEBgAQudtld/MU3z+b5XJBUKsBgwuCCQAQ0ANbdKnZ7c6z8LeY0l09DbNK3\
2wjLxhEj0bn9uRhOX3SqG+/","lYUtPU2pdvOQheQK6n5qxeweLNBb0UNed8md0mJlAP6Dekok+oNivdkV1V2nKa6e7q9qspJW7iTKA1C+Zr+dqAt8ZMAKO3WS","sQOzNFt8GF9gX2f6X4iAijykAq27hJ56lcacvpZD7dOhXUkSIOAAVrn392RhQGLdpCUOi8K5q9g\
EwE8am0yLe4L1/2Dew2Wf","749pnaFZBogJDFJbLT2g1CHFJFOHSevWaPoCEBFJNpOvoJ+as/d4HS2I858mMQqoQynHRxDwk6Iem2X9wW0dlx1uAoe0HK/5","3Wp5SsxI1H/6Ls3cET5+P/pDQY7rvpxGiIqZ9V2qo2kSE38E/0Y/on0+wF6fYL5sNpFZw8WzT6GSI\
XLn94SSGMo5pdeRo0iH","rEToYCSz43YgHmCsIUyggao28hIbyRSxRLaW23VqB8joF3Ed+CNkuZSfsvrDYCqf1+LLBee3BdtM1DpeQGz48Q9VRJTbw+sB","VLdazo4ppA0NsIAZ+uMixtVH5yPuyC3ffa+mIZJFwv1Z/XNvqC77DE/u7OvlsRXNxhPANzFXzZL8v+t\
95bjgSd8Ylw3UhANA","chOVnjvqM4pEr3st0qUslgAwyVa9bK30EUMkODY632Dd+AaAwk7iM+sKfecty4pkUj7PA8AEp5bIJN6OjYMaOOtySeKjowsB","nGRl7Yd1Bl/YAiX7QfIrSgCA1+XUjhIfMBILJfvuX7Vv78wUAcQ6yP2y70TCjN16kgZOjgOAAHm5uZv3M\
V4DsXMu8fiwy6eN","djoTlQtMGrYk+Hvf6VCxpcRRTUWT1wMIsGr39VYIuWa6SUz3SODFpdm95VTHQWfjiIQ1UAPDD9w45COfcwAQ9jy5s6RYEQB7","2VgLAKIP3d972QkA/gDYL9pc3YrRmzp1AQFBa9nwYsnGQRj8acsmyAi53d54O2DyP+kGULlfqH+9XXECQIo\
vdYXu1BIRUZES","EWWOoi6p3uoLuOuax3SSCMKlicPWgPeZVH8l78cSoNQusHRTafcEq+gKeqH3bTFl5gK5PtM9dX0svP6GyUc1CNHQRcLFIcSx","v/Yy1JYeRA2Al3mqkcCUWx4BLL5LZCIi0jvdMUSWZLPBd0fi+VUSv2HnAsEXLIaelQMnA34rAFi4H4f+e3iHw\
OCRcT4oioCK","iOiS/ngCYyAii8/6gvOAuZv6VZxG3XkiV4pPmxQRStTkvMRX2KR5yTaS1b0UaMFEbu0BmKhheUwZuQt6adccgNM1gYHEK01J","09npvfVaRF+nkmk0HHr5dCld6wVMRWTNIYsD7hj9yzn0uy8YCVAQURmRewo53GVEvfV4CjJrb2hN9K5bazMSkdh\
b20N0bYk9","mYiaT+vJrfPNKQGgLX6Fy4CjSYbeq+RUJ7mQQ0TuYeTQkwlAhg+w+13kUuqJzlUy1EBk6aX2DaUcyiOiVzUaqtKSHb47HwUR","mYlobxb0Tj21+0LFAyB6VSZqEks0OUTku/BlAK0stxIdKOS2L+0VDICNiKh9FZSROUTUAgBsTyEzTisRWSGwJ5eSj\
VwAWF0v","ruXUARj+CJWSC0y8T6JERLaLiGC5D5znyQ4fWuUzAHKTvlUrctClUh419NryykRVNnsYo55Aeuq1YZSJ9E2XFnKcmExElt7A","yFFm1DjKDBuEj4nI1KuJENmKqNTEYRppZanXAQUZ5dNkXZ64bTkRdaqwR0cQKpvNWVqjXDT+FOl9chDuCZc5dDZVQXu\
2Bcjk","K9SrvWcrJzG0jtIS+5HDV/fRyfzPGGWPxrtJDfjz72Y5T+QHQcKAkilQ35LXbgEj4KV2lwSHNtkOAIYMny35IyQ7KxVG+k1r","1pvgUyDexDAnm9FShVvbZui91YohstVDT2mkv+F7mAAAaIA81wndQ6JdvPo3YAD7Dg3fPf1uXu7VPHgg1CiXH4zHGua6p\
6pk","e2Jj7IBNsPSjFyy/SEH5JgCQ1RZf7gyte6FjOxP/qLFW+ruukowlUwuQ/lpHfe8nA0Du+Q4RYaxe7GUeMhoAz6A6LzcLX77W","tysg31pxcS4AYoWMFwJK6p8amdBXBICIFp/2xtC+qqNiWD27UbodXSdOFhwYoqYqf2V/rqhXJtUAGDpXtkRUcgHh0i1HujV\
/","gKFXW2eGK6Ecd+thesjtvFUjhvF83O2CuG1MFlFXX3Z1y+fWzkhJgi8bGNPcdlBkGnhdD4HdAlbX8qf9CtT23FtSTw9eVTVy","FRg5rPeJAg/wUM0/P79IdAq9T1gEAFBVuQ+y2NP7sIYBCxGhTR2XJuWmsr1OzBSQYQDylMEPmFDe2wgRIXYA4A8pf973acDV",
"HpVnJzavFFtfHzE7ItgieUTF+EhYAPjQeeWXspO+6VUcXimHntMunQxvMSDyNzXP3CITeuPQrDb+J07yTc1jupC2ntII1/nx","swGoYQEY8kFXQkzR1qrxRVl/N4DlWQZ3NOSYM80GNW43y5sCj5IJca2VzulZ3WzW0gPMxHOA0xKGE0IWbp9Jsjd5sbvgqk5g","E\
xy5KR7nMPkY6LEQ1NBWBso6bBB754EDgPzGUNkONrf3mWoQIOI/NQrmCyCl1yDueYEsCuPJNVwWEv5uTs/Y5o+lepGJYD1q","VfdWDzYweRbw2QP3mf7GaVTmRtbogjq8mLIiIPVS6fExzpeZ+XRW8tcca701n3YzJMGUqvMftPuL62317RUY5uB9J0oB4i/B","Lvf\
Ua4baxMshq+b2QlNiyPYCNNkMgCf/Vb6zN09VUE67lMgCQOTod6ZJ3dTFdgMLovdzpZihANCa+6Pd0z76qFZsWx3w1GLK","TFVoRS9io2NLsqXJHuO5M3AriT66WKgZudnYCsajoTUZe1QGXwJR+1166b0fQJ4e5vRvxTqf3YwY07rkUmnne+xw5US7L2xi","zIl7L\
3wqyZ7jkOmRhc+ZfInNWr23eZbHCyRAmZSFr3tmZ2L+3NDsnjA2F8yqkrN0I2iWqrK8J1HOr7JxmrPUk7zfi42QT9U0","j5V6YHMNrBjj/8fnEwBILcerH4p+4D6br1nN00MPb/3yYQFgEKzZnuh626hr99EUNxXHF6/2nwcoRCKSeSZVTtjfA5vCcr6t","+BP7aHi\
joKzd81dCz4o89NmEsYksLICylohoMtk/lT/pWUZtWl1YCGQD7F4iktv05f70aI8gslzMGjIe2A8oZxGRXGMmA7X3","0INVo1RnSXgYCDhGRO7LdMpElHW7J1cDJQIQDvidIiJ5Cu105NGF2zh94HHNnWy8hACAawHgnth670NNiL7tunDt4GN94386","KzUC6nYAj\
HH5c3WXDKpbaeZMViMMwPB0IHgaLSVnxnMvBoYvIqk7NtXlaaPwQDxw/gcgbDoKJEc59MuXGugWomFTnD+hejYA","G0AGQFLmy8qVihXMLZFkCatj2INeN3qklMjWjD+jYp+I7BxJcgDAzKozUeou7zuXbjDgg7FCKqq++1ahjRvAQ73XW0Bpprbu","bZ6PHVuE7WG\
LhG5nC5x1vx2W/M6pOM0rSn0UsmT5tJ3d3w0seI8CQN4LnkeRuUzua58BL9mDn+C7CyTm85+AzLWbPDxM6IiI","5XMBg/3XzzP4bmD3pM0DjoTONgAAV8E2a7fZme0VrGVdfXeXeTtEBtC825NHUnXKLPBUK9693nFkUlFXgcGMGB5jAAb+yMkA","Ozp56tnLiTuq7\
vn+qxWUcfWLm/I4IABAeDEAcEzeLM3BWUWSoDTwJw633Dwbd+hZALjvfQDgIsc7lB1hmaviWYNr2fvdGiSV","B9sQBgDUE6sW7NWUHJAEzoBvkugmNv7QPABY9C4AhFUUP5LwbJ+fdPEQsO6FbsEr5gALAOkoBDAebOvMcw1gwT7D5Gq8BscC","IGs0AHYutxhAJmj\
9lLU/SX6ZLFHuQdfN6PvIaR4Aw4gcwAwGU/LKuQZwUC7GvzT5Nx1/TJEAgCviCwF2M5g5JQsmI0xUpkCn","9BqcAsDsih8AqD8bUAQobEam7yVXXJT9TGzwFfXgqrSizrOx0wQAHW89AyA4vDLssagZLzOfjb4IsWmveDOdy9s9jALA4GnN","NQsOGZ3OFgwZBCGxW\
9tuzQQANcsDSJtVrperlpL5VTX7Ebazpa6bE9ftEgCxUASwts0s28hINrmQ26JOGV9+E6y126XehleJ","qklPtLeSfQdD4oxd4yRFx2ZP1gXAfGZOJVu+OYfkLPZJ5DKpji4tXM4DAIkAoEltwPERlR2GayaZUVfFR63qMpArGwGAEwAo","KrXUbK52syW6LL9Q6MJ\
yyrrAJosABLUEQCX2a0o6uEjPJ0pqdqL0LFta0xWci5muXkkpccMnOWd2FErSaEbFpcTO+qETLKSp","QA0w4QAQIrGF6efMclwiErh3pZEbDzd2YSsSusJhgI5PH+5ckneWk1LwuKGIyWnuDOZ3aFgR4AQBQHQlk7BzQalNUyxEcSrd","ixElbskrEHaKbAC3ot4Ew\
FY4bM7RcUn1zyY0qZEaV+Fi5U65yUezJHAFjwHA8Nz5lglDPu6b0fxfNb67K5UtZzvB4q6NlOCy","HwEA271f1vXZeN9zzN1Xd2Dg1QMd47tqrQd3A1CrCyUACw/9dy+9YnNrjj7ezrGW/RsSO4M0UrN4IChcBIAl7iFUpS9bkAW2","hRu6f2TEfeTdL8DDyv4A19c\
AAI1MDSM9NqR0FIh3mU5orX9InWDsBCPgcgMAPuiAssopMH+ImMu5cNx/Y1f980oVD4SniAKA","2iNACdB3o5ppgd/Dd/PRXXNJ7b/T1Sz/sj8A5uBZRCYCMY2Z7CGOHXRg4wdakzcMdjw2FfCz2gBg9Nt49ak4OKvmfBUNLq78","U2a3yXu29RQncuTMlgDmx3+x5\
RcA6/3B2/6E+5dHVzxg6GwHnNkFYN+6CgCKmoXqe5YBKmrRL8TQiMkRn2k7E7S8gwEfPD9b","ANhio8ZoB1TkmHOY9/P/T3hJWWfW6ji9A7HB7dsAqGwLmrR2wO9slraYG4wDCdO6xOtfMJutW4W/IIE+ndyRZwCYWlH3M2cM","++aGqyu+dWQVv0NfdQziJPifibI\
M3A/Iw/a/E71MaX74nuldWvAff24x5fbZ9xYQsr5BPWQx4P5t3i8z+KDwIz/vMnRiu/HM","TpGFfep+wJEzxoATAJUUXW8R2t/lR70gdoL5TcmrlPfwew0ihq7/wpC0H6BI/9ZNJvXW+qsDb8atKk5CknUHB0w9bG0fJwII","nn/soHrY6nk79+i7RqTFhQIi5arJE\
sqq9dadAOCnn9tSoNS1z8ruahblxrFAqG2eBFajrSqr9awM1CwR+6U/v3eqtvNsTMVl","oN1v4VkJUUkDvn0fAFAZ/uy3ljE5T07pIupcsloCY3Omq7lEOmq2e0br1pfXJLEvNmZ3Vavac9kAQ5psBGjmnPcMPxX6sqa4","wLXP70h6urOXoeYjbYtB9OZWS5+f1jE\
vqQEoXG2vh0Q+X197cmSG1yylDuMeoIOtiUqc3jAz4TcPX9fuW9a6dm3/tZ91Rctn","0wC88edjDXJzzNCv1QAgs32HXVu35oXVk9RdYBGPiADFfSZMD/vqq1Ee2z9y8vxd1c4IeW/XNkCqYzcPaN1N+iGRbtIbAIAn","Ojt8gP/3iGjrwvYtEwWAORmTvPmjNtFjE\
hL99IyV4dDxfRfYaDIBBmZo6LmS8+He6HqEGbmciEVUTVcdwreIBght74UmHdsL","Ang7+Av4Jbgj5AQaMm5OeZ/lwKQ6O+xvZOfQCm9jQ5XwC/wQrKYzWppcKUEgE/fdsu/32LECCAfUTiyOcHZEIJS5uUJxbwog","2tJzqyZdQAPQJgGAzoW+HBRVXWBMoQjG4M8\
WzjZLMAGcBJFgsdNLPKwjxK7R8kEAOW6SsqVkl0fPAqhBgCoFiSM6R5NqWSkC","lSzC90HtAkACq8OKtxqFFYsxsKEzqIbKVQCTTDLWizkWMCKkMBFaxxokZ0E5tbNRiXHPBJBDsm4ItCbwALvWwKZSFvoJ2Dlx","fycLN57iwVZCnvdHGkxw6DB0J0Ig3a1W5eKFc\
zdLpCoAH5BjVaw/GZCNyIzNEvuQ8QpUoj9//kIntk9WCmBPoEM77DGcZg6L","rXMPIZrTtQBptgHGeK9OBVKY4FcJR/zR4WgbnLKHWTXKED9w4ZnC628LtTuHdlZSxdsA6MmwKquU4lclSog4DG7R0na2j8pa","OGJFZyUlFYhg+tFZsDmkTtgBpM3Cib+OnRYZbTY\
X3uElao+XT0AxHXt46X568KE1SNDvGpKbuig605DzbcuJzmHB8o28CCaV","4tk4uhRfJAFgmVU/OGcCy6HmnvaC5aelASiVUcisXOm9EVfvPr6gfXvcaF6xbVhnJRVRCHB610Ym0eb2FwFgGLvteMdeIEtX","emV458VeOgQw0+zg2UvLMzx7V3Gvr3JUZyIA+nal6\
BGv+YeMXKjmuYUHMgfkPwGoIcddltnL7/2OAJXo/6QXW7sAgC01sXyf","Yqtn4hEUGLPWVlwgrCGaOM7T3jPVb2wA4vRNIjve1u6xVf7t0FNuzWQoiKihAIACzKt5uwD7wIu6R5/a9Oj1ryFYEHVyXEfx","ODbj+9nRNwL9iwGA6Vi9XgBrzAAzYloDAF5E2JOppU5\
NtpqVoHCe8Wx0Vu/6wIQE08VVg4dPbxWBqBNQ/Sx8xkFOCanC8DX9","JABQWJUcGIWrgGNL5hg8LISN1mrN83eD1Z6XY6pEgAWuf7pFUg2Tj7omvhHeCKDQhMGBptKQB53jZF0CcyXR4sHmF84LYxvV","4QHFhyVIEMYhfoFWT6e/ECD1qzPQCYAFLk24z/7MuZqUt\
gdhP1sgoeE8gtK0MH340Tz1ruGfBIgJAAPVZZ3ffsO0sjZ//w8j","0wQTt8VaMvxa/OiEcyvVVLlKqk+6xIGDK+D7qwZ/Jcs90ED6ySnrRr985wl2r8rfEjPrvxdw7qUJ/3MPwIJjqh9F/+xRb32f","68rZt270yYWt9j6F600m4bvpKAr4ufKvAQCgatqkhn9aHFY\
nbl6xWWCF7CyxxtZGbc7EyZnoH6RqH+yJIecWYwytw9YkQ37J","s481PVFVyTVcdTXWD+w4wl8f+HVAkQRA1ToJiGJFJmD8m45NQmxaZBZzkMr15o6N28ey7zA3iCSwAK8QcUfqldT7Taew743n","Gh+uxnhDjNiw9ojfqbgl773XubtXBZzmJC5gc5I1URqrSRBjq\
ynHRm27NQzz6MlcLUkAFK25vCKTFRhhck777sSNPDdKQfpa","KnNqsoq4sGciPGCqjiIECP5YE7B7WnP2zuGT0niFhkhPtaf3smlj93+y1W0AC5fSgaZc/4y3PmT4Jqb0mTNnMqVig0s09V/t","3qWvid2pZgEF2LyTx/p+NeBr+xF75AxFUsgA28WzibFhFSn14SW\
vq1395c2L63QcEHnkqcPlYdjYZ//pL5Mk+rmRX1nBRqcY","xLfo0w8zxZ0/eBeFdX4ZfIGaD//R2FGiGcJnaJ6Wyak3u4sTN/BxcxN+TTWAhRxm6nPRceTag6/N+uSvk0j66I8qo15SiGpH","cuzhAdFubsdsASxgER6a/9iV/D/3LnpwwIORY+fmoSJNal1sUV00z\
vnzO0MDPwoAGDdzWs1KEWsTM+hY3sHM7enFNqfWTUTV","bxxIF/Pev6NNB4CpfrxIKlRjsiaSWo8t3BmWmNh0zH3OSO7WyVUJYXe/F2k1gQHjigqtHTzw2cVjJ307sf+Vj6yB2OX0b2PV","eKXq6aZrLTMymhsEgLkWt1FczWLc/AlkPdpRHL8xaV8r1RjJXaPJyxQ\
fSHvHaQILqJoPVX3mN/wnMRD+d3xXctfhUbZWVx8B","bJ/spoDJ2vh7ORM4oJn/vXnR1+knAv1Nrs8WbTagJWAg96M9C2//PuPjQ59ExHhCjXR3tF/jydqWP6YcndR/0PcJDdF//JVA","DwFCgCK5eNHhP5Ou6jiw116JMl55KL3/g8WSa9hXMZUwb0oSN2eJGPBlf\
fRIQ3BByDZwkP30Cf0nfNc4IvQucC9slD9oUL0D","y2MA/tSeSzxYerrgz1iwYKns/vlf5A1SDjwt1W5ivmiY/smLHwrbDUDc+8r3Y/8tp+oABdjZbXutw76Z1RA7LTOslLlHGVjX","4NaEDhZwaKhu2qd1U7ee9jewkPv/d8GNo9OOB//nHdifHPpVkPWhsOl0hwE\
YP+TRBAWnXa2WwII1zz0c8P4ZXEv8F1RX2J8P","H2htLGLekwDXe8dCcEea7ojH3mI1kwLeS2wqXUnkPNx6+PC2JUlysZ7IbJ0w5+BsRWoOwEBxWrLO/LjhTv6Xs4AlpCJ5o99g","87/v+Q2StqL4yfjocU/HpANQWCOKN0Rs1lwrthFplzbnXGLGxriLiYiaimual\
zGpUwFAsWenJmN8dunMUiJqrj1mXarMyrHt","ICKi6oXHXGkf1wIsMMYSFXyeGVoYtAw4G9v/5D3u/bncl4Dkyrs4buQKwzU1ACgOaqa+sTlRX2wkIlpurd7nn0Z/rX+VSolq","ZtrsTKkNABRNmqNZxSUdVXlGIjM9beWxlppHkEzkPlrqbhd/dQAscJUZ6KDi56u\
yddCrW94+M0q9Dk2zwUzH0XvvXM0ZZEYC","oLAeXDJkvF5uNRORUa7dloVk9w8bSC6V6ejhw5Y0T3OkaDMeKN5b7Jy2kojo1XZ2P7aef48l6kMyLSA7fpUNYIHgN4fC/172","6eUA8HKtaj9Mf9o3QG4HY1+Ya0cUAwAKmeZrNIfbjFotuW1UoDQpaNbmVSQnEbmXk\
kX3poeo83B18T53WR4R2cgVmyytl83r","XyNZRWS8VGphnjN6Lk3lppIleqveTFRO9QiWhrkOMUpbWyAREbVLpzwhmupOffFgyh93/QIagXI8yTS4dOtDeIsLJJvtLt1b","ni8skLvqkENu1ROR+2mol3I57ftYFZX382x0oYS8c6QLQ55lfhQBeeZHuPuy0tSyS44\
3RHuHZYWjyXvD3dFqW1BDZrJVN/gz","2eFUN4ifaJ7qwXYVebL3hnvW0jmkJT3Jh6FTZgdSwSao9ImeXTLTtuEu747JK2VU1nqJyLxA5Pz2TNN/Mx1ba9dMJCKiev5L","L5i77NKhNiIix0WluKmolBgBd5XflUxERI1ingtgAYkd+Pu4YAMAZWSw+H7DfqgW4/n7z\
3lW922VJz3YtI6jNXtLiYjc8eP8","771bL3OLmUGuiGSZiKgu80vvjpDl6vLTE2EBrs8Js315VZSD9ysGt94ZyhgAMPbPPIWZM3DrzKVuVALOTSGxR4YANsltupqR","BhGAnMV4selznT9eIRG4NKDpyshMuOxCWMwnW45BAnB1sXdWvlwTXkJERO70g7pARQxdECS\
kjtK5jUYiMiXMNAAsQNfv3/+1","BKDhibGWN0nAh41S/MBnTrwqCADqpzOeGklRXTclQ3IBuz43ha9jRVhGo3bw7tGrj1gARG+SJYAFyp9L+hngIJ9/WD03O1Jy","SnopxNr6eT7PA+Du/MNbbA/RlBIROerMuwXDYFoirkbGsnxTe/KvRPRbwAhPm/LI5kNERNRRn\
H9WseZ1ucnAgrdMSbfoPyMi","kzDCQ7Q+csjXAEmqUysXFrxVwDRXsFh25aNUfl48gGuJYd62YuyWUYBDuvYvNmSDOsteRcCGLcp0y4fXAIQ8ZvR2Rm63nshG","7gkdO0at0tZO4Hh2w4+/r7X0O0VEv6U/ZfC2Y2Yi+oEopxr1SrqUBDWYNTsft5S8SUSmrGTP2ex\
QA7gAl6lP+vfh+O9/GHCx","8ouiXZoJoH6sqtvdB5mgMJTVNGTS/IZQtUux3lzAu+oAKEoaPFpwAYBDgsOQ8MBVnXv7iVHg8/OVvL0lVgJqIq96x3QAcApg","Uw8OW48Wv1EXBfuOEwxvt1fnA0NaB97cy5JVRDecM02p9It6dAHGBRauS26IrUsl0m3q/BYVEdlDi\
Y5+24c1ymPiE0QJ7wpv","ppoiTTLRt8X9vJMkrY0MMSTblZlvai2j1c8wiI1+JjjVElenJdqW3YktVU9IJbclAslUb8n8jWGYOydvTG0IM+mJvtMM85gl","TCluAHKAIa0Suy0zFo2jzKtthwz2lDCdASZYJK9nqV0A2vPLQyRIJhN7kikLlX538UZzrogh1k1SZ/N\
sQioddk8oIzl5Fbt2","Js8+AAWZ/C2lREXZgaJnStAOE0Dt7pPfZsiFY5k1z91QxT6R2I5+djUwKM35oujdIpAQIyfXzSJalo+ADy5w3MMs2Sr9F5dq","3UWaYZ2jtRVADE0NILpx2c75RS4Oi7BHks2UYS8lqhj/ppcFrAGAc9skNDXBFZSYcr1l2YOwmH5yFUn4N\
XCNeNNCBDSWSHjh","pAWOgbgj0rIYvOBYY5dwb9UrhptgIsbOgCO54AQGxQvm6/8SAZOMKKDsmW/E7neUU7LwU75hscCPMozq7w/ICcioBPiTnKE7","2FOgSa6tgmnyMOkJYwQgNwzKHwTcqDxx25KfKafetQrpZyC+RkSnTNzX/0POjPd/lrphqwU+FYwuUh7/lc1\
6B7CcNYnSCXCP","6Kd2x2YjVxK9Xgew5yCuJTKeb1CO8ScaP35nd2w87JtQeI1T93lZWV8O6L5teKRuEDAm965b7+u/Flu5Ra4X75ODok/AXe6y","/CK2Ah/l/tqNqJbk81S0KILFzgQlVGS/8aUpPWYk2dZrpki3bKGdaok9GpCgjMwStr9Lja+WVPLJG4l0G093k\
1sDDO0XRx19","7EKoNcuaI8E/vwBRln4Smr56r9vZopBqmDFSPMmMnWC4V6GmHxtHWRqC5gHTfl9467dvlgx+Z9D7ilC9UAs1Ejg5YbSpj4SY","Ra+ju4U4N59Ou/DSiNXvMwzUznkuueEK2wL7t/vevcVCYOurdIhzy/P0z6ul9iOGNZaLd7ASX96yUequ02vh0/c\
U6pInlygz","efcrw64cN+32K9TSidVt3W5jgY53B+w+cCXrqf918rFlTZV3JBie45cBR89Udt/loLOBP85n0t2aROWOyRaFeewPlTpVZKp5","1ZD8m9g4YMeoGjH7uHtEYvDFGf5Bf6W7rr6sbhXVfeZIN8F44H69X+LedTVnzl6v7GDaDpfzMaPsGw3Yc2ZVd12t1\
Lojxw3t","11RQGL92CtHF0Ne3CSo2ldaycnfx/ifFnTZrcFTex4aFp0a5IC5DzGKoTHhtd7fdkBhnPl2dkRaR2rRZDGR/JdcD/QJdGYFr","9Mb0HOq2JKB4ARfCHpo4cb4Vd8zIbHA9fNrBBtlDFlf+cMzVjWh7M/rnvfP51qdmM+yOgo4iV5Afk8VfV5sqpG7XlDH\
N02RN","7sZEd8ZmbFqdai+sH6kgg8KwlRKo2+pSTKtePvlG/GvuOA0y+ftl1A/tRwbl2hjjNnJ2I9ooUMeAoXciQaPkgx6XGVNICxLk","WSnCLnDdwPrrZHZO+ewbRxyK0R3G5QGshYdd/qPSMA8t3bZTQiREjzsXo+izhR0wICa90pBAUPsPXCyYcE3q7jHnJeyeV\
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var $1={hermes:q1};var Y1="background",fd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],H1=ye(null);function UB(e){let t=We(e,Y1);return fd.some(n=>n.id===t)?t:fd[0].id}o(UB,"storedLook");function md(e){
let t=de(H1)??UB(e),n=Re(r=>{e.storage.set(Y1,r),H1.set(r)},[]);return[t,n]}o(md,"useLook");var hd=new Map(jc.map(e=>[e.id,e]));function WB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let m=new Set(r.querySelectorAll(l));for(let g of d)m.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of m)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(m=>m.nodeType===1&&(m.matches?.(l)||m.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(m=>{m.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}o(WB,"browserEnv");function Q1({background:e,shown:t}){let n=L(null);return me(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:WB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(Q1,"BackgroundSlot");var qB=1230;function V1({id:e}){let t=L(null),[n,r]=N(0);return me(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,
l=o(()=>r(s.clientWidth/qB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(Q1,{background:hd.get(e),shown:!0})})})}o(V1,"BackgroundPreview");function J1({ctx:e}){let[t]=md(e),[n,r]=N(Ud),s=t==="blank"?null:n,[i,l]=N([]);me(
()=>{let d=o(()=>r(Ud()),"update");return d(),sh(d)},[]),s&&!hd.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&hd.has(s)&&!i.includes(s)?[...i,
s]:i;return me(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(Q1,{background:hd.get(d),shown:d===s},d))}o(J1,"BackgroundLayer");function X1({open:e,onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(G,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(X1,"SettingsButton");var Z1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function ek({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=Z1[n]??Z1.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(G,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(ek,"UpdateChip");function Ef({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,p=L(null);return I(()=>{let u=p.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
h=p.current?.getBoundingClientRect();u&&u.left<h.left?p.current.scrollLeft-=h.left-u.left:u&&u.right>h.right&&(p.current.scrollLeft+=u.right-h.right)},[d]),f("header",{className:"cs-top",onClickCapture:o(
u=>{s?.menu&&!u.target.closest(".cs-opt, .cs-opt-gear")&&(u.stopPropagation(),s.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Ct,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(G,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:h,Badge:m})=>f("button",{"aria-current":d===u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onCli\
ck"),type:"button",children:[h,m?a(m,{nav:t}):null]},u))}),f("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:f(
"span",{children:[a(G,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(ek,{update:c}):null,!i&&a(X1,{onToggle:s.toggle,open:!!s.menu})]}),s?.menu]})}
o(Ef,"StudioNav");function tk({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:f(U,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(G,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Xe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Xe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(St,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:ve(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=ve(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(St,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(U,{onClick:o(()=>D.navigate(es),"onClic\
k"),size:"sm",variant:"default",children:[a(G,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Db,{command:zf})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(tk,"NotRunning");var $B=[{id:!0,label:"On"},{id:!1,label:"Off"}];function va({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(va,"row");function vt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...va({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(vt,"choiceR\
ow");function ka({on:e,set:t,...n}){return vt({...n,choices:$B,current:e,choose:t})}o(ka,"toggleRow");function ot({run:e,...t}){return{...va(t),open:e??null}}o(ot,"actionRow");function co({screen:e,...t}){
return{...va(t),screen:e}}o(co,"screenRow");function vn(e){return va(e)}o(vn,"infoRow");function Xs({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?vt(
{...c,choices:s,current:i,choose:l}):{};return{...va(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Xs,"itemRow");function kn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Ue(),d=i?.[t],p=o(async u=>{let h=await De(Am,{key:t,value:u}).catch(m=>({ok:!1,error:Je(m,"change this sett\
ing")}));if(!h?.ok){D.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,m=>m&&{...m,...h.settings}),c.invalidateQueries({queryKey:Bn})},"set");return r?
ka({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?vn({id:t,label:n,gap:s}):ka({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(kn,"useHermesSetting");function HB(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(HB,"shown");function YB({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Fs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(YB,"action");function QB({studio:e}){let t=kn({studio:e,setting:"hardware_enabled",label:zs.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>ot({id:s.id,label:zs[s.id],...HB(s),run:YB({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(QB,"useSetupRows");var nk={
title:"Set up",useRows:QB};function VB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[kn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),co({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:nk})]}}o(VB,"useChromaticRows");var rk={id:"chromatic",label:"Chromatic",useRows:VB};function JB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Nl(e),l=r.flatMap(c=>c.models.map(d=>Xs({id:`${c.slug}:${d}`,label:Ns(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(JB,"useModelRows");var ok={title:"Model",useRows:JB};var XB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function ZB(e){let t=Lr(e)?[]:Fr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Ks("")},...t]}o(ZB,"efforts");function e2({ctx:e,studio:t}){
let[n,r]=mh(),s=Nl(e),i=kn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[vt({id:"start",label:"Start with",choices:XB,current:n,choose:r}),co({id:"mod\
el",label:"Model",value:s.pick.model?Ns(s.pick.model):"",screen:ok}),s.effortOpen?vt({id:"effort",label:"Effort",choices:ZB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):vn({id:"effor\
t",label:"Effort"}),s.fastOffered&&ka({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(e2,"useGameRows");var sk={id:"game",label:"Game",useRows:e2};function t2({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[kn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),kn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(t2,"useLabsRows");var ik={id:"labs",label:"Labs",useRows:t2};function n2({ctx:e}){let[t,n]=md(e);return{rows:[vt({id:"background",label:"Background",choices:fd,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(V1,{id:t},t)})}}o(n2,"useLookRows");var ak={id:"look",label:"Look",useRows:n2};var r2=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],o2=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],s2=Qr.map(e=>({id:e,label:Jl(e)}));async function i2(e){let t=await yt(Cm).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){D.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Dn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(i2,"openSkinsFolder");function a2({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(a2,"SkinArt");function l2({ctx:e,studio:t}){let[n,r]=Xl(e),s=Ke({queryKey:[H,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(sn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=Tr(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[vt({id:"view",label:"View",choices:r2,current:n.view,choose:o(d=>r({view:d}),"choose")}),vt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),vt({id:"scale",label:"Scale",choices:s2,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),vt({id:"panel",label:"Playtest panel",choices:o2,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),ot({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{i2(e)},"run")})],beside:a(a2,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(l2,"usePlayerRows");var lk={id:"player",label:"Player",useRows:l2};function Cf(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}o(Cf,"containTab");function Zs({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=L(null);I(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=o(d=>{d.key==="Escape"&&t(),Cf(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Zs,"Opt\
ionsDialog");function ck({request:e,ready:t}){let[n,r]=N("");return I(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(ck,"useImageProvider");function ei(e){I(()=>{e&&D.notify({kind:"error",message:e})},[e])}o(ei,"useNotifyError");var gd=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function c2(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>D.navigate(Ba),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(rn(t))return ot({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=gd.find(d=>d.id===n.routes[t.id])??gd[0];return Xs(
{...l,value:c.label,verb:c.label,choose:c===gd[0]?s:i,choices:gd,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?ot({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?ot({...l,value:"Sign in",run:i}):ot(l)}o(c2,"otherRow");function d2({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:xc(l)}));return[vn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),vt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(d2,"chosenRows");function p2({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Zs,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(bc,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(p2,"KeyDialog");function u2(){let e=eo({checks:!1}),[t,n]=N({}),r=L(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=yc(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(u=>u.id===l.adding),d={routes:t,route:o((u,h)=>n(m=>({...m,[u]:h})),"route"),hold:o(()=>r.current=e.hold(),"hold")};if(ei(e.error||l.error),!l.rows)
return{rows:[e.error||l.error?ot({id:"refresh",label:"Refresh",run:l.busy?null:i?l.reload:e.refresh}):vn({id:"finding",label:"Finding image providers…"})]};let p=l.others.sort((u,h)=>Number(rn(h))-Number(
rn(u)));return{rows:[...d2(l),...p.map((u,h)=>c2(l,u,{...d,gap:h===0&&!!l.chosen}))],dialog:c&&r.current&&a(p2,{image:l,held:r.current,row:c})}}o(u2,"useImagesRows");var dk={title:"Images",useRows:u2};function f2(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Xs({id:t.provider,label:t.label,value:r?`Added · ${gu(n)}`:gu(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(f2,"providerRow");function m2(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return vt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(m2,"\
modelRow");function h2(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&ot({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),ot({id:"import",label:qs(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&ot({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(h2,"act\
ionRows");function g2({ctx:e,back:t}){let n=eo({ctx:e,checks:!1}),r=n.state?.first,s=!!(r?.completed&&r.studio_route),i=fc({ctx:e,request:n.request,restartNeeded:n.restartNeeded,ready:s,skipOnLeave:!0,
onDone:t});return ei(n.error||i.error),i.inventory?{rows:[],below:f("div",{children:[a("style",{children:Io}),a(hc,{ctx:e,picker:i,settings:!0,read:n.read})]})}:i.rows?{rows:[...i.rows.map(l=>f2(i,l)),
i.opts.length>0&&m2(i),...h2(i)]}:{rows:[n.error||i.error?ot({id:"refresh",label:"Refresh",run:n.busy?null:s?i.reload:n.refresh}):vn({id:"finding",label:"Finding providers…"})]}}o(g2,"useProvidersRo\
ws");var pk={title:"Providers",useRows:g2};var b2=["loading","choose","confirm"];function x2({reset:e}){let t=o(()=>dd(e)&&e.run(),"go");return a(Zs,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!dd(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(x2,"TypeReset");
function y2({studio:e,back:t}){let{reset:n}=e,r=L(n),s=L(!1);return r.current=n,I(()=>(n.phase==="closed"&&n.open(),()=>b2.includes(r.current.phase)&&r.current.close()),[]),I(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>vt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Af,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),ot({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),ot({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(x2,{reset:n})}}o(y2,"useResetRows");var uk={title:"Reset",useRows:y2};function w2({removal:e}){return a(Zs,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:Cu})})}o(w2,"RemoveDialog");function v2({studio:e}){let t=eo({checks:!1}),n=L(null),r=Ku({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=ck({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,h)=>()=>!t.busy&&void t.act(()=>t.request(u,{},h)),"run");return ei(
t.error),{rows:[kn({studio:e,setting:"auto_update",label:"Auto update"}),vn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&co({id:"providers",label:"Model providers",gap:!0,screen:pk}),
l&&co({id:"images",label:"Image generation",value:c,screen:dk}),ot({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),Jr(s)&&ot({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&ot({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),co({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:uk})],dialog:r.state==="confirm"&&a(w2,{removal:r})}}o(v2,"useStudioRows");var fk={id:"studio",label:"Studio",
useRows:v2};var mk=[sk,lk,ak,rk,fk,ik];var k2=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function gk(e,t=!1,n=!1){return k2.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(gk,"footHints");function A2({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(A2,"Value");var hk=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function bk({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=L(
null);return me(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:hk(["Enter"," "]),onKeyUp:c===
t?void 0:hk([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(A2,{row:l})]},l.id)])})}o(bk,"OptionRows");var bd=-1;function S2(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(S2,"nextTab");function E2({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:m,onHover:g,onLeave:b}){let{rows:x,beside:y,below:A,dialog:w,start:S=0}=e.useRows({ctx:t,studio:n,back:u}),k=x.filter(Boolean).map((C,O)=>{let P=C.screen?()=>h(C.screen):C.open,_=C.change&&
(R=>{M(O),C.change(R)});return{...C,change:_,open:P&&(()=>{M(O),P(),m()})}}),v=p?s:s==null?S:Math.max(0,k.findIndex(C=>C.id===s)),E=k[v],M=o(C=>{i(p?C:k[C]?.id),c(!0)},"point"),K=o(C=>Math.max(p?bd:0,
Math.min(k.length-1,v+C)),"next"),B=o(C=>K(C)!==v&&M(K(C)),"move");return d.current=(C,O)=>{if(C==="Escape")u();else if(l)if(C==="ArrowUp")B(-1);else if(C==="ArrowDown")B(1);else if(C==="ArrowLeft"||C===
"ArrowRight"){let P=C==="ArrowLeft"?-1:1;v===bd?p(P):E?.change?.(P)}else if(C==="Enter"&&O)(E?.pick??E?.open)?.();else return!1;else return C==="ArrowUp"||C==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,f("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(bk,{at:l?v:null,onHover:o((C,O)=>{M(C),g(O)},"onHover"),onLeave:o(
C=>{c(!1),b(C)},"onLeave"),onPoint:M,rows:k}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:gk(k,!!p,!l).map(([C,O])=>f("span",{children:[a("kbd",{children:C}),
O]},O))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(C=>C.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(E2,"OptionsBody");function C2({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(C2,"Title");function xk({ctx:e,studio:t,
onClose:n,tabs:r=mk}){let[s,i]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:p},u]=N({screens:[],lit:!1}),h=L(null),m=L(null),g=L(!1),b=L(!1),x=L(null),y=r.find(K=>K.id===s),A=d.at(-1);I(()=>{let K=h.current,
B=K.ownerDocument,C=B.activeElement,O=new B.defaultView.MutationObserver(()=>{let P=B.activeElement;(P===B.body||K.contains(P)&&P.matches(":disabled"))&&(K.querySelector(".cs-opt-dlg-box")??K).focus({
preventScroll:!0})});return O.observe(K,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{O.disconnect(),C?.focus?.({preventScroll:!0})}},[]),I(()=>h.current?.focus?.({preventScroll:!0}),[d.
length]);let w=o((K,B)=>{i(K),c(B),S(!1),h.current?.focus?.({preventScroll:!0})},"pick"),S=o(K=>u(B=>({...B,lit:K})),"setLit"),k=o(K=>u(B=>({...B,screens:K(B.screens)})),"setScreens"),v=o(K=>{let B=!g.
current;u(C=>{let O=K(C.screens);return O===C.screens?C:{screens:O,lit:B}})},"turn"),E=A?{at:A.at,onBack:o(()=>v(K=>K.at(-1)?.key===A.key?K.slice(0,-1):K),"onBack"),setAt:o(K=>k(B=>[...B.slice(0,-1),{
...B.at(-1),at:K}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(K=>w(S2(r,s,K),bd),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",onClick:o(K=>{K.target===K.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(K=>{g.current=K.detail>0},"onClickCapture"),onFocus:o(K=>{x.current=b.current?K.target:null},"onFocus"),onKeyDown:o(K=>{K.stopPropagation(),
g.current=!1,b.current=!1,!(K.metaKey||K.ctrlKey||K.altKey||K.shiftKey)&&m.current?.(K.key,K.target===K.currentTarget)&&(S(!0),K.preventDefault(),K.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:o(K=>{K.target.closest(".cs-opt-dlg-slot")||Cf(K,K.currentTarget)},"onKeyDownCapture"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,role:"dialog",tabIndex:-1,children:[
a(C2,{screens:d}),a(E2,{...E,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&l===bd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(K=>a("button",
{"aria-selected":K.id===s,onClick:o(()=>w(K.id,0),"onClick"),role:"tab",type:"button",children:K.label},K.id))}),ctx:e,keys:m,lit:p,onHover:o(K=>{let B=h.current?.querySelector("button:focus");B&&!K.contains(
B)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(K=>{let B=K.ownerDocument.activeElement;B===x.current&&K.contains(B)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:o(K=>v(B=>[...B,{...K,at:null,key:Symbol(K.title)}]),"onOpen"),setLit:S,studio:t},A?d.map(K=>K.title).join("/"):s)]})})}o(xk,"OptionsMenu");function K2(e,t){let n=We(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(K2,"storedTab");function N2({page:e,shell:t}){let[n,r]=N(()=>K2(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),ke(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(N2,"TabbedPage");function Kf({page:e,shell:t}){return Array.isArray(e.tabs)?a(N2,{page:e,shell:t}):a(e.Page,{shell:t})}
o(Kf,"PageView");var B2=ye(null),yd="emulatorGame";function yk(e){let t=We(e,yd);return typeof t=="string"&&t?t:null}o(yk,"pickedGame");function wk({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=L(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return me(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(wk,"useMountedGame");function Aa(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Aa,"playerBackend");var xd=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function vk({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Ue(),l=L(null),c=L(!1),d=L(null),p=_e(),u=bt().selection,h=Aa(p,u),m=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&Nn(p,h.route,m),x=g||e==="checking",y=l.current,A=y&&Nn(y.owner,y.route,y.revision),
w=A&&y.key===h.key,S=w||A&&y.owner===p&&y.connection===h.connection&&!!y.route!=!!h.route,k=A&&(x&&y.owner===p||(u?.route?w:p.connectionId===y.owner.connectionId&&(y.route||p.profile===y.owner.profile))),
v=b?{...h,owner:p,revision:m,frameKey:S?y.frameKey:JSON.stringify([h.key,m]),token:w?y.token:{}}:(x||e==="failed")&&k?y:null,E=b;me(()=>(l.current=v,c.current=E,()=>{c.current=!1}),[v,E]);let M=de(_t),
K=M==="page",B=L(null),C=de(s?.mountedGame??B2),O=!E&&!!(v&&K&&B.current),P=!E&&!!(v&&r==="build"&&s&&(C||d.current===s));me(()=>{d.current=P?s:null},[P,s]);let _=o(()=>!!(v&&p===_e()&&l.current?.token===
v.token&&Nn(v.owner,v.route,v.revision)),"stillCurrent"),R=o(()=>Aa(p,bt().selection).key===v.key,"onServingBackend"),T=L(null);me(()=>{T.current=()=>c.current&&_()&&t()&&R()});let F=v?.token,z=Re(()=>!!(F&&
p===_e()&&F===l.current?.token&&T.current?.()),[p,F]),j=o(()=>{if(!_()||!xd(v,l.current))return!1;let W=D.state.focusedSessionId.get()??null,Y=i.getQueryData([...Bn,W,p.profile,p.connectionId]);return Y?.
routeVisit!==p.stamp||xd(v,Aa(p,Y.doctorTarget))},"metadataCurrent");return{liveOwner:M,pageLive:K,frameRef:B,buildFrame:C,retainingEmulator:O,retainingBuild:P,canUseBackend:z,actionsReady:E,canMovePlayer:o(
()=>j()&&xd(v,Aa(p,bt().selection)),"canMovePlayer"),readMetadata:o((W,Y)=>ui(W,j,()=>Y(($,ae)=>{let ce=Aa(p,bt().selection),ne=xd(v,ce)?ce.route:v.route;return ne?D.requestProfile(ne,$,ae):D.request(
$,ae)})),"readMetadata"),canHandoff:!!(v&&h.key===v.key),playerTarget:v?.frameKey??"null",gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(vk,"usePlayerContinuity");function kk({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[H,"games",r,s],d=JSON.stringify(c),[p,u]=N(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(k=>({enabled:e&&k,refetchInterval:k?3e4:!1,refetchOnWindowFocus:k,staleTime:2e3,retry:!1}),"rules"),m=Ke({...h(t),queryKey:[...c,"catalog"],queryFn:o(k=>i(k,v=>_d(v,{catalog:!0})),"query\
Fn")}),g=Ke({...h(n&&!t),queryKey:c,queryFn:o(k=>i(k,_d),"queryFn"),placeholderData:o(()=>m.data,"placeholderData")}),b=!m.data&&g.data?{...m,data:g.data}:m,x=Array.isArray(g.data?.games)?g.data.games:
[],y=(g.data??m.data)?.demo,A={...fo,...y&&typeof y=="object"?y:{},id:kt},w=p?.scope===d&&p.id===l?m.data?.games.find(k=>k.id===l):null;return{games:g,demo:A,gameList:x,shelf:t?b:g,catalogPick:w,seedPlay:o(
k=>u({id:k,scope:d}),"seedPlay")}}o(kk,"useGamesShelf");function Ak({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Ue();I(()=>Jo("games.removed",l=>{let c={queryKey:[H,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[H,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(Ak,"useRemovedGames");function Sk(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(Sk,"shrinkFrame");function Ek({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=N(null),p=L(null),u=L(new Set),h=Ue();return me(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let m=p.current,g=0,b,x=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async w=>{
if(!x(w))return;let S=await i(),k=x(w)?await Sk(S):"";if(x(w)){if(!k){m.attempts+=1,A();return}u.current.add(r);try{await yt(wm,{id:r,png:k}),h.invalidateQueries({queryKey:[H,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",ve(v).message)}}},"capture"),A=o(()=>{let w=++g;b?.(),x(w)&&m.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(w)},m.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,h,i]),m=>{m.currentTarget===t.current&&d({frame:m.currentTarget,key:n})}}o(
Ek,"useTitleScreen");function Ck({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:m,page:g,pageLive:b,playerTarget:x,
readMetadata:y,retainingBuild:A,retainingEmulator:w,running:S}){let k=g==="emulator",[v,E]=N(()=>({id:yk(s),reload:0})),[M,K]=N(!1),[B,C]=N(null),[O,P]=N(!1),_=!!(v.id&&v.id!==kt),R=e&&_,T=Ke({queryKey:[
H,"gameBuildStatus",c,v.id,h],queryFn:o(Ce=>y(Ce,$e=>Rc($e,v.id)),"queryFn"),enabled:R,refetchInterval:R&&k&&b?5e3:!1,refetchOnWindowFocus:k&&b,retry:!1}),F=T.data?.game,{games:z,shelf:j,demo:V,gameList:q,
catalogPick:W,seedPlay:Y}=kk({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||m,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:v.id});Ak({emulator:w?v.id:null,inline:A?
t:null,refetchBuild:T.refetch,refetchShelf:z.refetch,isCurrentGateway:p});let $=j.isError?Je(j.error,"list your games"):null,ae=q.find(Ce=>Ce.id===v.id),ce=T.data?.code==="NO_GAME"&&!T.isFetching&&!T.
isError,ne=_&&(S||w)&&ce,fe=ne||v.id===kt||!v.id?V:F?{...W??ae,...F}:W??ae??null,Z=wk({frameRef:b?i:null,target:x,profile:c,selection:v,game:fe}),Q=Z?null:T.isError?Je(T.error,"read the game build"):$;
I(()=>{ne&&(E(Ce=>({id:null,reload:Ce.reload})),ke(s,yd,null))},[ne,v.id]),I(()=>{k&&Z&&K(!0)},[k,Z?.id]),I(()=>{k&&S&&u===null&&Kt("page")},[k,S,u]),I(()=>()=>Zt("page"),[]);let{player:ie,opened:ue}=Is(
{id:Z?.id??null,reload:v.reload,game:F,queryFn:ja(Z?.id,()=>!!fe&&n()),enabled:(S||w)&&M&&!!Z&&b,canRequest:e&&!!fe,target:x}),xe=L(null),Oe=Ts(T.isError?null:F,ie.data),J=!!(b&&Oe&&B!==Oe),oe=S&&!l&&
(M||k),X=(oe||w)&&b&&Z&&ie.data?.url&&!ie.isError&&!ie.data.error?`${ue}:${ie.data.url}`:null,re=!!(oe||X)&&b&&k,le=Rn({ctx:s,frameKey:X,frameRef:i,onAnnotate:o(Ce=>Ql(s,Z,Ce,r),"onAnnotate"),visible:re&&
!m}),ge=o(()=>Vl(s,Z,le.snap,r),"ask"),qe=T.isError?null:F,Me=Tr(qe,e&&k&&b),ze=e&&k&&b&&qe?.id===Z?.id&&Me&&!Me.thumb?qe?.id:null,se=re&&le.frame.ready&&!le.frame.paused,be=Ek({ctx:s,frameKey:X,frameRef:i,
gameId:ze,playing:se,snap:le.snap,canUseBackend:r});return{ask:ge,bridge:le,capturesOpen:O,currentBuild:Oe,frameKey:X,game:Z,gameError:Q,gameList:q,games:z,libraryError:$,onEmulator:k,onFrameLoad:be,play:o(
Ce=>{rs("page",()=>{Y(Ce),E($e=>({id:Ce,reload:$e.reload+1})),ke(s,yd,Ce)}),d("emulator")},"play"),player:ie,playerVisible:re,rebuilt:J,selected:fe,setCapturesOpen:P,setDismissed:C,setEmu:E,shelf:j,showPlayerStage:oe,
stageRef:xe}}o(Ck,"useStudioEmulator");var R2=["failed","running","done"];function Kk({reset:e}){return R2.includes(e.phase)&&[a("style",{children:ld},"style"),a(pd,{reset:e},"dialog")]}o(Kk,"ResetRun");function Nk({ctx:e,flow:t}){let n=de(_t),r=n==="setup",s=L(null);I(()=>{n===null&&Kt("setup")},[n]),I(()=>()=>Zt("setup"),[]);let i=Ke({queryKey:[H,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(sn,{id:kt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Rn({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(On,{game:fo,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Gn,{ctx:e,game:fo,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a($r,{onBring:o(()=>Kt("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(Nk,"SetupDemo");function Bk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=L(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=L(null),h=L({fetching:!1,at:0,answerAt:0});I(()=>{let m=h.current;e.isFetching&&!m.fetching?m.at=Date.now():!e.isFetching&&m.fetching&&(m.answerAt=
m.at),m.fetching=!!e.isFetching},[e.isFetching]),I(()=>{let m=c.current;c.current=l,r&&m&&!l&&e.refetch?.()},[l,r]),I(()=>{if(!p||u.current===p)return;let m=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=m:!!(e.data||e.isError)&&b>=m;u.current=p,(!m||!x)&&e.refetch?.()},[p,e.isFetching]),I(()=>{let m=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!m,pollDoctor:!!m&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(Bk,"useInstallVerification");var Rk=o(e=>[Bn[1],bo[1]].includes(e.queryKey[1]),"backendQuery");async function Mk(e,t,n){if(!n())return;let r=_e(),s=Bm({rescan:!0}),i=o(()=>bt()===s,"current");if(await e.invalidateQueries({queryKey:[
H],predicate:Rk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&Nn(r,c.route,
d)&&Md(r,c),"routeCurrent");e.prefetchQuery(Pd(l.data)),ix(e,c,p)}e.invalidateQueries({queryKey:[H],predicate:o(c=>!Rk(c)&&c.queryKey[1]!=="player","predicate")})}}o(Mk,"refreshStudio");var M2=[["new","New"],["fixed","Fixed"]];function P2({release:e,dated:t}){let n=M2.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(P2,
"Release");function Sa({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(P2,{dated:t.length>1,release:n},n.version))}):null}o(
Sa,"ReleaseNotes");function qn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return f("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),f("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:[n,a(G,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(G,{name:"close",size:16})}):null]})}o(qn,"UpdateHead");var $n=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),vr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Ea({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(G,{name:"clock",size:13}),e]}):null}o(Ea,"WaitLine");function wd({
update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(wd,"UpdateButton");function Pk({update:e}){let t=L(null),{card:n,later:r}=e,s=L(r);return s.current=r,I(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(qn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(Sa,{releases:e.notes},"n"),a(Ea,{text:e.blocked},"w"),a($n,{children:[a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(vr,{},"fill"),a(wd,{update:e},"go")]},"f")]})}):
null}o(Pk,"UpdateCard");function _2({step:e,waiting:t}){let n=t?.length?ac.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):ac;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>f("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(G,{name:"check",size:13}):s===e?a(G,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(_2,"Steps");function T2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(T2,"Findings");var vd=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function I2(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(qn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/ac.length*100}%`}})},"bar"),a(_2,{step:e.step,waiting:e.waiting},"s"),a($n,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(qn,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[vd(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(T2,{review:e.review},"f"):null]},"b"),a($n,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(vr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(qn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:vd(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
$n,{children:[r,a(vr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(qn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:vd(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Ea,{text:e.blocked},"w"),a($n,{children:[r,a(vr,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(qn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:vd(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a($n,{children:[a(vr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(qn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(Sa,{releases:e.
installedNotes},"n"),a($n,{children:[f("span",{className:"cs-upd-ok",children:[a(G,{name:"check",size:13}),"Ready to use"]},"ok"),a(vr,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(qn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(Sa,{releases:e.notes},"n"),e.notes.length?null:f(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(G,{name:"link-external",size:12})]},"new"),a(Ea,{text:e.blocked},"w"),a($n,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(vr,{},"fill"),a(wd,{update:e},"go")]},"f")]}}o(I2,"content");var D2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function _k({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=L(null),c=t&&!(n==="idle"&&!e.ready);return I(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(D2)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let m=p();if(!m.length){h.preventDefault();return}let g=m.indexOf(document.activeElement),b=h.shiftKey?
g<=0?m.length-1:g-1:g===-1||g===m.length-1?0:g+1;h.preventDefault(),m[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),I(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:I2(e,s?i:null)})}):null}o(_k,"UpdateDialog");function Tk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=L(null),[m,g]=N(0);return I(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,ln(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[H,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[H]:null}catch{h.current=null}finally{l.current=!1,ln(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),m}o(Tk,"useMaintenance");function Ik(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(Ik,"parts");function Dk(e,t){let[n,r]=[Ik(e),Ik(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(Dk,"isNewer");function Nf(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Dk(r.version,t)&&(!n||!Dk(r.version,n)))}o(Nf,"releasesBetween");var kd=30*6e4,O2=15*6e4,G2=5e3,L2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Ok="updateLater";function Bf(e){let t=We(e,xn);return t&&typeof t=="\
object"?t:null}o(Bf,"pendingUpdate");function F2(e){let t=We(e,Xr);return t&&ke(e,Xr,null),t&&Date.now()-Number(t.at??0)<O2?t:null}o(F2,"takeMarker");function z2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(z2,"queuedSentence");var Rf={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function Gk({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Ue(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=Ke({queryKey:[H,"plugin-update",p],queryFn:o(async()=>{let Q=await hu(
d);return Q?{target:Q,row:Fy(await nn(Q,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:kd,staleTime:kd/2,refetchOnWindowFocus:!1,retry:!1}),m=Ke(
{queryKey:[H,"releases"],queryFn:o(async()=>(await Ut(Sm,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:kd,staleTime:kd/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=N(()=>{let Q=F2(e);if(Q)return{
phase:Q.restart?"restart":"done",step:0,announce:!!Q.restart,restartFor:"hermes",from:Q.from??null};let ie=Bf(e);return ie?{phase:"partial",step:0,error:ie.error??null}:{phase:"idle",step:0}}),[x,y]=N(
()=>g.phase==="done"),[A,w]=N(()=>We(e,Ok)),S=!!t.data?.restart_needed,k=L(!1),v=L({tried:!1,after:-1}),E=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);I(()=>{g.announce&&D.notify({kind:"\
warning",message:`hermretro was updated. ${Rf.hermes} to finish loading it.`})},[]);let M=h.data?.row??null,K=h.data?.target??null,B=m.data?.ok?m.data.releases:[],C=Nf(B,u),O=C[0]?.version??null,P=!!K&&
(M?.update_available===!0||C.length>0&&!!M&&!M.pinned_sha),_=M?.update_target??null,R=!!(A&&(O&&A.version===O||_&&A.target===_||!O&&!_&&A.version===null)),T=n&&S&&!!d&&!d.linked,F=P&&g.phase==="idle"&&
(!R||x||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||T,z=Ke({queryKey:[H,"update-busy"],queryFn:o(async()=>yn(await lc(E)),"queryFn"),enabled:n&&F,refetchInterval:G2,retry:!1}),j=g.raced&&
(z.dataUpdatedAt??0)>g.racedAt,V=!j&&g.raced||(Array.isArray(z.data)?z.data:[]);I(()=>{j&&b(Q=>({...Q,raced:void 0,racedAt:void 0}))},[j]);let q=o(Q=>r?L2(Q):s||(V.length?Us(V,Q):null),"blockedFor"),W=q(
"update"),Y=Tk({maintain:l,running:n,ready:P,revision:_??O,blocked:W,busy:k,phase:g.phase,enabled:!S&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(z.data),sampledAt:z.dataUpdatedAt,confirmInstallIdle:i,
queryClient:c}),$=o(()=>{let Q={version:O,target:_};w(Q),ke(e,Ok,Q)},"later"),ae=o(async(Q={})=>{if(k.current||!K)return;if(y(!0),W){s||b(Oe=>({...Oe,queued:Q}));return}k.current=!0,ln(!0),b({phase:"u\
pdating",step:0});let ie=!!Bf(e),ue;try{let Oe=null;try{Oe=await lc(E)}catch(J){ue={kind:"failed",error:`Could not reach the hermretro profile (${String(J?.message??J)})`}}ue??=await dc({install:K,studio:Oe,
options:Q,resume:ie,busy:o(()=>yn(Oe),"busy"),confirmInstallIdle:i,onStep:o(J=>b(oe=>({...oe,step:J})),"onStep"),onWaiting:o(J=>b(oe=>({...oe,waiting:J})),"onWaiting"),installed:o(()=>ke(e,xn,{at:Date.
now(),error:null}),"installed"),refused:o(()=>ke(e,xn,null),"refused"),remember:o(J=>{ke(e,xn,null),ke(e,Xr,{...J,from:u})},"remember")})}finally{k.current=!1,ln(!1)}c.invalidateQueries({queryKey:[H]}),
ue.kind==="partial"||Bf(e)&&["failed","blocked"].includes(ue.kind)?(ke(e,xn,{at:Date.now(),error:ue.error??null}),b({phase:"partial",step:0,error:ue.error??null})):ue.kind==="updated"?b({phase:ue.restart||
!ue.pageRefreshed?"restart":"done",step:2,restartFor:ue.restart?"hermes":"app",from:u}):ue.kind==="current"?(b({phase:"idle",step:0}),y(!1),$(),D.notify({kind:"success",message:"hermretro is already u\
p to date."})):ue.kind==="busy"?b(Oe=>({phase:ie?"partial":"idle",step:0,error:ie?Oe.error??null:null,queued:ie?!1:Q,raced:ue.chats,racedAt:z.dataUpdatedAt??0})):ue.kind==="review"?b({phase:"review",step:0,
review:ue}):b({phase:"failed",step:0,error:ue.error})},"start"),ce=o(async()=>{if(k.current)return;k.current=!0,ln(!0),b({phase:"updating",step:1});let Q;try{let ie=null;try{let xe=_e();ie=await lc(E)??
{...xe.discovery.selection,owner:xe}}catch(xe){Q={kind:"failed",error:`Could not reach the hermretro profile (${String(xe?.message??xe)})`}}let ue=await hu(d);!Q&&!ue&&p&&p!==Pe&&(Q={kind:"failed",error:`\
Could not reach the ${p} profile, where hermretro is installed`}),Q??=await pc({install:ue,studio:ie,busy:o(()=>yn(ie),"busy"),confirmInstallIdle:i,loadedNow:o(()=>ke(e,Xr,{result:"updated",restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{k.current=!1,ln(!1)}(Q.kind!=="reloaded"||!Q.pageRefreshed)&&ke(e,Xr,null),Q.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):
Q.kind==="failed"?b({phase:"partial",step:0,error:Q.error,reloadOnly:!0}):b({phase:Q.kind==="reloaded"&&Q.pageRefreshed?"done":"restart",step:2,restartFor:Q.kind==="restart"?"hermes":"app",from:u}),c.
invalidateQueries({queryKey:[H]})},"reload"),ne=T&&["idle","failed"].includes(g.phase)&&Array.isArray(z.data)&&(z.dataUpdatedAt??0)>v.current.after&&!q("reload");I(()=>{S||(v.current={tried:!1,after:-1})},
[S]),I(()=>{ne&&!v.current.tried&&!k.current&&(v.current={...v.current,tried:!0},ce())},[ne,Y]),I(()=>{g.queued&&g.phase==="idle"&&!W&&!k.current&&ae(g.queued)},[g.queued,g.phase,W]);let fe=g.phase,Z=o(
()=>b(Q=>Q.phase==="done"?{phase:"idle",step:0}:Q),"finished");return{visible:fe!=="idle"||P,ready:P,card:P&&fe==="idle"&&!g.queued&&!x&&!R,checked:!!M,linked:!!d?.linked,phase:fe,step:g.step,blocked:g.
queued&&W&&!s?z2(V,r):W,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:O,notes:C,installedNotes:g.from?Nf(B,g.from,u):B.filter(Q=>Q.version===
u),restartAdvice:Rf[g.restartFor]??Rf.hermes,open:x,setOpen:o(Q=>{y(Q),Q||Z()},"setOpen"),start:o(()=>{ae()},"start"),finish:o(()=>{g.reloadOnly?ce():ae()},"finish"),agree:o(()=>{ae(g.review?.retry??{})},
"agree"),cancel:o(()=>{b({phase:"idle",step:0}),y(!1)},"cancel"),later:$,whatsNew:o(()=>{e.os?.openExternal?.(Ps.releases)},"whatsNew"),openPlugins:o(()=>D.navigate(es),"openPlugins")}}o(Gk,"usePlugin\
Update");function Mf(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Jm():null}}o(Mf,"pageVisit");function Lk({ctx:e}){let[t,n]=N({fast:!0,pollDoctor:!1}),
r=Au(e),s=zm({...t,enabled:r.state==="ready"||!!r.buildReady,checkTools:!r.buildReady});return a(Wi.Provider,{value:s.backend==="ok",children:a(za.Provider,{value:s.canOpenPlayer,children:a(j2,{ctx:e,
backendState:s,setPolling:n,flow:r})})})}o(Lk,"StudioPage");function j2({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Ue(),[i,l]=Ji(e),[c,d]=N(()=>{let Ne=We(e,"page","build");return Mf(hf(Ne)?Ne:
"build",0)}),p=c.page,{backend:u,canOpenPlayer:h,doctor:m,gateway:g,isCurrentGateway:b,status:x,statusKey:y}=t,A=x.isFetching||m.isFetching,w=u==="ok",S=Xi({backend:u,doctor:m,memory:i,status:x}),k=bt(),
v=w?x.data.via_profile??null:null,E=w?!v&&!!x.data.profile?.is_studio:null;me(()=>{E!==null&&Mm(k,E)},[k,E]);let M=L(null);(M.current===null||x.data&&!x.isFetching)&&(M.current=M1(x.data));let K=I1(M.
current),B=K.find(Ne=>Ne.id===p)??K[0],C=B.id,O=pe(()=>C===p?c:Mf(C,c.visit+1),[C,p,c]);me(()=>{w&&O!==c&&d(Ne=>Ne===c?O:Ne)},[w,O,c]);let{buildSelection:P,buildPending:_,buildPlayer:R,visit:T}=O,F=Re(
Ne=>{d(nt=>nt.page==="build"&&nt.visit===T?Ne(nt):nt)},[T]),z=Re(Ne=>{F(nt=>nt.buildSelection===Ne?nt:{...nt,buildSelection:Ne})},[F]),j=o(Ne=>{F(nt=>({...nt,buildPending:Ne(nt.buildPending)}))},"chan\
geBuildPending"),V=!!x.data?.hardware_enabled,q=w&&(!!m.data||m.isError),[W,Y]=N(null),$=L(null),ae=!!W&&W.session===r.data?.session&&W.installation===r.data.installation&&W.owner===r.binding?.owner&&
W.revision===r.binding.revision,ce=ta(r.data)&&(!r.buildReady||ae)||ae&&r.data.state==="ready"&&r.data.studio_route||r.arrived&&u==="checking";I(()=>{W&&(!ae||!ce)&&Y(null)},[W,ae,ce]);let ne=ce||r.state!==
"ready"&&!r.buildReady&&!r.reconciling,fe=ae?"emulator":"build",Z=S.find(Ne=>Ne.id==="toolchain"),Q=w&&Z?.state==="todo",ie=r.state==="ready"&&w,ue=cu({ctx:e,enabled:ie,polling:ie&&Q}),xe=Gk({ctx:e,installing:ue.
starting||ue.busy,installError:ue.updateBlock,confirmInstallIdle:ue.confirmIdle,maintain:r.request,running:ie,status:x}),Oe=fn(w?yt:null);Bk({doctor:m,install:ue,setPolling:n,studioActive:ie,toolchainStep:Z});
let J=o((Ne,nt=null)=>{if(!K.some(on=>on.id===Ne))return;let Ae=o(()=>{d(on=>Ne===on.page&&nt===null?on:Mf(Ne,on.visit+1,nt)),ke(e,"page",Ne)},"visitPage");R&&(Ne!==p||nt!==null)?R.leave(Ae):Ae()},"go"),
oe=L(J);oe.current=J,I(()=>jm((Ne,nt)=>oe.current(Ne,nt)),[]);let X=L(null);me(()=>{if(!r.arrived)return;let Ne="buildHandoff:"+r.data.installation,nt=r.data.session;X.current===Ne+nt||We(e,Ne)===nt||
(X.current=Ne+nt,ke(e,"buildSelected","new"),ke(e,Ne,nt),oe.current("build","new"))},[e,r.arrived,r.data?.installation,r.data?.session]);let re=o(()=>Mk(s,x,b),"refresh"),le=o(()=>{l({hardwareWanted:!0}),
D.navigate(Zo)},"setUpDevice"),ge=vk({backend:u,canOpenPlayer:h,status:x,page:C,buildPlayer:R}),{pageLive:qe,frameRef:Me,readMetadata:ze,retainingBuild:se,actionsReady:be,canUseBackend:Ie,canHandoff:Ce,
canMovePlayer:$e}=ge,[he,Be]=N(!1),Fe=String(de(Ga).id),An=!ne&&he,$t=ud(e),Qe=du({canUseBackend:Ie,ready:be,scope:ge.metadataScope,onSignedIn:re}),mt=Su(e,Eu,Ua(x.data?.doctorTarget?.route??null,h)),
Ee=Ck({...ge,canOpenPlayer:h,ctx:e,gated:ne,go:J,isCurrentGateway:b,optionsOpen:he,page:C,running:w}),st=se||!w&&Ee.playerVisible,Bt={ambientStudio:!!E,draftFocus:$,preparing:ce?r.data:null,ctx:e,page:C,
go:J,refresh:re,refreshing:A,backend:u,doctor:m,gateway:g,status:x,viaProfile:v,install:ue,pluginUpdate:xe,hardwareOn:V,setUpDevice:le,buildSelection:P,buildPending:_,buildPlayer:R,retainingBuild:se,changeBuildPending:j,
selectBuild:z,games:Ee.shelf,gameList:Ee.gameList,libraryError:Ee.libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[H,"games"]})},"gamesChanged"),play:Ee.play,player:{game:Ee.game,gameError:Ee.
gameError,query:Ee.player,focused:Ee.bridge.focused,rebuilt:Ee.rebuilt,capturesOpen:Ee.capturesOpen,ask:Ee.ask,fullScreen:o(()=>{Ee.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScree\
n"),later:o(()=>Ee.setDismissed(Ee.currentBuild),"later"),reload:o(()=>Ee.setEmu(Ne=>({id:Ee.game.id,reload:Ne.reload+1})),"reload"),refresh:o(()=>{re(),Ee.setEmu(Ne=>({id:Ne.id,reload:Ne.reload+1}))},
"refresh"),toggleCaptures:o(()=>Ee.setCapturesOpen(Ne=>!Ne),"toggleCaptures")}},Sn=!ne&&(w||st),Ca=pe(()=>({key:ge.playerTarget,actionsReady:be,canUseBackend:Ie}),[ge.playerTarget,be,Ie]),ti=w?null:a(
tk,{backend:u,gateway:g,onRefresh:re,refreshing:A,status:x},"off"),ni=Sn?a(Hr.Provider,{value:Ca,children:a(Kf,{page:B,shell:Bt},C)},"page"):ce?ae?a(Nk,{flow:r,ctx:e},r.data.session):a(Kf,{page:hf("bu\
ild"),shell:Bt},"draft"):ne?a(vu,{flow:r,ctx:e},"first-run"):ti,po=ce?ae?"flush":"build":ne?"cs-fr-pad":Sn?B.pad??null:null,kr=ie&&q&&!ne?S.find(Ne=>!Ne.hardware&&!Ne.complete):null,En=Sn&&B.OverPlayer?
a(B.OverPlayer,{shell:Bt},"over"):null,uo=Ee.showPlayerStage||Ee.frameKey?qe?a(Gn,{ctx:e,frameKey:Ee.frameKey,frameRef:Me,game:Ee.game,gameError:Ee.gameError,onLoad:Ee.onFrameLoad,player:Ee.player,ready:Ee.
bridge.frame.ready,stageRef:Ee.stageRef,visible:Ee.playerVisible,over:En},"player"):Ee.onEmulator?a($r,{onBring:o(()=>Kt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(
Df,{className:An?"h-full cs-opt-lock":"h-full",style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":ce?fe:C,inert:r.reconciling||void 0,style:{visibility:r.reconciling?
"hidden":void 0,"--cs-hermes":`url("${$1.hermes}")`,"--cs-cart":Oe?`url("${Oe.cart}")`:void 0},children:[a(Wc,{},"style"),!ne&&a(Pk,{update:xe},"update-card"),!ne&&a(_k,{update:xe},"update-dialog"),a(
Kk,{reset:$t},"reset-run"),ce?a(Ef,{pages:K.filter(Ne=>["build","games","emulator"].includes(Ne.id)),nav:{page:fe},progress:a(mu,{flow:r,onBuild:ae?()=>Y(null):null},r.data.operation),onGo:o(Ne=>Y(Ne===
"emulator"?{session:r.data.session,installation:r.data.installation,owner:r.binding.owner,revision:r.binding.revision}:null),"onGo")},"early-nav"):ne?null:a(Ef,{nav:{page:C,playing:!!(uo&&Ee.game&&Ee.
player.data?.url)},onGo:o(Ne=>{Be(!1),J(Ne)},"onGo"),onRefresh:re,progress:r.buildReady?a(mu,{flow:r},r.data.operation):null,options:{toggle:o(()=>Be(Ne=>!Ne),"toggle"),menu:he?a(xk,{ctx:e,onClose:o(()=>Be(
!1),"onClose"),studio:{games:Ee.gameList,read:ze,ready:be,scope:ge.metadataScope,status:x.data,statusKey:y,steps:S,updateSetup:l,deviceSoftware:mt,reset:$t}},Fe):null},pages:K,update:xe,viaProfile:v},
"nav"),f("div",{className:po?`cs-pad ${po}`:"cs-pad",inert:An||void 0,children:[a(J1,{ctx:e},"background"),kr?a(pu,{step:kr,profile:x.data?.profile,signIn:Qe},"repair"):null,ni,ne?null:uo,!ne&&po&&Ce&&
Ee.selected&&B.BelowPlayer?a(B.BelowPlayer,{shell:Bt,canMovePlayer:$e},"side"):null,!ne&&st?ti:null,po?null:a(Ob,{ctx:e},"foot")]},"pad")]})})}o(j2,"StudioContents");var Uae={id:H,name:"hermretro",register(e){Fm(e),D1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(W1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Tf,data:{
path:Xo},render:o(()=>a(Lk,{ctx:e}),"render")},{id:"nav",area:Gf,order:60,data:{codicon:"game",label:"HermRetro",path:Xo}},{id:"open",area:_f,data:{id:`${H}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>D.navigate(Xo),"run")}}])}};export{Uae as default};
