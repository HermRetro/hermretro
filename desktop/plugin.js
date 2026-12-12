/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 64a7e8d97fb4810cd6a5dba37c426646db1101cd066f519daf47b2039d3aa340
 * body: sha256 3ebf86753c7b53994828cdc8f0c0ae95a35250598c35d928f9677229add51b3a
 */
var yk=Object.defineProperty;var o=(e,t)=>yk(e,"name",{value:t,configurable:!0});import{atom as xe,Button as j,Codicon as D,CopyButton as Qo,Dialog as lt,DialogContent as ct,DialogFooter as zt,DialogHeader as st,DialogTitle as it,host as O,Input as Ca,ListRow as um,MessageTextContent as ri,
PALETTE_AREA as mm,randomUuid as Hn,ROUTES_AREA as fm,SandboxedFrame as hm,ScrollArea as gm,SegmentedControl as bm,SIDEBAR_NAV_AREA as xm,Tip as St,ToolsetConfigPanel as ym,useQuery as ye,useQueryClient as ze,
useTheme as wm,useValue as ae}from"@hermes/plugin-sdk";import{createContext as Bt,createElement as y2,memo as Sr,useCallback as Re,useContext as We,useEffect as _,useId as Ka,useLayoutEffect as me,useMemo as ce,
useRef as G,useState as N,useSyncExternalStore as vm}from"react";import{Fragment as Ye,jsx as a,jsxs as m}from"react/jsx-runtime";function wk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(wk,"createEv\
ents");var oi=wk(),Vo=o((e,t)=>oi.on(e,t),"on"),Yn=o((e,t)=>oi.emit(e,t),"emit");function Cn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(Cn,"createRegistration");var q="hermretro",Jo="/hermretro",xt="demo",uo={id:xt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Be="hermretro",km=`hermes plugins enable ${q}`,Xo=`/settings?tab=plugins&agent=${q}&profi\
le=${Be}`,Zo=`/capabilities?tab=plugins&plugin=${q}`,ke="HermRetro";function Er(e="accounts",t=Be,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(Er,"providerSettings");var he=Object.freeze({asset:`plugin.${q}.asset`,asset_info:`plugin.${q}.asset_info`,asset_restore:`plugin.${q}.asset_restore`,assets:`plugin.${q}.assets`,benchmark:`plugin.${q}.benchmark`,benchmark_batch_delete:`\
plugin.${q}.benchmark_batch_delete`,benchmark_compare:`plugin.${q}.benchmark_compare`,benchmark_cover:`plugin.${q}.benchmark_cover`,benchmark_export:`plugin.${q}.benchmark_export`,benchmark_keep:`plug\
in.${q}.benchmark_keep`,benchmark_lineup_delete:`plugin.${q}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${q}.benchmark_lineup_save`,benchmark_play:`plugin.${q}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${q}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${q}.benchmark_prompt_save`,benchmark_rate:`plugin.${q}.benchmark_rate`,benchmark_run:`plugin.${q}.benchmark_run`,benchmark_run_start:`\
plugin.${q}.benchmark_run_start`,benchmark_run_stop:`plugin.${q}.benchmark_run_stop`,benchmark_runs:`plugin.${q}.benchmark_runs`,benchmark_setup_save:`plugin.${q}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${q}.benchmark_timeline`,benchmark_transcript:`plugin.${q}.benchmark_transcript`,build:`plugin.${q}.build`,build_restore:`plugin.${q}.build_restore`,builds:`plugin.${q}.builds`,capture_image:`p\
lugin.${q}.capture_image`,captures:`plugin.${q}.captures`,device_install:`plugin.${q}.device_install`,doctor:`plugin.${q}.doctor`,first_run:`plugin.${q}.first_run`,game_build_status:`plugin.${q}.game_\
build_status`,game_check_updates:`plugin.${q}.game_check_updates`,game_contributions:`plugin.${q}.game_contributions`,game_delete:`plugin.${q}.game_delete`,game_go_back:`plugin.${q}.game_go_back`,game_image:`\
plugin.${q}.game_image`,game_inspect:`plugin.${q}.game_inspect`,game_install:`plugin.${q}.game_install`,game_jobs:`plugin.${q}.game_jobs`,game_share:`plugin.${q}.game_share`,game_share_setup:`plugin.${q}\
.game_share_setup`,game_thumb:`plugin.${q}.game_thumb`,game_update:`plugin.${q}.game_update`,game_updates:`plugin.${q}.game_updates`,games:`plugin.${q}.games`,install:`plugin.${q}.install`,page_art:`p\
lugin.${q}.page_art`,player:`plugin.${q}.player`,plugin_setting:`plugin.${q}.plugin_setting`,presentations:`plugin.${q}.presentations`,releases:`plugin.${q}.releases`,remove_tools:`plugin.${q}.remove_\
tools`,reset:`plugin.${q}.reset`,reset_plan:`plugin.${q}.reset_plan`,skins_folder:`plugin.${q}.skins_folder`,status:`plugin.${q}.status`,studio_profile:`plugin.${q}.studio_profile`}),Am=he.asset,Sm=he.
asset_info,Em=he.asset_restore,Cm=he.assets,Km=he.benchmark,Nm=he.benchmark_batch_delete,Bm=he.benchmark_compare,Rm=he.benchmark_cover,Mm=he.benchmark_export,Pm=he.benchmark_keep,Tm=he.benchmark_lineup_delete,
_m=he.benchmark_lineup_save,Im=he.benchmark_play,Dm=he.benchmark_prompt_delete,Om=he.benchmark_prompt_save,Gm=he.benchmark_rate,Lm=he.benchmark_run,Na=he.benchmark_run_start,Fm=he.benchmark_run_stop,zm=he.
benchmark_runs,jm=he.benchmark_setup_save,Um=he.benchmark_timeline,cd=he.benchmark_transcript,Wm=he.build,qm=he.build_restore,$m=he.builds,Hm=he.capture_image,Ym=he.captures,Qm=he.device_install,si=he.
doctor,Qn=he.first_run,Vm=he.game_build_status,Jm=he.game_check_updates,mo=he.game_contributions,ii=he.game_delete,Xm=he.game_go_back,Zm=he.game_image,Vn=he.game_inspect,ai=he.game_install,ef=he.game_jobs,
li=he.game_share,cn=he.game_share_setup,tf=he.game_thumb,dd=he.game_update,C2=he.game_updates,nf=he.games,Jn=he.install,rf=he.page_art,dn=he.player,of=he.plugin_setting,Ba=he.presentations,sf=he.releases,
ci=he.remove_tools,af=he.reset,pd=he.reset_plan,lf=he.skins_folder,Rt=he.status,Ra=he.studio_profile;var vk=Cn(),fo,kk=0,Ma,yt=xe(0),ho=xe(0),es=new Map,Xn=new Map;function cf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(cf,"newDiscovery");function ts(){try{
return O.state.profile?.get?.()??null}catch{return null}}o(ts,"activeProfile");var jt=o(()=>O.activeConnectionId?.()??O.state.connectionId?.get()??null,"ambientConnection");function Ie(){let e=jt(),t=ts();
if(fo?.connectionId!==e||fo?.profile!==t){let n=fo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?es.set(n.key,s):es.delete(n.key)}fo=
{connectionId:e,profile:t,key:r,id:++kk,stamp:Symbol(),discovery:cf(es.get(r))},n&&Ma?.(n)}return fo}o(Ie,"routingVisit");var ns={get:Ie,listen(e){let t=O.state.connectionId?.listen?.(e),n=O.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function df(e,t){Ma=t;let n=vk(e,()=>{let r=fo;fo=void 0,Ma=void 0,es.clear();for(let{pending:s}of Xn.values())for(let i of s)i();Xn.clear(),r&&t(r)});n.add(O.state.
connectionId?.listen?.(Ie)),n.add(O.state.profile?.listen?.(Ie))}o(df,"watchRouting");var gt=o(()=>Ie().discovery,"currentRouting");function pf({owner:e=Ie(),rescan:t=!1}={}){if(e!==Ie())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=cf(null,t?0:r,n),Ma?.(e),e.discovery}o(pf,"forgetRoute");var ud=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Pa=o((e,t)=>ud(t?.connectionId??
e.connectionId,et(t)??e.profile),"targetRouteKey"),Ta=o((e,t)=>(Xn.get(e)?.deletedAt??0)>t,"deletedAfter"),Nn=o((e,t,n=0)=>!Ta(Pa(e,t),n),"routeStillPresent");async function md(e,t,n={},r,s=yt.get()){
let i=Pa(e,t),l=o(()=>!Ta(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=Xn.get(i)??{deletedAt:0,pending:new Set};Xn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let h={...n,sync:!1},f=t?O.requestProfile(t,Rt,h,r):O.request(Rt,h,r);u=await Promise.race([f,d])}catch(h){if(l())throw h}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&Xn.
get(i)===c&&Xn.delete(i)}return{data:u,stillPresent:l,revision:s}}o(md,"readRouteStatus");function uf(e,t){let n=Ie(),r=ud(t?.connectionId??e.connectionId,et(t)??Be),s=Xn.get(r)??{deletedAt:0,pending:new Set};
s.deletedAt=yt.get()+1,Xn.set(r,s);let i=o((c,d)=>c?.route&&ud(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of es)i(d)&&es.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.
selection=null),l.scannedAt=0;for(let c of s.pending)c();yt.set(s.deletedAt)}o(uf,"forgetDeletedStudio");var Kn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermr\
etro profile is not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function mf(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,ho.set(ho.get()+1))}o(mf,"setAmbientS\
tudio");function dt(){let{selection:e,ambientStudio:t}=gt();return e?.profile===Be?e:t||ts()===Be?{route:null,profile:null}:null}o(dt,"studioTarget");var Zn=o(()=>dt()?.route?.connectionId??jt(),"stud\
ioConnection"),ff=3e4;function et(e){return typeof e=="string"?e:e?.targetProfile??e?.profile??null}o(et,"routeProfile");async function Ak(e,t){if(typeof O.profileRoutes!="function"||typeof O.requestProfile!=
"function")return[];let n=await O.profileRoutes().catch(()=>[])??[];if(!t())return[];let r=o(s=>+(et(s)===Be)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(
i)-r(s))}o(Ak,"profileRoutes");async function*hf(e,t,n){let r=yt.get(),s=new Set;for(;t();){let i=yt.get(),l=await Ak(e,t),c=n?l.filter(d=>et(d)===Be):l.filter(d=>(d?.profile??et(d))!==e.profile||e.connectionId&&
d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())return;let p=Pa(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:h}=await md(e,d,{},void 0,r),f=n?u?.ok&&u.profile?.is_studio:
u&&typeof u=="object"&&"ok"in u;h()&&f&&(yield{data:u,route:d,profile:et(d),stillPresent:h,revision:r})}catch{}if(n&&!Ta(p,r))return}}if(!c.some(d=>Ta(Pa(e,d),i)))return}}o(hf,"probeRoutes");async function fd(e){
let{value:t}=await e.next();if(!t)return null;let n;return{...t,resume:o(()=>n??=fd(e),"resume")}}o(fd,"nextCandidate");function gf(e,t){return fd(hf(e,t,!1))}o(gf,"findRoute");function bf(e,t){return fd(
hf(e,t,!0))}o(bf,"readStudioRoute");var Da=Bt(()=>!0);function be(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(be,"describeRequestError");var xf=xe(
null);function wf(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:ts(),connectionId:jt()}}o(wf,"backendTarget");async function hd(e,t,n,r,s=null,i=null){let l=wf(
s,i);return t===Rt?{...await md(e,s,n,r),profile:i,target:l}:{data:s?await O.requestProfile(s,t,n,r):await O.request(t,n,r),profile:i,target:l}}o(hd,"requestBackend");function Ut(e,t={},n){let r=Ie(),
s=r.discovery;return vf(r,s,()=>gt()===s,e,t,n)}o(Ut,"callBackend");function yf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(yf,"keepFallbackProbe");async function Sk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<ff)return;t.scannedAt=Date.now(),yf(t,gf(e,()=>gt()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
yf(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(Sk,"discoverFallback");async function vf(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Be)try{return await hd(e,r,s,i,l.route,l.profile)}catch(d){if(!be(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await hd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Rt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!be(d).notLoaded||!n()||!t.selection?.route&&(await Sk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await hd(e,r,s,i,p.route,p.profile)}catch(u){throw be(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(vf,"callDiscoveredBackend");async function Ek(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await vf(e,t,n,Rt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Be){
let p=t.adoption??={first:bf(e,()=>gt()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Be&&(t.scan=null,t.selection={route:u.route,profile:Be}),t.selection.route===u.route))return{data:{...u.data,via_profile:Be,doctorTarget:wf(u.
route,Be)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(Ek,"fetchStatus");var Bn=[q,"status"],
go=[q,"doctor"],Ck=Cn(),_a;function gd(e,t){return!t?.doctorTarget||Nn(e,t.doctorTarget.route,t.routeRevision)}o(gd,"statusTargetPresent");function bd(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(bd,"statusMatchesSelectio\
n");function kf(e){df(e,n=>{_a?.cancelQueries({queryKey:Bn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),Ck(e,()=>{_a=void 0}).add(yt.listen(()=>{_a?.invalidateQueries(
{queryKey:Bn,predicate:o(({queryKey:n,state:r})=>!gd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(kf,"startBackend");function Ia({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Ia,"cancelQuery");async function Kk(e,t,n){let r=Ie();if(r.profile!==t||r.connectionId!==n)return Ia(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>gt()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await Ek(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(Kk,"fetchStatusForQuery");async function di(e,t,n){
if(!t())return Ia(e),null;try{let r=await n();return t()?r:null}finally{t()||Ia(e)}}o(di,"fetchWhileCurrent");async function Nk(e,t){if(e?.route)return O.requestProfile(e.route,si,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return di(t,()=>e.profile===ts()&&e.connectionId===jt(),()=>O.request(si,{},6e4))}o(Nk,"fetchDoctor");function xd(e,t=ts()){let n=e?.doctorTarget;return{queryKey:[
...go,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>Nk(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(xd,"doctorQueryOptions");function Bk(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:Bn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(Bk,"lastStatu\
s");function Af({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0}){let s=ze();_(()=>{_a=s},[s]);let i=ae(O.state.gateway);ae(O.state.connectionId??xf),ae(O.state.profile??xf),ae(yt);let l=Ie(),{connectionId:c,
profile:d}=l,p=ae(O.state.focusedSessionId),u=i==="open",h=o(()=>l===Ie(),"isCurrentGateway"),f=[...Bn,p??null,d,c],g=ye({queryKey:f,queryFn:o(v=>Kk(v,d,c),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:
3e4,staleTime:2e3,placeholderData:o(()=>Bk(s,d,c),"placeholderData"),retry:!1}),b=g.data,x=!!b?.ok,y=b?.doctorTarget,k=o(()=>h()&&n&&u&&x&&!g.isError&&gd(l,b)&&(!y||bd(l,y)&&(b.routeVisit===l.stamp||!!y.
route)),"canOpenPlayer"),w=!!(y&&gd(l,b)&&(y.route||y.connectionId===c&&y.profile===d)),C=ye({...xd(g.data,d),enabled:n&&r&&u&&x&&!g.isError&&w,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
A="checking";return u?g.isError?A=be(g.error).notLoaded?"unavailable":"failed":g.data&&!g.data.ok?A="error":x&&(A="ok"):A="offline",{backend:A,canOpenPlayer:k,connected:u,doctor:C,gateway:i,isCurrentGateway:h,
status:g,statusKey:f}}o(Af,"useBackend");async function Et(e,t={},n){let r=gt().selection?.route;return r?O.requestProfile(r,e,t,n):O.request(e,t,n)}o(Et,"callStudio");function Oa(e,t){let n=Ie();return r=>n!==
Ie()||!t()?(Ia(r),null):Et(dn,{id:e},3e4)}o(Oa,"studioPlayerRequest");async function yd(e=Et,{catalog:t=!1}={}){let n=await e(nf,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(yd,"readGamesShelf");async function Ke(e,t={},n,r){let s=dt();if(!s)throw new Kn;return s.route?r?O.requestProfile(s.route,
e,t,n,r):O.requestProfile(s.route,e,t,n):O.request(e,t,n)}o(Ke,"callStudioOnly");function Qe(e,t){let{message:n,notLoaded:r}=be(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Qe,"studioError");function Je(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(Je,"stored");function Me(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(Me,"remember");var pi=null;function Sf(e){return pi=e,()=>{pi===e&&(pi=null)}}o(Sf,"lendGo");async function vd(e,t){try{return await O.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(vd,"insertText");
async function Rk(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await vd(t,n))return!0}return!1}o(Rk,"insertWhenMount\
ed");function Ga(e,t){return{target:{profile:e?Be:null,chatRoute:e},canUseBackend:t}}o(Ga,"studioChat");var wd=o(()=>O.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function kd(e,t,{
fresh:n=!1,target:r=dt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);O.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await vd(null,t)){wd();return}if(!s())return;
let c=O.state.focusedSessionId.get();if(c&&await vd(c,t)){wd();return}}if(!s())return;if(typeof O.newChat=="function")try{if(await(i?O.newChat(r.chatRoute??i):O.newChat()),await Rk(e,"new",t,s)){wd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);O.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(kd,"sendPromptToChat");var Mt=o(e=>!!e&&e.id!==xt&&e.source!==!0,"chatless");function Ht(e,t,n=null,r=()=>!0){if(r()){if(t.id===
xt)return n?kd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Mt(t)){if(n&&Yn("games.chatPromptRequested",{game:t,prompt:n}),pi){pi("build",t.id);return}Me(e,"page","build")&&Me(e,"buildSelected",t.id),O.
navigate(Jo)}}}o(Ht,"openGameChat");var Ef=5e3,Cf="modelCatalogs",Mk=4,Ad=new Map,Sd=null,ui=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),La=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Ed=o((e,t)=>La(e).find(n=>n?.slug===
t.slug),"rowOf");function Kf(e){Sd=e??null,Ad.clear()}o(Kf,"keepCatalogs");function Nf(){let e=Je(Sd,Cf);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Nf,"saved");var Bf=o(e=>Ad.get(e)??{providers:Nf().
find(([t])=>t===e)?.[1]},"settledOn");function Rf(e,t){let n=ui(e),r=ui(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Rf,"keepListed");function Pk(e,t){let n=Bf(e),r=La(t).map(s=>s.total_models>ui(s).length?Rf(Ed(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Ad.set(e,{providers:r}),Me(Sd,Cf,[...Nf().filter(([s])=>s!==e).slice(1-Mk),[e,r]])}o(Pk,"settle");var Tk=o((e,t)=>La(
t).length?{...t,providers:t.providers.map(n=>Rf(Ed(e,n),n))}:t,"keepModels"),_k=o((e,t)=>La(t).some(n=>ui(Ed(e,n)).some(r=>!ui(n).includes(r))),"leavesOut");function Fa(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Bf(l),since:null},u=await r(),h=p.since!==null,f=h&&c-p.
since<Ef;return h&&!f&&!_k(p.first,u)?(s?.promise===i&&Pk(l,u),{answer:u,source:l,since:null}):{answer:Tk(p.answer,u),latest:u,source:l,since:f?p.since:Date.now(),first:f?p.first:h?null:u}},"queryFn"),
refetchInterval:o(s=>s.state.status==="success"&&s.state.data.since!==null?Ef:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(Fa,"catalogRead");var Pt=xe(null),za=new Set,mi=new Map;function ja(e,t=()=>{}){let n=[...za].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(ja,"afterSaves");var Ct=o((e,t=()=>{})=>{if(Pt.get()!==e&&!mi.has(e)){let n=o(s=>()=>{mi.delete(e),s()},
"settled"),r=ja(n(()=>Pt.set(e)),n(t));r&&mi.set(e,r)}},"claimLive"),tn=o(e=>{mi.get(e)?.(),mi.delete(e),Pt.get()===e&&Pt.set(null)},"releaseLive"),rs=o((e,t)=>Pt.get()===e?ja(t):t(),"leaveLive");var os=xe({});function Mf({gameId:e,...t}){os.set({...os.get(),[e]:t})}o(Mf,"notePresented");function Pf(e=null,t=void 0){let n=xe(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Ke(
Ba,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(be(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:os.get(),since:n,
capture:s,startedChat:e}}o(Pf,"selectionState");async function Cd(e,t){let n=Pf(e,t);return await n.capture(),n}o(Cd,"playerSelection");function Tf(){let e=xe(Pf()),t=xe(null),n=null,r=o(i=>rs(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Cd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(Tf,"createBuildPlayerVisit");var _f=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var If=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var Df=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Kd={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},J="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ue="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Of=`.cs-pr{color:var(--ui-text-primary);font-size:13px;overflow-wrap:anywhere}.cs-pr.cs-b-her{max-width:650px;align-items:flex-start}.cs-pr.cs-b-her:not(:empty){margin:16px 0}.cs-pr.cs-share-body{\
padding-block:18px}
.cs-pr-card{box-sizing:border-box;width:100%;padding:16px;border:1px solid var(--ui-stroke-secondary);border-radius:12px;background:color-mix(in srgb,var(--ui-text-primary) 4%,var(--ui-bg-editor))}.cs\
-pr-card+
.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${Ue};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr-foot{displa\
y:flex;
align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5px}.cs-pr-info\
{
min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs-pr code,.cs\
-pr
time,.cs-pr-files{font:12px/1.6 ${J};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border:1px solid
color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui-accen\
t)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${Ue};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${Ue};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

margin:10px 0;white-space:pre-wrap;max-height:210px;overflow:auto}.cs-pr-news{border-left:2px solid var(--ui-accent);padding-left:12px;line-height:1.6}.cs-pr-dot{background:var(--ui-yellow);width:7px;\

height:7px;border-radius:50%}`;var Gf=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var Lf="96px",Ff=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Lf}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Lf}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${J};justify-content:center;width:100px}.cs-b-shelf-more:h\
over,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var ss=[],Nd=new Set,zf=o(()=>{for(let e of Nd)e()},"changed");function Bd(){return ss.length?ss[ss.length-1].id:null}o(Bd,"wantedBackground");function jf(e){return Nd.add(e),()=>Nd.delete(e)}o(jf,"on\
BackgroundChange");function Cr({id:e}){return me(()=>{let t={id:e};return ss.push(t),zf(),()=>{ss.splice(ss.indexOf(t),1),zf()}},[e]),null}o(Cr,"Background");function Kr(e,t=!0,n={}){let r=ae(ns),s=ae(O.state.gateway),i=ae(yt),l=ae(ho),c=dt(),d=Zn(),p=[q,"models",d,e??"profile"];e||p.push(r.id,i,l);let u=o(()=>Zn()===d&&(e||Ie()===r&&yt.get()===i&&ho.get()===
l),"current"),h=Fa(ze(),p,()=>d,()=>Ke("model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),f=ye({...h,select:e?h.select:b=>b.latest??b.answer,queryFn:o(b=>di(b,u,h.queryFn),"queryFn"),
enabled:t&&s==="open"&&!!c,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1,...n}),g=ce(()=>e?f.data:f.isError||f.isPending||!f.data||!c?null:{...f.data,owner:r,revision:i,studio:l,source:d},[e,f.data,
f.isError,f.isPending,c,r,i,l,d]);return{...f,data:g}}o(Kr,"useModelOptions");function Ik(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Ik,"noProviderReady");function Uf(){let e=Kr(null,!0,{refetchOnMount:"\
always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!Ik(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(D,{name:"warning",size:14}),m("span",{className:"\
cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Be} profile yet.`}),` ${ke} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check \
that “Applies to” is ${Be}.`]}),m(j,{onClick:o(()=>O.navigate?.(Er("accounts",void 0,Zn())),"onClick"),size:"sm",variant:"outline",children:[a(D,{name:"settings-gear",size:14}),"Open provider sett\
ings"]})]})}o(Uf,"ProviderNotice");var Wf="buildStartWith",bo=xe(!1),Rd=null,qf=null;function $f(e){qf=e}o($f,"setStartPlanListener");function Hf(e){Rd=e??null;try{bo.set(Rd?.storage?.get(Wf,null)==="plan")}catch{}}o(Hf,"restoreStartPl\
an");function Yf(){let e=o(t=>{bo.set(t),Me(Rd,Wf,t?"plan":"build"),qf?.(t)},"choose");return[ae(bo),e]}o(Yf,"useStartPlan");var er=xe({idea:"",plan:!1,rev:0}),fi=xe(!1),Qf="buildNewGame",Md=null,Dk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function Ok(e){
Me(Md,Qf,e.idea||e.plan!==bo.get()?{idea:e.idea,plan:e.plan}:null)}o(Ok,"save");function Vf(e){Md=e??null,Hf(e),$f(t=>{er.get().idea||hi({plan:t})});try{let t=Md?.storage?.get(Qf,null);er.set({...Dk(t&&
typeof t=="object"?t:{plan:bo.get()}),rev:er.get().rev})}catch{}}o(Vf,"restoreNewGameDraft");function hi(e){let t=er.get(),n={...t,...e,rev:t.rev+1};er.set(n),Ok(n)}o(hi,"editNewGameDraft");function Jf(e){
er.get().rev===e&&hi({idea:"",plan:bo.get()})}o(Jf,"clearNewGameDraft");var Gk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ua({draftFocus:e,onStart:t,modelReady:n=!1,picker:r=null,updating:s=!1}){let i=ae(er),l=i.idea,c=i.plan?"plan":"build",
d=o(b=>hi({idea:b}),"setIdea"),p=o(b=>hi({plan:b==="plan"}),"setMode"),u=ae(fi),h=G(null);me(()=>{let b=h.current;b&&(b.style.height="auto",b.style.height=`${Math.min(Math.max(b.scrollHeight,66),220)}\
px`)},[l]),me(()=>{let b=h.current;if(!(!b||!e)){if(e.current){let{start:x,end:y,direction:k}=e.current;e.current=null,b.focus(),b.setSelectionRange(x,y,k)}return()=>{!t&&b.ownerDocument.activeElement===
b&&(e.current={start:b.selectionStart,end:b.selectionEnd,direction:b.selectionDirection})}}},[]);let f=o(async()=>{if(!t||!n||fi.get()||!l.trim()||s)return;let{rev:b}=er.get();fi.set(!0);try{await t({
idea:l,name:"",plan:c==="plan"})===!0&&Jf(b)}finally{fi.set(!1)}},"start"),g=o(b=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(b.key)){b.preventDefault();let x=c==="build"?"plan":"bui\
ld";p(x),b.currentTarget.parentElement?.querySelector(`[data-mode="${x}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:[
"What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:u,onChange:o(b=>d(b.target.value),"\
onChange"),onKeyDown:o(b=>{b.key==="Enter"&&!b.shiftKey&&!b.nativeEvent?.isComposing&&(b.preventDefault(),f())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one s\
tormy night…",ref:h,rows:3,value:l}),m("div",{className:"cs-b-comp-row",children:[r,a("span",{className:"cs-grow"}),a("button",{"aria-label":c==="plan"?"Start planning":"Start building",className:"c\
s-b-send",disabled:!t||!n||u||s||!l.trim(),onClick:o(()=>{f()},"onClick"),title:t?s?"hermretro is updating. You can start in a moment.":c==="plan"?"Start planning":"Start building":"Installing game to\
ols",type:"button",children:[a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:u?"Starting…":"Start"},"label")]})]})]}),t&&a(Uf,{},"providers"),a("div",{"aria-label":"How to\
 start",className:"cs-b-opts",role:"radiogroup",children:Gk.map(b=>m("button",{"aria-checked":c===b.id,className:c===b.id?"cs-b-opt on":"cs-b-opt","data-mode":b.id,onClick:o(()=>p(b.id),"onClick"),onKeyDown:g,
role:"radio",tabIndex:c===b.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:b.title}),a("span",{children:b.text}),a("em",{children:b.
ends})]})]},b.id))})]})}o(Ua,"BuildNewGame");function Wa(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Wa,"backgroundOf");var Lk=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,Fk=/^#[0-9a-f]{6}$/i;var Nr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),gi=o(e=>typeof e=="string"&&e.length<=4e6&&Lk.test(e)?e:"","cleanImage"),Xf=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&Fk.test(t)):null,"cleanColors");function Zf(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Nr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Nr(
n,600)]))}o(Zf,"cleanMetadata");function zk(e,t){let n=Xf(e?.colors),r=Xf(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Nr(e?.id,200),name:Nr(e?.name,120),role:Nr(e?.role,40),
metadata:Zf(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:gi(e?.image)}}o(zk,"cleanMark");var Pd=o(e=>Array.isArray(e)?e.slice(0,20).map(zk).filter(t=>t.id):[],"cleanMarks");function eh(e){
return{target:{name:Nr(e?.target?.name,120),role:Nr(e?.target?.role,40),metadata:Zf(e?.target?.metadata)},note:Nr(e?.note,2e3),image:gi(e?.image)}}o(eh,"cleanNote");var th={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},nh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},rh=o(e=>Object.hasOwn(nh,e)?nh[e]:e.length===1?e.toUpperCase():e,"cap"),jk=new Set(["shift","control","alt","meta","tab","escape"]);function Td(e){
let t=new Map;for(let[r,s]of Object.entries(th)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!jk.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(th).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(rh(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Td,"bindingsFor");var oh=Td(),bi=oh.buttons;function sh(e,t=oh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?rh(n):null}
o(sh,"gameKey");var pt=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Tt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),tM=Object.freeze(["full","screen","device"]),nM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),xo=160,pn=144,ih=850/1440,ah=.621177;var Wk="input, textarea, select, [contenteditable]",qk="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",$k="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",lh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),Hk=2500;function Yk(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Wa(e.parentElement,getComputedStyle).css,ink:t.color}}o(Yk,"appColours");function Qk({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(Qk,"themeCss");function _d(e,t){let n=e.target;return!sh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(Wk)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(qk):!e.key.startsWith("Arrow")||!n?.closest?.($k)}o(_d,"forwardsGameKey");function Rn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=N(!1),[
d,p]=N(lh),[u,h]=N([]),f=G(new Map),g=G(0),b=G({}),x=G(),y=G(!s),k=G(!1),w=G(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let C=Re(B=>{try{t.current?.contentWindow?.postMessage(B,"*")}catch{}},
[]),A=Re((B,I={})=>C({cs:"cmd",...I,type:B}),[]),v=Re(()=>A(b.current.visible?pt.RELEASE:pt.HOLD),[]),E=G(""),K=Re(B=>{let I=t.current?Qk(Yk(t.current)):"";I&&!(B&&I===E.current)&&(E.current=I,A(pt.THEME,
{css:I}))},[]),S=Re(()=>{for(let{key:B,code:I}of w.current.values())A(pt.KEY,{key:B,code:I,down:!1});w.current.clear()},[]),R=Re(()=>{x.current=void 0,p(lh),h([]),w.current.clear(),k.current=!1;for(let B of f.
current.values())B();f.current.clear()},[]);_(R,[i,R]),_(()=>{if(!s)return;let B=o(I=>{y.current=!!(s.current&&I.target&&s.current.contains(I.target)),y.current||S()},"arm");return window.addEventListener(
"pointerdown",B,!0),window.addEventListener("focusin",B,!0),()=>{window.removeEventListener("pointerdown",B,!0),window.removeEventListener("focusin",B,!0)}},[]);let M=Re((B,I,L=Hk)=>new Promise(z=>{let H=++g.
current;f.current.set(H,(Q=I)=>z(Q)),A(B,{id:H}),e.setTimeout(()=>{f.current.has(H)&&(f.current.delete(H),z(I))},L)}),[]);_(()=>{let B=o((z,H)=>{let Q=f.current.get(z);Q&&(f.current.delete(z),Q(H))},"\
answer"),I={[Tt.LISTENING]:z=>{R(),k.current=z.saves===!0,v(),K(!1)},[Tt.FOCUS]:z=>c(!!z.value),[Tt.SNAP]:z=>B(z.id,gi(z.url)),[Tt.STATE]:z=>{K(!1),x.current=Td(z.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!z.paused,muted:!!z.muted,annotating:!!z.annotating,recording:!!z.recording})},[Tt.MARKS]:z=>h(Pd(z.marks)),[Tt.TAKEN]:z=>B(z.id,{image:gi(z.image),marks:Pd(z.marks)}),
[Tt.FLUSHED]:z=>B(z.id,z.kept===!0),[Tt.NOTE]:z=>{b.current.onAnnotate?.(eh(z))},[Tt.LOG]:z=>z.level==="error"&&console.warn("[Chromatic player]",String(z.text??"").slice(0,500))},L=o(z=>{let H=t.current,
Q=z.data;H&&z.source===H.contentWindow&&Q&&typeof Q=="object"&&I[Q.cs]?.(Q)},"onMessage");return window.addEventListener("message",L),()=>window.removeEventListener("message",L)},[]),_(()=>{if(!n)return;
let B=o(I=>{let L=I.type==="keydown",z=I.code||I.key,H=w.current.get(z);if(!L&&H){w.current.delete(z),A(pt.KEY,{...H,down:!1});return}!t.current||!y.current||!_d(I,x.current)||(I.preventDefault(),I.repeat||
(L&&w.current.set(z,{key:I.key,code:I.code}),A(pt.KEY,{key:I.key,code:I.code,down:L})))},"forward");return window.addEventListener("keydown",B),window.addEventListener("keyup",B),window.addEventListener(
"blur",S),()=>{window.removeEventListener("keydown",B),window.removeEventListener("keyup",B),window.removeEventListener("blur",S),S()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
K(!0);let B=new MutationObserver(()=>K(!0));return B.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>B.disconnect()},[n,i]),
_(v,[n,i]),_(()=>{let B=o(()=>k.current?{kept:M(pt.FLUSH,!1),resume:o(()=>A(pt.RESUME),"resume")}:null,"save");return za.add(B),()=>za.delete(B)},[]);let U=Re(B=>A(pt.PRESS,{action:B}),[]),T=Re(()=>M(
pt.SNAP,""),[]),P=Re(()=>M(pt.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:U},marks:u,snap:T,send:A,press:U,takeMarks:P}}o(Rn,"usePlayerBridge");function Vk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(Vk,"createSlots");var Id=Vk();
function Br({name:e,props:t={},slots:n=Id}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(Br,"Slot");var ch="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Xe({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:ch,pathLength:100}),a("path",{className:"run",d:ch,pathLength:100})]}),a("span",{children:e})]})}
o(Xe,"Working");var Yt=Bt(null),zd=Bt(!1),tr=new Map,Mn=new Map,$a=new Set,Rr=new Set,Gd=xe(0),dh=200,Dd=32*1024*1024,Jk=15e3,xi={state:"loading"},ph={state:"none"},qa=0,Od=0,Ld=!1,uh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Fd=o(e=>tr.get(e)??Mn.get(e),"findAsset"),mh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>Jk,"expired");function jd(e){let t=Mn.get(e);t&&(qa-=t.bytes,Mn.delete(e),$a.delete(e))}o(jd,"dropCac\
hedAsset");function Xk(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Mn.size<dh&&qa+r<=Dd;if(!(r>Dd||!e.listeners.size&&!s))for(e.bytes=r,Mn.set(e.
key,e),e.listeners.size||$a.add(e.key),qa+=r;Mn.size>dh||qa>Dd;)jd($a.values().next().value??Mn.keys().next().value)}o(Xk,"keepCachedAsset");async function Zk(e){let{path:t,version:n,root:r}=e,s=ph;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Ke(Am,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(tr.get(e.key)===e&&!(!e.listeners.size&&(tr.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),Xk(e);for(let i of e.listeners)i(s)}}o(Zk,"loadAsset");
function eA(){for(Ld=!1;Od<4&&Rr.size;){let e=Rr.values().next().value;if(Rr.delete(e),!e.listeners.size){tr.delete(e.key);continue}Od+=1,Zk(e).finally(()=>{Od-=1,fh()})}}o(eA,"pumpAssets");function fh(){
!Ld&&Rr.size&&(Ld=!0,queueMicrotask(eA))}o(fh,"scheduleAssetPump");function Ud(e,t,n,r){let s=uh(e,t,n),i=Fd(s),l=mh(i);if(i?l?(jd(s),i.result=xi,i.failedAt=0,Rr.add(i)):Mn.delete(s)&&(Mn.set(s,i),$a.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:xi,failedAt:0},Rr.add(i)),tr.set(s,i),i.listeners.add(r),fh(),l)for(let c of i.listeners)c(i.result);else i.result!==xi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||tr.get(s)!==i||(Rr.delete(i)||i.result!==xi)&&tr.delete(s)})}}o(Ud,"subscribeAsset");function Ha(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Mn)n(s)&&jd(r);for(let[r,s]of tr)n(s)&&(tr.delete(r),Rr.delete(s));Gd.set(Gd.get()+1)}o(Ha,"forgetAsset");
function Wd(){return ae(Gd)}o(Wd,"usePutBack");function _t(e,t){let n=Wd(),r=We(Yt),s=We(zd),i=e?uh(e,t,r):null,l=i&&!s?mh(Fd(i)):!1,c=Re(d=>e&&!s?Ud(e,t,r,d):()=>{},[e,t,r,n,l,s]);return vm(c,()=>i?Fd(
i)?.result??xi:ph)}o(_t,"useAsset");function Mr(e,t){let n=We(Yt),r=_t(e,t),{state:s,asset:i}=r,l=G(null);me(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Mr,"useAssetPreview");var qd=xe(!1);function It(){return!!qd.get()}o(It,"isUpdating");function Ya(){return!!ae(qd)}o(Ya,"useUpdating");function un(e){qd.set(!!e)}o(un,"setUpdating");var mn="hermretro is updating. You can s\
tart again in a moment.";var Pr=o(e=>e.key??e.path,"attachmentKey");function $d(e,t){let n=new Set(e.map(Pr));return[...e,...t.filter(r=>!n.has(Pr(r)))]}o($d,"mergeAttachments");var hh=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var Hd=new Set(["openai-codex","openai-api"]),yo=o((e,t)=>Hd.has(e)&&t?.fast===!0,"hasFastMode"),yi=o((e,t)=>({model:t.model,provider:t.provider,...e&&!yo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function Yd(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return s.length===1?s[0]:null}o(Yd,"confirmedProvider");function Qd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=Yd(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}o(Qd,"allowedDraft");function gh(e,t){if(!dt()||e?.owner!==Ie()||e.source!==Zn()||e.revision!==yt.get()||e.studio!==ho.get()||!Qd(e,t))throw new Error("Choose an available \
studio model.")}o(gh,"requireDraftRoute");var wi="chromatic_present_game",wo="chromatic_rom_build",bh=new Set([wo,"chromatic_web_preview"]),Qa="chromatic_build_report",Tr="delegate_task";var Va=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Jd="async_delegation_complete",tA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ve=o(e=>typeof e=="string"?e:"","text"),fn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),nr=o((e,t=220)=>{let n=Ve(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function vi(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(vi,"helperStatus");var yh=o(e=>e.status!=="working","settled");function nA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(nA,"withTail");
function rA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(rA,"activityOf");function wh(e={},t,n=Date.now()){let r=t.payload??{},s=Ve(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&yh(i))return e;let c=t.type==="subagent.complete",d=c?vi(Ve(r.status),!0):
"working",p=t.type==="subagent.tool"&&Ve(r.tool_name)?{name:r.tool_name,text:nr(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&nr(r.text)?{text:nr(r.
text)}:null,h=fn(r.duration_seconds),f={id:s,parentId:Ve(r.parent_id)||i?.parentId||null,depth:fn(r.depth)??i?.depth??1,goal:Ve(r.goal)||i?.goal||"",model:Ve(r.model)||i?.model||null,delegationId:Ve(r.
delegation_id)||i?.delegationId||null,childSession:Ve(r.child_session_id)||i?.childSession||null,taskIndex:fn(r.task_index)??i?.taskIndex??0,taskCount:fn(r.task_count)??i?.taskCount??1,status:d,activity:rA(
i?.activity??null,t.type,p,u),tail:p?nA(i?.tail??[],p):i?.tail??[],summary:c&&nr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:f},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(wh,"reduceHelpers");function vh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Ve(s?.subagent_id),l=r[i];
if(!i||l&&yh(l))continue;let c=vi(Ve(s.status)),d=fn(s.started_at),p=Ve(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Ve(s.parent_id)||l?.parentId||null,depth:fn(s.depth)??l?.depth??1,goal:Ve(s.goal)||l?.goal||"",model:Ve(s.model)||l?.model||null,delegationId:Ve(s.delegation_id)||l?.delegationId||null,childSession:Ve(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(vh,"rosterHelpers");function xh(e,t){return{
index:fn(e.task_index)??t,status:vi(Ve(e.status)||(e.error?"failed":"completed"),!0),summary:nr(e.summary||e.error,400)||null,duration:fn(e.duration_seconds),subagentId:Ve(e.subagent_id)||null,model:Ve(
e.model)||null}}o(xh,"outcomeOf");var Vd=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function kh(e){if(!e||typeof e!="object")return null;let t=Vd(e.results),n=Ve(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>nr(d,400)):[],s=Vd(e.refused).map(xh),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ve(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:Vd(e.units).
map(d=>({delegationId:Ve(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>fn(p)!=null):[]})),results:t.map(xh)}}o(kh,"delegationOf");var oA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},sA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,iA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function aA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(aA,"metadataOf");function lA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(iA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:vi(l[2],!0),summary:nr(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:vi(t,!0),summary:nr(
r,400)||null,duration:s?Number(s):null}]:[]}o(lA,"noticeTasks");function Ja(e){return e?.display_kind?e.display_kind===Jd:tA.test(Ve(e?.text??e?.content))}o(Ja,"isHelperNotice");function Xa(e,t=Ve(e?.
text)||Ve(e?.content)){let n=aA(e),r=Ve(e?.display_text)||Ve(n.display_text),s=sA.exec(r.trim()),i=lA(t),l=fn(n.task_count)??(i.length||1),d=(fn(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?oA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Ve(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:nr(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Xa,"helperNotice");function Za(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Za,"noticesOf");function el(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(el,"noticedTask");var cA=new Set(["added","changed","removed"]),dA=new Set(["passed","failed","not run","blocked","needs review"]),pA=100,uA=9,mA=160,Qt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),is=o((e,t,n)=>Array.isArray(e)?e.map(r=>Qt(r,n)).filter(Boolean).slice(0,t):[],"lines");function Xd(e,t,n=null){let r=Qt(e,mA);return r?{reason:r,notVerified:is(t,8,300),notCurrent:Qt(n,300)}:null}
o(Xd,"normalizeUnfinished");function Zd(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(Zd,"mergeUnfinished");function ep(e){if(!e||typeof e!="object")return null;let t=Qt(e.title,60),n=Qt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Qt(s?.id,uA),text:Qt(s?.text,100),result:dA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,pA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:cA.has(s?.kind)?s.kind:"changed",text:Qt(s?.text,140),asset:Qt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Qt(s?.
check,80),question:Qt(s?.question,140),works:Qt(s?.works,32),issues:is(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:is(e.tested,6,100),untested:is(e.untested,6,100),
checks:r,difficulty:Qt(e.difficulty,240),notes:is(e.notes,3,200),suggestions:is(e.suggestions,4,60),unfinished:Xd(e.unfinished,e.notVerified)}}o(ep,"normalizeReport");var ki=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Ah(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(ki)],failed:t.filter(r=>r.result==="failed").map(
ki),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${ki(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Ah,"reportLines");var as=o((e,t)=>String(e??"")===Qa?ep(t):null,"rep\
ortOf");function Pn(e){if(e&&typeof e=="object")return e._multimodal?Pn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(Pn,"toolResultObject");function Eh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Eh,"toolBuildRef");function Ch(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Ch,"jsonValue");function Sh(e){let t=Ch(e);return t&&typeof t=="object"?t:null}o(Sh,"callArgs");function hn(e,t,n){let r=Sh(n);if(t==="to\
ol_call"){let s=Ch(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Sh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(hn,"unwrapCalls");function tl(e){let t=Pn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(tl,"toolFailed");function fA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(fA,
"engineError");var hA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],gA=16;function vo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of hA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,gA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(vo,"stepArgs");function nl(e,t,n=!0){let r=Pn(t),s=n&&e===wo?Eh(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Qa&&i.ok===!0?ep(i.report):null,
u=String(e??"")===wi&&i.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===Tr?kh(i):null;return{error:(c(i.error)??fA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?Xd(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...f?{helpers:f}:{}}}o(nl,"stepInfo");function rr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(rr,"withInfo");var rl=xe(null),tp=o(()=>rl.get(),"buildShowing"),_r=xe({});function cs(e,t){let n=_r.get();_r.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(cs,"injectBuildDraft");var De=xe({}),ol=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Ir=xe(new Set),Vt=new Map,Ai=o(e=>Vt.has(e),"isBuildSession"),ls=new Map,Kh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Va],ds=xe(null),sl=o((e,{key:t,id:n,origin:r})=>ds.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),il=o(()=>ds.set(null),
"closeHelperPanel"),Nh=o(()=>typeof Hn=="function"?Hn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function np(){let e=dt()?.route;if(!e||
typeof O.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??jt(),et(e)??"default"]),n=ls.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>O.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{ls.get(t)===r&&ls.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",be(s).message)});ls.set(t,r),await r}o(np,"retainChatRoute");function al(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(al,"detachedChat");function Bh(){for(let n of ls.values())n.then(r=>r?.()).catch(
()=>{});ls.clear(),Vt.clear();let e=De.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=al(s);De.set(n)}}o(Bh,"releaseBuildChats");async function nt(e,t={},n){
let r=dt();if(!r)throw new Kn;let{route:s}=r;return s?O.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):O.request(e,t,n)}o(nt,"chatRequest");function Rh(e=[]){let t=new Set(e);for(let[n,r]of Vt)t.
has(r)&&Vt.delete(n);for(let n of t)De.get()[n]&&Oe(n,r=>({...al(r),busy:!1,missing:!0,deleted:!0}))}o(Rh,"forgetDeletedChats");function Oe(e,t){let n=De.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&De.set({...n,[e]:s})}o(Oe,"patchChat");function Mh(e,t){return gh(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Hd.has(e?.provider)?{fast:e.fast}:
{}}}o(Mh,"newChatChoice");var Ph=new Map;async function ll(e,t){let n=De.get()[e];return n?.runtime?(Oe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:or(e)):{ok:!1}}o(ll,"pic\
kBuildModel");async function or(e,{confirmed:t=!1}={}){let n=De.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Oe(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await nt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Oe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Oe(e,c=>rr(c,{model:r.model,provider:r.provider}))}r.effort&&(await nt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Oe(e,l=>rr(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await nt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Oe(e,l=>rr(l,{fast:s}))),Oe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,h=c&&c!==r?c:null;return h?{...u,heldPick:h}:u});let i=De.get()[e];return i?.
heldPick&&!i.busy&&or(e),{ok:!0}}catch(s){let{message:i}=be(s);return Ph.set(e,Date.now()),Oe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),O.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(or,"applyBuildPick");async function Th(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=De.get()[e];if((Ph.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await or(e)}return{ok:!0}}o(Th,"settleBuildPick");function _h(e){Oe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(_h,"cancelBuildPick");var bA=200;function xA(e){let t=Za(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Tr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!el(t,
s,i)))}))}o(xA,"helpersMayRun");async function Ih(e){let t=De.get()[e];if(!(!t?.runtime||!xA(t.items??[])))try{let n=await nt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Oe(e,
r=>({...r,helpers:vh(r.helpers,n.subagents)}))}catch{}}o(Ih,"refreshHelpers");async function cl(e,t){let n=De.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>nt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>be(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&O.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(cl,"stopHelpers");async function Dh(e,t,n=null){let r=De.get()[e]?.runtime;return r?nt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:bA,...n?{cursor:n}:{}}):
null}o(Dh,"readHelperTranscript");var yA=new Set(["signature","projection","data","type"]);function rp(e,t){if(Array.isArray(e))e.forEach(n=>rp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))yA.has(n)||rp(r,t)}}o(rp,"nestedReasoning");function wA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),rp(s,r);return n.join(`

`)}o(wA,"detailsText");function Oh(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Oh,"displayRows");function Gh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??wA(n?.reasoning_details)}o(Gh,"storedThough\
t");function op(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(op,"settledThoughts");function Lh(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Lh,"thoughtBeforeWords");function vA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(vA,"messageText");function kA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(kA,"matchingStep");function sr(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Oh(n),c=new Map,d=!1,p=null,u=0,h=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(k=>k.kind==="user"&&!k.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,k,w,C,A)=>{let v={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:vo(y.args),report:as(y.name,y.args),state:y.name===wo?"unknown":"done",startedAt:k},E=i[i.length-1];return r&&Object.assign(v,{sent:y.args,call:`${C}:${w}`,member:A}),E?.kind==="to\
ols"?E.tools.push(v):i.push({kind:"tools",tools:[v]}),v},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let k=vA(y),w=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,C=w===null?null:w*1e3;if(y.role==="user"){if(!k.trim())continue;if(Ja({...y,text:k})){let v=Xa(y,k);b(),i.push({kind:"user",text:v.title,at:C,notice:v});continue}let A=y.display_kind===
"steer";A||b(),i.push({kind:"user",text:k,at:C,followup:A})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++h,at:C,took:C&&f?(C-f)/1e3:null});let A=Gh(y,l);A&&i.push({kind:"thought",
open:!1,held:!0,text:A,at:C}),k.trim()&&i.push({kind:"assistant",open:!1,text:k,at:C});for(let v of Array.isArray(y.tool_calls)?y.tool_calls:[]){let E=v?.id??null,K=v?.function?.name??v?.name,S=g?.get(
E)??0,R=hn(E,K,v?.function?.arguments??v?.args).map((M,U)=>x(M,C,E,S,U));g?.set(E,S+1),E&&c.set(E,{name:K,steps:R,finished:new Set})}}else if(y.role==="tool"){d=!0;let A=y.tool_call_id??null,v=y.name??
y.tool_name,E=c.get(A),K=hn(A,v,y.args),S=k||y.content,R=Pn(S),M=tl({result:R}),U=K.length===1&&(!E||E.steps.length===1),T=E?.name==="tool_call"&&K.length===1&&["tool_call","tool"].includes(K[0].name),
P;T&&(U||M)?P=E.steps.filter(B=>!E.finished.has(B)):P=K.map((B,I)=>{let L=kA(E,B,I,K.length)??x(B,C,A,(g?.get(A)??0)-1);return L.args=L.args??vo(B.args),r&&(L.sent=L.sent??B.args),L});for(let B of P)B.
finishedAt=C,C&&B.startedAt&&(B.duration=Math.max(0,(C-B.startedAt)/1e3)),U&&typeof A=="string"&&w!==null&&(B.resultCall={id:A,timestamp:w}),S&&(r&&(B.returned=S),B.info=nl(B.name,S,U)??B.info,M?B.state=
"failed":B.state==="unknown"&&(B.info?.buildRef||R?.ok===!0||R?.structuredContent?.success===!0)&&(B.state="done")),E?.steps.includes(B)&&E.finished.add(B);E&&(T||E.finished.size===E.steps.length)&&c.
delete(A)}C&&(p=C),s&&(f=C)}if(t)for(let[y,{steps:k,finished:w}]of c)for(let C of k.filter(A=>!w.has(A)))Object.assign(C,{state:"running",callId:y,turn:null});else b();return i}o(sr,"historyItems");async function dl(e,t){let n=await Ke($m,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(dl,"requestBuildSnapshots");function pl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(pl,"snapshotFor");var AA=400;async function Fh(e){let t=(await nt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Fh,"thoughtsShown");async function SA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===wo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await dl(t,e).catch(()=>!1);return new Set(
r.filter(i=>pl(i,s)))}o(SA,"confirmedBuilds");function zh(e,t,n,r){return[r.some(s=>s.held)?Fh(n).then(s=>({shown:s,confirmed:new Set})):null,SA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(zh,"historyAnswers");function jh(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=De.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,AA);Promise.all(t).then(r)})}o(jh,"answersSo\
on");function Uh(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:op(r,t)}o(
Uh,"answered");async function Wh(e,t){if(!De.get()[e]?.items.some(r=>r.held))return;let n=await Fh(t);n!==null&&Oe(e,r=>({...r,items:op(r.items,n)}))}o(Wh,"settleThoughts");var ps=o(e=>e.items[e.items.length-1],"lastItem");function at(e){let t=ps(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(at,"sea\
lText");function qh(e,t,n,r){let s=ps(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...at(e).items,{kind:t,open:!0,text:n,at:r}]}}o(qh,"appendTe\
xt");function sp(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(sp,"updateTool");function ko(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(ko,"touched");function EA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Tr&&r.state==="running"))return!0}return!1}o(EA,"waitsOnHelpers");function Si(e,t){return e.activity===t?e:{...e,activity:t}}o(Si,"withActi\
vity");function us(e,t,n=Date.now()){let r=at(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
us,"endTurn");function ul(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(ul,"lostTurns");function $h(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Ja(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o($h,"queuedTurns");var ip=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function Hh(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&ps(e)?.kind===
"end"))return e;if(Va.includes(t.type)){let i=wh(e.helpers,t,s);return i===e.helpers?e:EA(e)?ko({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||ps(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Jd){let d=Xa(n);e={...at(e),items:[...at(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...at(e),items:[...at(e).items,d],queued:c}}return{...at(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return at(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?ko(Si({...qh(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?ko(Si(i?qh(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?ko({...e,items:Lh(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?ko(Si(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?Si(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?at(e):{...at(e),items:[...at(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?ko(Si(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&sp(e,n.tool_id,p=>p)!==e)return e;let i=at(e),l=hn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:vo(p.args),report:as(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=ps(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return ko(sp(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=hn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??vo(n.args),report:p.report??as(p.name,i[0]?.args),state:tl(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:nl(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=sp(e,n.tool_id,l);return{...c!==
e?c:{...at(e),items:[...at(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:vo(p.args),report:as(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&ps(e)?.kind==="end")return e;let i=at(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),us(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...at(e),waiting:!0,lastEventAt:s,items:[...at(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=rr(e,n);if(!Array.isArray(n.pending))return i;let l=ul(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,h)=>u.id!==c[h].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...at(e),items:[...at(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?us(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(Hh,"reduceChat");var ir=null;function Yh(){ir??=new Map}o(Yh,"startPromptChecks");function Qh(){for(let e of ir.values())clearTimeout(e);ir=null}o(Qh,"stopPromptChecks");function CA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(CA,"toolRunning");function KA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(KA,"mergeOpenRequests");async function NA(e,t){if(ir!==t)return;
t.delete(e);let n=De.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await nt("session.resume",{session_id:e,omit_messages:!0});if(ir!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Oe(e,i=>{let l=KA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?us(l,"complete"):
l}),ir===t&&!De.get()[e]?.busy&&De.get()[e]?.heldPick&&or(e)}catch{if(ir!==t)return;Oe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}ir===t&&De.get()[e]?.busy&&ms(e,CA(De.get()[e])?2500:4e3)}}o(NA,"\
checkOpenRequests");function ms(e,t=1200){let n=ir;n&&!n.has(e)&&n.set(e,setTimeout(()=>{NA(e,n)},t))}o(ms,"schedulePromptCheck");var Ei={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function ml(e,t){let n=De.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>De.get()[e]?.openId===r,"active");Oe(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await np(),!s())return;let i=await nt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Vt.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!De.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=sr(i?.messages,c,i?.display_messages),h=!c&&!n?.items?.length;if(Oe(e,g=>({...rr(g,i?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:$h(d,p),lost:ul(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&ms(e),Ih(e);let f=zh(e,t,l,u);for(let g of f)g.then(b=>{s()&&Oe(e,x=>({...x,items:Uh(x.items,b)}))});if(h){if(await jh(e,f),!s())return;Oe(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=be(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Oe(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(ml,"openBuildChat");
async function Ci(e){if(!De.get()[e]?.opening){for(let[n,r]of Vt)r===e&&Vt.delete(n);Oe(e,al),await ml(e)}}o(Ci,"reopenBuildChat");async function ap(e,t,n){await np();let r=Mh(t,n),s=await nt("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Vt.set(l,i),Oe(i,d=>({...rr(d,c),runtime:l,title:e,items:[]})),i}o(ap,"createBuildChat");async function Ao(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1}={}){if(It())return O.notify({kind:"warning",message:mn}),!1;if(!De.get()[e]?.runtime&&(await ml(e),It()))return O.notify({kind:"warning",message:mn}),
!1;let c=De.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await Th(e):{ok:!0},p=De.get()[e];if(i&&(p?.assetChange!==i||!ol(p)))return!1;let u=Date.now(),h=!!p?.runtime,f=!!p?.lost?.length,g=!!p?.busy||f,
b=Nh(),x={kind:"user",text:n,at:u,submission:b,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Oe(e,k=>({...k,
busy:h&&!f,activity:h&&!f?"thinking":k.activity,turnStartedAt:h&&!f?k.busy&&k.turnStartedAt?k.turnStartedAt:u:k.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...at(k).items,x]}));function y(k){let w={
kind:"error",text:k};l||(w.resend={text:t,shown:n,attachments:r}),Oe(e,C=>{let A=us({...C,items:[...C.items,w]},"error");return{...A,failedTurn:[{...x,followup:!1},w,A.items.at(-1)]}})}if(o(y,"failed"),
!p?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;ms(e);try{let k=r.
length?`${r.map(hh).join(`
`)}
${t}`:t,w=await nt("prompt.submit",{session_id:p.runtime,submission_id:b,text:k});g&&(w?.status==="queued"||w?.status==="streaming")&&Oe(e,C=>{let A=C.items.findIndex(R=>R.submission===b);if(A===-1)return C;
let v={...C.items[A],followup:!1},E=C.items.filter(R=>R.submission!==b);if(w.status==="queued")return{...C,items:E,queued:[...C.queued??[],v]};let K=E.findIndex((R,M)=>M>=A&&R.kind==="end"),S=K===-1?A:
K+1;return{...C,items:[...E.slice(0,S),v,...E.slice(S)]}})}catch(k){let{message:w}=be(k);return y(w),/not.?found|4007|unknown session/i.test(w)&&Ci(e),!s}return!0}o(Ao,"sendBuildChat");async function lp(e){
let t=De.get()[e];t?.runtime&&await nt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(lp,"stopBuildChat");async function Vh(e){let t=De.get()[e];if(!(!t?.runtime||t.resuming)){if(It()){O.
notify({kind:"warning",message:mn});return}Oe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await nt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of ul(s)){if(It()){Oe(e,c=>({...c,resuming:!1})),O.notify({kind:"warning",message:mn});return}await nt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Oe(e,l=>({...l,lost:[],resuming:!1})),i||await Ao(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Oe(e,r=>({...r,resuming:!1,lostFailure:be(n).message}))}}}o(Vh,"resumeBuildChat");async function cp(e,t,n){let r=De.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await nt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!be(l).notLoaded)throw l;if((await nt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=nt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=nt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ei[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Oe(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){O.notify({kind:"error",
message:`Could not answer Hermes: ${be(l).message}`})}}o(cp,"answerBuildPrompt");function Tn(e){let t=dt();t&&typeof O.openSession=="function"&&O.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>O.notify({kind:"error",message:`Could not open the chat: ${be(n).message}`}))}o(Tn,"openInFullChat");var dp=o(e=>ol(e)&&!e.assetChange,"canSendAssetChange");async function Jh(e,t,n,r){if(!dp(De.get()[e]))return!1;let s={path:r[0].path,text:n};Oe(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=De.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&Ha(s.path),Oe(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=De.
listen(d);try{return c=await Ao(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(Jh,"sendAssetChange");async function Xh(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Ke(qm,{game:e,...t},6e4)}catch(d){return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${be(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return O.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return O.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return O.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${be(d).message}`}),!0}return O.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(Xh,"restoreProjectBuild");function Zh(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Zh,"ago");function gn(e,t=1e3){let[n,
r]=N(()=>Date.now());return _(()=>{if(!e)return;let s=null,i=o(()=>{s!==null&&(clearInterval(s),s=null)},"stop"),l=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"){i();return}r(Date.
now()),s===null&&(s=setInterval(()=>r(Date.now()),t))},"sync");return l(),typeof document<"u"&&document.addEventListener("visibilitychange",l),()=>{i(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",l)}},[e,t]),n}o(gn,"useNow");function fs(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.
floor(n/60)}h ${n%60}m`}o(fs,"spanWords");function Ki(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Ki,"clock");function hs(e){if(!e)return"";try{
return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(hs,"timeOfDay");function gs({since:e}){let t=gn(!!e);return e?Ki(t-e):""}o(gs,"Elapsed");function eg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(gs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(eg,"BuildPill");var BA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function tg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=N(!1),[d,p]=N(null),[u,h]=N(null),[f,g]=N(!1),b=G(null);_(()=>{
if(!l){h(null);return}let A=!0;p(null),dl(n.id,r).then(K=>A&&p(K)).catch(()=>A&&p(!1));let v=o(K=>{b.current&&!b.current.contains(K.target)&&c(!1)},"onDown"),E=o(K=>{K.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",v),window.addEventListener("keydown",E),()=>{A=!1,window.removeEventListener("mousedown",v),window.removeEventListener("keydown",E)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(A=>({build:A,snapshot:pl(A,d),key:A.key})),k=y.find(({build:A,snapshot:v})=>A.state==="built"||A.state==="unknown"&&v)?.build??null,w=new Set(y.map(A=>A.snapshot?.
id)),C=[];for(let A of Array.isArray(d)?d:[]){let v=String(A.id),E=A.builds?.length||A.reason==="build"&&!A.buildRefs?.length,K=A.reason==="before-restore"||Number.isFinite(A.backup?.at),S=Number.isFinite(
A.backup?.at)?A.backup.at:A.at,R=new Date(S);(K||E&&!w.has(v))&&Number.isFinite(S)&&Number.isFinite(R.getTime())&&C.push({key:`snapshot:${v}`,snapshot:{id:v},at:S,savedAt:BA.format(R),backup:K})}return y.
push(...C.sort((A,v)=>v.at-A.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(D,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(D,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:A,snapshot:v,key:E,savedAt:K,
backup:S})=>{let R=A===x,M=A===k,U=!A||A.state!=="failed"&&!(M&&R&&n.state!=="changed"),T=v?.id===u?.snapshot.id&&v?.buildRef===u?.snapshot.buildRef,P=A?.title??(S?"Before-restore backup":"Saved snaps\
hot"),B=A?`build #${A.n}`:`${P.toLowerCase()} from ${K}`,I=A?[A.endAt?hs(A.endAt):null,A.unfinished?"unfinished":null,A.state==="failed"?"didn’t finish":A.state==="unknown"&&!v?"outcome unknown":M?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):S?`${K} · ${v.id}`:K;return m("div",{className:R?"cs-b-brow on":"cs-b-brow",children:[A?a("span",{className:`\
cs-b-bn${A.state==="failed"?" bad":R?"":" old"}`,children:`#${A.n}`}):a(D,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:I})]}),u?.key===
E?m("span",{className:"cs-b-brow-acts",children:[a(j,{"aria-label":f?"Restoring…":`Restore ${B}`,disabled:f||t||!T||!U,onClick:o(async()=>{g(!0);try{await i(v,B,A?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":A?`Restore #${A.n}`:"Restore snapshot"}),a(j,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[A?a(j,{onClick:o(()=>{c(!1),s(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,U?a(St,{label:t?`Wait until ${ke} finishes`:v?`Put the game back to ${B}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||f||!v,onClick:o(
()=>h({key:E,snapshot:v}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(tg,"BuildsMenu");var fl=new Map,Ni;function RA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ni??=new IntersectionObserver(n=>{for(let r of n)fl.get(r.target)?.(r.isIntersecting)}),fl.set(e,t),Ni.
observe(e),()=>{fl.delete(e),Ni.unobserve(e),fl.size||(Ni.disconnect(),Ni=null)}}o(RA,"observe");function bs(e=!0){let t=G(null),[n,r]=N(!1);return _(()=>e&&t.current?RA(t.current,r):void 0,[e]),[t,n]}
o(bs,"useOnScreen");var MA={get:o(()=>null,"get")};function ng(e,t){let n=ae(O.state.profile??MA),r=gt().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=ye({queryKey:[q,"gameImage",r,i,s],queryFn:o(async()=>{let c=await Et(
Zm,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(ng,"useGameImageQuery");function _n(e,t){return ng(e,t).image}o(_n,"useGameImage");function Dr(e){let[t,n]=bs(!!e?.imageVersion),{image:r,pending:s}=ng(
e,n);return[t,r,s]}o(Dr,"useVisibleGameImage");function xs({game:e,...t}){let[n,r,s]=Dr(e);return a(Jt,{...t,image:r,imageRef:n,pending:s})}o(xs,"Cartridge");function Jt({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,h=e?.cover,f=G(!1);return f.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!h?m("span",{className:"nocover",children:[a(D,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(D,{name:"play",
size:22})})},"hov"):null]})}o(Jt,"CartridgeButton");function Kt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Kt,"watchSize");function wt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(wt,"formatBytes");var pp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Bi(e){return`Build ${pp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Bi,"buildPrompt");var up={gbstudio:"GB Studio",gbdk:"GBDK"},Ri={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function rg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?up[e.kind]??e.kind??null:null,e.rom?.size?wt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Zh(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(rg,"gameMeta");function og(e){return`The last build of ${pp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(og,"fixPrompt");function sg({game:e}){let[t,n]=Dr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(D,{name:e?"game":"sparkle",size:12})})}o(sg,"SwitcherThumb");function ig(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${ke} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Ri[i.state]??Ri.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(ig,"switcherEntries");var mp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${ke} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),PA=o(e=>(Ri[e.state]??Ri.unbuilt)[1],"libraryWhen");function ag({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,h]=N(!1),[f,g]=N("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),p())},[d?.seq]);let[b,x]=N(""),[y,k]=N(null),w=G(null),C=G(null),A=e.filter(Y=>Y.key!==n),v=A.filter(Y=>Y.state?.waiting).length,E=A.filter(Y=>Y.state?.busy&&!Y.
state?.waiting).length,K=A.some(Y=>Y.state?.unread),S=b.trim().toLowerCase(),R=S?t.filter(Y=>Y.title.toLowerCase().includes(S)):t,M=o(()=>{h(!1),g("menu"),x(""),k(null)},"close");_(()=>{if(!u)return;let Y=o(
()=>[...w.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),Z=o($=>{w.current&&!w.current.contains($.target)?M():y&&!$.target.closest?.(".cs-b-ctx")&&
k(null)},"away"),F=o($=>{if($.key==="Escape")$.preventDefault(),y?k(null):f==="library"?(g("menu"),x("")):(M(),w.current?.querySelector?.(".cs-b-sw")?.focus?.());else if($.key==="ArrowDown"||$.key==="\
ArrowUp"){let V=Y(),ie=V.indexOf(document.activeElement);$.preventDefault(),V[(ie+($.key==="ArrowDown"?1:-1)+V.length)%V.length]?.focus?.()}},"key");return document.addEventListener("mousedown",Z),window.
addEventListener("keydown",F),()=>{document.removeEventListener("mousedown",Z),window.removeEventListener("keydown",F)}},[u,f,!!y]),_(()=>{if(u)if(y)w.current?.querySelector?.(".cs-b-ctx button:not(:d\
isabled)")?.focus?.();else if(f==="library")w.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Y=[...w.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Y.find(Z=>Z.getAttribute(
"aria-current")==="true")??Y[0])?.focus?.()}},[u,f,y?.key]);let U=o(Y=>{M(),s(Y)},"pick"),T=o((Y,Z,F)=>{if(!Y.stored)return;let $=C.current?.getBoundingClientRect?.();k({key:Y.key,x:$?Z-$.left:16,y:$?
F-$.top:16})},"openMenuAt"),P=y?e.find(Y=>Y.key===y.key):null,B=P?m("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[m("button",
{onClick:o(()=>{M(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(D,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!P.state?.
busy,onClick:o(()=>{M(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${ke} to finish first`:void 0,type:"button",children:[a(D,{name:"close",size:12}),P.pending?
"Discard":"Stop editing"]})]}):null,L=e.filter(Y=>Y.game).map(Y=>Y.title),z=L.length?L.length===1?`${L[0]} is already open above.`:L.length===2?`${L[0]} and ${L[1]} are already open above.`:`${L.length}\
 games you’re editing are already open above.`:null,H=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>U("new"),"onClick"),role:"menuitem",type:"bu\
tton",children:[a("span",{className:"cs-b-sw-thumb add",children:a(D,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs-b-game cs-b\
-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(D,{name:"edit",size:12})}),m("span",{className:"nm",children:[
a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(D,{name:"chevron-right",size:13})})]},"edit"):null,e.length?a("p",{className:"\
cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((Y,Z)=>m("button",{"aria-current":n===Y.key?"true":void 0,className:`cs-b-game${Y.state?.waiting?" \
wait":""}`,onClick:o(()=>U(Y.key),"onClick"),onContextMenu:o(F=>{Y.stored&&(F.preventDefault(),T(Y,F.clientX,F.clientY))},"onContextMenu"),onKeyDown:o(F=>{if(Y.stored&&(F.key==="ContextMenu"||F.shiftKey&&
F.key==="F10")){F.preventDefault();let $=F.currentTarget.getBoundingClientRect();T(Y,$.left+40,$.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(sg,{game:Y.game}),m("span",{className:"\
nm",children:[a("b",{children:Y.title}),a("small",{children:Y.sub})]}),mp(Y.state),Z<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",Z+1]}):null]},Y.key))},"list"),e.length||t.length?null:a("p",
{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],Q=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),type:"button",children:[
a(D,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search your games",onChange:o(Y=>x(Y.target.
value),"onChange"),onKeyDown:o(Y=>{Y.key==="Enter"&&R[0]&&(Y.preventDefault(),U(R[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"cs-b-sw-list",children:R.
map(Y=>m("button",{className:"cs-b-game",onClick:o(()=>U(Y.id),"onClick"),role:"menuitem",type:"button",children:[a(sg,{game:Y}),m("span",{className:"nm",children:[a("b",{children:Y.title}),a("small",
{children:PA(Y)})]}),a("span",{className:"go",children:"Start editing"})]},Y.id))},"shelf"),R.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:S?"No game by that name.":"Every game is al\
ready open above."},"none"),z?a("p",{className:"cs-b-sw-foot",children:z},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:w,children:[m("button",{"aria-expanded":u,"aria-haspopup":"menu","ar\
ia-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?M():h(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(D,{name:"chevron-down",size:14})]}),
v?a("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:A.filter(Y=>Y.state?.waiting).map(Y=>Y.title).join(", "),type:"button",children:`${v} needs you`}):E?m("span",{className:"cs-b\
-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):K?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":f==="library"?"Edit a \
game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:C,role:"menu",children:[...f==="library"?Q:H,B]}):null]})}o(ag,"BuildSwitcher");var fp=126,lg=560;function TA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(TA,"shelfOrder");function _A(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(_A,"labelNote");function IA(e,t,n){let r=Math.max(1,Math.floor((e+26)/fp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(IA,"shelfFit");function cg({entries:e,others:t,onSelect:n,onAll:r}){let s=G(
null),[i,l]=N({width:5*fp,height:lg});_(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(u.clientWidth-48,8*fp),height:u.clientHeight}),
"measure");return h(),Kt(h,u)},[]);let c=TA(e);if(!c.length||i.height<lg)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,IA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(xs,{game:u.game,label:`${u.title}, ${u.sub}`,note:_A(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),m("small",{
children:[mp(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(cg,"CartShelf");var ys={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function Xt({ctx:e,href:t,children:n,variant:r="link"}){return m(j,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(D,{name:"link-external",size:12})]})}o(Xt,"ExternalLink");function dg({command:e}){return m("div",{style:{...Kd.row,gap:4},children:[a("code",{className:"font-mono",style:Kd.code,children:e}),
a(Qo,{appearance:"icon",label:"Copy command",text:e})]})}o(dg,"CommandLine");async function Zt(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
O.notify({kind:"info",message:s?n:t})}}o(Zt,"revealOrCopy");var DA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},OA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},GA=new Map(Object.entries(OA).flatMap(([e,t])=>t.map(n=>[n,e]))),pg=o(e=>DA[GA.get(String(e??"").toLowerCase())]??null,"providerBrand");var LA=[`${q}-session`,"page-art"];function So(e=null){let{data:t}=ye({queryKey:LA,queryFn:o(()=>e(rf,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(So,"usePageArt");function ug(e){let t=So()?.logos,n=pg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(ug,"useProvider\
Logo");var mg="gameJobs",Mi=xe(null),hp=new Set,Eo=xe({}),Co=xe(0),FA={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Lr=o(e=>FA[e?.
kind]??"Working…","jobLabel"),Ze=o(e=>e?.state==="running","running");function fg(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&gp(e,n.payload)}),t("plugin.hermretro.updates",()=>Co.set(Co.get()+1)))}o(fg,"watchJobs");function gp(e,t){let n=Eo.get()[t.id];Eo.set({...Eo.get(),[t.id]:t}),!Ze(t)&&n?.state!==
t.state&&(Co.set(Co.get()+1),zA(t),jA(e,t))}o(gp,"record");function zA(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Yn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Yn("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}o(zA,"removed");function jA(e,t){Or(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&O.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&O.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Gr(e,t.id))}o(jA,"settle");function Or(e){return Mi.get()===null&&
Mi.set(e.storage.get(mg,{})??{}),Mi.get()}o(Or,"started");function bp(e,t){e.storage.set(mg,t),Mi.set(t)}o(bp,"keep");function Gr(e,t){let{[t]:n,...r}=Or(e);bp(e,r)}o(Gr,"forget");function In(e){return Or(
e),ae(Mi)}o(In,"useStarted");async function en(e,t,n){let r=Hn();bp(e,{...Or(e),[r]:{method:t,params:n}}),hp.add(r);let s;try{s=await Ke(t,{...n,requestId:r})}catch(i){return i instanceof Kn||be(i).notLoaded?
(Gr(e,r),{error:Qe(i,"install games")}):{requestId:r}}finally{UA(e,r)}return s?.ok===!0&&s.job?(gp(e,s.job),{job:s.job}):(Gr(e,r),{error:s?.error||"The change could not start."})}o(en,"startJob");function UA(e,t){
hp.delete(t);let n=Or(e)[t];n&&bp(e,{...Or(e),[t]:{...n,sentAt:Date.now()}})}o(UA,"sent");function WA(e,t,n){return!hp.has(t)&&(Or(e)[t]?.sentAt??0)<n}o(WA,"couldSee");function Ko(e,t,n){let r=ze(),s=ae(
Eo),i=ae(Co),l=In(e),d=Object.keys(l??{}).some(u=>!s[u])||Object.values(s).some(Ze)||(n??[]).some(u=>Ze(u.job)),p=ye({queryKey:[q,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Ke(
ef,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.
jobs.map(b=>b.id)),h=p.data.askedAt??0,f=o(b=>!u.has(b)&&WA(e,b,h),"gone");for(let b of p.data.jobs)gp(e,b);for(let b of Object.keys(Or(e)))f(b)&&Gr(e,b);let g=Object.values(Eo.get()).filter(b=>Ze(b)&&
f(b.id));g.length&&(Eo.set(Object.fromEntries(Object.entries(Eo.get()).filter(([b])=>!g.some(x=>x.id===b)))),Co.set(Co.get()+1))},[p.data]),_(()=>{i&&(r.invalidateQueries({queryKey:[q,"games"]}),r.invalidateQueries(
{queryKey:[q,"gameBuildStatus"]}))},[i]),s}o(Ko,"useJobs");function Fr(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&Ze(r))??n}o(Fr,"jobFor");function Pi({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=N(null),[l,c]=N("");async function d(p){c("");try{let u=await Ke(cn,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Qe(u,"sign in"))}}return o(d,"signIn"),_(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),m("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?m(Ye,{children:[s.userCode?m(Ye,{children:[a("code",{children:s.userCode}),a(Qo,{label:"Copy code",text:s.userCode}),a(Xt,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(j,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(j,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):m(Ye,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),m(Xt,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):m(Ye,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(Xt,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(Pi,"GithubSetup");function hl({ctx:e,game:t,busy:n}){let[r,s]=N(!1),i=G(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),m(Ye,{children:[m(j,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(D,{name:"link-external",size:13}),"Share"]}),a(lt,{open:r,onOpenChange:s,children:r?a(QA,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(hl,"S\
hareButton");function hg(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(hg,"size");function xp({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>m("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(D,{name:l,size:14}):null,i]},s))})}o(xp,"Choices");
function ar({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(ar,"Row");function qA({game:e,report:t,github:n}){let r=_n(e,!0),s=So(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&hg(i.reduce((d,p)=>d+p.size,0))];return m("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(Jt,{disabled:!0,image:r,title:l}):a(D,{name:"game",size:36})}),m("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?m("strong",{children:[a(D,{name:"globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[a(D,{name:"shield",size:14}),
"No GitHub access"]})]})}o(qA,"GameSummary");function yp(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(yp,"setupProblem");function $A({files:e,changed:t,warnings:n}){let[r,s]=N(null),i=G(
null),l=r==="files"&&t?new Set(t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),m("div",{className:"cs-share-details",ref:i,children:[
m("div",{className:"cs-share-review",children:[e?m("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(D,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?m("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(D,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(ar,{name:d.path,children:m("code",{children:[l?.has(d.path)?"Changed · ":"",hg(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o($A,"ReviewDetails");function HA({ctx:e,result:t,close:n}){let r=t.settled||t;return m("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),m("code",{children:[r.path||r.repo," · v",r.version]}),m("div",{className:"cs-share-actions",children:[r.url?a(Xt,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{Zt(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(j,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(j,{onClick:n,children:"Done"})]})]})}o(HA,"Result");var YA={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function QA({ctx:e,game:t,close:n,opener:r}){let s=Ko(e,"share",[t]),i=In(e),[l,c]=N(()=>Object.keys(i||{}).find(ne=>i[ne].params.id===t.id&&[li,cn].includes(i[ne].
method))),d=s[l],[p,u]=N(()=>i?.[l]?.params.kind||(i?.[l]?.method===cn?"publish":"export")),h=p==="publish",[f,g]=N({mode:"source",format:"folder"}),[b,x]=N(null),[y,k]=N(!1),[w,C]=N(null),[A,v]=N(!1),
[E,K]=N(""),[S,R]=N(!1),[M,U]=N(0),T=G(0),P=o(()=>U(ne=>ne+1),"refresh"),B=!!(l&&(!d||Ze(d))),I=["installCli","installGit"].includes(d?.kind),L=d?.result&&!I?d.result:b?.settled?b:null;_(()=>{d?.state===
"failed"?(K(d.error?.error||"Try again."),c(null),k(!1),x(null)):I&&d?.state==="succeeded"?(c(null),P()):l&&!d&&!i?.[l]&&(c(null),K("Connection lost. Check the destination before retrying."))},[l,d,i,
I]);async function z(ne){let se=++T.current;R(!0),K("");try{if(h&&!ne){let Ne=await Ke(cn,{action:"status"});if(se!==T.current)return;if(!Ne?.ok)throw new Error(Ne?.error||"Could not check GitHub setu\
p.");if(C(Ne),!Ne.git||!Ne.gh){x(null);return}}let le=await Ke(li,{...f,id:t.id,kind:p,action:"review"});if(se!==T.current)return;if(!le||le.error){K(le?.error||"Could not review the game."),x(Ne=>Ne&&
{...Ne,review:null});return}h&&le.blocking?.some(yp)?v(!0):h&&le.github?.signedIn&&v(!1),x(le),k(!!(ne&&le.review))}catch(le){se===T.current&&K(Qe(le,"review the game"))}finally{se===T.current&&R(!1)}}
o(z,"review"),_(()=>(l||z(!1),()=>{T.current+=1}),[p,M]);function H(ne,se){T.current+=1,R(!1),K(""),k(!1),x(le=>le&&{...le,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(le=>({...le,
[ne]:se,...ne==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(ne)&&P()}o(H,"change");function Q(){v(!1),x(ne=>ne&&{...ne,blocking:ne.blocking?.filter(se=>!yp(
se))}),P()}o(Q,"signedIn");function Y(ne){ne!==p&&(x(null),C(null),v(!1),k(!1),u(ne))}o(Y,"tab");async function Z(ne){R(!0),K("");let se=ne!=="confirm",le=await en(e,se?cn:li,se?{action:ne,id:t.id}:{action:ne,
id:t.id,kind:p,review:b.review});R(!1),le.error?(K(le.error),k(!1),x(null)):c(le.job?.id||le.requestId)}o(Z,"begin");async function F(){try{let ne=await Ke(li,{action:"cancel",id:t.id,requestId:l});ne?.
ok||K(ne?.error)}catch(ne){K(Qe(ne,"cancel sharing"))}}o(F,"cancel");async function $(){let ne=await e.os.pickOpenPath({directories:!0,title:"Export destination"});ne&&H("destination",ne)}o($,"browse");
function V(ne,se,le,Ne){let He=(y&&se!=="bump"?le:f[se])??le??"";return a(ar,{name:ne,children:se==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[a("input",{"aria-labe\
l":ne,value:He,onChange:Le=>H(se,Le.target.value)}),m("button",{type:"button",onClick:()=>{$()},children:[a(D,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:He}):Ne?a("select",{"aria-l\
abel":ne,value:He,onChange:Le=>H(se,Le.target.value),children:Ne.map(Le=>a("option",{value:Le,children:Le},Le))}):a("input",{"aria-label":ne,value:He,maxLength:se==="changes"?300:void 0,onChange:Le=>H(
se,Le.target.value)})})}o(V,"field");let ie=b?.manifest,ee=[...new Set([b?.github?.login,...w?.accounts||[]].filter(Boolean))],Ae=b?.blocking||[],we=h&&w&&(!w.gh||!w.git||A),W=we?Ae.filter(ne=>!yp(ne)):
Ae,te=b?.warnings?.find(ne=>ne.code==="PUBLIC_HISTORY"),re=(b?.warnings||[]).filter(ne=>ne.code!=="PUBLIC_HISTORY"),Ee=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publ\
ish",ve=f.format==="zip"?"Export ZIP":"Export folder",Ge=b?.review&&(!h||y);function de(ne){r.current?.isConnected&&(ne.preventDefault(),r.current.focus({preventScroll:!0}))}return o(de,"restoreFocus"),
m(ct,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",onCloseAutoFocus:de,children:[m(st,{children:[a(it,{children:"Share game"}),!L&&!B?m(Ye,{children:[a(xp,{label:"\
Destination",value:p,change:Y,choices:[["export","Export","desktop-download"],["publish","GitHub","github"]]}),a("span",{children:h?"Publish your files to a public repository using GitHub CLI.":"Save \
your game as a folder or ZIP file without uploading it."})]}):null]}),L?a(HA,{ctx:e,result:L,close:n}):B?m("div",{className:"cs-share-result",role:"status",children:[YA[d?.step]||"Connecting…",d&&!I&&
["starting","checking"].includes(d.step)?a(j,{variant:"outline",onClick:()=>{F()},children:"Cancel"}):null,E]}):m(Ye,{children:[m("div",{className:"cs-share-body",children:[a(qA,{game:t,report:b,github:h}),
a(ar,{name:"Contents",children:y?a("strong",{children:f.mode==="source"?"Source":"Game only"}):a(xp,{label:"Contents",value:f.mode,change:ne=>H("mode",ne),choices:[["source","Source"],["game","Game on\
ly"]]})}),ie?a(ar,{name:"ROM",children:a("code",{children:b.rom||"Not included"})}):null,h?we?m(Ye,{children:[w.git&&w.gh&&ee.length?a(ar,{name:"Account",children:m("select",{"aria-label":"Account",value:"",
onChange:ne=>H("account",ne.target.value),children:[a("option",{value:"",disabled:!0,children:"Choose account"}),ee.map(ne=>a("option",{value:ne,children:ne},ne))]})}):null,a(Pi,{ctx:e,setup:w,install:Z,
refresh:Q})]}):b?.github?.signedIn?m(Ye,{children:[ee.length>1&&!y?V("Account","account",b.github.login,ee):m(ar,{name:"Account",children:["@",b.github.login]}),b.published||y?a(ar,{name:"Repository",
children:a("code",{children:b.repo.name})}):V("Repository","repo",b.repo.name),V("License","license",b.licence,b.licenses),V("Copyright","copyright",b.copyright),b.published?V("Version bump","bump","p\
atch",["patch","minor","major"]):null,V("Changelog","changes",b.changes||f.changes),b.published?m("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].
map(ne=>a(ar,{name:"v"+ne.version,children:m("code",{children:[ne.commit.slice(0,8)," · ",ne.source?"Source":"Game only"]})},ne.commit))]}):null]}):null:m(Ye,{children:[a(ar,{name:"Format",children:a(
xp,{label:"Format",value:f.format,change:ne=>H("format",ne),choices:[["folder","Folder"],["zip","ZIP"]]})}),V("Destination","destination",b?.destination),V("Name","name",b?.name)]}),E?a("div",{role:"a\
lert",children:E}):null,W.map((ne,se)=>a("div",{role:"alert",children:ne.message},se)),te?a("div",{className:"cs-share-warn",children:te.message}):null,b?.removed?.length?m("details",{open:!0,children:[
m("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.map(ne=>a("div",{children:ne},ne))]}):null,ie||re.length?a($A,{files:ie,changed:h&&b.changed,warnings:re}):null]},
p),m("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>k(!1):n,children:y?"Back":"Cancel"}),we?a("button",{type:"button",disabled:S,onClick:P,children:"Check again"}):
m("button",{type:"button",className:"cs-share-primary",disabled:S||h&&b?.github?.signedIn&&!f.changes?.trim()&&!E,onClick:()=>Ge?void Z("confirm"):void z(!0),children:[a(D,{name:h?"cloud-upload":"desk\
top-download",size:15}),S?"Checking…":Ge?h?Ee:ve:h?"Review upload":"Review export"]})]})]})]})}o(QA,"SharePanel");var gg=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
g-overlay].cs-share-overlay{
backdrop-filter:blur(2px);background:color-mix(in srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none\
;
max-height:calc(100% - 32px);inset:50% auto auto 50%;translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-prim\
ary);
font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:co\
lumn;
gap:0;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px s\
olid
var(--ui-stroke-secondary)}.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${Ue};margin:0;text-transform:upperca\
se;
color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-s\
hare-options{
display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;just\
ify-content:center;
align-items:center;gap:7px;font:700 11px/1.3 ${J};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secon\
dary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${Ue};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${J};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${J};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${Ue};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
hare-path{
width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-\
secondary);
border-radius:0;font:12px/1.4 ${J};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:sti\
cky;
top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var\
(--ui-accent)}
.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${J}}.cs-s\
hare-actions{
justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid var(--ui-stroke-secondary)}.cs-share-actions button,.cs-share-path button{color:var(--ui-text-secondary);border:1px sol\
id
var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.cs-share-path button{height:32px;padding:0 8px}.cs-share-actions button:hover,.cs-share-path button:hover{background:var(-\
-ui-bg-quaternary);
color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${Ue};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-act\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var bg=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${J};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart
.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${Ue};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${J};gap:4px 12px;min-height:18px}.cs-gst{align-item\
s:center;
display:inline-flex;font:700 10px/1 ${J};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{\

color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${J};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform\
:uppercase}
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${J};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var xg=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${J};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text\
-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function lr(e,t={},n){try{return await Ke(Qm,{action:e,...t},n)}catch(r){return{ok:!1,error:Qe(r,"install on your Chromatic")}}}o(lr,"askDevice");var wp=xe(0),vp=xe(0),Ti=new Map,VA=["scanning","dispatching","flashing"],JA={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},XA=o(
()=>wp.set(wp.get()+1),"followFlashes"),yg=o(()=>vp.set(vp.get()+1),"forgetDeviceStatus");function wg(e){e?.requestId&&Ti.set(e.requestId,bn(e)?"following":"told"),XA()}o(wg,"followFlash");var bn=o(e=>!!e&&
e.phase!=="settled","writing");function gl(e){return bn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":JA[e?.outcome]??null}o(gl,"flashLabel");function vg(e){e.outcome===
"succeeded"?O.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&O.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(vg,"tell");function ZA(e){for(let t of e){let n=Ti.get(t.requestId);bn(t)?n!=="told"&&Ti.set(t.requestId,"following"):n==="following"&&(Ti.set(t.requestId,"told"),vg(t))}}o(ZA,
"observe");function kp(e){let t=ze(),n=ae(wp),r=ae(vp),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=ye({queryKey:[q,"deviceInstall",r],queryFn:o(()=>lr("status"),"queryFn"),enabled:n>
0||s.some(bn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(bn)||VA.includes(u?.session?.state)||s.some(bn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{ZA(l),l.some(p=>p.phase==="\
settled"&&Ti.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[q,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await lr("check",{game:p.id});u.ok!==!0?O.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?O.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&vg(u.record),t.invalidateQueries({queryKey:[
q,"games"]}),i.refetch?.()},"check")}}o(kp,"useDeviceOps");function kg(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(kg,"Art");function Ag({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(Xt,{ctx:e,href:ys.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Ag,"Footer");function bl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(bl,"PageHead");function ws({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=N(!1);return a(St,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(j,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(D,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(ws,"AsyncButton");function Sg({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(j,{onClick:o(()=>{Zt(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Sg,"GamesFolder");function vt({children:e}){return a("p",{className:"cs-lede",children:e})}o(vt,"Lede");function Eg({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Eg,"Chip");
function zr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(zr,"Small");function Cg({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Cg,"Facts");var No=xe(null),Kg=o(()=>ae(No),"useFlash"),eS={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function xl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?eS[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(xl,"installBlocked");var Ap=o(e=>No.get()===e,"current");function vs(e,t){let n={...e,...t};return No.set(n),n}o(vs,"show");async function _i(e,t){let n=vs({surface:t,game:e},{step:"finding"}),r=await lr(
"devices",{game:e.id},12e4);if(!Ap(n)){r.session&&lr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?vs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(No.set(null),O.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=vs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Sp(i,s[0].choice)}o(_i,"startFlash");async function Sp(e,t){let n=vs(e,{step:"reading"}),r=await lr("confirm",{session:e.session,choice:t});if(Ap(n)){if(r.ok!==!0){
yl(),O.notify({kind:"error",message:r.error||"The game could not be read."});return}vs(n,{step:"confirm",facts:r})}}o(Sp,"chooseDevice");async function Ng(e){let t=vs(e,{step:"sending"}),n=await lr("f\
lash",{session:e.session,confirm:e.facts.confirm});Ap(t)&&No.set(null),wg(n.record),n.ok!==!0&&O.notify({kind:"error",message:n.error||"Install failed."})}o(Ng,"confirmFlash");function yl(){let e=No.get();
!e||e.step==="sending"||(No.set(null),e.session&&lr("cancel",{session:e.session}))}o(yl,"closeFlash");var tS=36e5;function Bg(e){let t=ze();ye({queryKey:[q,"gameUpdates",e],queryFn:o(async()=>{let n=await Ke(Jm,{});return n&&t.invalidateQueries({queryKey:[q,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:tS,refetchOnWindowFocus:!1,retry:!1})}o(Bg,"useUpdateCheck");function Rg(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}o(Rg,"updateLabel");var Pg="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Mg={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function nS(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Mt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>Ht(e,t,og(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:o(()=>Ht(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:o(()=>Ht(e,t,Bi(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${ke} shows it beside \
the chat when it is built.`,run:o(()=>Ht(e,t,Bi(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:o(()=>n(t.id),"run")}}o(nS,"primaryAction");function rS(e,t,n,r){
let s=t.install,i=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!s&&t.source&&i)return[r("tools","Build ROM",()=>n.build(t))];if(!s||!n)return[];let l=s.previous,c=l?.mode&&l.mode!==
s.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,d=[l?.version,c].filter(Boolean).join(" · "),p=s.origin?.startsWith("https://github.com/")?s.origin.replace(/\.git$/,""):
null;return[s.mode==="game+source"&&i?r("tools","Build ROM",()=>n.build(t)):null,s.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||s.local?r("cloud-download",s.local?"Impor\
t another version":s.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&s.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):null,p?r("history","Version\
 history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(s.branch||"HEAD"))):null,s.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("history",d?`Go back to ${d}`:"Go ba\
ck",()=>n.goBack(t)):null,s.repair?r("refresh","Reinstall",()=>p||s.local?n.preview(t):n.reinstall(t)):null]}o(rS,"changeRows");function oS({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:i,hardwareOn:l,
onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:h}){let[f,g]=N(!1),[b,x]=N(!1),y=G(null),k=t.displayTitle||t.title,w=nS(e,t,u),C=!["failed","unbuilt","romChanged"].includes(t.state),A=t.card??null,
v=n?.cover??t.cover,E=A?.complete&&(t.imageVersion?v:!0),K=!Mt(t),S=xl(t,{hardwareOn:l,busy:r});_(()=>{if(!f)return;let T=o(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],
"items"),P=o(I=>{y.current&&!y.current.contains(I.target)&&g(!1)},"onDown"),B=o(I=>{if(I.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(I.key==="ArrowDown"||I.key===
"ArrowUp"){let L=T(),z=L.indexOf(document.activeElement);I.preventDefault(),L[(z+(I.key==="ArrowDown"?1:L.length-1))%L.length]?.focus?.()}},"onKey");return T()[0]?.focus?.(),window.addEventListener("m\
ousedown",P),window.addEventListener("keydown",B),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",B)}},[f]);let R=o(async T=>{g(!1),x(!0);try{await T()}finally{x(!1)}},
"run"),M=o((T,P,B,{disabled:I=!1,why:L}={})=>m("button",{disabled:I,onClick:o(()=>{R(B)},"onClick"),role:"menuitem",title:L,type:"button",children:[a(D,{name:T,size:13}),a("span",{children:P}),L&&I?a(
"em",{children:L}):null]},P),"item"),U=[...rS(e,t,s,M),t.state==="changed"&&t.webExport?M("play","Play last build",()=>u(t.id)):null,C?M("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!S,
why:S??void 0}):null,i?.outcome==="unknown"&&d?M("question","Check",()=>d(t)):null,K?M("comment-discussion","Open its chat",()=>Ht(e,t)):null,K&&!E&&h?M("sparkle",v?"Finish card":"Make cover art",()=>h(
t)):null,t.projectRoot?M("folder-opened","Show in folder",()=>Zt(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?M("trash","Delete",()=>p(t),{disabled:r,
why:r?"Busy":void 0}):null,a(Br,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:M}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:y,children:[a(St,{label:w.title,children:m(
"button",{className:`main ${w.tone??"solid"}`,disabled:r||b||w.disabled===!0,onClick:o(()=>{R(w.run)},"onClick"),type:"button",children:[a(D,{name:w.icon,size:13}),w.label]})}),a("button",{"aria-expan\
ded":f,"aria-haspopup":"menu","aria-label":`More for ${k}`,className:`caret ${w.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:a(D,{name:"chevron-down",size:12})}),f&&
!r?a("div",{"aria-label":`${k} actions`,className:"cs-gmenu",role:"menu",children:U}):null]})}o(oS,"GameActions");function sS({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?
m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o(sS,"LayoutTag");function iS({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(iS,"DuplicateTag");var aS={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function lS({game:e,job:t,deviceOp:n}){if(Ze(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),Lr(t)]});let r=gl(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return bn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",Rg(e.install.update)):r?s(aS[n.outcome]??"bad",r):null}o(lS,"ChangeTag");function Tg({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[h,f,g]=Dr(t),b=t.displayTitle||t.title,x=t.card??null,y=Ze(n)||bn(s),k=!["unbuilt","failed","romChanged"].includes(t.state),w=k&&!y,[C,A]=Mg[t.state]??
(t.state==="unchecked"?[]:Mg.unbuilt),v=A?rg(t,{kind:!1}):[],E=v[v.length-1];return m("article",{className:"cs-gcard",children:[a(Jt,{disabled:!w,image:f,imageRef:h,pending:g,label:w?`Play ${b}`:b,note:k?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:w,title:b}),m("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:v.join(" · "),children:[A?m("span",{className:`cs-gst ${C}`,children:[a("i",
{}),A]}):null,a("span",{children:E}),a(lS,{deviceOp:s,game:t,job:n}),a(sS,{layout:t.layout}),a(iS,{folders:t.duplicateId})]})]}),m("div",{className:"cs-game-actions",children:[a(oS,{ctx:e,game:t,image:f,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(hl,{ctx:e,game:t,busy:y})]})]})}o(Tg,"GameCard");var jr=xe(null),cS={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function Ig(e){let t={
game:e,plan:null};jr.set(t);let n;try{n=await Ke(ii,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Qe(r,"delete games")}}if(jr.get()===t){if(n?.ok!==!0){jr.set(null),O.notify({kind:"error",message:n?.
error||"The game could not be read."});return}jr.set({game:e,plan:n})}}o(Ig,"askDelete");var _g=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function dS(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:cS[e.code]??"Not now"}o(dS,"why");function Dg({ctx:e}){let t=ae(jr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{jr.
set(null);let c=await en(e,ii,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&O.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=dS(l,n);return a(j,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[_g(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):_g(l.part,
n.choices.length===1)},l.part)}):[];return a(lt,{open:!!t,onOpenChange:o(l=>{l||jr.set(null)},"onOpenChange"),children:t?m(ct,{className:"cs-delete",children:[a(st,{children:a(it,{children:`Delete ${r}\
?`})}),n?null:a(Xe,{quiet:!0,children:"Reading the game…"}),a(zt,{children:[...i,a(j,{onClick:o(()=>jr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(Dg,
"DeleteDialog");var Og=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function pS(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(pS,"lastFlashedLine");function wl({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(wl,"Fact");function vl({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(vl,"Notes");function uS(e){if(e.step==="finding")return a(Xe,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(vl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:o(()=>{Sp(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:Og(t)},t.choice))}),a(vl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(wl,{label:"Version",value:t.version??"—"}),a(wl,{label:"Device",value:Og(t.device)}),
a(wl,{label:"ROM size",value:wt(t.sizeBytes,{unit:"KB"})}),a(wl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:pS(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(vl,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(Xe,{children:"Re\
ading the game…"}),a(vl,{diagnostics:e.diagnostics})]})}o(uS,"body");function mS(e){let t=a(j,{disabled:e.step==="sending",onClick:yl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:o(()=>{_i(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step==="sendin\
g",onClick:o(()=>{Ng(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(mS,"actions");function Ep({surface:e}){let t=Kg(),n=!!(t&&t.surface===e);return a(lt,{open:n,onOpenChange:o(
r=>{r||yl()},"onOpenChange"),children:n?m(ct,{className:"cs-flash",children:[a(st,{children:a(it,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),uS(t),a(zt,{children:mS(t)})]}):null})}
o(Ep,"FlashDialog");function fS(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(fS,"blocker");var hS=60,Gg=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function gS(e,t){return[...e].length>hS?"Too long":t.some(n=>Gg(n)===Gg(e))?"Taken":null}o(gS,"titleBlocker");var bS=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Cp({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Cp,"List");function xS({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Cp,{items:[...e.deleted,...n?[bS(n,"chat")]:[]],title:"Deleted"}),a(Cp,{items:e.replaced,title:"Replaced"}),a(Cp,{items:e.added,title:"Added"})]})}
o(xS,"Changes");function Lg({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,h]=N(()=>new Set);_(()=>h(new Set),[e]),_(()=>Vo("game\
s.removed",C=>{C?.left&&h(A=>new Set(A).add(C.id))}),[]);let f=o(()=>{i(null),r()},"close"),g=o(C=>{i(null),n(C)},"choose"),b=o(async()=>{let C={plan:null};i(C);let A;try{A=await Ke(ii,{action:"plan",
id:l.id})}catch(v){A={ok:!1,error:Qe(v,"overwrite games")}}if(A?.ok!==!0){f(),O.notify({kind:"error",message:A?.error||"The game could not be read."});return}i(v=>v===C?{plan:A}:v)},"overwrite"),x=o(()=>[
a(st,{children:a(it,{children:`You already have ${l.title}`})},"head"),a(zt,{children:[a(j,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let C=p?fS(
p):null;return[a(st,{children:a(it,{children:`Overwrite ${l.title}?`})},"head"),p?a(xS,{changes:d,plan:p},"changes"):a(Xe,{quiet:!0,children:"Reading the game…"},"reading"),a(zt,{children:[a(j,{disabled:!p||
!!C,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:C??void 0,variant:"destructive",children:C?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:C})]}):"Overwrite"},"overwrite"),a(j,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),k=o(()=>{let C=s.title.trim(),A=gS(C,c.taken.filter(K=>!u.
has(K.id)).map(K=>K.title)),v=!!C&&!A,E=o(()=>{v&&g({choice:"rename",holder:l.id,title:C})},"submit");return[a(st,{children:a(it,{children:"Rename"})},"head"),a(Ca,{"aria-label":"Title",autoFocus:!0,onChange:o(
K=>i({title:K.target.value}),"onChange"),onFocus:o(K=>K.target.select(),"onFocus"),onKeyDown:o(K=>{K.key==="Enter"&&!K.nativeEvent?.isComposing&&(K.preventDefault(),E())},"onKeyDown"),value:s.title},"\
title"),a(zt,{children:[a(j,{disabled:!v,onClick:E,size:"sm",title:A??void 0,variant:"default",children:A?m("span",{children:["Rename",a("em",{className:"cs-why",children:A})]}):"Rename"},"rename"),a(
j,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(lt,{open:!!(t&&d),onOpenChange:o(C=>{C||f()},"onOpenChange"),children:t&&d?a(ct,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?k():y(),"shown")()}):null})}o(Lg,"ConflictDialog");var cr="game+source",Fg=o(e=>e.version&&"v"+e.version,"version"),Np=o(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),zg=o(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Kp=o(e=>e.filter(Boolean).join(" · "),"join"),kl=o(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function jg({game:e,library:t}){let n=So(),
r=_n(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(Jt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}o(jg,"Cart");function Bo({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(Bo,"Row");function Ug({game:e,library:t}){return m("div",{className:"\
cs-share-game",children:[a(jg,{game:e,library:t}),m("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Kp([e.author,Fg(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Kp([zg(e),Np(e),e.licence])})]})]})}o(Ug,"Hero");function yS({report:e}){let[t,n]=N(!1);if(!e?.ok)return null;let r=e.files??[];return m(Ye,{children:[m("div",{
className:"cs-share-review",children:[m("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(D,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:kl(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(s=>m("div",{className:"dl-fs",children:[a(D,{name:"file",size:14}),a("span",{children:s.path}),a("code",{children:kl(s.size)})]},s.path))}):
null]})}o(yS,"Files");function Wg({answer:e,mode:t,setMode:n,edit:r,account:s,busy:i}){let{source:l,modes:c,rom:d,local:p}=e,u=c[t],h=["game",cr].filter(x=>c[x]?.ok),f=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[cr]?.ok&&!d))],g=[...new Set(f.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return m(Ye,{children:[m("div",{className:"\
dl-origin",children:[a(D,{name:p?"file-zip":b?"github":"link",size:17}),a("span",{children:p?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),p?null:m("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:p?"Change":"Edit"})]}),a(Ug,{game:e}),h.length?a(Bo,{name:"Contents",children:h.length===1?a("div",{className:"dl-label",children:h[0]===
"game"?"Game only":"Source"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:h.map(x=>a("button",{disabled:i,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,a(Bo,{name:"ROM",children:d?m("div",{className:"dl-label",children:[a(D,{name:"check",size:15}),d.path," · ",kl(d.sizeBytes)]}):a("code",{children:"Not built"})}),
t===cr&&e.project?a(Bo,{name:"Project",children:a("code",{children:e.project})}):null,p?null:a(Bo,{name:b?"GitHub account access":"Connection",children:m("div",{className:"dl-yes",children:[a(D,{name:"\
shield",size:15}),b?s?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===cr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(yS,{report:u}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(x=>a("li",{children:x},x))}):null]})}o(Wg,"PackageDetails");function qg({answer:e,mode:t,
result:n}){let r=t===cr;return m("div",{className:"dl-hero",children:[a(jg,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Kp([Fg(e),r?Np(e):zg(e),kl(e.modes[t].size)])}),m("div",{className:"\
dl-status",children:[a(D,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}o(qg,"Ready");function $g({game:e,approval:t}){return m(Ye,
{children:[a(Ug,{game:{...e,...t},library:e}),a(Bo,{name:"Imported from",children:a("code",{children:t.origin})}),a(Bo,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(Bo,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Np(t)})}),m("div",{className:"dl-warn",children:[a(D,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}o($g,"BuildDetails");var wS=64*1024*1024,Bp=192*1024;function Hg(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}o(Hg,"selected");async function vS(e){let t=[...e.items??[]].map(s=>s.webkitGetAsEntry?.());
if(!t.some(s=>s?.isDirectory))return Hg(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(s,i){let l=i+s.name;if(s.isFile){let d=await new Promise((p,u)=>s.
file(p,u));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=s.createReader();for(;;){let d=await new Promise((p,u)=>c.readEntries(p,u));if(!d.length)return;
for(let p of d)await r(p,l+"/")}}return o(r,"visit"),await r(t[0],""),n}o(vS,"dropped");async function kS(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}o(kS,"encode");async function Yg(e,t,n,r){let s=await e;if(!s.length)throw new Error("The folder is empty.");let i=s[0].path.includes("/");if(!i&&s.length!==1)throw new Error(
"Choose one game at a time.");let l=s.reduce((f,{file:g})=>f+g.size,0);if(l>wS||s.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],p=0,u=0;async function h(){if(!n())throw new Error("\
Cancelled");let f=await Ke(Vn,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!f?.ok)throw new Error(f?.error||"Choose the game again.");u+=p,n()&&r(Math.round(100*u/(l||1))),d=[],p=0}o(h,"flus\
h");try{for(let{file:f,path:g}of s)for(let b=0;b<f.size||b===0;b+=Bp){if(!n())return null;let x=f.slice(b,b+Bp);(p+x.size>Bp||d.length>=64)&&await h(),d.push({path:g,offset:b,data:await kS(x)}),p+=x.size}
return d.length&&await h(),n()?await Ke(Vn,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&Ke(Vn,{action:"discard",requestId:t}).catch(()=>{})}}o(Yg,"transferF\
iles");function Qg({select:e}){let t=G(null),n=G(null),r=o(s=>{s.target.files.length&&e(Hg(s.target.files)),s.target.value=""},"change");return m("div",{className:"dl-drop",onDragOver:s=>s.preventDefault(),
onDrop:s=>{s.preventDefault(),e(vS(s.dataTransfer))},children:[a(D,{name:"folder-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),a(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),a("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),m("div",{className:"dl-buttons",children:[m(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[a(D,{name:"file",size:15}),"Choose file"]}),m("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[a(D,{name:"\
folder",size:15}),"Choose folder"]})]})]})}o(Qg,"Import");function AS(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}o(AS,"origin");var Vg=o(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),Jg=o(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Ii({icon:e,children:t,...n}){return m("button",{className:"cs-share-primary",...n,children:[a(D,{name:e,size:16}),t]})}o(Ii,"Primary");function Xg({ctx:e,initial:t,close:n,
jobs:r,games:s,onPlay:i,onReview:l}){let[c,d]=N(!!(t.game?.install?.local&&!t.build)),[p,u]=N(()=>AS(t.game)),[h,f]=N(null),[g,b]=N(null),[x,y]=N(null),[k,w]=N("game"),[C,A]=N(!1),[v,E]=N(null),[K,S]=N(
null),[R,M]=N(!1),[U,T]=N(!1),[P,B]=N(null),[I,L]=N(t.build?t.game:null),[z,H]=N(null),Q=G(0),Y=In(e),Z=r[P],F=Z?.state==="succeeded"&&Z.result?.id?Z.result:null,$=Vg(x),V=s.find(pe=>pe.id===($?.id??x?.
conflict?.holder.id)),ie=Object.values(r).find(pe=>pe.kind==="install"&&pe.game===x?.id&&Ze(pe)),ee=U||Ze(Z)||!!(P&&!Z&&Y[P]),Ae=ee||!!ie||V&&Ze(Fr(r,V)),we=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(
Z?.error?.code),W=$&&$.commit===x.commit&&(x.local||$.ref===x.source.ref)&&$.mode===k,te=W&&($.repair??V?.install?.repair),re=W&&!te,Ee=c?"Import":"Download",ve=te?"Restore ROM":re?"Installed":$?.mode===
k?"Update":Ee+(k===cr?" source":" game"),Ge=F&&!I,de=F?.playable===!0,ne=I?"Allow build?":Ge?(de?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function se(){Q.current++,A(!1),E(null),
y(null),f(null),b(null),S(null),B(null),l(null)}o(se,"reset");async function le({selection:pe,access:Fe=null,build:Pe,chooseAccount:sn=!1}={}){se();let an=Q.current,Nt=o(()=>an===Q.current,"active");A(
!0),f(Fe);try{if(sn){let ot=await Ke(Vn,{action:"accounts"});if(!Nt())return;ot?.accounts?.length?b(ot.accounts):S({message:ot?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}
let ue=Pe?{action:"buildPreview",id:Pe.id}:{previewLink:p.trim(),...Fe?{account:Fe}:{}},rt=pe?await Yg(pe,Hn(),Nt,E):await Ke(Vn,ue,66e4);if(!Nt())return;if(rt?.ok)if(Pe)H(rt.approval);else{let ot=Vg(
rt),En=t.source&&ot&&ot.id===t.game.id&&!rt.local?cr:ot?.mode??"game";w(rt.modes[En]?.ok?En:rt.modes.game?.ok?"game":cr),y(rt),l(rt.id)}else{let ot=ue.previewLink&&ue.previewLink.length<=2048&&rt?.code===
"BAD_PARAMS";S({message:ot?"Reload HermRetro to preview this game.":Jg(rt),code:rt?.code})}}catch(ue){Nt()&&S({message:pe?ue.message:Qe(ue,"read game links")})}finally{Nt()&&A(!1)}}o(le,"preview"),_(()=>(t.
build?le({build:t.game}):p&&le(),()=>{Q.current++}),[]),_(()=>{(Z?.state==="needsChoice"||Z?.state==="succeeded"&&(!F||I))&&n()},[Z?.state]);async function Ne(pe){if(ee)return;if(!I&&x.conflict&&!pe){
M(!0);return}M(!1),T(!0),S(null);let Fe=I?{action:"build",id:I.id,approval:z}:{reviewedSource:x.source,commit:x.commit,mode:k,title:x.title,identity:x.id,...$?{holder:$.id,reviewedMode:!0}:{},...pe?{conflict:pe}:
{}},Pe=await en(e,ai,Fe);T(!1),Pe.error?S({message:Pe.error}):B(Pe.job?.id??Pe.requestId)}o(Ne,"start");async function He(){if(!ee||I)return n();if(Ze(Z))try{let pe=await Ke(ai,{action:"cancel",requestId:Z.
id,game:Z.game});pe?.ok?n():S({message:Jg(pe)})}catch(pe){S({message:Qe(pe,"cancel download")})}}o(He,"cancel");function Le(pe){se(),d(pe)}o(Le,"tab");function qe(pe){se(),u(pe)}o(qe,"change");function oe(){
n(),de?i(F.id):Ht(e,{id:F.id,source:!0})}o(oe,"finish");function fe(){let pe=s.find(Fe=>Fe.id===F.id)??{...x,id:F.id};L(pe),le({build:pe})}o(fe,"build");let _e=K?.message||Z?.error?.error,Se=/^(ssh:\/\/|[^/]+@)/.
test(p.trim()),$e=C&&v!==null&&v<100?"Importing "+v+"%":"Reading…";return a(lt,{open:!0,onOpenChange:pe=>{pe||n()},children:m(ct,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:pe=>{pe.preventDefault(),t.opener?.focus?.()},children:[m(st,{children:[a(it,{children:ne}),!Ge&&!I?m("div",{className:"cs-share-options",children:[m("button",{disabled:ee,
"aria-pressed":!c,onClick:()=>Le(!1),children:[a(D,{name:"github",size:16}),"GitHub"]}),m("button",{disabled:ee,"aria-pressed":c,onClick:()=>Le(!0),children:[a(D,{name:"folder-opened",size:16}),"Impor\
t"]})]}):null]}),m("div",{className:"cs-share-body",children:[I?z?a($g,{game:I,approval:z}):null:Ge?a(qg,{answer:x,mode:k,result:F}):x?a(Wg,{answer:x,mode:k,setMode:w,edit:se,account:h,busy:ee}):c?C?null:
a(Qg,{select:pe=>le({selection:pe})}):m("div",{className:"dl-link-entry",children:[a("h3",{children:"Game link"}),m("div",{className:"dl-origin",children:[a(D,{name:"link",size:15}),a("input",{"aria-l\
abel":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,onChange:pe=>qe(pe.target.value),onKeyDown:pe=>{pe.key==="Enter"&&p.trim()&&!C&&le()}}),p?a("button",{"aria-label":"\
Clear link",onClick:()=>qe(""),children:a(D,{name:"close",size:15})}):null]}),m("div",{className:"dl-yes dl-access",children:[a(D,{name:"shield",size:15}),Se?"SSH":h?"@"+h:"No GitHub account access"]}),
g?m("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),a("div",{className:"dl-buttons",children:g.map(pe=>m("button",{className:"dl-browse",onClick:()=>le({access:pe}),children:[
"@",pe]},pe))})]}):null]}),C&&(c||I)?a("p",{role:"status",children:$e}):null,ie&&!ee?a("p",{role:"status",children:Lr(ie)}):null,_e?a("p",{role:"alert",children:_e}):null]}),m("div",{className:"cs-sha\
re-actions",children:[a("button",{disabled:ee&&!Ze(Z),onClick:He,children:Ge?"Done":I?ee?"Close":"Not now":"Cancel"}),ee&&!I?a("button",{onClick:n,children:"Hide"}):null,I?a(Ii,{icon:"tools",disabled:!z||
ee,onClick:()=>Ne(),children:ee?"Building…":"Allow build"}):Ge?m("div",{className:"dl-buttons",children:[de?null:m("button",{onClick:fe,children:[a(D,{name:"tools",size:15}),"Build ROM"]}),a(Ii,{icon:de?
"play":"folder-opened",onClick:oe,children:de?"Play":"Open project"})]}):we?a(Ii,{icon:"refresh",onClick:()=>c?se():le(),children:c?"Choose again":"Preview again"}):x?a(Ii,{icon:"cloud-download",disabled:Ae||
re||!x.modes[k]?.ok,onClick:()=>Ne(),children:ee?Lr(Z):ve}):c?null:m("div",{className:"dl-buttons",children:[K?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>le({chooseAccount:!0}),children:"Use GitH\
ub account"}):null,a(Ii,{icon:"arrow-right",disabled:C||!p.trim(),onClick:()=>le(),children:C?$e:"Preview"})]})]}),x?.conflict?a(Lg,{conflict:x.conflict,mode:R?k:null,onChoose:Ne,onClose:()=>M(!1)}):null]})})}
o(Xg,"DownloadDialog");var SS=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function ES(e,t,n){let r=t.expect?.baseline??{},s=e?Fr(n,e):null;return!e||Ze(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(ES,"changedSince");function CS(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}o(CS,"choiceTitle");function Zg({ctx:e,jobs:t,games:n}){let r=In(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?
n.find(d=>d.id===s.game)??null:null,l=s?ES(i,s,t):!1;_(()=>{s&&l&&Gr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Gr(e,s.id),d==="keep_mine"||!p)return;let u=await en(e,p.method,{...p.params,
choice:d,expect:s.expect});u.error&&O.notify({kind:"error",message:u.error})},"choose");return a(lt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Gr(e,s.id)},"onOpenChange"),children:m(ct,{className:"cs-d\
l-choice",children:[a(st,{children:a(it,{children:CS(s?.expect)})}),a(zt,{children:SS.map(([d,p])=>a(j,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},
d))})]})})}o(Zg,"ChoiceDialog");async function Al(e,t,n){let r=await en(e,t,n);r.error&&O.notify({kind:"error",message:r.error})}o(Al,"changeGame");var eb=o((e,t)=>({preview:o((n,r=!1)=>t({game:n,source:r}),"preview"),build:o(n=>t({
game:n,build:!0}),"build"),remix:o(n=>Al(e,ai,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:o(n=>Al(e,dd,{updateId:n.id}),"update"),goBack:o(n=>Al(e,Xm,{id:n.id}),"goBack"),reinstall:o(
n=>Al(e,dd,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function KS({job:e}){return m("article",{className:"cs-gcard",children:[a(xs,{disabled:!0,game:null,label:e.title,title:e.title}),m(
"div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),Lr(e)]})})]})]})}o(KS,"Installin\
g");function NS({jobs:e,games:t}){let n=Object.fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Fr(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(Ze).map(s=>`${n[s.
game]??s.title}: ${Lr(s)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(NS,"Announcer");function tb({ctx:e,cards:t=[],games:n,jobs:r,reviewing:s}){let i=Object.
values(r).filter(l=>l.kind==="install"&&Ze(l)&&l.game!==s);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||i.length?a("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(KS,{job:l},l.id))]}):null,a(Zg,{ctx:e,games:n,jobs:r}),a(NS,{games:n,jobs:r})]})}o(tb,"Downloaded");function BS({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(BS,"DeviceStrip");function nb({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=kp([e]),s=xl(e,{hardwareOn:t,busy:Ze(e.job)||bn(r[e.id]??e.deviceOp)});return[a(ws,{disabled:!!s,
icon:"desktop-download",run:o(()=>_i(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Ep,{surface:"bar"},"dialog")]}o(nb,"InstallButton");function RS({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(RS,"DeviceChip");function MS({games:e,ops:t}){let n=e.map(r=>[r,gl(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(MS,"FlashAnnouncer");function PS({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(D,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(PS,"NewGameCard");function TS({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,h=a(Sg,{ctx:e,path:t.data?.gamesDir},"folder"),[f,g]=N(null),[b,x]=N(null),y=eb(e,g),k=m(j,{onClick:o(K=>g({opener:K.currentTarget}),"onClick"),size:"sm",variant:"outline",children:[a(D,{name:"\
cloud-download",size:14}),"Download"]},"download"),w=m(j,{onClick:c,size:"sm",variant:"default",children:[a(D,{name:"add",size:14}),"New game"]}),C=[f?a(Xg,{ctx:e,initial:f,games:u??[],jobs:n,onPlay:l,
onReview:x,close:o(()=>{g(null),x(null)},"close")},"download"):null,a(Ep,{surface:"shelf"},"flash"),a(Dg,{ctx:e},"delete"),a(MS,{games:u??[],ops:r.ops},"announce")],A=o(K=>a(Tg,{ctx:e,game:K,job:Fr(n,
K),changes:y,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:Ig,onInstall:o(S=>_i(S,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},K.id),"card"),v=a(tb,{ctx:e,reviewing:b,cards:(u??
[]).filter(K=>K.section==="downloaded").map(A),games:u??[],jobs:n},"downloaded"),E=s?a(vt,{children:s}):null;return s&&!u?.length?[a(bl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{
gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:E}),a("div",{children:w})]},"err")]:u?u.length?[a(bl,{title:"Your games",children:[a(RS,{hardwareOn:i,onSetUpDevice:d},"hw"),k,a("span",
{style:{display:"contents"},children:w},"new")]},"head"),E?a("div",{role:"alert",children:E},"err"):null,m("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-tit\
le",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(K=>K.section!=="downloaded").map(A),a(PS,{onNewGame:c},"new")]})]},"mine"),v,h,...C]:[a(BS,{hardwareOn:i,onSetUpDevice:d},
"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs-title",children:"No games yet"}),a(vt,{children:"Games you make with Hermes land here\
, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:[k,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",
{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),a(kg,{})]},"empty"),v,...C]:[a(bl,{title:"Your games"},"head"),a(Xe,{quiet:!0,children:"\
Reading your games…"},"wait")]}o(TS,"GamesPage");function rb({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Ko(e.ctx,e.viaProfile,e.games.
data?.games),s=kp(e.games.data?.games);return Bg(e.viaProfile),a(TS,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{Yn("games.coverReq\
uested",{game:i,prompt:Pg}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,onSetUpDevice:e.setUpDevice})}o(rb,"Games");var ob=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${J};letter-spacing:.1em\
;margin:0;
text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-a\
ctions{
align-items:center;display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 \
0
0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direct\
ion:column;
gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${J};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:fl\
ex;
flex-direction:column;font:12px ${J};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-downlo\
ad
.cs-share-game .cs-cart{width:132px;flex:none}.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-tit\
le
p{font-size:14px;color:var(--ui-text-primary);line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${J};color:var(--ui-text-secondary)}\

.cs-download .cs-share-title{flex:1;min-width:0}.cs-download .dl-origin,.cs-download .dl-plain,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons,.cs-download \
.dl-choice{
display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;margin:20px 0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${J}}
.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button,.cs-download .dl-plain{color:var(--ui-accent);background:none;border:0;padding:0;font:600 12px/1 ${J}}.cs-download .cs-share-review{
position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-review code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.c\
s-download
.cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 12px/1.5 ${J};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{
font:12px/1.3 ${J};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:16px}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var\
(--ui-accent)
75%,transparent);background:color-mix(in srgb,var(--ui-accent) 5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-s\
ize:24px}
.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-download .dl-browse{font:600 12px/1.2 ${J};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui\
-stroke-secondary)}
.cs-download .dl-status{display:flex;align-items:center;justify-content:center;gap:8px;font:600 12px/1.4 ${J};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link\
-entry
h3{font-size:19px;color:var(--ui-text-secondary);margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-\
download
.dl-warn{font-size:14px;line-height:1.5;display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-butto\
ns{
justify-content:center}.cs-download .dl-label{font:12px/1.5 ${J}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;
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
.cs-download .cs-share-actions{flex-wrap:wrap}}`;var sb={id:"games",label:"Games",Page:rb,css:[bg,ob,xg,gg],register:fg,listens:{"games.removed":yg},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[hl],"emulator.barActions":[nb]}};var _S=o(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),ab=o(e=>new Date(e).toLocaleString(),"date"),Rp=o((e,t)=>e+" "+t+(e===1?"":"s"),"count"),IS={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function lb({files:e=[],commits:t}){let n=o(r=>e.reduce((s,i)=>s+
(i[r]||0),0),"total");return e.length?m("details",{className:"cs-pr-files",children:[m("summary",{children:[t?Rp(t,"commit")+" · ":"",Rp(e.length,"file"),e.some(r=>r.added||r.removed)?m(Ye,{children:[
"　",m("b",{children:["+",n("added")]})," ",m("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>m("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}o(lb,"Files");function DS({ctx:e,game:t,pull:n}){let r=_n(t,!0),s=n.state==="merged";return m("article",{className:"cs-pr-card","data-state":n.state,children:[m("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,m("div",{className:"cs-pr-info",children:[m("div",{className:"cs-pr-line",children:[a(D,{name:s?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:s?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Xt,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
m("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:ab(n.mergedAt||n.closedAt)}):null]})]}),m("div",{className:"cs-pr-foot",children:[a(lb,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?m(Ye,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?m("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?m("details",{children:[m("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>m("p",{children:[m("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}o(DS,"PullCard");function OS({draft:e,act:t,waiting:n}){let r=e.summary,s=r.destination,i=r.approval;return m("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?m("code",{children:[s.number?"Commit to #"+s.number:"New pull request"," · ",s.subdir||"/"]}):null,s?.repo?m(Ye,{children:[m("code",{children:[
"@",s.login," · ",s.private?"Private":"Public"," · ",s.repo," → ",s.base,s.tip?" · "+s.tip.slice(0,10):""]}),s.fork?m("code",{children:[s.forkId?"Branch in ":"Create fork ",s.fork,s.branch?" · "+
s.branch:""]}):null]}):null,i?m("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,s?.path?a("code",{children:s.path}):null,r.kind==="adopt"?m("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(lb,{files:r.files}),r.preserved?.length?m("details",{children:[m("summary",{children:["Keepin\
g ",Rp(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,m("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&s.number?"Update #"+s.number:IS[r.kind]})]})]})}o(OS,"Review");function GS({ctx:e,act:t}){let n=ye(
{queryKey:[q,"contributionSetup"],queryFn:o(()=>Ke(cn,{action:"status"}),"queryFn"),refetchOnMount:"always"});return n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not che\
ck GitHub."}):n.data?m("section",{className:"cs-pr-card",children:[n.data.accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Pi,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:()=>{
t("connected")}}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"Done"})]}):null}o(GS,"Connect");function LS({game:e,local:t}){let[n,r]=N([]),[s,i]=N(null),[l,c]=N(!1),d=s||t.data,
p=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function u(h){c(!0);try{if(h)i(await Ke(mo,{id:e.id,local:!0,account:h}));else{let f=await Ke(Vn,{action:"accounts"});
f?.accounts?.length?r(f.accounts):i({error:f?.error||"No signed-in GitHub accounts found."})}}catch(f){i({error:Qe(f,"compare game files")})}finally{c(!1)}}return o(u,"compare"),p?m(Ye,{children:[a("s\
trong",{children:p}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.length?n.map(h=>m(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{u(h)},children:["@",h]},
h)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{u()},children:"Use GitHub account"})}):null]}):d?.files?.length?m("details",{children:[m("summary",{children:["On this computer (",d.files.length,
")"]}),d.files.map(h=>a("code",{children:h},h))]}):null}o(LS,"Comparison");function ib({ctx:e,game:t,data:n,refresh:r,unread:s,busy:i,modal:l=!1,local:c}){let d=Ko(e,"contributions",[t]),p=In(e),[u,h]=N(
()=>Object.keys(p||{}).find(S=>p[S].params.id===t.id&&[mo,cn].includes(p[S].method))),[f,g]=N(""),[b,x]=N(!1),y=d[u],k=b||!!(u&&(!y||Ze(y)));_(()=>{!u||Ze(y)||!y&&p?.[u]||(y||g("Connection interrupted\
. Check the latest status."),y?.state==="failed"&&g(y.error?.error||"Try again."),h(null),r())},[u,y,p]);async function w(S){x(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(S)){let R=S===
"installCli",M=await en(e,R?cn:mo,R?{action:S,id:t.id}:{action:S,id:t.id,review:n.draft?.key});M.error?g(M.error):h(M.job?.id||M.requestId)}else{let R=await Ke(mo,{action:S,id:t.id,review:n.draft?.key,
event:n.events.at(-1)?.id});R?.ok||g(R?.error||"Try again."),r()}}catch(R){g(Qe(R,"update contributions"))}finally{x(!1)}}o(w,"act");let C=n.pulls.filter(S=>S.state==="open"),A=n.pulls.filter(S=>S.state===
"merged").sort((S,R)=>String(R.mergedAt).localeCompare(String(S.mergedAt))),v=n.pulls.filter(S=>S.state==="closed"),E=o(S=>a(DS,{ctx:e,game:t,pull:S},S.number),"card"),K=m(Ye,{children:[k?a("span",{role:"\
status",children:"Working…"}):null,f?a("p",{role:"alert",className:"cs-error",children:f}):null]});if(!l){let S=s.filter(P=>C.some(B=>B.number===P.number)&&(P.kind!=="offline"||n.error)),R=S.filter(
P=>["opened","updated"].includes(P.kind)).at(-1),M=S.filter(P=>!["opened","updated","retired","adopted"].includes(P.kind)),U=s.filter(P=>["synced","patch","build","retired","adopted"].includes(P.kind)),
T=R&&C.find(P=>P.number===R.number);return!k&&!f&&!n.draft&&!n.setup&&!n.pending&&!T&&!M.length&&!U.length?null:m("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[K,T?E(T):null,M.slice(
-4).map(P=>m("div",{className:"cs-pr-news",children:[m("b",{children:["#",P.number]})," ",P.text]},P.id)),U.map(P=>P.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{Zt(e,P.text,"Patch path c\
opied.")},children:"Show patch in folder"},P.id):a("span",{children:P.text},P.id)),s.length&&(S.length||U.length)?a(j,{size:"inline",variant:"link",disabled:k,onClick:()=>{w("ack")},children:"Mark rea\
d"}):null,n.pending&&!k&&!n.draft?m("strong",{children:["Submission interrupted · ",n.pending]}):null,n.setup&&!k?a(GS,{ctx:e,act:w}):null,n.draft?a(OS,{draft:n.draft,act:w,waiting:k||i}):null]})}return m(
"div",{className:"cs-pr cs-share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,K,!C.length&&v.length?a(j,{size:"sm",variant:"ghost",disabled:k,onClick:()=>{
w("refresh")},children:"Refresh"}):null,n.error?a("strong",{children:n.error}):null,C.length?m(Ye,{children:[m("div",{className:"cs-pr-line",children:[a(D,{name:"eye",size:14}),n.paused?"Paused":n.error?
"Reconnecting…":"Watching",n.checked?" · "+ab(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:k,onClick:()=>{w(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"\
sm",variant:"ghost",disabled:k,onClick:()=>{w("refresh")},children:"Refresh"})]}),m("h3",{children:["Open (",C.length,")"]}),C.map(E)]}):null,a(LS,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"\
sm",variant:"link",onClick:()=>{Zt(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,A.length?m("details",{children:[m("summary",{children:["History (",A.length,")"]}),A.map(
E)]},"merged"):null,v.length?m("details",{children:[m("summary",{children:["Closed (",v.length,")"]}),v.map(E)]},"closed"):null]})}o(ib,"Contributions");function cb(e,t,n,r){let s=ze(),i=o(()=>{s.invalidateQueries(
{queryKey:[q,"contributions",t.id]}),s.invalidateQueries({queryKey:[q,"contributionFiles",t.id]}),s.invalidateQueries({queryKey:[q,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="ga\
me+source"||t.imported&&t.source)),[c,d]=N(null),p=l&&c===t.id,u=ye({queryKey:[q,"contributions",t?.id,n],queryFn:o(()=>Ke(mo,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?
5e3:!1}),h=ye({queryKey:[q,"contributionFiles",t?.id,n],queryFn:o(()=>Ke(mo,{id:t.id,local:!0}),"queryFn"),enabled:p,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);
let f=u.data;if(!l||!f?.ok)return{};let g=f.pulls.filter(w=>w.state==="open"),b=f.events.slice(f.events.findIndex(w=>w.id===f.ack)+1),x=b.some(w=>w.kind==="comment"&&g.some(C=>C.number===w.number)),y={
game:t,ctx:e,data:f,unread:b,busy:r||f.draft?.session&&f.draft.session!==n,refresh:i},k=t.id+":"+n;return{header:t.install?m(Ye,{children:[m(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-labe\
l":"Contributions",children:[a(D,{name:"git-pull-request",size:14}),g.length?g.length+" open":f.pulls.some(w=>w.state==="merged")?"History":"Contributions",x||g.some(_S)||f.error?a("span",{className:"\
cs-pr-dot"}):null]}),a(lt,{open:p,onOpenChange:w=>d(w?t.id:null),children:p?m(ct,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-overlay",children:[a(st,{children:a(it,
{children:"Contributions"})}),a(ib,{...y,modal:!0,local:h},k)]}):null})]}):null,inline:a(ib,{...y},k)}}o(cb,"useContributions");var Ro=new Map;function Mp(e,t){e===t||!Ro.has(e)||(Ro.set(t,Ro.get(e)),Ro.delete(e))}o(Mp,"moveKeptState");function Di(e,t){let[n,r]=N(()=>e!=null&&Ro.has(e)?Ro.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&Ro.set(e,c),c}),"set")]}o(Di,"useKeptState");var bt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ks=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),As=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Sl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||bt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(D,{name:"close",size:10})}):null]})}o(Sl,"AttachmentCh\
ip");var Ss=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var db=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),pb=new WeakMap;function Ur(e,t){let n=t?t.join(","):"plain",r=pb.get(e);if(r||(r=new Map,pb.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&db.has(u)){let h=d[db.get(u)];c[p]=h>>16&
255,c[p+1]=h>>8&255,c[p+2]=h&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Ur,"paintSheet");function Pp(e){return e<16?0:e/2-8}o(Pp,"spriteOriginX");function dr(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=Pp(r);for(let u of n??[]){let h=p+(Number(u.x)||0),f=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-h-8:h,x=s-16-f;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(dr,"drawSpriteFrame");function El(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(El,"spriteAnimations");function Es(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Es,"spriteFrameMs");function Oi({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Mr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Wr,{animate:n==="lg",loaded:i})})}o(Oi,"AssetThumb");function _p(e,t){let[n,r]=N(0);return _(()=>{if(!e)return;let s=typeof window<"u"?window.matchMedia?.("(prefers-reduced-mo\
tion: reduce)"):null,i=null,l=o(()=>{i!==null&&(clearInterval(i),i=null)},"stop"),c=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||s?.matches){l();return}i===null&&(i=setInterval(
()=>r(d=>d+1),t))},"sync");return c(),typeof document<"u"&&document.addEventListener("visibilitychange",c),s?.addEventListener?.("change",c),()=>{l(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",c),s?.removeEventListener?.("change",c)}},[e,t]),n}o(_p,"useSpriteTick");function FS({loaded:e,animate:t=!1}){let n=G(null),r=Mo(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?
s.moving:null,l=t&&i?i.frames:null,c=_p(!!l,Es(s.animSpeed)),d=l?l[c%l.length]:s.standing?.tiles,p=l?!!i.flip:!!s.standing?.flip,u=s.canvasWidth??s.frameWidth??16,h=s.canvasHeight??s.frameHeight??16;return me(
()=>{let f=n.current,g=f?.getContext?.("2d");if(!g||!r)return;let b=4,x=u*b,y=h*b;f.width!==x&&(f.width=x),f.height!==y&&(f.height=y),g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height);let k=Ur(
r,s.palette??null);d?.length?dr(g,k,d,{flip:p,height:h,left:0,scale:b,top:0,width:u}):g.drawImage(k,0,0,s.frameWidth??u,s.frameHeight??h,0,0,u*b,h*b)},[r,d,p,u,h,s.palette?.join(",")]),a("canvas",{"ar\
ia-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${u} / ${h}`}})}o(FS,"SpriteImage");function Wr({loaded:e,animate:t=!1}){return e.sprite?a(FS,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,
src:e.dataUrl})}o(Wr,"SheetFrame");function Cs({asset:e}){let{state:t,asset:n}=_t(e.path,e.version);return t==="ok"?a(Wr,{loaded:n}):null}o(Cs,"AssetImage");function ub({assets:e,onOpen:t,size:n="sm",
freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(Oi,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}\
#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(ub,"AssetStrip");var Tp=new WeakMap;function Mo(e,t=null){let[n,r]=N(()=>(t&&Tp.get(t))??
null);return _(()=>{let s=(t&&Tp.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&Tp.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}o(Mo,"useImage");
function mb({image:e,frame:t,scale:n}){let r=G(null);return me(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;s.width!==l&&(s.width=l),
s.height!==c&&(s.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(mb,"FrameCanvas");var Cl={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var fb=/(^|\s)@([^\s@]{0,40})$/;function hb({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(zS,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Cl[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${ke} draws them.`}):null]})}o(hb,"MentionPicker");function Ks(e,t){let[n,r]=N(null);return _(()=>{if(!e){r(!1);
return}let s=!0;return Ke(Cm,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Ks,"useProjectAssets");function zS({asset:e}){let{state:t,
asset:n}=_t(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Wr,{loaded:n}):null})}o(zS,"AssetTile");function gb(e,t){Mp(`draft:${e}`,`draft:${t}`),Mp(`attached:${e}`,`attached:${t}`)}o(gb,"moveBuildDraft");function Kl(e,t,n=""){let r=_r.get(),s=r[e];_r.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(Kl,"attachToBuild");function bb({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:h=null,draftKey:f=null}){let[g,b]=Di(
f&&`draft:${f}`,""),[x,y]=Di(f&&`attached:${f}`,[]),[k,w]=N(null),[C,A]=N(0),v=ae(_r)[i??""]??null,E=G(null),K=Ks(k&&d?d.id:null,k?"open":"closed"),S=(k?.query??"").toLowerCase(),R=Array.isArray(K)?K.
filter(B=>!S||String(B.name).toLowerCase().includes(S)||String(B.file??"").toLowerCase().includes(S)).slice(0,8):K===!1?[]:null;_(()=>{v&&!v.used&&(_r.set({..._r.get(),[i??""]:{...v,used:!0}}),v.attach?.
length&&y(B=>$d(B,v.attach)),v.text&&b(B=>B.trim()?`${B.trimEnd()}
${v.text}`:v.text),Ss(()=>E.current?.focus?.()))},[v?.seq,i]),me(()=>{let B=E.current;B&&(B.style.height="auto",B.style.height=`${Math.min(B.scrollHeight,200)}px`)},[g]);let M=o((B,I)=>{let L=d?fb.exec(
B.slice(0,I??B.length)):null;L?(w({start:(I??B.length)-L[2].length-1,query:L[2]}),A(0)):w(null)},"track"),U=o(B=>{if(!B||!k||t)return;let I=E.current,L=I?.selectionStart??g.length,z=`${g.slice(0,k.start)}${g.
slice(L)}`.replace(/^\s+$/,"");b(z),y(H=>$d(H,[{path:B.path,name:B.name}])),w(null),Ss(()=>{I?.focus?.(),I?.setSelectionRange?.(k.start,k.start)})},"choose"),T=o(()=>{let B=E.current,I=B?.selectionStart??
g.length,L=g.slice(0,I),z=L&&!/\s$/.test(L)?" @":"@",H=`${L}${z}${g.slice(I)}`;b(H),w({start:I+z.length-1,query:""}),A(0),Ss(()=>{B?.focus?.(),B?.setSelectionRange?.(I+z.length,I+z.length)})},"openPic\
ker"),P=o(async()=>{let B=g.trim();!B&&!x.length||t||p&&!await r(B,x)||(b(""),y([]),w(null),p||r(B,x))},"send");return u?m("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(St,{label:`Stop ${ke}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,h,k&&d&&!t?a(hb,{index:C,items:R,onHover:A,onPick:U,query:k.query}):null,x.length?a("div",{className:"\
cs-b-chips",children:x.map(B=>a(Sl,{item:B,disabled:t,onRemove:o(I=>y(L=>L.filter(z=>Pr(z)!==Pr(I))),"onRemove")},Pr(B)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>w(null),
"onBlur"),onChange:o(B=>{b(B.target.value),M(B.target.value,B.target.selectionStart)},"onChange"),onKeyDown:o(B=>{if(k&&d){let I=R?.length??0;if(B.key==="Escape"){B.preventDefault(),w(null);return}if(I&&
(B.key==="ArrowDown"||B.key==="ArrowUp")){B.preventDefault(),A(L=>(L+(B.key==="ArrowDown"?1:I-1))%I);return}if(I&&(B.key==="Enter"||B.key==="Tab")&&!B.shiftKey){B.preventDefault(),U(R[Math.min(C,I-1)]);
return}}B.key==="Enter"&&!B.shiftKey&&!B.nativeEvent?.isComposing&&(B.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:E,rows:1,value:g}),m("div",{className:"cs-b-comp-row",children:[d?a(St,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(j,{"aria-label":"Mention an asset",disabled:t,onClick:T,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(St,{label:`Stop ${ke}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:P,type:"button",children:[
a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(bb,"BuildComposer");var qr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],$r=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Hr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...qr,["ultra","Ultra","Maximum reasoning"]]:qr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Hr,"effort\
Levels");var Ns=o(e=>qr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function ut(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(ut,"modelName");
var Bs=o(e=>{let{name:t,tags:n}=ut(e);return[t,...n].join(" ")},"modelTitle"),xb=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Yr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Yr,
"providerMarks");function nn({slug:e,letters:t,className:n,fallback:r}){let s=ug(e),i=wm().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(nn,"ProviderMark");var wb="buildModel",Ip=xe({saves:0,unsaved:null});function Op(e){let t=Je(e,wb);return t&&typeof t=="object"?t:{}}o(Op,"savedDraftModel");function Gp(e,t){Ip.set({saves:Ip.get().saves+1,unsaved:Me(e,wb,
t)?null:t})}o(Gp,"saveDraftModel");var jS=o((e,t)=>!e||!$r(e)&&Hr(e).some(([n])=>n===t),"effortAllowed");function yb({effort:e,...t},n){return e&&jS(n,e)?{...t,effort:e}:t}o(yb,"withEffort");var Rs=o(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Nl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Dp=o((e,t,n)=>Nl(e,t)?.capabilities?.[n]??null,"modelCaps"),Bl=o((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Lp(e,t){let{unsaved:n}=ae(Ip),r=Kr(null,t),s=n??Op(e),i=s.provider||s.model?s:r.data,l=Qd(r.data,i)?i:null,c=Rs(r.data),d=Dp(c,l?.provider,l?.model),p=yb(
{...l!==s?{}:s,model:l?.model,provider:l?.provider},d);return[p,o(h=>{(h.effort??"")!==(p.effort??"")&&!Bl(h,r)||Gp(e,yb(h,Dp(c,h.provider,h.model)))},"update"),r]}o(Lp,"useDraftPick");function Rl(e){
let[t,n,r]=Lp(e,!0),s=ce(()=>Rs(r.data),[r.data]),i=Nl(s,t.provider)?.slug??t.provider,l=Dp(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:yo(i,l),effortOpen:Bl(t,r),change:o(
c=>n({...t,...c}),"change"),chooseModel:o((c,d)=>n({...t,...yi(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Rl,"useNewChatModel");var Po="*starred",Qr=o((e,t)=>`${e}:${t}`,"starKey");function vb(e,t,n,r){return ce(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||ut(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Po)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Qr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(vb,"useModelRows");function kb({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Po,"Starred",a(D,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(nn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
D,{name:"add",size:14})}):null]})}o(kb,"ProviderRail");function US({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=ut(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(D,{name:"check",size:11}):null}):null,a(nn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(D,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(D,{name:i?"star-full":"star-empty",size:12})})]})}o(US,"ModelRow");function Ab({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:h,onStar:f,empty:g,withProvider:b}){let x=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),h(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(k=>a(US,{closed:p&&!c(k),many:d,
mark:t.get(k.provider),on:c(k),onChoose:h,onStar:f,row:k,starred:u.has(Qr(k.provider,k.model)),withProvider:b},Qr(k.provider,k.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Ab,"ModelList");
var Gi=o(e=>()=>{e(),O.navigate?.(Er("accounts",void 0,Zn()))},"connectProvider");function Ml(e){let[t,n]=N(()=>{let s=Je(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),Me(e,"buildModelStars",[...i])},
"toggle")]}o(Ml,"useModelStars");function Pl(e,t,n=null){let[r,s]=N(null),[i,l]=N(""),c=r===Po||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=vb(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:i,setQuery:l}}o(Pl,"useModelBrowse");function WS({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Po)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(WS,"listHead");function qS({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Po?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(qS,"\
listEmpty");function Tl({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:h,known:f,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:k,needle:w,openTab:C,query:A,setQuery:v}=e,E=t.find(K=>K.slug===y)??null;return[a(kb,{marks:n,onConnect:d,onTab:C,providers:t,tab:w?null:y},"rail"),a(Ab,{empty:qS(e,u,h,f),full:x,groups:k,
head:WS(e,E,g,p),many:b,marks:n,onChoose:c,onStar:o(K=>s(Qr(K.provider,K.model)),"onStar"),picked:l,placeholder:"Search models",query:A,search:i,setQuery:v,stars:r,withProvider:!w&&y===Po},"list")]}o(
Tl,"ModelBrowser");var Fp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function _l(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Fp[e.key]&&r.length?r[(s+Fp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(_l,"moveFocus");function Li(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Fp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Li,"radioProps");var $S="Quicker replies. Uses more of your plan";function Sb({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=$r(e),l=Hr(e),c=l.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:ut(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],h)=>m("button",{...Li(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(D,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Sb,"EffortColumn");function Eb({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(D,{name:"zap",size:11},"zap"),"Fast"],$S]].map(([c,d,p,u],h)=>a("button",{...Li(["normal","fast"],t?"fast":"normal",h,f=>f==="fast"!==t&&i(f==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${ke} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(D,{name:"chevron-right",size:11},"go")]})]})}o(Eb,"SpeedBar");var HS=560,YS=500,QS=440;function VS(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(VS,"panelArea");function Cb({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:h=!1,effortLocked:f=!1,up:g=!0,draft:b=!1}){let[x,y]=N(!1),[k,w]=Ml(e),C=G(null),A=G(null),v=i?.data,E=ce(()=>Rs(v),[v]),K=b?null:v,
S={model:n?.model??t?.model??K?.model??null,provider:n?.provider??t?.provider??K?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},R=ce(()=>Yr(E),[E]),M=Nl(E,S.provider),U=M?.
slug??S.provider,T=!!(v&&S.provider&&!M&&Array.isArray(v.providers)),P=M?.capabilities?.[S.model]??null,B=Pl(E,k,M?.slug),I=!B.needle&&B.activeTab===U&&yo(U,P),L=S.model?ut(S.model).name:"Default mode\
l",[z,H]=N(null),Q=!!(z&&z.width<YS),Y=!!(z&&z.width<QS);me(()=>{if(!x||!C.current?.getBoundingClientRect){H(null);return}let $=o(()=>{if(!C.current)return null;let ee=C.current.getBoundingClientRect().
left,{start:Ae,end:we,clip:W}=VS(C.current),te=Math.min(HS,we-Ae-24),re=Math.max(Ae+12-ee,Math.min(0,we-12-ee-te));return H(Ee=>Ee&&Ee.left===re&&Ee.width===te?Ee:{left:re,width:te}),W},"measure"),V=$(),
ie=typeof ResizeObserver=="function"&&V?new ResizeObserver(()=>$()):null;return ie?.observe(V),window.addEventListener("resize",$),()=>{ie?.disconnect(),window.removeEventListener("resize",$)}},[x]),_(
()=>{if(!x)return;B.openTab(null),Ss(()=>A.current?.focus?.());let $=o(ie=>{C.current&&!C.current.contains(ie.target)&&y(!1)},"away"),V=o(ie=>{ie.key==="Escape"&&(ie.preventDefault(),y(!1))},"key");return document.
addEventListener("mousedown",$),window.addEventListener("keydown",V),()=>{document.removeEventListener("mousedown",$),window.removeEventListener("keydown",V)}},[x]),_(()=>{s&&y(!0)},[s?.message]);let Z=o(
$=>{y(!1),!h&&(b||$.model!==S.model||$.provider!==U)&&l(yi(S.fast,$),$)},"choose"),F=o(()=>y(!1),"close");return m("div",{className:"cs-b-mp",ref:C,children:[m("button",{"aria-expanded":x,"aria-haspop\
up":"dialog",className:`cs-b-mp-chip${x?" open":""}${T?" warn":""}`,disabled:h,onClick:o(()=>y(!x),"onClick"),title:S.model?`${S.model} · ${M?.name??S.provider??""}`:"Model and effort",type:"button",
children:[T?a(D,{name:"warning",size:12}):a(nn,{className:"cs-b-mp-mark",letters:R.get(M?.slug)??xb(U),slug:U}),a("span",{className:"cs-b-mp-name",children:T?`${S.provider} is signed out`:L}),T?null:a(
"span",{className:"cs-b-mp-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:Ns(S.effort)}),!T&&S.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",
title:"Fast mode",children:a(D,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${ke} finishes this turn`,children:"next message"}):null,a(D,{name:"chevron-down",
size:11})]}),x?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${Q?" narrow":""}${Y?" tiny":""}`,role:"dialog",style:z?{left:z.left,width:z.width}:void 0,children:[s?m("div",
{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(j,{onClick:p,size:"sm",children:"Use it"}),a(j,{onClick:u,size:"sm",variant:"ghost",children:"Cancel"})]}):null,
m("div",{className:"cs-b-mp-body",children:[a(Tl,{browse:B,failed:i?.isError,known:!!v,marks:R,narrow:Q,onChoose:Z,onConnect:Gi(F),onStar:w,picked:o($=>$.model===S.model&&$.provider===U,"picked"),providers:E,
search:A,stars:k,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Sb,{caps:P,disabled:h||f,narrow:Q,onEffort:c,shown:S})]}),a(Eb,{disabled:h||!!s,fast:S.
fast,held:r,narrow:Q,onFast:o($=>d($,{model:S.model,provider:S.provider}),"onFast"),onManage:Gi(F),speed:I})]}):null]})}o(Cb,"ModelPicker");function Kb({ctx:e,stored:t,chat:n,disabled:r}){let s=Kr(n?.
runtime??null);return a(Cb,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>_h(t),"onCancelConfirm"),
onConfirm:o(()=>{or(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{ll(t,{effort:i})},"onEffort"),onFast:o(i=>{ll(t,{fast:i})},"onFast"),onPick:o((i,l)=>{ll(t,{...i,fastOk:yo(l.provider,l.caps)})},"onP\
ick"),options:s,value:n?.info??null})}o(Kb,"ChatModelPicker");function zp({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Cb,{ctx:e,draft:!0,disabled:i,effortLocked:!Bl(t,r),up:s,onEffort:o(
l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(zp,"DraftModelPicker");var jp={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var Nb=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Up=o((e,t,n="a file")=>r=>{let s=bt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
JS={music:"music",sound:"sound","music sound":"music and sound"},XS=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?JS[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),ZS={...jp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:XS,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Nb(e)} guide`,`Read the ${Nb(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Up("Writing","Wro\
te"),patch:Up("Editing","Edited"),read_file:Up("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=bt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Fi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(jp))t===null&&Fi.add(e);var Wp=new Set(["rom_build","web_build","web_preview","present_game"]),qp=/\.(png|gif|jpe?g|webp)$/i,
ht=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Dt(e){let t=ht(e.name),n=ZS[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Dt,"stepWords");function Bb(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(ht(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Bb,"stepDetail");function Rb(e,t){return typeof e!="string"||!qp.test(e)?null:ks(e)?e.replace(/^file:\/\//,""):As(t,e)}o(Rb,"image\
Path");function Mb(e,t){return e.state!=="done"||!ht(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Rb(n,t)).filter(n=>n&&pr(n)==="Playtest frame")}o(Mb,"capturedFrames");function Pb(e,t){
let n=[],r=o(s=>{let i=Rb(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Pb,"stepImages");function pr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(pr,"assetKind");var eE=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Tb(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(eE)){let i=s[2].trim().replace(/^file:\/\//,""),l=ks(i)?
i:As(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Tb,"replySegments");function zi(e,t){return e.flatMap(n=>Tb(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:pr(r.path),step:"In th\
e reply",at:n.at??null})))}o(zi,"replyAssets");function tE({asset:e,line:t,onOpen:n,featured:r}){let s=Ka(),{state:i,code:l,asset:c}=Mr(e.path,e.version);if(i==="none")return ri?a(ri,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Wr,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(tE,"ReplyImage");var rn=Sr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Tb(e.text,t),i=zi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(f=>f.path===c.path),u=a(tE,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(ri?a(ri,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Il=Bt(!1),Ms=Bt({aside:null,tail:null}),ji=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Dn=Object.fromEntries(ji),To=["style","title","cover"],Dl="Approved: ",nE=new RegExp(`^${Dl}(${ji.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),_b=o(e=>nE.test(e),"isApproval");function Ib(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}o(Ib,"planStep");var Db=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function ur(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(ur,"deriveTurns");function Ui(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(E=>E.kind==="clarify");for(let E of e.items)if((E.
kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",item:E});else if(E.kind==="tools")for(let K of E.tools){let S=ht(K.name),R=S==="build_r\
eport"&&K.state!=="failed"?K.info?.report??K.report:null;R&&(l=R,c=K.info?.reportedAt??K.finishedAt??K.startedAt??null),!Fi.has(S)&&!(S==="clarify"&&d)&&n.push({type:"step",tool:K})}else E.kind==="cla\
rify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?s.push(E):E.kind==="end"&&(i=E);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
E=>E.type!=="text"),h=u===-1||u>=p?p:u,f=Math.max(h,n.slice(0,p).findLastIndex(E=>E.type!=="text")+1),g=n.slice(0,h),b=n.slice(f,p),x=[...n.slice(h,f),...n.slice(p)].map(E=>E.type==="text"?{type:"note",
item:E.item}:E),y=x.filter(E=>E.type==="step").map(E=>E.tool),k=[],w=[];for(let E of y){let K=Mb(E,t),S=new Map;for(let R of Pb(E,t)){let M=k.findIndex(P=>P.path===R),U=oE.test(ht(E.name))&&(M===-1||k[M].
looked);M!==-1&&k.splice(M,1);let T={path:R,version:E.id,kind:pr(R),step:Dt(E)[1],at:E.startedAt??null,looked:U};k.push(T),S.set(R,T),!K.length&&!U&&T.kind==="Playtest frame"&&w.push(T)}for(let R of K)
w.push(S.get(R))}let C=y.filter(E=>Wp.has(ht(E.name))),A=C[C.length-1]??null,v=[...y].reverse().find(E=>ht(E.name)==="present_game"&&E.state==="done")??null;return{intro:g.map(E=>E.item),outro:b.map(E=>E.
item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:k,frames:w,built:C.some(E=>E.state==="done"),buildFailed:A?.state==="failed"?A.info?.error??
"The build failed.":null,buildState:Hp($p(e)),report:l,reportAt:c,note:v?.info?.note??null,unfinished:Zd(l?.unfinished,v?.info?.unfinished),running:y.find(E=>E.state==="running")??null}}o(Ui,"turnPart\
s");var rE=new Set(["rom_build","web_build"]);function $p(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)rE.has(ht(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o($p,"lastCompile");function Hp(e){return e?e.state==="done"?"built":e.state:null}o(Hp,"compileState");function Ob(e){return ht(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Ob,"isGameBuild");function Ol(e){let t=[];return e.forEach((n,r)=>{let s=$p(n),i=Hp(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let f of n.items)if(f.kind==="end")d=f.at??d;else if(f.kind===
"tools")for(let g of f.tools){ht(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:ht(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])pr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),h=_b(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!Zd(l?.unfinished,c),buildRef:Ob(s)?s.info?.buildRef??
null:null,resultCall:Ob(s)?s.resultCall??null:null,thumb:p})}),t}o(Ol,"buildHistory");function Gb(e){let t=Hp($p(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Wp.has(ht(r.name))))}o(Gb,"turnBuilt");var oE=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Gl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of zi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Gl,"madeAssets");var sE={failed:"error",stopped:"debug-stop",unknown:"question"},iE=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),_o=Sr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=Dt(t),d=t.state==="running",p=Bb(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(D,{name:sE[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:ht(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(ub,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:fs(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),iE);var aE=[];function Lb(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(_o,{assets:aE,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(rn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Fi.has(ht(l.name))));return s(),n}o(Lb,"workBlo\
cks");var lE=o(e=>e.name===Tr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),zb=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(lE):[]),"spawnSteps"),Ll=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Fb=o((e,t)=>!!Ll(e)&&Ll(e).slice(0,400)===Ll(t).slice(0,400),"sameGoal");function jb(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ll(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(jb,"helperOf");function cE(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=i?.refused.find(E=>E.index===g)??null,x=i?.results.find(E=>E.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,k=c[g]??"",w=o(E=>y?E.id===y:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?Fb(E.goal,k):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&Fb(E.goal,k)),"matc\
hes"),C=b?null:t.find(E=>!n.has(E.id)&&w(E))??null;C&&n.add(C.id);let A=i?el(s,i,g):null,v={delegationId:p,callId:u,index:g,goal:k};h.push(jb(`${e.id}:${g}`,g,k,{found:C,task:A,result:x,id:y,origin:v,
tool:e}))}return(!!i||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:i,helpers:h}:null}o(cE,"spawnHelpers");function dE(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(dE,"noticedHelper");function pE(e){let t=e.flatMap(zb).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(pE,"namedIds");function Fl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:pE(e),notices:Za(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=zb(d).reverse().map(u=>cE(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>jb(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:dE(i,d.user.notice)}:null;(u.length||h)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(f=>f.stepId),notice:h})}return c}o(
Fl,"helperGroups");var uE=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function zl(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&uE(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(zl,"findHelper");function Ub(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(Ub,
"withoutHelperSteps");var mE=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function fE(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return mE.find(([l])=>l.test(i))?.[1]??null}o(fE,"helperProvider");var hE=o(()=>null,"NO\
NE"),Wi=Bt(hE);function jl(e){let n=Kr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ce(()=>{let i={model:r,provider:s};return l=>fE(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(jl,"useHelperProviders");var Wb=o(e=>We(Wi)(e),"useHelperProvider");function Io({status:e,model:t=null}){let n=Wb(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(nn,{className:"cs-b-hp-logo",slug:n,fallback:a(D,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(Io,"HelperAvatar");var qb="buildHelperWidth",Ul=320,Qb=420,$b=16,Hb=o(e=>Number.isInteger(e)&&e>=Ul?e:null,"saved"),Yb=o((e,t)=>Math.round(Math.max(Ul,Math.min(e,t-Qb))),"fitWidth");function Vb(e){let[t,n]=N(()=>Hb(Je(e,
qb))),r=Re((s,i=!0)=>{let l=Hb(s);n(l),i&&Me(e,qb,l)},[]);return[t,r]}o(Vb,"useHelperWidth");var Jb=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function gE(e){let[t,n]=N({now:null,max:null});return me(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Ul,i.clientWidth-Qb);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Kt(l,s,i)},[]),t}o(gE,"useBounds");function Xb({width:e,onWidth:t}){let n=G(null),r=G(null),[s,i]=N(!1),l=gE(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Ul,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?$b:p.key==="ArrowRight"?-$b:0;if(u&&!r.current){p.preventDefault();let{
room:h,width:f}=d(p.currentTarget),g=Yb(f+u,h);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=Yb(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(Xb,"PanelEdge");var Wl={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Zb({name:e,text:t},n){let r=Dt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(bt(t))?`${r} · ${t}`:r}o(Zb,"toolLine");function ex(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Zb(t,!t.done):t?.text??""}o(ex,"helperLine");function tx(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Zb(n,t&&r===e.tail.length-1))}o(tx,"helperTail");function mr(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(mr,"helperElapsed");function nx(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>mr(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&mr(l,t)!=null?l.startedAt+mr(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(nx,"groupElapsed");var Vr=o(e=>e==null?"":fs(e),"elapsedWords");var bE=2500,xE=10;function yE(e,t,n,r){let[s,i]=N([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let h=!0;try{for(let f=0;f<xE;f++){let g=await Dh(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(f){h=!be(f).notLoaded}!l&&r&&h&&(c=setTimeout(u,
bE))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(yE,"useHelperTranscript");function rx({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=We(Yt),l=e?.items,c=e?.helpers,d=ce(()=>ur(
l??[]),[l]),p=ce(()=>zl(Fl(d,c),n),[d,c,n]),u=p?.status==="working",h=gn(u),f=jl(e),g=yE(t,e?.runtime??null,p?.id??null,u),b=ce(()=>sr(g,u).filter(C=>C.kind!=="user"),[g,u]),x=G(null),y=G(!0);if(me(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),_(()=>{p||il()},[p]),!p)return null;let k=Wl[p.status],w=Vr(mr(p,h));return a(Wi.Provider,{value:f,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(Xb,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(Io,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${ut(p.model).name}`:"Helper"})]}),k?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:k}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:il,type:"button",children:a(D,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
C=>{let A=C.currentTarget;y.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"onScroll"),ref:x,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Lb(b,i),!u&&p.summary&&!b.some(C=>C.kind==="assistant")?a(rn,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(Io,{model:p.model,status:p.status}),a("span",{children:[k,w].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(j,{onClick:o(()=>{cl(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:il,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(rx,"HelperPanel");async function On(e){let t=await Ke(Wm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(On,"buildRpc");var Yp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],wE=["Right","Left","Up","Down"],vE=/^(.*?)\s*\b(right|left|up|down)$/i,qi=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function ox(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Yp.some(([p])=>p===d.kind)).map(d=>i(qi(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Yp.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(ox,"pieceSections");function ql(e){let t=[];for(let n of e){let r=n.name.match(vE),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(ql,"spriteStates");var $l=o(e=>wE.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Ps=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function sx(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(sx,"livelyState");var ix=o(e=>Yp.find(([t])=>t===e)?.[1]??null,"sectionName");function Ts({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=G(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return me(()=>{let u=c.current,h=u?.getContext?.("2d");if(!h||!e)return;
let f=d*s,g=p*s;u.width!==f&&(u.width=f),u.height!==g&&(u.height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,u.width,u.height);let b=Ur(e,i);l&&(h.globalAlpha=.28,dr(h,b,l,{flip:r,height:p,left:0,scale:s,
top:0,width:d}),h.globalAlpha=1),dr(h,b,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Ts,"SpriteFrameCanvas");function fr(e=t=>t.parentElement){let t=G(null),[n,r]=N(typeof IntersectionObserver!="function");return _(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(fr,"useInList");function kE({piece:e}){let{asset:t}=_t(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??bt(e.path)})}o(kE,"PieceName");function Qp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(Cs,{asset:e}):null})}o(Qp,"PieceThumb");function AE({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=fr();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(D,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Qp,{near:l||
t,piece:e}),l||t?a(kE,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??bt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(AE,"P\
ieceRow");function SE({sprite:e,state:t,position:n}){let r=Ps(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Ts,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(SE,"StateRow");function ax({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
AE,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,h)=>a(SE,{position:h,sprite:r,state:u},`${c.key}:${h}`)):[]]})])})}o(ax,"PieceList");var EE=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function lx({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:EE.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return m("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(lx,"ArtRail");var Jr=Bt(()=>{});function Vp({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(Vp,"artMarks");function Hl({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=fr(),
l=We(Jr),c=qi(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[m("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(Cs,{asset:c}):null,...Vp({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(Hl,"ArtTile");function Yl(e,t){let n=We(Yt),[r,s]=N(null);return _(()=>{if(!e){s(null);return}let i=!0;return Ke(Sm,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(Yl,"useAssetInfo");function cx(e,t){let n=We(Yt),r=Wd(),[s,i]=N({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(p=>Ud(p,t,n,({asset:u})=>{if(!u)return;let h=document.createElement("img");h.onload=()=>c&&i(f=>({...f,[p]:h})),h.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(cx,"useImages");function dx({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=Ps(e,$l(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return m("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Ts,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(dx,"StateTile");function px({asset:e,awake:t}){let n=We(Jr),r=qi(e),[s,i]=N(t);t&&!s&&i(!0);let l=Yl(s?e.path:null,e.modifiedAt),{asset:c}=_t(t?r.path:null,r.version),d=Mo(c?.dataUrl,c),p=l?.sprite??null,u=ce(()=>ql(
El(p)),[p]),h=t&&u.some(g=>Object.values(g.byDirection).some(b=>b.frames.length>1)),f=_p(h,Es(p?.animSpeed));return a("div",{className:"cs-b-pm-states",children:u.length?u.map((g,b)=>a(dx,{colors:l?.palette?.
colors??null,image:d,onOpen:o(x=>n({assets:[r],index:0,opener:x,state:g.name}),"onOpen"),sprite:p,state:g,tick:f},b)):a(Hl,{asset:e,awake:t})})}o(px,"SpriteSet");function ux({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=fr();return a("div",{className:"cs-b-pm-set",ref:s,children:[m("b",{children:[a("span",{children:e.name},"name"),...Vp({fresh:n,noted:r})]},"nam\
e"),i?a(px,{asset:e,awake:t},"states"):null]})}o(ux,"SpriteRow");var Jp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],CE=["all","new","noted"],mx=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),fx=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function KE(e,t,n){let r=(e||[]).filter(s=>Jp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(Jp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(KE,"artFilters");function hx({game:e,notes:t,since:n}){let r=Ks(e?.
id,e?.sourceDigest),[s,i]=N("all"),[l,c]=fr(()=>null),d=G(null),p=KE(r,t,n),u=new Set(p.new.map(f=>f.path)),h=o(f=>({asset:f,awake:c,fresh:u.has(f.path),noted:!!t[f.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[s]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?m("div",{className:"cs-b-pm-art",children:[a(lx,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Jp.flatMap(([f,g])=>{
let b=p[s].filter(x=>x.kind===f);return b.length?[CE.includes(s)?a("small",{children:g},`h:${f}`):null,...b.map(x=>a(f==="sprite"?ux:Hl,h(x),x.path))]:[]})})]}):null]})}o(hx,"ArtCard");function Xp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Xp,"playableSha");function NE(e){return e?.web?.buildId??Xp(e)}o(NE,"playableIdentity");function _s(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=NE(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(_s,"playableUpdate");function bx(e,t){return t?.isError?be(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Qe(t.error,"run the player"):e?.
id===xt&&t?.data?.error?String(t.data.error):null}o(bx,"playerFailure");function Gn({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||bx(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(j,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(D,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Gn,"PlayerNotice");function gx({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Xe,{children:`Starting the player for ${e.title}…`})})}o(gx,"Starting");
var BE=8e3;function RE(e,t){let[n,r]=N(null);return _(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),BE);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(RE,"useFrameShown");function Ln({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:h=null}){let f=RE(c??null,s),g=null;if(e){let b=n?.data;bx(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(vt,{children:b.error}),Mt(e)?null:a(ws,{icon:"comme\
nt-discussion",run:o(()=>Ht(p,e,Bi(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:a(gx,{game:e},"starting"),a(hm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(gx,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Xe,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,h]})}o(Ln,"PlayerStage");function Xr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(vt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(j,{onClick:t,size:"sm",variant:"default",children:[a(D,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(Xr,"PlayerAway");function xx({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(xx,"Screen");function Fn(e,t=!1){return!!(e?.webExport&&Xp(e)||t&&e?.rom)}o(Fn,"canPlayInBuild");function ME({game:e}){let[t,n]=Dr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(xx,{className:"cs-b-p\
c-img",game:e,image:n})})}o(ME,"PlayScreen");function Do({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(ME,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(D,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Do,"PlayCard");var PE={done:"Done",now:"Building",next:"Next"};function TE(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Dt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(TE,"doing");function _E({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(xs,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[Fn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Br,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(_E,"Ready");function yx({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(_E,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:TE(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(D,{name:"check",
size:12}):null,a("em",{children:PE[p.state]})]},u))})]})}o(yx,"BuildProgress");function IE(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(IE,"sections");function wx({plan:e}){let t=To.map(n=>[n,e.approved.includes(n)?Db(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...IE(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Dn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${ke}`})]})]})}o(wx,"PlanSheet");function vx({plan:e,work:t,onWork:n}){let r=ji.findIndex(([s])=>s===Ib(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:ji.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(D,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(vx,"PlanTrack");var DE=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function kx({questions:e,onSend:t}){let[n,r]=N(0),[s,i]=N(()=>e.map(()=>"")),l=G(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((h,f)=>f===n?p:h);i(
u),c?t(DE(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,h)=>h===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(kx,"QuestionForm");function OE({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Dn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),Dn[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(OE,"SkipDialog");function Ax({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:Dn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(OE,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Ax,"Revie\
wBar");var GE={...bi,"D-pad":["←","↑","↓","→"]},Sx=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function LE({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:Sx(GE[t.
button]??[])}),a("td",{children:Sx([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(LE,"Controls");var Ex=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Cx({brief:e}){return m("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Ex("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Ex("Controls",a(LE,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(Cx,"BriefCard");var FE="ABCDEFGHIJKL";function zE({stage:e,option:t}){return e==="cover"?a(Jt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(zE,"Pictu\
re");function Kx({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Dn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(zE,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:FE[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(Kx,"OptionsCard");function Zp({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Zp,"LevelCard");function Nx({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(Cx,{brief:c}):null:l==="art"?a(hx,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(Zp,{tuning:c.tuning}):null:c.options?.length?a(Kx,{onPick:To.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Nx,"StageCard");function Bx({children:e}){let t=G(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Bx,"PlanTa\
il");function jE(e,t,n){let r=To.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Dn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Dl}${s}. Skip the rest of the reviews and build the\
 game.`:`${Dl}${s}.`}o(jE,"approvalMessage");var UE=150;function WE(e,t,n){let[r,s]=N(null),i=e?JSON.stringify(e):null,l=ce(()=>({key:i,seq:0}),[i]),c=G(null);me(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=G(""),p=G({key:null,busy:!1}),u=o(()=>{if(c.current!==l)return Promise.resolve();let h=++l.seq;return i?On({action:"plan",...JSON.parse(i)}).then(f=>{if(c.current!==l||h!==l.seq)return;let g=f?.
ok?{key:i,...f.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,s(g))}).catch(()=>{}):(d.current="",s(null),Promise.resolve())},"load");return _(()=>{let h=p.current.key===i&&p.current.
busy&&t;if(p.current={key:i,busy:t},!h){u();return}let f=setTimeout(()=>{u()},UE);return()=>clearTimeout(f)},[i,t,n]),[r?.key===i&&r.all?r:null,u]}o(WE,"usePlan");function Rx({ctx:e,game:t,pending:n,chat:r,
send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[h,f]=WE(p,u,p&&u?r?.items?.length??0:0),[g,b]=N(!1),[x,y]=N(
null),[k,w]=N({}),C=h?.shown??null;_(()=>{y(null),w({})},[C]),_(()=>{p&&!u&&c()},[u]);let A=h,v=A&&To.includes(C)?A.cards[C]?.options??[]:[],E=!!(A&&C)&&!u,K=Object.keys(k).length,S=E&&C==="art",R=E&&
C==="level"?A.cards.level?.tuning??[]:null,M=ce(()=>R?.length?a(Zp,{tuning:R}):null,[R]),U=A&&E&&!A.building?fx(r?.items):null,T=ce(()=>{if(!A)return null;let I=null;return A.building?I=a(yx,{busy:u,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:A}):E&&!(l&&R?.length)&&(I=a(Nx,{game:t,notes:k,onPick:y,pick:x,plan:A,since:U})),I?a(Bx,{children:I},A.building?"build":C):null},[A,u,A?.building?r:null,e,t,d,
i,E,l,R,k,x,U,C]),P=ce(()=>({aside:M,tail:T}),[M,T]);if(!A)return null;let B=o(async I=>{let L=await On({action:"approve",...p,pick:x,rest:I,review:A.review,stage:C}).catch(()=>null);L?.ok?s(jE(A,x,I)):
O.notify({kind:"error",message:L?.error??"Could not approve it."}),f()},"approve");return{ask:A.questions.length&&!u?a(kx,{onSend:o(I=>{s(I)},"onSend"),questions:A.questions},A.questions.join(`
`)):null,notes:S?k:null,onNotes:S?w:null,placeholder:E?"Or say what to change…":null,review:E?a(Ax,{notes:K,onApprove:o(I=>{B(I)},"onApprove"),onNotes:o(()=>{s(mx(k)),w({})},"onNotes"),plan:A,ready:!v.
length||x!=null}):null,sheet:a(wx,{plan:A}),track:a(vx,{onWork:o(()=>b(!g),"onWork"),plan:A,work:g}),quiet:!g,view:P}}o(Rx,"usePlanSession");var Mx=0,$i=Bt(!0),Zr=Bt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Px=xe(null),_x=xe(null),Ix=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function qE(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||O.state.gateway.get()!=="open"||!t.isActive()||Ix(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?O.requestProfile(i.route,dn,c,d):O.request(dn,c,d),"queryFn")}).catch(
()=>{})}o(qE,"recoverOpen");function Dx(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[q,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Ix(l)+ +(l.state.fetchStatus!=="idle")}]));_x.set({target:t,isCurrent:n,attempts:i})}
o(Dx,"recoverPlayerOpens");function Tx(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Tx,"unavailable");function Is({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=We($i)&&d,h=ze(),f=ae(_x);ae(O.state.connectionId??Px),ae(O.state.profile??Px);let g=Ie(),[b,x]=N(null),[y,k]=N(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Tx(s,null),
key:++Mx})),[w,C]=N(null),A=b?.key===y.key?b:null,v=Tx(s,A),E=l&&u?_s(s,A):null,S=y.visit!==g&&(!A||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==v||E&&E!==y.build,R=S&&r&&!!A&&w!==y.key,M=S&&!R?{target:c,visit:g,id:t,reload:n,enabled:r,empty:v,build:E,key:++Mx}:y;M!==y&&k(M),_(()=>{R&&ja(()=>C(y.key))},[R,y.key,c,t,n,E]);let U=ce(
()=>[q,"player",...e?[e]:[],M.id,M.reload,M.key],[e,M]),T=ye({queryKey:U,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:B,romSha256:I,builtAt:L}=T.
data??{};return _(()=>{if(!r||!u||!f)return;let z=h.getQueryCache().find({queryKey:U,exact:!0}),H=f.attempts.get(z);H&&(f.attempts.delete(z),qE(h,z,M.id,H,f))},[r,u,f,h,U,M.id]),_(()=>{r&&P&&x({key:M.
key,url:P,buildId:B,romSha256:I,builtAt:L})},[M.key,r,P,B,I,L]),{player:T,opened:`${M.target}:${M.id}:${M.reload}`}}o(Is,"usePlayerQuery");var $E={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function eu(e){return String(e??"").replace(/^game-/,"")||"frame"}o(eu,"targetKind");function Ql(e,t){let n=eu(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":$E[n]??"Part of the screen"}o(Ql,"targetLabel");function Ox(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Ox,"targetRect");async function eo(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Et(Hm,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Qe(n,"save screenshots")}}}o(eo,"saveCapture");function HE(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(HE,"annotationText");async function Vl(e,t,n,r=()=>!0){if(!t||Mt(t)||!r())return;let{path:s,failure:i}=await eo(t,typeof n.image=="string"?n.image:"");r()&&(await Ht(e,t,HE(t,n,s),r),i&&O.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(Vl,"annotateGame");async function Jl(e,t,n,r=()=>!0){if(!t||Mt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await eo(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await Ht(e,t,c,r),l&&O.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Jl,"askAboutGame");function Gx(e){let[t,n]=N({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Re((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(pt.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(pt.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(pt.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(pt.MARK_REMOVE,{id:s}),"remove")}}o(Gx,"useA\
nnotate");function Lx(e){let t=Ox(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(Lx,"markPosition");function YE(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${eu(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(YE,"markDetail");async function Fx({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){O.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await eo(t,d.image)),!!l())){if(!i()){c(u);return}QE({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(Fx,"sendMarks");function QE({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${Ql(u.
name,u.role)}`,image:u.image,detail:YE(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);Kl(e,d,p),l&&O.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(QE,"attachMarks");var zx="[role^=menuitem]";function tu({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=N(!1),d=G(null),p=G(null),u=o((h=!0)=>{c(!1),h&&p.current?.focus()},"close");return _(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(zx)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(D,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?u(!1):_l(h,h.currentTarget,zx),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{u(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?a(D,{name:h.icon,size:13}):null,a("span",{children:h.label}),h.checked?a(D,{name:"check",size:12}):null]},h.id))}):null]})}o(tu,"BarMe\
nu");var to=Object.freeze(["fit",2,3,4]),Xl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),VE=o(e=>({width:xo*e,height:pn*e}),"screenAt"),JE=o(e=>{let t=xo*e/ah;return{width:t,height:t/ih}},"deviceAt");function XE(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(XE,"largestStep");function jx(e,t,n){let r=e==="device"?JE:VE,s=XE(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:to.filter(l=>l==="fit"||l<=s)}}o(jx,"playerSize");function zn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(D,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(zn,"BarButton");function Ux({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:h,onMore:f,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
tu,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(zn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(zn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${ke}`,onClick:u}),a(zn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(zn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(zn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),a(tu,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:to.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:Xl(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${ke}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{to.includes(y)?r({scale:y}):y==="ask"?p():f(y)},"onPick")}),a(zn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(zn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(Ux,"ControlBar");function Wx({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(D,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(zn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(zn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(Wx,"AnnotateBar");function ZE({mark:e,onColor:t}){let n=G(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(ZE,"Colors");function eC({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:Ql(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:Lx(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(D,{name:"close",size:12})})]}),e.colors?.length?
a(ZE,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(eC,"MarkCard");function qx({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(eC,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${ke}. Change its colours here to try them on the frozen frame.`})]})}o(
qx,"AnnotatePanel");var tC=12,$x=o(e=>String(e).trim().toLowerCase(),"keyOf"),nC={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},Hx={failed:0,untested:1,review:1,todo:2};function rC(e){
let t=o((s,i)=>(s??[]).map(l=>({key:$x(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${$x(s.id)}`,text:ki(s),state:nC[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>Hx[s.state]-Hx[i.state])}o(rC,"reportChecks");var nu=o(()=>({ticks:{},reported:{}}),"emptyBuild");function Yx(e,t,n={}){
let r=n[t]??nu(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of rC(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(Yx,"checklist");function Qx(e,t,n,r){let s=e[t]??nu(),i={...s.ticks};return r?i[n]=!0:delete i[n],Jx(
{...e,[t]:{...s,ticks:i}})}o(Qx,"withTick");function Vx(e,t,n,r){let s=e[t]??nu(),i={...s.ticks};return delete i[n],Jx({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(Vx,"withReport");function Jx(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,tC).map(n=>[n,e[n]]))}o(Jx,"trim");function Xx(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(Xx,"promptFor");function Zx(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(Zx,"messageFor");var ey="playtest",oC=40,ty=o(e=>{let t=e.storage.get(ey,null);return t&&typeof t=="object"?t:{}},"readAll"),hr=new Map,ru=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function ny(e,t,n){for(let[
r,s]of[...hr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(hr.delete(r),hr.set(ru(e,t,n,d,p),s))}}o(ny,"bindPlaytest");function sC(e){let t=hr.get(e)??xe({entries:[],sending:!1});return hr.delete(
e),hr.set(e,t),hr.size>6&&hr.delete(hr.keys().next().value),t}o(sC,"sessionFor");function iC(e,t,n,r){let s=ty(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?Qx(i,n,c.key,!0):Vx(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(ey,Object.fromEntries([...l.slice(-(oC-1)),[t,i]]))}o(iC,"remember");function ry({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=N(()=>sC(s)),{entries:p,sending:u}=ae(d),h=G(!1);_(()=>(h.current=!0,()=>{h.current=!1}),[]);let f=p.map(([,w])=>w).filter(w=>w.text.trim()),g=ty(e)[t.id],
b=ce(()=>Yx(r,n,n?g:{}),[r,n,g]),x=b.filter(w=>["fixed","failed","untested","review"].includes(w.state)),y=o((w,C)=>{let A=d.get();if(A.sending)return;let v=new Map(A.entries);C?v.set(w,C):v.delete(w),
d.set({entries:[...v],sending:!1})},"update"),k=o(async()=>{if(!l()||d.get().sending||!f.length)return!1;let w=c.current,C=o(()=>h.current&&w&&c.current===w&&l(),"current"),A=[];d.set({entries:p,sending:!0});
try{for(let[K,S]of f.entries()){if(!S.image)continue;if(!C())return!1;let{path:R,failure:M}=await eo(t,S.image);if(!R)return O.notify({kind:"warning",message:"Could not attach frame: "+M}),!1;let U="F\
rame "+(K+1);A.push({path:R,name:U,image:S.image,detail:U+" for item "+(K+1)+": "+R})}if(!C())return!1;let v=Zx(t,n,f);return await i(v,v,A,{mustLand:!0,retryInPlayer:!0,onBound:gb})?(d.set({entries:[],
sending:!1}),n&&iC(e,t.id,n,f),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:f,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:k}}o(ry,"usePlaytest");var Hi=o((e,t)=>({x:Math.max(0,Math.min(xo-1,Math.floor(e))),y:Math.max(0,Math.min(pn-1,Math.floor(t)))}),"position");function ou({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
xo*100+"%",top:(e.y+.5)/pn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(ou,"Pin");function oy({capture:e,cancel:t}){let[n,r]=N(e.pin),s=G(null);return _(()=>{s.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Hi(80,72);r(Hi(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Hi(80,72):Hi(xo*(c.clientX-d.left)/d.width,pn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(ou,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Hi(80,72)),children:[a(D,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(oy,"PinEditor");var jn={key:null,text:"Report issue"},sy={text:"",image:"",pin:null},aC=o(e=>e.state!=="done"&&e.state!=="reported","available");function iy({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(ou,{point:e.pin})]}):null}o(iy,"Thumbnail");function lC({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return m(Ye,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(iy,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??jn),children:a(D,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(D,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(D,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(D,{name:"send",size:14}),
"Send feedback"]})]})]})}o(lC,"Review");function cC({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(aC(i)?i.
state==="todo"?1:0:2)===r);return s.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(D,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(cC,"CheckList");function ay(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:h,
drafts:f,items:g,pending:b,update:x,send:y,sending:k}=ry(e),[w,C]=N("question"),[A,v]=N(null),[E,K]=N(!1),S=G(null),[R,M]=N(!1),U=G(null),T=G(null),P=b.filter(se=>!f.get(se.key)?.text.trim()),B=A??P[0]??
b[0]??jn,I=B===jn,L=f.get(B.key)??sy,z=I?{text:jn.text,replies:[]}:Xx(B,s),H=w==="review"&&h.length>0,Q=w==="list"||!H&&!A&&!b.length&&g.length>0,Y=b.findIndex(se=>se.key===B.key),Z=!E&&!I&&b.slice(Y+
1).find(se=>!f.get(se.key)?.text.trim()),F=h.length,$=k||R,V=c&&I&&!Q&&!H;me(()=>{V&&(S.current=f.get(null))},[V]);let ie=o((se,le=!1)=>{v(se),K(le),C("question"),d(!0)},"select"),ee=o(()=>{C("review"),
d(!0)},"showReview"),Ae=o(se=>{v(B);let le={item:I?null:B,question:z.text,...L,...se},Ne=le.choice==="Other"?"":le.choice;le.text=[Ne,le.note?.trim()].filter(Boolean).join(" · "),x(B.key,le)},"change"),
we=o(()=>{Z?ie(Z):F?ee():(v(null),d(!1))},"next"),W=o(async(se,le=B)=>{let Ne=p.current,He=f.get(le.key);M(!0);try{let Le=se&&He?.image||await t.snap();if(!Ne||p.current!==Ne)return;if(!Le){O.notify({
kind:"warning",message:"The game frame could not be captured."});return}let qe=o(oe=>x(le.key,{...sy,item:le===jn?null:le,question:le===jn?jn.text:z.text,...He,image:Le,pin:oe}),"apply");v(le),se?l({image:Le,
pin:He?.pin,apply:qe}):qe(null)}finally{M(!1)}},"capture"),te=o(()=>{ie(jn),n&&!f.get(null)?.image&&W(!1,jn)},"reportIssue"),re=o(()=>{x(null,S.current),v(null),E?ee():d(!1)},"cancelIssue"),Ee=o(async()=>{
await y()&&(v(null),C("question"),d(!1))},"submit");_(()=>{if(!c||!T.current)return;let se=T.current,le=se.closest(".cs-ip"),Ne=se.closest(".cs-b-tx"),He=le.offsetHeight;return Kt(Le=>{let qe=le.offsetHeight-
He;if(He=le.offsetHeight,!Le.some(oe=>oe.target===se)){if(qe<=0)return;let oe=se.getBoundingClientRect(),fe=Ne.getBoundingClientRect();if(oe.top-qe>=fe.bottom||oe.bottom-qe<=fe.top)return}se.scrollIntoView?.(
{block:"nearest"})},se,le)},[c]);let ve=I||L.choice==="Other"||L.addNote||L.image||E;_(()=>{c&&ve&&!$&&!H&&!Q&&U.current?.focus()},[c,ve,$,H,Q,B.key]);let Ge=F?m("button",{type:"button",className:"cs-\
b-link",onClick:ee,children:[a(D,{name:"note",size:14})," Review (",F,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"cs-b-pm-btn","aria-label":"\
Playtest",onClick:()=>ie(null),children:[a(D,{name:"checklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"cs-pt-note",title:i,children:i}):
null,a("span",{className:"cs-grow"}),Ge,m("button",{type:"button",className:"cs-ip-btn",disabled:$,onClick:te,children:[a(D,{name:"flag",size:14}),"Report issue"]})]});let de=o(()=>{P.length?ie(P[0]):
g.length?C("list"):d(!1)},"back"),ne=o(se=>{x(se.item?.key??null,null),F===1&&ie(se.item??jn)},"remove");return m("fieldset",{ref:T,className:"cs-pt-panel",disabled:$,"aria-label":"Playtest",children:[
m("div",{className:"cs-b-pm-review",children:[a("b",{children:H?"Review feedback":Q?"All checks":I?"Report issue":"Playtest"}),H&&r?m("span",{className:"cs-b-bn",children:["Build #",r]}):null,!Q&&!H&&
Y>=0?m("span",{className:"cs-pt-progress",children:[Y+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!H&&!Q&&g.length?m("button",{type:"button",className:"cs-b-link",onClick:()=>C("list"),children:[
"All checks (",g.length,")"]}):null,H?null:Ge,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(D,{name:"chevron-down",size:14})})]}),H?a(lC,
{answers:h,edit:se=>ie(se,!0),remove:ne,send:Ee,enabled:u,back:de}):Q?a(cC,{items:g,choose:se=>ie(se)}):m(Ye,{children:[I?null:m(Ye,{children:[a("div",{className:"cs-pt-question",children:z.text}),a("\
div",{className:"cs-pt-row",children:[...z.replies,"Other"].map((se,le)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":L.choice===se,onClick:()=>Ae({choice:se,outcome:se==="Other"?
null:le===0?"works":"issue"}),children:se},se))})]}),ve?m("div",{className:"cs-pt-entry",children:[a(iy,{answer:L}),a("textarea",{ref:U,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"What\
 happened?",rows:2,value:L.note??"",onChange:se=>Ae({note:se.target.value,addNote:!0})}),L.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>Ae({image:"",pin:null}),
children:a(D,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{W(!0)},children:[a(D,{name:"locati\
on",size:14}),L.pin?"Edit pin":"Pinpoint"]}),L.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{W(!1)},children:a(D,{name:"device-camera",
size:14})}),!ve&&L.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>Ae({addNote:!0}),children:[a(D,{name:"note",size:14}),"Add note"]}):null,a("span",{className:"cs-grow"}),I?a("butt\
on",{type:"button",className:"cs-ip-btn",onClick:re,children:"Cancel"}):L.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(B.key,null),children:"Clear"}):a("button",{type:"button",className:"\
cs-ip-btn",onClick:we,children:"Skip"}),L.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:we,children:[Z?"Save & next":"Review",a(D,{name:"arrow-right",size:14})]}):null]})]})]})}
o(ay,"PlaytestPanel");var dC=["Left","Up","Down","Right"],pC=["A","B","Start","Select"];function uC(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of dC){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===bi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...pC.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(uC,"rows");function ly({controls:e,bindings:t=bi,frameRef:n,active:r,stacked:s}){
let[i,l]=N([]);return _(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===Tt.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
Tt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(D,{name:"record-keys",size:16}),"PC controls"]}),uC(e,t).map(({label:c,button:d,keys:p,pad:u})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(h=>a("div",{className:u?
"cs-pc-pad":"",children:h.map(f=>a("kbd",{className:r&&i.includes(f)?"held":"",children:f},f))},h[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(ly,"PcControls");var py="inlinePlayer",cy={view:"screen",scale:"fit",finish:"",panel:!1},su=xe(null);function uy(e){let t={...cy,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:to.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:cy.finish,panel:t.panel===!0}}o(uy,"clean");var dy=o(e=>su.get()??uy(e.storage.get(py,null)),"current");function Zl(e){
let t=ae(su)??dy(e),n=Re(r=>{let s=uy({...dy(e),...r});e.storage.set(py,s),su.set(s)},[]);return[t,n]}o(Zl,"usePlayerPrefs");async function mC({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await eo(e,n);s()&&(i?Kl(t,[{key:i,path:i,name:"this frame"}],r):(cs(t,r),O.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(mC,"attachFrame");async function my({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await mC({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(my,"askAboutMoment");var fC=300,hC=220,fy=176,iu=16,gC=40,bC=760,xC=.74;function yC(e,t,n){let[r,s]=N({width:0,height:pn});return me(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let h=Math.round(window.innerHeight*(t?.38:xC));if(t&&n==="screen"){let f=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-f-2*iu-gC,x=Math.min(h,3*pn);h=Math.max(x,Math.min(b,4*pn))}s({width:i.clientWidth,height:h})},"measure"),u=Kt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(yC,"useRoom");function wC(e){let[t,n]=N(!1);return _(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(wC,"useFullScreen");function Ds({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=ae(Pt),h=u===p,f=We(Da);_(()=>{(u===null||u==="page")&&Ct(p)},[u,p]),_(()=>()=>tn(p),[p]);let[g,b]=N(0),[x,y]=Zl(e),k=f(),w=We($i)&&k,{key:C,canUseBackend:A}=We(Zr),
{player:v,opened:E}=Is({scope:"build",id:t.id,reload:g,game:t,queryFn:Oa(t.id,f),enabled:h,canRequest:k,followBuild:!0,target:C}),K=G(null),S=G(null),R=Re(Fe=>{S.current=Fe,d(Fe)},[d]),M=G(null),U=`${E}\
:${v.data?.buildId??v.data?.romSha256}`,T=h&&v.data?.url?`${U}:${v.data.url}`:null,P=G([]);_(()=>{let Fe=P.current.filter(Pe=>Pe.frame===S.current);if(P.current=w?[]:Fe,w)for(let Pe of Fe)Pe.submit()},
[T,w]);let[B,I]=N(null),L=B&&B.frame===T&&h?B:null,z=Rn({ctx:e,frameKey:T,frameRef:S,scopeRef:K,visible:h&&!L}),H=Gx(z),{aside:Q}=We(Ms),[Y,Z]=N(()=>!Q&&x.panel),[F,$]=N(!1),V=Y&&!L&&!H.active,ie=yC(K,
V,x.view),ee=wC(M),Ae=!!Q&&!H.active&&!Y,we=ie.width<(H.active?bC:fy+320+2*iu),W=ru(C,t.id,n,i?.n,v.data?.buildId??v.data?.romSha256),te=G(x.panel);_(()=>{te.current!==x.panel&&(te.current=x.panel,Z(x.
panel))},[x.panel]),_(()=>I(null),[T,W]),_(()=>{if(!H.active)return;let Fe=o(Pe=>{Pe.key==="Escape"&&!Pe.target?.closest?.("textarea, input")&&H.cancel()},"escape");return window.addEventListener("key\
down",Fe),()=>window.removeEventListener("keydown",Fe)},[H.active]);let re=v.data?.skins??[],Ee=G(null),ve=o(Fe=>re.some(Pe=>Pe.id===Fe),"has"),Ge=Ee.current?.frame===T?Ee.current.id:null,de=ve(x.finish)?
x.finish:Ge??v.data?.skin??"";ve(de)&&(Ee.current={frame:T,id:de});let ne=ce(()=>`view=${x.view}&color=${de}`,[T]),se=!!v.data?.url&&z.frame.ready,le=o(()=>{z.send(pt.VIEW,{view:x.view}),z.send(pt.FINISH,
{id:de})},"sync");_(()=>{se&&le()},[se,x.view,de]);let Ne=we?0:Ae?hC:H.active?fC:fy,He=ee?{width:screen.width,height:screen.height}:{width:Math.max(160,ie.width-Ne-2*iu),height:Math.max(pn,ie.height)},
Le=jx(x.view,x.scale,He);_(()=>{Ae&&K.current?.scrollIntoView?.({block:"end"})},[Ae,Le.height]);let qe={onAsk:o(()=>{my({bridge:z,game:t,stored:n,canUseBackend:A})},"onAsk"),onAnnotate:H.start,onShot:o(
()=>z.press("screenshot"),"onShot")},oe=o(async()=>{let Fe=S.current;if(Fe){$(!0);try{await Fx({bridge:z,build:i?.n??null,game:t,notes:H.notes,stored:n,canUseBackend:A,sameFrame:o(()=>S.current===Fe,"\
sameFrame"),defer:o(Pe=>P.current.push({frame:Fe,submit:Pe}),"defer")})}finally{$(!1)}}},"done"),fe=a(ly,{controls:t.card?.controls,bindings:z.frame.buttons,frameRef:S,active:se&&!L&&!z.frame.paused,stacked:V&&
!we},U),_e=H.active?a(qx,{annotate:H,layout:we?"tabs":"side"}):Ae?m("div",{className:"cs-ip-aside",children:[fe,Q]}):fe,Se=v.data?.url&&a(ay,{bridge:z,build:i?.n,canUseBackend:A,ctx:e,enabled:w&&se,frameRef:S,
game:t,note:r,onSend:l,open:Y,ready:se,report:s,sessionKey:W,setOpen:Z,onPin:o(Fe=>I({...Fe,frame:T}),"onPin")},W),$e=H.active?a(Wx,{busy:F,count:H.marks.length,onCancel:H.cancel,onDone:o(()=>{oe()},"\
onDone"),title:t.title}):a(Ux,{...qe,fits:Le.fits,finish:de,frame:z.frame,build:i?.n,onClose:c,onFull:o(()=>{M.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Fe=>Fe==="restart"?z.
press("restart"):z.press("record-video"),"onMore"),prefs:x,ready:se,setPrefs:y,skins:re,title:t.title}),pe=h?m("div",{className:L?"cs-ip-stage marking":"cs-ip-stage",children:[a(Gn,{game:t,onRefresh:o(
()=>b(Fe=>Fe+1),"onRefresh"),player:v,refreshing:v.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:L?!0:void 0,ref:M,children:a("div",{className:"cs-ip-fit",style:{width:`${Le.
width}px`,height:`${Le.height}px`},children:a(Ln,{ctx:e,frameKey:U,frameRef:R,game:t,player:v,query:ne,ready:se,visible:!0})})}),L?a(oy,{capture:L,cancel:o(()=>I(null),"cancel")}):null]}):a(Xr,{onBring:o(
()=>Ct(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${we?" narrow":""}${V?" testing":""}`,ref:K,children:[L?null:$e,m("div",{className:"\
cs-ip-body",children:[pe,we?null:_e]}),we?_e:null,a("div",{hidden:!!(L||H.active||!h),children:Se})]})}o(Ds,"InlinePlayer");var vC=new Set(["project_create","project_create_blank","project_select"]);function hy(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(vC.has(ht(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(hy,"rootOf");var ec=/\s*\((recommended|suggested)\)\s*$/i;function kC({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=N({}),[l,c]=N({}),[d,p]=N(!1),u=r.every(b=>s[b.qid]),h=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),f=G(null);_(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let k=Number(x.key),w=r.find(A=>!s[A.qid])??r[r.length-1],C=Array.isArray(w?.choices)?w.choices:[];k>=1&&k<=C.length&&(x.preventDefault(),h(w.qid,C[k-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await cp(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,x)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,k)=>{let w=ec.test(y),C=y.replace(ec,"");return m("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:k+1}),a("span",{className:"cs-grow",children:C}),w?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let k=y.target.value;c(w=>({...w,[b.qid]:k})),h(b.qid,k.trim()?k:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[a(j,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${ke} is waiting for you`}),a(j,{onClick:o(()=>Tn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(kC,"BuildQuestions");function gy({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ei[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(D,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${ke} needs your OK`:`${ke} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(j,
{onClick:o(()=>{cp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ei[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:o(()=>Tn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(kC,{item:t,stored:e})]})}o(gy,"BuildPromptCard");function by({chat:e,onStop:t}){let n=gn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),i=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${ke} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${ke} is ${Dt(i)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${ke} is writing`:e.activity==="compacting"?`${ke} is tidying up the conversation`:e.activity==="prepa\
ring"?`${ke} is getting the next step ready`:`${ke} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${ke} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Ki(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:o(()=>Tn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(by,"BuildStatus");var AC=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function xy(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}o(xy,"firstVisibleTurn");function yy(e,t,n,r){if(!t)return null;
let s=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let p of e[d].querySelectorAll(AC)){let u=p.getBoundingClientRect();!s&&u.top>=n&&u.top<r&&(s=p,i=u.top),u.top<n&&u.
bottom>n&&(l=p,c=u.top)}return s?{node:s,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}o(yy,"placeFromTurns");function wy(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return yy(r,xy(r,t),t,n)}o(wy,"readingPlace");var Yi=new Map;function vy(e,t,n){if(n)return Yi.delete(e),null;let{top:r,bottom:s}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=xy(i,r);return e&&l?Yi.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):Yi.delete(e),yy(i,l,r,s)}o(vy,"trackScrollPlace");function au(e,t,n){let r=t.findIndex(s=>s.key===Yi.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}o(au,"placeLimit");function ky(e,t){let n=Yi.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.
scrollTop+=s.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(ky,"returnToPlace");function Ay(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
o(Ay,"firstSend");function Sy(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Sy,"settleEntries");var SC={added:"+",changed:"~",removed:"−"};function Ey(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(ks(r)?r:As(t,r));return s?{path:s,version:n,kind:pr(s),step:e.text}:null}o(Ey,"changeImage");
function Cy(e,t){let n=Gl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Ey(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&qp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(h=>h.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:bt(u),unlisted:!0,image:Ey({asset:u,text:bt(u)},t,c)}))],edited:l,primary:i}}o(Cy,"buildCardArt");function EC({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Mr(t?e:null,c),u=Mr(e,d),h=We(Yt),[f,g]=N(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let C=await Ke(Em,{path:e,root:h,version:p.asset.versionId},2e4);if(!C?.ok)throw new Error(C?.error??"It could not be put back.");Ha(e,C.path),g("undone")}catch(C){g(null),
O.notify({kind:"error",message:`Could not undo ${x}: ${be(C).message}`})}},"undo"),k=o((C,A,v)=>a("button",{"aria-label":b?`Look closer at ${A.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:v?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(E=>i?.({path:e,version:v?d:c,kind:pr(e),step:A},E.currentTarget),"onClick"),type:"button",children:a(Wr,{loaded:C})}),"side"),w=b&&r&&f!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?k(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,k(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),w&&f!=="undone"?a(j,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,w&&f!==
"undone"?a(j,{disabled:f==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),w&&f==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(j,{onClick:o(()=>l?.(`I put back the earlier version of ${bt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(EC,"BeforeAfter");function Ky({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:SC[e.kind]??"~"}),e.image?a(Oi,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Ky,"ChangeRow");function CC({change:e,onOpen:t}){let{state:n}=Mr(e.image.path,
e.image.version);return n==="none"?null:a(Ky,{change:e,onOpen:t})}o(CC,"UnlistedRow");function KC({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?CC:
Ky,{change:n,onOpen:t},r))})}o(KC,"ChangeList");function Ny({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(D,{name:e,size:13})})}o(Ny,"Mark");function lu({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(Ny,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(lu,"Lines");function Os({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Os,"Section");function By({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:h,onSend:f,playLabel:g}){let[b,x]=N(!1),y=s?.state==="failed",{changes:k,edited:w}=e,{tested:C,failed:A,untested:v}=Ah(l),E=l?.notes??
[],K=l?.difficulty,S=i.unfinished,R=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?bt(t):"Done"),M=l?.summary,U=[...new Set([t,...w])].filter(Boolean),T=[[C.length,"check","ok","play-tested"],
[A.length,"close","bad","failed"],[v.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([L])=>L),P=M||k.length||T.length||K||S||n,B=U.map(L=>a(EC,
{actions:d&&!u,alone:!s&&L===t,from:i.startedAt,onOpen:h,onSend:f,path:L,to:i.endedAt},L)),I=p&&!y;return m("div",{className:y?"cs-b-bc bad":I?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...I?B:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:I?R:void 0,children:R}),y?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?hs(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,S?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...I?[]:B,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([L,z,H,Q])=>m("li",{children:[a(Ny,{icon:z,tone:H}),a("b",{children:L}),a("span",{children:Q})]},Q))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${ke} to fix it`})}):null,P?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(D,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[M?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:M}):null,S?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[S.reason,S.notCurrent,...S.notVerified].
filter(Boolean).map((L,z)=>a("p",{children:L},z))]}):null,k.length?a(Os,{heading:k.every(L=>L.kind==="added")?"Made":"Changed",wide:!0,children:a(KC,{changes:k,onOpen:h})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,C.length?a(Os,{heading:"Play-tested",wide:!0,children:a(lu,{icon:"check",lines:C,tone:"ok"})}):null,A.length?a(Os,{heading:"Failed",wide:!0,children:a(lu,{icon:"close",
lines:A,tone:"bad"})}):null,v.length?a(Os,{heading:"Not tested",children:a(lu,{icon:"circle-large",lines:v,one:!0})}):null,E.length?a(Os,{heading:"You might notice",children:E.map((L,z)=>a("p",{children:L},
z))}):null,K?a(Os,{heading:"Difficulty",children:a("p",{children:K})}):null]}):null]})}o(By,"BuildCard");function Ry({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>cs(e,n),"onClick"),type:"button",children:n},n))})}o(Ry,"NextSteps");function My({frames:e,onOpen:t}){let[n,r]=N(0),[s,i]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=_t(c.path,c.version),p=l===e.length-1;return _(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(Oi,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(D,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(My,"FrameReplay");function Py({helper:e,now:t}){let n=mr(e,t),r=tx(e),s=[e.model?["Model",ut(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Vr(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(Py,"HelperCard");function tc({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=ex(e),time:c=null}){let[d,p]=N(!1),u=Wl[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(Io,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Vr(mr(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
D,{name:"chevron-right",size:12})})]}),d&&s?a(Py,{helper:e,now:t}):null]})}o(tc,"HelperRow");function NC({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(NC,"Summary");function Ty({helpers:e,stored:t,picked:n=null}){
let[r,s]=N(!1),i=e.some(d=>d.status==="working"),l=gn(i),c=e.map(d=>a(tc,{helper:d,now:l,onOpen:o(()=>sl(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(Io,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(NC,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Vr(nx(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(D,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(Ty,"HelperGroup");function _y({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(tc,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>sl(n,e.helper):null,time:hs(t),title:s})})}o(_y,"HelperNotice");function Iy({helpers:e,stored:t}){let[n,r]=N(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await cl(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(j,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Iy,"HelperWaiting");var BC="800px 0px",Dy=new WeakMap;function RC(e,t){let n=e.closest(".cs-b-tx"),r=Dy.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:BC})},Dy.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(RC,"whenNear");function Oy(){let e=G(null),[t,n]=N(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:RC(e.current,()=>n(!0)),[t]),[e,t]}o(Oy,"useNearView");var MC=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Gy(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
MC()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(Gy,"useFoldBody");var nc="cs-b-fold";function PC({text:e}){let t=G(null),[n,r]=N(!1),[s,i]=N(!1),l=G(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");me(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),me(()=>Kt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(nc,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(PC,"Thought");function rc({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(D,{name:t?"thinking":"comment",size:12})}),t?a(PC,{text:e.text.trim()}):
a(rn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(rc,"Said");function TC({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(D,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(ec,"")},r))}):null]})}o(TC,"Answered");function Oo({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Ki(e-t):""}),n]})}o(Oo,
"TraceRow");function _C({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(Cs,{asset:n})},`${n.path}\
#${n.version}`))})}o(_C,"AssetStack");function Qi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=Ka(),[u,h]=Di(c&&`fold:${c}`,null),f=u?.live===
t?u.shown:t&&!d,g=Gy(f&&e.entries.length>0),b=G(null),x=G(!1);me(()=>{let R=b.current?.parentElement.nextElementSibling;!f&&x.current&&(x.current=!1,b.current.focus()),R&&(R.inert=!f)},[f]);let y=e.steps.
length,k=t?Date.now()-4e3:null,w=t?a("i",{className:"cs-b-spin"}):a(D,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),C=n&&r?fs(r-n):null,A=t?e.running?Dt(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,v=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(R=>R.type==="thought")?"Thought":"Activity",E=new Map;for(let R of e.assets){let M=E.get(R.version)??
[];M.push(R),E.set(R.version,M)}let K=Gl(e,i),S=g.drawn?e.entries.map((R,M)=>R.type==="step"?a(Oo,{at:R.tool.startedAt,since:n,children:a(_o,{assets:E.get(R.tool.id)??[],freshFrom:k,named:!0,onOpenAsset:l,
tool:R.tool})},R.tool.id??`step${M}`):a(Oo,{at:R.item.at,since:n,children:R.type==="asked"?a(TC,{item:R.item}):a(rc,{item:R.item,onOpenAsset:l,root:i,thought:R.type==="thought"})},`${R.type}${M}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!f}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:w}),A?a("b",{children:A}):null,v?a("span",{children:v}):null,
t?a("span",{className:"cs-b-dur",children:a(gs,{since:n})}):C?a("span",{className:"cs-b-dur",children:C}):null,a(D,{name:f?"chevron-down":"chevron-right",size:12})]}),K.length&&!f?m("button",{"aria-la\
bel":`See the ${K.length===1?"picture":`${K.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(R=>l?.(K[0],R.currentTarget),"onClick"),type:"button",children:[a(_C,{assets:K}),a("\
span",{children:`${K.length} ${K.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:S})})}):null]})}o(Qi,"Worked");function Ly({user:e,notice:t=null,stored:n}){return e.notice?a(_y,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Sl,{item:r},Pr(r)))}):null,a("span",{children:e.text})]})}o(Ly,"UserMessage");function IC({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:h,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:k,helpers:w=null,pickedHelper:C=null}){let A=w?.helpers??[],v=Ub(Ui(e,d),w?.stepIds??
[]),E=A.filter(de=>de.status==="working"&&(de.waited||!t)),K=e.user,S=v.end,R=S?.at??null,M=t||e.items.length>0,U=K?.at??S?.startedAt??null,T=We(Il),P=t||!T&&v.entries.length>0,B=S?.status==="complete"&&
l?.state==="failed"?"error":S?.status??null,I=v.report,L=!t&&(l||I),z=t?null:Cy(v,d),H=l?.state==="failed"?null:z?.primary,Q=v.frames,Y=Q.at(-1)??null,Z=[...v.assets];for(let de of[...Q,...zi(v.replies,
d),...z?.changes.map(ne=>ne.image)??[]])de&&!Z.some(ne=>ne.path===de.path&&ne.version===de.version)&&Z.push(de);let F=G(null);F.current=Z;let $=Re((de,ne)=>{let se=F.current,le=se.findIndex(Ne=>Ne.path===
de.path&&Ne.version===de.version);le===-1?x([...se,de],se.length,ne):x(se,le,ne)},[x]),V=h&&!s,[ie,ee]=Oy(),Ae=!t&&l?.state!=="failed"&&!H&&Y?a(My,{frames:Q,onOpen:$}):null,we=H?l?[]:[H]:Ae?Q.map(de=>de.
path):[],W=null,te=null;i&&c&&(s?te=L?a("span",{children:`Playable again when ${ke} finishes`}):null:V?W=a(Ds,{onSend:y,build:l,ctx:p,game:c,note:v.note,onClose:g,onFrame:b,report:I,stored:u},`player:${c.
id}`):Fn(c)?W=a(Do,{game:c,onPlay:f,state:"ready"}):W=a(Do,{game:c,state:"unplayable"}));let re=V||L||H?null:W,Ee=L||H?a(By,{art:z,primary:H,replay:Ae,play:V?null:W,at:R,build:l,chatBusy:s,isLast:k,line:!!l&&
!i,onOpenAsset:$,onSend:y,parts:{...v,startedAt:U??null,endedAt:S?.at??null},playLabel:te,report:I}):Ae,ve=v.outro.map((de,ne)=>a(rn,{item:de,featuredPaths:we,onOpenAsset:$,root:d},`o${ne}`)),Ge=m("se\
ction",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:ie,children:[K?a(Ly,{notice:w?.notice,stored:u,user:K}):null,...e.items.filter(de=>de.kind==="user"&&de.followup).map((de,ne)=>a(
Ly,{user:de},de.submission??`followup${ne}`)),M?m("div",{className:"cs-b-her",children:[K?.model&&r&&(K.model!==r.model||(K.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${ut(K.
model).name}${K.effort?` · ${Ns(K.effort)}`:""}`}):null,...v.intro.map((de,ne)=>a(rn,{item:de,featuredPaths:we,onOpenAsset:$,root:d},`i${ne}`)),P?a(Qi,{endedAt:S?.at??null,folded:T,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:$,parts:v,root:d,startedAt:U??n??(t?Date.now():null),status:B},"worked"):null,A.length?a(Ty,{helpers:A,picked:C,stored:u},"helpers"):null,E.length?a(Iy,{helpers:E,stored:u},"w\
aiting"):null,...ve,Ee,V?W:null,re&&v.note?m("div",{className:"cs-b-bc",children:[re,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:v.note})})]}):re,...v.errors.map(
(de,ne)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:de.
text}),k&&!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(de.text)&&a(j,{size:"sm",variant:"outline",onClick:o(()=>O.navigate(Er(/api key/i.
test(de.text)?"keys":"accounts",void 0,jt())),"onClick"),children:"Reconnect provider"}),k&&!s&&de.resend?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>y(de.resend.text,de.resend.shown,de.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${ne}`)),v.buildFailed&&!t&&!L?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[
a(D,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:v.buildFailed}),k&&!s?a("div",{className:"cs-row",children:a(j,{onClick:o(()=>y("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${ke} to fix it`})}):null]}):null,S?.status==="interrupted"&&k&&!s?m("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,k&&!s&&!t?a(Ry,{stored:u,suggestions:I?.suggestions}):null]}):null]});return a(zd.Provider,{value:!ee,children:Ge})}o(IC,"TurnView");var DC=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),Fy=Sr(IC,(e,t)=>DC(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var Gs=40,zy=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function jy({ctx:e,chat:t,contributions:n,stored:r,game:s,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:p,empty:u,focusTurn:h=null,
onFocusHandled:f}){let g=We(Ms),b=t?.items??[],x=ce(()=>ur(b),[b]),y=G(new Map),k=ce(()=>{let W=new Map;for(let te of Ol(x)){let re=JSON.stringify(te),Ee=y.current.get(te.key),ve=Ee&&Ee.sig===re?Ee.build:
te;y.current.set(te.key,{sig:re,build:ve}),W.set(te.index,ve)}return W},[x]),w=G(new Map),C=ce(()=>{let W=new Map;for(let[te,re]of Fl(x,t?.helpers)){let Ee=JSON.stringify(re),ve=w.current.get(te);w.current.
set(te,ve&&ve.sig===Ee?ve:{sig:Ee,bundle:re}),W.set(te,w.current.get(te).bundle)}return W},[x,t?.helpers]),A=ae(ds),v=ce(()=>A?.stored===r?zl(C,A):null,[C,A,r]),E=We(Yt),K=G(null),S=G(!0),[R,M]=N(!1),
[U,T]=N(()=>au(r,x,Gs)??Gs),P=G(!1),B=!!t?.busy;me(()=>{let W=au(r,x,Gs);P.current=W!==null,S.current=W===null,T(W??Gs),M(W!==null)},[r]),me(()=>{Ay(b)||Sy(K.current)},[r,U]);let I=G(null);me(()=>{let W=K.
current;W&&(P.current?(P.current=!1,ky(r,W),z()):I.current!=null?(W.scrollTop=W.scrollHeight-I.current,I.current=null):S.current?W.scrollTop=W.scrollHeight:M(!0))},[b,t?.queued,U]);let L=G(null),z=o(()=>{
L.current=wy(K.current)},"noteReading");_(()=>{let W=K.current,te=W?.firstElementChild;if(!te||typeof ResizeObserver!="function")return;let re=new ResizeObserver(()=>{let ve=L.current;I.current==null&&
(S.current?W.scrollTop=W.scrollHeight:ve?.node.isConnected&&(W.scrollTop+=ve.node.getBoundingClientRect().top-W.getBoundingClientRect().top-ve.offset,S.current=!!ve.closing&&zy(W),M(Ge=>Ge&&!S.current)))}),
Ee=o(ve=>{S.current=!1,L.current={...ve.detail,node:ve.target,offset:ve.target.getBoundingClientRect().top-W.getBoundingClientRect().top}},"hold");return re.observe(te),W.addEventListener(nc,Ee),()=>{
re.disconnect(),W.removeEventListener(nc,Ee)}},[r]);let H=o(()=>{let W=K.current;W&&(S.current=zy(W),L.current=vy(r,W,S.current),S.current&&R&&M(!1))},"onScroll"),Q=o(()=>{let W=K.current;S.current=!0,
M(!1),W?.scrollTo?.({behavior:"smooth",top:W.scrollHeight})},"jump"),[Y,Z]=N(null);_(()=>{if(!h)return;let W=x.findIndex(re=>re.key===h.key);if(W===-1)return;if(W<x.length-U){T(x.length-W);return}let te=K.
current?.querySelector?.(`[data-turn="${h.key}"]`);te&&(f(null),S.current=!1,te.scrollIntoView?.({block:"start"}),z(),Z({node:te}))},[h,U,x,f]),_(()=>{if(!Y)return;let{node:W}=Y;W.setAttribute("data-f\
lash","true");let te=setTimeout(()=>W.removeAttribute("data-flash"),1600);return()=>{clearTimeout(te),W.removeAttribute("data-flash")}},[Y]);let F=We(Jr),$=Re((W,te,re)=>F({assets:W,index:te,opener:re}),
[F]),V=ce(()=>{for(let W=x.length-1;W>=0;W-=1)if(Gb(x[W]))return W;return-1},[x]),ie=Math.max(0,x.length-U),ee=x.length-1,Ae=ce(()=>{let W=[],te=null;return x.forEach((re,Ee)=>{W[Ee]=te,re.user?.model&&
(te={model:re.user.model,effort:re.user.effort??""})}),W},[x]),we=jl(t);return a(Wi.Provider,{value:we,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:H,ref:K,
children:m("div",{className:"cs-b-col",children:[ie>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:o(()=>{let W=K.current;I.current=W?W.scrollHeight-W.scrollTop:null,T(te=>te+Gs)},"onClick"),
size:"sm",variant:"ghost",children:`Show ${Math.min(ie,Gs)} earlier messages`})},"earlier"):null,x.length?null:u,...x.slice(ie).map((W,te)=>{let re=ie+te;return a(Fy,{build:k.get(re)??null,chatBusy:B,
ctx:e,game:re===V?s:null,isLast:re===ee,helpers:C.get(W.key)??null,pickedHelper:C.get(W.key)?.helpers.includes(v)?v:null,latestBuild:re===V,live:B&&re===ee,turnStartedAt:B&&re===ee?t?.turnStartedAt??null:
null,previousModel:Ae[re]??null,onClosePlayer:c,onFrame:d,onOpenAsset:$,onPlay:l,onSend:p,playerOpen:re===V&&i,root:E,stored:r,turn:W},W.key)}),n,...ip(t).map((W,te)=>m("div",{className:"cs-b-user que\
ued",children:[a("span",{className:"cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${ke} reads this when it finishes`}),a("span",{children:W.text})]},`q${te}`)),t?.
lost?.length&&!B?a(OC,{chat:t,stored:r},"lost"):null,V===-1&&(i||Fn(s))&&x.length&&!B?a("div",{className:"cs-b-her",children:i?a(Ds,{onSend:p,ctx:e,game:s,note:null,onClose:c,onFrame:d,stored:r},`play\
er:${s.id}`):a(Do,{game:s,onPlay:l,state:"ready"})}):null,g.tail]})}),R?m("button",{className:"cs-b-jump",onClick:Q,type:"button",children:[a(D,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(jy,
"Transcript");function OC({chat:e,stored:t}){let n=ip(e).length,r=Ya();return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(D,{name:"debug-pause",size:14}),a("b",
{children:`${ke} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${ke} was working, so its last turn did not finish. What it already made is kept. ${n?`Conti\
nue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${ke} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("\
div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:o(()=>{Vh(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(OC,"LostTurnCard");function Uy({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=We(Zr),d=ae(t),p=Re(A=>t.set(A?l:null),[t,l]),{openFor:u,since:h,capture:f}=ae(e),g=ae(h),b=ae(os),x=b[l],y=x?.fromHistory?x:null;
_(()=>{f()},[f,y]),_(()=>{if(!l||s?.busy||s?.opening)return;let A=e.get(),v=x&&x.seq>(A.seen[l]?.seq??0),E=A.startedChat&&[x?.sessionId,x?.conversationId].some(S=>S===A.startedChat||Vt.get(S)===A.startedChat),
K=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;A.since===h&&v&&(E||K)&&e.set({...A,openFor:l,seen:b})},[e,l,b,x,y,h,g,s?.busy,s?.opening]);let k=g!==void 0,w=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(k&&w&&l&&u===l&&Fn(r,d===l)),onBound:o(A=>ny(c,l,A),"onBound"),onFrame:p,onPlay:Re(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:os.get()})),"onClosePlayer")}}o(Uy,"useInlinePlayer");function Wy(e,t,n){let[r]=N(()=>t!==null?t:Je(e,"buildSelected","new")||"new"),s=t??r;return _(()=>{if(t===null){n(s);return}Me(e,"buildSelected",t)},[e,n,s,t]),s}o(Wy,"useBuildSelection");function qy({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:h}){let f=ae(De),g=ae(Ir),[b,x]=N({
bound:{},released:{}}),y=Wy(n,u,c),k=ce(()=>r.map(oe=>{let fe=oe.session&&b.released[oe.id]!==oe.session.storedId?oe.session:null,_e=b.bound[oe.id],Se=fe?.storedId,$e=(!Se||Se===_e?.replaces?_e?.stored:
null)??Se??null;return{...oe,session:fe,title:oe.displayTitle||oe.title,buildSession:$e}}),[r,b.bound,b.released]),w=ce(()=>[...Array.isArray(d)?d:[],...i.filter(oe=>!(d??[]).some(fe=>fe.storedId===oe.
storedId))].filter(oe=>!k.some(fe=>fe.buildSession===oe.storedId)),[d,i,k]),C=y.startsWith("pending:")?y.slice(8):null,A=C?k.find(oe=>oe.buildSession===C):null;_(()=>{A&&c(A.id)},[A?.id]),_(()=>{w.some(
oe=>f[oe.storedId]?.busy===!1)&&l()},[w.map(oe=>f[oe.storedId]?.busy).join(",")]);let v=A??k.find(oe=>oe.id===y)??null,E=w.find(oe=>oe.storedId===C)??null,K=y!=="new"&&!v&&!E,S=s&&K&&!C&&h.includes(y),
R=s&&K&&(C?!f[C]?.busy:!S),M=K&&(!s||!C),U=o(oe=>{e&&p.choose(oe===y?null:()=>c(oe))},"select");_(()=>{R&&U("new")},[R,y]),_(()=>(rl.set(v?.id??null),()=>rl.set(null)),[v?.id]);let T=!!(v?.session&&v.
session.thisProfile===!1),P=T?null:v?.buildSession??E?.storedId??null,B=P?f[P]:null,[I,L]=N({}),z=v&&P&&I[v.id]===P?P:null,H=!!(v&&!T&&(!P||z));_(()=>{L(oe=>{let fe=Object.entries(oe).filter(([_e,Se])=>k.
some($e=>$e.id===_e&&$e.buildSession===Se));return fe.length===Object.keys(oe).length?oe:Object.fromEntries(fe)})},[k]);let[Q,Y,Z]=Lp(n,y==="new"||H),F=g.has(v?.id),$=!!(B?.opening||P&&!H&&!B?.runtime&&
!B?.failure&&!B?.missing&&!B?.deleted);_(()=>{P&&B?.runtime&&Wh(P,B.runtime)},[P]),_(()=>{!P||B?.runtime||B?.opening||B?.failure||B?.deleted||(v?.session?.storedId===P&&v.session.exists===!1?Oe(P,oe=>oe.
missing?oe:{...oe,missing:!0}):ml(P,v?.id))},[P,B?.runtime]),_(()=>{P&&B&&!B.busy&&(B.lastCompleteAt??0)>(B.seenAt??0)&&Oe(P,oe=>({...oe,seenAt:Date.now()}))},[P,B?.lastCompleteAt,B?.busy]);let V=Uy(p,
v,B,!M&&!T),ie=o(()=>It()?(O.notify({kind:"warning",message:mn}),!0):!1,"refuseWhileUpdating"),ee=o(async({idea:oe,name:fe,plan:_e})=>{if(ie())return!1;let Se=null;try{Se=await ap(fe.trim()||"New game",
Q,Z.data);let $e=await On({action:"start",stored:Se,name:fe.trim()||null,plan:_e}),pe=await Cd(Se,$e?.pending?.createdAt);if(!await Ao(Se,oe.trim(),oe.trim(),[],{mustLand:!0}))return On({action:"cance\
l",stored:Se}).catch(()=>{}),It()||O.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Fe={storedId:Se,name:fe.trim()||null,createdAt:Date.
now()/1e3};return t(Pe=>[...Pe,Fe]),p.accept(pe,()=>c(`pending:${Se}`)),l(),!0}catch($e){return O.notify({kind:"error",message:`Could not start the conversation: ${be($e).message}`}),Se&&On({action:"c\
ancel",stored:Se}).catch(()=>{}),!1}},"startGame"),Ae=o(async oe=>{try{await On({action:"cancel",stored:oe.storedId})}catch(fe){O.notify({kind:"error",message:`Could not discard it: ${be(fe).message}`});
return}t(fe=>fe.filter(_e=>_e.storedId!==oe.storedId)),U("new"),l()},"discard"),we=H?null:P,W=we?B:null,te=W?.unsettled?null:W?.items??null,re=b.bound[v?.id],Ee=re&&re.stored===P?re.replaces??v.id:P??
v?.id??"",ve=G(null);(!W?.busy||ve.current===null)&&(ve.current=te);let Ge=ce(()=>Ol(ur(ve.current??[])),[ve.current]),de=o(async(oe,fe=[],_e=oe,Se)=>{if(ie())return!1;let $e=p.state.get().capture();if(!H)
return $e&&await $e,P?Ao(P,oe,_e,fe,Se):!1;let{id:pe,title:Fe}=v;if(Ir.get().has(pe))return!1;Ir.set(new Set([...Ir.get(),pe]));try{let Pe=await ap(Fe,Q,Z.data);return ie()?!1:(await Promise.all([On({
action:"bind",game:pe,stored:Pe,...z?{replace:z}:{}}),$e]),V.onBound(Pe),Se?.onBound?.(P??pe,Pe),x(sn=>({...sn,bound:{...sn.bound,[pe]:{stored:Pe,replaces:P}}})),l(),await Ao(Pe,oe,_e,fe,Se))}catch(Pe){
return O.notify({kind:"error",message:`Could not start the conversation: ${be(Pe).message}`}),!1}finally{Ir.set(new Set([...Ir.get()].filter(Pe=>Pe!==pe)))}},"send"),ne=o(()=>{v&&P&&B?.missing&&!Ir.get().
has(v.id)&&L(oe=>({...oe,[v.id]:P}))},"startOver"),se=o(async oe=>{let fe=oe?.buildSession;if(fe){try{await On({action:"unbind",game:oe.id,stored:fe})}catch(_e){O.notify({kind:"error",message:`Could n\
ot stop editing ${oe.title}: ${be(_e).message}`});return}nt("session.set_hidden",{session_id:fe,hidden:!1}).catch(_e=>console.warn("[hermretro] could not show the old conversation in the sidebar:",be(
_e).message)),x(_e=>{let Se={..._e.bound};return delete Se[oe.id],{..._e,bound:Se,released:{..._e.released,[oe.id]:fe}}}),y===oe.id&&U("new"),l()}},"stopEditing"),le=G({key:"",value:{}}),Ne=ce(()=>{let oe={};
for(let[_e,Se]of Object.entries(f))oe[_e]={busy:!!Se?.busy,waiting:!!Se?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:_e!==P&&(Se?.lastCompleteAt??0)>(Se?.seenAt??
0)};let fe=JSON.stringify(oe);return fe!==le.current.key&&(le.current={key:fe,value:oe}),le.current.value},[f,P]),He=v?.title??E?.name??(M?"Build":"New game"),Le=ce(()=>ig(k,w,Ne,y),[k,w,Ne,y]),qe=ce(
()=>k.filter(oe=>!oe.buildSession&&oe.id!==y),[k,y]);return _(()=>{if(!e)return;let oe=o(fe=>{if(!(fe.ctrlKey||fe.metaKey)||fe.altKey||fe.shiftKey||!/^[1-9]$/.test(fe.key))return;let _e=Le[Number(fe.key)-
1];_e&&(fe.preventDefault(),U(_e.key))},"onKey");return window.addEventListener("keydown",oe),()=>window.removeEventListener("keydown",oe)},[Le,e]),{builds:Ge,composerKey:Ee,discard:Ae,draftOptions:Z,
draftPick:Q,elsewhere:T,entries:Le,fresh:H,game:v,inlinePlayer:V,library:qe,opening:$,pendingItem:E,refuseWhileUpdating:ie,select:U,selected:y,send:de,setDraftPick:Y,shownChat:W,shownStored:we,startGame:ee,
startingGame:F,startOver:ne,stopEditing:se,stored:P,title:He,unreadable:S,waitingForSelection:M}}o(qy,"useBuildConversation");function $y({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=cx(s,`scene:${r}`),l=G(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return me(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let h=e.background?
i[e.background]:null;h&&u.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let g=i[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-Pp(f.canvasWidth),x=((Number(f.y)||0)+
1)*8-f.canvasHeight;dr(u,Ur(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:x*t,width:f.canvasWidth}),n&&f.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o($y,"SceneCanvas");function Hy({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(Hy,"CoverInGame");function Yy({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}o(Yy,"HintBar");function cu({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=N(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(cu,"NoteBar");var xn={width:160,height:144};function Qy({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=G(null),{asset:d}=_t(e.path,e.version),p=Mo(d?.dataUrl,d),{canvasWidth:u,canvasHeight:h}=t;
return me(()=>{let f=c.current,g=f?.getContext?.("2d");if(g&&(f.width=xn.width*l,f.height=xn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height),p&&g.drawImage(p,0,0,xn.width,xn.height,
0,0,xn.width*l,xn.height*l),n&&i)){let b=Math.floor((xn.width-u)/2),x=Math.floor((xn.height-h)/2);dr(g,Ur(n,r),i,{flip:s?.flip,height:h,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,h]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(Qy,"OnBackground");function GC({background:e,on:t,onPick:n}){let[r,s]=fr();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Qp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(GC,"BackgroundChoice");function Vy({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(GC,{background:r,on:r===t,onPick:n},r.key))]})}o(Vy,"BackgroundStrip");var LC=[["½×",.5],["1×",1],["2×",2]];function FC({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(FC,"Scrubber");function Jy({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(D,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(D,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(D,{name:"debug-step-over",size:14})}),a(FC,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:LC.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(Jy,"PlaybackBar");var zC={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Xy(e,t){let n=G(e);n.current=e,_(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=zC[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(Xy,"usePopupKeys");var Zy=[1,2,3,4,6,8,12,16],Vi=o(e=>Zy.find(t=>t>e)??16,"zoomIn"),Ji=o(e=>[...Zy].reverse().find(t=>t<e)??1,"zoomOut");function e0(e){let[t,n]=N({width:0,height:0});return me(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Kt(s,r)},[]),t}o(e0,"useBoxSize");function t0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(t0,"fitScale");function n0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(mb,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(n0,"ImageStage");function jC({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(Ji(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(Vi(e)),"onClick"),type:"button",children:"+"})]})}o(jC,"ZoomControl");function r0({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=G(null);return _(
()=>{let u=l.current;if(!u||!d)return;let h=o(f=>{f.preventDefault(),i(f.deltaY<0?Vi(s):Ji(s))},"onWheel");return u.addEventListener("wheel",h,{passive:!1}),()=>u.removeEventListener("wheel",h)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let h=l.current;u.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let h=l.current;p.current&&h&&(h.scrollLeft=p.current.left-
(u.clientX-p.current.x),h.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(D,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(D,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(jC,{scale:s,setZoom:i}):null,c?m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${ke} is working on it`})]}):null]})}o(r0,"StageViewport");function o0(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(o0,"isCurr\
ent");var Un="On a background";function oc({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(oc,"Segment");function s0({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=Ks(
i?.id,i?.sourceDigest),h=s?.lastAssetChange,[f,g]=N(()=>({last:h,paths:new Set}));h&&f.last!==h&&g({last:h,paths:new Set(f.paths).add(h.path)});let b=ce(()=>ox(e,e[t],u,f.paths),[e,t,u,f.paths]),x=b.flatMap(
([,ge])=>ge),[y,k]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),w=x.find(ge=>ge.key===y.key)??x.find(ge=>ge.path===y.path)??null,C=y.path,{state:A,asset:v}=_t(C,f.paths.
has(C)?null:y.version),E=Mo(v?.dataUrl,v),K=s?.lastCompleteAt??0,S=Yl(C,K),R=S?.kind??(v?.sprite?"sprite":v?.kind)??"image",M=R==="sprite"?S?.sprite??null:null,U=ce(()=>ql(El(M)),[M]),T=S?.scenes??[],
P=x.filter(ge=>ge.kind==="background"),B=R==="sprite"?["Alone",...M&&P.length?[Un]:[],...T.length?["In game"]:[]]:R==="cover"?["Image","In game"]:R==="background"?["Image",...T.length?["In game"]:[]]:
[],[I,L]=N(null),z=B.includes(I)?I:B[0]??"Image",[H,Q]=N(null),[Y,Z]=N(null),[F,$]=N(0),[V,ie]=N(!0),[ee,Ae]=N(1),[we,W]=N("fit"),[te,re]=N(null),[Ee,ve]=N(0),Ge=G(null),de=G(null),ne=G(null),se=e0(ne),
le=U[H]??U.find(ge=>ge.name===y.state)??U[sx(U)]??null,Ne=$l(le),He=Ne.includes(Y)?Y:Ne[0]??"",Le=Ps(le,He),qe=Le?.frames??[],oe=qe.length?F%qe.length:0,fe=(z==="Alone"||z===Un)&&qe.length>1,_e=z==="A\
lone"&&qe.length>1,Se=S?.palette?.colors??null,$e=P.find(ge=>ge.key===te)??P[0]??null,pe=T[Ee]??T[0]??null,Fe=s?.assetChange?.path===C,Pe=!!c,an=o0(v,S)&&(Pe||!!(d&&dp(s))),Nt=w?.name??v?.name??bt(C),
ue=M?.name||Nt,rt=R==="sprite"?[ue,U.length>1?le?.name:""].filter(Boolean).join(" "):Nt;_(()=>{L(null),W("fit"),$(0),Q(null),ve(0),ie(!0)},[C,y.version]),_(()=>$(0),[H,He]),_(()=>{if(!fe||!V)return;let ge=setInterval(
()=>$(ti=>(ti+1)%qe.length),Es(M?.animSpeed)/ee);return()=>clearInterval(ge)},[fe,V,qe.length,M?.animSpeed,ee]),me(()=>{let ge=r??document.activeElement,ti=Ge.current;return ti?.focus({preventScroll:!0}),
()=>{let ni=document.activeElement;ge?.isConnected&&(ti?.contains(ni)||ni===document.body)&&ge.focus({preventScroll:!0})}},[r]);let ot=[E?.naturalWidth??0,E?.naturalHeight??0,48];z===Un?ot=[xn.width,xn.
height,48]:z==="In game"&&pe?ot=[(Number(pe.width)||20)*8,(Number(pe.height)||18)*8,48]:Le&&(ot=[M.canvasWidth,M.canvasHeight,140]);let At=we==="fit"?t0(se,...ot):we,En=z!=="In game"||R!=="cover",Zs=o(
ge=>{L(ge),W("fit")},"showView"),Sa=o(ge=>k({key:ge.key,path:ge.path,version:ge.version}),"pick"),Ar=o(ge=>Sa(x[(x.indexOf(w)+ge+x.length)%x.length]),"stepPiece"),ei=o(ge=>{ie(!1),$((oe+ge+qe.length)%
qe.length)},"stepFrame"),po=x.length>1&&w;Xy({background:B.includes(Un)?()=>Zs(z===Un?"Alone":Un):null,close:p,note:an?()=>de.current?.focus():null,piece:po?Ar:null,play:fe?()=>ie(ge=>!ge):null,side:_e?
ei:po?Ar:null,zoom:En?ge=>W(ge>0?Vi(At):Ji(At)):null},de);let ln;A==="loading"||!E&&A!=="none"?ln=a("span",{className:"cs-b-th lg loading"}):E?z===Un?ln=a(Qy,{animation:Le,background:$e,colors:Se,image:E,
scale:At,sprite:M,tiles:qe[oe]}):z==="In game"&&R==="cover"?ln=a(Hy,{game:i,image:E}):z==="In game"&&pe?ln=a($y,{highlight:M?.id??null,refresh:K,scale:At,scene:pe}):Le?ln=a(Ts,{colors:Se,flip:Le.flip,
image:E,scale:At,sprite:M,tiles:qe[oe]}):ln=a(n0,{image:E,scale:At}):ln=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Ce=null;z==="In game"&&R!=="cover"&&T.length>1?Ce=
a(oc,{labels:T.map(ge=>ge.name),onPick:ve,value:T.indexOf(pe)}):z!=="In game"&&Ne.length>1&&(Ce=a(oc,{labels:Ne,onPick:o(ge=>Z(Ne[ge]),"onPick"),value:Ne.indexOf(He)}));let tt=z!=="In game"&&U.length>
1?a(oc,{className:"cs-v-states",labels:U.map(ge=>ge.name||ue),onPick:Q,value:U.indexOf(le)}):null,Ea=o(ge=>{let{[C]:ti,...ni}=l;return c(ge?{...ni,[C]:{name:Nt,text:ge}}:ni),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:p,children:m("div",{"aria-label":rt,"aria-modal":"true",className:"cs-v",onClick:o(ge=>ge.stopPropagation(),"onClick"),ref:Ge,role:"dialog",tabIndex:-1,children:[m("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:R==="sprite"?`Sprites / ${ue}`:ix(R)??Cl[R]??"Image"}),a("h2",{className:"cs-v-name",title:C,children:rt}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(D,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(ax,{notes:l,onPick:Sa,sections:b,
selected:w,sprite:M&&U.length?{colors:Se,direction:He,image:E,info:M,onState:Q,stateIndex:U.indexOf(le),states:U}:null}),m("div",{className:"cs-v-main",children:[B.length>1||Ce||tt?m("div",{className:"\
cs-v-views",children:[B.length>1?a(oc,{labels:B,onPick:o(ge=>Zs(B[ge]),"onPick"),value:B.indexOf(z)}):null,tt,a("span",{className:"cs-grow"}),Ce]}):null,a(r0,{dark:z===Un,frameTag:_e?`Frame ${oe+1} / ${qe.
length}`:null,onStep:po?Ar:null,scale:At,setZoom:W,stageRef:ne,working:Fe,zoomable:En,children:ln}),z===Un?a(Vy,{backgrounds:P,onPick:o(ge=>re(ge.key),"onPick"),picked:$e}):null,_e?a(Jy,{frame:oe,frames:qe.
length,onFrame:o(ge=>{ie(!1),$(ge)},"onFrame"),onPlaying:ie,onSpeed:Ae,onStep:ei,playing:V,speed:ee}):null,Pe?a(cu,{action:"Save note",disabled:!an,initial:l[C]?.text??"",inputRef:de,onSubmit:Ea,placeholder:"\
Note on this piece"},C):a(cu,{action:"Send",disabled:!an,inputRef:de,onSubmit:o(ge=>!!ge&&d(ge,ge,[{path:C,name:v?.name??bt(C)}]),"onSubmit"),placeholder:"Ask for a change"},C),a(Yy,{hints:[po?["↑ ↓",
"Pieces"]:null,_e?["← →","Frames"]:po?["← →","Pieces"]:null,fe?["Space","Play"]:null,En?["+ −","Zoom"]:null,B.includes(Un)?["B","Background"]:null,an?["N",Pe?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}o(s0,"AssetPopup");function i0({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:h,playerVisit:f,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=ae(ds),[k,w]=Vb(e),[C,A]=N(null),[v,E]=N(null),K=qy({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:s,pendingGames:i,playerVisit:f,
selection:r,unavailable:u}),{builds:S,composerKey:R,discard:M,draftOptions:U,draftPick:T,elsewhere:P,entries:B,fresh:I,game:L,inlinePlayer:{onClosePlayer:z,onFrame:H,onPlay:Q,playerOpen:Y},library:Z,opening:F,
pendingItem:$,refuseWhileUpdating:V,select:ie,selected:ee,send:Ae,setDraftPick:we,shownChat:W,shownStored:te,startGame:re,startingGame:Ee,startOver:ve,stopEditing:Ge,stored:de,title:ne,unreadable:se,waitingForSelection:le}=K,
[Ne,He]=N(null);_(()=>He(null),[te,L?.id]);let Le=o((ue,rt,ot,At)=>Ae(ue,ot??[],rt??ue,At),"sendFromTurn"),qe=a(ag,{entries:B,library:Z,onRequestSeen:o(()=>E(null),"onRequestSeen"),request:v,onDiscard:o(
ue=>M(ue),"onDiscard"),onOpenChat:Tn,onSelect:ie,onStop:Ge,selected:ee,title:ne}),oe=Rx({chat:W,ctx:e,game:L,hardwareOn:g,onLibraryChanged:h,onPlay:Q,pending:$,playing:Y,send:o(ue=>Ae(ue),"send")}),fe=cb(
e,!P&&b&&!x?L:null,te,W?.busy),_e=ee==="new"?a("header",{className:"cs-b-head",children:qe}):m("header",{className:"cs-b-head",children:[qe,fe.header,oe?oe.track:a(eg,{builds:S,chat:W,game:L}),oe?null:
a("span",{className:"cs-grow"}),L&&!P?a(Br,{name:"build.gameActions",props:{ctx:e,game:L,busy:!!(x||W?.busy)}}):null,L&&!P?a(tg,{builds:S,busy:!!(W?.busy||W?.opening||W?.missing||W?.failure||Ee||x),game:L,
stored:te,onRestore:o((ue,rt,ot)=>!V()&&Xh(L.id,ue,rt,ot,(At,En)=>Ae(At,[],En,{mustLand:!0}),h),"onRestore"),onShow:o(ue=>A({key:ue,stored:te}),"onShow")},L.id):null,$&&!W?.busy?a(j,{onClick:o(()=>{M(
$)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Se=W?.runtime&&W.busy?W.items?.find(ue=>(ue.kind==="clarify"||ue.kind==="approval")&&!ue.answered):null,$e=a("div",{className:"cs-\
b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:F?"Opening the conversation…":`Tell ${ke} what to make or change in ${ne}.`}),F?a("div",{className:"cs-b-\
skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),pe=p||(se?"Could not read the selected game.":null),Fe=pe?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:pe},
"library-error"):null,Pe;le?Pe=pe?null:a("div",{className:"cs-b-empty",children:a(Xe,{quiet:!0,children:"Reading your games…"})}):P?Pe=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-s\
mall",children:`This game’s conversation is in the ${L.session.profileName?`“${L.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):W?.missing?
Pe=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),L?a(j,{disabled:Ee,onClick:ve,size:"s\
m",children:"Start a new conversation"}):null]}):W?.failure?Pe=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${W.failure}`}),a(j,{onClick:o(
()=>{Ci(te)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!W?.items?.length||W.unsettled)&&!W?.busy?Pe=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b-col",children:[
$e,fe.inline,(Y||Fn(L))&&!F?a("div",{className:"cs-b-her",children:Y?a(Ds,{ctx:e,game:L,onSend:Le,note:null,onClose:z,onFrame:H,stored:te},`player:${L.id}`):a(Do,{game:L,onPlay:Q,state:"ready"})}):null]})}):
Pe=a(jy,{chat:W,contributions:fe.inline,ctx:e,empty:$e,game:L,onClosePlayer:z,onFrame:H,onPlay:Q,onSend:Le,focusTurn:C?.stored===te?C:null,onFocusHandled:A,playerOpen:Y,stored:te},te??"none");let sn=!le&&
a(bb,{busy:!!W?.busy,game:L,fresh:I,disabled:!!(!b||x||Ee||P||W?.opening||W?.missing||W?.failure||!I&&!W?.runtime),onSend:Ae,onStop:o(()=>{lp(te)},"onStop"),picker:P||W?.missing?null:I?a(zp,{ctx:e,disabled:Ee||
x,onPick:we,options:U,pick:T}):te?a(Kb,{chat:W,ctx:e,disabled:!W?.runtime,stored:te}):null,placeholder:x?"hermretro is updating. You can send again in a moment.":Ee?"Starting the conversation…":W?.busy?
`Reply to ${ke}…`:oe?.placeholder??`Tell ${ke} what to change in ${ne}…`,status:W?a(by,{chat:{...W,stored:te},onStop:o(()=>{lp(te)},"onStop")}):null,ask:Se&&te?a(gy,{item:Se,stored:te},Se.requestId??
"prompt"):oe?.ask??null,review:oe?.review??null,stored:te,draftKey:de??L?.id??null},`composer:${R}`),an=ee==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(Cr,{id:"platformer"},"level"),
_e,Fe,a(Ua,{draftFocus:t,onStart:re,modelReady:!!T.model,updating:x,picker:a(zp,{ctx:e,onPick:we,options:U,pick:T,up:!1})},"new"),a(cg,{entries:B,onAll:o(ue=>E(rt=>({view:ue,seq:(rt?.seq??0)+1})),"onA\
ll"),onSelect:ie,others:Z},"shelf")]}):m("div",{className:"cs-b-chat",children:[_e,Fe,m("div",{className:"cs-b-body",children:[...oe?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-\
plan-main",children:[a(Ms.Provider,{value:oe.view,children:a(Il.Provider,{value:oe.quiet,children:Pe})},"body"),sn]},"main"),oe.sheet]},"plan")]:[Pe,sn],Ne?a(s0,{...Ne,chat:W,game:L,notes:oe?.notes,onClose:o(
()=>He(null),"onClose"),onNotes:oe?.onNotes,onSend:te?(...ue)=>Jh(te,...ue):null},"popup"):null]})]}),Nt=ee!=="new"&&W&&y?.stored===te?a(rx,{chat:W,onWidth:w,picked:y,stored:te,width:k},`helper:${te}:${y.
key}`):null;return a(Yt.Provider,{value:hy(L,W?.items??[]),children:a(Jr.Provider,{value:He,children:m("div",{className:"cs-b","data-helper":Nt?"true":void 0,style:Nt?Jb(k):void 0,children:[an,Nt]})})})}
o(i0,"BuildPage");async function UC(e){if(It())throw new Error(mn);let{data:t}=await Ut(Ra,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(UC,"createStudioProf\
ile");var du=null;function pu(e){return du??=UC(e).finally(()=>{du=null}),du}o(pu,"createStudioProfileOnce");var ic=[q,"install"],Xi="installStartPending",a0="start_admitted",WC=6e4,qC=new Set(["idle","running","done","failed","cancelled","interrupted"]),wn="The install status could not be confirmed.",$C="Th\
e game tools are being installed.";function Ls(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&qC.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Ls,"confirmedInstall");function yn(e){return e.storage.get(Xi,null)}o(yn,"pendingStart");function c0(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(c0,"validAdmission");function no(e,t){return c0(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(no,"sameAdmission");function uu(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(uu,"installBusy");async function l0(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ut(Jn,s,3e4);if(Ls(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=be(s);n={error:i,unsupported:l}}let r=e.getQueryData(ic);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||wn}}o(l0,"fetchInstall");function sc(e,t){return e&&t?.ok===!0&&no(e.admission,t.expired_admission)}o(sc,"expired");function mu({ctx:e,
enabled:t,polling:n}){let r=ze(),s=G(!1),[i,l]=N(null),c=yn(e),d=ye({queryKey:ic,queryFn:o(()=>l0(r,yn(e)),"queryFn"),enabled:t,refetchInterval:t?w=>{let C=w?.state?w.state.data:w;return yn(e)||C?.ok===
!1||uu(C)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Ls(d.data),u=uu(d.data),h=c&&!sc(c,d.data),f=i===!0||!!h&&no(i,c.admission),g=d.isError?be(d.error).message:d.data?.error,b=h&&(c.error||
wn)||!p&&(g||d.data&&wn)||null,x=!h&&!u&&p;return _(()=>{sc(c,d.data)&&no(c.admission,yn(e)?.admission)&&e.storage.set(Xi,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
yn(e)||It())return null;s.current=!0,l(!0);let w=null;try{let{data:C}=await Ut(Jn,{action:"prepare_start"},3e4);if(C?.ok!==!0||!c0(C.admission))return{ok:!1,error:C?.error||wn};if(yn(e)||It())return null;
if(e.storage.set(Xi,{admission:C.admission}),!no(C.admission,yn(e)?.admission))return{ok:!1,error:wn};w=C.admission}catch(C){return{ok:!1,error:be(C).message||wn}}finally{s.current=!1,l(w)}try{let C;try{
C=(await Ut(Jn,{action:a0,admission:w},WC)).data}catch(E){C={error:be(E).message}}let A=no(w,C?.admission)&&Ls(C,!0),v=C?.ok===!1&&(no(w,C.admission)&&typeof C.code=="string"&&!!C.code&&C.code!=="UNAV\
AILABLE"||C.error===`Unknown action '${a0}'.`);if(!no(w,yn(e)?.admission))return null;if(A){if(await r.cancelQueries({queryKey:ic}),!no(w,yn(e)?.admission))return null;r.setQueryData(ic,C)}if(A||v)e.storage.
set(Xi,null);else{let E=C?.error||wn;e.storage.set(Xi,{admission:w,error:E}),C={...C,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),C}finally{l(C=>C===w?null:C)}},"start"),starting:f,unavailable:b,
confirmIdle:o(async()=>{let w=yn(e),C=await l0(r,w),A=yn(e);return s.current||uu(C)?$C:w&&!sc(w,C)||A&&!sc(A,C)?A?.error||w?.error||wn:Ls(C)?null:C.error},"confirmIdle"),updateBlock:b||(p?null:wn)}}o(
mu,"useInstall");function HC(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(HC,"nodeState");var d0=["firmware","devmode","devicecli","hardware"],YC=["profile","toolchain",...d0],QC={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Fs={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Zi(e){let[t,n]=N(()=>({...Je(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return Me(e,"setup",l),l}),"update")]}o(Zi,"useSetupMemory");function VC(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(VC,
"toolchainState");function ea({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio?"done":"todo":"waiting",toolchain:s?
HC(s.node).ok?VC(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state==="bundled"?"done":i.state==="unsupported"?
"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return YC.map(c=>({id:c,title:QC[c],hardware:d0.includes(c),manual:c in Fs,state:l[c],complete:l[c]==="done"}))}o(ea,"\
computeSteps");var ta={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware tools"};function fu({step:e}){return m("div",{className:"cs-repair",role:"status",children:[a(D,{name:"warning",size:14}),a("span",{children:`${ta[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:o(()=>O.navigate(Xo),"onClick"),children:"Repair"})]})}o(fu,"RepairBanner");var p0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var u0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var na="Restart Hermes to load the updated plugin.";function JC(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(JC,"requireAnswer");function Ot({owner:e,route:t,revision:n}){return e===Ie()&&Nn(e,t,n)}o(Ot,"bindingCurrent");function ro(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(ro,"repairable");async function m0(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>Ot(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await O.requestProfile(s,t,n,r):await O.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(m0,"readAt");async function mt(e,t,n,r){
return JC(await m0(e,t,n,r))}o(mt,"requestAt");async function zs(e){return!!(await mt(e,Rt,{sync:!1,restart_only:!0})).restart_needed}o(zs,"restartNeeded");async function ra(e){let t=yt.get(),n={owner:e,
revision:t,route:null},r;try{if(r=await mt(n,Qn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!be(c).notLoaded)throw c}let i=((typeof O.profileRoutes=="func\
tion"?await O.profileRoutes():[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(et(d)===Be)-+(et(c)===Be)),l=!1;for(let c of i){if(r&&et(c)!==Be)continue;let d={
owner:e,revision:t,route:c},p;try{p=await mt(d,Qn)}catch(u){if(be(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&
et(c)===Be};l||=p.session===r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>et(d)===Be),null,...i.filter(d=>et(d)!==Be)]){let d={owner:e,revision:t,route:c};try{let p=await mt(
d,Rt,{sync:!1});if(p.plugin?.id==="hermretro"){let u=et(c)??p.profile?.name??e.profile,h=i.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===u&&f.profile===(c?.profile??e.profile));
return{...d,activationRoute:h,data:{state:"legacy",status:p}}}}catch(p){if(!be(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(ra,"readFirstRun");async function f0(e,t=!1){
let n=await ra(Ie());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await m0(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.
providers))throw new Error("Studio models are unavailable.");return r}o(f0,"studioModels");var Go={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},XC={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function h0(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(h0,"componentState");var g0={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function hu(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=o(p=>n.reduce((u,h)=>u+(h[p]??0),0),"sum"),l=i("bytes"),c=n.every(p=>p.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(p=>Go[p.id]).join(" + "),detail:wt(l)+(c?" / "+wt(c):"")+(d?" · "+wt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=g0[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+Go[r.id]}}o(hu,"instal\
lActivity");function ZC(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(ZC,"statusLabel");function gu({flow:e,onBuild:t}){
let[n,r]=N(!1),[s,i]=N(!1),[l,c]=N(""),d=G(null),{data:p,progress:u,retry:h}=e,f=Object.keys(Go).find(E=>h0(u,E)==="failed"),g=hu(u),b=u?.run?.staged?g?.percent:Number.isFinite(u?.fraction)?Math.round(
u.fraction*100):null,x=e.state==="error"||e.state==="offline",y=ZC(e,f,b,g);_(()=>{if(!n)return;let E=o(K=>{d.current?.contains(K.target)||r(!1)},"close");return document.addEventListener("pointerdown",
E),()=>document.removeEventListener("pointerdown",E)},[n]);let k=o(async E=>{i(!0),c("");try{await E(),e.reload()}catch(K){c(K.message)}finally{i(!1)}},"act"),w=o((E,K,S=!1)=>a("button",{type:"button",
disabled:s||S,onClick:o(()=>{k(K)},"onClick"),children:E},E),"action"),C=u?.state==="cancelled",A=f&&u.run.components[f].error,v=l||e.error||h&&(A||!C&&u.error);return e.state==="ready"&&t?a("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):m("div",{className:"cs-fr-install",ref:d,onKeyDown:o(E=>{E.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
m("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||h),onClick:o(()=>r(!n),"onClick"),children:[a(D,{name:x||h?"warning":"cloud-download",size:14}),a(
"span",{role:"status",children:y}),a(D,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&m("section",{"aria-label":"Game tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Go).map(([E,K])=>{let S=h0(u,E);return m("div",{children:[K,a("span",{"data-state":S,children:S==="running"&&g0[u.run?.
components?.[E]?.activity?.stage]||XC[S]})]},E)}),v&&a("p",{role:"alert",children:v}),x?a("button",{type:"button",onClick:e.reload,children:"Check again"}):h?w(f&&!C?"Retry "+Go[f]:"Resume install",()=>e.
request("retry_install")):u?.state==="running"&&u.run_id===p.operation&&w("Pause",e.cancel,!!u.cancel_requested_at),ro(p)&&w("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(gu,
"InstallStatus");var ac=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],oo="update",vn="updatePending",eK=3e5;function on(e,t,n,r){return e.route?O.requestProfile(
e.route,t,n,r):O.request(t,n,r)}o(on,"requestOn");async function bu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=O.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return null;let s=(await O.profileRoutes().catch(()=>[])??[]).find(i=>et(i)===t);return s?{route:s,profile:t}:
null}o(bu,"installTarget");async function lc(e=!1){let t=Ie(),n=dt();if(n)return{route:n.route,profile:Be,owner:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await O.profileRoutes()??[]).find(i=>et(i)===Be&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Be,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(lc,"studioReloadTarget");var tK=new Set(["starting","working","waiting","streaming"]);async function kn(e){
if(!e)return[];let t=await on(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>tK.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(kn,"busyChats");function js(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(js,"busySentence");function b0(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===q||n?.key===q)??null}o(b0,"pluginRow");async function cc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(cc,"refreshDesktopHalf");async function nK(e){if(e.owner&&e.owner!==Ie())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof O.profileRoutes!="function")return!1;
let i=et(t)??e.profile??s.profile;if(t=(await O.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&et(c)===i),!t||s!==Ie())return!1}let n=o(s=>O.requestProfile(t,"plugins.manage",{action:"\
toggle",name:q,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(nK,"reloadStudio");async function x0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Be&&e.profile!==Be){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await on(e,Ra,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await nK(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(x0,"loadIntoStudio");async function dc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let g;try{g=await s()}catch(w){return{kind:"failed",error:`Could not check whether a game is being built (${String(w?.message??w)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(w=>(r||p(),w),"refuse"),y;try{y=await on(e,"plugins.manage",{action:"update",name:q,...n},eK)}catch(w){let C=String(w?.message??w??"The update did not finish.");
return typeof w?.code=="number"?x({kind:"failed",error:C}):{kind:"partial",error:`Hermes's answer was lost (${C}), so the update may not have finished`}}if(y?.scan_blocked){let w=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:w,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let k=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let w=await x0({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:h,checkTries:f});if(!w.ok)return{kind:"partial",error:w.error};k=!w.reloaded||k}return l(
2),u({result:"updated",restart:k,at:Date.now()}),{kind:"updated",restart:k,pageRefreshed:await cc()}}o(dc,"runUpdate");async function pc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await x0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await cc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(pc,"runReload");async function rK(e){let{status:t}=e.data,n=et(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Be)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(na);let s={profile:n,route:r},i=await pc({install:null,studio:s,busy:o(()=>kn(s),"busy"),loadedNow:o(()=>{if(!Ot(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await mt({...e,route:r},Jn,{action:"status"});return Ls(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:wn},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(js(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
na)}o(rK,"activate");function y0({binding:e,reload:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async()=>{r(!0);try{await rK(e),Ot(e)&&t()}catch(c){Ot(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>O.navigate(Zo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(y0,"LegacyGateway");function w0({options:e,catalog:t,save:n,refresh:r,manage:s,settings:i,busy:l,saving:c,saved:d}){let[p,u]=N(d?.provider?d:null),h=Yd(t?.providers??[],p?.provider??t?.provider),f=e.includes(h)?h:null,g=p?
f:f??e[0],b=f?.models.includes(t?.model)?t.model:g?.models[0],x=p?g?.models.includes(p.model)?p.model:"":b,y=g?.capabilities?.[x],k=!x||$r(y)?[]:Hr(y),w=p?.effort??"",C=x&&(!w||k.some(([E])=>E===w)),A=o(
()=>{if(!C)return;let E={provider:g.slug,model:x,...w?{effort:w}:{}};u(E),n(E)},"submit"),v=o(E=>{let K=e.find(S=>S.slug===E);u({provider:E,model:K.models[0]})},"chooseProvider");return m("fieldset",{
disabled:c,children:[e.length?m(Ye,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:g?.slug??"",onChange:E=>v(E.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(E=>a("option",{value:E.slug,children:E.name||E.slug},E.slug))]})]}),g&&m("label",{className:"cs-fr-field",children:["Default model",m("select",{value:x,onChange:E=>u(
{provider:g.slug,model:E.target.value}),children:[!x&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(E=>a("option",{value:E,children:Bs(E)},E))]})]}),!!x&&(!!k.length||!C)&&
m("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...k].map(([E,K])=>a("button",{"ari\
a-pressed":E===w,onClick:()=>u({provider:g.slug,model:x,effort:E}),children:K},E))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),m("div",{className:"cs-fr-actions",children:[
a("button",{onClick:s,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!C,onClick:A,children:"Use for new games"})]})]})}o(w0,"ProviderDefaults");function Us({ctx:e,binding:t,request:n,selectModel:r,onDone:s}){let[i,l]=N(null),[c,d]=N(!1),[p,u]=N(!1),[h,f]=N(!1),[g,b]=N(""),x=ze(),y=G(0),k=t.data.session,w=!n,C=t.data.studio_route,A=o(async E=>{
let K=++y.current;d(!0),b("");try{if(n&&await zs(t)){K===y.current&&f(!0);return}if(!C&&!E)return;let S=await f0(k,E);if(K!==y.current||!Ot(t))return;l(S),E&&x.invalidateQueries({queryKey:[q,"models",
t.route?.connectionId??jt()]})}catch(S){K===y.current&&(l(null),b(S.message))}finally{K===y.current&&d(!1)}},"load");_(()=>(A(!1),()=>{y.current++}),[k,C]);let v=o(async E=>{if(!Ot(t))return;let K=++y.
current;u(!0),b("");try{if(r?.(E),E&&Gp(e,E),n&&await n("finish_models",{session:k,operation:t.data.operation,snapshot:t.data.snapshot}),K!==y.current||!Ot(t))return;s()}catch(S){K===y.current&&(S.code===
"UNKNOWN_ACTION"?f(!0):b(S.message))}finally{K===y.current&&(u(!1),d(!1))}},"save");return h?a("p",{role:"alert",children:na}):m("section",{className:"cs-fr-providers",onKeyDown:E=>{E.key!=="Escape"&&
E.key!=="Tab"&&E.stopPropagation()},children:[a("h2",{children:"Model defaults"}),g&&a("p",{role:"alert",children:g}),c&&a("p",{role:"status",children:"Checking models…"}),a(w0,{saved:Op(e),saving:p,
options:Rs(i),catalog:i,busy:c,save:v,settings:w,refresh:()=>A(!0),manage:()=>O.navigate(Er("accounts",void 0,t.route?.connectionId??jt()))})]})}o(Us,"ProviderPicker");var Lo=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
.cs-fr-providers) :is(button,select,input):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-fr-providers{min-width:0}.cs-maintenance .cs-fr-providers{margin-block:14px}:is(.cs-f\
r,
.cs-fr-providers) select{max-width:100%;font-size:12px}:is(.cs-fr,.cs-fr-providers) input{margin-top:8px;width:100%;padding:5px}.cs-fr-providers fieldset{padding:0;border:0;margin:0;min-width:0}.cs-fr\
-providers
.cs-fr-field{display:grid;gap:6px;margin-block:15px;font-weight:600}.cs-fr-providers .cs-fr-field select{width:100%;font-size:14px;padding:10px}.cs-fr-efforts{display:flex;gap:4px;flex-wrap:wrap}.cs-f\
r-providers
.cs-fr-efforts button{padding:8px;flex:auto;font-size:12px}.cs-fr-efforts button[aria-pressed=true]{color:var(--ui-accent);border-color:var(--ui-accent)}.cs-fr-providers .cs-fr-actions{margin-top:14px\
}
.cs-fr-providers .cs-fr-actions .cs-fr-primary{flex:1;min-height:38px}.cs-opt-body:has(.cs-fr-providers) .cs-opt-list:empty{display:none}.cs-fr-progress{border-top:1px solid var(--ui-stroke-secondary)\
;
padding-top:12px}.cs-fr-progress div{flex:1;display:grid;grid-template-columns:1fr auto;font:12px monospace}.cs-fr progress{grid-column:1/-1;width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr[\
data-scene=checking]{
align-items:center;justify-content:center}@container (max-width:520px){.cs-fr-columns{grid-template-columns:1fr;gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{paddi\
ng:16px}
.cs-fr-list{max-height:30vh}}`;var oK=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],v0={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function sK({manifest:e,blocker:t,begin:n,busy:r}){return m("div",{className:"cs-fr-intro",children:[...oK.
map(([s,i])=>m("section",{children:[a("h2",{children:s}),a("p",{children:i})]},s)),m("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${wt(e.bytes,
{approx:!0})} download · ${wt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(sK,"Welcome");function xu({flow:e,
ctx:t}){let[n,r]=N(!1),[s,i]=N(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,u=hu(p),h=p?.run?.staged?u?.percent??
null:Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,f=p?.active?.length?p.active:p?.current?[p.current]:[],g=c==="installing";return c==="checking"?m("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:Lo}),a(Xe,{quiet:!0,children:v0.checking})]}):m("main",{className:"cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:
void 0,children:[a("style",{children:Lo}),a(Cr,{id:"platformer"}),m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${u0}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:p0,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(sK,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(y0,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(Us,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:v0[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||
e.error}),g&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),ro(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&a("p",{role:"alert",children:s}),g&&e.error&&m("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&p&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?p.state===
"cancelled"?"Paused":p.error||"Installation paused":u?u.label:f.length?`Installing ${f.map(b=>Go[b]??b).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u?.
detail??(h===null?"":`${h}%`)}),a("progress",{max:100,value:h??void 0,"aria-label":u?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):p.state==="running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(xu,
"FirstRunScreen");var iK=new Set(["failed","cancelled","interrupted"]),k0="Restart Hermes to finish.",qs=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),aK={state:"checking"},Ws=null;function $s(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o($s,"canDraft");function uc(e,t){let n=!!($s(
e)&&e.studio_route&&e.build_ready&&!qs(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}o(uc,"buildAccess");function mc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}o(mc,"sameOperation");function lK(e,t,n){if(qs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}o(lK,"nextDelay");function yu(){let e=ae(O.state.gateway),t=ae(yt),n=ae(ns),r=G(null),[s,i]=N(null),[l,c]=N(null),[d,p]=N(0),u=Re(()=>p(K=>K+1),[]),h=Re(async(K,S={},R)=>{let M=r.current;if(!M||M.
owner!==n)throw new Error("Reconnect to the current studio.");let{session:U,operation:T,snapshot:P}=M.data;if(K==="maintain"&&(!M.data.studio_route||!M.data.completed||(await kn(M)).length))throw Object.
assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return mt(M,Qn,{session:U,operation:T,snapshot:P,...S,action:K},R)},[n]),f=Re(async()=>{if(r.current?.owner!==n)throw new Error("Reconne\
ct to the current studio.");return zs(r.current)},[n]),g=G(null),b=G(null),x=G(null),y=G({}),k=G(null);_(()=>{let K=o(()=>{k.current=r.current?.data},"online"),S=o(()=>{k.current=null},"offline");return window.
addEventListener("online",K),window.addEventListener("offline",S),()=>{window.removeEventListener("online",K),window.removeEventListener("offline",S)}},[]),_(()=>{let K=!0,S,R,M=!1,U=!1,T="",P=o(Q=>{if(K){
if(Q.state==="ready"){let Y=JSON.stringify([n,t,Q.arrived??!1,Q.data]);if(Y===T)return;T=Y}else T="";c({owner:n,revision:t,...Q})}},"publish"),B=o(Q=>{K&&(clearTimeout(S),U=Q===3e4,S=setTimeout(H,Q))},
"later"),I=o(()=>{if(K){if(document.visibilityState==="hidden"){U&&(clearTimeout(S),M=!0);return}M&&(M=!1,B(0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",I);function L(Q){
Ws={owner:n,revision:t,data:Q},P({data:Q,state:"ready",arrived:!!(Q.session&&g.current===Q.session)}),typeof document<"u"&&document.visibilityState==="hidden"?M=!0:B(3e4)}o(L,"ready");async function z(Q,Y){
let F=await h(Y?"verify_build":"verify");if(K){if(F?.studio_route&&Ot(Q)&&mc(Q.data,F)&&Q.data.snapshot===F.snapshot&&!qs(F)){if(!Y&&F.completed&&F.state==="ready"){r.current={...Q,data:F},L(F);return}
if(Y?.state==="running"&&F.build_ready&&F.state==="installing"){r.current={...Q,data:F},P({data:F,state:F.state,progress:Y,...uc(F)}),B(500);return}}B(0)}}o(z,"verify");async function H(){U=!1;let Q=!1,
Y=!1;try{let Z=R?{...R,data:await mt(R,Qn)}:await ra(n);if(!K)return;r.current=Z;let F=Z.data;if(mc(k.current,F)||(k.current=null),R){let re=R.data;if(Z.data.installation===re.installation&&Z.data.state===
re.state&&Z.data.snapshot===re.snapshot&&Z.data.studio_route===re.studio_route&&Z.data.session===re.session&&Z.data.operation===re.operation){P({state:"error",data:F,...uc(F),error:R.problem||"Studio \
verification could not be confirmed."}),B(4e3);return}R=null}let $=F.state;if(($!=="ready"||!F.studio_route)&&(Ws=null),$==="ready"&&F.studio_route){L(F);return}if(["welcome","conflict","legacy","repa\
ir_profile"].includes($)){P({data:F,state:$,shown:Z}),B(4e3);return}if(!F.completed&&F.session&&F.provider_decision!=="legacy"&&(g.current=F.session),$==="recover"||$==="installing"&&F.profile_state===
"missing"){P({data:F,state:"profile"}),await h("profile"),B(0);return}if($==="verify"||$==="connect"){if(Z.stale){P({data:F,state:"error",error:k0}),B(1800);return}P({data:F,state:"connect"}),F.studio_route?
(Q=!0,await z(Z)):B(1800);return}if(!["installing","repair"].includes($))throw new Error("Reconnect to the updated HermRetro plugin.");$==="installing"&&F.profile_state==="owned"&&!F.completed&&!F.build_ready&&
(F.provider_decision==="pending"||$s(F))&&c(re=>re?.owner===n&&re.revision===t&&re.state===$&&mc(re.data,F)&&re.data.snapshot===F.snapshot&&re.data.provider_decision===F.provider_decision&&re.data.image_decision===
F.image_decision&&!re.buildReady?re:{owner:n,revision:t,state:$,data:F});let V=(await mt(Z,Jn,{action:"status",progress_only:!0})).install;if(!K)return;if(!V||typeof V.state!="string")throw new Error(
"The installer could not be reached.");let ie=V.state==="running"||V.elsewhere||V.worker_left,ee=V.state==="interrupted"&&V.resumable,Ae=V.state==="failed"&&V.code==="NETWORK"&&V.retry_network&&mc(k.current,
F)&&window.navigator.onLine!==!1,we=F.admitted&&V.run_id===F.operation&&(ee||Ae),W=$==="repair"&&!["cancelled","interrupted"].includes(V.state);if(!ie&&(W||we)&&!V.cancel_requested_at&&!F.repair_paused&&
b.current!==F.operation){k.current=null,b.current=F.operation;let re=await h("retry_install",{automatic:!0});b.current=re.operation??F.operation,B(0);return}if(!ie&&$==="installing"&&(!F.admitted||V.run_id!==
F.operation)&&(V=(await h("install")).install,!K))return;let te=!ie&&(iK.has(V.state)||$==="repair");if(Z.stale&&V.state==="done"&&!ie&&!te&&!qs(F)){P({data:F,state:"error",error:k0}),B(1500);return}if(P(
{data:F,state:"installing",progress:V,retry:te,...uc(F)}),$s(F)&&F.image_decision==="pending"){Y=!0,await h("skip_image"),B(0);return}if($s(F)&&F.studio_route&&F.build_ready===!1&&!qs(F)&&V.state!=="d\
one"&&V.run_id===F.operation&&!V.worker_left&&x.current!==F.operation&&["gbdk","cli"].every(re=>V.run?.components?.[re]?.state==="done")){await z(Z,V),K&&(x.current=F.operation);return}if(te){B(4e3);return}
V.state==="done"&&F.studio_route&&!qs(F)&&!ie?(Q=!0,await z(Z)):B(lK(F,V,y.current))}catch(Z){if(Z.code==="SETUP_CHANGED"||Z.code==="INSTALL_IN_PROGRESS")B(1500);else if(K){Ws=null,T="";let F=r.current,
$=F?.owner===n&&F.revision===t?F.data:null,V=uc($,Z.code),ie=!Q&&!Y&&$?.state==="installing"&&$.profile_state==="owned"&&$.provider_decision==="pending";P({state:ie?"installing":"error",error:Z.message,
data:$,...V}),Q&&(!Z.answered||V.buildReady)&&(R={...F,problem:Z.message}),(!Q||R)&&B(4e3)}}}return o(H,"tick"),e==="open"&&H(),()=>{K=!1,clearTimeout(S),typeof document<"u"&&document.removeEventListener(
"visibilitychange",I)}},[e,n,t,d,h]);let w=l?.owner===n&&l.revision===t,C=!l&&Ws?.owner===n&&Ws.revision===t,A=w?l:C?{data:Ws.data,state:"ready"}:aK,v=!w&&l?.state==="ready",E=w?r.current:null;return{
...A,reconciling:v,state:e==="open"||A.state==="ready"?A.state:"offline",request:h,reload:u,restartNeeded:f,binding:E,selectModel:o(K=>i({owner:n,session:A.data.session,pick:K}),"selectModel"),setupModel:s?.
owner===n&&s.session===A.data?.session?s.pick:null,read:E?(K,S,R)=>mt(E,K,S,R):null,adopt:o(()=>mt(A.shown,Qn,{action:"adopt",session:A.data.session,snapshot:A.data.snapshot,adoptable:A.data.adoptable}),
"adopt"),cancel:o(async()=>{let K=r.current;if(!K||A.progress?.run_id!==K.data.operation)throw new Error("This install changed.");await mt(K,Jn,{action:"cancel",run_id:K.data.operation}),u()},"cancel")}}
o(yu,"useFirstRun");function wu(e,t,n){let[r,s]=N(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await kd(e,t,n)}finally{s(!1)}}},"send")}}o(wu,"useSendPrompt");function cK({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=wu(e,t,n);return m("div",{className:"cs-actions",children:[m(j,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(D,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(Qo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(cK,"PromptActions");function A0({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(cK,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(A0,"PromptBlock");var vu="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function E0({step:e,update:t}){return e.state==="done"?a(j,{onClick:o(()=>t({[Fs[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(j,{onClick:o(()=>t({[Fs[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(D,{name:"check",size:14}),"I've done this"]})}o(
E0,"Confirm");function C0({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(vt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(Xt,{ctx:e,href:ys.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(E0,{step:t,update:n})]})]})}o(C0,"FirmwareBody");function S0({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(S0,"Keys");function K0({step:e,update:t}){return m("div",{className:"cs-content",children:[a(vt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(S0,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(S0,{keys:["⌘","I"]})]}),a(zr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
D,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(E0,{step:e,update:t})})]})}
o(K0,"DevModeBody");function N0({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(vt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(zr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(vt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Cg,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(Xt,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(A0,{ctx:e,chat:r,label:"Install in chat",prompt:vu})]}):a(zr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(N0,"DeviceSoftwareBody");var dK=["Detect the device","Stream","Flash a cartridge","Capture"];function B0({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(vt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:dK.map(n=>a(Eg,{tone:t?"good":"",children:n},n))}),a(zr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(j,{onClick:o(()=>O.navigate(Xo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(D,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(B0,"HardwareBody");var ku="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function Au({status:e,removeTools:t}){let n=ze(),[r,s]=N("idle"),i=Ya(),l=o(async()=>{if(It()){
O.notify({kind:"error",message:mn}),s("idle");return}s("working");try{let c=t?await t():(await Ut(ci,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");O.notify({kind:"\
success",message:`Downloaded tools removed (${wt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=be(c);O.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:go})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(Au,"useRemoveTools");function R0({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=Au({
status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:ku}),a(j,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(R0,"RemoveTools");function fc({binding:e}){let t=e?.route?.connectionId??jt(),n=ce(()=>({profile:Be,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!Ot(e)?null:a(ym,{toolset:"image_gen",profile:n},
t)}o(fc,"ImageSettings");function M0(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return mt(e,Qn,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(M0,"sender");function so({checks:e=!0}={}){let[t,n]=N(
null),[r,s]=N(""),[i,l]=N(!1),c=ae(O.state.connectionId),d=ae(O.state.profile),p=G(null),u=G(0),h=Re(async()=>{let w=++u.current;try{let C=await ra(Ie()),A,v;e&&C.data.completed&&C.data.studio_route&&
(A=await mt(C,Rt,{sync:!1}),v=await mt(C,si)),w===u.current&&(p.current=C,n({first:C.data,data:A,report:v}),s(""))}catch(C){w===u.current&&s(C.message)}},[e]);_(()=>(p.current=null,n(null),h(),()=>{u.
current++}),[h,c,d]);let f=Re((...w)=>M0(p.current)(...w),[]),g=o(async w=>{l(!0);try{await w(),await h()}catch(C){s(C.message)}finally{l(!1)}},"act"),b=Re(()=>zs(p.current),[]),x=Re(()=>mt(p.current,
ci,{},12e4),[]),y=Re((w,C,A)=>mt(p.current,w,C,A),[]);return{state:t,error:r,busy:i,binding:p,connection:c,profile:d,refresh:h,request:f,read:y,act:g,removeTools:x,hold:o(()=>{let w=p.current;return{request:M0(
w),removeTools:o(()=>mt(w,ci,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}o(so,"useStudioSetup");var P0=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var hc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${P0}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${J};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${Ue};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${J}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${J};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${J};letter-spacing:.12em;text-transform:uppercase}.cs-fac\
ts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${J};letter-spacing:.1em;padding:1\
0px;
text-align:center;text-transform:uppercase}`;var T0=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${J}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var pK={firmware:C0,devmode:K0,devicecli:N0,hardware:B0};function Su({ctx:e}){let[t,n]=N(!1),[r,s]=N(!1),[i,l]=Zi(e),{state:c,error:d,busy:p,binding:u,connection:h,profile:f,refresh:g,request:b,act:x,
removeTools:y}=so({ctx:e});_(()=>{n(!1),s(!1)},[h,f]);let k=u.current,w=k?.data.studio_route?Ga(k.route,()=>u.current===k&&Ot(k)):void 0,C={data:c?.data,refetch:g},A={data:c?.report},v=(c?.report?.components??
[]).filter(K=>K.detected),E=ea({backend:c?.data?"ok":"checking",status:C,doctor:A,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:hc+T0+Lo}),a("h3",{className:"\
cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...v.map(K=>`${K.label??K.id} ${K.
detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:p,onClick:o(()=>{x(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Check again"}),c?.first.state===
"repair"&&a(j,{disabled:p,onClick:o(()=>{x(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),ro(c?.first)&&a(j,{disabled:p,onClick:o(()=>{x(()=>b("repair_profile",{},24e4))},"onClick"),
children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(Us,{ctx:e,binding:k,onDone:o(()=>{n(!1),g()},"onDone")}):a(j,{disabled:p,onClick:o(()=>n(!0),"onClic\
k"),children:"Manage model providers"}),a(j,{disabled:p,onClick:o(()=>s(!r),"onClick"),children:"Manage image generation"}),r&&a(fc,{binding:k}),a(R0,{status:C,removeTools:y}),m("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...E.filter(K=>K.hardware).map(K=>m("section",{children:[a("h4",{children:K.title}),a(pK[K.id],{ctx:e,step:K,status:C,update:l,chat:w})]},
K.id))]})]})]})}o(Su,"SetupSettings");function _0({status:e}){let t=e.data?.profile,[n,r]=N(!1),[s,i]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await pu(t),O.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(vt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Xe,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(Xe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(_0,"StudioNeeded");function I0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(I0,"blockRetainedControls");function uK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&_d(e)||I0(e)}o(uK,"blockRetainedKeys");function D0({shell:e}){if(!e.preparing)return a(mK,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:m("div",{className:"cs-b-chat cs-b-attract",children:[a(Cr,{id:"platformer"}),a(Ua,{draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[t.model,t.
effort].filter(Boolean).join(" · ")})})]})})}o(D0,"Build");function mK({shell:e}){let t=ce(()=>e.gameList.filter(s=>!Mt(s)),[e.gameList]);if(!e.retainingBuild&&!dt()&&!e.ambientStudio)return a(_0,{status:e.
status},"studio-needed");let n=a(i0,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.retainingBuild,libraryError:e.
libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.
retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?I0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.
retainingBuild?uK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(mK,"ConnectedBuild");var oa=new Map,io=null,fK=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Eu(){io=null;let e=[...oa];oa.clear();
for(let[t,n]of e){Oe(t,s=>n.reduce(Hh,s));let r=De.get()[t];r&&!r.busy&&r.heldPick&&or(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&ms(t)}}o(Eu,"flushChat\
Events");function hK(e,t){let n=oa.get(e);if(n?n.push(t):oa.set(e,[t]),!fK.has(t.type)){io&&io.cancel(),Eu();return}if(!io)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Eu);io={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Eu,50);io={cancel:o(()=>clearTimeout(s),"cancel")}}}o(hK,"queueChatEvent");var gK=Cn();
function O0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;Yh();let n=gK(e,()=>{Qh(),io?.cancel(),io=null,oa.clear(),Bh()});if(t)for(let r of Kh)n.add(t(r,
s=>{if(!n.active())return;let i=Vt.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ci(i);return}hK(i,s)}}))}o(O0,"watchBuildChats");var G0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}`;var L0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var F0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var z0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var j0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var U0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var W0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${J};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase}\

.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var q0=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${Ue};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
accent)}
.cs-pc-row{align-items:center;display:flex;font-size:12.5px;gap:6px;justify-content:space-between;padding:10px 0}.cs-pc-row+.cs-pc-row{border-top:1px solid var(--ui-stroke-tertiary)}.cs-pc-row:last-ch\
ild{
padding-bottom:0}.cs-pc-name{font-weight:600;line-height:1.4;min-width:0;overflow-wrap:anywhere}.cs-pc-name span{color:var(--ui-text-tertiary);display:block;font-size:11.5px;font-weight:400}.cs-pc-cap\
s{
display:grid;flex:none;gap:4px;max-width:100%}.cs-pc-caps>div{display:flex;flex-wrap:wrap;gap:3px}.cs-pc-caps kbd{background:var(--ui-bg-tertiary);border:1px solid var(--ui-stroke-secondary);border-bo\
ttom-width:2px;
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${J};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${J};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-ma\
rgin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${J}}.cs-pt-question{font-size:14.5px;font-weight:600;\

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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var $0=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${J};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pane\
l>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${J};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shado\
w:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var H0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${J};padding:4px 6px}.cs-b-bn.o\
ld{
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${J};text-align:center\
;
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var Y0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${J};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${J};margin:0;overflow:auto\
;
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var Q0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var V0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${J};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${J}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${J}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${J};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var J0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",X0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${J};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${Ue};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${J};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${J};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${J0} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${J};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${Ue};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${J0}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${J};letter-spacing:.1em;padding:7px 8px;text-t\
ransform:uppercase}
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${J};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${J};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var xK="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Z0=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${J};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-\
text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${J};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color\
:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${xK};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${J};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic>\

i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5px;width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);di\
splay:grid;
gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-pm-set,.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only\
-child{
min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${Ue};gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-tr\
ansform:uppercase}
.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set b>i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-\
pm-states{
display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .cs-b-pm-pic{height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);gri\
d-template-rows:auto
minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-right:0;flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:c\
olumn}}`;var ew=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${J};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${J};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${J};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${Ue};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${J};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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
${Ue};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${Ue};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${Ue};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${Ue};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${J};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function tw({game:e,prompt:t}){if(Mt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;cs(n?e.session.storedId:"",t)}o(tw,"coverRequested");var nw={id:"build",label:"Build",
Page:D0,pad:"build",css:[Gf,Of,W0,j0,V0,_f,X0,$0,Y0,G0,F0,H0,z0,L0,If,Ff,Q0,U0,ew,Z0,q0,Df],register:o(e=>{O0(e),Vf(e),Kf(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the acti\
ve local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":tw,"games.chatPromptRequested":tw,"emulator.presented":o(e=>Mf(e),"emulator.presented"),"games.removed":o(e=>Rh(e?.deleted),
"games.removed")}};async function gc(e,t){let n=await e(Vm,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(gc,"readGameBuildStatus");function yK({game:e,open:t}){let n=ye({queryKey:[q,"captures",e?.id??null],queryFn:o(()=>Et(Ym,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(zr,{children:Qe(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(zr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(yK,"Captures");function bc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===xt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(St,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(Br,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Mt(t)?null:a(ws,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(St,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(j,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(D,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(St,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(D,{name:"screen-full",size:14})})})})]},"bar"),a(yK,{game:t,
open:p&&i},"caps")]}o(bc,"EmulatorBar");function xc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(j,{onClick:n,size:"sm",
variant:"default",children:[a(D,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(xc,"OverPlayer");var rw=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function yc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(yc,"rngOf");var ft=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Gt=32;function ow(e){let t=Math.ceil(e.W/Gt)+1,n=Math.ceil((e.H+64)/Gt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Gt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Gt)),p=Math.max(0,Math.floor((l.y+64)/Gt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Gt));for(let h=p;h<=u;h++)for(let f=c;f<=d;f++)i[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(ow,"indexColliders");function Fo(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Gt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Gt)),d=Math.max(0,Math.floor((n.y-8+64)/Gt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Gt));for(let u=d;u<=p;u++)for(let h=l;h<=
c;h++)for(let f of t[u*e.gw+h])f._st!==i&&(f._st=i,s.push(f));if(r)for(let u of r)s.push(u);return s}o(Fo,"near");function Lt(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Fo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Fo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)ft(t,f)&&(t.vx>0&&p+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&p>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)ft(t,f)&&(t.vy>0&&u<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,i=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&u<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=f)}return{ground:s,bumped:i,wall:l}}o(Lt,"physStep");function sw(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Fo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Fo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(sw,"solidAt");var zo=2,iw=1e3/60,wK=150,vK=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function kK(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/zo),Math.ceil((i.right-n.left)/zo)])}return r}o(kK,"flatSpans");function aw({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:h,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,k="",w="",
C="",A=null,v=null,E=null,K=0,S=null,R=null,M=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*zo}px`);let U=o(()=>{A!==null&&l(A),A=null,E=null},"pause"),T=o(Q=>{if(A=null,g()||
M()){U();return}K+=Math.min(100,Q-(E??Q)),E=Q;let Y=0;for(;K>=iw&&Y<4;)y.step(),K-=iw,Y++;Y&&y.render(),A=i(T)},"frame"),P=o(()=>{if(v=null,g())return;let Q={width:e.offsetWidth,height:e.offsetHeight};
if(Q.width<40||Q.height<40){U();return}let Y=Math.ceil(Q.width/zo),Z=Math.ceil(Q.height/zo),F=!!e.querySelector?.('[data-at-flat="arrival"]'),$=kK(e,t),V=JSON.stringify($),ie=Wa(e,u),ee=vK(ie.rgb);if(ie.
css!==C&&e.style.setProperty("--cs-at-bg",ie.css),C=ie.css,!y||y.W!==Y||y.H!==Z||k!==V){let Ae=y;if(y=n(s),y.build(Y,Z,{flat:$}),k=V,t.style.width=`${Y*zo}px`,t.style.height=`${Z*zo}px`,y.attach(t,ee),
M())for(let we=0;we<90;we++)y.step();Ae&&Object.assign(y,{score:Ae.score,coinsGot:Ae.coinsGot}),(F||Ae?.arriving)&&(y.arrive(),y.arriving=F),y.render()}else w!==ee&&(y.setPalette(ee),y.render());!!y.arriving!==
F&&(F&&y.arrive(),y.arriving=F,y.render()),w=ee,!M()&&A===null&&(A=i(T))},"sync"),B=o((Q,Y=!y)=>{g()||v!==null||S||(Y?S=p(()=>{S=null,P()}):v=c(P,Q))},"schedule"),I=o(()=>{S?.(),S=null,v!==null&&d(v),
v=null},"cancelSync"),L=o(()=>{(g()||M())&&U(),!S&&(I(),B(0))},"motionChanged"),z=o(()=>{if(g())U(),e.style.removeProperty("--cs-at-bg"),C="",R?.(),R=null;else if(!R){let Q=h("data-at-flat",()=>B(wK)),
Y=x(()=>B(0));R=o(()=>{Q(),Y()},"unwatchPage")}I(),B(0,!0)},"visibilityChanged"),H=b(z);return f?.addEventListener("change",L),z(),()=>{U(),I(),R?.(),H(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),f?.removeEventListener("change",L)}}o(aw,"runAttract");function cw(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of AK(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(cw,"buildSurfaces");function AK(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of Fo(e,e.sGrid,d))if(ft(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(AK,"standRuns");function SK(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of Fo(e,e.sGrid,c))if(ft(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(SK,"trimSpan");function Uo(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Uo,"surfaceAt");function gr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let h=i.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;i.vx=f*1.4;let g=Lt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(u===0)continue;return{s:Uo(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(gr,"simulate");function dw(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Lt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(dw,"trail");function Ku(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Lt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Uo(e,r.x+10/2,r.y+28)}return null}o(Ku,"landsFrom");var lw=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function pw(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(u==="walk"?0:u==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of lw)r(gr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of lw)r(gr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(gr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(gr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(pw,"edgesFor");function vc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(vc,"withoutMovers");function uw(e){vc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,pw(e,t))})}o(uw,"buildEdges");function mw(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Wo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(v=>!d.has(v.id)&&!i.has(v.id)).sort((v,E)=>E.y-v.y);if(!p.length)break;let u=p[0],
h=s(u.y),f=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((v,E)=>{if(v>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let K=E;K<E+3;K++)if(!t(K,v)||e.at(K,v)!==0||e.at(K,v-1)!==0||e.at(K,v-2)!==0||e.
at(K,v+1)!==0||K>0&&e.at(K-1,v)!==0&&K===E||e.at(K+1,v)!==0&&K===E+2)return!1;return!0},"tryAt");for(let v of[3,2]){for(let E of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(x(h+v,E)){b={r:h+v,c:E};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:k}=b;for(let v=k;v<k+3;v++)e.grid[y*e.cols+v]=5;let w={x:k*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(w);let C=e.gw;for(let v=Math.
max(0,Math.floor((w.y+64)/Gt));v<=Math.min(e.gh-1,Math.floor((w.y+w.h+64)/Gt));v++)for(let E=Math.max(0,Math.floor(w.x/Gt));E<=Math.min(C-1,Math.floor((w.x+w.w)/Gt));E++)e.oGrid[v*C+E].push(w);let A={
x0:w.x,x1:w.x+w.w,y:w.y,id:e.surfaces.length};if(!SK(e,A)){i.add(u.id);continue}e.surfaces.push(A),vc(e,()=>{for(let v of e.surfaces)(v===A||Math.abs(v.y-A.y)<160&&v.x1>A.x0-160&&v.x0<A.x1+160)&&e.edges.
set(v.id,pw(e,v))}),l++}return l}o(mw,"connect");function Wo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Wo,"shortest");function fw(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(fw,"firstEdge");function hw(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(ft({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ft({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let k of b){
let w={x:k.x,y:k.y,w:12,h:16};if(i(w)||c(w))return null;y.push(k)}for(let k of y)x&&(k.arc=x),e.coinSpots.push(k);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));vc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(k=>k.mode==="jump"&&Math.abs(k.lx-k.tx)>=40&&e.surfaces[k.to].y<=x.y+4).sort(()=>t()-.5);for(let k of y){
let w=dw(e,k.tx,x.y,k.lx);if(!w)continue;let C=[],A=null;for(let R of w)(!A||Math.hypot(R.x-A.x,R.y-A.y)>=30)&&(C.push({x:Math.round(R.x)-6,y:Math.round(R.y)-8}),A=R);let v=C.slice(1,-1).filter(R=>!i(
{x:R.x,y:R.y,w:12,h:16}));if(v.length<3)continue;let E=Math.floor((v.length-Math.min(4,v.length))/2),K={from:b,to:k.to,tx:k.tx,lx:k.lx,coins:[]},S=d(v.slice(E,E+Math.min(4,v.length)),K);if(S){K.coins=
S,e.arcs.push(K);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(x=>x.length);b++){let x=f[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(k=>k.from===b.id||k.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let k=0;k<x&&e.coinSpots.length<h;k++){let w=b.l+k*y,C=w+y,A=C-w>=90&&t()<.6?3:2,v=30,E=t()<.25?52:0,K=(A-1)*v,S=w+K/2+t()*Math.max(
0,C-w-K);d(Array.from({length:A},(R,M)=>({x:Math.round(S+(M-(A-1)/2)*v)-6,y:b.y-22-E})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let C of e.surfaces)
b.x+6>=C.l-1&&b.x+6<=C.r+1&&C.y>=b.y+16&&(!y||C.y<y.y)&&(y=C);if(!y)return!1;let k={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ft(k,x))return!0;let w={...k,vy:-6.6};for(let C=0;C<90;C++){if(Lt(e,w,
!1),ft(w,x))return!0;if(w.vy===0&&C>2)break}return!1})}o(hw,"placeCoins");function gw(e,t,n,{flat:r=[]}={}){let s=yc(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((T,P)=>T<0||T>=i||P<0||P>=l?0:d[P*i+T],"at"),u=o((T,P,B)=>{T>=0&&T<i&&
P>=0&&P<l&&(d[P*i+T]=B)},"set"),h=o(T=>c+T*24,"cellY"),f=o((T,P)=>P>=1,"free"),g=l-2;for(let T=0;T<i;T++)u(T,g,1),u(T,g+1,2);let b=new Uint8Array(i),x=o((T,P)=>{for(let B=Math.max(0,T);B<=Math.min(i-1,
P);B++)b[B]=1},"claim"),y=o((T,P)=>{for(let B=T;B<=P;B++)if(B<2||B>i-3||b[B])return!1;return!0},"open"),k=[],w=o((T,P,B)=>{for(let I=1;I<=B;I++)u(T,g-I,6),u(T+1,g-I,6);k.push({c:T,dir:P,h:B,x:T*24,y:h(
g-B),timer:60+Math.floor(s()*300)}),x(T-1,T+2)},"pipe");for(let[T,P]of r)x(Math.floor(T/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(w(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(w(i-3,-1,2),x(i-5,i-1));
let T=Math.floor(i/26);for(let P=0;P<T*3&&k.length<2+T;P++){let B=4+Math.floor(s()*(i-8));y(B-1,B+2)&&w(B,s()<.5?-1:1,2)}}let C=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let P=0;P<T*6&&C.length<
T;P++){let I=3+Math.floor(s()*(i-6-2));if(y(I-2,I+2+1)){for(let L=I;L<I+2;L++)u(L,g,0),u(L,g+1,0);C.push({c0:I,c1:I+2-1}),x(I-2,I+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let P=0,B=0;P<T*6&&B<T;P++){
let I=2+Math.floor(s()*2),L=3+Math.floor(s()*(i-6-2*I));if(y(L-1,L+2*I)){for(let z=0;z<I;z++)for(let H=0;H<=z;H++)u(L+z,g-1-H,8),u(L+2*I-1-z,g-1-H,8);x(L-1,L+2*I),B++}}}if(l>=18){let T=Math.floor(i/30);
for(let P=0,B=0;P<T*8&&B<T;P++){let I=4+Math.floor(s()*Math.min(6,l/4)),L=4+Math.floor(s()*(i-9)),z=y(L-1,L+2);for(let H=1;H<=I+2&&z;H++)for(let Q=L-1;Q<=L+2;Q++)(!f(Q,g-H)||p(Q,g-H)!==0)&&(z=!1);if(z){
for(let H=1;H<=I;H++)u(L,g-H,8),u(L+1,g-H,8);u(L-1,g-I,5),u(L+2,g-I,5),x(L-1,L+2),B++}}}let A=[],v=o((T,P,B=3)=>{for(let I=0;I<=B;I++)if(p(T,P+I)!==0&&I>0)return!1;return p(T,P)===0},"clear");{let T=[];
for(let P=g-3;P>=1;P-=3)T.push(P);T[T.length-1]>1&&T.push(1),T.forEach((P,B)=>{let I=B===T.length-1,L=(B%2?0:3)+Math.floor(s()*2),z="";for(;L<i;){let H=I?3+Math.floor(s()*3):3+Math.floor(s()*2),Q=[];for(let ee=L;ee<
Math.min(i,L+H);ee++)Q.push(ee);let Y=o(ee=>p(ee,P-1)===0&&(P<2||p(ee,P-2)===0),"head"),Z=Q.filter(ee=>f(ee,P)&&p(ee,P)===0&&Y(ee)&&v(ee,P,2)),F=Q.filter(ee=>f(ee,P)&&p(ee,P)===0&&Y(ee)&&v(ee,P,2)),$=s();
(I||B===0)&&($=0);let V=$<.52?"ledge":$<.84?"brick":"qline";V===z&&V!=="ledge"&&(V="ledge"),V==="island"&&(P>g-4||F.length<3||F.some(ee=>!f(ee,P+1)||p(ee,P+1)!==0))&&(V="ledge"),(V==="brick"||V==="qli\
ne")&&F.length<3&&(V="ledge");let ie=!1;if(V==="ledge")for(let ee of Z)u(ee,P,5),ie=!0;else if(V==="brick"){for(let Ae of F)u(Ae,P,3);let ee=F[1+Math.floor(s()*(F.length-2))];u(ee,P,4),ie=!0}else if(V===
"island"){for(let ee of F)u(ee,P,1),u(ee,P+1,2);ie=!0}else{for(let ee=0;ee<F.length;ee+=2)u(F[ee],P,4);ie=!0}ie&&(z=V),L+=H+(ie?2+Math.floor(s()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let T of[1,-1]){let P=Math.
max(4,Math.floor(i/4)),B=[];for(let z=3;z<g-3;z++)for(let H=0;H<P;H++){let Q=T>0?i-1-H:H;(p(Q,z)===5||p(Q,z)===3)&&p(Q,z-1)===0&&p(Q-T,z-1)===0&&f(Q,z-1)&&B.push([Q,z])}if(!B.length)continue;let[I,L]=B[Math.
floor(s()*B.length)];u(I,L-1,7),E.push({c:I,r:L-1,x:I*24,y:h(L-1),timer:100+Math.floor(s()*200),dir:-T})}let K=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(p(T,g)===1&&p(T,g-1)===0&&p(T+1,g-1)===0){K={x:T*
24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let T of C){let P=g-3,B=T.c0*24-40,I=(T.c1+1)*24-8+48;for(let L=Math.floor(B/24)-1;L<=Math.ceil(I/24);L++)for(let z of[P,P-1])p(L,z)===5&&u(L,z,0);for(let L=Math.
floor(B/24)-2;L<=Math.ceil(I/24)+1;L++)for(let z of[P-2,P-3])(p(L,z)===3||p(L,z)===4)&&u(L,z,5)}let S=[],R=[];for(let T=0;T<l;T++){let P=0;for(;P<i;){let B=p(P,T);if(B===1||B===2||B===3||B===6||B===7||
B===8){let I=P;for(;I+1<i&&[1,2,3,6,7,8].includes(p(I+1,T));)I++;S.push({x:P*24,y:h(T),w:(I-P+1)*24,h:24,kind:"tile"}),P=I+1}else if(B===4){let I={c:P,r:T,x:P*24,y:h(T),active:!0,bump:0,reset:0};A.push(
I),S.push({x:I.x,y:I.y,w:24,h:24,kind:"block",ref:I}),P++}else if(B===5){let I=P;for(;I+1<i&&p(I+1,T)===5;)I++;R.push({x:P*24,y:h(T),w:(I-P+1)*24,h:8,kind:"ledge"}),P=I+1}else P++}}let M=[];for(let T of C){
let P=h(g-3);if(P<48)continue;let B=T.c0*24-40,I=(T.c1+1)*24-8,L={x:B,y:P,w:48,h:8,x0:B,x1:I,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};M.push(L),R.push(L)}let U={W:e,H:t,cols:i,rows:l,oy:c,gTop:g,grid:d,
at:p,solids:S,oneways:R,surfaces:[],edges:new Map,blocks:A,pipes:k,pits:C,movers:M,cannons:E,flag:K,rng:s,groundY:h(g)};ow(U),cw(U),uw(U),U.steps=mw(U,f),hw(U,s),U.decos=[];for(let T=0;T<i;T++){if(p(T,
g)!==1||p(T,g-1)!==0)continue;let P=s();P<.22?U.decos.push({type:"bush",x:T*24,y:U.groundY}):P<.36?U.decos.push({type:"flower",x:T*24+4,y:U.groundY,ph:Math.floor(s()*60)}):P<.42&&U.decos.push({type:"t\
ree",x:T*24,y:U.groundY})}return U}o(gw,"buildLevel");var bw={pickGoal(e){let t=this.L,n=this.girl,r=Wo(t,e.id),s=[],i=o((h,f,g)=>{let b=null;for(let x of t.surfaces)h>=x.x0-2&&h<=x.x1+2&&x.y>=f&&x.y-f<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=i(h.x+6,h.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(b=>b.on).length;if(!f||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=i(
h.x+24/2,h.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let f=i(h.x+11,h.y+h.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,x=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(h.id),
far:!0})}let p=null,u=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>u&&(u=f,p=h)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,g=Lt(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ft(l,p)){if(!(r.stompable&&l.vy>0&&f<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ft(l,x))&&!!Uo(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Ku(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Ku(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Uo(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Uo(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=gr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Wo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Uo(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of u)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=gr(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){p=h;break}if(p===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let h=u.
x-r;Math.abs(h)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Wo(t,c.id),e.pathsFrom=c.id);let h=fw(
e.paths,c.id,u.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,h=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of f){let x=gr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let x=gr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Lt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ft(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ft(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var EK=[-1,1],CK=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],KK={bug:[20,15],spiny:[20,14],blob:[18,13]},xw={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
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
"bug":l<.75?"spiny":"blob",d=KK[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Lt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;sw(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ft(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!ft(c,d)||Math.abs(c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};ft(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let s=!1;for(let i of this.bullets)i.x+=i.vx,ft(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(s=!0);s&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of EK)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of CK)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var yw={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},kc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:yw,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:yw,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var NK=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Nu=NK.map(e=>[...e].reverse().join("")),BK=22,Ac=12,Sc=15,Bu=o(([e,t])=>[BK-1-e,t],"ngM"),Ru={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Bu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Bu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Bu)},ww=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],RK={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Aw(){return Array.from({length:40},()=>Array(30).fill("."))}o(Aw,"ngGrid");function br(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(br,"ngPut");function ia(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&br(e,n+l,r+i,s[l])})}o(ia,"ngStamp");function Mu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;br(e,t,n,i),!(t===r&&n===s);){let h=2*u;h>=c&&(u+=c,t+=d),h<=l&&(u+=l,n+=p)}}o(Mu,"ngLine");function aa(e,t,n,r,s,i){
Mu(e,t,n,r,s,i),Mu(e,t+1,n,r+1,s,i)}o(aa,"ngThick");var Ec=o(e=>e*Math.PI/180,"ngRad");function vw(e,t,n,r,s,i){let l=e+Math.sin(Ec(n))*s,c=t+Math.cos(Ec(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Ec(
d))*i,ey:c+Math.cos(Ec(d))*i}}o(vw,"ngLimb");function Sw(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Sw,"ngOutline");function Cc(e,t,n=()=>!0){let r=Aw();t(r),Sw(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Cc,"n\
gLayer");var qo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function kw(e){let t=Aw(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(S=>{let[R,M]=e.legs[S];return{k:S,...vw(n+(S==="f"?1:-2),i,R,-M,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(S=>S.ey)):-e.lift;i+=c;for(let S of l)S.ky+=c,S.ey+=c;let d=e.lean||0,p=i-2,u=p-ww.length,h=u+1,f=n-Ac+d,g=u-Nu.length+1+(e.lag||0),b=o(S=>{let R=n+d+(S==="\
f"?qo.dx:-qo.dx),[M,U]=e.arms[S];return{sx:R,...vw(R,h+1,M,U,qo.upper,qo.fore)}},"arm"),x=o((S,R)=>{let M=qo.thick?aa:Mu,U=qo.ink||"W";M(S,R.sx,h+1,R.kx,R.ky,U),M(S,R.kx,R.ky,R.ex,R.ey,U),qo.hand&&br(
S,R.ex,R.ey+1,"W")},"drawArm"),y=o((S,R,M)=>{let U=Math.round(R.ex),T=Math.round(R.ey)+1;for(let P=-1;P<=(M?2:1);P++)br(S,U+P,T,"K");br(S,U,T-1,"K"),br(S,U+1,T-1,"K")},"shoe"),k=Nu.slice(Sc),w=k.map(S=>S.
slice(0,Ac-1)),C=k.map(S=>".".repeat(Ac-1)+S.slice(Ac-1));ia(t,w,f,g+Sc);let A=b("b");Cc(t,S=>x(S,A));let v=l[0];Cc(t,S=>{aa(S,n-2,i,v.kx,v.ky,"W"),aa(S,v.kx,v.ky,v.ex,v.ey,"W")}),y(t,v,!1),ia(t,RK[e.
skirt||"still"],n-6,p),ia(t,ww,n-5+d,u);let E=l[1];if(Cc(t,S=>{aa(S,n+1,i+1,E.kx,E.ky,"W"),aa(S,E.kx,E.ky,E.ex,E.ey,"W")},(S,R,M)=>!(M==="K"&&R<i+1)),y(t,E,!0),ia(t,Nu.slice(0,Sc),f,g),ia(t,C,f,g+Sc),
e.blink)for(let[S,R]of Ru.open)br(t,f+S,g+R,"W");if(e.eyes==="x"){for(let[S,R]of Ru.hurtW)br(t,f+S,g+R,"W");for(let[S,R]of Ru.hurtK)br(t,f+S,g+R,"K")}let K=b("f");return Cc(t,S=>x(S,K)),Sw(t),t.map(S=>S.
join(""))}o(kw,"ngDraw");var MK=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Ew(){let e={};for(let[t,n]of Object.entries(MK))e[t]=Array.isArray(n)?n.
map(kw):kw(n);return e}o(Ew,"ngFrames");var Cw=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Kw=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Nw=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],Pu=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Bw=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Rw=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Tu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Mw=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Pw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Tw=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],_w=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Iw=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Dw=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Ow=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function wr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(wr,"canvas");function yr(e,t){let n=wr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(yr,"sprite");function PK(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(PK,"outlined");function xr(e,t){let n=yr(e,t);return[n,Gw(n)]}o(xr,"pair");function Gw(e){let t=wr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(Gw,"flipped");var TK=Ew();function Lw(e){let t=kc[e],n=o((i,l)=>{let c=i[0].length+2,d=yr([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
PK(d,t.girlLine),[d,Gw(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(TK).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:Pw.map(i=>xr(i,t.bug)),bugFlat:xr(Tw,t.bug),spiny:_w.map(i=>xr(i,t.spiny)),blob:Iw.map(i=>xr(i,t.blob)),blobFlat:xr(Dw,t.blob),bat:Ow.map(i=>xr(i,t.bat)),bullet:xr(Kw,t.bullet),cannon:xr(
Bw,t.cannon),coin:Cw.map(i=>yr(i,t.coin)),coinHud:yr(Rw,t.coin),wing:xr(Nw,t.wing),heart:yr(Tu,{K:t.hud[0],R:t.hud[2]}),heartOff:yr(Tu,{K:t.hud[0],R:t.hud[4]}),spark:Mw.map(i=>yr(i,{W:t.spark})),q:yr(
Pu,{K:t.block[3]}),qHi:yr(Pu,{K:t.block[2]})}}o(Lw,"makeSprites");var _K={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},IK={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},la=new Map;function Fw(e,t){return la.has(e)||(la.size>300&&la.clear(),la.set(e,t())),
la.get(e)}o(Fw,"remember");function Kc(e,t){return Fw(`t|${e}|${t}`,()=>{let n=wr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(_K[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(Kc,"pixelText");function zw(e,t){return Fw(`s|${e}|${t}`,()=>{let n=wr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=IK[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(zw,"smal\
lText");function jw(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=Kc("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=Kc("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=Kc("DEMO PLAY",n.hud[3]),u=Kc("WORLD 1-1",n.hud[1]),h=r-6-p.width;e.frame%70<48&&t.drawImage(p,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+u.width<f-12&&t.drawImage(u,l+14,s+2)}o(jw,"drawHud");var DK=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),OK=[[3,3],[20,3],[3,20],[20,20]],GK=[[4,4],[19,4],[4,19],[19,19]],LK=[0,0,1,2,3],FK=[-6,-2,2,6],zK=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Uw={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=kc[e],this.spr=Lw(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=wr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-
u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=wr(n,r),i=s.getContext("2d");{let f=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(DK);for(let x=0;x<r;x++){let y=x/r*f,k=Math.min(
f-1,Math.floor(y)),w=y-k;for(let C=0;C<n;C++){let A=k;k<f-1&&w>.78&&(A=(C+x)%2===0?k+1:k),k<f-1&&w>.9&&(A=k+1-((C+x*3)%4===0?1:0));let v=(x*n+C)*4,E=b[A];g.data[v]=E[0],g.data[v+1]=E[1],g.data[v+2]=E[2],
g.data[v+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let x=0;x<r*.6;x+=4)for(let y=x/4%2*2;y<n;y+=4)i.fillStyle=t.dither,i.fillRect(y,x,1,1);if(t.moon){let x=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let k=-9;k<=9;k++)for(let w=-9;w<=9;w++)w*w+k*k<=81&&(w+4)**2+(k-2)**2>40&&i.fillRect(x+w,y+k,1,1)}}this.stars=[];let l=[];if(t.stars){let f=Math.round(n*r/1500);for(let g=0;g<
f;g++){let b=this.rng(),x={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};x.tw?this.
stars.push(x):l.push(x)}}let c=e.groundY,d=o((f,g,b,x,y,k)=>{i.fillStyle=k;for(let w=0;w<n;w++){let C=Math.round(g+f*(.5+.5*Math.sin(w*b+y))+f*.35*Math.sin(w*x+y*2));i.fillRect(w,c-C,1,C)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let f=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:f,i.fillRect(
g.x,g.y,1,1)}let p=this.tiles=wr(n,r),u=p.getContext("2d"),h=o(f=>f===1||f===2||f===3||f===4||f===6||f===7||f===8,"isSolidTop");for(let f of e.decos)f.type==="tree"&&this.drawTree(u,f.x,f.y);for(let f=0;f<
e.rows;f++)for(let g=0;g<e.cols;g++){let b=e.at(g,f),x=g*24,y=e.oy+f*24;b===1?this.drawGround(u,x,y,!h(e.at(g,f-1)),e.at(g-1,f)===0,e.at(g+1,f)===0):b===2?this.drawDirt(u,x,y,e.at(g-1,f)===0,e.at(g+1,
f)===0,f<e.gTop&&e.at(g,f+1)===0):b===3?this.drawBrick(u,x,y):b===5?this.drawLedge(u,x,y,e.at(g-1,f)!==5,e.at(g+1,f)!==5):b===8&&this.drawStone(u,x,y)}for(let f of e.pipes)this.drawPipe(u,f.x,f.y,f.h);
for(let f of e.cannons)this.drawCannon(u,f.x,f.y,f.dir);e.flag&&this.drawPole(u,e.flag);for(let f of e.decos)f.type==="bush"&&this.drawBush(u,f.x,f.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,s=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(s+c.ph)%c.per,p=d<48;e.fillStyle=p?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),p&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let p=0;p<24;p++){let u=Math.round(Math.sin(s*.12-p*.5)*1.5*(p/18));this.px(e,p<1?n.hud[0]:n.block[0],c+p,d+u,1,18-Math.floor(p/2)),this.px(e,n.hud[0],
c+p,d+u+18-Math.floor(p/2),1,1),this.px(e,n.hud[0],c+p,d+u-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[u,h]of OK)
this.px(e,n.block[3],c.x+u,d+h,1,1);let p=(s>>4)%6===0;e.drawImage(p?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[p,u]of GK)this.px(e,n.used[1],
c.x+p,d+u,2,2)}}for(let c of t.pits){let d=c.c0*24,p=(c.c1-c.c0+1)*24,u=t.groundY+14;this.px(e,n.water[0],d,u,p,this.H-u);for(let h=0;h<p;h++)(h+(s>>3))%6<2&&this.px(e,n.water[1],d+h,u,1,1);for(let h=0;h<
p;h+=1)(h*3+(s>>4))%11===0&&this.px(e,n.water[1],d+h,u+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=s+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=s>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&s&4)continue;let d=LK[(s+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let p=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((s>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(p)-6),Math.round(l.y-10-22*Math.sin(p)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&s&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(s>>2)%2?r.girl.inv:r.girl,p;this.arriving?p=d.cheer[s>>4&1]:l.stun>0?p=d.hurt:l.ground?l.cheerT>0?p=d.cheer[l.cheerT>>3&1]:l.landT>0?p=d.land:l.skidT>0&&l.vx!==0?p=d.skid:
l.vx!==0?p=d.run[Math.floor((l.dist||0)/3)%8]:p=l.blinkT<8?d.blink:d.idle[(s>>4)%4]:p=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[s>>3&1];let u=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(p=d.jumpTop);let h=p[u>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(zw(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of FK)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||jw(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,
r,s,i)},drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of zK)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,s.ledge[2],t+i,n+4,2,2)}};var ca=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=yc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=gw(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Wo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let s of t.movers){let i=s.x+s.vx;(i<s.x0||i>s.x1)&&(s.vx=-s.vx),s.dx=s.vx,s.x+=s.vx}for(let s of this.
clouds)s.x+=s.vx,s.x>this.W+4&&(s.x=-s.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let s of t.blocks)s.bump>0&&s.bump--;let n=!1;for(let s of this.coins){if(!s.on){s.loose?n=!0:
s.pending&&--s.t<=0&&(s.on=!0,s.pending=!1,this.sparkle(s.x+2,s.y+4));continue}s.loose&&(s.rest||(Lt(t,s,!1).ground&&(s.rest=!0,s.vx=0),s.vx*=.96),(--s.life<=0||s.y>this.H)&&(s.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(s=>s.on||!s.loose));let r=0;for(let s=0;s<this.parts.length;s++){let i=this.parts[s];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(ca.prototype,bw,xw,Uw);var Ww={id:"platformer",css:[rw],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=aw({host:e,canvasEl:r,
makeWorld:o(i=>new ca(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var Nc=[Ww];var qw=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var $w=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Hw=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${J};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt-lock,.cs-opt-lock>[data-slot=scroll-\
area-viewport]{
overflow-y:hidden!important}.cs-opt-lock>[data-slot=scroll-area-scrollbar]{display:none}.cs-opt{-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:color-mix(in srgb,black 38%,trans\
parent);
height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:color-mix(in srgb,var(--ui-bg-editor) 94%,transparent);\

box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;padding:30px 40px;position:relative;width:calc(1\
00%
- 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Ue};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(--ui-text-tertiary);font-style:normal}
.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;fo\
nt:700
15px/1 ${Ue};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-und\
erline-offset:6px}
.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:\
grid;
gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:aut\
o;
overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:pointer;display:gr\
id;
font:700 19px/1 ${Ue};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{grid-template-\
columns:var(--cs-opt-mark)
minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:hidden;text-overflow:ellipsis}.cs-opt-row:\
has(>
b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${J};letter-spacing:.12em;margin-top:4px;white-space:normal}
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Ue};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${J};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${Ue};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${J};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${Ue};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1 ${J};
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var Yw=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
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
cursor:pointer;font:700 18px/.9 ${Ue};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${J};gap:7px;letter-spacing:.12em;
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
display:inline-flex;font:400 11px/1 ${J};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${J};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${J};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var Qw=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${J};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui\
-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${J};letter-spacing:.08em}.cs-upd-r\
elh
span{color:var(--ui-text-tertiary);font:11px ${J}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${J};letter-spacing:.14em;
padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${J};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;height\
:100%;
transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:var(--ui-text-primary);display:flex;font-size:13px;gap:8\
px;
line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-card .cs-upd-wait{margin:0 18px 12px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px\

solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:fl\
ex;
font-size:13.5px;gap:10px}.cs-upd-steps li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text\
-secondary)}
.cs-upd-steps li[data-state=done]>:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:1\
1.5px/1.5
${J};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Bc="",_u=new WeakMap,Vw="hermretro-page-style";function jK(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[hc,Yw,Qw,Hw,$w,...Nc.flatMap(n=>n.css??[]),...e.flatMap(
t),qw].join("")}o(jK,"composeStyles");function Jw(e){Bc=jK(e)}o(Jw,"installPageStyles");function Rc(){return me(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=_u.get(e);if(!t){let n=e.
getElementById(Vw);n||(n=e.createElement("style"),n.id=Vw,e.head.appendChild(n)),t={count:0,node:n},_u.set(e,t)}return t.node.textContent!==Bc&&(t.node.textContent=Bc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),_u.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Bc}):null}o(Rc,"PageStyle");var Xw=xe(!0),vr=xe(0),da=xe({}),Mc=xe({}),Hs=new Map,Pc=new Set,Iu=o(e=>`side:${e}`,"sideSurface"),Zw=o(e=>`${q}.emulator.${e}`,"sideKey");var Tc=o((e,t)=>Mc.set({...Mc.get(),[e]:t}),"wait");function _c(e,t){if(!t||typeof O.openWorkspace!="function")return!1;let n=Zw(t.id),r=Iu(t.id),s=document.documentElement.dataset.shell==="portal";s?
Tc(t.id,!0):Ct(r);try{let i=O.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(D,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(WK,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Hs.delete(t.id),Tc(t.id,!1),tn(r)},"onClose")});return Hs.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Tc(t.id,!1),tn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(_c,"openSideEmulator");function UK(e){let[t,n]=N(typeof ResizeObserver!=
"function");return _(()=>Kt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(UK,"useOnScreen");function WK({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===xt,i=Iu(r),l=ae(Pt),c=ae(vr),[d]=N(()=>typeof O.
paneVisibility=="function"?O.paneVisibility(n):Xw),p=G(null),u=UK(p),h=ae(d)!==!1&&u,f=!!ae(Mc)[r],g=l===i,b=g&&h&&!s;_(()=>{h&&(f||l===null)&&(Tc(r,!1),Ct(i))},[l,h,f]),_(()=>()=>tn(i),[]);let x=ye({
queryKey:[q,"gameBuildStatus","side",r],queryFn:o(()=>gc(Et,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=G({checking:b,tick:c}),k=x.data?.code==="NO_GAME";_(()=>Vo("game\
s.removed",$=>$?.id===r&&void x.refetch?.()),[r]),_(()=>{k&&!x.isError&&!x.isFetching&&Hs.get(r)?.()},[k,x.isError,x.isFetching]),_(()=>{let $=y.current;y.current={checking:b,tick:c},b&&(!$.checking||
c!==$.tick)&&x.refetch?.({cancelRefetch:$.checking})},[b,c]);let w=s?uo:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[C,A]=N(0),[v,E]=N(null),[K,S]=N(!1),R=ae(da)[r]??null,M=G(R?.seq??
0),[U,T]=N(null);_(()=>{let $=R?.seq??0;$!==M.current&&(M.current=$,E(null),A(V=>V+1))},[R?.seq]);let P=R?.note&&U!==R.seq?R.note:null,{player:B,opened:I}=Is({scope:"side",id:r,reload:C,game:x.data?.game,
queryFn:o(async()=>(await Ut(dn,{id:r},3e4)).data,"queryFn"),enabled:g}),L=G(null),z=G(null),H=x.isError?null:_s(x.data?.game,B.data),Q=!!(g&&H&&v!==H),Y=g&&B.data?.url?`${I}:${B.data.url}`:null,Z=Rn(
{ctx:e,frameKey:Y,frameRef:L,onAnnotate:o($=>Vl(e,w,$),"onAnnotate"),scopeRef:p,visible:g&&h}),F=!!x.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulator",ref:p,
children:[a(Rc,{},"style"),...g?[a(bc,{capturesOpen:K,ctx:e,focused:Z.focused,game:w,hardwareOn:F,onAsk:o(()=>Jl(e,w,Z.snap),"onAsk"),onFull:o(()=>{z.current?.requestFullscreen?.()?.catch?.(()=>{})},"\
onFull"),onToggleCaptures:o(()=>S($=>!$),"onToggleCaptures"),player:B},"bar"),P?m("div",{className:"cs-side-note",role:"note",children:[a(D,{name:"comment",size:14}),a("span",{className:"cs-side-note-\
text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>T(R.seq),"onClick"),title:"Dismiss",type:"button",children:a(D,{name:"close",size:12})})]},"note"):null,
a(Gn,{game:w,onRefresh:o(()=>A($=>$+1),"onRefresh"),player:B,refreshing:B.isFetching},"notice"),a(Ln,{ctx:e,frameKey:Y,frameRef:L,game:w,player:B,ready:Z.frame.ready,stageRef:z,visible:!0,over:a(xc,{game:w,
onLater:o(()=>E(H),"onLater"),onReload:o(()=>A($=>$+1),"onReload"),rebuilt:Q},"over")},"player")]:[a(Xr,{onBring:o(()=>Ct(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(WK,"SideEmulator");function ev({ctx:e,game:t,canMovePlayer:n}){let r=typeof O.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(j,{onClick:o(()=>{n()&&_c(e,t)&&document.documentElement.dataset.shell==="portal"&&rs("page",()=>O.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(ev,"SideEmulatorRow");function qK(e){let t=e?.name==="tool_call"?hn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==wi||e.error)return null;let n=Pn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(qK,"presentedGame");function tv(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
Pc.has(p))return!1;Pc.add(p);let u=da.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let f={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return da.set(
{...u,[t]:f}),Yn("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),vr.set(vr.get()+1),i||tp()===t?!1:_c(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(tv,"presentGame");
var $K=Cn();function nv(e){let t=$K(e,()=>{Pc.clear();for(let l of[...Hs.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?hn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(bh.has(p))vr.set(vr.get()+1);else if(p===wi){let u=qK(c);u&&tv(e,u,{fromBuild:u.buildConversation===!0||Ai(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;vr.set(vr.get()+1);let p,u=s;try{p=(await Ut(Ba,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let h=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),f=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of f)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||Ai(b.sessionId)||Ai(b.conversationId);tv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(nv,"watchBuilds");function rv({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=We(Zr);return[a(bc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Gn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(rv,"Emulator");function ov({shell:e}){let{player:t}=e;return a(xc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(ov,"EmulatorOverPlayer");var sv=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${J};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${J};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
on:relative}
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
margin:0 auto;max-width:560px;padding:24px}`;function HK({shell:e,canMovePlayer:t}){return a(ev,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(HK,"BelowPlayer");function YK({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(YK,"EmulatorBadge");var iv={id:"emulator",label:"Emulator",Page:rv,Badge:YK,pad:"flush",BelowPlayer:HK,OverPlayer:ov,css:[sv],register:nv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var ua={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},lo=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function $o(e){if(!lo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o($o,"d\
uration");var ma=o(e=>lo(e)?`$${e.toFixed(2)}`:"—","usd"),kt=o(e=>lo(e)?e.toLocaleString("en-US"):"—","count");function Ic(e){return lo(e)?e<1e4?kt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(Ic,"compact");function Ft(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Ft,"batchTitle");var Ou={gbdk:"GBDK",gbstudio:"GB Studio"},Wn=o(e=>lo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Wt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:$o},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:ma},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:kt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:kt},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:kt}],pa=o((e,t)=>lo(e.of(t))?e.of(t):null,"reported"),Du=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Dc=o(e=>Du(e)===0,"isRanked");
function Gu(e,t){let n=t.filter(r=>Dc(r)&&pa(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Gu,"best");function av(e,t,n){let r=Math.max(0,...n.map(i=>pa(e,i)??0)),s=pa(e,t);
return s===null||r===0?0:s/r}o(av,"share");function lv(e,t,n){let r=o(s=>pa(t,s),"value");return[...e].sort((s,i)=>Du(s)-Du(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(lv,"boardOrder");
var cv=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:lo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function dv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>pa(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Wt[0]),usd:n(Wt[1])}}o(dv,"totals");var QK=[{label:"\
Fastest",metric:Wt[0]},{label:"Cheapest to finish",metric:Wt[1]},{label:"Fewest mistakes",metric:Wt[3]}],pv=o(e=>QK.map(({label:t,metric:n})=>({label:t,run:Gu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function uv(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(lo(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(uv,"toolRows");function Lu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?ua.stopped:
`${t} of ${e.runs.length} finished`}}o(Lu,"batchState");function Oc({batch:e}){let{state:t,told:n}=Lu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Oc,"BatchState");function Fu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=ye({enabled:s,queryKey:[q,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Rm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(Fu,"useCover");function Gc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>ut(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Gc,"run\
Labels");function Ys({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=Fu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(Jt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?ua[r.state]:"No game"})}o(Ys,"RunCart");function Qs({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(nn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(Qs,"RunName");var Lc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:ua[e.state]??e.state}),"RunState");function Fc({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=Fu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=ut(r.model);return a(
Jt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(Fc,"StripCart");function mv({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=bs(),d=Ft(n),p=Wn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a(Fc,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Oc,{batch:n})]})}o(mv,"BatchRow");function qt({call:e,store:t,reread:n}){let[r,s]=N(!1),[i,l]=N(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(qt,"useStoreChange");function zc({target:e,store:t,reread:n,onDeleted:r}){let s=qt({call:e.call,store:t,reread:n}),[i,l]=N(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Nm,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(lt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(ct,{children:[a(st,{children:a(it,{children:`Delete ${i.title}?`})}),a(zt,{children:[a(j,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(zc,"useDeleteBatches");var VK=8;function fv({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=N(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),h=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),f=zc({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(k=>!x.includes(k))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;f.ask(u,x?Ft(x):`${u.length} batches`)},"askDelete"),b=d?[a(j,{disabled:f.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(j,{disabled:u.
length<2||u.length>VK,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(j,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(j,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(j,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?a("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(mv,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>h(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),f.dialog]})}o(
fv,"AllBatches");var JK=5,hv=212,XK=40,ZK=6,eN=o(e=>Math.max(0,Math.min(ZK,Math.floor((e+XK)/hv)-1)),"stacksThatFit");function tN({target:e,store:t,batch:n,onOpen:r}){let[s,i]=bs(),l=Ft(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,JK).map(c=>a(Fc,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Wn(n)}, ${Lu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Oc,{batch:n})]})]})}o(tN,"BatchStack");function gv({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=G(null),[l,c]=N(5*hv);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Kt(p,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,eN(l)).map(d=>a(tN,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(gv,"BatchShelf");var zu="benchmark",nN=2e4,rN=3e3,bv=o(e=>Ct(zu,e),"takePlayer"),fa=o(({onClick:e})=>m(j,{onClick:e,size:"sm",variant:"default",children:[a(D,{name:"play",size:14}),"Play"]}),"PlayButton");function xv({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=ae(Pt)===zu,[d,p]=N(0),[u,h]=N(null),f=G(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};_(()=>()=>tn(zu),[]);
let b=G(c);_(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=N({attempt:-1}),k=x.attempt===d?x:{isFetching:!0};_(()=>{let S=c;return S&&t.call(Im,{store:n,batch:r.id,run:s.folder}).then(R=>({data:R?.
ok?R:{error:R?.error||"This game could not be played."}}),R=>({isError:!0,error:R})).then(R=>S&&y({attempt:d,...R})),()=>{S=!1}},[d,c]);let w=c&&k.data?.url?`${d}:${k.data.url}`:null,A=Rn({ctx:e,frameKey:w,
frameRef:f,visible:c}).frame.ready,v=o(()=>p(S=>S+1),"again"),E=G({heard:!1,wait:null});_(()=>{let S=E.current={heard:!1,wait:null},R=o(M=>{f.current&&M.source===f.current.contentWindow&&M.data?.cs===
Tt.LISTENING&&(S.heard=!0)},"listen");return window.addEventListener("message",R),()=>{window.removeEventListener("message",R),clearTimeout(S.wait)}},[w]);let K=o(()=>{let S=E.current,R=o(()=>{S.heard||
h(w),S.heard=!1},"judge");clearTimeout(S.wait),S.heard?R():S.wait=setTimeout(R,rN)},"onLoad");return _(()=>{if(!w||A)return;let S=setTimeout(()=>h(w),nN);return()=>clearTimeout(S)},[w,A]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Gn,{game:g,onRefresh:v,
player:k,refreshing:k.isFetching}),w&&u===w?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(fa,{onClick:v})]})}):a(Ln,{ctx:e,frameKey:w,frameRef:f,game:g,onLoad:K,player:k,ready:A,visible:!0})]})}o(xv,"PlayView");var oN=[1,2,3,4,5];function jc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=qt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(Gm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:oN.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(jc,"Stars");var yv=o(e=>e.stopPropagation(),"keep"),sN={key:"time",down:!1};function iN({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(av(e,t,n)*100)}%`}})})]})}o(iN,"Measure");function aN({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Wt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(D,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(aN,"Head");function lN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:yv,role:"cell",children:!i&&r.result?a(jc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:yv,role:"cell",children:r.game?.playable?a(fa,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(lN,"After");function wv({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=sN,onSort:p,onRun:u,onPlay:h,refresh:f,reread:g}){let b=Wt.
find(w=>w.key===d.key),x=c?r:lv(r,b,d.down),y=new Map(Wt.map(w=>[w.key,c?null:Gu(w,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(aN,{onSort:o(w=>p({key:w,down:d.key===w&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((w,C)=>m("div",{className:"cs-bm-row","data-state":w.state,onClick:o(()=>u(w.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Dc(w)?C+1:""}),a("span",{role:"cell",children:a(Ys,{batch:n.id,label:s.get(w.folder),run:w,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(Qs,{catalog:i,label:s.
get(w.folder),marks:l,run:w}),a(Lc,{run:w})]}),...Wt.map(A=>a(iN,{metric:A,off:!c&&!Dc(w),run:w,runs:r,top:y.get(A.key)===w},A.key)),a(lN,{batch:n,label:s.get(w.folder),onPlay:h,refresh:f,reread:g,run:w,
running:c,store:t,target:e})]},w.folder))]})}o(wv,"Board");var vv="Other",kv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],cN=o(e=>kv.find(([,t])=>t.test(e))?.[0]??vv,"kindOf"),dN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Av(e){let t=uv(e);return[...kv.map(([n])=>n),vv].map(n=>({name:n,tools:t.
filter(r=>cN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>dN(n.tools.map(i=>i.counts[s])))}))}o(Av,"toolKinds");var pN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function uN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(D,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:pN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(uN,"kindRows");function Sv({runs:e,labels:t,open:n=[],onOpen:r}){let s=Av(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>uN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Sv,"ToolTable");function mN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=pv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(Ys,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(mN,"Verdicts");
function fN({batch:e,runs:t}){let n=dv(t),r=e.effort?qr.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",$o(n.seconds)],["Cost",
ma(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(fN,"Asked");function Ev({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:h,onPlay:f,onRun:g,refresh:b,reread:x,again:y}){let k=qt(
{call:t.call,store:n,reread:x}),w=zc({target:t,store:n,reread:x,onDeleted:h}),C=k.busy||w.busy,A=k.problem||w.problem,v=r.state==="running",E=gn(v),{runs:K}=r,S=K.filter(P=>!["waiting","running"].includes(
P.state)).length,R=v?K.map(P=>cv(P,E)):K,M=o(async()=>{await k.ask(Fm,{batch:r.id}),b()},"stop"),U=o(async()=>{let P=await k.ask(Mm,{batch:r.id});P&&await Zt(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=o(async()=>{let P=await k.ask(Na,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:K.
map(({provider:B,model:I})=>({provider:B,model:I})),effort:r.effort,turns:r.turns});P?y.started(P.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(j,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Ft(
r)}),a("span",{className:"cs-bm-note",children:Wn(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:v?`Running · ${Math.min(S+1,K.length)}\
 of ${K.length}`:r.state}),v?a(j,{disabled:C,onClick:M,size:"sm",variant:"outline",children:"Stop"}):null,v?null:a(j,{disabled:C,onClick:U,size:"sm",variant:"outline",children:"Export"}),v?null:a(j,{disabled:C,
onClick:o(()=>w.ask([r.id],Ft(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),v?null:a(j,{disabled:C||y.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(fN,{batch:r,
runs:R})]}),A?a("p",{className:"cs-bm-note",role:"alert",children:A}):null,v?null:a(mN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(wv,{batch:r,catalog:i,labels:s,marks:l,onPlay:f,onRun:g,onSort:o(P=>p(
{sort:P}),"onSort"),refresh:b,reread:x,running:v,runs:R,sort:c.sort,store:n,target:t}),v?null:a(Sv,{labels:s,onOpen:o(P=>p({open:P}),"onOpen"),open:c.open,runs:K}),w.dialog]})}o(Ev,"BatchView");var hN="custom";function Uc(e){let t=ye({...Fa(ze(),[q,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ce(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==hN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Uc,"useCatalog");var Kv=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Nv=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function gN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(Wt.map(c=>[c.key,
Kv(l.map(c.of).filter(Nv))])),rating:Kv(i.map(c=>c.rating).filter(Nv))}})}o(gN,"modelRows");var bN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Bv({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=ye({queryKey:[q,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Bm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ce(()=>l.data?.ok?l.data.batches.map(f=>({...f,kind:f.kind??"gbstudio"})):null,[l.data]),d=ce(()=>gN(c??[]),[c]),p=ce(()=>Gc([...new Map(d.map(f=>[f.run.folder,f.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,h=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
h,a("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[a("b",{children:Ft(f)}),a("span",{className:"cs-bm-note",children:Wn(f)}),a("span",{className:"cs-bm-note",children:Ou[f.kind]})]},
f.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...Wt.map(f=>a("th",{scope:"col",children:f.label},f.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(f=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Qs,{catalog:r,label:p.get(f.run.folder),marks:s,run:f.run},"name"),a("span",{className:"cs-bm-note",children:Ou[f.kind]},"kind")]})}),a("td",{children:`${kt(f.finished)} of ${kt(
f.runs)}`}),...Wt.map(g=>a("td",{className:bN(d.filter(b=>b.kind===f.kind),g.key)===f?"best":"",children:f.values[g.key]===null?"—":g.show(f.values[g.key])},g.key)),a("td",{children:f.rating===null?
"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Xe,{quiet:!0,children:"Reading the batches…"},"wait")]}o(Bv,"CompareVie\
w");var Rv=o((e,t)=>e.map((n,r)=>a(rn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function Mv({items:e,running:t}){let n=ur(e);return n.flatMap((r,s)=>{let i=Ui(r,null),l=t&&
s===n.length-1;return[...Rv(i.intro,`i${r.key}`),i.entries.length||l?a(Qi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Rv(i.outro,`o${r.key}`)]})}o(Mv,"SimpleChat");var xN=6,yN=600,wN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,ju=o(e=>e<10?`${e.toFixed(1)} s`:$o(e),"stepSeconds");function vN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(vN,"sentCode");function kN(e){let t=Pn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(kN,"returnedCode");function AN(e){let t=e.split(wN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(AN,"colored");function Pv({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=N(!1),c=e.split(`
`,xN).join(`
`).slice(0,yN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?AN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Pv,"Clamped");var Tv=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),_v=Sr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=N(null),h=p??{args:t,returned:n},f=vN(e,h.args),g=ce(()=>typeof h.returned=="string"&&h.returned?kN(h.returned):null,
[h.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(gs,{since:c})]}):typeof d=="number"?a("span",{children:`took ${ju(d)}`}):null,g?a("span",{children:`returned ${Ic(r??n.length)} characters`}):null]}),a(Tv,
{label:"Sent",children:f?a(Pv,{code:f,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Tv,{label:"Returned",children:a(Pv,{bad:l==="failed",code:g,more:b})}):null]})});var SN=[];function EN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Oo,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(_o,{assets:SN,named:!0,tool:e}),a(_v,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(EN,"stepView");function CN(e){return a(Oo,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${ju(e.took)}`}):null]})},`call${e.number}`)}o(CN,"callView");function KN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>EN(s,n,r)):e.kind==="call"?CN(e):e.kind==="thought"||e.
kind==="assistant"?a(Oo,{at:e.at,since:n,children:a(rc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(KN,"itemView");function Iv({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>KN(s,i,n,r))})})}o(Iv,"TechnicalChat");var NN=2e3,BN=200,RN=32e3,MN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function PN(e){let{message:t,notLoaded:n}=be(e);return n||e?.code===4007||MN.test(t.trim())}o(PN,"ref\
used");function TN(e,t,n){let[r,s]=N([]),[i,l]=N(!1),c=G(e.call),d=G({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,h=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:BN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),f=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(PN(x)){l(!0);return}f+=1}!u&&(n||!b)&&(h=setTimeout(g,Math.min(NN*2**f,RN)))},"pull");return g(),()=>{u=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:i}}o(TN,"useChatRows");var Dv=[["s\
imple","Simple"],["technical","Technical"]],_N=Dv.map(([e])=>e);function Ov({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=TN(e,t,n),d=ce(()=>sr(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,h]=N("simple"),f=G(null),g=G(!0);return me(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Dv.map(([b,x],y)=>a("button",{...Li(_N,u,y,h,!1),"aria-checked":b===u,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(Mv,{items:d,running:n}):a(Iv,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Ov,"LiveChat");async function IN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(cd,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(IN,"readStored");function Gv({target:e,store:t,batch:n,run:r}){
let s=G(e.call);s.current=e.call;let i=ce(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ye({enabled:!!(r.result&&r.watch),queryKey:[q,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>IN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ce(()=>c?sr(c.messages,!1,null,!0,!0):null,[c]),p=Re(async u=>{let h=await s.current(cd,{...i,call:u.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:hn(u.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:f.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Gv,"useStoredChat");function DN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(DN,"clockAt");var ON=o(e=>Dt({name:e})[1],"words");function Lv({target:e,store:t,batch:n,run:r}){let s=ye({enabled:!!r.result,queryKey:[q,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Um,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(Lv,"useTimeline");function Fv({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:DN(t.at)}),a("span",{children:ON(t.tool)}),t.calls>1?a("small",{children:`×${kt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${kt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${kt(e.more)} more`}):null]}):null}o(Fv,"Timeline");var GN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],zv=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),kt(n)]),"byUse"),Ho=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Uu({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(Uu,"List");function LN({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(Ho,{label:"Time",value:$o(t)}),a(Ho,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:ma(e.cost?.usd)}),a(Ho,{label:"Model calls",value:kt(e.calls)}),a(Ho,{label:"Tool calls",value:kt(e.tool_calls)}),a(Ho,{bad:e.tool_errors>0,label:"Mistakes",value:kt(e.tool_errors)}),a(Ho,
{label:"Builds",value:kt(e.builds)}),e.kind?a(Ho,{label:"Made with",value:up[e.kind]}):null]})}o(LN,"Facts");function jv({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let h=ze(),f=qt({call:e.call,store:t,reread:u}),g=Lv({target:e,store:t,batch:n.id,run:r}),b=Gv({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",k=x??r.live,w=gn(y),C=o(
async()=>{await f.ask(Pm,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[q,"games"]}),p())},"keep"),A=x?x.seconds:typeof r.started=="number"?Math.max(0,w/1e3-r.started):null,v=zv(k?.tools),
E=zv(g?.errors),K=a(Fv,{data:g}),S=[r.game?.playable?a(fa,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:f.busy||r.kept,onClick:C,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:o(()=>Tn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Ft(n)} · ${Wn(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Ys,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(Qs,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
Lc,{run:r}),x?a(jc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),S.length?a("div",{className:"cs-bm-bar",children:S}):null,f.problem?a("p",{className:"cs-bm-note",role:"alert",
children:f.problem}):null]}),k?a(LN,{numbers:k,seconds:A}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(Ov,{
fallback:K,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):K,m("aside",{className:"cs-bm-side",children:[k?a(Uu,{label:"Tokens",rows:GN.map(([R,M])=>[R,Ic(k.tokens?.[M])])}):
null,v.length?a(Uu,{label:"Tools",rows:v}):null,E.length?a(Uu,{label:"Mistakes",rows:E}):null]})]})]})}o(jv,"RunView");var FN=600,zN=new Set(["STORE_CHANGED","FLAG_OFF"]),ha={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},Uv=o(e=>Object.keys(ha).find(t=>ha[t].fields.includes(e)),"groupOf"),jN={prompt:null,text:"",models:[],
effort:"high"},Wu=new Map;function UN(e,t){let n=new Set,r=new Set,s={...jN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,h=!1,f=0,g=0,b=0,x=0,y=null,k=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(v=>v())},"show"),w=o(v=>{let E=JSON.stringify(s.models);for(let[K,{fields:S}]of Object.entries(ha))r.has(K)||(s={...s,...Object.fromEntries(S.filter(R=>R in v).
map(R=>[R,v[R]]))});g+=JSON.stringify(s.models)===E?0:1},"refresh");async function C(){if(u){h=!0;return}if(p||!c||!r.size)return;let v=[...r],E=Object.fromEntries(v.flatMap(R=>ha[R].fields.map(M=>[M,
s[M]]))),K=[];r.clear(),u=!0,h=!1;try{let R=await c(jm,{store:e,...E});if(R?.ok){i=null,K=v.filter(U=>!ha[U].kept(R.setup,E));let M=g;w(Object.fromEntries(Object.entries(R.setup).filter(([U])=>!v.includes(
Uv(U))))),b=g===M?b:Date.now()}else K=v,zN.has(R?.code)?(p=!0,d()):i=R?.error||"The benchmark could not be saved.";k()}catch{K=v}finally{u=!1,x=Date.now()}let S=r.size>0||h;K.forEach(R=>r.add(R)),S&&C()}
o(C,"send");let A=o(()=>{clearTimeout(y),y=setTimeout(()=>{C()},FN)},"later");return{get:o(()=>l,"get"),listen:o(v=>(n.add(v),()=>n.delete(v)),"listen"),change:o(v=>{f+="prompt"in v?1:0,Object.keys(v).
forEach(E=>r.add(Uv(E))),s={...s,...v},k(),A()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(y),C()},"flush"),reach:o((v,E)=>{c=v,d=E},"reach"),answered:o((v,E)=>{p=!1,!u&&E>x&&(w(v),
k()),r.size&&A()},"answered")}}o(UN,"makeDraft");function Wv(e,t){let n=JSON.stringify([e,t.store]);return Wu.has(n)||Wu.set(n,UN(t.store,t.setup)),Wu.get(n)}o(Wv,"draftFor");function ga({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
D,{name:"check",size:13}):null},"tick"),r]})}o(ga,"MenuChoice");var qu="[role^=menuitem]";function Wc(){let[e,t]=N(!1),n=G(null),r=G(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return _(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(qu))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Wc,"usePop");var qc=o(e=>e.target.matches(qu)?_l(e,e.currentTarget,qu):null,"menuKeys");function qv({effort:e,onChange:t}){let n=Wc(),r=qr.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(D,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:qc,role:"menu",children:qr.map(([i,l])=>a(ga,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(qv,"EffortMenu");function $v({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Ml(e),d=G(null),{providers:p}=t,u=ce(()=>Yr(p),[p]),h=ce(()=>new Set(n.map(g=>Qr(g.provider,g.model))),[n]),f=Pl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Tl,{browse:f,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Gi(()=>{}):null,onStar:c,picked:o(g=>h.has(Qr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o($v,"ModelPanel");var WN=80;function $c({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:h}){let f=Wc(),[g,b]=N(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,k=i||c;_(()=>{f.open||(b(null),h())},[f.open]);let w=o(async K=>{let S=f.opening(),R=await K;S()?R&&f.close():h()},"answered"),C=o((K,S)=>{w(p(K,S))},"save"),A=o(K=>{f.close(),d(K)},"\
choose"),v=o((K,S,R)=>m("button",{disabled:S,onClick:R,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),K]},K),"action"),E=g===null?[n?v("Save changes",k||!r||!s,()=>C(
n.name,n.id)):null,v("Save as new",k||!r,()=>b("")),n?v("Delete",k,()=>{w(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:WN,onChange:o(
K=>b(K.target.value),"onChange"),onKeyDown:o(K=>{K.key==="Enter"&&g.trim()&&!k&&C(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(j,{disabled:k||!g.trim(),onClick:o(()=>C(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(D,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:qc,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(K=>a(ga,{disabled:k,on:K.id===n?.id,onClick:o(()=>A(K.id),"onClick"),children:K.name},K.id)),a(ga,{disabled:k,on:!n,onClick:o(()=>A(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o($c,"SavedMenu");var Hv=24,qN=6,Qv=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(D,{name:"warning",size:12})}),"NotAvailable"),Yv=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function $N({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=ut(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Qv,{}):a(nn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(D,{name:"close",size:11})})]})}o($N,"ModelChip");function Vv({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,h=qt({call:l,store:n.store,reread:c}),[f,g]=N(!1),b=G(null),[x,y]=N(null),k=n.lineups!==null&&n.asked>=s.alone,w=k?p.find(M=>x?M.id===x.id:Yv(M.models,
u))??null:null;_(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let C=ce(()=>Yr(i.providers),[i.providers]),A=o(M=>{let U=u.filter(T=>T.provider!==M.provider||T.model!==M.model);(U.length<u.length||u.length<
Hv)&&(y({id:w?.id??null}),r.change({models:U.length<u.length?U:[...u,M]}))},"toggle"),v=o(async(M,U)=>{let T=await h.ask(_m,{id:U,name:M,models:u});return T&&(d({lineups:T.lineups}),y({id:T.lineup})),
!!T},"save"),E=o(async()=>{let M=await h.ask(Tm,{id:w.id});return M&&(d({lineups:M.lineups}),y({id:null})),!!M},"remove"),K=o(M=>{let U=p.find(T=>T.id===M);y({id:U?.id??null}),U&&r.change({models:U.models})},
"choose"),S=o(M=>C.get(M.provider)??M.provider.slice(0,1).toUpperCase(),"mark"),R=o(M=>`${M.provider}:${M.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,qN).map(M=>a("i",{children:a(nn,{className:"cs-bm-chip-mark",letters:S(M),slug:M.
provider})},R(M)))},"marks"):null,u.every(i.available)?null:a(Qv,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(D,{name:"chevron-down",
size:12},"more")]},"pill"),a(lt,{open:f,onOpenChange:g,children:f?m(ct,{className:"cs-bm-sheet",onCloseAutoFocus:o(M=>{M.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(st,{children:a(it,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a($c,{busy:h.busy,changed:w?!Yv(w.models,u):!0,chosen:w,items:p,off:!k,onChoose:K,onClosed:h.forget,onDelete:E,onSave:v,
problem:h.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(M=>a($N,{mark:S(M),missing:!i.available(M),onRemove:o(()=>A(M),"onRemove"),pair:M,provider:i.providers.find(U=>U.slug===M.provider)},R(M)))}),a(
$v,{catalog:i,ctx:e,full:u.length>=Hv,models:u,onToggle:A,settingsHere:t.here})]}):null},"sheet")]}o(Vv,"ModelsBox");var HN=8e3;function Jv({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=qt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,p=o(async(f,g)=>{let b=t.choices(),x=await c.
ask(Om,{id:g,name:f,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:f}=d,g=await c.ask(Dm,{id:f});return g&&(i({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),h=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a($c,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:HN,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(Jv,"PromptBox");function Xv({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Na,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(D,{name:"play",size:13}),"Run"]})}o(Xv,"RunBox");function Zv({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=Wv(t.key,n),c=ae(l),d=Uc(t),p=qt({call:t.call,reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(Jv,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
Vv,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(qv,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(Xv,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(Zv,"Setup");function e1(){let e=Ie(),t=dt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new Kn;if(Ie()!==e)throw new Error(
"The connection changed.");return n?O.requestProfile(n,s,i):O.request(s,i)},"call")}}o(e1,"benchmarkTarget");var t1=2e3,Hc="plugin.hermretro.benchmark";function n1({target:e,store:t,open:n}){let r=ye({queryKey:[q,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(zm,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?t1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=ye({enabled:!!n,queryKey:[q,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(Lm,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?t1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");_(()=>typeof O.
onEvent=="function"?O.onEvent(Hc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(n1,"useWatch");var YN=o(()=>Hn().replaceAll("-","").slice(0,16),"requestId");function QN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=N(void 0),[d,p]=N(null),[u,h]=N(null),[f,g]=N(!1),[b,x]=N({}),y=G(
null),[k]=N(()=>Date.now()),w=Uc(t),C=ce(()=>Yr(w.providers),[w.providers]),{history:A,batch:v,refresh:E}=n1({target:t,store:n.store,open:l?.batch??null}),K=A.data?.ok?A.data.batches:null,S=K?.find(F=>F.
state==="running")??null,R=!!K&&A.dataUpdatedAt>=k;_(()=>{l===void 0&&R&&c(S?{batch:S.id}:null)},[l,R,S]);let M=l&&v.data?.ok&&v.data.batch.id===l.batch?v.data.batch:null,U=M&&l.run?M.runs.find(F=>F.folder===
l.run):null,T={catalog:w,marks:C,store:n.store,target:t},P=o(F=>(y.current?.asked!==F&&(y.current={asked:F,request:YN()}),y.current.request),"requestFor"),B=o(F=>{y.current=null,E(),c({batch:F.id})},"\
started"),I=o(F=>{c(null),h(F)},"compare"),L=o(F=>{c($=>$&&F.includes($.batch)?null:$),p($=>$&&F.includes($.batch)?null:$),h($=>$?.some(V=>F.includes(V))?null:$)},"close"),z=o(F=>{E(),L(F)},"left");_(
()=>typeof O.onEvent=="function"?O.onEvent(Hc,F=>F?.payload?.deleted&&L(F.payload.batches??[F.payload.batch])):void 0,[]),_(()=>{K&&!K.length&&g(!1)},[K]);let H=ce(()=>Gc(M?.runs??[],w),[M,w]),Q=f?"Al\
l batches":"Benchmark",Y=d&&M?.id===d.batch?M.runs.find(F=>F.folder===d.run):null,Z=o(F=>{bv(()=>p(null)),p({batch:M.id,run:F})},"onPlay");if(Y)return a(xv,{...T,back:U?H.get(U.folder):Ft(M),batch:M,ctx:e.
ctx,onBack:o(()=>p(null),"onBack"),run:Y},`play ${Y.folder}`);if(U)return a(jv,{...T,batch:M,label:H.get(U.folder),onBack:o(()=>c({batch:M.id}),"onBack"),onPlay:Z,refresh:E,reread:r,run:U},"run");if(M)
return a(Ev,{...T,again:{off:!!S,requestFor:P,started:B},arranged:b.batch===M.id?b:{},back:Q,batch:M,ctx:e.ctx,labels:H,onArrange:o(F=>x($=>({...$.batch===M.id?$:{},...F,batch:M.id})),"onArrange"),onBack:o(
()=>c(null),"onBack"),onDeleted:z,onPlay:Z,onRun:o(F=>c({batch:M.id,run:F}),"onRun"),refresh:E,reread:r},"batch");if(u&&!l)return a(Bv,{...T,ids:u,onBack:o(()=>h(null),"onBack")},"compare");if(l){let F=v.
data?.error||v.error?.message;return F?[a("div",{className:"cs-bm-top",children:a(j,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${Q}`})},"top"),a("p",{className:"cs-bm-no\
te",role:"alert",children:F},"note")]:[i,a(Xe,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&K?.length?a(fv,{batches:K,onBack:o(()=>g(!1),"onBack"),onCompare:I,onDeleted:z,onOpen:o(F=>c(
{batch:F}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(Cr,{id:"platformer"},"level"),i,a(Zv,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:R,
running:!!S,requestFor:P,started:B,refresh:E}},"setup"),K?.length?a(gv,{batches:K,onAll:o(()=>g(!0),"onAll"),onOpen:o(F=>c({batch:F}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(QN,"Views");var $u=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function r1({shell:e}){let t=ze(),n=e1(),r=[q,"benchmark",n.key],s=ye({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Km),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(_(()=>typeof O.onEvent=="function"?O.onEvent(Hc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return $u(a(QN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?$u([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):$u([i,a(Xe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(r1,"Benchmark");var o1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${J};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
dius:7px;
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${J};letter\
-spacing:.06em;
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${J}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${J};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${J};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${J}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var s1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${J};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${J};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
to}
.cs-bm-row{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);cursor:pointer;display:grid;gap:0 18px;grid-template-columns:18px 46px minmax(190px,1.7fr) repeat(5,minmax(70px,1fr)) 96px \
70px;
min-width:980px;padding:9px 16px}.cs-bm-row:hover{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-bm-row[data-state=not_run]{opacity:.45}.cs-bm-row.head{border-top:0;color:var(\
--ui-text-tertiary);
cursor:default;font-size:11.5px}.cs-bm-row.head:hover{background:none}.cs-bm-row.head button{align-items:center;appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:inline-fle\
x;
font:inherit;gap:4px;justify-self:start;padding:0}.cs-bm-row.head button:hover,.cs-bm-row.head button.on{color:var(--ui-text-primary)}.cs-bm-row.head button.on{font-weight:600}.cs-bm-row.head button:f\
ocus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${Ue};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
grid-template-columns:auto minmax(0,1fr);min-width:0;row-gap:3px}.cs-bm-who .cs-bm-model{grid-column:1 / -1;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-state{a\
lign-items:center;
display:inline-flex;font:600 11.5px/1.2 var(--dt-font-sans, inherit);gap:6px;grid-column:1;grid-row:2;letter-spacing:0;text-transform:none}.cs-bm-who .cs-bm-state::before{background:currentColor;borde\
r-radius:50%;
content:"";height:6px;width:6px}.cs-bm-who .cs-bm-by{display:block;grid-column:2;grid-row:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-chip-mark{margin-right:6px;verti\
cal-align:-2px}
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${J}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
mary)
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${J};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${J};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var i1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${J};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${J};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${J};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${J};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${J};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var VN="96px",JN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",XN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",a1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${JN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${XN}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${VN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${J};justify-con\
tent:center;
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var l1={id:"benchmark",label:"Benchmark",Page:r1,pad:"flush",css:[o1,a1,s1,i1],flag:"benchmark"};var Hu=[nw,sb,iv,l1];var c1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),d1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var ZN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),eB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),p1=/^[a-z][a-z0-9-]*$/,tB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Vs=o(e=>typeof e=="function","isFunction");function nB(e,t=c1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!p1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!Vs(l.Page)&&p.length>
0&&p.every(f=>f?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...u1(l,d,
ZN,n,t,u).map(f=>({...f,owner:l.id}))),!Vs(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of p){let g=`${d} (tab ${f?.id})`;(!p1.test(f?.id??"")||h.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Vs(f?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(f?.id),i.push(...u1(f??{},g,eB,n,t,u||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!tB.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Vs(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every(Vs))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(nB,"pageProblems");function u1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Vs(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(u1,"describe");function rB(e,{events:t,slots:n}){let r=nB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(rB,"wirePages");var Yu=rB(Hu,{events:oi,slots:Id});Jw(Hu);var m1=Yu.pages,Qu=o(e=>m1.find(t=>t.id===e)??null,"pageById");function f1(e,t=m1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(f1,"visiblePages");var oB=Cn();function h1(e){let t=oB(e);for(let n of Yu.
registers)n(e);for(let{name:n,fn:r}of Yu.listeners)t.add(oi.on(n,s=>{t.active()&&r(s,e)}))}o(h1,"startPages");var Yc=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Yo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],sB=["games","benchmark"],Qc=Object.fromEntries(Yo.map(e=>[e.id,sB.includes(e.id)?"keep":"delete"])),Zu=o(
e=>Yo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function xa(e){return e?.route?.connectionId||O.activeConnectionId?.()||"local"}o(xa,"connectionOf");function em(){try{return O.
state.profile?.get?.()??null}catch{return null}}o(em,"appProfile");var ba="resetDone",Ju=["history","logs","games","benchmark","chats","settings","toolchain"],iB=6e5,Xu=o(e=>Yo.find(t=>t.id===e)?.label??
e,"label");function g1(e,t={},n=Yo){let r={...e},s={};for(let{id:c}of Yo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(g1,"settleChoices");function tm(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Ju.filter(t).map(n=>({id:n,label:Xu(n)})),...t("profile")?[{id:"profile",label:Xu("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(tm,"resetSteps");
async function aB(e,t){if(typeof O.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await O.deleteProfile(e.route??Be),uf(
t,e.route)}o(aB,"deleteStudioProfile");async function Vu(e,t,n={}){let r=await on(e,af,{part:t,...n},iB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Xu(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(Vu,"backendPart");function b1(e){let t=Je(e,ba);return t&&typeof t=="object"?t:null}o(b1,"pendingReset");function nm(e){Me(
e,ba,null)}o(nm,"forgetReset");function lB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===xa(t)}o(lB,"sameInstall");async function x1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Ie(),h=tm(t),f=new Set,g=o(()=>Zu(d).filter(y=>!f.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,k]of h.entries()){p(y);try{if(k.id!=="update"&&!f.has("profile")){let w=await kn(i);if(w.length)throw new Error(js(w,"reset hermretro"))}if(k.
id==="stop")await Vu(s,"stop",{parts:h.map(w=>w.id).filter(w=>Ju.includes(w))});else if(Ju.includes(k.id))b.deleted+=await Vu(s,k.id);else if(k.id==="profile")await aB(i,u),f.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Be&&(b.ambient="default"),l&&await Vu(l,"links");else if(l){let w=Je(e,vn);if(w&&!lB(w,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let C=o(A=>Me(e,vn,{at:Date.now(),error:A,connectionId:xa(l),profile:l.profile}),"mark");Me(e,ba,b),b.update=await dc({install:l,resume:!!w,studio:x?null:i,busy:o(
()=>kn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>C(null),"installed"),refused:o(()=>Me(e,vn,null),"refused"),remember:o(A=>{Me(e,vn,null),Me(e,oo,{...A,
from:c}),Me(e,ba,{...b,update:{kind:"updated",restart:A.restart}})},"remember")}),b.update.kind==="partial"&&C(b.update.error??null)}}catch(w){b.failed={step:k.label,error:String(w?.message??w)},b.deleted+=
w?.removed??0,w?.partly&&(f.add(k.id),b.kept=g());break}k.id!=="stop"&&k.id!=="update"&&(f.add(k.id),b.kept=g())}return b.update&&Me(e,ba,b),b}o(x1,"runReset");var rm=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],w1="reset",Vc=o(e=>e.typed.trim().toLowerCase()===w1,"typedReset");function cB(e,t){let n=t[e]??{},r=n.bytes>0?wt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(cB,"detail");function dB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[cB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(bm,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:rm,sizing:"equal",value:e.choices[n]})})]},n))})}o(dB,"Choose");function y1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:Yo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?wt(r[i].bytes):
"")})]},i))})]})}o(y1,"Column");function pB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(y1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(y1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:w1})]}),a(Ca,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(pB,"Confirm");function uB({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(D,{name:"check",size:13}):n===e.step?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(uB,"Steps");function mB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(mB,"versionLine");function fB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",wt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",mB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(fB,"Done");function hB(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(D,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(dB,{reset:e});case"confirm":return a(pB,{reset:e});case"running":return a(uB,{
reset:e});default:return a(fB,{reset:e})}}o(hB,"body");function gB(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Vc(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(gB,"footer");var bB={running:"Resetting hermretro",done:"hermretro is reset"};function Jc({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(lt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(ct,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(st,{children:a(
it,{children:n?"The reset stopped":bB[e.phase]??"Factory reset hermretro"})}),hB(e),a(zt,{className:"cs-rst-foot",children:gB(e)})]})})}o(Jc,"ResetDialog");var xB="No studio profile",yB="Not made by hermretro";async function om(e,t){let r=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).find(s=>et(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(om,"profileOn");async function v1(e,t,n=[]){let s=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(et),
i=[...new Set([Be,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await om(l,e);if(c)try{let d=await on(c,Rt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(v1,"\
statusOn");async function k1(e){let t;try{t=await on(e,pd,{},12e4)}catch(n){throw be(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(k1,"readPlan");async function wB(){let e=xa({route:null}),t=em(),n=await v1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Be?s:await om(Be,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await k1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let k=await v1(e,t,[Be]);if(!k)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=k,d=s,p=await k1(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,g=f?await om(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await on(g,pd,{},12e4).then(k=>!!k?.ok,()=>!1):!1,x=c?null:u?yB:xB,y=!!h?.linked||h?.profile===
Be;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof O.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(wB,"readContext");
function Xc(e){let t=ze(),[n,r]=N(()=>{let k=b1(e);return k?{phase:"done",summary:k}:{phase:"closed"}}),[s,i]=N(Qc),[l,c]=N(!1),[d,p]=N(""),u=n.context??null,h=Zu(u?.parts),f=g1(s,u?.locked,h);_(()=>{
if(n.phase!=="loading")return;let k=!0;return wB().then(w=>k&&r({phase:"choose",context:w}),w=>k&&r({phase:"failed",error:String(w?.message??w)})),()=>{k=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";_(()=>{if(!g||n.version)return;let k=n.summary?.install;k&&on(k,Rt,{sync:!1},6e4).then(w=>w?.plugin?.version&&r(C=>({...C,version:w.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let k=tm(f.choices);r(C=>({...C,phase:"running",steps:k,step:0})),un(!0);let w;try{w=await x1({ctx:e,choices:f.choices,...u,onStep:o(C=>r(A=>({...A,step:C})),"onStep")})}finally{un(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:go})}r(C=>({...C,phase:"done",summary:w}))},"run"),x=o(()=>{n.phase!=="running"&&(nm(e),i(Qc),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let k=n.summary?.
here??n.context?.here,w=n.summary?.ambient??n.context?.ambient;if(k&&xa({route:null})!==k||w&&em()!==w)throw new Error("Hermes is on another connection now.");await O.restartGateway()!==!1&&(nm(e),await cc())}catch(k){
O.notify({kind:"error",message:`The gateway did not restart: ${String(k?.message??k)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:p,
choose:o((k,w)=>{p(""),i(C=>({...C,[k]:w}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(Qc).map(k=>[k,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(k=>({...k,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(k=>({...k,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof O.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(Xc,"useReset");function A1({ctx:e}){let t=Xc(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Yc}),a(Su,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(um,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Jc,{reset:t})]})}o(A1,"SettingsPage");var S1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var E1={hermes:S1};var K1="background",Zc=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],C1=xe(null);function vB(e){let t=Je(e,K1);return Zc.some(n=>n.id===t)?t:Zc[0].id}o(vB,"storedLook");function ed(e){
let t=ae(C1)??vB(e),n=Re(r=>{e.storage.set(K1,r),C1.set(r)},[]);return[t,n]}o(ed,"useLook");var td=new Map(Nc.map(e=>[e.id,e]));function kB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(f=>f.nodeType===1&&(f.matches?.(l)||f.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(f=>{f.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}o(kB,"browserEnv");function N1({background:e,shown:t}){let n=G(null);return me(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:kB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(N1,"BackgroundSlot");var AB=1230;function B1({id:e}){let t=G(null),[n,r]=N(0);return me(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,
l=o(()=>r(s.clientWidth/AB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(N1,{background:td.get(e),shown:!0})})})}o(B1,"BackgroundPreview");function R1({ctx:e}){let[t]=ed(e),[n,r]=N(Bd),s=t==="blank"?null:n,[i,l]=N([]);me(
()=>{let d=o(()=>r(Bd()),"update");return d(),jf(d)},[]),s&&!td.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&td.has(s)&&!i.includes(s)?[...i,
s]:i;return me(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(N1,{background:td.get(d),shown:d===s},d))}o(R1,"BackgroundLayer");function M1({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(D,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(M1,"SettingsButton");var P1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function T1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=P1[n]??P1.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(D,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(T1,"UpdateChip");function sm({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,p=G(null);return _(()=>{let u=p.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
h=p.current?.getBoundingClientRect();u&&u.left<h.left?p.current.scrollLeft-=h.left-u.left:u&&u.right>h.right&&(p.current.scrollLeft+=u.right-h.right)},[d]),m("header",{className:"cs-top",onClickCapture:o(
u=>{s?.menu&&!u.target.closest(".cs-opt, .cs-opt-gear")&&(u.stopPropagation(),s.toggle())},"onClickCapture"),children:[m("div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(St,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:m("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(D,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:h,Badge:f})=>m("button",{"aria-current":d===u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onCli\
ck"),type:"button",children:[h,f?a(f,{nav:t}):null]},u))}),m("div",{className:"cs-top-end",children:[i,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:m(
"span",{children:[a(D,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&c?a(T1,{update:c}):null,!i&&a(M1,{onToggle:s.toggle,open:!!s.menu})]}),s?.menu]})}
o(sm,"StudioNav");function _1({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(j,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(D,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Xe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Xe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(vt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:be(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=be(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(vt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(j,{onClick:o(()=>O.navigate(Zo),"onClic\
k"),size:"sm",variant:"default",children:[a(D,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(dg,{command:km})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(_1,"NotRunning");var SB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function ya({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(ya,"row");function $t({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...ya({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o($t,"choiceR\
ow");function wa({on:e,set:t,...n}){return $t({...n,choices:SB,current:e,choose:t})}o(wa,"toggleRow");function An({run:e,...t}){return{...ya(t),open:e??null}}o(An,"actionRow");function co({screen:e,...t}){
return{...ya(t),screen:e}}o(co,"screenRow");function Js(e){return ya(e)}o(Js,"infoRow");function I1({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?$t(
{...c,choices:s,current:i,choose:l}):{};return{...ya(c),title:n,picked:e,pick:t,verb:r,change:d}}o(I1,"itemRow");function Sn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=ze(),d=i?.[t],p=o(async u=>{let h=await Ke(of,{key:t,value:u}).catch(f=>({ok:!1,error:Qe(f,"change this sett\
ing")}));if(!h?.ok){O.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...h.settings}),c.invalidateQueries({queryKey:Bn})},"set");return r?
wa({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?Js({id:t,label:n,gap:s}):wa({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(Sn,"useHermesSetting");function EB(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(EB,"shown");function CB({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Fs[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(CB,"action");function KB({studio:e}){let t=Sn({studio:e,setting:"hardware_enabled",label:ta.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>An({id:s.id,label:ta[s.id],...EB(s),run:CB({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(KB,"useSetupRows");var D1={
title:"Set up",useRows:KB};function NB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[Sn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),co({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:D1})]}}o(NB,"useChromaticRows");var O1={id:"chromatic",label:"Chromatic",useRows:NB};function BB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=Rl(e),l=r.flatMap(c=>c.models.map(d=>I1({id:`${c.slug}:${d}`,label:Bs(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(BB,"useModelRows");var G1={title:"Model",useRows:BB};var RB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function MB(e){let t=$r(e)?[]:Hr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Ns("")},...t]}o(MB,"efforts");function PB({ctx:e,studio:t}){
let[n,r]=Yf(),s=Rl(e),i=Sn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[$t({id:"start",label:"Start with",choices:RB,current:n,choose:r}),co({id:"mod\
el",label:"Model",value:s.pick.model?Bs(s.pick.model):"",screen:G1}),s.effortOpen?$t({id:"effort",label:"Effort",choices:MB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):Js({id:"effor\
t",label:"Effort"}),s.fastOffered&&wa({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(PB,"useGameRows");var L1={id:"game",label:"Game",useRows:PB};function TB({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[Sn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),Sn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(TB,"useLabsRows");var F1={id:"labs",label:"Labs",useRows:TB};function _B({ctx:e}){let[t,n]=ed(e);return{rows:[$t({id:"background",label:"Background",choices:Zc,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(B1,{id:t},t)})}}o(_B,"useLookRows");var z1={id:"look",label:"Look",useRows:_B};var IB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],DB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],OB=to.map(e=>({id:e,label:Xl(e)}));async function GB(e){let t=await Et(lf).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){O.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Zt(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(GB,"openSkinsFolder");function LB({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(LB,"SkinArt");function FB({ctx:e,studio:t}){let[n,r]=Zl(e),s=ye({queryKey:[q,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(dn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=_n(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[$t({id:"view",label:"View",choices:IB,current:n.view,choose:o(d=>r({view:d}),"choose")}),$t({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),$t({id:"scale",label:"Scale",choices:OB,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),$t({id:"panel",label:"Playtest panel",choices:DB,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),An({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{GB(e)},"run")})],beside:a(LB,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(FB,"usePlayerRows");var j1={id:"player",label:"Player",useRows:FB};function im(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}o(im,"containTab");function nd({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=G(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=o(d=>{d.key==="Escape"&&t(),im(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(nd,"Opt\
ionsDialog");function Xs(e){_(()=>{e&&O.notify({kind:"error",message:e})},[e])}o(Xs,"useNotifyError");function zB(){let e=so({checks:!1});return Xs(e.error),{rows:[],below:a(fc,{binding:e.binding.current})}}o(zB,"useImageRows");var U1={title:"Image generation",useRows:zB};function jB({ctx:e,back:t}){let n=so({checks:!1}),r=n.state?.first;return Xs(n.error),{rows:[],below:r?.completed&&r.studio_route&&m("div",{children:[a("style",{children:Lo}),a(Us,{ctx:e,binding:n.binding.
current,onDone:t},r.session)]})}}o(jB,"useProvidersRows");var W1={title:"Providers",useRows:jB};var UB=["loading","choose","confirm"];function WB({reset:e}){let t=o(()=>Vc(e)&&e.run(),"go");return a(nd,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!Vc(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(WB,"TypeReset");
function qB({studio:e,back:t}){let{reset:n}=e,r=G(n),s=G(!1);return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>UB.includes(r.current.phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>$t({id:i,label:l,note:n.forced[i]??n.notes[i],choices:rm,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),An({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),An({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(WB,{reset:n})}}o(qB,"useResetRows");var q1={title:"Reset",useRows:qB};function $B({removal:e}){return a(nd,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:ku})})}o($B,"RemoveDialog");function HB({studio:e}){let t=so({checks:!1}),n=G(null),r=Au({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=s?.state==="repair",c=o((d,p)=>()=>!t.busy&&void t.act(()=>t.request(d,{},p)),"run");return Xs(t.error),{rows:[Sn({studio:e,setting:"auto_update",label:"Auto\
 update"}),Js({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&co({id:"providers",label:"Model providers",gap:!0,screen:W1}),i&&co({id:"images",label:"Image generation",screen:U1}),
An({id:"tools",label:"Game tools",value:l?"Repair":s?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),ro(s)&&An({id:"profile",label:"Studio profile",value:"\
Repair",tone:"warn",run:c("repair_profile",24e4)}),i&&An({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),co({id:"reset",label:"Factory reset",
tone:"danger",gap:!0,screen:q1})],dialog:r.state==="confirm"&&a($B,{removal:r})}}o(HB,"useStudioRows");var $1={id:"studio",label:"Studio",useRows:HB};var H1=[L1,j1,z1,O1,$1,F1];var YB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Q1(e,t=!1,n=!1){return YB.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(Q1,"footHints");function QB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(QB,"Value");var Y1=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function V1({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=G(
null);return me(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Y1(["Enter"," "]),onKeyUp:c===
t?void 0:Y1([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(QB,{row:l})]},l.id)])})}o(V1,"OptionRows");var rd=-1;function VB(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(VB,"nextTab");function JB({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:h,onRun:f,onHover:g,onLeave:b}){let{rows:x,beside:y,below:k,dialog:w,start:C=0}=e.useRows({ctx:t,studio:n,back:u}),A=x.filter(Boolean).map((M,U)=>{let T=M.screen?()=>h(M.screen):M.open,P=M.change&&
(B=>{K(U),M.change(B)});return{...M,change:P,open:T&&(()=>{K(U),T(),f()})}}),v=p?s:s==null?C:Math.max(0,A.findIndex(M=>M.id===s)),E=A[v],K=o(M=>{i(p?M:A[M]?.id),c(!0)},"point"),S=o(M=>Math.max(p?rd:0,
Math.min(A.length-1,v+M)),"next"),R=o(M=>S(M)!==v&&K(S(M)),"move");return d.current=(M,U)=>{if(M==="Escape")u();else if(l)if(M==="ArrowUp")R(-1);else if(M==="ArrowDown")R(1);else if(M==="ArrowLeft"||M===
"ArrowRight"){let T=M==="ArrowLeft"?-1:1;v===rd?p(T):E?.change?.(T)}else if(M==="Enter"&&U)(E?.pick??E?.open)?.();else return!1;else return M==="ArrowUp"||M==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!w||void 0,children:[r,m("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(V1,{at:l?v:null,onHover:o((M,U)=>{K(M),g(U)},"onHover"),onLeave:o(
M=>{c(!1),b(M)},"onLeave"),onPoint:K,rows:A}),y&&a("div",{className:"cs-opt-aside",children:y}),k]}),a("div",{className:"cs-opt-foot",children:Q1(A,!!p,!l).map(([M,U])=>m("span",{children:[a("kbd",{children:M}),
U]},U))})]},"main"),w&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(M=>M.stopPropagation(),"onKeyDown"),children:w},"dialog")]}o(JB,"OptionsBody");function XB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(XB,"Title");function J1({ctx:e,studio:t,
onClose:n,tabs:r=H1}){let[s,i]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:p},u]=N({screens:[],lit:!1}),h=G(null),f=G(null),g=G(!1),b=G(!1),x=G(null),y=r.find(S=>S.id===s),k=d.at(-1);_(()=>{let S=h.current,
R=S.ownerDocument,M=R.activeElement,U=new R.defaultView.MutationObserver(()=>{let T=R.activeElement;(T===R.body||S.contains(T)&&T.matches(":disabled"))&&(S.querySelector(".cs-opt-dlg-box")??S).focus({
preventScroll:!0})});return U.observe(S,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{U.disconnect(),M?.focus?.({preventScroll:!0})}},[]),_(()=>h.current?.focus?.({preventScroll:!0}),[d.
length]);let w=o((S,R)=>{i(S),c(R),C(!1),h.current?.focus?.({preventScroll:!0})},"pick"),C=o(S=>u(R=>({...R,lit:S})),"setLit"),A=o(S=>u(R=>({...R,screens:S(R.screens)})),"setScreens"),v=o(S=>{let R=!g.
current;u(M=>{let U=S(M.screens);return U===M.screens?M:{screens:U,lit:R}})},"turn"),E=k?{at:k.at,onBack:o(()=>v(S=>S.at(-1)?.key===k.key?S.slice(0,-1):S),"onBack"),setAt:o(S=>A(R=>[...R.slice(0,-1),{
...R.at(-1),at:S}]),"setAt"),view:k}:{at:l,onBack:n,onTab:o(S=>w(VB(r,s,S),rd),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",onClick:o(S=>{S.target===S.currentTarget&&n()},"onClick"),children:m(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(S=>{g.current=S.detail>0},"onClickCapture"),onFocus:o(S=>{x.current=b.current?S.target:null},"onFocus"),onKeyDown:o(S=>{S.stopPropagation(),
g.current=!1,b.current=!1,!(S.metaKey||S.ctrlKey||S.altKey||S.shiftKey)&&f.current?.(S.key,S.target===S.currentTarget)&&(C(!0),S.preventDefault(),S.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:o(S=>{S.target.closest(".cs-opt-dlg-slot")||im(S,S.currentTarget)},"onKeyDownCapture"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,role:"dialog",tabIndex:-1,children:[
a(XB,{screens:d}),a(JB,{...E,bar:k?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&l===rd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(S=>a("button",
{"aria-selected":S.id===s,onClick:o(()=>w(S.id,0),"onClick"),role:"tab",type:"button",children:S.label},S.id))}),ctx:e,keys:f,lit:p,onHover:o(S=>{let R=h.current?.querySelector("button:focus");R&&!S.contains(
R)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(S=>{let R=S.ownerDocument.activeElement;R===x.current&&S.contains(R)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:o(S=>v(R=>[...R,{...S,at:null,key:Symbol(S.title)}]),"onOpen"),setLit:C,studio:t},k?d.map(S=>S.title).join("/"):s)]})})}o(J1,"OptionsMenu");function ZB(e,t){let n=Je(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(ZB,"storedTab");function e2({page:e,shell:t}){let[n,r]=N(()=>ZB(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),Me(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(e2,"TabbedPage");function am({page:e,shell:t}){return Array.isArray(e.tabs)?a(e2,{page:e,shell:t}):a(e.Page,{shell:t})}
o(am,"PageView");var t2=xe(null),sd="emulatorGame";function X1(e){let t=Je(e,sd);return typeof t=="string"&&t?t:null}o(X1,"pickedGame");function Z1({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=G(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return me(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(Z1,"useMountedGame");function va(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(va,"playerBackend");var od=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function ek({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=ze(),l=G(null),c=G(!1),d=G(null),p=Ie(),u=gt().selection,h=va(p,u),f=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&Nn(p,h.route,f),x=g||e==="checking",y=l.current,k=y&&Nn(y.owner,y.route,y.revision),
w=k&&y.key===h.key,C=w||k&&y.owner===p&&y.connection===h.connection&&!!y.route!=!!h.route,A=k&&(x&&y.owner===p||(u?.route?w:p.connectionId===y.owner.connectionId&&(y.route||p.profile===y.owner.profile))),
v=b?{...h,owner:p,revision:f,frameKey:C?y.frameKey:JSON.stringify([h.key,f]),token:w?y.token:{}}:(x||e==="failed")&&A?y:null,E=b;me(()=>(l.current=v,c.current=E,()=>{c.current=!1}),[v,E]);let K=ae(Pt),
S=K==="page",R=G(null),M=ae(s?.mountedGame??t2),U=!E&&!!(v&&S&&R.current),T=!E&&!!(v&&r==="build"&&s&&(M||d.current===s));me(()=>{d.current=T?s:null},[T,s]);let P=o(()=>!!(v&&p===Ie()&&l.current?.token===
v.token&&Nn(v.owner,v.route,v.revision)),"stillCurrent"),B=o(()=>va(p,gt().selection).key===v.key,"onServingBackend"),I=G(null);me(()=>{I.current=()=>c.current&&P()&&t()&&B()});let L=v?.token,z=Re(()=>!!(L&&
p===Ie()&&L===l.current?.token&&I.current?.()),[p,L]),H=o(()=>{if(!P()||!od(v,l.current))return!1;let Z=O.state.focusedSessionId.get()??null,F=i.getQueryData([...Bn,Z,p.profile,p.connectionId]);return F?.
routeVisit!==p.stamp||od(v,va(p,F.doctorTarget))},"metadataCurrent");return{liveOwner:K,pageLive:S,frameRef:R,buildFrame:M,retainingEmulator:U,retainingBuild:T,canUseBackend:z,actionsReady:E,canMovePlayer:o(
()=>H()&&od(v,va(p,gt().selection)),"canMovePlayer"),readMetadata:o((Z,F)=>di(Z,H,()=>F(($,V)=>{let ie=va(p,gt().selection),ee=od(v,ie)?ie.route:v.route;return ee?O.requestProfile(ee,$,V):O.request($,
V)})),"readMetadata"),canHandoff:!!(v&&h.key===v.key),playerTarget:v?.frameKey??"null",gamesProfile:v?.viaProfile??null,metadataScope:v?.key??null}}o(ek,"usePlayerContinuity");function tk({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[q,"games",r,s],d=JSON.stringify(c),[p,u]=N(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let h=o(A=>({enabled:e&&A,refetchInterval:A?3e4:!1,refetchOnWindowFocus:A,staleTime:2e3,retry:!1}),"rules"),f=ye({...h(t),queryKey:[...c,"catalog"],queryFn:o(A=>i(A,v=>yd(v,{catalog:!0})),"query\
Fn")}),g=ye({...h(n&&!t),queryKey:c,queryFn:o(A=>i(A,yd),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),b=!f.data&&g.data?{...f,data:g.data}:f,x=Array.isArray(g.data?.games)?g.data.games:
[],y=(g.data??f.data)?.demo,k={...uo,...y&&typeof y=="object"?y:{},id:xt},w=p?.scope===d&&p.id===l?f.data?.games.find(A=>A.id===l):null;return{games:g,demo:k,gameList:x,shelf:t?b:g,catalogPick:w,seedPlay:o(
A=>u({id:A,scope:d}),"seedPlay")}}o(tk,"useGamesShelf");function nk({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=ze();_(()=>Vo("games.removed",l=>{let c={queryKey:[q,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[q,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(nk,"useRemovedGames");function rk(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(rk,"shrinkFrame");function ok({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=N(null),p=G(null),u=G(new Set),h=ze();return me(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let f=p.current,g=0,b,x=o(w=>w===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async w=>{
if(!x(w))return;let C=await i(),A=x(w)?await rk(C):"";if(x(w)){if(!A){f.attempts+=1,k();return}u.current.add(r);try{await Et(tf,{id:r,png:A}),h.invalidateQueries({queryKey:[q,"games"]})}catch(v){console.
warn("[hermretro] title screen not saved:",be(v).message)}}},"capture"),k=o(()=>{let w=++g;b?.(),x(w)&&f.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(w)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",k),k(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",k)}},[e,t,n,r,c,s,h,i]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
ok,"useTitleScreen");function sk({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:h,optionsOpen:f,page:g,pageLive:b,playerTarget:x,
readMetadata:y,retainingBuild:k,retainingEmulator:w,running:C}){let A=g==="emulator",[v,E]=N(()=>({id:X1(s),reload:0})),[K,S]=N(!1),[R,M]=N(null),[U,T]=N(!1),P=!!(v.id&&v.id!==xt),B=e&&P,I=ye({queryKey:[
q,"gameBuildStatus",c,v.id,h],queryFn:o(Se=>y(Se,$e=>gc($e,v.id)),"queryFn"),enabled:B,refetchInterval:B&&A&&b?5e3:!1,refetchOnWindowFocus:A&&b,retry:!1}),L=I.data?.game,{games:z,shelf:H,demo:Q,gameList:Y,
catalogPick:Z,seedPlay:F}=tk({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||f,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:v.id});nk({emulator:w?v.id:null,inline:k?
t:null,refetchBuild:I.refetch,refetchShelf:z.refetch,isCurrentGateway:p});let $=H.isError?Qe(H.error,"list your games"):null,V=Y.find(Se=>Se.id===v.id),ie=I.data?.code==="NO_GAME"&&!I.isFetching&&!I.isError,
ee=P&&(C||w)&&ie,Ae=ee||v.id===xt||!v.id?Q:L?{...Z??V,...L}:Z??V??null,we=Z1({frameRef:b?i:null,target:x,profile:c,selection:v,game:Ae}),W=we?null:I.isError?Qe(I.error,"read the game build"):$;_(()=>{
ee&&(E(Se=>({id:null,reload:Se.reload})),Me(s,sd,null))},[ee,v.id]),_(()=>{A&&we&&S(!0)},[A,we?.id]),_(()=>{A&&C&&u===null&&Ct("page")},[A,C,u]),_(()=>()=>tn("page"),[]);let{player:te,opened:re}=Is({id:we?.
id??null,reload:v.reload,game:L,queryFn:Oa(we?.id,()=>!!Ae&&n()),enabled:(C||w)&&K&&!!we&&b,canRequest:e&&!!Ae,target:x}),Ee=G(null),ve=_s(I.isError?null:L,te.data),Ge=!!(b&&ve&&R!==ve),de=C&&!l&&(K||
A),ne=(de||w)&&b&&we&&te.data?.url&&!te.isError&&!te.data.error?`${re}:${te.data.url}`:null,se=!!(de||ne)&&b&&A,le=Rn({ctx:s,frameKey:ne,frameRef:i,onAnnotate:o(Se=>Vl(s,we,Se,r),"onAnnotate"),visible:se&&
!f}),Ne=o(()=>Jl(s,we,le.snap,r),"ask"),He=I.isError?null:L,Le=_n(He,e&&A&&b),qe=e&&A&&b&&He?.id===we?.id&&Le&&!Le.thumb?He?.id:null,oe=se&&le.frame.ready&&!le.frame.paused,fe=ok({ctx:s,frameKey:ne,frameRef:i,
gameId:qe,playing:oe,snap:le.snap,canUseBackend:r});return{ask:Ne,bridge:le,capturesOpen:U,currentBuild:ve,frameKey:ne,game:we,gameError:W,gameList:Y,games:z,libraryError:$,onEmulator:A,onFrameLoad:fe,
play:o(Se=>{rs("page",()=>{F(Se),E($e=>({id:Se,reload:$e.reload+1})),Me(s,sd,Se)}),d("emulator")},"play"),player:te,playerVisible:se,rebuilt:Ge,selected:Ae,setCapturesOpen:T,setDismissed:M,setEmu:E,shelf:H,
showPlayerStage:de,stageRef:Ee}}o(sk,"useStudioEmulator");var n2=["failed","running","done"];function ik({reset:e}){return n2.includes(e.phase)&&[a("style",{children:Yc},"style"),a(Jc,{reset:e},"dialog")]}o(ik,"ResetRun");function ak({ctx:e,flow:t}){let n=ae(Pt),r=n==="setup",s=G(null);_(()=>{n===null&&Ct("setup")},[n]),_(()=>()=>tn("setup"),[]);let i=ye({queryKey:[q,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(dn,{id:xt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Rn({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(Gn,{game:uo,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Ln,{ctx:e,game:uo,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a(Xr,{onBring:o(()=>Ct("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(ak,"SetupDemo");function lk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=G(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=G(null),h=G({fetching:!1,at:0,answerAt:0});_(()=>{let f=h.current;e.isFetching&&!f.fetching?f.at=Date.now():!e.isFetching&&f.fetching&&(f.answerAt=
f.at),f.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let f=c.current;c.current=l,r&&f&&!l&&e.refetch?.()},[l,r]),_(()=>{if(!p||u.current===p)return;let f=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=f:!!(e.data||e.isError)&&b>=f;u.current=p,(!f||!x)&&e.refetch?.()},[p,e.isFetching]),_(()=>{let f=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!f,pollDoctor:!!f&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(lk,"useInstallVerification");var ck=o(e=>[Bn[1],go[1]].includes(e.queryKey[1]),"backendQuery");async function dk(e,t,n){if(!n())return;let r=Ie(),s=pf({rescan:!0}),i=o(()=>gt()===s,"current");if(await e.invalidateQueries({queryKey:[
q],predicate:ck,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&Nn(r,c.route,
d)&&bd(r,c),"routeCurrent");e.prefetchQuery(xd(l.data)),Dx(e,c,p)}e.invalidateQueries({queryKey:[q],predicate:o(c=>!ck(c)&&c.queryKey[1]!=="player","predicate")})}}o(dk,"refreshStudio");var r2=[["new","New"],["fixed","Fixed"]];function o2({release:e,dated:t}){let n=r2.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(o2,
"Release");function ka({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(o2,{dated:t.length>1,release:n},n.version))}):null}o(
ka,"ReleaseNotes");function qn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(D,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(D,{name:"close",size:16})}):null]})}o(qn,"UpdateHead");var $n=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),kr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function Aa({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(D,{name:"clock",size:13}),e]}):null}o(Aa,"WaitLine");function id({
update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(id,"UpdateButton");function pk({update:e}){let t=G(null),{card:n,later:r}=e,s=G(r);return s.current=r,_(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(qn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(ka,{releases:e.notes},"n"),a(Aa,{text:e.blocked},"w"),a($n,{children:[a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(kr,{},"fill"),a(id,{update:e},"go")]},"f")]})}):
null}o(pk,"UpdateCard");function s2({step:e,waiting:t}){let n=t?.length?ac.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):ac;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(D,{name:"check",size:13}):s===e?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(s2,"Steps");function i2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(i2,"Findings");var ad=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function a2(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(qn,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/ac.length*100}%`}})},"bar"),a(s2,{step:e.step,waiting:e.waiting},"s"),a($n,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(qn,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[ad(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(i2,{review:e.review},"f"):null]},"b"),a($n,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(kr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(qn,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ad(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
$n,{children:[r,a(kr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(qn,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:ad(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(Aa,{text:e.blocked},"w"),a($n,{children:[r,a(kr,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(qn,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ad(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a($n,{children:[a(kr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(qn,{title:"You’re on",accent:e.version,onClose:t},"h"),a(ka,{releases:e.
installedNotes},"n"),a($n,{children:[m("span",{className:"cs-upd-ok",children:[a(D,{name:"check",size:13}),"Ready to use"]},"ok"),a(kr,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(qn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(ka,{releases:e.notes},"n"),e.notes.length?null:m(j,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(D,{name:"link-external",size:12})]},"new"),a(Aa,{text:e.blocked},"w"),a($n,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(kr,{},"fill"),a(id,{update:e},"go")]},"f")]}}o(a2,"content");var l2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function uk({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=G(null),c=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(l2)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(h=>{if(h.key!=="Tab")return;let f=p();if(!f.length){h.preventDefault();return}let g=f.indexOf(document.activeElement),b=h.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;h.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),_(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:a2(e,s?i:null)})}):null}o(uk,"UpdateDialog");function mk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let h=G(null),[f,g]=N(0);return _(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,un(!0),(async()=>{let b=null;try{if(await p()){h.current=null;return}b=[q,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[q]:null}catch{h.current=null}finally{l.current=!1,un(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),f}o(mk,"useMaintenance");function fk(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(fk,"parts");function hk(e,t){let[n,r]=[fk(e),fk(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(hk,"isNewer");function lm(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>hk(r.version,t)&&(!n||!hk(r.version,n)))}o(lm,"releasesBetween");var ld=30*6e4,c2=15*6e4,d2=5e3,p2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),gk="updateLater";function cm(e){let t=Je(e,vn);return t&&typeof t=="\
object"?t:null}o(cm,"pendingUpdate");function u2(e){let t=Je(e,oo);return t&&Me(e,oo,null),t&&Date.now()-Number(t.at??0)<c2?t:null}o(u2,"takeMarker");function m2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(m2,"queuedSentence");var dm={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function bk({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=ze(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,h=ye({queryKey:[q,"plugin-update",p],queryFn:o(async()=>{let W=await bu(
d);return W?{target:W,row:b0(await on(W,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:ld,staleTime:ld/2,refetchOnWindowFocus:!1,retry:!1}),f=ye(
{queryKey:[q,"releases"],queryFn:o(async()=>(await Ut(sf,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:ld,staleTime:ld/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=N(()=>{let W=u2(e);if(W)return{
phase:W.restart?"restart":"done",step:0,announce:!!W.restart,restartFor:"hermes",from:W.from??null};let te=cm(e);return te?{phase:"partial",step:0,error:te.error??null}:{phase:"idle",step:0}}),[x,y]=N(
()=>g.phase==="done"),[k,w]=N(()=>Je(e,gk)),C=!!t.data?.restart_needed,A=G(!1),v=G({tried:!1,after:-1}),E=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);_(()=>{g.announce&&O.notify({kind:"\
warning",message:`hermretro was updated. ${dm.hermes} to finish loading it.`})},[]);let K=h.data?.row??null,S=h.data?.target??null,R=f.data?.ok?f.data.releases:[],M=lm(R,u),U=M[0]?.version??null,T=!!S&&
(K?.update_available===!0||M.length>0&&!!K&&!K.pinned_sha),P=K?.update_target??null,B=!!(k&&(U&&k.version===U||P&&k.target===P||!U&&!P&&k.version===null)),I=n&&C&&!!d&&!d.linked,L=T&&g.phase==="idle"&&
(!B||x||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||I,z=ye({queryKey:[q,"update-busy"],queryFn:o(async()=>kn(await lc(E)),"queryFn"),enabled:n&&L,refetchInterval:d2,retry:!1}),H=g.raced&&
(z.dataUpdatedAt??0)>g.racedAt,Q=!H&&g.raced||(Array.isArray(z.data)?z.data:[]);_(()=>{H&&b(W=>({...W,raced:void 0,racedAt:void 0}))},[H]);let Y=o(W=>r?p2(W):s||(Q.length?js(Q,W):null),"blockedFor"),Z=Y(
"update"),F=mk({maintain:l,running:n,ready:T,revision:P??U,blocked:Z,busy:A,phase:g.phase,enabled:!C&&t.data?.auto_update&&!d?.linked&&!K?.pinned_sha&&Array.isArray(z.data),sampledAt:z.dataUpdatedAt,confirmInstallIdle:i,
queryClient:c}),$=o(()=>{let W={version:U,target:P};w(W),Me(e,gk,W)},"later"),V=o(async(W={})=>{if(A.current||!S)return;if(y(!0),Z){s||b(ve=>({...ve,queued:W}));return}A.current=!0,un(!0),b({phase:"up\
dating",step:0});let te=!!cm(e),re;try{let ve=null;try{ve=await lc(E)}catch(Ge){re={kind:"failed",error:`Could not reach the hermretro profile (${String(Ge?.message??Ge)})`}}re??=await dc({install:S,studio:ve,
options:W,resume:te,busy:o(()=>kn(ve),"busy"),confirmInstallIdle:i,onStep:o(Ge=>b(de=>({...de,step:Ge})),"onStep"),onWaiting:o(Ge=>b(de=>({...de,waiting:Ge})),"onWaiting"),installed:o(()=>Me(e,vn,{at:Date.
now(),error:null}),"installed"),refused:o(()=>Me(e,vn,null),"refused"),remember:o(Ge=>{Me(e,vn,null),Me(e,oo,{...Ge,from:u})},"remember")})}finally{A.current=!1,un(!1)}c.invalidateQueries({queryKey:[q]}),
re.kind==="partial"||cm(e)&&["failed","blocked"].includes(re.kind)?(Me(e,vn,{at:Date.now(),error:re.error??null}),b({phase:"partial",step:0,error:re.error??null})):re.kind==="updated"?b({phase:re.restart||
!re.pageRefreshed?"restart":"done",step:2,restartFor:re.restart?"hermes":"app",from:u}):re.kind==="current"?(b({phase:"idle",step:0}),y(!1),$(),O.notify({kind:"success",message:"hermretro is already u\
p to date."})):re.kind==="busy"?b(ve=>({phase:te?"partial":"idle",step:0,error:te?ve.error??null:null,queued:te?!1:W,raced:re.chats,racedAt:z.dataUpdatedAt??0})):re.kind==="review"?b({phase:"review",step:0,
review:re}):b({phase:"failed",step:0,error:re.error})},"start"),ie=o(async()=>{if(A.current)return;A.current=!0,un(!0),b({phase:"updating",step:1});let W;try{let te=null;try{let Ee=Ie();te=await lc(E)??
{...Ee.discovery.selection,owner:Ee}}catch(Ee){W={kind:"failed",error:`Could not reach the hermretro profile (${String(Ee?.message??Ee)})`}}let re=await bu(d);!W&&!re&&p&&p!==Be&&(W={kind:"failed",error:`\
Could not reach the ${p} profile, where hermretro is installed`}),W??=await pc({install:re,studio:te,busy:o(()=>kn(te),"busy"),confirmInstallIdle:i,loadedNow:o(()=>Me(e,oo,{result:"updated",restart:!1,
at:Date.now(),from:u}),"loadedNow")})}finally{A.current=!1,un(!1)}(W.kind!=="reloaded"||!W.pageRefreshed)&&Me(e,oo,null),W.kind==="busy"?(v.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):
W.kind==="failed"?b({phase:"partial",step:0,error:W.error,reloadOnly:!0}):b({phase:W.kind==="reloaded"&&W.pageRefreshed?"done":"restart",step:2,restartFor:W.kind==="restart"?"hermes":"app",from:u}),c.
invalidateQueries({queryKey:[q]})},"reload"),ee=I&&["idle","failed"].includes(g.phase)&&Array.isArray(z.data)&&(z.dataUpdatedAt??0)>v.current.after&&!Y("reload");_(()=>{C||(v.current={tried:!1,after:-1})},
[C]),_(()=>{ee&&!v.current.tried&&!A.current&&(v.current={...v.current,tried:!0},ie())},[ee,F]),_(()=>{g.queued&&g.phase==="idle"&&!Z&&!A.current&&V(g.queued)},[g.queued,g.phase,Z]);let Ae=g.phase,we=o(
()=>b(W=>W.phase==="done"?{phase:"idle",step:0}:W),"finished");return{visible:Ae!=="idle"||T,ready:T,card:T&&Ae==="idle"&&!g.queued&&!x&&!B,checked:!!K,linked:!!d?.linked,phase:Ae,step:g.step,blocked:g.
queued&&Z&&!s?m2(Q,r):Z,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:U,notes:M,installedNotes:g.from?lm(R,g.from,u):R.filter(W=>W.version===
u),restartAdvice:dm[g.restartFor]??dm.hermes,open:x,setOpen:o(W=>{y(W),W||we()},"setOpen"),start:o(()=>{V()},"start"),finish:o(()=>{g.reloadOnly?ie():V()},"finish"),agree:o(()=>{V(g.review?.retry??{})},
"agree"),cancel:o(()=>{b({phase:"idle",step:0}),y(!1)},"cancel"),later:$,whatsNew:o(()=>{e.os?.openExternal?.(ys.releases)},"whatsNew"),openPlugins:o(()=>O.navigate(Zo),"openPlugins")}}o(bk,"usePlugin\
Update");function pm(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?Tf():null}}o(pm,"pageVisit");function xk({ctx:e}){let[t,n]=N({fast:!0,pollDoctor:!1}),
r=yu(e),s=Af({...t,enabled:r.state==="ready"||!!r.buildReady,checkTools:!r.buildReady});return a($i.Provider,{value:s.backend==="ok",children:a(Da.Provider,{value:s.canOpenPlayer,children:a(f2,{ctx:e,
backendState:s,setPolling:n,flow:r})})})}o(xk,"StudioPage");function f2({ctx:e,backendState:t,setPolling:n,flow:r}){let s=ze(),[i,l]=Zi(e),[c,d]=N(()=>{let Ce=Je(e,"page","build");return pm(Qu(Ce)?Ce:
"build",0)}),p=c.page,{backend:u,canOpenPlayer:h,doctor:f,gateway:g,isCurrentGateway:b,status:x,statusKey:y}=t,k=x.isFetching||f.isFetching,w=u==="ok",C=ea({backend:u,doctor:f,memory:i,status:x}),A=gt(),
v=w?x.data.via_profile??null:null,E=w?!v&&!!x.data.profile?.is_studio:null;me(()=>{E!==null&&mf(A,E)},[A,E]);let K=G(null);(K.current===null||x.data&&!x.isFetching)&&(K.current=d1(x.data));let S=f1(K.
current),R=S.find(Ce=>Ce.id===p)??S[0],M=R.id,U=ce(()=>M===p?c:pm(M,c.visit+1),[M,p,c]);me(()=>{w&&U!==c&&d(Ce=>Ce===c?U:Ce)},[w,U,c]);let{buildSelection:T,buildPending:P,buildPlayer:B,visit:I}=U,L=Re(
Ce=>{d(tt=>tt.page==="build"&&tt.visit===I?Ce(tt):tt)},[I]),z=Re(Ce=>{L(tt=>tt.buildSelection===Ce?tt:{...tt,buildSelection:Ce})},[L]),H=o(Ce=>{L(tt=>({...tt,buildPending:Ce(tt.buildPending)}))},"chan\
geBuildPending"),Q=!!x.data?.hardware_enabled,Y=w&&(!!f.data||f.isError),[Z,F]=N(null),$=G(null),V=!!Z&&Z.session===r.data?.session&&Z.installation===r.data.installation&&Z.owner===r.binding?.owner&&Z.
revision===r.binding.revision,ie=$s(r.data)&&(!r.buildReady||V)||V&&r.data.state==="ready"&&r.data.studio_route||r.arrived&&u==="checking";_(()=>{Z&&(!V||!ie)&&F(null)},[Z,V,ie]);let ee=ie||r.state!==
"ready"&&!r.buildReady&&!r.reconciling,Ae=V?"emulator":"build",we=C.find(Ce=>Ce.id==="toolchain"),W=w&&we?.state==="todo",te=r.state==="ready"&&w,re=mu({ctx:e,enabled:te,polling:te&&W}),Ee=bk({ctx:e,installing:re.
starting||re.busy,installError:re.updateBlock,confirmInstallIdle:re.confirmIdle,maintain:r.request,running:te,status:x}),ve=So(w?Et:null);lk({doctor:f,install:re,setPolling:n,studioActive:te,toolchainStep:we});
let Ge=o((Ce,tt=null)=>{if(!S.some(ge=>ge.id===Ce))return;let Ea=o(()=>{d(ge=>Ce===ge.page&&tt===null?ge:pm(Ce,ge.visit+1,tt)),Me(e,"page",Ce)},"visitPage");B&&(Ce!==p||tt!==null)?B.leave(Ea):Ea()},"g\
o"),de=G(Ge);de.current=Ge,_(()=>Sf((Ce,tt)=>de.current(Ce,tt)),[]);let ne=G(null);me(()=>{if(!r.arrived)return;let Ce="buildHandoff:"+r.data.installation,tt=r.data.session;ne.current===Ce+tt||Je(e,Ce)===
tt||(ne.current=Ce+tt,Me(e,"buildSelected","new"),Me(e,Ce,tt),de.current("build","new"))},[e,r.arrived,r.data?.installation,r.data?.session]);let se=o(()=>dk(s,x,b),"refresh"),le=o(()=>{l({hardwareWanted:!0}),
O.navigate(Xo)},"setUpDevice"),Ne=ek({backend:u,canOpenPlayer:h,status:x,page:M,buildPlayer:B}),{pageLive:He,frameRef:Le,readMetadata:qe,retainingBuild:oe,actionsReady:fe,canUseBackend:_e,canHandoff:Se,
canMovePlayer:$e}=Ne,[pe,Fe]=N(!1),Pe=String(ae(ns).id),sn=!ee&&pe,an=Xc(e),Nt=wu(e,vu,Ga(x.data?.doctorTarget?.route??null,h)),ue=sk({...Ne,canOpenPlayer:h,ctx:e,gated:ee,go:Ge,isCurrentGateway:b,optionsOpen:pe,
page:M,running:w}),rt=oe||!w&&ue.playerVisible,ot={ambientStudio:!!E,draftFocus:$,preparing:ie?r.data:null,setupModel:r.setupModel,ctx:e,page:M,go:Ge,refresh:se,refreshing:k,backend:u,doctor:f,gateway:g,
status:x,viaProfile:v,install:re,pluginUpdate:Ee,hardwareOn:Q,setUpDevice:le,buildSelection:T,buildPending:P,buildPlayer:B,retainingBuild:oe,changeBuildPending:H,selectBuild:z,games:ue.shelf,gameList:ue.
gameList,libraryError:ue.libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[q,"games"]})},"gamesChanged"),play:ue.play,player:{game:ue.game,gameError:ue.gameError,query:ue.player,focused:ue.
bridge.focused,rebuilt:ue.rebuilt,capturesOpen:ue.capturesOpen,ask:ue.ask,fullScreen:o(()=>{ue.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:o(()=>ue.setDismissed(ue.currentBuild),
"later"),reload:o(()=>ue.setEmu(Ce=>({id:ue.game.id,reload:Ce.reload+1})),"reload"),refresh:o(()=>{se(),ue.setEmu(Ce=>({id:Ce.id,reload:Ce.reload+1}))},"refresh"),toggleCaptures:o(()=>ue.setCapturesOpen(
Ce=>!Ce),"toggleCaptures")}},At=!ee&&(w||rt),En=ce(()=>({key:Ne.playerTarget,actionsReady:fe,canUseBackend:_e}),[Ne.playerTarget,fe,_e]),Zs=w?null:a(_1,{backend:u,gateway:g,onRefresh:se,refreshing:k,status:x},
"off"),Sa=At?a(Zr.Provider,{value:En,children:a(am,{page:R,shell:ot},M)},"page"):ie?V?a(ak,{flow:r,ctx:e},r.data.session):a(am,{page:Qu("build"),shell:ot},"draft"):ee?a(xu,{flow:r,ctx:e},"first-run"):
Zs,Ar=ie?V?"flush":"build":ee?"cs-fr-pad":At?R.pad??null:null,ei=te&&Y&&!ee?C.find(Ce=>!Ce.hardware&&!Ce.complete):null,po=At&&R.OverPlayer?a(R.OverPlayer,{shell:ot},"over"):null,ln=ue.showPlayerStage||
ue.frameKey?He?a(Ln,{ctx:e,frameKey:ue.frameKey,frameRef:Le,game:ue.game,gameError:ue.gameError,onLoad:ue.onFrameLoad,player:ue.player,ready:ue.bridge.frame.ready,stageRef:ue.stageRef,visible:ue.playerVisible,
over:po},"player"):ue.onEmulator?a(Xr,{onBring:o(()=>Ct("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(gm,{className:sn?"h-full cs-opt-lock":"h-full",style:{height:"1\
00%",containerType:"size"},children:m("div",{className:"cs-page","data-page":ie?Ae:M,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${E1.hermes}")`,"--\
cs-cart":ve?`url("${ve.cart}")`:void 0},children:[a(Rc,{},"style"),!ee&&a(pk,{update:Ee},"update-card"),!ee&&a(uk,{update:Ee},"update-dialog"),a(ik,{reset:an},"reset-run"),ie?a(sm,{pages:S.filter(Ce=>[
"build","games","emulator"].includes(Ce.id)),nav:{page:Ae},progress:a(gu,{flow:r,onBuild:V?()=>F(null):null},r.data.operation),onGo:o(Ce=>F(Ce==="emulator"?{session:r.data.session,installation:r.data.
installation,owner:r.binding.owner,revision:r.binding.revision}:null),"onGo")},"early-nav"):ee?null:a(sm,{nav:{page:M,playing:!!(ln&&ue.game&&ue.player.data?.url)},onGo:o(Ce=>{Fe(!1),Ge(Ce)},"onGo"),onRefresh:se,
progress:r.buildReady?a(gu,{flow:r},r.data.operation):null,options:{toggle:o(()=>Fe(Ce=>!Ce),"toggle"),menu:pe?a(J1,{ctx:e,onClose:o(()=>Fe(!1),"onClose"),studio:{games:ue.gameList,read:qe,ready:fe,scope:Ne.
metadataScope,status:x.data,statusKey:y,steps:C,updateSetup:l,deviceSoftware:Nt,reset:an}},Pe):null},pages:S,update:Ee,viaProfile:v},"nav"),m("div",{className:Ar?`cs-pad ${Ar}`:"cs-pad",inert:sn||void 0,
children:[a(R1,{ctx:e},"background"),ei?a(fu,{step:ei},"repair"):null,Sa,ee?null:ln,!ee&&Ar&&Se&&ue.selected&&R.BelowPlayer?a(R.BelowPlayer,{shell:ot,canMovePlayer:$e},"side"):null,!ee&&rt?Zs:null,Ar?
null:a(Ag,{ctx:e},"foot")]},"pad")]})})}o(f2,"StudioContents");var Die={id:q,name:"hermretro",register(e){kf(e),h1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(A1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:fm,data:{
path:Jo},render:o(()=>a(xk,{ctx:e}),"render")},{id:"nav",area:xm,order:60,data:{codicon:"game",label:"HermRetro",path:Jo}},{id:"open",area:mm,data:{id:`${q}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>O.navigate(Jo),"run")}}])}};export{Die as default};
