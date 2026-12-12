/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 f551b87f275df4fccaa48a52868be912bcd34033fca1b570e99602163dc38d9c
 * body: sha256 fbd93fea39cfd51df905ba97d3c5d7db80e860786f221ea956014e7e1a4c4b3a
 */
var wk=Object.defineProperty;var o=(e,t)=>wk(e,"name",{value:t,configurable:!0});import{atom as me,Button as z,Codicon as F,CopyButton as qo,Dialog as kt,DialogContent as At,DialogFooter as Ot,DialogHeader as ut,DialogTitle as mt,host as D,Input as wa,ListRow as vm,MessageTextContent as Zs,
PALETTE_AREA as wm,randomUuid as io,ROUTES_AREA as km,SandboxedFrame as Am,ScrollArea as Sm,SegmentedControl as Em,SIDEBAR_NAV_AREA as Km,Tip as St,useQuery as Ee,useQueryClient as Fe,useTheme as Cm,useValue as le}from"@hermes/plugin-sdk";
import{createContext as Gt,createElement as b2,memo as xr,useCallback as Me,useContext as We,useEffect as T,useId as ka,useLayoutEffect as ue,useMemo as pe,useRef as L,useState as B,useSyncExternalStore as Nm}from"react";
import{Fragment as et,jsx as a,jsxs as m}from"react/jsx-runtime";function kk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:i})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(s),()=>i.delete(s)},emit(r,s){n(r);for(let i of[...t.get(r)??[]])try{i(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(kk,"createEv\
ents");var ei=kk(),$o=o((e,t)=>ei.on(e,t),"on"),zn=o((e,t)=>ei.emit(e,t),"emit");function yn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,i=[];e=
i,s&&t(s);let l=o(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}o(yn,"createRegistration");var q="hermretro",Ho="/hermretro",yt="demo",ao={id:yt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ce="hermretro",Bm=`hermes plugins enable ${q}`,Yo=`/settings?tab=plugins&agent=${q}&profi\
le=${Ce}`,Aa="/settings?tab=providers",Qo=`/capabilities?tab=plugins&plugin=${q}`,we="HermRetro";function Sa(e="accounts",t=Ce,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:provid\
ers",agentProfile:t,pview:e});return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(Sa,"providerSettings");var ge=Object.freeze({asset:`plugin.${q}.asset`,asset_info:`plugin.${q}.asset_info`,asset_restore:`plugin.${q}.asset_restore`,assets:`plugin.${q}.assets`,benchmark:`plugin.${q}.benchmark`,benchmark_batch_delete:`\
plugin.${q}.benchmark_batch_delete`,benchmark_compare:`plugin.${q}.benchmark_compare`,benchmark_cover:`plugin.${q}.benchmark_cover`,benchmark_export:`plugin.${q}.benchmark_export`,benchmark_keep:`plug\
in.${q}.benchmark_keep`,benchmark_lineup_delete:`plugin.${q}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${q}.benchmark_lineup_save`,benchmark_play:`plugin.${q}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${q}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${q}.benchmark_prompt_save`,benchmark_rate:`plugin.${q}.benchmark_rate`,benchmark_run:`plugin.${q}.benchmark_run`,benchmark_run_start:`\
plugin.${q}.benchmark_run_start`,benchmark_run_stop:`plugin.${q}.benchmark_run_stop`,benchmark_runs:`plugin.${q}.benchmark_runs`,benchmark_setup_save:`plugin.${q}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${q}.benchmark_timeline`,benchmark_transcript:`plugin.${q}.benchmark_transcript`,build:`plugin.${q}.build`,build_restore:`plugin.${q}.build_restore`,builds:`plugin.${q}.builds`,capture_image:`p\
lugin.${q}.capture_image`,captures:`plugin.${q}.captures`,device_install:`plugin.${q}.device_install`,doctor:`plugin.${q}.doctor`,first_run:`plugin.${q}.first_run`,game_build_status:`plugin.${q}.game_\
build_status`,game_delete:`plugin.${q}.game_delete`,game_go_back:`plugin.${q}.game_go_back`,game_image:`plugin.${q}.game_image`,game_inspect:`plugin.${q}.game_inspect`,game_install:`plugin.${q}.game_i\
nstall`,game_jobs:`plugin.${q}.game_jobs`,game_share:`plugin.${q}.game_share`,game_share_setup:`plugin.${q}.game_share_setup`,game_thumb:`plugin.${q}.game_thumb`,game_update:`plugin.${q}.game_update`,
game_updates:`plugin.${q}.game_updates`,games:`plugin.${q}.games`,install:`plugin.${q}.install`,page_art:`plugin.${q}.page_art`,player:`plugin.${q}.player`,plugin_setting:`plugin.${q}.plugin_setting`,
presentations:`plugin.${q}.presentations`,releases:`plugin.${q}.releases`,remove_tools:`plugin.${q}.remove_tools`,reset:`plugin.${q}.reset`,reset_plan:`plugin.${q}.reset_plan`,skins_folder:`plugin.${q}\
.skins_folder`,status:`plugin.${q}.status`,studio_claude_sign_in:`plugin.${q}.studio_claude_sign_in`,studio_profile:`plugin.${q}.studio_profile`}),Rm=ge.asset,Mm=ge.asset_info,Pm=ge.asset_restore,_m=ge.
assets,Tm=ge.benchmark,Im=ge.benchmark_batch_delete,Dm=ge.benchmark_compare,Om=ge.benchmark_cover,Gm=ge.benchmark_export,Lm=ge.benchmark_keep,Fm=ge.benchmark_lineup_delete,jm=ge.benchmark_lineup_save,
zm=ge.benchmark_play,Um=ge.benchmark_prompt_delete,Wm=ge.benchmark_prompt_save,qm=ge.benchmark_rate,$m=ge.benchmark_run,Ea=ge.benchmark_run_start,Hm=ge.benchmark_run_stop,Ym=ge.benchmark_runs,Qm=ge.benchmark_setup_save,
Vm=ge.benchmark_timeline,hd=ge.benchmark_transcript,Jm=ge.build,Xm=ge.build_restore,Zm=ge.builds,ef=ge.capture_image,tf=ge.captures,nf=ge.device_install,ti=ge.doctor,Un=ge.first_run,rf=ge.game_build_status,
ni=ge.game_delete,of=ge.game_go_back,sf=ge.game_image,af=ge.game_inspect,lf=ge.game_install,cf=ge.game_jobs,ri=ge.game_share,lo=ge.game_share_setup,df=ge.game_thumb,gd=ge.game_update,pf=ge.game_updates,
uf=ge.games,Wn=ge.install,mf=ge.page_art,en=ge.player,ff=ge.plugin_setting,Ka=ge.presentations,hf=ge.releases,oi=ge.remove_tools,gf=ge.reset,bd=ge.reset_plan,bf=ge.skins_folder,Ct=ge.status,si=ge.studio_claude_sign_in,
Ca=ge.studio_profile;var Ak=yn(),co,Sk=0,Na,Lt=me(0),Ba=me(0),Vo=new Map,qn=new Map;function xf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(xf,"newDiscovery");function Jo(){try{
return D.state.profile?.get?.()??null}catch{return null}}o(Jo,"activeProfile");var Yt=o(()=>D.activeConnectionId?.()??D.state.connectionId?.get()??null,"ambientConnection");function Be(){let e=Yt(),t=Jo();
if(co?.connectionId!==e||co?.profile!==t){let n=co,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?Vo.set(n.key,s):Vo.delete(n.key)}co=
{connectionId:e,profile:t,key:r,id:++Sk,stamp:Symbol(),discovery:xf(Vo.get(r))},n&&Na?.(n)}return co}o(Be,"routingVisit");var Pa={get:Be,listen(e){let t=D.state.connectionId?.listen?.(e),n=D.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function yf(e,t){Na=t;let n=Ak(e,()=>{let r=co;co=void 0,Na=void 0,Vo.clear();for(let{pending:s}of qn.values())for(let i of s)i();qn.clear(),r&&t(r)});n.add(D.state.
connectionId?.listen?.(Be)),n.add(D.state.profile?.listen?.(Be))}o(yf,"watchRouting");var ft=o(()=>Be().discovery,"currentRouting");function vf({owner:e=Be(),rescan:t=!1}={}){if(e!==Be())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=xf(null,t?0:r,n),Na?.(e),e.discovery}o(vf,"forgetRoute");var xd=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),Ra=o((e,t)=>xd(t?.connectionId??
e.connectionId,Xe(t)??e.profile),"targetRouteKey"),Ma=o((e,t)=>(qn.get(e)?.deletedAt??0)>t,"deletedAfter"),wn=o((e,t,n=0)=>!Ma(Ra(e,t),n),"routeStillPresent");async function yd(e,t,n={},r,s=Lt.get()){
let i=Ra(e,t),l=o(()=>!Ma(i,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=qn.get(i)??{deletedAt:0,pending:new Set};qn.set(i,c);let{promise:d,resolve:p}=Promise.withResolvers();c.pending.
add(p);let u;try{let f=t?D.requestProfile(t,Ct,n,r):D.request(Ct,n,r);u=await Promise.race([f,d])}catch(f){if(l())throw f}finally{c.pending.delete(p),!c.deletedAt&&!c.pending.size&&qn.get(i)===c&&qn.delete(
i)}return{data:u,stillPresent:l,revision:s}}o(yd,"readRouteStatus");function wf(e,t){let n=Be(),r=xd(t?.connectionId??e.connectionId,Xe(t)??Ce),s=qn.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=Lt.
get()+1,qn.set(r,s);let i=o((c,d)=>c?.route&&xd(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Vo)i(d)&&Vo.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();Lt.set(s.deletedAt)}o(wf,"forgetDeletedStudio");var vn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function kf(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ba.set(Ba.get()+1))}o(kf,"setAmbientStudio");function ht(){
let{selection:e,ambientStudio:t}=ft();return e?.profile===Ce?e:t||Jo()===Ce?{route:null,profile:null}:null}o(ht,"studioTarget");var Af=3e4;function Xe(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(Xe,"routeProfile");async function Ek(e,t){if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return[];let n=await D.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(Xe(s)===Ce)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,i)=>r(i)-r(s))}o(Ek,"profileRoutes");async function*Sf(e,t,n){let r=Lt.get(),s=new Set;
for(;t();){let i=Lt.get(),l=await Ek(e,t),c=n?l.filter(d=>Xe(d)===Ce):l.filter(d=>(d?.profile??Xe(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let p=Ra(e,d);if(!s.has(p)){s.add(p);try{let{data:u,stillPresent:f}=await yd(e,d,{},void 0,r),h=n?u?.ok&&u.profile?.is_studio:u&&typeof u=="object"&&"ok"in u;f()&&h&&(yield{data:u,route:d,profile:Xe(
d),stillPresent:f,revision:r})}catch{}if(n&&!Ma(p,r))return}}if(!c.some(d=>Ma(Ra(e,d),i)))return}}o(Sf,"probeRoutes");async function vd(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=vd(e),"resume")}}o(vd,"nextCandidate");function Ef(e,t){return vd(Sf(e,t,!1))}o(Ef,"findRoute");function Kf(e,t){return vd(Sf(e,t,!0))}o(Kf,"readStudioRoute");var Ia=Gt(()=>!0);function be(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(be,"describeRequestError");var Cf=me(
null);function Bf(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Jo(),connectionId:Yt()}}o(Bf,"backendTarget");async function wd(e,t,n,r,s=null,i=null){let l=Bf(
s,i);return t===Ct?{...await yd(e,s,n,r),profile:i,target:l}:{data:s?await D.requestProfile(s,t,n,r):await D.request(t,n,r),profile:i,target:l}}o(wd,"requestBackend");function Ft(e,t={},n){let r=Be(),
s=r.discovery;return Rf(r,s,()=>ft()===s,e,t,n)}o(Ft,"callBackend");function Nf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(Nf,"keepFallbackProbe");async function Kk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Af)return;t.scannedAt=Date.now(),Nf(t,Ef(e,()=>ft()===t))}let s=t.scan,i=await s;if(!n()||!i||!t.scan)return;if(t.scan===s){if(!i.stillPresent()){
Nf(t,i.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}o(Kk,"discoverFallback");async function Rf(e,t,n,r,s,i){let l=t.selection;if(l?.profile===
Ce)try{return await wd(e,r,s,i,l.route,l.profile)}catch(d){if(!be(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await wd(e,r,s,i);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Ct&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!be(d).notLoaded||!n()||!t.selection?.route&&(await Kk(e,t,n,c),!n()))throw d;let p=t.selection;
if(!p?.route)throw d;try{return await wd(e,r,s,i,p.route,p.profile)}catch(u){throw be(u).notLoaded&&n()&&t.selection===p&&(t.selection=null),u}}}o(Rf,"callDiscoveredBackend");async function Ck(e,t,n){
let{data:r,profile:s,target:i,stillPresent:l,revision:c}=await Rf(e,t,n,Ct,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ce){
let p=t.adoption??={first:Kf(e,()=>ft()===t),waiters:0};p.waiters++;let u;try{for(u=await p.first;n()&&u&&!u.stillPresent();)u=await u.resume()}finally{p.waiters--,p.waiters===0&&(t.adoption=null)}if(!n())
return null;if(u?.stillPresent()&&(t.selection?.profile!==Ce&&(t.scan=null,t.selection={route:u.route,profile:Ce}),t.selection.route===u.route))return{data:{...u.data,via_profile:Ce,doctorTarget:Bf(u.
route,Ce)},stillPresent:u.stillPresent,revision:u.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}o(Ck,"fetchStatus");var kn=[q,"status"],
po=[q,"doctor"],Nk=yn(),_a;function kd(e,t){return!t?.doctorTarget||wn(e,t.doctorTarget.route,t.routeRevision)}o(kd,"statusTargetPresent");function Ad(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Ad,"statusMatchesSelectio\
n");function Mf(e){yf(e,n=>{_a?.cancelQueries({queryKey:kn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),Nk(e,()=>{_a=void 0}).add(Lt.listen(()=>{_a?.invalidateQueries(
{queryKey:kn,predicate:o(({queryKey:n,state:r})=>!kd({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Mf,"startBackend");function Ta({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Ta,"cancelQuery");async function Bk(e,t,n){let r=Be();if(r.profile!==t||r.connectionId!==n)return Ta(e),null;let s=r.discovery,i=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=i?.promise,c=o(()=>ft()===s&&(!l||i.promise===l&&i.state.fetchStatus==="fetching"),"current");for(;c();){let d=await Ck(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(Bk,"fetchStatusForQuery");async function ii(e,t,n){
if(!t())return Ta(e),null;try{let r=await n();return t()?r:null}finally{t()||Ta(e)}}o(ii,"fetchWhileCurrent");async function Rk(e,t){if(e?.route)return D.requestProfile(e.route,ti,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return ii(t,()=>e.profile===Jo()&&e.connectionId===Yt(),()=>D.request(ti,{},6e4))}o(Rk,"fetchDoctor");function Sd(e,t=Jo()){let n=e?.doctorTarget;return{queryKey:[
...po,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>Rk(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Sd,"doctorQueryOptions");function Mk(e,t,n){let r=o(({state:i})=>Math.max(i.dataUpdatedAt,i.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:kn}).filter(({queryKey:i})=>i[3]===t&&i[4]===n).sort((i,l)=>r(l)-r(i))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(Mk,"lastStatu\
s");function Pf({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0}){let s=Fe();T(()=>{_a=s},[s]);let i=le(D.state.gateway);le(D.state.connectionId??Cf),le(D.state.profile??Cf),le(Lt);let l=Be(),{connectionId:c,
profile:d}=l,p=le(D.state.focusedSessionId),u=i==="open",f=o(()=>l===Be(),"isCurrentGateway"),h=[...kn,p??null,d,c],g=Ee({queryKey:h,queryFn:o(w=>Bk(w,d,c),"queryFn"),enabled:n&&u,refetchInterval:e?4e3:
3e4,staleTime:2e3,placeholderData:o(()=>Mk(s,d,c),"placeholderData"),retry:!1}),b=g.data,x=!!b?.ok,y=b?.doctorTarget,A=o(()=>f()&&n&&u&&x&&!g.isError&&kd(l,b)&&(!y||Ad(l,y)&&(b.routeVisit===l.stamp||!!y.
route)),"canOpenPlayer"),v=!!(y&&kd(l,b)&&(y.route||y.connectionId===c&&y.profile===d)),K=Ee({...Sd(g.data,d),enabled:n&&r&&u&&x&&!g.isError&&v,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
k="checking";return u?g.isError?k=be(g.error).notLoaded?"unavailable":"failed":g.data&&!g.data.ok?k="error":x&&(k="ok"):k="offline",{backend:k,canOpenPlayer:A,connected:u,doctor:K,gateway:i,isCurrentGateway:f,
status:g,statusKey:h}}o(Pf,"useBackend");async function gt(e,t={},n){let r=ft().selection?.route;return r?D.requestProfile(r,e,t,n):D.request(e,t,n)}o(gt,"callStudio");function Da(e,t){let n=Be();return r=>n!==
Be()||!t()?(Ta(r),null):gt(en,{id:e},3e4)}o(Da,"studioPlayerRequest");async function Ed(e=gt,{catalog:t=!1}={}){let n=await e(uf,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Ed,"readGamesShelf");async function Ge(e,t={},n,r){let s=ht();if(!s)throw new vn;return s.route?r?D.requestProfile(s.route,
e,t,n,r):D.requestProfile(s.route,e,t,n):D.request(e,t,n)}o(Ge,"callStudioOnly");function Ve(e,t){let{message:n,notLoaded:r}=be(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Ve,"studioError");function je(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(je,"stored");function ve(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(ve,"remember");var ai=null;function _f(e){return ai=e,()=>{ai===e&&(ai=null)}}o(_f,"lendGo");async function Cd(e,t){try{return await D.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Cd,"insertText");
async function Pk(e,t,n,r){let s=o(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await s(i),!r())return!1;if(await Cd(t,n))return!0}return!1}o(Pk,"insertWhenMount\
ed");function Oa(e,t){return{target:{profile:e?Ce:null,chatRoute:e},canUseBackend:t}}o(Oa,"studioChat");var Kd=o(()=>D.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function Nd(e,t,{
fresh:n=!1,target:r=ht(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);D.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await Cd(null,t)){Kd();return}if(!s())return;
let c=D.state.focusedSessionId.get();if(c&&await Cd(c,t)){Kd();return}}if(!s())return;if(typeof D.newChat=="function")try{if(await(i?D.newChat(r.chatRoute??i):D.newChat()),await Pk(e,"new",t,s)){Kd();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);D.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(Nd,"sendPromptToChat");var Nt=o(e=>!!e&&e.id!==yt&&e.source!==!0,"chatless");function An(e,t,n=null,r=()=>!0){if(r()){if(t.id===
yt)return n?Nd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Nt(t)){if(n&&zn("games.chatPromptRequested",{game:t,prompt:n}),ai){ai("build",t.id);return}ve(e,"page","build")&&ve(e,"buildSelected",t.id),D.
navigate(Ho)}}}o(An,"openGameChat");var Tf=5e3,If="modelCatalogs",_k=4,Bd=new Map,Rd=null,li=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ga=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Md=o((e,t)=>Ga(e).find(n=>n?.slug===
t.slug),"rowOf");function Df(e){Rd=e??null,Bd.clear()}o(Df,"keepCatalogs");function Of(){let e=je(Rd,If);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Of,"saved");var Gf=o(e=>Bd.get(e)??{providers:Of().
find(([t])=>t===e)?.[1]},"settledOn");function Lf(e,t){let n=li(e),r=li(t);if(n.every(i=>r.includes(i)))return t;let s=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Lf,"keepListed");function Tk(e,t){let n=Gf(e),r=Ga(t).map(s=>s.total_models>li(s).length?Lf(Md(n,
s),s):s).map(({slug:s,models:i,capabilities:l})=>({slug:s,models:i,capabilities:l}));Bd.set(e,{providers:r}),ve(Rd,If,[...Of().filter(([s])=>s!==e).slice(1-_k),[e,r]])}o(Tk,"settle");var Ik=o((e,t)=>Ga(
t).length?{...t,providers:t.providers.map(n=>Lf(Md(e,n),n))}:t,"keepModels"),Dk=o((e,t)=>Ga(t).some(n=>li(Md(e,n)).some(r=>!li(n).includes(r))),"leavesOut");function La(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),i=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),p=d&&d.source===l?d:{answer:Gf(l),since:null},u=await r(),f=p.since!==null,h=f&&c-p.
since<Tf;return f&&!h&&!Dk(p.first,u)?(s?.promise===i&&Tk(l,u),{answer:u,source:l,since:null}):{answer:Ik(p.answer,u),source:l,since:h?p.since:Date.now(),first:h?p.first:f?null:u}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Tf:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(La,"catalogRead");var Bt=me(null),Fa=new Set,ci=new Map;function ja(e,t=()=>{}){let n=[...Fa].map(i=>i()).filter(Boolean),r=o(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{s&&(s=!1,i.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(ja,"afterSaves");var Et=o((e,t=()=>{})=>{if(Bt.get()!==e&&!ci.has(e)){let n=o(s=>()=>{ci.delete(e),s()},
"settled"),r=ja(n(()=>Bt.set(e)),n(t));r&&ci.set(e,r)}},"claimLive"),Qt=o(e=>{ci.get(e)?.(),ci.delete(e),Bt.get()===e&&Bt.set(null)},"releaseLive"),Xo=o((e,t)=>Bt.get()===e?ja(t):t(),"leaveLive");var Zo=me({});function Ff({gameId:e,...t}){Zo.set({...Zo.get(),[e]:t})}o(Ff,"notePresented");function jf(e=null,t=void 0){let n=me(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Ge(
Ka,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(be(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:Zo.get(),since:n,
capture:s,startedChat:e}}o(jf,"selectionState");async function Pd(e,t){let n=jf(e,t);return await n.capture(),n}o(Pd,"playerSelection");function zf(){let e=me(jf()),t=me(null),n=null,r=o(i=>Xo(`build:${t.
get()}`,i),"leave"),s=o((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(i){let l=i?Pd():null;if(n=l,l){let c=await l;n===l&&s(c,i)}}}}
o(zf,"createBuildPlayerVisit");var Uf=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var Wf=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var qf=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var $f=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var _d={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},te="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",Ue="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var Hf="96px",Yf=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${Hf}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Hf}) +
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
var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:grid;font:700 18px ${te};justify-content:center;width:100px}.cs-b-shelf-more:\
hover,
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var es=[],Td=new Set,Qf=o(()=>{for(let e of Td)e()},"changed");function Id(){return es.length?es[es.length-1].id:null}o(Id,"wantedBackground");function Vf(e){return Td.add(e),()=>Td.delete(e)}o(Vf,"on\
BackgroundChange");function yr({id:e}){return ue(()=>{let t={id:e};return es.push(t),Qf(),()=>{es.splice(es.indexOf(t),1),Qf()}},[e]),null}o(yr,"Background");var ts=me(null);function di(e,t){if(e!==Be())return;let n=ts.get();t?.length?(n?.owner!==e||JSON.stringify(t)!==JSON.stringify(n.ids))&&ts.set({owner:e,ids:t,token:Symbol()}):n&&ts.set(null)}o(di,"rec\
ordProviders");function ns(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let s=e.filter(i=>i.is_user_defined&&
i.aliases?.includes(t));return s.length===1?s[0]:null}o(ns,"confirmedProvider");function Jf(e,t){if(!t||t.owner!==Be())return e;let n=Array.isArray(e?.providers)?e.providers:[],r=new Map(t.ids.map(l=>[
l,ns(n,l)])),s=new Set(r.values()),i=n.filter(l=>s.has(l));return{...e,providers:i,resolved:r,token:t.token}}o(Jf,"selectedCatalog");function Dd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;
if(!e?.resolved)return!0;let n=e.resolved.get(t.provider)??e.providers.find(r=>r.slug===t.provider);return n?.authenticated&&n.models?.includes(t.model)}o(Dd,"allowedDraft");function Xf(e,t){let n=ts.
get();if(!(!n&&!e?.token)&&(n?.owner!==Be()||n.token!==e?.token||!Dd(e,t)))throw new Error("Choose an available model from your selected providers.")}o(Xf,"requireDraftRoute");var Zf=o(()=>ht()?.route?.connectionId??Yt(),"answering");function vr(e,t=!0,n={}){let r=le(ts),s=le(D.state.gateway);le(Lt),le(Ba);let i=ht(),l=Zf(),c=La(Fe(),[q,"models",l,e??"profile"],()=>l,()=>Ge(
"model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),d=Ee({...c,queryFn:o(u=>ii(u,()=>Zf()===l,c.queryFn),"queryFn"),enabled:t&&s==="open"&&!!i,staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1,...n}),p=pe(()=>e?d.data:Jf(d.isError||d.isPending?null:d.data,r),[e,d.data,d.isError,d.isPending,r]);return!e&&r?.owner===Be()?{...d,data:p}:d}o(vr,"useModelOptions");var Ok="/settings?tab=providers";function Gk(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(Gk,"noProviderReady");function eh(){
let e=vr(null,!0,{refetchOnMount:"always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!Gk(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(F,{name:"\
warning",size:14}),m("span",{className:"cs-grow",children:[a("b",{children:`No model provider is signed in for the ${Ce} profile yet.`}),` ${we} needs one to answer. Your idea stays here until you sen\
d it.`,` In Settings › Providers, check that “Applies to” is ${Ce}.`]}),m(z,{onClick:o(()=>D.navigate?.(Ok),"onClick"),size:"sm",variant:"outline",children:[a(F,{name:"settings-gear",size:14}),"\
Open provider settings"]})]})}o(eh,"ProviderNotice");var th="buildStartWith",uo=me(!1),Od=null,nh=null;function rh(e){nh=e}o(rh,"setStartPlanListener");function oh(e){Od=e??null;try{uo.set(Od?.storage?.get(th,null)==="plan")}catch{}}o(oh,"restoreStartPl\
an");function sh(){let e=o(t=>{uo.set(t),ve(Od,th,t?"plan":"build"),nh?.(t)},"choose");return[le(uo),e]}o(sh,"useStartPlan");var $n=me({idea:"",plan:!1,rev:0}),pi=me(!1),ih="buildNewGame",Gd=null,Lk=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function Fk(e){
ve(Gd,ih,e.idea||e.plan!==uo.get()?{idea:e.idea,plan:e.plan}:null)}o(Fk,"save");function ah(e){Gd=e??null,oh(e),rh(t=>{$n.get().idea||ui({plan:t})});try{let t=Gd?.storage?.get(ih,null);$n.set({...Lk(t&&
typeof t=="object"?t:{plan:uo.get()}),rev:$n.get().rev})}catch{}}o(ah,"restoreNewGameDraft");function ui(e){let t=$n.get(),n={...t,...e,rev:t.rev+1};$n.set(n),Fk(n)}o(ui,"editNewGameDraft");function lh(e){
$n.get().rev===e&&ui({idea:"",plan:uo.get()})}o(lh,"clearNewGameDraft");var jk=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function za({draftFocus:e,onStart:t,picker:n=null,updating:r=!1}){let s=le($n),i=s.idea,l=s.plan?"plan":"build",c=o(g=>ui({idea:g}),
"setIdea"),d=o(g=>ui({plan:g==="plan"}),"setMode"),p=le(pi),u=L(null);ue(()=>{let g=u.current;g&&(g.style.height="auto",g.style.height=`${Math.min(Math.max(g.scrollHeight,66),220)}px`)},[i]),ue(()=>{let g=u.
current;if(!(!g||!e)){if(e.current){let{start:b,end:x,direction:y}=e.current;e.current=null,g.focus(),g.setSelectionRange(b,x,y)}return()=>{!t&&g.ownerDocument.activeElement===g&&(e.current={start:g.selectionStart,
end:g.selectionEnd,direction:g.selectionDirection})}}},[]);let f=o(async()=>{if(!t||pi.get()||!i.trim()||r)return;let{rev:g}=$n.get();pi.set(!0);try{await t({idea:i,name:"",plan:l==="plan"})===!0&&lh(
g)}finally{pi.set(!1)}},"start"),h=o(g=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.key)){g.preventDefault();let b=l==="build"?"plan":"build";d(b),g.currentTarget.parentElement?.querySelector(
`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:["What are we ",a("span",{className:"cs-accent",children:"\
making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:p,onChange:o(g=>c(g.target.value),"onChange"),onKeyDown:o(g=>{g.key==="Enter"&&!g.shiftKey&&
!g.nativeEvent?.isComposing&&(g.preventDefault(),f())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:u,rows:3,value:i}),m("div",{className:"\
cs-b-comp-row",children:[n,a("span",{className:"cs-grow"}),a("button",{"aria-label":l==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:!t||p||r||!i.trim(),onClick:o(()=>{f()},
"onClick"),title:t?r?"hermretro is updating. You can start in a moment.":l==="plan"?"Start planning":"Start building":"Installing game tools",type:"button",children:[a(F,{name:"arrow-up",size:14},"ico\
n"),a("span",{className:"cs-sr",children:p?"Starting…":"Start"},"label")]})]})]}),t&&a(eh,{},"providers"),a("div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:jk.map(
g=>m("button",{"aria-checked":l===g.id,className:l===g.id?"cs-b-opt on":"cs-b-opt","data-mode":g.id,onClick:o(()=>d(g.id),"onClick"),onKeyDown:h,role:"radio",tabIndex:l===g.id?0:-1,type:"button",children:[
a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:g.title}),a("span",{children:g.text}),a("em",{children:g.ends})]})]},g.id))})]})}o(za,"BuildNewGame");function Ua(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Ua,"backgroundOf");var zk=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,Uk=/^#[0-9a-f]{6}$/i;var wr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),mi=o(e=>typeof e=="string"&&e.length<=4e6&&zk.test(e)?e:"","cleanImage"),ch=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&Uk.test(t)):null,"cleanColors");function dh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[wr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:wr(
n,600)]))}o(dh,"cleanMetadata");function Wk(e,t){let n=ch(e?.colors),r=ch(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:wr(e?.id,200),name:wr(e?.name,120),role:wr(e?.role,40),
metadata:dh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:mi(e?.image)}}o(Wk,"cleanMark");var Ld=o(e=>Array.isArray(e)?e.slice(0,20).map(Wk).filter(t=>t.id):[],"cleanMarks");function ph(e){
return{target:{name:wr(e?.target?.name,120),role:wr(e?.target?.role,40),metadata:dh(e?.target?.metadata)},note:wr(e?.note,2e3),image:mi(e?.image)}}o(ph,"cleanNote");var uh={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},mh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},fh=o(e=>Object.hasOwn(mh,e)?mh[e]:e.length===1?e.toUpperCase():e,"cap"),qk=new Set(["shift","control","alt","meta","tab","escape"]);function Fd(e){
let t=new Map;for(let[r,s]of Object.entries(uh)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!qk.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(uh).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(fh(r));for(let[r,s,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}o(Fd,"bindingsFor");var hh=Fd(),fi=hh.buttons;function gh(e,t=hh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?fh(n):null}
o(gh,"gameKey");var it=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Rt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),eM=Object.freeze(["full","screen","device"]),tM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),mo=160,tn=144,bh=850/1440,xh=.621177;var Hk="input, textarea, select, [contenteditable]",Yk="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",Qk="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",yh=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),Vk=2500;function Jk(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Ua(e.parentElement,getComputedStyle).css,ink:t.color}}o(Jk,"appColours");function Xk({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(Xk,"themeCss");function jd(e,t){let n=e.target;return!gh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(Hk)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(Yk):!e.key.startsWith("Arrow")||!n?.closest?.(Qk)}o(jd,"forwardsGameKey");function Sn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:i=null}){let[l,c]=B(!1),[
d,p]=B(yh),[u,f]=B([]),h=L(new Map),g=L(0),b=L({}),x=L(),y=L(!s),A=L(!1),v=L(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let K=Me(N=>{try{t.current?.contentWindow?.postMessage(N,"*")}catch{}},
[]),k=Me((N,G={})=>K({cs:"cmd",...G,type:N}),[]),w=Me(()=>k(b.current.visible?it.RELEASE:it.HOLD),[]),C=L(""),R=Me(N=>{let G=t.current?Xk(Jk(t.current)):"";G&&!(N&&G===C.current)&&(C.current=G,k(it.THEME,
{css:G}))},[]),M=Me(()=>{for(let{key:N,code:G}of v.current.values())k(it.KEY,{key:N,code:G,down:!1});v.current.clear()},[]),E=Me(()=>{x.current=void 0,p(yh),f([]),v.current.clear(),A.current=!1;for(let N of h.
current.values())N();h.current.clear()},[]);T(E,[i,E]),T(()=>{if(!s)return;let N=o(G=>{y.current=!!(s.current&&G.target&&s.current.contains(G.target)),y.current||M()},"arm");return window.addEventListener(
"pointerdown",N,!0),window.addEventListener("focusin",N,!0),()=>{window.removeEventListener("pointerdown",N,!0),window.removeEventListener("focusin",N,!0)}},[]);let S=Me((N,G,I=Vk)=>new Promise(j=>{let $=++g.
current;h.current.set($,(V=G)=>j(V)),k(N,{id:$}),e.setTimeout(()=>{h.current.has($)&&(h.current.delete($),j(G))},I)}),[]);T(()=>{let N=o((j,$)=>{let V=h.current.get(j);V&&(h.current.delete(j),V($))},"\
answer"),G={[Rt.LISTENING]:j=>{E(),A.current=j.saves===!0,w(),R(!1)},[Rt.FOCUS]:j=>c(!!j.value),[Rt.SNAP]:j=>N(j.id,mi(j.url)),[Rt.STATE]:j=>{R(!1),x.current=Fd(j.controls),p({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!j.paused,muted:!!j.muted,annotating:!!j.annotating,recording:!!j.recording})},[Rt.MARKS]:j=>f(Ld(j.marks)),[Rt.TAKEN]:j=>N(j.id,{image:mi(j.image),marks:Ld(j.marks)}),
[Rt.FLUSHED]:j=>N(j.id,j.kept===!0),[Rt.NOTE]:j=>{b.current.onAnnotate?.(ph(j))},[Rt.LOG]:j=>j.level==="error"&&console.warn("[Chromatic player]",String(j.text??"").slice(0,500))},I=o(j=>{let $=t.current,
V=j.data;$&&j.source===$.contentWindow&&V&&typeof V=="object"&&G[V.cs]?.(V)},"onMessage");return window.addEventListener("message",I),()=>window.removeEventListener("message",I)},[]),T(()=>{if(!n)return;
let N=o(G=>{let I=G.type==="keydown",j=G.code||G.key,$=v.current.get(j);if(!I&&$){v.current.delete(j),k(it.KEY,{...$,down:!1});return}!t.current||!y.current||!jd(G,x.current)||(G.preventDefault(),G.repeat||
(I&&v.current.set(j,{key:G.key,code:G.code}),k(it.KEY,{key:G.key,code:G.code,down:I})))},"forward");return window.addEventListener("keydown",N),window.addEventListener("keyup",N),window.addEventListener(
"blur",M),()=>{window.removeEventListener("keydown",N),window.removeEventListener("keyup",N),window.removeEventListener("blur",M),M()}},[n]),T(()=>{if(typeof MutationObserver!="function")return;let N=new MutationObserver(
()=>R(!0));return N.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>N.disconnect()},[]),T(w,[n,i]),T(()=>{let N=o(()=>A.current?
{kept:S(it.FLUSH,!1),resume:o(()=>k(it.RESUME),"resume")}:null,"save");return Fa.add(N),()=>Fa.delete(N)},[]);let O=Me(N=>k(it.PRESS,{action:N}),[]),_=Me(()=>S(it.SNAP,""),[]),P=Me(()=>S(it.MARKS_TAKE,
null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:O},marks:u,snap:_,send:k,press:O,takeMarks:P}}o(Sn,"usePlayerBridge");function Zk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:i}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,i){
if(n(r),typeof s!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(Zk,"createSlots");var zd=Zk();
function kr({name:e,props:t={},slots:n=zd}){let r=n.contributions(e);return r.length?r.map((s,i)=>a(s,{...t},`${e}:${i}`)):null}o(kr,"Slot");var vh="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Ye({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:vh,pathLength:100}),a("path",{className:"run",d:vh,pathLength:100})]}),a("span",{children:e})]})}
o(Ye,"Working");var qt=Gt(null),Yd=Gt(!1),Hn=new Map,En=new Map,qa=new Set,Ar=new Set,qd=me(0),wh=200,Ud=32*1024*1024,eA=15e3,hi={state:"loading"},kh={state:"none"},Wa=0,Wd=0,$d=!1,Ah=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Hd=o(e=>Hn.get(e)??En.get(e),"findAsset"),Sh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>eA,"expired");function Qd(e){let t=En.get(e);t&&(Wa-=t.bytes,En.delete(e),qa.delete(e))}o(Qd,"dropCac\
hedAsset");function tA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=En.size<wh&&Wa+r<=Ud;if(!(r>Ud||!e.listeners.size&&!s))for(e.bytes=r,En.set(e.
key,e),e.listeners.size||qa.add(e.key),Wa+=r;En.size>wh||Wa>Ud;)Qd(qa.values().next().value??En.keys().next().value)}o(tA,"keepCachedAsset");async function nA(e){let{path:t,version:n,root:r}=e,s=kh;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Ge(Rm,{path:t,root:r,...i?{at:i}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(Hn.get(e.key)===e&&!(!e.listeners.size&&(Hn.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),tA(e);for(let i of e.listeners)i(s)}}o(nA,"loadAsset");
function rA(){for($d=!1;Wd<4&&Ar.size;){let e=Ar.values().next().value;if(Ar.delete(e),!e.listeners.size){Hn.delete(e.key);continue}Wd+=1,nA(e).finally(()=>{Wd-=1,Eh()})}}o(rA,"pumpAssets");function Eh(){
!$d&&Ar.size&&($d=!0,queueMicrotask(rA))}o(Eh,"scheduleAssetPump");function Vd(e,t,n,r){let s=Ah(e,t,n),i=Hd(s),l=Sh(i);if(i?l?(Qd(s),i.result=hi,i.failedAt=0,Ar.add(i)):En.delete(s)&&(En.set(s,i),qa.
delete(s)):(i={key:s,path:e,version:t,root:n,listeners:new Set,result:hi,failedAt:0},Ar.add(i)),Hn.set(s,i),i.listeners.add(r),Eh(),l)for(let c of i.listeners)c(i.result);else i.result!==hi&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||Hn.get(s)!==i||(Ar.delete(i)||i.result!==hi)&&Hn.delete(s)})}}o(Vd,"subscribeAsset");function $a(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of En)n(s)&&Qd(r);for(let[r,s]of Hn)n(s)&&(Hn.delete(r),Ar.delete(s));qd.set(qd.get()+1)}o($a,"forgetAsset");
function Jd(){return le(qd)}o(Jd,"usePutBack");function Mt(e,t){let n=Jd(),r=We(qt),s=We(Yd),i=e?Ah(e,t,r):null,l=i&&!s?Sh(Hd(i)):!1,c=Me(d=>e&&!s?Vd(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Nm(c,()=>i?Hd(
i)?.result??hi:kh)}o(Mt,"useAsset");function Sr(e,t){let n=We(qt),r=Mt(e,t),{state:s,asset:i}=r,l=L(null);ue(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,s,i]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Sr,"useAssetPreview");var Xd=me(!1);function Pt(){return!!Xd.get()}o(Pt,"isUpdating");function Ha(){return!!le(Xd)}o(Ha,"useUpdating");function nn(e){Xd.set(!!e)}o(nn,"setUpdating");var rn="hermretro is updating. You can s\
tart again in a moment.";var Er=o(e=>e.key??e.path,"attachmentKey");function Zd(e,t){let n=new Set(e.map(Er));return[...e,...t.filter(r=>!n.has(Er(r)))]}o(Zd,"mergeAttachments");var Kh=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ep=new Set(["openai-codex","openai-api"]),fo=o((e,t)=>ep.has(e)&&t?.fast===!0,"hasFastMode"),gi=o((e,t)=>({model:t.model,provider:t.provider,...e&&!fo(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var bi="chromatic_present_game",ho="chromatic_rom_build",Ch=new Set([ho,"chromatic_web_preview"]),Ya="chromatic_build_report",Kr="delegate_task";var Qa=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],np="async_delegation_complete",oA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Qe=o(e=>typeof e=="string"?e:"","text"),on=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),Yn=o((e,t=220)=>{let n=Qe(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function xi(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(xi,"helperStatus");var Bh=o(e=>e.status!=="working","settled");function sA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(sA,"withTail");
function iA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(iA,"activityOf");function Rh(e={},t,n=Date.now()){let r=t.payload??{},s=Qe(r.subagent_id);if(!s)
return e;let i=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Bh(i))return e;let c=t.type==="subagent.complete",d=c?xi(Qe(r.status),!0):
"working",p=t.type==="subagent.tool"&&Qe(r.tool_name)?{name:r.tool_name,text:Yn(r.tool_preview??r.text,160)}:null,u=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&Yn(r.text)?{text:Yn(r.
text)}:null,f=on(r.duration_seconds),h={id:s,parentId:Qe(r.parent_id)||i?.parentId||null,depth:on(r.depth)??i?.depth??1,goal:Qe(r.goal)||i?.goal||"",model:Qe(r.model)||i?.model||null,delegationId:Qe(r.
delegation_id)||i?.delegationId||null,childSession:Qe(r.child_session_id)||i?.childSession||null,taskIndex:on(r.task_index)??i?.taskIndex??0,taskCount:on(r.task_count)??i?.taskCount??1,status:d,activity:iA(
i?.activity??null,t.type,p,u),tail:p?sA(i?.tail??[],p):i?.tail??[],summary:c&&Yn(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?f:null},g={...e,[s]:h},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Rh,"reduceHelpers");function Mh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let i=Qe(s?.subagent_id),l=r[i];
if(!i||l&&Bh(l))continue;let c=xi(Qe(s.status)),d=on(s.started_at),p=Qe(s.last_tool);r={...r,[i]:{tail:[],activity:p?{name:p,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:Qe(s.parent_id)||l?.parentId||null,depth:on(s.depth)??l?.depth??1,goal:Qe(s.goal)||l?.goal||"",model:Qe(s.model)||l?.model||null,delegationId:Qe(s.delegation_id)||l?.delegationId||null,childSession:Qe(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(Mh,"rosterHelpers");function Nh(e,t){return{
index:on(e.task_index)??t,status:xi(Qe(e.status)||(e.error?"failed":"completed"),!0),summary:Yn(e.summary||e.error,400)||null,duration:on(e.duration_seconds),subagentId:Qe(e.subagent_id)||null,model:Qe(
e.model)||null}}o(Nh,"outcomeOf");var tp=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Ph(e){if(!e||typeof e!="object")return null;let t=tp(e.results),n=Qe(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>Yn(d,400)):[],s=tp(e.refused).map(Nh),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Qe(d)||null):[],l=r.length?r.map(
(d,p)=>p).filter(d=>!s.some(p=>p.index===d)):i.map((d,p)=>p),c=[];return i.forEach((d,p)=>{c[l[p]??p]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:tp(e.units).
map(d=>({delegationId:Qe(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(p=>on(p)!=null):[]})),results:t.map(Nh)}}o(Ph,"delegationOf");var aA={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},lA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,cA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function dA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(dA,"metadataOf");function pA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(cA)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,p=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),u=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:xi(l[2],!0),summary:Yn(p,400)||null,duration:u?Number(u):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:xi(t,!0),summary:Yn(
r,400)||null,duration:s?Number(s):null}]:[]}o(pA,"noticeTasks");function Va(e){return e?.display_kind?e.display_kind===np:oA.test(Qe(e?.text??e?.content))}o(Va,"isHelperNotice");function Ja(e,t=Qe(e?.
text)||Qe(e?.content)){let n=dA(e),r=Qe(e?.display_text)||Qe(n.display_text),s=lA.exec(r.trim()),i=pA(t),l=on(n.task_count)??(i.length||1),d=(on(n.failed_count)??i.filter(u=>u.status==="failed").length)<
l?"done":"failed",p=s?aA[s[1]]??(/Issues/.test(s[1])?d:"failed"):i.length?d:"done";return{delegationId:Qe(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:Yn(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:p,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(Ja,"helperNotice");function Xa(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(Xa,"noticesOf");function Za(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],s=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))s=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??s;return s}o(Za,"noticedTask");var uA=new Set(["added","changed","removed"]),mA=new Set(["passed","failed","not run","blocked","needs review"]),fA=100,hA=9,gA=160,$t=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),rs=o((e,t,n)=>Array.isArray(e)?e.map(r=>$t(r,n)).filter(Boolean).slice(0,t):[],"lines");function rp(e,t,n=null){let r=$t(e,gA);return r?{reason:r,notVerified:rs(t,8,300),notCurrent:$t(n,300)}:null}
o(rp,"normalizeUnfinished");function op(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(op,"mergeUnfinished");function sp(e){if(!e||typeof e!="object")return null;let t=$t(e.title,60),n=$t(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:$t(s?.id,hA),text:$t(s?.text,100),result:mA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,fA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:uA.has(s?.kind)?s.kind:"changed",text:$t(s?.text,140),asset:$t(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:$t(s?.
check,80),question:$t(s?.question,140),works:$t(s?.works,32),issues:rs(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:rs(e.tested,6,100),untested:rs(e.untested,6,100),
checks:r,difficulty:$t(e.difficulty,240),notes:rs(e.notes,3,200),suggestions:rs(e.suggestions,4,60),unfinished:rp(e.unfinished,e.notVerified)}}o(sp,"normalizeReport");var yi=o(e=>`${e.id} · ${e.text}`,
"checkLine");function _h(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(yi)],failed:t.filter(r=>r.result==="failed").map(
yi),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${yi(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(_h,"reportLines");var os=o((e,t)=>String(e??"")===Ya?sp(t):null,"rep\
ortOf");function Kn(e){if(e&&typeof e=="object")return e._multimodal?Kn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(Kn,"toolResultObject");function Ih(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Ih,"toolBuildRef");function Dh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Dh,"jsonValue");function Th(e){let t=Dh(e);return t&&typeof t=="object"?t:null}o(Th,"callArgs");function sn(e,t,n){let r=Th(n);if(t==="to\
ol_call"){let s=Dh(r?.calls??(r?.name?[r]:null)),i=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Th(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(sn,"unwrapCalls");function el(e){let t=Kn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(el,"toolFailed");function bA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(bA,
"engineError");var xA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],yA=16;function go(e){
if(!e||typeof e!="object")return null;let t={};for(let n of xA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,yA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(go,"stepArgs");function tl(e,t,n=!0){let r=Kn(t),s=n&&e===ho?Ih(t,r):null;if(!r&&!s)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),p=String(e??"")===Ya&&i.ok===!0?sp(i.report):null,
u=String(e??"")===bi&&i.ok===!0,f=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===Kr?Ph(i):null;return{error:(c(i.error)??bA(i,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...f.length?{assetPaths:f}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:u?c(i.studio?.note):null,unfinished:u?rp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:p,reportedAt:p&&Number.isFinite(i.reportedAt)&&
i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}o(tl,"stepInfo");function Qn(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(Qn,"withInfo");var nl=me(null),ip=o(()=>nl.get(),"buildShowing"),Cr=me({});function is(e,t){let n=Cr.get();Cr.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(is,"injectBuildDraft");var _e=me({}),rl=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Nr=me(new Set),Ht=new Map,vi=o(e=>Ht.has(e),"isBuildSession"),ss=new Map,Oh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...Qa],as=me(null),ol=o((e,{key:t,id:n,origin:r})=>as.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),sl=o(()=>as.set(null),
"closeHelperPanel"),Gh=o(()=>typeof io=="function"?io():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function ap(){let e=ht()?.route;if(!e||
typeof D.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??Yt(),Xe(e)??"default"]),n=ss.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>D.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{ss.get(t)===r&&ss.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",be(s).message)});ss.set(t,r),await r}o(ap,"retainChatRoute");function il(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(il,"detachedChat");function Lh(){for(let n of ss.values())n.then(r=>r?.()).catch(
()=>{});ss.clear(),Ht.clear();let e=_e.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=il(s);_e.set(n)}}o(Lh,"releaseBuildChats");async function tt(e,t={},n){
let r=ht();if(!r)throw new vn;let{route:s}=r;return s?D.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):D.request(e,t,n)}o(tt,"chatRequest");function Fh(e=[]){let t=new Set(e);for(let[n,r]of Ht)t.
has(r)&&Ht.delete(n);for(let n of t)_e.get()[n]&&Te(n,r=>({...il(r),busy:!1,missing:!0,deleted:!0}))}o(Fh,"forgetDeletedChats");function Te(e,t){let n=_e.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&_e.set({...n,[e]:s})}o(Te,"patchChat");function jh(e,t){return Xf(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&ep.has(e?.provider)?{fast:e.fast}:
{}}}o(jh,"newChatChoice");var zh=new Map;async function al(e,t){let n=_e.get()[e];return n?.runtime?(Te(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Vn(e)):{ok:!1}}o(al,"pic\
kBuildModel");async function Vn(e,{confirmed:t=!1}={}){let n=_e.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Te(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await tt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Te(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Te(e,c=>Qn(c,{model:r.model,provider:r.provider}))}r.effort&&(await tt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Te(e,l=>Qn(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await tt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Te(e,l=>Qn(l,{fast:s}))),Te(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l,f=c&&c!==r?c:null;return f?{...u,heldPick:f}:u});let i=_e.get()[e];return i?.
heldPick&&!i.busy&&Vn(e),{ok:!0}}catch(s){let{message:i}=be(s);return zh.set(e,Date.now()),Te(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:p,...u}=l;return u}),D.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}o(Vn,"applyBuildPick");async function Uh(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=_e.get()[e];if((zh.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await Vn(e)}return{ok:!0}}o(Uh,"settleBuildPick");function Wh(e){Te(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...i}=t;return i})}
o(Wh,"cancelBuildPick");var vA=200;function wA(e){let t=Xa(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Kr&&(r.state==="running"||s&&!s.results.length&&s.started.some(i=>!Za(t,
s,i)))}))}o(wA,"helpersMayRun");async function qh(e){let t=_e.get()[e];if(!(!t?.runtime||!wA(t.items??[])))try{let n=await tt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Te(e,
r=>({...r,helpers:Mh(r.helpers,n.subagents)}))}catch{}}o(qh,"refreshHelpers");async function ll(e,t){let n=_e.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>tt("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>be(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&D.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(ll,"stopHelpers");async function $h(e,t,n=null){let r=_e.get()[e]?.runtime;return r?tt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:vA,...n?{cursor:n}:{}}):
null}o($h,"readHelperTranscript");var kA=new Set(["signature","projection","data","type"]);function lp(e,t){if(Array.isArray(e))e.forEach(n=>lp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))kA.has(n)||lp(r,t)}}o(lp,"nestedReasoning");function AA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let i=typeof s=="string"?s.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(i=>typeof i=="string"&&i.trim())),lp(s,r);return n.join(`

`)}o(AA,"detailsText");function Hh(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(Hh,"displayRows");function Yh(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??AA(n?.reasoning_details)}o(Yh,"storedThough\
t");function cp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(cp,"settledThoughts");function Qh(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(Qh,"thoughtBeforeWords");function SA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(SA,"messageText");function EA(e,t,n,r){if(!e)return null;let{steps:s,finished:i}=e;if(r===s.length){let c=s[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}o(EA,"matchingStep");function Jn(e,t=!1,n=null,r=!1,s=!1){let i=[],l=Hh(n),c=new Map,d=!1,p=null,u=0,f=0,h=null,g=r?new Map:null,b=o(()=>{if(d){let y=i.
findLast(A=>A.kind==="user"&&!A.followup)?.at??null;i.push({kind:"end",status:"complete",at:p,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,A,v,K,k)=>{let w={id:`history-${u++}`,gatewayId:y.
id,name:y.name,args:go(y.args),report:os(y.name,y.args),state:y.name===ho?"unknown":"done",startedAt:A},C=i[i.length-1];return r&&Object.assign(w,{sent:y.args,call:`${K}:${v}`,member:k}),C?.kind==="to\
ols"?C.tools.push(w):i.push({kind:"tools",tools:[w]}),w},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let A=SA(y),v=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,K=v===null?null:v*1e3;if(y.role==="user"){if(!A.trim())continue;if(Va({...y,text:A})){let w=Ja(y,A);b(),i.push({kind:"user",text:w.title,at:K,notice:w});continue}let k=y.display_kind===
"steer";k||b(),i.push({kind:"user",text:A,at:K,followup:k})}else if(y.role==="assistant"){d=!0,s&&i.push({kind:"call",number:++f,at:K,took:K&&h?(K-h)/1e3:null});let k=Yh(y,l);k&&i.push({kind:"thought",
open:!1,held:!0,text:k,at:K}),A.trim()&&i.push({kind:"assistant",open:!1,text:A,at:K});for(let w of Array.isArray(y.tool_calls)?y.tool_calls:[]){let C=w?.id??null,R=w?.function?.name??w?.name,M=g?.get(
C)??0,E=sn(C,R,w?.function?.arguments??w?.args).map((S,O)=>x(S,K,C,M,O));g?.set(C,M+1),C&&c.set(C,{name:R,steps:E,finished:new Set})}}else if(y.role==="tool"){d=!0;let k=y.tool_call_id??null,w=y.name??
y.tool_name,C=c.get(k),R=sn(k,w,y.args),M=A||y.content,E=Kn(M),S=el({result:E}),O=R.length===1&&(!C||C.steps.length===1),_=C?.name==="tool_call"&&R.length===1&&["tool_call","tool"].includes(R[0].name),
P;_&&(O||S)?P=C.steps.filter(N=>!C.finished.has(N)):P=R.map((N,G)=>{let I=EA(C,N,G,R.length)??x(N,K,k,(g?.get(k)??0)-1);return I.args=I.args??go(N.args),r&&(I.sent=I.sent??N.args),I});for(let N of P)N.
finishedAt=K,K&&N.startedAt&&(N.duration=Math.max(0,(K-N.startedAt)/1e3)),O&&typeof k=="string"&&v!==null&&(N.resultCall={id:k,timestamp:v}),M&&(r&&(N.returned=M),N.info=tl(N.name,M,O)??N.info,S?N.state=
"failed":N.state==="unknown"&&(N.info?.buildRef||E?.ok===!0||E?.structuredContent?.success===!0)&&(N.state="done")),C?.steps.includes(N)&&C.finished.add(N);C&&(_||C.finished.size===C.steps.length)&&c.
delete(k)}K&&(p=K),s&&(h=K)}if(t)for(let[y,{steps:A,finished:v}]of c)for(let K of A.filter(k=>!v.has(k)))Object.assign(K,{state:"running",callId:y,turn:null});else b();return i}o(Jn,"historyItems");async function cl(e,t){let n=await Ge(Zm,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(cl,"requestBuildSnapshots");function dl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(dl,"snapshotFor");var KA=400;async function Vh(e){let t=(await tt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(Vh,"thoughtsShown");async function CA(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===ho&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let s=await cl(t,e).catch(()=>!1);return new Set(
r.filter(i=>dl(i,s)))}o(CA,"confirmedBuilds");function Jh(e,t,n,r){return[r.some(s=>s.held)?Vh(n).then(s=>({shown:s,confirmed:new Set})):null,CA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(Jh,"historyAnswers");function Xh(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(i),n()},"done"),s=_e.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,KA);Promise.all(t).then(r)})}o(Xh,"answersSo\
on");function Zh(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(i=>n.has(i))?{...s,tools:s.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:s):e;return t===null?r:cp(r,t)}o(
Zh,"answered");async function eg(e,t){if(!_e.get()[e]?.items.some(r=>r.held))return;let n=await Vh(t);n!==null&&Te(e,r=>({...r,items:cp(r.items,n)}))}o(eg,"settleThoughts");var ls=o(e=>e.items[e.items.length-1],"lastItem");function st(e){let t=ls(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(st,"sea\
lText");function tg(e,t,n,r){let s=ls(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...st(e).items,{kind:t,open:!0,text:n,at:r}]}}o(tg,"appendTe\
xt");function dp(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let i=e.items[s];if(i.kind==="user"&&!i.followup||
i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[s]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(dp,"updateTool");function bo(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(bo,"touched");function NA(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Kr&&r.state==="running"))return!0}return!1}o(NA,"waitsOnHelpers");function wi(e,t){return e.activity===t?e:{...e,activity:t}}o(wi,"withActi\
vity");function cs(e,t,n=Date.now()){let r=st(e).items.map(s=>s.kind==="tools"&&s.tools.some(i=>i.state==="running")?{...s,tools:s.tools.map(i=>i.state==="running"?{...i,state:t==="interrupted"?"stopp\
ed":"done"}:i)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
cs,"endTurn");function pl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(pl,"lostTurns");function ng(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>Va(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(ng,"queuedTurns");var pp=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function rg(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&ls(e)?.kind===
"end"))return e;if(Qa.includes(t.type)){let i=Rh(e.helpers,t,s);return i===e.helpers?e:NA(e)?bo({...e,helpers:i},s):{...e,helpers:i}}switch(t.type){case"message.start":{let i=!e.busy||ls(e)?.kind==="e\
nd",[l,...c]=i?e.queued??[]:[];if(n.display_kind===np){let d=Ja(n);e={...st(e),items:[...st(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...st(e),items:[...st(e).items,d],queued:c}}return{...st(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return st(e);let i=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return i?bo(wi({...tg(e,"assistant",i,s),turnText:(e.turnText??0)+i.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?bo(wi(i?tg(e,"thought",i,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?bo({...e,items:Qh(e.items,String(n.text),s)},s):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.test(i)&&e.busy?bo(wi(e,"compacting"),s):e.
activity==="compacting"&&i==="ready"?wi(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?st(e):{...st(e),items:[...st(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?bo(wi(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&dp(e,n.tool_id,p=>p)!==e)return e;let i=st(e),l=sn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(p=>({id:p.id,callId:n.tool_id,turn:e.turn??null,name:p.name,args:go(p.args),report:os(p.name,p.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=ls(i),d=c?.
kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let i={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return bo(dp(e,n.tool_id,l=>({...l,progress:i})),s)}case"tool.complete":{let i=sn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(p=>({...p,
args:p.args??go(n.args),report:p.report??os(p.name,i[0]?.args),state:el(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(s-p.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:tl(p.name,n.result,(p.gatewayId??p.id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),c=dp(e,n.tool_id,l);return{...c!==
e?c:{...st(e),items:[...st(e).items,{kind:"tools",tools:i.map(p=>l({id:p.id,name:p.name,args:go(p.args),report:os(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&ls(e)?.kind==="end")return e;let i=st(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),cs(i,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===i)?e:{...st(e),waiting:!0,lastEventAt:s,items:[...st(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===
i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=Qn(e,n);if(!Array.isArray(n.pending))return i;let l=pl(n.pending),
c=i.lost??[],p=l.length!==c.length||l.some((u,f)=>u.id!==c[f].id)?{...i,lost:l}:i;return l.length&&p.busy&&n.running===!1?{...p,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:p}case"error":{let i={
...st(e),items:[...st(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?cs(i,"error",s):{...i,busy:!1,waiting:!1}}default:return e}}o(rg,"reduceChat");var Xn=null;function og(){Xn??=new Map}o(og,"startPromptChecks");function sg(){for(let e of Xn.values())clearTimeout(e);Xn=null}o(sg,"stopPromptChecks");function BA(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(BA,"toolRunning");function RA(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),i=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return i.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...i],waiting:i.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(RA,"mergeOpenRequests");async function MA(e,t){if(Xn!==t)return;
t.delete(e);let n=_e.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await tt("session.resume",{session_id:e,omit_messages:!0});if(Xn!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Te(e,i=>{let l=RA(i.unreachable?{...i,unreachable:0}:i,s);return r?.running===!1&&!s.length&&l.busy?cs(l,"complete"):
l}),Xn===t&&!_e.get()[e]?.busy&&_e.get()[e]?.heldPick&&Vn(e)}catch{if(Xn!==t)return;Te(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Xn===t&&_e.get()[e]?.busy&&ds(e,BA(_e.get()[e])?2500:4e3)}}o(MA,"\
checkOpenRequests");function ds(e,t=1200){let n=Xn;n&&!n.has(e)&&n.set(e,setTimeout(()=>{MA(e,n)},t))}o(ds,"schedulePromptCheck");var ki={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function ul(e,t){let n=_e.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>_e.get()[e]?.openId===r,"active");Te(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await ap(),!s())return;let i=await tt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=i?.session_id;l&&Ht.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!_e.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,p=Date.now(),u=Jn(i?.messages,c,i?.display_messages),f=!c&&!n?.items?.length;if(Te(e,g=>({...Qn(g,i?.info),runtime:l,opening:f,unsettled:f,items:g.
failedTurn?[...u,...g.failedTurn]:u,queued:ng(d,p),lost:pl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&ds(e),qh(e);let h=Jh(e,t,l,u);for(let g of h)g.then(b=>{s()&&Te(e,x=>({...x,items:Zh(x.items,b)}))});if(f){if(await Xh(e,h),!s())return;Te(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(i){if(!s())return;let{message:l}=be(i),c=i?.code===4007||/^session not found$/i.test(l.trim());Te(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(ul,"openBuildChat");
async function Ai(e){if(!_e.get()[e]?.opening){for(let[n,r]of Ht)r===e&&Ht.delete(n);Te(e,il),await ul(e)}}o(Ai,"reopenBuildChat");async function up(e,t,n){await ap();let r=jh(t,n),s=await tt("session\
.create",{hidden:!0,source:"gui",...r},6e4),i=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!i||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Ht.set(l,i),Te(i,d=>({...Qn(d,c),runtime:l,title:e,items:[]})),i}o(up,"createBuildChat");async function xo(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:i=null,retryInPlayer:l=!1}={}){if(Pt())return D.notify({kind:"warning",message:rn}),!1;if(!_e.get()[e]?.runtime&&(await ul(e),Pt()))return D.notify({kind:"warning",message:rn}),
!1;let c=_e.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await Uh(e):{ok:!0},p=_e.get()[e];if(i&&(p?.assetChange!==i||!rl(p)))return!1;let u=Date.now(),f=!!p?.runtime,h=!!p?.lost?.length,g=!!p?.busy||h,
b=Gh(),x={kind:"user",text:n,at:u,submission:b,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.info.effort??""}:{},...r.length?{attachments:r}:{}};Te(e,A=>({...A,
busy:f&&!h,activity:f&&!h?"thinking":A.activity,turnStartedAt:f&&!h?A.busy&&A.turnStartedAt?A.turnStartedAt:u:A.turnStartedAt,lastEventAt:u,failedTurn:null,items:[...st(A).items,x]}));function y(A){let v={
kind:"error",text:A};l||(v.resend={text:t,shown:n,attachments:r}),Te(e,K=>{let k=cs({...K,items:[...K.items,v]},"error");return{...k,failedTurn:[{...x,followup:!1},v,k.items.at(-1)]}})}if(o(y,"failed"),
!p?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;ds(e);try{let A=r.
length?`${r.map(Kh).join(`
`)}
${t}`:t,v=await tt("prompt.submit",{session_id:p.runtime,submission_id:b,text:A});g&&(v?.status==="queued"||v?.status==="streaming")&&Te(e,K=>{let k=K.items.findIndex(E=>E.submission===b);if(k===-1)return K;
let w={...K.items[k],followup:!1},C=K.items.filter(E=>E.submission!==b);if(v.status==="queued")return{...K,items:C,queued:[...K.queued??[],w]};let R=C.findIndex((E,S)=>S>=k&&E.kind==="end"),M=R===-1?k:
R+1;return{...K,items:[...C.slice(0,M),w,...C.slice(M)]}})}catch(A){let{message:v}=be(A);return y(v),/not.?found|4007|unknown session/i.test(v)&&Ai(e),!s}return!0}o(xo,"sendBuildChat");async function mp(e){
let t=_e.get()[e];t?.runtime&&await tt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(mp,"stopBuildChat");async function ig(e){let t=_e.get()[e];if(!(!t?.runtime||t.resuming)){if(Pt()){D.
notify({kind:"warning",message:rn});return}Te(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await tt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of pl(s)){if(Pt()){Te(e,c=>({...c,resuming:!1})),D.notify({kind:"warning",message:rn});return}await tt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(s)&&s.some(l=>l?.status==="queued");Te(e,l=>({...l,lost:[],resuming:!1})),i||await xo(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Te(e,r=>({...r,resuming:!1,lostFailure:be(n).message}))}}}o(ig,"resumeBuildChat");async function fp(e,t,n){let r=_e.get()[e];if(!r?.runtime)return;let s=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await tt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!be(l).notLoaded)throw l;if((await tt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=tt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=tt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[ki[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Te(e,d=>({...d,waiting:!1,items:d.items.map(p=>p===t||t.requestId&&p.requestId===t.requestId?{...p,answered:l,answers:c}:p)}))}catch(l){D.notify({kind:"error",
message:`Could not answer Hermes: ${be(l).message}`})}}o(fp,"answerBuildPrompt");function Cn(e){let t=ht();t&&typeof D.openSession=="function"&&D.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>D.notify({kind:"error",message:`Could not open the chat: ${be(n).message}`}))}o(Cn,"openInFullChat");var hp=o(e=>rl(e)&&!e.assetChange,"canSendAssetChange");async function ag(e,t,n,r){if(!hp(_e.get()[e]))return!1;let s={path:r[0].path,text:n};Te(e,u=>({...u,assetChange:s}));let i=!1,l=!1,c=null,d=o(()=>{
let u=_e.get()[e];i||=u.items.at(-1)?.assetChange===s,l||=i&&!u.busy&&!u.opening,!(c===null||c&&!l)&&(p(),c&&$a(s.path),Te(e,f=>({...f,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),p=_e.
listen(d);try{return c=await xo(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(ag,"sendAssetChange");async function lg(e,t,n,r,s,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Ge(Xm,{game:e,...t},6e4)}catch(d){return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${be(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],p=c.backup?` (snapshot ${c.backup})`:"";return D.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${p}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),D.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return D.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return D.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${be(d).message}`}),!0}return D.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(lg,"restoreProjectBuild");function cg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(cg,"ago");function an(e,t=1e3){let[n,
r]=B(()=>Date.now());return T(()=>{if(!e)return;r(Date.now());let s=setInterval(()=>r(Date.now()),t);return()=>clearInterval(s)},[e,t]),n}o(an,"useNow");function ps(e){let t=Math.max(0,Math.round(e/1e3));
if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}o(ps,"spanWords");function Si(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.
floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Si,"clock");function us(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(us,"timeOfDa\
y");function ms({since:e}){let t=an(!!e);return e?Si(t-e):""}o(ms,"Elapsed");function dg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(ms,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(i="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}o(dg,"BuildPill");var PA=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function pg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:i}){let[l,c]=B(!1),[d,p]=B(null),[u,f]=B(null),[h,g]=B(!1),b=L(null);T(()=>{
if(!l){f(null);return}let k=!0;p(null),cl(n.id,r).then(R=>k&&p(R)).catch(()=>k&&p(!1));let w=o(R=>{b.current&&!b.current.contains(R.target)&&c(!1)},"onDown"),C=o(R=>{R.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",w),window.addEventListener("keydown",C),()=>{k=!1,window.removeEventListener("mousedown",w),window.removeEventListener("keydown",C)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(k=>({build:k,snapshot:dl(k,d),key:k.key})),A=y.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(y.map(k=>k.snapshot?.
id)),K=[];for(let k of Array.isArray(d)?d:[]){let w=String(k.id),C=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,R=k.reason==="before-restore"||Number.isFinite(k.backup?.at),M=Number.isFinite(
k.backup?.at)?k.backup.at:k.at,E=new Date(M);(R||C&&!v.has(w))&&Number.isFinite(M)&&Number.isFinite(E.getTime())&&K.push({key:`snapshot:${w}`,snapshot:{id:w},at:M,savedAt:PA.format(E),backup:R})}return y.
push(...K.sort((k,w)=>w.at-k.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(z,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[a(F,{name:"history",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(F,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),y.length?a("div",{className:"cs-b-sw-list",children:y.map(({build:k,snapshot:w,key:C,savedAt:R,
backup:M})=>{let E=k===x,S=k===A,O=!k||k.state!=="failed"&&!(S&&E&&n.state!=="changed"),_=w?.id===u?.snapshot.id&&w?.buildRef===u?.snapshot.buildRef,P=k?.title??(M?"Before-restore backup":"Saved snaps\
hot"),N=k?`build #${k.n}`:`${P.toLowerCase()} from ${R}`,G=k?[k.endAt?us(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":S?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):M?`${R} · ${w.id}`:R;return m("div",{className:E?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`\
cs-b-bn${k.state==="failed"?" bad":E?"":" old"}`,children:`#${k.n}`}):a(F,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:G})]}),u?.key===
C?m("span",{className:"cs-b-brow-acts",children:[a(z,{"aria-label":h?"Restoring…":`Restore ${N}`,disabled:h||t||!_||!O,onClick:o(async()=>{g(!0);try{await i(w,N,k?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:h?"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(z,{disabled:h,onClick:o(()=>f(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[k?a(z,{onClick:o(()=>{c(!1),s(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,O?a(St,{label:t?`Wait until ${we} finishes`:w?`Put the game back to ${N}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(z,{disabled:t||h||!w,onClick:o(
()=>f({key:C,snapshot:w}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),a("p",{className:"cs-b-sw-foot",children:u?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(pg,"BuildsMenu");var ml=new Map,Ei;function _A(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ei??=new IntersectionObserver(n=>{for(let r of n)ml.get(r.target)?.(r.isIntersecting)}),ml.set(e,t),Ei.
observe(e),()=>{ml.delete(e),Ei.unobserve(e),ml.size||(Ei.disconnect(),Ei=null)}}o(_A,"observe");function fs(e=!0){let t=L(null),[n,r]=B(!1);return T(()=>e&&t.current?_A(t.current,r):void 0,[e]),[t,n]}
o(fs,"useOnScreen");var TA={get:o(()=>null,"get")};function ug(e,t){let n=le(D.state.profile??TA),r=ft().selection?.profile??n,s=e?.imageVersion,i=e?.id,l=Ee({queryKey:[q,"gameImage",r,i,s],queryFn:o(async()=>{let c=await gt(
sf,{id:i,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(ug,"useGameImageQuery");function hs(e,t){return ug(e,t).image}o(hs,"useGameImage");function Br(e){let[t,n]=fs(!!e?.imageVersion),{image:r,pending:s}=ug(
e,n);return[t,r,s]}o(Br,"useVisibleGameImage");function gs({game:e,...t}){let[n,r,s]=Br(e);return a(ln,{...t,image:r,imageRef:n,pending:s})}o(gs,"Cartridge");function ln({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:p=""}){let u=e?.thumb,f=e?.cover,h=L(!1);return h.current||=n,m("button",{"aria-label":i??r,className:p?`cs-cart ${p}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:u?a("img",{alt:f?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:u}):m("span",{className:"ph",children:[r,s&&!n?a("small",{children:s},
"note"):null]})},"slot"),u&&!f?m("span",{className:"nocover",children:[a(F,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(F,{name:"play",
size:22})})},"hov"):null]})}o(ln,"CartridgeButton");function Kt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Kt,"watchSize");function dt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(dt,"formatBytes");var gp=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ki(e){return`Build ${gp(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Ki,"buildPrompt");var bp={gbstudio:"GB Studio",gbdk:"GBDK"},Ci={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function mg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?bp[e.kind]??e.kind??null:null,e.rom?.size?dt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${cg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(mg,"gameMeta");function fg(e){return`The last build of ${gp(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(fg,"fixPrompt");function hg({game:e}){let[t,n]=Br(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(F,{name:e?"game":"sparkle",size:12})})}o(hg,"SwitcherThumb");function gg(e,t,n,r){let s=o((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${we} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?s(l,(Ci[i.state]??Ci.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}o(gg,"switcherEntries");var xp=o(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${we} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),IA=o(e=>(Ci[e.state]??Ci.unbuilt)[1],"libraryWhen");function bg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:p=o(()=>{},"onRequestSeen")}){let[u,f]=B(!1),[h,g]=B("menu");T(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),f(!0),p())},[d?.seq]);let[b,x]=B(""),[y,A]=B(null),v=L(null),K=L(null),k=e.filter(Y=>Y.key!==n),w=k.filter(Y=>Y.state?.waiting).length,C=k.filter(Y=>Y.state?.busy&&!Y.
state?.waiting).length,R=k.some(Y=>Y.state?.unread),M=b.trim().toLowerCase(),E=M?t.filter(Y=>Y.title.toLowerCase().includes(M)):t,S=o(()=>{f(!1),g("menu"),x(""),A(null)},"close");T(()=>{if(!u)return;let Y=o(
()=>[...v.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),X=o(W=>{v.current&&!v.current.contains(W.target)?S():y&&!W.target.closest?.(".cs-b-ctx")&&
A(null)},"away"),H=o(W=>{if(W.key==="Escape")W.preventDefault(),y?A(null):h==="library"?(g("menu"),x("")):(S(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(W.key==="ArrowDown"||W.key==="\
ArrowUp"){let ae=Y(),de=ae.indexOf(document.activeElement);W.preventDefault(),ae[(de+(W.key==="ArrowDown"?1:-1)+ae.length)%ae.length]?.focus?.()}},"key");return document.addEventListener("mousedown",X),
window.addEventListener("keydown",H),()=>{document.removeEventListener("mousedown",X),window.removeEventListener("keydown",H)}},[u,h,!!y]),T(()=>{if(u)if(y)v.current?.querySelector?.(".cs-b-ctx button\
:not(:disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Y=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Y.find(X=>X.
getAttribute("aria-current")==="true")??Y[0])?.focus?.()}},[u,h,y?.key]);let O=o(Y=>{S(),s(Y)},"pick"),_=o((Y,X,H)=>{if(!Y.stored)return;let W=K.current?.getBoundingClientRect?.();A({key:Y.key,x:W?X-W.
left:16,y:W?H-W.top:16})},"openMenuAt"),P=y?e.find(Y=>Y.key===y.key):null,N=P?m("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
m("button",{onClick:o(()=>{S(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(F,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!P.
state?.busy,onClick:o(()=>{S(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${we} to finish first`:void 0,type:"button",children:[a(F,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,I=e.filter(Y=>Y.game).map(Y=>Y.title),j=I.length?I.length===1?`${I[0]} is already open above.`:I.length===2?`${I[0]} and ${I[1]} are already open above.`:
`${I.length} games you’re editing are already open above.`:null,$=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>O("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(F,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(F,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(F,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((Y,X)=>m("button",{"aria-current":n===Y.key?"true":void 0,className:`cs-b-game${Y.
state?.waiting?" wait":""}`,onClick:o(()=>O(Y.key),"onClick"),onContextMenu:o(H=>{Y.stored&&(H.preventDefault(),_(Y,H.clientX,H.clientY))},"onContextMenu"),onKeyDown:o(H=>{if(Y.stored&&(H.key==="Conte\
xtMenu"||H.shiftKey&&H.key==="F10")){H.preventDefault();let W=H.currentTarget.getBoundingClientRect();_(Y,W.left+40,W.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(hg,{game:Y.game}),
m("span",{className:"nm",children:[a("b",{children:Y.title}),a("small",{children:Y.sub})]}),xp(Y.state),X<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",X+1]}):null]},Y.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],V=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[a(F,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(F,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:o(Y=>x(Y.target.value),"onChange"),onKeyDown:o(Y=>{Y.key==="Enter"&&E[0]&&(Y.preventDefault(),O(E[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:E.map(Y=>m("button",{className:"cs-b-game",onClick:o(()=>O(Y.id),"onClick"),role:"menuitem",type:"button",children:[a(hg,{game:Y}),m("span",{className:"nm",children:[a("b",{children:Y.
title}),a("small",{children:IA(Y)})]}),a("span",{className:"go",children:"Start editing"})]},Y.id))},"shelf"),E.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:M?"No game by that name.":
"Every game is already open above."},"none"),j?a("p",{className:"cs-b-sw-foot",children:j},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:v,children:[m("button",{"aria-expanded":u,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${u?" open":""}`,onClick:o(()=>u?S():f(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(F,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:o(()=>f(!0),"onClick"),title:k.filter(Y=>Y.state?.waiting).map(Y=>Y.title).join(", "),type:"button",children:`${w} needs you`}):C?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${C} working`]}):R?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,u?m("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:K,role:"menu",children:[...h==="library"?V:$,N]}):null]})}o(bg,"BuildSwitcher");var yp=126,xg=560;function DA(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(DA,"shelfOrder");function OA(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(OA,"labelNote");function GA(e,t,n){let r=Math.max(1,Math.floor((e+26)/yp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(GA,"shelfFit");function yg({entries:e,others:t,onSelect:n,onAll:r}){let s=L(
null),[i,l]=B({width:5*yp,height:xg});T(()=>{let u=s.current?.parentElement;if(!u||typeof ResizeObserver!="function")return;let f=o(()=>l({width:Math.min(u.clientWidth-48,8*yp),height:u.clientHeight}),
"measure");return f(),Kt(f,u)},[]);let c=DA(e);if(!c.length||i.height<xg)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,GA(i.width,c.length,t.length>0)),p=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(u=>m("div",{className:`cs-b-shelf-cart${u.state?.waiting?" wait":""}`,children:[
a(gs,{game:u.game,label:`${u.title}, ${u.sub}`,note:OA(u.game),onClick:o(()=>n(u.key),"onClick"),title:u.title}),m("span",{className:"cap",children:[a("b",{title:u.title,children:u.title}),m("small",{
children:[xp(u.state),u.sub]})]})]},u.key)),p?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${p} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${p}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(yg,"CartShelf");var yo=new Map;function vp(e,t){e===t||!yo.has(e)||(yo.set(t,yo.get(e)),yo.delete(e))}o(vp,"moveKeptState");function Ni(e,t){let[n,r]=B(()=>e!=null&&yo.has(e)?yo.get(e):t);return[n,o(i=>r(l=>{let c=typeof i==
"function"?i(l):i;return e!=null&&yo.set(e,c),c}),"set")]}o(Ni,"useKeptState");var bt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),bs=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),xs=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function fl({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||bt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:a(F,{name:"close",size:10})}):null]})}o(fl,"AttachmentCh\
ip");var ys=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var vg=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),wg=new WeakMap;function Rr(e,t){let n=t?t.join(","):"plain",r=wg.get(e);if(r||(r=new Map,wg.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let i=s.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(p=>parseInt(
String(p).replace("#",""),16));for(let p=0;p<c.length;p+=4){let u=c[p]<<16|c[p+1]<<8|c[p+2];if(u===6684416||c[p]<130&&c[p+1]>215&&c[p+2]<80)c[p+3]=0;else if(d&&vg.has(u)){let f=d[vg.get(u)];c[p]=f>>16&
255,c[p+1]=f>>8&255,c[p+2]=f&255}}i.putImageData(l,0,0)}catch{}return r.set(n,s),s}o(Rr,"paintSheet");function wp(e){return e<16?0:e/2-8}o(wp,"spriteOriginX");function Zn(e,t,n,{width:r,height:s,left:i,
top:l,scale:c,flip:d=!1}){let p=wp(r);for(let u of n??[]){let f=p+(Number(u.x)||0),h=Number(u.y)||0,g=!!u.flipX!==d,b=d?r-f-8:f,x=s-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(x+(u.flipY?16:0))*c),e.
scale(g?-1:1,u.flipY?-1:1),e.drawImage(t,Number(u.sliceX)||0,Number(u.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(Zn,"drawSpriteFrame");function hl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(hl,"spriteAnimations");function vs(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(vs,"spriteFrameMs");function Bi({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:i}=Sr(e.path,e.version);return s==="none"?null:s==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(Mr,{animate:n==="lg",loaded:i})})}o(Bi,"AssetThumb");function LA({loaded:e,animate:t=!1}){let n=L(null),r=vo(e.dataUrl,e),s=e.sprite,i=s.moving?.frames?.length>1?s.moving:null,
l=t&&i?i.frames:null,[c,d]=B(0),p=vs(s.animSpeed);T(()=>{if(!l)return;let b=setInterval(()=>d(x=>(x+1)%l.length),p);return()=>clearInterval(b)},[l?.length,p]);let u=l?l[c%l.length]:s.standing?.tiles,f=l?
!!i.flip:!!s.standing?.flip,h=s.canvasWidth??s.frameWidth??16,g=s.canvasHeight??s.frameHeight??16;return ue(()=>{let b=n.current,x=b?.getContext?.("2d");if(!x||!r)return;let y=4;b.width=h*y,b.height=g*
y,x.imageSmoothingEnabled=!1,x.clearRect(0,0,b.width,b.height);let A=Rr(r,s.palette??null);u?.length?Zn(x,A,u,{flip:f,height:g,left:0,scale:y,top:0,width:h}):x.drawImage(A,0,0,s.frameWidth??h,s.frameHeight??
g,0,0,h*y,g*y)},[r,u,f,h,g,s.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${h} / ${g}`}})}o(LA,"SpriteImage");function Mr({loaded:e,animate:t=!1}){return e.
sprite?a(LA,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}o(Mr,"SheetFrame");function ws({asset:e}){let{state:t,asset:n}=Mt(e.path,e.version);return t==="ok"?a(Mr,{loaded:n}):null}
o(ws,"AssetImage");function kg({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(i=>a(Bi,{asset:i,
fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>s.length?a("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(kg,"AssetStrip");var kp=new WeakMap;
function vo(e,t=null){let[n,r]=B(()=>(t&&kp.get(t))??null);return T(()=>{let s=(t&&kp.get(t))??null;if(r(s),!e||s)return;let i=!0,l=document.createElement("img");return l.onload=()=>{i&&(t&&kp.set(t,l),
r(l))},l.src=e,()=>{i=!1}},[e]),n}o(vo,"useImage");function Ag({image:e,frame:t,scale:n}){let r=L(null);return ue(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let i=s.getContext?.("2d");i&&(s.width=
t.w*n,s.height=t.h*n,i.imageSmoothingEnabled=!1,i.clearRect(0,0,s.width,s.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n))},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}o(Ag,"FrameCanvas");var gl={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Sg=/(^|\s)@([^\s@]{0,40})$/;function Eg({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(i),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(FA,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:gl[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${we} draws them.`}):null]})}o(Eg,"MentionPicker");function ks(e,t){let[n,r]=B(null);return T(()=>{if(!e){r(!1);
return}let s=!0;return Ge(_m,{game:e},2e4).then(i=>s&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(ks,"useProjectAssets");function FA({asset:e}){let{state:t,
asset:n}=Mt(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(Mr,{loaded:n}):null})}o(FA,"AssetTile");function Kg(e,t){vp(`draft:${e}`,`draft:${t}`),vp(`attached:${e}`,`attached:${t}`)}o(Kg,"moveBuildDraft");function bl(e,t,n=""){let r=Cr.get(),s=r[e];Cr.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(bl,"attachToBuild");function Cg({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:i=null,status:l=null,picker:c=null,game:d=null,fresh:p=!1,ask:u=null,review:f=null,draftKey:h=null}){let[g,b]=Ni(
h&&`draft:${h}`,""),[x,y]=Ni(h&&`attached:${h}`,[]),[A,v]=B(null),[K,k]=B(0),w=le(Cr)[i??""]??null,C=L(null),R=ks(A&&d?d.id:null,A?"open":"closed"),M=(A?.query??"").toLowerCase(),E=Array.isArray(R)?R.
filter(N=>!M||String(N.name).toLowerCase().includes(M)||String(N.file??"").toLowerCase().includes(M)).slice(0,8):R===!1?[]:null;T(()=>{w&&!w.used&&(Cr.set({...Cr.get(),[i??""]:{...w,used:!0}}),w.attach?.
length&&y(N=>Zd(N,w.attach)),w.text&&b(N=>N.trim()?`${N.trimEnd()}
${w.text}`:w.text),ys(()=>C.current?.focus?.()))},[w?.seq,i]),ue(()=>{let N=C.current;N&&(N.style.height="auto",N.style.height=`${Math.min(N.scrollHeight,200)}px`)},[g]);let S=o((N,G)=>{let I=d?Sg.exec(
N.slice(0,G??N.length)):null;I?(v({start:(G??N.length)-I[2].length-1,query:I[2]}),k(0)):v(null)},"track"),O=o(N=>{if(!N||!A||t)return;let G=C.current,I=G?.selectionStart??g.length,j=`${g.slice(0,A.start)}${g.
slice(I)}`.replace(/^\s+$/,"");b(j),y($=>Zd($,[{path:N.path,name:N.name}])),v(null),ys(()=>{G?.focus?.(),G?.setSelectionRange?.(A.start,A.start)})},"choose"),_=o(()=>{let N=C.current,G=N?.selectionStart??
g.length,I=g.slice(0,G),j=I&&!/\s$/.test(I)?" @":"@",$=`${I}${j}${g.slice(G)}`;b($),v({start:G+j.length-1,query:""}),k(0),ys(()=>{N?.focus?.(),N?.setSelectionRange?.(G+j.length,G+j.length)})},"openPic\
ker"),P=o(async()=>{let N=g.trim();!N&&!x.length||t||p&&!await r(N,x)||(b(""),y([]),v(null),p||r(N,x))},"send");return u?m("div",{className:"cs-b-comp asking",children:[l,u,e?a("div",{className:"cs-b-\
comp-row",children:[a("span",{className:"cs-grow"},"grow"),a(St,{label:`Stop ${we}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[a("i",{}),a("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,f,A&&d&&!t?a(Eg,{index:K,items:E,onHover:k,onPick:O,query:A.query}):null,x.length?a("div",{className:"\
cs-b-chips",children:x.map(N=>a(fl,{item:N,disabled:t,onRemove:o(G=>y(I=>I.filter(j=>Er(j)!==Er(G))),"onRemove")},Er(N)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>v(null),
"onBlur"),onChange:o(N=>{b(N.target.value),S(N.target.value,N.target.selectionStart)},"onChange"),onKeyDown:o(N=>{if(A&&d){let G=E?.length??0;if(N.key==="Escape"){N.preventDefault(),v(null);return}if(G&&
(N.key==="ArrowDown"||N.key==="ArrowUp")){N.preventDefault(),k(I=>(I+(N.key==="ArrowDown"?1:G-1))%G);return}if(G&&(N.key==="Enter"||N.key==="Tab")&&!N.shiftKey){N.preventDefault(),O(E[Math.min(K,G-1)]);
return}}N.key==="Enter"&&!N.shiftKey&&!N.nativeEvent?.isComposing&&(N.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:C,rows:1,value:g}),m("div",{className:"cs-b-comp-row",children:[d?a(St,{label:"\
Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(z,{"aria-label":"Mention an asset",disabled:t,onClick:_,size:"sm",variant:"ghost",children:["@",a("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,a("span",{className:"cs-grow"}),e?a(St,{label:`Stop ${we}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:P,type:"button",children:[
a(F,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Cg,"BuildComposer");var Pr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],_r=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Tr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Pr,["ultra","Ultra","Maximum reasoning"]]:Pr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Tr,"effort\
Levels");var As=o(e=>Pr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function at(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(at,"modelName");
var Ss=o(e=>{let{name:t,tags:n}=at(e);return[t,...n].join(" ")},"modelTitle"),Ng=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Ir(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(i=>i===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Ir,
"providerMarks");var jA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},zA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},UA=new Map(Object.entries(zA).flatMap(([e,t])=>t.map(n=>[n,e]))),Bg=o(e=>jA[UA.get(String(e??"").toLowerCase())]??null,"providerBrand");var WA=[`${q}-session`,"page-art"];function er(e=null){let{data:t}=Ee({queryKey:WA,queryFn:o(()=>e(mf,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(er,"usePageArt");function xl(e){let t=er()?.logos,n=Bg(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(xl,"useProvider\
Logo");function Vt({slug:e,letters:t,className:n,fallback:r}){let s=xl(e),i=Cm().renderedMode==="dark";return s?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:a("img",{alt:"",draggable:!1,src:i?s.dark:s.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}o(Vt,"ProviderMark");var Mg="buildModel",Ap=me({saves:0,unsaved:null});function qA(e){let t=je(e,Mg);return t&&typeof t=="object"?t:{}}o(qA,"saved");function Ep(e,t){Ap.set({saves:Ap.get().saves+1,unsaved:ve(e,Mg,t)?null:
t})}o(Ep,"saveDraftModel");var $A=o((e,t)=>!e||!_r(e)&&Tr(e).some(([n])=>n===t),"effortAllowed");function Rg({effort:e,...t},n){return e&&$A(n,e)?{...t,effort:e}:t}o(Rg,"withEffort");var yl=o(e=>Array.
isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),vl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.
is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Sp=o((e,t,n)=>vl(e,t)?.capabilities?.[n]??null,"modelCaps"),wl=o((e,t)=>!!(e.model&&e.provider)&&
!t.isPending,"effortReady");function Kp(e,t){let{unsaved:n}=le(Ap),r=vr(null,t),s=n??qA(e),i=[s,r.data].find(u=>Dd(r.data,u)),l=yl(r.data),c=Sp(l,i?.provider,i?.model),d=Rg({...r.data?.resolved&&i!==s?
{}:s,model:i?.model,provider:i?.provider},c);return[d,o(u=>{(u.effort??"")!==(d.effort??"")&&!wl(u,r)||Ep(e,Rg(u,Sp(l,u.provider,u.model)))},"update"),r]}o(Kp,"useDraftPick");function kl(e){let[t,n,r]=Kp(
e,!0),s=pe(()=>yl(r.data),[r.data]),i=vl(s,t.provider)?.slug??t.provider,l=Sp(s,t.provider,t.model);return{pick:t,providers:s,slug:i,caps:l,fastOffered:fo(i,l),effortOpen:wl(t,r),change:o(c=>n({...t,...c}),
"change"),chooseModel:o((c,d)=>n({...t,...gi(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(kl,"useNewChatModel");var wo="*starred",Dr=o((e,t)=>`${e}:${t}`,"starKey");function Pg(e,t,n,r){return pe(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||at(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===wo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Dr(l.slug,c))).map(c=>s(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>s(i,l))}]:[]},[e,t,n,r])}o(Pg,"useModelRows");function _g({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let i=o((l,c,d,p={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${p.className?` ${p.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(wo,"Starred",a(F,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(Vt,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),s?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:a(
F,{name:"add",size:14})}):null]})}o(_g,"ProviderRail");function HA({row:e,mark:t,on:n,many:r,closed:s,starred:i,withProvider:l,onChoose:c,onStar:d}){let p=at(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(F,{name:"check",size:11}):null}):null,a(Vt,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:p.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:p.name}),...p.tags.map(u=>a("span",
{className:"cs-b-mp-tag",children:u},u)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(F,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${p.name}`:`Star ${p.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(F,{name:i?"star-full":"star-empty",size:12})})]})}o(HA,"ModelRow");function Tg({groups:e,
marks:t,head:n,search:r,query:s,setQuery:i,placeholder:l,picked:c,many:d=!1,full:p=!1,stars:u,onChoose:f,onStar:h,empty:g,withProvider:b}){let x=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(F,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:o(y=>i(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(p&&!c(x))&&(y.preventDefault(),f(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?a("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(A=>a(HA,{closed:p&&!c(A),many:d,
mark:t.get(A.provider),on:c(A),onChoose:f,onStar:h,row:A,starred:u.has(Dr(A.provider,A.model)),withProvider:b},Dr(A.provider,A.model)))]):a("p",{className:"cs-faint",children:g})})]})}o(Tg,"ModelList");
var Ri=o(e=>()=>{e(),D.navigate?.("/settings?tab=providers")},"connectProvider");function Al(e){let[t,n]=B(()=>{let s=je(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let i=new Set(t);i.has(s)?i.delete(s):i.add(s),n(i),ve(e,"buildModelStars",[...i])},
"toggle")]}o(Al,"useModelStars");function Sl(e,t,n=null){let[r,s]=B(null),[i,l]=B(""),c=r===wo||e.find(f=>f.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),p=Pg(e,c,d,t);return{activeTab:c,groups:p,
needle:d,openTab:o(f=>{s(f),l("")},"openTab"),query:i,setQuery:l}}o(Sl,"useModelBrowse");function YA({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===wo)return[a("b",{children:"Starred"},"b"),r||
!s?null:a("span",{children:`· ${s}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}o(YA,"listHead");function QA({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===wo?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(QA,"\
listEmpty");function El({browse:e,providers:t,marks:n,stars:r,onStar:s,search:i,picked:l,onChoose:c,onConnect:d,starredNote:p=null,starredEmpty:u,failed:f,known:h,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:A,needle:v,openTab:K,query:k,setQuery:w}=e,C=t.find(R=>R.slug===y)??null;return[a(_g,{marks:n,onConnect:d,onTab:K,providers:t,tab:v?null:y},"rail"),a(Tg,{empty:QA(e,u,f,h),full:x,groups:A,
head:YA(e,C,g,p),many:b,marks:n,onChoose:c,onStar:o(R=>s(Dr(R.provider,R.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&y===wo},"list")]}o(
El,"ModelBrowser");var Cp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Kl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Cp[e.key]&&r.length?r[(s+Cp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}o(Kl,"moveFocus");function Mi(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(i=>{let l=Cp[i.key];if(!l||s)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o(Mi,"radioProps");var VA="Quicker replies. Uses more of your plan";function Ig({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let i=_r(e),l=Tr(e),c=l.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:at(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,p,u],f)=>m("button",{...Mi(l.map(([h])=>h),t.effort,f,h=>h!==t.effort&&s(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:u,type:"button",children:[p,t.effort===d?a(F,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Ig,"EffortColumn");function Dg({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(F,{name:"zap",size:11},"zap"),"Fast"],VA]].map(([c,d,p,u],f)=>a("button",{...Mi(["normal","fast"],t?"fast":"normal",f,h=>h==="fast"!==t&&i(h==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&i(d),"onClick"),role:"radio",title:u,type:"button",children:p},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${we} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(F,{name:"chevron-right",size:11},"go")]})]})}o(Dg,"SpeedBar");var JA=560,XA=500,ZA=440;function eS(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let i=s.getBoundingClientRect();if(i.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=s;break}}return{start:t,end:n,clip:r}}o(eS,"panelArea");function Og({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:p,onCancelConfirm:u,disabled:f=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[x,y]=B(!1),[A,v]=Al(e),K=L(null),k=L(null),w=i?.data,C=pe(()=>yl(w),[w]),R=b?null:w,
M={model:n?.model??t?.model??R?.model??null,provider:n?.provider??t?.provider??R?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},E=pe(()=>Ir(C),[C]),S=vl(C,M.provider),O=S?.
slug??M.provider,_=!!(w&&M.provider&&!S&&Array.isArray(w.providers)),P=S?.capabilities?.[M.model]??null,N=Sl(C,A,S?.slug),G=!N.needle&&N.activeTab===O&&fo(O,P),I=M.model?at(M.model).name:"Default mode\
l",[j,$]=B(null),V=!!(j&&j.width<XA),Y=!!(j&&j.width<ZA);ue(()=>{if(!x||!K.current?.getBoundingClientRect){$(null);return}let W=o(()=>{if(!K.current)return null;let ie=K.current.getBoundingClientRect().
left,{start:ke,end:U,clip:ee}=eS(K.current),re=Math.min(JA,U-ke-24),Ae=Math.max(ke+12-ie,Math.min(0,U-12-ie-re));return $(fe=>fe&&fe.left===Ae&&fe.width===re?fe:{left:Ae,width:re}),ee},"measure"),ae=W(),
de=typeof ResizeObserver=="function"&&ae?new ResizeObserver(()=>W()):null;return de?.observe(ae),window.addEventListener("resize",W),()=>{de?.disconnect(),window.removeEventListener("resize",W)}},[x]),
T(()=>{if(!x)return;N.openTab(null),ys(()=>k.current?.focus?.());let W=o(de=>{K.current&&!K.current.contains(de.target)&&y(!1)},"away"),ae=o(de=>{de.key==="Escape"&&(de.preventDefault(),y(!1))},"key");
return document.addEventListener("mousedown",W),window.addEventListener("keydown",ae),()=>{document.removeEventListener("mousedown",W),window.removeEventListener("keydown",ae)}},[x]),T(()=>{s&&y(!0)},
[s?.message]);let X=o(W=>{y(!1),!f&&(b||W.model!==M.model||W.provider!==O)&&l(gi(M.fast,W),W)},"choose"),H=o(()=>y(!1),"close");return m("div",{className:"cs-b-mp",ref:K,children:[m("button",{"aria-ex\
panded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${_?" warn":""}`,disabled:f,onClick:o(()=>y(!x),"onClick"),title:M.model?`${M.model} · ${S?.name??M.provider??""}`:"Model and \
effort",type:"button",children:[_?a(F,{name:"warning",size:12}):a(Vt,{className:"cs-b-mp-mark",letters:E.get(S?.slug)??Ng(O),slug:O}),a("span",{className:"cs-b-mp-name",children:_?`${M.provider} is si\
gned out`:I}),_?null:a("span",{className:"cs-b-mp-dot",children:"·"}),_?null:a("span",{className:"cs-b-mp-effortname",children:As(M.effort)}),!_&&M.fast?a("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(F,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${we} finishes this turn`,children:"next message"}):null,
a(F,{name:"chevron-down",size:11})]}),x?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${V?" narrow":""}${Y?" tiny":""}`,role:"dialog",style:j?{left:j.left,width:j.width}:
void 0,children:[s?m("div",{className:"cs-b-mp-confirm",children:[a("span",{className:"cs-grow",children:s.message}),a(z,{onClick:p,size:"sm",children:"Use it"}),a(z,{onClick:u,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,m("div",{className:"cs-b-mp-body",children:[a(El,{browse:N,failed:i?.isError,known:!!w,marks:E,narrow:V,onChoose:X,onConnect:Ri(H),onStar:v,picked:o(W=>W.model===M.model&&
W.provider===O,"picked"),providers:C,search:k,stars:A,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Ig,{caps:P,disabled:f||h,narrow:V,onEffort:c,shown:M})]}),
a(Dg,{disabled:f||!!s,fast:M.fast,held:r,narrow:V,onFast:o(W=>d(W,{model:M.model,provider:M.provider}),"onFast"),onManage:Ri(H),speed:G})]}):null]})}o(Og,"ModelPicker");function Gg({ctx:e,stored:t,chat:n,
disabled:r}){let s=vr(n?.runtime??null);return a(Og,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>Wh(
t),"onCancelConfirm"),onConfirm:o(()=>{Vn(t,{confirmed:!0})},"onConfirm"),onEffort:o(i=>{al(t,{effort:i})},"onEffort"),onFast:o(i=>{al(t,{fast:i})},"onFast"),onPick:o((i,l)=>{al(t,{...i,fastOk:fo(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Gg,"ChatModelPicker");function Np({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:i=!1}){return a(Og,{ctx:e,draft:!0,disabled:i,effortLocked:!wl(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(Np,"DraftModelPicker");var Bp={build_report:null,game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to share"],plan_ask:null,plan_progress:null,plan_review:null,playtest:[
"Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting up the Chromatic tools","Set up the Chromatic tools"]};var Lg=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Rp=o((e,t,n="a file")=>r=>{let s=bt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
tS={music:"music",sound:"sound","music sound":"music and sound"},nS=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?tS[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),rS={...Bp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:nS,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Lg(e)} guide`,`Read the ${Lg(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Rp("Writing","Wro\
te"),patch:Rp("Editing","Edited"),read_file:Rp("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=bt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Pi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Bp))t===null&&Pi.add(e);var Mp=new Set(["rom_build","web_build","web_preview","present_game"]),Pp=/\.(png|gif|jpe?g|webp)$/i,
pt=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function _t(e){let t=pt(e.name),n=rS[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(_t,"stepWords");function Fg(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(pt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Fg,"stepDetail");function jg(e,t){return typeof e!="string"||!Pp.test(e)?null:bs(e)?e.replace(/^file:\/\//,""):xs(t,e)}o(jg,"image\
Path");function zg(e,t){return e.state!=="done"||!pt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>jg(n,t)).filter(n=>n&&tr(n)==="Playtest frame")}o(zg,"capturedFrames");function Ug(e,t){
let n=[],r=o(s=>{let i=jg(s,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(Ug,"stepImages");function tr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(tr,"assetKind");var oS=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Wg(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(oS)){let i=s[2].trim().replace(/^file:\/\//,""),l=bs(i)?
i:xs(t,i);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(Wg,"replySegments");function _i(e,t){return e.flatMap(n=>Wg(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:tr(r.path),step:"In th\
e reply",at:n.at??null})))}o(_i,"replyAssets");function sS({asset:e,line:t,onOpen:n,featured:r}){let s=ka(),{state:i,code:l,asset:c}=Sr(e.path,e.version);if(i==="none")return Zs?a(Zs,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(p=>{p.stopPropagation(),n?.(e,
p.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(Mr,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(sS,"ReplyImage");var Jt=xr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=Wg(e.text,t),i=_i(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let p=i.find(h=>h.path===c.path),u=a(sS,{asset:p,featured:r.includes(p.path),line:c.line,onOpen:n},`m${d}`),f=l[l.length-1];f?.images?f.images.
push(u):l.push({images:[u],key:`r${d}`})}else l.push(Zs?a(Zs,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var Or=Gt({aside:null,quiet:!1,tail:null}),Ti=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Levels"],
["build","Build"]],Nn=Object.fromEntries(Ti),ko=["style","title","cover"],Cl="Approved: ",iS=new RegExp(`^${Cl}(${Ti.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest of \
the reviews and build the game\\.)?$`),qg=o(e=>iS.test(e),"isApproval");function $g(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?"q\
uestions":t}o($g,"planStep");var Hg=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function nr(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(nr,"deriveTurns");function Ii(e,t){let n=[],r=[],s=[],i=null,l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.
kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.kind==="tools")for(let R of C.tools){let M=pt(R.name),E=M==="build_r\
eport"&&R.state!=="failed"?R.info?.report??R.report:null;E&&(l=E,c=R.info?.reportedAt??R.finishedAt??R.startedAt??null),!Pi.has(M)&&!(M==="clarify"&&d)&&n.push({type:"step",tool:R})}else C.kind==="cla\
rify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?s.push(C):C.kind==="end"&&(i=C);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let u=n.findIndex(
C=>C.type!=="text"),f=u===-1||u>=p?p:u,h=Math.max(f,n.slice(0,p).findLastIndex(C=>C.type!=="text")+1),g=n.slice(0,f),b=n.slice(h,p),x=[...n.slice(f,h),...n.slice(p)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),y=x.filter(C=>C.type==="step").map(C=>C.tool),A=[],v=[];for(let C of y){let R=zg(C,t),M=new Map;for(let E of Ug(C,t)){let S=A.findIndex(P=>P.path===E),O=lS.test(pt(C.name))&&(S===-1||A[S].
looked);S!==-1&&A.splice(S,1);let _={path:E,version:C.id,kind:tr(E),step:_t(C)[1],at:C.startedAt??null,looked:O};A.push(_),M.set(E,_),!R.length&&!O&&_.kind==="Playtest frame"&&v.push(_)}for(let E of R)
v.push(M.get(E))}let K=y.filter(C=>Mp.has(pt(C.name))),k=K[K.length-1]??null,w=[...y].reverse().find(C=>pt(C.name)==="present_game"&&C.state==="done")??null;return{intro:g.map(C=>C.item),outro:b.map(C=>C.
item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:x,steps:y,prompts:r,errors:s,end:i,assets:A,frames:v,built:K.some(C=>C.state==="done"),buildFailed:k?.state==="failed"?k.info?.error??
"The build failed.":null,buildState:Tp(_p(e)),report:l,reportAt:c,note:w?.info?.note??null,unfinished:op(l?.unfinished,w?.info?.unfinished),running:y.find(C=>C.state==="running")??null}}o(Ii,"turnPart\
s");var aS=new Set(["rom_build","web_build"]);function _p(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)aS.has(pt(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(_p,"lastCompile");function Tp(e){return e?e.state==="done"?"built":e.state:null}o(Tp,"compileState");function Yg(e){return pt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(Yg,"isGameBuild");function Nl(e){let t=[];return e.forEach((n,r)=>{let s=_p(n),i=Tp(s);if(!i)return;let l=null,c=null,d=null,p=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind===
"tools")for(let g of h.tools){pt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:pt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])tr(b)==="Playtest frame"&&(p={path:b,version:g.id,kind:"Playtest frame"})}let u=String(n.user?.text??"").trim(),f=qg(u)?"":u.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(f?f.length>48?`${f.slice(0,47)}…`:f:`Build ${t.length+1}`),endAt:d,unfinished:!!op(l?.unfinished,c),buildRef:Yg(s)?s.info?.buildRef??
null:null,resultCall:Yg(s)?s.resultCall??null:null,thumb:p})}),t}o(Nl,"buildHistory");function Qg(e){let t=Tp(_p(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Mp.has(pt(r.name))))}o(Qg,"turnBuilt");var lS=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Bl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of _i(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Bl,"madeAssets");var cS={failed:"error",stopped:"debug-stop",unknown:"question"},dS=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Ao=xr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:i=!1}){let[l,c]=_t(t),d=t.state==="running",p=Fg(t),u=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(F,{name:cS[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:pt(t.name)}):null,p?a("span",{className:"cs-b\
-tool-detail",title:p,children:p}):null,n.length?a(kg,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:ps(t.duration*1e3)}):null]}),u!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${u}%`}})}):null]})},"StepRow"),dS);var pS=[];function Vg(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(Ao,{assets:pS,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(s(),n.push(a(Jt,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Pi.has(pt(l.name))));return s(),n}o(Vg,"workBlo\
cks");var uS=o(e=>e.name===Kr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),Xg=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(uS):[]),"spawnSteps"),Rl=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),Jg=o((e,t)=>!!Rl(e)&&Rl(e).slice(0,400)===Rl(t).slice(0,400),"sameGoal");function Zg(e,t,n,{found:r=null,task:s=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let p=r&&r.status!==
"working"?r.status:s?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Rl(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:p,activity:p==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(Zg,"helperOf");function mS(e,{live:t,claimed:n,named:r,notices:s}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),p=i?.delegationId??null,u=e.gatewayId??e.id,f=[];for(let g=0;g<d;g++){let b=i?.refused.find(C=>C.index===g)??null,x=i?.results.find(C=>C.index===g)??b,y=i?.subagentIds[g]??
x?.subagentId??null,A=c[g]??"",v=o(C=>y?C.id===y:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?Jg(C.goal,A):C.taskIndex===g):(C.taskIndex==null||C.taskIndex===g)&&Jg(C.goal,A)),"matc\
hes"),K=b?null:t.find(C=>!n.has(C.id)&&v(C))??null;K&&n.add(K.id);let k=i?Za(s,i,g):null,w={delegationId:p,callId:u,index:g,goal:A};f.push(Zg(`${e.id}:${g}`,g,A,{found:K,task:k,result:x,id:y,origin:w,
tool:e}))}return(!!i||f.some(g=>g.live||g.noticed))&&f.length?{stepId:e.id,ids:l,delegation:i,helpers:f}:null}o(mS,"spawnHelpers");function fS(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(fS,"noticedHelper");function hS(e){let t=e.flatMap(Xg).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(hS,"namedIds");function Ml(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:hS(e),notices:Xa(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let p=Xg(d).reverse().map(u=>mS(u,r)).filter(Boolean).reverse();
p.length&&s.set(d.key,p)}let i=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,p)=>Zg(`stray:${d.id}`,p,d.goal,{found:d})),c=new Map;for(let d of e){let p=s.get(d.key)??[],u=[...p.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],f=d.user?.notice?{...d.user.notice,helper:fS(i,d.user.notice)}:null;(u.length||f)&&c.set(d.key,{key:d.key,helpers:u,stepIds:p.map(h=>h.stepId),notice:f})}return c}o(
Ml,"helperGroups");var gS=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Pl(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&gS(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Pl,"findHelper");function eb(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),s=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:s,running:s.find(i=>i.state==="running")??null}}o(eb,
"withoutHelperSteps");var bS=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function xS(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let i=r.split("/").pop().toLowerCase();return bS.find(([l])=>l.test(i))?.[1]??null}o(xS,"helperProvider");var yS=o(()=>null,"NO\
NE"),Di=Gt(yS);function _l(e){let n=vr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return pe(()=>{let i={model:r,provider:s};return l=>xS(l,i,Array.isArray(n)?n:
[])},[r,s,n])}o(_l,"useHelperProviders");var tb=o(e=>We(Di)(e),"useHelperProvider");function So({status:e,model:t=null}){let n=tb(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(Vt,{className:"cs-b-hp-logo",slug:n,fallback:a(F,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(So,"HelperAvatar");var nb="buildHelperWidth",Tl=320,ib=420,rb=16,ob=o(e=>Number.isInteger(e)&&e>=Tl?e:null,"saved"),sb=o((e,t)=>Math.round(Math.max(Tl,Math.min(e,t-ib))),"fitWidth");function ab(e){let[t,n]=B(()=>ob(je(e,
nb))),r=Me((s,i=!0)=>{let l=ob(s);n(l),i&&ve(e,nb,l)},[]);return[t,r]}o(ab,"useHelperWidth");var lb=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function vS(e){let[t,n]=B({now:null,max:null});return ue(
()=>{let r=e.current,s=r?.parentElement,i=r?.closest(".cs-b");if(!s||!i)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Tl,i.clientWidth-ib);n(p=>p.now===c&&p.max===d?
p:{now:c,max:d})},"read");return l(),Kt(l,s,i)},[]),t}o(vS,"useBounds");function cb({width:e,onWidth:t}){let n=L(null),r=L(null),[s,i]=B(!1),l=vS(n),c=o(()=>{let p=r.current;p?.last&&p.last!==p.width?
t(p.last,!0):p?.last&&t(p.saved,!1),r.current=null,i(!1)},"end"),d=o(p=>({room:p.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(p.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Tl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(p=>{let u=p.key==="ArrowLeft"?rb:p.key==="ArrowRight"?-rb:0;if(u&&!r.current){p.preventDefault();let{
room:f,width:h}=d(p.currentTarget),g=sb(h+u,f);g!==h&&t(g)}},"onKeyDown"),onPointerDown:o(p=>{p.button===0&&(p.preventDefault(),p.currentTarget.setPointerCapture?.(p.pointerId),r.current={x:p.clientX,
...d(p.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:o(p=>{let u=r.current;u&&(u.last=sb(u.width+u.x-p.clientX,u.room),t(u.last===u.width?u.saved:u.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(cb,"PanelEdge");var Il={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function db({name:e,text:t},n){let r=_t({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(bt(t))?`${r} · ${t}`:r}o(db,"toolLine");function pb(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?db(t,!t.done):t?.text??""}o(pb,"helperLine");function ub(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>db(n,t&&r===e.tail.length-1))}o(ub,"helperTail");function rr(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(rr,"helperElapsed");function mb(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>rr(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),i=e.map(l=>l.startedAt&&rr(l,t)!=null?l.startedAt+rr(l,t):null).filter(Boolean);return i.length?Math.max(...i)-s:null}
o(mb,"groupElapsed");var Gr=o(e=>e==null?"":ps(e),"elapsedWords");var wS=2500,kS=10;function AS(e,t,n,r){let[s,i]=B([]);return T(()=>{if(!n)return;let l=!1,c=null,d=null,p=[],u=o(async()=>{let f=!0;try{for(let h=0;h<kS;h++){let g=await $h(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){f=!1;break}if(!g?.available||(p=g.reset?[...g.rows??[]]:[...p,...g.rows??[]],d=g.next_cursor??d,i(p),!g.rows?.length))break}}catch(h){f=!be(h).notLoaded}!l&&r&&f&&(c=setTimeout(u,
wS))},"pull");return u(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(AS,"useHelperTranscript");function fb({chat:e,stored:t,picked:n,width:r,onWidth:s}){let i=We(qt),l=e?.items,c=e?.helpers,d=pe(()=>nr(
l??[]),[l]),p=pe(()=>Pl(Ml(d,c),n),[d,c,n]),u=p?.status==="working",f=an(u),h=_l(e),g=AS(t,e?.runtime??null,p?.id??null,u),b=pe(()=>Jn(g,u).filter(K=>K.kind!=="user"),[g,u]),x=L(null),y=L(!0);if(ue(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),T(()=>{p||sl()},[p]),!p)return null;let A=Il[p.status],v=Gr(rr(p,f));return a(Di.Provider,{value:h,children:m("aside",{"aria-la\
bel":p.title,className:"cs-b-hp-panel",children:[a(cb,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(So,{model:p.model,status:p.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:p.title}),a("span",{className:"cs-b-hp-line",children:p.model?`Helper · ${at(p.model).name}`:"Helper"})]}),A?a("span",{className:"cs-b-hp-word","data-stat\
us":p.status,children:A}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:sl,type:"button",children:a(F,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
K=>{let k=K.currentTarget;y.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:x,children:[p.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),p.goal]}):null,
...Vg(b,i),!u&&p.summary&&!b.some(K=>K.kind==="assistant")?a(Jt,{featuredPaths:[],item:{text:p.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[u?
a("i",{className:"cs-b-spin"}):a(So,{model:p.model,status:p.status}),a("span",{children:[A,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),u&&p.id?a(z,{onClick:o(()=>{ll(t,[p.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(z,{onClick:sl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(fb,"HelperPanel");async function Bn(e){let t=await Ge(Jm,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Bn,"buildRpc");var Ip=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],SS=["Right","Left","Up","Down"],ES=/^(.*?)\s*\b(right|left|up|down)$/i,Oi=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function hb(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Ip.some(([p])=>p===d.kind)).map(d=>i(Oi(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(p=>p.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Ip.
map(([d,p])=>[p,l.filter(u=>u.kind===d)])].filter(([,d])=>d.length)}o(hb,"pieceSections");function Dl(e){let t=[];for(let n of e){let r=n.name.match(ES),s=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}o(Dl,"spriteStates");var Ol=o(e=>SS.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Es=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function gb(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(gb,"livelyState");var bb=o(e=>Ip.find(([t])=>t===e)?.[1]??null,"sectionName");function Ks({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:i,under:l=null}){let c=L(null),d=t?.canvasWidth??16,p=t?.canvasHeight??16;return ue(()=>{let u=c.current,f=u?.getContext?.("2d");if(!f||!e)return;
u.width=d*s,u.height=p*s,f.imageSmoothingEnabled=!1,f.clearRect(0,0,u.width,u.height);let h=Rr(e,i);l&&(f.globalAlpha=.28,Zn(f,h,l,{flip:r,height:p,left:0,scale:s,top:0,width:d}),f.globalAlpha=1),Zn(f,
h,n,{flip:r,height:p,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,i?.join(","),d,p]),a("canvas",{className:"cs-v-px",ref:c})}o(Ks,"SpriteFrameCanvas");function or(e=t=>t.parentElement){let t=L(null),[n,r]=B(typeof IntersectionObserver!="function");return T(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return i.observe(s),()=>i.disconnect()},[]),[t,n]}o(or,"useInList");function KS({piece:e}){let{asset:t}=Mt(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??bt(e.path)})}o(KS,"PieceName");function Dp({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(ws,{asset:e}):null})}o(Dp,"PieceThumb");function CS({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[i,l]=or();return T(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(F,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Dp,{near:l||
t,piece:e}),l||t?a(KS,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??bt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}o(CS,"P\
ieceRow");function NS({sprite:e,state:t,position:n}){let r=Es(t,e.direction),{canvasWidth:s,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(Ks,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(NS,"StateRow");function xb({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,p=d&&r?.states.length>1;return[a(
CS,{noted:!!n?.[c.path],on:d&&!p,onPick:s,piece:c,sprite:d?r:null},c.key),...p?r.states.map((u,f)=>a(NS,{position:f,sprite:r,state:u},`${c.key}:${f}`)):[]]})])})}o(xb,"PieceList");var BS=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function yb({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:BS.map((r,s)=>{if(!r)return a("hr",{},s);let[i,l]=r,c=e[i].length;return m("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:o(()=>n(i),"onC\
lick"),role:"tab",type:"button",children:[l,a("i",{children:c})]},i)})})}o(yb,"ArtRail");var Lr=Gt(()=>{});function Op({fresh:e,noted:t}){return[e?a("i",{children:"New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}o(Op,"artMarks");function Gl({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,i]=or(),
l=We(Lr),c=Oi(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[m("span",{className:"cs-b-pm\
-pic",children:[i&&t?a(ws,{asset:c}):null,...Op({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm-name",children:e.name})]})}o(Gl,"ArtTile");function Ll(e,t){let n=We(qt),[r,s]=B(null);return T(()=>{if(!e){s(null);return}let i=!0;return Ge(Mm,{path:e,root:n},2e4).then(l=>i&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&s(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(Ll,"useAssetInfo");function vb(e,t){let n=We(qt),r=Jd(),[s,i]=B({}),l=e.join(`
`);return T(()=>{let c=!0;i({});let d=e.map(p=>Vd(p,t,n,({asset:u})=>{if(!u)return;let f=document.createElement("img");f.onload=()=>c&&i(h=>({...h,[p]:f})),f.src=u.dataUrl}));return()=>{c=!1;for(let p of d)
p()}},[l,t,n,r]),s}o(vb,"useImages");function wb({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:i}){let l=Es(e,Ol(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return m("button",{className:"\
cs-b-pm-tile pose",onClick:o(p=>i(p.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(Ks,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(wb,"StateTile");function kb({asset:e,awake:t}){let n=We(Lr),r=Oi(e),[s,i]=B(t);t&&!s&&i(!0);let l=Ll(s?e.path:null,e.modifiedAt),{asset:c}=Mt(t?r.path:null,r.version),d=vo(c?.dataUrl,c),p=l?.sprite??null,u=pe(()=>Dl(
hl(p)),[p]),f=t&&u.some(b=>Object.values(b.byDirection).some(x=>x.frames.length>1)),[h,g]=B(0);return T(()=>{if(!f)return;let b=setInterval(()=>g(x=>x+1),vs(p?.animSpeed));return()=>clearInterval(b)},
[f,p?.animSpeed]),a("div",{className:"cs-b-pm-states",children:u.length?u.map((b,x)=>a(wb,{colors:l?.palette?.colors??null,image:d,onOpen:o(y=>n({assets:[r],index:0,opener:y,state:b.name}),"onOpen"),sprite:p,
state:b,tick:h},x)):a(Gl,{asset:e,awake:t})})}o(kb,"SpriteSet");function Ab({asset:e,awake:t,fresh:n,noted:r}){let[s,i]=or();return a("div",{className:"cs-b-pm-set",ref:s,children:[m("b",{children:[a("span",{children:e.name},"name"),...Op({fresh:n,noted:r})]},"nam\
e"),i?a(kb,{asset:e,awake:t},"states"):null]})}o(Ab,"SpriteRow");var Gp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],RS=["all","new","noted"],Sb=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),Eb=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function MS(e,t,n){let r=(e||[]).filter(s=>Gp.some(([i])=>i===s.kind));return{all:r,...Object.
fromEntries(Gp.map(([s])=>[s,r.filter(i=>i.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(MS,"artFilters");function Kb({game:e,notes:t,since:n}){let r=ks(e?.
id,e?.sourceDigest),[s,i]=B("all"),[l,c]=or(()=>null),d=L(null),p=MS(r,t,n),u=new Set(p.new.map(h=>h.path)),f=o(h=>({asset:h,awake:c,fresh:u.has(h.path),noted:!!t[h.path]}),"marks");return s!=="all"&&
!p[s].length&&i("all"),T(()=>{d.current&&(d.current.scrollTop=0)},[s]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${p.all.
length} pieces`:"Art"}),p.all.length?m("div",{className:"cs-b-pm-art",children:[a(yb,{lists:p,onPick:i,shown:s}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Gp.flatMap(([h,g])=>{
let b=p[s].filter(x=>x.kind===h);return b.length?[RS.includes(s)?a("small",{children:g},`h:${h}`):null,...b.map(x=>a(h==="sprite"?Ab:Gl,f(x),x.path))]:[]})})]}):null]})}o(Kb,"ArtCard");var Cs={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function cn({ctx:e,href:t,children:n,variant:r="link"}){return m(z,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,a(F,{name:"link-external",size:12})]})}o(cn,"ExternalLink");function Cb({command:e}){return m("div",{style:{..._d.row,gap:4},children:[a("code",{className:"font-mono",style:_d.code,children:e}),
a(qo,{appearance:"icon",label:"Copy command",text:e})]})}o(Cb,"CommandLine");async function Rn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
D.notify({kind:"info",message:s?n:t})}}o(Rn,"revealOrCopy");function Nb({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(cn,{ctx:e,href:Cs.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o(Nb,"Footer");function Fl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}o(Fl,"PageHead");function Ns({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:i}){let[l,c]=B(!1);return a(St,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(z,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(F,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}o(Ns,"AsyncButton");function vt({children:e}){return a("p",{className:"cs-lede",children:e})}o(vt,"Lede");function Bb({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[a("i",{}),t]})}o(Bb,"Chip");
function Fr({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Fr,"Small");function Rb({rows:e}){return a("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[a("dt",{children:t},`t-${t}`),a("dd",{children:n},`d-${t}`)])})}o(Rb,"Facts");function Lp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(Lp,"playableSha");function PS(e){return e?.web?.buildId??Lp(e)}o(PS,"playableIdentity");function Bs(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=PS(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Bs,"playableUpdate");function Pb(e,t){return t?.isError?be(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ve(t.error,"run the player"):e?.
id===yt&&t?.data?.error?String(t.data.error):null}o(Pb,"playerFailure");function Mn({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let i=t||Pb(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(z,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[a(F,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(Mn,"PlayerNotice");function Mb({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(Ye,{children:`Starting the player for ${e.title}…`})})}o(Mb,"Starting");
var _S=8e3;function TS(e,t){let[n,r]=B(null);return T(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),_S);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(TS,"useFrameShown");function Pn({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:p,query:u="",over:f=null}){let h=TS(c??null,s),g=null;if(e){let b=n?.data;Pb(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(vt,{children:b.error}),Nt(e)?null:a(Ns,{icon:"comme\
nt-discussion",run:o(()=>An(p,e,Ki(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(Mb,{game:e},"starting"),a(Am,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:u?`${b.url}?${u}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Mb,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(Ye,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,f]})}o(Pn,"PlayerStage");function jr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(vt,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(z,{onClick:t,size:"sm",variant:"default",children:[a(F,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(jr,"PlayerAway");function _b({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(_b,"Screen");function _n(e,t=!1){return!!(e?.webExport&&Lp(e)||t&&e?.rom)}o(_n,"canPlayInBuild");function IS({game:e}){let[t,n]=Br(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(_b,{className:"cs-b-p\
c-img",game:e,image:n})})}o(IS,"PlayScreen");function Eo({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(IS,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(F,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Eo,"PlayCard");var DS={done:"Done",now:"Building",next:"Next"};function OS(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?_t(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(OS,"doing");function GS({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(gs,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[_n(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(kr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(GS,"Ready");function Tb({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(p=>p.state==="done").length;return!n&&s&&c.length&&d===c.length?a(GS,{ctx:r,game:s,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${s?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((p,u)=>m("li",{className:p.state,
children:[m("div",{children:[a("span",{children:p.name}),p.state==="now"&&n?a("small",{children:OS(t)}):null]}),p.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):p.state==="done"?a(F,{name:"check",
size:12}):null,a("em",{children:DS[p.state]})]},u))})]})}o(Tb,"BuildProgress");function LS(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(LS,"sections");function Ib({plan:e}){let t=ko.map(n=>[n,e.approved.includes(n)?Hg(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...LS(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,i)=>a("p",{className:s.by,children:s.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-\
pm-eyebrow",children:Nn[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[a("span",{children:"From you"}),a("span",{children:`\
Decided by ${we}`})]})]})}o(Ib,"PlanSheet");function Db({plan:e,work:t,onWork:n}){let r=Ti.findIndex(([s])=>s===$g(e));return m("div",{className:"cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Ti.map(([s,i],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(F,{name:"check",size:10}):a("i",
{}),i]},s))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Db,"PlanTrack");var FS=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Ob({questions:e,onSend:t}){let[n,r]=B(0),[s,i]=B(()=>e.map(()=>"")),l=L(null),c=n===e.length-1;T(()=>{l.current?.focus()},[n]);let d=o(p=>{let u=s.map((f,h)=>h===n?p:f);i(
u),c?t(FS(e,u)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(p=>{p.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:o(p=>i(s.map((u,f)=>f===n?p.target.value:u)),
"onChange"),onKeyDown:o(p=>{p.key==="Enter"&&!p.shiftKey&&(p.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((p,u)=>a("i",{className:u<n?"done":u===n?"now":""},u))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(Ob,"QuestionForm");function jS({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${Nn[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.map(s=>m("li",{children:[a("i",{}),Nn[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(jS,"SkipDialog");function Gb({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[i,l]=B(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:Nn[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):a("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(jS,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o(Gb,"Revie\
wBar");var zS={...fi,"D-pad":["←","↑","↓","→"]},Lb=o(e=>e.map(t=>a("kbd",{children:t},t)),"keys");function US({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("\
tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("th",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:Lb(zS[t.
button]??[])}),a("td",{children:Lb([t.button])})]},n)),m("tr",{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(US,"Controls");var Fb=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function jb({brief:e}){return m("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),Fb("How it plays",a("ul",{children:e.plays.map((t,n)=>a(
"li",{children:t},n))})),e.controls.length?Fb("Controls",a(US,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",{children:t.name},
`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}o(jb,"BriefCard");var WS="ABCDEFGHIJKL";function qS({stage:e,option:t}){return e==="cover"?a(ln,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):a("img",{alt:t.name,src:t.image})}o(qS,"Pictu\
re");function zb({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:Nn[e]}),a("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
a(qS,{option:i,stage:e}),m("b",{children:[s?a("span",{className:"cs-b-pm-letter",children:WS[l]}):null,i.name]}),i.note?a("span",{children:i.note}):null]},l))})]})}o(zb,"OptionsCard");function Fp({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}o(Fp,"LevelCard");function Ub({plan:e,game:t,pick:n,onPick:r,notes:s,since:i}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?a(jb,{brief:c}):null:l==="art"?a(Kb,{game:t,notes:s,since:i}):l==="level"?c.tuning?.length?a(Fp,{tuning:c.tuning}):null:c.options?.length?a(zb,{onPick:ko.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Ub,"StageCard");function Wb({children:e}){let t=L(null);return T(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Wb,"PlanTa\
il");function $S(e,t,n){let r=ko.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Nn[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Cl}${s}. Skip the rest of the reviews and build the\
 game.`:`${Cl}${s}.`}o($S,"approvalMessage");function HS(e,t,n){let[r,s]=B(null),i=e?JSON.stringify(e):null,l=o(()=>i?Bn({action:"plan",...JSON.parse(i)}).then(c=>s(c?.ok?{key:i,...c.plan}:null)).catch(
()=>{}):s(null),"load");return T(()=>{l()},[i,t,n]),[r?.key===i&&r.all?r:null,l]}o(HS,"usePlan");function qb({ctx:e,game:t,pending:n,chat:r,send:s,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){
let p=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,u=!!r?.busy,[f,h]=HS(p,u,p&&u?r?.items?.length??0:0),[g,b]=B(!1),[x,y]=B(null),[A,v]=B({}),K=f?.shown??null;if(T(()=>{y(null),v({})},
[K]),T(()=>{p&&!u&&c()},[u]),!f)return null;let k=f,w=ko.includes(K)?k.cards[K]?.options??[]:[],C=!!K&&!u,R=Object.keys(A).length,M=C&&K==="art",E=C&&K==="level"?k.cards.level?.tuning??[]:[],S=o(async _=>{
let P=await Bn({action:"approve",...p,pick:x,rest:_,review:k.review,stage:K}).catch(()=>null);P?.ok?s($S(k,x,_)):D.notify({kind:"error",message:P?.error??"Could not approve it."}),h()},"approve"),O=null;
return k.building?O=a(Tb,{busy:u,chat:r,ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):C&&!(l&&E.length)&&(O=a(Ub,{game:t,notes:A,onPick:y,pick:x,plan:k,since:Eb(r?.items)})),{ask:k.questions.length&&!u?
a(Ob,{onSend:o(_=>{s(_)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:M?A:null,onNotes:M?v:null,placeholder:C?"Or say what to change…":null,review:C?a(Gb,{notes:R,onApprove:o(_=>{S(_)},"onApprove"),onNotes:o(()=>{s(Sb(A)),v({})},"onNotes"),plan:k,ready:!w.
length||x!=null}):null,sheet:a(Ib,{plan:k}),track:a(Db,{onWork:o(()=>b(!g),"onWork"),plan:k,work:g}),view:{aside:E.length?a(Fp,{tuning:E}):null,quiet:!g,tail:O?a(Wb,{children:O},k.building?"build":K):
null}}}o(qb,"usePlanSession");var $b=0,Gi=Gt(!0),zr=Gt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),Hb=me(null),Qb=me(null),Vb=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function YS(e,t,n,{
promise:r,expectedCount:s},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||D.state.gateway.get()!=="open"||!t.isActive()||Vb(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>i.route?D.requestProfile(i.route,en,c,d):D.request(en,c,d),"queryFn")}).catch(
()=>{})}o(YS,"recoverOpen");function Jb(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[q,"player"],predicate:r});if(!s.length)return;let i=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:Vb(l)+ +(l.state.fetchStatus!=="idle")}]));Qb.set({target:t,isCurrent:n,attempts:i})}
o(Jb,"recoverPlayerOpens");function Yb(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(Yb,"unavailable");function Rs({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:i,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let u=We(Gi)&&d,f=Fe(),h=le(Qb);le(D.state.connectionId??Hb),le(D.state.profile??Hb);let g=Be(),[b,x]=B(null),[y,A]=B(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:Yb(s,null),
key:++$b})),[v,K]=B(null),k=b?.key===y.key?b:null,w=Yb(s,k),C=l&&u?Bs(s,k):null,M=y.visit!==g&&(!k||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==w||C&&C!==y.build,E=M&&r&&!!k&&v!==y.key,S=M&&!E?{target:c,visit:g,id:t,reload:n,enabled:r,empty:w,build:C,key:++$b}:y;S!==y&&A(S),T(()=>{E&&ja(()=>K(y.key))},[E,y.key,c,t,n,C]);let O=pe(
()=>[q,"player",...e?[e]:[],S.id,S.reload,S.key],[e,S]),_=Ee({queryKey:O,queryFn:i,enabled:r&&u,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:N,romSha256:G,builtAt:I}=_.
data??{};return T(()=>{if(!r||!u||!h)return;let j=f.getQueryCache().find({queryKey:O,exact:!0}),$=h.attempts.get(j);$&&(h.attempts.delete(j),YS(f,j,S.id,$,h))},[r,u,h,f,O,S.id]),T(()=>{r&&P&&x({key:S.
key,url:P,buildId:N,romSha256:G,builtAt:I})},[S.key,r,P,N,G,I]),{player:_,opened:`${S.target}:${S.id}:${S.reload}`}}o(Rs,"usePlayerQuery");var QS={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function jp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(jp,"targetKind");function jl(e,t){let n=jp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":QS[n]??"Part of the screen"}o(jl,"targetLabel");function Xb(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(Xb,"targetRect");async function Ur(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await gt(ef,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ve(n,"save screenshots")}}}o(Ur,"saveCapture");function VS(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}o(VS,"annotationText");async function zl(e,t,n,r=()=>!0){if(!t||Nt(t)||!r())return;let{path:s,failure:i}=await Ur(t,typeof n.image=="string"?n.image:"");r()&&(await An(e,t,VS(t,n,s),r),i&&D.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}o(zl,"annotateGame");async function Ul(e,t,n,r=()=>!0){if(!t||Nt(t)||!r())return;let s=await n();if(!r())return;let{path:i,failure:l}=await Ur(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await An(e,t,c,r),l&&D.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(Ul,"askAboutGame");function Zb(e){let[t,n]=B({}),r=e.frame.annotating;return T(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Me((s,i)=>n(l=>({...l,[s]:i})),[]),start:o(()=>e.send(it.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(it.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,i,l)=>e.send(it.MARK_COLOR,{id:s,index:i,value:l}),"setColor"),remove:o(s=>e.send(it.MARK_REMOVE,{id:s}),"remove")}}o(Zb,"useA\
nnotate");function ex(e){let t=Xb(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(ex,"markPosition");function JS(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${jp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(JS,"markDetail");async function tx({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){D.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let p=null,u=o(async()=>{if(l()&&(i()&&(p??=await Ur(t,d.image)),!!l())){if(!i()){c(u);return}XS({stored:n,build:r,notes:s,taken:d,capture:p})}},"submit");await u()}
o(tx,"sendMarks");function XS({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:i,failure:l}=s,c=i||String(Date.now()),d=r.marks.map(u=>({key:`mark:${c}:${u.n}`,path:i??"",name:`${u.n} · ${jl(u.
name,u.role)}`,image:u.image,detail:JS(u,i,t)})),p=r.marks.map(u=>`${u.n}. ${(n[u.id]??"").trim()}`).join(`
`);bl(e,d,p),l&&D.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(XS,"attachMarks");var nx="[role^=menuitem]";function zp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:i=!1}){let[l,c]=B(!1),d=L(null),p=L(null),u=o((f=!0)=>{c(!1),f&&p.current?.focus()},"close");return T(()=>{if(!l)
return;let f=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),h=o(g=>{g.key==="Escape"&&(g.stopPropagation(),u())},"escape");return d.current?.querySelector(nx)?.focus(),window.addEventListener("po\
interdown",f,!0),window.addEventListener("keydown",h,!0),()=>{window.removeEventListener("pointerdown",f,!0),window.removeEventListener("keydown",h,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:i,onClick:o(()=>c(!l),"onClick"),ref:p,title:e,type:"button",children:[a(F,{name:t,size:14}),n?a("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",onKeyDown:o(f=>f.key==="Tab"?u(!1):Kl(f,f.currentTarget,nx),"onKeyDown"),role:"menu",children:r.map(f=>m("button",{"aria\
-checked":f.checked??void 0,className:"cs-ip-pop-row",disabled:f.disabled,onClick:o(()=>{u(),s(f.id)},"onClick"),role:f.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[f.swatch?a("\
i",{className:"cs-ip-swatch",style:{background:f.swatch}}):f.icon?a(F,{name:f.icon,size:13}):null,a("span",{children:f.label}),f.checked?a(F,{name:"check",size:12}):null]},f.id))}):null]})}o(zp,"BarMe\
nu");var Wr=Object.freeze(["fit",2,3,4]),Wl=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),ZS=o(e=>({width:mo*e,height:tn*e}),"screenAt"),eE=o(e=>{let t=mo*e/xh;return{width:t,height:t/bh}},"deviceAt");function tE(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(tE,"largestStep");function rx(e,t,n){let r=e==="device"?eE:ZS,s=tE(r,n),i=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(i),step:i,fits:Wr.filter(l=>l==="fit"||l<=s)}}o(rx,"playerSize");function Tn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(F,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}o(Tn,"BarButton");function ox({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:i,fits:l,frame:c,ready:d,onAsk:p,onAnnotate:u,onShot:f,onMore:h,onFull:g,onClose:b}){let x=s.find(y=>y.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&x?a(
zp,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,a(Tn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Tn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${we}`,onClick:u}),a(Tn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),a(Tn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),a(Tn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:f}),a(zp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Wr.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:Wl(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${we}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{Wr.includes(y)?r({scale:y}):y==="ask"?p():h(y)},"onPick")}),a(Tn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Tn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(ox,"ControlBar");function sx({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(F,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Tn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Tn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(sx,"AnnotateBar");function nE({mark:e,onColor:t}){let n=L(null),r=o((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:p}=n.
current;n.current=null,t(e.id,d,p)})},"preview"),s=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),s?a("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(nE,"Colors");function rE({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:jl(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:ex(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:a(F,{name:"close",size:12})})]}),e.colors?.length?
a(nE,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(rE,"MarkCard");function ix({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(rE,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${we}. Change its colours here to try them on the frozen frame.`})]})}o(
ix,"AnnotatePanel");var oE=12,ax=o(e=>String(e).trim().toLowerCase(),"keyOf"),sE={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},lx={failed:0,untested:1,review:1,todo:2};function iE(e){
let t=o((s,i)=>(s??[]).map(l=>({key:ax(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${ax(s.id)}`,text:yi(s),state:sE[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,i)=>lx[s.state]-lx[i.state])}o(iE,"reportChecks");var Up=o(()=>({ticks:{},reported:{}}),"emptyBuild");function cx(e,t,n={}){
let r=n[t]??Up(),s=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,p]of Object.entries(c.reported??{}))!Object.entries(n).some(([f,h])=>Number(f)>=Number(l)&&Number(f)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),s.push({key:d,text:p,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of iE(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(cx,"checklist");function dx(e,t,n,r){let s=e[t]??Up(),i={...s.ticks};return r?i[n]=!0:delete i[n],ux(
{...e,[t]:{...s,ticks:i}})}o(dx,"withTick");function px(e,t,n,r){let s=e[t]??Up(),i={...s.ticks};return delete i[n],ux({...e,[t]:{ticks:i,reported:{...s.reported,[n]:r}}})}o(px,"withReport");function ux(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,oE).map(n=>[n,e[n]]))}o(ux,"trim");function mx(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(mx,"promptFor");function fx(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:i,text:l,pin:c},d)=>{let p=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+p+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(fx,"messageFor");var hx="playtest",aE=40,gx=o(e=>{let t=e.storage.get(hx,null);return t&&typeof t=="object"?t:{}},"readAll"),sr=new Map,Wp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function bx(e,t,n){for(let[
r,s]of[...sr]){let[i,l,c,d,p]=JSON.parse(r);i!==e||l!==t||c!==null||(sr.delete(r),sr.set(Wp(e,t,n,d,p),s))}}o(bx,"bindPlaytest");function lE(e){let t=sr.get(e)??me({entries:[],sending:!1});return sr.delete(
e),sr.set(e,t),sr.size>6&&sr.delete(sr.keys().next().value),t}o(lE,"sessionFor");function cE(e,t,n,r){let s=gx(e),i=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?dx(i,n,c.key,!0):px(i,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(hx,Object.fromEntries([...l.slice(-(aE-1)),[t,i]]))}o(cE,"remember");function xx({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=B(()=>lE(s)),{entries:p,sending:u}=le(d),f=L(!1);T(()=>(f.current=!0,()=>{f.current=!1}),[]);let h=p.map(([,v])=>v).filter(v=>v.text.trim()),g=gx(e)[t.id],
b=pe(()=>cx(r,n,n?g:{}),[r,n,g]),x=b.filter(v=>["fixed","failed","untested","review"].includes(v.state)),y=o((v,K)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);K?w.set(v,K):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),A=o(async()=>{if(!l()||d.get().sending||!h.length)return!1;let v=c.current,K=o(()=>f.current&&v&&c.current===v&&l(),"current"),k=[];d.set({entries:p,sending:!0});
try{for(let[R,M]of h.entries()){if(!M.image)continue;if(!K())return!1;let{path:E,failure:S}=await Ur(t,M.image);if(!E)return D.notify({kind:"warning",message:"Could not attach frame: "+S}),!1;let O="F\
rame "+(R+1);k.push({path:E,name:O,image:M.image,detail:O+" for item "+(R+1)+": "+E})}if(!K())return!1;let w=fx(t,n,h);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0,onBound:Kg})?(d.set({entries:[],
sending:!1}),n&&cE(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:p,sending:!1})}},"send");return{answers:h,items:b,pending:x,update:y,drafts:new Map(p),sending:u,send:A}}o(xx,"usePlaytest");var Li=o((e,t)=>({x:Math.max(0,Math.min(mo-1,Math.floor(e))),y:Math.max(0,Math.min(tn-1,Math.floor(t)))}),"position");function qp({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
mo*100+"%",top:(e.y+.5)/tn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}o(qp,"Pin");function yx({capture:e,cancel:t}){let[n,r]=B(e.pin),s=L(null);return T(()=>{s.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:p}=n??Li(80,72);r(Li(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),p+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Li(80,72):Li(mo*(c.clientX-d.left)/d.width,tn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(qp,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Li(80,72)),children:[a(F,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(yx,"PinEditor");var In={key:null,text:"Report issue"},vx={text:"",image:"",pin:null},dE=o(e=>e.state!=="done"&&e.state!=="reported","available");function wx({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(qp,{point:e.pin})]}):null}o(wx,"Thumbnail");function pE({answers:e,edit:t,remove:n,send:r,back:s,enabled:i}){return m(et,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(wx,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??In),children:a(F,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(F,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[a(F,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(F,{name:"send",size:14}),
"Send feedback"]})]})]})}o(pE,"Review");function uE({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(i=>(dE(i)?i.
state==="todo"?1:0:2)===r);return s.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(F,{name:"chevron-right",size:14})]},i.key))]},n):null})})}o(uE,"CheckList");function kx(e){let{bridge:t,ready:n,build:r,report:s,note:i,onPin:l,open:c,setOpen:d,frameRef:p,enabled:u}=e,{answers:f,
drafts:h,items:g,pending:b,update:x,send:y,sending:A}=xx(e),[v,K]=B("question"),[k,w]=B(null),[C,R]=B(!1),M=L(null),[E,S]=B(!1),O=L(null),_=L(null),P=b.filter(ne=>!h.get(ne.key)?.text.trim()),N=k??P[0]??
b[0]??In,G=N===In,I=h.get(N.key)??vx,j=G?{text:In.text,replies:[]}:mx(N,s),$=v==="review"&&f.length>0,V=v==="list"||!$&&!k&&!b.length&&g.length>0,Y=b.findIndex(ne=>ne.key===N.key),X=!C&&!G&&b.slice(Y+
1).find(ne=>!h.get(ne.key)?.text.trim()),H=f.length,W=A||E,ae=c&&G&&!V&&!$;ue(()=>{ae&&(M.current=h.get(null))},[ae]);let de=o((ne,ce=!1)=>{w(ne),R(ce),K("question"),d(!0)},"select"),ie=o(()=>{K("revi\
ew"),d(!0)},"showReview"),ke=o(ne=>{w(N);let ce={item:G?null:N,question:j.text,...I,...ne},he=ce.choice==="Other"?"":ce.choice;ce.text=[he,ce.note?.trim()].filter(Boolean).join(" · "),x(N.key,ce)},"c\
hange"),U=o(()=>{X?de(X):H?ie():(w(null),d(!1))},"next"),ee=o(async(ne,ce=N)=>{let he=p.current,qe=h.get(ce.key);S(!0);try{let Pe=ne&&qe?.image||await t.snap();if(!he||p.current!==he)return;if(!Pe){D.
notify({kind:"warning",message:"The game frame could not be captured."});return}let ze=o(se=>x(ce.key,{...vx,item:ce===In?null:ce,question:ce===In?In.text:j.text,...qe,image:Pe,pin:se}),"apply");w(ce),
ne?l({image:Pe,pin:qe?.pin,apply:ze}):ze(null)}finally{S(!1)}},"capture"),re=o(()=>{de(In),n&&!h.get(null)?.image&&ee(!1,In)},"reportIssue"),Ae=o(()=>{x(null,M.current),w(null),C?ie():d(!1)},"cancelIs\
sue"),fe=o(async()=>{await y()&&(w(null),K("question"),d(!1))},"submit");T(()=>{if(!c||!_.current)return;let ne=_.current,ce=ne.closest(".cs-ip"),he=ne.closest(".cs-b-tx"),qe=ce.offsetHeight;return Kt(
Pe=>{let ze=ce.offsetHeight-qe;if(qe=ce.offsetHeight,!Pe.some(se=>se.target===ne)){if(ze<=0)return;let se=ne.getBoundingClientRect(),xe=he.getBoundingClientRect();if(se.top-ze>=xe.bottom||se.bottom-ze<=
xe.top)return}ne.scrollIntoView?.({block:"nearest"})},ne,ce)},[c]);let Ie=G||I.choice==="Other"||I.addNote||I.image||C;T(()=>{c&&Ie&&!W&&!$&&!V&&O.current?.focus()},[c,Ie,W,$,V,N.key]);let J=H?m("butt\
on",{type:"button",className:"cs-b-link",onClick:ie,children:[a(F,{name:"note",size:14})," Review (",H,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>de(null),children:[a(F,{name:"checklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),J,m("button",{type:"button",className:"cs-ip-btn",disabled:W,onClick:re,children:[a(F,{name:"flag",size:14}),"Report issue"]})]});
let oe=o(()=>{P.length?de(P[0]):g.length?K("list"):d(!1)},"back"),Q=o(ne=>{x(ne.item?.key??null,null),H===1&&de(ne.item??In)},"remove");return m("fieldset",{ref:_,className:"cs-pt-panel",disabled:W,"a\
ria-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[a("b",{children:$?"Review feedback":V?"All checks":G?"Report issue":"Playtest"}),$&&r?m("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!V&&!$&&Y>=0?m("span",{className:"cs-pt-progress",children:[Y+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!$&&!V&&g.length?m("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>K("list"),children:["All checks (",g.length,")"]}):null,$?null:J,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(F,{name:"\
chevron-down",size:14})})]}),$?a(pE,{answers:f,edit:ne=>de(ne,!0),remove:Q,send:fe,enabled:u,back:oe}):V?a(uE,{items:g,choose:ne=>de(ne)}):m(et,{children:[G?null:m(et,{children:[a("div",{className:"cs\
-pt-question",children:j.text}),a("div",{className:"cs-pt-row",children:[...j.replies,"Other"].map((ne,ce)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":I.choice===ne,onClick:()=>ke(
{choice:ne,outcome:ne==="Other"?null:ce===0?"works":"issue"}),children:ne},ne))})]}),Ie?m("div",{className:"cs-pt-entry",children:[a(wx,{answer:I}),a("textarea",{ref:O,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:I.note??"",onChange:ne=>ke({note:ne.target.value,addNote:!0})}),I.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>ke({image:"",pin:null}),children:a(F,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
ee(!0)},children:[a(F,{name:"location",size:14}),I.pin?"Edit pin":"Pinpoint"]}),I.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{ee(!1)},
children:a(F,{name:"device-camera",size:14})}),!Ie&&I.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>ke({addNote:!0}),children:[a(F,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),G?a("button",{type:"button",className:"cs-ip-btn",onClick:Ae,children:"Cancel"}):I.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(N.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:U,children:"Skip"}),I.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:U,children:[X?"Save & next":"Review",a(F,{
name:"arrow-right",size:14})]}):null]})]})]})}o(kx,"PlaytestPanel");var mE=["Left","Up","Down","Right"],fE=["A","B","Start","Select"];function hE(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of mE){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(p=>t[p].join()===fi[p].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(p=>c.map(u=>t[u][p])),pad:c.length===4}:c.map(p=>({label:l,
button:p,keys:[t[p]]}))),...fE.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(hE,"rows");function Ax({controls:e,bindings:t=fi,frameRef:n,active:r,stacked:s}){
let[i,l]=B([]);return T(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let p=d.data;p?.cs===Rt.KEYS&&Array.isArray(p.keys)&&l(p.keys.slice(0,12)),p?.cs===
Rt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(F,{name:"record-keys",size:16}),"PC controls"]}),hE(e,t).map(({label:c,button:d,keys:p,pad:u})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:p.map(f=>a("div",{className:u?
"cs-pc-pad":"",children:f.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},f[0]))}),s&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(Ax,"PcControls");var Kx="inlinePlayer",Sx={view:"screen",scale:"fit",finish:"",panel:!1},$p=me(null);function Cx(e){let t={...Sx,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Wr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Sx.finish,panel:t.panel===!0}}o(Cx,"clean");var Ex=o(e=>$p.get()??Cx(e.storage.get(Kx,null)),"current");function ql(e){
let t=le($p)??Ex(e),n=Me(r=>{let s=Cx({...Ex(e),...r});e.storage.set(Kx,s),$p.set(s)},[]);return[t,n]}o(ql,"usePlayerPrefs");async function gE({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:i,failure:l}=await Ur(e,n);s()&&(i?bl(t,[{key:i,path:i,name:"this frame"}],r):(is(t,r),D.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(gE,"attachFrame");async function Nx({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await gE({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Nx,"askAboutMoment");var bE=300,xE=220,Bx=176,Hp=16,yE=40,vE=760,wE=.74;function kE(e,t,n){let[r,s]=B({width:0,height:tn});return ue(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let p=o(()=>{let f=Math.round(window.innerHeight*(t?.38:wE));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-h-2*Hp-yE,x=Math.min(f,3*tn);f=Math.max(x,Math.min(b,4*tn))}s({width:i.clientWidth,height:f})},"measure"),u=Kt(p,i,l,c);return window.addEventListener("resize",p),p(),()=>{u?.(),
window.removeEventListener("resize",p)}},[t,n]),r}o(kE,"useRoom");function AE(e){let[t,n]=B(!1);return T(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(AE,"useFullScreen");function Ms({ctx:e,game:t,stored:n,note:r,report:s,build:i,onSend:l,onClose:c,
onFrame:d}){let p=`build:${t.id}`,u=le(Bt),f=u===p,h=We(Ia);T(()=>{(u===null||u==="page")&&Et(p)},[u,p]),T(()=>()=>Qt(p),[p]);let[g,b]=B(0),[x,y]=ql(e),A=h(),v=We(Gi)&&A,{key:K,canUseBackend:k}=We(zr),
{player:w,opened:C}=Rs({scope:"build",id:t.id,reload:g,game:t,queryFn:Da(t.id,h),enabled:f,canRequest:A,followBuild:!0,target:K}),R=L(null),M=L(null),E=Me(Oe=>{M.current=Oe,d(Oe)},[d]),S=L(null),O=`${C}\
:${w.data?.buildId??w.data?.romSha256}`,_=f&&w.data?.url?`${O}:${w.data.url}`:null,P=L([]);T(()=>{let Oe=P.current.filter(He=>He.frame===M.current);if(P.current=v?[]:Oe,v)for(let He of Oe)He.submit()},
[_,v]);let[N,G]=B(null),I=N&&N.frame===_&&f?N:null,j=Sn({ctx:e,frameKey:_,frameRef:M,scopeRef:R,visible:f&&!I}),$=Zb(j),{aside:V}=We(Or),[Y,X]=B(()=>!V&&x.panel),[H,W]=B(!1),ae=Y&&!I&&!$.active,de=kE(
R,ae,x.view),ie=AE(S),ke=!!V&&!$.active&&!Y,U=de.width<($.active?vE:Bx+320+2*Hp),ee=Wp(K,t.id,n,i?.n,w.data?.buildId??w.data?.romSha256),re=L(x.panel);T(()=>{re.current!==x.panel&&(re.current=x.panel,
X(x.panel))},[x.panel]),T(()=>G(null),[_,ee]),T(()=>{if(!$.active)return;let Oe=o(He=>{He.key==="Escape"&&!He.target?.closest?.("textarea, input")&&$.cancel()},"escape");return window.addEventListener(
"keydown",Oe),()=>window.removeEventListener("keydown",Oe)},[$.active]);let Ae=w.data?.skins??[],fe=L(null),Ie=o(Oe=>Ae.some(He=>He.id===Oe),"has"),J=fe.current?.frame===_?fe.current.id:null,oe=Ie(x.finish)?
x.finish:J??w.data?.skin??"";Ie(oe)&&(fe.current={frame:_,id:oe});let Q=pe(()=>`view=${x.view}&color=${oe}`,[_]),ne=!!w.data?.url&&j.frame.ready,ce=o(()=>{j.send(it.VIEW,{view:x.view}),j.send(it.FINISH,
{id:oe})},"sync");T(()=>{ne&&ce()},[ne,x.view,oe]);let he=U?0:ke?xE:$.active?bE:Bx,qe=ie?{width:screen.width,height:screen.height}:{width:Math.max(160,de.width-he-2*Hp),height:Math.max(tn,de.height)},
Pe=rx(x.view,x.scale,qe);T(()=>{ke&&R.current?.scrollIntoView?.({block:"end"})},[ke,Pe.height]);let ze={onAsk:o(()=>{Nx({bridge:j,game:t,stored:n,canUseBackend:k})},"onAsk"),onAnnotate:$.start,onShot:o(
()=>j.press("screenshot"),"onShot")},se=o(async()=>{let Oe=M.current;if(Oe){W(!0);try{await tx({bridge:j,build:i?.n??null,game:t,notes:$.notes,stored:n,canUseBackend:k,sameFrame:o(()=>M.current===Oe,"\
sameFrame"),defer:o(He=>P.current.push({frame:Oe,submit:He}),"defer")})}finally{W(!1)}}},"done"),xe=a(Ax,{controls:t.card?.controls,bindings:j.frame.buttons,frameRef:M,active:ne&&!I&&!j.frame.paused,stacked:ae&&
!U},O),De=$.active?a(ix,{annotate:$,layout:U?"tabs":"side"}):ke?m("div",{className:"cs-ip-aside",children:[xe,V]}):xe,Ke=w.data?.url&&a(kx,{bridge:j,build:i?.n,canUseBackend:k,ctx:e,enabled:v&&ne,frameRef:M,
game:t,note:r,onSend:l,open:Y,ready:ne,report:s,sessionKey:ee,setOpen:X,onPin:o(Oe=>G({...Oe,frame:_}),"onPin")},ee),$e=$.active?a(sx,{busy:H,count:$.marks.length,onCancel:$.cancel,onDone:o(()=>{se()},
"onDone"),title:t.title}):a(ox,{...ze,fits:Pe.fits,finish:oe,frame:j.frame,build:i?.n,onClose:c,onFull:o(()=>{S.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Oe=>Oe==="restart"?j.
press("restart"):j.press("record-video"),"onMore"),prefs:x,ready:ne,setPrefs:y,skins:Ae,title:t.title}),Ze=f?m("div",{className:I?"cs-ip-stage marking":"cs-ip-stage",children:[a(Mn,{game:t,onRefresh:o(
()=>b(Oe=>Oe+1),"onRefresh"),player:w,refreshing:w.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:I?!0:void 0,ref:S,children:a("div",{className:"cs-ip-fit",style:{width:`${Pe.
width}px`,height:`${Pe.height}px`},children:a(Pn,{ctx:e,frameKey:O,frameRef:E,game:t,player:w,query:Q,ready:ne,visible:!0})})}),I?a(yx,{capture:I,cancel:o(()=>G(null),"cancel")}):null]}):a(jr,{onBring:o(
()=>Et(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${U?" narrow":""}${ae?" testing":""}`,ref:R,children:[I?null:$e,m("div",{className:"\
cs-ip-body",children:[Ze,U?null:De]}),U?De:null,a("div",{hidden:!!(I||$.active||!f),children:Ke})]})}o(Ms,"InlinePlayer");var SE=new Set(["project_create","project_create_blank","project_select"]);function Rx(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(SE.has(pt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Rx,"rootOf");var $l=/\s*\((recommended|suggested)\)\s*$/i;function EE({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,i]=B({}),[l,c]=B({}),[d,p]=B(!1),u=r.every(b=>s[b.qid]),f=o((b,x)=>i(y=>({...y,[b]:x})),"pick"),h=L(null);T(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let A=Number(x.key),v=r.find(k=>!s[k.qid])??r[r.length-1],K=Array.isArray(v?.choices)?v.choices:[];A>=1&&A<=K.length&&(x.preventDefault(),f(v.qid,K[A-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{p(!0);try{await fp(e,t,s)}finally{p(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,x)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,A)=>{let v=$l.test(y),K=y.replace($l,"");return m("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>f(b.qid,y),"onClick"),type:"button",children:[a("kbd",{children:A+1}),a("span",{className:"cs-grow",children:K}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let A=y.target.value;c(v=>({...v,[b.qid]:A})),f(b.qid,A.trim()?A:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[a(z,{disabled:!u||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${we} is waiting for you`}),a(z,{onClick:o(()=>Cn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(EE,"BuildQuestions");function Mx({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>ki[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(F,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${we} needs your OK`:`${we} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(i=>a(z,
{onClick:o(()=>{fp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:ki[i]},i)),a("span",{className:"cs-grow"}),a(z,{onClick:o(()=>Cn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(EE,{item:t,stored:e})]})}o(Mx,"BuildPromptCard");function Px({chat:e,onStop:t}){let n=an(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(f=>f.kind==="tools"&&f.tools.some(h=>h.state==="running")),i=s?[...s.
tools].reverse().find(f=>f.state==="running"):null,l=e.waiting||e.items.some(f=>(f.kind==="clarify"||f.kind==="approval")&&!f.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",p,u=null;return l?(d="wait",p=`${we} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",p="Reconnecting to Hermes…",u="The work carries on; this page catches up when it r\
econnects."):(p=i?`${we} is ${_t(i)[0].replace(/^./,f=>f.toLowerCase())}`:e.activity==="writing"?`${we} is writing`:e.activity==="compacting"?`${we} is tidying up the conversation`:e.activity==="prepa\
ring"?`${we} is getting the next step ready`:`${we} is thinking`,r>=(c?6e5:18e4)?(d="stuck",p=`${we} has been quiet for ${Math.floor(r/6e4)} minutes`,u="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?u=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:u=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:p}),u?a("span",{className:"cs-faint",children:u}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Si(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(z,{onClick:o(()=>Cn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(z,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Px,"BuildStatus");var KE=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function _x(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=[...e.querySelectorAll("[data-turn]")],s=r.findIndex(u=>u.getBoundingClientRect().bottom>t),i=r.slice(Math.max(s,0),s+2).flatMap(u=>[...u.
querySelectorAll(KE)]),l=i.map(u=>u.getBoundingClientRect()),c=l.findIndex(u=>u.top>=t&&u.top<n),d=l.findLastIndex(u=>u.top<t&&u.bottom>t),p=s===-1?null:i[c]??i[d]??r[s];return p?{node:p,offset:p.getBoundingClientRect().
top-t}:null}o(_x,"readingPlace");var Hl=new Map;function Tx(e,t,n){let{top:r}=t.getBoundingClientRect(),s=n?null:[...t.querySelectorAll("[data-turn]")].find(i=>i.getBoundingClientRect().bottom>r);e&&s?
Hl.set(e,{turn:s.dataset.turn,into:r-s.getBoundingClientRect().top}):Hl.delete(e)}o(Tx,"keepPlace");function Yp(e,t,n){let r=t.findIndex(s=>s.key===Hl.get(e)?.turn);return r===-1?null:Math.max(n,t.length-
r)}o(Yp,"placeLimit");function Ix(e,t){let n=Hl.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.scrollTop+=s.top-t.getBoundingClientRect().
top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(Ix,"returnToPlace");function Dx(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}o(Dx,"firstSend");function Ox(e){for(let t of e?.
getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Ox,"settleEntries");var CE={added:"+",changed:"~",removed:"−"};function Gx(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(bs(r)?r:xs(t,r));return s?{path:s,version:n,kind:tr(s),step:e.text}:null}o(Gx,"changeImage");
function Lx(e,t){let n=Bl(e,t).filter(u=>u.kind!=="Image"||/cover\.png$/i.test(u.path)),s=(e.report?.changes??[]).map(u=>({...u,image:Gx(u,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=s.find(u=>u.kind!==
"removed"&&Pp.test(u.image?.path??""))?.image.path??e.assets.find(u=>!u.looked&&u.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(u=>u.kind==="changed"&&u.image).map(u=>u.image.path),...n.
map(u=>u.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(u=>u.path)])].filter(u=>u&&!s.some(f=>f.image?.path===u)).slice(0,6);return{changes:[...s,...d.map(
u=>({kind:"changed",text:bt(u),unlisted:!0,image:Gx({asset:u,text:bt(u)},t,c)}))],edited:l,primary:i}}o(Lx,"buildCardArt");function NE({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,p=Sr(t?e:null,c),u=Sr(e,d),f=We(qt),[h,g]=B(null),b=p.state==="ok"&&p.asset.earlier;if(u.state!=="ok"||!b&&!s)return null;let x=u.asset.sprite?.name||u.asset.name,
y=o(async()=>{g("busy");try{let K=await Ge(Pm,{path:e,root:f,version:p.asset.versionId},2e4);if(!K?.ok)throw new Error(K?.error??"It could not be put back.");$a(e,K.path),g("undone")}catch(K){g(null),
D.notify({kind:"error",message:`Could not undo ${x}: ${be(K).message}`})}},"undo"),A=o((K,k,w)=>a("button",{"aria-label":b?`Look closer at ${k.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(C=>i?.({path:e,version:w?d:c,kind:tr(e),step:k},C.currentTarget),"onClick"),type:"button",children:a(Mr,{loaded:K})}),"side"),v=b&&r&&h!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?A(p.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,A(u.asset,b?"A\
fter":x,!0),b?null:a("span",{className:"cs-b-ba-cap",children:x}),v&&h!=="undone"?a(z,{disabled:h==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&h!==
"undone"?a(z,{disabled:h==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),v&&h==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),a(z,{onClick:o(()=>l?.(`I put back the earlier version of ${bt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(NE,"BeforeAfter");function Fx({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:CE[e.kind]??"~"}),e.image?a(Bi,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}o(Fx,"ChangeRow");function BE({change:e,onOpen:t}){let{state:n}=Sr(e.image.path,
e.image.version);return n==="none"?null:a(Fx,{change:e,onOpen:t})}o(BE,"UnlistedRow");function RE({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?BE:
Fx,{change:n,onOpen:t},r))})}o(RE,"ChangeList");function jx({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(F,{name:e,size:13})})}o(jx,"Mark");function Qp({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,i)=>m("li",{children:[a(jx,{icon:e,tone:t}),a("span",{children:s})]},i))})}o(Qp,"Lines");function Ps({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}o(Ps,"Section");function zx({art:e,primary:t,replay:n,play:r,
build:s,parts:i,report:l,at:c,isLast:d,line:p=!1,chatBusy:u,onOpenAsset:f,onSend:h,playLabel:g}){let[b,x]=B(!1),y=s?.state==="failed",{changes:A,edited:v}=e,{tested:K,failed:k,untested:w}=_h(l),C=l?.notes??
[],R=l?.difficulty,M=i.unfinished,E=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?bt(t):"Done"),S=l?.summary,O=[...new Set([t,...v])].filter(Boolean),_=[[K.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([I])=>I),P=S||A.length||_.length||R||M||n,N=O.map(I=>a(NE,
{actions:d&&!u,alone:!s&&I===t,from:i.startedAt,onOpen:f,onSend:h,path:I,to:i.endedAt},I)),G=p&&!y;return m("div",{className:y?"cs-b-bc bad":G?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...G?N:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:G?E:void 0,children:E}),y?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[s?`\
Build #${s.n}`:null,c?us(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,M?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...G?[]:N,_.length?a("ul",{className:"cs-b-bc-counts",
children:_.map(([I,j,$,V])=>m("li",{children:[a(jx,{icon:j,tone:$}),a("b",{children:I}),a("span",{children:V})]},V))}):null,y&&d&&!u?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${we} to fix it`})}):null,P?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",a(F,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[S?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:S}):null,M?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[M.reason,M.notCurrent,...M.notVerified].
filter(Boolean).map((I,j)=>a("p",{children:I},j))]}):null,A.length?a(Ps,{heading:A.every(I=>I.kind==="added")?"Made":"Changed",wide:!0,children:a(RE,{changes:A,onOpen:f})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,K.length?a(Ps,{heading:"Play-tested",wide:!0,children:a(Qp,{icon:"check",lines:K,tone:"ok"})}):null,k.length?a(Ps,{heading:"Failed",wide:!0,children:a(Qp,{icon:"close",
lines:k,tone:"bad"})}):null,w.length?a(Ps,{heading:"Not tested",children:a(Qp,{icon:"circle-large",lines:w,one:!0})}):null,C.length?a(Ps,{heading:"You might notice",children:C.map((I,j)=>a("p",{children:I},
j))}):null,R?a(Ps,{heading:"Difficulty",children:a("p",{children:R})}):null]}):null]})}o(zx,"BuildCard");function Ux({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:o(()=>is(e,n),"onClick"),type:"button",children:n},n))})}o(Ux,"NextSteps");function Wx({frames:e,onOpen:t}){let[n,r]=B(0),[s,i]=B(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=Mt(c.path,c.version),p=l===e.length-1;return T(()=>{if(!s||d==="loading")return;if(d==="none"){i(!1);
return}let u=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(u)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(Bi,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(u=>{i(!1),r(Number(u.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&p&&r(0),i(!s)},"onClick"),type:"button",children:[a(F,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!p?"Resume":"Replay frames"]})]}):null]})]})}
o(Wx,"FrameReplay");function qx({helper:e,now:t}){let n=rr(e,t),r=ub(e),s=[e.model?["Model",at(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Gr(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),s.length?a("dl",{children:s.flatMap(([i,l])=>[a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):
null,r.length?a("pre",{children:r.join(`
`)}):null]})}o(qx,"HelperCard");function Yl({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:i=e.title,line:l=pb(e),time:c=null}){let[d,p]=B(!1),u=Il[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>p(
!0),"onMouseEnter"),onMouseLeave:o(()=>p(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>p(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>p(!0),
"onFocus"),type:"button",children:[a(So,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),u?a("span",{className:"cs-b-hp-word","data-status":e.status,children:u}):null,a("span",{className:"cs-b-hp-time",children:c??Gr(rr(e,t))}),a("span",{className:"cs-b-hp-chev",children:a(
F,{name:"chevron-right",size:12})})]}),d&&s?a(qx,{helper:e,now:t}):null]})}o(Yl,"HelperRow");function ME({helpers:e}){let t=o(s=>e.filter(i=>i.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,i])=>`${s}\
 ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(ME,"Summary");function $x({helpers:e,stored:t,picked:n=null}){
let[r,s]=B(!1),i=e.some(d=>d.status==="working"),l=an(i),c=e.map(d=>a(Yl,{helper:d,now:l,onOpen:o(()=>ol(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(
d=>a(So,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(ME,{helpers:e})]}),a("span",{className:"\
cs-b-hp-time",children:Gr(mb(e,l))}),a("span",{className:"cs-b-hp-chev",children:a(F,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o($x,"HelperGroup");function Hx({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Yl,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>ol(n,e.helper):null,time:us(t),title:s})})}o(Hx,"HelperNotice");function Yx({helpers:e,stored:t}){let[n,r]=B(!1),s=e.map(l=>l.id).filter(Boolean),i=o(async()=>{r(!0);try{await ll(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",
{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?a(z,{disabled:n,onClick:o(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(Yx,"HelperWaiting");var PE="800px 0px",Qx=new WeakMap;function _E(e,t){let n=e.closest(".cs-b-tx"),r=Qx.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:PE})},Qx.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(_E,"whenNear");function Vx(){let e=L(null),[t,n]=B(
typeof IntersectionObserver!="function");return T(()=>t||!e.current?void 0:_E(e.current,()=>n(!0)),[t]),[e,t]}o(Vx,"useNearView");var TE=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Jx(e){let[t,n]=B({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
TE()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(Jx,"useFoldBody");var Ql="cs-b-fold";function IE({text:e}){let t=L(null),[n,r]=B(!1),[s,i]=B(!1),l=L(""),c=o(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ue(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),ue(()=>Kt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(Ql,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(IE,"Thought");function Vl({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(F,{name:t?"thinking":"comment",size:12})}),t?a(IE,{text:e.text.trim()}):
a(Jt,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(Vl,"Said");function DE({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(F,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace($l,"")},r))}):null]})}o(DE,"Answered");function Ko({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Si(e-t):""}),n]})}o(Ko,
"TraceRow");function OE({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(ws,{asset:n})},`${n.path}\
#${n.version}`))})}o(OE,"AssetStack");function Fi({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let p=ka(),[u,f]=Ni(c&&`fold:${c}`,null),h=u?.live===
t?u.shown:t&&!d,g=Jx(h&&e.entries.length>0),b=L(null),x=L(!1);ue(()=>{let E=b.current?.parentElement.nextElementSibling;!h&&x.current&&(x.current=!1,b.current.focus()),E&&(E.inert=!h)},[h]);let y=e.steps.
length,A=t?Date.now()-4e3:null,v=t?a("i",{className:"cs-b-spin"}):a(F,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),K=n&&r?ps(r-n):null,k=t?e.running?_t(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,w=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(E=>E.type==="thought")?"Thought":"Activity",C=new Map;for(let E of e.assets){let S=C.get(E.version)??
[];S.push(E),C.set(E.version,S)}let R=Bl(e,i),M=g.drawn?e.entries.map((E,S)=>E.type==="step"?a(Ko,{at:E.tool.startedAt,since:n,children:a(Ao,{assets:C.get(E.tool.id)??[],freshFrom:A,named:!0,onOpenAsset:l,
tool:E.tool})},E.tool.id??`step${S}`):a(Ko,{at:E.item.at,since:n,children:E.type==="asked"?a(DE,{item:E.item}):a(Vl,{item:E.item,onOpenAsset:l,root:i,thought:E.type==="thought"})},`${E.type}${S}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>f({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${s??""}`,children:v}),k?a("b",{children:k}):null,w?a("span",{children:w}):null,
t?a("span",{className:"cs-b-dur",children:a(ms,{since:n})}):K?a("span",{className:"cs-b-dur",children:K}):null,a(F,{name:h?"chevron-down":"chevron-right",size:12})]}),R.length&&!h?m("button",{"aria-la\
bel":`See the ${R.length===1?"picture":`${R.length} pictures`} this made`,className:"cs-b-wk-assets",id:p,onClick:o(E=>l?.(R[0],E.currentTarget),"onClick"),type:"button",children:[a(OE,{assets:R}),a("\
span",{children:`${R.length} ${R.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:M})})}):null]})}o(Fi,"Worked");function Xx({user:e,notice:t=null,stored:n}){return e.notice?a(Hx,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(fl,{item:r},Er(r)))}):null,a("span",{children:e.text})]})}o(Xx,"UserMessage");function GE({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:i,
build:l=null,game:c,root:d,ctx:p,stored:u,playerOpen:f,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:A,helpers:v=null,pickedHelper:K=null}){let k=v?.helpers??[],w=eb(Ii(e,d),v?.stepIds??
[]),C=k.filter(oe=>oe.status==="working"&&(oe.waited||!t)),R=e.user,M=w.end,E=M?.at??null,S=t||e.items.length>0,O=R?.at??M?.startedAt??null,_=We(Or).quiet,P=t||!_&&w.entries.length>0,N=M?.status==="co\
mplete"&&l?.state==="failed"?"error":M?.status??null,G=w.report,I=!t&&(l||G),j=t?null:Lx(w,d),$=l?.state==="failed"?null:j?.primary,V=w.frames,Y=V.at(-1)??null,X=[...w.assets];for(let oe of[...V,..._i(
w.replies,d),...j?.changes.map(Q=>Q.image)??[]])oe&&!X.some(Q=>Q.path===oe.path&&Q.version===oe.version)&&X.push(oe);let H=L(null);H.current=X;let W=Me((oe,Q)=>{let ne=H.current,ce=ne.findIndex(he=>he.
path===oe.path&&he.version===oe.version);ce===-1?x([...ne,oe],ne.length,Q):x(ne,ce,Q)},[x]),ae=f&&!s,[de,ie]=Vx(),ke=!t&&l?.state!=="failed"&&!$&&Y?a(Wx,{frames:V,onOpen:W}):null,U=$?l?[]:[$]:ke?V.map(
oe=>oe.path):[],ee=null,re=null;i&&c&&(s?re=I?a("span",{children:`Playable again when ${we} finishes`}):null:ae?ee=a(Ms,{onSend:y,build:l,ctx:p,game:c,note:w.note,onClose:g,onFrame:b,report:G,stored:u},
`player:${c.id}`):_n(c)?ee=a(Eo,{game:c,onPlay:h,state:"ready"}):ee=a(Eo,{game:c,state:"unplayable"}));let Ae=ae||I||$?null:ee,fe=I||$?a(zx,{art:j,primary:$,replay:ke,play:ae?null:ee,at:E,build:l,chatBusy:s,
isLast:A,line:!!l&&!i,onOpenAsset:W,onSend:y,parts:{...w,startedAt:O??null,endedAt:M?.at??null},playLabel:re,report:G}):ke,Ie=w.outro.map((oe,Q)=>a(Jt,{item:oe,featuredPaths:U,onOpenAsset:W,root:d},`o${Q}`)),
J=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:de,children:[R?a(Xx,{notice:v?.notice,stored:u,user:R}):null,...e.items.filter(oe=>oe.kind==="user"&&oe.followup).map((oe,Q)=>a(
Xx,{user:oe},oe.submission??`followup${Q}`)),S?m("div",{className:"cs-b-her",children:[R?.model&&r&&(R.model!==r.model||(R.effort??"")!==(r.effort??""))?a("div",{className:"cs-b-who",children:`${at(R.
model).name}${R.effort?` · ${As(R.effort)}`:""}`}):null,...w.intro.map((oe,Q)=>a(Jt,{item:oe,featuredPaths:U,onOpenAsset:W,root:d},`i${Q}`)),P?a(Fi,{endedAt:M?.at??null,folded:_,foldKey:u&&`${u}:${e.
key}`,live:t,onOpenAsset:W,parts:w,root:d,startedAt:O??n??(t?Date.now():null),status:N},"worked"):null,k.length?a($x,{helpers:k,picked:K,stored:u},"helpers"):null,C.length?a(Yx,{helpers:C,stored:u},"w\
aiting"):null,...Ie,fe,ae?ee:null,Ae&&w.note?m("div",{className:"cs-b-bc",children:[Ae,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:w.note})})]}):Ae,...w.errors.
map((oe,Q)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(F,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",{className:"cs-small",children:oe.
text}),A&&!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(oe.text)&&a(z,{size:"sm",variant:"outline",onClick:o(()=>D.navigate(Sa(/api key/i.
test(oe.text)?"keys":"accounts",void 0,Yt())),"onClick"),children:"Reconnect provider"}),A&&!s&&oe.resend?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>y(oe.resend.text,oe.resend.shown,oe.resend.
attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${Q}`)),w.buildFailed&&!t&&!I?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[
a(F,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:w.buildFailed}),A&&!s?a("div",{className:"cs-row",children:a(z,{onClick:o(()=>y("The build fail\
ed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${we} to fix it`})}):null]}):null,M?.status==="interrupted"&&A&&!s?m("div",{className:"cs-b-stopped",children:[
a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(z,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"\
Carry on"})]}):null,A&&!s&&!t?a(Ux,{stored:u,suggestions:G?.suggestions}):null]}):null]});return a(Yd.Provider,{value:!ie,children:J})}o(GE,"TurnView");var LE=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===
t[r]),"sameItems"),Zx=xr(GE,(e,t)=>LE(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var _s=40,ey=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function ty({ctx:e,chat:t,stored:n,game:r,playerOpen:s,onPlay:i,onClosePlayer:l,onFrame:c,onSend:d,empty:p,focusTurn:u=null,onFocusHandled:f}){
let h=We(Or),g=t?.items??[],b=pe(()=>nr(g),[g]),x=L(new Map),y=pe(()=>{let U=new Map;for(let ee of Nl(b)){let re=JSON.stringify(ee),Ae=x.current.get(ee.key),fe=Ae&&Ae.sig===re?Ae.build:ee;x.current.set(
ee.key,{sig:re,build:fe}),U.set(ee.index,fe)}return U},[b]),A=L(new Map),v=pe(()=>{let U=new Map;for(let[ee,re]of Ml(b,t?.helpers)){let Ae=JSON.stringify(re),fe=A.current.get(ee);A.current.set(ee,fe&&
fe.sig===Ae?fe:{sig:Ae,bundle:re}),U.set(ee,A.current.get(ee).bundle)}return U},[b,t?.helpers]),K=le(as),k=pe(()=>K?.stored===n?Pl(v,K):null,[v,K,n]),w=We(qt),C=L(null),R=L(!0),[M,E]=B(!1),[S,O]=B(()=>Yp(
n,b,_s)??_s),_=L(!1),P=!!t?.busy;ue(()=>{let U=Yp(n,b,_s);_.current=U!==null,R.current=U===null,O(U??_s),E(U!==null)},[n]),ue(()=>{Dx(g)||Ox(C.current)},[n,S]);let N=L(null);ue(()=>{let U=C.current;U&&
(_.current?(_.current=!1,Ix(n,U),I()):N.current!=null?(U.scrollTop=U.scrollHeight-N.current,N.current=null):R.current?U.scrollTop=U.scrollHeight:E(!0))},[g,t?.queued,S]);let G=L(null),I=o(()=>{G.current=
_x(C.current)},"noteReading");T(()=>{let U=C.current,ee=U?.firstElementChild;if(!ee||typeof ResizeObserver!="function")return;let re=new ResizeObserver(()=>{let fe=G.current;N.current==null&&(R.current?
U.scrollTop=U.scrollHeight:fe?.node.isConnected&&(U.scrollTop+=fe.node.getBoundingClientRect().top-U.getBoundingClientRect().top-fe.offset,R.current=!!fe.closing&&ey(U),E(Ie=>Ie&&!R.current)))}),Ae=o(
fe=>{R.current=!1,G.current={...fe.detail,node:fe.target,offset:fe.target.getBoundingClientRect().top-U.getBoundingClientRect().top}},"hold");return re.observe(ee),U.addEventListener(Ql,Ae),()=>{re.disconnect(),
U.removeEventListener(Ql,Ae)}},[n]);let j=o(()=>{let U=C.current;U&&(R.current=ey(U),I(),Tx(n,U,R.current),R.current&&M&&E(!1))},"onScroll"),$=o(()=>{let U=C.current;R.current=!0,E(!1),U?.scrollTo?.({
behavior:"smooth",top:U.scrollHeight})},"jump"),[V,Y]=B(null);T(()=>{if(!u)return;let U=b.findIndex(re=>re.key===u.key);if(U===-1)return;if(U<b.length-S){O(b.length-U);return}let ee=C.current?.querySelector?.(
`[data-turn="${u.key}"]`);ee&&(f(null),R.current=!1,ee.scrollIntoView?.({block:"start"}),I(),Y({node:ee}))},[u,S,b,f]),T(()=>{if(!V)return;let{node:U}=V;U.setAttribute("data-flash","true");let ee=setTimeout(
()=>U.removeAttribute("data-flash"),1600);return()=>{clearTimeout(ee),U.removeAttribute("data-flash")}},[V]);let X=We(Lr),H=Me((U,ee,re)=>X({assets:U,index:ee,opener:re}),[X]),W=pe(()=>{for(let U=b.length-
1;U>=0;U-=1)if(Qg(b[U]))return U;return-1},[b]),ae=Math.max(0,b.length-S),de=b.length-1,ie=pe(()=>{let U=[],ee=null;return b.forEach((re,Ae)=>{U[Ae]=ee,re.user?.model&&(ee={model:re.user.model,effort:re.
user.effort??""})}),U},[b]),ke=_l(t);return a(Di.Provider,{value:ke,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:j,ref:C,children:m("div",{className:"cs-b-\
col",children:[ae>0?a("div",{className:"cs-b-earlier",children:a(z,{onClick:o(()=>{let U=C.current;N.current=U?U.scrollHeight-U.scrollTop:null,O(ee=>ee+_s)},"onClick"),size:"sm",variant:"ghost",children:`\
Show ${Math.min(ae,_s)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(ae).map((U,ee)=>{let re=ae+ee;return a(Zx,{build:y.get(re)??null,chatBusy:P,ctx:e,game:re===W?r:null,isLast:re===
de,helpers:v.get(U.key)??null,pickedHelper:v.get(U.key)?.helpers.includes(k)?k:null,latestBuild:re===W,live:P&&re===de,turnStartedAt:P&&re===de?t?.turnStartedAt??null:null,previousModel:ie[re]??null,onClosePlayer:l,
onFrame:c,onOpenAsset:H,onPlay:i,onSend:d,playerOpen:re===W&&s,root:w,stored:n,turn:U},U.key)}),...pp(t).map((U,ee)=>m("div",{className:"cs-b-user queued",children:[a("span",{className:"cs-b-qlabel",children:t.
lost?.length?"Waiting · sent when you continue":`Queued · ${we} reads this when it finishes`}),a("span",{children:U.text})]},`q${ee}`)),t?.lost?.length&&!P?a(FE,{chat:t,stored:n},"lost"):null,W===-1&&
(s||_n(r))&&b.length&&!P?a("div",{className:"cs-b-her",children:s?a(Ms,{onSend:d,ctx:e,game:r,note:null,onClose:l,onFrame:c,stored:n},`player:${r.id}`):a(Eo,{game:r,onPlay:i,state:"ready"})}):null,h.tail]})}),
M?m("button",{className:"cs-b-jump",onClick:$,type:"button",children:[a(F,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(ty,"Transcript");function FE({chat:e,stored:t}){let n=pp(e).length,r=Ha();
return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(F,{name:"debug-pause",size:14}),a("b",{children:`${we} stopped partway through`})]}),a("p",{className:"cs-s\
mall",children:`Hermes restarted while ${we} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:
`Continue to have ${we} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(z,{disabled:!!(e.resuming||r),onClick:o(
()=>{ig(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(FE,"LostTurnCard");function ny({state:e,mountedGame:t,leave:n},r,s,i){let l=r?.id,{key:c}=We(zr),d=le(t),p=Me(k=>t.set(k?l:null),[t,l]),{openFor:u,since:f,capture:h}=le(e),g=le(f),b=le(Zo),x=b[l],y=x?.fromHistory?x:null;
T(()=>{h()},[h,y]),T(()=>{if(!l||s?.busy||s?.opening)return;let k=e.get(),w=x&&x.seq>(k.seen[l]?.seq??0),C=k.startedChat&&[x?.sessionId,x?.conversationId].some(M=>M===k.startedChat||Ht.get(M)===k.startedChat),
R=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;k.since===f&&w&&(C||R)&&e.set({...k,openFor:l,seen:b})},[e,l,b,x,y,f,g,s?.busy,s?.opening]);let A=g!==void 0,v=i&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(A&&v&&l&&u===l&&_n(r,d===l)),onBound:o(k=>bx(c,l,k),"onBound"),onFrame:p,onPlay:o(()=>l&&e.set({...e.get(),openFor:l}),"onPlay"),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:Zo.get()})),"onClosePlayer")}}o(ny,"useInlinePlayer");function ry(e,t,n){let[r]=B(()=>t!==null?t:je(e,"buildSelected","new")||"new"),s=t??r;return T(()=>{if(t===null){n(s);return}ve(e,"buildSelected",t)},[e,n,s,t]),s}o(ry,"useBuildSelection");function oy({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:p,selection:u,unavailable:f}){let h=le(_e),g=le(Nr),[b,x]=B({
bound:{},released:{}}),y=ry(n,u,c),A=pe(()=>r.map(se=>{let xe=se.session&&b.released[se.id]!==se.session.storedId?se.session:null,De=b.bound[se.id],Ke=xe?.storedId,$e=(!Ke||Ke===De?.replaces?De?.stored:
null)??Ke??null;return{...se,session:xe,title:se.displayTitle||se.title,buildSession:$e}}),[r,b.bound,b.released]),v=pe(()=>[...Array.isArray(d)?d:[],...i.filter(se=>!(d??[]).some(xe=>xe.storedId===se.
storedId))].filter(se=>!A.some(xe=>xe.buildSession===se.storedId)),[d,i,A]),K=y.startsWith("pending:")?y.slice(8):null,k=K?A.find(se=>se.buildSession===K):null;T(()=>{k&&c(k.id)},[k?.id]),T(()=>{v.some(
se=>h[se.storedId]?.busy===!1)&&l()},[v.map(se=>h[se.storedId]?.busy).join(",")]);let w=k??A.find(se=>se.id===y)??null,C=v.find(se=>se.storedId===K)??null,R=y!=="new"&&!w&&!C,M=s&&R&&!K&&f.includes(y),
E=s&&R&&(K?!h[K]?.busy:!M),S=R&&(!s||!K),O=o(se=>{e&&p.choose(se===y?null:()=>c(se))},"select");T(()=>{E&&O("new")},[E,y]),T(()=>(nl.set(w?.id??null),()=>nl.set(null)),[w?.id]);let _=!!(w?.session&&w.
session.thisProfile===!1),P=_?null:w?.buildSession??C?.storedId??null,N=P?h[P]:null,[G,I]=B({}),j=w&&P&&G[w.id]===P?P:null,$=!!(w&&!_&&(!P||j));T(()=>{I(se=>{let xe=Object.entries(se).filter(([De,Ke])=>A.
some($e=>$e.id===De&&$e.buildSession===Ke));return xe.length===Object.keys(se).length?se:Object.fromEntries(xe)})},[A]);let[V,Y,X]=Kp(n,y==="new"||$),H=g.has(w?.id),W=!!(N?.opening||P&&!$&&!N?.runtime&&
!N?.failure&&!N?.missing&&!N?.deleted);T(()=>{P&&N?.runtime&&eg(P,N.runtime)},[P]),T(()=>{!P||N?.runtime||N?.opening||N?.failure||N?.deleted||(w?.session?.storedId===P&&w.session.exists===!1?Te(P,se=>se.
missing?se:{...se,missing:!0}):ul(P,w?.id))},[P,N?.runtime]),T(()=>{P&&N&&!N.busy&&(N.lastCompleteAt??0)>(N.seenAt??0)&&Te(P,se=>({...se,seenAt:Date.now()}))},[P,N?.lastCompleteAt,N?.busy]);let ae=ny(
p,w,N,!S&&!_),de=o(()=>Pt()?(D.notify({kind:"warning",message:rn}),!0):!1,"refuseWhileUpdating"),ie=o(async({idea:se,name:xe,plan:De})=>{if(de())return!1;let Ke=null;try{Ke=await up(xe.trim()||"New ga\
me",V,X.data);let $e=await Bn({action:"start",stored:Ke,name:xe.trim()||null,plan:De}),Ze=await Pd(Ke,$e?.pending?.createdAt);if(!await xo(Ke,se.trim(),se.trim(),[],{mustLand:!0}))return Bn({action:"c\
ancel",stored:Ke}).catch(()=>{}),Pt()||D.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Oe={storedId:Ke,name:xe.trim()||null,createdAt:Date.
now()/1e3};return t(He=>[...He,Oe]),p.accept(Ze,()=>c(`pending:${Ke}`)),l(),!0}catch($e){return D.notify({kind:"error",message:`Could not start the conversation: ${be($e).message}`}),Ke&&Bn({action:"c\
ancel",stored:Ke}).catch(()=>{}),!1}},"startGame"),ke=o(async se=>{try{await Bn({action:"cancel",stored:se.storedId})}catch(xe){D.notify({kind:"error",message:`Could not discard it: ${be(xe).message}`});
return}t(xe=>xe.filter(De=>De.storedId!==se.storedId)),O("new"),l()},"discard"),U=$?null:P,ee=U?N:null,re=ee?.unsettled?null:ee?.items??null,Ae=b.bound[w?.id],fe=Ae&&Ae.stored===P?Ae.replaces??w.id:P??
w?.id??"",Ie=L(null);(!ee?.busy||Ie.current===null)&&(Ie.current=re);let J=pe(()=>Nl(nr(Ie.current??[])),[Ie.current]),oe=o(async(se,xe=[],De=se,Ke)=>{if(de())return!1;let $e=p.state.get().capture();if(!$)
return $e&&await $e,P?xo(P,se,De,xe,Ke):!1;let{id:Ze,title:Oe}=w;if(Nr.get().has(Ze))return!1;Nr.set(new Set([...Nr.get(),Ze]));try{let He=await up(Oe,V,X.data);return de()?!1:(await Promise.all([Bn({
action:"bind",game:Ze,stored:He,...j?{replace:j}:{}}),$e]),ae.onBound(He),Ke?.onBound?.(P??Ze,He),x(gr=>({...gr,bound:{...gr.bound,[Ze]:{stored:He,replaces:P}}})),l(),await xo(He,se,De,xe,Ke))}catch(He){
return D.notify({kind:"error",message:`Could not start the conversation: ${be(He).message}`}),!1}finally{Nr.set(new Set([...Nr.get()].filter(He=>He!==Ze)))}},"send"),Q=o(()=>{w&&P&&N?.missing&&!Nr.get().
has(w.id)&&I(se=>({...se,[w.id]:P}))},"startOver"),ne=o(async se=>{let xe=se?.buildSession;if(xe){try{await Bn({action:"unbind",game:se.id,stored:xe})}catch(De){D.notify({kind:"error",message:`Could n\
ot stop editing ${se.title}: ${be(De).message}`});return}tt("session.set_hidden",{session_id:xe,hidden:!1}).catch(De=>console.warn("[hermretro] could not show the old conversation in the sidebar:",be(
De).message)),x(De=>{let Ke={...De.bound};return delete Ke[se.id],{...De,bound:Ke,released:{...De.released,[se.id]:xe}}}),y===se.id&&O("new"),l()}},"stopEditing"),ce=L({key:"",value:{}}),he=pe(()=>{let se={};
for(let[De,Ke]of Object.entries(h))se[De]={busy:!!Ke?.busy,waiting:!!Ke?.items?.some($e=>($e.kind==="clarify"||$e.kind==="approval")&&!$e.answered),unread:De!==P&&(Ke?.lastCompleteAt??0)>(Ke?.seenAt??
0)};let xe=JSON.stringify(se);return xe!==ce.current.key&&(ce.current={key:xe,value:se}),ce.current.value},[h,P]),qe=w?.title??C?.name??(S?"Build":"New game"),Pe=pe(()=>gg(A,v,he,y),[A,v,he,y]),ze=pe(
()=>A.filter(se=>!se.buildSession&&se.id!==y),[A,y]);return T(()=>{if(!e)return;let se=o(xe=>{if(!(xe.ctrlKey||xe.metaKey)||xe.altKey||xe.shiftKey||!/^[1-9]$/.test(xe.key))return;let De=Pe[Number(xe.key)-
1];De&&(xe.preventDefault(),O(De.key))},"onKey");return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[Pe,e]),{builds:J,composerKey:fe,discard:ke,draftOptions:X,draftPick:V,
elsewhere:_,entries:Pe,fresh:$,game:w,inlinePlayer:ae,library:ze,opening:W,pendingItem:C,refuseWhileUpdating:de,select:O,selected:y,send:oe,setDraftPick:Y,shownChat:ee,shownStored:U,startGame:ie,startingGame:H,
startOver:Q,stopEditing:ne,stored:P,title:qe,unreadable:M,waitingForSelection:S}}o(oy,"useBuildConversation");function sy({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(p=>p.sprite)].filter(Boolean))],i=vb(s,`scene:${r}`),l=L(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ue(()=>{let p=l.current,u=p?.getContext?.("2d");if(!u)return;p.width=c*t,p.height=d*t,u.imageSmoothingEnabled=!1,u.fillStyle="#111",u.fillRect(0,0,p.width,p.height);let f=e.background?
i[e.background]:null;f&&u.drawImage(f,0,0,f.naturalWidth*t,f.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-wp(h.canvasWidth),x=((Number(h.y)||0)+
1)*8-h.canvasHeight;Zn(u,Rr(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:x*t,width:h.canvasWidth}),n&&h.spriteId===n&&(u.save(),u.strokeStyle="#fbbf24",u.lineWidth=
2,u.setLineDash([5,4]),u.strokeRect(b*t-3,x*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),u.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}o(sy,"SceneCanvas");function iy({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?a("img",{alt:"",
src:s}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:s?a("img",{alt:"",src:s}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}o(iy,"CoverInGame");function ay({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}o(ay,"HintBar");function Vp({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:i}){let[l,c]=B(n),d=o(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
p=>{p.preventDefault(),d()},"onSubmit"),children:[a("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(p=>c(p.target.value),"onChange"),placeholder:s,ref:r,value:l}),a("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(Vp,"NoteBar");var dn={width:160,height:144};function ly({background:e,sprite:t,image:n,colors:r,animation:s,tiles:i,scale:l}){let c=L(null),{asset:d}=Mt(e.path,e.version),p=vo(d?.dataUrl,d),{canvasWidth:u,canvasHeight:f}=t;
return ue(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=dn.width*l,h.height=dn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),p&&g.drawImage(p,0,0,dn.width,dn.height,
0,0,dn.width*l,dn.height*l),n&&i)){let b=Math.floor((dn.width-u)/2),x=Math.floor((dn.height-f)/2);Zn(g,Rr(n,r),i,{flip:s?.flip,height:f,left:b*l,scale:l,top:x*l,width:u})}},[p,n,i,s,l,r?.join(","),u,f]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}o(ly,"OnBackground");function jE({background:e,on:t,onPick:n}){let[r,s]=or();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Dp,{near:s||t,piece:e}),a("span",{children:e.name})]})}o(jE,"BackgroundChoice");function cy({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(jE,{background:r,on:r===t,onPick:n},r.key))]})}o(cy,"BackgroundStrip");var zE=[["½×",.5],["1×",1],["2×",2]];function UE({frame:e,frames:t,onFrame:n}){let r=o(s=>{let i=s.currentTarget.getBoundingClientRect(),l=i.width?(s.clientX-i.left)/i.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(UE,"Scrubber");function dy({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>i(!n),"onClick"),type:"button",children:a(F,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:a(F,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:a(F,{name:"debug-step-over",size:14})}),a(UE,{frame:e,frames:t,onFrame:s}),a("span",{className:"cs-v-seg",children:zE.map(([d,p])=>a("button",{"aria-pressed":p===r,className:`cs-v-b${p===r?" \
on":""}`,onClick:o(()=>l(p),"onClick"),type:"button",children:d},d))})]})}o(dy,"PlaybackBar");var WE={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function py(e,t){let n=L(e);n.current=e,T(()=>{let r=o(s=>{let i=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=WE[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||s.key===" "&&i?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(py,"usePopupKeys");var uy=[1,2,3,4,6,8,12,16],ji=o(e=>uy.find(t=>t>e)??16,"zoomIn"),zi=o(e=>[...uy].reverse().find(t=>t<e)??1,"zoomOut");function my(e){let[t,n]=B({width:0,height:0});return ue(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Kt(s,r)},[]),t}o(my,"useBoxSize");function fy(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(fy,"fitScale");function hy({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Ag,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(hy,"ImageStage");function qE({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(zi(e)),"onClick"),type:"button",children:"\
−"}),a("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(ji(e)),"onClick"),type:"button",children:"+"})]})}o(qE,"ZoomControl");function gy({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:i,stageRef:l,working:c,zoomable:d}){let p=L(null);return T(
()=>{let u=l.current;if(!u||!d)return;let f=o(h=>{h.preventDefault(),i(h.deltaY<0?ji(s):zi(s))},"onWheel");return u.addEventListener("wheel",f,{passive:!1}),()=>u.removeEventListener("wheel",f)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"cs-v-scroll",onPointerDown:o(u=>{let f=l.current;u.button!==0||!f||f.scrollWidth<=f.clientWidth&&f.scrollHeight<=f.clientHeight||
(p.current={x:u.clientX,y:u.clientY,left:f.scrollLeft,top:f.scrollTop},f.setPointerCapture?.(u.pointerId))},"onPointerDown"),onPointerMove:o(u=>{let f=l.current;p.current&&f&&(f.scrollLeft=p.current.left-
(u.clientX-p.current.x),f.scrollTop=p.current.top-(u.clientY-p.current.y))},"onPointerMove"),onPointerUp:o(()=>{p.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),
r?[a("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:a(F,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:a(F,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?a(qE,{scale:s,setZoom:i}):null,c?m("div",{className:"cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${we} is working on it`})]}):null]})}o(gy,"StageViewport");function by(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(by,"isCurr\
ent");var Dn="On a background";function Jl({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((s,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:o(()=>r(i),"onClick"),type:"button",children:s},i))})}o(Jl,"Segment");function xy({assets:e,index:t,state:n=null,opener:r,chat:s,game:i,notes:l,onNotes:c,onSend:d,onClose:p}){let u=ks(
i?.id,i?.sourceDigest),f=s?.lastAssetChange,[h,g]=B(()=>({last:f,paths:new Set}));f&&h.last!==f&&g({last:f,paths:new Set(h.paths).add(f.path)});let b=pe(()=>hb(e,e[t],u,h.paths),[e,t,u,h.paths]),x=b.flatMap(
([,Se])=>Se),[y,A]=B(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=x.find(Se=>Se.key===y.key)??x.find(Se=>Se.path===y.path)??null,K=y.path,{state:k,asset:w}=Mt(K,h.paths.
has(K)?null:y.version),C=vo(w?.dataUrl,w),R=s?.lastCompleteAt??0,M=Ll(K,R),E=M?.kind??(w?.sprite?"sprite":w?.kind)??"image",S=E==="sprite"?M?.sprite??null:null,O=pe(()=>Dl(hl(S)),[S]),_=M?.scenes??[],
P=x.filter(Se=>Se.kind==="background"),N=E==="sprite"?["Alone",...S&&P.length?[Dn]:[],..._.length?["In game"]:[]]:E==="cover"?["Image","In game"]:E==="background"?["Image",..._.length?["In game"]:[]]:
[],[G,I]=B(null),j=N.includes(G)?G:N[0]??"Image",[$,V]=B(null),[Y,X]=B(null),[H,W]=B(0),[ae,de]=B(!0),[ie,ke]=B(1),[U,ee]=B("fit"),[re,Ae]=B(null),[fe,Ie]=B(0),J=L(null),oe=L(null),Q=L(null),ne=my(Q),
ce=O[$]??O.find(Se=>Se.name===y.state)??O[gb(O)]??null,he=Ol(ce),qe=he.includes(Y)?Y:he[0]??"",Pe=Es(ce,qe),ze=Pe?.frames??[],se=ze.length?H%ze.length:0,xe=(j==="Alone"||j===Dn)&&ze.length>1,De=j==="A\
lone"&&ze.length>1,Ke=M?.palette?.colors??null,$e=P.find(Se=>Se.key===re)??P[0]??null,Ze=_[fe]??_[0]??null,Oe=s?.assetChange?.path===K,He=!!c,xn=by(w,M)&&(He||!!(d&&hp(s))),nt=v?.name??w?.name??bt(K),
Re=S?.name||nt,jn=E==="sprite"?[Re,O.length>1?ce?.name:""].filter(Boolean).join(" "):nt;T(()=>{I(null),ee("fit"),W(0),V(null),Ie(0),de(!0)},[K,y.version]),T(()=>W(0),[$,qe]),T(()=>{if(!xe||!ae)return;
let Se=setInterval(()=>W(Js=>(Js+1)%ze.length),vs(S?.animSpeed)/ie);return()=>clearInterval(Se)},[xe,ae,ze.length,S?.animSpeed,ie]),ue(()=>{let Se=r??document.activeElement,Js=J.current;return Js?.focus(
{preventScroll:!0}),()=>{let Xs=document.activeElement;Se?.isConnected&&(Js?.contains(Xs)||Xs===document.body)&&Se.focus({preventScroll:!0})}},[r]);let Ut=[C?.naturalWidth??0,C?.naturalHeight??0,48];j===
Dn?Ut=[dn.width,dn.height,48]:j==="In game"&&Ze?Ut=[(Number(Ze.width)||20)*8,(Number(Ze.height)||18)*8,48]:Pe&&(Ut=[S.canvasWidth,S.canvasHeight,140]);let Wt=U==="fit"?fy(ne,...Ut):U,zo=j!=="In game"||
E!=="cover",ya=o(Se=>{I(Se),ee("fit")},"showView"),Uo=o(Se=>A({key:Se.key,path:Se.path,version:Se.version}),"pick"),Wo=o(Se=>Uo(x[(x.indexOf(v)+Se+x.length)%x.length]),"stepPiece"),va=o(Se=>{de(!1),W(
(se+Se+ze.length)%ze.length)},"stepFrame"),br=x.length>1&&v;py({background:N.includes(Dn)?()=>ya(j===Dn?"Alone":Dn):null,close:p,note:xn?()=>oe.current?.focus():null,piece:br?Wo:null,play:xe?()=>de(Se=>!Se):
null,side:De?va:br?Wo:null,zoom:zo?Se=>ee(Se>0?ji(Wt):zi(Wt)):null},oe);let ye;k==="loading"||!C&&k!=="none"?ye=a("span",{className:"cs-b-th lg loading"}):C?j===Dn?ye=a(ly,{animation:Pe,background:$e,
colors:Ke,image:C,scale:Wt,sprite:S,tiles:ze[se]}):j==="In game"&&E==="cover"?ye=a(iy,{game:i,image:C}):j==="In game"&&Ze?ye=a(sy,{highlight:S?.id??null,refresh:R,scale:Wt,scene:Ze}):Pe?ye=a(Ks,{colors:Ke,
flip:Pe.flip,image:C,scale:Wt,sprite:S,tiles:ze[se]}):ye=a(hy,{image:C,scale:Wt}):ye=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Je=null;j==="In game"&&E!=="cover"&&
_.length>1?Je=a(Jl,{labels:_.map(Se=>Se.name),onPick:Ie,value:_.indexOf(Ze)}):j!=="In game"&&he.length>1&&(Je=a(Jl,{labels:he,onPick:o(Se=>X(he[Se]),"onPick"),value:he.indexOf(qe)}));let Vs=j!=="In ga\
me"&&O.length>1?a(Jl,{className:"cs-v-states",labels:O.map(Se=>Se.name||Re),onPick:V,value:O.indexOf(ce)}):null,so=o(Se=>{let{[K]:Js,...Xs}=l;return c(Se?{...Xs,[K]:{name:nt,text:Se}}:Xs),!1},"saveNot\
e");return a("div",{className:"cs-b-dim",onClick:p,children:m("div",{"aria-label":jn,"aria-modal":"true",className:"cs-v",onClick:o(Se=>Se.stopPropagation(),"onClick"),ref:J,role:"dialog",tabIndex:-1,
children:[m("div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:E==="sprite"?`Sprites / ${Re}`:bb(E)??gl[E]??"Image"}),a("h2",{className:"cs-v-name",title:K,children:jn}),a(
"span",{className:"cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:p,type:"button",children:a(F,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(xb,{notes:l,
onPick:Uo,sections:b,selected:v,sprite:S&&O.length?{colors:Ke,direction:qe,image:C,info:S,onState:V,stateIndex:O.indexOf(ce),states:O}:null}),m("div",{className:"cs-v-main",children:[N.length>1||Je||Vs?
m("div",{className:"cs-v-views",children:[N.length>1?a(Jl,{labels:N,onPick:o(Se=>ya(N[Se]),"onPick"),value:N.indexOf(j)}):null,Vs,a("span",{className:"cs-grow"}),Je]}):null,a(gy,{dark:j===Dn,frameTag:De?
`Frame ${se+1} / ${ze.length}`:null,onStep:br?Wo:null,scale:Wt,setZoom:ee,stageRef:Q,working:Oe,zoomable:zo,children:ye}),j===Dn?a(cy,{backgrounds:P,onPick:o(Se=>Ae(Se.key),"onPick"),picked:$e}):null,
De?a(dy,{frame:se,frames:ze.length,onFrame:o(Se=>{de(!1),W(Se)},"onFrame"),onPlaying:de,onSpeed:ke,onStep:va,playing:ae,speed:ie}):null,He?a(Vp,{action:"Save note",disabled:!xn,initial:l[K]?.text??"",
inputRef:oe,onSubmit:so,placeholder:"Note on this piece"},K):a(Vp,{action:"Send",disabled:!xn,inputRef:oe,onSubmit:o(Se=>!!Se&&d(Se,Se,[{path:K,name:w?.name??bt(K)}]),"onSubmit"),placeholder:"Ask for \
a change"},K),a(ay,{hints:[br?["↑ ↓","Pieces"]:null,De?["← →","Frames"]:br?["← →","Pieces"]:null,xe?["Space","Play"]:null,zo?["+ −","Zoom"]:null,N.includes(Dn)?["B","Background"]:null,xn?
["N",He?"Note":"Change"]:null,["Esc","Close"]].filter(Boolean)})]})]})]})})}o(xy,"AssetPopup");function yy({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:p,unavailable:u=[],onLibraryChanged:f,playerVisit:h,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=le(as),[A,v]=ab(e),[K,k]=B(null),[w,C]=B(null),R=oy({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:f,onSelect:s,pendingGames:i,playerVisit:h,
selection:r,unavailable:u}),{builds:M,composerKey:E,discard:S,draftOptions:O,draftPick:_,elsewhere:P,entries:N,fresh:G,game:I,inlinePlayer:{onClosePlayer:j,onFrame:$,onPlay:V,playerOpen:Y},library:X,opening:H,
pendingItem:W,refuseWhileUpdating:ae,select:de,selected:ie,send:ke,setDraftPick:U,shownChat:ee,shownStored:re,startGame:Ae,startingGame:fe,startOver:Ie,stopEditing:J,stored:oe,title:Q,unreadable:ne,waitingForSelection:ce}=R,
[he,qe]=B(null);T(()=>qe(null),[re,I?.id]);let Pe=o((nt,Re,jn,Ut)=>ke(nt,jn??[],Re??nt,Ut),"sendFromTurn"),ze=a(bg,{entries:N,library:X,onRequestSeen:o(()=>C(null),"onRequestSeen"),request:w,onDiscard:o(
nt=>S(nt),"onDiscard"),onOpenChat:Cn,onSelect:de,onStop:J,selected:ie,title:Q}),se=qb({chat:ee,ctx:e,game:I,hardwareOn:g,onLibraryChanged:f,onPlay:V,pending:W,playing:Y,send:o(nt=>ke(nt),"send")}),xe=ie===
"new"?a("header",{className:"cs-b-head",children:ze}):m("header",{className:"cs-b-head",children:[ze,se?se.track:a(dg,{builds:M,chat:ee,game:I}),se?null:a("span",{className:"cs-grow"}),I&&!P?a(kr,{name:"\
build.gameActions",props:{ctx:e,game:I,busy:!!(x||ee?.busy)}}):null,I&&!P?a(pg,{builds:M,busy:!!(ee?.busy||ee?.opening||ee?.missing||ee?.failure||fe||x),game:I,stored:re,onRestore:o((nt,Re,jn)=>!ae()&&
lg(I.id,nt,Re,jn,(Ut,Wt)=>ke(Ut,[],Wt,{mustLand:!0}),f),"onRestore"),onShow:o(nt=>k({key:nt,stored:re}),"onShow")},I.id):null,W&&!ee?.busy?a(z,{onClick:o(()=>{S(W)},"onClick"),size:"sm",variant:"ghost",
children:"Discard"}):null]}),De=ee?.runtime&&ee.busy?ee.items?.find(nt=>(nt.kind==="clarify"||nt.kind==="approval")&&!nt.answered):null,Ke=a("div",{className:"cs-b-hello",children:m("div",{className:"\
cs-col",children:[a("p",{className:"cs-small",children:H?"Opening the conversation…":`Tell ${we} what to make or change in ${Q}.`}),H?a("div",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},
"b"),a("i",{},"c")]}):null]})}),$e=p||(ne?"Could not read the selected game.":null),Ze=$e?a("p",{className:"cs-error cs-b-library-error",role:"alert",children:$e},"library-error"):null,Oe;ce?Oe=$e?null:
a("div",{className:"cs-b-empty",children:a(Ye,{quiet:!0,children:"Reading your games…"})}):P?Oe=a("div",{className:"cs-b-empty",children:a("p",{className:"cs-small",children:`This game’s conversatio\
n is in the ${I.session.profileName?`“${I.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):ee?.missing?Oe=m("div",{className:"cs-b-empty",children:[
a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),I?a(z,{disabled:fe,onClick:Ie,size:"sm",children:"Start a new conversation"}):null]}):
ee?.failure?Oe=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${ee.failure}`}),a(z,{onClick:o(()=>{Ai(re)},"onClick"),size:"sm",variant:"\
outline",children:"Try again"})]}):(!ee?.items?.length||ee.unsettled)&&!ee?.busy?Oe=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b-col",children:[Ke,(Y||_n(I))&&!H?a("div",{className:"\
cs-b-her",children:Y?a(Ms,{ctx:e,game:I,onSend:Pe,note:null,onClose:j,onFrame:$,stored:re},`player:${I.id}`):a(Eo,{game:I,onPlay:V,state:"ready"})}):null]})}):Oe=a(ty,{chat:ee,ctx:e,empty:Ke,game:I,onClosePlayer:j,
onFrame:$,onPlay:V,onSend:Pe,focusTurn:K?.stored===re?K:null,onFocusHandled:k,playerOpen:Y,stored:re},re??"none");let He=!ce&&a(Cg,{busy:!!ee?.busy,game:I,fresh:G,disabled:!!(!b||x||fe||P||ee?.opening||
ee?.missing||ee?.failure||!G&&!ee?.runtime),onSend:ke,onStop:o(()=>{mp(re)},"onStop"),picker:P||ee?.missing?null:G?a(Np,{ctx:e,disabled:fe||x,onPick:U,options:O,pick:_}):re?a(Gg,{chat:ee,ctx:e,disabled:!ee?.
runtime,stored:re}):null,placeholder:x?"hermretro is updating. You can send again in a moment.":fe?"Starting the conversation…":ee?.busy?`Reply to ${we}…`:se?.placeholder??`Tell ${we} what to chan\
ge in ${Q}…`,status:ee?a(Px,{chat:{...ee,stored:re},onStop:o(()=>{mp(re)},"onStop")}):null,ask:De&&re?a(Mx,{item:De,stored:re},De.requestId??"prompt"):se?.ask??null,review:se?.review??null,stored:re,
draftKey:oe??I?.id??null},`composer:${E}`),gr=ie==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(yr,{id:"platformer"},"level"),xe,Ze,a(za,{draftFocus:t,onStart:Ae,updating:x,picker:a(Np,
{ctx:e,onPick:U,options:O,pick:_,up:!1})},"new"),a(yg,{entries:N,onAll:o(nt=>C(Re=>({view:nt,seq:(Re?.seq??0)+1})),"onAll"),onSelect:de,others:X},"shelf")]}):m("div",{className:"cs-b-chat",children:[xe,
Ze,m("div",{className:"cs-b-body",children:[...se?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[a(Or.Provider,{value:se.view,children:Oe},"body"),He]},"main"),
se.sheet]},"plan")]:[Oe,He],he?a(xy,{...he,chat:ee,game:I,notes:se?.notes,onClose:o(()=>qe(null),"onClose"),onNotes:se?.onNotes,onSend:re?(...nt)=>ag(re,...nt):null},"popup"):null]})]}),xn=ie!=="new"&&
ee&&y?.stored===re?a(fb,{chat:ee,onWidth:v,picked:y,stored:re,width:A},`helper:${re}:${y.key}`):null;return a(qt.Provider,{value:Rx(I,ee?.items??[]),children:a(Lr.Provider,{value:qe,children:m("div",{
className:"cs-b","data-helper":xn?"true":void 0,style:xn?lb(A):void 0,children:[gr,xn]})})})}o(yy,"BuildPage");async function $E(e){if(Pt())throw new Error(rn);let{data:t}=await Ft(Ca,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o($E,"createStudioProf\
ile");var Jp=null;function Xp(e){return Jp??=$E(e).finally(()=>{Jp=null}),Jp}o(Xp,"createStudioProfileOnce");var Zl=[q,"install"],Ui="installStartPending",vy="start_admitted",HE=6e4,YE=new Set(["idle","running","done","failed","cancelled","interrupted"]),un="The install status could not be confirmed.",QE="Th\
e game tools are being installed.";function Ts(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&YE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(Ts,"confirmedInstall");function pn(e){return e.storage.get(Ui,null)}o(pn,"pendingStart");function ky(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(ky,"validAdmission");function qr(e,t){return ky(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(qr,"sameAdmission");function Zp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Zp,"installBusy");async function wy(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:i}=await Ft(Wn,s,3e4);if(Ts(i))return i;n=i}catch(s){let{message:i,notLoaded:l}=be(s);n={error:i,unsupported:l}}let r=e.getQueryData(Zl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||un}}o(wy,"fetchInstall");function Xl(e,t){return e&&t?.ok===!0&&qr(e.admission,t.expired_admission)}o(Xl,"expired");function eu({ctx:e,
enabled:t,polling:n}){let r=Fe(),s=L(!1),[i,l]=B(null),c=pn(e),d=Ee({queryKey:Zl,queryFn:o(()=>wy(r,pn(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let K=v?.state?v.state.data:v;return pn(e)||K?.ok===
!1||Zp(K)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),p=!d.isError&&Ts(d.data),u=Zp(d.data),f=c&&!Xl(c,d.data),h=i===!0||!!f&&qr(i,c.admission),g=d.isError?be(d.error).message:d.data?.error,b=f&&(c.error||
un)||!p&&(g||d.data&&un)||null,x=!f&&!u&&p;return T(()=>{Xl(c,d.data)&&qr(c.admission,pn(e)?.admission)&&e.storage.set(Ui,null)},[e,c,d.data]),{...d,busy:u,canStart:x,start:o(async()=>{if(!t||!x||s.current||
pn(e)||Pt())return null;s.current=!0,l(!0);let v=null;try{let{data:K}=await Ft(Wn,{action:"prepare_start"},3e4);if(K?.ok!==!0||!ky(K.admission))return{ok:!1,error:K?.error||un};if(pn(e)||Pt())return null;
if(e.storage.set(Ui,{admission:K.admission}),!qr(K.admission,pn(e)?.admission))return{ok:!1,error:un};v=K.admission}catch(K){return{ok:!1,error:be(K).message||un}}finally{s.current=!1,l(v)}try{let K;try{
K=(await Ft(Wn,{action:vy,admission:v},HE)).data}catch(C){K={error:be(C).message}}let k=qr(v,K?.admission)&&Ts(K,!0),w=K?.ok===!1&&(qr(v,K.admission)&&typeof K.code=="string"&&!!K.code&&K.code!=="UNAV\
AILABLE"||K.error===`Unknown action '${vy}'.`);if(!qr(v,pn(e)?.admission))return null;if(k){if(await r.cancelQueries({queryKey:Zl}),!qr(v,pn(e)?.admission))return null;r.setQueryData(Zl,K)}if(k||w)e.storage.
set(Ui,null);else{let C=K?.error||un;e.storage.set(Ui,{admission:v,error:C}),K={...K,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),K}finally{l(K=>K===v?null:K)}},"start"),starting:h,unavailable:b,
confirmIdle:o(async()=>{let v=pn(e),K=await wy(r,v),k=pn(e);return s.current||Zp(K)?QE:v&&!Xl(v,K)||k&&!Xl(k,K)?k?.error||v?.error||un:Ts(K)?null:K.error},"confirmIdle"),updateBlock:b||(p?null:un)}}o(
eu,"useInstall");function VE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(VE,"nodeState");var Ay=["firmware","devmode","devicecli","hardware"],JE=["profile","toolchain",...Ay],XE={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Is={firmware:"firmwareD\
one",devmode:"devmodeDone"};function Wi(e){let[t,n]=B(()=>({...je(e,"setup",{})??{}}));return[t,o(s=>n(i=>{let l={...i,...s};return ve(e,"setup",l),l}),"update")]}o(Wi,"useSetupMemory");function ZE(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(ZE,
"toolchainState");function qi({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,i=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?VE(s.node).ok?ZE(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:i?i.state==="installed"||i.state===
"bundled"?"done":i.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return JE.map(c=>({id:c,title:XE[c],hardware:Ay.includes(c),manual:c in Is,state:l[c],
complete:l[c]==="done"}))}o(qi,"computeSteps");var Ds={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var eK=66e4;function tK(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(tK,"needsClaude");function nK(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(nK,"signInError");function tu({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,i]=B([]),l=L(null);ue(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let p=n;i(u=>[...u,p]);try{let u=await gt(si,{},eK);if(u?.claude_login?.signed_in!==!0)throw new Error(nK(u));let f=l.current;if(f?.scope!==p)return;D.notify({kind:"success",message:"Si\
gned in to Claude"}),await f.onSignedIn()}catch(u){l.current?.scope===p&&D.notify({kind:"error",message:Ve(u,"sign in to Claude")})}finally{i(u=>u.filter(f=>f!==p))}},"signIn")}}o(tu,"useClaudeSignIn");
function rK(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ds[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ds[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>D.navigate(Yo),"onClick"),children:"Repair"}}}o(rK,"ban\
nerParts");function nu({step:e,profile:t,signIn:n}){let{text:r,button:s}=rK(e,tK(e,t),n);return m("div",{className:"cs-repair",role:"status",children:[a(F,{name:"warning",size:14}),a("span",{children:r}),
a(z,{...s,size:"sm",variant:"outline"})]})}o(nu,"RepairBanner");var Sy=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Ey=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Os="Restart Hermes to load the updated plugin.";function oK(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(oK,"requireAnswer");function Co({owner:e,route:t,revision:n}){return e===Be()&&wn(e,t,n)}o(Co,"bindingCurrent");function $r(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o($r,"repairable");async function Ky(e,t,n={},r=6e4){let{route:s}=e,i=o(()=>Co(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=s?await D.requestProfile(s,t,n,r):await D.request(t,n,r);if(!i())throw new Error("The studio connection changed.");return l}o(Ky,"readAt");async function lt(e,t,n,r){
return oK(await Ky(e,t,n,r))}o(lt,"requestAt");async function ec(e){return!!(await lt(e,Ct,{sync:!1})).restart_needed}o(ec,"restartNeeded");async function $i(e){let t=Lt.get(),n={owner:e,revision:t,route:null},
r;try{if(r=await lt(n,Un),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!be(c).notLoaded)throw c}let i=((typeof D.profileRoutes=="function"?await D.profileRoutes():
[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(Xe(d)===Ce)-+(Xe(c)===Ce)),l=!1;for(let c of i){if(r&&Xe(c)!==Ce)continue;let d={owner:e,revision:t,route:c},
p;try{p=await lt(d,Un)}catch(u){if(be(u).notLoaded)continue;throw u}if(!(r&&p.installation!==r.installation)){if(p.studio_route||!r)return{...d,data:p,stale:!p.studio_route&&Xe(c)===Ce};l||=p.session===
r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...i.filter(d=>Xe(d)===Ce),null,...i.filter(d=>Xe(d)!==Ce)]){let d={owner:e,revision:t,route:c};try{let p=await lt(d,Ct,{sync:!1});if(p.plugin?.
id==="hermretro"){let u=Xe(c)??p.profile?.name??e.profile,f=i.find(h=>h.connectionId===(e.connectionId??"local")&&h.targetProfile===u&&h.profile===(c?.profile??e.profile));return{...d,activationRoute:f,
data:{state:"legacy",status:p}}}}catch(p){if(!be(p).notLoaded)throw p}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o($i,"readFirstRun");async function ru(e,t=!1){let n=await $i(
Be());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await Ky(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error(
"Studio models are unavailable.");return r.providers}o(ru,"studioModels");var No={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},sK={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function Cy(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(Cy,"componentState");var Ny={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function ou(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=o(p=>n.reduce((u,f)=>u+(f[p]??0),0),"sum"),l=i("bytes"),c=n.every(p=>p.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(p=>No[p.id]).join(" + "),detail:dt(l)+(c?" / "+dt(c):"")+(d?" · "+dt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=Ny[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+No[r.id]}}o(ou,"instal\
lActivity");function iK(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(iK,"statusLabel");function su({flow:e,onBuild:t}){
let[n,r]=B(!1),[s,i]=B(!1),[l,c]=B(""),d=L(null),{data:p,progress:u,retry:f}=e,h=Object.keys(No).find(C=>Cy(u,C)==="failed"),g=ou(u),b=u?.run?.staged?g?.percent:Number.isFinite(u?.fraction)?Math.round(
u.fraction*100):null,x=e.state==="error"||e.state==="offline",y=iK(e,h,b,g);T(()=>{if(!n)return;let C=o(R=>{d.current?.contains(R.target)||r(!1)},"close");return document.addEventListener("pointerdown",
C),()=>document.removeEventListener("pointerdown",C)},[n]);let A=o(async C=>{i(!0),c("");try{await C(),e.reload()}catch(R){c(R.message)}finally{i(!1)}},"act"),v=o((C,R,M=!1)=>a("button",{type:"button",
disabled:s||M,onClick:o(()=>{A(R)},"onClick"),children:C},C),"action"),K=u?.state==="cancelled",k=h&&u.run.components[h].error,w=l||e.error||f&&(k||!K&&u.error);return e.state==="ready"&&t?a("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):m("div",{className:"cs-fr-install",ref:d,onKeyDown:o(C=>{C.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
m("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||f),onClick:o(()=>r(!n),"onClick"),children:[a(F,{name:x||f?"warning":"cloud-download",size:14}),a(
"span",{role:"status",children:y}),a(F,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&m("section",{"aria-label":"Game tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(No).map(([C,R])=>{let M=Cy(u,C);return m("div",{children:[R,a("span",{"data-state":M,children:M==="running"&&Ny[u.run?.
components?.[C]?.activity?.stage]||sK[M]})]},C)}),w&&a("p",{role:"alert",children:w}),x?a("button",{type:"button",onClick:e.reload,children:"Check again"}):f?v(h&&!K?"Retry "+No[h]:"Resume install",()=>e.
request("retry_install")):u?.state==="running"&&u.run_id===p.operation&&v("Pause",e.cancel,!!u.cancel_requested_at),$r(p)&&v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(su,
"InstallStatus");var tc=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],Hr="update",mn="updatePending",aK=3e5;function Xt(e,t,n,r){return e.route?D.requestProfile(
e.route,t,n,r):D.request(t,n,r)}o(Xt,"requestOn");async function iu(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=D.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function")return null;let s=(await D.profileRoutes().catch(()=>[])??[]).find(i=>Xe(i)===t);return s?{route:s,profile:t}:
null}o(iu,"installTarget");async function nc(e=!1){let t=Be(),n=ht();if(n)return{route:n.route,profile:Ce,owner:t};if(typeof D.profileRoutes!="function"||typeof D.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await D.profileRoutes()??[]).find(i=>Xe(i)===Ce&&(i.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Ce,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(nc,"studioReloadTarget");var lK=new Set(["starting","working","waiting","streaming"]);async function fn(e){
if(!e)return[];let t=await Xt(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>lK.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(fn,"busyChats");function Gs(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o(Gs,"busySentence");function By(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===q||n?.key===q)??null}o(By,"pluginRow");async function rc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(rc,"refreshDesktopHalf");async function cK(e){if(e.owner&&e.owner!==Be())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof D.profileRoutes!="function")return!1;
let i=Xe(t)??e.profile??s.profile;if(t=(await D.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&Xe(c)===i),!t||s!==Be())return!1}let n=o(s=>D.requestProfile(t,"plugins.manage",{action:"\
toggle",name:q,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(cK,"reloadStudio");async function Ry({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:i=2e3,checkTries:l=5}){if(e&&t.profile===Ce&&e.profile!==Ce){let d=await r();if(d)return{ok:!1,error:d};let p;try{p=await Xt(e,Ca,{},24e4)}catch(u){p={ok:!1,error:String(u?.message??u)}}if(!p?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${p?.error??"no answer"})`}}for(let d=0;;){let p;try{p=await n(),d=0}catch(u){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(u?.message??u)})`};p=null}if(p&&!p.length)break;p&&s(p),await new Promise(u=>globalThis.setTimeout(u,i))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await cK(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(Ry,"loadIntoStudio");async function oc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:i,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:p=o(()=>{},"refused"),remember:u=o(()=>{},"remember"),waitMs:f=2e3,checkTries:h=5}){
let g;try{g=await s()}catch(v){return{kind:"failed",error:`Could not check whether a game is being built (${String(v?.message??v)})`}}if(g.length)return{kind:"busy",chats:g};let b=await i();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(v=>(r||p(),v),"refuse"),y;try{y=await Xt(e,"plugins.manage",{action:"update",name:q,...n},aK)}catch(v){let K=String(v?.message??v??"The update did not finish.");
return typeof v?.code=="number"?x({kind:"failed",error:K}):{kind:"partial",error:`Hermes's answer was lost (${K}), so the update may not have finished`}}if(y?.scan_blocked){let v=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:v,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let A=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let v=await Ry({install:e,studio:t,busy:s,confirmInstallIdle:i,onWaiting:c,waitMs:f,checkTries:h});if(!v.ok)return{kind:"partial",error:v.error};A=!v.reloaded||A}return l(
2),u({result:"updated",restart:A,at:Date.now()}),{kind:"updated",restart:A,pageRefreshed:await rc()}}o(oc,"runUpdate");async function sc({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(u){return{kind:"failed",error:`Could not check whether a game is being built (${String(u?.message??u)}\
)`}}if(d.length)return{kind:"busy",chats:d};let p=await Ry({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return p.ok?p.reloaded?(s(),{kind:"reloaded",pageRefreshed:await rc()}):
{kind:"restart"}:{kind:"failed",error:p.error}}o(sc,"runReload");async function dK(e){let{status:t}=e.data,n=Xe(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ce)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(Os);let s={profile:n,route:r},i=await sc({install:null,studio:s,busy:o(()=>fn(s),"busy"),loadedNow:o(()=>{if(!Co(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await lt({...e,route:r},Wn,{action:"status"});return Ts(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:un},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(Gs(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(
Os)}o(dK,"activate");function My({binding:e,reload:t}){let[n,r]=B(!1),[s,i]=B(""),l=o(async()=>{r(!0);try{await dK(e),Co(e)&&t()}catch(c){Co(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),s&&a("p",{role:"alert",children:s}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),a("button",{disabled:n,onClick:o(()=>D.navigate(Qo),"onClick"),children:"Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}o(My,"LegacyGateway");var ic=o(e=>"pendingProviderDefault:"+e,"key");function Py(e,t,n,r,s){let i=je(e,ic(t));if(i?.visit===n&&i.localOnly===s&&JSON.stringify(i.pick)===JSON.stringify(r))return i.id;let l=Date.now().toString(
36)+"-"+Math.random().toString(36).slice(2),c={visit:n,id:l,pick:r,localOnly:s,before:je(e,"buildModel")};if(!ve(e,ic(t),c))throw new Error("Could not save model preferences.");return l}o(Py,"stagePre\
ference");function Yr(e,{session:t,provider_finish:n}){if(!e||!t||!n)return;let r=je(e,ic(t));!r||r.visit!==n.visit||r.id!==n.id||(JSON.stringify(je(e,"buildModel"))===JSON.stringify(r.before)&&Ep(e,r.
pick),ve(e,ic(t),null))}o(Yr,"reconcilePreference");function ir({id:e,label:t}){let n=xl(e);return n?m("span",{className:"cs-fr-logo","aria-hidden":!0,children:[a("img",{alt:"",src:n.light}),a("img",{alt:"",src:n.dark})]}):a("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(ir,"ProviderLogo");function _y({connections:e,models:t,save:n,refresh:r,back:s,localOnly:i}){let[l,c]=B(null),d=e.map(v=>({...v,studio:ns(t,v.provider)})).filter(v=>v.studio?.authenticated&&v.studio.models?.length),p=l?
d.find(v=>v.provider===l.provider):d[0],u=p?.studio,f=l?u?.models.includes(l.model)?l.model:"":u?.models[0],h=u?.capabilities?.[f],g=!f||_r(h)?[]:Tr(h),b=l?.effort??"",x=f&&(!b||g.some(([v])=>v===b)),
y=o(()=>{if(!x)return;let v={provider:p.provider,model:f,...b?{effort:b}:{}};c(v),n(v)},"submit"),A=o(v=>{let K=d.find(k=>k.provider===v);c({provider:v,model:K.studio.models[0]})},"chooseProvider");return m(
et,{children:[a("h2",{children:"Model defaults"}),d.length?m(et,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:p?.provider??"",onChange:v=>A(v.target.value),children:[
!p&&a("option",{disabled:!0,value:"",children:"Choose a provider"}),d.map(v=>m("option",{value:v.provider,children:[v.label," · ",v.profile]},v.provider))]})]}),u&&m("label",{className:"cs-fr-field",
children:["Default model",m("select",{value:f,onChange:v=>c({provider:p.provider,model:v.target.value}),children:[!f&&a("option",{disabled:!0,value:"",children:"Choose a model"}),u.models.map(v=>a("op\
tion",{value:v,children:Ss(v)},v))]})]}),!!f&&(!!g.length||!x)&&m("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-effor\
ts",children:[["","Default"],...g].map(([v,K])=>a("button",{"aria-pressed":v===b,onClick:()=>c({provider:p.provider,model:f,effort:v}),children:K},v))})]})]}):a("p",{role:"status",children:"No studio \
models available"}),m("div",{className:"cs-fr-actions",children:[a("button",{onClick:s,children:"Back"}),a("button",{onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:"Ski\
p for now"}),!!d.length&&a("button",{className:"cs-fr-primary",disabled:!x,onClick:y,children:i?"Use for new games":"Save defaults"})]})]})}o(_y,"ProviderDefaults");var Ls={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable",plugin:"Hermes plugin",native:"Hermes sign-in",local:"Local",browser_key:"\
Browser key",external_process:"External sign-in",aws_sdk:"AWS identity",vertex:"Google identity",oauth_device_code:"Device code",oauth_external:"Account",oauth_minimax:"Device code"},au=o(e=>`${Ls[e.kind]}\
 · ${e.profile}`,"sourceLabel"),Fs=o((e,t)=>e.length?["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),Ty=o((e,t)=>{Promise.resolve().then(
()=>e("skip_providers",{visit:t})).catch(()=>{})},"leave");function ac({ctx:e,request:t,restartNeeded:n,onDone:r,ready:s=!0,skipOnLeave:i=!1}){let[l,c]=B(null),[d,p]=B({}),[u,f]=B({}),[h,g]=B(null),[b,
x]=B(null),[y,A]=B(""),[v,K]=B(""),[k,w]=B(!1),[C,R]=B(0),[M,E]=B(null),[S,O]=B(!1),[_,P]=B(!1),N=L(null);T(()=>{if(!s)return;let X=!0;return c(null),g(null),p({}),f({}),A(""),E(null),K(""),O(!1),P(!1),
n().then(H=>{if(H)throw new Error(Os);return X&&t("manage_providers")}).then(H=>{if(H){if(!H.visit)throw new Error(Os);if(!X){i&&Ty(t,H.visit);return}return Yr(e,H),N.current=H.visit,O(!0),t("discover\
_providers",{visit:H.visit,connections:!0}).then(W=>{X&&(Array.isArray(W.connections)&&g({...W,session:H.session}),x(W.model_revision),c(W.providers))})}}).catch(H=>{X&&K(H.message)}),()=>{X=!1,i&&N.current&&
Ty(t,N.current),N.current=null}},[t,C,s]);let G=o(X=>X.sources.find(H=>H.id===u[X.provider])??X.sources.find(H=>H.kind!=="unavailable")??X.sources[0],"sourceFor"),I=(l??[]).filter(X=>d[X.provider]).map(
G).filter(X=>X.kind!=="unavailable"),j=I.flatMap(X=>X.models.map(H=>({source:X.id,model:H}))),$=j.find(X=>JSON.stringify(X)===y),V=o(async X=>{let H=N.current;if(H){w(!0),K("");try{X==="skip_providers"?
await t(X,{visit:H}):await t(X,{visit:H,source:M?.source,sources:I.map(W=>W.id),default_model:$?{...$,revision:b}:null},X==="provider_sign_in"?315e3:void 0),N.current===H&&(N.current=null,O(!1)),r()}catch(W){
K(W.message),E(W.code==="SIGN_IN_REQUIRED"?W:null),W.code==="PROVIDERS_REOPENED"&&P(!0)}finally{w(!1)}}},"perform"),Y=o(()=>{E(null),_||K("")},"revise");return{rows:l,picked:d,model:y,setModel:A,error:v,
busy:k,login:M,opened:S,sourceFor:G,selected:I,opts:j,choice:$,perform:V,inventory:h,visit:N,request:t,onDone:r,toggle:o(X=>{Y(),p({...d,[X]:!d[X]})},"toggle"),pickSource:o((X,H)=>{Y(),f({...u,[X]:H})},
"pickSource"),reload:o(()=>{Y(),R(X=>X+1)},"reload")}}o(ac,"useProviderPicker");var lu="claude-subscription-directsdk-experimental",du=o(e=>Ls[e.method]??Ls[e.kind]??"Hermes","label"),pu=o(e=>[e.profile,e.account].filter(Boolean).join(" · "),"profileLabel"),Iy=o(e=>["api_key","t\
oken","browser_key"].includes(e.method),"keyMethod"),pK=o(e=>Iy(e)?"keys":e.method==="local"?"custom-endpoints":"accounts","menu");function lc(e){let t=e.method==="shared_oauth"?"default":q;D.navigate(
Sa(pK(e),t,Yt()))}o(lc,"openProvider");function Dy(e,t){return e.sources.find(n=>n.id===t[e.provider])??e.sources.find(n=>n.kind!=="unavailable")??e.sources[0]}o(Dy,"sourceFor");function uK({rows:e,selected:t,
sources:n,change:r,warnings:s}){let[i,l]=B(""),c=e.filter(d=>d.label.toLowerCase().includes(i.trim().toLowerCase()));return m(et,{children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Import providers"}),m("span",{children:[e.length," found"]})]}),e.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:i,onChange:d=>l(d.target.value)}),
a("div",{className:"cs-fr-list",children:c.map(d=>{let p=Dy(d,{...n,...t}),u=t[d.provider]===p.id;return m("div",{className:"cs-fr-row cs-fr-select","data-picked":u||void 0,children:[a("button",{type:"\
button","aria-pressed":u,"aria-label":(u?"Remove ":"Add ")+d.label,disabled:p.kind==="unavailable",onClick:()=>r(d,u?null:p.id),children:u?"✓":"+"}),a(ir,{id:d.provider,label:d.label}),m("div",{children:[
a("strong",{children:d.label}),p.plugin&&a("small",{children:p.plugin})]}),d.sources.length===1?a("small",{children:pu(p)}):a("select",{"aria-label":"Source for "+d.label,value:p.id,onChange:f=>r(d,f.
target.value,!0),children:d.sources.map(f=>m("option",{value:f.id,children:[pu(f)," · ",du(f)]},f.id))}),a("small",{title:p.reason||void 0,children:p.kind==="unavailable"?p.reason:du(p)})]},d.provider)})}),
!c.length&&a("p",{role:"status",children:e.length?"No matching providers":"No provider connections found"}),!!s.length&&m("p",{role:"alert",children:["Could not scan ",s.join(", ")]})]})}o(uK,"Selecti\
on");function cu({row:e,action:t,skip:n,status:r,retry:s}){return m("div",{className:"cs-fr-row cs-fr-act",children:[a(ir,{id:e.provider,label:e.label}),m("div",{children:[a("strong",{children:e.label}),
a("small",{children:[du(e),pu(e)].join(" · ")}),r&&a("small",{role:"status",children:r})]}),m("span",{children:[t&&a("button",{type:"button",onClick:t.run,children:t.label}),s&&a("button",{type:"butt\
on",onClick:s,children:"Check again"}),n&&a("button",{type:"button",onClick:n,children:"Skip"})]})]})}o(cu,"Account");function cc({ctx:e,picker:t,read:n,settings:r}){let{inventory:s,request:i,visit:l,
onDone:c,perform:d}=t,p=Fe(),u="providerSelection:"+s.session,[f,h]=B(s),[g,b]=B(()=>je(e,u,{})??{}),[x,y]=B({}),[A,v]=B(s.connections.length&&!Object.keys(g).length?"accounts":"select"),[K,k]=B([]),[
w,C]=B(null),[R,M]=B([]),[E,S]=B(!1),[O,_]=B(!1),[P,N]=B(""),G=L(!1),[I,j]=B(0),$=l.current,V=o(()=>l.current===$&&!!$,"current"),Y=o((J,oe={},Q)=>{if(!V())throw new Error("Provider setup changed.");return i(
J,{visit:$,connections:!0,...oe},Q)},"call"),X=o(async J=>{if(!(G.current||!V())){G.current=!0,_(!0),N("");try{await J()}catch(oe){V()&&N(oe.message)}finally{G.current=!1,_(!1)}}},"run"),H=f.providers,
W=H.map(J=>({...J,...Dy(J,{...x,...g})})).filter(J=>J.id===g[J.provider]&&J.kind!=="unavailable"),ae=o((J,oe,Q=!1)=>{Q&&y({...x,[J.provider]:oe});let ne={...g};oe&&(!Q||g[J.provider])?ne[J.provider]=oe:
delete ne[J.provider],b(ne),ve(e,u,ne)},"change"),de=o(async()=>{let J=await Y("discover_providers");return V()&&h(J),J},"scan"),ie=o(async(J=!1)=>{let oe=await ru(s.session,J);return V()&&(M(oe),j(Q=>Q+
1)),oe},"catalog");T(()=>{A==="accounts"&&X(()=>ie())},[]),T(()=>{if(!I||O||A!=="defaults"&&A!=="accounts")return;let J=!0,oe=setTimeout(async()=>{if(!(!V()||G.current))try{let Q=await ru(s.session);J&&
V()&&!G.current&&M(Q)}catch{}},5e3);return()=>{J=!1,clearTimeout(oe)}},[I,O,A,$]);let ke=o(async J=>{try{let oe=Be(),Q=J?Py(e,s.session,$,J,E):null,ne=await Y("finish_providers",{preference_id:Q,default_model:J&&
!E?{provider:J.provider,model:J.model,revision:f.model_revision}:null});V()&&Q&&Yr(e,{session:s.session,provider_finish:{visit:$,id:Q}}),V()&&ne.provider_ids&&di(oe,ne.provider_ids)}catch(oe){throw J&&
oe.code==="IMPORT_CONFLICT"&&S(!0),oe}V()&&(ve(e,u,{}),l.current=null,p.invalidateQueries({queryKey:[q,"models"]}),c())},"done"),U=o(async(J,oe=!1)=>{if(["native","existing"].includes(J.kind)&&(oe&&J.
plugin===lu&&await n(si,{},66e4),!ns(await ie(J.kind==="native"),J.provider)?.authenticated))throw new Error("Sign in to "+J.label+" in HermRetro.");let Q=oe&&J.kind==="sign_in"?"provider_sign_in":"im\
port_providers";await Y(Q,{sources:[J.id],source:J.id,stage:!0,profile:J.profile,studio_provider:J.provider},oe?315e3:void 0),V()&&(b(ne=>{let ce={...ne};return delete ce[J.provider],ve(e,u,ce),ce}),h(
ne=>({...ne,connections:[...ne.connections.filter(ce=>ce.provider!==J.provider),J]})),k(ne=>ne.filter(ce=>ce.id!==J.id)))},"connect"),ee=o(async()=>{await de(),S(!1),v("defaults"),await ie(!0)},"defau\
lts"),re=o(async()=>{if(!W.length)return ke();v("connect"),k(W);let J=[];for(let oe of W)if(!["plugin","native","sign_in"].includes(oe.kind))try{await U(oe)}catch(Q){J.push(oe.label+" · "+Q.message)}
J.length?N(J.join(" ")):W.some(oe=>["plugin","native","sign_in"].includes(oe.kind))?await de():await ee()},"start"),Ae=o(async J=>{await Y("enable_provider_plugin",{sources:[J.id]},24e4);let oe=await de();
if(C(null),!V())return;let Q={...g},ne=!1,ce=K.map(he=>{if(he.kind!=="plugin")return he;let qe=oe.providers.find(ze=>ze.provider===he.provider)?.sources??[];if(he!==J&&qe.some(ze=>ze.id===he.id))return he;
let Pe=qe.filter(ze=>he.plugin_source&&ze.plugin_source===he.plugin_source);return Pe.length!==1||["plugin","unavailable"].includes(Pe[0].kind)?(delete Q[he.provider],ne=!0,he):(Q[he.provider]=Pe[0].id,
{...he,...Pe[0]})});if(b(Q),ve(e,u,Q),ne)throw v("select"),new Error("Review the changed provider connections.");k(ce)},"enable"),fe=o(J=>{if(J.kind==="existing")return{label:"Check again",run:o(()=>X(
()=>U(J)),"run")};if(J.kind==="plugin")return{label:"Enable plugin",run:o(()=>C(J),"run")};if(J.kind==="native"&&J.plugin!==lu)return{label:"Open Hermes",run:o(()=>lc(J),"run")};let oe=["native","sign\
_in"].includes(J.kind);return{label:oe?"Sign in":"Import",run:o(()=>X(()=>U(J,oe)),"run")}},"actionFor"),Ie=o(()=>{ve(e,u,{}),d("skip_providers")},"skip");return m("section",{className:"cs-fr-provider\
s","aria-label":"Model providers",onKeyDown:J=>{J.key!=="Escape"&&J.stopPropagation()},children:[a("fieldset",{disabled:O||t.busy||!V(),children:w?m(et,{children:[a("h2",{children:"Enable provider plu\
gin?"}),m("div",{className:"cs-fr-one",children:[a(ir,{id:w.provider,label:w.label}),m("div",{children:[a("strong",{children:w.plugin}),m("small",{children:[w.profile," → HermRetro"]})]})]}),m("div",
{className:"cs-fr-actions",children:[a("button",{onClick:()=>C(null),children:"Cancel"}),a("button",{className:"cs-fr-primary",onClick:()=>X(()=>Ae(w)),children:"Enable in HermRetro"})]})]}):A==="sele\
ct"?m(et,{children:[a(uK,{rows:H,sources:x,warnings:f.skipped_profiles??[],selected:g,change:ae}),m("div",{className:"cs-fr-actions",children:[a("button",{className:"cs-fr-primary",disabled:!!H.length&&
!W.length,onClick:()=>X(re),children:Fs(H,W)}),a("button",{onClick:()=>X(de),children:"Refresh"}),a("button",{onClick:()=>lc({}),children:"Hermes Accounts"}),f.connections.length?a("button",{onClick:()=>v(
"accounts"),children:"Back"}):a("button",{onClick:Ie,children:r?"Close":"Skip for now"})]})]}):A==="connect"?m(et,{children:[a("h2",{children:"Connect providers"}),m("div",{className:"cs-fr-list",children:[
f.connections.filter(J=>!K.some(oe=>oe.provider===J.provider)).map(J=>a(cu,{row:J,status:"Imported"},J.provider)),K.map(J=>a(cu,{row:J,action:fe(J),retry:J.kind==="native"?()=>X(()=>U(J)):null,skip:()=>{
ae(J,null),k(K.filter(oe=>oe!==J))}},J.id))]}),m("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>v("select"),children:"Back"}),a("button",{className:"cs-fr-primary",disabled:!!K.length,
onClick:()=>X(ee),children:"Choose defaults"}),a("button",{onClick:()=>X(()=>ke()),children:"Finish later"}),P&&a("button",{onClick:()=>lc(K[0]??{}),children:"Hermes Accounts"})]})]}):A==="accounts"?m(
et,{children:[a("h2",{children:"Model providers"}),a("div",{className:"cs-fr-list",children:f.connections.map(J=>{let Q=ns(R,J.provider)?.authenticated?"Connected":"Check connection",ne=o(()=>J.plugin===
lu?X(async()=>{await n(si,{},66e4),await ie(!0)}):lc(J),"reconnect");return a(cu,{row:J,status:Q,action:{label:Iy(J)?"Manage key":J.method==="local"?"Manage endpoint":"Sign in again",run:ne}},J.provider)})}),
m("div",{className:"cs-fr-actions",children:[a("button",{onClick:()=>v("select"),children:"Import providers"}),a("button",{onClick:()=>X(()=>ie(!0)),children:"Refresh"}),a("button",{className:"cs-fr-p\
rimary",onClick:()=>X(ee),children:"Choose defaults"}),a("button",{onClick:()=>X(()=>ke()),children:r?"Done":"Continue"})]})]}):a(_y,{localOnly:E,connections:f.connections,models:R,save:J=>X(()=>ke(J)),
refresh:()=>X(()=>ie(!0)),back:()=>v(f.connections.length?"accounts":"select")})}),O&&a("small",{role:"status",children:"Checking providers…"}),(P||t.error)&&a("p",{role:"alert",children:P||t.error}),
P&&a("button",{disabled:O,onClick:t.reload,children:"Rescan providers"})]})}o(cc,"ProviderConnections");function dc({ctx:e,request:t,read:n,restartNeeded:r,onDone:s,skipOnLeave:i}){er(n);let[l,c]=B(""),d=ac({ctx:e,request:t,restartNeeded:r,onDone:s,skipOnLeave:i});if(d.inventory)return a(cc,{picker:d,ctx:e,
read:n,settings:i});let{rows:p,picked:u,model:f,setModel:h,error:g,busy:b,login:x,sourceFor:y,selected:A,opts:v,choice:K,perform:k,toggle:w,pickSource:C,reload:R,opened:M}=d,E=(p??[]).filter(S=>S.label.
toLowerCase().includes(l.trim().toLowerCase()));return m("section",{className:"cs-fr-providers","aria-label":"Model providers",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"\
Model providers"}),p&&a("span",{children:`${p.length} found`})]}),p?.length>6&&a("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:l,onChange:o(S=>c(S.target.
value),"onChange")}),a("div",{className:"cs-fr-list",children:E.map(S=>{let O=y(S),_=!!u[S.provider];return m("div",{className:"cs-fr-row","data-picked":_||void 0,children:[a(ir,{id:S.provider,label:S.
label}),m("div",{children:[a("strong",{children:S.label}),S.sources.length>1?a("select",{"aria-label":`Source for ${S.label}`,disabled:b,value:O.id,onChange:o(P=>C(S.provider,P.target.value),"onChange"),
children:S.sources.map(P=>a("option",{value:P.id,children:P.profile},P.id))}):a("small",{children:O.profile})]}),a("small",{title:O.reason||void 0,children:Ls[O.kind]}),a("button",{type:"button",disabled:b||
O.kind==="unavailable","aria-label":`${_?"Remove":"Add"} ${S.label}`,"aria-pressed":_,onClick:o(()=>w(S.provider),"onClick"),children:O.kind==="unavailable"?"–":_?"✓":"+"})]},S.provider)})}),p&&!E.
length&&a("p",{children:p.length?"No matching providers":"No provider connections found"}),!p&&!g&&a("p",{role:"status",children:"Finding providers…"}),!!v.length&&m("label",{className:"cs-fr-model",
children:["Default model",m("select",{value:K?f:"",disabled:b,onChange:o(S=>h(S.target.value),"onChange"),children:[a("option",{value:"",children:"Choose a model"}),...v.map(S=>a("option",{value:JSON.
stringify(S),children:S.model},JSON.stringify(S)))]})]}),g&&a("p",{role:"alert",children:g}),m("div",{className:"cs-fr-actions",children:[x?.browser&&a("button",{type:"button",disabled:b||!M,onClick:o(
()=>{k("provider_sign_in")},"onClick"),children:"Sign in"}),p&&a("button",{type:"button",className:"cs-fr-primary",disabled:b||!M||p.length>0&&!A.length,onClick:o(()=>{k("import_providers")},"onClick"),
children:Fs(p,A)}),g&&a("button",{type:"button",disabled:b,onClick:R,children:"Refresh"}),a("button",{type:"button",disabled:b||!M,onClick:o(()=>{k("skip_providers")},"onClick"),children:"Skip for now"})]})]})}
o(dc,"ProviderPicker");var Bo=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
max-height:30vh}}`;var mK=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],Oy={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connect\
ing to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function fK({
manifest:e,blocker:t,begin:n,busy:r}){return m("div",{className:"cs-fr-intro",children:[...mK.map(([s,i])=>m("section",{children:[a("h2",{children:s}),a("p",{children:i})]},s)),m("div",{className:"cs-\
fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${dt(e.bytes,{approx:!0})} download · ${dt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-pri\
mary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(fK,"Welcome");function uu({flow:e,ctx:t}){let[n,r]=B(!1),[s,i]=B(""),l=o(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(x){
i(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:p}=e,u=ou(p),f=p?.run?.staged?u?.percent??null:Number.isFinite(p?.fraction)?Math.round(p.fraction*100):null,h=p?.active?.length?p.active:p?.
current?[p.current]:[],g=c==="installing";return c==="checking"?m("main",{className:"cs-fr","data-scene":c,children:[a("style",{children:Bo}),a(Ye,{quiet:!0,children:Oy.checking})]}):m("main",{className:"\
cs-fr","data-scene":c,style:g&&f!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,f))/100)}:void 0,children:[a("style",{children:Bo}),a(yr,{id:"platformer"}),m("div",{className:"cs-fr-manua\
l",children:[m("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${Ey}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",
{src:Sy,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(fK,{manifest:d.manifest,blocker:d.blocker,busy:n,begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(My,{binding:e.binding,reload:e.
reload}):g&&d.provider_decision==="pending"?a(dc,{ctx:t,request:e.request,read:e.read,restartNeeded:e.restartNeeded,onDone:e.reload},d.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"\
status",children:Oy[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&a("p",{role:"alert",children:s||e.error}),g&&!e.retry&&a("p",{children:p?.state==="done"?"Verifying your studio…":"Pr\
eparing your game tools…"}),$r(d)&&a("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("butto\
n",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&
a("p",{role:"alert",children:s}),g&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?p.state==="cancelled"?"Paused":p.error||"Installation p\
aused":u?u.label:h.length?`Installing ${h.map(b=>No[b]??b).join(" + ")}`:p.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:u?.detail??(f===null?"":`${f}%`)}),a("progres\
s",{max:100,value:f??void 0,"aria-label":u?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):p.state===
"running"&&p.run_id===d.operation&&a("button",{disabled:n||!!p.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(uu,"FirstRunScreen");var hK=new Set(["failed","cancelled","interrupted"]),Gy="Restart Hermes to finish.",Hi=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),gK={state:"checking"},js=null;function Yi(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(Yi,"canDraft");function mu(e,t,n){let r=!!(Yi(
t)&&t.studio_route&&t.build_ready&&!Hi(t)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(n));return r&&di(e,t.provider_ids),{buildReady:r,arrived:r}}o(mu,"buildAccess");function Ly(e,t){return!!(e?.
operation&&e.operation===t.operation&&e.installation===t.installation&&e.session===t.session)}o(Ly,"sameOperation");function fu(e){let t=le(D.state.gateway),n=le(Lt),r=le(Pa),s=L(null),[i,l]=B(null),[
c,d]=B(0),p=Me(()=>d(w=>w+1),[]),u=Me(async(w,C={},R)=>{let M=s.current;if(!M||M.owner!==r)throw new Error("Reconnect to the current studio.");let{session:E,operation:S,snapshot:O}=M.data;if(w==="main\
tain"&&(!M.data.studio_route||!M.data.completed||(await fn(M)).length))throw Object.assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return lt(M,Un,{session:E,operation:S,snapshot:O,...C,
action:w},R)},[r]),f=Me(async()=>{if(s.current?.owner!==r)throw new Error("Reconnect to the current studio.");return ec(s.current)},[r]),h=L(null),g=L(null),b=L(null),x=L(null);T(()=>{let w=o(()=>{x.current=
s.current?.data},"online"),C=o(()=>{x.current=null},"offline");return window.addEventListener("online",w),window.addEventListener("offline",C),()=>{window.removeEventListener("online",w),window.removeEventListener(
"offline",C)}},[]),T(()=>{let w=!0,C,R,M=o(O=>{w&&l({owner:r,revision:n,...O})},"publish"),E=o(O=>{w&&(C=setTimeout(S,O))},"later");async function S(){let O=!1,_=!1;try{let P=R?{...R,data:await lt(R,Un)}:
await $i(r);if(!w)return;s.current=P;let N=P.data;if(Ly(x.current,N)||(x.current=null),Yr(e,N),R){let W=R.data;if(P.data.installation===W.installation&&P.data.state===W.state&&P.data.snapshot===W.snapshot&&
P.data.studio_route===W.studio_route&&P.data.session===W.session&&P.data.operation===W.operation){M({state:"error",data:N,...mu(r,N),error:R.problem||"Studio verification could not be confirmed."}),E(
4e3);return}R=null}let G=N.state;if((G!=="ready"||!N.studio_route)&&(js=null),G==="ready"&&N.studio_route){di(r,N.provider_ids),js={owner:r,revision:n,data:N},M({data:N,state:G,arrived:!!(N.session&&h.
current===N.session)}),E(3e4);return}if(["welcome","conflict","legacy","repair_profile"].includes(G)){M({data:N,state:G,shown:P}),E(4e3);return}if(!N.completed&&N.session&&N.provider_decision!=="legac\
y"&&(h.current=N.session),G==="recover"||G==="installing"&&N.profile_state==="missing"){M({data:N,state:"profile"}),await u("profile"),E(0);return}if(G==="verify"||G==="connect"){if(P.stale){M({data:N,
state:"error",error:Gy}),E(1800);return}M({data:N,state:"connect"}),N.studio_route&&(O=!0,await u("verify")),E(N.studio_route?0:1800);return}if(!["installing","repair"].includes(G))throw new Error("Re\
connect to the updated HermRetro plugin.");let I=(await lt(P,Wn,{action:"status"})).install;if(!w)return;if(!I||typeof I.state!="string")throw new Error("The installer could not be reached.");let j=I.
state==="running"||I.elsewhere||I.worker_left,$=I.state==="interrupted"&&I.resumable,V=I.state==="failed"&&I.code==="NETWORK"&&I.retry_network&&Ly(x.current,N)&&window.navigator.onLine!==!1,Y=N.admitted&&
I.run_id===N.operation&&($||V),X=G==="repair"&&!["cancelled","interrupted"].includes(I.state);if(!j&&(X||Y)&&!I.cancel_requested_at&&!N.repair_paused&&g.current!==N.operation){x.current=null,g.current=
N.operation;let W=await u("retry_install",{automatic:!0});g.current=W.operation??N.operation,E(0);return}if(!j&&G==="installing"&&(!N.admitted||I.run_id!==N.operation)&&(I=(await u("install")).install,
!w))return;let H=!j&&(hK.has(I.state)||G==="repair");if(P.stale&&I.state==="done"&&!j&&!H&&!Hi(N)){M({data:N,state:"error",error:Gy}),E(1500);return}if(M({data:N,state:"installing",progress:I,retry:H,
...mu(r,N)}),Yi(N)&&N.image_decision==="pending"){_=!0,await u("skip_image"),E(0);return}if(Yi(N)&&N.studio_route&&N.build_ready===!1&&!Hi(N)&&I.state!=="done"&&I.run_id===N.operation&&!I.worker_left&&
b.current!==N.operation&&["gbdk","cli"].every(W=>I.run?.components?.[W]?.state==="done")){await u("verify_build"),b.current=N.operation,E(0);return}if(H){E(4e3);return}I.state==="done"&&N.studio_route&&
!Hi(N)&&!j?(O=!0,await u("verify"),E(0)):E(N.build_ready===!1&&!Hi(N)?500:1500)}catch(P){if(P.code==="SETUP_CHANGED"||P.code==="INSTALL_IN_PROGRESS")E(1500);else if(w){js=null;let N=s.current,G=N?.owner===
r&&N.revision===n?N.data:null,I=mu(r,G,P.code);l(j=>j?.owner===r&&j.revision===n&&!O&&!_&&j.state==="installing"&&j.data.session===G?.session&&j.data.operation===G?.operation&&j.data.installation===G?.
installation&&j.data.snapshot===G?.snapshot&&j.buildReady===I.buildReady?j:{owner:r,revision:n,state:"error",error:P.message,data:G,...I}),O&&(!P.answered||I.buildReady)&&(R={...N,problem:P.message}),
(!O||R)&&E(4e3)}}}return o(S,"tick"),t==="open"&&S(),()=>{w=!1,clearTimeout(C)}},[t,r,n,c,u]);let y=i?.owner===r&&i.revision===n,A=!i&&js?.owner===r&&js.revision===n,v=y?i:A?{data:js.data,state:"ready"}:
gK,K=!y&&i?.state==="ready",k=y?s.current:null;return{...v,reconciling:K,state:t==="open"||v.state==="ready"?v.state:"offline",request:u,reload:p,restartNeeded:f,binding:k,read:k?(w,C,R)=>lt(k,w,C,R):
null,adopt:o(()=>lt(v.shown,Un,{action:"adopt",session:v.data.session,snapshot:v.data.snapshot,adoptable:v.data.adoptable}),"adopt"),cancel:o(async()=>{let w=s.current;if(!w||v.progress?.run_id!==w.data.
operation)throw new Error("This install changed.");await lt(w,Wn,{action:"cancel",run_id:w.data.operation}),p()},"cancel")}}o(fu,"useFirstRun");function hu(e,t,n){let[r,s]=B(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await Nd(e,t,n)}finally{s(!1)}}},"send")}}o(hu,"useSendPrompt");function bK({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:i,send:l}=hu(e,t,n);return m("div",{className:"cs-actions",children:[m(z,{disabled:i,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
a(F,{name:i?"loading":"comment-discussion",size:14,spinning:i}),r]}),a(qo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(bK,"PromptActions");function Fy({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[a("p",{className:"cs-prompt",children:t}),a(bK,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Fy,"PromptBlock");var gu="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function zy({step:e,update:t}){return e.state==="done"?a(z,{onClick:o(()=>t({[Is[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(z,{onClick:o(()=>t({[Is[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[a(F,{name:"check",size:14}),"I've done this"]})}o(
zy,"Confirm");function Uy({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[a(vt,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[a(cn,{ctx:e,href:Cs.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),a(zy,{step:t,update:n})]})]})}o(Uy,"FirmwareBody");function jy({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?a("span",{className:"cs-faint",children:"+"},
`p${n}`):null,a("kbd",{className:"cs-kbd",children:t},t)])})}o(jy,"Keys");function Wy({step:e,update:t}){return m("div",{className:"cs-content",children:[a(vt,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[a(jy,{keys:["Ctrl","I"]}),a("span",{className:"cs-faint",children:"\
or, on macOS,"}),a(jy,{keys:["⌘","I"]})]}),a(Fr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[a("span",{children:a(
F,{name:"warning",size:14})}),a("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),a("div",{className:"cs-actions",children:a(zy,{step:e,update:t})})]})}
o(Wy,"DevModeBody");function qy({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?a(vt,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?a(Fr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
a(vt,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),a(Rb,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?a(cn,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),a(Fy,{ctx:e,chat:r,label:"Install in chat",prompt:gu})]}):a(Fr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(qy,"DeviceSoftwareBody");var xK=["Detect the device","Stream","Flash a cartridge","Capture"];function $y({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[a(vt,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),a("div",{className:"cs-row",style:{
gap:6},children:xK.map(n=>a(Bb,{tone:t?"good":"",children:n},n))}),a(Fr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),a("div",{className:"cs-actions",children:m(z,{onClick:o(()=>D.navigate(Yo),"onClick"),size:"sm",variant:t?"outline":"default",children:[a(F,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o($y,"HardwareBody");var bu="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function xu({status:e,removeTools:t}){let n=Fe(),[r,s]=B("idle"),i=Ha(),l=o(async()=>{if(Pt()){
D.notify({kind:"error",message:rn}),s("idle");return}s("working");try{let c=t?await t():(await Ft(oi,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");D.notify({kind:"\
success",message:`Downloaded tools removed (${dt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:p}=be(c);D.notify({kind:"error",message:p?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:po})}},"remove");return{state:r,updating:i,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o(xu,"useRemoveTools");function Hy({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:i,remove:l}=xu({
status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[a("span",{children:bu}),a(z,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),a(z,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(z,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(Hy,"RemoveTools");function pc({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return m("form",{className:"cs-fr-key",onSubmit:o(i=>{i.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(i=>a("input",{type:"password",autoComplete:"\
off",placeholder:i,"aria-label":i,disabled:r,value:t[i]??"",onChange:o(l=>n({...t,[i]:l.target.value}),"onChange")},i)),a("button",{type:"submit",disabled:r||!e.keys.some(i=>t[i]?.trim()),children:"Sa\
ve"})]})}o(pc,"ImageKeyForm");var Zt=o(e=>e.status==="ready","readyImage"),uc=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),Yy=o(e=>e.default??e.models[0]?.id??"","defaultModel");function mc({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=B(null),[i,l]=B(null),[c,d]=B(null),[p,u]=B(""),[f,h]=B(null),[g,b]=B({}),[x,y]=B(""),[A,v]=B(!1),[K,k]=B(0),w=L(null);T(()=>{if(!t)return;let S=!0;return s(null),l(null),h(null),
b({}),y(""),e("image_options").then(O=>{S&&(w.current=O.selected,s(O.providers),l((O.providers.find(_=>_.id===O.selected.provider&&Zt(_))??(n?O.providers.find(Zt):null))?.id??null))},O=>{S&&y(O.message)}),
()=>{S=!1}},[e,K,t]),T(()=>{if(!i)return;let S=!0;return d(null),u(""),e("image_models",{provider:i}).then(O=>{if(!S)return;let _=w.current.provider===i&&O.models.some(P=>P.id===w.current.model);d(O.models),
u(_?w.current.model:Yy(O))},O=>{S&&y(O.message)}),()=>{S=!1}},[e,i]);let C=o(async S=>{v(!0),y("");try{return await S()}catch(O){y(O.message)}finally{v(!1)}},"run"),R=o(async(S,O,_=e)=>{await _("image\
_select",{provider:S,model:O}),w.current={provider:S,model:O}},"select"),M=o((S,O=e)=>C(async()=>{let _;for(let N of S.keys)g[N]?.trim()&&(_=await O("image_key",{provider:S.id,name:N,value:g[N]}));if(!_)
return!1;s(_.providers),b({});let P=_.providers.some(N=>N.id===S.id&&Zt(N));return P&&h(null),P}),"saveKeys"),E=r?.find(S=>S.id===i);return{rows:r,picked:i,setPicked:l,models:c,model:p,setModel:u,adding:f,
setAdding:h,keys:g,setKeys:b,error:x,busy:A,run:C,saveKeys:M,chosen:E,others:(r??[]).filter(S=>S!==E),reload:o(()=>k(S=>S+1),"reload"),choose:o(S=>C(async()=>{await R(i,S),u(S)}),"choose"),use:o((S,O=e)=>C(
async()=>(await R(S,Yy(await O("image_models",{provider:S})),O),l(S),!0)),"use")}}o(mc,"useImagePicker");function Qy({request:e,read:t,onDone:n,onCancel:r}){er(t);let[s,i]=B(!1),{rows:l,picked:c,setPicked:d,models:p,model:u,setModel:f,adding:h,setAdding:g,keys:b,setKeys:x,error:y,busy:A,run:v,saveKeys:K,
chosen:k,others:w,reload:C}=mc({request:e}),R=o(S=>Zt(S)?a("button",{type:"button",disabled:A,onClick:o(()=>d(S.id),"onClick"),children:"Use"}):m("span",{children:[!!S.keys.length&&h!==S.id&&a("button",
{type:"button",disabled:A,onClick:o(()=>{x({}),g(S.id)},"onClick"),children:"Add key"}),S.status==="needs_sign_in"&&a("button",{type:"button",onClick:o(()=>D.navigate(Aa),"onClick"),children:"Sign in"})]}),
"actions"),M=o(S=>[m("div",{className:"cs-fr-row cs-fr-act",children:[a(ir,{id:S.id,label:S.label}),a("strong",{children:S.label}),R(S)]},S.id),h===S.id&&a(pc,{row:S,keys:b,setKeys:x,busy:A,onSave:o(async()=>{
await K(S)&&d(S.id)},"onSave")},`${S.id}-key`)],"line"),E=o((S,O)=>O.length?[a("div",{className:"cs-fr-group",children:S},S),...O.flatMap(M)]:[],"group");return m("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[m("div",{className:"cs-fr-list-head",children:[a("h2",{children:"Image generation"}),l&&a("span",{children:`${l.filter(Zt).length} ready`})]}),!l&&!y&&a(Ye,{quiet:!0,
children:"Finding image providers…"}),k&&m("div",{className:"cs-fr-one",children:[a(ir,{id:k.id,label:k.label}),m("div",{children:[a("strong",{children:k.label}),a("small",{children:"Ready"})]}),a("\
select",{"aria-label":"Model",disabled:A||!p,value:u,onChange:o(S=>f(S.target.value),"onChange"),children:(p??[]).map(S=>a("option",{value:S.id,children:uc(S)},S.id))})]}),k&&!!w.length&&m("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>i(!s),"onClick"),children:[a("span",{children:"Other providers"}),a("span",{children:`${w.length} ${s?"⌄":"›"}`})]}),l&&(s||!k)&&a(
"div",{children:[...E("Ready",w.filter(Zt)),...E("Needs setup",w.filter(S=>!Zt(S)))]}),y&&a("p",{role:"alert",children:y}),m("div",{className:"cs-fr-actions",children:[a("button",{type:"button",className:"\
cs-fr-primary",disabled:A||!k||!u,onClick:o(()=>{v(async()=>{await e("image_select",{provider:c,model:u}),n()})},"onClick"),children:"Save"}),y&&a("button",{type:"button",disabled:A,onClick:C,children:"\
Refresh"}),a("button",{type:"button",disabled:A,onClick:r,children:"Cancel"})]})]})}o(Qy,"ImagePicker");function Vy(e){return(t,n={},r)=>{let{session:s,snapshot:i,operation:l}=e.data;return lt(e,Un,{session:s,snapshot:i,operation:l,...n,action:t},r)}}o(Vy,"sender");function Qr({ctx:e,checks:t=!0}={}){let[
n,r]=B(null),[s,i]=B(""),[l,c]=B(!1),d=le(D.state.connectionId),p=le(D.state.profile),u=L(null),f=L(0),h=Me(async()=>{let K=++f.current;try{let k=await $i(Be()),w,C;t&&k.data.completed&&k.data.studio_route&&
(w=await lt(k,Ct,{sync:!1}),C=await lt(k,ti)),K===f.current&&(Yr(e,k.data),u.current=k,r({first:k.data,data:w,report:C}),i(""))}catch(k){K===f.current&&i(k.message)}},[t]);T(()=>(u.current=null,r(null),
h(),()=>{f.current++}),[h,d,p]);let g=Me((...K)=>Vy(u.current)(...K),[]),b=o(async K=>{c(!0);try{await K(),await h()}catch(k){i(k.message)}finally{c(!1)}},"act"),x=Me(()=>ec(u.current),[]),y=Me(()=>lt(
u.current,oi,{},12e4),[]),A=Me((K,k,w)=>lt(u.current,K,k,w),[]);return{state:n,error:s,busy:l,binding:u,connection:d,profile:p,refresh:h,request:g,read:A,act:b,removeTools:y,hold:o(()=>{let K=u.current;
return{request:Vy(K),removeTools:o(()=>lt(K,oi,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}o(Qr,"useStudioSetup");var Jy=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var fc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Jy}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${te};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acc\
ent)}
.cs-word{color:var(--ui-text-primary);font-family:${Ue};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${te}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0\
}
.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${te};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--\
ui-green)}
.cs-facts{display:grid;gap:9px 22px;grid-template-columns:max-content 1fr;margin:0}.cs-facts dt{color:var(--ui-text-tertiary);font:700 10px/2 ${te};letter-spacing:.12em;text-transform:uppercase}.cs-fa\
cts
dd{color:var(--ui-text-secondary);margin:0}.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;backgroun\
d:var(--ui-bg-tertiary);
display:block;image-rendering:pixelated;object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${te};letter-spacing:.1em;padding:\
10px;
text-align:center;text-transform:uppercase}`;var Xy=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${te}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var yK={firmware:Uy,devmode:Wy,devicecli:qy,hardware:$y};function yu({ctx:e}){let[t,n]=B(!1),[r,s]=B(!1),[i,l]=Wi(e),{state:c,error:d,busy:p,binding:u,connection:f,profile:h,refresh:g,request:b,read:x,
act:y,removeTools:A,restartNeeded:v}=Qr({ctx:e});T(()=>{n(!1),s(!1)},[f,h]);let K=u.current,k=K?.data.studio_route?Oa(K.route,()=>u.current===K&&Co(K)):void 0,w={data:c?.data,refetch:g},C={data:c?.report},
R=(c?.report?.components??[]).filter(E=>E.detected),M=qi({backend:c?.data?"ok":"checking",status:w,doctor:C,memory:i});return m("section",{className:"cs-maintenance",children:[a("style",{children:fc+Xy+
Bo}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&a("p",{role:"alert",children:d}),c?.data&&a("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...R.map(
E=>`${E.label??E.id} ${E.detected}`)].filter(Boolean).join(" · ")}),a(z,{disabled:p,onClick:o(()=>{y(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Chec\
k again"}),c?.first.state==="repair"&&a(z,{disabled:p,onClick:o(()=>{y(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),$r(c?.first)&&a(z,{disabled:p,onClick:o(()=>{y(()=>b("repair_p\
rofile",{},24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?a(dc,{ctx:e,request:b,read:x,restartNeeded:v,skipOnLeave:!0,onDone:o(()=>{
n(!1),g()},"onDone")}):a(z,{disabled:p,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&a("div",{children:r?a(Qy,{request:b,read:x,onDone:o(()=>{s(!1),
g()},"onDone"),onCancel:o(()=>s(!1),"onCancel")}):a(z,{disabled:p,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),a(Hy,{status:w,removeTools:A}),m("details",{open:i.hardwareWanted||
void 0,children:[a("summary",{children:"Set up my Chromatic"}),...M.filter(E=>E.hardware).map(E=>m("section",{children:[a("h4",{children:E.title}),a(yK[E.id],{ctx:e,step:E,status:w,update:l,chat:k})]},
E.id))]})]})]})}o(yu,"SetupSettings");function Zy({status:e}){let t=e.data?.profile,[n,r]=B(!1),[s,i]=B(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),i(null);try{await Xp(t),D.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(p){i(String(p?.message??p))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(vt,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(Ye,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(Ye,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(z,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?a("p",{className:"cs-error",children:s}):null]})}o(Zy,"StudioNeeded");function e0(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(e0,"blockRetainedControls");function vK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&jd(e)||e0(e)}o(vK,"blockRetainedKeys");function t0({shell:e}){if(!e.preparing)return a(wK,{shell:e});let t=je(e.ctx,"buildModel"),n=t?.model&&e.preparing.
provider_ids?.includes(t.provider);return a("div",{className:"cs-b",children:m("div",{className:"cs-b-chat cs-b-attract",children:[a(yr,{id:"platformer"}),a(za,{draftFocus:e.draftFocus,picker:n&&a("sp\
an",{className:"cs-chip",children:[t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(t0,"Build");function wK({shell:e}){let t=pe(()=>e.gameList.filter(s=>!Nt(s)),[e.gameList]);if(!e.retainingBuild&&
!ht()&&!e.ambientStudio)return a(Zy,{status:e.status},"studio-needed");let n=a(yy,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&
!e.games.isError&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
e0:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?vK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(wK,"ConnectedBuild");var Qi=new Map,Vr=null,kK=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function vu(){Vr=null;let e=[...Qi];Qi.clear();
for(let[t,n]of e){Te(t,s=>n.reduce(rg,s));let r=_e.get()[t];r&&!r.busy&&r.heldPick&&Vn(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&ds(t)}}o(vu,"flushChat\
Events");function AK(e,t){let n=Qi.get(e);if(n?n.push(t):Qi.set(e,[t]),!kK.has(t.type)){Vr&&Vr.cancel(),vu();return}if(!Vr)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(vu);Vr={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(vu,50);Vr={cancel:o(()=>clearTimeout(s),"cancel")}}}o(AK,"queueChatEvent");var SK=yn();
function n0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;og();let n=SK(e,()=>{sg(),Vr?.cancel(),Vr=null,Qi.clear(),Lh()});if(t)for(let r of Oh)n.add(t(r,
s=>{if(!n.active())return;let i=Ht.get(s?.session_id);if(i){if(s.type==="session.replay_gap"){Ai(i);return}AK(i,s)}}))}o(n0,"watchBuildChats");var r0=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}`;var o0=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var s0=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var i0=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var a0=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var l0=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var c0=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${te};font-style:normal;letter-spacing:.1em;margin-top:7px;text-transform:uppercase\
}
.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui-bg-tertiary));box-shadow:inset 0 0 0 1p\
x
color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;position:relative;z-index:1}\

.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(--ui-yellow\
)}`;var d0=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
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
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${te};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${te};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-m\
argin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${te}}.cs-pt-question{font-size:14.5px;font-weight:600\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var p0=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
color:var(--ui-text-quaternary);display:flex;font:700 10px ${te};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-sec:first-child .cs-ip-sh,.cs-ip-pan\
el>
.cs-ip-sh:first-child{margin-top:0}.cs-ip-count{color:var(--ui-green)}.cs-ip-note{color:var(--ui-text-secondary);line-height:1.45;margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-\
style:none;
margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;displa\
y:flex;
gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${te};height:18px;place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shad\
ow:0
0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-name{display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name\

span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;display:block;height:24px;position:relative;width:24px}.cs-ip-swatch-in i{bo\
rder-radius:6px;
box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.changed{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in\

input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:7px;color:var(\
--ui-text-primary);
font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outline:none}@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@medi\
a(prefers-reduced-motion:reduce){
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var u0=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
sparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${te};padding:4px 6px}.cs-b-bn.\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${te};text-align:cente\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var m0=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${te};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${te};margin:0;overflow:aut\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var f0=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var h0=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${te};font-variant-numeric:tabular-nums;padd\
ing-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${te}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-\
text-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${te}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${te};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var g0="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",b0=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${te};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${Ue};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${te};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v\
-row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${te};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${g0} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${te};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-\
text-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${Ue};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${g0}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${te};letter-spacing:.1em;padding:7px 8px;text-\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${te};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary)\
;
display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${te};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var KK="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",x0=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
ate-columns:150px minmax(0,1fr);height:420px}.cs-b-pm-rail{border-right:1px solid var(--ui-stroke-tertiary);display:flex;
flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:poi\
nter;
display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary)}.cs-b-pm-rail button i{color:var(--ui-text-tertiary);\

font:600 10px/1 ${te};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui\
-text-primary)}
.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary);flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:st\
art;
display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right:4px}.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5p\
x/1
${te};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;colo\
r:inherit;
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${KK};box-shadow:inset 0 0 0 1px
var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background .cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{heigh\
t:100%;
image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-height:100%;max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focu\
s-visible
.cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{color:var(--ui-text-secondary);font-size:11.5px;overflow:hidden;text-overflow:ellipsis;w\
hite-space:nowrap}
.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${te};font-style:normal;letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic\
>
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
olumn}}`;var y0=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${te};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;\

flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${te};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{colo\
r:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${te};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:re\
lative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${Ue};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${te};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${te};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-job\
s
li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function v0({game:e,prompt:t}){if(Nt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;is(n?e.session.storedId:"",t)}o(v0,"coverRequested");var w0={id:"build",label:"Build",
Page:t0,pad:"build",css:[$f,c0,a0,h0,Uf,b0,p0,m0,r0,s0,u0,i0,o0,Wf,Yf,f0,l0,y0,x0,d0,qf],register:o(e=>{n0(e),ah(e),Df(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active \
local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":v0,"games.chatPromptRequested":v0,"emulator.presented":o(e=>Ff(e),"emulator.presented"),"games.removed":o(e=>Fh(e?.deleted),"g\
ames.removed")}};var k0="gameJobs",Vi=me(null),wu=new Set,Ro=me({}),Mo=me(0),CK={install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},Zr=o(e=>CK[e?.kind]??"Working…","jobLabel"),
rt=o(e=>e?.state==="running","running");function A0(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&ku(e,n.
payload)}),t("plugin.hermretro.updates",()=>Mo.set(Mo.get()+1)))}o(A0,"watchJobs");function ku(e,t){let n=Ro.get()[t.id];Ro.set({...Ro.get(),[t.id]:t}),!rt(t)&&n?.state!==t.state&&(Mo.set(Mo.get()+1),
NK(t),BK(e,t))}o(ku,"record");function NK(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.
length)){let r=t.part==="everything"&&e.state==="succeeded";zn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&zn("games.removed",{id:n.id,part:"everything",deleted:n.deleted??
[],left:!1})}o(NK,"removed");function BK(e,t){Jr(e)[t.id]&&(t.state==="failed"&&D.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&
D.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&Xr(e,t.id))}o(BK,"settle");function Jr(e){return Vi.get()===null&&Vi.set(e.storage.get(k0,{})??{}),Vi.get()}o(Jr,"started");
function Au(e,t){e.storage.set(k0,t),Vi.set(t)}o(Au,"keep");function Xr(e,t){let{[t]:n,...r}=Jr(e);Au(e,r)}o(Xr,"forget");function Ji(e){return Jr(e),le(Vi)}o(Ji,"useStarted");async function On(e,t,n){
let r=io();Au(e,{...Jr(e),[r]:{method:t,params:n}}),wu.add(r);let s;try{s=await Ge(t,{...n,requestId:r})}catch(i){return i instanceof vn||be(i).notLoaded?(Xr(e,r),{error:Ve(i,"install games")}):{requestId:r}}finally{
RK(e,r)}return s?.ok===!0&&s.job?(ku(e,s.job),{job:s.job}):(Xr(e,r),{error:s?.error||"The change could not start."})}o(On,"startJob");function RK(e,t){wu.delete(t);let n=Jr(e)[t];n&&Au(e,{...Jr(e),[t]:{
...n,sentAt:Date.now()}})}o(RK,"sent");function MK(e,t,n){return!wu.has(t)&&(Jr(e)[t]?.sentAt??0)<n}o(MK,"couldSee");function hc(e,t,n){let r=Fe(),s=le(Ro),i=le(Mo),l=Ji(e),d=Object.keys(l??{}).some(u=>!s[u])||
Object.values(s).some(rt)||(n??[]).some(u=>rt(u.job)),p=Ee({queryKey:[q,"gameJobs",t],queryFn:o(async()=>{let u=Date.now();return{...await Ge(cf,{}),askedAt:u}},"queryFn"),refetchOnMount:"always",refetchInterval:d?
2e3:!1,refetchOnWindowFocus:!1,retry:!1});return T(()=>{if(p.data?.ok!==!0||!Array.isArray(p.data.jobs))return;let u=new Set(p.data.jobs.map(b=>b.id)),f=p.data.askedAt??0,h=o(b=>!u.has(b)&&MK(e,b,f),"\
gone");for(let b of p.data.jobs)ku(e,b);for(let b of Object.keys(Jr(e)))h(b)&&Xr(e,b);let g=Object.values(Ro.get()).filter(b=>rt(b)&&h(b.id));g.length&&(Ro.set(Object.fromEntries(Object.entries(Ro.get()).
filter(([b])=>!g.some(x=>x.id===b)))),Mo.set(Mo.get()+1))},[p.data]),T(()=>{i&&(r.invalidateQueries({queryKey:[q,"games"]}),r.invalidateQueries({queryKey:[q,"gameBuildStatus"]}))},[i]),s}o(hc,"useJobs");
function eo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&rt(r))??n}o(eo,"jobFor");function S0({ctx:e,setup:t,install:n,refresh:r}){let[s,i]=B(null),[l,c]=B("");async function d(p){c("");try{let u=await Ge(lo,{action:p});p==="cancelLogin"?i(null):u?.waiting?i(u):(i(null),u?.error?c(
u.error):r())}catch(u){i(null),c(Ve(u,"sign in"))}}return o(d,"signIn"),T(()=>{if(!s?.waiting)return;let p=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(p)},[s]),m("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?m(et,{children:[s.userCode?m(et,{children:[a("code",{children:s.userCode}),a(qo,{label:"Copy code",text:s.userCode}),a(cn,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",a(z,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):a(z,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):m(et,{children:[a(z,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),m(cn,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):m(et,{children:[t.installer?a(z,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,a(cn,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?a("div",{role:"alert",children:l}):null]})}o(S0,"GithubSetup");function gc({ctx:e,game:t,busy:n}){let[r,s]=B(!1),i=L(null);if(!t||t.install||t.imported)return null;function l(c){i.current=c.currentTarget,s(!0)}return o(l,"show"),m(et,{children:[m(z,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[a(F,{name:"link-external",size:13}),"Share"]}),a(kt,{open:r,onOpenChange:s,children:r?a(DK,{opener:i,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(gc,"S\
hareButton");function E0(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(E0,"size");function Su({label:e,choices:t,value:n,change:r}){return a("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,i,l])=>m("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?a(F,{name:l,size:14}):null,i]},s))})}o(Su,"Choices");
function ar({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}o(ar,"Row");function PK({game:e,report:t,github:n}){let r=hs(e,!0),s=er(),i=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" file":" files"),i&&E0(i.reduce((d,p)=>d+p.size,0))];return m("div",{className:"cs-share-game",children:[a("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?a(ln,{disabled:!0,image:r,title:l}):a(F,{name:"game",size:36})}),m("div",{className:"cs-share-title",children:[a("h3",{children:l}),
a("code",{children:c.filter(Boolean).join(" · ")})]}),n?m("strong",{children:[a(F,{name:"globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[a(F,{name:"shield",size:14}),
"No GitHub access"]})]})}o(PK,"GameSummary");function Eu(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(Eu,"setupProblem");function _K({files:e,changed:t,warnings:n}){let[r,s]=B(null),i=L(
null),l=r==="files"&&t?new Set(t):null;T(()=>{r&&i.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(p=>p===d?null:d)}return o(c,"toggle"),m("div",{className:"cs-share-details",ref:i,children:[
m("div",{className:"cs-share-review",children:[e?m("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[a(F,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?m("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[a(F,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>a(ar,{name:d.path,children:m("code",{children:[l?.has(d.path)?"Changed · ":"",E0(d.size)]})},d.path)):null,r==="warnings"?n.map((d,p)=>a("div",{className:"cs-sha\
re-warn",children:d.message},p)):null]})}o(_K,"ReviewDetails");function TK({ctx:e,result:t,close:n}){let r=t.settled||t;return m("div",{className:"cs-share-result",children:[a("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),m("code",{children:[r.path||r.repo," · v",r.version]}),m("div",{className:"cs-share-actions",children:[r.url?a(cn,{ctx:e,href:r.url,children:"\
Open on GitHub"}):a(z,{variant:"outline",onClick:()=>{Rn(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?a(z,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,a(z,{onClick:n,children:"Done"})]})]})}o(TK,"Result");var IK={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function DK({ctx:e,game:t,close:n,opener:r}){let s=hc(e,"share",[t]),i=Ji(e),[l,c]=B(()=>Object.keys(i||{}).find(Q=>i[Q].params.id===t.id&&[ri,lo].includes(i[Q].method))),
d=s[l],[p,u]=B(()=>i?.[l]?.params.kind||(i?.[l]?.method===lo?"publish":"export")),f=p==="publish",[h,g]=B({mode:"source",format:"folder"}),[b,x]=B(null),[y,A]=B(!1),[v,K]=B(null),[k,w]=B(!1),[C,R]=B(""),
[M,E]=B(!1),[S,O]=B(0),_=L(0),P=o(()=>O(Q=>Q+1),"refresh"),N=!!(l&&(!d||rt(d))),G=["installCli","installGit"].includes(d?.kind),I=d?.result&&!G?d.result:b?.settled?b:null;T(()=>{d?.state==="failed"?(R(
d.error?.error||"Try again."),c(null),A(!1),x(null)):G&&d?.state==="succeeded"?(c(null),P()):l&&!d&&!i?.[l]&&(c(null),R("Connection lost. Check the destination before retrying."))},[l,d,i,G]);async function j(Q){
let ne=++_.current;E(!0),R("");try{if(f&&!Q){let he=await Ge(lo,{action:"status"});if(ne!==_.current)return;if(!he?.ok)throw new Error(he?.error||"Could not check GitHub setup.");if(K(he),!he.git||!he.
gh){x(null);return}}let ce=await Ge(ri,{...h,id:t.id,kind:p,action:"review"});if(ne!==_.current)return;if(!ce||ce.error){R(ce?.error||"Could not review the game."),x(he=>he&&{...he,review:null});return}
f&&ce.blocking?.some(Eu)?w(!0):f&&ce.github?.signedIn&&w(!1),x(ce),A(!!(Q&&ce.review))}catch(ce){ne===_.current&&R(Ve(ce,"review the game"))}finally{ne===_.current&&E(!1)}}o(j,"review"),T(()=>(l||j(!1),
()=>{_.current+=1}),[p,S]);function $(Q,ne){_.current+=1,E(!1),R(""),A(!1),x(ce=>ce&&{...ce,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(ce=>({...ce,[Q]:ne,...Q==="account"?{repo:void 0,
copyright:void 0}:{}})),["mode","format","account","bump"].includes(Q)&&P()}o($,"change");function V(){w(!1),x(Q=>Q&&{...Q,blocking:Q.blocking?.filter(ne=>!Eu(ne))}),P()}o(V,"signedIn");function Y(Q){
Q!==p&&(x(null),K(null),w(!1),A(!1),u(Q))}o(Y,"tab");async function X(Q){E(!0),R("");let ne=Q!=="confirm",ce=await On(e,ne?lo:ri,ne?{action:Q,id:t.id}:{action:Q,id:t.id,kind:p,review:b.review});E(!1),
ce.error?(R(ce.error),A(!1),x(null)):c(ce.job?.id||ce.requestId)}o(X,"begin");async function H(){try{let Q=await Ge(ri,{action:"cancel",id:t.id,requestId:l});Q?.ok||R(Q?.error)}catch(Q){R(Ve(Q,"cancel\
 sharing"))}}o(H,"cancel");async function W(){let Q=await e.os.pickOpenPath({directories:!0,title:"Export destination"});Q&&$("destination",Q)}o(W,"browse");function ae(Q,ne,ce,he){let qe=(y&&ne!=="bu\
mp"?ce:h[ne])??ce??"";return a(ar,{name:Q,children:ne==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[a("input",{"aria-label":Q,value:qe,onChange:Pe=>$(ne,Pe.target.value)}),
m("button",{type:"button",onClick:()=>{W()},children:[a(F,{name:"folder",size:14}),"Browse"]})]}):y?a("strong",{children:qe}):he?a("select",{"aria-label":Q,value:qe,onChange:Pe=>$(ne,Pe.target.value),
children:he.map(Pe=>a("option",{value:Pe,children:Pe},Pe))}):a("input",{"aria-label":Q,value:qe,maxLength:ne==="changes"?300:void 0,onChange:Pe=>$(ne,Pe.target.value)})})}o(ae,"field");let de=b?.manifest,
ie=[...new Set([b?.github?.login,...v?.accounts||[]].filter(Boolean))],ke=b?.blocking||[],U=f&&v&&(!v.gh||!v.git||k),ee=U?ke.filter(Q=>!Eu(Q)):ke,re=b?.warnings?.find(Q=>Q.code==="PUBLIC_HISTORY"),Ae=(b?.
warnings||[]).filter(Q=>Q.code!=="PUBLIC_HISTORY"),fe=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",Ie=h.format==="zip"?"Export ZIP":"Export folder",J=b?.review&&
(!f||y);function oe(Q){r.current?.isConnected&&(Q.preventDefault(),r.current.focus({preventScroll:!0}))}return o(oe,"restoreFocus"),m(At,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:oe,children:[m(ut,{children:[a(mt,{children:"Share game"}),!I&&!N?m(et,{children:[a(Su,{label:"Destination",value:p,change:Y,choices:[["export","Export","desktop-dow\
nload"],["publish","GitHub","github"]]}),a("span",{children:f?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
I?a(TK,{ctx:e,result:I,close:n}):N?m("div",{className:"cs-share-result",role:"status",children:[IK[d?.step]||"Connecting…",d&&!G&&["starting","checking"].includes(d.step)?a(z,{variant:"outline",onClick:()=>{
H()},children:"Cancel"}):null,C]}):m(et,{children:[m("div",{className:"cs-share-body",children:[a(PK,{game:t,report:b,github:f}),a(ar,{name:"Contents",children:y?a("strong",{children:h.mode==="source"?
"Source":"Game only"}):a(Su,{label:"Contents",value:h.mode,change:Q=>$("mode",Q),choices:[["source","Source"],["game","Game only"]]})}),de?a(ar,{name:"ROM",children:a("code",{children:b.rom||"Not incl\
uded"})}):null,f?U?m(et,{children:[v.git&&v.gh&&ie.length?a(ar,{name:"Account",children:m("select",{"aria-label":"Account",value:"",onChange:Q=>$("account",Q.target.value),children:[a("option",{value:"",
disabled:!0,children:"Choose account"}),ie.map(Q=>a("option",{value:Q,children:Q},Q))]})}):null,a(S0,{ctx:e,setup:v,install:X,refresh:V})]}):b?.github?.signedIn?m(et,{children:[ie.length>1&&!y?ae("Acc\
ount","account",b.github.login,ie):m(ar,{name:"Account",children:["@",b.github.login]}),b.published||y?a(ar,{name:"Repository",children:a("code",{children:b.repo.name})}):ae("Repository","repo",b.repo.
name),ae("License","license",b.licence,b.licenses),ae("Copyright","copyright",b.copyright),b.published?ae("Version bump","bump","patch",["patch","minor","major"]):null,ae("Changelog","changes",b.changes||
h.changes),b.published?m("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(Q=>a(ar,{name:"v"+Q.version,children:m("code",{children:[Q.commit.slice(
0,8)," · ",Q.source?"Source":"Game only"]})},Q.commit))]}):null]}):null:m(et,{children:[a(ar,{name:"Format",children:a(Su,{label:"Format",value:h.format,change:Q=>$("format",Q),choices:[["folder","Fo\
lder"],["zip","ZIP"]]})}),ae("Destination","destination",b?.destination),ae("Name","name",b?.name)]}),C?a("div",{role:"alert",children:C}):null,ee.map((Q,ne)=>a("div",{role:"alert",children:Q.message},
ne)),re?a("div",{className:"cs-share-warn",children:re.message}):null,b?.removed?.length?m("details",{open:!0,children:[m("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.
map(Q=>a("div",{children:Q},Q))]}):null,de||Ae.length?a(_K,{files:de,changed:f&&b.changed,warnings:Ae}):null]},p),m("div",{className:"cs-share-actions",children:[a("button",{type:"button",onClick:y?()=>A(
!1):n,children:y?"Back":"Cancel"}),U?a("button",{type:"button",disabled:M,onClick:P,children:"Check again"}):m("button",{type:"button",className:"cs-share-primary",disabled:M||f&&b?.github?.signedIn&&
!h.changes?.trim()&&!C,onClick:()=>J?void X("confirm"):void j(!0),children:[a(F,{name:f?"cloud-upload":"desktop-download",size:15}),M?"Checking…":J?f?fe:Ie:f?"Review upload":"Review export"]})]})]})]})}
o(DK,"SharePanel");var K0=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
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
align-items:center;gap:7px;font:700 11px/1.3 ${te};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-seco\
ndary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${Ue};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${te};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${te};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${Ue};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
hare-path{
width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-\
secondary);
border-radius:0;font:12px/1.4 ${te};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);padding:12px 0}.cs-share-review{position:st\
icky;
top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review button{padding:8px 0;background:transparent;color:var\
(--ui-accent)}
.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-details .cs-share-row{min-height:32px;font:12px/1.4 ${te}}.cs-\
share-actions{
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var C0=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
5cqw/1.3 ${te};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:center;text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart\

.hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opacity .15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(-\
-ui-accent);
border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-items:center;width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-sec\
ondary)}
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${Ue};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-height:1.4;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternar\
y);
font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:11px ${te};gap:4px 12px;min-height:18px}.cs-gst{align-ite\
ms:center;
display:inline-flex;font:700 10px/1 ${te};gap:6px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good\
{
color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-gst.quiet{color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,\
black
72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1 ${te};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transfor\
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

color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${te};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip{cursor:pointer}
button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchip.on i{backgrou\
nd:var(--ui-green);
box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1fr)}.cs-empty>.cs-col{gap:16px\
}
.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflow:hidden;text-overflow:elli\
psis;
white-space:nowrap}`;var N0=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${te};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-tex\
t-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function lr(e,t={},n){try{return await Ge(nf,{action:e,...t},n)}catch(r){return{ok:!1,error:Ve(r,"install on your Chromatic")}}}o(lr,"askDevice");var Ku=me(0),Cu=me(0),Xi=new Map,OK=["scanning","dispatching","flashing"],GK={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},LK=o(
()=>Ku.set(Ku.get()+1),"followFlashes"),B0=o(()=>Cu.set(Cu.get()+1),"forgetDeviceStatus");function R0(e){e?.requestId&&Xi.set(e.requestId,hn(e)?"following":"told"),LK()}o(R0,"followFlash");var hn=o(e=>!!e&&
e.phase!=="settled","writing");function bc(e){return hn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":GK[e?.outcome]??null}o(bc,"flashLabel");function M0(e){e.outcome===
"succeeded"?D.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&D.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(M0,"tell");function FK(e){for(let t of e){let n=Xi.get(t.requestId);hn(t)?n!=="told"&&Xi.set(t.requestId,"following"):n==="following"&&(Xi.set(t.requestId,"told"),M0(t))}}o(FK,
"observe");function Nu(e){let t=Fe(),n=le(Ku),r=le(Cu),s=(e??[]).filter(p=>p.deviceOp).map(p=>({...p.deviceOp,game:p.id})),i=Ee({queryKey:[q,"deviceInstall",r],queryFn:o(()=>lr("status"),"queryFn"),enabled:n>
0||s.some(hn),refetchInterval:o(p=>{let u=p.state.data;return Object.values(u?.records??{}).some(hn)||OK.includes(u?.session?.state)||s.some(hn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(p=>p?.game):[],c=Object.fromEntries([...s,...l].map(p=>[p.game,p]));return T(()=>{n>0&&i.refetch?.()},[n]),T(()=>{FK(l),l.some(p=>p.phase==="\
settled"&&Xi.get(p.requestId)==="told")&&t.invalidateQueries({queryKey:[q,"games"]})},[i.data]),{ops:c,check:o(async p=>{let u=await lr("check",{game:p.id});u.ok!==!0?D.notify({kind:"error",message:u.
error||"The install could not be checked."}):u.record?.outcome==="unknown"?D.notify({kind:"info",message:"The install outcome is still unknown."}):u.record&&M0(u.record),t.invalidateQueries({queryKey:[
q,"games"]}),i.refetch?.()},"check")}}o(Nu,"useDeviceOps");function P0(){return a("div",{"aria-hidden":!0,className:"cs-art"})}o(P0,"Art");function _0({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(z,{onClick:o(()=>{Rn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(F,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(_0,"GamesFolder");var Po=me(null),T0=o(()=>le(Po),"useFlash"),jK={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function xc(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?jK[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(xc,"installBlocked");var Bu=o(e=>Po.get()===e,"current");function zs(e,t){let n={...e,...t};return Po.set(n),n}o(zs,"show");async function Zi(e,t){let n=zs({surface:t,game:e},{step:"finding"}),r=await lr(
"devices",{game:e.id},12e4);if(!Bu(n)){r.session&&lr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?zs(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Po.set(null),D.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let i=zs(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await Ru(i,s[0].choice)}o(Zi,"startFlash");async function Ru(e,t){let n=zs(e,{step:"reading"}),r=await lr("confirm",{session:e.session,choice:t});if(Bu(n)){if(r.ok!==!0){
yc(),D.notify({kind:"error",message:r.error||"The game could not be read."});return}zs(n,{step:"confirm",facts:r})}}o(Ru,"chooseDevice");async function I0(e){let t=zs(e,{step:"sending"}),n=await lr("f\
lash",{session:e.session,confirm:e.facts.confirm});Bu(t)&&Po.set(null),R0(n.record),n.ok!==!0&&D.notify({kind:"error",message:n.error||"Install failed."})}o(I0,"confirmFlash");function yc(){let e=Po.get();
!e||e.step==="sending"||(Po.set(null),e.session&&lr("cancel",{session:e.session}))}o(yc,"closeFlash");var zK=36e5;function D0(e){let t=Fe(),n=Ee({queryKey:[q,"gameUpdates",e],queryFn:o(()=>Ge(pf,{}),"queryFn"),refetchOnMount:"always",refetchInterval:zK,refetchOnWindowFocus:!1,retry:!1});T(()=>{n.data&&
t.invalidateQueries({queryKey:[q,"games"]})},[n.data])}o(D0,"useUpdateCheck");function O0(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}
o(O0,"updateLabel");var L0="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",G0={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function UK(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Nt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>An(e,t,fg(t)),"run")}:t.state==="unbuilt"?{icon:"\
play",label:"Build in chat",title:"Puts a build prompt in its chat, not sent",run:o(()=>An(e,t,Ki(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: \
puts a build prompt in its chat, not sent. ${we} shows it beside the chat when it is built.`,run:o(()=>An(e,t,Ki(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emu\
lator page`,run:o(()=>n(t.id),"run")}}o(UK,"primaryAction");function WK(e,t,n){let r=e.install;if(!r||!t)return[];let s=r.previous;return[r.update?.available?n("cloud-download","Update",()=>t.update(e)):
null,s?n("history",s.version?`Go back to ${s.version}`:"Go back",()=>t.goBack(e)):null,r.repair?n("refresh","Reinstall",()=>t.reinstall(e)):null]}o(WK,"changeRows");function qK({ctx:e,game:t,image:n,busy:r,
changes:s,deviceOp:i,hardwareOn:l,onInstall:c,onCheck:d,onDelete:p,onPlay:u,onMakeCover:f}){let[h,g]=B(!1),[b,x]=B(!1),y=L(null),A=t.displayTitle||t.title,v=UK(e,t,u),K=!["failed","unbuilt","romChange\
d"].includes(t.state),k=t.card??null,w=n?.cover??t.cover,C=k?.complete&&(t.imageVersion?w:!0),R=!Nt(t),M=xc(t,{hardwareOn:l,busy:r});T(()=>{if(!h)return;let _=o(()=>[...y.current?.querySelectorAll?.("\
.cs-gmenu button:not(:disabled)")??[]],"items"),P=o(G=>{y.current&&!y.current.contains(G.target)&&g(!1)},"onDown"),N=o(G=>{if(G.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(G.
key==="ArrowDown"||G.key==="ArrowUp"){let I=_(),j=I.indexOf(document.activeElement);G.preventDefault(),I[(j+(G.key==="ArrowDown"?1:I.length-1))%I.length]?.focus?.()}},"onKey");return _()[0]?.focus?.(),
window.addEventListener("mousedown",P),window.addEventListener("keydown",N),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",N)}},[h]);let E=o(async _=>{g(!1),x(!0);
try{await _()}finally{x(!1)}},"run"),S=o((_,P,N,{disabled:G=!1,why:I}={})=>m("button",{disabled:G,onClick:o(()=>{E(N)},"onClick"),role:"menuitem",title:I,type:"button",children:[a(F,{name:_,size:13}),
a("span",{children:P}),I&&G?a("em",{children:I}):null]},P),"item"),O=[...WK(t,s,S),t.state==="changed"&&t.webExport?S("play","Play last build",()=>u(t.id)):null,K?S("desktop-download","Install on Chro\
matic",()=>c(t),{disabled:!!M,why:M??void 0}):null,i?.outcome==="unknown"&&d?S("question","Check",()=>d(t)):null,R?S("comment-discussion","Open its chat",()=>An(e,t)):null,R&&!C&&f?S("sparkle",w?"Fini\
sh card":"Make cover art",()=>f(t)):null,t.projectRoot?S("folder-opened","Show in folder",()=>Rn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,p?S("tr\
ash","Delete",()=>p(t),{disabled:r,why:r?"Busy":void 0}):null,a(kr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:S}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:y,
children:[a(St,{label:v.title,children:m("button",{className:`main ${v.tone??"solid"}`,disabled:r||b||v.disabled===!0,onClick:o(()=>{E(v.run)},"onClick"),type:"button",children:[a(F,{name:v.icon,size:13}),
v.label]})}),a("button",{"aria-expanded":h,"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${v.tone??"solid"}`,disabled:r,onClick:o(()=>g(!h),"onClick"),type:"button",children:a(F,
{name:"chevron-down",size:12})}),h&&!r?a("div",{"aria-label":`${A} actions`,className:"cs-gmenu",role:"menu",children:O}):null]})}o(qK,"GameActions");function $K({layout:e}){let t=[...e?.problems??[],
...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}o($K,"LayoutTag");function HK({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}o(HK,"DuplicateTag");var YK={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function QK({game:e,job:t,deviceOp:n}){if(rt(t))return m("span",{className:"\
cs-gst change warn",children:[a("i",{}),Zr(t)]});let r=bc(n),s=o((i,l)=>m("span",{className:`cs-gst change ${i}`,children:[a("i",{}),l]}),"tag");return hn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",O0(e.install.update)):r?s(YK[n.outcome]??"bad",r):null}o(QK,"ChangeTag");function F0({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:i,onInstall:l,
onCheck:c,onDelete:d,onPlay:p,onMakeCover:u}){let[f,h,g]=Br(t),b=t.displayTitle||t.title,x=t.card??null,y=rt(n)||hn(s),A=!["unbuilt","failed","romChanged"].includes(t.state),v=A&&!y,[K,k]=G0[t.state]??
(t.state==="unchecked"?[]:G0.unbuilt),w=k?mg(t,{kind:!1}):[],C=w[w.length-1];return m("article",{className:"cs-gcard",children:[a(ln,{disabled:!v,image:h,imageRef:f,pending:g,label:v?`Play ${b}`:b,note:A?
"Title screen after first play":"No build yet",onClick:o(()=>p(t.id),"onClick"),play:v,title:b}),m("div",{className:"info",children:[a("h3",{title:b,children:b}),t.state==="failed"&&t.error?a("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:w.join(" · "),children:[k?m("span",{className:`cs-gst ${K}`,children:[a("i",
{}),k]}):null,a("span",{children:C}),a(QK,{deviceOp:s,game:t,job:n}),a($K,{layout:t.layout}),a(HK,{folders:t.duplicateId})]})]}),m("div",{className:"cs-game-actions",children:[a(qK,{ctx:e,game:t,image:h,
busy:y,changes:r,deviceOp:s,hardwareOn:i,onCheck:c,onDelete:d,onInstall:l,onMakeCover:u,onPlay:p}),a(gc,{ctx:e,game:t,busy:y})]})]})}o(F0,"GameCard");var to=me(null),VK={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function z0(e){let t={
game:e,plan:null};to.set(t);let n;try{n=await Ge(ni,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ve(r,"delete games")}}if(to.get()===t){if(n?.ok!==!0){to.set(null),D.notify({kind:"error",message:n?.
error||"The game could not be read."});return}to.set({game:e,plan:n})}}o(z0,"askDelete");var j0=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function JK(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:VK[e.code]??"Not now"}o(JK,"why");function U0({ctx:e}){let t=le(to),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{to.
set(null);let c=await On(e,ni,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&D.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=JK(l,n);return a(z,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[j0(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):j0(l.part,
n.choices.length===1)},l.part)}):[];return a(kt,{open:!!t,onOpenChange:o(l=>{l||to.set(null)},"onOpenChange"),children:t?m(At,{className:"cs-delete",children:[a(ut,{children:a(mt,{children:`Delete ${r}\
?`})}),n?null:a(Ye,{quiet:!0,children:"Reading the game…"}),a(Ot,{children:[...i,a(z,{onClick:o(()=>to.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(U0,
"DeleteDialog");var W0=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function XK(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(XK,"lastFlashedLine");function vc({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}o(vc,"Fact");function wc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}o(wc,"Notes");function ZK(e){if(e.step==="finding")return a(Ye,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(wc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(z,{onClick:o(()=>{Ru(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:W0(t)},t.choice))}),a(wc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(vc,{label:"Version",value:t.version??"—"}),a(vc,{label:"Device",value:W0(t.device)}),
a(vc,{label:"ROM size",value:dt(t.sizeBytes,{unit:"KB"})}),a(vc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:XK(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(wc,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(Ye,{children:"Re\
ading the game…"}),a(wc,{diagnostics:e.diagnostics})]})}o(ZK,"body");function eC(e){let t=a(z,{disabled:e.step==="sending",onClick:yc,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(z,{onClick:o(()=>{Zi(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(z,{disabled:e.step==="sendin\
g",onClick:o(()=>{I0(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(eC,"actions");function Mu({surface:e}){let t=T0(),n=!!(t&&t.surface===e);return a(kt,{open:n,onOpenChange:o(
r=>{r||yc()},"onOpenChange"),children:n?m(At,{className:"cs-flash",children:[a(ut,{children:a(mt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),ZK(t),a(Ot,{children:eC(t)})]}):null})}
o(Mu,"FlashDialog");var tC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function nC(e,t,n){let r=t.expect?.baseline??{},s=e?eo(n,e):null;return!e||rt(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(nC,"changedSince");function q0({ctx:e,jobs:t,games:n}){let r=Ji(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,i=s?n.find(d=>d.id===s.game)??
null:null,l=s?nC(i,s,t):!1;T(()=>{s&&l&&Xr(e,s.id)},[s?.id,l]);let c=o(async d=>{let p=r[s.id];if(Xr(e,s.id),d==="keep_mine"||!p)return;let u=await On(e,p.method,{...p.params,choice:d,expect:s.expect});
u.error&&D.notify({kind:"error",message:u.error})},"choose");return a(kt,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&Xr(e,s.id)},"onOpenChange"),children:m(At,{className:"cs-dl-choice",children:[a(ut,{children:a(
mt,{children:"You edited this game"})}),a(Ot,{children:tC.map(([d,p])=>a(z,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:p},d))})]})})}o(q0,"ChoiceDia\
log");var rC=66e4;function $0(){let[e,t]=B(""),[n,r]=B(null),[s,i]=B(null),l=L(""),c=L(0);return{link:e,change:o(u=>{l.current=u,t(u),i(f=>f&&f.link!==u.trim()?null:f)},"change"),reading:n,read:o(async()=>{
let u=l.current.trim();if(!u)return;let f=++c.current,h;r(u);try{h={link:u,answer:await Ge(af,{link:u},rC)}}catch(g){h={link:u,error:Ve(g,"read game links")}}f===c.current&&(r(null),l.current.trim()===
u&&i(h))},"read"),review:s,close:o(()=>i(null),"close")}}o($0,"useLinkReview");function H0({review:e}){let t=e.reading!==null&&e.reading===e.link.trim();return m("div",{className:"cs-dl-link",children:[
a("input",{"aria-label":"Game link",onChange:o(n=>e.change(n.target.value),"onChange"),onKeyDown:o(n=>{n.key==="Enter"&&(n.preventDefault(),t||e.read())},"onKeyDown"),placeholder:"Game link",spellCheck:!1,
value:e.link}),a(z,{disabled:t||!e.link.trim(),onClick:o(()=>{e.read()},"onClick"),size:"sm",variant:"outline",children:t?"Reading…":"Read"})]})}o(H0,"LinkBox");function oC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(oC,"blocker");var sC=60,Y0=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function iC(e,t){return[...e].length>sC?"Too long":t.some(n=>Y0(n)===Y0(e))?"Taken":null}o(iC,"titleBlocker");var aC=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Pu({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}o(Pu,"List");function lC({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Pu,{items:[...e.deleted,...n?[aC(n,"chat")]:[]],title:"Deleted"}),a(Pu,{items:e.replaced,title:"Replaced"}),a(Pu,{items:e.added,title:"Added"})]})}
o(lC,"Changes");function Q0({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,i]=B(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,p=s?.plan,[u,f]=B(()=>new Set);T(()=>f(new Set),[e]),T(()=>$o("game\
s.removed",K=>{K?.left&&f(k=>new Set(k).add(K.id))}),[]);let h=o(()=>{i(null),r()},"close"),g=o(K=>{i(null),n(K)},"choose"),b=o(async()=>{let K={plan:null};i(K);let k;try{k=await Ge(ni,{action:"plan",
id:l.id})}catch(w){k={ok:!1,error:Ve(w,"overwrite games")}}if(k?.ok!==!0){h(),D.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===K?{plan:k}:w)},"overwrite"),x=o(()=>[
a(ut,{children:a(mt,{children:`You already have ${l.title}`})},"head"),a(Ot,{children:[a(z,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(z,{onClick:o(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(z,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let K=p?oC(
p):null;return[a(ut,{children:a(mt,{children:`Overwrite ${l.title}?`})},"head"),p?a(lC,{changes:d,plan:p},"changes"):a(Ye,{quiet:!0,children:"Reading the game…"},"reading"),a(Ot,{children:[a(z,{disabled:!p||
!!K,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:p.revision}),"onClick"),size:"sm",title:K??void 0,variant:"destructive",children:K?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:K})]}):"Overwrite"},"overwrite"),a(z,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),A=o(()=>{let K=s.title.trim(),k=iC(K,c.taken.filter(R=>!u.
has(R.id)).map(R=>R.title)),w=!!K&&!k,C=o(()=>{w&&g({choice:"rename",holder:l.id,title:K})},"submit");return[a(ut,{children:a(mt,{children:"Rename"})},"head"),a(wa,{"aria-label":"Title",autoFocus:!0,onChange:o(
R=>i({title:R.target.value}),"onChange"),onFocus:o(R=>R.target.select(),"onFocus"),onKeyDown:o(R=>{R.key==="Enter"&&!R.nativeEvent?.isComposing&&(R.preventDefault(),C())},"onKeyDown"),value:s.title},"\
title"),a(Ot,{children:[a(z,{disabled:!w,onClick:C,size:"sm",title:k??void 0,variant:"default",children:k?m("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
z,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(kt,{open:!!(t&&d),onOpenChange:o(K=>{K||h()},"onOpenChange"),children:t&&d?a(At,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?A():y(),"shown")()}):null})}o(Q0,"ConflictDialog");var V0=[["game","Install game"],["game+source","Install game + source"]];function J0(e){return e?e.ok?null:e.problems?.[0]?.message??"This game cannot be installed this way.":"This game has no source \
to install."}o(J0,"blocker");var _u=o(e=>dt(e,e<1e6?{unit:"KB"}:{}),"bytes");function cC(e,t){let n=o(s=>e.modes?.[s]?.size,"size"),r=e.modes?.["game+source"]?.ok?n("game+source"):null;return t?n(t.mode)?
_u(n(t.mode)):null:[n("game")?_u(n("game")):null,r?`${_u(r)} with source`:null].filter(Boolean).join(", ")||null}o(cC,"sizes");function dC(e){let t=new Set;return[...e.problems??[],...Object.values(e.
modes??{}).flatMap(r=>r?.problems??[]),...e.warnings??[]].filter(r=>{let s=r.message??r.code;return t.has(s)?!1:t.add(s)})}o(dC,"findings");function X0({ctx:e,answer:t,jobs:n,games:r,onClose:s}){let[i,
l]=B(null),[c,d]=B(null),p=i?n[i.requestId]:null,u=Object.values(n).find(E=>E.kind==="install"&&E.game===t.id&&rt(E))??null,h=(t.alreadyInstalled??[]).find(E=>E.sameSource)??null,g=h?null:t.conflict??
null,b=h?.id??g?.holder.id,x=b?r.find(E=>E.id===b):null,y=x?eo(n,x):null,A=p?.state==="failed"&&p.error?.code==="SOURCE_MOVED",v=rt(p)||rt(y)||!!u;T(()=>{(p?.state==="succeeded"||p?.state==="needsChoi\
ce")&&s()},[p?.state]);let K=o(async(E,S={})=>{let O={source:t.source,commit:t.commit,mode:E,title:t.title,identity:t.id,...S},_=await On(e,lf,O);_.error?D.notify({kind:"error",message:_.error}):l({requestId:_.
job?.id??_.requestId,mode:E})},"install"),k=o((E,S,O,_)=>a("span",{title:O??void 0,children:a(z,{disabled:!!O||v||A,onClick:_,size:"sm",variant:E==="game"?"default":"outline",children:rt(p)&&i?.mode===
E?Zr(p):S})},E),"button"),w=!!h&&h.ref===t.source?.ref&&h.commit===t.commit,C=h?[w?k("installed","Installed","This version is installed.",null):k(h.mode,"Update",J0(t.modes?.[h.mode]),()=>K(h.mode,{holder:h.
id}))]:V0.map(([E,S])=>k(E,S,J0(t.modes?.[E]),()=>g?d(E):K(E))),R=w?[]:h?[h.mode]:V0.map(([E])=>E),M=t.containsCode&&R.includes("game+source")?m("span",{className:"cs-gst warn",title:(t.plugins??[]).join(
`
`)||void 0,children:[a("i",{}),"Contains code"]},"code"):null;return m("article",{"aria-label":t.title,className:"cs-dl-review",children:[t.cover?a("img",{alt:`${t.title} cover art`,className:"cover",
src:t.cover}):null,m("div",{className:"cs-col",children:[a("h3",{children:t.title}),a("p",{className:"cs-dl-meta",children:[t.author,t.version,cC(t,h),t.licence].filter(Boolean).join(" · ")}),a("ul",
{className:"cs-dl-findings",children:dC(t).map(E=>a("li",{children:E.message},E.message??E.code))}),m("div",{className:"cs-dl-actions",children:[...C,u&&!(rt(p)&&u.id===p.id)?m("span",{className:"cs-g\
st",children:[a("i",{}),Zr(u)]},"job"):null,M,a(z,{disabled:v,onClick:s,size:"sm",variant:"ghost",children:"Cancel"},"cancel")]})]}),g?a(Q0,{conflict:g,mode:c,onChoose:o(E=>{let S=c;d(null),K(S,{conflict:E})},
"onChoose"),onClose:o(()=>d(null),"onClose")}):null]})}o(X0,"ReviewCard");async function Tu(e,t,n){let r=await On(e,t,n);r.error&&D.notify({kind:"error",message:r.error})}o(Tu,"changeGame");var Z0=o(e=>({update:o(t=>Tu(e,gd,{id:t.id}),"update"),goBack:o(t=>Tu(e,of,{id:t.id}),
"goBack"),reinstall:o(t=>Tu(e,gd,{id:t.id,repair:!0}),"reinstall")}),"gameChanges");function pC({review:e}){let t=e.review;if(!t)return null;let n=t.error??(t.answer?.ok===!1&&!t.answer.problems?t.answer.
error:null);return n?a("p",{className:"cs-gtag bad",role:"alert",children:n}):t.answer?.ok===!1?a("ul",{className:"cs-dl-findings",role:"alert",children:t.answer.problems.map(r=>a("li",{children:r.message},
r.message))}):null}o(pC,"Read");function uC({job:e}){return m("article",{className:"cs-gcard",children:[a(gs,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a(
"h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[a("i",{}),Zr(e)]})})]})]})}o(uC,"Installing");function mC({jobs:e,games:t}){let n=Object.
fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>eo(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(rt).map(s=>`${n[s.game]??s.title}: ${Zr(s)}`);return a("div",{"a\
ria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(mC,"Announcer");function ev({ctx:e,cards:t=[],games:n,jobs:r}){let s=$0(),i=s.review?.answer?.ok?s.review.answer:null,l=Object.
values(r).filter(c=>c.kind==="install"&&rt(c)&&c.game!==i?.id);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[m("div",{className:"cs-dl-head",children:[a("h3",{className:"cs\
-dl-title",children:"Downloaded"}),a(H0,{review:s})]}),a(pC,{review:s}),i?a(X0,{ctx:e,answer:i,games:n,jobs:r,onClose:s.close},`${s.review.link}:${i.commit}`):null,t.length||l.length?a("div",{className:"\
cs-shelf",children:[...t,...l.map(c=>a(uC,{job:c},c.id))]}):null,a(q0,{ctx:e,games:n,jobs:r}),a(mC,{games:n,jobs:r})]})}o(ev,"Downloaded");function fC({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(z,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(fC,"DeviceStrip");function tv({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Nu([e]),s=xc(e,{hardwareOn:t,busy:rt(e.job)||hn(r[e.id]??e.deviceOp)});return[a(Ns,{disabled:!!s,
icon:"desktop-download",run:o(()=>Zi(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),a(Mu,{surface:"bar"},"dialog")]}o(tv,"InstallButton");function hC({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(hC,"DeviceChip");function gC({games:e,ops:t}){let n=e.map(r=>[r,bc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(gC,"FlashAnnouncer");function bC({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(F,{name:"add",size:26}),a("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(bC,"NewGameCard");function xC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:i,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:p}){let u=t.
data?.games,f=a(_0,{ctx:e,path:t.data?.gamesDir},"folder"),h=Z0(e),g=m(z,{onClick:c,size:"sm",variant:"default",children:[a(F,{name:"add",size:14}),"New game"]}),b=[a(Mu,{surface:"shelf"},"flash"),a(U0,
{ctx:e},"delete"),a(gC,{games:u??[],ops:r.ops},"announce")],x=o(v=>a(F0,{ctx:e,game:v,job:eo(n,v),changes:h,deviceOp:r.ops[v.id]??v.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:z0,onInstall:o(
K=>Zi(K,"shelf"),"onInstall"),onMakeCover:p,onPlay:l},v.id),"card"),y=a(ev,{ctx:e,cards:(u??[]).filter(v=>v.section==="downloaded").map(x),games:u??[],jobs:n},"downloaded"),A=s?a(vt,{children:s}):null;
return s&&!u?.length?[a(Fl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:A}),a("div",{children:g})]},"err")]:u?u.length?
[a(Fl,{title:"Your games",children:[a(hC,{hardwareOn:i,onSetUpDevice:d},"hw"),a("span",{style:{display:"contents"},children:g},"new")]},"head"),A?a("div",{role:"alert",children:A},"err"):null,m("secti\
on",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...u.filter(v=>v.section!=="downloaded").map(x),
a(bC,{onNewGame:c},"new")]})]},"mine"),y,f,...b]:[a(fC,{hardwareOn:i,onSetUpDevice:d},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",{className:"cs-word cs\
-title",children:"No games yet"}),a(vt,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-actions",children:a(z,{onClick:c,
size:"sm",variant:"default",children:"Create a new game"})}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),f]}),a(P0,{})]},"e\
mpty"),y,...b]:[a(Fl,{title:"Your games"},"head"),a(Ye,{quiet:!0,children:"Reading your games…"},"wait")]}o(xC,"GamesPage");function nv({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&
t.length?"Some games could not be read.":null,r=hc(e.ctx,e.viaProfile,e.games.data?.games),s=Nu(e.games.data?.games);return D0(e.viaProfile),a(xC,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.
libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(i=>{zn("games.coverRequested",{game:i,prompt:L0}),e.go("build",i.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,
onSetUpDevice:e.setUpDevice})}o(nv,"Games");var rv=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${te};letter-spacing:.1e\
m;margin:0;
text-transform:uppercase}.cs-dl-link{align-items:center;display:flex;flex:1 1 320px;gap:8px;max-width:560px;min-width:0}.cs-dl-link input{background:var(--ui-bg-secondary);border:1px solid var(--ui-st\
roke-secondary);
border-radius:6px;color:var(--ui-text-primary);flex:1;font:12.5px ${te};height:30px;min-width:0;padding:0 10px}.cs-dl-link input:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}
.cs-dl-review{align-items:start;background:var(--ui-bg-quaternary);border-radius:8px;display:grid;gap:16px;grid-template-columns:auto minmax(0,1fr);max-width:720px;padding:14px}.cs-dl-review .cover{he\
ight:144px;
image-rendering:pixelated;width:160px}.cs-dl-review h3{font:700 20px/1 ${Ue};letter-spacing:.03em;margin:0;text-transform:uppercase}.cs-dl-meta{color:var(--ui-text-tertiary);font:11.5px ${te};margin:0\
}
.cs-dl-findings{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-dl-actions{align-items:center\
;
display:flex;flex-wrap:wrap;gap:8px 10px;margin-top:4px}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.change i{flex:none}.cs-dl .cs-sr{clip:rect(0 0 0 0);height:1px;ove\
rflow:hidden;
position:absolute;white-space:nowrap;width:1px}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height\
:50vh;
overflow-y:auto}.cs-dl-changes h4{font:700 11px/1 ${te};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column\
;
font:12px ${te};gap:2px;margin:0;overflow-wrap:anywhere;padding-left:16px}@container (max-width: 520px){.cs-dl-review{grid-template-columns:1fr}}`;var ov={id:"games",label:"Games",Page:nv,css:[C0,rv,N0,K0],register:A0,listens:{"games.removed":B0},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[gc],"emulator.barActions":[tv]}};async function kc(e,t){let n=await e(rf,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(kc,"readGameBuildStatus");function yC({game:e,open:t}){let n=Ee({queryKey:[q,"captures",e?.id??null],queryFn:o(()=>gt(tf,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Fr,{children:Ve(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?a("img",{alt:"",src:s.url}):a("video",{controls:!0,src:s.url}),a("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):a(Fr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(yC,"Captures");function Ac({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:p=!0}){let u=t?.id===yt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(St,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),p&&t&&!u?
a(kr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Nt(t)?null:a(Ns,{disabled:!p||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(St,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(z,{"aria-label":"Captures",disabled:!p||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(F,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(St,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(z,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(F,{name:"screen-full",size:14})})})})]},"bar"),a(yC,{game:t,
open:p&&i},"caps")]}o(Ac,"EmulatorBar");function Sc({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(z,{onClick:n,size:"sm",
variant:"default",children:[a(F,{name:"refresh",size:14}),"Load the new build"]}),a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Sc,"OverPlayer");var sv=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Ec(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Ec,"rngOf");var ct=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Tt=32;function iv(e){let t=Math.ceil(e.W/Tt)+1,n=Math.ceil((e.H+64)/Tt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Tt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Tt)),p=Math.max(0,Math.floor((l.y+64)/Tt)),u=Math.min(n-1,Math.floor((l.y+l.h+64)/Tt));for(let f=p;f<=u;f++)for(let h=c;h<=d;h++)i[f*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)s(e.sGrid,i);for(let i of e.oneways)i.mover||s(e.oGrid,i);e.stamp=0}o(iv,"indexColliders");function _o(e,t,n,r){let s=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Tt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Tt)),d=Math.max(0,Math.floor((n.y-8+64)/Tt)),p=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Tt));for(let u=d;u<=p;u++)for(let f=l;f<=
c;f++)for(let h of t[u*e.gw+f])h._st!==i&&(h._st=i,s.push(h));if(r)for(let u of r)s.push(u);return s}o(_o,"near");function It(e,t,n,r=.25){let s=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
_o(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?_o(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,p=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)ct(t,h)&&(t.vx>0&&p+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&p>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let u=t.y+t.h,f=t.y;t.y+=t.vy;for(let h of c)ct(t,h)&&(t.vy>0&&u<=h.y+.01?(t.y=h.y-t.h,t.vy=0,s=h):t.vy<0&&f>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&u<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=h)}return{ground:s,bumped:i,wall:l}}o(It,"physStep");function av(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of _o(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of _o(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(av,"solidAt");var To=2,lv=1e3/60,vC=150,wC=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function kC(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let i=s.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/To),Math.ceil((i.right-n.left)/To)])}return r}o(kC,"flatSpans");function cv({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:p,getStyle:u,observeLayout:f,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,A="",v="",
K="",k=null,w=null,C=null,R=0,M=null,E=null,S=o(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*To}px`);let O=o(()=>{k!==null&&l(k),k=null,C=null},"pause"),_=o(V=>{if(k=null,g()||
S()){O();return}R+=Math.min(100,V-(C??V)),C=V;let Y=0;for(;R>=lv&&Y<4;)y.step(),R-=lv,Y++;Y&&y.render(),k=i(_)},"frame"),P=o(()=>{if(w=null,g())return;let V={width:e.offsetWidth,height:e.offsetHeight};
if(V.width<40||V.height<40){O();return}let Y=Math.ceil(V.width/To),X=Math.ceil(V.height/To),H=!!e.querySelector?.('[data-at-flat="arrival"]'),W=kC(e,t),ae=JSON.stringify(W),de=Ua(e,u),ie=wC(de.rgb);if(de.
css!==K&&e.style.setProperty("--cs-at-bg",de.css),K=de.css,!y||y.W!==Y||y.H!==X||A!==ae){let ke=y;if(y=n(s),y.build(Y,X,{flat:W}),A=ae,t.style.width=`${Y*To}px`,t.style.height=`${X*To}px`,y.attach(t,ie),
S())for(let U=0;U<90;U++)y.step();ke&&Object.assign(y,{score:ke.score,coinsGot:ke.coinsGot}),(H||ke?.arriving)&&(y.arrive(),y.arriving=H),y.render()}else v!==ie&&(y.setPalette(ie),y.render());!!y.arriving!==
H&&(H&&y.arrive(),y.arriving=H,y.render()),v=ie,!S()&&k===null&&(k=i(_))},"sync"),N=o((V,Y=!y)=>{g()||w!==null||M||(Y?M=p(()=>{M=null,P()}):w=c(P,V))},"schedule"),G=o(()=>{M?.(),M=null,w!==null&&d(w),
w=null},"cancelSync"),I=o(()=>{(g()||S())&&O(),!M&&(G(),N(0))},"motionChanged"),j=o(()=>{if(g())O(),e.style.removeProperty("--cs-at-bg"),K="",E?.(),E=null;else if(!E){let V=f("data-at-flat",()=>N(vC)),
Y=x(()=>N(0));E=o(()=>{V(),Y()},"unwatchPage")}G(),N(0,!0)},"visibilityChanged"),$=b(j);return h?.addEventListener("change",I),j(),()=>{O(),G(),E?.(),$(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),h?.removeEventListener("change",I)}}o(cv,"runAttract");function pv(e){let t=[],n=o(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let s=[];for(let i of r)for(let l of AC(
e,i))l.id=s.length,s.push(l);e.surfaces=s}o(pv,"buildSurfaces");function AC(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let p of _o(e,e.sGrid,d))if(ct(d,p))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&s<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}o(AC,"standRuns");function SC(e,t){let n=o((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of _o(e,e.sGrid,c))if(ct(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(SC,"trimSpan");function Do(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o(Do,"surfaceAt");function cr(e,t,n,r,s){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,p=r!=="djump";for(let u=0;u<200;u++){d=Math.min(
d,i.y+28),!p&&u>0&&i.vy>=-.5&&(i.vy=-5.2,p=!0);let f=i.x+10/2,h=Math.abs(s-f)>1.2?Math.sign(s-f):0;i.vx=h*1.4;let g=It(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(u===0)continue;return{s:Do(e,i.x+10/2,i.y+28),frames:u,rise:n-d}}l=!0}return null}o(cr,"simulate");function uv(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=It(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(i.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}o(uv,"trail");function Du(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=It(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:Do(e,r.x+10/2,r.y+28)}return null}o(Du,"landsFrom");var dv=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function mv(e,t){let n=new Map,r=o((c,d,p,u)=>{if(!c||!c.s||c.s===t)return;let f=c.frames+24+(u==="walk"?0:u==="djump"?16:6),h=n.get(c.s.id);(!h||f<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:p,mode:u,cost:f})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of dv)r(cr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of dv)r(cr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(cr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let p of[18,36,60,90])r(cr(e,c,t.y,"walk",c+d*p),c,c+d*p,"walk");return[...n.values()]}o(mv,"edgesFor");function Cc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Cc,"withoutMovers");function fv(e){Cc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,mv(e,t))})}o(fv,"buildEdges");function hv(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let p of Oo(e,d.id).dist.keys())c.add(
p);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),p=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,C)=>C.y-w.y);if(!p.length)break;let u=p[0],
f=s(u.y),h=Math.floor(u.x0/24),g=Math.ceil(u.x1/24)-1,b=null,x=o((w,C)=>{if(w>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let R=C;R<C+3;R++)if(!t(R,w)||e.at(R,w)!==0||e.at(R,w-1)!==0||e.at(R,w-2)!==0||e.
at(R,w+1)!==0||R>0&&e.at(R-1,w)!==0&&R===C||e.at(R+1,w)!==0&&R===C+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let C of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(x(f+w,C)){b={r:f+w,c:C};
break}if(b)break}if(!b){i.add(u.id);continue}let{r:y,c:A}=b;for(let w=A;w<A+3;w++)e.grid[y*e.cols+w]=5;let v={x:A*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let K=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/Tt));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Tt));w++)for(let C=Math.max(0,Math.floor(v.x/Tt));C<=Math.min(K-1,Math.floor((v.x+v.w)/Tt));C++)e.oGrid[w*K+C].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!SC(e,k)){i.add(u.id);continue}e.surfaces.push(k),Cc(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,mv(e,w))}),l++}return l}o(hv,"connect");function Oo(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,i=c);if(i===null)break;s.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}o(Oo,"shortest");function gv(e,t,n){let r=n,s=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(gv,"firstEdge");function bv(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let i=o(b=>{for(let x of e.solids)if(ct({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ct({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let A of b){
let v={x:A.x,y:A.y,w:12,h:16};if(i(v)||c(v))return null;y.push(A)}for(let A of y)x&&(A.arc=x),e.coinSpots.push(A);return y},"add"),p=e.surfaces.map(b=>b.id).sort(()=>t()-.5),u=Math.max(3,Math.round(s/
5));Cc(e,()=>{for(let b of p){if(e.arcs.length>=u)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(A=>A.mode==="jump"&&Math.abs(A.lx-A.tx)>=40&&e.surfaces[A.to].y<=x.y+4).sort(()=>t()-.5);for(let A of y){
let v=uv(e,A.tx,x.y,A.lx);if(!v)continue;let K=[],k=null;for(let E of v)(!k||Math.hypot(E.x-k.x,E.y-k.y)>=30)&&(K.push({x:Math.round(E.x)-6,y:Math.round(E.y)-8}),k=E);let w=K.slice(1,-1).filter(E=>!i(
{x:E.x,y:E.y,w:12,h:16}));if(w.length<3)continue;let C=Math.floor((w.length-Math.min(4,w.length))/2),R={from:b,to:A.to,tx:A.tx,lx:A.lx,coins:[]},M=d(w.slice(C,C+Math.min(4,w.length)),R);if(M){R.coins=
M,e.arcs.push(R);break}}}});let f=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(x=>x.length);b++){let x=h[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=f)break;if(e.arcs.some(A=>A.from===b.id||A.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let A=0;A<x&&e.coinSpots.length<f;A++){let v=b.l+A*y,K=v+y,k=K-v>=90&&t()<.6?3:2,w=30,C=t()<.25?52:0,R=(k-1)*w,M=v+R/2+t()*Math.max(
0,K-v-R);d(Array.from({length:k},(E,S)=>({x:Math.round(M+(S-(k-1)/2)*w)-6,y:b.y-22-C})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let K of e.surfaces)
b.x+6>=K.l-1&&b.x+6<=K.r+1&&K.y>=b.y+16&&(!y||K.y<y.y)&&(y=K);if(!y)return!1;let A={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ct(A,x))return!0;let v={...A,vy:-6.6};for(let K=0;K<90;K++){if(It(e,v,
!1),ct(v,x))return!0;if(v.vy===0&&K>2)break}return!1})}o(bv,"placeCoins");function xv(e,t,n,{flat:r=[]}={}){let s=Ec(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),p=o((_,P)=>_<0||_>=i||P<0||P>=l?0:d[P*i+_],"at"),u=o((_,P,N)=>{_>=0&&_<i&&
P>=0&&P<l&&(d[P*i+_]=N)},"set"),f=o(_=>c+_*24,"cellY"),h=o((_,P)=>P>=1,"free"),g=l-2;for(let _=0;_<i;_++)u(_,g,1),u(_,g+1,2);let b=new Uint8Array(i),x=o((_,P)=>{for(let N=Math.max(0,_);N<=Math.min(i-1,
P);N++)b[N]=1},"claim"),y=o((_,P)=>{for(let N=_;N<=P;N++)if(N<2||N>i-3||b[N])return!1;return!0},"open"),A=[],v=o((_,P,N)=>{for(let G=1;G<=N;G++)u(_,g-G,6),u(_+1,g-G,6);A.push({c:_,dir:P,h:N,x:_*24,y:f(
g-N),timer:60+Math.floor(s()*300)}),x(_-1,_+2)},"pipe");for(let[_,P]of r)x(Math.floor(_/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(v(1,1,2),x(0,4)),!b[i-3]&&!b[i-2]&&(v(i-3,-1,2),x(i-5,i-1));
let _=Math.floor(i/26);for(let P=0;P<_*3&&A.length<2+_;P++){let N=4+Math.floor(s()*(i-8));y(N-1,N+2)&&v(N,s()<.5?-1:1,2)}}let K=[];if(i>=14){let _=Math.max(1,Math.round(i/18));for(let P=0;P<_*6&&K.length<
_;P++){let G=3+Math.floor(s()*(i-6-2));if(y(G-2,G+2+1)){for(let I=G;I<G+2;I++)u(I,g,0),u(I,g+1,0);K.push({c0:G,c1:G+2-1}),x(G-2,G+2+1)}}}if(l>=9){let _=Math.floor(i/22);for(let P=0,N=0;P<_*6&&N<_;P++){
let G=2+Math.floor(s()*2),I=3+Math.floor(s()*(i-6-2*G));if(y(I-1,I+2*G)){for(let j=0;j<G;j++)for(let $=0;$<=j;$++)u(I+j,g-1-$,8),u(I+2*G-1-j,g-1-$,8);x(I-1,I+2*G),N++}}}if(l>=18){let _=Math.floor(i/30);
for(let P=0,N=0;P<_*8&&N<_;P++){let G=4+Math.floor(s()*Math.min(6,l/4)),I=4+Math.floor(s()*(i-9)),j=y(I-1,I+2);for(let $=1;$<=G+2&&j;$++)for(let V=I-1;V<=I+2;V++)(!h(V,g-$)||p(V,g-$)!==0)&&(j=!1);if(j){
for(let $=1;$<=G;$++)u(I,g-$,8),u(I+1,g-$,8);u(I-1,g-G,5),u(I+2,g-G,5),x(I-1,I+2),N++}}}let k=[],w=o((_,P,N=3)=>{for(let G=0;G<=N;G++)if(p(_,P+G)!==0&&G>0)return!1;return p(_,P)===0},"clear");{let _=[];
for(let P=g-3;P>=1;P-=3)_.push(P);_[_.length-1]>1&&_.push(1),_.forEach((P,N)=>{let G=N===_.length-1,I=(N%2?0:3)+Math.floor(s()*2),j="";for(;I<i;){let $=G?3+Math.floor(s()*3):3+Math.floor(s()*2),V=[];for(let ie=I;ie<
Math.min(i,I+$);ie++)V.push(ie);let Y=o(ie=>p(ie,P-1)===0&&(P<2||p(ie,P-2)===0),"head"),X=V.filter(ie=>h(ie,P)&&p(ie,P)===0&&Y(ie)&&w(ie,P,2)),H=V.filter(ie=>h(ie,P)&&p(ie,P)===0&&Y(ie)&&w(ie,P,2)),W=s();
(G||N===0)&&(W=0);let ae=W<.52?"ledge":W<.84?"brick":"qline";ae===j&&ae!=="ledge"&&(ae="ledge"),ae==="island"&&(P>g-4||H.length<3||H.some(ie=>!h(ie,P+1)||p(ie,P+1)!==0))&&(ae="ledge"),(ae==="brick"||ae===
"qline")&&H.length<3&&(ae="ledge");let de=!1;if(ae==="ledge")for(let ie of X)u(ie,P,5),de=!0;else if(ae==="brick"){for(let ke of H)u(ke,P,3);let ie=H[1+Math.floor(s()*(H.length-2))];u(ie,P,4),de=!0}else if(ae===
"island"){for(let ie of H)u(ie,P,1),u(ie,P+1,2);de=!0}else{for(let ie=0;ie<H.length;ie+=2)u(H[ie],P,4);de=!0}de&&(j=ae),I+=$+(de?2+Math.floor(s()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let _ of[1,-1]){
let P=Math.max(4,Math.floor(i/4)),N=[];for(let j=3;j<g-3;j++)for(let $=0;$<P;$++){let V=_>0?i-1-$:$;(p(V,j)===5||p(V,j)===3)&&p(V,j-1)===0&&p(V-_,j-1)===0&&h(V,j-1)&&N.push([V,j])}if(!N.length)continue;
let[G,I]=N[Math.floor(s()*N.length)];u(G,I-1,7),C.push({c:G,r:I-1,x:G*24,y:f(I-1),timer:100+Math.floor(s()*200),dir:-_})}let R=null;if(i>=18){for(let _=i-5;_>i-11;_--)if(p(_,g)===1&&p(_,g-1)===0&&p(_+
1,g-1)===0){R={x:_*24+11,y:f(g),h:Math.min(5,g-2)*24};break}}for(let _ of K){let P=g-3,N=_.c0*24-40,G=(_.c1+1)*24-8+48;for(let I=Math.floor(N/24)-1;I<=Math.ceil(G/24);I++)for(let j of[P,P-1])p(I,j)===
5&&u(I,j,0);for(let I=Math.floor(N/24)-2;I<=Math.ceil(G/24)+1;I++)for(let j of[P-2,P-3])(p(I,j)===3||p(I,j)===4)&&u(I,j,5)}let M=[],E=[];for(let _=0;_<l;_++){let P=0;for(;P<i;){let N=p(P,_);if(N===1||
N===2||N===3||N===6||N===7||N===8){let G=P;for(;G+1<i&&[1,2,3,6,7,8].includes(p(G+1,_));)G++;M.push({x:P*24,y:f(_),w:(G-P+1)*24,h:24,kind:"tile"}),P=G+1}else if(N===4){let G={c:P,r:_,x:P*24,y:f(_),active:!0,
bump:0,reset:0};k.push(G),M.push({x:G.x,y:G.y,w:24,h:24,kind:"block",ref:G}),P++}else if(N===5){let G=P;for(;G+1<i&&p(G+1,_)===5;)G++;E.push({x:P*24,y:f(_),w:(G-P+1)*24,h:8,kind:"ledge"}),P=G+1}else P++}}
let S=[];for(let _ of K){let P=f(g-3);if(P<48)continue;let N=_.c0*24-40,G=(_.c1+1)*24-8,I={x:N,y:P,w:48,h:8,x0:N,x1:G,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};S.push(I),E.push(I)}let O={W:e,H:t,cols:i,rows:l,
oy:c,gTop:g,grid:d,at:p,solids:M,oneways:E,surfaces:[],edges:new Map,blocks:k,pipes:A,pits:K,movers:S,cannons:C,flag:R,rng:s,groundY:f(g)};iv(O),pv(O),fv(O),O.steps=hv(O,h),bv(O,s),O.decos=[];for(let _=0;_<
i;_++){if(p(_,g)!==1||p(_,g-1)!==0)continue;let P=s();P<.22?O.decos.push({type:"bush",x:_*24,y:O.groundY}):P<.36?O.decos.push({type:"flower",x:_*24+4,y:O.groundY,ph:Math.floor(s()*60)}):P<.42&&O.decos.
push({type:"tree",x:_*24,y:O.groundY})}return O}o(xv,"buildLevel");var yv={pickGoal(e){let t=this.L,n=this.girl,r=Oo(t,e.id),s=[],i=o((f,h,g)=>{let b=null;for(let x of t.surfaces)f>=x.x0-2&&f<=x.x1+2&&x.y>=h&&x.y-h<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let f of this.coins){if(!f.on||f.arc||f.loose&&!f.rest||f.skipUntil>this.frame)continue;let h=i(f.x+6,f.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"\
coin",ref:f,s:h,x:f.x+6,jump:f.y+16<h.y-28+2,w:(f.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let f of t.arcs){let h=f.live.filter(b=>b.on).length;if(!h||f.skipUntil>this.frame)continue;let g=r.
dist.get(f.from);g!==void 0&&s.push({kind:"arc",ref:f,s:t.surfaces[f.from],x:f.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let f of t.blocks){if(!f.active||f.skipUntil>this.frame)continue;let h=i(
f.x+24/2,f.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"block",ref:f,s:h,x:f.x+24/2,jump:!0,w:1.3,cost:g})}for(let f of this.items){let h=i(f.x+11,f.y+f.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&s.push({kind:"item",ref:f,s:h,x:f.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(f=>f!==e&&r.dist.has(f.id));for(let f of d){let h=this.frame-(n.seen.get(f.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(f.y-t.groundY)<1,x=(t.groundY-f.y)/t.groundY;s.push({kind:"wander",s:f,x:f.l+this.rng()*(f.r-f.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(f.id),
far:!0})}let p=null,u=-1;for(let f of s){if((f.kind==="block"||f.kind==="coin")&&Math.abs(Math.max(f.s.l,Math.min(f.s.r,f.x))-f.x)>(f.kind==="block"?6:8))continue;let h=f.w*(.6+this.rng()*.8)/(1+f.cost/
(f.far?520:140));h>u&&(u=h,p=f)}p&&(p.x=Math.max(p.s.l,Math.min(p.s.r,p.x))),n.goalTries=0,n.goal=p,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,p={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let u=0;u<160;u++){!c&&u>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let f=l.x+10/2;l.vx=Math.abs(n-f)>1.2?Math.sign(n-f)*1.4:0;let h=l.y+28,g=It(i,l,!1);if(r.path){let b=r.
path(u+1);p.x=b.x-2,p.y=b.y}else p.x+=r.vx;if(!d&&ct(l,p)){if(!(r.stompable&&l.vy>0&&h<=p.y+3))return!1;d=!0}if(g.ground&&u>0){let b=r.path?r.path(u+10):null,x=b?{x:b.x-2,y:b.y,w:p.w,h:p.h}:{x:p.x+r.vx*
10,y:p.y,w:p.w,h:p.h};return(d||!ct(l,x))&&!!Do(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-s)<64&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-s)<140&&!this.safeJump(r,s,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=o(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Du(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Du(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:Do(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?Do(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let p=cr(this.L,t,n,c,t+d);if(p&&p.s){this.startExec(c,t+d);return}}return}let i=Oo(this.L,s.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:Do(t,r,s),d=this.threat(),p=null;if(d&&e.inv===0){let u=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let f of u)if(d.box?this.safeJump(r,s,f,d.box):(()=>{let h=cr(
t,r,s,"jump",f);return h&&h.s&&h.rise>=d.need})()){p=f;break}if(p===null&&!e.retreat){let f=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(f-r)>8&&(e.retreat=50,e.retreatTo=f)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(p!==null)this.startExec("jump",p),n=Math.abs(p-r)>1.2?Math.sign(p-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let u=e.goal;if(u)if(u.s.id===c.id){let f=u.
x-r;Math.abs(f)<=1.4?(e.x=u.x-10/2,u.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.x)?e.wait=6:++e.goalTries>3?(u.ref&&(u.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",u.
x),e.wait=4+Math.floor(this.rng()*10)):u.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(u.ref.lx)?e.wait=6:++e.goalTries>3?(u.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",u.ref.lx),e.goal=null):u.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(f)}else{e.pathsFrom!==c.id&&(e.paths=Oo(t,c.id),e.pathsFrom=c.id);let f=gv(
e.paths,c.id,u.s.id);f?Math.abs(f.tx-r)<=1.4?(e.x=f.tx-10/2,e.wait>0?e.wait--:f.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(f.lx,f.mode))?e.wait=6:(this.startExec(f.mode,f.lx),n=Math.abs(f.lx-r)>1.2?
Math.sign(f.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(f.tx-r):e.goal=null}}else{let u=e.goal?e.goal.x:this.W/2,f=Math.sign(u-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[f*56,f*28,0,-f*28,-f*56,f*84,-f*84]:[f*56,f*34],g=!1;for(let b of h){let x=cr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
f*40,-f*40,f*70,-f*70]){let x=cr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=It(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ct(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ct(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var vv={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=
120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+
1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,
vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),
e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){for(let e of this.items){if(e.t++,e.rise>0){e.y-=1,e.rise--;continue}e.y+=Math.sin(e.t*.08)*.15,e.t>900&&(e.got=!0)}this.items=
this.items.filter(e=>!e.got)},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=It(t,s,!1);if(c.
wall)break;if(c.ground){i=Math.abs(s.y-e.y)<30;break}}i||(e.dir=-r),e.vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=It(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.
ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},
r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,
r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.
enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?"bug":l<.75?"spiny":"blob",d={bug:[20,15],spiny:[20,14],blob:[18,13]}[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.
y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.y,hopT:40+Math.floor(n()*60),dir:i.dir})}let s=e.surfaces.filter(i=>i.x1-i.x0>=72&&
i.y<e.groundY-1);if(this.frame%600===300&&this.enemies.length<r&&s.length&&!this.enemies.some(i=>i.dropped)){let i=s[Math.floor(n()*s.length)],l={x:i.x0,w:i.x1-i.x0};this.enemies.push({kind:"bug",x:l.
x+24+n()*(l.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}for(let i of this.enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.
pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state==="flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);
continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.kind==="blob"?i.res:It(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(
c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+
i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.
x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;av(e,c,i.y+i.h+1)||(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"\
splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),ct(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===
0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];if(c.state!=="walk"||d.state!=="walk"||!ct(c,d)||Math.abs(
c.y-d.y)>3)continue;let p=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*p,d.vx=-Math.abs(d.vx)*p}this.enemies=this.enemies.filter(i=>!i.dead);for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:
this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.baseY+Math.sin(i.t*.045)*20,w:20,h:12};ct(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,
this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+
Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push({type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));for(let i of this.
bullets)i.x+=i.vx,ct(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=
!0);this.bullets=this.bullets.filter(i=>!i.dead)},addScore(e,t,n){this.score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push(
{type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>1),t:-r*4,life:18})},dust(e,t){for(let n of[-1,1])this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[
n,r]of[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]])this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var wv={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Nc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:wv,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:wv,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var EC=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Ou=EC.map(e=>[...e].reverse().join("")),KC=22,Bc=12,Rc=15,Gu=o(([e,t])=>[KC-1-e,t],"ngM"),Lu={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Gu),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Gu),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Gu)},kv=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],CC={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Ev(){return Array.from({length:40},()=>Array(30).fill("."))}o(Ev,"ngGrid");function dr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(dr,"ngPut");function ta(e,t,n,r){t.forEach((s,i)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&dr(e,n+l,r+i,s[l])})}o(ta,"ngStamp");function Fu(e,t,n,r,s,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,p=n<s?1:-1,u=l+c;for(;dr(e,t,n,i),!(t===r&&n===s);){let f=2*u;f>=c&&(u+=c,t+=d),f<=l&&(u+=l,n+=p)}}o(Fu,"ngLine");function na(e,t,n,r,s,i){
Fu(e,t,n,r,s,i),Fu(e,t+1,n,r+1,s,i)}o(na,"ngThick");var Mc=o(e=>e*Math.PI/180,"ngRad");function Av(e,t,n,r,s,i){let l=e+Math.sin(Mc(n))*s,c=t+Math.cos(Mc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Mc(
d))*i,ey:c+Math.cos(Mc(d))*i}}o(Av,"ngLimb");function Kv(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,i])=>e[n+i]&&e[n+i][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Kv,"ngOutline");function Pc(e,t,n=()=>!0){let r=Ev();t(r),Kv(r);for(let s=0;s<40;s++)for(let i=0;i<30;i++)r[s][i]!=="."&&n(i,s,r[s][i])&&(e[s][i]=r[s][i])}o(Pc,"n\
gLayer");var Go={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Sv(e){let t=Ev(),n=14,r=3,s=4,i=38-r-s+(e.bob||0),l=["b","f"].map(M=>{let[E,S]=e.legs[M];return{k:M,...Av(n+(M==="f"?1:-2),i,E,-S,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(M=>M.ey)):-e.lift;i+=c;for(let M of l)M.ky+=c,M.ey+=c;let d=e.lean||0,p=i-2,u=p-kv.length,f=u+1,h=n-Bc+d,g=u-Ou.length+1+(e.lag||0),b=o(M=>{let E=n+d+(M==="\
f"?Go.dx:-Go.dx),[S,O]=e.arms[M];return{sx:E,...Av(E,f+1,S,O,Go.upper,Go.fore)}},"arm"),x=o((M,E)=>{let S=Go.thick?na:Fu,O=Go.ink||"W";S(M,E.sx,f+1,E.kx,E.ky,O),S(M,E.kx,E.ky,E.ex,E.ey,O),Go.hand&&dr(
M,E.ex,E.ey+1,"W")},"drawArm"),y=o((M,E,S)=>{let O=Math.round(E.ex),_=Math.round(E.ey)+1;for(let P=-1;P<=(S?2:1);P++)dr(M,O+P,_,"K");dr(M,O,_-1,"K"),dr(M,O+1,_-1,"K")},"shoe"),A=Ou.slice(Rc),v=A.map(M=>M.
slice(0,Bc-1)),K=A.map(M=>".".repeat(Bc-1)+M.slice(Bc-1));ta(t,v,h,g+Rc);let k=b("b");Pc(t,M=>x(M,k));let w=l[0];Pc(t,M=>{na(M,n-2,i,w.kx,w.ky,"W"),na(M,w.kx,w.ky,w.ex,w.ey,"W")}),y(t,w,!1),ta(t,CC[e.
skirt||"still"],n-6,p),ta(t,kv,n-5+d,u);let C=l[1];if(Pc(t,M=>{na(M,n+1,i+1,C.kx,C.ky,"W"),na(M,C.kx,C.ky,C.ex,C.ey,"W")},(M,E,S)=>!(S==="K"&&E<i+1)),y(t,C,!0),ta(t,Ou.slice(0,Rc),h,g),ta(t,K,h,g+Rc),
e.blink)for(let[M,E]of Lu.open)dr(t,h+M,g+E,"W");if(e.eyes==="x"){for(let[M,E]of Lu.hurtW)dr(t,h+M,g+E,"W");for(let[M,E]of Lu.hurtK)dr(t,h+M,g+E,"K")}let R=b("f");return Pc(t,M=>x(M,R)),Kv(t),t.map(M=>M.
join(""))}o(Sv,"ngDraw");var NC=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Cv(){let e={};for(let[t,n]of Object.entries(NC))e[t]=Array.isArray(n)?n.
map(Sv):Sv(n);return e}o(Cv,"ngFrames");var Nv=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Bv=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Rv=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],ju=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Mv=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Pv=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],zu=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],_v=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Tv=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Iv=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Dv=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Ov=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Gv=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Lv=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function mr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(mr,"canvas");function ur(e,t){let n=mr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,i)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}o(ur,"sprite");function BC(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,i=e.height,
l=o((d,p)=>d>=0&&p>=0&&d<s&&p<i&&r.data[(p*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let p=0;p<s;p++)!l(p,d)&&(l(p-1,d)||l(p+1,d)||l(p,d-1)||l(p,d+1))&&c.push([p,d]);n.fillStyle=t;for(let[d,p]of c)
n.fillRect(d,p,1,1);return e}o(BC,"outlined");function pr(e,t){let n=ur(e,t);return[n,Fv(n)]}o(pr,"pair");function Fv(e){let t=mr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(Fv,"flipped");var RC=Cv();function jv(e){let t=Nc[e],n=o((i,l)=>{let c=i[0].length+2,d=ur([".".repeat(c),...i.map(p=>"."+p+"."),".".repeat(c)],l);return t.girlLine&&
BC(d,t.girlLine),[d,Fv(d)]},"pairO"),r=o(i=>Object.fromEntries(Object.entries(RC).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:Tv.map(i=>pr(i,t.bug)),bugFlat:pr(Iv,t.bug),spiny:Dv.map(i=>pr(i,t.spiny)),blob:Ov.map(i=>pr(i,t.blob)),blobFlat:pr(Gv,t.blob),bat:Lv.map(i=>pr(i,t.bat)),bullet:pr(Bv,t.bullet),cannon:pr(
Mv,t.cannon),coin:Nv.map(i=>ur(i,t.coin)),coinHud:ur(Pv,t.coin),wing:pr(Rv,t.wing),heart:ur(zu,{K:t.hud[0],R:t.hud[2]}),heartOff:ur(zu,{K:t.hud[0],R:t.hud[4]}),spark:_v.map(i=>ur(i,{W:t.spark})),q:ur(
ju,{K:t.block[3]}),qHi:ur(ju,{K:t.block[2]})}}o(jv,"makeSprites");var MC={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},PC={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ra=new Map;function zv(e,t){return ra.has(e)||(ra.size>300&&ra.clear(),ra.set(e,t())),
ra.get(e)}o(zv,"remember");function _c(e,t){return zv(`t|${e}|${t}`,()=>{let n=mr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,i)=>{(MC[s]?.split(" ")||[]).forEach((c,d)=>{
for(let p=0;p<5;p++)c[p]==="1"&&r.fillRect(i*6+p,d,1,1)})}),n})}o(_c,"pixelText");function Uv(e,t){return zv(`s|${e}|${t}`,()=>{let n=mr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let i=PC[e[s]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(Uv,"smal\
lText");function Wv(e,t){let n=e.p,r=e.W,s=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,s+2),l+=9;l+=6,t.drawImage(i.coinHud,l,s+1),l+=10;let c=_c("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=_c("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),p=_c("DEMO PLAY",n.hud[3]),u=_c("WORLD 1-1",n.hud[1]),f=r-6-p.width;e.frame%70<48&&t.drawImage(p,f,s+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<f-8&&t.drawImage(d,h,s+2),r>420&&
l+14+u.width<h-12&&t.drawImage(u,l+14,s+2)}o(Wv,"drawHud");var _C=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),qv={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=
e,this.p=Nc[e],this.spr=jv(e);for(let t of this.clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=mr(t,n+2),i=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<
t;c++){if(!(r.some(u=>(c-u.cx)**2+(l-u.cy)**2<=u.r*u.r)&&l<=n))continue;let p=!r.some(u=>(c-u.cx)**2+(l-2-u.cy)**2<=u.r*u.r);i.fillStyle=p||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return s},
prerender(){let e=this.L,t=this.p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=mr(n,r),i=s.getContext("2d");{let f=t.sky.length,h=i.createImageData(n,r),g=t.sky.map(_C);for(let b=0;b<
r;b++){let x=b/r*f,y=Math.min(f-1,Math.floor(x)),A=x-y;for(let v=0;v<n;v++){let K=y;y<f-1&&A>.78&&(K=(v+b)%2===0?y+1:y),y<f-1&&A>.9&&(K=y+1-((v+b*3)%4===0?1:0));let k=(b*n+v)*4,w=g[K];h.data[k]=w[0],h.
data[k+1]=w[1],h.data[k+2]=w[2],h.data[k+3]=255}}if(i.putImageData(h,0,0),t.dither)for(let b=0;b<r*.6;b+=4)for(let x=b/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,b,1,1);if(t.moon){let b=Math.round(
n*.84),x=Math.round(Math.min(40,r*.14));i.fillStyle=t.moon;for(let y=-9;y<=9;y++)for(let A=-9;A<=9;A++)A*A+y*y<=81&&(A+4)**2+(y-2)**2>40&&i.fillRect(b+A,x+y,1,1)}}if(this.stars=[],t.stars){let f=Math.
round(n*r/1500);for(let h=0;h<f;h++){let g=this.rng();this.stars.push({x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:g<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.
floor(this.rng()*900),glint:g>.96})}}let l=e.groundY,c=o((f,h,g,b,x,y)=>{i.fillStyle=y;for(let A=0;A<n;A++){let v=Math.round(h+f*(.5+.5*Math.sin(A*g+x))+f*.35*Math.sin(A*b+x*2));i.fillRect(A,l-v,1,v)}},
"hill");c(Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),c(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]);let d=this.tiles=mr(n,r),p=d.getContext("2d"),u=o(f=>f===1||f===2||f===3||f===4||f===6||f===7||
f===8,"isSolidTop");for(let f of e.decos)f.type==="tree"&&this.drawTree(p,f.x,f.y);for(let f=0;f<e.rows;f++)for(let h=0;h<e.cols;h++){let g=e.at(h,f),b=h*24,x=e.oy+f*24;g===1?this.drawGround(p,b,x,!u(
e.at(h,f-1)),e.at(h-1,f)===0,e.at(h+1,f)===0):g===2?this.drawDirt(p,b,x,e.at(h-1,f)===0,e.at(h+1,f)===0,f<e.gTop&&e.at(h,f+1)===0):g===3?this.drawBrick(p,b,x):g===5?this.drawLedge(p,b,x,e.at(h-1,f)!==
5,e.at(h+1,f)!==5):g===8&&this.drawStone(p,b,x)}for(let f of e.pipes)this.drawPipe(p,f.x,f.y,f.h);for(let f of e.cannons)this.drawCannon(p,f.x,f.y,f.dir);e.flag&&this.drawPole(p,e.flag);for(let f of e.
decos)f.type==="bush"&&this.drawBush(p,f.x,f.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.spr,s=this.frame;e.imageSmoothingEnabled=!1,e.clearRect(0,0,this.W,this.H),e.drawImage(this.bg,0,0);for(let l of this.
stars){let c=l.tw?(s+l.ph)%l.per:999,d=c<48;e.fillStyle=d?c>16&&c<32?"#ffffff":n.cloud[0]:l.lvl?n.cloud[1]:n.sky[Math.min(n.sky.length-1,1)],e.fillRect(l.x,l.y,1,1),d&&l.glint&&c>20&&c<28&&(e.fillStyle=
n.cloud[1],e.fillRect(l.x-1,l.y,1,1),e.fillRect(l.x+1,l.y,1,1),e.fillRect(l.x,l.y-1,1,1),e.fillRect(l.x,l.y+1,1,1))}for(let l of this.clouds)e.drawImage(l.c||(l.c=this.cloudCanvas(l)),Math.round(l.x),
Math.round(l.y));for(let l of this.enemies)(l.state==="emerge"||l.state==="leave")&&this.drawEnemy(e,l);if(e.drawImage(this.tiles,0,0),t.flag){let l=t.flag.x+2,c=t.flag.y-t.flag.h+2;for(let d=0;d<24;d++){
let p=Math.round(Math.sin(s*.12-d*.5)*1.5*(d/18));this.px(e,d<1?n.hud[0]:n.block[0],l+d,c+p,1,18-Math.floor(d/2)),this.px(e,n.hud[0],l+d,c+p+18-Math.floor(d/2),1,1),this.px(e,n.hud[0],l+d,c+p-1,1,1)}e.
drawImage(this.spr.q,l+5,c+2)}for(let l of t.movers){this.drawLedgeLive(e,Math.round(l.x),l.y,l.w),e.fillStyle=n.ledge[2];for(let c=l.x0;c<l.x1+l.w;c+=6)e.fillRect(Math.round(c),l.y+12,2,1)}for(let l of t.
blocks){let c=l.y-(l.bump>0?Math.round(Math.sin((8-l.bump)/8*Math.PI)*4):0);if(l.active){this.px(e,n.block[3],l.x,c,24,24),this.px(e,n.block[0],l.x+1,c+1,22,22),this.px(e,n.block[2],l.x+1,c+1,22,1),this.
px(e,n.block[2],l.x+1,c+1,1,22),this.px(e,n.block[1],l.x+1,c+24-2,22,1),this.px(e,n.block[1],l.x+24-2,c+1,1,22);for(let[p,u]of[[3,3],[20,3],[3,20],[20,20]])this.px(e,n.block[3],l.x+p,c+u,1,1);let d=(s>>
4)%6===0;e.drawImage(d?r.qHi:r.q,l.x+7,c+5)}else{this.px(e,n.used[1],l.x,c,24,24),this.px(e,n.used[0],l.x+1,c+1,22,22);for(let[d,p]of[[4,4],[19,4],[4,19],[19,19]])this.px(e,n.used[1],l.x+d,c+p,2,2)}}for(let l of t.
pits){let c=l.c0*24,d=(l.c1-l.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],c,p,d,this.H-p);for(let u=0;u<d;u++)(u+(s>>3))%6<2&&this.px(e,n.water[1],c+u,p,1,1);for(let u=0;u<d;u+=1)(u*3+(s>>4))%11===0&&
this.px(e,n.water[1],c+u,p+4,2,1)}for(let l of t.decos)if(l.type==="flower"){let c=s+l.ph>>5&1;this.px(e,n.deco[1],l.x+4,l.y-6,1,6),this.px(e,n.deco[1],l.x+5,l.y-3,2,1),this.px(e,n.deco[2],l.x+2+c,l.y-
10,5,4),this.px(e,n.deco[2],l.x+3+c,l.y-11,3,6),this.px(e,n.deco[3],l.x+4+c,l.y-9,1,2)}for(let l of this.items){let c=s>>3&1;e.drawImage(r.wing[0],Math.round(l.x),Math.round(l.y)-c)}for(let l of this.
coins){if(!l.on||l.loose&&l.life<120&&s&4)continue;let c=[0,0,1,2,3][(s+(l.x*7+l.y*3)>>3)%5];e.drawImage(r.coin[c],Math.round(l.x),Math.round(l.y))}for(let l of this.enemies)l.state==="emerge"||l.state===
"leave"||this.drawEnemy(e,l);for(let l of this.bats){if(l.dead)continue;let c=l.baseY+Math.sin(l.t*.045)*20;e.drawImage(r.bat[(l.t>>3)%4][l.vx>0?0:1],Math.round(l.x),Math.round(c))}for(let l of this.bullets)
e.drawImage(r.bullet[l.vx<0?0:1],Math.round(l.x),Math.round(l.y));let i=this.girl;if(this.arriving){let l=i.x+10/2;for(let c=0;c<5;c++){let d=Math.PI*(.12+.76*c/4);e.drawImage(r.coin[((s>>3)+c)%r.coin.
length],Math.round(l+42*Math.cos(d)-6),Math.round(i.y-10-22*Math.sin(d)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(l-18),Math.round(i.y+28+2),36,2)}if(!(i.inv>0&&s&4&&i.power<=0)){let c=i.stun>0||i.
power>0&&(s>>2)%2?r.girl.inv:r.girl,d;this.arriving?d=c.cheer[s>>4&1]:i.stun>0?d=c.hurt:i.ground?i.cheerT>0?d=c.cheer[i.cheerT>>3&1]:i.landT>0?d=c.land:i.skidT>0&&i.vx!==0?d=c.skid:i.vx!==0?d=c.run[Math.
floor((i.dist||0)/3)%8]:d=i.blinkT<8?c.blink:c.idle[(s>>4)%4]:d=i.vy<-1.6?c.jumpUp:i.vy<.9?c.jumpTop:c.fall[s>>3&1];let p=i.spin>0&&!i.ground&&(i.spin>>2)%2?-i.face:i.face;i.spin>0&&!i.stun&&!i.ground&&
(d=c.jumpTop);let u=d[p>0?0:1];e.drawImage(u,Math.round(i.x+10/2-u.width/2),Math.round(i.y+28-u.height+1))}for(let l of this.parts)if(!(l.t<0)){if(l.type==="spark")e.drawImage(r.spark[Math.min(2,Math.
floor(l.t/6))],Math.round(l.x),Math.round(l.y));else if(l.type==="text")e.drawImage(Uv(l.s,n.hud[1]),Math.round(l.x),Math.round(l.y));else if(l.type==="dust"){e.fillStyle=n.cloud[0];let c=l.t<7?2:1;e.
fillRect(Math.round(l.x),Math.round(l.y)-c,c,c)}else if(l.type==="coinpop")e.drawImage(r.coin[(l.t>>2)%4],Math.round(l.x),Math.round(l.y));else if(l.type==="splash"){e.fillStyle=n.water[1];for(let c of[
-6,-2,2,6])e.fillRect(Math.round(l.x+c*l.t*.15),Math.round(l.y-10*Math.sin(l.t/l.life*Math.PI)*(1-Math.abs(c)/10)),1,2)}}this.arriving||Wv(this,e)},px(e,t,n,r,s=1,i=1){e.fillStyle=t,e.fillRect(n,r,s,i)},
drawGround(e,t,n,r,s,i){let l=this.p;if(this.drawDirt(e,t,n,s,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],t+
c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let d=1;d<24;d+=3)this.px(e,l.dirt[2],t+d,n+24,1,1+d%2)}let c=[[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],
[20,21],[12,22]];for(let[d,p]of c)this.px(e,l.dirt[1],t+d,n+p,2,1),this.px(e,l.dirt[2],t+d,n+p+1,1,1);r&&this.px(e,l.dirt[2],t,n,1,24),s&&this.px(e,l.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.
p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,
1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+
18,n+12,5,1)},drawLedge(e,t,n,r,s){let i=this.p;this.px(e,i.ledge[0],t,n,24,1),this.px(e,i.ledge[1],t,n+1,24,6),this.px(e,i.ledge[2],t,n+7,24,1),this.px(e,i.ledge[0],t,n+2,24,1);for(let l=3;l<24;l+=8)
this.px(e,i.ledge[2],t+l,n+4,2,2),this.px(e,i.ledge[0],t+l,n+4,1,1);r&&(this.px(e,i.ledge[2],t,n,1,8),this.px(e,i.ledge[2],t+3,n+8,3,4),this.px(e,i.ledge[2],t+4,n+12,1,2)),s&&(this.px(e,i.ledge[2],t+24-
1,n,1,8),this.px(e,i.ledge[2],t+24-6,n+8,3,4),this.px(e,i.ledge[2],t+24-5,n+12,1,2))},drawPipe(e,t,n,r=2){let s=this.p,i=48,l=12,c=r*24-l;this.px(e,s.pipe[3],t,n,i,l),this.px(e,s.pipe[0],t+1,n+1,i-2,l-
2),this.px(e,s.pipe[2],t+5,n+1,4,l-2),this.px(e,s.pipe[1],t+i-9,n+1,7,l-2),this.px(e,s.pipe[3],t+3,n+l,i-6,c),this.px(e,s.pipe[0],t+4,n+l,i-8,c),this.px(e,s.pipe[2],t+8,n+l,4,c),this.px(e,s.pipe[1],t+
i-13,n+l,7,c)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],
t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){
let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-
t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLL\
DD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((i,l)=>{for(let c=0;c<24;c++){let d=i[c];d!=="."&&this.px(e,d==="L"?r.deco[0]:
r.deco[1],t+c,n-7+l,1,1)}})},drawTree(e,t,n){let r=this.p;this.px(e,r.dirt[2],t+6,n-22,4,22);for(let s=-40;s<-16;s++)for(let i=-6;i<22;i++){let l=i-8,c=s+28;l*l/160+c*c/120<=1&&this.px(e,c>4||l>6?r.deco[1]:
r.deco[0],t+i,n+s)}},drawEnemy(e,t){let n=this.spr,r=t.kind||"bug",s=(r==="blob"?t.dir||1:t.vx)>0?0:1,i=Math.round(t.x-1),l=Math.round(t.y+t.h),c;if(r==="bug"?c=t.state==="squish"?n.bugFlat[s]:n.bug[t.
state==="flip"?0:(t.t>>3)%4][s]:r==="spiny"?c=n.spiny[t.state==="flip"?0:t.t>>3&1][s]:c=t.state==="squish"?n.blobFlat[s]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][s],t.state==="fl\
ip"){e.save(),e.translate(i,l),e.scale(1,-1),e.drawImage(c,0,0),e.restore();return}e.drawImage(c,i,l-c.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let s=this.p;this.px(e,s.ledge[0],
t,n,r,1),this.px(e,s.ledge[1],t,n+1,r,6),this.px(e,s.ledge[0],t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(
e,s.ledge[2],t+i,n+4,2,2)}};var oa=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Ec(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=xv(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(p=>({x:p.x,y:p.y,w:12,h:16,on:!0,t:0,loose:!1,arc:p.arc||null}));for(let p of s.arcs)p.live=this.coins.filter(u=>u.
arc===p);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let p=0;p<i;p++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let p=0;p<l;p++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(p=>Math.abs(p.y-s.groundY)<1).sort((p,u)=>u.x1-u.x0-(p.x1-p.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Oo(s,c.id).dist;for(let p of this.coins){if(p.arc){p.counts=d.has(p.arc.from);continue}let u=this.surfaceUnder(p);p.counts=!!u&&d.has(u.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,i=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(i-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let n of t.movers){let r=n.x+n.vx;(r<n.x0||r>n.x1)&&(n.vx=-n.vx),n.dx=n.vx,n.x+=n.vx}for(let n of this.
clouds)n.x+=n.vx,n.x>this.W+4&&(n.x=-n.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let n of t.blocks)n.bump>0&&n.bump--;for(let n of this.coins){if(!n.on){n.pending&&--n.t<=0&&(n.
on=!0,n.pending=!1,this.sparkle(n.x+2,n.y+4));continue}n.loose&&(n.rest||(It(t,n,!1).ground&&(n.rest=!0,n.vx=0),n.vx*=.96),(--n.life<=0||n.y>this.H)&&(n.on=!1))}this.coins=this.coins.filter(n=>n.on||!n.
loose),this.parts=this.parts.filter(n=>(n.t++,n.x+=n.vx||0,n.y+=n.vy||0,n.g&&(n.vy+=n.g),n.t<n.life))}};Object.assign(oa.prototype,yv,vv,qv);var $v={id:"platformer",css:[sv],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=cv({host:e,canvasEl:r,
makeWorld:o(i=>new oa(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var Tc=[$v];var Hv=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Yv=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Qv=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${te};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vi\
sible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-pad.cs-opt-open>:not(.cs-bg):not(.cs-opt\
){
visibility:hidden}.cs-opt{inset:0;pointer-events:none;position:absolute}.cs-opt-box{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:color-mix(in srgb\
,var(--ui-bg-editor)
72%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:34px auto 0;max-width:820px;outline:none;padding:30px 40px;pointer-\
events:auto;
position:sticky;top:92px;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${Ue};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var\
(--ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${Ue};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${Ue};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:h\
idden;
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${te};letter-spacing:\
.12em;
margin-top:4px;white-space:normal}.cs-opt-row>span{align-items:center;color:var(--ui-text-primary);display:inline-flex;gap:14px;padding-left:14px}.cs-opt-row button{appearance:none;background:none;bor\
der:0;
color:var(--ui-text-quaternary, var(--ui-text-tertiary));cursor:pointer;font:inherit;padding:0}.cs-opt-row>span.cs-opt-dim,.cs-opt-row>span.cs-opt-picked{display:block;overflow:hidden;text-overflow:el\
lipsis}
.cs-opt-row>span.cs-opt-dim{color:var(--ui-text-tertiary)}.cs-opt-row>span.cs-opt-picked,.cs-opt-row>span.cs-opt-good{color:var(--ui-green)}.cs-opt-row>span.cs-opt-warn{color:var(--ui-yellow)}.cs-opt-\
row.on{
background:color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-row.on>i,.cs-opt-row.on button{color:var(--ui-accent)}.cs-opt-row.on>b{color:var(--ui-text-primary)}.cs-opt-row>span.cs-opt-dange\
r,
.cs-opt-row>span.cs-opt-danger button,.cs-opt-row:has(>span.cs-opt-danger)>b,.cs-opt-row.on:has(>span.cs-opt-danger)>i{color:var(--ui-red)}.cs-opt-row.on:has(>span.cs-opt-danger){background:color-mix(\
in
srgb,var(--ui-red) 14%,transparent)}.cs-opt-main{display:contents}.cs-opt-dlg{align-items:center;background:color-mix(in srgb,var(--ui-bg-editor) 55%,transparent);display:flex;inset:0;justify-content:\
center;
position:absolute;z-index:1}.cs-opt-dlg-box{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 3px var(--ui-red),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);display:grid;gap:22\
px;
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${Ue};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${te};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-tex\
t-primary);
font:700 22px/1 ${Ue};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${te};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border\
:0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${Ue};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${te};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(-\
-ui-stroke-secondary);
color:var(--ui-text-primary);font:inherit;margin-right:6px;padding:3px 6px}.cs-opt-aside{align-items:center;display:flex;justify-content:center}.cs-opt-device{aspect-ratio:850 / 1440;filter:drop-shado\
w(0
6px 0 color-mix(in srgb,black 35%,transparent));overflow:hidden;position:relative;width:176px}.cs-opt-shell{left:-44.7059%;max-width:none;position:absolute;top:-5.20833%;width:188.235%}.cs-opt-screen{\

aspect-ratio:10 / 9;image-rendering:pixelated;left:18.3529%;object-fit:contain;position:absolute;top:11.5278%;width:62.1177%}.cs-opt-device[data-skin^=transparent-] .cs-opt-screen{top:10.75%}.cs-opt-d\
evice[data-skin=supply-co]
.cs-opt-shell{height:135.02%;left:-66.3%;top:-16.37%;width:230.55%}.cs-opt-preview{aspect-ratio:1230 / 776;box-shadow:0 0 0 3px var(--ui-accent);justify-self:center;overflow:hidden;width:min(444px,100\
%)}
.cs-opt-preview.blank{background:var(--ui-bg-editor)}.cs-bg-frame{height:100%;overflow:hidden;width:100%}.cs-bg-preview{height:776px;isolation:isolate;overflow:hidden;position:relative;transform-origi\
n:0
0;width:1230px}@media(max-height:820px){.cs-opt-list{max-height:calc(41px * 8)}}@media(max-height:640px){.cs-opt-list{max-height:calc(41px * 6)}}@container (max-width: 600px){.cs-opt-gear{padding:0 7p\
x}
.cs-opt-gear-label{display:none}.cs-opt-box{padding:24px 16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20\
px;
font-size:15px}.cs-opt-row>span{gap:8px}}`;var Vv=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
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
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${te};gap:7px;letter-spacing:.12em;\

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
display:inline-flex;font:400 11px/1 ${te};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgr\
ound:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${te};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${te};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:\
var(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var Jv=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
color:var(--ui-text-secondary);display:flex;font:700 11px ${te};gap:8px;letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--u\
i-text-primary);
padding:3px 7px}.cs-upd-x{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-u\
pd-notes,
.cs-upd-body{border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-card .cs-upd-no\
tes{
padding:12px 18px 14px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin:0}.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top\
:1px
dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10px}.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${te};letter-spacing:.08em}.cs-upd-\
relh
span{color:var(--ui-text-tertiary);font:11px ${te}}.cs-upd-grp{display:flex;flex-direction:column;gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${te};letter-spacing:.14em;\

padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-\
mix(in
srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:column;gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size\
:13.5px;
line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center;border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px\

24px}.cs-upd-card .cs-upd-foot{padding:12px 18px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-items:center;color:var(--ui-green);display:flex;font:700\

11px ${te};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{background:var(--ui-accent);display:block;heigh\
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
${te};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Ic="",Uu=new WeakMap,Xv="hermretro-page-style";function TC(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[fc,Vv,Jv,Qv,Yv,...Tc.flatMap(n=>n.css??[]),...e.flatMap(
t),Hv].join("")}o(TC,"composeStyles");function Zv(e){Ic=TC(e)}o(Zv,"installPageStyles");function Dc(){return ue(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Uu.get(e);if(!t){let n=e.
getElementById(Xv);n||(n=e.createElement("style"),n.id=Xv,e.head.appendChild(n)),t={count:0,node:n},Uu.set(e,t)}return t.node.textContent!==Ic&&(t.node.textContent=Ic),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),Uu.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Ic}):null}o(Dc,"PageStyle");var ew=me(!0),fr=me(0),sa=me({}),Oc=me({}),Us=new Map,Gc=new Set,Wu=o(e=>`side:${e}`,"sideSurface"),tw=o(e=>`${q}.emulator.${e}`,"sideKey");var Lc=o((e,t)=>Oc.set({...Oc.get(),[e]:t}),"wait");function Fc(e,t){if(!t||typeof D.openWorkspace!="function")return!1;let n=tw(t.id),r=Wu(t.id),s=document.documentElement.dataset.shell==="portal";s?
Lc(t.id,!0):Et(r);try{let i=D.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>a(F,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>a(DC,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Us.delete(t.id),Lc(t.id,!1),Qt(r)},"onClose")});return Us.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Lc(t.id,!1),Qt(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}o(Fc,"openSideEmulator");function IC(e){let[t,n]=B(typeof ResizeObserver!=
"function");return T(()=>Kt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(IC,"useOnScreen");function DC({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===yt,i=Wu(r),l=le(Bt),c=le(fr),[d]=B(()=>typeof D.
paneVisibility=="function"?D.paneVisibility(n):ew),p=L(null),u=IC(p),f=le(d)!==!1&&u,h=!!le(Oc)[r],g=l===i,b=g&&f&&!s;T(()=>{f&&(h||l===null)&&(Lc(r,!1),Et(i))},[l,f,h]),T(()=>()=>Qt(i),[]);let x=Ee({
queryKey:[q,"gameBuildStatus","side",r],queryFn:o(()=>kc(gt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=L({checking:b,tick:c}),A=x.data?.code==="NO_GAME";T(()=>$o("game\
s.removed",W=>W?.id===r&&void x.refetch?.()),[r]),T(()=>{A&&!x.isError&&!x.isFetching&&Us.get(r)?.()},[A,x.isError,x.isFetching]),T(()=>{let W=y.current;y.current={checking:b,tick:c},b&&(!W.checking||
c!==W.tick)&&x.refetch?.({cancelRefetch:W.checking})},[b,c]);let v=s?ao:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[K,k]=B(0),[w,C]=B(null),[R,M]=B(!1),E=le(sa)[r]??null,S=L(E?.seq??
0),[O,_]=B(null);T(()=>{let W=E?.seq??0;W!==S.current&&(S.current=W,C(null),k(ae=>ae+1))},[E?.seq]);let P=E?.note&&O!==E.seq?E.note:null,{player:N,opened:G}=Rs({scope:"side",id:r,reload:K,game:x.data?.
game,queryFn:o(async()=>(await Ft(en,{id:r},3e4)).data,"queryFn"),enabled:g}),I=L(null),j=L(null),$=x.isError?null:Bs(x.data?.game,N.data),V=!!(g&&$&&w!==$),Y=g&&N.data?.url?`${G}:${N.data.url}`:null,
X=Sn({ctx:e,frameKey:Y,frameRef:I,onAnnotate:o(W=>zl(e,v,W),"onAnnotate"),scopeRef:p,visible:g&&f}),H=!!x.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulato\
r",ref:p,children:[a(Dc,{},"style"),...g?[a(Ac,{capturesOpen:R,ctx:e,focused:X.focused,game:v,hardwareOn:H,onAsk:o(()=>Ul(e,v,X.snap),"onAsk"),onFull:o(()=>{j.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:o(()=>M(W=>!W),"onToggleCaptures"),player:N},"bar"),P?m("div",{className:"cs-side-note",role:"note",children:[a(F,{name:"comment",size:14}),a("span",{className:"cs-side-note\
-text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>_(E.seq),"onClick"),title:"Dismiss",type:"button",children:a(F,{name:"close",size:12})})]},"note"):
null,a(Mn,{game:v,onRefresh:o(()=>k(W=>W+1),"onRefresh"),player:N,refreshing:N.isFetching},"notice"),a(Pn,{ctx:e,frameKey:Y,frameRef:I,game:v,player:N,ready:X.frame.ready,stageRef:j,visible:!0,over:a(
Sc,{game:v,onLater:o(()=>C($),"onLater"),onReload:o(()=>k(W=>W+1),"onReload"),rebuilt:V},"over")},"player")]:[a(jr,{onBring:o(()=>Et(i),"onBring"),where:"Playing in hermretro"},"away")]]})}o(DC,"SideE\
mulator");function nw({ctx:e,game:t,canMovePlayer:n}){let r=typeof D.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(z,{onClick:o(()=>{n()&&Fc(e,t)&&document.documentElement.dataset.shell==="portal"&&Xo("page",()=>D.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(F,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(nw,"SideEmulatorRow");function OC(e){let t=e?.name==="tool_call"?sn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==bi||e.error)return null;let n=Kn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(OC,"presentedGame");function rw(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let p=`${t}:${s??""}`;if(s!=null&&
Gc.has(p))return!1;Gc.add(p);let u=sa.get();if(Number.isFinite(s)&&u[t]?.t!=null&&s<u[t].t)return!1;let h={seq:(u[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return sa.set(
{...u,[t]:h}),zn("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),fr.set(fr.get()+1),i||ip()===t?!1:Fc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(rw,"presentGame");
var GC=yn();function ow(e){let t=GC(e,()=>{Gc.clear();for(let l of[...Us.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof D.onEvent=="function"?D.onEvent:null;if(!n)return;let r=performance.
now(),s=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let p=(c.name==="tool_call"?sn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Ch.has(p))fr.set(fr.get()+1);else if(p===bi){let u=OC(c);u&&rw(e,u,{fromBuild:u.buildConversation===!0||vi(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=o(async()=>{if(!t.active())return;fr.set(fr.get()+1);let p,u=s;try{p=(await Ft(Ka,{since:u??0})).data}catch{return}if(!t.active()||!p?.ok)return;Number.isFinite(p.now)&&
(s=Math.max(s??0,p.now-1));let f=u??(Number.isFinite(p.now)?p.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(p.presentations)?p.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>f&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||vi(b.sessionId)||vi(b.conversationId);rw(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}o(ow,"watchBuilds");function sw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=We(zr);return[a(Ac,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Mn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(sw,"Emulator");function iw({shell:e}){let{player:t}=e;return a(Sc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(iw,"EmulatorOverPlayer");var aw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${te};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:va\
r(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${te};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));posit\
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
margin:0 auto;max-width:560px;padding:24px}`;function LC({shell:e,canMovePlayer:t}){return a(nw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(LC,"BelowPlayer");function FC({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(FC,"EmulatorBadge");var lw={id:"emulator",label:"Emulator",Page:sw,Badge:FC,pad:"flush",BelowPlayer:LC,OverPlayer:iw,css:[aw],register:ow,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var aa={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},ro=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Lo(e){if(!ro(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Lo,"d\
uration");var la=o(e=>ro(e)?`$${e.toFixed(2)}`:"—","usd"),wt=o(e=>ro(e)?e.toLocaleString("en-US"):"—","count");function jc(e){return ro(e)?e<1e4?wt(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(jc,"compact");function Dt(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Dt,"batchTitle");var $u={gbdk:"GBDK",gbstudio:"GB Studio"},Gn=o(e=>ro(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),jt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Lo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:la},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:wt},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:wt},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:wt}],ia=o((e,t)=>ro(e.of(t))?e.of(t):null,"reported"),qu=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),zc=o(e=>qu(e)===0,"isRanked");
function Hu(e,t){let n=t.filter(r=>zc(r)&&ia(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(Hu,"best");function cw(e,t,n){let r=Math.max(0,...n.map(i=>ia(e,i)??0)),s=ia(e,t);
return s===null||r===0?0:s/r}o(cw,"share");function dw(e,t,n){let r=o(s=>ia(t,s),"value");return[...e].sort((s,i)=>qu(s)-qu(i)||(r(s)===null)-(r(i)===null)||(n?r(i)-r(s):r(s)-r(i)))}o(dw,"boardOrder");
var pw=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:ro(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function uw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>ia(r,s)!==null)?t.reduce((s,i)=>s+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(jt[0]),usd:n(jt[1])}}o(uw,"totals");var jC=[{label:"\
Fastest",metric:jt[0]},{label:"Cheapest to finish",metric:jt[1]},{label:"Fewest mistakes",metric:jt[3]}],mw=o(e=>jC.map(({label:t,metric:n})=>({label:t,run:Hu(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function fw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(ro(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(fw,"toolRows");function Yu(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?aa.stopped:
`${t} of ${e.runs.length} finished`}}o(Yu,"batchState");function Uc({batch:e}){let{state:t,told:n}=Yu(e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}o(Uc,"BatchState");function Qu({target:e,store:t,batch:n,folder:r,enabled:s}){let i=Ee({enabled:s,queryKey:[q,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Om,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}o(Qu,"useCover");function Wc(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>at(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),i=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}o(Wc,"run\
Labels");function Ws({target:e,store:t,batch:n,run:r,label:s,onClick:i}){let l=!!r.game?.made,c=Qu({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(ln,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:i,title:l?r.game.title??s:d?aa[r.state]:"No game"})}o(Ws,"RunCart");function qs({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(Vt,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(qs,"RunName");var qc=o(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:aa[e.state]??e.state}),"RunState");function $c({target:e,store:t,batch:n,run:r,onScreen:s}){let i=!["waiting","running","not_run"].includes(r.state),l=Qu({target:e,store:t,batch:n,folder:r.folder,enabled:s&&i}),{name:c}=at(r.model);return a(
ln,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o($c,"StripCart");function hw({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:i}){let[l,c]=fs(),d=Dt(n),p=Gn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?a("input",{"aria-lab\
el":`Choose ${d}, ${p}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:p})]}),
a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(u=>a($c,{batch:n.id,onScreen:c,run:u,store:t,target:e},u.folder))}),a(Uc,{batch:n})]})}o(hw,"BatchRow");function zt({call:e,store:t,reread:n}){let[r,s]=B(!1),[i,l]=B(null);return{busy:r,problem:i,forget:o(()=>l(null),"forget"),ask:o(async(d,p)=>{s(!0),l(null);try{let u=await e(d,{store:t,...p});if(u?.ok)
return u;l(u?.error||"That did not work."),(u?.code==="STORE_CHANGED"||u?.code==="FLAG_OFF")&&n()}catch(u){l(String(u?.message??u))}finally{s(!1)}return null},"ask")}}o(zt,"useStoreChange");function Hc({target:e,store:t,reread:n,onDeleted:r}){let s=zt({call:e.call,store:t,reread:n}),[i,l]=B(null),c=o(async()=>{let{ids:p}=i;l(null);let u=await s.ask(Im,{batches:p});u&&r(u.deleted)},"remov\
e"),d=a(kt,{open:!!i,onOpenChange:o(p=>{p||l(null)},"onOpenChange"),children:i?m(At,{children:[a(ut,{children:a(mt,{children:`Delete ${i.title}?`})}),a(Ot,{children:[a(z,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),a(z,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((p,u)=>l({ids:p,title:u}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(Hc,"useDeleteBatches");var zC=8;function gw({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:i,onCompare:l,onDeleted:c}){let[d,p]=B(null),u=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),f=o(x=>p(u.includes(
x)?u.filter(y=>y!==x):[...u,x]),"tick"),h=Hc({target:e,store:t,reread:n,onDeleted:o(x=>{p(y=>y?.filter(A=>!x.includes(A))??null),c(x)},"onDeleted")}),g=o(()=>{let x=u.length===1?r.find(y=>y.id===u[0]):
null;h.ask(u,x?Dt(x):`${u.length} batches`)},"askDelete"),b=d?[a(z,{disabled:h.busy||!u.length,onClick:g,size:"sm",variant:"outline",children:u.length?`Delete ${u.length}`:"Delete"},"delete"),a(z,{disabled:u.
length<2||u.length>zC,onClick:o(()=>l(u),"onClick"),size:"sm",variant:"outline",children:u.length>1?`Compare ${u.length}`:"Compare"},"compare"),a(z,{onClick:o(()=>p(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[a(z,{onClick:o(()=>p([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[a(z,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.
problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(x=>a(hw,{batch:x,onOpen:o(()=>i(x.id),"onOpen"),onTick:d?()=>f(x.id):null,store:t,target:e,ticked:u.includes(x.id)},x.id))}),h.dialog]})}o(
gw,"AllBatches");var UC=5,bw=212,WC=40,qC=6,$C=o(e=>Math.max(0,Math.min(qC,Math.floor((e+WC)/bw)-1)),"stacksThatFit");function HC({target:e,store:t,batch:n,onOpen:r}){let[s,i]=fs(),l=Dt(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,UC).map(c=>a($c,{batch:n.id,onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Gn(n)}, ${Yu(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Uc,{batch:n})]})]})}o(HC,"BatchStack");function xw({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let i=L(null),[l,c]=B(5*bw);return T(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let p=o(()=>c(d.clientWidth),"measure");return p(),Kt(p,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,$C(l)).map(d=>a(HC,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),a("b",{children:"All ba\
tches"})]},"all")]})}o(xw,"BatchShelf");var Vu="benchmark",YC=2e4,QC=3e3,yw=o(e=>Et(Vu,e),"takePlayer"),ca=o(({onClick:e})=>m(z,{onClick:e,size:"sm",variant:"default",children:[a(F,{name:"play",size:14}),"Play"]}),"PlayButton");function vw({
ctx:e,target:t,store:n,batch:r,run:s,back:i,onBack:l}){let c=le(Bt)===Vu,[d,p]=B(0),[u,f]=B(null),h=L(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??i,source:!1};T(()=>()=>Qt(Vu),[]);
let b=L(c);T(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=B({attempt:-1}),A=x.attempt===d?x:{isFetching:!0};T(()=>{let M=c;return M&&t.call(zm,{store:n,batch:r.id,run:s.folder}).then(E=>({data:E?.
ok?E:{error:E?.error||"This game could not be played."}}),E=>({isError:!0,error:E})).then(E=>M&&y({attempt:d,...E})),()=>{M=!1}},[d,c]);let v=c&&A.data?.url?`${d}:${A.data.url}`:null,k=Sn({ctx:e,frameKey:v,
frameRef:h,visible:c}).frame.ready,w=o(()=>p(M=>M+1),"again"),C=L({heard:!1,wait:null});T(()=>{let M=C.current={heard:!1,wait:null},E=o(S=>{h.current&&S.source===h.current.contentWindow&&S.data?.cs===
Rt.LISTENING&&(M.heard=!0)},"listen");return window.addEventListener("message",E),()=>{window.removeEventListener("message",E),clearTimeout(M.wait)}},[v]);let R=o(()=>{let M=C.current,E=o(()=>{M.heard||
f(v),M.heard=!1},"judge");clearTimeout(M.wait),M.heard?E():M.wait=setTimeout(E,QC)},"onLoad");return T(()=>{if(!v||k)return;let M=setTimeout(()=>f(v),YC);return()=>clearTimeout(M)},[v,k]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(z,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Mn,{game:g,onRefresh:w,
player:A,refreshing:A.isFetching}),v&&u===v?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(ca,{onClick:w})]})}):a(Pn,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:R,player:A,ready:k,visible:!0})]})}o(vw,"PlayView");var VC=[1,2,3,4,5];function Yc({target:e,store:t,batch:n,run:r,label:s,refresh:i,reread:l}){let c=zt({call:e.call,store:t,reread:l}),d=o(async p=>{await c.ask(qm,{batch:n,run:r.folder,stars:p===r.rating?
null:p}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:VC.map(p=>a("button",{"aria-checked":r.rating===p,"aria-l\
abel":p===1?"1 star":`${p} stars`,className:p<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(p)},"onClick"),role:"radio",type:"button",children:"★"},p))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(Yc,"Stars");var ww=o(e=>e.stopPropagation(),"keep"),JC={key:"time",down:!1};function XC({metric:e,run:t,runs:n,top:r,off:s}){let i=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(cw(e,t,n)*100)}%`}})})]})}o(XC,"Measure");function ZC({sort:e,running:t,onSort:n}){
let r=o((s,i)=>a("span",{role:"columnheader",...i,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...jt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?a(F,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(ZC,"Head");function eN({target:e,
store:t,batch:n,run:r,label:s,running:i,refresh:l,reread:c,onPlay:d}){let p=r.result?.error;return p&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:p}):[a("span",
{onClick:ww,role:"cell",children:!i&&r.result?a(Yc,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:ww,role:"cell",children:r.game?.playable?a(ca,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(eN,"After");function kw({target:e,store:t,batch:n,runs:r,labels:s,catalog:i,marks:l,running:c,sort:d=JC,onSort:p,onRun:u,onPlay:f,refresh:h,reread:g}){let b=jt.
find(v=>v.key===d.key),x=c?r:dw(r,b,d.down),y=new Map(jt.map(v=>[v.key,c?null:Hu(v,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(ZC,{onSort:o(v=>p({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((v,K)=>m("div",{className:"cs-bm-row","data-state":v.state,onClick:o(()=>u(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&zc(v)?K+1:""}),a("span",{role:"cell",children:a(Ws,{batch:n.id,label:s.get(v.folder),run:v,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(qs,{catalog:i,label:s.
get(v.folder),marks:l,run:v}),a(qc,{run:v})]}),...jt.map(k=>a(XC,{metric:k,off:!c&&!zc(v),run:v,runs:r,top:y.get(k.key)===v},k.key)),a(eN,{batch:n,label:s.get(v.folder),onPlay:f,refresh:h,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}o(kw,"Board");var Aw="Other",Sw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],tN=o(e=>Sw.find(([,t])=>t.test(e))?.[0]??Aw,"kindOf"),nN=o(e=>e.reduce((t,n)=>t+n,0),"total");function Ew(e){let t=fw(e);return[...Sw.map(([n])=>n),Aw].map(n=>({name:n,tools:t.
filter(r=>tN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>nN(n.tools.map(i=>i.counts[s])))}))}o(Ew,"toolKinds");var rN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function oN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[a(F,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:rN(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}o(oN,"kindRows");function Kw({runs:e,labels:t,open:n=[],onOpen:r}){let s=Ew(
e),i=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:s.flatMap(c=>oN({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Kw,"ToolTable");function sN({target:e,store:t,batch:n,labels:r,onRun:s}){let i=mw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(Ws,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}o(sN,"Verdicts");
function iN({batch:e,runs:t}){let n=uw(t),r=e.effort?Pr.find(([i])=>i===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Lo(n.seconds)],["Cost",
la(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:s.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}o(iN,"Asked");function Cw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:i,marks:l,arranged:c,back:d,onArrange:p,onBack:u,onDeleted:f,onPlay:h,onRun:g,refresh:b,reread:x,again:y}){let A=zt(
{call:t.call,store:n,reread:x}),v=Hc({target:t,store:n,reread:x,onDeleted:f}),K=A.busy||v.busy,k=A.problem||v.problem,w=r.state==="running",C=an(w),{runs:R}=r,M=R.filter(P=>!["waiting","running"].includes(
P.state)).length,E=w?R.map(P=>pw(P,C)):R,S=o(async()=>{await A.ask(Hm,{batch:r.id}),b()},"stop"),O=o(async()=>{let P=await A.ask(Gm,{batch:r.id});P&&await Rn(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),_=o(async()=>{let P=await A.ask(Ea,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:R.
map(({provider:N,model:G})=>({provider:N,model:G})),effort:r.effort,turns:r.turns});P?y.started(P.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(z,{onClick:u,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:Dt(
r)}),a("span",{className:"cs-bm-note",children:Gn(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(M+1,R.length)}\
 of ${R.length}`:r.state}),w?a(z,{disabled:K,onClick:S,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(z,{disabled:K,onClick:O,size:"sm",variant:"outline",children:"Export"}),w?null:a(z,{disabled:K,
onClick:o(()=>v.ask([r.id],Dt(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(z,{disabled:K||y.off,onClick:_,size:"sm",variant:"default",children:"Run again"})]})]}),a(iN,{batch:r,
runs:E})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(sN,{batch:r,labels:s,onRun:g,store:n,target:t}),a(kw,{batch:r,catalog:i,labels:s,marks:l,onPlay:h,onRun:g,onSort:o(P=>p(
{sort:P}),"onSort"),refresh:b,reread:x,running:w,runs:E,sort:c.sort,store:n,target:t}),w?null:a(Kw,{labels:s,onOpen:o(P=>p({open:P}),"onOpen"),open:c.open,runs:R}),v.dialog]})}o(Cw,"BatchView");var aN="custom";function Qc(e){let t=Ee({...La(Fe(),[q,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return pe(
()=>{let r=Array.isArray(n),s=r?n.filter(i=>i?.authenticated&&i.slug!==aN&&Array.isArray(i.models)):[];return{providers:s.filter(i=>i.models.length),known:r,failed:t.isError,available:o(i=>{let l=s.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(Qc,"useCatalog");var Bw=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Rw=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function lN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(jt.map(c=>[c.key,
Bw(l.map(c.of).filter(Rw))])),rating:Bw(i.map(c=>c.rating).filter(Rw))}})}o(lN,"modelRows");var cN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Mw({target:e,store:t,ids:n,catalog:r,marks:s,onBack:i}){let l=Ee({queryKey:[q,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Dm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=pe(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=pe(()=>lN(c??[]),[c]),p=pe(()=>Wc([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
u=l.data?.error||l.error?.message,f=a("div",{className:"cs-bm-top",children:a(z,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
f,a("ul",{className:"cs-bm-compared",children:c.map(h=>m("li",{children:[a("b",{children:Dt(h)}),a("span",{className:"cs-bm-note",children:Gn(h)}),a("span",{className:"cs-bm-note",children:$u[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...jt.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(qs,{catalog:r,label:p.get(h.run.folder),marks:s,run:h.run},"name"),a("span",{className:"cs-bm-note",children:$u[h.kind]},"kind")]})}),a("td",{children:`${wt(h.finished)} of ${wt(
h.runs)}`}),...jt.map(g=>a("td",{className:cN(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[f,u?a("p",{className:"cs-bm-note",role:"alert",children:u},"note"):a(Ye,{quiet:!0,children:"Reading the batches…"},"wait")]}o(Mw,"CompareVie\
w");var Pw=o((e,t)=>e.map((n,r)=>a(Jt,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function _w({items:e,running:t}){let n=nr(e);return n.flatMap((r,s)=>{let i=Ii(r,null),l=t&&
s===n.length-1;return[...Pw(i.intro,`i${r.key}`),i.entries.length||l?a(Fi,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Pw(i.outro,`o${r.key}`)]})}o(_w,"SimpleChat");var dN=6,pN=600,uN=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Ju=o(e=>e<10?`${e.toFixed(1)} s`:Lo(e),"stepSeconds");function mN(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(mN,"sentCode");function fN(e){let t=Kn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(fN,"returnedCode");function hN(e){let t=e.split(uN);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:s,children:n},r)})}o(hN,"colored");function Tw({code:{text:e,json:t},bad:n,more:r,held:s}){let[i,l]=B(!1),c=e.split(`
`,dN).join(`
`).slice(0,pN),d=!i&&c.length<e.length,p=d?`${c}…`:e,u=o(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?hN(p):p},"code"),d||s?a("button",{className:"\
cs-bm-all",onClick:u,type:"button",children:"Show all"},"all"):null]}o(Tw,"Clamped");var Iw=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),Dw=xr(
({name:e,args:t,result:n,size:r,load:s,held:i,state:l,startedAt:c,took:d})=>{let[p,u]=B(null),f=p??{args:t,returned:n},h=mN(e,f.args),g=pe(()=>typeof f.returned=="string"&&f.returned?fN(f.returned):null,
[f.returned]),b=s&&!p?async()=>{let x=await s();return u(x),!!x}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(ms,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Ju(d)}`}):null,g?a("span",{children:`returned ${jc(r??n.length)} characters`}):null]}),a(Iw,
{label:"Sent",children:h?a(Tw,{code:h,held:i&&!p,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(Iw,{label:"Returned",children:a(Tw,{bad:l==="failed",code:g,more:b})}):null]})});var gN=[];function bN(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(Ko,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(Ao,{assets:gN,named:!0,tool:e}),a(Dw,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(bN,"stepView");function xN(e){return a(Ko,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Ju(e.took)}`}):null]})},`call${e.number}`)}o(xN,"callView");function yN(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>bN(s,n,r)):e.kind==="call"?xN(e):e.kind==="thought"||e.
kind==="assistant"?a(Ko,{at:e.at,since:n,children:a(Vl,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(yN,"itemView");function Ow({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((s,i)=>yN(s,i,n,r))})})}o(Ow,"TechnicalChat");var vN=2e3,wN=200,kN=32e3,AN=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function SN(e){let{message:t,notLoaded:n}=be(e);return n||e?.code===4007||AN.test(t.trim())}o(SN,"ref\
used");function EN(e,t,n){let[r,s]=B([]),[i,l]=B(!1),c=L(e.call),d=L({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,T(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let p=d.current,u=!1,f=null,h=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:wN,...p.cursor?{cursor:p.cursor}:{}});if(u)return;let y=x?.rows??[];p.rows=x?.reset?[...y]:[...p.rows,...y],p.cursor=x?.next_cursor??p.cursor,s(p.rows),h=0,b=!y.length||!x?.next_cursor}}catch(x){
if(u)return;if(SN(x)){l(!0);return}h+=1}!u&&(n||!b)&&(f=setTimeout(g,Math.min(vN*2**h,kN)))},"pull");return g(),()=>{u=!0,clearTimeout(f)}},[e.key,t,n]),{rows:r,gone:i}}o(EN,"useChatRows");var Gw=[["s\
imple","Simple"],["technical","Technical"]],KN=Gw.map(([e])=>e);function Lw({target:e,session:t,running:n,prompt:r,fallback:s,stored:i}){let{rows:l,gone:c}=EN(e,t,n),d=pe(()=>Jn(l,n,null,!0),[l,n]),p=d.
find(b=>b.kind==="user")?.at,[u,f]=B("simple"),h=L(null),g=L(!0);return ue(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,u]),c&&!l.length&&!i?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&u==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:Gw.map(([b,x],y)=>a("button",{...Mi(KN,u,y,f,!1),"aria-checked":b===u,onClick:o(
()=>f(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:h,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:u===
"simple"?a(_w,{items:d,running:n}):a(Ow,{items:i?.items??d,running:n,since:p,stored:i},i?"stored":"rows")})]})})]})}o(Lw,"LiveChat");async function CN(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(hd,{...t,from:r}),i=s?.ok?s.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}o(CN,"readStored");function Fw({target:e,store:t,batch:n,run:r}){
let s=L(e.call);s.current=e.call;let i=pe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Ee({enabled:!!(r.result&&r.watch),queryKey:[q,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>CN(
s.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=pe(()=>c?Jn(c.messages,!1,null,!0,!0):null,[c]),p=Me(async u=>{let f=await s.current(hd,{...i,call:u.call}).catch(()=>null),
h=f?.ok?f.call:null;return h&&{args:sn(u.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===u.gatewayId)?.args??u.sent,returned:h.returned??u.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:p}}o(Fw,"useStoredChat");function NN(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(NN,"clockAt");var BN=o(e=>_t({name:e})[1],"words");function jw({target:e,store:t,batch:n,run:r}){let s=Ee({enabled:!!r.result,queryKey:[q,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(Vm,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(jw,"useTimeline");function zw({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:NN(t.at)}),a("span",{children:BN(t.tool)}),t.calls>1?a("small",{children:`×${wt(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${wt(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${wt(e.more)} more`}):null]}):null}o(zw,"Timeline");var RN=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],Uw=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),wt(n)]),"byUse"),Fo=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Xu({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}o(Xu,"List");function MN({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(Fo,{label:"Time",value:Lo(t)}),a(Fo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:la(e.cost?.usd)}),a(Fo,{label:"Model calls",value:wt(e.calls)}),a(Fo,{label:"Tool calls",value:wt(e.tool_calls)}),a(Fo,{bad:e.tool_errors>0,label:"Mistakes",value:wt(e.tool_errors)}),a(Fo,
{label:"Builds",value:wt(e.builds)}),e.kind?a(Fo,{label:"Made with",value:bp[e.kind]}):null]})}o(MN,"Facts");function Ww({target:e,store:t,batch:n,run:r,label:s,catalog:i,marks:l,onBack:c,onPlay:d,refresh:p,
reread:u}){let f=Fe(),h=zt({call:e.call,store:t,reread:u}),g=jw({target:e,store:t,batch:n.id,run:r}),b=Fw({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",A=x??r.live,v=an(y),K=o(
async()=>{await h.ask(Lm,{batch:n.id,run:r.folder})&&(f.invalidateQueries({queryKey:[q,"games"]}),p())},"keep"),k=x?x.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=Uw(A?.tools),
C=Uw(g?.errors),R=a(zw,{data:g}),M=[r.game?.playable?a(ca,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(z,{disabled:h.busy||r.kept,onClick:K,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(z,{onClick:o(()=>Cn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(z,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Dt(n)} · ${Gn(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Ws,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(qs,{catalog:i,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[y?a("i",{className:"cs-b-spin"}):null,a(
qc,{run:r}),x?a(Yc,{batch:n.id,label:s,refresh:p,reread:u,run:r,store:t,target:e}):null]}),M.length?a("div",{className:"cs-bm-bar",children:M}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),A?a(MN,{numbers:A,seconds:k}):null]}),x?.error?a("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(Lw,{
fallback:R,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):R,m("aside",{className:"cs-bm-side",children:[A?a(Xu,{label:"Tokens",rows:RN.map(([E,S])=>[E,jc(A.tokens?.[S])])}):
null,w.length?a(Xu,{label:"Tools",rows:w}):null,C.length?a(Xu,{label:"Mistakes",rows:C}):null]})]})]})}o(Ww,"RunView");var PN=600,_N=new Set(["STORE_CHANGED","FLAG_OFF"]),da={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},qw=o(e=>Object.keys(da).find(t=>da[t].fields.includes(e)),"groupOf"),TN={prompt:null,text:"",models:[],
effort:"high"},Zu=new Map;function IN(e,t){let n=new Set,r=new Set,s={...TN,...t},i=null,l={...s,problem:i,taken:0,alone:0},c=null,d=o(()=>{},"reread"),p=!1,u=!1,f=!1,h=0,g=0,b=0,x=0,y=null,A=o(()=>{l=
{...s,problem:i,taken:g,alone:b},n.forEach(w=>w())},"show"),v=o(w=>{let C=JSON.stringify(s.models);for(let[R,{fields:M}]of Object.entries(da))r.has(R)||(s={...s,...Object.fromEntries(M.filter(E=>E in w).
map(E=>[E,w[E]]))});g+=JSON.stringify(s.models)===C?0:1},"refresh");async function K(){if(u){f=!0;return}if(p||!c||!r.size)return;let w=[...r],C=Object.fromEntries(w.flatMap(E=>da[E].fields.map(S=>[S,
s[S]]))),R=[];r.clear(),u=!0,f=!1;try{let E=await c(Qm,{store:e,...C});if(E?.ok){i=null,R=w.filter(O=>!da[O].kept(E.setup,C));let S=g;v(Object.fromEntries(Object.entries(E.setup).filter(([O])=>!w.includes(
qw(O))))),b=g===S?b:Date.now()}else R=w,_N.has(E?.code)?(p=!0,d()):i=E?.error||"The benchmark could not be saved.";A()}catch{R=w}finally{u=!1,x=Date.now()}let M=r.size>0||f;R.forEach(E=>r.add(E)),M&&K()}
o(K,"send");let k=o(()=>{clearTimeout(y),y=setTimeout(()=>{K()},PN)},"later");return{get:o(()=>l,"get"),listen:o(w=>(n.add(w),()=>n.delete(w)),"listen"),change:o(w=>{h+="prompt"in w?1:0,Object.keys(w).
forEach(C=>r.add(qw(C))),s={...s,...w},A(),k()},"change"),choices:o(()=>h,"choices"),flush:o(()=>{clearTimeout(y),K()},"flush"),reach:o((w,C)=>{c=w,d=C},"reach"),answered:o((w,C)=>{p=!1,!u&&C>x&&(v(w),
A()),r.size&&k()},"answered")}}o(IN,"makeDraft");function $w(e,t){let n=JSON.stringify([e,t.store]);return Zu.has(n)||Zu.set(n,IN(t.store,t.setup)),Zu.get(n)}o($w,"draftFor");function pa({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?a(
F,{name:"check",size:13}):null},"tick"),r]})}o(pa,"MenuChoice");var em="[role^=menuitem]";function Vc(){let[e,t]=B(!1),n=L(null),r=L(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return T(()=>{if(!e)return;let l=n.current,c=o(u=>{l.contains(
u.target)||t(!1)},"away"),d=o(u=>{u.relatedTarget&&!l.contains(u.relatedTarget)&&t(!1)},"left"),p=o(u=>{u.key==="Escape"&&(u.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(em))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",p,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",p,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(Vc,"usePop");var Jc=o(e=>e.target.matches(em)?Kl(e,e.currentTarget,em):null,"menuKeys");function Hw({effort:e,onChange:t}){let n=Vc(),r=Pr.find(([i])=>i===e)?.[1]??e,s=o(i=>{n.close(),t(i)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e==="none"?"Effort off":`${r} effort`}),a(F,{name:"chevron-do\
wn",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Jc,role:"menu",children:Pr.map(([i,l])=>a(pa,{on:i===e,onClick:o(()=>s(i),"onClick"),children:l},i))}):null]})}o(Hw,"EffortMenu");function Yw({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:i}){let[l,c]=Al(e),d=L(null),{providers:p}=t,u=pe(()=>Ir(p),[p]),f=pe(()=>new Set(n.map(g=>Dr(g.provider,g.model))),[n]),h=Sl(p,l);
return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(El,{browse:h,failed:t.failed,full:r,known:t.known,many:!0,marks:u,onChoose:o(g=>i({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?Ri(()=>{}):null,onStar:c,picked:o(g=>f.has(Dr(g.provider,g.model)),"picked"),providers:p,search:d,stars:l,starredEmpty:"No starred models."})})}o(Yw,"ModelPanel");var DN=80;function Xc({what:e,items:t,chosen:n,savable:r,changed:s,busy:i,problem:l,off:c=!1,onChoose:d,onSave:p,onDelete:u,onClosed:f}){let h=Vc(),[g,b]=B(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,A=i||c;T(()=>{h.open||(b(null),f())},[h.open]);let v=o(async R=>{let M=h.opening(),E=await R;M()?E&&h.close():f()},"answered"),K=o((R,M)=>{v(p(R,M))},"save"),k=o(R=>{h.close(),d(R)},"\
choose"),w=o((R,M,E)=>m("button",{disabled:M,onClick:E,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),R]},R),"action"),C=g===null?[n?w("Save changes",A||!r||!s,()=>K(
n.name,n.id)):null,w("Save as new",A||!r,()=>b("")),n?w("Delete",A,()=>{v(u())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:DN,onChange:o(
R=>b(R.target.value),"onChange"),onKeyDown:o(R=>{R.key==="Enter"&&g.trim()&&!A&&K(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),a(z,{disabled:A||!g.trim(),onClick:o(()=>K(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:h.root,children:[m("button",{"aria-expanded":h.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??y}),a(F,{name:"chevron-down",size:12})]}),h.open?m("div",{className:"cs-bm-menu",onKeyDown:Jc,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(R=>a(pa,{disabled:A,on:R.id===n?.id,onClick:o(()=>k(R.id),"onClick"),children:R.name},R.id)),a(pa,{disabled:A,on:!n,onClick:o(()=>k(null),"onClick"),
children:y},"none")]},"choices"),a("hr",{},"rule"),C,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(Xc,"SavedMenu");var Qw=24,ON=6,Jw=o(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(F,{name:"warning",size:12})}),"NotAvailable"),Vw=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function GN({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:i}=at(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(Jw,{}):a(Vt,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),
a("button",{"aria-label":`Remove ${i}`,onClick:s,title:"Remove",type:"button",children:a(F,{name:"close",size:11})})]})}o(GN,"ModelChip");function Xw({ctx:e,target:t,state:n,kept:r,draft:s,catalog:i,call:l,
reread:c,show:d}){let p=n.lineups??[],{models:u}=s,f=zt({call:l,store:n.store,reread:c}),[h,g]=B(!1),b=L(null),[x,y]=B(null),A=n.lineups!==null&&n.asked>=s.alone,v=A?p.find(S=>x?S.id===x.id:Vw(S.models,
u))??null:null;T(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let K=pe(()=>Ir(i.providers),[i.providers]),k=o(S=>{let O=u.filter(_=>_.provider!==S.provider||_.model!==S.model);(O.length<u.length||u.length<
Qw)&&(y({id:v?.id??null}),r.change({models:O.length<u.length?O:[...u,S]}))},"toggle"),w=o(async(S,O)=>{let _=await f.ask(jm,{id:O,name:S,models:u});return _&&(d({lineups:_.lineups}),y({id:_.lineup})),
!!_},"save"),C=o(async()=>{let S=await f.ask(Fm,{id:v.id});return S&&(d({lineups:S.lineups}),y({id:null})),!!S},"remove"),R=o(S=>{let O=p.find(_=>_.id===S);y({id:O?.id??null}),O&&r.change({models:O.models})},
"choose"),M=o(S=>K.get(S.provider)??S.provider.slice(0,1).toUpperCase(),"mark"),E=o(S=>`${S.provider}:${S.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[u.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:u.slice(0,ON).map(S=>a("i",{children:a(Vt,{className:"cs-bm-chip-mark",letters:M(S),slug:S.
provider})},E(S)))},"marks"):null,u.every(i.available)?null:a(Jw,{},"missing"),a("span",{children:u.length?`${u.length} ${u.length===1?"model":"models"}`:"Add models"},"count"),a(F,{name:"chevron-down",
size:12},"more")]},"pill"),a(kt,{open:h,onOpenChange:g,children:h?m(At,{className:"cs-bm-sheet",onCloseAutoFocus:o(S=>{S.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(ut,{children:a(mt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(Xc,{busy:f.busy,changed:v?!Vw(v.models,u):!0,chosen:v,items:p,off:!A,onChoose:R,onClosed:f.forget,onDelete:C,onSave:w,
problem:f.problem,savable:u.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(z,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:u.map(S=>a(GN,{mark:M(S),missing:!i.available(S),onRemove:o(()=>k(S),"onRemove"),pair:S,provider:i.providers.find(O=>O.slug===S.provider)},E(S)))}),a(
Yw,{catalog:i,ctx:e,full:u.length>=Qw,models:u,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}o(Xw,"ModelsBox");var LN=8e3;function Zw({state:e,kept:t,draft:n,call:r,reread:s,show:i}){let{prompts:l}=e,c=zt({call:r,store:e.store,reread:s}),d=l.find(h=>h.id===n.prompt)??null,p=o(async(h,g)=>{let b=t.choices(),x=await c.
ask(Wm,{id:g,name:h,text:n.text});return x&&(i({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),u=o(async()=>{let{id:h}=d,g=await c.ask(Um,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),f=o(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(Xc,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:f,onClosed:c.forget,onDelete:u,onSave:p,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:LN,onChange:o(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(Zw,"PromptBox");function e1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ea,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(z,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(F,{name:"play",size:13}),"Run"]})}o(e1,"RunBox");function t1({ctx:e,target:t,state:n,reread:r,show:s,runs:i}){let l=$w(t.key,n),c=le(l),d=Qc(t),p=zt({call:t.call,reread:r,store:n.store});return T(()=>l.reach(t.call,r)),T(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),T(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(Zw,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(
Xw,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),a(Hw,{effort:c.effort,onChange:o(u=>l.change({effort:u}),"onChange")},"effort"),a("span",{className:"cs-bm-gr\
ow"},"grow"),a(e1,{change:p,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,p.problem?a("p",{className:"cs-bm\
-note",role:"alert",children:p.problem},"refused"):null]}o(t1,"Setup");function n1(){let e=Be(),t=ht(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,i={})=>{if(!t)throw new vn;if(Be()!==e)throw new Error(
"The connection changed.");return n?D.requestProfile(n,s,i):D.request(s,i)},"call")}}o(n1,"benchmarkTarget");var r1=2e3,Zc="plugin.hermretro.benchmark";function o1({target:e,store:t,open:n}){let r=Ee({queryKey:[q,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(Ym,{store:t}),"queryFn"),refetchInterval:o(p=>p.state.
data?.batches?.some(u=>u.state==="running")?r1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Ee({enabled:!!n,queryKey:[q,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call($m,{store:t,batch:n}),
"queryFn"),refetchInterval:o(p=>p.state.data?.batch?.state==="running"?r1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=s.refetch,c=o(()=>{i(),n&&l()},"refresh");T(()=>typeof D.
onEvent=="function"?D.onEvent(Zc,c):void 0,[i,l,n]);let d=s.data?.batch?.state;return T(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:s,refresh:c}}o(o1,"useWatch");var FN=o(()=>io().replaceAll("-","").slice(0,16),"requestId");function jN({shell:e,target:t,state:n,reread:r,show:s,head:i}){let[l,c]=B(void 0),[d,p]=B(null),[u,f]=B(null),[h,g]=B(!1),[b,x]=B({}),y=L(
null),[A]=B(()=>Date.now()),v=Qc(t),K=pe(()=>Ir(v.providers),[v.providers]),{history:k,batch:w,refresh:C}=o1({target:t,store:n.store,open:l?.batch??null}),R=k.data?.ok?k.data.batches:null,M=R?.find(H=>H.
state==="running")??null,E=!!R&&k.dataUpdatedAt>=A;T(()=>{l===void 0&&E&&c(M?{batch:M.id}:null)},[l,E,M]);let S=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,O=S&&l.run?S.runs.find(H=>H.folder===
l.run):null,_={catalog:v,marks:K,store:n.store,target:t},P=o(H=>(y.current?.asked!==H&&(y.current={asked:H,request:FN()}),y.current.request),"requestFor"),N=o(H=>{y.current=null,C(),c({batch:H.id})},"\
started"),G=o(H=>{c(null),f(H)},"compare"),I=o(H=>{c(W=>W&&H.includes(W.batch)?null:W),p(W=>W&&H.includes(W.batch)?null:W),f(W=>W?.some(ae=>H.includes(ae))?null:W)},"close"),j=o(H=>{C(),I(H)},"left");
T(()=>typeof D.onEvent=="function"?D.onEvent(Zc,H=>H?.payload?.deleted&&I(H.payload.batches??[H.payload.batch])):void 0,[]),T(()=>{R&&!R.length&&g(!1)},[R]);let $=pe(()=>Wc(S?.runs??[],v),[S,v]),V=h?"\
All batches":"Benchmark",Y=d&&S?.id===d.batch?S.runs.find(H=>H.folder===d.run):null,X=o(H=>{yw(()=>p(null)),p({batch:S.id,run:H})},"onPlay");if(Y)return a(vw,{..._,back:O?$.get(O.folder):Dt(S),batch:S,
ctx:e.ctx,onBack:o(()=>p(null),"onBack"),run:Y},`play ${Y.folder}`);if(O)return a(Ww,{..._,batch:S,label:$.get(O.folder),onBack:o(()=>c({batch:S.id}),"onBack"),onPlay:X,refresh:C,reread:r,run:O},"run");
if(S)return a(Cw,{..._,again:{off:!!M,requestFor:P,started:N},arranged:b.batch===S.id?b:{},back:V,batch:S,ctx:e.ctx,labels:$,onArrange:o(H=>x(W=>({...W.batch===S.id?W:{},...H,batch:S.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:j,onPlay:X,onRun:o(H=>c({batch:S.id,run:H}),"onRun"),refresh:C,reread:r},"batch");if(u&&!l)return a(Mw,{..._,ids:u,onBack:o(()=>f(null),"onBack")},"compare");if(l){
let H=w.data?.error||w.error?.message;return H?[a("div",{className:"cs-bm-top",children:a(z,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${V}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:H},"note")]:[i,a(Ye,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&R?.length?a(gw,{batches:R,onBack:o(()=>g(!1),"onBack"),onCompare:G,onDeleted:j,onOpen:o(
H=>c({batch:H}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(yr,{id:"platformer"},"level"),i,a(t1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:E,
running:!!M,requestFor:P,started:N,refresh:C}},"setup"),R?.length?a(xw,{batches:R,onAll:o(()=>g(!0),"onAll"),onOpen:o(H=>c({batch:H}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(jN,"Views");var tm=o(
e=>a("div",{className:"cs-bm",children:e}),"page");function s1({shell:e}){let t=Fe(),n=n1(),r=[q,"benchmark",n.key],s=Ee({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Tm),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(T(()=>typeof D.onEvent=="function"?D.onEvent(Zc,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return tm(a(jN,{head:i,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,p=>p?.ok&&p.store===c?{
...p,...d}:p),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?tm([i,a("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):tm([i,a(Ye,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(s1,"Benchmark");var i1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${te};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-r\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${te};lette\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${te}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${te};text-align:right}.cs-bm-play{display:flex;flex-dir\
ection:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${te};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-te\
rtiary);
font:12px ${te}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var a1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${te};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${te};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:a\
uto}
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
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${te}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pr\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${te};min-height:24px;padding:5px 9px}.cs-bm-kind-tool\

code{color:var(--ui-text-tertiary);font:11.5px ${te};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked\
{
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var l1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${te};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-temp\
late-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${te};padding:3px 0;text-a\
lign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${te};gap:\
14px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${te};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:i\
nherit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${te};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,\
var(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var zN="96px",UN="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",WN="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",c1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${UN}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${WN}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${zN}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${te};justify-co\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var d1={id:"benchmark",label:"Benchmark",Page:s1,pad:"flush",css:[i1,c1,a1,l1],flag:"benchmark"};var nm=[w0,ov,lw,d1];var p1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),u1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var qN=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),$N=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),m1=/^[a-z][a-z0-9-]*$/,HN=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,$s=o(e=>typeof e=="function","isFunction");function YN(e,t=p1){let n=[],r=new Set,s={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!m1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let p=Array.isArray(l.tabs)?l.tabs:[],u=l.flag!=null||!$s(l.Page)&&p.length>
0&&p.every(h=>h?.flag!=null);c===0&&u&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...f1(l,d,
qN,n,t,u).map(h=>({...h,owner:l.id}))),!$s(l.Page)&&!p.length&&n.push(`${d}: give the page a Page component, or tabs`);let f=new Set;for(let h of p){let g=`${d} (tab ${h?.id})`;(!m1.test(h?.id??"")||f.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),$s(h?.Page)||n.push(`${g}: a tab needs a Page component`),f.add(h?.id),i.push(...f1(h??{},g,$N,n,t,u||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:p}of i.filter(u=>u.kind==="events"||u.kind==="slots"))!HN.test(c)||!c.startsWith(`${p}.`)?n.push(`${d}: ${l} "${c}" must be named "${p}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:p}of i)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!$s(p)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(p)&&p.length&&p.every($s))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(YN,"pageProblems");function f1(e,t,n,r,s,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!$s(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,p]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof p!="string"||!p)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:p,where:t});return l}o(f1,"describe");function QN(e,{events:t,slots:n}){let r=YN(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(p=>n.fill(c,p,i)));return{pages:e,listeners:s.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}o(QN,"wirePages");var rm=QN(nm,{events:ei,slots:zd});Zv(nm);var h1=rm.pages,om=o(e=>h1.find(t=>t.id===e)??null,"pageById");function g1(e,t=h1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(g1,"visiblePages");var VN=yn();function b1(e){let t=VN(e);for(let n of rm.
registers)n(e);for(let{name:n,fn:r}of rm.listeners)t.add(ei.on(n,s=>{t.active()&&r(s,e)}))}o(b1,"startPages");var ed=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var jo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],JN=["games","benchmark"],td=Object.fromEntries(jo.map(e=>[e.id,JN.includes(e.id)?"keep":"delete"])),lm=o(
e=>jo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function ma(e){return e?.route?.connectionId||D.activeConnectionId?.()||"local"}o(ma,"connectionOf");function cm(){try{return D.
state.profile?.get?.()??null}catch{return null}}o(cm,"appProfile");var ua="resetDone",im=["history","logs","games","benchmark","chats","settings","toolchain"],XN=6e5,am=o(e=>jo.find(t=>t.id===e)?.label??
e,"label");function x1(e,t={},n=jo){let r={...e},s={};for(let{id:c}of jo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let i=o((c,d,p)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=p)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(x1,"settleChoices");function dm(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...im.filter(t).map(n=>({id:n,label:am(n)})),...t("profile")?[{id:"profile",label:am("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(dm,"resetSteps");
async function ZN(e,t){if(typeof D.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await D.deleteProfile(e.route??Ce),wf(
t,e.route)}o(ZN,"deleteStudioProfile");async function sm(e,t,n={}){let r=await Xt(e,gf,{part:t,...n},XN);if(!r?.ok)throw Object.assign(new Error(r?.error||`${am(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(sm,"backendPart");function y1(e){let t=je(e,ua);return t&&typeof t=="object"?t:null}o(y1,"pendingReset");function pm(e){ve(
e,ua,null)}o(pm,"forgetReset");function eB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===ma(t)}o(eB,"sameInstall");async function v1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:i,
install:l,version:c,parts:d,onStep:p=o(()=>{},"onStep")}){let u=Be(),f=dm(t),h=new Set,g=o(()=>lm(d).filter(y=>!h.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,A]of f.entries()){p(y);try{if(A.id!=="update"&&!h.has("profile")){let v=await fn(i);if(v.length)throw new Error(Gs(v,"reset hermretro"))}if(A.
id==="stop")await sm(s,"stop",{parts:f.map(v=>v.id).filter(v=>im.includes(v))});else if(im.includes(A.id))b.deleted+=await sm(s,A.id);else if(A.id==="profile")await ZN(i,u),h.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Ce&&(b.ambient="default"),l&&await sm(l,"links");else if(l){let v=je(e,mn);if(v&&!eB(v,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let K=o(k=>ve(e,mn,{at:Date.now(),error:k,connectionId:ma(l),profile:l.profile}),"mark");ve(e,ua,b),b.update=await oc({install:l,resume:!!v,studio:x?null:i,busy:o(
()=>fn(x?null:i),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>K(null),"installed"),refused:o(()=>ve(e,mn,null),"refused"),remember:o(k=>{ve(e,mn,null),ve(e,Hr,{...k,
from:c}),ve(e,ua,{...b,update:{kind:"updated",restart:k.restart}})},"remember")}),b.update.kind==="partial"&&K(b.update.error??null)}}catch(v){b.failed={step:A.label,error:String(v?.message??v)},b.deleted+=
v?.removed??0,v?.partly&&(h.add(A.id),b.kept=g());break}A.id!=="stop"&&A.id!=="update"&&(h.add(A.id),b.kept=g())}return b.update&&ve(e,ua,b),b}o(v1,"runReset");var um=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],k1="reset",nd=o(e=>e.typed.trim().toLowerCase()===k1,"typedReset");function tB(e,t){let n=t[e]??{},r=n.bytes>0?dt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(tB,"detail");function nB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[tB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Em,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:um,sizing:"equal",value:e.choices[n]})})]},n))})}o(nB,"Choose");function w1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:jo.find(l=>l.id===i).label}),a("span",{children:s[i]??(r[i]?.bytes>0?dt(r[i].bytes):
"")})]},i))})]})}o(w1,"Column");function rB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(w1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(w1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:k1})]}),a(wa,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(rB,"Confirm");function oB({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(F,{name:"check",size:13}):n===e.step?a(F,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}o(oB,"Steps");function sB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(sB,"versionLine");function iB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",dt(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",sB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:s})]},r))})}o(iB,"Done");function aB(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(F,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(nB,{reset:e});case"confirm":return a(rB,{reset:e});case"running":return a(oB,{
reset:e});default:return a(iB,{reset:e})}}o(aB,"body");function lB(e){let t=a(z,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(z,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(z,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(z,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(z,{disabled:!nd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(z,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(lB,"footer");var cB={running:"Resetting hermretro",done:"hermretro is reset"};function rd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return a(kt,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(At,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(ut,{children:a(
mt,{children:n?"The reset stopped":cB[e.phase]??"Factory reset hermretro"})}),aB(e),a(Ot,{className:"cs-rst-foot",children:lB(e)})]})})}o(rd,"ResetDialog");var dB="No studio profile",pB="Not made by hermretro";async function mm(e,t){let r=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).find(s=>Xe(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(mm,"profileOn");async function A1(e,t,n=[]){let s=(typeof D.profileRoutes=="function"?await D.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(Xe),
i=[...new Set([Ce,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await mm(l,e);if(c)try{let d=await Xt(c,Ct,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(A1,"\
statusOn");async function S1(e){let t;try{t=await Xt(e,bd,{},12e4)}catch(n){throw be(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(S1,"readPlan");async function uB(){let e=ma({route:null}),t=cm(),n=await A1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?s.profile===Ce?s:await mm(Ce,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,p=await S1(d),u=!l&&!!i.exists;if(c&&!p.parts.profile?.ours){let A=await A1(e,t,[Ce]);if(!A)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,u=!0,{status:r,answered:s}=A,d=s,p=await S1(d)}let f=r.plugin?.installed_in??null,h=f?.linked?null:f?.profile??null,g=h?await mm(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Xt(g,bd,{},12e4).then(A=>!!A?.ok,()=>!1):!1,x=c?null:u?pB:dB,y=!!f?.linked||f?.profile===
Ce;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:p.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":p.parts.profile?.holds?"Holds your game\
s":typeof D.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}o(uB,"readContext");
function od(e){let t=Fe(),[n,r]=B(()=>{let A=y1(e);return A?{phase:"done",summary:A}:{phase:"closed"}}),[s,i]=B(td),[l,c]=B(!1),[d,p]=B(""),u=n.context??null,f=lm(u?.parts),h=x1(s,u?.locked,f);T(()=>{
if(n.phase!=="loading")return;let A=!0;return uB().then(v=>A&&r({phase:"choose",context:v}),v=>A&&r({phase:"failed",error:String(v?.message??v)})),()=>{A=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";T(()=>{if(!g||n.version)return;let A=n.summary?.install;A&&Xt(A,Ct,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(K=>({...K,version:v.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let A=dm(h.choices);r(K=>({...K,phase:"running",steps:A,step:0})),nn(!0);let v;try{v=await v1({ctx:e,choices:h.choices,...u,onStep:o(K=>r(k=>({...k,step:K})),"onStep")})}finally{nn(!1),h.choices.toolchain===
"delete"&&t.resetQueries({queryKey:po})}r(K=>({...K,phase:"done",summary:v}))},"run"),x=o(()=>{n.phase!=="running"&&(pm(e),i(td),p(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let A=n.summary?.
here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(A&&ma({route:null})!==A||v&&cm()!==v)throw new Error("Hermes is on another connection now.");await D.restartGateway()!==!1&&(pm(e),await rc())}catch(A){
D.notify({kind:"error",message:`The gateway did not restart: ${String(A?.message??A)}`})}finally{c(!1)}},"restart");return{...n,offered:f,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:p,
choose:o((A,v)=>{p(""),i(K=>({...K,[A]:v}))},"choose"),deleteAll:o(()=>{p(""),i(Object.fromEntries(Object.keys(td).map(A=>[A,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(A=>({...A,phase:"confirm"})),"confirm"),back:o(()=>{p(""),r(A=>({...A,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof D.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(od,"useReset");function E1({ctx:e}){let t=od(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:ed}),a(yu,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(vm,{title:"Factory reset",action:a(z,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(rd,{reset:t})]})}o(E1,"SettingsPage");var K1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var C1={hermes:K1};var B1="background",sd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],N1=me(null);function mB(e){let t=je(e,B1);return sd.some(n=>n.id===t)?t:sd[0].id}o(mB,"storedLook");function id(e){
let t=le(N1)??mB(e),n=Me(r=>{e.storage.set(B1,r),N1.set(r)},[]);return[t,n]}o(id,"useLook");var ad=new Map(Tc.map(e=>[e.id,e]));function fB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,i)=>n.setTimeout(s,i),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let i=new n.MutationObserver(s);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let i=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(p=>{p.propertyName==="background-color"&&p.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let p=r.parentElement;p;p=p.parentElement)i.observe(p,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,i)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,p=o(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),u=o(h=>h.matches?.(l)||h.querySelector?.(l),"hasMarker"),f=new n.MutationObserver(h=>{h.some(g=>g.type==="attributes"||[...g.
addedNodes,...g.removedNodes].some(u))&&(p(),i())});return c?.observe(r),p(),f.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{f.disconnect(),c?.disconnect()}},"observeLayo\
ut")}}o(fB,"browserEnv");function R1({background:e,shown:t}){let n=L(null);return ue(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:fB(r)})},[]),a("div",{"aria-hidden":!0,className:"\
cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(R1,"BackgroundSlot");var hB=1230;function M1({id:e}){let t=L(null),[n,r]=B(0);return ue(()=>{let s=t.current,i=s.ownerDocument.defaultView.ResizeObserver,l=o(
()=>r(s.clientWidth/hB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-prev\
iew",style:{transform:`scale(${n})`},children:a(R1,{background:ad.get(e),shown:!0})})})}o(M1,"BackgroundPreview");function P1({ctx:e}){let[t]=id(e),[n,r]=B(Id),s=t==="blank"?null:n,[i,l]=B([]);ue(()=>{
let d=o(()=>r(Id()),"update");return d(),Vf(d)},[]),s&&!ad.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&ad.has(s)&&!i.includes(s)?[...i,s]:i;
return ue(()=>{c!==i&&l(c)}),c.map(d=>a(R1,{background:ad.get(d),shown:d===s},d))}o(P1,"BackgroundLayer");function _1({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(F,{name:"settings-gear",size:14}),a("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(_1,"SettingsButton");var T1={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function I1({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,i]=T1[n]??T1.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(F,{name:"loa\
ding",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}o(I1,"UpdateChip");function fm({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:i=null,viaProfile:l=null,update:c=null}){let d=s.open?null:t.page,p=L(null);return T(()=>{let u=p.current?.querySelector("[aria-current\
]")?.getBoundingClientRect(),f=p.current?.getBoundingClientRect();u&&u.left<f.left?p.current.scrollLeft-=f.left-u.left:u&&u.right>f.right&&(p.current.scrollLeft+=u.right-f.right)},[d]),m("header",{className:"\
cs-top",children:[m("div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",a("spa\
n",{children:"retro"})]}),l?a(St,{label:`Showing the "${l}" profile, where hermretro is switched on.`,children:m("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"\
cs-top-profile",children:[a(F,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"Studio pages",className:"cs-seg",ref:p,children:e.map(({id:u,label:f,Badge:h})=>m("button",{"aria-current":d===
u?"page":void 0,disabled:!!i&&!["build","emulator"].includes(u),onClick:o(()=>n(u),"onClick"),type:"button",children:[f,h?a(h,{nav:t}):null]},u))}),m("div",{className:"cs-top-end",children:[i,!i&&a("b\
utton",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:m("span",{children:[a(F,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio con\
nection"})]})}),!i&&c?a(I1,{update:c}):null,!i&&a(_1,{onToggle:s.toggle,open:s.open})]})]})}o(fm,"StudioNav");function D1({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let i=a("div",{className:"cs-actions",children:m(z,{disabled:s,onClick:r,size:"sm",variant:"default",children:[a(F,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=a(Ye,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(Ye,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(vt,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:be(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:p}=be(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(vt,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(z,{onClick:o(()=>D.navigate(Qo),"onClic\
k"),size:"sm",variant:"default",children:[a(F,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Cb,{command:Bm})]}),!p&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(D1,"NotRunning");var gB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function fa({id:e,label:t,value:n="",gap:r=!1,tone:s,note:i}){return{id:e,label:t,value:n,gap:r,tone:s,note:i}}o(fa,"row");function xt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...fa({...s,value:e[i]?.label}),change:r||e.length<2?null:l}}o(xt,"choiceR\
ow");function ha({on:e,set:t,...n}){return xt({...n,choices:gB,current:e,choose:t})}o(ha,"toggleRow");function ot({run:e,...t}){return{...fa(t),open:e??null}}o(ot,"actionRow");function oo({screen:e,...t}){
return{...fa(t),screen:e}}o(oo,"screenRow");function gn(e){return fa(e)}o(gn,"infoRow");function Hs({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:i,switchTo:l,...c}){let{change:d}=s?xt(
{...c,choices:s,current:i,choose:l}):{};return{...fa(c),title:n,picked:e,pick:t,verb:r,change:d}}o(Hs,"itemRow");function bn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:i,statusKey:l}=e,c=Fe(),d=i?.[t],p=o(async u=>{let f=await Ge(ff,{key:t,value:u}).catch(h=>({ok:!1,error:Ve(h,"change this sett\
ing")}));if(!f?.ok){D.notify({kind:"error",message:f?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...f.settings}),c.invalidateQueries({queryKey:kn})},"set");return r?
ha({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?gn({id:t,label:n,gap:s}):ha({id:t,label:n,gap:s,on:d,set:o(u=>{p(u)},"set")})}o(bn,"useHermesSetting");function bB(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(bB,"shown");function xB({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Is[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(xB,"action");function yB({studio:e}){let t=bn({studio:e,setting:"hardware_enabled",label:Ds.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>ot({id:s.id,label:Ds[s.id],...bB(s),run:xB({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(yB,"useSetupRows");var O1={
title:"Set up",useRows:yB};function vB({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[bn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),oo({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:O1})]}}o(vB,"useChromaticRows");var G1={id:"chromatic",label:"Chromatic",useRows:vB};function wB({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:i}=kl(e),l=r.flatMap(c=>c.models.map(d=>Hs({id:`${c.slug}:${d}`,label:Ss(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{i(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(wB,"useModelRows");var L1={title:"Model",useRows:wB};var kB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function AB(e){let t=_r(e)?[]:Tr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:As("")},...t]}o(AB,"efforts");function SB({ctx:e,studio:t}){
let[n,r]=sh(),s=kl(e),i=bn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[xt({id:"start",label:"Start with",choices:kB,current:n,choose:r}),oo({id:"mod\
el",label:"Model",value:s.pick.model?Ss(s.pick.model):"",screen:L1}),s.effortOpen?xt({id:"effort",label:"Effort",choices:AB(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):gn({id:"effor\
t",label:"Effort"}),s.fastOffered&&ha({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),i]}}o(SB,"useGameRows");var F1={id:"game",label:"Game",useRows:SB};function EB({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[bn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),bn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(EB,"useLabsRows");var j1={id:"labs",label:"Labs",useRows:EB};function KB({ctx:e}){let[t,n]=id(e);return{rows:[xt({id:"background",label:"Background",choices:sd,current:t,choose:n})],below:t==="blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"\
cs-opt-preview",children:a(M1,{id:t},t)})}}o(KB,"useLookRows");var z1={id:"look",label:"Look",useRows:KB};var CB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],NB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],BB=Wr.map(e=>({id:e,label:Wl(e)}));async function RB(e){let t=await gt(bf).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){D.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Rn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(RB,"openSkinsFolder");function MB({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(MB,"SkinArt");function PB({ctx:e,studio:t}){let[n,r]=ql(e),s=Ee({queryKey:[q,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,p=>p(en,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=hs(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[xt({id:"view",label:"View",choices:CB,current:n.view,choose:o(d=>r({view:d}),"choose")}),xt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),xt({id:"scale",label:"Scale",choices:BB,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),xt({id:"panel",label:"Playtest panel",choices:NB,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),ot({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{RB(e)},"run")})],beside:a(MB,{screen:i?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(PB,"usePlayerRows");var U1={id:"player",label:"Player",useRows:PB};function Ys({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let i=L(null);T(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.querySelector("input, button")?.focus(),()=>d?.focus?.(
{preventScroll:!0})},[]);let l=o(d=>{if(d.key==="Escape"&&t(),d.key!=="Tab")return;let p=[...i.current.querySelectorAll("input:not(:disabled), button:not(:disabled)")],u=d.shiftKey?p[0]:p.at(-1);(d.target===
u||!p.includes(d.target))&&(d.preventDefault(),(d.shiftKey?p.at(-1):p[0])?.focus())},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("button",{className:d.danger?"danger":void 0,disabled:d.
disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-label":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",children:[
a("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(Ys,"OptionsDialog");function W1({request:e,ready:t}){let[n,r]=B("");return T(()=>{if(!t)return;let s=!0;return e("image_options").then(i=>s&&r(i.providers.find(l=>l.id===i.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(W1,"useImageProvider");function Qs(e){T(()=>{e&&D.notify({kind:"error",message:e})},[e])}o(Qs,"useNotifyError");var ld=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function _B(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),i=o(()=>D.navigate(Aa),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(Zt(t))return ot({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=ld.find(d=>d.id===n.routes[t.id])??ld[0];return Hs(
{...l,value:c.label,verb:c.label,choose:c===ld[0]?s:i,choices:ld,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?ot({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?ot({...l,value:"Sign in",run:i}):ot(l)}o(_B,"otherRow");function TB({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let i=(t??[]).map(l=>({id:l.id,label:uc(l)}));return[gn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),xt({id:"model",label:"Model",choices:i,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(TB,"chosenRows");function IB({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return a(Ys,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:a(pc,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(IB,"KeyDialog");function DB(){let e=Qr({checks:!1}),[t,n]=B({}),r=L(null),s=e.state?.first,i=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=mc(
{request:e.request,ready:i,fallback:!1}),c=l.rows?.find(u=>u.id===l.adding),d={routes:t,route:o((u,f)=>n(h=>({...h,[u]:f})),"route"),hold:o(()=>r.current=e.hold(),"hold")};if(Qs(e.error||l.error),!l.rows)
return{rows:[e.error||l.error?ot({id:"refresh",label:"Refresh",run:l.busy?null:i?l.reload:e.refresh}):gn({id:"finding",label:"Finding image providers…"})]};let p=l.others.sort((u,f)=>Number(Zt(f))-Number(
Zt(u)));return{rows:[...TB(l),...p.map((u,f)=>_B(l,u,{...d,gap:f===0&&!!l.chosen}))],dialog:c&&r.current&&a(IB,{image:l,held:r.current,row:c})}}o(DB,"useImagesRows");var q1={title:"Images",useRows:DB};function OB(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return Hs({id:t.provider,label:t.label,value:r?`Added · ${au(n)}`:au(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(OB,"providerRow");function GB(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return xt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(GB,"\
modelRow");function LB(e){let{rows:t,selected:n,busy:r,login:s,error:i}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&ot({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),ot({id:"import",label:Fs(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),i&&ot({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(LB,"act\
ionRows");function FB({ctx:e,back:t}){let n=Qr({ctx:e,checks:!1}),r=n.state?.first,s=!!(r?.completed&&r.studio_route),i=ac({ctx:e,request:n.request,restartNeeded:n.restartNeeded,ready:s,skipOnLeave:!0,
onDone:t});return Qs(n.error||i.error),i.inventory?{rows:[],below:m("div",{children:[a("style",{children:Bo}),a(cc,{ctx:e,picker:i,settings:!0,read:n.read})]})}:i.rows?{rows:[...i.rows.map(l=>OB(i,l)),
i.opts.length>0&&GB(i),...LB(i)]}:{rows:[n.error||i.error?ot({id:"refresh",label:"Refresh",run:n.busy?null:s?i.reload:n.refresh}):gn({id:"finding",label:"Finding providers…"})]}}o(FB,"useProvidersRo\
ws");var $1={title:"Providers",useRows:FB};var jB=["loading","choose","confirm"];function zB({reset:e}){let t=o(()=>nd(e)&&e.run(),"go");return a(Ys,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!nd(e),run:t}],children:a("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(zB,"TypeReset");
function UB({studio:e,back:t}){let{reset:n}=e,r=L(n),s=L(!1);return r.current=n,T(()=>(n.phase==="closed"&&n.open(),()=>jB.includes(r.current.phase)&&r.current.close()),[]),T(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:i,label:l})=>xt({id:i,label:l,note:n.forced[i]??n.notes[i],choices:um,current:n.choices[i],choose:o(c=>n.choose(i,c),"choose"),locked:!!n.
forced[i]})),ot({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),ot({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
a(zB,{reset:n})}}o(UB,"useResetRows");var H1={title:"Reset",useRows:UB};function WB({removal:e}){return a(Ys,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:a("\
p",{children:bu})})}o(WB,"RemoveDialog");function qB({studio:e}){let t=Qr({checks:!1}),n=L(null),r=xu({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,i=!!(s?.completed&&s.studio_route),l=i&&s.image_decision!==void 0,c=W1({request:t.request,ready:l}),d=s?.state==="repair",p=o((u,f)=>()=>!t.busy&&void t.act(()=>t.request(u,{},f)),"run");return Qs(
t.error),{rows:[bn({studio:e,setting:"auto_update",label:"Auto update"}),gn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),i&&oo({id:"providers",label:"Model providers",gap:!0,screen:$1}),
l&&oo({id:"images",label:"Image generation",value:c,screen:q1}),ot({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?p("retry_install"):i?p("ver\
ify"):null}),$r(s)&&ot({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:p("repair_profile",24e4)}),i&&ot({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),oo({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:H1})],dialog:r.state==="confirm"&&a(WB,{removal:r})}}o(qB,"useStudioRows");var Y1={id:"studio",label:"Studio",
useRows:qB};var Q1=[F1,U1,z1,G1,Y1,j1];var $B=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function J1(e,t=!1,n=!1){return $B.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(J1,"footHints");function HB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=o((r,s,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(HB,"Value");var V1=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function X1({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let i=L(
null);return ue(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:V1(["Enter"," "]),onKeyUp:c===
t?void 0:V1([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(HB,{row:l})]},l.id)])})}o(X1,"OptionRows");var cd=-1;function YB(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(YB,"nextTab");function QB({view:e,ctx:t,studio:n,bar:r,at:s,setAt:i,lit:l,setLit:c,keys:d,onTab:p,onBack:u,
onOpen:f,onRun:h,onHover:g,onLeave:b}){let{rows:x,beside:y,below:A,dialog:v,start:K=0}=e.useRows({ctx:t,studio:n,back:u}),k=x.filter(Boolean).map((S,O)=>{let _=S.screen?()=>f(S.screen):S.open,P=S.change&&
(N=>{R(O),S.change(N)});return{...S,change:P,open:_&&(()=>{R(O),_(),h()})}}),w=p?s:s==null?K:Math.max(0,k.findIndex(S=>S.id===s)),C=k[w],R=o(S=>{i(p?S:k[S]?.id),c(!0)},"point"),M=o(S=>Math.max(p?cd:0,
Math.min(k.length-1,w+S)),"next"),E=o(S=>M(S)!==w&&R(M(S)),"move");return d.current=(S,O)=>{if(S==="Escape")u();else if(l)if(S==="ArrowUp")E(-1);else if(S==="ArrowDown")E(1);else if(S==="ArrowLeft"||S===
"ArrowRight"){let _=S==="ArrowLeft"?-1:1;w===cd?p(_):C?.change?.(_)}else if(S==="Enter"&&O)(C?.pick??C?.open)?.();else return!1;else return S==="ArrowUp"||S==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,m("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:p?"tabpanel":void 0,children:[a(X1,{at:l?w:null,onHover:o((S,O)=>{R(S),g(O)},"onHover"),onLeave:o(
S=>{c(!1),b(S)},"onLeave"),onPoint:R,rows:k}),y&&a("div",{className:"cs-opt-aside",children:y}),A]}),a("div",{className:"cs-opt-foot",children:J1(k,!!p,!l).map(([S,O])=>m("span",{children:[a("kbd",{children:S}),
O]},O))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:o(S=>S.stopPropagation(),"onKeyDown"),children:v},"dialog")]}o(QB,"OptionsBody");function VB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(VB,"Title");function Z1({ctx:e,studio:t,
onClose:n,tabs:r=Q1}){let[s,i]=B(r[0].id),[l,c]=B(0),[{screens:d,lit:p},u]=B({screens:[],lit:!1}),f=L(null),h=L(null),g=L(!1),b=L(!1),x=L(null),y=r.find(E=>E.id===s),A=d.at(-1);T(()=>f.current?.focus?.(
{preventScroll:!0}),[d.length]);let v=o((E,S)=>{i(E),c(S),K(!1)},"pick"),K=o(E=>u(S=>({...S,lit:E})),"setLit"),k=o(E=>u(S=>({...S,screens:E(S.screens)})),"setScreens"),w=o(E=>{let S=!g.current;u(O=>{let _=E(
O.screens);return _===O.screens?O:{screens:_,lit:S}})},"turn"),C=o(E=>{v(E,cd),f.current?.focus?.({preventScroll:!0})},"switchTab"),R=A?{at:A.at,onBack:o(()=>w(E=>E.at(-1)?.key===A.key?E.slice(0,-1):E),
"onBack"),setAt:o(E=>k(S=>[...S.slice(0,-1),{...S.at(-1),at:E}]),"setAt"),view:A}:{at:l,onBack:n,onTab:o(E=>C(YB(r,s,E)),"onTab"),setAt:c,view:y};return a("div",{className:"cs-opt",children:m("section",
{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:o(E=>{x.current=b.current?E.target:null},"onFocus"),onKeyDown:o(E=>{g.current=!1,b.current=
!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&h.current?.(E.key,E.target===E.currentTarget)&&(K(!0),E.preventDefault(),E.stopPropagation(),E.key.startsWith("Arrow")&&f.current?.focus?.({preventScroll:!0}))},
"press"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:f,tabIndex:-1,children:[a(VB,{screens:d}),a(QB,{...R,bar:A?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:p&&
l===cd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>a("button",{"aria-selected":E.id===s,onClick:o(()=>v(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,
keys:h,lit:p,onHover:o(E=>{let S=f.current?.querySelector("button:focus");S&&!E.contains(S)&&f.current.focus({preventScroll:!0})},"onHover"),onLeave:o(E=>{let S=E.ownerDocument.activeElement;S===x.current&&
E.contains(S)&&f.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>f.current?.focus?.({preventScroll:!0}),"onRun"),onOpen:o(E=>w(S=>[...S,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:K,
studio:t},A?d.map(E=>E.title).join("/"):s)]})})}o(Z1,"OptionsMenu");function JB(e,t){let n=je(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(JB,"storedTab");function XB({page:e,shell:t}){let[n,r]=B(()=>JB(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=o(l=>{r(l),ve(t.ctx,`tab:${e.id}`,l)},"pick");return[s?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(s.Page,{shell:t},s.id)]},"tab"):null]}o(XB,"TabbedPage");function hm({page:e,shell:t}){return Array.isArray(e.tabs)?a(XB,{page:e,shell:t}):a(e.Page,{shell:t})}
o(hm,"PageView");var ZB=me(null),pd="emulatorGame";function ek(e){let t=je(e,pd);return typeof t=="string"&&t?t:null}o(ek,"pickedGame");function tk({frameRef:e,target:t,profile:n,selection:r,game:s}){let i=L(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ue(()=>{let d=e?.current;d&&s&&s.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(i.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(tk,"useMountedGame");function ga(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(ga,"playerBackend");var dd=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function nk({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let i=Fe(),l=L(null),c=L(!1),d=L(null),p=Be(),u=ft().selection,f=ga(p,u),h=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&wn(p,f.route,h),x=g||e==="checking",y=l.current,A=y&&wn(y.owner,y.route,y.revision),
v=A&&y.key===f.key,K=v||A&&y.owner===p&&y.connection===f.connection&&!!y.route!=!!f.route,k=A&&(x&&y.owner===p||(u?.route?v:p.connectionId===y.owner.connectionId&&(y.route||p.profile===y.owner.profile))),
w=b?{...f,owner:p,revision:h,frameKey:K?y.frameKey:JSON.stringify([f.key,h]),token:v?y.token:{}}:(x||e==="failed")&&k?y:null,C=b;ue(()=>(l.current=w,c.current=C,()=>{c.current=!1}),[w,C]);let R=le(Bt),
M=R==="page",E=L(null),S=le(s?.mountedGame??ZB),O=!C&&!!(w&&M&&E.current),_=!C&&!!(w&&r==="build"&&s&&(S||d.current===s));ue(()=>{d.current=_?s:null},[_,s]);let P=o(()=>!!(w&&p===Be()&&l.current?.token===
w.token&&wn(w.owner,w.route,w.revision)),"stillCurrent"),N=o(()=>ga(p,ft().selection).key===w.key,"onServingBackend"),G=o(()=>c.current&&P()&&t()&&N(),"canUseBackend"),I=o(()=>{if(!P()||!dd(w,l.current))
return!1;let V=D.state.focusedSessionId.get()??null,Y=i.getQueryData([...kn,V,p.profile,p.connectionId]);return Y?.routeVisit!==p.stamp||dd(w,ga(p,Y.doctorTarget))},"metadataCurrent");return{liveOwner:R,
pageLive:M,frameRef:E,buildFrame:S,retainingEmulator:O,retainingBuild:_,canUseBackend:G,actionsReady:C,canMovePlayer:o(()=>I()&&dd(w,ga(p,ft().selection)),"canMovePlayer"),readMetadata:o((V,Y)=>ii(V,I,
()=>Y((X,H)=>{let W=ga(p,ft().selection),ae=dd(w,W)?W.route:w.route;return ae?D.requestProfile(ae,X,H):D.request(X,H)})),"readMetadata"),canHandoff:!!(w&&f.key===w.key),playerTarget:w?.frameKey??"null",
gamesProfile:w?.viaProfile??null,metadataScope:w?.key??null}}o(nk,"usePlayerContinuity");function rk({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:i,selectedId:l}){let c=[q,"games",r,s],d=JSON.stringify(c),[p,u]=B(null);p&&e&&(p.scope!==d||p.id!==l)&&u(
null);let f=o(k=>({enabled:e&&k,refetchInterval:k?3e4:!1,refetchOnWindowFocus:k,staleTime:2e3,retry:!1}),"rules"),h=Ee({...f(t),queryKey:[...c,"catalog"],queryFn:o(k=>i(k,w=>Ed(w,{catalog:!0})),"query\
Fn")}),g=Ee({...f(n&&!t),queryKey:c,queryFn:o(k=>i(k,Ed),"queryFn"),placeholderData:o(()=>h.data,"placeholderData")}),b=!h.data&&g.data?{...h,data:g.data}:h,x=Array.isArray(g.data?.games)?g.data.games:
[],y=(g.data??h.data)?.demo,A={...ao,...y&&typeof y=="object"?y:{},id:yt},v=p?.scope===d&&p.id===l?h.data?.games.find(k=>k.id===l):null;return{games:g,demo:A,gameList:x,shelf:t?b:g,catalogPick:v,seedPlay:o(
k=>u({id:k,scope:d}),"seedPlay")}}o(rk,"useGamesShelf");function ok({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let i=Fe();T(()=>$o("games.removed",l=>{let c={queryKey:[q,"games"]},d=o(p=>p.queryKey.at(-1)==="catalog"&&p.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[q,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,s])}
o(ok,"useRemovedGames");function sk(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let i=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(sk,"shrinkFrame");function ik({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:i,canUseBackend:l}){let[c,d]=B(null),p=L(null),u=L(new Set),f=Fe();return ue(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||u.current.
has(r))return;(p.current?.loaded!==c||p.current.gameId!==r)&&(p.current={gameId:r,loaded:c,attempts:0});let h=p.current,g=0,b,x=o(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async v=>{
if(!x(v))return;let K=await i(),k=x(v)?await sk(K):"";if(x(v)){if(!k){h.attempts+=1,A();return}u.current.add(r);try{await gt(df,{id:r,png:k}),f.invalidateQueries({queryKey:[q,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",be(w).message)}}},"capture"),A=o(()=>{let v=++g;b?.(),x(v)&&h.attempts<4&&!u.current.has(r)&&(b=e.setTimeout(()=>{y(v)},h.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",A),A(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",A)}},[e,t,n,r,c,s,f,i]),h=>{h.currentTarget===t.current&&d({frame:h.currentTarget,key:n})}}o(
ik,"useTitleScreen");function ak({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:p,liveOwner:u,metadataScope:f,optionsOpen:h,page:g,pageLive:b,playerTarget:x,
readMetadata:y,retainingBuild:A,retainingEmulator:v,running:K}){let k=g==="emulator",[w,C]=B(()=>({id:ek(s),reload:0})),[R,M]=B(!1),[E,S]=B(null),[O,_]=B(!1),P=!!(w.id&&w.id!==yt),N=e&&P,G=Ee({queryKey:[
q,"gameBuildStatus",c,w.id,f],queryFn:o(Ke=>y(Ke,$e=>kc($e,w.id)),"queryFn"),enabled:N,refetchInterval:N&&k&&b?5e3:!1,refetchOnWindowFocus:k&&b,retry:!1}),I=G.data?.game,{games:j,shelf:$,demo:V,gameList:Y,
catalogPick:X,seedPlay:H}=rk({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||h,gamesProfile:c,metadataScope:f,readMetadata:y,selectedId:w.id});ok({emulator:v?w.id:null,inline:A?
t:null,refetchBuild:G.refetch,refetchShelf:j.refetch,isCurrentGateway:p});let W=$.isError?Ve($.error,"list your games"):null,ae=Y.find(Ke=>Ke.id===w.id),de=G.data?.code==="NO_GAME"&&!G.isFetching&&!G.
isError,ie=P&&(K||v)&&de,ke=ie||w.id===yt||!w.id?V:I?{...X??ae,...I}:X??ae??null,U=tk({frameRef:b?i:null,target:x,profile:c,selection:w,game:ke}),ee=U?null:G.isError?Ve(G.error,"read the game build"):
W;T(()=>{ie&&(C(Ke=>({id:null,reload:Ke.reload})),ve(s,pd,null))},[ie,w.id]),T(()=>{k&&U&&M(!0)},[k,U?.id]),T(()=>{k&&K&&u===null&&Et("page")},[k,K,u]),T(()=>()=>Qt("page"),[]);let{player:re,opened:Ae}=Rs(
{id:U?.id??null,reload:w.reload,game:I,queryFn:Da(U?.id,()=>!!ke&&n()),enabled:(K||v)&&R&&!!U&&b,canRequest:e&&!!ke,target:x}),fe=L(null),Ie=Bs(G.isError?null:I,re.data),J=!!(b&&Ie&&E!==Ie),oe=K&&!l&&
(R||k),Q=(oe||v)&&b&&U&&re.data?.url&&!re.isError&&!re.data.error?`${Ae}:${re.data.url}`:null,ne=!!(oe||Q)&&b&&k,ce=Sn({ctx:s,frameKey:Q,frameRef:i,onAnnotate:o(Ke=>zl(s,U,Ke,r),"onAnnotate"),visible:ne&&
!h}),he=o(()=>Ul(s,U,ce.snap,r),"ask"),qe=G.isError?null:I,Pe=hs(qe,e&&k&&b),ze=e&&k&&b&&qe?.id===U?.id&&Pe&&!Pe.thumb?qe?.id:null,se=ne&&ce.frame.ready&&!ce.frame.paused,xe=ik({ctx:s,frameKey:Q,frameRef:i,
gameId:ze,playing:se,snap:ce.snap,canUseBackend:r});return{ask:he,bridge:ce,capturesOpen:O,currentBuild:Ie,frameKey:Q,game:U,gameError:ee,gameList:Y,games:j,libraryError:W,onEmulator:k,onFrameLoad:xe,
play:o(Ke=>{Xo("page",()=>{H(Ke),C($e=>({id:Ke,reload:$e.reload+1})),ve(s,pd,Ke)}),d("emulator")},"play"),player:re,playerVisible:ne,rebuilt:J,selected:ke,setCapturesOpen:_,setDismissed:S,setEmu:C,shelf:$,
showPlayerStage:oe,stageRef:fe}}o(ak,"useStudioEmulator");var e2=["failed","running","done"];function lk({reset:e}){return e2.includes(e.phase)&&[a("style",{children:ed},"style"),a(rd,{reset:e},"dialog")]}o(lk,"ResetRun");function ck({ctx:e,flow:t}){let n=le(Bt),r=n==="setup",s=L(null);T(()=>{n===null&&Et("setup")},[n]),T(()=>()=>Qt("setup"),[]);let i=Ee({queryKey:[q,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(en,{id:yt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?i.data?.url??null:null,c=Sn({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?i.isError?a(Mn,{game:ao,player:i,onRefresh:i.refetch,refreshing:i.isFetching}):a(Pn,{ctx:e,game:ao,visible:!0,frameKey:l,frameRef:s,player:i,ready:c.frame.ready}):a(jr,{onBring:o(()=>Et("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(ck,"SetupDemo");function dk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=L(l),d=t.data?.install?.finished_at??null,p=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,u=L(null),f=L({fetching:!1,at:0,answerAt:0});T(()=>{let h=f.current;e.isFetching&&!h.fetching?h.at=Date.now():!e.isFetching&&h.fetching&&(h.answerAt=
h.at),h.fetching=!!e.isFetching},[e.isFetching]),T(()=>{let h=c.current;c.current=l,r&&h&&!l&&e.refetch?.()},[l,r]),T(()=>{if(!p||u.current===p)return;let h=Number(d)*1e3||0,g=f.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=h:!!(e.data||e.isError)&&b>=h;u.current=p,(!h||!x)&&e.refetch?.()},[p,e.isFetching]),T(()=>{let h=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!h,pollDoctor:!!h&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(dk,"useInstallVerification");var pk=o(e=>[kn[1],po[1]].includes(e.queryKey[1]),"backendQuery");async function uk(e,t,n){if(!n())return;let r=Be(),s=vf({rescan:!0}),i=o(()=>ft()===s,"current");if(await e.invalidateQueries({queryKey:[
q],predicate:pk,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,p=o(()=>i()&&wn(r,c.route,
d)&&Ad(r,c),"routeCurrent");e.prefetchQuery(Sd(l.data)),Jb(e,c,p)}e.invalidateQueries({queryKey:[q],predicate:o(c=>!pk(c)&&c.queryKey[1]!=="player","predicate")})}}o(uk,"refreshStudio");var t2=[["new","New"],["fixed","Fixed"]];function n2({release:e,dated:t}){let n=t2.map(([s,i])=>[s,i,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([s,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":s,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},s))]})}o(n2,
"Release");function ba({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(n2,{dated:t.length>1,release:n},n.version))}):null}o(
ba,"ReleaseNotes");function Ln({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[a("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,a(F,{name:"arrow-right",size:12}),a("b",{children:r})]}):null,s?a("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:a(F,{name:"close",size:16})}):null]})}o(Ln,"UpdateHead");var Fn=o(({children:e})=>a("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),hr=o(
()=>a("span",{className:"cs-upd-fill"}),"Fill");function xa({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(F,{name:"clock",size:13}),e]}):null}o(xa,"WaitLine");function ud({
update:e}){return e.queued?a(z,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(z,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(ud,"UpdateButton");function mk({update:e}){let t=L(null),{card:n,later:r}=e,s=L(r);return s.current=r,T(()=>{if(!n)return;let i=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",i,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",i,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?a("div",{className:"cs-upd-card",ref:t,children:a("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[a(Ln,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),a(ba,{releases:e.notes},"n"),a(xa,{text:e.blocked},"w"),a(Fn,{children:[a(z,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),a(hr,{},"fill"),a(ud,{update:e},"go")]},"f")]})}):
null}o(mk,"UpdateCard");function r2({step:e,waiting:t}){let n=t?.length?tc.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):tc;return a("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?a(F,{name:"check",size:13}):s===e?a(F,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}o(r2,"Steps");function o2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(o2,"Findings");var md=o((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function s2(e,t){let n={from:e.version,to:e.latest},r=a(z,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Ln,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/tc.length*100}%`}})},"bar"),a(r2,{step:e.step,waiting:e.waiting},"s"),a(Fn,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Ln,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[md(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(o2,{review:e.review},"f"):null]},"b"),a(Fn,{children:[a(z,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(hr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Ln,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:md(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
Fn,{children:[r,a(hr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Ln,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:md(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),a(xa,{text:e.blocked},"w"),a(Fn,{children:[r,a(hr,{},"fill"),a(z,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
a(Ln,{title:"Almost done",onClose:t},"h"),a("div",{className:"cs-upd-body",children:md(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
a(Fn,{children:[a(hr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[a(Ln,{title:"You’re on",accent:e.version,onClose:t},"h"),a(ba,{releases:e.
installedNotes},"n"),a(Fn,{children:[m("span",{className:"cs-upd-ok",children:[a(F,{name:"check",size:13}),"Ready to use"]},"ok"),a(hr,{},"fill"),a(z,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[a(Ln,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),a(ba,{releases:e.notes},"n"),e.notes.length?null:m(z,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",a(F,{name:"link-external",size:12})]},"new"),a(xa,{text:e.blocked},"w"),a(Fn,{children:[a(z,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),a(hr,{},"fill"),a(ud,{update:e},"go")]},"f")]}}o(s2,"content");var i2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function fk({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",i=o(()=>r(!1),"close"),l=L(null),c=t&&!(n==="idle"&&!e.ready);return T(()=>{if(!c)return;let d=document.activeElement,p=o(()=>[...l.current?.
querySelectorAll(i2)??[]],"inside");(p()[0]??l.current)?.focus();let u=o(f=>{if(f.key!=="Tab")return;let h=p();if(!h.length){f.preventDefault();return}let g=h.indexOf(document.activeElement),b=f.shiftKey?
g<=0?h.length-1:g-1:g===-1||g===h.length-1?0:g+1;f.preventDefault(),h[b].focus()},"tab");return window.addEventListener("keydown",u,!0),()=>{window.removeEventListener("keydown",u,!0),d?.focus?.()}},[
c]),T(()=>{if(!c||!s)return;let d=o(p=>{p.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?a("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&i()},"onPointerDown"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:s2(e,s?i:null)})}):null}o(fk,"UpdateDialog");function hk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:i,busy:l,phase:c,sampledAt:d,confirmInstallIdle:p,queryClient:u}){let f=L(null),[h,g]=B(0);return T(()=>{!e||!t||!n||!r||!s||i||l.
current||c!=="idle"||f.current===r||(f.current=r,l.current=!0,nn(!0),(async()=>{let b=null;try{if(await p()){f.current=null;return}b=[q,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[q]:null}catch{f.current=null}finally{l.current=!1,nn(!1),g(x=>x+1),b&&u.invalidateQueries({queryKey:b})}})())},[t,n,r,d,i,c,e,s]),h}o(hk,"useMaintenance");function gk(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(gk,"parts");function bk(e,t){let[n,r]=[gk(e),gk(t)];if(!n||!r)return!1;let s=n.findIndex(
(i,l)=>i!==r[l]);return s!==-1&&n[s]>r[s]}o(bk,"isNewer");function gm(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>bk(r.version,t)&&(!n||!bk(r.version,n)))}o(gm,"releasesBetween");var fd=30*6e4,a2=15*6e4,l2=5e3,c2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),xk="updateLater";function bm(e){let t=je(e,mn);return t&&typeof t=="\
object"?t:null}o(bm,"pendingUpdate");function d2(e){let t=je(e,Hr);return t&&ve(e,Hr,null),t&&Date.now()-Number(t.at??0)<a2?t:null}o(d2,"takeMarker");function p2(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(p2,"queuedSentence");var xm={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function yk({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:i,
maintain:l}){let c=Fe(),d=t.data?.plugin?.installed_in??null,p=d&&!d.linked?d.profile??null:null,u=t.data?.plugin?.version??null,f=Ee({queryKey:[q,"plugin-update",p],queryFn:o(async()=>{let U=await iu(
d);return U?{target:U,row:By(await Xt(U,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!p,refetchInterval:fd,staleTime:fd/2,refetchOnWindowFocus:!1,retry:!1}),h=Ee(
{queryKey:[q,"releases"],queryFn:o(async()=>(await Ft(hf,{},3e4)).data,"queryFn"),enabled:n&&!!p,refetchInterval:fd,staleTime:fd/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=B(()=>{let U=d2(e);if(U)return{
phase:U.restart?"restart":"done",step:0,announce:!!U.restart,restartFor:"hermes",from:U.from??null};let ee=bm(e);return ee?{phase:"partial",step:0,error:ee.error??null}:{phase:"idle",step:0}}),[x,y]=B(
()=>g.phase==="done"),[A,v]=B(()=>je(e,xk)),K=!!t.data?.restart_needed,k=L(!1),w=L({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);T(()=>{g.announce&&D.notify({kind:"\
warning",message:`hermretro was updated. ${xm.hermes} to finish loading it.`})},[]);let R=f.data?.row??null,M=f.data?.target??null,E=h.data?.ok?h.data.releases:[],S=gm(E,u),O=S[0]?.version??null,_=!!M&&
(R?.update_available===!0||S.length>0&&!!R&&!R.pinned_sha),P=R?.update_target??null,N=!!(A&&(O&&A.version===O||P&&A.target===P||!O&&!P&&A.version===null)),G=n&&K&&!!d&&!d.linked,I=Ee({queryKey:[q,"upd\
ate-busy"],queryFn:o(async()=>fn(await nc(C)),"queryFn"),enabled:n&&(_&&g.phase==="idle"||g.phase==="partial"||G),refetchInterval:l2,retry:!1}),j=g.raced&&(I.dataUpdatedAt??0)>g.racedAt,$=!j&&g.raced||
(Array.isArray(I.data)?I.data:[]);T(()=>{j&&b(U=>({...U,raced:void 0,racedAt:void 0}))},[j]);let V=o(U=>r?c2(U):s||($.length?Gs($,U):null),"blockedFor"),Y=V("update"),X=hk({maintain:l,running:n,ready:_,
revision:P??O,blocked:Y,busy:k,phase:g.phase,enabled:!K&&t.data?.auto_update&&!d?.linked&&!R?.pinned_sha&&Array.isArray(I.data),sampledAt:I.dataUpdatedAt,confirmInstallIdle:i,queryClient:c}),H=o(()=>{
let U={version:O,target:P};v(U),ve(e,xk,U)},"later"),W=o(async(U={})=>{if(k.current||!M)return;if(y(!0),Y){s||b(fe=>({...fe,queued:U}));return}k.current=!0,nn(!0),b({phase:"updating",step:0});let ee=!!bm(
e),re;try{let fe=null;try{fe=await nc(C)}catch(Ie){re={kind:"failed",error:`Could not reach the hermretro profile (${String(Ie?.message??Ie)})`}}re??=await oc({install:M,studio:fe,options:U,resume:ee,
busy:o(()=>fn(fe),"busy"),confirmInstallIdle:i,onStep:o(Ie=>b(J=>({...J,step:Ie})),"onStep"),onWaiting:o(Ie=>b(J=>({...J,waiting:Ie})),"onWaiting"),installed:o(()=>ve(e,mn,{at:Date.now(),error:null}),
"installed"),refused:o(()=>ve(e,mn,null),"refused"),remember:o(Ie=>{ve(e,mn,null),ve(e,Hr,{...Ie,from:u})},"remember")})}finally{k.current=!1,nn(!1)}c.invalidateQueries({queryKey:[q]}),re.kind==="part\
ial"||bm(e)&&["failed","blocked"].includes(re.kind)?(ve(e,mn,{at:Date.now(),error:re.error??null}),b({phase:"partial",step:0,error:re.error??null})):re.kind==="updated"?b({phase:re.restart||!re.pageRefreshed?
"restart":"done",step:2,restartFor:re.restart?"hermes":"app",from:u}):re.kind==="current"?(b({phase:"idle",step:0}),y(!1),H(),D.notify({kind:"success",message:"hermretro is already up to date."})):re.
kind==="busy"?b(fe=>({phase:ee?"partial":"idle",step:0,error:ee?fe.error??null:null,queued:ee?!1:U,raced:re.chats,racedAt:I.dataUpdatedAt??0})):re.kind==="review"?b({phase:"review",step:0,review:re}):
b({phase:"failed",step:0,error:re.error})},"start"),ae=o(async()=>{if(k.current)return;k.current=!0,nn(!0),b({phase:"updating",step:1});let U;try{let ee=null;try{let Ae=Be();ee=await nc(C)??{...Ae.discovery.
selection,owner:Ae}}catch(Ae){U={kind:"failed",error:`Could not reach the hermretro profile (${String(Ae?.message??Ae)})`}}let re=await iu(d);!U&&!re&&p&&p!==Ce&&(U={kind:"failed",error:`Could not rea\
ch the ${p} profile, where hermretro is installed`}),U??=await sc({install:re,studio:ee,busy:o(()=>fn(ee),"busy"),confirmInstallIdle:i,loadedNow:o(()=>ve(e,Hr,{result:"updated",restart:!1,at:Date.now(),
from:u}),"loadedNow")})}finally{k.current=!1,nn(!1)}(U.kind!=="reloaded"||!U.pageRefreshed)&&ve(e,Hr,null),U.kind==="busy"?(w.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):U.kind==="fa\
iled"?b({phase:"partial",step:0,error:U.error,reloadOnly:!0}):b({phase:U.kind==="reloaded"&&U.pageRefreshed?"done":"restart",step:2,restartFor:U.kind==="restart"?"hermes":"app",from:u}),c.invalidateQueries(
{queryKey:[q]})},"reload"),de=G&&["idle","failed"].includes(g.phase)&&Array.isArray(I.data)&&(I.dataUpdatedAt??0)>w.current.after&&!V("reload");T(()=>{K||(w.current={tried:!1,after:-1})},[K]),T(()=>{de&&
!w.current.tried&&!k.current&&(w.current={...w.current,tried:!0},ae())},[de,X]),T(()=>{g.queued&&g.phase==="idle"&&!Y&&!k.current&&W(g.queued)},[g.queued,g.phase,Y]);let ie=g.phase,ke=o(()=>b(U=>U.phase===
"done"?{phase:"idle",step:0}:U),"finished");return{visible:ie!=="idle"||_,ready:_,card:_&&ie==="idle"&&!g.queued&&!x&&!N,checked:!!R,linked:!!d?.linked,phase:ie,step:g.step,blocked:g.queued&&Y&&!s?p2(
$,r):Y,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:u,latest:O,notes:S,installedNotes:g.from?gm(E,g.from,u):E.filter(U=>U.version===u),restartAdvice:xm[g.
restartFor]??xm.hermes,open:x,setOpen:o(U=>{y(U),U||ke()},"setOpen"),start:o(()=>{W()},"start"),finish:o(()=>{g.reloadOnly?ae():W()},"finish"),agree:o(()=>{W(g.review?.retry??{})},"agree"),cancel:o(()=>{
b({phase:"idle",step:0}),y(!1)},"cancel"),later:H,whatsNew:o(()=>{e.os?.openExternal?.(Cs.releases)},"whatsNew"),openPlugins:o(()=>D.navigate(Qo),"openPlugins")}}o(yk,"usePluginUpdate");function ym(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?zf():null}}o(ym,"pageVisit");function vk({ctx:e}){let[t,n]=B({fast:!0,pollDoctor:!1}),
r=fu(e),s=Pf({...t,enabled:r.state==="ready"||!!r.buildReady,checkTools:!r.buildReady});return a(Gi.Provider,{value:s.backend==="ok",children:a(Ia.Provider,{value:s.canOpenPlayer,children:a(u2,{ctx:e,
backendState:s,setPolling:n,flow:r})})})}o(vk,"StudioPage");function u2({ctx:e,backendState:t,setPolling:n,flow:r}){let s=Fe(),[i,l]=Wi(e),[c,d]=B(()=>{let ye=je(e,"page","build");return ym(om(ye)?ye:
"build",0)}),p=c.page,{backend:u,canOpenPlayer:f,doctor:h,gateway:g,isCurrentGateway:b,status:x,statusKey:y}=t,A=x.isFetching||h.isFetching,v=u==="ok",K=qi({backend:u,doctor:h,memory:i,status:x}),k=ft(),
w=v?x.data.via_profile??null:null,C=v?!w&&!!x.data.profile?.is_studio:null;ue(()=>{C!==null&&kf(k,C)},[k,C]);let R=L(null);(R.current===null||x.data&&!x.isFetching)&&(R.current=u1(x.data));let M=g1(R.
current),E=M.find(ye=>ye.id===p)??M[0],S=E.id,O=pe(()=>S===p?c:ym(S,c.visit+1),[S,p,c]);ue(()=>{v&&O!==c&&d(ye=>ye===c?O:ye)},[v,O,c]);let{buildSelection:_,buildPending:P,buildPlayer:N,visit:G}=O,I=Me(
ye=>{d(Je=>Je.page==="build"&&Je.visit===G?ye(Je):Je)},[G]),j=Me(ye=>{I(Je=>Je.buildSelection===ye?Je:{...Je,buildSelection:ye})},[I]),$=o(ye=>{I(Je=>({...Je,buildPending:ye(Je.buildPending)}))},"chan\
geBuildPending"),V=!!x.data?.hardware_enabled,Y=v&&(!!h.data||h.isError),[X,H]=B(null),W=L(null),ae=!!X&&X.session===r.data?.session&&X.installation===r.data.installation&&X.owner===r.binding?.owner&&
X.revision===r.binding.revision,de=Yi(r.data)&&(!r.buildReady||ae)||ae&&r.data.state==="ready"&&r.data.studio_route||r.arrived&&u==="checking";T(()=>{X&&(!ae||!de)&&H(null)},[X,ae,de]);let ie=de||r.state!==
"ready"&&!r.buildReady&&!r.reconciling,ke=ae?"emulator":"build",U=K.find(ye=>ye.id==="toolchain"),ee=v&&U?.state==="todo",re=r.state==="ready"&&v,Ae=eu({ctx:e,enabled:re,polling:re&&ee}),fe=yk({ctx:e,
installing:Ae.starting||Ae.busy,installError:Ae.updateBlock,confirmInstallIdle:Ae.confirmIdle,maintain:r.request,running:re,status:x}),Ie=er(v?gt:null);dk({doctor:h,install:Ae,setPolling:n,studioActive:re,
toolchainStep:U});let J=o((ye,Je=null)=>{if(!M.some(so=>so.id===ye))return;let Vs=o(()=>{d(so=>ye===so.page&&Je===null?so:ym(ye,so.visit+1,Je)),ve(e,"page",ye)},"visitPage");N&&(ye!==p||Je!==null)?N.leave(
Vs):Vs()},"go"),oe=L(J);oe.current=J,T(()=>_f((ye,Je)=>oe.current(ye,Je)),[]);let Q=L(null);ue(()=>{if(!r.arrived)return;let ye="buildHandoff:"+r.data.installation,Je=r.data.session;Q.current===ye+Je||
je(e,ye)===Je||(Q.current=ye+Je,ve(e,"buildSelected","new"),ve(e,ye,Je),oe.current("build","new"))},[e,r.arrived,r.data?.installation,r.data?.session]);let ne=o(()=>uk(s,x,b),"refresh"),ce=o(()=>{l({hardwareWanted:!0}),
D.navigate(Yo)},"setUpDevice"),he=nk({backend:u,canOpenPlayer:f,status:x,page:S,buildPlayer:N}),{pageLive:qe,frameRef:Pe,readMetadata:ze,retainingBuild:se,actionsReady:xe,canUseBackend:De,canHandoff:Ke,
canMovePlayer:$e}=he,[Ze,Oe]=B(!1),He=String(le(Pa).id),gr=od(e),xn=tu({canUseBackend:De,ready:xe,scope:he.metadataScope,onSignedIn:ne}),nt=hu(e,gu,Oa(x.data?.doctorTarget?.route??null,f)),Re=ak({...he,
canOpenPlayer:f,ctx:e,gated:ie,go:J,isCurrentGateway:b,optionsOpen:Ze,page:S,running:v}),jn=se||!v&&Re.playerVisible,Ut={ambientStudio:!!C,draftFocus:W,preparing:de?r.data:null,ctx:e,page:S,go:J,refresh:ne,
refreshing:A,backend:u,doctor:h,gateway:g,status:x,viaProfile:w,install:Ae,pluginUpdate:fe,hardwareOn:V,setUpDevice:ce,buildSelection:_,buildPending:P,buildPlayer:N,retainingBuild:se,changeBuildPending:$,
selectBuild:j,games:Re.shelf,gameList:Re.gameList,libraryError:Re.libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[q,"games"]})},"gamesChanged"),play:Re.play,player:{game:Re.game,gameError:Re.
gameError,query:Re.player,focused:Re.bridge.focused,rebuilt:Re.rebuilt,capturesOpen:Re.capturesOpen,ask:Re.ask,fullScreen:o(()=>{Re.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScree\
n"),later:o(()=>Re.setDismissed(Re.currentBuild),"later"),reload:o(()=>Re.setEmu(ye=>({id:Re.game.id,reload:ye.reload+1})),"reload"),refresh:o(()=>{ne(),Re.setEmu(ye=>({id:ye.id,reload:ye.reload+1}))},
"refresh"),toggleCaptures:o(()=>Re.setCapturesOpen(ye=>!ye),"toggleCaptures")}},Wt=!ie&&(v||jn),zo=v?null:a(D1,{backend:u,gateway:g,onRefresh:ne,refreshing:A,status:x},"off"),ya=Wt?a(zr.Provider,{value:{
key:he.playerTarget,actionsReady:xe,canUseBackend:De},children:a(hm,{page:E,shell:Ut},S)},"page"):de?ae?a(ck,{flow:r,ctx:e},r.data.session):a(hm,{page:om("build"),shell:Ut},"draft"):ie?a(uu,{flow:r,ctx:e},
"first-run"):zo,Uo=de?ae?"flush":"build":ie?"cs-fr-pad":Wt?E.pad??null:null,Wo=re&&Y&&!ie?K.find(ye=>!ye.hardware&&!ye.complete):null,va=Wt&&E.OverPlayer?a(E.OverPlayer,{shell:Ut},"over"):null,br=Re.showPlayerStage||
Re.frameKey?qe?a(Pn,{ctx:e,frameKey:Re.frameKey,frameRef:Pe,game:Re.game,gameError:Re.gameError,onLoad:Re.onFrameLoad,player:Re.player,ready:Re.bridge.frame.ready,stageRef:Re.stageRef,visible:Re.playerVisible,
over:va},"player"):Re.onEmulator?a(jr,{onBring:o(()=>Et("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a(Sm,{className:"h-full",style:{height:"100%"},children:m("div",{
className:"cs-page","data-page":de?ke:S,inert:r.reconciling||void 0,style:{visibility:r.reconciling?"hidden":void 0,"--cs-hermes":`url("${C1.hermes}")`,"--cs-cart":Ie?`url("${Ie.cart}")`:void 0},children:[
a(Dc,{},"style"),!ie&&a(mk,{update:fe},"update-card"),!ie&&a(fk,{update:fe},"update-dialog"),a(lk,{reset:gr},"reset-run"),de?a(fm,{pages:M.filter(ye=>["build","games","emulator"].includes(ye.id)),nav:{
page:ke},options:{open:!1},progress:a(su,{flow:r,onBuild:ae?()=>H(null):null},r.data.operation),onGo:o(ye=>H(ye==="emulator"?{session:r.data.session,installation:r.data.installation,owner:r.binding.owner,
revision:r.binding.revision}:null),"onGo")},"early-nav"):ie?null:a(fm,{nav:{page:S,playing:!!(br&&Re.game&&Re.player.data?.url)},onGo:o(ye=>{Oe(!1),J(ye)},"onGo"),onRefresh:ne,progress:r.buildReady?a(
su,{flow:r},r.data.operation):null,options:{open:Ze,toggle:o(()=>Oe(ye=>!ye),"toggle")},pages:M,update:fe,viaProfile:w},"nav"),m("div",{className:["cs-pad",Uo,!ie&&Ze?"cs-opt-open":null].filter(Boolean).
join(" "),children:[a(P1,{ctx:e},"background"),!ie&&Ze?a(Z1,{ctx:e,onClose:o(()=>Oe(!1),"onClose"),studio:{games:Re.gameList,read:ze,ready:xe,scope:he.metadataScope,status:x.data,statusKey:y,steps:K,updateSetup:l,
deviceSoftware:nt,reset:gr}},He):null,Wo?a(nu,{step:Wo,profile:x.data?.profile,signIn:xn},"repair"):null,ya,ie?null:br,!ie&&Uo&&Ke&&Re.selected&&E.BelowPlayer?a(E.BelowPlayer,{shell:Ut,canMovePlayer:$e},
"side"):null,!ie&&jn?zo:null,Uo?null:a(Nb,{ctx:e},"foot")]},"pad")]})})}o(u2,"StudioContents");var eae={id:q,name:"hermretro",register(e){Mf(e),b1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>a(E1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:km,data:{
path:Ho},render:o(()=>a(vk,{ctx:e}),"render")},{id:"nav",area:Km,order:60,data:{codicon:"game",label:"HermRetro",path:Ho}},{id:"open",area:wm,data:{id:`${q}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>D.navigate(Ho),"run")}}])}};export{eae as default};
