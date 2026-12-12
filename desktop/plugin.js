/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 f22406700f395d14769dd4d7e9e95dcbce55bc9e519ff8664457f41fb715ad1e
 * body: sha256 5ca768d91a002d00747a90f3bdf81bc90853963a85c2565dd7ba265b16f86020
 */
var Hk=Object.defineProperty;var o=(e,t)=>Hk(e,"name",{value:t,configurable:!0});import{atom as ye,Button as U,Codicon as D,CopyButton as Xo,Dialog as ct,DialogContent as dt,DialogFooter as zt,DialogHeader as ot,DialogTitle as st,host as O,Input as Ra,ListRow as Im,MessageTextContent as li,
PALETTE_AREA as Dm,randomUuid as Vn,ROUTES_AREA as Om,SandboxedFrame as Gm,ScrollArea as Lm,SegmentedControl as Fm,SIDEBAR_NAV_AREA as zm,Tip as Ct,useQuery as Se,useQueryClient as ze,useTheme as jm,useValue as ce}from"@hermes/plugin-sdk";
import{createContext as Rt,createElement as aR,memo as Nr,useCallback as Me,useContext as Ye,useEffect as T,useId as Ma,useLayoutEffect as pe,useMemo as ue,useRef as L,useState as N,useSyncExternalStore as Um}from"react";
import{Fragment as We,jsx as i,jsxs as m}from"react/jsx-runtime";function Yk(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,s,a){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${s}: one page owns each event`);e.set(r,{owner:s,doc:a})},declared:o(()=>new Map(e),"declared"),on(r,s){n(r);let a=t.
get(r)??new Set;return t.set(r,a),a.add(s),()=>a.delete(s)},emit(r,s){n(r);for(let a of[...t.get(r)??[]])try{a(s)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}o(Yk,"createEv\
ents");var ci=Yk(),Zo=o((e,t)=>ci.on(e,t),"on"),Jn=o((e,t)=>ci.emit(e,t),"emit");function Bn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return o(t,"stopAll"),(n,r)=>{let s=e,a=[];e=
a,s&&t(s);let l=o(()=>e===a,"active");return n.onDispose?.(()=>{l()&&(e=null,t(a),r?.())}),{active:l,add(c){typeof c=="function"&&a.push(c)}}}}o(Bn,"createRegistration");var Y="hermretro",es="/hermretro",kt="demo",bo={id:kt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Te="hermretro",Wm=`hermes plugins enable ${Y}`,ts=`/settings?tab=plugins&agent=${Y}&profi\
le=${Te}`,Pa="/settings?tab=providers",ns=`/capabilities?tab=plugins&plugin=${Y}`,Ke="HermRetro";function _a(e="accounts",t=Te,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:provid\
ers",agentProfile:t,pview:e});return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}o(_a,"providerSettings");var be=Object.freeze({asset:`plugin.${Y}.asset`,asset_info:`plugin.${Y}.asset_info`,asset_restore:`plugin.${Y}.asset_restore`,assets:`plugin.${Y}.assets`,benchmark:`plugin.${Y}.benchmark`,benchmark_batch_delete:`\
plugin.${Y}.benchmark_batch_delete`,benchmark_compare:`plugin.${Y}.benchmark_compare`,benchmark_cover:`plugin.${Y}.benchmark_cover`,benchmark_export:`plugin.${Y}.benchmark_export`,benchmark_keep:`plug\
in.${Y}.benchmark_keep`,benchmark_lineup_delete:`plugin.${Y}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${Y}.benchmark_lineup_save`,benchmark_play:`plugin.${Y}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${Y}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${Y}.benchmark_prompt_save`,benchmark_rate:`plugin.${Y}.benchmark_rate`,benchmark_run:`plugin.${Y}.benchmark_run`,benchmark_run_start:`\
plugin.${Y}.benchmark_run_start`,benchmark_run_stop:`plugin.${Y}.benchmark_run_stop`,benchmark_runs:`plugin.${Y}.benchmark_runs`,benchmark_setup_save:`plugin.${Y}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${Y}.benchmark_timeline`,benchmark_transcript:`plugin.${Y}.benchmark_transcript`,build:`plugin.${Y}.build`,build_restore:`plugin.${Y}.build_restore`,builds:`plugin.${Y}.builds`,capture_image:`p\
lugin.${Y}.capture_image`,captures:`plugin.${Y}.captures`,device_install:`plugin.${Y}.device_install`,doctor:`plugin.${Y}.doctor`,first_run:`plugin.${Y}.first_run`,game_build_status:`plugin.${Y}.game_\
build_status`,game_check_updates:`plugin.${Y}.game_check_updates`,game_contributions:`plugin.${Y}.game_contributions`,game_delete:`plugin.${Y}.game_delete`,game_go_back:`plugin.${Y}.game_go_back`,game_image:`\
plugin.${Y}.game_image`,game_inspect:`plugin.${Y}.game_inspect`,game_install:`plugin.${Y}.game_install`,game_jobs:`plugin.${Y}.game_jobs`,game_share:`plugin.${Y}.game_share`,game_share_setup:`plugin.${Y}\
.game_share_setup`,game_thumb:`plugin.${Y}.game_thumb`,game_update:`plugin.${Y}.game_update`,game_updates:`plugin.${Y}.game_updates`,games:`plugin.${Y}.games`,install:`plugin.${Y}.install`,page_art:`p\
lugin.${Y}.page_art`,player:`plugin.${Y}.player`,plugin_setting:`plugin.${Y}.plugin_setting`,presentations:`plugin.${Y}.presentations`,releases:`plugin.${Y}.releases`,remove_tools:`plugin.${Y}.remove_\
tools`,reset:`plugin.${Y}.reset`,reset_plan:`plugin.${Y}.reset_plan`,skins_folder:`plugin.${Y}.skins_folder`,status:`plugin.${Y}.status`,studio_claude_sign_in:`plugin.${Y}.studio_claude_sign_in`,studio_profile:`\
plugin.${Y}.studio_profile`}),qm=be.asset,$m=be.asset_info,Hm=be.asset_restore,Ym=be.assets,Qm=be.benchmark,Vm=be.benchmark_batch_delete,Jm=be.benchmark_compare,Xm=be.benchmark_cover,Zm=be.benchmark_export,
ef=be.benchmark_keep,tf=be.benchmark_lineup_delete,nf=be.benchmark_lineup_save,rf=be.benchmark_play,of=be.benchmark_prompt_delete,sf=be.benchmark_prompt_save,af=be.benchmark_rate,lf=be.benchmark_run,Ta=be.
benchmark_run_start,cf=be.benchmark_run_stop,df=be.benchmark_runs,uf=be.benchmark_setup_save,pf=be.benchmark_timeline,Nd=be.benchmark_transcript,mf=be.build,ff=be.build_restore,hf=be.builds,gf=be.capture_image,
bf=be.captures,xf=be.device_install,di=be.doctor,Xn=be.first_run,yf=be.game_build_status,vf=be.game_check_updates,xo=be.game_contributions,ui=be.game_delete,wf=be.game_go_back,kf=be.game_image,Zn=be.game_inspect,
pi=be.game_install,Af=be.game_jobs,mi=be.game_share,un=be.game_share_setup,Sf=be.game_thumb,Bd=be.game_update,fR=be.game_updates,Ef=be.games,er=be.install,Cf=be.page_art,pn=be.player,Kf=be.plugin_setting,
Ia=be.presentations,Nf=be.releases,fi=be.remove_tools,Bf=be.reset,Rd=be.reset_plan,Rf=be.skins_folder,Mt=be.status,hi=be.studio_claude_sign_in,Da=be.studio_profile;var Qk=Bn(),yo,Vk=0,Oa,jt=ye(0),Ga=ye(0),rs=new Map,tr=new Map;function Mf(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}o(Mf,"newDiscovery");function os(){try{
return O.state.profile?.get?.()??null}catch{return null}}o(os,"activeProfile");var tn=o(()=>O.activeConnectionId?.()??O.state.connectionId?.get()??null,"ambientConnection");function Ie(){let e=tn(),t=os();
if(yo?.connectionId!==e||yo?.profile!==t){let n=yo,r=JSON.stringify([e,t]);if(n){let s=n.discovery.selection;n.connectionId&&s?.route?.connectionId===n.connectionId?rs.set(n.key,s):rs.delete(n.key)}yo=
{connectionId:e,profile:t,key:r,id:++Vk,stamp:Symbol(),discovery:Mf(rs.get(r))},n&&Oa?.(n)}return yo}o(Ie,"routingVisit");var za={get:Ie,listen(e){let t=O.state.connectionId?.listen?.(e),n=O.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Pf(e,t){Oa=t;let n=Qk(e,()=>{let r=yo;yo=void 0,Oa=void 0,rs.clear();for(let{pending:s}of tr.values())for(let a of s)a();tr.clear(),r&&t(r)});n.add(O.state.
connectionId?.listen?.(Ie)),n.add(O.state.profile?.listen?.(Ie))}o(Pf,"watchRouting");var gt=o(()=>Ie().discovery,"currentRouting");function _f({owner:e=Ie(),rescan:t=!1}={}){if(e!==Ie())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Mf(null,t?0:r,n),Oa?.(e),e.discovery}o(_f,"forgetRoute");var Md=o((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),La=o((e,t)=>Md(t?.connectionId??
e.connectionId,tt(t)??e.profile),"targetRouteKey"),Fa=o((e,t)=>(tr.get(e)?.deletedAt??0)>t,"deletedAfter"),Mn=o((e,t,n=0)=>!Fa(La(e,t),n),"routeStillPresent");async function Pd(e,t,n={},r,s=jt.get()){
let a=La(e,t),l=o(()=>!Fa(a,s),"stillPresent");if(!l())return{stillPresent:l,revision:s};let c=tr.get(a)??{deletedAt:0,pending:new Set};tr.set(a,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let h=t?O.requestProfile(t,Mt,n,r):O.request(Mt,n,r);p=await Promise.race([h,d])}catch(h){if(l())throw h}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&tr.get(a)===c&&tr.delete(
a)}return{data:p,stillPresent:l,revision:s}}o(Pd,"readRouteStatus");function Tf(e,t){let n=Ie(),r=Md(t?.connectionId??e.connectionId,tt(t)??Te),s=tr.get(r)??{deletedAt:0,pending:new Set};s.deletedAt=jt.
get()+1,tr.set(r,s);let a=o((c,d)=>c?.route&&Md(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of rs)a(d)&&rs.delete(c);let l=n.discovery;a(l.selection,n.connectionId)&&(l.selection=null),
l.scannedAt=0;for(let c of s.pending)c();jt.set(s.deletedAt)}o(Tf,"forgetDeletedStudio");var Rn=class extends Error{static{o(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is \
not set up. Open HermRetro to repair it."),this.code="STUDIO_PROFILE_MISSING"}};function If(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ga.set(Ga.get()+1))}o(If,"setAmbientStudio");function bt(){
let{selection:e,ambientStudio:t}=gt();return e?.profile===Te?e:t||os()===Te?{route:null,profile:null}:null}o(bt,"studioTarget");var Df=3e4;function tt(e){return typeof e=="string"?e:e?.targetProfile??
e?.profile??null}o(tt,"routeProfile");async function Jk(e,t){if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return[];let n=await O.profileRoutes().catch(()=>[])??[];if(!t())
return[];let r=o(s=>+(tt(s)===Te)*2+ +(!!e.connectionId&&s?.connectionId===e.connectionId),"rank");return[...n].sort((s,a)=>r(a)-r(s))}o(Jk,"profileRoutes");async function*Of(e,t,n){let r=jt.get(),s=new Set;
for(;t();){let a=jt.get(),l=await Jk(e,t),c=n?l.filter(d=>tt(d)===Te):l.filter(d=>(d?.profile??tt(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);for(let d of c){if(!t())
return;let u=La(e,d);if(!s.has(u)){s.add(u);try{let{data:p,stillPresent:h}=await Pd(e,d,{},void 0,r),f=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;h()&&f&&(yield{data:p,route:d,profile:tt(
d),stillPresent:h,revision:r})}catch{}if(n&&!Fa(u,r))return}}if(!c.some(d=>Fa(La(e,d),a)))return}}o(Of,"probeRoutes");async function _d(e){let{value:t}=await e.next();if(!t)return null;let n;return{...t,
resume:o(()=>n??=_d(e),"resume")}}o(_d,"nextCandidate");function Gf(e,t){return _d(Of(e,t,!1))}o(Gf,"findRoute");function Lf(e,t){return _d(Of(e,t,!0))}o(Lf,"readStudioRoute");var Wa=Rt(()=>!0);function ve(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}o(ve,"describeRequestError");var Ff=ye(
null);function jf(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:os(),connectionId:tn()}}o(jf,"backendTarget");async function Td(e,t,n,r,s=null,a=null){let l=jf(
s,a);return t===Mt?{...await Pd(e,s,n,r),profile:a,target:l}:{data:s?await O.requestProfile(s,t,n,r):await O.request(t,n,r),profile:a,target:l}}o(Td,"requestBackend");function Ut(e,t={},n){let r=Ie(),
s=r.discovery;return Uf(r,s,()=>gt()===s,e,t,n)}o(Ut,"callBackend");function zf(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}o(zf,"keepFallbackProbe");async function Xk(e,t,n,r){for(;!t.
selection?.route&&n();){if(!t.scan){if(Date.now()-t.scannedAt<Df)return;t.scannedAt=Date.now(),zf(t,Gf(e,()=>gt()===t))}let s=t.scan,a=await s;if(!n()||!a||!t.scan)return;if(t.scan===s){if(!a.stillPresent()){
zf(t,a.resume());continue}t.selection===r&&(t.scan=null,t.selection={route:a.route,profile:a.profile});return}}}o(Xk,"discoverFallback");async function Uf(e,t,n,r,s,a){let l=t.selection;if(l?.profile===
Te)try{return await Td(e,r,s,a,l.route,l.profile)}catch(d){if(!ve(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await Td(e,r,s,a);return n()&&d.stillPresent?.()!==
!1&&(t.selection===c&&(t.selection=null),r===Mt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!ve(d).notLoaded||!n()||!t.selection?.route&&(await Xk(e,t,n,c),!n()))throw d;let u=t.selection;
if(!u?.route)throw d;try{return await Td(e,r,s,a,u.route,u.profile)}catch(p){throw ve(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}o(Uf,"callDiscoveredBackend");async function Zk(e,t,n){
let{data:r,profile:s,target:a,stillPresent:l,revision:c}=await Uf(e,t,n,Mt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Te){
let u=t.adoption??={first:Lf(e,()=>gt()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())
return null;if(p?.stillPresent()&&(t.selection?.profile!==Te&&(t.scan=null,t.selection={route:p.route,profile:Te}),t.selection.route===p.route))return{data:{...p.data,via_profile:Te,doctorTarget:jf(p.
route,Te)},stillPresent:p.stillPresent,revision:p.revision}}let d=s?{...r,via_profile:s}:r;return{data:d?.ok?{...d,doctorTarget:a}:d,stillPresent:l,revision:c}}o(Zk,"fetchStatus");var Pn=[Y,"status"],
vo=[Y,"doctor"],eA=Bn(),ja;function Id(e,t){return!t?.doctorTarget||Mn(e,t.doctorTarget.route,t.routeRevision)}o(Id,"statusTargetPresent");function Dd(e,t){let n=e.discovery.selection;return n?.route?
!!t.route&&t.profile===n.profile&&(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}o(Dd,"statusMatchesSelectio\
n");function Wf(e){Pf(e,n=>{ja?.cancelQueries({queryKey:Pn,predicate:o(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),eA(e,()=>{ja=void 0}).add(jt.listen(()=>{ja?.invalidateQueries(
{queryKey:Pn,predicate:o(({queryKey:n,state:r})=>!Id({profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}o(Wf,"startBackend");function Ua({client:e,queryKey:t,signal:n}){n.aborted||
e.cancelQueries({queryKey:t,exact:!0})}o(Ua,"cancelQuery");async function tA(e,t,n){let r=Ie();if(r.profile!==t||r.connectionId!==n)return Ua(e),null;let s=r.discovery,a=e.client.getQueryCache?.().find?.(
{queryKey:e.queryKey,exact:!0}),l=a?.promise,c=o(()=>gt()===s&&(!l||a.promise===l&&a.state.fetchStatus==="fetching"),"current");for(;c();){let d=await Zk(r,s,c);if(!c()||!d)return null;if(d.stillPresent())
return d.data?.ok?(s.ambientStudio=!(d.data.via_profile??null)&&!!d.data.profile?.is_studio,{...d.data,routeVisit:r.stamp,routeRevision:d.revision}):d.data}return null}o(tA,"fetchStatusForQuery");async function gi(e,t,n){
if(!t())return Ua(e),null;try{let r=await n();return t()?r:null}finally{t()||Ua(e)}}o(gi,"fetchWhileCurrent");async function nA(e,t){if(e?.route)return O.requestProfile(e.route,di,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return gi(t,()=>e.profile===os()&&e.connectionId===tn(),()=>O.request(di,{},6e4))}o(nA,"fetchDoctor");function Od(e,t=os()){let n=e?.doctorTarget;return{queryKey:[
...vo,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:o(r=>nA(n,r),"queryFn"),staleTime:o(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}o(Od,"doctorQueryOptions");function rA(e,t,n){let r=o(({state:a})=>Math.max(a.dataUpdatedAt,a.errorUpdatedAt),
"settled"),s=e.getQueryCache().findAll({queryKey:Pn}).filter(({queryKey:a})=>a[3]===t&&a[4]===n).sort((a,l)=>r(l)-r(a))[0]?.state;return s?.status==="success"&&s.data?.ok?s.data:void 0}o(rA,"lastStatu\
s");function qf({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0}){let s=ze();T(()=>{ja=s},[s]);let a=ce(O.state.gateway);ce(O.state.connectionId??Ff),ce(O.state.profile??Ff),ce(jt);let l=Ie(),{connectionId:c,
profile:d}=l,u=ce(O.state.focusedSessionId),p=a==="open",h=o(()=>l===Ie(),"isCurrentGateway"),f=[...Pn,u??null,d,c],g=Se({queryKey:f,queryFn:o(w=>tA(w,d,c),"queryFn"),enabled:n&&p,refetchInterval:e?4e3:
3e4,staleTime:2e3,placeholderData:o(()=>rA(s,d,c),"placeholderData"),retry:!1}),b=g.data,x=!!b?.ok,y=b?.doctorTarget,k=o(()=>h()&&n&&p&&x&&!g.isError&&Id(l,b)&&(!y||Dd(l,y)&&(b.routeVisit===l.stamp||!!y.
route)),"canOpenPlayer"),v=!!(y&&Id(l,b)&&(y.route||y.connectionId===c&&y.profile===d)),S=Se({...Od(g.data,d),enabled:n&&r&&p&&x&&!g.isError&&v,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),
A="checking";return p?g.isError?A=ve(g.error).notLoaded?"unavailable":"failed":g.data&&!g.data.ok?A="error":x&&(A="ok"):A="offline",{backend:A,canOpenPlayer:k,connected:p,doctor:S,gateway:a,isCurrentGateway:h,
status:g,statusKey:f}}o(qf,"useBackend");async function xt(e,t={},n){let r=gt().selection?.route;return r?O.requestProfile(r,e,t,n):O.request(e,t,n)}o(xt,"callStudio");function qa(e,t){let n=Ie();return r=>n!==
Ie()||!t()?(Ua(r),null):xt(pn,{id:e},3e4)}o(qa,"studioPlayerRequest");async function Gd(e=xt,{catalog:t=!1}={}){let n=await e(Ef,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.isArray(n.
games))throw new Error(n?.error||"The games list could not be read.");return n}o(Gd,"readGamesShelf");async function Be(e,t={},n,r){let s=bt();if(!s)throw new Rn;return s.route?r?O.requestProfile(s.route,
e,t,n,r):O.requestProfile(s.route,e,t,n):O.request(e,t,n)}o(Be,"callStudioOnly");function Ve(e,t){let{message:n,notLoaded:r}=ve(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin i\
n the profile it runs in.`:n||"Unknown error"}o(Ve,"studioError");function qe(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}o(qe,"stored");function ke(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}o(ke,"remember");var bi=null;function $f(e){return bi=e,()=>{bi===e&&(bi=null)}}o($f,"lendGo");async function Fd(e,t){try{return await O.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}o(Fd,"insertText");
async function oA(e,t,n,r){let s=o(a=>new Promise(l=>e.setTimeout(l,a)),"sleep");for(let a of[150,250,400,600,900]){if(await s(a),!r())return!1;if(await Fd(t,n))return!0}return!1}o(oA,"insertWhenMount\
ed");function $a(e,t){return{target:{profile:e?Te:null,chatRoute:e},canUseBackend:t}}o($a,"studioChat");var Ld=o(()=>O.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function zd(e,t,{
fresh:n=!1,target:r=bt(),canUseBackend:s=o(()=>!0,"canUseBackend")}={}){if(!s())return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);O.notify({kind:"warning",message:`The hermretro profile i\
s not set up yet, so no chat can use this prompt. Open HermRetro to set up the studio${c?"; the prompt is copied":""}.`});return}let a=r.profile;if(!a&&!n){if(await Fd(null,t)){Ld();return}if(!s())return;
let c=O.state.focusedSessionId.get();if(c&&await Fd(c,t)){Ld();return}}if(!s())return;if(typeof O.newChat=="function")try{if(await(a?O.newChat(r.chatRoute??a):O.newChat()),await oA(e,"new",t,s)){Ld();
return}}catch{}if(!s())return;let l=await e.os.writeClipboard(t).catch(()=>!1);O.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not r\
each a chat composer or the clipboard. Copy the prompt from the page."})}o(zd,"sendPromptToChat");var Pt=o(e=>!!e&&e.id!==kt&&e.source!==!0,"chatless");function $t(e,t,n=null,r=()=>!0){if(r()){if(t.id===
kt)return n?zd(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!Pt(t)){if(n&&Jn("games.chatPromptRequested",{game:t,prompt:n}),bi){bi("build",t.id);return}ke(e,"page","build")&&ke(e,"buildSelected",t.id),O.
navigate(es)}}}o($t,"openGameChat");var Hf=5e3,Yf="modelCatalogs",sA=4,jd=new Map,Ud=null,xi=o(e=>Array.isArray(e?.models)?e.models:[],"listed"),Ha=o(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),Wd=o((e,t)=>Ha(e).find(n=>n?.slug===
t.slug),"rowOf");function Qf(e){Ud=e??null,jd.clear()}o(Qf,"keepCatalogs");function Vf(){let e=qe(Ud,Yf);return Array.isArray(e)?e.filter(Array.isArray):[]}o(Vf,"saved");var Jf=o(e=>jd.get(e)??{providers:Vf().
find(([t])=>t===e)?.[1]},"settledOn");function Xf(e,t){let n=xi(e),r=xi(t);if(n.every(a=>r.includes(a)))return t;let s=[...n,...r.filter(a=>!n.includes(a))];return{...t,models:s,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,s.length),partial:t.total_models>r.length}}o(Xf,"keepListed");function iA(e,t){let n=Jf(e),r=Ha(t).map(s=>s.total_models>xi(s).length?Xf(Wd(n,
s),s):s).map(({slug:s,models:a,capabilities:l})=>({slug:s,models:a,capabilities:l}));jd.set(e,{providers:r}),ke(Ud,Yf,[...Vf().filter(([s])=>s!==e).slice(1-sA),[e,r]])}o(iA,"settle");var aA=o((e,t)=>Ha(
t).length?{...t,providers:t.providers.map(n=>Xf(Wd(e,n),n))}:t,"keepModels"),lA=o((e,t)=>Ha(t).some(n=>xi(Wd(e,n)).some(r=>!xi(n).includes(r))),"leavesOut");function Ya(e,t,n,r){return{queryKey:t,queryFn:o(
async()=>{let s=e.getQueryCache().find?.({queryKey:t,exact:!0}),a=s?.promise,l=n(),c=Date.now(),d=e.getQueryData(t),u=d&&d.source===l?d:{answer:Jf(l),since:null},p=await r(),h=u.since!==null,f=h&&c-u.
since<Hf;return h&&!f&&!lA(u.first,p)?(s?.promise===a&&iA(l,p),{answer:p,source:l,since:null}):{answer:aA(u.answer,p),source:l,since:f?u.since:Date.now(),first:f?u.first:h?null:p}},"queryFn"),refetchInterval:o(
s=>s.state.status==="success"&&s.state.data.since!==null?Hf:!1,"refetchInterval"),select:o(s=>s.answer,"select")}}o(Ya,"catalogRead");var _t=ye(null),Qa=new Set,yi=new Map;function Va(e,t=()=>{}){let n=[...Qa].map(a=>a()).filter(Boolean),r=o(()=>n.forEach(a=>a.resume()),"resume");if(!n.length){e();return}let s=!0;return Promise.all(
n.map(({kept:a})=>a)).then(a=>{s&&(s=!1,a.every(Boolean)?e():(r(),t()))}),()=>{s&&(s=!1,r())}}o(Va,"afterSaves");var Kt=o((e,t=()=>{})=>{if(_t.get()!==e&&!yi.has(e)){let n=o(s=>()=>{yi.delete(e),s()},
"settled"),r=Va(n(()=>_t.set(e)),n(t));r&&yi.set(e,r)}},"claimLive"),nn=o(e=>{yi.get(e)?.(),yi.delete(e),_t.get()===e&&_t.set(null)},"releaseLive"),ss=o((e,t)=>_t.get()===e?Va(t):t(),"leaveLive");var is=ye({});function Zf({gameId:e,...t}){is.set({...is.get(),[e]:t})}o(Zf,"notePresented");function eh(e=null,t=void 0){let n=ye(Number.isFinite(t)?t:void 0),r=null,s=o(()=>(n.get()==null&&!r&&(r=Be(
Ia,{cursorOnly:!0},3e3).then(a=>{n.set(a?.ok&&Number.isFinite(a.now)?a.now:null)}).catch(a=>n.set(ve(a).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:is.get(),since:n,
capture:s,startedChat:e}}o(eh,"selectionState");async function qd(e,t){let n=eh(e,t);return await n.capture(),n}o(qd,"playerSelection");function th(){let e=ye(eh()),t=ye(null),n=null,r=o(a=>ss(`build:${t.
get()}`,a),"leave"),s=o((a,l=()=>{})=>{n=null,r(()=>{e.set(a),l()})},"accept");return{state:e,mountedGame:t,accept:s,leave:r,async choose(a){let l=a?qd():null;if(n=l,l){let c=await l;n===l&&s(c,a)}}}}
o(th,"createBuildPlayerVisit");var nh=`.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repea\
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
cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`;var rh=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-b-attr\
act .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}`;var oh=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce){.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.c\
s-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var $d={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},ee="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",$e="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var sh=`.cs-pr{color:var(--ui-text-primary);font-size:13px;overflow-wrap:anywhere}.cs-pr.cs-b-her{max-width:650px;align-items:flex-start}.cs-pr.cs-b-her:not(:empty){margin:16px 0}.cs-pr.cs-share-body{\
padding-block:18px}
.cs-pr-card{box-sizing:border-box;width:100%;padding:16px;border:1px solid var(--ui-stroke-secondary);border-radius:12px;background:color-mix(in srgb,var(--ui-text-primary) 4%,var(--ui-bg-editor))}.cs\
-pr-card+
.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${$e};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr-foot{displa\
y:flex;
align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5px}.cs-pr-info\
{
min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs-pr code,.cs\
-pr
time,.cs-pr-files{font:12px/1.6 ${ee};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border:1px solid
color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui-accen\
t)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${$e};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${$e};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

margin:10px 0;white-space:pre-wrap;max-height:210px;overflow:auto}.cs-pr-news{border-left:2px solid var(--ui-accent);padding-left:12px;line-height:1.6}.cs-pr-dot{background:var(--ui-yellow);width:7px;\

height:7px;border-radius:50%}`;var ih=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size:1.15rem;m\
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
transform:rotate(360deg)}}`;var ah="96px",lh=`.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolute}.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:\
calc(var(--cs-at-ground,
${ah}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-events:none;transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${ah}) +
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
.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}`;var as=[],Hd=new Set,ch=o(()=>{for(let e of Hd)e()},"changed");function Yd(){return as.length?as[as.length-1].id:null}o(Yd,"wantedBackground");function dh(e){return Hd.add(e),()=>Hd.delete(e)}o(dh,"on\
BackgroundChange");function Br({id:e}){return pe(()=>{let t={id:e};return as.push(t),ch(),()=>{as.splice(as.indexOf(t),1),ch()}},[e]),null}o(Br,"Background");var ls=ye(null);function vi(e,t){if(e!==Ie())return;let n=ls.get();t?.length?(n?.owner!==e||JSON.stringify(t)!==JSON.stringify(n.ids))&&ls.set({owner:e,ids:t,token:Symbol()}):n&&ls.set(null)}o(vi,"rec\
ordProviders");function cs(e,t){let n=e.find(a=>a.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(a=>a.is_user_defined&&"custom:"+a.slug===t);if(r)return r;let s=e.filter(a=>a.is_user_defined&&
a.aliases?.includes(t));return s.length===1?s[0]:null}o(cs,"confirmedProvider");function uh(e,t){if(!t||t.owner!==Ie())return e;let n=Array.isArray(e?.providers)?e.providers:[],r=new Map(t.ids.map(l=>[
l,cs(n,l)])),s=new Set(r.values()),a=n.filter(l=>s.has(l));return{...e,providers:a,resolved:r,token:t.token}}o(uh,"selectedCatalog");function Qd(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;
if(!e?.resolved)return!0;let n=e.resolved.get(t.provider)??e.providers.find(r=>r.slug===t.provider);return n?.authenticated&&n.models?.includes(t.model)}o(Qd,"allowedDraft");function ph(e,t){let n=ls.
get();if(!(!n&&!e?.token)&&(n?.owner!==Ie()||n.token!==e?.token||!Qd(e,t)))throw new Error("Choose an available model from your selected providers.")}o(ph,"requireDraftRoute");var mh=o(()=>bt()?.route?.connectionId??tn(),"answering");function Rr(e,t=!0,n={}){let r=ce(ls),s=ce(O.state.gateway);ce(jt),ce(Ga);let a=bt(),l=mh(),c=Ya(ze(),[Y,"models",l,e??"profile"],()=>l,()=>Be(
"model.options",e?{session_id:e}:{},3e4,{spawnPriority:"foreground"})),d=Se({...c,queryFn:o(p=>gi(p,()=>mh()===l,c.queryFn),"queryFn"),enabled:t&&s==="open"&&!!a,staleTime:5*6e4,refetchOnWindowFocus:!1,
retry:1,...n}),u=ue(()=>e?d.data:uh(d.isError||d.isPending?null:d.data,r),[e,d.data,d.isError,d.isPending,r]);return!e&&r?.owner===Ie()?{...d,data:u}:d}o(Rr,"useModelOptions");var cA="/settings?tab=providers";function dA(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}o(dA,"noProviderReady");function fh(){
let e=Rr(null,!0,{refetchOnMount:"always"});return e.isPending||e.isError||e.isFetching&&!e.isFetchedAfterMount||!dA(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[i(D,{name:"\
warning",size:14}),m("span",{className:"cs-grow",children:[i("b",{children:`No model provider is signed in for the ${Te} profile yet.`}),` ${Ke} needs one to answer. Your idea stays here until you sen\
d it.`,` In Settings › Providers, check that “Applies to” is ${Te}.`]}),m(U,{onClick:o(()=>O.navigate?.(cA),"onClick"),size:"sm",variant:"outline",children:[i(D,{name:"settings-gear",size:14}),"\
Open provider settings"]})]})}o(fh,"ProviderNotice");var hh="buildStartWith",wo=ye(!1),Vd=null,gh=null;function bh(e){gh=e}o(bh,"setStartPlanListener");function xh(e){Vd=e??null;try{wo.set(Vd?.storage?.get(hh,null)==="plan")}catch{}}o(xh,"restoreStartPl\
an");function yh(){let e=o(t=>{wo.set(t),ke(Vd,hh,t?"plan":"build"),gh?.(t)},"choose");return[ce(wo),e]}o(yh,"useStartPlan");var nr=ye({idea:"",plan:!1,rev:0}),wi=ye(!1),vh="buildNewGame",Jd=null,uA=o(e=>({idea:typeof e?.idea=="string"?e.idea:"",plan:e?.plan===!0,rev:Number.isFinite(e?.rev)?e.rev:0}),"clean");function pA(e){
ke(Jd,vh,e.idea||e.plan!==wo.get()?{idea:e.idea,plan:e.plan}:null)}o(pA,"save");function wh(e){Jd=e??null,xh(e),bh(t=>{nr.get().idea||ki({plan:t})});try{let t=Jd?.storage?.get(vh,null);nr.set({...uA(t&&
typeof t=="object"?t:{plan:wo.get()}),rev:nr.get().rev})}catch{}}o(wh,"restoreNewGameDraft");function ki(e){let t=nr.get(),n={...t,...e,rev:t.rev+1};nr.set(n),pA(n)}o(ki,"editNewGameDraft");function kh(e){
nr.get().rev===e&&ki({idea:"",plan:wo.get()})}o(kh,"clearNewGameDraft");var mA=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ja({draftFocus:e,onStart:t,picker:n=null,updating:r=!1}){let s=ce(nr),a=s.idea,l=s.plan?"plan":"build",c=o(g=>ki({idea:g}),
"setIdea"),d=o(g=>ki({plan:g==="plan"}),"setMode"),u=ce(wi),p=L(null);pe(()=>{let g=p.current;g&&(g.style.height="auto",g.style.height=`${Math.min(Math.max(g.scrollHeight,66),220)}px`)},[a]),pe(()=>{let g=p.
current;if(!(!g||!e)){if(e.current){let{start:b,end:x,direction:y}=e.current;e.current=null,g.focus(),g.setSelectionRange(b,x,y)}return()=>{!t&&g.ownerDocument.activeElement===g&&(e.current={start:g.selectionStart,
end:g.selectionEnd,direction:g.selectionDirection})}}},[]);let h=o(async()=>{if(!t||wi.get()||!a.trim()||r)return;let{rev:g}=nr.get();wi.set(!0);try{await t({idea:a,name:"",plan:l==="plan"})===!0&&kh(
g)}finally{wi.set(!1)}},"start"),f=o(g=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.key)){g.preventDefault();let b=l==="build"?"plan":"build";d(b),g.currentTarget.parentElement?.querySelector(
`[data-mode="${b}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"cs-b-new",children:[m("h1",{className:"cs-word cs-title",children:["What are we ",i("span",{className:"cs-accent",children:"\
making?"})]}),m("div",{className:"cs-b-comp",children:[i("textarea",{"aria-label":"Your game idea",disabled:u,onChange:o(g=>c(g.target.value),"onChange"),onKeyDown:o(g=>{g.key==="Enter"&&!g.shiftKey&&
!g.nativeEvent?.isComposing&&(g.preventDefault(),h())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp lit through one stormy night…",ref:p,rows:3,value:a}),m("div",{className:"\
cs-b-comp-row",children:[n,i("span",{className:"cs-grow"}),i("button",{"aria-label":l==="plan"?"Start planning":"Start building",className:"cs-b-send",disabled:!t||u||r||!a.trim(),onClick:o(()=>{h()},
"onClick"),title:t?r?"hermretro is updating. You can start in a moment.":l==="plan"?"Start planning":"Start building":"Installing game tools",type:"button",children:[i(D,{name:"arrow-up",size:14},"ico\
n"),i("span",{className:"cs-sr",children:u?"Starting…":"Start"},"label")]})]})]}),t&&i(fh,{},"providers"),i("div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:mA.map(
g=>m("button",{"aria-checked":l===g.id,className:l===g.id?"cs-b-opt on":"cs-b-opt","data-mode":g.id,onClick:o(()=>d(g.id),"onClick"),onKeyDown:f,role:"radio",tabIndex:l===g.id?0:-1,type:"button",children:[
i("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[i("b",{children:g.title}),i("span",{children:g.text}),i("em",{children:g.ends})]})]},g.id))})]})}o(Ja,"BuildNewGame");function Xa(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,s=(r.match(/[\d.]+/g)||[]).map(Number),a=r.startsWith("color(")?255:1;if(s.length>=3&&(s.length<4||s[3]>.5))
return{css:r,rgb:s.slice(0,3).map(l=>l*a)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}o(Xa,"backgroundOf");var fA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,hA=/^#[0-9a-f]{6}$/i;var Mr=o((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Ai=o(e=>typeof e=="string"&&e.length<=4e6&&fA.test(e)?e:"","cleanImage"),Ah=o(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&hA.test(t)):null,"cleanColors");function Sh(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Mr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Mr(
n,600)]))}o(Sh,"cleanMetadata");function gA(e,t){let n=Ah(e?.colors),r=Ah(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Mr(e?.id,200),name:Mr(e?.name,120),role:Mr(e?.role,40),
metadata:Sh(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Ai(e?.image)}}o(gA,"cleanMark");var Xd=o(e=>Array.isArray(e)?e.slice(0,20).map(gA).filter(t=>t.id):[],"cleanMarks");function Eh(e){
return{target:{name:Mr(e?.target?.name,120),role:Mr(e?.target?.role,40),metadata:Sh(e?.target?.metadata)},note:Mr(e?.note,2e3),image:Ai(e?.image)}}o(Eh,"cleanNote");var Ch={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Kh={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},Nh=o(e=>Object.hasOwn(Kh,e)?Kh[e]:e.length===1?e.toUpperCase():e,"cap"),bA=new Set(["shift","control","alt","meta","tab","escape"]);function Zd(e){
let t=new Map;for(let[r,s]of Object.entries(Ch)){let a=e?.[r.toLowerCase()],l=Array.isArray(a)&&a.length?a:s;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!bA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(Ch).map(r=>[r,[]]));for(let[r,s]of t)n[s].push(Nh(r));for(let[r,s,a]of[["A","Z","J"],["B","X","K"]])n[r].includes(s)&&n[r].includes(a)&&(n[r]=
n[r].filter(l=>l!==a));return{buttons:n,owner:t}}o(Zd,"bindingsFor");var Bh=Zd(),Si=Bh.buttons;function Rh(e,t=Bh){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?Nh(n):null}
o(Rh,"gameKey");var ut=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Tt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),HM=Object.freeze(["full","screen","device"]),YM=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),ko=160,mn=144,Mh=850/1440,Ph=.621177;var yA="input, textarea, select, [contenteditable]",vA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",wA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",_h=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),kA=2500;function AA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Xa(e.parentElement,getComputedStyle).css,ink:t.color}}o(AA,"appColours");function SA({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}o(SA,"themeCss");function eu(e,t){let n=e.target;return!Rh(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(yA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(vA):!e.key.startsWith("Arrow")||!n?.closest?.(wA)}o(eu,"forwardsGameKey");function _n({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:s=null,frameKey:a=null}){let[l,c]=N(!1),[
d,u]=N(_h),[p,h]=N([]),f=L(new Map),g=L(0),b=L({}),x=L(),y=L(!s),k=L(!1),v=L(new Map);b.current={frameKey:a,onAnnotate:r,visible:n};let S=Me(R=>{try{t.current?.contentWindow?.postMessage(R,"*")}catch{}},
[]),A=Me((R,I={})=>S({cs:"cmd",...I,type:R}),[]),w=Me(()=>A(b.current.visible?ut.RELEASE:ut.HOLD),[]),C=L(""),M=Me(R=>{let I=t.current?SA(AA(t.current)):"";I&&!(R&&I===C.current)&&(C.current=I,A(ut.THEME,
{css:I}))},[]),E=Me(()=>{for(let{key:R,code:I}of v.current.values())A(ut.KEY,{key:R,code:I,down:!1});v.current.clear()},[]),B=Me(()=>{x.current=void 0,u(_h),h([]),v.current.clear(),k.current=!1;for(let R of f.
current.values())R();f.current.clear()},[]);T(B,[a,B]),T(()=>{if(!s)return;let R=o(I=>{y.current=!!(s.current&&I.target&&s.current.contains(I.target)),y.current||E()},"arm");return window.addEventListener(
"pointerdown",R,!0),window.addEventListener("focusin",R,!0),()=>{window.removeEventListener("pointerdown",R,!0),window.removeEventListener("focusin",R,!0)}},[]);let K=Me((R,I,F=kA)=>new Promise(j=>{let H=++g.
current;f.current.set(H,(J=I)=>j(J)),A(R,{id:H}),e.setTimeout(()=>{f.current.has(H)&&(f.current.delete(H),j(I))},F)}),[]);T(()=>{let R=o((j,H)=>{let J=f.current.get(j);J&&(f.current.delete(j),J(H))},"\
answer"),I={[Tt.LISTENING]:j=>{B(),k.current=j.saves===!0,w(),M(!1)},[Tt.FOCUS]:j=>c(!!j.value),[Tt.SNAP]:j=>R(j.id,Ai(j.url)),[Tt.STATE]:j=>{M(!1),x.current=Zd(j.controls),u({key:b.current.frameKey,buttons:x.
current.buttons,ready:!0,paused:!!j.paused,muted:!!j.muted,annotating:!!j.annotating,recording:!!j.recording})},[Tt.MARKS]:j=>h(Xd(j.marks)),[Tt.TAKEN]:j=>R(j.id,{image:Ai(j.image),marks:Xd(j.marks)}),
[Tt.FLUSHED]:j=>R(j.id,j.kept===!0),[Tt.NOTE]:j=>{b.current.onAnnotate?.(Eh(j))},[Tt.LOG]:j=>j.level==="error"&&console.warn("[Chromatic player]",String(j.text??"").slice(0,500))},F=o(j=>{let H=t.current,
J=j.data;H&&j.source===H.contentWindow&&J&&typeof J=="object"&&I[J.cs]?.(J)},"onMessage");return window.addEventListener("message",F),()=>window.removeEventListener("message",F)},[]),T(()=>{if(!n)return;
let R=o(I=>{let F=I.type==="keydown",j=I.code||I.key,H=v.current.get(j);if(!F&&H){v.current.delete(j),A(ut.KEY,{...H,down:!1});return}!t.current||!y.current||!eu(I,x.current)||(I.preventDefault(),I.repeat||
(F&&v.current.set(j,{key:I.key,code:I.code}),A(ut.KEY,{key:I.key,code:I.code,down:F})))},"forward");return window.addEventListener("keydown",R),window.addEventListener("keyup",R),window.addEventListener(
"blur",E),()=>{window.removeEventListener("keydown",R),window.removeEventListener("keyup",R),window.removeEventListener("blur",E),E()}},[n]),T(()=>{if(!n||!a||typeof MutationObserver!="function")return;
M(!0);let R=new MutationObserver(()=>M(!0));return R.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>R.disconnect()},[n,a]),
T(w,[n,a]),T(()=>{let R=o(()=>k.current?{kept:K(ut.FLUSH,!1),resume:o(()=>A(ut.RESUME),"resume")}:null,"save");return Qa.add(R),()=>Qa.delete(R)},[]);let G=Me(R=>A(ut.PRESS,{action:R}),[]),_=Me(()=>K(
ut.SNAP,""),[]),P=Me(()=>K(ut.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===a,press:G},marks:p,snap:_,send:A,press:G,takeMarks:P}}o(_n,"usePlayerBridge");function EA(){let e=new Map,t=new Map,n=o(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,s,a){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${s}: one page hosts each slot`);e.set(r,{owner:s,doc:a}),t.set(r,[])},declared:o(()=>new Map(e),"declared"),fill(r,s,a){
if(n(r),typeof s!="function")throw new Error(`${a} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(s)},contributions(r){return n(r),t.get(r)}}}o(EA,"createSlots");var tu=EA();
function Pr({name:e,props:t={},slots:n=tu}){let r=n.contributions(e);return r.length?r.map((s,a)=>i(s,{...t},`${e}:${a}`)):null}o(Pr,"Slot");var Th="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function Xe({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[i("path",{className:"track",d:Th,pathLength:100}),i("path",{className:"run",d:Th,pathLength:100})]}),i("span",{children:e})]})}
o(Xe,"Working");var Ht=Rt(null),au=Rt(!1),rr=new Map,Tn=new Map,el=new Set,_r=new Set,ou=ye(0),Ih=200,nu=32*1024*1024,CA=15e3,Ei={state:"loading"},Dh={state:"none"},Za=0,ru=0,su=!1,Oh=o((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),iu=o(e=>rr.get(e)??Tn.get(e),"findAsset"),Gh=o(e=>!!e?.failedAt&&Date.now()-e.failedAt>CA,"expired");function lu(e){let t=Tn.get(e);t&&(Za-=t.bytes,Tn.delete(e),el.delete(e))}o(lu,"dropCac\
hedAsset");function KA(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),s=Tn.size<Ih&&Za+r<=nu;if(!(r>nu||!e.listeners.size&&!s))for(e.bytes=r,Tn.set(e.
key,e),e.listeners.size||el.add(e.key),Za+=r;Tn.size>Ih||Za>nu;)lu(el.values().next().value??Tn.keys().next().value)}o(KA,"keepCachedAsset");async function NA(e){let{path:t,version:n,root:r}=e,s=Dh;try{
let a=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await Be(qm,{path:t,root:r,...a?{at:a}:{}},2e4);s=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(rr.get(e.key)===e&&!(!e.listeners.size&&(rr.delete(e.key),s.state!=="ok"))){e.result=s,e.failedAt=s.state==="ok"?0:Date.now(),KA(e);for(let a of e.listeners)a(s)}}o(NA,"loadAsset");
function BA(){for(su=!1;ru<4&&_r.size;){let e=_r.values().next().value;if(_r.delete(e),!e.listeners.size){rr.delete(e.key);continue}ru+=1,NA(e).finally(()=>{ru-=1,Lh()})}}o(BA,"pumpAssets");function Lh(){
!su&&_r.size&&(su=!0,queueMicrotask(BA))}o(Lh,"scheduleAssetPump");function cu(e,t,n,r){let s=Oh(e,t,n),a=iu(s),l=Gh(a);if(a?l?(lu(s),a.result=Ei,a.failedAt=0,_r.add(a)):Tn.delete(s)&&(Tn.set(s,a),el.
delete(s)):(a={key:s,path:e,version:t,root:n,listeners:new Set,result:Ei,failedAt:0},_r.add(a)),rr.set(s,a),a.listeners.add(r),Lh(),l)for(let c of a.listeners)c(a.result);else a.result!==Ei&&r(a.result);
return()=>{a.listeners.delete(r),a.listeners.size||queueMicrotask(()=>{a.listeners.size||rr.get(s)!==a||(_r.delete(a)||a.result!==Ei)&&rr.delete(s)})}}o(cu,"subscribeAsset");function tl(...e){let t=new Set(
e.filter(Boolean)),n=o(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,s]of Tn)n(s)&&lu(r);for(let[r,s]of rr)n(s)&&(rr.delete(r),_r.delete(s));ou.set(ou.get()+1)}o(tl,"forgetAsset");
function du(){return ce(ou)}o(du,"usePutBack");function It(e,t){let n=du(),r=Ye(Ht),s=Ye(au),a=e?Oh(e,t,r):null,l=a&&!s?Gh(iu(a)):!1,c=Me(d=>e&&!s?cu(e,t,r,d):()=>{},[e,t,r,n,l,s]);return Um(c,()=>a?iu(
a)?.result??Ei:Dh)}o(It,"useAsset");function Tr(e,t){let n=Ye(Ht),r=It(e,t),{state:s,asset:a}=r,l=L(null);pe(()=>{s!=="loading"&&(l.current=s==="ok"?{path:e,version:t,root:n,asset:a}:null)},[e,t,n,s,a]);
let c=l.current;return s==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}o(Tr,"useAssetPreview");var uu=ye(!1);function Dt(){return!!uu.get()}o(Dt,"isUpdating");function nl(){return!!ce(uu)}o(nl,"useUpdating");function fn(e){uu.set(!!e)}o(fn,"setUpdating");var hn="hermretro is updating. You can s\
tart again in a moment.";var Ir=o(e=>e.key??e.path,"attachmentKey");function pu(e,t){let n=new Set(e.map(Ir));return[...e,...t.filter(r=>!n.has(Ir(r)))]}o(pu,"mergeAttachments");var Fh=o(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var mu=new Set(["openai-codex","openai-api"]),Ao=o((e,t)=>mu.has(e)&&t?.fast===!0,"hasFastMode"),Ci=o((e,t)=>({model:t.model,provider:t.provider,...e&&!Ao(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");var Ki="chromatic_present_game",So="chromatic_rom_build",zh=new Set([So,"chromatic_web_preview"]),rl="chromatic_build_report",Dr="delegate_task";var ol=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],hu="async_delegation_complete",RA=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var Ze=o(e=>typeof e=="string"?e:"","text"),gn=o(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),or=o((e,t=220)=>{let n=Ze(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function Ni(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}o(Ni,"helperStatus");var Uh=o(e=>e.status!=="working","settled");function MA(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}o(MA,"withTail");
function PA(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}o(PA,"activityOf");function Wh(e={},t,n=Date.now()){let r=t.payload??{},s=Ze(r.subagent_id);if(!s)
return e;let a=e[s],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!a&&!l&&t.type!=="subagent.complete"||a&&Uh(a))return e;let c=t.type==="subagent.complete",d=c?Ni(Ze(r.status),!0):
"working",u=t.type==="subagent.tool"&&Ze(r.tool_name)?{name:r.tool_name,text:or(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&or(r.text)?{text:or(r.
text)}:null,h=gn(r.duration_seconds),f={id:s,parentId:Ze(r.parent_id)||a?.parentId||null,depth:gn(r.depth)??a?.depth??1,goal:Ze(r.goal)||a?.goal||"",model:Ze(r.model)||a?.model||null,delegationId:Ze(r.
delegation_id)||a?.delegationId||null,childSession:Ze(r.child_session_id)||a?.childSession||null,taskIndex:gn(r.task_index)??a?.taskIndex??0,taskCount:gn(r.task_count)??a?.taskCount??1,status:d,activity:PA(
a?.activity??null,t.type,u,p),tail:u?MA(a?.tail??[],u):a?.tail??[],summary:c&&or(r.summary||r.text,400)||null,startedAt:a?.startedAt??n,endedAt:c?n:null,duration:c?h:null},g={...e,[s]:f},b=Object.keys(
g);for(let x of b.slice(0,Math.max(0,b.length-60)))delete g[x];return g}o(Wh,"reduceHelpers");function qh(e={},t=[],n=Date.now()){let r=e;for(let s of Array.isArray(t)?t:[]){let a=Ze(s?.subagent_id),l=r[a];
if(!a||l&&Uh(l))continue;let c=Ni(Ze(s.status)),d=gn(s.started_at),u=Ze(s.last_tool);r={...r,[a]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:a,parentId:Ze(s.parent_id)||l?.parentId||null,depth:gn(s.depth)??l?.depth??1,goal:Ze(s.goal)||l?.goal||"",model:Ze(s.model)||l?.model||null,delegationId:Ze(s.delegation_id)||l?.delegationId||null,childSession:Ze(
s.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}o(qh,"rosterHelpers");function jh(e,t){return{
index:gn(e.task_index)??t,status:Ni(Ze(e.status)||(e.error?"failed":"completed"),!0),summary:or(e.summary||e.error,400)||null,duration:gn(e.duration_seconds),subagentId:Ze(e.subagent_id)||null,model:Ze(
e.model)||null}}o(jh,"outcomeOf");var fu=o(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function $h(e){if(!e||typeof e!="object")return null;let t=fu(e.results),n=Ze(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>or(d,400)):[],s=fu(e.refused).map(jh),a=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>Ze(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!s.some(u=>u.index===d)):a.map((d,u)=>u),c=[];return a.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:s,units:fu(e.units).
map(d=>({delegationId:Ze(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>gn(u)!=null):[]})),results:t.map(jh)}}o($h,"delegationOf");var _A={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},TA=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,IA=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function DA(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}o(DA,"metadataOf");function OA(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let a=[...e.matchAll(IA)];return a.map((l,c)=>{let d=a[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:Ni(l[2],!0),summary:or(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",s=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:Ni(t,!0),summary:or(
r,400)||null,duration:s?Number(s):null}]:[]}o(OA,"noticeTasks");function sl(e){return e?.display_kind?e.display_kind===hu:RA.test(Ze(e?.text??e?.content))}o(sl,"isHelperNotice");function il(e,t=Ze(e?.
text)||Ze(e?.content)){let n=DA(e),r=Ze(e?.display_text)||Ze(n.display_text),s=TA.exec(r.trim()),a=OA(t),l=gn(n.task_count)??(a.length||1),d=(gn(n.failed_count)??a.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=s?_A[s[1]]??(/Issues/.test(s[1])?d:"failed"):a.length?d:"done";return{delegationId:Ze(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:or(
s?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?a[0]?.summary??null:null,count:l,tasks:a,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}o(il,"helperNotice");function al(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}o(al,"noticesOf");function ll(e,t,n){let r=[t.delegationId,...t.
units.filter(a=>a.indexes.includes(n)).map(a=>a.delegationId)],s=null;for(let a of r.flatMap(l=>l?e.get(l)??[]:[]))s=a.tasks.find(l=>l.index===n)??(a.tasks.length||a.early?null:{index:n,status:a.outcome,
summary:null,duration:null})??s;return s}o(ll,"noticedTask");var GA=new Set(["added","changed","removed"]),LA=new Set(["passed","failed","not run","blocked","needs review"]),FA=100,zA=9,jA=160,Yt=o((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),ds=o((e,t,n)=>Array.isArray(e)?e.map(r=>Yt(r,n)).filter(Boolean).slice(0,t):[],"lines");function gu(e,t,n=null){let r=Yt(e,jA);return r?{reason:r,notVerified:ds(t,8,300),notCurrent:Yt(n,300)}:null}
o(gu,"normalizeUnfinished");function bu(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}o(bu,"mergeUnfinished");function xu(e){if(!e||typeof e!="object")return null;let t=Yt(e.title,60),n=Yt(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(s=>({
id:Yt(s?.id,zA),text:Yt(s?.text,100),result:LA.has(s?.result)?s.result:"not run"})).filter(s=>s.id&&s.text).slice(0,FA);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(s=>({
kind:GA.has(s?.kind)?s.kind:"changed",text:Yt(s?.text,140),asset:Yt(s?.asset,4096)})).filter(s=>s.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(s=>({check:Yt(s?.
check,80),question:Yt(s?.question,140),works:Yt(s?.works,32),issues:ds(s?.issues,2,32)})).filter(s=>s.check&&s.question&&s.works&&s.issues.length),tested:ds(e.tested,6,100),untested:ds(e.untested,6,100),
checks:r,difficulty:Yt(e.difficulty,240),notes:ds(e.notes,3,200),suggestions:ds(e.suggestions,4,60),unfinished:gu(e.unfinished,e.notVerified)}}o(xu,"normalizeReport");var Bi=o(e=>`${e.id} · ${e.text}`,
"checkLine");function Hh(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Bi)],failed:t.filter(r=>r.result==="failed").map(
Bi),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Bi(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}o(Hh,"reportLines");var us=o((e,t)=>String(e??"")===rl?xu(t):null,"rep\
ortOf");function In(e){if(e&&typeof e=="object")return e._multimodal?In(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}o(In,"toolResultObject");function Qh(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}o(Qh,"toolBuildRef");function Vh(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}o(Vh,"jsonValue");function Yh(e){let t=Vh(e);return t&&typeof t=="object"?t:null}o(Yh,"callArgs");function bn(e,t,n){let r=Yh(n);if(t==="to\
ol_call"){let s=Vh(r?.calls??(r?.name?[r]:null)),a=Array.isArray(s)?s:s&&typeof s=="object"?[s]:[];if(a.length)return a.map((l,c)=>({id:e==null||a.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Yh(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}o(bn,"unwrapCalls");function cl(e){let t=In(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}o(cl,"toolFailed");function UA(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(s=>s?.severity==="error"&&typeof s.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}o(UA,
"engineError");var WA=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action"],qA=16;function Eo(e){
if(!e||typeof e!="object")return null;let t={};for(let n of WA){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=r.slice(0,8).map(
s=>typeof s=="string"?s:String(s?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,qA).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(t).length?t:null}
o(Eo,"stepArgs");function dl(e,t,n=!0){let r=In(t),s=n&&e===So?Qh(t,r):null;if(!r&&!s)return null;let a=r??{},l=a.structuredContent&&typeof a.structuredContent=="object"?a.structuredContent:{},c=o(g=>typeof g==
"string"&&g?g:null,"text"),d=(Array.isArray(a.images)?a.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===rl&&a.ok===!0?xu(a.report):null,
p=String(e??"")===Ki&&a.ok===!0,h=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),f=String(e??"")===Dr?$h(a):null;return{error:(c(a.error)??UA(a,l))?.slice(0,400)??null,
projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...h.length?{assetPaths:h}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:s,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(a.studio?.note):null,unfinished:p?gu(a.unfinished?.request,a.unfinished?.notVerified,a.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(a.reportedAt)&&
a.reportedAt>0?a.reportedAt:null,...f?{helpers:f}:{}}}o(dl,"stepInfo");function sr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??
null,provider:typeof t.provider=="string"&&t.provider?t.provider:n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??
!1};return r.model===n.model&&r.provider===n.provider&&r.effort===n.effort&&r.fast===n.fast?e:{...e,info:r}}o(sr,"withInfo");var ul=ye(null),yu=o(()=>ul.get(),"buildShowing"),Or=ye({});function ms(e,t){let n=Or.get();Or.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}o(ms,"injectBuildDraft");var Ge=ye({}),pl=o(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),Gr=ye(new Set),Qt=new Map,Ri=o(e=>Qt.has(e),"isBuildSession"),ps=new Map,Jh=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...ol],fs=ye(null),ml=o((e,{key:t,id:n,origin:r})=>fs.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),fl=o(()=>fs.set(null),
"closeHelperPanel"),Xh=o(()=>typeof Vn=="function"?Vn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function vu(){let e=bt()?.route;if(!e||
typeof O.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??tn(),tt(e)??"default"]),n=ps.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>O.retainProfile(e,{spawnPriority:"\
foreground"})).catch(s=>{ps.get(t)===r&&ps.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",ve(s).message)});ps.set(t,r),await r}o(vu,"retainChatRoute");function hl(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}o(hl,"detachedChat");function Zh(){for(let n of ps.values())n.then(r=>r?.()).catch(
()=>{});ps.clear(),Qt.clear();let e=Ge.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,s]of t)n[r]=hl(s);Ge.set(n)}}o(Zh,"releaseBuildChats");async function nt(e,t={},n){
let r=bt();if(!r)throw new Rn;let{route:s}=r;return s?O.requestProfile(s,e,t,n,{spawnPriority:"foreground"}):O.request(e,t,n)}o(nt,"chatRequest");function eg(e=[]){let t=new Set(e);for(let[n,r]of Qt)t.
has(r)&&Qt.delete(n);for(let n of t)Ge.get()[n]&&Le(n,r=>({...hl(r),busy:!1,missing:!0,deleted:!0}))}o(eg,"forgetDeletedChats");function Le(e,t){let n=Ge.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},
s=t(r);s!==r&&Ge.set({...n,[e]:s})}o(Le,"patchChat");function tg(e,t){return ph(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&mu.has(e?.provider)?{fast:e.fast}:
{}}}o(tg,"newChatChoice");var ng=new Map;async function gl(e,t){let n=Ge.get()[e];return n?.runtime?(Le(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:ir(e)):{ok:!1}}o(gl,"pic\
kBuildModel");async function ir(e,{confirmed:t=!1}={}){let n=Ge.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Le(e,s=>({...s,applyingPick:!0}));try{if(r.model&&r.provider){let l=await nt(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Le(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Le(e,c=>sr(c,{model:r.model,provider:r.provider}))}r.effort&&(await nt("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Le(e,l=>sr(l,{reasoning_effort:r.effort})));let s=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof s=="boolean"&&(await nt("config.set",{session_id:n.runtime,
key:"fast",value:s?"fast":"normal"}),Le(e,l=>sr(l,{fast:s}))),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,h=c&&c!==r?c:null;return h?{...p,heldPick:h}:p});let a=Ge.get()[e];return a?.
heldPick&&!a.busy&&ir(e),{ok:!0}}catch(s){let{message:a}=ve(s);return ng.set(e,Date.now()),Le(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),O.notify({kind:"error",message:`Could\
 not switch: ${a}`}),{ok:!1}}}o(ir,"applyBuildPick");async function rg(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ge.get()[e];if((ng.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(s=>setTimeout(s,25)):await ir(e)}return{ok:!0}}o(rg,"settleBuildPick");function og(e){Le(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:s,...a}=t;return a})}
o(og,"cancelBuildPick");var $A=200;function HA(e){let t=al(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let s=r.info?.helpers;return r.name===Dr&&(r.state==="running"||s&&!s.results.length&&s.started.some(a=>!ll(t,
s,a)))}))}o(HA,"helpersMayRun");async function sg(e){let t=Ge.get()[e];if(!(!t?.runtime||!HA(t.items??[])))try{let n=await nt("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Le(e,
r=>({...r,helpers:qh(r.helpers,n.subagents)}))}catch{}}o(sg,"refreshHelpers");async function bl(e,t){let n=Ge.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(a=>nt("subagent.in\
terrupt",{session_id:n,subagent_id:a}).then(l=>l?.found===!1?"It had already finished.":null,l=>ve(l).message))),s=r.find(Boolean);s&&r.every(Boolean)&&O.notify({kind:"error",message:`Could not stop t\
he helper: ${s}`})}o(bl,"stopHelpers");async function ig(e,t,n=null){let r=Ge.get()[e]?.runtime;return r?nt("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:$A,...n?{cursor:n}:{}}):
null}o(ig,"readHelperTranscript");var YA=new Set(["signature","projection","data","type"]);function wu(e,t){if(Array.isArray(e))e.forEach(n=>wu(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))YA.has(n)||wu(r,t)}}o(wu,"nestedReasoning");function QA(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=o(s=>{let a=typeof s=="string"?s.trim():"";a&&!n.includes(a)&&n.push(a)},"keep");for(let s of Array.isArray(t)?t:[t])r(typeof s=="string"?s:[s?.summary,s?.thinking,
s?.content,s?.text].find(a=>typeof a=="string"&&a.trim())),wu(s,r);return n.join(`

`)}o(QA,"detailsText");function ag(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}o(ag,"displayRows");function lg(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(s=>typeof s=="string"&&s.trim())?.trim()??QA(n?.reasoning_details)}o(lg,"storedThough\
t");function ku(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}o(ku,"settledThoughts");function cg(e,t,n){let r=e.at(-1)?.kind==="assistant"?e.length-1:e.length;return[...e.slice(
0,r),{kind:"thought",open:!1,text:t,at:e[r]?.at??n},...e.slice(r)]}o(cg,"thoughtBeforeWords");function VA(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}o(VA,"messageText");function JA(e,t,n,r){if(!e)return null;let{steps:s,finished:a}=e;if(r===s.length){let c=s[n];return!a.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=s.filter(c=>c.name===
t.name&&!a.has(c));return l.length===1?l[0]:null}o(JA,"matchingStep");function ar(e,t=!1,n=null,r=!1,s=!1){let a=[],l=ag(n),c=new Map,d=!1,u=null,p=0,h=0,f=null,g=r?new Map:null,b=o(()=>{if(d){let y=a.
findLast(k=>k.kind==="user"&&!k.followup)?.at??null;a.push({kind:"end",status:"complete",at:u,startedAt:y,history:!0})}d=!1,c.clear()},"closeTurn"),x=o((y,k,v,S,A)=>{let w={id:`history-${p++}`,gatewayId:y.
id,name:y.name,args:Eo(y.args),report:us(y.name,y.args),state:y.name===So?"unknown":"done",startedAt:k},C=a[a.length-1];return r&&Object.assign(w,{sent:y.args,call:`${S}:${v}`,member:A}),C?.kind==="to\
ols"?C.tools.push(w):a.push({kind:"tools",tools:[w]}),w},"addTool");for(let y of Array.isArray(e)?e:[]){if(!y||y.display_kind==="hidden")continue;let k=VA(y),v=Number.isFinite(y.timestamp)&&y.timestamp>
0?y.timestamp:null,S=v===null?null:v*1e3;if(y.role==="user"){if(!k.trim())continue;if(sl({...y,text:k})){let w=il(y,k);b(),a.push({kind:"user",text:w.title,at:S,notice:w});continue}let A=y.display_kind===
"steer";A||b(),a.push({kind:"user",text:k,at:S,followup:A})}else if(y.role==="assistant"){d=!0,s&&a.push({kind:"call",number:++h,at:S,took:S&&f?(S-f)/1e3:null});let A=lg(y,l);A&&a.push({kind:"thought",
open:!1,held:!0,text:A,at:S}),k.trim()&&a.push({kind:"assistant",open:!1,text:k,at:S});for(let w of Array.isArray(y.tool_calls)?y.tool_calls:[]){let C=w?.id??null,M=w?.function?.name??w?.name,E=g?.get(
C)??0,B=bn(C,M,w?.function?.arguments??w?.args).map((K,G)=>x(K,S,C,E,G));g?.set(C,E+1),C&&c.set(C,{name:M,steps:B,finished:new Set})}}else if(y.role==="tool"){d=!0;let A=y.tool_call_id??null,w=y.name??
y.tool_name,C=c.get(A),M=bn(A,w,y.args),E=k||y.content,B=In(E),K=cl({result:B}),G=M.length===1&&(!C||C.steps.length===1),_=C?.name==="tool_call"&&M.length===1&&["tool_call","tool"].includes(M[0].name),
P;_&&(G||K)?P=C.steps.filter(R=>!C.finished.has(R)):P=M.map((R,I)=>{let F=JA(C,R,I,M.length)??x(R,S,A,(g?.get(A)??0)-1);return F.args=F.args??Eo(R.args),r&&(F.sent=F.sent??R.args),F});for(let R of P)R.
finishedAt=S,S&&R.startedAt&&(R.duration=Math.max(0,(S-R.startedAt)/1e3)),G&&typeof A=="string"&&v!==null&&(R.resultCall={id:A,timestamp:v}),E&&(r&&(R.returned=E),R.info=dl(R.name,E,G)??R.info,K?R.state=
"failed":R.state==="unknown"&&(R.info?.buildRef||B?.ok===!0||B?.structuredContent?.success===!0)&&(R.state="done")),C?.steps.includes(R)&&C.finished.add(R);C&&(_||C.finished.size===C.steps.length)&&c.
delete(A)}S&&(u=S),s&&(f=S)}if(t)for(let[y,{steps:k,finished:v}]of c)for(let S of k.filter(A=>!v.has(A)))Object.assign(S,{state:"running",callId:y,turn:null});else b();return a}o(ar,"historyItems");async function xl(e,t){let n=await Be(hf,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}o(xl,"requestBuildSnapshots");function yl(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let s=Array.isArray(r.buildRefs)?r.buildRefs:[],a=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:a.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>s.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}o(yl,"snapshotFor");var XA=400;async function dg(e){let t=(await nt("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}o(dg,"thoughtsShown");async function ZA(e,t,n){
let r=n.flatMap(a=>a.kind==="tools"?a.tools:[]).filter(a=>a.name===So&&a.state==="unknown"&&a.resultCall&&!a.args?.sourcePath);if(!t||!r.length)return new Set;let s=await xl(t,e).catch(()=>!1);return new Set(
r.filter(a=>yl(a,s)))}o(ZA,"confirmedBuilds");function ug(e,t,n,r){return[r.some(s=>s.held)?dg(n).then(s=>({shown:s,confirmed:new Set})):null,ZA(e,t,r).then(s=>({shown:null,confirmed:s}))].filter(Boolean)}
o(ug,"historyAnswers");function pg(e,t){return new Promise(n=>{let r=o(()=>{s(),clearTimeout(a),n()},"done"),s=Ge.listen(l=>l[e]?.busy&&r()),a=setTimeout(r,XA);Promise.all(t).then(r)})}o(pg,"answersSo\
on");function mg(e,{shown:t,confirmed:n}){let r=n.size?e.map(s=>s.kind==="tools"&&s.tools.some(a=>n.has(a))?{...s,tools:s.tools.map(a=>n.has(a)?{...a,state:"done"}:a)}:s):e;return t===null?r:ku(r,t)}o(
mg,"answered");async function fg(e,t){if(!Ge.get()[e]?.items.some(r=>r.held))return;let n=await dg(t);n!==null&&Le(e,r=>({...r,items:ku(r.items,n)}))}o(fg,"settleThoughts");var hs=o(e=>e.items[e.items.length-1],"lastItem");function lt(e){let t=hs(e);return(t?.kind==="assistant"||t?.kind==="thought")&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}o(lt,"sea\
lText");function hg(e,t,n,r){let s=hs(e);return s?.kind===t&&s.open?{...e,items:[...e.items.slice(0,-1),{...s,text:s.text+n}]}:{...e,items:[...lt(e).items,{kind:t,open:!0,text:n,at:r}]}}o(hg,"appendTe\
xt");function Au(e,t,n){if(!t)return e;let r=o(s=>s.callId===t&&s.state==="running"&&s.turn===(e.turn??null),"matches");for(let s=e.items.length-1;s>=0;s--){let a=e.items[s];if(a.kind==="user"&&!a.followup||
a.kind==="end")break;if(a.kind==="tools"&&a.tools.some(r)){let l=[...e.items];return l[s]={...a,tools:a.tools.map(c=>r(c)?n(c):c)},{...e,items:l}}}return e}o(Au,"updateTool");function Co(e,t=Date.now()){
return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}o(Co,"touched");function eS(e){if(!e.busy)return!1;for(let t=e.items.length-1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind===
"end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===Dr&&r.state==="running"))return!0}return!1}o(eS,"waitsOnHelpers");function Mi(e,t){return e.activity===t?e:{...e,activity:t}}o(Mi,"withActi\
vity");function gs(e,t,n=Date.now()){let r=lt(e).items.map(s=>s.kind==="tools"&&s.tools.some(a=>a.state==="running")?{...s,tools:s.tools.map(a=>a.state==="running"?{...a,state:t==="interrupted"?"stopp\
ed":"done"}:a)}:s);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,activity:null,turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}o(
gs,"endTurn");function vl(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):[]}o(vl,"lostTurns");function gg(e,t){return(Array.
isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>sl(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"user",text:n.text,at:t})}o(gg,"queuedTurns");var Su=o(
e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function bg(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r=="string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),
typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let s=Date.now();if(t.type?.startsWith("tool.")&&n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&hs(e)?.kind===
"end"))return e;if(ol.includes(t.type)){let a=Wh(e.helpers,t,s);return a===e.helpers?e:eS(e)?Co({...e,helpers:a},s):{...e,helpers:a}}switch(t.type){case"message.start":{let a=!e.busy||hs(e)?.kind==="e\
nd",[l,...c]=a?e.queued??[]:[];if(n.display_kind===hu){let d=il(n);e={...lt(e),items:[...lt(e).items,{kind:"user",text:d.title,at:s,notice:d}],queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?
{kind:"user",text:l.text,at:s}:{...l,at:s};e={...lt(e),items:[...lt(e).items,d],queued:c}}return{...lt(e),busy:!0,turn:n.turn_id??null,turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&
e.turnStartedAt?e.turnStartedAt:s,lastEventAt:s}}case"message.delta":{if(n.text==null)return lt(e);let a=String(n.text);if(typeof n.offset=="number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??
0;if(n.offset+a.length<=c)return e;a=n.offset<c?a.slice(c-n.offset):a,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}return a?Co(Mi({...hg(e,"assistant",a,s),turnText:(e.turnText??0)+a.length},
"writing"),s):e}case"reasoning.delta":case"thinking.delta":{let a=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.busy?Co(Mi(a?hg(e,"thought",a,s):e,"thinking"),s):e}case"reason\
ing.available":return e.busy&&n.text?Co({...e,items:cg(e.items,String(n.text),s)},s):e;case"status.update":{let a=String(n.kind??"");return/compress|compact/.test(a)&&e.busy?Co(Mi(e,"compacting"),s):e.
activity==="compacting"&&a==="ready"?Mi(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?lt(e):{...lt(e),items:[...lt(e).items,{kind:"assistant",open:!1,text:String(n.text),at:s}],
turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Co(Mi(e,"preparing"),s):e;case"tool.start":{if(n.tool_id!=null&&Au(e,n.tool_id,u=>u)!==e)return e;let a=lt(e),l=bn(n.tool_id??`t${s}`,String(
n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Eo(u.args),report:us(u.name,u.args),preview:n.preview??n.context??null,state:"running",startedAt:s})),c=hs(a),d=c?.
kind==="tools"?[...a.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...a.items,{kind:"tools",tools:l}];return{...a,items:d,activity:"tool",lastEventAt:s}}case"tool.progress":{let a={percent:typeof n.
percent=="number"?n.percent:null,message:n.message??null};return Co(Au(e,n.tool_id,l=>({...l,progress:a})),s)}case"tool.complete":{let a=bn(n.tool_id||`t${s}`,String(n.name??""),n.args),l=o(u=>({...u,
args:u.args??Eo(n.args),report:u.report??us(u.name,a[0]?.args),state:cl(n)?"failed":"done",summary:n.summary??null,finishedAt:s,duration:typeof n.duration_s=="number"?n.duration_s:u.startedAt?(s-u.startedAt)/
1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:dl(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&a.length===1),progress:null}),"done"),c=Au(e,n.tool_id,l);return{...c!==
e?c:{...lt(e),items:[...lt(e).items,{kind:"tools",tools:a.map(u=>l({id:u.id,name:u.name,args:Eo(u.args),report:us(u.name,u.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:s}}case"message\
.complete":{if(!e.busy&&hs(e)?.kind==="end")return e;let a=lt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>0)&&(a={...a,items:[...a.items,{kind:"assistant",open:!1,text:l,
at:s}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(a={...a,items:[...a.items,{kind:"error",text:String(c)}]}),gs(a,n.status==="interrupted"?"interrupted":
c?"error":"complete",s)}case"approval.request":case"clarify.request":{let a=n.request_id??n.prompt_id??null;return a&&e.items.some(l=>l.requestId===a)?e:{...lt(e),waiting:!0,lastEventAt:s,items:[...lt(
e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:a}]}}case"approval.settled":case"clarify.settled":{let a=n.request_id??n.prompt_id??null,l=e.items.map(c=>a&&c.requestId===
a&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let a=sr(e,n);if(!Array.isArray(n.pending))return a;let l=vl(n.pending),
c=a.lost??[],u=l.length!==c.length||l.some((p,h)=>p.id!==c[h].id)?{...a,lost:l}:a;return l.length&&u.busy&&n.running===!1?{...u,busy:!1,waiting:!1,activity:null,turnStartedAt:null}:u}case"error":{let a={
...lt(e),items:[...lt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?gs(a,"error",s):{...a,busy:!1,waiting:!1}}default:return e}}o(bg,"reduceChat");var lr=null;function xg(){lr??=new Map}o(xg,"startPromptChecks");function yg(){for(let e of lr.values())clearTimeout(e);lr=null}o(yg,"stopPromptChecks");function tS(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}o(tS,"toolRunning");function nS(e,t){let n=new Set(t.map(l=>l.id)),r=new Set(e.items.filter(l=>l.requestId).map(l=>l.requestId)),s=e.items.map(l=>l.
requestId&&!l.answered&&!n.has(l.requestId)?{...l,answered:"answered elsewhere"}:l),a=t.filter(l=>!r.has(l.id)).map(l=>({kind:l.method==="approval"?"approval":"clarify",requestId:l.id,payload:l.params??
{}}));return a.length||s.some((l,c)=>l!==e.items[c])?{...e,items:[...s,...a],waiting:a.length>0||s.some(l=>l.requestId&&!l.answered)}:e}o(nS,"mergeOpenRequests");async function rS(e,t){if(lr!==t)return;
t.delete(e);let n=Ge.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await nt("session.resume",{session_id:e,omit_messages:!0});if(lr!==t)return;let s=(Array.isArray(r?.open_requests)?r.open_requests:[]).
filter(a=>a&&typeof a.id=="string"&&(a.method==="clarify"||a.method==="approval"));Le(e,a=>{let l=nS(a.unreachable?{...a,unreachable:0}:a,s);return r?.running===!1&&!s.length&&l.busy?gs(l,"complete"):
l}),lr===t&&!Ge.get()[e]?.busy&&Ge.get()[e]?.heldPick&&ir(e)}catch{if(lr!==t)return;Le(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}lr===t&&Ge.get()[e]?.busy&&bs(e,tS(Ge.get()[e])?2500:4e3)}}o(rS,"\
checkOpenRequests");function bs(e,t=1200){let n=lr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{rS(e,n)},t))}o(bs,"schedulePromptCheck");var Pi={once:"Allow once",session:"Allow for this chat",always:"Always\
 allow",deny:"Deny"};async function wl(e,t){let n=Ge.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),s=o(()=>Ge.get()[e]?.openId===r,"active");Le(e,a=>({...a,game:t,openId:r,opening:!0,failure:null}));
try{if(await vu(),!s())return;let a=await nt("session.resume",{session_id:e,display_projection:!0},6e4);if(!s())return;let l=a?.session_id;l&&Qt.set(l,e);let c=typeof a?.running=="boolean"?a.running:!!Ge.
get()[e]?.busy,d=a?.pending??a?.info?.pending_submissions,u=Date.now(),p=ar(a?.messages,c,a?.display_messages),h=!c&&!n?.items?.length;if(Le(e,g=>({...sr(g,a?.info),runtime:l,opening:h,unsettled:h,items:g.
failedTurn?[...p,...g.failedTurn]:p,queued:gg(d,u),lost:vl(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!s())return;l&&c&&bs(e),sg(e);let f=ug(e,t,l,p);for(let g of f)g.then(b=>{s()&&Le(e,x=>({...x,items:mg(x.items,b)}))});if(h){if(await pg(e,f),!s())return;Le(e,g=>({...g,opening:!1,
unsettled:!1}))}}catch(a){if(!s())return;let{message:l}=ve(a),c=a?.code===4007||/^session not found$/i.test(l.trim());Le(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}o(wl,"openBuildChat");
async function _i(e){if(!Ge.get()[e]?.opening){for(let[n,r]of Qt)r===e&&Qt.delete(n);Le(e,hl),await wl(e)}}o(_i,"reopenBuildChat");async function Eu(e,t,n){await vu();let r=tg(t,n),s=await nt("session\
.create",{hidden:!0,source:"gui",...r},6e4),a=s?.stored_session_id??s?.session_id,l=s?.session_id,c=s?.info;if(!a||!l)throw new Error("Hermes did not return a session.");if(s.message_count>0||s.messages?.
length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(r.model&&(c?.model!==r.model||c?.provider!==r.provider))throw new Error(`Hermes did not confirm ${r.model}\
 (${r.provider}) for the new conversation. Your message was not sent.`);return Qt.set(l,a),Le(a,d=>({...sr(d,c),runtime:l,title:e,items:[]})),a}o(Eu,"createBuildChat");async function Ko(e,t,n=t,r=[],{
mustLand:s=!1,assetChange:a=null,retryInPlayer:l=!1}={}){if(Dt())return O.notify({kind:"warning",message:hn}),!1;if(!Ge.get()[e]?.runtime&&(await wl(e),Dt()))return O.notify({kind:"warning",message:hn}),
!1;let c=Ge.get()[e],d=c?.runtime&&!c.busy&&c.heldPick?await rg(e):{ok:!0},u=Ge.get()[e];if(a&&(u?.assetChange!==a||!pl(u)))return!1;let p=Date.now(),h=!!u?.runtime,f=!!u?.lost?.length,g=!!u?.busy||f,
b=Xh(),x={kind:"user",text:n,at:p,submission:b,followup:!!u?.busy,...a?{assetChange:a}:{},...u?.info?.model?{model:u.info.model,effort:u.info.effort??""}:{},...r.length?{attachments:r}:{}};Le(e,k=>({...k,
busy:h&&!f,activity:h&&!f?"thinking":k.activity,turnStartedAt:h&&!f?k.busy&&k.turnStartedAt?k.turnStartedAt:p:k.turnStartedAt,lastEventAt:p,failedTurn:null,items:[...lt(k).items,x]}));function y(k){let v={
kind:"error",text:k};l||(v.resend={text:t,shown:n,attachments:r}),Le(e,S=>{let A=gs({...S,items:[...S.items,v]},"error");return{...A,failedTurn:[{...x,followup:!1},v,A.items.at(-1)]}})}if(o(y,"failed"),
!u?.runtime)return y("This conversation could not be opened, so the message was not sent."),!s;if(!d.ok)return y("The model change did not go through, so the message was not sent."),!s;bs(e);try{let k=r.
length?`${r.map(Fh).join(`
`)}
${t}`:t,v=await nt("prompt.submit",{session_id:u.runtime,submission_id:b,text:k});g&&(v?.status==="queued"||v?.status==="streaming")&&Le(e,S=>{let A=S.items.findIndex(B=>B.submission===b);if(A===-1)return S;
let w={...S.items[A],followup:!1},C=S.items.filter(B=>B.submission!==b);if(v.status==="queued")return{...S,items:C,queued:[...S.queued??[],w]};let M=C.findIndex((B,K)=>K>=A&&B.kind==="end"),E=M===-1?A:
M+1;return{...S,items:[...C.slice(0,E),w,...C.slice(E)]}})}catch(k){let{message:v}=ve(k);return y(v),/not.?found|4007|unknown session/i.test(v)&&_i(e),!s}return!0}o(Ko,"sendBuildChat");async function Cu(e){
let t=Ge.get()[e];t?.runtime&&await nt("session.interrupt",{session_id:t.runtime}).catch(()=>{})}o(Cu,"stopBuildChat");async function vg(e){let t=Ge.get()[e];if(!(!t?.runtime||t.resuming)){if(Dt()){O.
notify({kind:"warning",message:hn});return}Le(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await nt("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,s=n?.pending??
n?.info?.pending_submissions??[];for(let l of vl(s)){if(Dt()){Le(e,c=>({...c,resuming:!1})),O.notify({kind:"warning",message:hn});return}await nt("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let a=Array.isArray(s)&&s.some(l=>l?.status==="queued");Le(e,l=>({...l,lost:[],resuming:!1})),a||await Ko(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){Le(e,r=>({...r,resuming:!1,lostFailure:ve(n).message}))}}}o(vg,"resumeBuildChat");async function Ku(e,t,n){let r=Ge.get()[e];if(!r?.runtime)return;let s=t.payload??{},a;if(t.requestId&&
t.kind==="clarify")a=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await nt("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!ve(l).notLoaded)throw l;if((await nt(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")a=nt("approval.resp\
ond",{session_id:r.runtime,choice:n,...s.request_id?{request_id:s.request_id}:{}});else{let l=s.prompt_id??s.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");a=nt("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await a;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Pi[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));Le(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){O.notify({kind:"error",
message:`Could not answer Hermes: ${ve(l).message}`})}}o(Ku,"answerBuildPrompt");function Dn(e){let t=bt();t&&typeof O.openSession=="function"&&O.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>O.notify({kind:"error",message:`Could not open the chat: ${ve(n).message}`}))}o(Dn,"openInFullChat");var Nu=o(e=>pl(e)&&!e.assetChange,"canSendAssetChange");async function wg(e,t,n,r){if(!Nu(Ge.get()[e]))return!1;let s={path:r[0].path,text:n};Le(e,p=>({...p,assetChange:s}));let a=!1,l=!1,c=null,d=o(()=>{
let p=Ge.get()[e];a||=p.items.at(-1)?.assetChange===s,l||=a&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&tl(s.path),Le(e,h=>({...h,assetChange:null,...c?{lastAssetChange:s}:{}})))},"finish"),u=Ge.
listen(d);try{return c=await Ko(e,t,n,r,{assetChange:s,mustLand:!0}),c}finally{c??=!1,d()}}o(wg,"sendAssetChange");async function kg(e,t,n,r,s,a){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await Be(ff,{game:e,...t},6e4)}catch(d){return a(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${ve(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){a();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return O.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return a(),O.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return O.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;a();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await s(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return O.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${ve(d).message}`}),!0}return O.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}o(kg,"restoreProjectBuild");function Ag(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}o(Ag,"ago");function xn(e,t=1e3){let[n,
r]=N(()=>Date.now());return T(()=>{if(!e)return;let s=null,a=o(()=>{s!==null&&(clearInterval(s),s=null)},"stop"),l=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"){a();return}r(Date.
now()),s===null&&(s=setInterval(()=>r(Date.now()),t))},"sync");return l(),typeof document<"u"&&document.addEventListener("visibilitychange",l),()=>{a(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",l)}},[e,t]),n}o(xn,"useNow");function xs(e){let t=Math.max(0,Math.round(e/1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.
floor(n/60)}h ${n%60}m`}o(xs,"spanWords");function Ti(e){let t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}o(Ti,"clock");function ys(e){if(!e)return"";try{
return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}o(ys,"timeOfDay");function vs({since:e}){let t=xn(!!e);return e?Ti(t-e):""}o(vs,"Elapsed");function Sg({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,s=[...e].reverse().find(c=>c.state==="built")??null,a="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[i("i",{className:"\
cs-b-spin"}),"Working · ",i(vs,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(a="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(a="warn",l=s?`Edited since build #${s.n}`:"Edited since the last build"):s?(a="good",l=`Build #${s.n} · up to date`):n.state==="ready"?(a="good",l="Built · up to date"):n.state==="failed"?
(a="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${a}`,children:[a==="quiet"?null:i("i",{className:"cs-b-pill-dot"}),l]}))}o(Sg,"BuildPill");var oS=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Eg({builds:e,busy:t,game:n,stored:r,onShow:s,onRestore:a}){let[l,c]=N(!1),[d,u]=N(null),[p,h]=N(null),[f,g]=N(!1),b=L(null);T(()=>{
if(!l){h(null);return}let A=!0;u(null),xl(n.id,r).then(M=>A&&u(M)).catch(()=>A&&u(!1));let w=o(M=>{b.current&&!b.current.contains(M.target)&&c(!1)},"onDown"),C=o(M=>{M.key==="Escape"&&c(!1)},"onKey");
return window.addEventListener("mousedown",w),window.addEventListener("keydown",C),()=>{A=!1,window.removeEventListener("mousedown",w),window.removeEventListener("keydown",C)}},[l,n.id,r,e]);let x=e[e.
length-1]??null,y=[...e].reverse().map(A=>({build:A,snapshot:yl(A,d),key:A.key})),k=y.find(({build:A,snapshot:w})=>A.state==="built"||A.state==="unknown"&&w)?.build??null,v=new Set(y.map(A=>A.snapshot?.
id)),S=[];for(let A of Array.isArray(d)?d:[]){let w=String(A.id),C=A.builds?.length||A.reason==="build"&&!A.buildRefs?.length,M=A.reason==="before-restore"||Number.isFinite(A.backup?.at),E=Number.isFinite(
A.backup?.at)?A.backup.at:A.at,B=new Date(E);(M||C&&!v.has(w))&&Number.isFinite(E)&&Number.isFinite(B.getTime())&&S.push({key:`snapshot:${w}`,snapshot:{id:w},at:E,savedAt:oS.format(B),backup:M})}return y.
push(...S.sort((A,w)=>w.at-A.at)),m("div",{className:"cs-b-swwrap",ref:b,children:[m(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:o(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",
children:[i(D,{name:"history",size:13}),i("span",{className:"cs-lbl",children:"Builds"}),e.length?i("span",{className:"cs-faint",children:e.length}):null,i(D,{name:"chevron-down",size:11})]}),l?m("div",
{className:"cs-b-sw-pop cs-b-builds",role:"menu",children:[i("span",{className:"cs-eyebrow",children:"Builds"}),y.length?i("div",{className:"cs-b-sw-list",children:y.map(({build:A,snapshot:w,key:C,savedAt:M,
backup:E})=>{let B=A===x,K=A===k,G=!A||A.state!=="failed"&&!(K&&B&&n.state!=="changed"),_=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,P=A?.title??(E?"Before-restore backup":"Saved snaps\
hot"),R=A?`build #${A.n}`:`${P.toLowerCase()} from ${M}`,I=A?[A.endAt?ys(A.endAt):null,A.unfinished?"unfinished":null,A.state==="failed"?"didn’t finish":A.state==="unknown"&&!w?"outcome unknown":K?n.
state==="changed"?"playing now · edited since":"playing now":null].filter(Boolean).join(" · "):E?`${M} · ${w.id}`:M;return m("div",{className:B?"cs-b-brow on":"cs-b-brow",children:[A?i("span",{className:`\
cs-b-bn${A.state==="failed"?" bad":B?"":" old"}`,children:`#${A.n}`}):i(D,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[i("b",{children:P}),i("small",{children:I})]}),p?.key===
C?m("span",{className:"cs-b-brow-acts",children:[i(U,{"aria-label":f?"Restoring…":`Restore ${R}`,disabled:f||t||!_||!G,onClick:o(async()=>{g(!0);try{await a(w,R,A?.title)&&c(!1)}finally{g(!1)}},"onC\
lick"),size:"sm",children:f?"Restoring…":A?`Restore #${A.n}`:"Restore snapshot"}),i(U,{disabled:f,onClick:o(()=>h(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"\
cs-b-brow-acts",children:[A?i(U,{onClick:o(()=>{c(!1),s(C)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,G?i(Ct,{label:t?`Wait until ${Ke} finishes`:w?`Put the game back to ${R}`:d===null?
"Looking for this build’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:i("span",{style:{display:"inline-flex"},children:i(U,{disabled:t||f||!w,onClick:o(
()=>h({key:C,snapshot:w}),"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},C)})}):d===null?null:i("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not l\
oad saved builds":"No builds yet."}),i("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the \
files from an earlier build."})]}):null]})}o(Eg,"BuildsMenu");var kl=new Map,Ii;function sS(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Ii??=new IntersectionObserver(n=>{for(let r of n)kl.get(r.target)?.(r.isIntersecting)}),kl.set(e,t),Ii.
observe(e),()=>{kl.delete(e),Ii.unobserve(e),kl.size||(Ii.disconnect(),Ii=null)}}o(sS,"observe");function ws(e=!0){let t=L(null),[n,r]=N(!1);return T(()=>e&&t.current?sS(t.current,r):void 0,[e]),[t,n]}
o(ws,"useOnScreen");var iS={get:o(()=>null,"get")};function Cg(e,t){let n=ce(O.state.profile??iS),r=gt().selection?.profile??n,s=e?.imageVersion,a=e?.id,l=Se({queryKey:[Y,"gameImage",r,a,s],queryFn:o(async()=>{let c=await xt(
kf,{id:a,version:s});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&a&&s),staleTime:1/0,gcTime:30*6e4,refetchInterval:o(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:o((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return s?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}o(Cg,"useGameImageQuery");function On(e,t){return Cg(e,t).image}o(On,"useGameImage");function Lr(e){let[t,n]=ws(!!e?.imageVersion),{image:r,pending:s}=Cg(
e,n);return[t,r,s]}o(Lr,"useVisibleGameImage");function ks({game:e,...t}){let[n,r,s]=Lr(e);return i(Vt,{...t,image:r,imageRef:n,pending:s})}o(ks,"Cartridge");function Vt({image:e,imageRef:t,pending:n=!1,title:r,note:s=null,label:a,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,h=e?.cover,f=L(!1);return f.current||=n,m("button",{"aria-label":a??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
i("span",{className:"slot",children:p?i("img",{alt:h?`${r} cover art`:`${r} title screen`,className:f.current?"late":void 0,draggable:!1,src:p}):m("span",{className:"ph",children:[r,s&&!n?i("small",{children:s},
"note"):null]})},"slot"),p&&!h?m("span",{className:"nocover",children:[i(D,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?i("span",{className:"hov",children:i("span",{children:i(D,{name:"play",
size:22})})},"hov"):null]})}o(Vt,"CartridgeButton");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}o(Nt,"watchSize");function At(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,s=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${s}`:s}o(At,"formatBytes");var Bu=o(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Di(e){return`Build ${Bu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
o(Di,"buildPrompt");var Ru={gbstudio:"GB Studio",gbdk:"GBDK"},Oi={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Kg(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Ru[e.kind]??e.kind??null:null,e.rom?.size?At(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${Ag(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}o(Kg,"gameMeta");function Ng(e){return`The last build of ${Bu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}o(Ng,"fixPrompt");function Bg({game:e}){let[t,n]=Lr(e);return i("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?i("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):i(D,{name:e?"game":"sparkle",size:12})})}o(Bg,"SwitcherThumb");function Rg(e,t,n,r){let s=o((a,l)=>a?.waiting?"Needs your answer":a?.busy?`${Ke} is working…`:a?.unread?"New reply":l,"s\
ub");return[...t.map(a=>{let l=n[a.storedId]??null;return{key:`pending:${a.storedId}`,title:a.name||"New game",sub:s(l,"Setting up…"),state:l,game:null,pending:a,stored:a.storedId}}),...e.filter(a=>a.
buildSession||a.id===r).map(a=>{let l=a.buildSession?n[a.buildSession]??null:null,c=!!a.buildSession&&a.session?.thisProfile!==!1;return{key:a.id,title:a.title,sub:a.buildSession?s(l,(Oi[a.state]??Oi.
unbuilt)[1]):"New editing chat",state:l,game:a,stored:c?a.buildSession:null}})]}o(Rg,"switcherEntries");var Mu=o(e=>e?.waiting?i("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?i(
"i",{"aria-label":`${Ke} is working`,className:"cs-b-spin"}):e?.unread?i("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),aS=o(e=>(Oi[e.state]??Oi.unbuilt)[1],"libraryWhen");function Mg({
entries:e,library:t,selected:n,title:r,onSelect:s,onOpenChat:a,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=o(()=>{},"onRequestSeen")}){let[p,h]=N(!1),[f,g]=N("menu");T(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),h(!0),u())},[d?.seq]);let[b,x]=N(""),[y,k]=N(null),v=L(null),S=L(null),A=e.filter(Q=>Q.key!==n),w=A.filter(Q=>Q.state?.waiting).length,C=A.filter(Q=>Q.state?.busy&&!Q.
state?.waiting).length,M=A.some(Q=>Q.state?.unread),E=b.trim().toLowerCase(),B=E?t.filter(Q=>Q.title.toLowerCase().includes(E)):t,K=o(()=>{h(!1),g("menu"),x(""),k(null)},"close");T(()=>{if(!p)return;let Q=o(
()=>[...v.current?.querySelectorAll?.(y?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),z=o(q=>{v.current&&!v.current.contains(q.target)?K():y&&!q.target.closest?.(".cs-b-ctx")&&
k(null)},"away"),$=o(q=>{if(q.key==="Escape")q.preventDefault(),y?k(null):f==="library"?(g("menu"),x("")):(K(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(q.key==="ArrowDown"||q.key==="\
ArrowUp"){let se=Q(),le=se.indexOf(document.activeElement);q.preventDefault(),se[(le+(q.key==="ArrowDown"?1:-1)+se.length)%se.length]?.focus?.()}},"key");return document.addEventListener("mousedown",z),
window.addEventListener("keydown",$),()=>{document.removeEventListener("mousedown",z),window.removeEventListener("keydown",$)}},[p,f,!!y]),T(()=>{if(p)if(y)v.current?.querySelector?.(".cs-b-ctx button\
:not(:disabled)")?.focus?.();else if(f==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let Q=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(Q.find(z=>z.
getAttribute("aria-current")==="true")??Q[0])?.focus?.()}},[p,f,y?.key]);let G=o(Q=>{K(),s(Q)},"pick"),_=o((Q,z,$)=>{if(!Q.stored)return;let q=S.current?.getBoundingClientRect?.();k({key:Q.key,x:q?z-q.
left:16,y:q?$-q.top:16})},"openMenuAt"),P=y?e.find(Q=>Q.key===y.key):null,R=P?m("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(y.x,200),top:y.y},children:[
m("button",{onClick:o(()=>{K(),a(P.stored)},"onClick"),role:"menuitem",type:"button",children:[i(D,{name:"link-external",size:12}),"Open in full chat"]}),i("hr",{}),m("button",{className:"danger",disabled:!!P.
state?.busy,onClick:o(()=>{K(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${Ke} to finish first`:void 0,type:"button",children:[i(D,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,F=e.filter(Q=>Q.game).map(Q=>Q.title),j=F.length?F.length===1?`${F[0]} is already open above.`:F.length===2?`${F[0]} and ${F[1]} are already open above.`:
`${F.length} games you’re editing are already open above.`:null,H=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:o(()=>G("new"),"onClick"),role:"menuit\
em",type:"button",children:[i("span",{className:"cs-b-sw-thumb add",children:i(D,{name:"add",size:14})}),i("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:o(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[i("span",{className:"cs-b-sw-thumb edit",children:i(D,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[i("b",{children:"Edit a game"}),i("small",{children:"Open one from your library"})]}),i("span",{className:"cs-b-sw-go",children:i(D,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
i("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,i("div",{className:"cs-b-sw-list",children:e.map((Q,z)=>m("button",{"aria-current":n===Q.key?"true":void 0,className:`cs-b-game${Q.
state?.waiting?" wait":""}`,onClick:o(()=>G(Q.key),"onClick"),onContextMenu:o($=>{Q.stored&&($.preventDefault(),_(Q,$.clientX,$.clientY))},"onContextMenu"),onKeyDown:o($=>{if(Q.stored&&($.key==="Conte\
xtMenu"||$.shiftKey&&$.key==="F10")){$.preventDefault();let q=$.currentTarget.getBoundingClientRect();_(Q,q.left+40,q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[i(Bg,{game:Q.game}),
m("span",{className:"nm",children:[i("b",{children:Q.title}),i("small",{children:Q.sub})]}),Mu(Q.state),z<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",z+1]}):null]},Q.key))},"list"),e.length||
t.length?null:i("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],J=[m("button",{className:"cs-b-sw-back",onClick:o(()=>{g("menu"),x("")},"onClick"),
type:"button",children:[i(D,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[i(D,{name:"search",size:12}),i("input",{"aria-label":"Search your gam\
es",onChange:o(Q=>x(Q.target.value),"onChange"),onKeyDown:o(Q=>{Q.key==="Enter"&&B[0]&&(Q.preventDefault(),G(B[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),i("div",{className:"\
cs-b-sw-list",children:B.map(Q=>m("button",{className:"cs-b-game",onClick:o(()=>G(Q.id),"onClick"),role:"menuitem",type:"button",children:[i(Bg,{game:Q}),m("span",{className:"nm",children:[i("b",{children:Q.
title}),i("small",{children:aS(Q)})]}),i("span",{className:"go",children:"Start editing"})]},Q.id))},"shelf"),B.length?null:i("p",{className:"cs-faint cs-b-sw-empty",children:E?"No game by that name.":
"Every game is already open above."},"none"),j?i("p",{className:"cs-b-sw-foot",children:j},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:v,children:[m("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:o(()=>p?K():h(!0),"onClick"),type:"button",children:[i("h2",{className:"cs-word",children:r}),i(D,{name:"chevr\
on-down",size:14})]}),w?i("button",{className:"cs-b-needs",onClick:o(()=>h(!0),"onClick"),title:A.filter(Q=>Q.state?.waiting).map(Q=>Q.title).join(", "),type:"button",children:`${w} needs you`}):C?m("\
span",{className:"cs-b-others",children:[i("i",{className:"cs-b-spin"}),`${C} working`]}):M?i("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?m("div",{"aria-label":f===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${f==="library"?" lib":""}`,ref:S,role:"menu",children:[...f==="library"?J:H,R]}):null]})}o(Mg,"BuildSwitcher");var Pu=126,Pg=560;function lS(e){let t=o(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=o(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,s)=>({entry:r,index:s})).sort((r,s)=>t(r.entry)-
t(s.entry)||n(s.entry)-n(r.entry)||r.index-s.index).map(r=>r.entry)}o(lS,"shelfOrder");function cS(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}o(cS,"labelNote");function dS(e,t,n){let r=Math.max(1,Math.floor((e+26)/Pu));return t+(n?1:0)<=r?t:Math.max(0,r-1)}o(dS,"shelfFit");function _g({entries:e,others:t,onSelect:n,onAll:r}){let s=L(
null),[a,l]=N({width:5*Pu,height:Pg});T(()=>{let p=s.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let h=o(()=>l({width:Math.min(p.clientWidth-48,8*Pu),height:p.clientHeight}),
"measure");return h(),Nt(h,p)},[]);let c=lS(e);if(!c.length||a.height<Pg)return i("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:s});let d=c.slice(0,dS(a.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:s,children:[...d.map(p=>m("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
i(ks,{game:p.game,label:`${p.title}, ${p.sub}`,note:cS(p.game),onClick:o(()=>n(p.key),"onClick"),title:p.title}),m("span",{className:"cap",children:[i("b",{title:p.title,children:p.title}),m("small",{
children:[Mu(p.state),p.sub]})]})]},p.key)),u?m("div",{className:"cs-b-shelf-cart all",children:[i("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:o(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),m("span",{className:"cap",children:[i("b",{children:"All games"}),i("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}o(_g,"CartShelf");var As={firmware:"https://support.modretro.com/en_us/articles/chromatic-firmware-updater-ryhoYnzCx",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"\
https://github.com/ThePickle31/hermretro/releases"};function Jt({ctx:e,href:t,children:n,variant:r="link"}){return m(U,{onClick:o(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,
children:[n,i(D,{name:"link-external",size:12})]})}o(Jt,"ExternalLink");function Tg({command:e}){return m("div",{style:{...$d.row,gap:4},children:[i("code",{className:"font-mono",style:$d.code,children:e}),
i(Xo,{appearance:"icon",label:"Copy command",text:e})]})}o(Tg,"CommandLine");async function Xt(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let s=await e.os?.writeClipboard?.(t).catch(()=>!1);
O.notify({kind:"info",message:s?n:t})}}o(Xt,"revealOrCopy");var uS={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},pS={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},mS=new Map(Object.entries(pS).flatMap(([e,t])=>t.map(n=>[n,e]))),Ig=o(e=>uS[mS.get(String(e??"").toLowerCase())]??null,"providerBrand");var fS=[`${Y}-session`,"page-art"];function yn(e=null){let{data:t}=Se({queryKey:fS,queryFn:o(()=>e(Cf,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}o(yn,"usePageArt");function Al(e){let t=yn()?.logos,n=Ig(e),r=t?.[n?.light],s=t?.[n?.dark];return r&&s?{...n,light:r,dark:s}:null}o(Al,"useProvider\
Logo");var Dg="gameJobs",Gi=ye(null),_u=new Set,No=ye({}),Bo=ye(0),hS={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Deleting…"},jr=o(e=>hS[e?.
kind]??"Working…","jobLabel"),et=o(e=>e?.state==="running","running");function Og(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;t&&(t("plugin.hermretro.\
job",n=>{n?.payload?.id&&Tu(e,n.payload)}),t("plugin.hermretro.updates",()=>Bo.set(Bo.get()+1)))}o(Og,"watchJobs");function Tu(e,t){let n=No.get()[t.id];No.set({...No.get(),[t.id]:t}),!et(t)&&n?.state!==
t.state&&(Bo.set(Bo.get()+1),gS(t),bS(e,t))}o(Tu,"record");function gS(e){let t=e.kind==="delete"?e.result??e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&
(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";Jn("games.removed",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&Jn("games.removed",{id:n.id,part:"\
everything",deleted:n.deleted??[],left:!1})}o(gS,"removed");function bS(e,t){Fr(e)[t.id]&&(t.state==="failed"&&t.error?.code!=="CANCELLED"&&O.notify({kind:"error",message:t.error?.error||"The change d\
id not finish."}),t.state==="succeeded"&&t.result?.warning&&O.notify({kind:"warning",message:t.result.warning}),t.state!=="needsChoice"&&zr(e,t.id))}o(bS,"settle");function Fr(e){return Gi.get()===null&&
Gi.set(e.storage.get(Dg,{})??{}),Gi.get()}o(Fr,"started");function Iu(e,t){e.storage.set(Dg,t),Gi.set(t)}o(Iu,"keep");function zr(e,t){let{[t]:n,...r}=Fr(e);Iu(e,r)}o(zr,"forget");function Gn(e){return Fr(
e),ce(Gi)}o(Gn,"useStarted");async function Zt(e,t,n){let r=Vn();Iu(e,{...Fr(e),[r]:{method:t,params:n}}),_u.add(r);let s;try{s=await Be(t,{...n,requestId:r})}catch(a){return a instanceof Rn||ve(a).notLoaded?
(zr(e,r),{error:Ve(a,"install games")}):{requestId:r}}finally{xS(e,r)}return s?.ok===!0&&s.job?(Tu(e,s.job),{job:s.job}):(zr(e,r),{error:s?.error||"The change could not start."})}o(Zt,"startJob");function xS(e,t){
_u.delete(t);let n=Fr(e)[t];n&&Iu(e,{...Fr(e),[t]:{...n,sentAt:Date.now()}})}o(xS,"sent");function yS(e,t,n){return!_u.has(t)&&(Fr(e)[t]?.sentAt??0)<n}o(yS,"couldSee");function Ro(e,t,n){let r=ze(),s=ce(
No),a=ce(Bo),l=Gn(e),d=Object.keys(l??{}).some(p=>!s[p])||Object.values(s).some(et)||(n??[]).some(p=>et(p.job)),u=Se({queryKey:[Y,"gameJobs",t],queryFn:o(async()=>{let p=Date.now();return{...await Be(
Af,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return T(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))return;let p=new Set(u.data.
jobs.map(b=>b.id)),h=u.data.askedAt??0,f=o(b=>!p.has(b)&&yS(e,b,h),"gone");for(let b of u.data.jobs)Tu(e,b);for(let b of Object.keys(Fr(e)))f(b)&&zr(e,b);let g=Object.values(No.get()).filter(b=>et(b)&&
f(b.id));g.length&&(No.set(Object.fromEntries(Object.entries(No.get()).filter(([b])=>!g.some(x=>x.id===b)))),Bo.set(Bo.get()+1))},[u.data]),T(()=>{a&&(r.invalidateQueries({queryKey:[Y,"games"]}),r.invalidateQueries(
{queryKey:[Y,"gameBuildStatus"]}))},[a]),s}o(Ro,"useJobs");function Ur(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&et(r))??n}o(Ur,"jobFor");function Li({ctx:e,setup:t,install:n,refresh:r}){let[s,a]=N(null),[l,c]=N("");async function d(u){c("");try{let p=await Be(un,{action:u});u==="cancelLogin"?a(null):p?.waiting?a(p):(a(null),p?.error?c(
p.error):r())}catch(p){a(null),c(Ve(p,"sign in"))}}return o(d,"signIn"),T(()=>{if(!s?.waiting)return;let u=setTimeout(()=>{d("loginStatus")},1500);return()=>clearTimeout(u)},[s]),m("div",{className:"c\
s-share-setup",children:[t.git?t.gh?s?.waiting?m(We,{children:[s.userCode?m(We,{children:[i("code",{children:s.userCode}),i(Xo,{label:"Copy code",text:s.userCode}),i(Jt,{ctx:e,href:"https://github.com\
/login/device",children:"Continue on GitHub"})]}):"Waiting for GitHub…",i(U,{variant:"ghost",onClick:()=>{d("cancelLogin")},children:"Cancel sign-in"})]}):i(U,{onClick:()=>{d("login")},children:"Sig\
n in with GitHub CLI"}):m(We,{children:[i(U,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for HermRetro"}),m(Jt,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:[
"GitHub CLI v",t.version]})]}):m(We,{children:[t.installer?i(U,{onClick:()=>{n("installGit")},children:"Install Git with system tools"}):null,i(Jt,{ctx:e,href:"https://git-scm.com/downloads",children:"\
Git installation guide"})]}),l?i("div",{role:"alert",children:l}):null]})}o(Li,"GithubSetup");function Sl({ctx:e,game:t,busy:n}){let[r,s]=N(!1),a=L(null);if(!t||t.install||t.imported)return null;function l(c){a.current=c.currentTarget,s(!0)}return o(l,"show"),m(We,{children:[m(U,{variant:"outl\
ine",size:"sm",disabled:n,onClick:l,children:[i(D,{name:"link-external",size:13}),"Share"]}),i(ct,{open:r,onOpenChange:s,children:r?i(SS,{opener:a,ctx:e,game:t,close:()=>s(!1)},t.id):null})]})}o(Sl,"S\
hareButton");function Gg(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB"}o(Gg,"size");function Du({label:e,choices:t,value:n,change:r}){return i("div",{className:"\
cs-share-options",role:"group","aria-label":e,children:t.map(([s,a,l])=>m("button",{type:"button","aria-pressed":s===n,onClick:()=>r(s),children:[l?i(D,{name:l,size:14}):null,a]},s))})}o(Du,"Choices");
function cr({name:e,children:t}){return m("div",{className:"cs-share-row",children:[i("span",{children:e}),t]})}o(cr,"Row");function vS({game:e,report:t,github:n}){let r=On(e,!0),s=yn(),a=t?.manifest,
l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,a&&a.length+(a.length===1?" file":" files"),a&&Gg(a.reduce((d,u)=>d+u.size,0))];return m("div",{className:"cs-share-game",children:[i("div",{"ari\
a-hidden":"true",style:{"--cs-cart":s?`url("${s.cart}")`:void 0},children:s?i(Vt,{disabled:!0,image:r,title:l}):i(D,{name:"game",size:36})}),m("div",{className:"cs-share-title",children:[i("h3",{children:l}),
i("code",{children:c.filter(Boolean).join(" · ")})]}),n?m("strong",{children:[i(D,{name:"globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[i(D,{name:"shield",size:14}),
"No GitHub access"]})]})}o(vS,"GameSummary");function Ou(e){return e.code==="GH_MISSING"||e.code==="GH_SIGNED_OUT"}o(Ou,"setupProblem");function wS({files:e,changed:t,warnings:n}){let[r,s]=N(null),a=L(
null),l=r==="files"&&t?new Set(t):null;T(()=>{r&&a.current?.scrollIntoView?.({block:"start"})},[r]);function c(d){s(u=>u===d?null:d)}return o(c,"toggle"),m("div",{className:"cs-share-details",ref:a,children:[
m("div",{className:"cs-share-review",children:[e?m("button",{type:"button","aria-expanded":r==="files",onClick:()=>c("files"),children:[i(D,{name:"file",size:14}),"Review files (",e.length,")"]}):null,
n.length?m("button",{type:"button",className:"cs-share-warn","aria-expanded":r==="warnings",onClick:()=>c("warnings"),children:[i(D,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warni\
ngs"]}):null]}),r==="files"?e?.map(d=>i(cr,{name:d.path,children:m("code",{children:[l?.has(d.path)?"Changed · ":"",Gg(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>i("div",{className:"cs-sha\
re-warn",children:d.message},u)):null]})}o(wS,"ReviewDetails");function kS({ctx:e,result:t,close:n}){let r=t.settled||t;return m("div",{className:"cs-share-result",children:[i("h3",{children:r.result===
"dropped"?"Upload interrupted":r.url?"Published":"Exported"}),m("code",{children:[r.path||r.repo," · v",r.version]}),m("div",{className:"cs-share-actions",children:[r.url?i(Jt,{ctx:e,href:r.url,children:"\
Open on GitHub"}):i(U,{variant:"outline",onClick:()=>{Xt(e,r.path,"Export path copied.")},children:"Show in folder"}),r.url?i(U,{variant:"outline",onClick:()=>{e.os.writeClipboard(r.url)},children:"Co\
py link"}):null,i(U,{onClick:n,children:"Done"})]})]})}o(kS,"Result");var AS={starting:"Starting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publi\
shing…",installing:"Installing…"};function SS({ctx:e,game:t,close:n,opener:r}){let s=Ro(e,"share",[t]),a=Gn(e),[l,c]=N(()=>Object.keys(a||{}).find(X=>a[X].params.id===t.id&&[mi,un].includes(a[X].method))),
d=s[l],[u,p]=N(()=>a?.[l]?.params.kind||(a?.[l]?.method===un?"publish":"export")),h=u==="publish",[f,g]=N({mode:"source",format:"folder"}),[b,x]=N(null),[y,k]=N(!1),[v,S]=N(null),[A,w]=N(!1),[C,M]=N(""),
[E,B]=N(!1),[K,G]=N(0),_=L(0),P=o(()=>G(X=>X+1),"refresh"),R=!!(l&&(!d||et(d))),I=["installCli","installGit"].includes(d?.kind),F=d?.result&&!I?d.result:b?.settled?b:null;T(()=>{d?.state==="failed"?(M(
d.error?.error||"Try again."),c(null),k(!1),x(null)):I&&d?.state==="succeeded"?(c(null),P()):l&&!d&&!a?.[l]&&(c(null),M("Connection lost. Check the destination before retrying."))},[l,d,a,I]);async function j(X){
let re=++_.current;B(!0),M("");try{if(h&&!X){let fe=await Be(un,{action:"status"});if(re!==_.current)return;if(!fe?.ok)throw new Error(fe?.error||"Could not check GitHub setup.");if(S(fe),!fe.git||!fe.
gh){x(null);return}}let ae=await Be(mi,{...f,id:t.id,kind:u,action:"review"});if(re!==_.current)return;if(!ae||ae.error){M(ae?.error||"Could not review the game."),x(fe=>fe&&{...fe,review:null});return}
h&&ae.blocking?.some(Ou)?w(!0):h&&ae.github?.signedIn&&w(!1),x(ae),k(!!(X&&ae.review))}catch(ae){re===_.current&&M(Ve(ae,"review the game"))}finally{re===_.current&&B(!1)}}o(j,"review"),T(()=>(l||j(!1),
()=>{_.current+=1}),[u,K]);function H(X,re){_.current+=1,B(!1),M(""),k(!1),x(ae=>ae&&{...ae,review:null,blocking:[],warnings:[],manifest:null,removed:[]}),g(ae=>({...ae,[X]:re,...X==="account"?{repo:void 0,
copyright:void 0}:{}})),["mode","format","account","bump"].includes(X)&&P()}o(H,"change");function J(){w(!1),x(X=>X&&{...X,blocking:X.blocking?.filter(re=>!Ou(re))}),P()}o(J,"signedIn");function Q(X){
X!==u&&(x(null),S(null),w(!1),k(!1),p(X))}o(Q,"tab");async function z(X){B(!0),M("");let re=X!=="confirm",ae=await Zt(e,re?un:mi,re?{action:X,id:t.id}:{action:X,id:t.id,kind:u,review:b.review});B(!1),
ae.error?(M(ae.error),k(!1),x(null)):c(ae.job?.id||ae.requestId)}o(z,"begin");async function $(){try{let X=await Be(mi,{action:"cancel",id:t.id,requestId:l});X?.ok||M(X?.error)}catch(X){M(Ve(X,"cancel\
 sharing"))}}o($,"cancel");async function q(){let X=await e.os.pickOpenPath({directories:!0,title:"Export destination"});X&&H("destination",X)}o(q,"browse");function se(X,re,ae,fe){let He=(y&&re!=="bu\
mp"?ae:f[re])??ae??"";return i(cr,{name:X,children:re==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[i("input",{"aria-label":X,value:He,onChange:Pe=>H(re,Pe.target.value)}),
m("button",{type:"button",onClick:()=>{q()},children:[i(D,{name:"folder",size:14}),"Browse"]})]}):y?i("strong",{children:He}):fe?i("select",{"aria-label":X,value:He,onChange:Pe=>H(re,Pe.target.value),
children:fe.map(Pe=>i("option",{value:Pe,children:Pe},Pe))}):i("input",{"aria-label":X,value:He,maxLength:re==="changes"?300:void 0,onChange:Pe=>H(re,Pe.target.value)})})}o(se,"field");let le=b?.manifest,
oe=[...new Set([b?.github?.login,...v?.accounts||[]].filter(Boolean))],xe=b?.blocking||[],ge=h&&v&&(!v.gh||!v.git||A),W=ge?xe.filter(X=>!Ou(X)):xe,Z=b?.warnings?.find(X=>X.code==="PUBLIC_HISTORY"),de=(b?.
warnings||[]).filter(X=>X.code!=="PUBLIC_HISTORY"),Ee=b?.repo?.state==="missing"?"Create & publish":b?.published?"Publish update":"Publish",we=f.format==="zip"?"Export ZIP":"Export folder",V=b?.review&&
(!h||y);function ne(X){r.current?.isConnected&&(X.preventDefault(),r.current.focus({preventScroll:!0}))}return o(ne,"restoreFocus"),m(dt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:ne,children:[m(ot,{children:[i(st,{children:"Share game"}),!F&&!R?m(We,{children:[i(Du,{label:"Destination",value:u,change:Q,choices:[["export","Export","desktop-dow\
nload"],["publish","GitHub","github"]]}),i("span",{children:h?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),
F?i(kS,{ctx:e,result:F,close:n}):R?m("div",{className:"cs-share-result",role:"status",children:[AS[d?.step]||"Connecting…",d&&!I&&["starting","checking"].includes(d.step)?i(U,{variant:"outline",onClick:()=>{
$()},children:"Cancel"}):null,C]}):m(We,{children:[m("div",{className:"cs-share-body",children:[i(vS,{game:t,report:b,github:h}),i(cr,{name:"Contents",children:y?i("strong",{children:f.mode==="source"?
"Source":"Game only"}):i(Du,{label:"Contents",value:f.mode,change:X=>H("mode",X),choices:[["source","Source"],["game","Game only"]]})}),le?i(cr,{name:"ROM",children:i("code",{children:b.rom||"Not incl\
uded"})}):null,h?ge?m(We,{children:[v.git&&v.gh&&oe.length?i(cr,{name:"Account",children:m("select",{"aria-label":"Account",value:"",onChange:X=>H("account",X.target.value),children:[i("option",{value:"",
disabled:!0,children:"Choose account"}),oe.map(X=>i("option",{value:X,children:X},X))]})}):null,i(Li,{ctx:e,setup:v,install:z,refresh:J})]}):b?.github?.signedIn?m(We,{children:[oe.length>1&&!y?se("Acc\
ount","account",b.github.login,oe):m(cr,{name:"Account",children:["@",b.github.login]}),b.published||y?i(cr,{name:"Repository",children:i("code",{children:b.repo.name})}):se("Repository","repo",b.repo.
name),se("License","license",b.licence,b.licenses),se("Copyright","copyright",b.copyright),b.published?se("Version bump","bump","patch",["patch","minor","major"]):null,se("Changelog","changes",b.changes||
f.changes),b.published?m("details",{children:[i("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(X=>i(cr,{name:"v"+X.version,children:m("code",{children:[X.commit.slice(
0,8)," · ",X.source?"Source":"Game only"]})},X.commit))]}):null]}):null:m(We,{children:[i(cr,{name:"Format",children:i(Du,{label:"Format",value:f.format,change:X=>H("format",X),choices:[["folder","Fo\
lder"],["zip","ZIP"]]})}),se("Destination","destination",b?.destination),se("Name","name",b?.name)]}),C?i("div",{role:"alert",children:C}):null,W.map((X,re)=>i("div",{role:"alert",children:X.message},
re)),Z?i("div",{className:"cs-share-warn",children:Z.message}):null,b?.removed?.length?m("details",{open:!0,children:[m("summary",{children:["Removed from this version (",b.removed.length,")"]}),b.removed.
map(X=>i("div",{children:X},X))]}):null,le||de.length?i(wS,{files:le,changed:h&&b.changed,warnings:de}):null]},u),m("div",{className:"cs-share-actions",children:[i("button",{type:"button",onClick:y?()=>k(
!1):n,children:y?"Back":"Cancel"}),ge?i("button",{type:"button",disabled:E,onClick:P,children:"Check again"}):m("button",{type:"button",className:"cs-share-primary",disabled:E||h&&b?.github?.signedIn&&
!f.changes?.trim()&&!C,onClick:()=>V?void z("confirm"):void j(!0),children:[i(D,{name:h?"cloud-upload":"desktop-download",size:15}),E?"Checking…":V?h?Ee:we:h?"Review upload":"Review export"]})]})]})]})}
o(SS,"SharePanel");var Lg=`.cs-game-actions,.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.cs-game-actions{align-self:end}:root [data-slot=dialo\
g-overlay].cs-share-overlay{
backdrop-filter:blur(2px);background:color-mix(in srgb,black 58%,transparent)}:root [data-slot=dialog-content].cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none\
;
max-height:calc(100% - 32px);inset:50% auto auto 50%;translate:-50% -50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-prim\
ary);
font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:co\
lumn;
gap:0;min-height:0;overflow:hidden;padding:0}.cs-share [data-slot=dialog-header]{align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px s\
olid
var(--ui-stroke-secondary)}.cs-share [data-slot=dialog-header] h2[data-slot=dialog-title],.cs-share h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${$e};margin:0;text-transform:upperca\
se;
color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-height:0;overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-s\
hare-options{
display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-share-review button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;just\
ify-content:center;
align-items:center;gap:7px;font:700 11px/1.3 ${ee};letter-spacing:.08em;text-transform:uppercase;cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-seco\
ndary);
padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review button:hover{color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);co\
lor:var(--ui-bg-editor)}
.cs-share [data-slot=dialog-header] .cs-share-options{gap:31px;border:0}.cs-share [data-slot=dialog-header] .cs-share-options button{font:700 17px/1 ${$e};letter-spacing:normal;padding:5px 0;border-bo\
ttom:2px
solid transparent}.cs-share [data-slot=dialog-header] .cs-share-options [aria-pressed=true]{background:transparent;color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px\

0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share-game strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${ee};
color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${ee};color:var(--ui-text-secondary);overflow-wrap:anywhere}.cs-share-game code{font-size:11px}
.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-secondary);padding:7px 0;min-height:46px}.cs-share-row>span\
{
color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${$e};text-transform:uppercase}.cs-share-path{display:flex;justify-content:flex-end;gap:6px}.cs-share-row input,.cs-s\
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
color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${$e};letter-spacing:.015em;padding:0 19px;background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-act\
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
.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var Fg=`.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-dev .dot{background:var(--ui-text-quaternary);flex:none;height:8px;\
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
.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard h3{font:700 20px/1 ${$e};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;\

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
white-space:nowrap}`;var zg=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}.cs-flash .cs-col{gap:10px}.cs-flash-fa\
cts{display:grid;
gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fact{display:contents}.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-te\
xt-primary);
font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${ee};overflow-wrap:anywhere}.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-tex\
t-secondary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-flash-devices{display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;ma\
rgin-left:8px;
opacity:.8}`;async function dr(e,t={},n){try{return await Be(xf,{action:e,...t},n)}catch(r){return{ok:!1,error:Ve(r,"install on your Chromatic")}}}o(dr,"askDevice");var Gu=ye(0),Lu=ye(0),Fi=new Map,ES=["scanning","dispatching","flashing"],CS={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},KS=o(
()=>Gu.set(Gu.get()+1),"followFlashes"),jg=o(()=>Lu.set(Lu.get()+1),"forgetDeviceStatus");function Ug(e){e?.requestId&&Fi.set(e.requestId,vn(e)?"following":"told"),KS()}o(Ug,"followFlash");var vn=o(e=>!!e&&
e.phase!=="settled","writing");function El(e){return vn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":CS[e?.outcome]??null}o(El,"flashLabel");function Wg(e){e.outcome===
"succeeded"?O.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&O.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}o(Wg,"tell");function NS(e){for(let t of e){let n=Fi.get(t.requestId);vn(t)?n!=="told"&&Fi.set(t.requestId,"following"):n==="following"&&(Fi.set(t.requestId,"told"),Wg(t))}}o(NS,
"observe");function Fu(e){let t=ze(),n=ce(Gu),r=ce(Lu),s=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),a=Se({queryKey:[Y,"deviceInstall",r],queryFn:o(()=>dr("status"),"queryFn"),enabled:n>
0||s.some(vn),refetchInterval:o(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(vn)||ES.includes(p?.session?.state)||s.some(vn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=a.data?.ok===!0?Object.values(a.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...s,...l].map(u=>[u.game,u]));return T(()=>{n>0&&a.refetch?.()},[n]),T(()=>{NS(l),l.some(u=>u.phase==="\
settled"&&Fi.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[Y,"games"]})},[a.data]),{ops:c,check:o(async u=>{let p=await dr("check",{game:u.id});p.ok!==!0?O.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?O.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Wg(p.record),t.invalidateQueries({queryKey:[
Y,"games"]}),a.refetch?.()},"check")}}o(Fu,"useDeviceOps");function qg(){return i("div",{"aria-hidden":!0,className:"cs-art"})}o(qg,"Art");function $g({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[i(Jt,{ctx:e,href:As.quickstart,children:"ModRetro Chromatic quickstart"})]}),
i("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}o($g,"Footer");function Cl({title:e,children:t}){return m("div",{className:"cs-page-head",children:[i("div",{className:"cs-col",children:i("h2",{className:"cs-w\
ord cs-title",children:e})}),t?i("div",{className:"cs-row",children:t}):null]})}o(Cl,"PageHead");function Ss({run:e,disabled:t,icon:n,title:r,variant:s="outline",children:a}){let[l,c]=N(!1);return i(Ct,
{label:r??a,children:i("span",{style:{display:"inline-flex"},children:m(U,{disabled:t||l,onClick:o(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:s,"aria-label":n&&typeof a==
"string"?a:void 0,children:[n?i(D,{name:l?"loading":n,size:14,spinning:l}):null,n?i("span",{className:"cs-lbl",children:a}):a]})})})}o(Ss,"AsyncButton");function Hg({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[i("span",{className:"cs-faint",children:"Games folder"}),i("span",{className:"cs-mono",title:t,
children:t}),m(U,{onClick:o(()=>{Xt(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[i(D,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}o(Hg,"GamesFolder");function St({children:e}){return i("p",{className:"cs-lede",children:e})}o(St,"Lede");function Yg({tone:e="",children:t}){return m("span",{className:`cs-chip ${e}`,children:[i("i",{}),t]})}o(Yg,"Chip");
function Wr({children:e,tone:t}){return i("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}o(Wr,"Small");function Qg({rows:e}){return i("dl",{className:"cs-facts",children:e.flatMap(
([t,n])=>[i("dt",{children:t},`t-${t}`),i("dd",{children:n},`d-${t}`)])})}o(Qg,"Facts");var Mo=ye(null),Vg=o(()=>ce(Mo),"useFlash"),BS={NOT_BUILT:"Build it first",CHANGED:"Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cart\
ridge ROM"};function Kl(e,{hardwareOn:t,busy:n}){return t?n?"Busy":e.state==="unchecked"?null:e.flash?.ok===!1?BS[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first":"Needs your Chromatic"}
o(Kl,"installBlocked");var zu=o(e=>Mo.get()===e,"current");function Es(e,t){let n={...e,...t};return Mo.set(n),n}o(Es,"show");async function zi(e,t){let n=Es({surface:t,game:e},{step:"finding"}),r=await dr(
"devices",{game:e.id},12e4);if(!zu(n)){r.session&&dr("cancel",{session:r.session});return}let s=Array.isArray(r.devices)?r.devices:[];if(r.ok!==!0||!s.length){r.ok===!0||r.code==="NO_DEVICE"?Es(n,{step:"\
none",diagnostics:r.diagnostics??[]}):(Mo.set(null),O.notify({kind:"error",message:r.error||"Install on Chromatic could not start."}));return}let a=Es(n,{step:"choose",session:r.session,devices:s,diagnostics:r.
diagnostics??[]});s.length===1&&await ju(a,s[0].choice)}o(zi,"startFlash");async function ju(e,t){let n=Es(e,{step:"reading"}),r=await dr("confirm",{session:e.session,choice:t});if(zu(n)){if(r.ok!==!0){
Nl(),O.notify({kind:"error",message:r.error||"The game could not be read."});return}Es(n,{step:"confirm",facts:r})}}o(ju,"chooseDevice");async function Jg(e){let t=Es(e,{step:"sending"}),n=await dr("f\
lash",{session:e.session,confirm:e.facts.confirm});zu(t)&&Mo.set(null),Ug(n.record),n.ok!==!0&&O.notify({kind:"error",message:n.error||"Install failed."})}o(Jg,"confirmFlash");function Nl(){let e=Mo.get();
!e||e.step==="sending"||(Mo.set(null),e.session&&dr("cancel",{session:e.session}))}o(Nl,"closeFlash");var RS=36e5;function Xg(e){let t=ze();Se({queryKey:[Y,"gameUpdates",e],queryFn:o(async()=>{let n=await Be(vf,{});return n&&t.invalidateQueries({queryKey:[Y,"games"]}),n},"queryFn"),refetchOnMount:"alw\
ays",refetchInterval:RS,refetchOnWindowFocus:!1,retry:!1})}o(Xg,"useUpdateCheck");function Zg(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update avail\
able"}o(Zg,"updateLabel");var tb="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",eb={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function MS(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:o(()=>null,"run")}:Pt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:o(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:o(()=>$t(e,t,Ng(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",label:"Open project",title:"Open project",run:o(()=>$t(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build in chat",title:"Puts a build prompt in its cha\
t, not sent",run:o(()=>$t(e,t,Di(t)),"run")}:t.state==="changed"?{icon:"play",label:"Build & play",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Ke} shows it beside \
the chat when it is built.`,run:o(()=>$t(e,t,Di(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:o(()=>n(t.id),"run")}}o(MS,"primaryAction");function PS(e,t,n,r){
let s=t.install,a=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!s&&t.source&&a)return[r("tools","Build ROM",()=>n.build(t))];if(!s||!n)return[];let l=s.previous,c=l?.mode&&l.mode!==
s.mode?l.mode==="game"?"Game only":"Source":l?.playable===!1?"Source only":null,d=[l?.version,c].filter(Boolean).join(" · "),u=s.origin?.startsWith("https://github.com/")?s.origin.replace(/\.git$/,""):
null;return[s.mode==="game+source"&&a?r("tools","Build ROM",()=>n.build(t)):null,s.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,u||s.local?r("cloud-download",s.local?"Impor\
t another version":s.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(u&&s.mode==="game"))):null,u?r("github","View on GitHub",()=>e.os.openExternal(u)):null,u?r("history","Version\
 history",()=>e.os.openExternal(u+"/commits/"+encodeURIComponent(s.branch||"HEAD"))):null,s.update?.available?r("cloud-download","Update",()=>n.update(t)):null,l?r("history",d?`Go back to ${d}`:"Go ba\
ck",()=>n.goBack(t)):null,s.repair?r("refresh","Reinstall",()=>u||s.local?n.preview(t):n.reinstall(t)):null]}o(PS,"changeRows");function _S({ctx:e,game:t,image:n,busy:r,changes:s,deviceOp:a,hardwareOn:l,
onInstall:c,onCheck:d,onDelete:u,onPlay:p,onMakeCover:h}){let[f,g]=N(!1),[b,x]=N(!1),y=L(null),k=t.displayTitle||t.title,v=MS(e,t,p),S=!["failed","unbuilt","romChanged"].includes(t.state),A=t.card??null,
w=n?.cover??t.cover,C=A?.complete&&(t.imageVersion?w:!0),M=!Pt(t),E=Kl(t,{hardwareOn:l,busy:r});T(()=>{if(!f)return;let _=o(()=>[...y.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],
"items"),P=o(I=>{y.current&&!y.current.contains(I.target)&&g(!1)},"onDown"),R=o(I=>{if(I.key==="Escape")g(!1),y.current?.querySelector(".cs-split .caret")?.focus?.();else if(I.key==="ArrowDown"||I.key===
"ArrowUp"){let F=_(),j=F.indexOf(document.activeElement);I.preventDefault(),F[(j+(I.key==="ArrowDown"?1:F.length-1))%F.length]?.focus?.()}},"onKey");return _()[0]?.focus?.(),window.addEventListener("m\
ousedown",P),window.addEventListener("keydown",R),()=>{window.removeEventListener("mousedown",P),window.removeEventListener("keydown",R)}},[f]);let B=o(async _=>{g(!1),x(!0);try{await _()}finally{x(!1)}},
"run"),K=o((_,P,R,{disabled:I=!1,why:F}={})=>m("button",{disabled:I,onClick:o(()=>{B(R)},"onClick"),role:"menuitem",title:F,type:"button",children:[i(D,{name:_,size:13}),i("span",{children:P}),F&&I?i(
"em",{children:F}):null]},P),"item"),G=[...PS(e,t,s,K),t.state==="changed"&&t.webExport?K("play","Play last build",()=>p(t.id)):null,S?K("desktop-download","Install on Chromatic",()=>c(t),{disabled:!!E,
why:E??void 0}):null,a?.outcome==="unknown"&&d?K("question","Check",()=>d(t)):null,M?K("comment-discussion","Open its chat",()=>$t(e,t)):null,M&&!C&&h?K("sparkle",w?"Finish card":"Make cover art",()=>h(
t)):null,t.projectRoot?K("folder-opened","Show in folder",()=>Xt(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")):null,u?K("trash","Delete",()=>u(t),{disabled:r,
why:r?"Busy":void 0}):null,i(Pr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:l,item:K}},"more")].filter(Boolean);return m("div",{className:"cs-split",ref:y,children:[i(Ct,{label:v.title,children:m(
"button",{className:`main ${v.tone??"solid"}`,disabled:r||b||v.disabled===!0,onClick:o(()=>{B(v.run)},"onClick"),type:"button",children:[i(D,{name:v.icon,size:13}),v.label]})}),i("button",{"aria-expan\
ded":f,"aria-haspopup":"menu","aria-label":`More for ${k}`,className:`caret ${v.tone??"solid"}`,disabled:r,onClick:o(()=>g(!f),"onClick"),type:"button",children:i(D,{name:"chevron-down",size:12})}),f&&
!r?i("div",{"aria-label":`${k} actions`,className:"cs-gmenu",role:"menu",children:G}):null]})}o(_S,"GameActions");function TS({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?
m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[i("i",{}),"Layout"]}):null}o(TS,"LayoutTag");function IS({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[i("i",{}),"Same id"]}):null}o(IS,"DuplicateTag");var DS={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function OS({game:e,job:t,deviceOp:n}){if(et(t))return m("span",{className:"\
cs-gst change warn",children:[i("i",{}),jr(t)]});let r=El(n),s=o((a,l)=>m("span",{className:`cs-gst change ${a}`,children:[i("i",{}),l]}),"tag");return vn(n)?s("warn",r):n?.outcome==="unknown"?s("bad",
r):e.install?.update?.available?s("good",Zg(e.install.update)):r?s(DS[n.outcome]??"bad",r):null}o(OS,"ChangeTag");function nb({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:s=null,hardwareOn:a,onInstall:l,
onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let[h,f,g]=Lr(t),b=t.displayTitle||t.title,x=t.card??null,y=et(n)||vn(s),k=!["unbuilt","failed","romChanged"].includes(t.state),v=k&&!y,[S,A]=eb[t.state]??
(t.state==="unchecked"?[]:eb.unbuilt),w=A?Kg(t,{kind:!1}):[],C=w[w.length-1];return m("article",{className:"cs-gcard",children:[i(Vt,{disabled:!v,image:f,imageRef:h,pending:g,label:v?`Play ${b}`:b,note:k?
"Title screen after first play":"No build yet",onClick:o(()=>u(t.id),"onClick"),play:v,title:b}),m("div",{className:"info",children:[i("h3",{title:b,children:b}),t.state==="failed"&&t.error?i("p",{className:"\
cs-gtag bad",title:t.error,children:t.error}):x?.tagline?i("p",{className:"cs-gtag",title:[x.description||x.tagline,x.genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:x.tagline}):i("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:w.join(" · "),children:[A?m("span",{className:`cs-gst ${S}`,children:[i("i",
{}),A]}):null,i("span",{children:C}),i(OS,{deviceOp:s,game:t,job:n}),i(TS,{layout:t.layout}),i(IS,{folders:t.duplicateId})]})]}),m("div",{className:"cs-game-actions",children:[i(_S,{ctx:e,game:t,image:f,
busy:y,changes:r,deviceOp:s,hardwareOn:a,onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u}),i(Sl,{ctx:e,game:t,busy:y})]})]})}o(nb,"GameCard");var qr=ye(null),GS={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function ob(e){let t={
game:e,plan:null};qr.set(t);let n;try{n=await Be(ui,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:Ve(r,"delete games")}}if(qr.get()===t){if(n?.ok!==!0){qr.set(null),O.notify({kind:"error",message:n?.
error||"The game could not be read."});return}qr.set({game:e,plan:n})}}o(ob,"askDelete");var rb=o((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function LS(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:GS[e.code]??"Not now"}o(LS,"why");function sb({ctx:e}){let t=ce(qr),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",s=o(async l=>{qr.
set(null);let c=await Zt(e,ui,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&O.notify({kind:"error",message:c.error})},"choose"),a=n?n.choices.map(l=>{let c=LS(l,n);return i(U,{disabled:!!c,
onClick:o(()=>{s(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[rb(l.part,n.choices.length===1),i("em",{className:"cs-why",children:c})]}):rb(l.part,
n.choices.length===1)},l.part)}):[];return i(ct,{open:!!t,onOpenChange:o(l=>{l||qr.set(null)},"onOpenChange"),children:t?m(dt,{className:"cs-delete",children:[i(ot,{children:i(st,{children:`Delete ${r}\
?`})}),n?null:i(Xe,{quiet:!0,children:"Reading the game…"}),i(zt,{children:[...a,i(U,{onClick:o(()=>qr.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}o(sb,
"DeleteDialog");var ib=o(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function FS(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}o(FS,"lastFlashedLine");function Bl({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
i("dt",{children:e}),i("dd",{className:n?"mono":void 0,children:t})]})}o(Bl,"Fact");function Rl({diagnostics:e}){return e?.length?i("ul",{className:"cs-flash-notes",children:e.map((t,n)=>i("li",{children:t?.
message??String(t)},n))}):null}o(Rl,"Notes");function zS(e){if(e.step==="finding")return i(Xe,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
i("p",{children:"No Chromatic found"}),i(Rl,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[i("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>i(U,{onClick:o(()=>{ju(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:ib(t)},t.choice))}),i(Rl,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[i(Bl,{label:"Version",value:t.version??"—"}),i(Bl,{label:"Device",value:ib(t.device)}),
i(Bl,{label:"ROM size",value:At(t.sizeBytes,{unit:"KB"})}),i(Bl,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?i("p",{className:"cs-faint",children:FS(t.lastFlashed)}):null,i("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),i(Rl,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[i(Xe,{children:"Re\
ading the game…"}),i(Rl,{diagnostics:e.diagnostics})]})}o(zS,"body");function jS(e){let t=i(U,{disabled:e.step==="sending",onClick:Nl,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[i(U,{onClick:o(()=>{zi(e.game,e.surface)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[i(U,{disabled:e.step==="sendin\
g",onClick:o(()=>{Jg(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}o(jS,"actions");function Uu({surface:e}){let t=Vg(),n=!!(t&&t.surface===e);return i(ct,{open:n,onOpenChange:o(
r=>{r||Nl()},"onOpenChange"),children:n?m(dt,{className:"cs-flash",children:[i(ot,{children:i(st,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),zS(t),i(zt,{children:jS(t)})]}):null})}
o(Uu,"FlashDialog");function US(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}o(US,"blocker");var WS=60,ab=o(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function qS(e,t){return[...e].length>WS?"Too long":t.some(n=>ab(n)===ab(e))?"Taken":null}o(qS,"titleBlocker");var $S=o((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Wu({title:e,
items:t}){return t.length?m("section",{children:[i("h4",{children:e}),i("ul",{children:t.map(n=>i("li",{children:n},n))})]}):null}o(Wu,"List");function HS({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[i(Wu,{items:[...e.deleted,...n?[$S(n,"chat")]:[]],title:"Deleted"}),i(Wu,{items:e.replaced,title:"Replaced"}),i(Wu,{items:e.added,title:"Added"})]})}
o(HS,"Changes");function lb({conflict:e,mode:t,onChoose:n,onClose:r}){let[s,a]=N(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=s?.plan,[p,h]=N(()=>new Set);T(()=>h(new Set),[e]),T(()=>Zo("game\
s.removed",S=>{S?.left&&h(A=>new Set(A).add(S.id))}),[]);let f=o(()=>{a(null),r()},"close"),g=o(S=>{a(null),n(S)},"choose"),b=o(async()=>{let S={plan:null};a(S);let A;try{A=await Be(ui,{action:"plan",
id:l.id})}catch(w){A={ok:!1,error:Ve(w,"overwrite games")}}if(A?.ok!==!0){f(),O.notify({kind:"error",message:A?.error||"The game could not be read."});return}a(w=>w===S?{plan:A}:w)},"overwrite"),x=o(()=>[
i(ot,{children:i(st,{children:`You already have ${l.title}`})},"head"),i(zt,{children:[i(U,{onClick:o(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),i(U,{onClick:o(
()=>a({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),i(U,{onClick:f,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),y=o(()=>{let S=u?US(
u):null;return[i(ot,{children:i(st,{children:`Overwrite ${l.title}?`})},"head"),u?i(HS,{changes:d,plan:u},"changes"):i(Xe,{quiet:!0,children:"Reading the game…"},"reading"),i(zt,{children:[i(U,{disabled:!u||
!!S,onClick:o(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:S??void 0,variant:"destructive",children:S?m("span",{children:["Overwrite",i("em",{className:"cs-wh\
y",children:S})]}):"Overwrite"},"overwrite"),i(U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),k=o(()=>{let S=s.title.trim(),A=qS(S,c.taken.filter(M=>!p.
has(M.id)).map(M=>M.title)),w=!!S&&!A,C=o(()=>{w&&g({choice:"rename",holder:l.id,title:S})},"submit");return[i(ot,{children:i(st,{children:"Rename"})},"head"),i(Ra,{"aria-label":"Title",autoFocus:!0,onChange:o(
M=>a({title:M.target.value}),"onChange"),onFocus:o(M=>M.target.select(),"onFocus"),onKeyDown:o(M=>{M.key==="Enter"&&!M.nativeEvent?.isComposing&&(M.preventDefault(),C())},"onKeyDown"),value:s.title},"\
title"),i(zt,{children:[i(U,{disabled:!w,onClick:C,size:"sm",title:A??void 0,variant:"default",children:A?m("span",{children:["Rename",i("em",{className:"cs-why",children:A})]}):"Rename"},"rename"),i(
U,{onClick:f,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return i(ct,{open:!!(t&&d),onOpenChange:o(S=>{S||f()},"onOpenChange"),children:t&&d?i(dt,{className:"cs-dl\
-conflict",children:o(()=>s===null?x():"title"in s?k():y(),"shown")()}):null})}o(lb,"ConflictDialog");var ur="game+source",cb=o(e=>e.version&&"v"+e.version,"version"),$u=o(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),db=o(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),qu=o(e=>e.filter(Boolean).join(" · "),"join"),Ml=o(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function ub({game:e,library:t}){let n=yn(),
r=On(t,!!t);return i("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:i(Vt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}o(ub,"Cart");function Po({name:e,children:t}){return m("div",{className:"cs-share-row",children:[i("span",{children:e}),t]})}o(Po,"Row");function pb({game:e,library:t}){return m("div",{className:"\
cs-share-game",children:[i(ub,{game:e,library:t}),m("div",{className:"cs-share-title",children:[i("h3",{children:e.title}),i("code",{children:qu([e.author,cb(e)])}),e.description?i("p",{children:e.description}):
null,i("div",{className:"meta",children:qu([db(e),$u(e),e.licence])})]})]})}o(pb,"Hero");function YS({report:e}){let[t,n]=N(!1);if(!e?.ok)return null;let r=e.files??[];return m(We,{children:[m("div",{
className:"cs-share-review",children:[m("button",{"aria-expanded":t,onClick:()=>n(!t),children:[i(D,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),i("code",{children:Ml(
e.size)})]}),t?i("div",{className:"dl-files",children:r.map(s=>m("div",{className:"dl-fs",children:[i(D,{name:"file",size:14}),i("span",{children:s.path}),i("code",{children:Ml(s.size)})]},s.path))}):
null]})}o(YS,"Files");function mb({answer:e,mode:t,setMode:n,edit:r,account:s,busy:a}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],h=["game",ur].filter(x=>c[x]?.ok),f=[...e.warnings??[],...Object.values(
c).flatMap(x=>x?.problems??[]).filter(x=>!(x.code==="NO_ROM"&&c[ur]?.ok&&!d))],g=[...new Set(f.map(x=>x.message))],b=l.url.startsWith("https://github.com/");return m(We,{children:[m("div",{className:"\
dl-origin",children:[i(D,{name:u?"file-zip":b?"github":"link",size:17}),i("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:m("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),i("button",{onClick:r,disabled:a,children:u?"Change":"Edit"})]}),i(pb,{game:e}),h.length?i(Po,{name:"Contents",children:h.length===1?i("div",{className:"dl-label",children:h[0]===
"game"?"Game only":"Source"}):i("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:h.map(x=>i("button",{disabled:a,"aria-pressed":t===x,onClick:()=>n(x),children:x==="ga\
me"?"Game only":"Source"},x))})}):null,i(Po,{name:"ROM",children:d?m("div",{className:"dl-label",children:[i(D,{name:"check",size:15}),d.path," · ",Ml(d.sizeBytes)]}):i("code",{children:"Not built"})}),
t===ur&&e.project?i(Po,{name:"Project",children:i("code",{children:e.project})}):null,u?null:i(Po,{name:b?"GitHub account access":"Connection",children:m("div",{className:"dl-yes",children:[i(D,{name:"\
shield",size:15}),b?s?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===ur?i("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,i(YS,{report:p}),g.length?i("ul",{className:"cs-dl-findings",children:g.map(x=>i("li",{children:x},x))}):null]})}o(mb,"PackageDetails");function fb({answer:e,mode:t,
result:n}){let r=t===ur;return m("div",{className:"dl-hero",children:[i(ub,{game:e}),i("h3",{children:n.title||e.title}),i("code",{children:qu([cb(e),r?$u(e):db(e),Ml(e.modes[t].size)])}),m("div",{className:"\
dl-status",children:[i(D,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}o(fb,"Ready");function hb({game:e,approval:t}){return m(We,
{children:[i(pb,{game:{...e,...t},library:e}),i(Po,{name:"Imported from",children:i("code",{children:t.origin})}),i(Po,{name:"Revision",children:i("code",{children:t.commit.slice(0,12)})}),i(Po,{name:"\
Build tools",children:i("div",{className:"dl-label",children:$u(t)})}),m("div",{className:"dl-warn",children:[i(D,{name:"warning",size:20}),i("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}o(hb,"BuildDetails");var QS=64*1024*1024,Hu=192*1024;function gb(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}o(gb,"selected");async function VS(e){let t=[...e.items??[]].map(s=>s.webkitGetAsEntry?.());
if(!t.some(s=>s?.isDirectory))return gb(e.files);if(t.length!==1)throw new Error("Choose one game folder.");let n=[];async function r(s,a){let l=a+s.name;if(s.isFile){let d=await new Promise((u,p)=>s.
file(u,p));if(n.push({file:d,path:l}),n.length>5e3)throw new Error("Choose a smaller game.");return}let c=s.createReader();for(;;){let d=await new Promise((u,p)=>c.readEntries(u,p));if(!d.length)return;
for(let u of d)await r(u,l+"/")}}return o(r,"visit"),await r(t[0],""),n}o(VS,"dropped");async function JS(e){let t=new Uint8Array(await e.arrayBuffer()),n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(
...t.subarray(r,r+8192));return btoa(n)}o(JS,"encode");async function bb(e,t,n,r){let s=await e;if(!s.length)throw new Error("The folder is empty.");let a=s[0].path.includes("/");if(!a&&s.length!==1)throw new Error(
"Choose one game at a time.");let l=s.reduce((f,{file:g})=>f+g.size,0);if(l>QS||s.length>5e3)throw new Error("Choose a smaller game.");let c=0,d=[],u=0,p=0;async function h(){if(!n())throw new Error("\
Cancelled");let f=await Be(Zn,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!f?.ok)throw new Error(f?.error||"Choose the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}o(h,"flus\
h");try{for(let{file:f,path:g}of s)for(let b=0;b<f.size||b===0;b+=Hu){if(!n())return null;let x=f.slice(b,b+Hu);(u+x.size>Hu||d.length>=64)&&await h(),d.push({path:g,offset:b,data:await JS(x)}),u+=x.size}
return d.length&&await h(),n()?await Be(Zn,{action:"files",directory:a,requestId:t,sequence:c},12e4):null}finally{(!n()||d.length)&&Be(Zn,{action:"discard",requestId:t}).catch(()=>{})}}o(bb,"transferF\
iles");function xb({select:e}){let t=L(null),n=L(null),r=o(s=>{s.target.files.length&&e(gb(s.target.files)),s.target.value=""},"change");return m("div",{className:"dl-drop",onDragOver:s=>s.preventDefault(),
onDrop:s=>{s.preventDefault(),e(VS(s.dataTransfer))},children:[i(D,{name:"folder-opened",size:38}),i("h3",{children:"Drop a game here"}),i("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),i(
"input",{hidden:!0,type:"file",ref:t,accept:".zip,.gb,.gbc",onChange:r}),i("input",{hidden:!0,type:"file",ref:n,webkitdirectory:"",multiple:!0,onChange:r}),m("div",{className:"dl-buttons",children:[m(
"button",{className:"dl-browse",onClick:()=>t.current.click(),children:[i(D,{name:"file",size:15}),"Choose file"]}),m("button",{className:"dl-browse",onClick:()=>n.current.click(),children:[i(D,{name:"\
folder",size:15}),"Choose folder"]})]})]})}o(xb,"Import");function XS(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}o(XS,"origin");var yb=o(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),vb=o(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function ji({icon:e,children:t,...n}){return m("button",{className:"cs-share-primary",...n,children:[i(D,{name:e,size:16}),t]})}o(ji,"Primary");function wb({ctx:e,initial:t,close:n,
jobs:r,games:s,onPlay:a,onReview:l}){let[c,d]=N(!!(t.game?.install?.local&&!t.build)),[u,p]=N(()=>XS(t.game)),[h,f]=N(null),[g,b]=N(null),[x,y]=N(null),[k,v]=N("game"),[S,A]=N(!1),[w,C]=N(null),[M,E]=N(
null),[B,K]=N(!1),[G,_]=N(!1),[P,R]=N(null),[I,F]=N(t.build?t.game:null),[j,H]=N(null),J=L(0),Q=Gn(e),z=r[P],$=z?.state==="succeeded"&&z.result?.id?z.result:null,q=yb(x),se=s.find(me=>me.id===(q?.id??
x?.conflict?.holder.id)),le=Object.values(r).find(me=>me.kind==="install"&&me.game===x?.id&&et(me)),oe=G||et(z)||!!(P&&!z&&Q[P]),xe=oe||!!le||se&&et(Ur(r,se)),ge=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(
z?.error?.code),W=q&&q.commit===x.commit&&(x.local||q.ref===x.source.ref)&&q.mode===k,Z=W&&(q.repair??se?.install?.repair),de=W&&!Z,Ee=c?"Import":"Download",we=Z?"Restore ROM":de?"Installed":q?.mode===
k?"Update":Ee+(k===ur?" source":" game"),V=$&&!I,ne=$?.playable===!0,X=I?"Allow build?":V?(ne?"Game":"Source")+(c?" imported":" downloaded"):"Download game";function re(){J.current++,A(!1),C(null),y(null),
f(null),b(null),E(null),R(null),l(null)}o(re,"reset");async function ae({selection:me,access:Fe=null,build:_e,chooseAccount:ln=!1}={}){re();let cn=J.current,Bt=o(()=>cn===J.current,"active");A(!0),f(Fe);
try{if(ln){let at=await Be(Zn,{action:"accounts"});if(!Bt())return;at?.accounts?.length?b(at.accounts):E({message:at?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Je=_e?
{action:"buildPreview",id:_e.id}:{previewLink:u.trim(),...Fe?{account:Fe}:{}},Ae=me?await bb(me,Vn(),Bt,C):await Be(Zn,Je,66e4);if(!Bt())return;if(Ae?.ok)if(_e)H(Ae.approval);else{let at=yb(Ae),en=t.source&&
at&&at.id===t.game.id&&!Ae.local?ur:at?.mode??"game";v(Ae.modes[en]?.ok?en:Ae.modes.game?.ok?"game":ur),y(Ae),l(Ae.id)}else{let at=Je.previewLink&&Je.previewLink.length<=2048&&Ae?.code==="BAD_PARAMS";
E({message:at?"Reload HermRetro to preview this game.":vb(Ae),code:Ae?.code})}}catch(Je){Bt()&&E({message:me?Je.message:Ve(Je,"read game links")})}finally{Bt()&&A(!1)}}o(ae,"preview"),T(()=>(t.build?ae(
{build:t.game}):u&&ae(),()=>{J.current++}),[]),T(()=>{(z?.state==="needsChoice"||z?.state==="succeeded"&&(!$||I))&&n()},[z?.state]);async function fe(me){if(oe)return;if(!I&&x.conflict&&!me){K(!0);return}
K(!1),_(!0),E(null);let Fe=I?{action:"build",id:I.id,approval:j}:{reviewedSource:x.source,commit:x.commit,mode:k,title:x.title,identity:x.id,...q?{holder:q.id,reviewedMode:!0}:{},...me?{conflict:me}:{}},
_e=await Zt(e,pi,Fe);_(!1),_e.error?E({message:_e.error}):R(_e.job?.id??_e.requestId)}o(fe,"start");async function He(){if(!oe||I)return n();if(et(z))try{let me=await Be(pi,{action:"cancel",requestId:z.
id,game:z.game});me?.ok?n():E({message:vb(me)})}catch(me){E({message:Ve(me,"cancel download")})}}o(He,"cancel");function Pe(me){re(),d(me)}o(Pe,"tab");function je(me){re(),p(me)}o(je,"change");function ie(){
n(),ne?a($.id):$t(e,{id:$.id,source:!0})}o(ie,"finish");function he(){let me=s.find(Fe=>Fe.id===$.id)??{...x,id:$.id};F(me),ae({build:me})}o(he,"build");let Oe=M?.message||z?.error?.error,Ne=/^(ssh:\/\/|[^/]+@)/.
test(u.trim()),Qe=S&&w!==null&&w<100?"Importing "+w+"%":"Reading…";return i(ct,{open:!0,onOpenChange:me=>{me||n()},children:m(dt,{className:"cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",onCloseAutoFocus:me=>{me.preventDefault(),t.opener?.focus?.()},children:[m(ot,{children:[i(st,{children:X}),!V&&!I?m("div",{className:"cs-share-options",children:[m("button",{disabled:oe,
"aria-pressed":!c,onClick:()=>Pe(!1),children:[i(D,{name:"github",size:16}),"GitHub"]}),m("button",{disabled:oe,"aria-pressed":c,onClick:()=>Pe(!0),children:[i(D,{name:"folder-opened",size:16}),"Impor\
t"]})]}):null]}),m("div",{className:"cs-share-body",children:[I?j?i(hb,{game:I,approval:j}):null:V?i(fb,{answer:x,mode:k,result:$}):x?i(mb,{answer:x,mode:k,setMode:v,edit:re,account:h,busy:oe}):c?S?null:
i(xb,{select:me=>ae({selection:me})}):m("div",{className:"dl-link-entry",children:[i("h3",{children:"Game link"}),m("div",{className:"dl-origin",children:[i(D,{name:"link",size:15}),i("input",{"aria-l\
abel":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:u,onChange:me=>je(me.target.value),onKeyDown:me=>{me.key==="Enter"&&u.trim()&&!S&&ae()}}),u?i("button",{"aria-label":"\
Clear link",onClick:()=>je(""),children:i(D,{name:"close",size:15})}):null]}),m("div",{className:"dl-yes dl-access",children:[i(D,{name:"shield",size:15}),Ne?"SSH":h?"@"+h:"No GitHub account access"]}),
g?m("div",{className:"cs-share-row",children:[i("span",{children:"GitHub account"}),i("div",{className:"dl-buttons",children:g.map(me=>m("button",{className:"dl-browse",onClick:()=>ae({access:me}),children:[
"@",me]},me))})]}):null]}),S&&(c||I)?i("p",{role:"status",children:Qe}):null,le&&!oe?i("p",{role:"status",children:jr(le)}):null,Oe?i("p",{role:"alert",children:Oe}):null]}),m("div",{className:"cs-sha\
re-actions",children:[i("button",{disabled:oe&&!et(z),onClick:He,children:V?"Done":I?oe?"Close":"Not now":"Cancel"}),oe&&!I?i("button",{onClick:n,children:"Hide"}):null,I?i(ji,{icon:"tools",disabled:!j||
oe,onClick:()=>fe(),children:oe?"Building…":"Allow build"}):V?m("div",{className:"dl-buttons",children:[ne?null:m("button",{onClick:he,children:[i(D,{name:"tools",size:15}),"Build ROM"]}),i(ji,{icon:ne?
"play":"folder-opened",onClick:ie,children:ne?"Play":"Open project"})]}):ge?i(ji,{icon:"refresh",onClick:()=>c?re():ae(),children:c?"Choose again":"Preview again"}):x?i(ji,{icon:"cloud-download",disabled:xe||
de||!x.modes[k]?.ok,onClick:()=>fe(),children:oe?jr(z):we}):c?null:m("div",{className:"dl-buttons",children:[M?.code==="GITHUB_ACCESS"?i("button",{onClick:()=>ae({chooseAccount:!0}),children:"Use GitH\
ub account"}):null,i(ji,{icon:"arrow-right",disabled:S||!u.trim(),onClick:()=>ae(),children:S?Qe:"Preview"})]})]}),x?.conflict?i(lb,{conflict:x.conflict,mode:B?k:null,onChoose:fe,onClose:()=>K(!1)}):null]})})}
o(wb,"DownloadDialog");var ZS=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function eE(e,t,n){let r=t.expect?.baseline??{},s=e?Ur(n,e):null;return!e||et(s)&&s.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}o(eE,"changedSince");function tE(e){return e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?
"Replace your source with Game only?":"You edited this game"}o(tE,"choiceTitle");function kb({ctx:e,jobs:t,games:n}){let r=Gn(e),s=Object.values(t).find(d=>d.state==="needsChoice"&&r[d.id])??null,a=s?
n.find(d=>d.id===s.game)??null:null,l=s?eE(a,s,t):!1;T(()=>{s&&l&&zr(e,s.id)},[s?.id,l]);let c=o(async d=>{let u=r[s.id];if(zr(e,s.id),d==="keep_mine"||!u)return;let p=await Zt(e,u.method,{...u.params,
choice:d,expect:s.expect});p.error&&O.notify({kind:"error",message:p.error})},"choose");return i(ct,{open:!!(s&&!l),onOpenChange:o(d=>{!d&&s&&zr(e,s.id)},"onOpenChange"),children:m(dt,{className:"cs-d\
l-choice",children:[i(ot,{children:i(st,{children:tE(s?.expect)})}),i(zt,{children:ZS.map(([d,u])=>i(U,{onClick:o(()=>{c(d)},"onClick"),size:"sm",variant:d==="keep_mine"?"outline":"default",children:u},
d))})]})})}o(kb,"ChoiceDialog");async function Pl(e,t,n){let r=await Zt(e,t,n);r.error&&O.notify({kind:"error",message:r.error})}o(Pl,"changeGame");var Ab=o((e,t)=>({preview:o((n,r=!1)=>t({game:n,source:r}),"preview"),build:o(n=>t({
game:n,build:!0}),"build"),remix:o(n=>Pl(e,pi,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:o(n=>Pl(e,Bd,{updateId:n.id}),"update"),goBack:o(n=>Pl(e,wf,{id:n.id}),"goBack"),reinstall:o(
n=>Pl(e,Bd,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function nE({job:e}){return m("article",{className:"cs-gcard",children:[i(ks,{disabled:!0,game:null,label:e.title,title:e.title}),m(
"div",{className:"info",children:[i("h3",{title:e.title,children:e.title}),i("div",{className:"cs-gline",children:m("span",{className:"cs-gst warn",children:[i("i",{}),jr(e)]})})]})]})}o(nE,"Installin\
g");function rE({jobs:e,games:t}){let n=Object.fromEntries(t.map(s=>[s.id,s.displayTitle||s.title])),r=[...t.map(s=>Ur(e,s)),...Object.values(e).filter(s=>s.kind==="install")].filter(et).map(s=>`${n[s.
game]??s.title}: ${jr(s)}`);return i("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}o(rE,"Announcer");function Sb({ctx:e,cards:t=[],games:n,jobs:r,reviewing:s}){let a=Object.
values(r).filter(l=>l.kind==="install"&&et(l)&&l.game!==s);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||a.length?i("h3",{className:"cs-dl-title",children:"Downlo\
aded"}):null,t.length||a.length?i("div",{className:"cs-shelf",children:[...t,...a.map(l=>i(nE,{job:l},l.id))]}):null,i(kb,{ctx:e,games:n,jobs:r}),i(rE,{games:n,jobs:r})]})}o(Sb,"Downloaded");function oE({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[i("span",{className:"dot"}),i("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[i("span",{className:"dot"}),i("span",{className:"nm",children:"Playing in the emulator."}),i("span",{className:"cs-grow"}),i(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}o(oE,"DeviceStrip");function Eb({game:e,hardwareOn:t,label:n="Install"}){let{ops:r}=Fu([e]),s=Kl(e,{hardwareOn:t,busy:et(e.job)||vn(r[e.id]??e.deviceOp)});return[i(Ss,{disabled:!!s,
icon:"desktop-download",run:o(()=>zi(e,"bar"),"run"),title:s??void 0,variant:"outline",children:n},"install"),i(Uu,{surface:"bar"},"dialog")]}o(Eb,"InstallButton");function sE({hardwareOn:e,onSetUpDevice:t}){
return e?m("span",{className:"cs-hwchip on",children:[i("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[i("i",{}),"Emulator only · Set up my Chromat\
ic"]})}o(sE,"DeviceChip");function iE({games:e,ops:t}){let n=e.map(r=>[r,El(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return i("div",{"aria-live":"polite",className:"cs-sr",children:n.map(([r,s])=>`${r.
displayTitle||r.title}: ${s}`).join(". ")})}o(iE,"FlashAnnouncer");function aE({onNewGame:e}){return m("article",{className:"cs-gcard",children:[i("button",{"aria-label":"New game",className:"cs-cart \
ghost",onClick:e,type:"button",children:i("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[i(D,{name:"add",size:26}),i("span",{className:"cs-e\
yebrow",children:"New game"})]})})}),m("div",{className:"info",children:[i("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),i("p",{className:"cs-gtag none",children:"Make a n\
ew game with Hermes"})]})]})}o(aE,"NewGameCard");function lE({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:s,hardwareOn:a,onPlay:l,onNewGame:c,onSetUpDevice:d,onMakeCover:u}){let p=t.
data?.games,h=i(Hg,{ctx:e,path:t.data?.gamesDir},"folder"),[f,g]=N(null),[b,x]=N(null),y=Ab(e,g),k=m(U,{onClick:o(M=>g({opener:M.currentTarget}),"onClick"),size:"sm",variant:"outline",children:[i(D,{name:"\
cloud-download",size:14}),"Download"]},"download"),v=m(U,{onClick:c,size:"sm",variant:"default",children:[i(D,{name:"add",size:14}),"New game"]}),S=[f?i(wb,{ctx:e,initial:f,games:p??[],jobs:n,onPlay:l,
onReview:x,close:o(()=>{g(null),x(null)},"close")},"download"):null,i(Uu,{surface:"shelf"},"flash"),i(sb,{ctx:e},"delete"),i(iE,{games:p??[],ops:r.ops},"announce")],A=o(M=>i(nb,{ctx:e,game:M,job:Ur(n,
M),changes:y,deviceOp:r.ops[M.id]??M.deviceOp??null,hardwareOn:a,onCheck:r.check,onDelete:ob,onInstall:o(E=>zi(E,"shelf"),"onInstall"),onMakeCover:u,onPlay:l},M.id),"card"),w=i(Sb,{ctx:e,reviewing:b,cards:(p??
[]).filter(M=>M.section==="downloaded").map(A),games:p??[],jobs:n},"downloaded"),C=s?i(St,{children:s}):null;return s&&!p?.length?[i(Cl,{title:"Your games"},"head"),m("div",{className:"cs-col",style:{
gap:12,maxWidth:"72ch"},children:[i("div",{role:"alert",children:C}),i("div",{children:v})]},"err")]:p?p.length?[i(Cl,{title:"Your games",children:[i(sE,{hardwareOn:a,onSetUpDevice:d},"hw"),k,i("span",
{style:{display:"contents"},children:v},"new")]},"head"),C?i("div",{role:"alert",children:C},"err"):null,m("section",{"aria-label":"My games",className:"cs-mine",children:[i("h3",{className:"cs-dl-tit\
le",children:"My games"}),m("div",{className:"cs-shelf",children:[...p.filter(M=>M.section!=="downloaded").map(A),i(aE,{onNewGame:c},"new")]})]},"mine"),w,h,...S]:[i(oE,{hardwareOn:a,onSetUpDevice:d},
"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[i("h2",{className:"cs-word cs-title",children:"No games yet"}),i(St,{children:"Games you make with Hermes land here\
, ready to play in the emulator or install on your Chromatic."}),i("div",{className:"cs-actions",children:[k,i(U,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),i("p",
{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it and it shows up here."}),h]}),i(qg,{})]},"empty"),w,...S]:[i(Cl,{title:"Your games"},"head"),i(Xe,{quiet:!0,children:"\
Reading your games…"},"wait")]}o(lE,"GamesPage");function Cb({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Ro(e.ctx,e.viaProfile,e.games.
data?.games),s=Fu(e.games.data?.games);return Xg(e.viaProfile),i(lE,{ctx:e.ctx,games:e.games,jobs:r,device:s,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:o(a=>{Jn("games.coverReq\
uested",{game:a,prompt:tb}),e.go("build",a.id)},"onMakeCover"),onNewGame:o(()=>e.go("build","new"),"onNewGame"),onPlay:e.play,onSetUpDevice:e.setUpDevice})}o(Cb,"Games");var Kb=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-head{align-items:center;display:flex;flex-wrap:wrap;gap:10px 18px}.cs-dl-title{font:700 13px/1 ${ee};letter-spacing:.1e\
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
.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Nb={id:"games",label:"Games",Page:Cb,css:[Fg,Kb,zg,Lg],register:Og,listens:{"games.removed":jg},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: { game, promp\
t }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's Ask Hermes and\
 notes): { game, prompt }. Emitted by openGameChat (app/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the conversation w\
hen it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('everything', 'ga\
me' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build lets go of the \
deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"games.cardMenu":"\
Extra items at the end of a game's arrow menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Codicon name, e.g\
. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Sl],"emulator.barActions":[Eb]}};var cE=o(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),Rb=o(e=>new Date(e).toLocaleString(),"date"),Yu=o((e,t)=>e+" "+t+(e===1?"":"s"),"count"),dE={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function Mb({files:e=[],commits:t}){let n=o(r=>e.reduce((s,a)=>s+
(a[r]||0),0),"total");return e.length?m("details",{className:"cs-pr-files",children:[m("summary",{children:[t?Yu(t,"commit")+" · ":"",Yu(e.length,"file"),e.some(r=>r.added||r.removed)?m(We,{children:[
"　",m("b",{children:["+",n("added")]})," ",m("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>m("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}o(Mb,"Files");function uE({ctx:e,game:t,pull:n}){let r=On(t,!0),s=n.state==="merged";return m("article",{className:"cs-pr-card","data-state":n.state,children:[m("div",{className:"cs-pr-\
row",children:[r?.thumb?i("img",{alt:"",src:r.thumb}):null,m("div",{className:"cs-pr-info",children:[m("div",{className:"cs-pr-line",children:[i(D,{name:s?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",i("span",{className:"cs-pr-chip",children:s?"Merged":n.state==="closed"?"Closed":"Open"})]}),i(Jt,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
m("code",{children:[n.repo," → ",n.base]}),n.closedAt?i("time",{children:Rb(n.mergedAt||n.closedAt)}):null]})]}),m("div",{className:"cs-pr-foot",children:[i(Mb,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?i("span",{children:"✓ Local build passed"}):null,n.state==="open"?m(We,{children:[n.conflict?i("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?i("strong",{children:"Changes requested"}):null,n.checks?m("span",{children:["Checks ",n.checks]}):null,n.error?i("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?i("strong",{children:n.error}):null]}),n.feedback?.length?m("details",{children:[m("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(a=>m("p",{children:[m("b",
{children:["@",a.author]})," ",a.path," ",a.text||a.state]},a.id))]}):null]})}o(uE,"PullCard");function pE({draft:e,act:t,waiting:n}){let r=e.summary,s=r.destination,a=r.approval;return m("section",{className:"\
cs-pr-card",children:[i("h3",{children:r.title}),r.kind==="pr"?m("code",{children:[s.number?"Commit to #"+s.number:"New pull request"," · ",s.subdir||"/"]}):null,s?.repo?m(We,{children:[m("code",{children:[
"@",s.login," · ",s.private?"Private":"Public"," · ",s.repo," → ",s.base,s.tip?" · "+s.tip.slice(0,10):""]}),s.fork?m("code",{children:[s.forkId?"Branch in ":"Create fork ",s.fork,s.branch?" · "+
s.branch:""]}):null]}):null,a?m("code",{children:[a.origin," · ",a.commit.slice(0,12)," · ",a.kind]}):null,s?.path?i("code",{children:s.path}):null,r.kind==="adopt"?m("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?i("code",{children:r.commit.slice(0,12)}):null,r.body?i("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?i("h4",{children:l.slice(3)},c):l?i("div",{children:l},c):null)}):null,i(Mb,{files:r.files}),r.preserved?.length?m("details",{children:[m("summary",{children:["Keepin\
g ",Yu(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>i("strong",{children:l.message},c)),e.tested?i("b",{children:"✓ Local build passed"}):null,m("div",{className:"\
cs-pr-foot",children:[i(U,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?i(U,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,i(U,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&s.number?"Update #"+s.number:dE[r.kind]})]})]})}o(pE,"Review");function mE({ctx:e,act:t}){let n=Se(
{queryKey:[Y,"contributionSetup"],queryFn:o(()=>Be(un,{action:"status"}),"queryFn"),refetchOnMount:"always"});return n.isError||n.data?.error?i("p",{role:"alert",children:n.data?.error||"Could not che\
ck GitHub."}):n.data?m("section",{className:"cs-pr-card",children:[n.data.accounts?.length?i("code",{children:n.data.accounts.join(" · ")}):null,i(Li,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:()=>{
t("connected")}}),i(U,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"Done"})]}):null}o(mE,"Connect");function fE({game:e,local:t}){let[n,r]=N([]),[s,a]=N(null),[l,c]=N(!1),d=s||t.data,
u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(h){c(!0);try{if(h)a(await Be(xo,{id:e.id,local:!0,account:h}));else{let f=await Be(Zn,{action:"accounts"});
f?.accounts?.length?r(f.accounts):a({error:f?.error||"No signed-in GitHub accounts found."})}}catch(f){a({error:Ve(f,"compare game files")})}finally{c(!1)}}return o(p,"compare"),u?m(We,{children:[i("s\
trong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?i("div",{className:"cs-pr-line",children:n.length?n.map(h=>m(U,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(h)},children:["@",h]},
h)):i(U,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):d?.files?.length?m("details",{children:[m("summary",{children:["On this computer (",d.files.length,
")"]}),d.files.map(h=>i("code",{children:h},h))]}):null}o(fE,"Comparison");function Bb({ctx:e,game:t,data:n,refresh:r,unread:s,busy:a,modal:l=!1,local:c}){let d=Ro(e,"contributions",[t]),u=Gn(e),[p,h]=N(
()=>Object.keys(u||{}).find(E=>u[E].params.id===t.id&&[xo,un].includes(u[E].method))),[f,g]=N(""),[b,x]=N(!1),y=d[p],k=b||!!(p&&(!y||et(y)));T(()=>{!p||et(y)||!y&&u?.[p]||(y||g("Connection interrupted\
. Check the latest status."),y?.state==="failed"&&g(y.error?.error||"Try again."),h(null),r())},[p,y,u]);async function v(E){x(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(E)){let B=E===
"installCli",K=await Zt(e,B?un:xo,B?{action:E,id:t.id}:{action:E,id:t.id,review:n.draft?.key});K.error?g(K.error):h(K.job?.id||K.requestId)}else{let B=await Be(xo,{action:E,id:t.id,review:n.draft?.key,
event:n.events.at(-1)?.id});B?.ok||g(B?.error||"Try again."),r()}}catch(B){g(Ve(B,"update contributions"))}finally{x(!1)}}o(v,"act");let S=n.pulls.filter(E=>E.state==="open"),A=n.pulls.filter(E=>E.state===
"merged").sort((E,B)=>String(B.mergedAt).localeCompare(String(E.mergedAt))),w=n.pulls.filter(E=>E.state==="closed"),C=o(E=>i(uE,{ctx:e,game:t,pull:E},E.number),"card"),M=m(We,{children:[k?i("span",{role:"\
status",children:"Working…"}):null,f?i("p",{role:"alert",className:"cs-error",children:f}):null]});if(!l){let E=s.filter(P=>S.some(R=>R.number===P.number)&&(P.kind!=="offline"||n.error)),B=E.filter(
P=>["opened","updated"].includes(P.kind)).at(-1),K=E.filter(P=>!["opened","updated","retired","adopted"].includes(P.kind)),G=s.filter(P=>["synced","patch","build","retired","adopted"].includes(P.kind)),
_=B&&S.find(P=>P.number===B.number);return!k&&!f&&!n.draft&&!n.setup&&!n.pending&&!_&&!K.length&&!G.length?null:m("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[M,_?C(_):null,K.slice(
-4).map(P=>m("div",{className:"cs-pr-news",children:[m("b",{children:["#",P.number]})," ",P.text]},P.id)),G.map(P=>P.kind==="patch"?i(U,{variant:"link",size:"sm",onClick:()=>{Xt(e,P.text,"Patch path c\
opied.")},children:"Show patch in folder"},P.id):i("span",{children:P.text},P.id)),s.length&&(E.length||G.length)?i(U,{size:"inline",variant:"link",disabled:k,onClick:()=>{v("ack")},children:"Mark rea\
d"}):null,n.pending&&!k&&!n.draft?m("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting GitHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!k?i(mE,{ctx:e,act:v}):
null,n.draft?i(pE,{draft:n.draft,act:v,waiting:k||a}):null]})}return m("div",{className:"cs-pr cs-share-body",children:[!n.pulls.length&&!c.data?.files?.length?i("h3",{children:"No pull requests"}):null,
M,!S.length&&w.length?i(U,{size:"sm",variant:"ghost",disabled:k,onClick:()=>{v("refresh")},children:"Refresh"}):null,n.error?i("strong",{children:n.error}):null,S.length?m(We,{children:[m("div",{className:"\
cs-pr-line",children:[i(D,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Watching",n.checked?" · "+Rb(n.checked*1e3):null,i(U,{size:"sm",variant:"ghost",disabled:k,onClick:()=>{v(
n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),i(U,{size:"sm",variant:"ghost",disabled:k,onClick:()=>{v("refresh")},children:"Refresh"})]}),m("h3",{children:["Open (",S.length,")"]}),
S.map(C)]}):null,i(fE,{game:t,local:c},c.dataUpdatedAt),n.patch?i(U,{size:"sm",variant:"link",onClick:()=>{Xt(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,A.length?m("d\
etails",{children:[m("summary",{children:["History (",A.length,")"]}),A.map(C)]},"merged"):null,w.length?m("details",{children:[m("summary",{children:["Closed (",w.length,")"]}),w.map(C)]},"closed"):null]})}
o(Bb,"Contributions");function Pb(e,t,n,r){let s=ze(),a=o(()=>{s.invalidateQueries({queryKey:[Y,"contributions",t.id]}),s.invalidateQueries({queryKey:[Y,"contributionFiles",t.id]}),s.invalidateQueries(
{queryKey:[Y,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&t.source)),[c,d]=N(null),u=l&&c===t.id,p=Se({queryKey:[Y,"contributions",t?.id,n],queryFn:o(()=>Be(
xo,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),h=Se({queryKey:[Y,"contributionFiles",t?.id,n],queryFn:o(()=>Be(xo,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"\
always",refetchOnWindowFocus:!1});T(()=>{l&&!r&&a()},[t?.id,n,r,l]);let f=p.data;if(!l||!f?.ok)return{};let g=f.pulls.filter(v=>v.state==="open"),b=f.events.slice(f.events.findIndex(v=>v.id===f.ack)+1),
x=b.some(v=>v.kind==="comment"&&g.some(S=>S.number===v.number)),y={game:t,ctx:e,data:f,unread:b,busy:r||f.draft?.session&&f.draft.session!==n,refresh:a},k=t.id+":"+n;return{header:t.install?m(We,{children:[
m(U,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[i(D,{name:"git-pull-request",size:14}),g.length?g.length+" open":f.pulls.some(v=>v.state==="merged")?"History":
"Contributions",x||g.some(cE)||f.error?i("span",{className:"cs-pr-dot"}):null]}),i(ct,{open:u,onOpenChange:v=>d(v?t.id:null),children:u?m(dt,{className:"cs-share",bodyClassName:"cs-share-inner",overlayClassName:"\
cs-share-overlay",children:[i(ot,{children:i(st,{children:"Contributions"})}),i(Bb,{...y,modal:!0,local:h},k)]}):null})]}):null,inline:i(Bb,{...y},k)}}o(Pb,"useContributions");var _o=new Map;function Qu(e,t){e===t||!_o.has(e)||(_o.set(t,_o.get(e)),_o.delete(e))}o(Qu,"moveKeptState");function Ui(e,t){let[n,r]=N(()=>e!=null&&_o.has(e)?_o.get(e):t);return[n,o(a=>r(l=>{let c=typeof a==
"function"?a(l):a;return e!=null&&_o.set(e,c),c}),"set")]}o(Ui,"useKeptState");var yt=o(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),Cs=o(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),Ks=o((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function _l({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||yt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?i("img",{alt:"",
src:e.image}):"@",r,t?i("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:o(()=>t(e),"onClick"),type:"button",children:i(D,{name:"close",size:10})}):null]})}o(_l,"AttachmentCh\
ip");var Ns=o(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var _b=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Tb=new WeakMap;function $r(e,t){let n=t?t.join(","):"plain",r=Tb.get(e);if(r||(r=new Map,Tb.set(e,r)),r.has(n))return r.get(n);let s=document.
createElement("canvas");s.width=e.naturalWidth,s.height=e.naturalHeight;let a=s.getContext("2d");if(!a)return e;a.drawImage(e,0,0);try{let l=a.getImageData(0,0,s.width,s.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&_b.has(p)){let h=d[_b.get(p)];c[u]=h>>16&
255,c[u+1]=h>>8&255,c[u+2]=h&255}}a.putImageData(l,0,0)}catch{}return r.set(n,s),s}o($r,"paintSheet");function Vu(e){return e<16?0:e/2-8}o(Vu,"spriteOriginX");function pr(e,t,n,{width:r,height:s,left:a,
top:l,scale:c,flip:d=!1}){let u=Vu(r);for(let p of n??[]){let h=u+(Number(p.x)||0),f=Number(p.y)||0,g=!!p.flipX!==d,b=d?r-h-8:h,x=s-16-f;e.save(),e.translate(a+(b+(g?8:0))*c,l+(x+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}o(pr,"drawSpriteFrame");function Tl(e){let t=e?.animations??[],n=o(r=>r.some(s=>s.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let s=t.find(a=>a.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(s&&n(s.frames))return{
...r,frames:s.frames,flip:!0}}return null}).filter(Boolean)}o(Tl,"spriteAnimations");function Bs(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}o(Bs,"spriteFrameMs");function Wi({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:s,asset:a}=Tr(e.path,e.version);return s==="none"?null:s==="loading"?i("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):i("b\
utton",{"aria-label":`Look closer at ${a.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:o(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${a.name} · ${a.width}×${a.height}`,
type:"button",children:i(Hr,{animate:n==="lg",loaded:a})})}o(Wi,"AssetThumb");function Xu(e,t){let[n,r]=N(0);return T(()=>{if(!e)return;let s=typeof window<"u"?window.matchMedia?.("(prefers-reduced-mo\
tion: reduce)"):null,a=null,l=o(()=>{a!==null&&(clearInterval(a),a=null)},"stop"),c=o(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||s?.matches){l();return}a===null&&(a=setInterval(
()=>r(d=>d+1),t))},"sync");return c(),typeof document<"u"&&document.addEventListener("visibilitychange",c),s?.addEventListener?.("change",c),()=>{l(),typeof document<"u"&&document.removeEventListener(
"visibilitychange",c),s?.removeEventListener?.("change",c)}},[e,t]),n}o(Xu,"useSpriteTick");function hE({loaded:e,animate:t=!1}){let n=L(null),r=To(e.dataUrl,e),s=e.sprite,a=s.moving?.frames?.length>1?
s.moving:null,l=t&&a?a.frames:null,c=Xu(!!l,Bs(s.animSpeed)),d=l?l[c%l.length]:s.standing?.tiles,u=l?!!a.flip:!!s.standing?.flip,p=s.canvasWidth??s.frameWidth??16,h=s.canvasHeight??s.frameHeight??16;return pe(
()=>{let f=n.current,g=f?.getContext?.("2d");if(!g||!r)return;let b=4,x=p*b,y=h*b;f.width!==x&&(f.width=x),f.height!==y&&(f.height=y),g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height);let k=$r(
r,s.palette??null);d?.length?pr(g,k,d,{flip:u,height:h,left:0,scale:b,top:0,width:p}):g.drawImage(k,0,0,s.frameWidth??p,s.frameHeight??h,0,0,p*b,h*b)},[r,d,u,p,h,s.palette?.join(",")]),i("canvas",{"ar\
ia-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${h}`}})}o(hE,"SpriteImage");function Hr({loaded:e,animate:t=!1}){return e.sprite?i(hE,{animate:t,loaded:e}):i("img",{alt:"",draggable:!1,
src:e.dataUrl})}o(Hr,"SheetFrame");function Rs({asset:e}){let{state:t,asset:n}=It(e.path,e.version);return t==="ok"?i(Hr,{loaded:n}):null}o(Rs,"AssetImage");function Ib({assets:e,onOpen:t,size:n="sm",
freshFrom:r=null}){if(!e.length)return null;let s=e.slice(-6);return m("span",{className:"cs-b-strip",children:[...s.map(a=>i(Wi,{asset:a,fresh:r!=null&&a.at!=null&&a.at>=r,onOpen:t,size:n},`${a.path}\
#${a.version}`)),e.length>s.length?i("span",{className:"cs-b-more",children:`+${e.length-s.length}`}):null]})}o(Ib,"AssetStrip");var Ju=new WeakMap;function To(e,t=null){let[n,r]=N(()=>(t&&Ju.get(t))??
null);return T(()=>{let s=(t&&Ju.get(t))??null;if(r(s),!e||s)return;let a=!0,l=document.createElement("img");return l.onload=()=>{a&&(t&&Ju.set(t,l),r(l))},l.src=e,()=>{a=!1}},[e]),n}o(To,"useImage");
function Db({image:e,frame:t,scale:n}){let r=L(null);return pe(()=>{let s=r.current;if(!s||!e||!t?.w||!t?.h)return;let a=s.getContext?.("2d");if(!a)return;let l=t.w*n,c=t.h*n;s.width!==l&&(s.width=l),
s.height!==c&&(s.height=c),a.imageSmoothingEnabled=!1,a.clearRect(0,0,s.width,s.height),a.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),i("canvas",{ref:r})}o(Db,"FrameCanvas");var Il={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Ob=/(^|\s)@([^\s@]{0,40})$/;function Gb({items:e,query:t,index:n,onPick:r,onHover:s}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
i("span",{className:"cs-eyebrow",children:"Assets"}),i("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((a,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:o(()=>r(a),"onClick"),onMouseDown:o(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:o(()=>s(l),"onMouseEnter"),role:"option",type:"\
button",children:[i(gE,{asset:{path:a.path,version:`list:${a.modifiedAt}`}}),i("b",{children:a.name}),i("span",{className:"cs-faint",children:Il[a.kind]??"Image"})]},a.path)):e?i("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Ke} draws them.`}):null]})}o(Gb,"MentionPicker");function Ms(e,t){let[n,r]=N(null);return T(()=>{if(!e){r(!1);
return}let s=!0;return Be(Ym,{game:e},2e4).then(a=>s&&r(a?.ok&&Array.isArray(a.assets)?a.assets:!1)).catch(()=>s&&r(!1)),()=>{s=!1}},[e,t]),n}o(Ms,"useProjectAssets");function gE({asset:e}){let{state:t,
asset:n}=It(e.path,e.version);return i("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?i(Hr,{loaded:n}):null})}o(gE,"AssetTile");function Lb(e,t){Qu(`draft:${e}`,`draft:${t}`),Qu(`attached:${e}`,`attached:${t}`)}o(Lb,"moveBuildDraft");function Dl(e,t,n=""){let r=Or.get(),s=r[e];Or.set({...r,[e]:{seq:(s?.seq??0)+1,text:n,attach:t}})}
o(Dl,"attachToBuild");function Fb({busy:e,disabled:t,placeholder:n,onSend:r,onStop:s,stored:a=null,status:l=null,picker:c=null,game:d=null,fresh:u=!1,ask:p=null,review:h=null,draftKey:f=null}){let[g,b]=Ui(
f&&`draft:${f}`,""),[x,y]=Ui(f&&`attached:${f}`,[]),[k,v]=N(null),[S,A]=N(0),w=ce(Or)[a??""]??null,C=L(null),M=Ms(k&&d?d.id:null,k?"open":"closed"),E=(k?.query??"").toLowerCase(),B=Array.isArray(M)?M.
filter(R=>!E||String(R.name).toLowerCase().includes(E)||String(R.file??"").toLowerCase().includes(E)).slice(0,8):M===!1?[]:null;T(()=>{w&&!w.used&&(Or.set({...Or.get(),[a??""]:{...w,used:!0}}),w.attach?.
length&&y(R=>pu(R,w.attach)),w.text&&b(R=>R.trim()?`${R.trimEnd()}
${w.text}`:w.text),Ns(()=>C.current?.focus?.()))},[w?.seq,a]),pe(()=>{let R=C.current;R&&(R.style.height="auto",R.style.height=`${Math.min(R.scrollHeight,200)}px`)},[g]);let K=o((R,I)=>{let F=d?Ob.exec(
R.slice(0,I??R.length)):null;F?(v({start:(I??R.length)-F[2].length-1,query:F[2]}),A(0)):v(null)},"track"),G=o(R=>{if(!R||!k||t)return;let I=C.current,F=I?.selectionStart??g.length,j=`${g.slice(0,k.start)}${g.
slice(F)}`.replace(/^\s+$/,"");b(j),y(H=>pu(H,[{path:R.path,name:R.name}])),v(null),Ns(()=>{I?.focus?.(),I?.setSelectionRange?.(k.start,k.start)})},"choose"),_=o(()=>{let R=C.current,I=R?.selectionStart??
g.length,F=g.slice(0,I),j=F&&!/\s$/.test(F)?" @":"@",H=`${F}${j}${g.slice(I)}`;b(H),v({start:I+j.length-1,query:""}),A(0),Ns(()=>{R?.focus?.(),R?.setSelectionRange?.(I+j.length,I+j.length)})},"openPic\
ker"),P=o(async()=>{let R=g.trim();!R&&!x.length||t||u&&!await r(R,x)||(b(""),y([]),v(null),u||r(R,x))},"send");return p?m("div",{className:"cs-b-comp asking",children:[l,p,e?i("div",{className:"cs-b-\
comp-row",children:[i("span",{className:"cs-grow"},"grow"),i(Ct,{label:`Stop ${Ke}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"button",children:[i("i",{}),i("span",
{className:"cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[l,h,k&&d&&!t?i(Gb,{index:S,items:B,onHover:A,onPick:G,query:k.query}):null,x.length?i("div",{className:"\
cs-b-chips",children:x.map(R=>i(_l,{item:R,disabled:t,onRemove:o(I=>y(F=>F.filter(j=>Ir(j)!==Ir(I))),"onRemove")},Ir(R)))}):null,i("textarea",{"aria-label":"Message Hermes",disabled:t,onBlur:o(()=>v(null),
"onBlur"),onChange:o(R=>{b(R.target.value),K(R.target.value,R.target.selectionStart)},"onChange"),onKeyDown:o(R=>{if(k&&d){let I=B?.length??0;if(R.key==="Escape"){R.preventDefault(),v(null);return}if(I&&
(R.key==="ArrowDown"||R.key==="ArrowUp")){R.preventDefault(),A(F=>(F+(R.key==="ArrowDown"?1:I-1))%I);return}if(I&&(R.key==="Enter"||R.key==="Tab")&&!R.shiftKey){R.preventDefault(),G(B[Math.min(S,I-1)]);
return}}R.key==="Enter"&&!R.shiftKey&&!R.nativeEvent?.isComposing&&(R.preventDefault(),P())},"onKeyDown"),placeholder:n,ref:C,rows:1,value:g}),m("div",{className:"cs-b-comp-row",children:[d?i(Ct,{label:"\
Point at a sprite, background or cover",children:i("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Mention an asset",disabled:t,onClick:_,size:"sm",variant:"ghost",children:["@",i("s\
pan",{className:"cs-lbl",children:"Asset"})]})})}):null,c,i("span",{className:"cs-grow"}),e?i(Ct,{label:`Stop ${Ke}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:s,type:"butt\
on",children:[i("i",{}),i("span",{className:"cs-sr",children:"Stop"})]})}):null,i("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||!g.trim()&&!x.length,onClick:P,type:"button",children:[
i(D,{name:"arrow-up",size:14},"icon"),i("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}o(Fb,"BuildComposer");var Yr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],Qr=o(e=>e?e.reasoning===!1:!1,"fixedEffort");function Vr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...Yr,["ultra","Ultra","Maximum reasoning"]]:Yr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}o(Vr,"effort\
Levels");var Ps=o(e=>Yr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function pt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(a,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(a,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let a of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(a)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${a}`:r.push(a)}return{name:r.map(a=>/^gpt$/i.test(a)?"GPT":/^[a-z]/.test(a)?a[0].toUpperCase()+a.slice(1):a).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}o(pt,"modelName");
var _s=o(e=>{let{name:t,tags:n}=pt(e);return[t,...n].join(" ")},"modelTitle"),zb=o(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Jr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,s)=>[r.slug,n.filter(a=>a===n[s]).length>1?n[s]+(t[s][1]??"").toLowerCase():n[s]]))}o(Jr,
"providerMarks");function rn({slug:e,letters:t,className:n,fallback:r}){let s=Al(e),a=jm().renderedMode==="dark";return s?i("span",{"aria-hidden":!0,className:`${n} cs-b-logo${s.plate===(a?"dark":"light")?" plate":""}`,
"data-brand":s.name,children:i("img",{alt:"",draggable:!1,src:a?s.dark:s.light})}):r??i("span",{"aria-hidden":!0,className:n,children:t})}o(rn,"ProviderMark");var Ub="buildModel",Zu=ye({saves:0,unsaved:null});function bE(e){let t=qe(e,Ub);return t&&typeof t=="object"?t:{}}o(bE,"saved");function tp(e,t){Zu.set({saves:Zu.get().saves+1,unsaved:ke(e,Ub,t)?null:
t})}o(tp,"saveDraftModel");var xE=o((e,t)=>!e||!Qr(e)&&Vr(e).some(([n])=>n===t),"effortAllowed");function jb({effort:e,...t},n){return e&&xE(n,e)?{...t,effort:e}:t}o(jb,"withEffort");var Ol=o(e=>Array.
isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Gl=o((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.find(n=>n.
is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),ep=o((e,t,n)=>Gl(e,t)?.capabilities?.[n]??null,"modelCaps"),Ll=o((e,t)=>!!(e.model&&e.provider)&&
!t.isPending,"effortReady");function np(e,t){let{unsaved:n}=ce(Zu),r=Rr(null,t),s=n??bE(e),a=[s,r.data].find(p=>Qd(r.data,p)),l=Ol(r.data),c=ep(l,a?.provider,a?.model),d=jb({...r.data?.resolved&&a!==s?
{}:s,model:a?.model,provider:a?.provider},c);return[d,o(p=>{(p.effort??"")!==(d.effort??"")&&!Ll(p,r)||tp(e,jb(p,ep(l,p.provider,p.model)))},"update"),r]}o(np,"useDraftPick");function Fl(e){let[t,n,r]=np(
e,!0),s=ue(()=>Ol(r.data),[r.data]),a=Gl(s,t.provider)?.slug??t.provider,l=ep(s,t.provider,t.model);return{pick:t,providers:s,slug:a,caps:l,fastOffered:Ao(a,l),effortOpen:Ll(t,r),change:o(c=>n({...t,...c}),
"change"),chooseModel:o((c,d)=>n({...t,...Ci(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}o(Fl,"useNewChatModel");var Io="*starred",Xr=o((e,t)=>`${e}:${t}`,"starKey");function Wb(e,t,n,r){return ue(()=>{let s=o((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||pt(c).name.toLowerCase().includes(n)).map(c=>s(l,c))})).filter(l=>l.rows.length);if(t===Io)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(Xr(l.slug,c))).map(c=>s(l,c)))}];let a=e.find(l=>l.slug===t);return a?[{name:null,rows:a.models.map(l=>s(a,l))}]:[]},[e,t,n,r])}o(Wb,"useModelRows");function qb({providers:e,marks:t,
tab:n,onTab:r,onConnect:s}){let a=o((l,c,d,u={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:o(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,i("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[a(Io,"Starred",i(D,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),i("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>a(l.slug,l.name,i(rn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),i("span",{className:"cs-grow"}),s?i("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:s,title:"Connect another provider",type:"button",children:i(
D,{name:"add",size:14})}):null]})}o(qb,"ProviderRail");function yE({row:e,mark:t,on:n,many:r,closed:s,starred:a,withProvider:l,onChoose:c,onStar:d}){let u=pt(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${a?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:s,onClick:o(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?i("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?i(D,{name:"check",size:11}):null}):null,i(rn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[i("span",{children:u.name}),i("small",{className:"cs-b-mp-from",children:e.providerName})]}):i("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>i("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?i("span",{className:"cs-b-mp-check",children:i(D,{name:"check",size:12})}):null]}),i("button",{"aria-label":a?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":a,className:"cs-b-mp-star",onClick:o(()=>d(e),"onClick"),title:a?"Unstar":"Star",type:"button",children:i(D,{name:a?"star-full":"star-empty",size:12})})]})}o(yE,"ModelRow");function $b({groups:e,
marks:t,head:n,search:r,query:s,setQuery:a,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:h,onStar:f,empty:g,withProvider:b}){let x=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[i(D,{name:"search",size:12}),i("input",{"aria-label":"Search models",onChange:o(y=>a(y.target.value),"onChange"),onKeyDown:o(y=>{y.key==="Ente\
r"&&x&&!(u&&!c(x))&&(y.preventDefault(),h(x))},"onKeyDown"),placeholder:l,ref:r,value:s})]}),n?i("div",{className:"cs-b-mp-head",children:n}):null,i("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(y=>y.rows.length)?e.flatMap(y=>[y.name?i("div",{className:"cs-b-mp-group",children:y.name},`g:${y.name}`):null,...y.rows.map(k=>i(yE,{closed:u&&!c(k),many:d,
mark:t.get(k.provider),on:c(k),onChoose:h,onStar:f,row:k,starred:p.has(Xr(k.provider,k.model)),withProvider:b},Xr(k.provider,k.model)))]):i("p",{className:"cs-faint",children:g})})]})}o($b,"ModelList");
var qi=o(e=>()=>{e(),O.navigate?.("/settings?tab=providers")},"connectProvider");function zl(e){let[t,n]=N(()=>{let s=qe(e,"buildModelStars",[]);return new Set(Array.isArray(s)?s:[])});return[t,o(s=>{let a=new Set(t);a.has(s)?a.delete(s):a.add(s),n(a),ke(e,"buildModelStars",[...a])},
"toggle")]}o(zl,"useModelStars");function jl(e,t,n=null){let[r,s]=N(null),[a,l]=N(""),c=r===Io||e.find(h=>h.slug===r)?r:n??e[0]?.slug??null,d=a.trim().toLowerCase(),u=Wb(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:o(h=>{s(h),l("")},"openTab"),query:a,setQuery:l}}o(jl,"useModelBrowse");function vE({activeTab:e,needle:t},n,r,s){if(t)return null;if(e===Io)return[i("b",{children:"Starred"},"b"),r||
!s?null:i("span",{children:`· ${s}`},"n")];if(!n)return null;let a=n.total_models??n.models.length;return[i("b",{title:n.name,children:n.name},"b"),i("span",{children:r?`· ${a}`:`· ${a} ${a===1?"mo\
del":"models"}`},"n")]}o(vE,"listHead");function wE({activeTab:e,needle:t},n,r,s){return t?"No model matches.":e===Io?n:r?"Could not list the models.":s?"No provider is connected.":"Loading…"}o(wE,"\
listEmpty");function Ul({browse:e,providers:t,marks:n,stars:r,onStar:s,search:a,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:h,known:f,narrow:g=!1,many:b=!1,full:x=!1}){let{
activeTab:y,groups:k,needle:v,openTab:S,query:A,setQuery:w}=e,C=t.find(M=>M.slug===y)??null;return[i(qb,{marks:n,onConnect:d,onTab:S,providers:t,tab:v?null:y},"rail"),i($b,{empty:wE(e,p,h,f),full:x,groups:k,
head:vE(e,C,g,u),many:b,marks:n,onChoose:c,onStar:o(M=>s(Xr(M.provider,M.model)),"onStar"),picked:l,placeholder:"Search models",query:A,search:a,setQuery:w,stars:r,withProvider:!v&&y===Io},"list")]}o(
Ul,"ModelBrowser");var rp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Wl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),s=r.indexOf(e.target),a=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):rp[e.key]&&r.length?r[(s+rp[e.key]+r.length)%r.length]:null;return a?(e.preventDefault(),a.focus(),a):null}o(Wl,"moveFocus");function $i(e,t,n,r,s){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:o(a=>{let l=rp[a.key];if(!l||s)return;a.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),a.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}o($i,"radioProps");var kE="Quicker replies. Uses more of your plan";function Hb({caps:e,shown:t,disabled:n,narrow:r,onEffort:s}){let a=Qr(e),l=Vr(e),c=l.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[i("span",{children:"Effort"}),t.model?i("span",{className:"cs-b-mp-emodel",title:t.model,children:pt(t.model).name}):null]}),i("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],h)=>m("button",{...$i(l.map(([f])=>f),t.effort,h,f=>f!==t.effort&&s(f),n||a),"aria-checked":t.effort===d,disabled:n||
a,onClick:o(()=>d!==t.effort&&s(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?i(D,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:a?
[i("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[i("b",{children:c[1]},"b"),c[2]]:[i("b",{children:"Default"},"b"),"The model’s own effort"]})]})}o(Hb,"EffortColumn");function Yb({
speed:e,fast:t,held:n,narrow:r,disabled:s,onFast:a,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?i("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[i(D,{name:"zap",size:11},"zap"),"Fast"],kE]].map(([c,d,u,p],h)=>i("button",{...$i(["normal","fast"],t?"fast":"normal",h,f=>f==="fast"!==t&&a(f==="\
fast"),s),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:s,onClick:o(()=>d!==t&&a(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,i("span",{className:"cs-grow"}),
n?i("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Ke} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",i(D,{name:"chevron-right",size:11},"go")]})]})}o(Yb,"SpeedBar");var AE=560,SE=500,EE=440;function CE(e){let t=0,n=window.innerWidth||1200,r=null;for(let s=e.parentElement;s&&s!==document.body;s=s.parentElement){let a=s.getBoundingClientRect();if(a.width>0&&getComputedStyle(
s).overflowX!=="visible"){t=Math.max(t,a.left),n=Math.min(n,a.right),r=s;break}}return{start:t,end:n,clip:r}}o(CE,"panelArea");function Qb({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:s=null,options:a,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:h=!1,effortLocked:f=!1,up:g=!0,draft:b=!1}){let[x,y]=N(!1),[k,v]=zl(e),S=L(null),A=L(null),w=a?.data,C=ue(()=>Ol(w),[w]),M=b?null:w,
E={model:n?.model??t?.model??M?.model??null,provider:n?.provider??t?.provider??M?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},B=ue(()=>Jr(C),[C]),K=Gl(C,E.provider),G=K?.
slug??E.provider,_=!!(w&&E.provider&&!K&&Array.isArray(w.providers)),P=K?.capabilities?.[E.model]??null,R=jl(C,k,K?.slug),I=!R.needle&&R.activeTab===G&&Ao(G,P),F=E.model?pt(E.model).name:"Default mode\
l",[j,H]=N(null),J=!!(j&&j.width<SE),Q=!!(j&&j.width<EE);pe(()=>{if(!x||!S.current?.getBoundingClientRect){H(null);return}let q=o(()=>{if(!S.current)return null;let oe=S.current.getBoundingClientRect().
left,{start:xe,end:ge,clip:W}=CE(S.current),Z=Math.min(AE,ge-xe-24),de=Math.max(xe+12-oe,Math.min(0,ge-12-oe-Z));return H(Ee=>Ee&&Ee.left===de&&Ee.width===Z?Ee:{left:de,width:Z}),W},"measure"),se=q(),
le=typeof ResizeObserver=="function"&&se?new ResizeObserver(()=>q()):null;return le?.observe(se),window.addEventListener("resize",q),()=>{le?.disconnect(),window.removeEventListener("resize",q)}},[x]),
T(()=>{if(!x)return;R.openTab(null),Ns(()=>A.current?.focus?.());let q=o(le=>{S.current&&!S.current.contains(le.target)&&y(!1)},"away"),se=o(le=>{le.key==="Escape"&&(le.preventDefault(),y(!1))},"key");
return document.addEventListener("mousedown",q),window.addEventListener("keydown",se),()=>{document.removeEventListener("mousedown",q),window.removeEventListener("keydown",se)}},[x]),T(()=>{s&&y(!0)},
[s?.message]);let z=o(q=>{y(!1),!h&&(b||q.model!==E.model||q.provider!==G)&&l(Ci(E.fast,q),q)},"choose"),$=o(()=>y(!1),"close");return m("div",{className:"cs-b-mp",ref:S,children:[m("button",{"aria-ex\
panded":x,"aria-haspopup":"dialog",className:`cs-b-mp-chip${x?" open":""}${_?" warn":""}`,disabled:h,onClick:o(()=>y(!x),"onClick"),title:E.model?`${E.model} · ${K?.name??E.provider??""}`:"Model and \
effort",type:"button",children:[_?i(D,{name:"warning",size:12}):i(rn,{className:"cs-b-mp-mark",letters:B.get(K?.slug)??zb(G),slug:G}),i("span",{className:"cs-b-mp-name",children:_?`${E.provider} is si\
gned out`:F}),_?null:i("span",{className:"cs-b-mp-dot",children:"·"}),_?null:i("span",{className:"cs-b-mp-effortname",children:Ps(E.effort)}),!_&&E.fast?i("span",{"aria-label":"Fast mode",className:"\
cs-b-mp-bolt",role:"img",title:"Fast mode",children:i(D,{name:"zap",size:11})}):null,r?i("span",{className:"cs-b-mp-next",title:`Switches when ${Ke} finishes this turn`,children:"next message"}):null,
i(D,{name:"chevron-down",size:11})]}),x?m("div",{"aria-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${J?" narrow":""}${Q?" tiny":""}`,role:"dialog",style:j?{left:j.left,width:j.width}:
void 0,children:[s?m("div",{className:"cs-b-mp-confirm",children:[i("span",{className:"cs-grow",children:s.message}),i(U,{onClick:u,size:"sm",children:"Use it"}),i(U,{onClick:p,size:"sm",variant:"ghos\
t",children:"Cancel"})]}):null,m("div",{className:"cs-b-mp-body",children:[i(Ul,{browse:R,failed:a?.isError,known:!!w,marks:B,narrow:J,onChoose:z,onConnect:qi($),onStar:v,picked:o(q=>q.model===E.model&&
q.provider===G,"picked"),providers:C,search:A,stars:k,starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),i(Hb,{caps:P,disabled:h||f,narrow:J,onEffort:c,shown:E})]}),
i(Yb,{disabled:h||!!s,fast:E.fast,held:r,narrow:J,onFast:o(q=>d(q,{model:E.model,provider:E.provider}),"onFast"),onManage:qi($),speed:I})]}):null]})}o(Qb,"ModelPicker");function Vb({ctx:e,stored:t,chat:n,
disabled:r}){let s=Rr(n?.runtime??null);return i(Qb,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:o(()=>og(
t),"onCancelConfirm"),onConfirm:o(()=>{ir(t,{confirmed:!0})},"onConfirm"),onEffort:o(a=>{gl(t,{effort:a})},"onEffort"),onFast:o(a=>{gl(t,{fast:a})},"onFast"),onPick:o((a,l)=>{gl(t,{...a,fastOk:Ao(l.provider,
l.caps)})},"onPick"),options:s,value:n?.info??null})}o(Vb,"ChatModelPicker");function op({ctx:e,pick:t,onPick:n,options:r,up:s=!0,disabled:a=!1}){return i(Qb,{ctx:e,draft:!0,disabled:a,effortLocked:!Ll(
t,r),up:s,onEffort:o(l=>n({...t,effort:l}),"onEffort"),onFast:o(l=>n({...t,fast:l}),"onFast"),onPick:o(l=>n({...t,...l}),"onPick"),options:r,value:t})}o(op,"DraftModelPicker");var sp={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var Jb=o(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),ip=o((e,t,n="a file")=>r=>{let s=yt(r?.path??r?.file_path)||n;return[`${e} ${s}`,`${t} ${s}`]},"fileWords"),
KE={music:"music",sound:"sound","music sound":"music and sound"},NE=o(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(s=>s?.kind))].sort(),n=t.filter(s=>s==="music"||s==="sound"),r=n.
length===0?"art":n.length===t.length?KE[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),BE={...sp,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:NE,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Jb(e)} guide`,`Read the ${Jb(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:ip("Writing","Wro\
te"),patch:ip("Editing","Edited"),read_file:ip("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:o(e=>{let t=yt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:o(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Hi=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(sp))t===null&&Hi.add(e);var ap=new Set(["rom_build","web_build","web_preview","present_game"]),lp=/\.(png|gif|jpe?g|webp)$/i,
ht=o(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Ot(e){let t=ht(e.name),n=BE[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let s=t.replace(/[_.]/g," ");return[`Using ${s}`,`Used ${s}`]}o(Ot,"stepWords");function Xb(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(ht(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}o(Xb,"stepDetail");function Zb(e,t){return typeof e!="string"||!lp.test(e)?null:Cs(e)?e.replace(/^file:\/\//,""):Ks(t,e)}o(Zb,"image\
Path");function ex(e,t){return e.state!=="done"||!ht(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Zb(n,t)).filter(n=>n&&mr(n)==="Playtest frame")}o(ex,"capturedFrames");function tx(e,t){
let n=[],r=o(s=>{let a=Zb(s,t);a&&!n.includes(a)&&n.push(a)},"add");r(e.image);for(let s of e.info?.images??[])r(s);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let s of e.info?.assetPaths??
[])r(s);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}o(tx,"stepImages");function mr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}o(mr,"assetKind");var RE=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function nx(e,t){let n=[],r=0;for(let s of String(e??"").matchAll(RE)){let a=s[2].trim().replace(/^file:\/\//,""),l=Cs(a)?
a:Ks(t,a);l&&(n.push({type:"text",text:e.slice(r,s.index)}),n.push({type:"image",path:l,line:s[0]}),r=s.index+s[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(s=>s.type===
"image"||s.text.trim())}o(nx,"replySegments");function Yi(e,t){return e.flatMap(n=>nx(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:mr(r.path),step:"In th\
e reply",at:n.at??null})))}o(Yi,"replyAssets");function ME({asset:e,line:t,onOpen:n,featured:r}){let s=Ma(),{state:a,code:l,asset:c}=Tr(e.path,e.version);if(a==="none")return li?i(li,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(a==="loading")return i("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:s,onClick:o(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[i("span",{className:"cs-b-th sm",children:i(Hr,{loaded:c})}),m("span",{className:"cs-col",children:[i(
"b",{children:c.sprite?.name||c.name}),i("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}o(ME,"ReplyImage");var on=Nr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let s=nx(e.text,t),a=Yi(
[e],t),l=[];return s.forEach((c,d)=>{if(c.type==="image"){let u=a.find(f=>f.path===c.path),p=i(ME,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),h=l[l.length-1];h?.images?h.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(li?i(li,{text:c.text},`t${d}`):i("span",{children:c.text},`t${d}`))}),i("div",{className:"cs-b-agent",children:l.map(c=>c?.images?i("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var ql=Rt(!1),Ts=Rt({aside:null,tail:null}),Qi=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],Ln=Object.fromEntries(Qi),Do=["style","title","cover"],$l="Approved: ",PE=new RegExp(`^${$l}(${Qi.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),rx=o(e=>PE.test(e),"isApproval");function ox(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}o(ox,"planStep");var sx=o((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function fr(e){let t=[],n=null;for(let r of e)r.kind==="user"&&!r.followup||!n||n.ended&&r.kind!=="end"?(n={key:`t${t.length}`,user:r.kind==="user"?r:null,items:r.kind==="user"?[]:[r],ended:!1},t.push(
n)):n.items.push(r),r.kind==="end"&&(n.ended=!0);return t}o(fr,"deriveTurns");function Vi(e,t){let n=[],r=[],s=[],a=null,l=null,c=null,d=e.items.some(C=>C.kind==="clarify");for(let C of e.items)if((C.
kind==="assistant"||C.kind==="thought")&&!C.held&&C.text.trim())n.push({type:C.kind==="thought"?"thought":"text",item:C});else if(C.kind==="tools")for(let M of C.tools){let E=ht(M.name),B=E==="build_r\
eport"&&M.state!=="failed"?M.info?.report??M.report:null;B&&(l=B,c=M.info?.reportedAt??M.finishedAt??M.startedAt??null),!Hi.has(E)&&!(E==="clarify"&&d)&&n.push({type:"step",tool:M})}else C.kind==="cla\
rify"||C.kind==="approval"?C.answered?n.push({type:"asked",item:C}):r.push(C):C.kind==="error"?s.push(C):C.kind==="end"&&(a=C);let u=n.length;for(;a&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(
C=>C.type!=="text"),h=p===-1||p>=u?u:p,f=Math.max(h,n.slice(0,u).findLastIndex(C=>C.type!=="text")+1),g=n.slice(0,h),b=n.slice(f,u),x=[...n.slice(h,f),...n.slice(u)].map(C=>C.type==="text"?{type:"note",
item:C.item}:C),y=x.filter(C=>C.type==="step").map(C=>C.tool),k=[],v=[];for(let C of y){let M=ex(C,t),E=new Map;for(let B of tx(C,t)){let K=k.findIndex(P=>P.path===B),G=TE.test(ht(C.name))&&(K===-1||k[K].
looked);K!==-1&&k.splice(K,1);let _={path:B,version:C.id,kind:mr(B),step:Ot(C)[1],at:C.startedAt??null,looked:G};k.push(_),E.set(B,_),!M.length&&!G&&_.kind==="Playtest frame"&&v.push(_)}for(let B of M)
v.push(E.get(B))}let S=y.filter(C=>ap.has(ht(C.name))),A=S[S.length-1]??null,w=[...y].reverse().find(C=>ht(C.name)==="present_game"&&C.state==="done")??null;return{intro:g.map(C=>C.item),outro:b.map(C=>C.
item),replies:n.filter(C=>C.type==="text").map(C=>C.item),entries:x,steps:y,prompts:r,errors:s,end:a,assets:k,frames:v,built:S.some(C=>C.state==="done"),buildFailed:A?.state==="failed"?A.info?.error??
"The build failed.":null,buildState:dp(cp(e)),report:l,reportAt:c,note:w?.info?.note??null,unfinished:bu(l?.unfinished,w?.info?.unfinished),running:y.find(C=>C.state==="running")??null}}o(Vi,"turnPart\
s");var _E=new Set(["rom_build","web_build"]);function cp(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.tools)_E.has(ht(r.name))&&["done","failed","unknown"].includes(r.state)&&
(t=r);return t}o(cp,"lastCompile");function dp(e){return e?e.state==="done"?"built":e.state:null}o(dp,"compileState");function ix(e){return ht(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}
o(ix,"isGameBuild");function Hl(e){let t=[];return e.forEach((n,r)=>{let s=cp(n),a=dp(s);if(!a)return;let l=null,c=null,d=null,u=null;for(let f of n.items)if(f.kind==="end")d=f.at??d;else if(f.kind===
"tools")for(let g of f.tools){ht(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:ht(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state===
"failed"?[]:g.info?.images??[])mr(b)==="Playtest frame"&&(u={path:b,version:g.id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),h=rx(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:a,title:l?.title??(h?h.length>48?`${h.slice(0,47)}…`:h:`Build ${t.length+1}`),endAt:d,unfinished:!!bu(l?.unfinished,c),buildRef:ix(s)?s.info?.buildRef??
null:null,resultCall:ix(s)?s.resultCall??null:null,thumb:u})}),t}o(Hl,"buildHistory");function ax(e){let t=dp(cp(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&ap.has(ht(r.name))))}o(ax,"turnBuilt");var TE=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Yl(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Yi(e.replies,t))r.kind!=="Playtest frame"&&!n.some(s=>s.path===r.path)&&n.push(r);return n}o(Yl,"madeAssets");var IE={failed:"error",stopped:"debug-stop",unknown:"question"},DE=o((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),Oo=Nr(o(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:s,named:a=!1}){let[l,c]=Ot(t),d=t.state==="running",u=Xb(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[i("span",{className:"cs-b-ico",children:d?i("i",{className:"cs-b-spin"}):i(D,{name:IE[t.state]??"check",size:12})}),i("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),a?i("code",{className:"cs-b-tool-id",children:ht(t.name)}):null,u?i("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?i(Ib,{assets:n,freshFrom:s,onOpen:r,size:"xs"}):null,i("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?i("span",{className:"\
cs-b-dur",children:xs(t.duration*1e3)}):null]}),p!=null&&d?i("div",{className:"cs-b-bar",children:i("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),DE);var OE=[];function lx(e,t){let n=[],r=[],s=o(()=>{r.length&&(n.push(i("div",{className:"cs-b-hp-steps",children:r.map(a=>i(Oo,{assets:OE,tool:a},a.id))},`s${n.length}`)),r=[])},"endRun");for(let a of e)
a.kind==="assistant"?(s(),n.push(i(on,{featuredPaths:[],item:a,onOpenAsset:null,root:t},`a${n.length}`))):a.kind==="tools"&&r.push(...a.tools.filter(l=>!Hi.has(ht(l.name))));return s(),n}o(lx,"workBlo\
cks");var GE=o(e=>e.name===Dr&&(!e.args?.action||e.args.action==="spawn"),"spawns"),dx=o(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(GE):[]),"spawnSteps"),Ql=o(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),cx=o((e,t)=>!!Ql(e)&&Ql(e).slice(0,400)===Ql(t).slice(0,400),"sameGoal");function ux(e,t,n,{found:r=null,task:s=null,result:a=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:s?.status??a?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Ql(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??a?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??s?.summary??a?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??s?.duration??a?.duration??null,waited:d.state==="running",live:!!r,noticed:!!s}}o(ux,"helperOf");function LE(e,{live:t,claimed:n,named:r,notices:s}){let a=e.info?.helpers??
null,l=new Set([a?.delegationId,...a?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:a?.goals??[],d=Math.max(c.length,a?.results.length??
0,a?.subagentIds.length??0),u=a?.delegationId??null,p=e.gatewayId??e.id,h=[];for(let g=0;g<d;g++){let b=a?.refused.find(C=>C.index===g)??null,x=a?.results.find(C=>C.index===g)??b,y=a?.subagentIds[g]??
x?.subagentId??null,k=c[g]??"",v=o(C=>y?C.id===y:!r.has(C.id)&&(l.size?l.has(C.delegationId)&&(C.taskIndex==null?cx(C.goal,k):C.taskIndex===g):(C.taskIndex==null||C.taskIndex===g)&&cx(C.goal,k)),"matc\
hes"),S=b?null:t.find(C=>!n.has(C.id)&&v(C))??null;S&&n.add(S.id);let A=a?ll(s,a,g):null,w={delegationId:u,callId:p,index:g,goal:k};h.push(ux(`${e.id}:${g}`,g,k,{found:S,task:A,result:x,id:y,origin:w,
tool:e}))}return(!!a||h.some(g=>g.live||g.noticed))&&h.length?{stepId:e.id,ids:l,delegation:a,helpers:h}:null}o(LE,"spawnHelpers");function FE(e,t){let n=e.find(s=>s.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(s=>s.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(s=>s.index===r)??null}o(FE,"noticedHelper");function zE(e){let t=e.flatMap(dx).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(s=>s.subagentId)]:[]});return new Set(t.filter(Boolean))}o(zE,"namedIds");function Vl(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:zE(e),notices:al(e.map(d=>d.user).filter(Boolean))},s=new Map;for(let d of[...e].reverse()){let u=dx(d).reverse().map(p=>LE(p,r)).filter(Boolean).reverse();
u.length&&s.set(d.key,u)}let a=[...s.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>ux(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=s.get(d.key)??[],p=[...u.flatMap(
f=>f.helpers),...d===e.at(-1)?l:[]],h=d.user?.notice?{...d.user.notice,helper:FE(a,d.user.notice)}:null;(p.length||h)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(f=>f.stepId),notice:h})}return c}o(
Vl,"helperGroups");var jE=o((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Jl(e,t){let n=[...e.values()].
flatMap(s=>s.helpers);if(t?.id)return n.find(s=>s.id===t.id)??null;let r=t?.origin?n.filter(s=>s.origin&&jE(s.origin,t.origin)):[];return r.length===1?r[0]:null}o(Jl,"findHelper");function px(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(a=>a.type!=="step"||!n.has(a.tool.id)),s=e.steps.filter(a=>!n.has(a.id));return{...e,entries:r,steps:s,running:s.find(a=>a.state==="running")??null}}o(px,
"withoutHelperSteps");var UE=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function WE(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let s=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(s.length===1)return s[0].slug??null;let a=r.split("/").pop().toLowerCase();return UE.find(([l])=>l.test(a))?.[1]??null}o(WE,"helperProvider");var qE=o(()=>null,"NO\
NE"),Ji=Rt(qE);function Xl(e){let n=Rr(e?.runtime??null)?.data?.providers,r=e?.info?.model??null,s=e?.info?.provider??null;return ue(()=>{let a={model:r,provider:s};return l=>WE(l,a,Array.isArray(n)?n:
[])},[r,s,n])}o(Xl,"useHelperProviders");var mx=o(e=>Ye(Ji)(e),"useHelperProvider");function Go({status:e,model:t=null}){let n=mx(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[i(rn,{className:"cs-b-hp-logo",slug:n,fallback:i(D,{name:"hubot",size:13})}),i("i",{
className:"cs-b-hp-dot","data-status":e})]})}o(Go,"HelperAvatar");var fx="buildHelperWidth",Zl=320,xx=420,hx=16,gx=o(e=>Number.isInteger(e)&&e>=Zl?e:null,"saved"),bx=o((e,t)=>Math.round(Math.max(Zl,Math.min(e,t-xx))),"fitWidth");function yx(e){let[t,n]=N(()=>gx(qe(e,
fx))),r=Me((s,a=!0)=>{let l=gx(s);n(l),a&&ke(e,fx,l)},[]);return[t,r]}o(yx,"useHelperWidth");var vx=o(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function $E(e){let[t,n]=N({now:null,max:null});return pe(
()=>{let r=e.current,s=r?.parentElement,a=r?.closest(".cs-b");if(!s||!a)return;let l=o(()=>{let c=Math.round(s.getBoundingClientRect().width),d=Math.max(Zl,a.clientWidth-xx);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Nt(l,s,a)},[]),t}o($E,"useBounds");function wx({width:e,onWidth:t}){let n=L(null),r=L(null),[s,a]=N(!1),l=$E(n),c=o(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,a(!1)},"end"),d=o(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return i("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":Zl,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":s?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:o(()=>t(null),"onDoubleClick"),onKeyDown:o(u=>{let p=u.key==="ArrowLeft"?hx:u.key==="ArrowRight"?-hx:0;if(p&&!r.current){u.preventDefault();let{
room:h,width:f}=d(u.currentTarget),g=bx(f+p,h);g!==f&&t(g)}},"onKeyDown"),onPointerDown:o(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},a(!0))},"onPointerDown"),onPointerMove:o(u=>{let p=r.current;p&&(p.last=bx(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}o(wx,"PanelEdge");var ec={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function kx({name:e,text:t},n){let r=Ot({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(yt(t))?`${r} · ${t}`:r}o(kx,"toolLine");function Ax(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?kx(t,!t.done):t?.text??""}o(Ax,"helperLine");function Sx(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>kx(n,t&&r===e.tail.length-1))}o(Sx,"helperTail");function hr(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}o(hr,"helperElapsed");function Ex(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>hr(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let s=Math.min(...n),a=e.map(l=>l.startedAt&&hr(l,t)!=null?l.startedAt+hr(l,t):null).filter(Boolean);return a.length?Math.max(...a)-s:null}
o(Ex,"groupElapsed");var Zr=o(e=>e==null?"":xs(e),"elapsedWords");var HE=2500,YE=10;function QE(e,t,n,r){let[s,a]=N([]);return T(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=o(async()=>{let h=!0;try{for(let f=0;f<YE;f++){let g=await ig(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){h=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,a(u),!g.rows?.length))break}}catch(f){h=!ve(f).notLoaded}!l&&r&&h&&(c=setTimeout(p,
HE))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),s}o(QE,"useHelperTranscript");function Cx({chat:e,stored:t,picked:n,width:r,onWidth:s}){let a=Ye(Ht),l=e?.items,c=e?.helpers,d=ue(()=>fr(
l??[]),[l]),u=ue(()=>Jl(Vl(d,c),n),[d,c,n]),p=u?.status==="working",h=xn(p),f=Xl(e),g=QE(t,e?.runtime??null,u?.id??null,p),b=ue(()=>ar(g,p).filter(S=>S.kind!=="user"),[g,p]),x=L(null),y=L(!0);if(pe(()=>{
y.current&&x.current&&(x.current.scrollTop=x.current.scrollHeight)},[b]),T(()=>{u||fl()},[u]),!u)return null;let k=ec[u.status],v=Zr(hr(u,h));return i(Ji.Provider,{value:f,children:m("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[i(wx,{onWidth:s,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[i(Go,{model:u.model,status:u.status}),m("span",{className:"cs-b-hp-main",children:[
i("span",{className:"cs-b-hp-title",children:u.title}),i("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${pt(u.model).name}`:"Helper"})]}),k?i("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:k}):null,i("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:fl,type:"button",children:i(D,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:o(
S=>{let A=S.currentTarget;y.current=A.scrollHeight-A.scrollTop-A.clientHeight<48},"onScroll"),ref:x,children:[u.goal?m("div",{className:"cs-b-hp-task",children:[i("b",{children:"Task"}),u.goal]}):null,
...lx(b,a),!p&&u.summary&&!b.some(S=>S.kind==="assistant")?i(on,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:a},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[p?
i("i",{className:"cs-b-spin"}):i(Go,{model:u.model,status:u.status}),i("span",{children:[k,v].filter(Boolean).join(" · ")}),i("span",{className:"cs-grow"}),p&&u.id?i(U,{onClick:o(()=>{bl(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,i(U,{onClick:fl,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}o(Cx,"HelperPanel");async function Fn(e){let t=await Be(mf,e);if(t&&t.ok===!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}o(Fn,"buildRpc");var up=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],VE=["Right","Left","Up","Down"],JE=/^(.*?)\s*\b(right|left|up|down)$/i,Xi=o(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function Kx(e,t,n,r){let s=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),a=o(d=>({...d,version:r.has(d.path)?null:s.has(d.path)?s.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>up.some(([u])=>u===d.kind)).map(d=>a(Xi(d)));return[["This turn",[...s.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>a({key:`turn:${d}`,path:d}))],...up.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}o(Kx,"pieceSections");function tc(e){let t=[];for(let n of e){let r=n.name.match(JE),s=r?r[1]:n.name,a=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===s);l||(l={name:s,byDirection:{}},t.push(l)),l.byDirection[a]=n}return t}o(tc,"spriteStates");var nc=o(e=>VE.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),Is=o((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function Nx(e){let t=o(r=>Object.values(r.byDirection).some(s=>s.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}o(Nx,"livelyState");var Bx=o(e=>up.find(([t])=>t===e)?.[1]??null,"sectionName");function Ds({image:e,sprite:t,tiles:n,flip:r,scale:s,colors:a,under:l=null}){let c=L(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return pe(()=>{let p=c.current,h=p?.getContext?.("2d");if(!h||!e)return;
let f=d*s,g=u*s;p.width!==f&&(p.width=f),p.height!==g&&(p.height=g),h.imageSmoothingEnabled=!1,h.clearRect(0,0,p.width,p.height);let b=$r(e,a);l&&(h.globalAlpha=.28,pr(h,b,l,{flip:r,height:u,left:0,scale:s,
top:0,width:d}),h.globalAlpha=1),pr(h,b,n,{flip:r,height:u,left:0,scale:s,top:0,width:d})},[e,n,l,r,s,a?.join(","),d,u]),i("canvas",{className:"cs-v-px",ref:c})}o(Ds,"SpriteFrameCanvas");function gr(e=t=>t.parentElement){let t=L(null),[n,r]=N(typeof IntersectionObserver!="function");return T(()=>{let s=t.current;if(!s||typeof IntersectionObserver!="function")return;let a=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(s),rootMargin:"120px"});return a.observe(s),()=>a.disconnect()},[]),[t,n]}o(gr,"useInList");function XE({piece:e}){let{asset:t}=It(e.path,e.version);return i("span",
{className:"cs-v-row-name",children:e.name??t?.name??yt(e.path)})}o(XE,"PieceName");function pp({piece:e,near:t}){return i("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?i(Rs,{asset:e}):null})}o(pp,"PieceThumb");function ZE({piece:e,on:t,noted:n,sprite:r,onPick:s}){let[a,l]=gr();return T(()=>{t&&a.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:o(()=>s(e),"onClick"),ref:a,type:"button",children:[e.kind==="sprite"?i(D,{name:r?"chevron-down":"chevron-right",size:12}):null,i(pp,{near:l||
t,piece:e}),l||t?i(XE,{piece:e}):i("span",{className:"cs-v-row-name",children:e.name??yt(e.path)}),n?i("em",{"aria-label":"Noted"}):r?.states.length>1?i("i",{children:r.states.length}):null]})}o(ZE,"P\
ieceRow");function eC({sprite:e,state:t,position:n}){let r=Is(t,e.direction),{canvasWidth:s,canvasHeight:a}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:o(()=>e.onState(n),"onClick"),type:"button",children:[i("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?i(Ds,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(s,a))),sprite:e.info,tiles:r.frames[0]}):null}),i("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}o(eC,"StateRow");function Rx({sections:e,selected:t,notes:n,
sprite:r,onPick:s}){return i("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([a,l])=>[i("small",{children:a},`h:${a}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[i(
ZE,{noted:!!n?.[c.path],on:d&&!u,onPick:s,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,h)=>i(eC,{position:h,sprite:r,state:p},`${c.key}:${h}`)):[]]})])})}o(Rx,"PieceList");var tC=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new","New"],["noted","Noted"]];function Mx({lists:e,shown:t,onPick:n}){return i("nav",{className:"cs-b\
-pm-rail",role:"tablist",children:tC.map((r,s)=>{if(!r)return i("hr",{},s);let[a,l]=r,c=e[a].length;return m("button",{"aria-selected":a===t,className:a===t?"on":"",disabled:!c,onClick:o(()=>n(a),"onC\
lick"),role:"tab",type:"button",children:[l,i("i",{children:c})]},a)})})}o(Mx,"ArtRail");var eo=Rt(()=>{});function mp({fresh:e,noted:t}){return[e?i("i",{children:"New"},"new"):null,t?i("em",{"aria-label":"Noted"},"noted"):null]}o(mp,"artMarks");function rc({asset:e,awake:t=!0,fresh:n,noted:r}){let[s,a]=gr(),
l=Ye(eo),c=Xi(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:o(d=>l({assets:[c],index:0,opener:d.currentTarget}),"onClick"),ref:s,type:"button",children:[m("span",{className:"cs-b-pm\
-pic",children:[a&&t?i(Rs,{asset:c}):null,...mp({fresh:n,noted:r})]}),i("span",{className:"cs-b-pm-name",children:e.name})]})}o(rc,"ArtTile");function oc(e,t){let n=Ye(Ht),[r,s]=N(null);return T(()=>{if(!e){s(null);return}let a=!0;return Be($m,{path:e,root:n},2e4).then(l=>a&&s(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>a&&s(null)),
()=>{a=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}o(oc,"useAssetInfo");function Px(e,t){let n=Ye(Ht),r=du(),[s,a]=N({}),l=e.join(`
`);return T(()=>{let c=!0;a({});let d=e.map(u=>cu(u,t,n,({asset:p})=>{if(!p)return;let h=document.createElement("img");h.onload=()=>c&&a(f=>({...f,[u]:h})),h.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),s}o(Px,"useImages");function _x({state:e,sprite:t,image:n,colors:r,tick:s,onOpen:a}){let l=Is(e,nc(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,t.canvasHeight??16)));return m("button",{className:"\
cs-b-pm-tile pose",onClick:o(u=>a(u.currentTarget),"onClick"),type:"button",children:[i("span",{className:"cs-b-pm-pic",children:n&&c.length?i(Ds,{colors:r,flip:l.flip,image:n,scale:d,sprite:t,tiles:c[s%
c.length]}):null}),i("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}o(_x,"StateTile");function Tx({asset:e,awake:t}){let n=Ye(eo),r=Xi(e),[s,a]=N(t);t&&!s&&a(!0);let l=oc(s?e.path:null,e.modifiedAt),{asset:c}=It(t?r.path:null,r.version),d=To(c?.dataUrl,c),u=l?.sprite??null,p=ue(()=>tc(
Tl(u)),[u]),h=t&&p.some(g=>Object.values(g.byDirection).some(b=>b.frames.length>1)),f=Xu(h,Bs(u?.animSpeed));return i("div",{className:"cs-b-pm-states",children:p.length?p.map((g,b)=>i(_x,{colors:l?.palette?.
colors??null,image:d,onOpen:o(x=>n({assets:[r],index:0,opener:x,state:g.name}),"onOpen"),sprite:u,state:g,tick:f},b)):i(rc,{asset:e,awake:t})})}o(Tx,"SpriteSet");function Ix({asset:e,awake:t,fresh:n,noted:r}){let[s,a]=gr();return i("div",{className:"cs-b-pm-set",ref:s,children:[m("b",{children:[i("span",{children:e.name},"name"),...mp({fresh:n,noted:r})]},"nam\
e"),a?i(Tx,{asset:e,awake:t},"states"):null]})}o(Ix,"SpriteRow");var fp=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],nC=["all","new","noted"],Dx=o(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].
join(`
`),"notesMessage"),Ox=o(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function rC(e,t,n){let r=(e||[]).filter(s=>fp.some(([a])=>a===s.kind));return{all:r,...Object.
fromEntries(fp.map(([s])=>[s,r.filter(a=>a.kind===s)])),new:r.filter(s=>n!=null&&s.modifiedAt*1e3>n),noted:r.filter(s=>t[s.path])}}o(rC,"artFilters");function Gx({game:e,notes:t,since:n}){let r=Ms(e?.
id,e?.sourceDigest),[s,a]=N("all"),[l,c]=gr(()=>null),d=L(null),u=rC(r,t,n),p=new Set(u.new.map(f=>f.path)),h=o(f=>({asset:f,awake:c,fresh:p.has(f.path),noted:!!t[f.path]}),"marks");return s!=="all"&&
!u[s].length&&a("all"),T(()=>{d.current&&(d.current.scrollTop=0)},[s]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[i("span",{className:"cs-b-pm-eyebrow",children:r?`Art · ${u.all.
length} pieces`:"Art"}),u.all.length?m("div",{className:"cs-b-pm-art",children:[i(Mx,{lists:u,onPick:a,shown:s}),i("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:fp.flatMap(([f,g])=>{
let b=u[s].filter(x=>x.kind===f);return b.length?[nC.includes(s)?i("small",{children:g},`h:${f}`):null,...b.map(x=>i(f==="sprite"?Ix:rc,h(x),x.path))]:[]})})]}):null]})}o(Gx,"ArtCard");function hp(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}o(hp,"playableSha");function oC(e){return e?.web?.buildId??hp(e)}o(oC,"playableIdentity");function Os(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=oC(e),s=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!s?r:null}o(Os,"playableUpdate");function Fx(e,t){return t?.isError?ve(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":Ve(t.error,"run the player"):e?.
id===kt&&t?.data?.error?String(t.data.error):null}o(Fx,"playerFailure");function zn({game:e,gameError:t,player:n,onRefresh:r,refreshing:s}){let a=t||Fx(e,n);return a?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[i("b",{children:"The player could not start"}),i("span",{children:a})]}),m(U,{disabled:s,onClick:r,size:"sm",variant:"outline",children:[i(D,{name:"refresh",size:14}),
"Refresh"]})]}):null}o(zn,"PlayerNotice");function Lx({game:e}){return i("div",{className:"cs-rp-msg cs-rp-starting",children:i(Xe,{children:`Starting the player for ${e.title}…`})})}o(Lx,"Starting");
var sC=8e3;function iC(e,t){let[n,r]=N(null);return T(()=>{if(r(null),!e||t)return;let s=setTimeout(()=>r(e),sC);return()=>clearTimeout(s)},[e,t]),t||e!==null&&n===e}o(iC,"useFrameShown");function jn({
game:e,gameError:t,player:n,visible:r,ready:s=!1,frameRef:a,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:h=null}){let f=iC(c??null,s),g=null;if(e){let b=n?.data;Fx(e,n)?g=i("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=m("div",{className:"cs-rp-msg",children:[i("p",{className:"cs-eyebrow",children:"The player could not start"}),i(St,{children:b.error}),Pt(e)?null:i(Ss,{icon:"comme\
nt-discussion",run:o(()=>$t(u,e,Di(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[f?null:i(Lx,{game:e},"starting"),i(Gm,{onLoad:d,ref:a,sandbox:"allow-scripts allow-downloads",
src:p?`${b.url}?${p}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=i(Lx,{game:e})}else t||(g=i("div",{className:"cs-rp-msg",children:i(Xe,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":f||void 0,ref:l,children:[g,h]})}o(jn,"PlayerStage");function to({where:e,onBring:t}){return i("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[i("p",{className:"cs-eyebrow",children:e}),i(St,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(U,{onClick:t,size:"sm",variant:"default",children:[i(D,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}o(to,"PlayerAway");function zx({game:e,image:t,className:n="cs-screen"}){return t?.thumb?i("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):i("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}o(zx,"Screen");function Un(e,t=!1){return!!(e?.webExport&&hp(e)||t&&e?.rom)}o(Un,"canPlayInBuild");function aC({game:e}){let[t,n]=Lr(e);return i("span",{className:"cs-b-pc-img",ref:t,children:i(zx,{className:"cs-b-p\
c-img",game:e,image:n})})}o(aC,"PlayScreen");function Lo({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[i("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:i(aC,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[i(D,{name:"\
play",size:13}),"Play"]}):i("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}o(Lo,"PlayCard");var lC={done:"Done",now:"Building",next:"Next"};function cC(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Ot(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}o(cC,"doing");function dC({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[i(ks,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[i("h3",{children:`${t.title} is ready`}),i("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[Un(t)?i("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,i(Pr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}o(dC,"Ready");function jx({plan:e,chat:t,busy:n,ctx:r,game:s,hardwareOn:a,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&s&&c.length&&d===c.length?i(dC,{ctx:r,game:s,hardwareOn:a,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
i("h3",{children:`Building ${s?.title??"the game"}`}),i("span",{className:"cs-grow"}),c.length?i("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),i("div",{className:"cs-b-p\
m-bar",children:i("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),i("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>m("li",{className:u.state,
children:[m("div",{children:[i("span",{children:u.name}),u.state==="now"&&n?i("small",{children:cC(t)}):null]}),u.state==="now"&&n?i("i",{className:"cs-b-pm-spin"}):u.state==="done"?i(D,{name:"check",
size:12}):null,i("em",{children:lC[u.state]})]},p))})]})}o(jx,"BuildProgress");function uC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}o(uC,"sections");function Ux({plan:e}){let t=Do.map(n=>[n,e.approved.includes(n)?sx(e,n):null]).filter(
([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[i("h3",{children:"The plan"}),...uC(e.sheet).map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[i("\
span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((s,a)=>i("p",{className:s.by,children:s.text},a))]},n)),...t.map(([n,r])=>m("div",{className:"cs-b-pm-sec",children:[i("span",{className:"cs-b-\
pm-eyebrow",children:Ln[n]}),i("img",{alt:r.name,src:r.image}),i("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[i("span",{children:"From you"}),i("span",{children:`\
Decided by ${Ke}`})]})]})}o(Ux,"PlanSheet");function Wx({plan:e,work:t,onWork:n}){let r=Qi.findIndex(([s])=>s===ox(e));return m("div",{className:"cs-b-pm-head",children:[i("span",{className:"cs-b-pm-tag",children:"Planning"}),i("ol",{"aria-labe\
l":"Planning steps",className:"cs-b-pm-track",children:Qi.map(([s,a],l)=>m("li",{"aria-current":l===r?"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?i(D,{name:"check",size:10}):i("i",
{}),a]},s))}),i("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?"Hide work":"Show work"})]})}o(Wx,"PlanTrack");var pC=o((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function qx({questions:e,onSend:t}){let[n,r]=N(0),[s,a]=N(()=>e.map(()=>"")),l=L(null),c=n===e.length-1;T(()=>{l.current?.focus()},[n]);let d=o(u=>{let p=s.map((h,f)=>f===n?u:h);a(
p),c?t(pC(e,p)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:o(u=>{u.preventDefault(),d(s[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[i("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),i("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),i("textarea",{id:"cs-b-pm-answer",onChange:o(u=>a(s.map((p,h)=>h===n?u.target.value:p)),
"onChange"),onKeyDown:o(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(s[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:s[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
i("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>i("i",{className:p<n?"done":p===n?"now":""},p))}),i("span",{className:"cs-grow"}),n?i("button",{className:"cs-b-pm-btn quiet",onClick:o(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,i("button",{className:"cs-b-pm-btn quiet",onClick:o(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),i("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}o(qx,"QuestionForm");function mC({stage:e,rest:t,onCancel:n,onSkip:r}){return i("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the rest","aria-modal":!0,className:"cs-b-pm-pop",onClick:o(s=>s.
stopPropagation(),"onClick"),role:"dialog",children:[i("h3",{children:`Approve the ${Ln[e].toLowerCase()} and skip the rest?`}),i("ul",{children:t.map(s=>m("li",{children:[i("i",{}),Ln[s]]},s))}),m("d\
iv",{className:"cs-b-pm-row",children:[i("span",{className:"cs-grow"}),i("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"Cancel"}),i("button",{autoFocus:!0,className:"cs-b-pm\
-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}o(mC,"SkipDialog");function $x({plan:e,ready:t,notes:n,onApprove:r,onNotes:s}){let[a,l]=N(!1),c=e.shown,d=e.all.slice(e.all.indexOf(
c)+1);return m("div",{className:"cs-b-pm-review",children:[i("b",{children:Ln[c]}),i("span",{className:"cs-grow"}),d.length?i("button",{className:"cs-b-pm-btn quiet",disabled:!t,onClick:o(()=>l(!0),"o\
nClick"),type:"button",children:"Skip the rest"}):null,n?i("button",{className:"cs-b-pm-btn go",onClick:s,type:"button",children:n===1?"Send 1 note":`Send ${n} notes`}):i("button",{className:"cs-b-pm-\
btn go",disabled:!t,onClick:o(()=>r(!1),"onClick"),type:"button",children:"Approve"}),a?i(mC,{onCancel:o(()=>l(!1),"onCancel"),onSkip:o(()=>{l(!1),r(!0)},"onSkip"),rest:d,stage:c}):null]})}o($x,"Revie\
wBar");var fC={...Si,"D-pad":["←","↑","↓","→"]},Hx=o(e=>e.map(t=>i("kbd",{children:t},t)),"keys");function hC({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[i("thead",{children:m("\
tr",{children:[i("th",{}),i("th",{children:"Keyboard"}),i("th",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[i("td",{children:t.action}),i("td",{children:Hx(fC[t.
button]??[])}),i("td",{children:Hx([t.button])})]},n)),m("tr",{children:[i("td",{children:"Mouse"}),i("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"m\
ouse")]})]})}o(hC,"Controls");var Yx=o((e,t)=>m("div",{className:"cs-b-pm-part",children:[i("span",{className:"cs-b-pm-eyebrow",children:e}),t]},e),"part");function Qx({brief:e}){return m("div",{className:"\
cs-b-pm-card cs-b-pm-brief",children:[i("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),i("h3",{children:e.title}),i("p",{children:e.summary}),Yx("How it plays",i("ul",{children:e.plays.map((t,n)=>i(
"li",{children:t},n))})),e.controls.length?Yx("Controls",i(hC,{controls:e.controls})):null,e.details.length?i("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[i("dt",{children:t.name},
`n${n}`),i("dd",{children:t.text},`t${n}`)])}):null]})}o(Qx,"BriefCard");var gC="ABCDEFGHIJKL";function bC({stage:e,option:t}){return e==="cover"?i(Vt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.name,title:t.name}):i("img",{alt:t.name,src:t.image})}o(bC,"Pictu\
re");function Vx({stage:e,options:t,pick:n,onPick:r}){let s=!!r;return m("div",{className:"cs-b-pm-card",children:[i("span",{className:"cs-b-pm-eyebrow",children:Ln[e]}),i("div",{className:`cs-b-pm-sh\
ots n${Math.min(t.length,3)}`,children:t.map((a,l)=>m(s?"button":"div",{"aria-pressed":s?n===l:void 0,className:`cs-b-pm-shot${s&&n===l?" pick":""}`,onClick:s?()=>r(l):void 0,type:s?"button":void 0,children:[
i(bC,{option:a,stage:e}),m("b",{children:[s?i("span",{className:"cs-b-pm-letter",children:gC[l]}):null,a.name]}),a.note?i("span",{children:a.note}):null]},l))})]})}o(Vx,"OptionsCard");function gp({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[i("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),i("dl",{className:"cs-b-pm-rows",children:e.flatMap((t,n)=>[i("dt",
{children:t.name},`n${n}`),i("dd",{children:t.value},`v${n}`)])})]})}o(gp,"LevelCard");function Jx({plan:e,game:t,pick:n,onPick:r,notes:s,since:a}){let l=e.shown,c=e.cards[l]??{};return l==="brief"?c.
title?i(Qx,{brief:c}):null:l==="art"?i(Gx,{game:t,notes:s,since:a}):l==="level"?c.tuning?.length?i(gp,{tuning:c.tuning}):null:c.options?.length?i(Vx,{onPick:Do.includes(l)?r:null,options:c.options,pick:n,
stage:l}):null}o(Jx,"StageCard");function Xx({children:e}){let t=L(null);return T(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),i("div",{className:"cs-b-pm-tail",ref:t,children:e})}o(Xx,"PlanTa\
il");function xC(e,t,n){let r=Do.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,s=`${Ln[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${$l}${s}. Skip the rest of the reviews and build the\
 game.`:`${$l}${s}.`}o(xC,"approvalMessage");var yC=150;function vC(e,t,n){let[r,s]=N(null),a=e?JSON.stringify(e):null,l=ue(()=>({key:a,seq:0}),[a]),c=L(null);pe(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=L(""),u=L({key:null,busy:!1}),p=o(()=>{if(c.current!==l)return Promise.resolve();let h=++l.seq;return a?Fn({action:"plan",...JSON.parse(a)}).then(f=>{if(c.current!==l||h!==l.seq)return;let g=f?.
ok?{key:a,...f.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,s(g))}).catch(()=>{}):(d.current="",s(null),Promise.resolve())},"load");return T(()=>{let h=u.current.key===a&&u.current.
busy&&t;if(u.current={key:a,busy:t},!h){p();return}let f=setTimeout(()=>{p()},yC);return()=>clearTimeout(f)},[a,t,n]),[r?.key===a&&r.all?r:null,p]}o(vC,"usePlan");function Zx({ctx:e,game:t,pending:n,chat:r,
send:s,onPlay:a,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[h,f]=vC(u,p,u&&p?r?.items?.length??0:0),[g,b]=N(!1),[x,y]=N(
null),[k,v]=N({}),S=h?.shown??null;T(()=>{y(null),v({})},[S]),T(()=>{u&&!p&&c()},[p]);let A=h,w=A&&Do.includes(S)?A.cards[S]?.options??[]:[],C=!!(A&&S)&&!p,M=Object.keys(k).length,E=C&&S==="art",B=C&&
S==="level"?A.cards.level?.tuning??[]:null,K=ue(()=>B?.length?i(gp,{tuning:B}):null,[B]),G=A&&C&&!A.building?Ox(r?.items):null,_=ue(()=>{if(!A)return null;let I=null;return A.building?I=i(jx,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:a,plan:A}):C&&!(l&&B?.length)&&(I=i(Jx,{game:t,notes:k,onPick:y,pick:x,plan:A,since:G})),I?i(Xx,{children:I},A.building?"build":S):null},[A,p,A?.building?r:null,e,t,d,
a,C,l,B,k,x,G,S]),P=ue(()=>({aside:K,tail:_}),[K,_]);if(!A)return null;let R=o(async I=>{let F=await Fn({action:"approve",...u,pick:x,rest:I,review:A.review,stage:S}).catch(()=>null);F?.ok?s(xC(A,x,I)):
O.notify({kind:"error",message:F?.error??"Could not approve it."}),f()},"approve");return{ask:A.questions.length&&!p?i(qx,{onSend:o(I=>{s(I)},"onSend"),questions:A.questions},A.questions.join(`
`)):null,notes:E?k:null,onNotes:E?v:null,placeholder:C?"Or say what to change…":null,review:C?i($x,{notes:M,onApprove:o(I=>{R(I)},"onApprove"),onNotes:o(()=>{s(Dx(k)),v({})},"onNotes"),plan:A,ready:!w.
length||x!=null}):null,sheet:i(Ux,{plan:A}),track:i(Wx,{onWork:o(()=>b(!g),"onWork"),plan:A,work:g}),quiet:!g,view:P}}o(Zx,"usePlanSession");var ey=0,Zi=Rt(!0),no=Rt({key:null,actionsReady:!0,canUseBackend:o(()=>!0,"canUseBackend")}),ty=ye(null),ry=ye(null),oy=o(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function wC(e,t,n,{
promise:r,expectedCount:s},{target:a,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||O.state.gateway.get()!=="open"||!t.isActive()||oy(t)!==s||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:o(()=>a.route?O.requestProfile(a.route,pn,c,d):O.request(pn,c,d),"queryFn")}).catch(
()=>{})}o(wC,"recoverOpen");function sy(e,t,n){let r=o(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),s=e.getQueryCache().findAll(
{queryKey:[Y,"player"],predicate:r});if(!s.length)return;let a=new WeakMap(s.map(l=>[l,{promise:l.promise,expectedCount:oy(l)+ +(l.state.fetchStatus!=="idle")}]));ry.set({target:t,isCurrent:n,attempts:a})}
o(sy,"recoverPlayerOpens");function ny(e,t){let n=t?.buildId&&e?.rom;return!!e&&!e.webExport&&!n}o(ny,"unavailable");function Gs({scope:e,id:t,reload:n,enabled:r,game:s,queryFn:a,followBuild:l=!1,target:c=null,
canRequest:d=!0}){let p=Ye(Zi)&&d,h=ze(),f=ce(ry);ce(O.state.connectionId??ty),ce(O.state.profile??ty);let g=Ie(),[b,x]=N(null),[y,k]=N(()=>({target:c,visit:g,id:t,reload:n,enabled:r,empty:ny(s,null),
key:++ey})),[v,S]=N(null),A=b?.key===y.key?b:null,w=ny(s,A),C=l&&p?Os(s,A):null,E=y.visit!==g&&(!A||c===null&&y.visit.connectionId!==g.connectionId)||y.target!==c||y.id!==t||y.reload!==n||y.enabled!==
r||y.empty!==w||C&&C!==y.build,B=E&&r&&!!A&&v!==y.key,K=E&&!B?{target:c,visit:g,id:t,reload:n,enabled:r,empty:w,build:C,key:++ey}:y;K!==y&&k(K),T(()=>{B&&Va(()=>S(y.key))},[B,y.key,c,t,n,C]);let G=ue(
()=>[Y,"player",...e?[e]:[],K.id,K.reload,K.key],[e,K]),_=Se({queryKey:G,queryFn:a,enabled:r&&p,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,retry:!1}),{url:P,buildId:R,romSha256:I,builtAt:F}=_.
data??{};return T(()=>{if(!r||!p||!f)return;let j=h.getQueryCache().find({queryKey:G,exact:!0}),H=f.attempts.get(j);H&&(f.attempts.delete(j),wC(h,j,K.id,H,f))},[r,p,f,h,G,K.id]),T(()=>{r&&P&&x({key:K.
key,url:P,buildId:R,romSha256:I,builtAt:F})},[K.key,r,P,R,I,F]),{player:_,opened:`${K.target}:${K.id}:${K.reload}`}}o(Gs,"usePlayerQuery");var kC={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function bp(e){return String(e??"").replace(/^game-/,"")||"frame"}o(bp,"targetKind");function sc(e,t){let n=bp(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":kC[n]??"Part of the screen"}o(sc,"targetLabel");function iy(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}o(iy,"targetRect");async function ro(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await xt(gf,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:Ve(n,"save screenshots")}}}o(ro,"saveCapture");function AC(e,t,n){let r=t.target??{},s=String(r.role??"").replace(/^game-/,""),a=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${s?` (${s})`:""}.`];return t.note&&a.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&a.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&a.push(`Screenshot: ${n}`),a.join(`
`)}o(AC,"annotationText");async function ic(e,t,n,r=()=>!0){if(!t||Pt(t)||!r())return;let{path:s,failure:a}=await ro(t,typeof n.image=="string"?n.image:"");r()&&(await $t(e,t,AC(t,n,s),r),a&&O.notify(
{kind:"warning",message:`The screenshot was not saved: ${a}`}))}o(ic,"annotateGame");async function ac(e,t,n,r=()=>!0){if(!t||Pt(t)||!r())return;let s=await n();if(!r())return;let{path:a,failure:l}=await ro(
t,s);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,a?`Screenshot: ${a}`:null].filter(Boolean).join(`
`)+`
`;await $t(e,t,c,r),l&&O.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}o(ac,"askAboutGame");function ay(e){let[t,n]=N({}),r=e.frame.annotating;return T(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Me((s,a)=>n(l=>({...l,[s]:a})),[]),start:o(()=>e.send(ut.ANNOTATE,{on:!0}),
"start"),cancel:o(()=>e.send(ut.ANNOTATE,{on:!1}),"cancel"),setColor:o((s,a,l)=>e.send(ut.MARK_COLOR,{id:s,index:a,value:l}),"setColor"),remove:o(s=>e.send(ut.MARK_REMOVE,{id:s}),"remove")}}o(ay,"useA\
nnotate");function ly(e){let t=iy(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}o(ly,"markPosition");function SC(e,t,n){let r=(e.colors??[]).some((a,l)=>a!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${bp(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}o(SC,"markDetail");async function cy({bridge:e,game:t,stored:n,build:r,notes:s,canUseBackend:a,
sameFrame:l,defer:c}){if(!a())return;let d=await e.takeMarks();if(!l())return;if(!d){O.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=o(async()=>{if(l()&&(a()&&(u??=await ro(t,d.image)),!!l())){if(!a()){c(p);return}EC({stored:n,build:r,notes:s,taken:d,capture:u})}},"submit");await p()}
o(cy,"sendMarks");function EC({stored:e,build:t,notes:n,taken:r,capture:s}){let{path:a,failure:l}=s,c=a||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:a??"",name:`${p.n} · ${sc(p.
name,p.role)}`,image:p.image,detail:SC(p,a,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Dl(e,d,u),l&&O.notify({kind:"warning",message:`The frame was not saved: ${l}`})}o(EC,"attachMarks");var dy="[role^=menuitem]";function xp({label:e,icon:t,text:n=null,items:r,onPick:s,disabled:a=!1}){let[l,c]=N(!1),d=L(null),u=L(null),p=o((h=!0)=>{c(!1),h&&u.current?.focus()},"close");return T(()=>{if(!l)
return;let h=o(g=>{d.current?.contains(g.target)||c(!1)},"away"),f=o(g=>{g.key==="Escape"&&(g.stopPropagation(),p())},"escape");return d.current?.querySelector(dy)?.focus(),window.addEventListener("po\
interdown",h,!0),window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("pointerdown",h,!0),window.removeEventListener("keydown",f,!0)}},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[
m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"cs-ip-btn",disabled:a,onClick:o(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[i(D,{name:t,size:14}),n?i("spa\
n",{className:"cs-ip-lbl",children:n}):null]}),l?i("div",{className:"cs-ip-pop",onKeyDown:o(h=>h.key==="Tab"?p(!1):Wl(h,h.currentTarget,dy),"onKeyDown"),role:"menu",children:r.map(h=>m("button",{"aria\
-checked":h.checked??void 0,className:"cs-ip-pop-row",disabled:h.disabled,onClick:o(()=>{p(),s(h.id)},"onClick"),role:h.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[h.swatch?i("\
i",{className:"cs-ip-swatch",style:{background:h.swatch}}):h.icon?i(D,{name:h.icon,size:13}):null,i("span",{children:h.label}),h.checked?i(D,{name:"check",size:12}):null]},h.id))}):null]})}o(xp,"BarMe\
nu");var oo=Object.freeze(["fit",2,3,4]),lc=o(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),CC=o(e=>({width:ko*e,height:mn*e}),"screenAt"),KC=o(e=>{let t=ko*e/Ph;return{width:t,height:t/Mh}},"deviceAt");function NC(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}o(NC,"largestStep");function uy(e,t,n){let r=e==="device"?KC:CC,s=NC(r,n),a=t==="fit"||e==="device"?s:Math.min(
Number(t)||s,s);return{...r(a),step:a,fits:oo.filter(l=>l==="fit"||l<=s)}}o(uy,"playerSize");function Wn({icon:e,label:t,text:n=null,onClick:r,pressed:s,disabled:a=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":s,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:a,onClick:r,title:t,type:"button",children:[i(D,{name:e,size:14}),n?i("span",{className:"cs-ip-lbl",children:n}):null]})}o(Wn,"BarButton");function py({title:e,build:t,prefs:n,
setPrefs:r,skins:s,finish:a,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:h,onMore:f,onFull:g,onClose:b}){let x=s.find(y=>y.id===a);return m("div",{className:"cs-ip-bar",children:[i("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),i("b",{className:"cs-ip-title",children:e}),t?i("span",{className:"cs-b-bn",children:`Build #${t}`}):null,i("span",{className:"cs-grow"}),n.view==="device"&&x?i(
xp,{icon:"symbol-color",items:s.map(y=>({id:y.id,label:y.name,swatch:y.swatch,checked:y.id===x.id})),label:"Chromatic finish",onPick:o(y=>r({finish:y}),"onPick"),text:x.name}):null,i(Wn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:o(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),i("span",{className:"cs-ip-sep"}),i(Wn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Ke}`,onClick:p}),i(Wn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:o(()=>c.press(
"sound"),"onClick")}),i(Wn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:o(()=>c.press("play"),"onClick")}),i(Wn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:h}),i(xp,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:oo.map(y=>({id:y,checked:n.scale===y,disabled:!l.includes(y),label:lc(y)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Ke}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:o(y=>{oo.includes(y)?r({scale:y}):y==="ask"?u():f(y)},"onPick")}),i(Wn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),i(Wn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}o(py,"ControlBar");function my({title:e,count:t,busy:n,onCancel:r,onDone:s}){return m("div",{className:"cs-ip-bar annotating",children:[i("span",{className:"cs-ip-ann-ic",children:i(D,{name:"inspect",size:14})}),i("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),i("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),i("span",{className:"\
cs-grow"}),i(Wn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),i(Wn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:s,primary:!0,
text:"Add to message"})]})}o(my,"AnnotateBar");function BC({mark:e,onColor:t}){let n=L(null),r=o((a,l)=>{let c=n.current===null;n.current={index:a,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),s=(e.colors??[]).some((a,l)=>a!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((a,l)=>m("label",{className:a!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${a}`,children:[i("i",{style:{background:a}}),i("input",{"aria-label":`Colour ${l+1}`,onChange:o(c=>r(l,c.target.value),
"onChange"),type:"color",value:a})]},l)),s?i("button",{className:"cs-b-link",onClick:o(()=>e.colors.forEach((a,l)=>a!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
o(BC,"Colors");function RC({mark:e,note:t,onNote:n,onColor:r,onRemove:s,onCancel:a}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[i("span",{className:"\
cs-ip-n",children:e.n}),e.image?i("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[i("b",{children:sc(e.name,e.role)}),i("span",{className:"cs-fai\
nt",children:ly(e.metadata)})]}),i("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:o(()=>s(e.id),"onClick"),type:"button",children:i(D,{name:"close",size:12})})]}),e.colors?.length?
i(BC,{mark:e,onColor:r}):null,i("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:o(l=>n(e.id,l.target.value),"onChange"),onKeyDown:o(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&a()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}o(RC,"MarkCard");function fy({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[i("div",{className:"cs-ip-sh",children:i("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?i("ol",{className:"cs-ip-marks",children:t.marks.map(n=>i(RC,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):i("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Ke}. Change its colours here to try them on the frozen frame.`})]})}o(
fy,"AnnotatePanel");var MC=12,hy=o(e=>String(e).trim().toLowerCase(),"keyOf"),PC={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},gy={failed:0,untested:1,review:1,todo:2};function _C(e){
let t=o((s,a)=>(s??[]).map(l=>({key:hy(l),text:l,state:a})),"lines"),n=(e?.checks??[]).map(s=>({key:`#${hy(s.id)}`,text:Bi(s),state:PC[s.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(s=>s.key&&!r.has(s.key)&&r.add(s.key)).sort((s,a)=>gy[s.state]-gy[a.state])}o(_C,"reportChecks");var yp=o(()=>({ticks:{},reported:{}}),"emptyBuild");function by(e,t,n={}){
let r=n[t]??yp(),s=[],a=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([h,f])=>Number(h)>=Number(l)&&Number(h)<t&&f.
ticks?.[d])&&!a.has(d)&&(a.add(d),s.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of _C(e)){if(a.has(l.key))continue;a.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;s.push({key:l.key,text:l.text,state:c})}return s}o(by,"checklist");function xy(e,t,n,r){let s=e[t]??yp(),a={...s.ticks};return r?a[n]=!0:delete a[n],vy(
{...e,[t]:{...s,ticks:a}})}o(xy,"withTick");function yy(e,t,n,r){let s=e[t]??yp(),a={...s.ticks};return delete a[n],vy({...e,[t]:{ticks:a,reported:{...s.reported,[n]:r}}})}o(yy,"withReport");function vy(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,MC).map(n=>[n,e[n]]))}o(vy,"trim");function wy(e,t){let n=t?.questions?.find(r=>{let s=r.check.toLowerCase();return e.key===s||e.key==="#"+s});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
o(wy,"promptFor");function ky(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),s=n.map(({question:a,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+a+u+`
`+l.trim()});return["Playtest feedback · "+r,...s].join(`

`)}o(ky,"messageFor");var Ay="playtest",TC=40,Sy=o(e=>{let t=e.storage.get(Ay,null);return t&&typeof t=="object"?t:{}},"readAll"),br=new Map,vp=o((e,t,n,r,s)=>JSON.stringify([e,t,n,r,s]),"playtestKey");function Ey(e,t,n){for(let[
r,s]of[...br]){let[a,l,c,d,u]=JSON.parse(r);a!==e||l!==t||c!==null||(br.delete(r),br.set(vp(e,t,n,d,u),s))}}o(Ey,"bindPlaytest");function IC(e){let t=br.get(e)??ye({entries:[],sending:!1});return br.delete(
e),br.set(e,t),br.size>6&&br.delete(br.keys().next().value),t}o(IC,"sessionFor");function DC(e,t,n,r){let s=Sy(e),a=s[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(a=d==="works"?xy(a,n,c.key,!0):yy(a,
n,c.key,c.text));let l=Object.entries(s).filter(([c])=>c!==t);e.storage.set(Ay,Object.fromEntries([...l.slice(-(TC-1)),[t,a]]))}o(DC,"remember");function Cy({ctx:e,game:t,build:n,report:r,sessionKey:s,
onSend:a,canUseBackend:l,frameRef:c}){let[d]=N(()=>IC(s)),{entries:u,sending:p}=ce(d),h=L(!1);T(()=>(h.current=!0,()=>{h.current=!1}),[]);let f=u.map(([,v])=>v).filter(v=>v.text.trim()),g=Sy(e)[t.id],
b=ue(()=>by(r,n,n?g:{}),[r,n,g]),x=b.filter(v=>["fixed","failed","untested","review"].includes(v.state)),y=o((v,S)=>{let A=d.get();if(A.sending)return;let w=new Map(A.entries);S?w.set(v,S):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),k=o(async()=>{if(!l()||d.get().sending||!f.length)return!1;let v=c.current,S=o(()=>h.current&&v&&c.current===v&&l(),"current"),A=[];d.set({entries:u,sending:!0});
try{for(let[M,E]of f.entries()){if(!E.image)continue;if(!S())return!1;let{path:B,failure:K}=await ro(t,E.image);if(!B)return O.notify({kind:"warning",message:"Could not attach frame: "+K}),!1;let G="F\
rame "+(M+1);A.push({path:B,name:G,image:E.image,detail:G+" for item "+(M+1)+": "+B})}if(!S())return!1;let w=ky(t,n,f);return await a(w,w,A,{mustLand:!0,retryInPlayer:!0,onBound:Lb})?(d.set({entries:[],
sending:!1}),n&&DC(e,t.id,n,f),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:f,items:b,pending:x,update:y,drafts:new Map(u),sending:p,send:k}}o(Cy,"usePlaytest");var ea=o((e,t)=>({x:Math.max(0,Math.min(ko-1,Math.floor(e))),y:Math.max(0,Math.min(mn-1,Math.floor(t)))}),"position");function wp({point:e}){return e?i("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
ko*100+"%",top:(e.y+.5)/mn*100+"%"},children:i("span",{className:"cs-ip-n",children:"1"})}):null}o(wp,"Pin");function Ky({capture:e,cancel:t}){let[n,r]=N(e.pin),s=L(null);return T(()=>{s.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:o(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??ea(80,72);r(ea(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:s,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:o(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??ea(80,72):ea(ko*(c.clientX-d.left)/d.width,mn*(c.clientY-d.top)/d.height))},"place"),children:[i("img",{alt:"",src:e.image}),i(wp,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:ea(80,72)),children:[i(D,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),i("span",{className:"cs-grow"}),i("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),i("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}o(Ky,"PinEditor");var qn={key:null,text:"Report issue"},Ny={text:"",image:"",pin:null},OC=o(e=>e.state!=="done"&&e.state!=="reported","available");function By({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[i("img",{alt:"Game frame",src:e.image}),i(wp,{point:e.pin})]}):null}o(By,"Thumbnail");function GC({answers:e,edit:t,remove:n,send:r,back:s,enabled:a}){return m(We,{children:[i("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[i(By,{answer:l}),m("div",{className:"cs-grow",children:[i("b",{children:l.question}),i("div",{children:l.text})]}),i(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??qn),children:i(D,{name:"edit",size:14})}),i("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:i(D,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:s,
children:[i(D,{name:"arrow-left",size:14}),"Keep testing"]}),i("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!a,onClick:r,children:[i(D,{name:"send",size:14}),
"Send feedback"]})]})]})}o(GC,"Review");function LC({items:e,choose:t}){return i("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let s=e.filter(a=>(OC(a)?a.
state==="todo"?1:0:2)===r);return s.length?m("div",{children:[i("span",{className:"cs-b-pm-eyebrow",children:n}),s.map(a=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(a),children:[a.
text,i(D,{name:"chevron-right",size:14})]},a.key))]},n):null})})}o(LC,"CheckList");function Ry(e){let{bridge:t,ready:n,build:r,report:s,note:a,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:h,
drafts:f,items:g,pending:b,update:x,send:y,sending:k}=Cy(e),[v,S]=N("question"),[A,w]=N(null),[C,M]=N(!1),E=L(null),[B,K]=N(!1),G=L(null),_=L(null),P=b.filter(re=>!f.get(re.key)?.text.trim()),R=A??P[0]??
b[0]??qn,I=R===qn,F=f.get(R.key)??Ny,j=I?{text:qn.text,replies:[]}:wy(R,s),H=v==="review"&&h.length>0,J=v==="list"||!H&&!A&&!b.length&&g.length>0,Q=b.findIndex(re=>re.key===R.key),z=!C&&!I&&b.slice(Q+
1).find(re=>!f.get(re.key)?.text.trim()),$=h.length,q=k||B,se=c&&I&&!J&&!H;pe(()=>{se&&(E.current=f.get(null))},[se]);let le=o((re,ae=!1)=>{w(re),M(ae),S("question"),d(!0)},"select"),oe=o(()=>{S("revi\
ew"),d(!0)},"showReview"),xe=o(re=>{w(R);let ae={item:I?null:R,question:j.text,...F,...re},fe=ae.choice==="Other"?"":ae.choice;ae.text=[fe,ae.note?.trim()].filter(Boolean).join(" · "),x(R.key,ae)},"c\
hange"),ge=o(()=>{z?le(z):$?oe():(w(null),d(!1))},"next"),W=o(async(re,ae=R)=>{let fe=u.current,He=f.get(ae.key);K(!0);try{let Pe=re&&He?.image||await t.snap();if(!fe||u.current!==fe)return;if(!Pe){O.
notify({kind:"warning",message:"The game frame could not be captured."});return}let je=o(ie=>x(ae.key,{...Ny,item:ae===qn?null:ae,question:ae===qn?qn.text:j.text,...He,image:Pe,pin:ie}),"apply");w(ae),
re?l({image:Pe,pin:He?.pin,apply:je}):je(null)}finally{K(!1)}},"capture"),Z=o(()=>{le(qn),n&&!f.get(null)?.image&&W(!1,qn)},"reportIssue"),de=o(()=>{x(null,E.current),w(null),C?oe():d(!1)},"cancelIssu\
e"),Ee=o(async()=>{await y()&&(w(null),S("question"),d(!1))},"submit");T(()=>{if(!c||!_.current)return;let re=_.current,ae=re.closest(".cs-ip"),fe=re.closest(".cs-b-tx"),He=ae.offsetHeight;return Nt(Pe=>{
let je=ae.offsetHeight-He;if(He=ae.offsetHeight,!Pe.some(ie=>ie.target===re)){if(je<=0)return;let ie=re.getBoundingClientRect(),he=fe.getBoundingClientRect();if(ie.top-je>=he.bottom||ie.bottom-je<=he.
top)return}re.scrollIntoView?.({block:"nearest"})},re,ae)},[c]);let we=I||F.choice==="Other"||F.addNote||F.image||C;T(()=>{c&&we&&!q&&!H&&!J&&G.current?.focus()},[c,we,q,H,J,R.key]);let V=$?m("button",
{type:"button",className:"cs-b-link",onClick:oe,children:[i(D,{name:"note",size:14})," Review (",$,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>le(null),children:[i(D,{name:"checklist",size:14}),"Playtest",P.length?i("span",{className:"cs-pt-badge",children:P.length}):null]}),a?i("span",{className:"\
cs-pt-note",title:a,children:a}):null,i("span",{className:"cs-grow"}),V,m("button",{type:"button",className:"cs-ip-btn",disabled:q,onClick:Z,children:[i(D,{name:"flag",size:14}),"Report issue"]})]});let ne=o(
()=>{P.length?le(P[0]):g.length?S("list"):d(!1)},"back"),X=o(re=>{x(re.item?.key??null,null),$===1&&le(re.item??qn)},"remove");return m("fieldset",{ref:_,className:"cs-pt-panel",disabled:q,"aria-label":"\
Playtest",children:[m("div",{className:"cs-b-pm-review",children:[i("b",{children:H?"Review feedback":J?"All checks":I?"Report issue":"Playtest"}),H&&r?m("span",{className:"cs-b-bn",children:["Build #",
r]}):null,!J&&!H&&Q>=0?m("span",{className:"cs-pt-progress",children:[Q+1," of ",b.length]}):null,i("span",{className:"cs-grow"}),!H&&!J&&g.length?m("button",{type:"button",className:"cs-b-link",onClick:()=>S(
"list"),children:["All checks (",g.length,")"]}):null,H?null:V,i("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:i(D,{name:"chevron-down",size:14})})]}),
H?i(GC,{answers:h,edit:re=>le(re,!0),remove:X,send:Ee,enabled:p,back:ne}):J?i(LC,{items:g,choose:re=>le(re)}):m(We,{children:[I?null:m(We,{children:[i("div",{className:"cs-pt-question",children:j.text}),
i("div",{className:"cs-pt-row",children:[...j.replies,"Other"].map((re,ae)=>i("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":F.choice===re,onClick:()=>xe({choice:re,outcome:re==="Ot\
her"?null:ae===0?"works":"issue"}),children:re},re))})]}),we?m("div",{className:"cs-pt-entry",children:[i(By,{answer:F}),i("textarea",{ref:G,"aria-label":"Playtest feedback",maxLength:1e3,placeholder:"\
What happened?",rows:2,value:F.note??"",onChange:re=>xe({note:re.target.value,addNote:!0})}),F.image?i("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove frame",onClick:()=>xe({image:"",
pin:null}),children:i(D,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{W(!0)},children:[i(D,{name:"\
location",size:14}),F.pin?"Edit pin":"Pinpoint"]}),F.image?null:i("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{W(!1)},children:i(D,{name:"device-c\
amera",size:14})}),!we&&F.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>xe({addNote:!0}),children:[i(D,{name:"note",size:14}),"Add note"]}):null,i("span",{className:"cs-grow"}),I?
i("button",{type:"button",className:"cs-ip-btn",onClick:de,children:"Cancel"}):F.text?i("button",{type:"button",className:"cs-ip-btn",onClick:()=>x(R.key,null),children:"Clear"}):i("button",{type:"but\
ton",className:"cs-ip-btn",onClick:ge,children:"Skip"}),F.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:ge,children:[z?"Save & next":"Review",i(D,{name:"arrow-right",size:14})]}):
null]})]})]})}o(Ry,"PlaytestPanel");var FC=["Left","Up","Down","Right"],zC=["A","B","Start","Select"];function jC(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=o(l=>n.get(l.toLowerCase()),"action"),s=new Map;for(let l of FC){if(!t[l].length)continue;let c=r(l)||r("D-pad");s.has(c)||s.set(c,[]),s.get(c).
push(l)}return[...[...s].flatMap(([l,c])=>c.every(u=>t[u].join()===Si[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...zC.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}o(jC,"rows");function My({controls:e,bindings:t=Si,frameRef:n,active:r,stacked:s}){
let[a,l]=N([]);return T(()=>{if(!r){l([]);return}let c=o(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Tt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Tt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),i("aside",{className:s?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[i(D,{name:"record-keys",size:16}),"PC controls"]}),jC(e,t).map(({label:c,button:d,keys:u,pad:p})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[s?d:c||d,!s&&c&&c!==d?i("span",{children:d}):null]}),i("div",{className:"cs-pc-caps",children:u.map(h=>i("div",{className:p?
"cs-pc-pad":"",children:h.map(f=>i("kbd",{className:r&&a.includes(f)?"held":"",children:f},f))},h[0]))}),s&&c&&c!==d?i("div",{className:"cs-pc-action",children:c}):null]},d))]})})}o(My,"PcControls");var Ty="inlinePlayer",Py={view:"screen",scale:"fit",finish:"",panel:!1},kp=ye(null);function Iy(e){let t={...Py,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:oo.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:Py.finish,panel:t.panel===!0}}o(Iy,"clean");var _y=o(e=>kp.get()??Iy(e.storage.get(Ty,null)),"current");function cc(e){
let t=ce(kp)??_y(e),n=Me(r=>{let s=Iy({..._y(e),...r});e.storage.set(Ty,s),kp.set(s)},[]);return[t,n]}o(cc,"usePlayerPrefs");async function UC({game:e,stored:t,image:n,text:r,canUseBackend:s}){if(!t||!s())return;let{path:a,failure:l}=await ro(e,n);s()&&(a?Dl(t,[{key:a,path:a,name:"this frame"}],r):(ms(t,r),O.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}o(UC,"attachFrame");async function Dy({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await UC({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}o(Dy,"askAboutMoment");var WC=300,qC=220,Oy=176,Ap=16,$C=40,HC=760,YC=.74;function QC(e,t,n){let[r,s]=N({width:0,height:mn});return pe(()=>{let a=e.current,l=a?.parentElement,c=a?.closest(".cs-b-tx"),d=a?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=o(()=>{let h=Math.round(window.innerHeight*(t?.38:YC));if(t&&n==="screen"){let f=a.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-a.getBoundingClientRect().
bottom),b=c.clientHeight-g-f-2*Ap-$C,x=Math.min(h,3*mn);h=Math.max(x,Math.min(b,4*mn))}s({width:a.clientWidth,height:h})},"measure"),p=Nt(u,a,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}o(QC,"useRoom");function VC(e){let[t,n]=N(!1);return T(()=>{let r=o(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}o(VC,"useFullScreen");function Ls({ctx:e,game:t,stored:n,note:r,report:s,build:a,onSend:l,onClose:c,
onFrame:d}){let u=`build:${t.id}`,p=ce(_t),h=p===u,f=Ye(Wa);T(()=>{(p===null||p==="page")&&Kt(u)},[p,u]),T(()=>()=>nn(u),[u]);let[g,b]=N(0),[x,y]=cc(e),k=f(),v=Ye(Zi)&&k,{key:S,canUseBackend:A}=Ye(no),
{player:w,opened:C}=Gs({scope:"build",id:t.id,reload:g,game:t,queryFn:qa(t.id,f),enabled:h,canRequest:k,followBuild:!0,target:S}),M=L(null),E=L(null),B=Me(Fe=>{E.current=Fe,d(Fe)},[d]),K=L(null),G=`${C}\
:${w.data?.buildId??w.data?.romSha256}`,_=h&&w.data?.url?`${G}:${w.data.url}`:null,P=L([]);T(()=>{let Fe=P.current.filter(_e=>_e.frame===E.current);if(P.current=v?[]:Fe,v)for(let _e of Fe)_e.submit()},
[_,v]);let[R,I]=N(null),F=R&&R.frame===_&&h?R:null,j=_n({ctx:e,frameKey:_,frameRef:E,scopeRef:M,visible:h&&!F}),H=ay(j),{aside:J}=Ye(Ts),[Q,z]=N(()=>!J&&x.panel),[$,q]=N(!1),se=Q&&!F&&!H.active,le=QC(
M,se,x.view),oe=VC(K),xe=!!J&&!H.active&&!Q,ge=le.width<(H.active?HC:Oy+320+2*Ap),W=vp(S,t.id,n,a?.n,w.data?.buildId??w.data?.romSha256),Z=L(x.panel);T(()=>{Z.current!==x.panel&&(Z.current=x.panel,z(x.
panel))},[x.panel]),T(()=>I(null),[_,W]),T(()=>{if(!H.active)return;let Fe=o(_e=>{_e.key==="Escape"&&!_e.target?.closest?.("textarea, input")&&H.cancel()},"escape");return window.addEventListener("key\
down",Fe),()=>window.removeEventListener("keydown",Fe)},[H.active]);let de=w.data?.skins??[],Ee=L(null),we=o(Fe=>de.some(_e=>_e.id===Fe),"has"),V=Ee.current?.frame===_?Ee.current.id:null,ne=we(x.finish)?
x.finish:V??w.data?.skin??"";we(ne)&&(Ee.current={frame:_,id:ne});let X=ue(()=>`view=${x.view}&color=${ne}`,[_]),re=!!w.data?.url&&j.frame.ready,ae=o(()=>{j.send(ut.VIEW,{view:x.view}),j.send(ut.FINISH,
{id:ne})},"sync");T(()=>{re&&ae()},[re,x.view,ne]);let fe=ge?0:xe?qC:H.active?WC:Oy,He=oe?{width:screen.width,height:screen.height}:{width:Math.max(160,le.width-fe-2*Ap),height:Math.max(mn,le.height)},
Pe=uy(x.view,x.scale,He);T(()=>{xe&&M.current?.scrollIntoView?.({block:"end"})},[xe,Pe.height]);let je={onAsk:o(()=>{Dy({bridge:j,game:t,stored:n,canUseBackend:A})},"onAsk"),onAnnotate:H.start,onShot:o(
()=>j.press("screenshot"),"onShot")},ie=o(async()=>{let Fe=E.current;if(Fe){q(!0);try{await cy({bridge:j,build:a?.n??null,game:t,notes:H.notes,stored:n,canUseBackend:A,sameFrame:o(()=>E.current===Fe,"\
sameFrame"),defer:o(_e=>P.current.push({frame:Fe,submit:_e}),"defer")})}finally{q(!1)}}},"done"),he=i(My,{controls:t.card?.controls,bindings:j.frame.buttons,frameRef:E,active:re&&!F&&!j.frame.paused,stacked:se&&
!ge},G),Oe=H.active?i(fy,{annotate:H,layout:ge?"tabs":"side"}):xe?m("div",{className:"cs-ip-aside",children:[he,J]}):he,Ne=w.data?.url&&i(Ry,{bridge:j,build:a?.n,canUseBackend:A,ctx:e,enabled:v&&re,frameRef:E,
game:t,note:r,onSend:l,open:Q,ready:re,report:s,sessionKey:W,setOpen:z,onPin:o(Fe=>I({...Fe,frame:_}),"onPin")},W),Qe=H.active?i(my,{busy:$,count:H.marks.length,onCancel:H.cancel,onDone:o(()=>{ie()},"\
onDone"),title:t.title}):i(py,{...je,fits:Pe.fits,finish:ne,frame:j.frame,build:a?.n,onClose:c,onFull:o(()=>{K.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:o(Fe=>Fe==="restart"?j.
press("restart"):j.press("record-video"),"onMore"),prefs:x,ready:re,setPrefs:y,skins:de,title:t.title}),me=h?m("div",{className:F?"cs-ip-stage marking":"cs-ip-stage",children:[i(zn,{game:t,onRefresh:o(
()=>b(Fe=>Fe+1),"onRefresh"),player:w,refreshing:w.isFetching}),i("div",{className:"cs-ip-screen","data-view":x.view,inert:F?!0:void 0,ref:K,children:i("div",{className:"cs-ip-fit",style:{width:`${Pe.
width}px`,height:`${Pe.height}px`},children:i(jn,{ctx:e,frameKey:G,frameRef:B,game:t,player:w,query:X,ready:re,visible:!0})})}),F?i(Ky,{capture:F,cancel:o(()=>I(null),"cancel")}):null]}):i(to,{onBring:o(
()=>Kt(u),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${ge?" narrow":""}${se?" testing":""}`,ref:M,children:[F?null:Qe,m("div",{className:"\
cs-ip-body",children:[me,ge?null:Oe]}),ge?Oe:null,i("div",{hidden:!!(F||H.active||!h),children:Ne})]})}o(Ls,"InlinePlayer");var JC=new Set(["project_create","project_create_blank","project_select"]);function Gy(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(JC.has(ht(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}o(Gy,"rootOf");var dc=/\s*\((recommended|suggested)\)\s*$/i;function XC({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[s,a]=N({}),[l,c]=N({}),[d,u]=N(!1),p=r.every(b=>s[b.qid]),h=o((b,x)=>a(y=>({...y,[b]:x})),"pick"),f=L(null);T(()=>{let b=o(x=>{let y=x.target;if(x.metaKey||x.ctrlKey||x.altKey||y&&/^(INPUT|TEXTAREA|SELECT)$/.
test(y.tagName??"")||y?.isContentEditable)return;let k=Number(x.key),v=r.find(A=>!s[A.qid])??r[r.length-1],S=Array.isArray(v?.choices)?v.choices:[];k>=1&&k<=S.length&&(x.preventDefault(),h(v.qid,S[k-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[s]);let g=o(async()=>{u(!0);try{await Ku(e,t,s)}finally{u(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:f,children:[...r.map((b,x)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?i("span",{className:"cs-faint",children:`${x+1} of ${r.length} · `}):null,
b.question]}),i("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((y,k)=>{let v=dc.test(y),S=y.replace(dc,"");return m("button",{"aria-pressed":s[b.qid]===y,className:"\
cs-b-choice",onClick:o(()=>h(b.qid,y),"onClick"),type:"button",children:[i("kbd",{children:k+1}),i("span",{className:"cs-grow",children:S}),v?i("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
y)})}),i("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:o(y=>{let k=y.target.value;c(v=>({...v,[b.qid]:k})),h(b.qid,k.trim()?k:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),m("div",{className:"cs-row",children:[i(U,{disabled:!p||d,onClick:o(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),i("\
span",{className:"cs-faint cs-grow",children:`${Ke} is waiting for you`}),i(U,{onClick:o(()=>Dn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}o(XC,"BuildQuestions");function Ly({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",s=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(a=>Pi[a]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[i(D,{name:r?"shield":"comment-discussion",size:14}),i("b",{children:r?`${Ke} needs your OK`:`${Ke} is asking`})]}),r?i("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?i("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...s.map(a=>i(U,
{onClick:o(()=>{Ku(e,t,a)},"onClick"),size:"sm",variant:a==="deny"?"ghost":"outline",children:Pi[a]},a)),i("span",{className:"cs-grow"}),i(U,{onClick:o(()=>Dn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):i(XC,{item:t,stored:e})]})}o(Ly,"BuildPromptCard");function Fy({chat:e,onStop:t}){let n=xn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),s=[...e.items].reverse().find(h=>h.kind==="tools"&&h.tools.some(f=>f.state==="running")),a=s?[...s.
tools].reverse().find(h=>h.state==="running"):null,l=e.waiting||e.items.some(h=>(h.kind==="clarify"||h.kind==="approval")&&!h.answered),c=a&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(a.name),d="",u,p=null;return l?(d="wait",u=`${Ke} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=a?`${Ke} is ${Ot(a)[0].replace(/^./,h=>h.toLowerCase())}`:e.activity==="writing"?`${Ke} is writing`:e.activity==="compacting"?`${Ke} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Ke} is getting the next step ready`:`${Ke} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Ke} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[i("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),i("b",{children:u}),p?i("span",{className:"cs-faint",children:p}):null,i("span",{className:"cs-grow"}),e.turnStartedAt?i("span",{className:"cs-b-dur",children:Ti(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?i(U,{onClick:o(()=>Dn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?i(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}o(Fy,"BuildStatus");var ZC=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function zy(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}o(zy,"firstVisibleTurn");function jy(e,t,n,r){if(!t)return null;
let s=null,a=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(ZC)){let p=u.getBoundingClientRect();!s&&p.top>=n&&p.top<r&&(s=u,a=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return s?{node:s,offset:a-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}o(jy,"placeFromTurns");function Uy(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return jy(r,zy(r,t),t,n)}o(Uy,"readingPlace");var ta=new Map;function Wy(e,t,n){if(n)return ta.delete(e),null;let{top:r,bottom:s}=t.getBoundingClientRect(),a=t.querySelectorAll("[data-t\
urn]"),l=zy(a,r);return e&&l?ta.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):ta.delete(e),jy(a,l,r,s)}o(Wy,"trackScrollPlace");function Sp(e,t,n){let r=t.findIndex(s=>s.key===ta.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}o(Sp,"placeLimit");function qy(e,t){let n=ta.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(s=>s.dataset.turn===n.turn);if(r){let s=r.getBoundingClientRect();t.
scrollTop+=s.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,s.bottom-s.top-64))}}o(qy,"returnToPlace");function $y(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
o($y,"firstSend");function Hy(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}o(Hy,"settleEntries");var eK={added:"+",changed:"~",removed:"−"};function Yy(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),s=r&&(Cs(r)?r:Ks(t,r));return s?{path:s,version:n,kind:mr(s),step:e.text}:null}o(Yy,"changeImage");
function Qy(e,t){let n=Yl(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),s=(e.report?.changes??[]).map(p=>({...p,image:Yy(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),a=s.find(p=>p.kind!==
"removed"&&lp.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...s.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([a,...n.map(p=>p.path)])].filter(p=>p&&!s.some(h=>h.image?.path===p)).slice(0,6);return{changes:[...s,...d.map(
p=>({kind:"changed",text:yt(p),unlisted:!0,image:Yy({asset:p,text:yt(p)},t,c)}))],edited:l,primary:a}}o(Qy,"buildCardArt");function tK({path:e,from:t,to:n,actions:r,alone:s=!1,onOpen:a,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Tr(t?e:null,c),p=Tr(e,d),h=Ye(Ht),[f,g]=N(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!s)return null;let x=p.asset.sprite?.name||p.asset.name,
y=o(async()=>{g("busy");try{let S=await Be(Hm,{path:e,root:h,version:u.asset.versionId},2e4);if(!S?.ok)throw new Error(S?.error??"It could not be put back.");tl(e,S.path),g("undone")}catch(S){g(null),
O.notify({kind:"error",message:`Could not undo ${x}: ${ve(S).message}`})}},"undo"),k=o((S,A,w)=>i("button",{"aria-label":b?`Look closer at ${A.toLowerCase()} version of ${x}`:`Look closer at ${x}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:o(C=>a?.({path:e,version:w?d:c,kind:mr(e),step:A},C.currentTarget),"onClick"),type:"button",children:i(Hr,{loaded:S})}),"side"),v=b&&r&&f!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[b?k(u.asset,"Before",!1):null,b?i("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,k(p.asset,b?"A\
fter":x,!0),b?null:i("span",{className:"cs-b-ba-cap",children:x}),v&&f!=="undone"?i(U,{disabled:f==="busy",onClick:o(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&f!==
"undone"?i(U,{disabled:f==="busy",onClick:o(()=>{y()},"onClick"),size:"sm",variant:"outline",children:f==="busy"?"Undoing…":"Undo"}):null]}),v&&f==="undone"?m("div",{className:"cs-row",children:[i("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${x}. Rebuild to see it in the game.`}),i(U,{onClick:o(()=>l?.(`I put back the earlier version of ${yt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}o(tK,"BeforeAfter");function Vy({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[i("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:eK[e.kind]??"~"}),e.image?i(Wi,{asset:e.image,onOpen:t,size:"xs"}):null,i("span",{children:e.text})]})}o(Vy,"ChangeRow");function nK({change:e,onOpen:t}){let{state:n}=Tr(e.image.path,
e.image.version);return n==="none"?null:i(Vy,{change:e,onOpen:t})}o(nK,"UnlistedRow");function rK({changes:e,onOpen:t}){return i("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>i(n.unlisted?nK:
Vy,{change:n,onOpen:t},r))})}o(rK,"ChangeList");function Jy({icon:e,tone:t}){return i("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:i(D,{name:e,size:13})})}o(Jy,"Mark");function Ep({icon:e,
tone:t,lines:n,one:r=!1}){return i("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((s,a)=>m("li",{children:[i(Jy,{icon:e,tone:t}),i("span",{children:s})]},a))})}o(Ep,"Lines");function Fs({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[i("span",{className:"cs-eyebrow",children:e}),n]})}o(Fs,"Section");function Xy({art:e,primary:t,replay:n,play:r,
build:s,parts:a,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:h,onSend:f,playLabel:g}){let[b,x]=N(!1),y=s?.state==="failed",{changes:k,edited:v}=e,{tested:S,failed:A,untested:w}=Hh(l),C=l?.notes??
[],M=l?.difficulty,E=a.unfinished,B=y?`Build #${s.n} didn’t finish`:l?.title??s?.title??(t?yt(t):"Done"),K=l?.summary,G=[...new Set([t,...v])].filter(Boolean),_=[[S.length,"check","ok","play-tested"],
[A.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[C.length,"warning","warn",C.length===1?"note":"notes"]].filter(([F])=>F),P=K||k.length||_.length||M||E||n,R=G.map(F=>i(tK,
{actions:d&&!p,alone:!s&&F===t,from:a.startedAt,onOpen:h,onSend:f,path:F,to:a.endedAt},F)),I=u&&!y;return m("div",{className:y?"cs-b-bc bad":I?"cs-b-bc line":"cs-b-bc","data-build":s?.n??void 0,children:[
y?null:r,...I?R:[],m("div",{className:"cs-b-bc-info",children:[i("b",{className:"cs-b-bc-title",title:I?B:void 0,children:B}),y?null:m("div",{className:"cs-b-bc-meta",children:[i("span",{children:[s?`\
Build #${s.n}`:null,c?ys(c):null].filter(Boolean).join(" · ")}),s?.state==="unknown"?i("span",{children:"Outcome unknown"}):null,E?i("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),y&&a.buildFailed?i("pre",{className:"cs-b-cmd",children:a.buildFailed}):null,r&&a.note?i("p",{className:"cs-b-bc-note",children:a.note}):null,...I?[]:R,_.length?i("ul",{className:"cs-b-bc-counts",
children:_.map(([F,j,H,J])=>m("li",{children:[i(Jy,{icon:j,tone:H}),i("b",{children:F}),i("span",{children:J})]},J))}):null,y&&d&&!p?i("div",{className:"cs-row",children:i(U,{onClick:o(()=>f?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ke} to fix it`})}):null,P?m("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:o(
()=>x(!b),"onClick"),type:"button",children:["Details",i(D,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?m("div",{className:"cs-b-bc-details",children:[K?i("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:K}):null,E?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[i("span",{className:"cs-eyebrow",children:"Unfinished"}),...[E.reason,E.notCurrent,...E.notVerified].
filter(Boolean).map((F,j)=>i("p",{children:F},j))]}):null,k.length?i(Fs,{heading:k.every(F=>F.kind==="added")?"Made":"Changed",wide:!0,children:i(rK,{changes:k,onOpen:h})}):null,n?i("div",{className:"\
cs-b-bc-wide",children:n}):null,S.length?i(Fs,{heading:"Play-tested",wide:!0,children:i(Ep,{icon:"check",lines:S,tone:"ok"})}):null,A.length?i(Fs,{heading:"Failed",wide:!0,children:i(Ep,{icon:"close",
lines:A,tone:"bad"})}):null,w.length?i(Fs,{heading:"Not tested",children:i(Ep,{icon:"circle-large",lines:w,one:!0})}):null,C.length?i(Fs,{heading:"You might notice",children:C.map((F,j)=>i("p",{children:F},
j))}):null,M?i(Fs,{heading:"Difficulty",children:i("p",{children:M})}):null]}):null]})}o(Xy,"BuildCard");function Zy({stored:e,suggestions:t}){return!e||!t?.length?null:i("div",{className:"cs-b-next-s\
teps",children:t.map(n=>i("button",{className:"cs-b-sugg-chip",onClick:o(()=>ms(e,n),"onClick"),type:"button",children:n},n))})}o(Zy,"NextSteps");function e0({frames:e,onOpen:t}){let[n,r]=N(0),[s,a]=N(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=It(c.path,c.version),u=l===e.length-1;return T(()=>{if(!s||d==="loading")return;if(d==="none"){a(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):a(!1)},350);return()=>clearTimeout(p)},[s,l,e.length,d]),m("div",{className:"cs-b-replay",children:[i(Wi,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[i("b",{children:"Playtest"}),d==="none"?i("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[i("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),i("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:o(p=>{a(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:o(()=>{!s&&u&&r(0),a(!s)},"onClick"),type:"button",children:[i(D,{name:s?"debug-pause":"play",size:12}),s?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
o(e0,"FrameReplay");function t0({helper:e,now:t}){let n=hr(e,t),r=Sx(e),s=[e.model?["Model",pt(e.model).name]:null,n!=null?[e.status==="working"?"Running":"Took",Zr(n)]:null].filter(Boolean);return m("div",{className:"cs\
-b-hp-card",role:"tooltip",children:[i("span",{className:"cs-b-hp-title",children:e.title}),s.length?i("dl",{children:s.flatMap(([a,l])=>[i("dt",{children:a},`t${a}`),i("dd",{children:l},`d${a}`)])}):
null,r.length?i("pre",{children:r.join(`
`)}):null]})}o(t0,"HelperCard");function uc({helper:e,now:t,selected:n=!1,onOpen:r=null,card:s=!0,title:a=e.title,line:l=Ax(e),time:c=null}){let[d,u]=N(!1),p=ec[e.status];return m("div",{className:"cs-b-hp-item",onMouseEnter:o(()=>u(
!0),"onMouseEnter"),onMouseLeave:o(()=>u(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:o(()=>u(!1),"onBlur"),disabled:!r,onClick:r??void 0,onFocus:o(()=>u(!0),
"onFocus"),type:"button",children:[i(Go,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[i("span",{className:"cs-b-hp-title",children:a}),l?i("span",{className:"cs-b-hp-li\
ne",children:l}):null]}),p?i("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,i("span",{className:"cs-b-hp-time",children:c??Zr(hr(e,t))}),i("span",{className:"cs-b-hp-chev",children:i(
D,{name:"chevron-right",size:12})})]}),d&&s?i(t0,{helper:e,now:t}):null]})}o(uc,"HelperRow");function oK({helpers:e}){let t=o(s=>e.filter(a=>a.status===s).length,"count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([s])=>s).map(([s,a])=>`${s}\
 ${a}`).join(" · ");return i("span",{className:"cs-b-hp-sum",children:n?m("span",{children:[i("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}o(oK,"Summary");function n0({helpers:e,stored:t,picked:n=null}){
let[r,s]=N(!1),a=e.some(d=>d.status==="working"),l=xn(a),c=e.map(d=>i(uc,{helper:d,now:l,onOpen:o(()=>ml(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":a?
void 0:"true",children:e.length===1?c:[m("button",{"aria-expanded":r,className:"cs-b-hp-head",onClick:o(()=>s(!r),"onClick"),type:"button",children:[i("span",{className:"cs-b-hp-stack",children:e.map(
d=>i(Go,{model:d.model,status:d.status},d.key))}),m("span",{className:"cs-b-hp-main",children:[i("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),i(oK,{helpers:e})]}),i("span",{className:"\
cs-b-hp-time",children:Zr(Ex(e,l))}),i("span",{className:"cs-b-hp-chev",children:i(D,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}o(n0,"HelperGroup");function r0({notice:e,at:t,stored:n}){let s=`${e.count>1?"Helpers finished":"Helper finished"}${e.title?`: ${e.title}`:""}`;return i("div",{className:"cs-b-hp-group cs-b-hp-notice",children:i(uc,{card:!1,
helper:{model:e.helper?.model??null,status:e.outcome,title:s,tail:[]},line:e.line??"",now:0,onOpen:e.helper&&n?()=>ml(n,e.helper):null,time:ys(t),title:s})})}o(r0,"HelperNotice");function o0({helpers:e,stored:t}){let[n,r]=N(!1),s=e.map(l=>l.id).filter(Boolean),a=o(async()=>{r(!0);try{await bl(t,s)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[i("i",
{className:"cs-b-spin"}),i("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),s.length?i(U,{disabled:n,onClick:o(()=>{a()},"onClick"),size:"sm",variant:"outline",children:"\
Stop"}):null]})}o(o0,"HelperWaiting");var sK="800px 0px",s0=new WeakMap;function iK(e,t){let n=e.closest(".cs-b-tx"),r=s0.get(n);if(!r){let s=new Map;r={targets:s,observer:new IntersectionObserver(a=>{for(let l of a)l.isIntersecting&&s.get(
l.target)?.()},{root:n,rootMargin:sK})},s0.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}o(iK,"whenNear");function i0(){let e=L(null),[t,n]=N(
typeof IntersectionObserver!="function");return T(()=>t||!e.current?void 0:iK(e.current,()=>n(!0)),[t]),[e,t]}o(i0,"useNearView");var aK=o(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function a0(e){let[t,n]=N({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
aK()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:o(r=>{r.target===r.currentTarget&&n(s=>({...s,closing:!1}))},"onTransitionEnd")}}o(a0,"useFoldBody");var pc="cs-b-fold";function lK({text:e}){let t=L(null),[n,r]=N(!1),[s,a]=N(!1),l=L(""),c=o(()=>a(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");pe(()=>{
(!s||!e.startsWith(l.current))&&c(),l.current=e},[e]),pe(()=>Nt(c,t.current),[]);let d=o(()=>{t.current.dispatchEvent(new window.CustomEvent(pc,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return i(
"span",{...s?{"aria-expanded":n,onClick:o(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:o(h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}o(lK,"Thought");function mc({item:e,thought:t,root:n,onOpenAsset:r}){return i("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[i("span",{className:"cs-b-ico",children:i(D,{name:t?"thinking":"comment",size:12})}),t?i(lK,{text:e.text.trim()}):
i(on,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}o(mc,"Said");function cK({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[i("span",{className:"cs-b-ico",children:i(D,{name:"check",size:12})}),i("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?i("div",{className:"cs-b-chips",children:t.map((n,r)=>i("span",{className:"cs-b-chip",children:String(n).
replace(dc,"")},r))}):null]})}o(cK,"Answered");function Fo({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[i("span",{className:"cs-b-tr-at",children:e&&t?Ti(e-t):""}),n]})}o(Fo,
"TraceRow");function dK({assets:e}){let t=e.slice(-4);return i("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>i("span",{className:"cs-b-stack-i",children:i(Rs,{asset:n})},`${n.path}\
#${n.version}`))})}o(dK,"AssetStack");function na({parts:e,live:t,startedAt:n,endedAt:r,status:s,root:a,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=Ma(),[p,h]=Ui(c&&`fold:${c}`,null),f=p?.live===
t?p.shown:t&&!d,g=a0(f&&e.entries.length>0),b=L(null),x=L(!1);pe(()=>{let B=b.current?.parentElement.nextElementSibling;!f&&x.current&&(x.current=!1,b.current.focus()),B&&(B.inert=!f)},[f]);let y=e.steps.
length,k=t?Date.now()-4e3:null,v=t?i("i",{className:"cs-b-spin"}):i(D,{name:s==="interrupted"?"debug-stop":s==="error"?"error":"check",size:12}),S=n&&r?xs(r-n):null,A=t?e.running?Ot(e.running)[0]:"Wor\
king…":s==="interrupted"?"Stopped":null,w=y?`${y} ${y===1?"step":"steps"}`:t?null:e.entries.every(B=>B.type==="thought")?"Thought":"Activity",C=new Map;for(let B of e.assets){let K=C.get(B.version)??
[];K.push(B),C.set(B.version,K)}let M=Yl(e,a),E=g.drawn?e.entries.map((B,K)=>B.type==="step"?i(Fo,{at:B.tool.startedAt,since:n,children:i(Oo,{assets:C.get(B.tool.id)??[],freshFrom:k,named:!0,onOpenAsset:l,
tool:B.tool})},B.tool.id??`step${K}`):i(Fo,{at:B.item.at,since:n,children:B.type==="asked"?i(cK,{item:B.item}):i(mc,{item:B.item,onOpenAsset:l,root:a,thought:B.type==="thought"})},`${B.type}${K}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":f?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":f,title:f?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:o(()=>h({live:t,shown:!f}),"onClick"),type:"button",children:[i("span",{className:`cs-b-ico ${s??""}`,children:v}),A?i("b",{children:A}):null,w?i("span",{children:w}):null,
t?i("span",{className:"cs-b-dur",children:i(vs,{since:n})}):S?i("span",{className:"cs-b-dur",children:S}):null,i(D,{name:f?"chevron-down":"chevron-right",size:12})]}),M.length&&!f?m("button",{"aria-la\
bel":`See the ${M.length===1?"picture":`${M.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:o(B=>l?.(M[0],B.currentTarget),"onClick"),type:"button",children:[i(dK,{assets:M}),i("\
span",{children:`${M.length} ${M.length===1?"asset":"assets"}`})]}):null]}),g.drawn?i("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":f?"true":"false",onBlur:o(()=>x.current=!1,
"onBlur"),onFocus:o(()=>x.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:i("div",{children:i("div",{className:"cs-b-wk-body",children:E})})}):null]})}o(na,"Worked");function l0({user:e,notice:t=null,stored:n}){return e.notice?i(r0,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?i("div",{className:"cs-b-chips",
children:e.attachments.map(r=>i(_l,{item:r},Ir(r)))}):null,i("span",{children:e.text})]})}o(l0,"UserMessage");function uK({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:s,latestBuild:a,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:h,onPlay:f,onClosePlayer:g,onFrame:b,onOpenAsset:x,onSend:y,isLast:k,helpers:v=null,pickedHelper:S=null}){let A=v?.helpers??[],w=px(Vi(e,d),v?.stepIds??
[]),C=A.filter(ne=>ne.status==="working"&&(ne.waited||!t)),M=e.user,E=w.end,B=E?.at??null,K=t||e.items.length>0,G=M?.at??E?.startedAt??null,_=Ye(ql),P=t||!_&&w.entries.length>0,R=E?.status==="complete"&&
l?.state==="failed"?"error":E?.status??null,I=w.report,F=!t&&(l||I),j=t?null:Qy(w,d),H=l?.state==="failed"?null:j?.primary,J=w.frames,Q=J.at(-1)??null,z=[...w.assets];for(let ne of[...J,...Yi(w.replies,
d),...j?.changes.map(X=>X.image)??[]])ne&&!z.some(X=>X.path===ne.path&&X.version===ne.version)&&z.push(ne);let $=L(null);$.current=z;let q=Me((ne,X)=>{let re=$.current,ae=re.findIndex(fe=>fe.path===ne.
path&&fe.version===ne.version);ae===-1?x([...re,ne],re.length,X):x(re,ae,X)},[x]),se=h&&!s,[le,oe]=i0(),xe=!t&&l?.state!=="failed"&&!H&&Q?i(e0,{frames:J,onOpen:q}):null,ge=H?l?[]:[H]:xe?J.map(ne=>ne.path):
[],W=null,Z=null;a&&c&&(s?Z=F?i("span",{children:`Playable again when ${Ke} finishes`}):null:se?W=i(Ls,{onSend:y,build:l,ctx:u,game:c,note:w.note,onClose:g,onFrame:b,report:I,stored:p},`player:${c.id}`):
Un(c)?W=i(Lo,{game:c,onPlay:f,state:"ready"}):W=i(Lo,{game:c,state:"unplayable"}));let de=se||F||H?null:W,Ee=F||H?i(Xy,{art:j,primary:H,replay:xe,play:se?null:W,at:B,build:l,chatBusy:s,isLast:k,line:!!l&&
!a,onOpenAsset:q,onSend:y,parts:{...w,startedAt:G??null,endedAt:E?.at??null},playLabel:Z,report:I}):xe,we=w.outro.map((ne,X)=>i(on,{item:ne,featuredPaths:ge,onOpenAsset:q,root:d},`o${X}`)),V=m("sectio\
n",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:le,children:[M?i(l0,{notice:v?.notice,stored:p,user:M}):null,...e.items.filter(ne=>ne.kind==="user"&&ne.followup).map((ne,X)=>i(l0,
{user:ne},ne.submission??`followup${X}`)),K?m("div",{className:"cs-b-her",children:[M?.model&&r&&(M.model!==r.model||(M.effort??"")!==(r.effort??""))?i("div",{className:"cs-b-who",children:`${pt(M.model).
name}${M.effort?` · ${Ps(M.effort)}`:""}`}):null,...w.intro.map((ne,X)=>i(on,{item:ne,featuredPaths:ge,onOpenAsset:q,root:d},`i${X}`)),P?i(na,{endedAt:E?.at??null,folded:_,foldKey:p&&`${p}:${e.key}`,
live:t,onOpenAsset:q,parts:w,root:d,startedAt:G??n??(t?Date.now():null),status:R},"worked"):null,A.length?i(n0,{helpers:A,picked:S,stored:p},"helpers"):null,C.length?i(o0,{helpers:C,stored:p},"waiting"):
null,...we,Ee,se?W:null,de&&w.note?m("div",{className:"cs-b-bc",children:[de,i("div",{className:"cs-b-bc-info",children:i("p",{className:"cs-b-bc-note",children:w.note})})]}):de,...w.errors.map((ne,X)=>m(
"div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[i(D,{name:"error",size:14}),i("b",{children:"Something went wrong"})]}),i("p",{className:"cs-small",children:ne.text}),
k&&!s&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(ne.text)&&i(U,{size:"sm",variant:"outline",onClick:o(()=>O.navigate(_a(/api key/i.test(ne.
text)?"keys":"accounts",void 0,tn())),"onClick"),children:"Reconnect provider"}),k&&!s&&ne.resend?i("div",{className:"cs-row",children:i(U,{onClick:o(()=>y(ne.resend.text,ne.resend.shown,ne.resend.attachments??
[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${X}`)),w.buildFailed&&!t&&!F?m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[i(D,{name:"\
error",size:14}),i("b",{children:"The build failed"})]}),i("p",{className:"cs-small",children:w.buildFailed}),k&&!s?i("div",{className:"cs-row",children:i(U,{onClick:o(()=>y("The build failed. Please \
fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Ke} to fix it`})}):null]}):null,E?.status==="interrupted"&&k&&!s?m("div",{className:"cs-b-stopped",children:[i("span",{
children:"You stopped it here. Nothing is lost, and the last build still plays."}),i(U,{onClick:o(()=>y("Please carry on where you left off."),"onClick"),size:"sm",variant:"outline",children:"Carry on"})]}):
null,k&&!s&&!t?i(Zy,{stored:p,suggestions:I?.suggestions}):null]}):null]});return i(au.Provider,{value:!oe,children:V})}o(uK,"TurnView");var pK=o((e,t)=>e.length===t.length&&e.every((n,r)=>n===t[r]),"\
sameItems"),c0=Nr(uK,(e,t)=>pK(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.model===t.previousModel?.model&&e.previousModel?.
effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&e.root===t.root&&e.stored===t.stored&&e.helpers===
t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var zs=40,d0=o(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function u0({ctx:e,chat:t,contributions:n,stored:r,game:s,playerOpen:a,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:h=null,
onFocusHandled:f}){let g=Ye(Ts),b=t?.items??[],x=ue(()=>fr(b),[b]),y=L(new Map),k=ue(()=>{let W=new Map;for(let Z of Hl(x)){let de=JSON.stringify(Z),Ee=y.current.get(Z.key),we=Ee&&Ee.sig===de?Ee.build:
Z;y.current.set(Z.key,{sig:de,build:we}),W.set(Z.index,we)}return W},[x]),v=L(new Map),S=ue(()=>{let W=new Map;for(let[Z,de]of Vl(x,t?.helpers)){let Ee=JSON.stringify(de),we=v.current.get(Z);v.current.
set(Z,we&&we.sig===Ee?we:{sig:Ee,bundle:de}),W.set(Z,v.current.get(Z).bundle)}return W},[x,t?.helpers]),A=ce(fs),w=ue(()=>A?.stored===r?Jl(S,A):null,[S,A,r]),C=Ye(Ht),M=L(null),E=L(!0),[B,K]=N(!1),[G,
_]=N(()=>Sp(r,x,zs)??zs),P=L(!1),R=!!t?.busy;pe(()=>{let W=Sp(r,x,zs);P.current=W!==null,E.current=W===null,_(W??zs),K(W!==null)},[r]),pe(()=>{$y(b)||Hy(M.current)},[r,G]);let I=L(null);pe(()=>{let W=M.
current;W&&(P.current?(P.current=!1,qy(r,W),j()):I.current!=null?(W.scrollTop=W.scrollHeight-I.current,I.current=null):E.current?W.scrollTop=W.scrollHeight:K(!0))},[b,t?.queued,G]);let F=L(null),j=o(()=>{
F.current=Uy(M.current)},"noteReading");T(()=>{let W=M.current,Z=W?.firstElementChild;if(!Z||typeof ResizeObserver!="function")return;let de=new ResizeObserver(()=>{let we=F.current;I.current==null&&(E.
current?W.scrollTop=W.scrollHeight:we?.node.isConnected&&(W.scrollTop+=we.node.getBoundingClientRect().top-W.getBoundingClientRect().top-we.offset,E.current=!!we.closing&&d0(W),K(V=>V&&!E.current)))}),
Ee=o(we=>{E.current=!1,F.current={...we.detail,node:we.target,offset:we.target.getBoundingClientRect().top-W.getBoundingClientRect().top}},"hold");return de.observe(Z),W.addEventListener(pc,Ee),()=>{de.
disconnect(),W.removeEventListener(pc,Ee)}},[r]);let H=o(()=>{let W=M.current;W&&(E.current=d0(W),F.current=Wy(r,W,E.current),E.current&&B&&K(!1))},"onScroll"),J=o(()=>{let W=M.current;E.current=!0,K(
!1),W?.scrollTo?.({behavior:"smooth",top:W.scrollHeight})},"jump"),[Q,z]=N(null);T(()=>{if(!h)return;let W=x.findIndex(de=>de.key===h.key);if(W===-1)return;if(W<x.length-G){_(x.length-W);return}let Z=M.
current?.querySelector?.(`[data-turn="${h.key}"]`);Z&&(f(null),E.current=!1,Z.scrollIntoView?.({block:"start"}),j(),z({node:Z}))},[h,G,x,f]),T(()=>{if(!Q)return;let{node:W}=Q;W.setAttribute("data-flas\
h","true");let Z=setTimeout(()=>W.removeAttribute("data-flash"),1600);return()=>{clearTimeout(Z),W.removeAttribute("data-flash")}},[Q]);let $=Ye(eo),q=Me((W,Z,de)=>$({assets:W,index:Z,opener:de}),[$]),
se=ue(()=>{for(let W=x.length-1;W>=0;W-=1)if(ax(x[W]))return W;return-1},[x]),le=Math.max(0,x.length-G),oe=x.length-1,xe=ue(()=>{let W=[],Z=null;return x.forEach((de,Ee)=>{W[Ee]=Z,de.user?.model&&(Z={
model:de.user.model,effort:de.user.effort??""})}),W},[x]),ge=Xl(t);return i(Ji.Provider,{value:ge,children:m("div",{className:"cs-b-txwrap",children:[i("div",{className:"cs-b-tx",onScroll:H,ref:M,children:m(
"div",{className:"cs-b-col",children:[le>0?i("div",{className:"cs-b-earlier",children:i(U,{onClick:o(()=>{let W=M.current;I.current=W?W.scrollHeight-W.scrollTop:null,_(Z=>Z+zs)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(le,zs)} earlier messages`})},"earlier"):null,x.length?null:p,...x.slice(le).map((W,Z)=>{let de=le+Z;return i(c0,{build:k.get(de)??null,chatBusy:R,ctx:e,game:de===se?s:
null,isLast:de===oe,helpers:S.get(W.key)??null,pickedHelper:S.get(W.key)?.helpers.includes(w)?w:null,latestBuild:de===se,live:R&&de===oe,turnStartedAt:R&&de===oe?t?.turnStartedAt??null:null,previousModel:xe[de]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:q,onPlay:l,onSend:u,playerOpen:de===se&&a,root:C,stored:r,turn:W},W.key)}),n,...Su(t).map((W,Z)=>m("div",{className:"cs-b-user queued",children:[i("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${Ke} reads this when it finishes`}),i("span",{children:W.text})]},`q${Z}`)),t?.lost?.length&&!R?i(mK,{chat:t,stored:r},
"lost"):null,se===-1&&(a||Un(s))&&x.length&&!R?i("div",{className:"cs-b-her",children:a?i(Ls,{onSend:u,ctx:e,game:s,note:null,onClose:c,onFrame:d,stored:r},`player:${s.id}`):i(Lo,{game:s,onPlay:l,state:"\
ready"})}):null,g.tail]})}),B?m("button",{className:"cs-b-jump",onClick:J,type:"button",children:[i(D,{name:"arrow-down",size:12}),"Latest"]}):null]})})}o(u0,"Transcript");function mK({chat:e,stored:t}){
let n=Su(e).length,r=nl();return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[i(D,{name:"debug-pause",size:14}),i("b",{children:`${Ke} stopped partway through`})]}),
i("p",{className:"cs-small",children:`Hermes restarted while ${Ke} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n}\
 waiting messages`}.`:`Continue to have ${Ke} pick up where it stopped.`}`}),e.lostFailure?i("p",{className:"cs-small",children:e.lostFailure}):null,i("div",{className:"cs-row",children:i(U,{disabled:!!(e.
resuming||r),onClick:o(()=>{vg(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}o(mK,"LostTurnCard");function p0({state:e,mountedGame:t,leave:n},r,s,a){let l=r?.id,{key:c}=Ye(no),d=ce(t),u=Me(A=>t.set(A?l:null),[t,l]),{openFor:p,since:h,capture:f}=ce(e),g=ce(h),b=ce(is),x=b[l],y=x?.fromHistory?x:null;
T(()=>{f()},[f,y]),T(()=>{if(!l||s?.busy||s?.opening)return;let A=e.get(),w=x&&x.seq>(A.seen[l]?.seq??0),C=A.startedChat&&[x?.sessionId,x?.conversationId].some(E=>E===A.startedChat||Qt.get(E)===A.startedChat),
M=Number.isFinite(x?.t)?typeof g=="number"&&x.t>g:!y&&g!==void 0;A.since===h&&w&&(C||M)&&e.set({...A,openFor:l,seen:b})},[e,l,b,x,y,h,g,s?.busy,s?.opening]);let k=g!==void 0,v=a&&!s?.busy&&!s?.opening&&
!s?.missing&&!s?.failure;return{playerOpen:!!(k&&v&&l&&p===l&&Un(r,d===l)),onBound:o(A=>Ey(c,l,A),"onBound"),onFrame:u,onPlay:Me(()=>l&&e.set({...e.get(),openFor:l}),[e,l]),onClosePlayer:o(()=>n(()=>e.
set({...e.get(),openFor:null,seen:is.get()})),"onClosePlayer")}}o(p0,"useInlinePlayer");function m0(e,t,n){let[r]=N(()=>t!==null?t:qe(e,"buildSelected","new")||"new"),s=t??r;return T(()=>{if(t===null){n(s);return}ke(e,"buildSelected",t)},[e,n,s,t]),s}o(m0,"useBuildSelection");function f0({backendReady:e,changePending:t,ctx:n,games:r,loaded:s,localPending:a,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:h}){let f=ce(Ge),g=ce(Gr),[b,x]=N({
bound:{},released:{}}),y=m0(n,p,c),k=ue(()=>r.map(ie=>{let he=ie.session&&b.released[ie.id]!==ie.session.storedId?ie.session:null,Oe=b.bound[ie.id],Ne=he?.storedId,Qe=(!Ne||Ne===Oe?.replaces?Oe?.stored:
null)??Ne??null;return{...ie,session:he,title:ie.displayTitle||ie.title,buildSession:Qe}}),[r,b.bound,b.released]),v=ue(()=>[...Array.isArray(d)?d:[],...a.filter(ie=>!(d??[]).some(he=>he.storedId===ie.
storedId))].filter(ie=>!k.some(he=>he.buildSession===ie.storedId)),[d,a,k]),S=y.startsWith("pending:")?y.slice(8):null,A=S?k.find(ie=>ie.buildSession===S):null;T(()=>{A&&c(A.id)},[A?.id]),T(()=>{v.some(
ie=>f[ie.storedId]?.busy===!1)&&l()},[v.map(ie=>f[ie.storedId]?.busy).join(",")]);let w=A??k.find(ie=>ie.id===y)??null,C=v.find(ie=>ie.storedId===S)??null,M=y!=="new"&&!w&&!C,E=s&&M&&!S&&h.includes(y),
B=s&&M&&(S?!f[S]?.busy:!E),K=M&&(!s||!S),G=o(ie=>{e&&u.choose(ie===y?null:()=>c(ie))},"select");T(()=>{B&&G("new")},[B,y]),T(()=>(ul.set(w?.id??null),()=>ul.set(null)),[w?.id]);let _=!!(w?.session&&w.
session.thisProfile===!1),P=_?null:w?.buildSession??C?.storedId??null,R=P?f[P]:null,[I,F]=N({}),j=w&&P&&I[w.id]===P?P:null,H=!!(w&&!_&&(!P||j));T(()=>{F(ie=>{let he=Object.entries(ie).filter(([Oe,Ne])=>k.
some(Qe=>Qe.id===Oe&&Qe.buildSession===Ne));return he.length===Object.keys(ie).length?ie:Object.fromEntries(he)})},[k]);let[J,Q,z]=np(n,y==="new"||H),$=g.has(w?.id),q=!!(R?.opening||P&&!H&&!R?.runtime&&
!R?.failure&&!R?.missing&&!R?.deleted);T(()=>{P&&R?.runtime&&fg(P,R.runtime)},[P]),T(()=>{!P||R?.runtime||R?.opening||R?.failure||R?.deleted||(w?.session?.storedId===P&&w.session.exists===!1?Le(P,ie=>ie.
missing?ie:{...ie,missing:!0}):wl(P,w?.id))},[P,R?.runtime]),T(()=>{P&&R&&!R.busy&&(R.lastCompleteAt??0)>(R.seenAt??0)&&Le(P,ie=>({...ie,seenAt:Date.now()}))},[P,R?.lastCompleteAt,R?.busy]);let se=p0(
u,w,R,!K&&!_),le=o(()=>Dt()?(O.notify({kind:"warning",message:hn}),!0):!1,"refuseWhileUpdating"),oe=o(async({idea:ie,name:he,plan:Oe})=>{if(le())return!1;let Ne=null;try{Ne=await Eu(he.trim()||"New ga\
me",J,z.data);let Qe=await Fn({action:"start",stored:Ne,name:he.trim()||null,plan:Oe}),me=await qd(Ne,Qe?.pending?.createdAt);if(!await Ko(Ne,ie.trim(),ie.trim(),[],{mustLand:!0}))return Fn({action:"c\
ancel",stored:Ne}).catch(()=>{}),Dt()||O.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let Fe={storedId:Ne,name:he.trim()||null,createdAt:Date.
now()/1e3};return t(_e=>[..._e,Fe]),u.accept(me,()=>c(`pending:${Ne}`)),l(),!0}catch(Qe){return O.notify({kind:"error",message:`Could not start the conversation: ${ve(Qe).message}`}),Ne&&Fn({action:"c\
ancel",stored:Ne}).catch(()=>{}),!1}},"startGame"),xe=o(async ie=>{try{await Fn({action:"cancel",stored:ie.storedId})}catch(he){O.notify({kind:"error",message:`Could not discard it: ${ve(he).message}`});
return}t(he=>he.filter(Oe=>Oe.storedId!==ie.storedId)),G("new"),l()},"discard"),ge=H?null:P,W=ge?R:null,Z=W?.unsettled?null:W?.items??null,de=b.bound[w?.id],Ee=de&&de.stored===P?de.replaces??w.id:P??w?.
id??"",we=L(null);(!W?.busy||we.current===null)&&(we.current=Z);let V=ue(()=>Hl(fr(we.current??[])),[we.current]),ne=o(async(ie,he=[],Oe=ie,Ne)=>{if(le())return!1;let Qe=u.state.get().capture();if(!H)
return Qe&&await Qe,P?Ko(P,ie,Oe,he,Ne):!1;let{id:me,title:Fe}=w;if(Gr.get().has(me))return!1;Gr.set(new Set([...Gr.get(),me]));try{let _e=await Eu(Fe,J,z.data);return le()?!1:(await Promise.all([Fn({
action:"bind",game:me,stored:_e,...j?{replace:j}:{}}),Qe]),se.onBound(_e),Ne?.onBound?.(P??me,_e),x(ln=>({...ln,bound:{...ln.bound,[me]:{stored:_e,replaces:P}}})),l(),await Ko(_e,ie,Oe,he,Ne))}catch(_e){
return O.notify({kind:"error",message:`Could not start the conversation: ${ve(_e).message}`}),!1}finally{Gr.set(new Set([...Gr.get()].filter(_e=>_e!==me)))}},"send"),X=o(()=>{w&&P&&R?.missing&&!Gr.get().
has(w.id)&&F(ie=>({...ie,[w.id]:P}))},"startOver"),re=o(async ie=>{let he=ie?.buildSession;if(he){try{await Fn({action:"unbind",game:ie.id,stored:he})}catch(Oe){O.notify({kind:"error",message:`Could n\
ot stop editing ${ie.title}: ${ve(Oe).message}`});return}nt("session.set_hidden",{session_id:he,hidden:!1}).catch(Oe=>console.warn("[hermretro] could not show the old conversation in the sidebar:",ve(
Oe).message)),x(Oe=>{let Ne={...Oe.bound};return delete Ne[ie.id],{...Oe,bound:Ne,released:{...Oe.released,[ie.id]:he}}}),y===ie.id&&G("new"),l()}},"stopEditing"),ae=L({key:"",value:{}}),fe=ue(()=>{let ie={};
for(let[Oe,Ne]of Object.entries(f))ie[Oe]={busy:!!Ne?.busy,waiting:!!Ne?.items?.some(Qe=>(Qe.kind==="clarify"||Qe.kind==="approval")&&!Qe.answered),unread:Oe!==P&&(Ne?.lastCompleteAt??0)>(Ne?.seenAt??
0)};let he=JSON.stringify(ie);return he!==ae.current.key&&(ae.current={key:he,value:ie}),ae.current.value},[f,P]),He=w?.title??C?.name??(K?"Build":"New game"),Pe=ue(()=>Rg(k,v,fe,y),[k,v,fe,y]),je=ue(
()=>k.filter(ie=>!ie.buildSession&&ie.id!==y),[k,y]);return T(()=>{if(!e)return;let ie=o(he=>{if(!(he.ctrlKey||he.metaKey)||he.altKey||he.shiftKey||!/^[1-9]$/.test(he.key))return;let Oe=Pe[Number(he.key)-
1];Oe&&(he.preventDefault(),G(Oe.key))},"onKey");return window.addEventListener("keydown",ie),()=>window.removeEventListener("keydown",ie)},[Pe,e]),{builds:V,composerKey:Ee,discard:xe,draftOptions:z,draftPick:J,
elsewhere:_,entries:Pe,fresh:H,game:w,inlinePlayer:se,library:je,opening:q,pendingItem:C,refuseWhileUpdating:le,select:G,selected:y,send:ne,setDraftPick:Q,shownChat:W,shownStored:ge,startGame:oe,startingGame:$,
startOver:X,stopEditing:re,stored:P,title:He,unreadable:E,waitingForSelection:K}}o(f0,"useBuildConversation");function h0({scene:e,scale:t,highlight:n,refresh:r}){let s=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],a=Px(s,`scene:${r}`),l=L(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return pe(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let h=e.background?
a[e.background]:null;h&&p.drawImage(h,0,0,h.naturalWidth*t,h.naturalHeight*t);for(let f of e.actors??[]){let g=a[f.sprite];if(!g)continue;let b=(Number(f.x)||0)*8-Vu(f.canvasWidth),x=((Number(f.y)||0)+
1)*8-f.canvasHeight;pr(p,$r(g,f.palette?.colors),f.tiles,{flip:f.flip,height:f.canvasHeight,left:b*t,scale:t,top:x*t,width:f.canvasWidth}),n&&f.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,x*t-3,f.canvasWidth*t+6,f.canvasHeight*t+6),p.restore())}},[e,a,t,n,c,d]),i("canvas",{className:"cs-v-px",ref:l})}o(h0,"SceneCanvas");function g0({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",s=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[s?i("img",{alt:"",
src:s}):i("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[i("b",{children:r}),n?.tagline?i("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?i("span",{className:"cs-row",style:{gap:5},children:n.genres.map(a=>i("span",{className:"cs-tag",children:a},a))}):null]})]}),i("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[i("div",{className:"cs-v-device-screen",children:s?i("img",{alt:"",src:s}):null}),i("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[i("i",{className:"dpad"}),m("span",{children:[i("i",{}),i("i",{})]})]})]}),i("figcaption",{children:"On a Chromatic"})]})]})}o(g0,"CoverInGame");function b0({hints:e}){return i("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[i("kbd",{children:t}),n]},t))})}o(b0,"HintBar");function Cp({action:e,disabled:t,initial:n="",inputRef:r,placeholder:s,onSubmit:a}){let[l,c]=N(n),d=o(async()=>{!t&&await a(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:o(
u=>{u.preventDefault(),d()},"onSubmit"),children:[i("input",{"aria-label":s,className:"cs-v-input",disabled:t,onChange:o(u=>c(u.target.value),"onChange"),placeholder:s,ref:r,value:l}),i("button",{className:"\
cs-v-b go",disabled:t,type:"submit",children:e})]})}o(Cp,"NoteBar");var wn={width:160,height:144};function x0({background:e,sprite:t,image:n,colors:r,animation:s,tiles:a,scale:l}){let c=L(null),{asset:d}=It(e.path,e.version),u=To(d?.dataUrl,d),{canvasWidth:p,canvasHeight:h}=t;
return pe(()=>{let f=c.current,g=f?.getContext?.("2d");if(g&&(f.width=wn.width*l,f.height=wn.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,f.width,f.height),u&&g.drawImage(u,0,0,wn.width,wn.height,
0,0,wn.width*l,wn.height*l),n&&a)){let b=Math.floor((wn.width-p)/2),x=Math.floor((wn.height-h)/2);pr(g,$r(n,r),a,{flip:s?.flip,height:h,left:b*l,scale:l,top:x*l,width:p})}},[u,n,a,s,l,r?.join(","),p,h]),
i("div",{className:"cs-v-screen",children:i("canvas",{className:"cs-v-px",ref:c})})}o(x0,"OnBackground");function fK({background:e,on:t,onPick:n}){let[r,s]=gr();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:o(()=>n(e),"onClick"),ref:r,type:"button",children:[i(pp,{near:s||t,piece:e}),i("span",{children:e.name})]})}o(fK,"BackgroundChoice");function y0({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[i("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>i(fK,{background:r,on:r===t,onPick:n},r.key))]})}o(y0,"BackgroundStrip");var hK=[["½×",.5],["1×",1],["2×",2]];function gK({frame:e,frames:t,onFrame:n}){let r=o(s=>{let a=s.currentTarget.getBoundingClientRect(),l=a.width?(s.clientX-a.left)/a.width:0;n(Math.max(0,Math.min(
t-1,Math.floor(l*t))))},"seek");return i("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:o(s=>{s.currentTarget.setPointerCapture?.(
s.pointerId),r(s)},"onPointerDown"),onPointerMove:o(s=>{s.buttons&1&&r(s)},"onPointerMove"),role:"slider",children:m("div",{children:[i("i",{style:{width:`${(e+1)/t*100}%`}}),i("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}o(gK,"Scrubber");function v0({frame:e,frames:t,playing:n,speed:r,onFrame:s,onPlaying:a,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[i("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:o(()=>a(!n),"onClick"),type:"button",children:i(D,{name:n?"debug-pause":"play",size:14})}),i("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:o(()=>c(-1),"onClick"),type:"button",children:i(D,{name:"debug-step-back",size:14})}),i("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:o(()=>c(1),"onClick"),type:"button",
children:i(D,{name:"debug-step-over",size:14})}),i(gK,{frame:e,frames:t,onFrame:s}),i("span",{className:"cs-v-seg",children:hK.map(([d,u])=>i("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:o(()=>l(u),"onClick"),type:"button",children:d},d))})]})}o(v0,"PlaybackBar");var bK={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function w0(e,t){let n=L(e);n.current=e,T(()=>{let r=o(s=>{let a=s.target;if(s.ctrlKey||s.metaKey||s.altKey)return;if(s.key==="Escape"){s.preventDefault(),a===t.current?a.blur():n.current.close();
return}let[l,c]=bK[s.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(a?.tagName??"")||s.key===" "&&a?.closest?.("button")||(s.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}o(w0,"usePopupKeys");var k0=[1,2,3,4,6,8,12,16],ra=o(e=>k0.find(t=>t>e)??16,"zoomIn"),oa=o(e=>[...k0].reverse().find(t=>t<e)??1,"zoomOut");function A0(e){let[t,n]=N({width:0,height:0});return pe(()=>{let r=e.current;if(!r)
return;let s=o(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return s(),Nt(s,r)},[]),t}o(A0,"useBoxSize");function S0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;let s=Math.min(
(e.width-r)/t,(e.height-r)/n);return s>=1?Math.min(16,Math.floor(s)):Math.max(.1,s)}o(S0,"fitScale");function E0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return i("div",{className:"cs\
-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:i(Db,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}o(E0,"ImageStage");function xK({scale:e,setZoom:t}){return m("div",{className:"cs-v-float br cs-v-seg",children:[i("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:o(()=>t(oa(e)),"onClick"),type:"button",children:"\
−"}),i("button",{className:"cs-v-b wide",onClick:o(()=>t("fit"),"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),i("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:o(
()=>t(ra(e)),"onClick"),type:"button",children:"+"})]})}o(xK,"ZoomControl");function C0({children:e,dark:t,frameTag:n,onStep:r,scale:s,setZoom:a,stageRef:l,working:c,zoomable:d}){let u=L(null);return T(
()=>{let p=l.current;if(!p||!d)return;let h=o(f=>{f.preventDefault(),a(f.deltaY<0?ra(s):oa(s))},"onWheel");return p.addEventListener("wheel",h,{passive:!1}),()=>p.removeEventListener("wheel",h)},[d,s]),
m("div",{className:`cs-v-stage${t?" dark":""}`,children:[i("div",{className:"cs-v-scroll",onPointerDown:o(p=>{let h=l.current;p.button!==0||!h||h.scrollWidth<=h.clientWidth&&h.scrollHeight<=h.clientHeight||
(u.current={x:p.clientX,y:p.clientY,left:h.scrollLeft,top:h.scrollTop},h.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:o(p=>{let h=l.current;u.current&&h&&(h.scrollLeft=u.current.left-
(p.clientX-u.current.x),h.scrollTop=u.current.top-(p.clientY-u.current.y))},"onPointerMove"),onPointerUp:o(()=>{u.current=null},"onPointerUp"),ref:l,children:i("div",{className:"cs-v-stage-in",children:e})}),
r?[i("button",{"aria-label":"Previous piece",className:"cs-v-arrow left",onClick:o(()=>r(-1),"onClick"),type:"button",children:i(D,{name:"chevron-left",size:18})},"left"),i("button",{"aria-label":"Nex\
t piece",className:"cs-v-arrow right",onClick:o(()=>r(1),"onClick"),type:"button",children:i(D,{name:"chevron-right",size:18})},"right")]:null,n?i("span",{className:"cs-v-float tl cs-v-tag",children:n}):
null,d?i(xK,{scale:s,setZoom:a}):null,c?m("div",{className:"cs-v-working",children:[i("span",{className:"cs-b-spin"}),i("span",{children:`${Ke} is working on it`})]}):null]})}o(C0,"StageViewport");function K0(e,t){let n=t?.versions?.find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}o(K0,"isCurr\
ent");var $n="On a background";function fc({className:e="",labels:t,value:n,onPick:r}){return i("span",{className:`cs-v-seg ${e}`,children:t.map((s,a)=>i("button",{"aria-pressed":a===n,className:`cs-v-b${a===
n?" on":""}`,onClick:o(()=>r(a),"onClick"),type:"button",children:s},a))})}o(fc,"Segment");function N0({assets:e,index:t,state:n=null,opener:r,chat:s,game:a,notes:l,onNotes:c,onSend:d,onClose:u}){let p=Ms(
a?.id,a?.sourceDigest),h=s?.lastAssetChange,[f,g]=N(()=>({last:h,paths:new Set}));h&&f.last!==h&&g({last:h,paths:new Set(f.paths).add(h.path)});let b=ue(()=>Kx(e,e[t],p,f.paths),[e,t,p,f.paths]),x=b.flatMap(
([,Ce])=>Ce),[y,k]=N(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=x.find(Ce=>Ce.key===y.key)??x.find(Ce=>Ce.path===y.path)??null,S=y.path,{state:A,asset:w}=It(S,f.paths.
has(S)?null:y.version),C=To(w?.dataUrl,w),M=s?.lastCompleteAt??0,E=oc(S,M),B=E?.kind??(w?.sprite?"sprite":w?.kind)??"image",K=B==="sprite"?E?.sprite??null:null,G=ue(()=>tc(Tl(K)),[K]),_=E?.scenes??[],
P=x.filter(Ce=>Ce.kind==="background"),R=B==="sprite"?["Alone",...K&&P.length?[$n]:[],..._.length?["In game"]:[]]:B==="cover"?["Image","In game"]:B==="background"?["Image",..._.length?["In game"]:[]]:
[],[I,F]=N(null),j=R.includes(I)?I:R[0]??"Image",[H,J]=N(null),[Q,z]=N(null),[$,q]=N(0),[se,le]=N(!0),[oe,xe]=N(1),[ge,W]=N("fit"),[Z,de]=N(null),[Ee,we]=N(0),V=L(null),ne=L(null),X=L(null),re=A0(X),ae=G[H]??
G.find(Ce=>Ce.name===y.state)??G[Nx(G)]??null,fe=nc(ae),He=fe.includes(Q)?Q:fe[0]??"",Pe=Is(ae,He),je=Pe?.frames??[],ie=je.length?$%je.length:0,he=(j==="Alone"||j===$n)&&je.length>1,Oe=j==="Alone"&&je.
length>1,Ne=E?.palette?.colors??null,Qe=P.find(Ce=>Ce.key===Z)??P[0]??null,me=_[Ee]??_[0]??null,Fe=s?.assetChange?.path===S,_e=!!c,cn=K0(w,E)&&(_e||!!(d&&Nu(s))),Bt=v?.name??w?.name??yt(S),Je=K?.name||
Bt,Ae=B==="sprite"?[Je,G.length>1?ae?.name:""].filter(Boolean).join(" "):Bt;T(()=>{F(null),W("fit"),q(0),J(null),we(0),le(!0)},[S,y.version]),T(()=>q(0),[H,He]),T(()=>{if(!he||!se)return;let Ce=setInterval(
()=>q(dn=>(dn+1)%je.length),Bs(K?.animSpeed)/oe);return()=>clearInterval(Ce)},[he,se,je.length,K?.animSpeed,oe]),pe(()=>{let Ce=r??document.activeElement,dn=V.current;return dn?.focus({preventScroll:!0}),
()=>{let ai=document.activeElement;Ce?.isConnected&&(dn?.contains(ai)||ai===document.body)&&Ce.focus({preventScroll:!0})}},[r]);let at=[C?.naturalWidth??0,C?.naturalHeight??0,48];j===$n?at=[wn.width,wn.
height,48]:j==="In game"&&me?at=[(Number(me.width)||20)*8,(Number(me.height)||18)*8,48]:Pe&&(at=[K.canvasWidth,K.canvasHeight,140]);let wt=ge==="fit"?S0(re,...at):ge,en=j!=="In game"||B!=="cover",Ba=o(
Ce=>{F(Ce),W("fit")},"showView"),si=o(Ce=>k({key:Ce.key,path:Ce.path,version:Ce.version}),"pick"),ii=o(Ce=>si(x[(x.indexOf(v)+Ce+x.length)%x.length]),"stepPiece"),ho=o(Ce=>{le(!1),q((ie+Ce+je.length)%
je.length)},"stepFrame"),Kr=x.length>1&&v;w0({background:R.includes($n)?()=>Ba(j===$n?"Alone":$n):null,close:u,note:cn?()=>ne.current?.focus():null,piece:Kr?ii:null,play:he?()=>le(Ce=>!Ce):null,side:Oe?
ho:Kr?ii:null,zoom:en?Ce=>W(Ce>0?ra(wt):oa(wt)):null},ne);let Nn;A==="loading"||!C&&A!=="none"?Nn=i("span",{className:"cs-b-th lg loading"}):C?j===$n?Nn=i(x0,{animation:Pe,background:Qe,colors:Ne,image:C,
scale:wt,sprite:K,tiles:je[ie]}):j==="In game"&&B==="cover"?Nn=i(g0,{game:a,image:C}):j==="In game"&&me?Nn=i(h0,{highlight:K?.id??null,refresh:M,scale:wt,scene:me}):Pe?Nn=i(Ds,{colors:Ne,flip:Pe.flip,
image:C,scale:wt,sprite:K,tiles:je[ie]}):Nn=i(E0,{image:C,scale:wt}):Nn=i("p",{className:"cs-small",children:"This picture could not be loaded."});let go=null;j==="In game"&&B!=="cover"&&_.length>1?go=
i(fc,{labels:_.map(Ce=>Ce.name),onPick:we,value:_.indexOf(me)}):j!=="In game"&&fe.length>1&&(go=i(fc,{labels:fe,onPick:o(Ce=>z(fe[Ce]),"onPick"),value:fe.indexOf(He)}));let Re=j!=="In game"&&G.length>
1?i(fc,{className:"cs-v-states",labels:G.map(Ce=>Ce.name||Je),onPick:J,value:G.indexOf(ae)}):null,rt=o(Ce=>{let{[S]:dn,...ai}=l;return c(Ce?{...ai,[S]:{name:Bt,text:Ce}}:ai),!1},"saveNote");return i("\
div",{className:"cs-b-dim",onClick:u,children:m("div",{"aria-label":Ae,"aria-modal":"true",className:"cs-v",onClick:o(Ce=>Ce.stopPropagation(),"onClick"),ref:V,role:"dialog",tabIndex:-1,children:[m("d\
iv",{className:"cs-v-top",children:[i("span",{className:"cs-v-crumb",children:B==="sprite"?`Sprites / ${Je}`:Bx(B)??Il[B]??"Image"}),i("h2",{className:"cs-v-name",title:S,children:Ae}),i("span",{className:"\
cs-grow"}),i("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:i(D,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[i(Rx,{notes:l,onPick:si,sections:b,
selected:v,sprite:K&&G.length?{colors:Ne,direction:He,image:C,info:K,onState:J,stateIndex:G.indexOf(ae),states:G}:null}),m("div",{className:"cs-v-main",children:[R.length>1||go||Re?m("div",{className:"\
cs-v-views",children:[R.length>1?i(fc,{labels:R,onPick:o(Ce=>Ba(R[Ce]),"onPick"),value:R.indexOf(j)}):null,Re,i("span",{className:"cs-grow"}),go]}):null,i(C0,{dark:j===$n,frameTag:Oe?`Frame ${ie+1} / ${je.
length}`:null,onStep:Kr?ii:null,scale:wt,setZoom:W,stageRef:X,working:Fe,zoomable:en,children:Nn}),j===$n?i(y0,{backgrounds:P,onPick:o(Ce=>de(Ce.key),"onPick"),picked:Qe}):null,Oe?i(v0,{frame:ie,frames:je.
length,onFrame:o(Ce=>{le(!1),q(Ce)},"onFrame"),onPlaying:le,onSpeed:xe,onStep:ho,playing:se,speed:oe}):null,_e?i(Cp,{action:"Save note",disabled:!cn,initial:l[S]?.text??"",inputRef:ne,onSubmit:rt,placeholder:"\
Note on this piece"},S):i(Cp,{action:"Send",disabled:!cn,inputRef:ne,onSubmit:o(Ce=>!!Ce&&d(Ce,Ce,[{path:S,name:w?.name??yt(S)}]),"onSubmit"),placeholder:"Ask for a change"},S),i(b0,{hints:[Kr?["↑ ↓",
"Pieces"]:null,Oe?["← →","Frames"]:Kr?["← →","Pieces"]:null,he?["Space","Play"]:null,en?["+ −","Zoom"]:null,R.includes($n)?["B","Background"]:null,cn?["N",_e?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}o(N0,"AssetPopup");function B0({ctx:e,draftFocus:t,games:n,selection:r,onSelect:s,pendingGames:a,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:h,playerVisit:f,hardwareOn:g=!1,backendReady:b=!0,
updating:x=!1}){let y=ce(fs),[k,v]=yx(e),[S,A]=N(null),[w,C]=N(null),M=f0({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:h,onSelect:s,pendingGames:a,playerVisit:f,
selection:r,unavailable:p}),{builds:E,composerKey:B,discard:K,draftOptions:G,draftPick:_,elsewhere:P,entries:R,fresh:I,game:F,inlinePlayer:{onClosePlayer:j,onFrame:H,onPlay:J,playerOpen:Q},library:z,opening:$,
pendingItem:q,refuseWhileUpdating:se,select:le,selected:oe,send:xe,setDraftPick:ge,shownChat:W,shownStored:Z,startGame:de,startingGame:Ee,startOver:we,stopEditing:V,stored:ne,title:X,unreadable:re,waitingForSelection:ae}=M,
[fe,He]=N(null);T(()=>He(null),[Z,F?.id]);let Pe=o((Je,Ae,at,wt)=>xe(Je,at??[],Ae??Je,wt),"sendFromTurn"),je=i(Mg,{entries:R,library:z,onRequestSeen:o(()=>C(null),"onRequestSeen"),request:w,onDiscard:o(
Je=>K(Je),"onDiscard"),onOpenChat:Dn,onSelect:le,onStop:V,selected:oe,title:X}),ie=Zx({chat:W,ctx:e,game:F,hardwareOn:g,onLibraryChanged:h,onPlay:J,pending:q,playing:Q,send:o(Je=>xe(Je),"send")}),he=Pb(
e,!P&&b&&!x?F:null,Z,W?.busy),Oe=oe==="new"?i("header",{className:"cs-b-head",children:je}):m("header",{className:"cs-b-head",children:[je,he.header,ie?ie.track:i(Sg,{builds:E,chat:W,game:F}),ie?null:
i("span",{className:"cs-grow"}),F&&!P?i(Pr,{name:"build.gameActions",props:{ctx:e,game:F,busy:!!(x||W?.busy)}}):null,F&&!P?i(Eg,{builds:E,busy:!!(W?.busy||W?.opening||W?.missing||W?.failure||Ee||x),game:F,
stored:Z,onRestore:o((Je,Ae,at)=>!se()&&kg(F.id,Je,Ae,at,(wt,en)=>xe(wt,[],en,{mustLand:!0}),h),"onRestore"),onShow:o(Je=>A({key:Je,stored:Z}),"onShow")},F.id):null,q&&!W?.busy?i(U,{onClick:o(()=>{K(q)},
"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Ne=W?.runtime&&W.busy?W.items?.find(Je=>(Je.kind==="clarify"||Je.kind==="approval")&&!Je.answered):null,Qe=i("div",{className:"cs-b-he\
llo",children:m("div",{className:"cs-col",children:[i("p",{className:"cs-small",children:$?"Opening the conversation…":`Tell ${Ke} what to make or change in ${X}.`}),$?i("div",{className:"cs-b-skel",
children:[i("i",{},"a"),i("i",{},"b"),i("i",{},"c")]}):null]})}),me=u||(re?"Could not read the selected game.":null),Fe=me?i("p",{className:"cs-error cs-b-library-error",role:"alert",children:me},"lib\
rary-error"):null,_e;ae?_e=me?null:i("div",{className:"cs-b-empty",children:i(Xe,{quiet:!0,children:"Reading your games…"})}):P?_e=i("div",{className:"cs-b-empty",children:i("p",{className:"cs-small",
children:`This game’s conversation is in the ${F.session.profileName?`“${F.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it here.`})}):W?.missing?_e=m(
"div",{className:"cs-b-empty",children:[i("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),F?i(U,{disabled:Ee,onClick:we,size:"sm",children:"\
Start a new conversation"}):null]}):W?.failure?_e=m("div",{className:"cs-b-empty",children:[i("p",{className:"cs-error",children:`Could not open this conversation: ${W.failure}`}),i(U,{onClick:o(()=>{
_i(Z)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!W?.items?.length||W.unsettled)&&!W?.busy?_e=i("div",{className:"cs-b-tx",children:m("div",{className:"cs-b-col",children:[Qe,he.
inline,(Q||Un(F))&&!$?i("div",{className:"cs-b-her",children:Q?i(Ls,{ctx:e,game:F,onSend:Pe,note:null,onClose:j,onFrame:H,stored:Z},`player:${F.id}`):i(Lo,{game:F,onPlay:J,state:"ready"})}):null]})}):
_e=i(u0,{chat:W,contributions:he.inline,ctx:e,empty:Qe,game:F,onClosePlayer:j,onFrame:H,onPlay:J,onSend:Pe,focusTurn:S?.stored===Z?S:null,onFocusHandled:A,playerOpen:Q,stored:Z},Z??"none");let ln=!ae&&
i(Fb,{busy:!!W?.busy,game:F,fresh:I,disabled:!!(!b||x||Ee||P||W?.opening||W?.missing||W?.failure||!I&&!W?.runtime),onSend:xe,onStop:o(()=>{Cu(Z)},"onStop"),picker:P||W?.missing?null:I?i(op,{ctx:e,disabled:Ee||
x,onPick:ge,options:G,pick:_}):Z?i(Vb,{chat:W,ctx:e,disabled:!W?.runtime,stored:Z}):null,placeholder:x?"hermretro is updating. You can send again in a moment.":Ee?"Starting the conversation…":W?.busy?
`Reply to ${Ke}…`:ie?.placeholder??`Tell ${Ke} what to change in ${X}…`,status:W?i(Fy,{chat:{...W,stored:Z},onStop:o(()=>{Cu(Z)},"onStop")}):null,ask:Ne&&Z?i(Ly,{item:Ne,stored:Z},Ne.requestId??"p\
rompt"):ie?.ask??null,review:ie?.review??null,stored:Z,draftKey:ne??F?.id??null},`composer:${B}`),cn=oe==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[i(Br,{id:"platformer"},"level"),Oe,
Fe,i(Ja,{draftFocus:t,onStart:de,updating:x,picker:i(op,{ctx:e,onPick:ge,options:G,pick:_,up:!1})},"new"),i(_g,{entries:R,onAll:o(Je=>C(Ae=>({view:Je,seq:(Ae?.seq??0)+1})),"onAll"),onSelect:le,others:z},
"shelf")]}):m("div",{className:"cs-b-chat",children:[Oe,Fe,m("div",{className:"cs-b-body",children:[...ie?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[i(Ts.Provider,
{value:ie.view,children:i(ql.Provider,{value:ie.quiet,children:_e})},"body"),ln]},"main"),ie.sheet]},"plan")]:[_e,ln],fe?i(N0,{...fe,chat:W,game:F,notes:ie?.notes,onClose:o(()=>He(null),"onClose"),onNotes:ie?.
onNotes,onSend:Z?(...Je)=>wg(Z,...Je):null},"popup"):null]})]}),Bt=oe!=="new"&&W&&y?.stored===Z?i(Cx,{chat:W,onWidth:v,picked:y,stored:Z,width:k},`helper:${Z}:${y.key}`):null;return i(Ht.Provider,{value:Gy(
F,W?.items??[]),children:i(eo.Provider,{value:He,children:m("div",{className:"cs-b","data-helper":Bt?"true":void 0,style:Bt?vx(k):void 0,children:[cn,Bt]})})})}o(B0,"BuildPage");async function yK(e){if(Dt())throw new Error(hn);let{data:t}=await Ut(Da,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}o(yK,"createStudioProf\
ile");var Kp=null;function Np(e){return Kp??=yK(e).finally(()=>{Kp=null}),Kp}o(Np,"createStudioProfileOnce");var gc=[Y,"install"],sa="installStartPending",R0="start_admitted",vK=6e4,wK=new Set(["idle","running","done","failed","cancelled","interrupted"]),An="The install status could not be confirmed.",kK="Th\
e game tools are being installed.";function js(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&wK.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}o(js,"confirmedInstall");function kn(e){return e.storage.get(sa,null)}o(kn,"pendingStart");function P0(e){return typeof e?.boot_id=="stri\
ng"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}o(P0,"validAdmission");function so(e,t){return P0(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}o(so,"sameAdmission");function Bp(e){
return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.install?.worker_left===!0}o(Bp,"installBusy");async function M0(e,t){let n;try{let s={action:"status"};t&&(s.admission=t.admission);
let{data:a}=await Ut(er,s,3e4);if(js(a))return a;n=a}catch(s){let{message:a,notLoaded:l}=ve(s);n={error:a,unsupported:l}}let r=e.getQueryData(gc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,
expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||An}}o(M0,"fetchInstall");function hc(e,t){return e&&t?.ok===!0&&so(e.admission,t.expired_admission)}o(hc,"expired");function Rp({ctx:e,
enabled:t,polling:n}){let r=ze(),s=L(!1),[a,l]=N(null),c=kn(e),d=Se({queryKey:gc,queryFn:o(()=>M0(r,kn(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let S=v?.state?v.state.data:v;return kn(e)||S?.ok===
!1||Bp(S)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&js(d.data),p=Bp(d.data),h=c&&!hc(c,d.data),f=a===!0||!!h&&so(a,c.admission),g=d.isError?ve(d.error).message:d.data?.error,b=h&&(c.error||
An)||!u&&(g||d.data&&An)||null,x=!h&&!p&&u;return T(()=>{hc(c,d.data)&&so(c.admission,kn(e)?.admission)&&e.storage.set(sa,null)},[e,c,d.data]),{...d,busy:p,canStart:x,start:o(async()=>{if(!t||!x||s.current||
kn(e)||Dt())return null;s.current=!0,l(!0);let v=null;try{let{data:S}=await Ut(er,{action:"prepare_start"},3e4);if(S?.ok!==!0||!P0(S.admission))return{ok:!1,error:S?.error||An};if(kn(e)||Dt())return null;
if(e.storage.set(sa,{admission:S.admission}),!so(S.admission,kn(e)?.admission))return{ok:!1,error:An};v=S.admission}catch(S){return{ok:!1,error:ve(S).message||An}}finally{s.current=!1,l(v)}try{let S;try{
S=(await Ut(er,{action:R0,admission:v},vK)).data}catch(C){S={error:ve(C).message}}let A=so(v,S?.admission)&&js(S,!0),w=S?.ok===!1&&(so(v,S.admission)&&typeof S.code=="string"&&!!S.code&&S.code!=="UNAV\
AILABLE"||S.error===`Unknown action '${R0}'.`);if(!so(v,kn(e)?.admission))return null;if(A){if(await r.cancelQueries({queryKey:gc}),!so(v,kn(e)?.admission))return null;r.setQueryData(gc,S)}if(A||w)e.storage.
set(sa,null);else{let C=S?.error||An;e.storage.set(sa,{admission:v,error:C}),S={...S,ok:!1,code:"UNAVAILABLE",error:C}}return d.refetch?.(),S}finally{l(S=>S===v?null:S)}},"start"),starting:f,unavailable:b,
confirmIdle:o(async()=>{let v=kn(e),S=await M0(r,v),A=kn(e);return s.current||Bp(S)?kK:v&&!hc(v,S)||A&&!hc(A,S)?A?.error||v?.error||An:js(S)?null:S.error},"confirmIdle"),updateBlock:b||(u?null:An)}}o(
Rp,"useInstall");function AK(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}o(AK,"nodeState");var _0=["firmware","devmode","devicecli","hardware"],SK=["profile","toolchain",..._0],EK={profile:"Create the hermretro profile",toolchain:"\
Install the game toolchain",firmware:"Update your Chromatic",devmode:"Activate Developer Mode",devicecli:"Install ModRetro's device software",hardware:"Turn on hardware tools"},Us={firmware:"firmwareD\
one",devmode:"devmodeDone"};function ia(e){let[t,n]=N(()=>({...qe(e,"setup",{})??{}}));return[t,o(s=>n(a=>{let l={...a,...s};return ke(e,"setup",l),l}),"update")]}o(ia,"useSetupMemory");function CK(e,t){
let n=t.data,r=e.engine??{};if(t.isError||n&&!n.ok)return"error";if(!n)return"checking";let s=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||s?"todo":"done"}o(CK,
"toolchainState");function aa({backend:e,status:t,doctor:n,memory:r}){let s=e==="ok"?t.data:null,a=s?.deps?.device_cli,l={profile:s?!s.profile||s.profile.is_studio&&s.profile.studio?.claude_login?.signed_in!==
!1?"done":"todo":"waiting",toolchain:s?AK(s.node).ok?CK(s,n):"blocked":"waiting",firmware:r.firmwareDone?"done":"todo",devmode:r.devmodeDone?"done":"todo",devicecli:a?a.state==="installed"||a.state===
"bundled"?"done":a.state==="unsupported"?"blocked":"todo":"waiting",hardware:s?s.hardware_enabled?"done":"todo":"waiting"};return SK.map(c=>({id:c,title:EK[c],hardware:_0.includes(c),manual:c in Us,state:l[c],
complete:l[c]==="done"}))}o(aa,"computeSteps");var Ws={profile:"Studio profile",toolchain:"Game toolchain",firmware:"Firmware",devmode:"Developer Mode",devicecli:"Device software",hardware:"Hardware t\
ools"};var KK=66e4;function NK(e,t){return e.id==="profile"&&!!t?.is_studio&&t.studio?.claude_login?.signed_in===!1}o(NK,"needsClaude");function BK(e){return e?.ok?e.claude_login?.via==="token"?"Claude is st\
ill not signed in: the studio's CLAUDE_CODE_OAUTH_TOKEN is used first, and it does not work.":"Claude is still not signed in.":e?.error||"The Claude sign-in did not finish."}o(BK,"signInError");function Mp({
canUseBackend:e,ready:t,scope:n,onSignedIn:r}){let[s,a]=N([]),l=L(null);pe(()=>(l.current={scope:n,onSignedIn:r},()=>{l.current=null}));let c=s.includes(n);return{working:c,disabled:c||!t,signIn:o(async()=>{
if(!e())return;let u=n;a(p=>[...p,u]);try{let p=await xt(hi,{},KK);if(p?.claude_login?.signed_in!==!0)throw new Error(BK(p));let h=l.current;if(h?.scope!==u)return;O.notify({kind:"success",message:"Si\
gned in to Claude"}),await h.onSignedIn()}catch(p){l.current?.scope===u&&O.notify({kind:"error",message:Ve(p,"sign in to Claude")})}finally{a(p=>p.filter(h=>h!==u))}},"signIn")}}o(Mp,"useClaudeSignIn");
function RK(e,t,n){return t?{text:n.working?"Waiting for the Claude sign-in…":`${Ws[e.id]} needs attention: Claude is not signed in.`,button:{disabled:n.disabled,onClick:o(()=>{n.signIn()},"onClick"),
children:"Sign in to Claude"}}:{text:`${Ws[e.id]} needs attention: ${e.title.toLowerCase()} again to keep building games.`,button:{onClick:o(()=>O.navigate(ts),"onClick"),children:"Repair"}}}o(RK,"ban\
nerParts");function Pp({step:e,profile:t,signIn:n}){let{text:r,button:s}=RK(e,NK(e,t),n);return m("div",{className:"cs-repair",role:"status",children:[i(D,{name:"warning",size:14}),i("span",{children:r}),
i(U,{...s,size:"sm",variant:"outline"})]})}o(Pp,"RepairBanner");var T0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var I0=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var qs="Restart Hermes to load the updated plugin.";function MK(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}o(MK,"requireAnswer");function xr({owner:e,route:t,revision:n}){return e===Ie()&&Mn(e,t,n)}o(xr,"bindingCurrent");function io(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}o(io,"repairable");async function D0(e,t,n={},r=6e4){let{route:s}=e,a=o(()=>xr(e),"current");if(!a())
throw new Error("The studio connection changed.");let l=s?await O.requestProfile(s,t,n,r):await O.request(t,n,r);if(!a())throw new Error("The studio connection changed.");return l}o(D0,"readAt");async function mt(e,t,n,r){
return MK(await D0(e,t,n,r))}o(mt,"requestAt");async function bc(e){return!!(await mt(e,Mt,{sync:!1,restart_only:!0})).restart_needed}o(bc,"restartNeeded");async function la(e){let t=jt.get(),n={owner:e,
revision:t,route:null},r;try{if(r=await mt(n,Xn),r.studio_route||["welcome","conflict"].includes(r.state))return{...n,data:r}}catch(c){if(!ve(c).notLoaded)throw c}let a=((typeof O.profileRoutes=="func\
tion"?await O.profileRoutes():[])??[]).filter(c=>!c?.connectionId||c.connectionId===(e.connectionId??"local")).sort((c,d)=>+(tt(d)===Te)-+(tt(c)===Te)),l=!1;for(let c of a){if(r&&tt(c)!==Te)continue;let d={
owner:e,revision:t,route:c},u;try{u=await mt(d,Xn)}catch(p){if(ve(p).notLoaded)continue;throw p}if(!(r&&u.installation!==r.installation)){if(u.studio_route||!r)return{...d,data:u,stale:!u.studio_route&&
tt(c)===Te};l||=u.session===r.session}}if(r)return{...n,data:r,stale:l};for(let c of[...a.filter(d=>tt(d)===Te),null,...a.filter(d=>tt(d)!==Te)]){let d={owner:e,revision:t,route:c};try{let u=await mt(
d,Mt,{sync:!1});if(u.plugin?.id==="hermretro"){let p=tt(c)??u.profile?.name??e.profile,h=a.find(f=>f.connectionId===(e.connectionId??"local")&&f.targetProfile===p&&f.profile===(c?.profile??e.profile));
return{...d,activationRoute:h,data:{state:"legacy",status:u}}}}catch(u){if(!ve(u).notLoaded)throw u}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}o(la,"readFirstRun");async function xc(e,t=!1){
let n=await la(Ie());if(!n.data.studio_route||n.data.session!==e)throw new Error("Reconnect to HermRetro to load models.");let r=await D0(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.
providers))throw new Error("Studio models are unavailable.");return r.providers}o(xc,"studioModels");var zo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},PK={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function O0(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}o(O0,"componentState");var G0={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function _p(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(a=>({id:a,...e.run.components[a]?.activity})),n=t.filter(a=>a.stage==="downloading");if(n.length){let a=o(u=>n.reduce((p,h)=>p+(h[u]??0),0),"sum"),l=a("bytes"),c=n.every(u=>u.total>0)?
a("total"):0,d=a("rate");return{label:"Downloading "+n.map(u=>zo[u.id]).join(" + "),detail:At(l)+(c?" / "+At(c):"")+(d?" · "+At(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(a=>a.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let s=G0[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?s:s+" "+zo[r.id]}}o(_p,"instal\
lActivity");function _K(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}o(_K,"statusLabel");function Tp({flow:e,onBuild:t}){
let[n,r]=N(!1),[s,a]=N(!1),[l,c]=N(""),d=L(null),{data:u,progress:p,retry:h}=e,f=Object.keys(zo).find(C=>O0(p,C)==="failed"),g=_p(p),b=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,x=e.state==="error"||e.state==="offline",y=_K(e,f,b,g);T(()=>{if(!n)return;let C=o(M=>{d.current?.contains(M.target)||r(!1)},"close");return document.addEventListener("pointerdown",
C),()=>document.removeEventListener("pointerdown",C)},[n]);let k=o(async C=>{a(!0),c("");try{await C(),e.reload()}catch(M){c(M.message)}finally{a(!1)}},"act"),v=o((C,M,E=!1)=>i("button",{type:"button",
disabled:s||E,onClick:o(()=>{k(M)},"onClick"),children:C},C),"action"),S=p?.state==="cancelled",A=f&&p.run.components[f].error,w=l||e.error||h&&(A||!S&&p.error);return e.state==="ready"&&t?i("button",
{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):m("div",{className:"cs-fr-install",ref:d,onKeyDown:o(C=>{C.key==="Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[
m("button",{className:"cs-fr-chip",type:"button","aria-label":y,"aria-expanded":n,"data-problem":!!(x||h),onClick:o(()=>r(!n),"onClick"),children:[i(D,{name:x||h?"warning":"cloud-download",size:14}),i(
"span",{role:"status",children:y}),i(D,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&m("section",{"aria-label":"Game tools",children:[g?.detail&&i("span",{children:g.detail}),i("progress",{max:100,
value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(zo).map(([C,M])=>{let E=O0(p,C);return m("div",{children:[M,i("span",{"data-state":E,children:E==="running"&&G0[p.run?.
components?.[C]?.activity?.stage]||PK[E]})]},C)}),w&&i("p",{role:"alert",children:w}),x?i("button",{type:"button",onClick:e.reload,children:"Check again"}):h?v(f&&!S?"Retry "+zo[f]:"Resume install",()=>e.
request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),io(u)&&v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}o(Tp,
"InstallStatus");var yc=["Downloading and checking the new version","Loading it into the hermretro profile","Refreshing this page"],ao="update",Sn="updatePending",TK=3e5;function sn(e,t,n,r){return e.route?O.requestProfile(
e.route,t,n,r):O.request(t,n,r)}o(sn,"requestOn");async function Ip(e){let t=e?.linked?null:e?.profile??null;if(!t)return null;let n=null;try{n=O.state.profile?.get?.()??null}catch{n=null}if(t===n)return{
route:null,profile:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function")return null;let s=(await O.profileRoutes().catch(()=>[])??[]).find(a=>tt(a)===t);return s?{route:s,profile:t}:
null}o(Ip,"installTarget");async function vc(e=!1){let t=Ie(),n=bt();if(n)return{route:n.route,profile:Te,owner:t};if(typeof O.profileRoutes!="function"||typeof O.requestProfile!="function"){if(e)throw new Error(
"this Hermes cannot reach the hermretro profile from here");return null}let s=(await O.profileRoutes()??[]).find(a=>tt(a)===Te&&(a.connectionId??"local")===(t.connectionId??"local"));if(s)return{route:s,
profile:Te,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}o(vc,"studioReloadTarget");var IK=new Set(["starting","working","waiting","streaming"]);async function En(e){
if(!e)return[];let t=await sn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>IK.has(n?.status)).
map(n=>String(n.title||n.preview||"a chat").trim())}o(En,"busyChats");function $s(e,t="update"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. Yo\
u can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?"…":""}). You can ${t} when they finish.`}o($s,"busySentence");function L0(e){return(Array.isArray(e?.plugins)?
e.plugins:[]).find(n=>n?.name===Y||n?.key===Y)??null}o(L0,"pluginRow");async function wc(){let e=globalThis.window?.hermesDesktop?.reconcileDesktopPlugins;if(typeof e!="function")return!1;try{return await e(),
!0}catch{return!1}}o(wc,"refreshDesktopHalf");async function DK(e){if(e.owner&&e.owner!==Ie())return!1;let t=e.route;if(!t?.connectionId){let s=e.owner;if(!s||typeof O.profileRoutes!="function")return!1;
let a=tt(t)??e.profile??s.profile;if(t=(await O.profileRoutes())?.find(c=>c.connectionId===(s.connectionId??"local")&&tt(c)===a),!t||s!==Ie())return!1}let n=o(s=>O.requestProfile(t,"plugins.manage",{action:"\
toggle",name:Y,enable:s},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let s=0;s<2&&!r?.ok;s+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro could not be switched bac\
k on in the hermretro profile.");return!!r.gateway_reloaded&&!r.restart_required}o(DK,"reloadStudio");async function F0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:s=o(()=>{},"onWaiting"),
waitMs:a=2e3,checkTries:l=5}){if(e&&t.profile===Te&&e.profile!==Te){let d=await r();if(d)return{ok:!1,error:d};let u;try{u=await sn(e,Da,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.
ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??"no answer"})`}}for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check\
 whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;u&&s(u),await new Promise(p=>globalThis.setTimeout(p,a))}s(null);let c=await r();if(c)return{ok:!1,error:c};try{
return{ok:!0,reloaded:await DK(t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}o(F0,"loadIntoStudio");async function kc({install:e,studio:t,options:n={},resume:r=!1,busy:s=o(async()=>[],"busy"),
confirmInstallIdle:a,onStep:l=o(()=>{},"onStep"),onWaiting:c=o(()=>{},"onWaiting"),installed:d=o(()=>{},"installed"),refused:u=o(()=>{},"refused"),remember:p=o(()=>{},"remember"),waitMs:h=2e3,checkTries:f=5}){
let g;try{g=await s()}catch(v){return{kind:"failed",error:`Could not check whether a game is being built (${String(v?.message??v)})`}}if(g.length)return{kind:"busy",chats:g};let b=await a();if(b)return{
kind:"failed",error:b};l(0),d();let x=o(v=>(r||u(),v),"refuse"),y;try{y=await sn(e,"plugins.manage",{action:"update",name:Y,...n},TK)}catch(v){let S=String(v?.message??v??"The update did not finish.");
return typeof v?.code=="number"?x({kind:"failed",error:S}):{kind:"partial",error:`Hermes's answer was lost (${S}), so the update may not have finished`}}if(y?.scan_blocked){let v=Array.isArray(y.scan_findings)?
y.scan_findings:[];return x(y.scan_verdict==="caution"&&!n.force?{kind:"review",findings:v,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${y.scan_verdict??
"blocked"}).`})}if(y?.consent_required)return x(n.accept_capabilities?{kind:"failed",error:y.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(y.delta_lines)?y.
delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!y?.ok)return x({kind:"failed",error:y?.error??"The update did not finish."});if(y.unchanged&&!r)return x({kind:"current"});let k=!!y.restart_required;
if(l(1),t&&t.profile!==e.profile){let v=await F0({install:e,studio:t,busy:s,confirmInstallIdle:a,onWaiting:c,waitMs:h,checkTries:f});if(!v.ok)return{kind:"partial",error:v.error};k=!v.reloaded||k}return l(
2),p({result:"updated",restart:k,at:Date.now()}),{kind:"updated",restart:k,pageRefreshed:await wc()}}o(kc,"runUpdate");async function Ac({install:e,studio:t,busy:n=o(async()=>[],"busy"),confirmInstallIdle:r,
loadedNow:s=o(()=>{},"loadedNow"),onWaiting:a,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check whether a game is being built (${String(p?.message??p)}\
)`}}if(d.length)return{kind:"busy",chats:d};let u=await F0({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:a,waitMs:l,checkTries:c});return u.ok?u.reloaded?(s(),{kind:"reloaded",pageRefreshed:await wc()}):
{kind:"restart"}:{kind:"failed",error:u.error}}o(Ac,"runReload");async function OK(e){let{status:t}=e.data,n=tt(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Te)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(qs);let s={profile:n,route:r},a=await Ac({install:null,studio:s,busy:o(()=>En(s),"busy"),loadedNow:o(()=>{if(!xr(e))throw new Error("The studio\
 connection changed.")},"loadedNow"),confirmInstallIdle:o(async()=>{let l=await mt({...e,route:r},er,{action:"status"});return js(l)?l.install.state==="running"||l.install.elsewhere||l.install.worker_left?
"The game tools are being installed.":null:An},"confirmInstallIdle")});if(a.kind==="busy")throw new Error($s(a.chats,"reload"));if(a.kind==="failed")throw new Error(a.error);if(a.kind==="restart")throw new Error(
qs)}o(OK,"activate");function z0({binding:e,reload:t}){let[n,r]=N(!1),[s,a]=N(""),l=o(async()=>{r(!0);try{await OK(e),xr(e)&&t()}catch(c){xr(e)&&a(c.message)}finally{r(!1)}},"load");return m("section",
{className:"cs-fr-state",children:[i("h2",{children:"Load the current HermRetro plugin"}),s&&i("p",{role:"alert",children:s}),e?.data.status.restart_needed&&i("button",{disabled:n,onClick:l,children:"\
Load updated plugin"}),i("button",{disabled:n,onClick:o(()=>O.navigate(ns),"onClick"),children:"Open plugin settings"}),i("button",{disabled:n,onClick:t,children:"Check again"})]})}o(z0,"LegacyGateway");var Sc=o(e=>"pendingProviderDefault:"+e,"key");function j0(e,t,n,r,s){let a=qe(e,Sc(t));if(a?.visit===n&&a.localOnly===s&&JSON.stringify(a.pick)===JSON.stringify(r))return a.id;let l=Date.now().toString(
36)+"-"+Math.random().toString(36).slice(2),c={visit:n,id:l,pick:r,localOnly:s,before:qe(e,"buildModel")};if(!ke(e,Sc(t),c))throw new Error("Could not save model preferences.");return l}o(j0,"stagePre\
ference");function lo(e,{session:t,provider_finish:n}){if(!e||!t||!n)return;let r=qe(e,Sc(t));!r||r.visit!==n.visit||r.id!==n.id||(JSON.stringify(qe(e,"buildModel"))===JSON.stringify(r.before)&&tp(e,r.
pick),ke(e,Sc(t),null))}o(lo,"reconcilePreference");function yr({id:e,label:t}){let n=Al(e);return n?m("span",{className:"cs-fr-logo","aria-hidden":!0,children:[i("img",{alt:"",src:n.light}),i("img",{alt:"",src:n.dark})]}):i("b",{"aria-hidden":!0,children:t.
slice(0,1)})}o(yr,"ProviderLogo");function U0({connections:e,models:t,save:n,refresh:r,back:s,localOnly:a}){let[l,c]=N(null),d=e.map(v=>({...v,studio:cs(t,v.provider)})).filter(v=>v.studio?.authenticated&&v.studio.models?.length),u=l?
d.find(v=>v.provider===l.provider):d[0],p=u?.studio,h=l?p?.models.includes(l.model)?l.model:"":p?.models[0],f=p?.capabilities?.[h],g=!h||Qr(f)?[]:Vr(f),b=l?.effort??"",x=h&&(!b||g.some(([v])=>v===b)),
y=o(()=>{if(!x)return;let v={provider:u.provider,model:h,...b?{effort:b}:{}};c(v),n(v)},"submit"),k=o(v=>{let S=d.find(A=>A.provider===v);c({provider:v,model:S.studio.models[0]})},"chooseProvider");return m(
We,{children:[i("h2",{children:"Model defaults"}),d.length?m(We,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:u?.provider??"",onChange:v=>k(v.target.value),children:[
!u&&i("option",{disabled:!0,value:"",children:"Choose a provider"}),d.map(v=>m("option",{value:v.provider,children:[v.label," · ",v.profile]},v.provider))]})]}),p&&m("label",{className:"cs-fr-field",
children:["Default model",m("select",{value:h,onChange:v=>c({provider:u.provider,model:v.target.value}),children:[!h&&i("option",{disabled:!0,value:"",children:"Choose a model"}),p.models.map(v=>i("op\
tion",{value:v,children:_s(v)},v))]})]}),!!h&&(!!g.length||!x)&&m("div",{className:"cs-fr-field",children:["Reasoning level",i("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-effor\
ts",children:[["","Default"],...g].map(([v,S])=>i("button",{"aria-pressed":v===b,onClick:()=>c({provider:u.provider,model:h,effort:v}),children:S},v))})]})]}):i("p",{role:"status",children:"No studio \
models available"}),m("div",{className:"cs-fr-actions",children:[i("button",{onClick:s,children:"Back"}),i("button",{onClick:r,children:"Refresh models"}),i("button",{onClick:()=>n(null),children:"Ski\
p for now"}),!!d.length&&i("button",{className:"cs-fr-primary",disabled:!x,onClick:y,children:a?"Use for new games":"Save defaults"})]})]})}o(U0,"ProviderDefaults");var Hs={api_key:"API key",token:"API token",shared_oauth:"Shared sign-in",sign_in:"Browser sign-in",unavailable:"Unavailable",plugin:"Hermes plugin",native:"Hermes sign-in",local:"Local",browser_key:"\
Browser key",external_process:"External sign-in",aws_sdk:"AWS identity",vertex:"Google identity",oauth_device_code:"Device code",oauth_external:"Account",oauth_minimax:"Device code"},Dp=o(e=>`${Hs[e.kind]}\
 · ${e.profile}`,"sourceLabel"),Ys=o((e,t)=>e.length?["Import",t.length||null,t.length===1?"provider":"providers"].filter(Boolean).join(" "):"Continue","importLabel"),W0=o((e,t)=>{Promise.resolve().then(
()=>e("skip_providers",{visit:t})).catch(()=>{})},"leave");function Ec({ctx:e,request:t,restartNeeded:n,onDone:r,ready:s=!0,skipOnLeave:a=!1}){let[l,c]=N(null),[d,u]=N({}),[p,h]=N({}),[f,g]=N(null),[b,
x]=N(null),[y,k]=N(""),[v,S]=N(""),[A,w]=N(!1),[C,M]=N(0),[E,B]=N(null),[K,G]=N(!1),[_,P]=N(!1),R=L(null);T(()=>{if(!s)return;let z=!0;return c(null),g(null),u({}),h({}),k(""),B(null),S(""),G(!1),P(!1),
n().then($=>{if($)throw new Error(qs);return z&&t("manage_providers")}).then($=>{if($){if(!$.visit)throw new Error(qs);if(!z){a&&W0(t,$.visit);return}return lo(e,$),R.current=$.visit,G(!0),t("discover\
_providers",{visit:$.visit,connections:!0}).then(q=>{z&&(Array.isArray(q.connections)&&g({...q,session:$.session}),x(q.model_revision),c(q.providers))})}}).catch($=>{z&&S($.message)}),()=>{z=!1,a&&R.current&&
W0(t,R.current),R.current=null}},[t,C,s]);let I=o(z=>z.sources.find($=>$.id===p[z.provider])??z.sources.find($=>$.kind!=="unavailable")??z.sources[0],"sourceFor"),F=(l??[]).filter(z=>d[z.provider]).map(
I).filter(z=>z.kind!=="unavailable"),j=F.flatMap(z=>z.models.map($=>({source:z.id,model:$}))),H=j.find(z=>JSON.stringify(z)===y),J=o(async z=>{let $=R.current;if($){w(!0),S("");try{z==="skip_providers"?
await t(z,{visit:$}):await t(z,{visit:$,source:E?.source,sources:F.map(q=>q.id),default_model:H?{...H,revision:b}:null},z==="provider_sign_in"?315e3:void 0),R.current===$&&(R.current=null,G(!1)),r()}catch(q){
S(q.message),B(q.code==="SIGN_IN_REQUIRED"?q:null),q.code==="PROVIDERS_REOPENED"&&P(!0)}finally{w(!1)}}},"perform"),Q=o(()=>{B(null),_||S("")},"revise");return{rows:l,picked:d,model:y,setModel:k,error:v,
busy:A,login:E,opened:K,sourceFor:I,selected:F,opts:j,choice:H,perform:J,inventory:f,visit:R,request:t,onDone:r,toggle:o(z=>{Q(),u({...d,[z]:!d[z]})},"toggle"),pickSource:o((z,$)=>{Q(),h({...p,[z]:$})},
"pickSource"),reload:o(()=>{Q(),M(z=>z+1)},"reload")}}o(Ec,"useProviderPicker");var Op="claude-subscription-directsdk-experimental",Lp=o(e=>Hs[e.method]??Hs[e.kind]??"Hermes","label"),Fp=o(e=>[e.profile,e.account].filter(Boolean).join(" · "),"profileLabel"),q0=o(e=>["api_key","t\
oken","browser_key"].includes(e.method),"keyMethod"),GK=o(e=>q0(e)?"keys":e.method==="local"?"custom-endpoints":"accounts","menu");function Cc(e){let t=e.method==="shared_oauth"?"default":Y;O.navigate(
_a(GK(e),t,tn()))}o(Cc,"openProvider");function $0(e,t){return e.sources.find(n=>n.id===t[e.provider])??e.sources.find(n=>n.kind!=="unavailable")??e.sources[0]}o($0,"sourceFor");function LK({rows:e,selected:t,
sources:n,change:r,warnings:s}){let[a,l]=N(""),c=e.filter(d=>d.label.toLowerCase().includes(a.trim().toLowerCase()));return m(We,{children:[m("div",{className:"cs-fr-list-head",children:[i("h2",{children:"\
Import providers"}),m("span",{children:[e.length," found"]})]}),e.length>6&&i("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:a,onChange:d=>l(d.target.value)}),
i("div",{className:"cs-fr-list",children:c.map(d=>{let u=$0(d,{...n,...t}),p=t[d.provider]===u.id;return m("div",{className:"cs-fr-row cs-fr-select","data-picked":p||void 0,children:[i("button",{type:"\
button","aria-pressed":p,"aria-label":(p?"Remove ":"Add ")+d.label,disabled:u.kind==="unavailable",onClick:()=>r(d,p?null:u.id),children:p?"✓":"+"}),i(yr,{id:d.provider,label:d.label}),m("div",{children:[
i("strong",{children:d.label}),u.plugin&&i("small",{children:u.plugin})]}),d.sources.length===1?i("small",{children:Fp(u)}):i("select",{"aria-label":"Source for "+d.label,value:u.id,onChange:h=>r(d,h.
target.value,!0),children:d.sources.map(h=>m("option",{value:h.id,children:[Fp(h)," · ",Lp(h)]},h.id))}),i("small",{title:u.reason||void 0,children:u.kind==="unavailable"?u.reason:Lp(u)})]},d.provider)})}),
!c.length&&i("p",{role:"status",children:e.length?"No matching providers":"No provider connections found"}),!!s.length&&m("p",{role:"alert",children:["Could not scan ",s.join(", ")]})]})}o(LK,"Selecti\
on");function Gp({row:e,action:t,skip:n,status:r,retry:s}){return m("div",{className:"cs-fr-row cs-fr-act",children:[i(yr,{id:e.provider,label:e.label}),m("div",{children:[i("strong",{children:e.label}),
i("small",{children:[Lp(e),Fp(e)].join(" · ")}),r&&i("small",{role:"status",children:r})]}),m("span",{children:[t&&i("button",{type:"button",onClick:t.run,children:t.label}),s&&i("button",{type:"butt\
on",onClick:s,children:"Check again"}),n&&i("button",{type:"button",onClick:n,children:"Skip"})]})]})}o(Gp,"Account");function Kc({ctx:e,picker:t,read:n,settings:r}){let{inventory:s,request:a,visit:l,
onDone:c,perform:d}=t,u=ze(),p="providerSelection:"+s.session,[h,f]=N(s),[g,b]=N(()=>qe(e,p,{})??{}),[x,y]=N({}),[k,v]=N(s.connections.length&&!Object.keys(g).length?"accounts":"select"),[S,A]=N([]),[
w,C]=N(null),[M,E]=N([]),[B,K]=N(!1),[G,_]=N(!1),[P,R]=N(""),I=L(!1),[F,j]=N(0),H=l.current,J=o(()=>l.current===H&&!!H,"current"),Q=o((V,ne={},X)=>{if(!J())throw new Error("Provider setup changed.");return a(
V,{visit:H,connections:!0,...ne},X)},"call"),z=o(async V=>{if(!(I.current||!J())){I.current=!0,_(!0),R("");try{await V()}catch(ne){J()&&R(ne.message)}finally{I.current=!1,_(!1)}}},"run"),$=h.providers,
q=$.map(V=>({...V,...$0(V,{...x,...g})})).filter(V=>V.id===g[V.provider]&&V.kind!=="unavailable"),se=o((V,ne,X=!1)=>{X&&y({...x,[V.provider]:ne});let re={...g};ne&&(!X||g[V.provider])?re[V.provider]=ne:
delete re[V.provider],b(re),ke(e,p,re)},"change"),le=o(async()=>{let V=await Q("discover_providers");return J()&&f(V),V},"scan"),oe=o(async(V=!1)=>{let ne=await xc(s.session,V);return J()&&(E(ne),j(X=>X+
1)),ne},"catalog");T(()=>{k==="accounts"&&z(()=>oe())},[]),T(()=>{if(!F||G||k!=="defaults"&&k!=="accounts")return;let V=!0,ne=setTimeout(async()=>{if(!(!J()||I.current))try{let X=await xc(s.session);V&&
J()&&!I.current&&E(X)}catch{}},5e3);return()=>{V=!1,clearTimeout(ne)}},[F,G,k,H]);let xe=o(async V=>{try{let ne=Ie(),X=V?j0(e,s.session,H,V,B):null,re=await Q("finish_providers",{preference_id:X,default_model:V&&
!B?{provider:V.provider,model:V.model,revision:h.model_revision}:null});J()&&X&&lo(e,{session:s.session,provider_finish:{visit:H,id:X}}),J()&&re.provider_ids&&vi(ne,re.provider_ids)}catch(ne){throw V&&
ne.code==="IMPORT_CONFLICT"&&K(!0),ne}J()&&(ke(e,p,{}),l.current=null,u.invalidateQueries({queryKey:[Y,"models"]}),c())},"done"),ge=o(async(V,ne=!1)=>{if(["native","existing"].includes(V.kind)&&(ne&&V.
plugin===Op&&await n(hi,{},66e4),!cs(await oe(V.kind==="native"),V.provider)?.authenticated))throw new Error("Sign in to "+V.label+" in HermRetro.");let X=ne&&V.kind==="sign_in"?"provider_sign_in":"im\
port_providers";await Q(X,{sources:[V.id],source:V.id,stage:!0,source_profile:V.profile,studio_provider:V.provider},ne?315e3:void 0),J()&&(b(re=>{let ae={...re};return delete ae[V.provider],ke(e,p,ae),
ae}),f(re=>({...re,connections:[...re.connections.filter(ae=>ae.provider!==V.provider),V]})),A(re=>re.filter(ae=>ae.id!==V.id)))},"connect"),W=o(async()=>{let[V,ne]=await Promise.allSettled([Q("discov\
er_providers"),xc(s.session,!0)]);if(J()){if(V.status==="rejected")throw V.reason;if(f(V.value),K(!1),v("defaults"),E(ne.status==="fulfilled"?ne.value:[]),ne.status==="rejected")throw ne.reason;j(X=>X+
1)}},"defaults"),Z=o(async()=>{if(!q.length)return xe();v("connect"),A(q);let V=[];for(let ne of q)if(!["plugin","native","sign_in"].includes(ne.kind))try{await ge(ne)}catch(X){V.push(ne.label+" · "+
X.message)}V.length?R(V.join(" ")):q.some(ne=>["plugin","native","sign_in"].includes(ne.kind))?await le():await W()},"start"),de=o(async V=>{await Q("enable_provider_plugin",{sources:[V.id]},24e4);let ne=await le();
if(C(null),!J())return;let X={...g},re=!1,ae=S.map(fe=>{if(fe.kind!=="plugin")return fe;let He=ne.providers.find(je=>je.provider===fe.provider)?.sources??[];if(fe!==V&&He.some(je=>je.id===fe.id))return fe;
let Pe=He.filter(je=>fe.plugin_source&&je.plugin_source===fe.plugin_source);return Pe.length!==1||["plugin","unavailable"].includes(Pe[0].kind)?(delete X[fe.provider],re=!0,fe):(X[fe.provider]=Pe[0].id,
{...fe,...Pe[0]})});if(b(X),ke(e,p,X),re)throw v("select"),new Error("Review the changed provider connections.");A(ae)},"enable"),Ee=o(V=>{if(V.kind==="existing")return{label:"Check again",run:o(()=>z(
()=>ge(V)),"run")};if(V.kind==="plugin")return{label:"Enable plugin",run:o(()=>C(V),"run")};if(V.kind==="native"&&V.plugin!==Op)return{label:"Open Hermes",run:o(()=>Cc(V),"run")};let ne=["native","sig\
n_in"].includes(V.kind);return{label:ne?"Sign in":"Import",run:o(()=>z(()=>ge(V,ne)),"run")}},"actionFor"),we=o(()=>{ke(e,p,{}),d("skip_providers")},"skip");return m("section",{className:"cs-fr-provid\
ers","aria-label":"Model providers",onKeyDown:V=>{V.key!=="Escape"&&V.stopPropagation()},children:[i("fieldset",{disabled:G||t.busy||!J(),children:w?m(We,{children:[i("h2",{children:"Enable provider p\
lugin?"}),m("div",{className:"cs-fr-one",children:[i(yr,{id:w.provider,label:w.label}),m("div",{children:[i("strong",{children:w.plugin}),m("small",{children:[w.profile," → HermRetro"]})]})]}),m("di\
v",{className:"cs-fr-actions",children:[i("button",{onClick:()=>C(null),children:"Cancel"}),i("button",{className:"cs-fr-primary",onClick:()=>z(()=>de(w)),children:"Enable in HermRetro"})]})]}):k==="s\
elect"?m(We,{children:[i(LK,{rows:$,sources:x,warnings:h.skipped_profiles??[],selected:g,change:se}),m("div",{className:"cs-fr-actions",children:[i("button",{className:"cs-fr-primary",disabled:!!$.length&&
!q.length,onClick:()=>z(Z),children:Ys($,q)}),i("button",{onClick:()=>z(le),children:"Refresh"}),i("button",{onClick:()=>Cc({}),children:"Hermes Accounts"}),h.connections.length?i("button",{onClick:()=>v(
"accounts"),children:"Back"}):i("button",{onClick:we,children:r?"Close":"Skip for now"})]})]}):k==="connect"?m(We,{children:[i("h2",{children:"Connect providers"}),m("div",{className:"cs-fr-list",children:[
h.connections.filter(V=>!S.some(ne=>ne.provider===V.provider)).map(V=>i(Gp,{row:V,status:"Imported"},V.provider)),S.map(V=>i(Gp,{row:V,action:Ee(V),retry:V.kind==="native"?()=>z(()=>ge(V)):null,skip:()=>{
se(V,null),A(S.filter(ne=>ne!==V))}},V.id))]}),m("div",{className:"cs-fr-actions",children:[i("button",{onClick:()=>v("select"),children:"Back"}),i("button",{className:"cs-fr-primary",disabled:!!S.length,
onClick:()=>z(W),children:"Choose defaults"}),i("button",{onClick:()=>z(()=>xe()),children:"Finish later"}),P&&i("button",{onClick:()=>Cc(S[0]??{}),children:"Hermes Accounts"})]})]}):k==="accounts"?m(
We,{children:[i("h2",{children:"Model providers"}),i("div",{className:"cs-fr-list",children:h.connections.map(V=>{let X=cs(M,V.provider)?.authenticated?"Connected":"Check connection",re=o(()=>V.plugin===
Op?z(async()=>{await n(hi,{},66e4),await oe(!0)}):Cc(V),"reconnect");return i(Gp,{row:V,status:X,action:{label:q0(V)?"Manage key":V.method==="local"?"Manage endpoint":"Sign in again",run:re}},V.provider)})}),
m("div",{className:"cs-fr-actions",children:[i("button",{onClick:()=>v("select"),children:"Import providers"}),i("button",{onClick:()=>z(()=>oe(!0)),children:"Refresh"}),i("button",{className:"cs-fr-p\
rimary",onClick:()=>z(W),children:"Choose defaults"}),i("button",{onClick:()=>z(()=>xe()),children:r?"Done":"Continue"})]})]}):i(U0,{localOnly:B,connections:h.connections,models:M,save:V=>z(()=>xe(V)),
refresh:()=>z(()=>oe(!0)),back:()=>v(h.connections.length?"accounts":"select")})}),G&&i("small",{role:"status",children:"Checking providers…"}),(P||t.error)&&i("p",{role:"alert",children:P||t.error}),
P&&i("button",{disabled:G,onClick:t.reload,children:"Rescan providers"})]})}o(Kc,"ProviderConnections");function Nc({ctx:e,request:t,read:n,restartNeeded:r,onDone:s,skipOnLeave:a}){yn(n);let[l,c]=N(""),d=Ec({ctx:e,request:t,restartNeeded:r,onDone:s,skipOnLeave:a});if(d.inventory)return i(Kc,{picker:d,ctx:e,
read:n,settings:a});let{rows:u,picked:p,model:h,setModel:f,error:g,busy:b,login:x,sourceFor:y,selected:k,opts:v,choice:S,perform:A,toggle:w,pickSource:C,reload:M,opened:E}=d,B=(u??[]).filter(K=>K.label.
toLowerCase().includes(l.trim().toLowerCase()));return m("section",{className:"cs-fr-providers","aria-label":"Model providers",children:[m("div",{className:"cs-fr-list-head",children:[i("h2",{children:"\
Model providers"}),u&&i("span",{children:`${u.length} found`})]}),u?.length>6&&i("input",{type:"search",placeholder:"Find a provider…","aria-label":"Find a provider",value:l,onChange:o(K=>c(K.target.
value),"onChange")}),i("div",{className:"cs-fr-list",children:B.map(K=>{let G=y(K),_=!!p[K.provider];return m("div",{className:"cs-fr-row","data-picked":_||void 0,children:[i(yr,{id:K.provider,label:K.
label}),m("div",{children:[i("strong",{children:K.label}),K.sources.length>1?i("select",{"aria-label":`Source for ${K.label}`,disabled:b,value:G.id,onChange:o(P=>C(K.provider,P.target.value),"onChange"),
children:K.sources.map(P=>i("option",{value:P.id,children:P.profile},P.id))}):i("small",{children:G.profile})]}),i("small",{title:G.reason||void 0,children:Hs[G.kind]}),i("button",{type:"button",disabled:b||
G.kind==="unavailable","aria-label":`${_?"Remove":"Add"} ${K.label}`,"aria-pressed":_,onClick:o(()=>w(K.provider),"onClick"),children:G.kind==="unavailable"?"–":_?"✓":"+"})]},K.provider)})}),u&&!B.
length&&i("p",{children:u.length?"No matching providers":"No provider connections found"}),!u&&!g&&i("p",{role:"status",children:"Finding providers…"}),!!v.length&&m("label",{className:"cs-fr-model",
children:["Default model",m("select",{value:S?h:"",disabled:b,onChange:o(K=>f(K.target.value),"onChange"),children:[i("option",{value:"",children:"Choose a model"}),...v.map(K=>i("option",{value:JSON.
stringify(K),children:K.model},JSON.stringify(K)))]})]}),g&&i("p",{role:"alert",children:g}),m("div",{className:"cs-fr-actions",children:[x?.browser&&i("button",{type:"button",disabled:b||!E,onClick:o(
()=>{A("provider_sign_in")},"onClick"),children:"Sign in"}),u&&i("button",{type:"button",className:"cs-fr-primary",disabled:b||!E||u.length>0&&!k.length,onClick:o(()=>{A("import_providers")},"onClick"),
children:Ys(u,k)}),g&&i("button",{type:"button",disabled:b,onClick:M,children:"Refresh"}),i("button",{type:"button",disabled:b||!E,onClick:o(()=>{A("skip_providers")},"onClick"),children:"Skip for now"})]})]})}
o(Nc,"ProviderPicker");var jo=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
max-height:30vh}}`;var FK=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."],["Model providers","Choose connections from your other Hermes profiles, or skip this step."]],H0={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connect\
ing to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profile already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function zK({
manifest:e,blocker:t,begin:n,busy:r}){return m("div",{className:"cs-fr-intro",children:[...FK.map(([s,a])=>m("section",{children:[i("h2",{children:s}),i("p",{children:a})]},s)),m("div",{className:"cs-\
fr-spec",children:[t?i("span",{role:"alert",children:t.error}):e&&i("span",{children:`${At(e.bytes,{approx:!0})} download · ${At(e.disk_bytes,{approx:!0})} on disk`}),i("button",{className:"cs-fr-pri\
mary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}o(zK,"Welcome");function zp({flow:e,ctx:t}){let[n,r]=N(!1),[s,a]=N(""),l=o(async b=>{if(!n){r(!0),a("");try{await b(),e.reload()}catch(x){
a(x.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=_p(u),h=u?.run?.staged?p?.percent??null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,f=u?.active?.length?u.active:u?.
current?[u.current]:[],g=c==="installing";return c==="checking"?m("main",{className:"cs-fr","data-scene":c,children:[i("style",{children:jo}),i(Xe,{quiet:!0,children:H0.checking})]}):m("main",{className:"\
cs-fr","data-scene":c,style:g&&h!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,h))/100)}:void 0,children:[i("style",{children:jo}),i(Br,{id:"platformer"}),m("div",{className:"cs-fr-manua\
l",children:[m("h1",{className:"cs-fr-title",children:["Setup ",i("span",{role:"img","aria-label":"HermRetro",style:{maskImage:`url("${I0}")`}})]}),m("div",{className:"cs-fr-columns",children:[i("img",
{src:T0,alt:"",className:"cs-fr-cart"}),c==="welcome"?i(zK,{manifest:d.manifest,blocker:d.blocker,busy:n,begin:o(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?i(z0,{binding:e.binding,reload:e.
reload}):g&&d.provider_decision==="pending"?i(Nc,{ctx:t,request:e.request,read:e.read,restartNeeded:e.restartNeeded,onDone:e.reload},d.session):m("section",{className:"cs-fr-state",children:[i("h2",{role:"\
status",children:H0[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||s)&&i("p",{role:"alert",children:s||e.error}),g&&!e.retry&&i("p",{children:u?.state==="done"?"Verifying your studio…":"Pr\
eparing your game tools…"}),io(d)&&i("button",{disabled:n,onClick:o(()=>l(()=>e.request("repair_profile",{},24e4)),"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&i("butto\
n",{disabled:n,onClick:o(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(c)&&i("button",{onClick:e.reload,children:"Check again"})]})]}),s&&c!=="error"&&
i("p",{role:"alert",children:s}),g&&e.error&&m("footer",{className:"cs-fr-progress",children:[i("div",{role:"alert",children:e.error}),i("button",{type:"button",onClick:e.reload,children:"Check again"})]}),
g&&u&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[i("span",{role:"status",children:e.retry?u.state==="cancelled"?"Paused":u.error||"Installation paused":p?p.label:f.length?`Ins\
talling ${f.map(b=>zo[b]??b).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),i("b",{children:p?.detail??(h===null?"":`${h}%`)}),i("progress",{max:100,value:h??void 0,"a\
ria-label":p?.label??"Game tools installed"})]}),e.retry?i("button",{disabled:n,onClick:o(()=>l(()=>e.request("retry_install")),"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.
operation&&i("button",{disabled:n||!!u.cancel_requested_at,onClick:o(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}o(zp,"FirstRunScreen");var jK=new Set(["failed","cancelled","interrupted"]),Y0="Restart Hermes to finish.",Vs=o(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),UK={state:"checking"},Qs=null;function Js(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}o(Js,"canDraft");function Bc(e,t,n){let r=!!(Js(
t)&&t.studio_route&&t.build_ready&&!Vs(t)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(n));return r&&vi(e,t.provider_ids),{buildReady:r,arrived:r}}o(Bc,"buildAccess");function Rc(e,t){return!!(e?.
operation&&e.operation===t.operation&&e.installation===t.installation&&e.session===t.session)}o(Rc,"sameOperation");function WK(e,t,n){if(Vs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&
Object.assign(n,{operation:e.operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>
0?(n.remaining--,100):500}o(WK,"nextDelay");function jp(e){let t=ce(O.state.gateway),n=ce(jt),r=ce(za),s=L(null),[a,l]=N(null),[c,d]=N(0),u=Me(()=>d(C=>C+1),[]),p=Me(async(C,M={},E)=>{let B=s.current;
if(!B||B.owner!==r)throw new Error("Reconnect to the current studio.");let{session:K,operation:G,snapshot:_}=B.data;if(C==="maintain"&&(!B.data.studio_route||!B.data.completed||(await En(B)).length))throw Object.
assign(new Error("The studio is in use."),{code:"STUDIO_BUSY"});return mt(B,Xn,{session:K,operation:G,snapshot:_,...M,action:C},E)},[r]),h=Me(async()=>{if(s.current?.owner!==r)throw new Error("Reconne\
ct to the current studio.");return bc(s.current)},[r]),f=L(null),g=L(null),b=L(null),x=L({}),y=L(null);T(()=>{let C=o(()=>{y.current=s.current?.data},"online"),M=o(()=>{y.current=null},"offline");return window.
addEventListener("online",C),window.addEventListener("offline",M),()=>{window.removeEventListener("online",C),window.removeEventListener("offline",M)}},[]),T(()=>{let C=!0,M,E,B=!1,K=!1,G="",_=o(H=>{if(C){
if(H.state==="ready"){let J=JSON.stringify([r,n,H.arrived??!1,H.data]);if(J===G)return;G=J}else G="";l({owner:r,revision:n,...H})}},"publish"),P=o(H=>{C&&(clearTimeout(M),K=H===3e4,M=setTimeout(j,H))},
"later"),R=o(()=>{if(C){if(document.visibilityState==="hidden"){K&&(clearTimeout(M),B=!0);return}B&&(B=!1,P(0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",R);function I(H){
vi(r,H.provider_ids),Qs={owner:r,revision:n,data:H},_({data:H,state:"ready",arrived:!!(H.session&&f.current===H.session)}),typeof document<"u"&&document.visibilityState==="hidden"?B=!0:P(3e4)}o(I,"rea\
dy");async function F(H,J){let z=await p(J?"verify_build":"verify");if(C){if(z?.studio_route&&xr(H)&&Rc(H.data,z)&&H.data.snapshot===z.snapshot&&!Vs(z)){if(!J&&z.completed&&z.state==="ready"){s.current=
{...H,data:z},I(z);return}if(J?.state==="running"&&z.build_ready&&z.state==="installing"){s.current={...H,data:z},_({data:z,state:z.state,progress:J,...Bc(r,z)}),P(500);return}}P(0)}}o(F,"verify");async function j(){
K=!1;let H=!1,J=!1;try{let Q=E?{...E,data:await mt(E,Xn)}:await la(r);if(!C)return;s.current=Q;let z=Q.data;if(Rc(y.current,z)||(y.current=null),lo(e,z),E){let Z=E.data;if(Q.data.installation===Z.installation&&
Q.data.state===Z.state&&Q.data.snapshot===Z.snapshot&&Q.data.studio_route===Z.studio_route&&Q.data.session===Z.session&&Q.data.operation===Z.operation){_({state:"error",data:z,...Bc(r,z),error:E.problem||
"Studio verification could not be confirmed."}),P(4e3);return}E=null}let $=z.state;if(($!=="ready"||!z.studio_route)&&(Qs=null),$==="ready"&&z.studio_route){I(z);return}if(["welcome","conflict","legac\
y","repair_profile"].includes($)){_({data:z,state:$,shown:Q}),P(4e3);return}if(!z.completed&&z.session&&z.provider_decision!=="legacy"&&(f.current=z.session),$==="recover"||$==="installing"&&z.profile_state===
"missing"){_({data:z,state:"profile"}),await p("profile"),P(0);return}if($==="verify"||$==="connect"){if(Q.stale){_({data:z,state:"error",error:Y0}),P(1800);return}_({data:z,state:"connect"}),z.studio_route?
(H=!0,await F(Q)):P(1800);return}if(!["installing","repair"].includes($))throw new Error("Reconnect to the updated HermRetro plugin.");$==="installing"&&z.profile_state==="owned"&&!z.completed&&!z.build_ready&&
(z.provider_decision==="pending"||Js(z))&&l(Z=>Z?.owner===r&&Z.revision===n&&Z.state===$&&Rc(Z.data,z)&&Z.data.snapshot===z.snapshot&&Z.data.provider_decision===z.provider_decision&&Z.data.image_decision===
z.image_decision&&!Z.buildReady?Z:{owner:r,revision:n,state:$,data:z});let q=(await mt(Q,er,{action:"status",progress_only:!0})).install;if(!C)return;if(!q||typeof q.state!="string")throw new Error("T\
he installer could not be reached.");let se=q.state==="running"||q.elsewhere||q.worker_left,le=q.state==="interrupted"&&q.resumable,oe=q.state==="failed"&&q.code==="NETWORK"&&q.retry_network&&Rc(y.current,
z)&&window.navigator.onLine!==!1,xe=z.admitted&&q.run_id===z.operation&&(le||oe),ge=$==="repair"&&!["cancelled","interrupted"].includes(q.state);if(!se&&(ge||xe)&&!q.cancel_requested_at&&!z.repair_paused&&
g.current!==z.operation){y.current=null,g.current=z.operation;let Z=await p("retry_install",{automatic:!0});g.current=Z.operation??z.operation,P(0);return}if(!se&&$==="installing"&&(!z.admitted||q.run_id!==
z.operation)&&(q=(await p("install")).install,!C))return;let W=!se&&(jK.has(q.state)||$==="repair");if(Q.stale&&q.state==="done"&&!se&&!W&&!Vs(z)){_({data:z,state:"error",error:Y0}),P(1500);return}if(_(
{data:z,state:"installing",progress:q,retry:W,...Bc(r,z)}),Js(z)&&z.image_decision==="pending"){J=!0,await p("skip_image"),P(0);return}if(Js(z)&&z.studio_route&&z.build_ready===!1&&!Vs(z)&&q.state!=="\
done"&&q.run_id===z.operation&&!q.worker_left&&b.current!==z.operation&&["gbdk","cli"].every(Z=>q.run?.components?.[Z]?.state==="done")){await F(Q,q),C&&(b.current=z.operation);return}if(W){P(4e3);return}
q.state==="done"&&z.studio_route&&!Vs(z)&&!se?(H=!0,await F(Q)):P(WK(z,q,x.current))}catch(Q){if(Q.code==="SETUP_CHANGED"||Q.code==="INSTALL_IN_PROGRESS")P(1500);else if(C){Qs=null,G="";let z=s.current,
$=z?.owner===r&&z.revision===n?z.data:null,q=Bc(r,$,Q.code),se=!H&&!J&&$?.state==="installing"&&$.profile_state==="owned"&&$.provider_decision==="pending";_({state:se?"installing":"error",error:Q.message,
data:$,...q}),H&&(!Q.answered||q.buildReady)&&(E={...z,problem:Q.message}),(!H||E)&&P(4e3)}}}return o(j,"tick"),t==="open"&&j(),()=>{C=!1,clearTimeout(M),typeof document<"u"&&document.removeEventListener(
"visibilitychange",R)}},[t,r,n,c,p]);let k=a?.owner===r&&a.revision===n,v=!a&&Qs?.owner===r&&Qs.revision===n,S=k?a:v?{data:Qs.data,state:"ready"}:UK,A=!k&&a?.state==="ready",w=k?s.current:null;return{
...S,reconciling:A,state:t==="open"||S.state==="ready"?S.state:"offline",request:p,reload:u,restartNeeded:h,binding:w,read:w?(C,M,E)=>mt(w,C,M,E):null,adopt:o(()=>mt(S.shown,Xn,{action:"adopt",session:S.
data.session,snapshot:S.data.snapshot,adoptable:S.data.adoptable}),"adopt"),cancel:o(async()=>{let C=s.current;if(!C||S.progress?.run_id!==C.data.operation)throw new Error("This install changed.");await mt(
C,er,{action:"cancel",run_id:C.data.operation}),u()},"cancel")}}o(jp,"useFirstRun");function Up(e,t,n){let[r,s]=N(!1);return{pending:r,send:o(async()=>{if(!r){s(!0);try{await zd(e,t,n)}finally{s(!1)}}},"send")}}o(Up,"useSendPrompt");function qK({ctx:e,prompt:t,chat:n,primaryLabel:r="\
Use in chat",primaryVariant:s="secondary"}){let{pending:a,send:l}=Up(e,t,n);return m("div",{className:"cs-actions",children:[m(U,{disabled:a,onClick:o(()=>{l()},"onClick"),size:"sm",variant:s,children:[
i(D,{name:a?"loading":"comment-discussion",size:14,spinning:a}),r]}),i(Xo,{buttonSize:"sm",buttonVariant:"outline",label:"Copy",text:t})]})}o(qK,"PromptActions");function Q0({ctx:e,prompt:t,chat:n,label:r}){
return m("div",{className:"cs-col",style:{gap:10},children:[i("p",{className:"cs-prompt",children:t}),i(qK,{ctx:e,chat:n,primaryLabel:r,primaryVariant:"default",prompt:t})]})}o(Q0,"PromptBlock");var Wp="Install ModRetro's Chromatic device software for hermretro so I can use my physical Chromatic.";function J0({step:e,update:t}){return e.state==="done"?i(U,{onClick:o(()=>t({[Us[e.id]]:!1}),"on\
Click"),size:"sm",variant:"ghost",children:"Mark as not done"}):m(U,{onClick:o(()=>t({[Us[e.id]]:!0}),"onClick"),size:"sm",variant:"default",children:[i(D,{name:"check",size:14}),"I've done this"]})}o(
J0,"Confirm");function X0({ctx:e,step:t,update:n}){return m("div",{className:"cs-content",children:[i(St,{children:"Install the latest firmware with ModRetro's Chromatic Firmware Updater. This happens\
 in ModRetro's app, not in Hermes, so confirm here when it is done."}),m("div",{className:"cs-actions",children:[i(Jt,{ctx:e,href:As.firmware,variant:"outline",children:"Open the Firmware Updater guid\
e"}),i(J0,{step:t,update:n})]})]})}o(X0,"FirmwareBody");function V0({keys:e}){return m("span",{className:"cs-row",style:{gap:6},children:e.flatMap((t,n)=>[n?i("span",{className:"cs-faint",children:"+"},
`p${n}`):null,i("kbd",{className:"cs-kbd",children:t},t)])})}o(V0,"Keys");function Z0({step:e,update:t}){return m("div",{className:"cs-content",children:[i(St,{children:"Developer Mode lets this compu\
ter write your games to the cartridge. In ModRetro's Chromatic Firmware Updater press"}),m("div",{className:"cs-row",style:{gap:10},children:[i(V0,{keys:["Ctrl","I"]}),i("span",{className:"cs-faint",children:"\
or, on macOS,"}),i(V0,{keys:["⌘","I"]})]}),i(Wr,{children:"then enter the activation code included with the Chromatic: Codex Edition."}),m("div",{className:"cs-warnline",children:[i("span",{children:i(
D,{name:"warning",size:14})}),i("span",{children:"Activation happens only in ModRetro's Updater. Never type the code into a chat."})]}),i("div",{className:"cs-actions",children:i(J0,{step:e,update:t})})]})}
o(Z0,"DevModeBody");function ev({ctx:e,step:t,status:n,chat:r}){let s=n.data?.deps?.device_cli;return s?t.state==="done"?i(St,{children:`ModRetro Chromatic CLI${s.version?` ${s.version}`:""} is instal\
led in hermretro's folder.`}):s.state==="unsupported"?i(Wr,{tone:"warn",children:s.detail||"ModRetro does not publish its device software for this computer."}):m("div",{className:"cs-content",children:[
i(St,{children:"hermretro talks to the device through ModRetro's own Chromatic CLI. It is ModRetro's software, so it is not included: Hermes downloads it from ModRetro, checks it, and keeps it in herm\
retro's folder."}),i(Qg,{rows:[["Source",m("span",{children:["ModRetro's npm package, checked against pinned hashes. ",s.terms?i(Jt,{ctx:e,href:s.terms,children:"ModRetro's terms"}):null]})],["Approva\
l","Hermes asks for your approval before downloading, unless Approvals are turned off."]]}),i(Q0,{ctx:e,chat:r,label:"Install in chat",prompt:Wp})]}):i(Wr,{children:n.data?.ok?"Not reported yet. Start\
 a new chat to finish loading the plugin.":"Checked once the plugin is on."})}o(ev,"DeviceSoftwareBody");var $K=["Detect the device","Stream","Flash a cartridge","Capture"];function tv({step:e}){let t=e.
state==="done";return m("div",{className:"cs-content",children:[i(St,{children:t?"Hardware tools are on for this profile: device detection, streaming, flashing and capture are available.":'Device dete\
ction, streaming, flashing and capture are off until you allow them. Turn on "Chromatic hardware tools" in the plugin settings; this page continues once it is on.'}),i("div",{className:"cs-row",style:{
gap:6},children:$K.map(n=>i(Yg,{tone:t?"good":"",children:n},n))}),i(Wr,{children:"Writing a cartridge, streaming and driver setup ask for your approval first, unless Approvals are turned off in Herme\
s."}),i("div",{className:"cs-actions",children:m(U,{onClick:o(()=>O.navigate(ts),"onClick"),size:"sm",variant:t?"outline":"default",children:[i(D,{name:"settings-gear",size:14}),"Open plugin settings"]})})]})}
o(tv,"HardwareBody");var qp="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function $p({status:e,removeTools:t}){let n=ze(),[r,s]=N("idle"),a=nl(),l=o(async()=>{if(Dt()){
O.notify({kind:"error",message:hn}),s("idle");return}s("working");try{let c=t?await t():(await Ut(fi,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");O.notify({kind:"\
success",message:`Downloaded tools removed (${At(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),s("idle")}catch(c){let{message:d,notLoaded:u}=ve(c);O.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),s("idle")}finally{e.refetch?.(),n.resetQueries({queryKey:vo})}},"remove");return{state:r,updating:a,ask:o(
()=>s("confirm"),"ask"),cancel:o(()=>s("idle"),"cancel"),remove:o(()=>{l()},"remove")}}o($p,"useRemoveTools");function nv({status:e,removeTools:t}){let{state:n,updating:r,ask:s,cancel:a,remove:l}=$p({
status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-actions",children:[i("span",{children:qp}),i(U,{disabled:r,onClick:l,size:"sm",
variant:"destructive",children:"Remove"}),i(U,{onClick:a,size:"sm",variant:"ghost",children:"Cancel"})]}):i("div",{children:i(U,{disabled:n==="working"||r,onClick:s,size:"sm",variant:"ghost",children:n===
"working"?"Removing…":"Remove downloaded tools"})})]})}o(nv,"RemoveTools");function Mc({row:e,keys:t,setKeys:n,busy:r,onSave:s}){return m("form",{className:"cs-fr-key",onSubmit:o(a=>{a.preventDefault(),s()},"onSubmit"),children:[...e.keys.map(a=>i("input",{type:"password",autoComplete:"\
off",placeholder:a,"aria-label":a,disabled:r,value:t[a]??"",onChange:o(l=>n({...t,[a]:l.target.value}),"onChange")},a)),i("button",{type:"submit",disabled:r||!e.keys.some(a=>t[a]?.trim()),children:"Sa\
ve"})]})}o(Mc,"ImageKeyForm");var an=o(e=>e.status==="ready","readyImage"),Pc=o(e=>e.price?`${e.label} · ${e.price}`:e.label,"pricedModel"),rv=o(e=>e.default??e.models[0]?.id??"","defaultModel");function _c({request:e,ready:t=!0,
fallback:n=!0}){let[r,s]=N(null),[a,l]=N(null),[c,d]=N(null),[u,p]=N(""),[h,f]=N(null),[g,b]=N({}),[x,y]=N(""),[k,v]=N(!1),[S,A]=N(0),w=L(null);T(()=>{if(!t)return;let K=!0;return s(null),l(null),f(null),
b({}),y(""),e("image_options").then(G=>{K&&(w.current=G.selected,s(G.providers),l((G.providers.find(_=>_.id===G.selected.provider&&an(_))??(n?G.providers.find(an):null))?.id??null))},G=>{K&&y(G.message)}),
()=>{K=!1}},[e,S,t]),T(()=>{if(!a)return;let K=!0;return d(null),p(""),e("image_models",{provider:a}).then(G=>{if(!K)return;let _=w.current.provider===a&&G.models.some(P=>P.id===w.current.model);d(G.models),
p(_?w.current.model:rv(G))},G=>{K&&y(G.message)}),()=>{K=!1}},[e,a]);let C=o(async K=>{v(!0),y("");try{return await K()}catch(G){y(G.message)}finally{v(!1)}},"run"),M=o(async(K,G,_=e)=>{await _("image\
_select",{provider:K,model:G}),w.current={provider:K,model:G}},"select"),E=o((K,G=e)=>C(async()=>{let _;for(let R of K.keys)g[R]?.trim()&&(_=await G("image_key",{provider:K.id,name:R,value:g[R]}));if(!_)
return!1;s(_.providers),b({});let P=_.providers.some(R=>R.id===K.id&&an(R));return P&&f(null),P}),"saveKeys"),B=r?.find(K=>K.id===a);return{rows:r,picked:a,setPicked:l,models:c,model:u,setModel:p,adding:h,
setAdding:f,keys:g,setKeys:b,error:x,busy:k,run:C,saveKeys:E,chosen:B,others:(r??[]).filter(K=>K!==B),reload:o(()=>A(K=>K+1),"reload"),choose:o(K=>C(async()=>{await M(a,K),p(K)}),"choose"),use:o((K,G=e)=>C(
async()=>(await M(K,rv(await G("image_models",{provider:K})),G),l(K),!0)),"use")}}o(_c,"useImagePicker");function ov({request:e,read:t,onDone:n,onCancel:r}){yn(t);let[s,a]=N(!1),{rows:l,picked:c,setPicked:d,models:u,model:p,setModel:h,adding:f,setAdding:g,keys:b,setKeys:x,error:y,busy:k,run:v,saveKeys:S,
chosen:A,others:w,reload:C}=_c({request:e}),M=o(K=>an(K)?i("button",{type:"button",disabled:k,onClick:o(()=>d(K.id),"onClick"),children:"Use"}):m("span",{children:[!!K.keys.length&&f!==K.id&&i("button",
{type:"button",disabled:k,onClick:o(()=>{x({}),g(K.id)},"onClick"),children:"Add key"}),K.status==="needs_sign_in"&&i("button",{type:"button",onClick:o(()=>O.navigate(Pa),"onClick"),children:"Sign in"})]}),
"actions"),E=o(K=>[m("div",{className:"cs-fr-row cs-fr-act",children:[i(yr,{id:K.id,label:K.label}),i("strong",{children:K.label}),M(K)]},K.id),f===K.id&&i(Mc,{row:K,keys:b,setKeys:x,busy:k,onSave:o(async()=>{
await S(K)&&d(K.id)},"onSave")},`${K.id}-key`)],"line"),B=o((K,G)=>G.length?[i("div",{className:"cs-fr-group",children:K},K),...G.flatMap(E)]:[],"group");return m("section",{className:"cs-fr-providers",
"aria-label":"Image generation",children:[m("div",{className:"cs-fr-list-head",children:[i("h2",{children:"Image generation"}),l&&i("span",{children:`${l.filter(an).length} ready`})]}),!l&&!y&&i(Xe,{quiet:!0,
children:"Finding image providers…"}),A&&m("div",{className:"cs-fr-one",children:[i(yr,{id:A.id,label:A.label}),m("div",{children:[i("strong",{children:A.label}),i("small",{children:"Ready"})]}),i("\
select",{"aria-label":"Model",disabled:k||!u,value:p,onChange:o(K=>h(K.target.value),"onChange"),children:(u??[]).map(K=>i("option",{value:K.id,children:Pc(K)},K.id))})]}),A&&!!w.length&&m("button",{type:"\
button",className:"cs-fr-toggle","aria-expanded":s,onClick:o(()=>a(!s),"onClick"),children:[i("span",{children:"Other providers"}),i("span",{children:`${w.length} ${s?"⌄":"›"}`})]}),l&&(s||!A)&&i(
"div",{children:[...B("Ready",w.filter(an)),...B("Needs setup",w.filter(K=>!an(K)))]}),y&&i("p",{role:"alert",children:y}),m("div",{className:"cs-fr-actions",children:[i("button",{type:"button",className:"\
cs-fr-primary",disabled:k||!A||!p,onClick:o(()=>{v(async()=>{await e("image_select",{provider:c,model:p}),n()})},"onClick"),children:"Save"}),y&&i("button",{type:"button",disabled:k,onClick:C,children:"\
Refresh"}),i("button",{type:"button",disabled:k,onClick:r,children:"Cancel"})]})]})}o(ov,"ImagePicker");function sv(e){return(t,n={},r)=>{let{session:s,snapshot:a,operation:l}=e.data;return mt(e,Xn,{session:s,snapshot:a,operation:l,...n,action:t},r)}}o(sv,"sender");function co({ctx:e,checks:t=!0}={}){let[
n,r]=N(null),[s,a]=N(""),[l,c]=N(!1),d=ce(O.state.connectionId),u=ce(O.state.profile),p=L(null),h=L(0),f=Me(async()=>{let S=++h.current;try{let A=await la(Ie()),w,C;t&&A.data.completed&&A.data.studio_route&&
(w=await mt(A,Mt,{sync:!1}),C=await mt(A,di)),S===h.current&&(lo(e,A.data),p.current=A,r({first:A.data,data:w,report:C}),a(""))}catch(A){S===h.current&&a(A.message)}},[t]);T(()=>(p.current=null,r(null),
f(),()=>{h.current++}),[f,d,u]);let g=Me((...S)=>sv(p.current)(...S),[]),b=o(async S=>{c(!0);try{await S(),await f()}catch(A){a(A.message)}finally{c(!1)}},"act"),x=Me(()=>bc(p.current),[]),y=Me(()=>mt(
p.current,fi,{},12e4),[]),k=Me((S,A,w)=>mt(p.current,S,A,w),[]);return{state:n,error:s,busy:l,binding:p,connection:d,profile:u,refresh:f,request:g,read:k,act:b,removeTools:y,hold:o(()=>{let S=p.current;
return{request:sv(S),removeTools:o(()=>mt(S,fi,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}o(co,"useStudioSetup");var iv=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var Tc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${iv}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${ee};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acc\
ent)}
.cs-word{color:var(--ui-text-primary);font-family:${$e};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
text-align:center;text-transform:uppercase}`;var av=`.cs-stage{display:flex;flex-direction:column;gap:22px;min-width:0}.cs-stage-head{display:flex;flex-direction:column;gap:14px}.cs-content{display:flex;flex-direction:column;gap:18px}.cs-actions\
{align-items:center;
display:flex;flex-wrap:wrap;gap:8px}.cs-kbd{background:transparent;border:1px solid var(--ui-stroke-tertiary);border-bottom-width:3px;color:var(--ui-text-primary);display:inline-grid;font:700 12px ${ee}\
;
height:30px;min-width:30px;padding:0 8px;place-items:center}.cs-warnline{align-items:flex-start;color:var(--ui-text-primary);display:flex;font-weight:500;gap:10px}.cs-warnline>span:first-child{color:v\
ar(--ui-yellow);
display:inline-flex;padding-top:2px}`;var HK={firmware:X0,devmode:Z0,devicecli:ev,hardware:tv};function Hp({ctx:e}){let[t,n]=N(!1),[r,s]=N(!1),[a,l]=ia(e),{state:c,error:d,busy:u,binding:p,connection:h,profile:f,refresh:g,request:b,read:x,
act:y,removeTools:k,restartNeeded:v}=co({ctx:e});T(()=>{n(!1),s(!1)},[h,f]);let S=p.current,A=S?.data.studio_route?$a(S.route,()=>p.current===S&&xr(S)):void 0,w={data:c?.data,refetch:g},C={data:c?.report},
M=(c?.report?.components??[]).filter(B=>B.detected),E=aa({backend:c?.data?"ok":"checking",status:w,doctor:C,memory:a});return m("section",{className:"cs-maintenance",children:[i("style",{children:Tc+av+
jo}),i("h3",{className:"cs-rst-head",children:"Studio maintenance"}),d&&i("p",{role:"alert",children:d}),c?.data&&i("p",{children:[c.data.plugin?.version&&`HermRetro ${c.data.plugin.version}`,...M.map(
B=>`${B.label??B.id} ${B.detected}`)].filter(Boolean).join(" · ")}),i(U,{disabled:u,onClick:o(()=>{y(async()=>{c?.first.studio_route&&c.first.completed&&await b("verify")})},"onClick"),children:"Chec\
k again"}),c?.first.state==="repair"&&i(U,{disabled:u,onClick:o(()=>{y(()=>b("retry_install"))},"onClick"),children:"Repair game tools"}),io(c?.first)&&i(U,{disabled:u,onClick:o(()=>{y(()=>b("repair_p\
rofile",{},24e4))},"onClick"),children:"Repair studio profile"}),c?.first.completed&&c.first.studio_route&&m("div",{children:[t?i(Nc,{ctx:e,request:b,read:x,restartNeeded:v,skipOnLeave:!0,onDone:o(()=>{
n(!1),g()},"onDone")}):i(U,{disabled:u,onClick:o(()=>n(!0),"onClick"),children:"Manage model providers"}),c.first.image_decision!==void 0&&i("div",{children:r?i(ov,{request:b,read:x,onDone:o(()=>{s(!1),
g()},"onDone"),onCancel:o(()=>s(!1),"onCancel")}):i(U,{disabled:u,onClick:o(()=>s(!0),"onClick"),children:"Manage image generation"})}),i(nv,{status:w,removeTools:k}),m("details",{open:a.hardwareWanted||
void 0,children:[i("summary",{children:"Set up my Chromatic"}),...E.filter(B=>B.hardware).map(B=>m("section",{children:[i("h4",{children:B.title}),i(HK[B.id],{ctx:e,step:B,status:w,update:l,chat:A})]},
B.id))]})]})]})}o(Hp,"SetupSettings");function lv({status:e}){let t=e.data?.profile,[n,r]=N(!1),[s,a]=N(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=o(async()=>{if(!(n||!t)){r(!0),a(null);try{await Np(t),O.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){a(String(u?.message??u))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
i("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),i(St,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?i(Xe,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?i(Xe,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,i("div",{className:"cs-actions",children:i(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),s?i("p",{className:"cs-error",children:s}):null]})}o(lv,"StudioNeeded");function cv(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}o(cv,"blockRetainedControls");function YK(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&eu(e)||cv(e)}o(YK,"blockRetainedKeys");function dv({shell:e}){if(!e.preparing)return i(QK,{shell:e});let t=qe(e.ctx,"buildModel"),n=t?.model&&e.preparing.
provider_ids?.includes(t.provider);return i("div",{className:"cs-b",children:m("div",{className:"cs-b-chat cs-b-attract",children:[i(Br,{id:"platformer"}),i(Ja,{draftFocus:e.draftFocus,picker:n&&i("sp\
an",{className:"cs-chip",children:[t.model,t.effort].filter(Boolean).join(" · ")})})]})})}o(dv,"Build");function QK({shell:e}){let t=ue(()=>e.gameList.filter(s=>!Pt(s)),[e.gameList]);if(!e.retainingBuild&&
!bt()&&!e.ambientStudio)return i(lv,{status:e.status},"studio-needed");let n=i(B0,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&
!e.games.isError&&!e.games.isFetching&&!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.
selectBuild,pendingGames:e.games.data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase===
"updating"},"build"),r=e.retainingBuild?cv:void 0;return i("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?YK:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}o(QK,"Connected\
Build");var ca=new Map,uo=null,VK=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Yp(){uo=null;let e=[...ca];ca.clear();
for(let[t,n]of e){Le(t,s=>n.reduce(bg,s));let r=Ge.get()[t];r&&!r.busy&&r.heldPick&&ir(t),n.some(s=>s.type==="message.start"||s.type==="tool.start"||s.type==="tool.generating")&&bs(t)}}o(Yp,"flushChat\
Events");function JK(e,t){let n=ca.get(e);if(n?n.push(t):ca.set(e,[t]),!VK.has(t.type)){uo&&uo.cancel(),Yp();return}if(!uo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let s=requestAnimationFrame(Yp);uo={cancel:o(()=>cancelAnimationFrame(s),"cancel")}}else{let s=setTimeout(Yp,50);uo={cancel:o(()=>clearTimeout(s),"cancel")}}}o(JK,"queueChatEvent");var XK=Bn();
function uv(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;xg();let n=XK(e,()=>{yg(),uo?.cancel(),uo=null,ca.clear(),Zh()});if(t)for(let r of Jh)n.add(t(r,
s=>{if(!n.active())return;let a=Qt.get(s?.session_id);if(a){if(s.type==="session.replay_gap"){_i(a);return}JK(a,s)}}))}o(uv,"watchBuildChats");var pv=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}`;var mv=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-mix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-\
out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var fv=`.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:\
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
font-size:12px;padding:0}`;var hv=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;color:var(--ui\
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
gap:4px}`;var gv=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border-box;d\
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
opacity:0;transform:translateY(4px)}}`;var bv=`.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid var(--ui-stroke-tertiary)\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var xv=`.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;padding:24px clamp(14px,\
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
)}`;var yv=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-tertiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secon\
dary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${$e};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var vv=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`;var wv=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:wrap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,tran\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`;var kv=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;g\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`;var Av=`.cs-b-hp-group{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[da\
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
.cs-b-hp-group{transition:none}}`;var Sv=`.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-\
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}`;var Ev="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Cv=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${ee};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${$e};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${ee};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Ev} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${$e};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Ev}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;var eN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Kv=`.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-templ\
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
cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm-pic{align-items:center;aspect-ratio:1;background:${eN};box-shadow:inset 0 0 0 1px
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
min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${$e};gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-tr\
ansform:uppercase}
.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set b>i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-\
pm-states{
display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .cs-b-pm-pic{height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);gri\
d-template-rows:auto
minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-right:0;flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:c\
olumn}}`;var Nv=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-direction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-\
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
h3{font:400 20px/1.1 ${$e};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
${$e};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${$e};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${$e};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${$e};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}`;function Bv({game:e,prompt:t}){if(Pt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;ms(n?e.session.storedId:"",t)}o(Bv,"coverRequested");var Rv={id:"build",label:"Build",
Page:dv,pad:"build",css:[ih,sh,xv,gv,Sv,nh,Cv,vv,kv,pv,fv,wv,hv,mv,rh,lh,Av,bv,Nv,Kv,yv,oh],register:o(e=>{uv(e),wh(e),Qf(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the acti\
ve local game. Props: { ctx, game, busy }."},listens:{"games.coverRequested":Bv,"games.chatPromptRequested":Bv,"emulator.presented":o(e=>Zf(e),"emulator.presented"),"games.removed":o(e=>eg(e?.deleted),
"games.removed")}};async function Ic(e,t){let n=await e(yf,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}o(Ic,"readGameBuildStatus");function tN({game:e,open:t}){let n=Se({queryKey:[Y,"captures",e?.id??null],queryFn:o(()=>xt(bf,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return i("div",{className:"cs-rp-caps",children:n.isError?i(Wr,{children:Ve(n.error,"list captures")}):r.length?r.map(s=>m("figure",{children:[s.kind==="screenshot"||/\.png$/i.test(s.path??
"")?i("img",{alt:"",src:s.url}):i("video",{controls:!0,src:s.url}),i("figcaption",{title:s.path,children:String(s.path??"").split("/").pop()})]},s.path??s.url)):i(Wr,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}o(tN,"Captures");function Dc({ctx:e,game:t,player:n,focused:r,hardwareOn:s,capturesOpen:a,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===kt;return[m("div",{className:"cs-rp-bar",children:[i("span",{className:"cs-grow"}),i(Ct,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[i("i",{}),i("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
i(Pr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:s}}):null,Pt(t)?null:i(Ss,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),i(Ct,{label:"Screenshots and videos of this game",children:i("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:a?"secondary":"ghost",children:[i(D,{name:"device-camera",size:14}),i("span",{className:"cs-lbl",children:"Captures"})]})})}),i(Ct,{label:"Full screen",children:i("span",
{style:{display:"inline-flex"},children:i(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:i(D,{name:"screen-full",size:14})})})})]},"bar"),i(tN,{game:t,
open:u&&a},"caps")]}o(Dc,"EmulatorBar");function Oc({game:e,rebuilt:t,onReload:n,onLater:r}){return i("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[i("span",{className:"dot"}),m("span",{children:[
i("b",{children:`Hermes rebuilt ${e.title}`}),i("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),i("span",{className:"cs-grow"}),m(U,{onClick:n,size:"sm",
variant:"default",children:[i(D,{name:"refresh",size:14}),"Load the new build"]}),i(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}o(Oc,"OverPlayer");var Mv=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Gc(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}o(Gc,"rngOf");var ft=o((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Gt=32;function Pv(e){let t=Math.ceil(e.W/Gt)+1,n=Math.ceil((e.H+64)/Gt)+2,r=o(()=>Array.from({length:t*n},()=>[]),"mk"),s=o((a,l)=>{let c=Math.max(0,Math.
floor(l.x/Gt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Gt)),u=Math.max(0,Math.floor((l.y+64)/Gt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Gt));for(let h=u;h<=p;h++)for(let f=c;f<=d;f++)a[h*t+f].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let a of e.solids)s(e.sGrid,a);for(let a of e.oneways)a.mover||s(e.oGrid,a);e.stamp=0}o(Pv,"indexColliders");function Uo(e,t,n,r){let s=[],a=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Gt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Gt)),d=Math.max(0,Math.floor((n.y-8+64)/Gt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Gt));for(let p=d;p<=u;p++)for(let h=l;h<=
c;h++)for(let f of t[p*e.gw+h])f._st!==a&&(f._st=a,s.push(f));if(r)for(let p of r)s.push(p);return s}o(Uo,"near");function Lt(e,t,n,r=.25){let s=null,a=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
Uo(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?Uo(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let f of c)ft(t,f)&&(t.vx>0&&u+t.w<=f.x+.01?(t.x=f.x-t.w,l=!0):t.vx<0&&u>=f.x+f.w-.01&&(t.x=f.x+f.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,h=t.y;t.y+=t.vy;for(let f of c)ft(t,f)&&(t.vy>0&&p<=f.y+.01?(t.y=f.y-t.h,t.vy=0,s=f):t.vy<0&&h>=f.y+f.h-.01&&(t.y=f.y+f.h,t.vy=0,a=f));if(!n&&t.vy>=0)for(let f of d){let g=f.
y;t.x+t.w>f.x&&t.x<f.x+f.w&&p<=g+.01+Math.max(0,f.dy||0)+(f.dy<0?-f.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,s=f)}return{ground:s,bumped:a,wall:l}}o(Lt,"physStep");function _v(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let s of Uo(e,e.sGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+s.h)return!0;for(let s of Uo(e,e.oGrid,r))if(t>=s.x&&t<s.x+s.w&&n>=s.y&&n<s.y+4)return!0;return!1}o(_v,"solidAt");var Wo=2,Tv=1e3/60,nN=150,rN=o(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function oN(e,t){let n=t.getBoundingClientRect(),r=[];for(let s of e.querySelectorAll("[data-at-flat]")){if(s.
getAttribute?.("data-at-flat")==="arrival")continue;let a=s.getBoundingClientRect();a.width>=4&&r.push([Math.floor((a.left-n.left)/Wo),Math.ceil((a.right-n.left)/Wo)])}return r}o(oN,"flatSpans");function Iv({
host:e,canvasEl:t,makeWorld:n,env:r,seed:s}){let{raf:a,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:h,motion:f,isHidden:g,onVisibilityChange:b,onThemeChange:x}=r,y=null,k="",v="",
S="",A=null,w=null,C=null,M=0,E=null,B=null,K=o(()=>!!f?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*Wo}px`);let G=o(()=>{A!==null&&l(A),A=null,C=null},"pause"),_=o(J=>{if(A=null,g()||
K()){G();return}M+=Math.min(100,J-(C??J)),C=J;let Q=0;for(;M>=Tv&&Q<4;)y.step(),M-=Tv,Q++;Q&&y.render(),A=a(_)},"frame"),P=o(()=>{if(w=null,g())return;let J={width:e.offsetWidth,height:e.offsetHeight};
if(J.width<40||J.height<40){G();return}let Q=Math.ceil(J.width/Wo),z=Math.ceil(J.height/Wo),$=!!e.querySelector?.('[data-at-flat="arrival"]'),q=oN(e,t),se=JSON.stringify(q),le=Xa(e,p),oe=rN(le.rgb);if(le.
css!==S&&e.style.setProperty("--cs-at-bg",le.css),S=le.css,!y||y.W!==Q||y.H!==z||k!==se){let xe=y;if(y=n(s),y.build(Q,z,{flat:q}),k=se,t.style.width=`${Q*Wo}px`,t.style.height=`${z*Wo}px`,y.attach(t,oe),
K())for(let ge=0;ge<90;ge++)y.step();xe&&Object.assign(y,{score:xe.score,coinsGot:xe.coinsGot}),($||xe?.arriving)&&(y.arrive(),y.arriving=$),y.render()}else v!==oe&&(y.setPalette(oe),y.render());!!y.arriving!==
$&&($&&y.arrive(),y.arriving=$,y.render()),v=oe,!K()&&A===null&&(A=a(_))},"sync"),R=o((J,Q=!y)=>{g()||w!==null||E||(Q?E=u(()=>{E=null,P()}):w=c(P,J))},"schedule"),I=o(()=>{E?.(),E=null,w!==null&&d(w),
w=null},"cancelSync"),F=o(()=>{(g()||K())&&G(),!E&&(I(),R(0))},"motionChanged"),j=o(()=>{if(g())G(),e.style.removeProperty("--cs-at-bg"),S="",B?.(),B=null;else if(!B){let J=h("data-at-flat",()=>R(nN)),
Q=x(()=>R(0));B=o(()=>{J(),Q()},"unwatchPage")}I(),R(0,!0)},"visibilityChanged"),H=b(j);return f?.addEventListener("change",F),j(),()=>{G(),I(),B?.(),H(),e.style.removeProperty("--cs-at-bg"),e.style.removeProperty(
"--cs-at-ground"),f?.removeEventListener("change",F)}}o(Iv,"runAttract");function Ov(e){let t=[],n=o(a=>a>=1&&a<=8,"isTop");for(let a=0;a<e.rows;a++){let l=0;for(;l<e.cols;){let c=e.at(l,a);if(n(c)&&!n(e.at(l,a-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,a))&&!n(e.at(d+1,a-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+a*24}),l=d+1}else l++}}let r=[];for(let a of t){let l=Math.max(0,a.x0),c=Math.min(e.W,a.x1);c-l>=12&&r.push({...a,x0:l,x1:c})}let s=[];for(let a of r)for(let l of sN(
e,a))l.id=s.length,s.push(l);e.surfaces=s}o(Ov,"buildSurfaces");function sN(e,t){let n=o(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of Uo(e,e.sGrid,d))if(ft(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1),a=[],l=null;for(let c=Math.ceil(r);c<=s+1;c++){let d=c<=s&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&a.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!a.length&&s<r&&n((t.x0+t.x1)/2)&&a.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),a}o(sN,"standRuns");function iN(e,t){let n=o((a,l)=>{let c={x:a-10/2,
y:l-28,w:10,h:28-.5};for(let d of Uo(e,e.sGrid,c))if(ft(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),s=Math.min(t.x1-4,e.W-10/2-1);for(s<r&&(r=s=(t.x0+t.x1)/2);r<=s&&!n(r,t.y);)r++;for(;s>=
r&&!n(s,t.y);)s--;return t.l=r,t.r=s,s>=r}o(iN,"trimSpan");function $o(e,t,n){let r=null;for(let s of e.surfaces)Math.abs(s.y-n)<.6&&t>=s.x0-10/2&&t<=s.x1+10/2&&(!r||t>=s.x0&&t<=s.x1)&&(r=s);return r}
o($o,"surfaceAt");function vr(e,t,n,r,s){let a={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,a.y+28),!u&&p>0&&a.vy>=-.5&&(a.vy=-5.2,u=!0);let h=a.x+10/2,f=Math.abs(s-h)>1.2?Math.sign(s-h):0;a.vx=f*1.4;let g=Lt(e,a,c>0||!1,.25);if(c>0&&c--,a.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(f===0)return null;continue}if(p===0)continue;return{s:$o(e,a.x+10/2,a.y+28),frames:p,rise:n-d}}l=!0}return null}o(vr,"simulate");function Gv(e,t,n,r){let s={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},a=[];for(let l=0;l<200;l++){let c=s.x+10/2;s.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Lt(e,s,!1,.25);if(s.y>e.groundY+10)return null;if(a.push({x:s.x+10/2,y:s.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:a}return null}o(Gv,"trail");function Vp(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let s=0;s<200;s++){let a=r.x+10/2;r.vx=Math.abs(n-a)>1.2?Math.sign(n-a)*1.4:
0;let l=Lt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:$o(e,r.x+10/2,r.y+28)}return null}o(Vp,"landsFrom");var Dv=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function Lv(e,t){let n=new Map,r=o((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let h=c.frames+24+(p==="walk"?0:p==="djump"?16:6),f=n.get(c.s.id);(!f||h<f.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:h})},
"keep"),s=new Set([Math.round(t.l),Math.round(t.r)]),a=Math.max(16,(t.r-t.l)/9);for(let c=t.l+a;c<t.r-6;c+=a)s.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of s){for(let d of Dv)r(vr(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of Dv)r(vr(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(vr(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(vr(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}o(Lv,"edgesFor");function Fc(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(s=>!s.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}o(Fc,"withoutMovers");function Fv(e){Fc(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,Lv(e,t))})}o(Fv,"buildEdges");function zv(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=o(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of Ho(e,d.id).dist.keys())c.add(
u);return c},"reach"),s=o(c=>Math.round((c-e.oy)/24),"rowOf"),a=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!a.has(w.id)).sort((w,C)=>C.y-w.y);if(!u.length)break;let p=u[0],
h=s(p.y),f=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,b=null,x=o((w,C)=>{if(w>=e.gTop-1||C<0||C+2>=e.cols)return!1;for(let M=C;M<C+3;M++)if(!t(M,w)||e.at(M,w)!==0||e.at(M,w-1)!==0||e.at(M,w-2)!==0||e.
at(M,w+1)!==0||M>0&&e.at(M-1,w)!==0&&M===C||e.at(M+1,w)!==0&&M===C+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let C of[f-1,g-1,f-3,g+1,Math.floor((f+g)/2)-1,f-4,g+2])if(x(h+w,C)){b={r:h+w,c:C};
break}if(b)break}if(!b){a.add(p.id);continue}let{r:y,c:k}=b;for(let w=k;w<k+3;w++)e.grid[y*e.cols+w]=5;let v={x:k*24,y:e.oy+y*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let S=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/Gt));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Gt));w++)for(let C=Math.max(0,Math.floor(v.x/Gt));C<=Math.min(S-1,Math.floor((v.x+v.w)/Gt));C++)e.oGrid[w*S+C].push(v);let A={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!iN(e,A)){a.add(p.id);continue}e.surfaces.push(A),Fc(e,()=>{for(let w of e.surfaces)(w===A||Math.abs(w.y-A.y)<160&&w.x1>A.x0-160&&w.x0<A.x1+160)&&e.edges.
set(w.id,Lv(e,w))}),l++}return l}o(zv,"connect");function Ho(e,t){let n=new Map([[t,0]]),r=new Map,s=new Set;for(;;){let a=null,l=1/0;for(let[c,d]of n)!s.has(c)&&d<l&&(l=d,a=c);if(a===null)break;s.add(
a);for(let c of e.edges.get(a)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:a,e:c}))}}return{dist:n,prev:r}}o(Ho,"shortest");function jv(e,t,n){let r=n,s=null,a=0;for(;r!==
t&&a++<200;){let l=e.prev.get(r);if(!l)return null;s=l.e,r=l.from}return s}o(jv,"firstEdge");function Uv(e,t){let n=e.W,r=e.H,s=e.cols;e.coinSpots=[],e.arcs=[];let a=o(b=>{for(let x of e.solids)if(ft({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},x))return!0;for(let x of e.oneways)if(!x.mover&&ft({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},x))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=o(b=>e.coinSpots.some(x=>Math.hypot(x.x-b.x,x.y-b.y)<l),"crowded"),d=o((b,x)=>{let y=[];for(let k of b){
let v={x:k.x,y:k.y,w:12,h:16};if(a(v)||c(v))return null;y.push(k)}for(let k of y)x&&(k.arc=x),e.coinSpots.push(k);return y},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(s/
5));Fc(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let x=e.surfaces[b],y=(e.edges.get(b)||[]).filter(k=>k.mode==="jump"&&Math.abs(k.lx-k.tx)>=40&&e.surfaces[k.to].y<=x.y+4).sort(()=>t()-.5);for(let k of y){
let v=Gv(e,k.tx,x.y,k.lx);if(!v)continue;let S=[],A=null;for(let B of v)(!A||Math.hypot(B.x-A.x,B.y-A.y)>=30)&&(S.push({x:Math.round(B.x)-6,y:Math.round(B.y)-8}),A=B);let w=S.slice(1,-1).filter(B=>!a(
{x:B.x,y:B.y,w:12,h:16}));if(w.length<3)continue;let C=Math.floor((w.length-Math.min(4,w.length))/2),M={from:b,to:k.to,tx:k.tx,lx:k.lx,coins:[]},E=d(w.slice(C,C+Math.min(4,w.length)),M);if(E){M.coins=
E,e.arcs.push(M);break}}}});let h=Math.max(30,Math.round(n*r/9e3)),f=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&f[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of f)b.sort(()=>t()-
.5);let g=[];for(let b=0;f.some(x=>x.length);b++){let x=f[b%4];x.length&&g.push(x.shift())}for(let b of g){if(e.coinSpots.length>=h)break;if(e.arcs.some(k=>k.from===b.id||k.to===b.id)&&t()<(l<50?.2:.6))
continue;let x=Math.max(1,Math.floor((b.r-b.l)/200)),y=(b.r-b.l)/x;for(let k=0;k<x&&e.coinSpots.length<h;k++){let v=b.l+k*y,S=v+y,A=S-v>=90&&t()<.6?3:2,w=30,C=t()<.25?52:0,M=(A-1)*w,E=v+M/2+t()*Math.max(
0,S-v-M);d(Array.from({length:A},(B,K)=>({x:Math.round(E+(K-(A-1)/2)*w)-6,y:b.y-22-C})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let x={x:b.x,y:b.y,w:12,h:16},y=null;for(let S of e.surfaces)
b.x+6>=S.l-1&&b.x+6<=S.r+1&&S.y>=b.y+16&&(!y||S.y<y.y)&&(y=S);if(!y)return!1;let k={x:b.x+6-10/2,y:y.y-28,w:10,h:28,vx:0,vy:0};if(ft(k,x))return!0;let v={...k,vy:-6.6};for(let S=0;S<90;S++){if(Lt(e,v,
!1),ft(v,x))return!0;if(v.vy===0&&S>2)break}return!1})}o(Uv,"placeCoins");function Wv(e,t,n,{flat:r=[]}={}){let s=Gc(n),a=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(a*l),u=o((_,P)=>_<0||_>=a||P<0||P>=l?0:d[P*a+_],"at"),p=o((_,P,R)=>{_>=0&&_<a&&
P>=0&&P<l&&(d[P*a+_]=R)},"set"),h=o(_=>c+_*24,"cellY"),f=o((_,P)=>P>=1,"free"),g=l-2;for(let _=0;_<a;_++)p(_,g,1),p(_,g+1,2);let b=new Uint8Array(a),x=o((_,P)=>{for(let R=Math.max(0,_);R<=Math.min(a-1,
P);R++)b[R]=1},"claim"),y=o((_,P)=>{for(let R=_;R<=P;R++)if(R<2||R>a-3||b[R])return!1;return!0},"open"),k=[],v=o((_,P,R)=>{for(let I=1;I<=R;I++)p(_,g-I,6),p(_+1,g-I,6);k.push({c:_,dir:P,h:R,x:_*24,y:h(
g-R),timer:60+Math.floor(s()*300)}),x(_-1,_+2)},"pipe");for(let[_,P]of r)x(Math.floor(_/24)-1,Math.ceil(P/24));if(a>=10&&l>=6){!b[1]&&!b[2]&&(v(1,1,2),x(0,4)),!b[a-3]&&!b[a-2]&&(v(a-3,-1,2),x(a-5,a-1));
let _=Math.floor(a/26);for(let P=0;P<_*3&&k.length<2+_;P++){let R=4+Math.floor(s()*(a-8));y(R-1,R+2)&&v(R,s()<.5?-1:1,2)}}let S=[];if(a>=14){let _=Math.max(1,Math.round(a/18));for(let P=0;P<_*6&&S.length<
_;P++){let I=3+Math.floor(s()*(a-6-2));if(y(I-2,I+2+1)){for(let F=I;F<I+2;F++)p(F,g,0),p(F,g+1,0);S.push({c0:I,c1:I+2-1}),x(I-2,I+2+1)}}}if(l>=9){let _=Math.floor(a/22);for(let P=0,R=0;P<_*6&&R<_;P++){
let I=2+Math.floor(s()*2),F=3+Math.floor(s()*(a-6-2*I));if(y(F-1,F+2*I)){for(let j=0;j<I;j++)for(let H=0;H<=j;H++)p(F+j,g-1-H,8),p(F+2*I-1-j,g-1-H,8);x(F-1,F+2*I),R++}}}if(l>=18){let _=Math.floor(a/30);
for(let P=0,R=0;P<_*8&&R<_;P++){let I=4+Math.floor(s()*Math.min(6,l/4)),F=4+Math.floor(s()*(a-9)),j=y(F-1,F+2);for(let H=1;H<=I+2&&j;H++)for(let J=F-1;J<=F+2;J++)(!f(J,g-H)||u(J,g-H)!==0)&&(j=!1);if(j){
for(let H=1;H<=I;H++)p(F,g-H,8),p(F+1,g-H,8);p(F-1,g-I,5),p(F+2,g-I,5),x(F-1,F+2),R++}}}let A=[],w=o((_,P,R=3)=>{for(let I=0;I<=R;I++)if(u(_,P+I)!==0&&I>0)return!1;return u(_,P)===0},"clear");{let _=[];
for(let P=g-3;P>=1;P-=3)_.push(P);_[_.length-1]>1&&_.push(1),_.forEach((P,R)=>{let I=R===_.length-1,F=(R%2?0:3)+Math.floor(s()*2),j="";for(;F<a;){let H=I?3+Math.floor(s()*3):3+Math.floor(s()*2),J=[];for(let oe=F;oe<
Math.min(a,F+H);oe++)J.push(oe);let Q=o(oe=>u(oe,P-1)===0&&(P<2||u(oe,P-2)===0),"head"),z=J.filter(oe=>f(oe,P)&&u(oe,P)===0&&Q(oe)&&w(oe,P,2)),$=J.filter(oe=>f(oe,P)&&u(oe,P)===0&&Q(oe)&&w(oe,P,2)),q=s();
(I||R===0)&&(q=0);let se=q<.52?"ledge":q<.84?"brick":"qline";se===j&&se!=="ledge"&&(se="ledge"),se==="island"&&(P>g-4||$.length<3||$.some(oe=>!f(oe,P+1)||u(oe,P+1)!==0))&&(se="ledge"),(se==="brick"||se===
"qline")&&$.length<3&&(se="ledge");let le=!1;if(se==="ledge")for(let oe of z)p(oe,P,5),le=!0;else if(se==="brick"){for(let xe of $)p(xe,P,3);let oe=$[1+Math.floor(s()*($.length-2))];p(oe,P,4),le=!0}else if(se===
"island"){for(let oe of $)p(oe,P,1),p(oe,P+1,2);le=!0}else{for(let oe=0;oe<$.length;oe+=2)p($[oe],P,4);le=!0}le&&(j=se),F+=H+(le?2+Math.floor(s()*2):1)}})}let C=[];if(e>=300&&l>=8)for(let _ of[1,-1]){
let P=Math.max(4,Math.floor(a/4)),R=[];for(let j=3;j<g-3;j++)for(let H=0;H<P;H++){let J=_>0?a-1-H:H;(u(J,j)===5||u(J,j)===3)&&u(J,j-1)===0&&u(J-_,j-1)===0&&f(J,j-1)&&R.push([J,j])}if(!R.length)continue;
let[I,F]=R[Math.floor(s()*R.length)];p(I,F-1,7),C.push({c:I,r:F-1,x:I*24,y:h(F-1),timer:100+Math.floor(s()*200),dir:-_})}let M=null;if(a>=18){for(let _=a-5;_>a-11;_--)if(u(_,g)===1&&u(_,g-1)===0&&u(_+
1,g-1)===0){M={x:_*24+11,y:h(g),h:Math.min(5,g-2)*24};break}}for(let _ of S){let P=g-3,R=_.c0*24-40,I=(_.c1+1)*24-8+48;for(let F=Math.floor(R/24)-1;F<=Math.ceil(I/24);F++)for(let j of[P,P-1])u(F,j)===
5&&p(F,j,0);for(let F=Math.floor(R/24)-2;F<=Math.ceil(I/24)+1;F++)for(let j of[P-2,P-3])(u(F,j)===3||u(F,j)===4)&&p(F,j,5)}let E=[],B=[];for(let _=0;_<l;_++){let P=0;for(;P<a;){let R=u(P,_);if(R===1||
R===2||R===3||R===6||R===7||R===8){let I=P;for(;I+1<a&&[1,2,3,6,7,8].includes(u(I+1,_));)I++;E.push({x:P*24,y:h(_),w:(I-P+1)*24,h:24,kind:"tile"}),P=I+1}else if(R===4){let I={c:P,r:_,x:P*24,y:h(_),active:!0,
bump:0,reset:0};A.push(I),E.push({x:I.x,y:I.y,w:24,h:24,kind:"block",ref:I}),P++}else if(R===5){let I=P;for(;I+1<a&&u(I+1,_)===5;)I++;B.push({x:P*24,y:h(_),w:(I-P+1)*24,h:8,kind:"ledge"}),P=I+1}else P++}}
let K=[];for(let _ of S){let P=h(g-3);if(P<48)continue;let R=_.c0*24-40,I=(_.c1+1)*24-8,F={x:R,y:P,w:48,h:8,x0:R,x1:I,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};K.push(F),B.push(F)}let G={W:e,H:t,cols:a,rows:l,
oy:c,gTop:g,grid:d,at:u,solids:E,oneways:B,surfaces:[],edges:new Map,blocks:A,pipes:k,pits:S,movers:K,cannons:C,flag:M,rng:s,groundY:h(g)};Pv(G),Ov(G),Fv(G),G.steps=zv(G,f),Uv(G,s),G.decos=[];for(let _=0;_<
a;_++){if(u(_,g)!==1||u(_,g-1)!==0)continue;let P=s();P<.22?G.decos.push({type:"bush",x:_*24,y:G.groundY}):P<.36?G.decos.push({type:"flower",x:_*24+4,y:G.groundY,ph:Math.floor(s()*60)}):P<.42&&G.decos.
push({type:"tree",x:_*24,y:G.groundY})}return G}o(Wv,"buildLevel");var qv={pickGoal(e){let t=this.L,n=this.girl,r=Ho(t,e.id),s=[],a=o((h,f,g)=>{let b=null;for(let x of t.surfaces)h>=x.x0-2&&h<=x.x1+2&&x.y>=f&&x.y-f<=g&&(!b||x.y<b.y)&&(b=x);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let h of this.coins){if(!h.on||h.arc||h.loose&&!h.rest||h.skipUntil>this.frame)continue;let f=a(h.x+6,h.y+16,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"\
coin",ref:h,s:f,x:h.x+6,jump:h.y+16<f.y-28+2,w:(h.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let h of t.arcs){let f=h.live.filter(b=>b.on).length;if(!f||h.skipUntil>this.frame)continue;let g=r.
dist.get(h.from);g!==void 0&&s.push({kind:"arc",ref:h,s:t.surfaces[h.from],x:h.tx,jump:!1,w:(.5+.35*f)*(1+2*c),cost:g,far:c>.5})}for(let h of t.blocks){if(!h.active||h.skipUntil>this.frame)continue;let f=a(
h.x+24/2,h.y+24,70);if(!f)continue;let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"block",ref:h,s:f,x:h.x+24/2,jump:!0,w:1.3,cost:g})}for(let h of this.items){let f=a(h.x+11,h.y+h.h-1,40);if(!f)continue;
let g=r.dist.get(f.id);g!==void 0&&s.push({kind:"item",ref:h,s:f,x:h.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(h=>h!==e&&r.dist.has(h.id));for(let h of d){let f=this.frame-(n.seen.get(h.id)??-1e9),
g=Math.min(1,f/2400);if(g<.25)continue;let b=Math.abs(h.y-t.groundY)<1,x=(t.groundY-h.y)/t.groundY;s.push({kind:"wander",s:h,x:h.l+this.rng()*(h.r-h.l),jump:!1,w:g*(b?1.5:1+.35*x),cost:r.dist.get(h.id),
far:!0})}let u=null,p=-1;for(let h of s){if((h.kind==="block"||h.kind==="coin")&&Math.abs(Math.max(h.s.l,Math.min(h.s.r,h.x))-h.x)>(h.kind==="block"?6:8))continue;let f=h.w*(.6+this.rng()*.8)/(1+h.cost/
(h.far?520:140));f>p&&(p=f,u=h)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,s="jump"){let a=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=s!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let h=l.x+10/2;l.vx=Math.abs(n-h)>1.2?Math.sign(n-h)*1.4:0;let f=l.y+28,g=Lt(a,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&ft(l,u)){if(!(r.stompable&&l.vy>0&&f<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let b=r.path?r.path(p+10):null,x=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!ft(l,x))&&!!$o(a,l.x+10/2,l.y+28)}if(l.y>a.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,s=n.y+28;for(let a of this.enemies)if(a.state==="walk"&&
Math.abs(a.x+a.w/2-r)<110&&Math.abs(a.y+a.h-s)<64&&!this.safeJump(r,s,e,{x:a.x,y:a.y,w:a.w,h:a.h,vx:a.vx,path:this.enemyPath(a),stompable:a.kind!=="spiny"},t))return!1;for(let a of this.bullets)if(Math.
abs(a.x+8-r)<120&&Math.abs(a.y-s)<140&&!this.safeJump(r,s,e,{x:a.x,y:a.y,w:a.w,h:a.h,vx:a.vx,stompable:!0},t))return!1;for(let a of this.bats){if(a.dead)continue;let l=o(d=>({x:a.x+1+a.vx*d,y:a.baseY+
Math.sin((a.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>s-170&&c.y<s+20&&!this.safeJump(r,s,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let s=t-(r.x+8);if(Math.sign(s)===Math.sign(r.vx)&&Math.abs(s)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(Vp(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(Vp(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let s=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let a=Math.sign(t-s)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!a&&Math.sign(s-t)===Math.sign(e.vx)&&e.vx!==0;if(a&&Math.abs(s-t)<64||l&&Math.abs(s-t)<32){let c=Math.sign(s-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?s+r.vx*22:s+c,alt:[s+c,s+r.vx*22,s+c*1.6,t],stomp:d,from:s,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let s=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(s-t)<64&&Math.sign(t-s)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:s,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let s=r.x+11,a=r.baseY+Math.sin(r.t*.045)*20;if(a+12>e.y-4&&a<n&&Math.abs(s-t)<64&&Math.
sign(t-s)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:s,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:$o(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let s=e.ground&&!e.ground.mover?$o(this.L,t,n):null;if(!s){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=vr(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let a=Ho(this.L,s.id),l=this.L.surfaces.filter(c=>a.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:a.dist.get(c.id)},e.goalT=900,e.paths=a,e.pathsFrom=s.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,s=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,s)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,s))}else if(e.ground){
let c=e.ground.mover?null:$o(t,r,s),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let h of p)if(d.box?this.safeJump(r,s,h,d.box):(()=>{let f=vr(
t,r,s,"jump",h);return f&&f.s&&f.rise>=d.need})()){u=h;break}if(u===null&&!e.retreat){let h=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(h-r)>8&&(e.retreat=50,e.retreatTo=h)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let h=p.
x-r;Math.abs(h)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(h)}else{e.pathsFrom!==c.id&&(e.paths=Ho(t,c.id),e.pathsFrom=c.id);let h=jv(
e.paths,c.id,p.s.id);h?Math.abs(h.tx-r)<=1.4?(e.x=h.tx-10/2,e.wait>0?e.wait--:h.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(h.lx,h.mode))?e.wait=6:(this.startExec(h.mode,h.lx),n=Math.abs(h.lx-r)>1.2?
Math.sign(h.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(h.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,h=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let f=e.ride>240?[h*56,h*28,0,-h*28,-h*56,h*84,-h*84]:[h*56,h*34],g=!1;for(let b of f){let x=vr(t,r,s,"jump",r+b);if(x&&x.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
h*40,-h*40,h*70,-h*70]){let x=vr(t,r,s,"walk",r+b);if(x&&x.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let a=Lt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=a.ground,e.dist=(e.dist||0)+Math.abs(e.vx),a.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),a.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,a.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),a.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),a.bumped&&a.bumped.kind==="block"&&this.bumpBlock(a.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&ft(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)ft(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var aN=[-1,1],lN=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],cN={bug:[20,15],spiny:[20,14],blob:[18,13]},$v={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,s={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},a=!1;for(let l=0;l<80;l++){let c=Lt(t,s,!1);if(c.wall)break;if(c.ground){a=Math.abs(s.y-e.y)<30;break}}a||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Lt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let s=0;s<t;s++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=s=>r[Math.min(r.length-1,Math.max(0,s-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let a of e.
pipes)if(!(--a.timer>0)&&(a.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-a.x-14)<40&&Math.abs(l.y-a.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=cN[c];this.enemies.push({kind:c,x:a.x+24-d[0]/2,y:a.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*a.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:a.
y,hopT:40+Math.floor(n()*60),dir:a.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(a=>a.dropped)){let a=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(a.length){let l=a[Math.
floor(n()*a.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let a of this.
enemies){if(a.t++,a.state==="emerge"){a.y-=.35,a.y+a.h<=a.pipeY&&(a.y=a.pipeY-a.h,a.state="walk",a.noTurn=90);continue}if(a.noTurn>0&&a.noTurn--,a.state==="squish"){a.t>30&&(a.dead=!0);continue}if(a.state===
"flip"){a.vy+=.25,a.y+=a.vy,a.x+=a.vx,a.y>this.H+20&&(a.dead=!0);continue}if(a.state==="leave"){a.x+=a.vx,++a.leaveT>50&&(a.dead=!0);continue}if(a.kind==="blob"&&(this.blobStep(a),a.dead))continue;let l=a.
kind==="blob"?a.res:Lt(e,a,!1);if(l.wall&&a.t>500&&e.pipes.some(c=>a.y+a.h>c.y&&a.y<c.y+c.h*24&&(a.vx>0?Math.abs(a.x+a.w-c.x)<3:Math.abs(a.x-c.x-48)<3))){a.state="leave",a.leaveT=0;continue}if(l.wall&&
a.kind!=="blob"&&(a.vx=-a.vx),e.tunnel&&l.ground&&Math.abs(a.y+a.h-e.groundY)<1){let c=a.vx>0?a.x+a.w:a.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(a.x+a.w>e.tunnel.x0&&a.x<e.tunnel.x1&&a.inTunnel)&&(a.vx=-a.vx,
a.x+=a.vx*2,a.kind==="blob"&&(a.dir=-(a.dir||1))),a.inTunnel=a.x+a.w>e.tunnel.x0&&a.x<e.tunnel.x1}if(l.ground&&a.edgeTurn&&!(a.noTurn>0)&&a.kind!=="blob"){let c=a.vx>0?a.x+a.w+1:a.x-1;_v(e,c,a.y+a.h+1)||
(a.vx=-a.vx)}a.y>e.groundY+16&&(a.dead=!0,this.parts.push({type:"splash",x:a.x+10,y:e.groundY+14,t:0,life:22})),ft(t,a)&&(a.kind!=="spiny"&&t.vy>0&&t.y+28-a.y<11?(this.kill(a,!1),t.vy=-4.2,this.sparkle(
a.x+7,a.y),this.replanAir()):t.power>0?this.kill(a,!0):t.inv===0&&this.hit(!1,a.kind))}for(let a=0;a<this.enemies.length;a++)for(let l=a+1;l<this.enemies.length;l++){let c=this.enemies[a],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!ft(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(a=>a.dead)&&(this.enemies=this.
enemies.filter(a=>!a.dead));for(let a of this.bats){if(a.dead){--a.dead===0&&(a.x=a.vx>0?-16:this.W+2,a.t=0);continue}a.t++,a.x+=a.vx,a.x>this.W+20&&(a.x=-20),a.x<-20&&(a.x=this.W+20);let l={x:a.x+1,y:a.
baseY+Math.sin(a.t*.045)*20,w:20,h:12};ft(t,l)&&(t.vy>0&&t.y+28-l.y<10?(a.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(a.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let a of e.cannons)--a.timer>0||(a.timer=200+Math.floor(n()*220),this.bullets.push({x:a.dir<0?a.x-17:a.x+27,y:a.y+5,vx:1*a.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:a.dir<0?a.x-4:a.x+28,y:a.y+10,vx:.3*a.dir,vy:-.2,t:0,life:14}));let s=!1;for(let a of this.bullets)a.x+=a.vx,ft(t,a)&&(t.vy>0&&t.y+28-a.y<9?(a.dead=!0,t.vy=-4.2,this.addScore(200,a.x,a.
y),this.replanAir()):t.power>0?a.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(a.x<-20||a.x>this.W+20)&&(a.dead=!0),a.dead&&(s=!0);s&&(this.bullets=this.bullets.filter(a=>!a.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of aN)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of lN)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Hv={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},zc={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Hv,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Hv,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var dN=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],Jp=dN.map(e=>[...e].reverse().join("")),uN=22,jc=12,Uc=15,Xp=o(([e,t])=>[uN-1-e,t],"ngM"),Zp={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(Xp),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(Xp),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(Xp)},Yv=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],pN={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Jv(){return Array.from({length:40},()=>Array(30).fill("."))}o(Jv,"ngGrid");function wr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
o(wr,"ngPut");function ua(e,t,n,r){t.forEach((s,a)=>{for(let l=0;l<s.length;l++)s[l]!=="."&&wr(e,n+l,r+a,s[l])})}o(ua,"ngStamp");function em(e,t,n,r,s,a){t=Math.round(t),n=Math.round(n),r=Math.round(r),
s=Math.round(s);let l=Math.abs(r-t),c=-Math.abs(s-n),d=t<r?1:-1,u=n<s?1:-1,p=l+c;for(;wr(e,t,n,a),!(t===r&&n===s);){let h=2*p;h>=c&&(p+=c,t+=d),h<=l&&(p+=l,n+=u)}}o(em,"ngLine");function pa(e,t,n,r,s,a){
em(e,t,n,r,s,a),em(e,t+1,n,r+1,s,a)}o(pa,"ngThick");var Wc=o(e=>e*Math.PI/180,"ngRad");function Qv(e,t,n,r,s,a){let l=e+Math.sin(Wc(n))*s,c=t+Math.cos(Wc(n))*s,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Wc(
d))*a,ey:c+Math.cos(Wc(d))*a}}o(Qv,"ngLimb");function Xv(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([s,a])=>e[n+a]&&e[n+a][r+s]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}o(Xv,"ngOutline");function qc(e,t,n=()=>!0){let r=Jv();t(r),Xv(r);for(let s=0;s<40;s++)for(let a=0;a<30;a++)r[s][a]!=="."&&n(a,s,r[s][a])&&(e[s][a]=r[s][a])}o(qc,"n\
gLayer");var Yo={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Vv(e){let t=Jv(),n=14,r=3,s=4,a=38-r-s+(e.bob||0),l=["b","f"].map(E=>{let[B,K]=e.legs[E];return{k:E,...Qv(n+(E==="f"?1:-2),a,B,-K,
r,s)}}),c=e.lift==null?38-Math.max(...l.map(E=>E.ey)):-e.lift;a+=c;for(let E of l)E.ky+=c,E.ey+=c;let d=e.lean||0,u=a-2,p=u-Yv.length,h=p+1,f=n-jc+d,g=p-Jp.length+1+(e.lag||0),b=o(E=>{let B=n+d+(E==="\
f"?Yo.dx:-Yo.dx),[K,G]=e.arms[E];return{sx:B,...Qv(B,h+1,K,G,Yo.upper,Yo.fore)}},"arm"),x=o((E,B)=>{let K=Yo.thick?pa:em,G=Yo.ink||"W";K(E,B.sx,h+1,B.kx,B.ky,G),K(E,B.kx,B.ky,B.ex,B.ey,G),Yo.hand&&wr(
E,B.ex,B.ey+1,"W")},"drawArm"),y=o((E,B,K)=>{let G=Math.round(B.ex),_=Math.round(B.ey)+1;for(let P=-1;P<=(K?2:1);P++)wr(E,G+P,_,"K");wr(E,G,_-1,"K"),wr(E,G+1,_-1,"K")},"shoe"),k=Jp.slice(Uc),v=k.map(E=>E.
slice(0,jc-1)),S=k.map(E=>".".repeat(jc-1)+E.slice(jc-1));ua(t,v,f,g+Uc);let A=b("b");qc(t,E=>x(E,A));let w=l[0];qc(t,E=>{pa(E,n-2,a,w.kx,w.ky,"W"),pa(E,w.kx,w.ky,w.ex,w.ey,"W")}),y(t,w,!1),ua(t,pN[e.
skirt||"still"],n-6,u),ua(t,Yv,n-5+d,p);let C=l[1];if(qc(t,E=>{pa(E,n+1,a+1,C.kx,C.ky,"W"),pa(E,C.kx,C.ky,C.ex,C.ey,"W")},(E,B,K)=>!(K==="K"&&B<a+1)),y(t,C,!0),ua(t,Jp.slice(0,Uc),f,g),ua(t,S,f,g+Uc),
e.blink)for(let[E,B]of Zp.open)wr(t,f+E,g+B,"W");if(e.eyes==="x"){for(let[E,B]of Zp.hurtW)wr(t,f+E,g+B,"W");for(let[E,B]of Zp.hurtK)wr(t,f+E,g+B,"K")}let M=b("f");return qc(t,E=>x(E,M)),Xv(t),t.map(E=>E.
join(""))}o(Vv,"ngDraw");var mN=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,s=o(a=>[38*Math.sin(a),12+62*Math.max(0,Math.cos(a))*(.6+.4*Math.max(0,Math.sin(a)+.4))],"leg");e.run.push({legs:{f:s(r),b:s(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Zv(){let e={};for(let[t,n]of Object.entries(mN))e[t]=Array.isArray(n)?n.
map(Vv):Vv(n);return e}o(Zv,"ngFrames");var ew=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],tw=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],nw=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],tm=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],rw=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],ow=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],nm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],sw=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var iw=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],aw=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],lw=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],cw=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],dw=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],uw=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Sr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}o(Sr,"canvas");function Ar(e,t){let n=Sr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((s,a)=>{for(let l=0;l<
s.length;l++){let c=s[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,a,1,1))}}),n}o(Ar,"sprite");function fN(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),s=e.width,a=e.height,
l=o((d,u)=>d>=0&&u>=0&&d<s&&u<a&&r.data[(u*s+d)*4+3]>0,"on"),c=[];for(let d=0;d<a;d++)for(let u=0;u<s;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}o(fN,"outlined");function kr(e,t){let n=Ar(e,t);return[n,pw(n)]}o(kr,"pair");function pw(e){let t=Sr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}o(pw,"flipped");var hN=Zv();function mw(e){let t=zc[e],n=o((a,l)=>{let c=a[0].length+2,d=Ar([".".repeat(c),...a.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
fN(d,t.girlLine),[d,pw(d)]},"pairO"),r=o(a=>Object.fromEntries(Object.entries(hN).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,a)):n(c,a)])),"set"),s=r(t.girl);return s.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:s,bug:iw.map(a=>kr(a,t.bug)),bugFlat:kr(aw,t.bug),spiny:lw.map(a=>kr(a,t.spiny)),blob:cw.map(a=>kr(a,t.blob)),blobFlat:kr(dw,t.blob),bat:uw.map(a=>kr(a,t.bat)),bullet:kr(tw,t.bullet),cannon:kr(
rw,t.cannon),coin:ew.map(a=>Ar(a,t.coin)),coinHud:Ar(ow,t.coin),wing:kr(nw,t.wing),heart:Ar(nm,{K:t.hud[0],R:t.hud[2]}),heartOff:Ar(nm,{K:t.hud[0],R:t.hud[4]}),spark:sw.map(a=>Ar(a,{W:t.spark})),q:Ar(
tm,{K:t.block[3]}),qHi:Ar(tm,{K:t.block[2]})}}o(mw,"makeSprites");var gN={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},bN={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},ma=new Map;function fw(e,t){return ma.has(e)||(ma.size>300&&ma.clear(),ma.set(e,t())),
ma.get(e)}o(fw,"remember");function $c(e,t){return fw(`t|${e}|${t}`,()=>{let n=Sr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((s,a)=>{(gN[s]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(a*6+u,d,1,1)})}),n})}o($c,"pixelText");function hw(e,t){return fw(`s|${e}|${t}`,()=>{let n=Sr(e.length*4+2,7),r=n.getContext("2d");for(let s=0;s<e.length;s++){
let a=bN[e[s]];if(a)for(let l=0;l<15;l++){if(a[l]!=="1")continue;let c=s*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}o(hw,"smal\
lText");function gw(e,t){let n=e.p,r=e.W,s=e.H-10,a=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,s,r,10),t.fillStyle=n.hud[4],t.fillRect(0,s,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?a.heart:
a.heartOff,l,s+2),l+=9;l+=6,t.drawImage(a.coinHud,l,s+1),l+=10;let c=$c("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,s+2),l+=c.width+6;let d=$c("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=$c("DEMO PLAY",n.hud[3]),p=$c("WORLD 1-1",n.hud[1]),h=r-6-u.width;e.frame%70<48&&t.drawImage(u,h,s+2);let f=Math.round(r/2-d.width/2);f>l+8&&f+d.width<h-8&&t.drawImage(d,f,s+2),r>420&&
l+14+p.width<f-12&&t.drawImage(p,l+14,s+2)}o(gw,"drawHud");var xN=o(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),yN=[[3,3],[20,3],[3,20],[20,20]],vN=[[4,4],[19,4],[4,19],[19,19]],wN=[0,0,1,2,3],kN=[-6,-2,2,6],AN=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],bw={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=zc[e],this.spr=mw(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,s=Sr(t,n+2),a=s.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);a.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],a.fillRect(c,l,1,1)}return s},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let s=this.bg=Sr(n,r),a=s.getContext("2d");{let f=t.sky.length,g=a.createImageData(n,r),b=t.sky.map(xN);for(let x=0;x<r;x++){let y=x/r*f,k=Math.min(
f-1,Math.floor(y)),v=y-k;for(let S=0;S<n;S++){let A=k;k<f-1&&v>.78&&(A=(S+x)%2===0?k+1:k),k<f-1&&v>.9&&(A=k+1-((S+x*3)%4===0?1:0));let w=(x*n+S)*4,C=b[A];g.data[w]=C[0],g.data[w+1]=C[1],g.data[w+2]=C[2],
g.data[w+3]=255}}if(a.putImageData(g,0,0),t.dither)for(let x=0;x<r*.6;x+=4)for(let y=x/4%2*2;y<n;y+=4)a.fillStyle=t.dither,a.fillRect(y,x,1,1);if(t.moon){let x=Math.round(n*.84),y=Math.round(Math.min(
40,r*.14));a.fillStyle=t.moon;for(let k=-9;k<=9;k++)for(let v=-9;v<=9;v++)v*v+k*k<=81&&(v+4)**2+(k-2)**2>40&&a.fillRect(x+v,y+k,1,1)}}this.stars=[];let l=[];if(t.stars){let f=Math.round(n*r/1500);for(let g=0;g<
f;g++){let b=this.rng(),x={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};x.tw?this.
stars.push(x):l.push(x)}}let c=e.groundY,d=o((f,g,b,x,y,k)=>{a.fillStyle=k;for(let v=0;v<n;v++){let S=Math.round(g+f*(.5+.5*Math.sin(v*b+y))+f*.35*Math.sin(v*x+y*2));a.fillRect(v,c-S,1,S)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let f=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)a.fillStyle=g.lvl?t.cloud[1]:f,a.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Sr(n,r),p=u.getContext("2d"),h=o(f=>f===1||f===2||f===3||f===4||f===6||f===7||f===8,"isSolidTop");for(let f of e.decos)f.type==="tree"&&this.drawTree(p,f.x,f.y);for(let f=0;f<
e.rows;f++)for(let g=0;g<e.cols;g++){let b=e.at(g,f),x=g*24,y=e.oy+f*24;b===1?this.drawGround(p,x,y,!h(e.at(g,f-1)),e.at(g-1,f)===0,e.at(g+1,f)===0):b===2?this.drawDirt(p,x,y,e.at(g-1,f)===0,e.at(g+1,
f)===0,f<e.gTop&&e.at(g,f+1)===0):b===3?this.drawBrick(p,x,y):b===5?this.drawLedge(p,x,y,e.at(g-1,f)!==5,e.at(g+1,f)!==5):b===8&&this.drawStone(p,x,y)}for(let f of e.pipes)this.drawPipe(p,f.x,f.y,f.h);
for(let f of e.cannons)this.drawCannon(p,f.x,f.y,f.dir);e.flag&&this.drawPole(p,e.flag);for(let f of e.decos)f.type==="bush"&&this.drawBush(p,f.x,f.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,s=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let a=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(s+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:a,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(s*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,h]of yN)
this.px(e,n.block[3],c.x+p,d+h,1,1);let u=(s>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of vN)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let h=0;h<u;h++)(h+(s>>3))%6<2&&this.px(e,n.water[1],d+h,p,1,1);for(let h=0;h<
u;h+=1)(h*3+(s>>4))%11===0&&this.px(e,n.water[1],d+h,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=s+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=s>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&s&4)continue;let d=wN[(s+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((s>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&s&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(s>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[s>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(s>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[s>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let h=u[p>0?0:1];e.drawImage(h,Math.round(l.x+10/2-h.width/2),Math.round(l.y+28-h.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(hw(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of kN)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||gw(this,e)},px(e,t,n,r,s=1,a=1){e.fillStyle=t,e.fillRect(n,
r,s,a)},drawGround(e,t,n,r,s,a){let l=this.p;if(this.drawDirt(e,t,n,s,a),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);s&&this.px(e,l.grass[2],t,n,1,6),a&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,s,a){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),a){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of AN)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
px(e,l.dirt[2],t+c,n+d+1,1,1);r&&this.px(e,l.dirt[2],t,n,1,24),s&&this.px(e,l.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.
px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),
this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+18,n+12,5,1)},drawLedge(e,t,n,r,s){let a=this.p;this.px(e,a.ledge[0],t,n,24,
1),this.px(e,a.ledge[1],t,n+1,24,6),this.px(e,a.ledge[2],t,n+7,24,1),this.px(e,a.ledge[0],t,n+2,24,1);for(let l=3;l<24;l+=8)this.px(e,a.ledge[2],t+l,n+4,2,2),this.px(e,a.ledge[0],t+l,n+4,1,1);r&&(this.
px(e,a.ledge[2],t,n,1,8),this.px(e,a.ledge[2],t+3,n+8,3,4),this.px(e,a.ledge[2],t+4,n+12,1,2)),s&&(this.px(e,a.ledge[2],t+24-1,n,1,8),this.px(e,a.ledge[2],t+24-6,n+8,3,4),this.px(e,a.ledge[2],t+24-5,n+
12,1,2))},drawPipe(e,t,n,r=2){let s=this.p,a=48,l=12,c=r*24-l;this.px(e,s.pipe[3],t,n,a,l),this.px(e,s.pipe[0],t+1,n+1,a-2,l-2),this.px(e,s.pipe[2],t+5,n+1,4,l-2),this.px(e,s.pipe[1],t+a-9,n+1,7,l-2),
this.px(e,s.pipe[3],t+3,n+l,a-6,c),this.px(e,s.pipe[0],t+4,n+l,a-8,c),this.px(e,s.pipe[2],t+8,n+l,4,c),this.px(e,s.pipe[1],t+a-13,n+l,7,c)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],
r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],
t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,
n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(
e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLLDD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((a,l)=>{for(let c=0;c<24;c++){let d=a[c];d!=="."&&this.px(e,d==="L"?r.deco[0]:r.deco[1],t+c,n-7+l,1,1)}})},drawTree(e,t,n){let r=this.p;this.
px(e,r.dirt[2],t+6,n-22,4,22);for(let s=-40;s<-16;s++)for(let a=-6;a<22;a++){let l=a-8,c=s+28;l*l/160+c*c/120<=1&&this.px(e,c>4||l>6?r.deco[1]:r.deco[0],t+a,n+s)}},drawEnemy(e,t){let n=this.spr,r=t.kind||
"bug",s=(r==="blob"?t.dir||1:t.vx)>0?0:1,a=Math.round(t.x-1),l=Math.round(t.y+t.h),c;if(r==="bug"?c=t.state==="squish"?n.bugFlat[s]:n.bug[t.state==="flip"?0:(t.t>>3)%4][s]:r==="spiny"?c=n.spiny[t.state===
"flip"?0:t.t>>3&1][s]:c=t.state==="squish"?n.blobFlat[s]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][s],t.state==="flip"){e.save(),e.translate(a,l),e.scale(1,-1),e.drawImage(c,0,0),
e.restore();return}e.drawImage(c,a,l-c.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let s=this.p;this.px(e,s.ledge[0],t,n,r,1),this.px(e,s.ledge[1],t,n+1,r,6),this.px(e,s.ledge[0],
t,n+2,r,1),this.px(e,s.ledge[2],t,n+7,r,1),this.px(e,s.ledge[2],t,n,1,8),this.px(e,s.ledge[2],t+r-1,n,1,8);for(let a=4;a<r-2;a+=8)this.px(e,s.ledge[2],t+a,n+4,2,2)}};var fa=class{static{o(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Gc(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=Wv(t,n,this.seed,r);let s=this.L;this.coins=s.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of s.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let a=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<a;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=s.surfaces.filter(u=>Math.abs(u.y-s.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||s.surfaces[0];this.spawnSurface=
c;let d=Ho(s,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let s=this.
rng,a=26+Math.floor(s()*26),l=10+Math.floor(s()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+s()*(a-12),cy:l-4-s()*(l-8),r:4+s()*(l*.55)});return c.push({cx:a/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:a,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let s of t.movers){let a=s.x+s.vx;(a<s.x0||a>s.x1)&&(s.vx=-s.vx),s.dx=s.vx,s.x+=s.vx}for(let s of this.
clouds)s.x+=s.vx,s.x>this.W+4&&(s.x=-s.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let s of t.blocks)s.bump>0&&s.bump--;let n=!1;for(let s of this.coins){if(!s.on){s.loose?n=!0:
s.pending&&--s.t<=0&&(s.on=!0,s.pending=!1,this.sparkle(s.x+2,s.y+4));continue}s.loose&&(s.rest||(Lt(t,s,!1).ground&&(s.rest=!0,s.vx=0),s.vx*=.96),(--s.life<=0||s.y>this.H)&&(s.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(s=>s.on||!s.loose));let r=0;for(let s=0;s<this.parts.length;s++){let a=this.parts[s];a.t++,a.x+=a.vx||0,a.y+=a.vy||0,a.g&&(a.vy+=a.g),a.t<a.life&&(this.parts[r++]=a)}this.parts.length=
r}};Object.assign(fa.prototype,qv,$v,bw);var xw={id:"platformer",css:[Mv],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let s=Iv({host:e,canvasEl:r,
makeWorld:o(a=>new fa(a),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{s(),r.remove()}}};var Hc=[xw];var yw=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var vw=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var ww=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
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
- 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${$e};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(--ui-text-tertiary);font-style:normal}
.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary);cursor:pointer;fo\
nt:700
15px/1 ${$e};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decoration:underline;text-und\
erline-offset:6px}
.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transparent)}.cs-opt-body{display:\
grid;
gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-height:41px;overflow-y:aut\
o;
overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:pointer;display:gr\
id;
font:700 19px/1 ${$e};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{grid-template-\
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
- 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${$e};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-text-secondary);font:13px/1.5 ${ee};margin:0}.cs-opt-dlg
form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:700 22px/1 ${$e};letter-s\
pacing:.12em;
outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-dlg input[type=password]{font:15px/1 ${ee};
letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:0;color:var(--ui-text-primary);cursor:\
pointer;
font:700 19px/1 ${$e};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(--ui-accent) 20%,transparent);outline:none}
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
16px;width:calc(100% - 24px)}.cs-opt-box h2{font-size:30px}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr)}.cs-opt-row{--cs-opt-mark: 20px;font-size:15px}.cs-opt-row>span{gap:8px}}`;var kw=`.cs-seg button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1p\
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
cursor:pointer;font:700 18px/.9 ${$e};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;var Aw=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
${ee};margin:0;max-height:160px;overflow:auto;padding:8px 10px;white-space:pre-wrap}`;var Yc="",rm=new WeakMap,Sw="hermretro-page-style";function SN(e){let t=o(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[Tc,kw,Aw,ww,vw,...Hc.flatMap(n=>n.css??[]),...e.flatMap(
t),yw].join("")}o(SN,"composeStyles");function Ew(e){Yc=SN(e)}o(Ew,"installPageStyles");function Qc(){return pe(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=rm.get(e);if(!t){let n=e.
getElementById(Sw);n||(n=e.createElement("style"),n.id=Sw,e.head.appendChild(n)),t={count:0,node:n},rm.set(e,t)}return t.node.textContent!==Yc&&(t.node.textContent=Yc),t.count+=1,()=>{t.count-=1,t.count<=
0&&(t.node.remove(),rm.delete(e))}},[]),typeof document>"u"||!document.head?i("style",{children:Yc}):null}o(Qc,"PageStyle");var Cw=ye(!0),Er=ye(0),ha=ye({}),Vc=ye({}),Xs=new Map,Jc=new Set,om=o(e=>`side:${e}`,"sideSurface"),Kw=o(e=>`${Y}.emulator.${e}`,"sideKey");var Xc=o((e,t)=>Vc.set({...Vc.get(),[e]:t}),"wait");function Zc(e,t){if(!t||typeof O.openWorkspace!="function")return!1;let n=Kw(t.id),r=om(t.id),s=document.documentElement.dataset.shell==="portal";s?
Xc(t.id,!0):Kt(r);try{let a=O.openWorkspace(n,{...s?{surface:"tool-panel",tabLead:o(()=>i(D,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:o(()=>i(CN,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:o(()=>{Xs.delete(t.id),Xc(t.id,!1),nn(r)},"onClose")});return Xs.set(t.id,typeof a=="function"?a:()=>{}),
!0}catch(a){return Xc(t.id,!1),nn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(a?.message??a)),!1}}o(Zc,"openSideEmulator");function EN(e){let[t,n]=N(typeof ResizeObserver!=
"function");return T(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}o(EN,"useOnScreen");function CN({ctx:e,initialGame:t,paneId:n}){let r=t.id,s=r===kt,a=om(r),l=ce(_t),c=ce(Er),[d]=N(()=>typeof O.
paneVisibility=="function"?O.paneVisibility(n):Cw),u=L(null),p=EN(u),h=ce(d)!==!1&&p,f=!!ce(Vc)[r],g=l===a,b=g&&h&&!s;T(()=>{h&&(f||l===null)&&(Xc(r,!1),Kt(a))},[l,h,f]),T(()=>()=>nn(a),[]);let x=Se({
queryKey:[Y,"gameBuildStatus","side",r],queryFn:o(()=>Ic(xt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),y=L({checking:b,tick:c}),k=x.data?.code==="NO_GAME";T(()=>Zo("game\
s.removed",q=>q?.id===r&&void x.refetch?.()),[r]),T(()=>{k&&!x.isError&&!x.isFetching&&Xs.get(r)?.()},[k,x.isError,x.isFetching]),T(()=>{let q=y.current;y.current={checking:b,tick:c},b&&(!q.checking||
c!==q.tick)&&x.refetch?.({cancelRefetch:q.checking})},[b,c]);let v=s?bo:x.data?.game??(x.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[S,A]=N(0),[w,C]=N(null),[M,E]=N(!1),B=ce(ha)[r]??null,K=L(B?.seq??
0),[G,_]=N(null);T(()=>{let q=B?.seq??0;q!==K.current&&(K.current=q,C(null),A(se=>se+1))},[B?.seq]);let P=B?.note&&G!==B.seq?B.note:null,{player:R,opened:I}=Gs({scope:"side",id:r,reload:S,game:x.data?.
game,queryFn:o(async()=>(await Ut(pn,{id:r},3e4)).data,"queryFn"),enabled:g}),F=L(null),j=L(null),H=x.isError?null:Os(x.data?.game,R.data),J=!!(g&&H&&w!==H),Q=g&&R.data?.url?`${I}:${R.data.url}`:null,
z=_n({ctx:e,frameKey:Q,frameRef:F,onAnnotate:o(q=>ic(e,v,q),"onAnnotate"),scopeRef:u,visible:g&&h}),$=!!x.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulato\
r",ref:u,children:[i(Qc,{},"style"),...g?[i(Dc,{capturesOpen:M,ctx:e,focused:z.focused,game:v,hardwareOn:$,onAsk:o(()=>ac(e,v,z.snap),"onAsk"),onFull:o(()=>{j.current?.requestFullscreen?.()?.catch?.(()=>{})},
"onFull"),onToggleCaptures:o(()=>E(q=>!q),"onToggleCaptures"),player:R},"bar"),P?m("div",{className:"cs-side-note",role:"note",children:[i(D,{name:"comment",size:14}),i("span",{className:"cs-side-note\
-text",children:P}),i("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:o(()=>_(B.seq),"onClick"),title:"Dismiss",type:"button",children:i(D,{name:"close",size:12})})]},"note"):
null,i(zn,{game:v,onRefresh:o(()=>A(q=>q+1),"onRefresh"),player:R,refreshing:R.isFetching},"notice"),i(jn,{ctx:e,frameKey:Q,frameRef:F,game:v,player:R,ready:z.frame.ready,stageRef:j,visible:!0,over:i(
Oc,{game:v,onLater:o(()=>C(H),"onLater"),onReload:o(()=>A(q=>q+1),"onReload"),rebuilt:J},"over")},"player")]:[i(to,{onBring:o(()=>Kt(a),"onBring"),where:"Playing in hermretro"},"away")]]})}o(CN,"SideE\
mulator");function Nw({ctx:e,game:t,canMovePlayer:n}){let r=typeof O.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[i("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),i("span",{className:"cs-grow"}),r&&t?m(U,{onClick:o(()=>{n()&&Zc(e,t)&&document.documentElement.dataset.shell==="portal"&&ss("page",()=>O.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[i(D,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}o(Nw,"SideEmulatorRow");function KN(e){let t=e?.name==="tool_call"?bn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Ki||e.error)return null;let n=In(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}o(KN,"presentedGame");function Bw(e,{gameId:t,title:n,note:r,presentedAt:s},{fromBuild:a=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${s??""}`;if(s!=null&&
Jc.has(u))return!1;Jc.add(u);let p=ha.get();if(Number.isFinite(s)&&p[t]?.t!=null&&s<p[t].t)return!1;let f={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:s??null};return ha.set(
{...p,[t]:f}),Jn("emulator.presented",{gameId:t,...f,fromHistory:l,sessionId:c,conversationId:d}),Er.set(Er.get()+1),a||yu()===t?!1:Zc(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}o(Bw,"presentGame");
var NN=Bn();function Rw(e){let t=NN(e,()=>{Jc.clear();for(let l of[...Xs.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof O.onEvent=="function"?O.onEvent:null;if(!n)return;let r=performance.
now(),s=null,a=null;t.add(()=>a?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?bn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(zh.has(u))Er.set(Er.get()+1);else if(u===Ki){let p=KN(c);p&&Bw(e,p,{fromBuild:p.buildConversation===!0||Ri(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;a?.();let c=o(async()=>{if(!t.active())return;Er.set(Er.get()+1);let u,p=s;try{u=(await Ut(Ia,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(s=Math.max(s??0,u.now-1));let h=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),f=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let b of f)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>h&&g.set(b.gameId,b);for(let b of g.values()){let x=b.buildConversation===!0||Ri(b.sessionId)||Ri(b.conversationId);Bw(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:x,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);a=typeof d=="function"?d:null}))}o(Rw,"watchBuilds");function Mw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:s}=Ye(no);return[i(Dc,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&s,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),i(zn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}o(Mw,"Emulator");function Pw({shell:e}){let{player:t}=e;return i(Oc,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}o(Pw,"EmulatorOverPlayer");var _w=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function BN({shell:e,canMovePlayer:t}){return i(Nw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}o(BN,"BelowPlayer");function RN({nav:e}){return e.playing&&e.page!=="emulator"?i("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}o(RN,"EmulatorBadge");var Tw={id:"emulator",label:"Emulator",Page:Mw,Badge:RN,pad:"flush",BelowPlayer:BN,OverPlayer:Pw,css:[_w],register:Rw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var ba={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},mo=o(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function Qo(e){if(!mo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}o(Qo,"d\
uration");var xa=o(e=>mo(e)?`$${e.toFixed(2)}`:"—","usd"),Et=o(e=>mo(e)?e.toLocaleString("en-US"):"—","count");function ed(e){return mo(e)?e<1e4?Et(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}o(ed,"compact");function Ft(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}o(Ft,"batchTitle");var im={gbdk:"GBDK",gbstudio:"GB Studio"},Hn=o(e=>mo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),Wt=[{key:"time",label:"Time",of:o(e=>e.result?.seconds,"of"),show:Qo},{key:"cost",label:"Cost",of:o(e=>e.result?.
cost?.usd,"of"),show:xa},{key:"tools",label:"Tool calls",of:o(e=>e.result?.tool_calls,"of"),show:Et},{key:"mistakes",label:"Mistakes",of:o(e=>e.result?.tool_errors,"of"),show:Et},{key:"builds",label:"\
Builds",of:o(e=>e.result?.builds,"of"),show:Et}],ga=o((e,t)=>mo(e.of(t))?e.of(t):null,"reported"),sm=o(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),td=o(e=>sm(e)===0,"isRanked");
function am(e,t){let n=t.filter(r=>td(r)&&ga(e,r)!==null);return n.length?n.reduce((r,s)=>e.of(s)<e.of(r)?s:r):null}o(am,"best");function Iw(e,t,n){let r=Math.max(0,...n.map(a=>ga(e,a)??0)),s=ga(e,t);
return s===null||r===0?0:s/r}o(Iw,"share");function Dw(e,t,n){let r=o(s=>ga(t,s),"value");return[...e].sort((s,a)=>sm(s)-sm(a)||(r(s)===null)-(r(a)===null)||(n?r(a)-r(s):r(s)-r(a)))}o(Dw,"boardOrder");
var Ow=o((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:mo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Gw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=o(r=>t.length&&t.every(s=>ga(r,s)!==null)?t.reduce((s,a)=>s+r.of(a),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(Wt[0]),usd:n(Wt[1])}}o(Gw,"totals");var MN=[{label:"\
Fastest",metric:Wt[0]},{label:"Cheapest to finish",metric:Wt[1]},{label:"Fewest mistakes",metric:Wt[3]}],Lw=o(e=>MN.map(({label:t,metric:n})=>({label:t,run:am(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Fw(e){let t=new Map;for(let n of e)for(let[r,s]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(mo(s)?s:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}o(Fw,"toolRows");function lm(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?ba.stopped:
`${t} of ${e.runs.length} finished`}}o(lm,"batchState");function nd({batch:e}){let{state:t,told:n}=lm(e);return i("span",{className:"cs-bm-state","data-state":t,children:n})}o(nd,"BatchState");function cm({target:e,store:t,batch:n,folder:r,enabled:s}){let a=Se({enabled:s,queryKey:[Y,"benchmarkCover",e.key,t,n,r],queryFn:o(()=>e.call(Xm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return a.data?.ok?a.data.cover:null}o(cm,"useCover");function rd(e,t){let n=o(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>pt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],s=new Map(e.map(c=>[c.folder,0])),a=o(c=>r[s.get(c.folder)](c),"label"),l=o(()=>e.filter(
c=>s.get(c.folder)<r.length-1&&e.some(d=>d!==c&&a(d)===a(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>s.set(d.folder,s.get(d.folder)+1));return new Map(e.map(c=>[c.folder,a(c)]))}o(rd,"run\
Labels");function Zs({target:e,store:t,batch:n,run:r,label:s,onClick:a}){let l=!!r.game?.made,c=cm({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return i(Vt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:s,onClick:a,title:l?r.game.title??s:d?ba[r.state]:"No game"})}o(Zs,"RunCart");function ei({run:e,
label:t,catalog:n,marks:r}){let s=n.providers.find(a=>a.slug===e.provider);return[i("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[i(rn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),s?.name??e.provider]},"by")]}o(ei,"RunName");var od=o(({run:e})=>i("span",{className:"cs-bm-state","da\
ta-state":e.state,children:ba[e.state]??e.state}),"RunState");function sd({target:e,store:t,batch:n,run:r,onScreen:s}){let a=!["waiting","running","not_run"].includes(r.state),l=cm({target:e,store:t,batch:n,folder:r.folder,enabled:s&&a}),{name:c}=pt(r.model);return i(
Vt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}o(sd,"StripCart");function zw({target:e,store:t,batch:n,ticked:r,onTick:s,onOpen:a}){let[l,c]=ws(),d=Ft(n),u=Hn(n);return m("li",{className:s?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[s?i("input",{"aria-lab\
el":`Choose ${d}, ${u}`,checked:r,disabled:n.state==="running",onChange:s,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:a,type:"button",children:[i("b",{children:d}),i("span",{children:u})]}),
i("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>i(sd,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),i(nd,{batch:n})]})}o(zw,"BatchRow");function qt({call:e,store:t,reread:n}){let[r,s]=N(!1),[a,l]=N(null);return{busy:r,problem:a,forget:o(()=>l(null),"forget"),ask:o(async(d,u)=>{s(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{s(!1)}return null},"ask")}}o(qt,"useStoreChange");function id({target:e,store:t,reread:n,onDeleted:r}){let s=qt({call:e.call,store:t,reread:n}),[a,l]=N(null),c=o(async()=>{let{ids:u}=a;l(null);let p=await s.ask(Vm,{batches:u});p&&r(p.deleted)},"remov\
e"),d=i(ct,{open:!!a,onOpenChange:o(u=>{u||l(null)},"onOpenChange"),children:a?m(dt,{children:[i(ot,{children:i(st,{children:`Delete ${a.title}?`})}),i(zt,{children:[i(U,{onClick:o(()=>{c()},"onClick"),
size:"sm",variant:"destructive",children:"Delete"},"delete"),i(U,{onClick:o(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:o((u,p)=>l({ids:u,title:p}),
"ask"),dialog:d,busy:s.busy,problem:s.problem}}o(id,"useDeleteBatches");var PN=8;function jw({target:e,store:t,reread:n,batches:r,onBack:s,onOpen:a,onCompare:l,onDeleted:c}){let[d,u]=N(null),p=(d??[]).filter(x=>r.some(y=>y.id===x&&y.state!=="running")),h=o(x=>u(p.includes(
x)?p.filter(y=>y!==x):[...p,x]),"tick"),f=id({target:e,store:t,reread:n,onDeleted:o(x=>{u(y=>y?.filter(k=>!x.includes(k))??null),c(x)},"onDeleted")}),g=o(()=>{let x=p.length===1?r.find(y=>y.id===p[0]):
null;f.ask(p,x?Ft(x):`${p.length} batches`)},"askDelete"),b=d?[i(U,{disabled:f.busy||!p.length,onClick:g,size:"sm",variant:"outline",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),i(U,{disabled:p.
length<2||p.length>PN,onClick:o(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:"Compare"},"compare"),i(U,{onClick:o(()=>u(null),"onClick"),size:"sm",variant:"\
ghost",children:"Done"},"done")]:[i(U,{onClick:o(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"select")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"\
cs-bm-top",children:[i(U,{onClick:s,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),i("span",{className:"cs-bm-grow"},"grow"),...b]}),f.problem?i("p",{className:"cs-bm-note",role:"alert",children:f.
problem}):null,i("ol",{className:"cs-bm-rows",children:r.map(x=>i(zw,{batch:x,onOpen:o(()=>a(x.id),"onOpen"),onTick:d?()=>h(x.id):null,store:t,target:e,ticked:p.includes(x.id)},x.id))}),f.dialog]})}o(
jw,"AllBatches");var _N=5,Uw=212,TN=40,IN=6,DN=o(e=>Math.max(0,Math.min(IN,Math.floor((e+TN)/Uw)-1)),"stacksThatFit");function ON({target:e,store:t,batch:n,onOpen:r}){let[s,a]=ws(),l=Ft(n);return m("div",{className:"c\
s-bm-stack",ref:s,children:[i("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,_N).map(c=>i(sd,{batch:n.id,onScreen:a,run:c,store:t,target:e},c.folder))}),m("button",{"aria-lab\
el":`${l}, ${Hn(n)}, ${lm(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[i("b",{children:l}),i(nd,{batch:n})]})]})}o(ON,"BatchStack");function Ww({target:e,store:t,batches:n,
onOpen:r,onAll:s}){let a=L(null),[l,c]=N(5*Uw);return T(()=>{let d=a.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=o(()=>c(d.clientWidth),"measure");return u(),Nt(u,d)},
[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:a,children:[...n.slice(0,DN(l)).map(d=>i(ON,{batch:d,onOpen:o(()=>r(d.id),"onOpen"),store:t,target:e},d.id)),m("button",
{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:s,type:"button",children:[i("span",{"aria-hidden":!0,className:"cs-bm-all-tile",children:n.length}),i("b",{children:"All ba\
tches"})]},"all")]})}o(Ww,"BatchShelf");var dm="benchmark",GN=2e4,LN=3e3,qw=o(e=>Kt(dm,e),"takePlayer"),ya=o(({onClick:e})=>m(U,{onClick:e,size:"sm",variant:"default",children:[i(D,{name:"play",size:14}),"Play"]}),"PlayButton");function $w({
ctx:e,target:t,store:n,batch:r,run:s,back:a,onBack:l}){let c=ce(_t)===dm,[d,u]=N(0),[p,h]=N(null),f=L(null),g={id:`benchmark:${r.id}/${s.folder}`,title:s.game?.title??a,source:!1};T(()=>()=>nn(dm),[]);
let b=L(c);T(()=>{c?b.current=!0:b.current&&l()},[c]);let[x,y]=N({attempt:-1}),k=x.attempt===d?x:{isFetching:!0};T(()=>{let E=c;return E&&t.call(rf,{store:n,batch:r.id,run:s.folder}).then(B=>({data:B?.
ok?B:{error:B?.error||"This game could not be played."}}),B=>({isError:!0,error:B})).then(B=>E&&y({attempt:d,...B})),()=>{E=!1}},[d,c]);let v=c&&k.data?.url?`${d}:${k.data.url}`:null,A=_n({ctx:e,frameKey:v,
frameRef:f,visible:c}).frame.ready,w=o(()=>u(E=>E+1),"again"),C=L({heard:!1,wait:null});T(()=>{let E=C.current={heard:!1,wait:null},B=o(K=>{f.current&&K.source===f.current.contentWindow&&K.data?.cs===
Tt.LISTENING&&(E.heard=!0)},"listen");return window.addEventListener("message",B),()=>{window.removeEventListener("message",B),clearTimeout(E.wait)}},[v]);let M=o(()=>{let E=C.current,B=o(()=>{E.heard||
h(v),E.heard=!1},"judge");clearTimeout(E.wait),E.heard?B():E.wait=setTimeout(B,LN)},"onLoad");return T(()=>{if(!v||A)return;let E=setTimeout(()=>h(v),GN);return()=>clearTimeout(E)},[v,A]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[i(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${a}`}),i("h2",{className:"cs-word cs-title",children:g.title})]}),i(zn,{game:g,onRefresh:w,
player:k,refreshing:k.isFetching}),v&&p===v?i("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[i("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),i(ya,{onClick:w})]})}):i(jn,{ctx:e,frameKey:v,frameRef:f,game:g,onLoad:M,player:k,ready:A,visible:!0})]})}o($w,"PlayView");var FN=[1,2,3,4,5];function ad({target:e,store:t,batch:n,run:r,label:s,refresh:a,reread:l}){let c=qt({call:e.call,store:t,reread:l}),d=o(async u=>{await c.ask(af,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),a()},"rate");return m("div",{className:"cs-bm-stars",children:[i("div",{"aria-label":`Your rating of ${s}`,role:"radiogroup",children:FN.map(u=>i("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:o(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?i("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}o(ad,"Stars");var Hw=o(e=>e.stopPropagation(),"keep"),zN={key:"time",down:!1};function jN({metric:e,run:t,runs:n,top:r,off:s}){let a=["cs-bm-measure",r?"best":"",s?"off":""].filter(Boolean).join(" ");return m("span",
{className:a,role:"cell",children:[i("b",{children:e.show(e.of(t))}),i("i",{children:i("u",{style:{width:`${Math.round(Iw(e,t,n)*100)}%`}})})]})}o(jN,"Measure");function UN({sort:e,running:t,onSort:n}){
let r=o((s,a)=>i("span",{role:"columnheader",...a,children:s}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...Wt.map(s=>t?r(s.label):r(m("button",{className:s.key===e.key?"on":"",onClick:o(()=>n(s.key),"onClick"),type:"button",children:[s.label,s.key===e.key?i(D,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":s.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}o(UN,"Head");function WN({target:e,
store:t,batch:n,run:r,label:s,running:a,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?i("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[i("span",
{onClick:Hw,role:"cell",children:!a&&r.result?i(ad,{batch:n.id,label:s,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),i("span",{onClick:Hw,role:"cell",children:r.game?.playable?i(ya,{onClick:o(
()=>d(r.folder),"onClick")}):null},"play")]}o(WN,"After");function Yw({target:e,store:t,batch:n,runs:r,labels:s,catalog:a,marks:l,running:c,sort:d=zN,onSort:u,onRun:p,onPlay:h,refresh:f,reread:g}){let b=Wt.
find(v=>v.key===d.key),x=c?r:Dw(r,b,d.down),y=new Map(Wt.map(v=>[v.key,c?null:am(v,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[i(UN,{onSort:o(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...x.map((v,S)=>m("div",{className:"cs-bm-row","data-state":v.state,onClick:o(()=>p(v.folder),"onClick"),role:"row",children:[i("span",{className:"cs-bm-rank",role:"cell",
children:!c&&td(v)?S+1:""}),i("span",{role:"cell",children:i(Zs,{batch:n.id,label:s.get(v.folder),run:v,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[i(ei,{catalog:a,label:s.
get(v.folder),marks:l,run:v}),i(od,{run:v})]}),...Wt.map(A=>i(jN,{metric:A,off:!c&&!td(v),run:v,runs:r,top:y.get(A.key)===v},A.key)),i(WN,{batch:n,label:s.get(v.folder),onPlay:h,refresh:f,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}o(Yw,"Board");var Qw="Other",Vw=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],qN=o(e=>Vw.find(([,t])=>t.test(e))?.[0]??Qw,"kindOf"),$N=o(e=>e.reduce((t,n)=>t+n,0),"total");function Jw(e){let t=Fw(e);return[...Vw.map(([n])=>n),Qw].map(n=>({name:n,tools:t.
filter(r=>qN(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,s)=>$N(n.tools.map(a=>a.counts[s])))}))}o(Jw,"toolKinds");var HN=o((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function YN({kind:e,runs:t,most:n,open:r,onToggle:s}){return[m("tr",{className:"\
cs-bm-kind",children:[i("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:s,type:"button",children:[i(D,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((a,l)=>i(
"td",{children:i("span",{style:HN(a,n),children:a||""})},t[l].folder))]},e.name),...r?e.tools.map(a=>m("tr",{className:"cs-bm-kind-tool",children:[i("th",{scope:"row",children:i("code",{children:a.name.
replace(/^chromatic_/,"")})}),...a.counts.map((l,c)=>i("td",{children:i("span",{children:l||""})},t[c].folder))]},a.name)):[]]}o(YN,"kindRows");function Xw({runs:e,labels:t,open:n=[],onOpen:r}){let s=Jw(
e),a=Math.max(...s.flatMap(c=>c.counts)),l=o(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return s.length?i("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[i("thead",{children:m("tr",{children:[i("th",{scope:"col",children:"Tool calls"}),...e.map(c=>i("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
i("tbody",{children:s.flatMap(c=>YN({kind:c,runs:e,most:a,open:n.includes(c.name),onToggle:o(()=>l(c.name),"onToggle")}))})]})}):null}o(Xw,"ToolTable");function QN({target:e,store:t,batch:n,labels:r,onRun:s}){let a=Lw(n.runs);return a.length?i("div",{className:"cs-bm-wins",children:a.map(l=>m("div",{children:[i(Zs,{batch:n.id,label:r.get(l.run.folder),
onClick:o(()=>s(l.run.folder),"onClick"),run:l.run,store:t,target:e}),i("small",{children:l.label}),i("b",{children:r.get(l.run.folder)}),i("span",{children:l.value})]},l.label))}):null}o(QN,"Verdicts");
function VN({batch:e,runs:t}){let n=Gw(t),r=e.effort?Yr.find(([a])=>a===e.effort)?.[1]??e.effort:null,s=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",Qo(n.seconds)],["Cost",
xa(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[i("p",{children:e.prompt?.text??""}),i("dl",{children:s.map(([a,l])=>m("div",{children:[i("dt",{children:a}),i("dd",{children:l})]},
a))})]})}o(VN,"Asked");function Zw({ctx:e,target:t,store:n,batch:r,labels:s,catalog:a,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:h,onPlay:f,onRun:g,refresh:b,reread:x,again:y}){let k=qt(
{call:t.call,store:n,reread:x}),v=id({target:t,store:n,reread:x,onDeleted:h}),S=k.busy||v.busy,A=k.problem||v.problem,w=r.state==="running",C=xn(w),{runs:M}=r,E=M.filter(P=>!["waiting","running"].includes(
P.state)).length,B=w?M.map(P=>Ow(P,C)):M,K=o(async()=>{await k.ask(cf,{batch:r.id}),b()},"stop"),G=o(async()=>{let P=await k.ask(Zm,{batch:r.id});P&&await Xt(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),_=o(async()=>{let P=await k.ask(Ta,{request:y.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:M.
map(({provider:R,model:I})=>({provider:R,model:I})),effort:r.effort,turns:r.turns});P?y.started(P.batch):b()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[i(U,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),i("h2",{className:"cs-word cs-title",children:Ft(
r)}),i("span",{className:"cs-bm-note",children:Hn(r)})]}),m("div",{className:"cs-bm-actions",children:[i("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(E+1,M.length)}\
 of ${M.length}`:r.state}),w?i(U,{disabled:S,onClick:K,size:"sm",variant:"outline",children:"Stop"}):null,w?null:i(U,{disabled:S,onClick:G,size:"sm",variant:"outline",children:"Export"}),w?null:i(U,{disabled:S,
onClick:o(()=>v.ask([r.id],Ft(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:i(U,{disabled:S||y.off,onClick:_,size:"sm",variant:"default",children:"Run again"})]})]}),i(VN,{batch:r,
runs:B})]}),A?i("p",{className:"cs-bm-note",role:"alert",children:A}):null,w?null:i(QN,{batch:r,labels:s,onRun:g,store:n,target:t}),i(Yw,{batch:r,catalog:a,labels:s,marks:l,onPlay:f,onRun:g,onSort:o(P=>u(
{sort:P}),"onSort"),refresh:b,reread:x,running:w,runs:B,sort:c.sort,store:n,target:t}),w?null:i(Xw,{labels:s,onOpen:o(P=>u({open:P}),"onOpen"),open:c.open,runs:M}),v.dialog]})}o(Zw,"BatchView");var JN="custom";function ld(e){let t=Se({...Ya(ze(),[Y,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return ue(
()=>{let r=Array.isArray(n),s=r?n.filter(a=>a?.authenticated&&a.slug!==JN&&Array.isArray(a.models)):[];return{providers:s.filter(a=>a.models.length),known:r,failed:t.isError,available:o(a=>{let l=s.find(
c=>c.slug===a.provider);return!r||!!(l&&(l.models.includes(a.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}o(ld,"useCatalog");var t1=o(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),n1=o(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function XN(e){let t=new Map;for(let n of e)for(let r of n.runs){let s=JSON.
stringify([r.provider,r.model]),a=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(a)??{key:a,kind:n.kind,run:{...r,folder:s},all:[]};l.all.push(r),t.set(a,l)}return[...t.values()].map(({key:n,kind:r,
run:s,all:a})=>{let l=a.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:s,runs:a.length,finished:a.filter(c=>c.state==="finished").length,values:Object.fromEntries(Wt.map(c=>[c.key,
t1(l.map(c.of).filter(n1))])),rating:t1(a.map(c=>c.rating).filter(n1))}})}o(XN,"modelRows");var ZN=o((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function r1({target:e,store:t,ids:n,catalog:r,marks:s,onBack:a}){let l=Se({queryKey:[Y,"benchmarkCompare",e.key,t,...n],queryFn:o(()=>e.call(Jm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=ue(()=>l.data?.ok?l.data.batches.map(f=>({...f,kind:f.kind??"gbstudio"})):null,[l.data]),d=ue(()=>XN(c??[]),[c]),u=ue(()=>rd([...new Map(d.map(f=>[f.run.folder,f.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,h=i("div",{className:"cs-bm-top",children:i(U,{onClick:a,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
h,i("ul",{className:"cs-bm-compared",children:c.map(f=>m("li",{children:[i("b",{children:Ft(f)}),i("span",{className:"cs-bm-note",children:Hn(f)}),i("span",{className:"cs-bm-note",children:im[f.kind]})]},
f.id))}),i("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[i("thead",{children:m("tr",{children:[i("td",{}),i("th",{scope:"col",children:"Finished"}),
...Wt.map(f=>i("th",{scope:"col",children:f.label},f.key)),i("th",{scope:"col",children:"Your rating"})]})}),i("tbody",{children:d.map(f=>m("tr",{children:[i("th",{scope:"row",children:i("div",{className:"\
cs-bm-run-col",children:[i(ei,{catalog:r,label:u.get(f.run.folder),marks:s,run:f.run},"name"),i("span",{className:"cs-bm-note",children:im[f.kind]},"kind")]})}),i("td",{children:`${Et(f.finished)} of ${Et(
f.runs)}`}),...Wt.map(g=>i("td",{className:ZN(d.filter(b=>b.kind===f.kind),g.key)===f?"best":"",children:f.values[g.key]===null?"—":g.show(f.values[g.key])},g.key)),i("td",{children:f.rating===null?
"—":`${f.rating.toFixed(1)} ★`})]},f.key))})]})})]}):[h,p?i("p",{className:"cs-bm-note",role:"alert",children:p},"note"):i(Xe,{quiet:!0,children:"Reading the batches…"},"wait")]}o(r1,"CompareVie\
w");var o1=o((e,t)=>e.map((n,r)=>i(on,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function s1({items:e,running:t}){let n=fr(e);return n.flatMap((r,s)=>{let a=Vi(r,null),l=t&&
s===n.length-1;return[...o1(a.intro,`i${r.key}`),a.entries.length||l?i(na,{endedAt:a.end?.at??null,live:l,onOpenAsset:null,parts:a,root:null,startedAt:r.user?.at??a.end?.startedAt??null,status:a.end?.
status??null},`w${r.key}`):null,...o1(a.outro,`o${r.key}`)]})}o(s1,"SimpleChat");var eB=6,tB=600,nB=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,um=o(e=>e<10?`${e.toFixed(1)} s`:Qo(e),"stepSeconds");function rB(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}o(rB,"sentCode");function oB(e){let t=In(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}o(oB,"returnedCode");function sB(e){let t=e.split(nB);return t.map((n,r)=>{if(r%2===0)return n;let s=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return i("span",{className:s,children:n},r)})}o(sB,"colored");function i1({code:{text:e,json:t},bad:n,more:r,held:s}){let[a,l]=N(!1),c=e.split(`
`,eB).join(`
`).slice(0,tB),d=!a&&c.length<e.length,u=d?`${c}…`:e,p=o(async()=>l(!r||await r()),"showAll");return[i("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?sB(u):u},"code"),d||s?i("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}o(i1,"Clamped");var a1=o(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[i("span",{children:e}),t]}),"Pair"),l1=Nr(
({name:e,args:t,result:n,size:r,load:s,held:a,state:l,startedAt:c,took:d})=>{let[u,p]=N(null),h=u??{args:t,returned:n},f=rB(e,h.args),g=ue(()=>typeof h.returned=="string"&&h.returned?oB(h.returned):null,
[h.returned]),b=s&&!u?async()=>{let x=await s();return p(x),!!x}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[i("code",{children:e}),
l==="running"?m("span",{children:["running ",i(vs,{since:c})]}):typeof d=="number"?i("span",{children:`took ${um(d)}`}):null,g?i("span",{children:`returned ${ed(r??n.length)} characters`}):null]}),i(a1,
{label:"Sent",children:f?i(i1,{code:f,held:a&&!u,more:b}):i("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?i(a1,{label:"Returned",children:i(i1,{bad:l==="failed",code:g,more:b})}):null]})});var iB=[];function aB(e,t,n){let r=n?.cut[e.call],s=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return i(Fo,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
i(Oo,{assets:iB,named:!0,tool:e}),i(l1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:s})]})},e.id)}o(aB,"stepView");function lB(e){return i(Fo,{children:m("div",{className:"cs-bm-call",children:[i("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?i("s\
pan",{children:`thought ${um(e.took)}`}):null]})},`call${e.number}`)}o(lB,"callView");function cB(e,t,n,r){return e.kind==="tools"?e.tools.map(s=>aB(s,n,r)):e.kind==="call"?lB(e):e.kind==="thought"||e.
kind==="assistant"?i(Fo,{at:e.at,since:n,children:i(mc,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}o(cB,"itemView");function c1({items:e,running:t,since:n,stored:r}){
return i("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:i("div",{className:"cs-b-wk-body",children:e.flatMap((s,a)=>cB(s,a,n,r))})})}o(c1,"TechnicalChat");var dB=2e3,uB=200,pB=32e3,mB=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function fB(e){let{message:t,notLoaded:n}=ve(e);return n||e?.code===4007||mB.test(t.trim())}o(fB,"ref\
used");function hB(e,t,n){let[r,s]=N([]),[a,l]=N(!1),c=L(e.call),d=L({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,T(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},s([]),l(!1));let u=d.current,p=!1,h=null,f=0,g=o(async()=>{let b=!1;try{for(;!b;){let x=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:uB,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let y=x?.rows??[];u.rows=x?.reset?[...y]:[...u.rows,...y],u.cursor=x?.next_cursor??u.cursor,s(u.rows),f=0,b=!y.length||!x?.next_cursor}}catch(x){
if(p)return;if(fB(x)){l(!0);return}f+=1}!p&&(n||!b)&&(h=setTimeout(g,Math.min(dB*2**f,pB)))},"pull");return g(),()=>{p=!0,clearTimeout(h)}},[e.key,t,n]),{rows:r,gone:a}}o(hB,"useChatRows");var d1=[["s\
imple","Simple"],["technical","Technical"]],gB=d1.map(([e])=>e);function u1({target:e,session:t,running:n,prompt:r,fallback:s,stored:a}){let{rows:l,gone:c}=hB(e,t,n),d=ue(()=>ar(l,n,null,!0),[l,n]),u=d.
find(b=>b.kind==="user")?.at,[p,h]=N("simple"),f=L(null),g=L(!0);return pe(()=>{g.current&&f.current&&(f.current.scrollTop=f.current.scrollHeight)},[d,p]),c&&!l.length&&!a?s:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[i("b",{children:"Chat"}),n?i("i",{className:"cs-b-spin"}):null,a?.partial&&p==="technical"?i("small",{className:"c\
s-bm-partial",children:"Partial"}):null,i("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:d1.map(([b,x],y)=>i("button",{...$i(gB,p,y,h,!1),"aria-checked":b===p,onClick:o(
()=>h(b),"onClick"),role:"radio",type:"button",children:x},b))})]}),i("div",{className:"cs-bm-chat-body",onScroll:o(b=>{let x=b.currentTarget;g.current=x.scrollHeight-x.scrollTop-x.clientHeight<48},"o\
nScroll"),ref:f,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?i("div",{className:"cs-b-user",children:i("span",{children:r})}):null,i("div",{className:"cs-b-her",children:p===
"simple"?i(s1,{items:d,running:n}):i(c1,{items:a?.items??d,running:n,since:u,stored:a},a?"stored":"rows")})]})})]})}o(u1,"LiveChat");async function bB(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let s=await e(Nd,{...t,from:r}),a=s?.ok?s.transcript:null;if(!a)return null;n.partial=a.partial,n.messages.
push(...a.messages),Object.assign(n.seconds,a.seconds);for(let[l,c]of Object.entries(a.cut))n.cut[l]={...n.cut[l],...c};r=a.next}return n}o(bB,"readStored");function p1({target:e,store:t,batch:n,run:r}){
let s=L(e.call);s.current=e.call;let a=ue(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=Se({enabled:!!(r.result&&r.watch),queryKey:[Y,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:o(()=>bB(
s.current,a),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=ue(()=>c?ar(c.messages,!1,null,!0,!0):null,[c]),u=Me(async p=>{let h=await s.current(Nd,{...a,call:p.call}).catch(()=>null),
f=h?.ok?h.call:null;return f&&{args:bn(p.call.replace(/^-?\d+:/,""),f.name,f.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:f.returned??p.returned}},[a]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}o(p1,"useStoredChat");function xB(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}o(xB,"clockAt");var yB=o(e=>Ot({name:e})[1],"words");function m1({target:e,store:t,batch:n,run:r}){let s=Se({enabled:!!r.result,queryKey:[Y,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:o(()=>e.call(pf,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return s.data?.ok?s.data:null}o(m1,"useTimeline");function f1({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[i("h3",{className:"cs-bm-label",children:"What happened"}),i("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
i("time",{children:xB(t.at)}),i("span",{children:yB(t.tool)}),t.calls>1?i("small",{children:`×${Et(t.calls)}`}):null,t.errors?i("small",{className:"bad",children:t.errors===1?"1 mistake":`${Et(t.errors)}\
 mistakes`}):null]},n))}),e.more?i("p",{className:"cs-bm-note",children:`${Et(e.more)} more`}):null]}):null}o(f1,"Timeline");var vB=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],h1=o(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),Et(n)]),"byUse"),Vo=o(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[i("b",{children:t}),i("small",{children:e})]}),"Fact");function pm({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[i("caption",{children:e}),i("tbody",{children:t.map(([n,r])=>m("tr",{children:[i("th",{scope:"row",title:n,children:n}),i("td",{children:r})]},
n))})]})}o(pm,"List");function wB({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[i(Vo,{label:"Time",value:Qo(t)}),i(Vo,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:xa(e.cost?.usd)}),i(Vo,{label:"Model calls",value:Et(e.calls)}),i(Vo,{label:"Tool calls",value:Et(e.tool_calls)}),i(Vo,{bad:e.tool_errors>0,label:"Mistakes",value:Et(e.tool_errors)}),i(Vo,
{label:"Builds",value:Et(e.builds)}),e.kind?i(Vo,{label:"Made with",value:Ru[e.kind]}):null]})}o(wB,"Facts");function g1({target:e,store:t,batch:n,run:r,label:s,catalog:a,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let h=ze(),f=qt({call:e.call,store:t,reread:p}),g=m1({target:e,store:t,batch:n.id,run:r}),b=p1({target:e,store:t,batch:n.id,run:r}),x=r.result,y=r.state==="running",k=x??r.live,v=xn(y),S=o(
async()=>{await f.ask(ef,{batch:n.id,run:r.folder})&&(h.invalidateQueries({queryKey:[Y,"games"]}),u())},"keep"),A=x?x.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=h1(k?.tools),
C=h1(g?.errors),M=i(f1,{data:g}),E=[r.game?.playable?i(ya,{onClick:o(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?i(U,{disabled:f.busy||r.kept,onClick:S,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?i(U,{onClick:o(()=>Dn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[i("div",{className:"cs-bm-top",children:i(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${Ft(n)} · ${Hn(n)}`})}),m("div",{className:"cs-bm-hero",children:[i(Zs,{batch:n.id,
label:s,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[i(ei,{catalog:a,label:s,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[y?i("i",{className:"cs-b-spin"}):null,i(
od,{run:r}),x?i(ad,{batch:n.id,label:s,refresh:u,reread:p,run:r,store:t,target:e}):null]}),E.length?i("div",{className:"cs-bm-bar",children:E}):null,f.problem?i("p",{className:"cs-bm-note",role:"alert",
children:f.problem}):null]}),k?i(wB,{numbers:k,seconds:A}):null]}),x?.error?i("p",{className:"cs-bm-note",role:"alert",children:x.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?i(u1,{
fallback:M,prompt:n.prompt?.text??null,running:y,session:r.watch,stored:b,target:e}):M,m("aside",{className:"cs-bm-side",children:[k?i(pm,{label:"Tokens",rows:vB.map(([B,K])=>[B,ed(k.tokens?.[K])])}):
null,w.length?i(pm,{label:"Tools",rows:w}):null,C.length?i(pm,{label:"Mistakes",rows:C}):null]})]})]})}o(g1,"RunView");var kB=600,AB=new Set(["STORE_CHANGED","FLAG_OFF"]),va={prompt:{fields:["prompt","text"],kept:o((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:o((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:o((e,t)=>e.effort===t.effort,"kept")}},b1=o(e=>Object.keys(va).find(t=>va[t].fields.includes(e)),"groupOf"),SB={prompt:null,text:"",models:[],
effort:"high"},mm=new Map;function EB(e,t){let n=new Set,r=new Set,s={...SB,...t},a=null,l={...s,problem:a,taken:0,alone:0},c=null,d=o(()=>{},"reread"),u=!1,p=!1,h=!1,f=0,g=0,b=0,x=0,y=null,k=o(()=>{l=
{...s,problem:a,taken:g,alone:b},n.forEach(w=>w())},"show"),v=o(w=>{let C=JSON.stringify(s.models);for(let[M,{fields:E}]of Object.entries(va))r.has(M)||(s={...s,...Object.fromEntries(E.filter(B=>B in w).
map(B=>[B,w[B]]))});g+=JSON.stringify(s.models)===C?0:1},"refresh");async function S(){if(p){h=!0;return}if(u||!c||!r.size)return;let w=[...r],C=Object.fromEntries(w.flatMap(B=>va[B].fields.map(K=>[K,
s[K]]))),M=[];r.clear(),p=!0,h=!1;try{let B=await c(uf,{store:e,...C});if(B?.ok){a=null,M=w.filter(G=>!va[G].kept(B.setup,C));let K=g;v(Object.fromEntries(Object.entries(B.setup).filter(([G])=>!w.includes(
b1(G))))),b=g===K?b:Date.now()}else M=w,AB.has(B?.code)?(u=!0,d()):a=B?.error||"The benchmark could not be saved.";k()}catch{M=w}finally{p=!1,x=Date.now()}let E=r.size>0||h;M.forEach(B=>r.add(B)),E&&S()}
o(S,"send");let A=o(()=>{clearTimeout(y),y=setTimeout(()=>{S()},kB)},"later");return{get:o(()=>l,"get"),listen:o(w=>(n.add(w),()=>n.delete(w)),"listen"),change:o(w=>{f+="prompt"in w?1:0,Object.keys(w).
forEach(C=>r.add(b1(C))),s={...s,...w},k(),A()},"change"),choices:o(()=>f,"choices"),flush:o(()=>{clearTimeout(y),S()},"flush"),reach:o((w,C)=>{c=w,d=C},"reach"),answered:o((w,C)=>{u=!1,!p&&C>x&&(v(w),
k()),r.size&&A()},"answered")}}o(EB,"makeDraft");function x1(e,t){let n=JSON.stringify([e,t.store]);return mm.has(n)||mm.set(n,EB(t.store,t.setup)),mm.get(n)}o(x1,"draftFor");function wa({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[i("span",{className:"cs-bm-tick",children:e?i(
D,{name:"check",size:13}):null},"tick"),r]})}o(wa,"MenuChoice");var fm="[role^=menuitem]";function cd(){let[e,t]=N(!1),n=L(null),r=L(0),s=o(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return T(()=>{if(!e)return;let l=n.current,c=o(p=>{l.contains(
p.target)||t(!1)},"away"),d=o(p=>{p.relatedTarget&&!l.contains(p.relatedTarget)&&t(!1)},"left"),u=o(p=>{p.key==="Escape"&&(p.stopPropagation(),s())},"escape");return(l.querySelector("[aria-checked=tru\
e]")??l.querySelector(fm))?.focus(),window.addEventListener("pointerdown",c,!0),window.addEventListener("keydown",u,!0),l.addEventListener("focusout",d),()=>{r.current+=1,window.removeEventListener("p\
ointerdown",c,!0),window.removeEventListener("keydown",u,!0),l.removeEventListener("focusout",d)}},[e]),{open:e,root:n,toggle:o(()=>t(!e),"toggle"),close:s,opening:o(()=>{let l=r.current;return()=>r.current===
l},"opening")}}o(cd,"usePop");var dd=o(e=>e.target.matches(fm)?Wl(e,e.currentTarget,fm):null,"menuKeys");function y1({effort:e,onChange:t}){let n=cd(),r=Yr.find(([a])=>a===e)?.[1]??e,s=o(a=>{n.close(),t(a)},"choose");return m("span",{className:"cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.
open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[i("span",{children:e==="none"?"Effort off":`${r} effort`}),i(D,{name:"chevron-do\
wn",size:12})]}),n.open?i("div",{className:"cs-bm-menu up",onKeyDown:dd,role:"menu",children:Yr.map(([a,l])=>i(wa,{on:a===e,onClick:o(()=>s(a),"onClick"),children:l},a))}):null]})}o(y1,"EffortMenu");function v1({ctx:e,catalog:t,models:n,full:r,settingsHere:s,onToggle:a}){let[l,c]=zl(e),d=L(null),{providers:u}=t,p=ue(()=>Jr(u),[u]),h=ue(()=>new Set(n.map(g=>Xr(g.provider,g.model))),[n]),f=jl(u,l);
return i("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:i(Ul,{browse:f,failed:t.failed,full:r,known:t.known,many:!0,marks:p,onChoose:o(g=>a({provider:g.provider,model:g.
model}),"onChoose"),onConnect:s?qi(()=>{}):null,onStar:c,picked:o(g=>h.has(Xr(g.provider,g.model)),"picked"),providers:u,search:d,stars:l,starredEmpty:"No starred models."})})}o(v1,"ModelPanel");var CB=80;function ud({what:e,items:t,chosen:n,savable:r,changed:s,busy:a,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:h}){let f=cd(),[g,b]=N(null),x=`${e[0].toUpperCase()}${e.slice(1)}`,
y=`Unsaved ${e}`,k=a||c;T(()=>{f.open||(b(null),h())},[f.open]);let v=o(async M=>{let E=f.opening(),B=await M;E()?B&&f.close():h()},"answered"),S=o((M,E)=>{v(u(M,E))},"save"),A=o(M=>{f.close(),d(M)},"\
choose"),w=o((M,E,B)=>m("button",{disabled:E,onClick:B,role:"menuitem",type:"button",children:[i("span",{className:"cs-bm-tick"},"tick"),M]},M),"action"),C=g===null?[n?w("Save changes",k||!r||!s,()=>S(
n.name,n.id)):null,w("Save as new",k||!r,()=>b("")),n?w("Delete",k,()=>{v(p())}):null]:m("div",{className:"cs-bm-naming",children:[i("input",{"aria-label":`${x} name`,autoFocus:!0,maxLength:CB,onChange:o(
M=>b(M.target.value),"onChange"),onKeyDown:o(M=>{M.key==="Enter"&&g.trim()&&!k&&S(g,null)},"onKeyDown"),placeholder:`${x} name`,value:g}),i(U,{disabled:k||!g.trim(),onClick:o(()=>S(g,null),"onClick"),
size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:f.root,children:[m("button",{"aria-expanded":f.open,"aria-haspopup":"menu","aria-label":`Saved ${e}: ${n?.name??y}`,className:"\
cs-bm-name",disabled:c,onClick:f.toggle,type:"button",children:[i("span",{children:n?.name??y}),i(D,{name:"chevron-down",size:12})]}),f.open?m("div",{className:"cs-bm-menu",onKeyDown:dd,role:"menu",children:[
m("div",{className:"cs-bm-choices",children:[...t.map(M=>i(wa,{disabled:k,on:M.id===n?.id,onClick:o(()=>A(M.id),"onClick"),children:M.name},M.id)),i(wa,{disabled:k,on:!n,onClick:o(()=>A(null),"onClick"),
children:y},"none")]},"choices"),i("hr",{},"rule"),C,l?i("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}o(ud,"SavedMenu");var w1=24,KB=6,A1=o(()=>i("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:i(D,{name:"warning",size:12})}),"NotAvailable"),k1=o((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function NB({pair:e,mark:t,provider:n,missing:r,onRemove:s}){let{name:a}=pt(e.model);return m("span",{className:`\
cs-bm-chip${r?" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?i(A1,{}):i(rn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),i("span",{className:"cs-bm-chip-name",children:a}),
i("button",{"aria-label":`Remove ${a}`,onClick:s,title:"Remove",type:"button",children:i(D,{name:"close",size:11})})]})}o(NB,"ModelChip");function S1({ctx:e,target:t,state:n,kept:r,draft:s,catalog:a,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=s,h=qt({call:l,store:n.store,reread:c}),[f,g]=N(!1),b=L(null),[x,y]=N(null),k=n.lineups!==null&&n.asked>=s.alone,v=k?u.find(K=>x?K.id===x.id:k1(K.models,
p))??null:null;T(()=>{y(null),n.asked<s.alone&&c()},[s.taken]);let S=ue(()=>Jr(a.providers),[a.providers]),A=o(K=>{let G=p.filter(_=>_.provider!==K.provider||_.model!==K.model);(G.length<p.length||p.length<
w1)&&(y({id:v?.id??null}),r.change({models:G.length<p.length?G:[...p,K]}))},"toggle"),w=o(async(K,G)=>{let _=await h.ask(nf,{id:G,name:K,models:p});return _&&(d({lineups:_.lineups}),y({id:_.lineup})),
!!_},"save"),C=o(async()=>{let K=await h.ask(tf,{id:v.id});return K&&(d({lineups:K.lineups}),y({id:null})),!!K},"remove"),M=o(K=>{let G=u.find(_=>_.id===K);y({id:G?.id??null}),G&&r.change({models:G.models})},
"choose"),E=o(K=>S.get(K.provider)??K.provider.slice(0,1).toUpperCase(),"mark"),B=o(K=>`${K.provider}:${K.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:o(()=>g(
!0),"onClick"),ref:b,type:"button",children:[p.length?i("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,KB).map(K=>i("i",{children:i(rn,{className:"cs-bm-chip-mark",letters:E(K),slug:K.
provider})},B(K)))},"marks"):null,p.every(a.available)?null:i(A1,{},"missing"),i("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),i(D,{name:"chevron-down",
size:12},"more")]},"pill"),i(ct,{open:f,onOpenChange:g,children:f?m(dt,{className:"cs-bm-sheet",onCloseAutoFocus:o(K=>{K.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
i(ot,{children:i(st,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[i(ud,{busy:h.busy,changed:v?!k1(v.models,p):!0,chosen:v,items:u,off:!k,onChoose:M,onClosed:h.forget,onDelete:C,onSave:w,
problem:h.problem,savable:p.length>0,what:"lineup"}),i("span",{className:"cs-bm-grow"}),i(U,{onClick:o(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),i("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(K=>i(NB,{mark:E(K),missing:!a.available(K),onRemove:o(()=>A(K),"onRemove"),pair:K,provider:a.providers.find(G=>G.slug===K.provider)},B(K)))}),i(
v1,{catalog:a,ctx:e,full:p.length>=w1,models:p,onToggle:A,settingsHere:t.here})]}):null},"sheet")]}o(S1,"ModelsBox");var BB=8e3;function E1({state:e,kept:t,draft:n,call:r,reread:s,show:a}){let{prompts:l}=e,c=qt({call:r,store:e.store,reread:s}),d=l.find(f=>f.id===n.prompt)??null,u=o(async(f,g)=>{let b=t.choices(),x=await c.
ask(sf,{id:g,name:f,text:n.text});return x&&(a({prompts:x.prompts}),t.choices()===b&&t.change({prompt:x.prompt})),!!x},"save"),p=o(async()=>{let{id:f}=d,g=await c.ask(of,{id:f});return g&&(a({prompts:g.
prompts}),t.get().prompt===f&&t.change({prompt:null})),!!g},"remove"),h=o(f=>{let g=l.find(b=>b.id===f);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[i(ud,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:h,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),i("textarea",{"\
aria-label":"Prompt",maxLength:BB,onChange:o(f=>t.change({text:f.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}o(E1,"PromptBox");function C1({state:e,draft:t,change:n,runs:r}){let s=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),a=o(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(Ta,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:s?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:a,children:[i(D,{name:"play",size:13}),"Run"]})}o(C1,"RunBox");function K1({ctx:e,target:t,state:n,reread:r,show:s,runs:a}){let l=x1(t.key,n),c=ce(l),d=ld(t),u=qt({call:t.call,reread:r,store:n.store});return T(()=>l.reach(t.call,r)),T(()=>l.answered(n.setup,n.asked),
[l,n.setup,n.asked]),T(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[i(E1,{call:t.call,draft:c,kept:l,reread:r,show:s,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[i(
S1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:s,state:n,target:t},"models"),i(y1,{effort:c.effort,onChange:o(p=>l.change({effort:p}),"onChange")},"effort"),i("span",{className:"cs-bm-gr\
ow"},"grow"),i(C1,{change:u,draft:c,runs:a,state:n},"run")]},"foot")]},"box"),c.problem?i("p",{className:"cs-bm-note",role:"alert",children:c.problem},"unsaved"):null,u.problem?i("p",{className:"cs-bm\
-note",role:"alert",children:u.problem},"refused"):null]}o(K1,"Setup");function N1(){let e=Ie(),t=bt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:o(async(s,a={})=>{if(!t)throw new Rn;if(Ie()!==e)throw new Error(
"The connection changed.");return n?O.requestProfile(n,s,a):O.request(s,a)},"call")}}o(N1,"benchmarkTarget");var B1=2e3,pd="plugin.hermretro.benchmark";function R1({target:e,store:t,open:n}){let r=Se({queryKey:[Y,"benchmarkRuns",e.key,t],queryFn:o(()=>e.call(df,{store:t}),"queryFn"),refetchInterval:o(u=>u.state.
data?.batches?.some(p=>p.state==="running")?B1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),s=Se({enabled:!!n,queryKey:[Y,"benchmarkRun",e.key,t,n],queryFn:o(()=>e.call(lf,{store:t,batch:n}),
"queryFn"),refetchInterval:o(u=>u.state.data?.batch?.state==="running"?B1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),a=r.refetch,l=s.refetch,c=o(()=>{a(),n&&l()},"refresh");T(()=>typeof O.
onEvent=="function"?O.onEvent(pd,c):void 0,[a,l,n]);let d=s.data?.batch?.state;return T(()=>{d&&d!=="running"&&a()},[d,a]),{history:r,batch:s,refresh:c}}o(R1,"useWatch");var RB=o(()=>Vn().replaceAll("-","").slice(0,16),"requestId");function MB({shell:e,target:t,state:n,reread:r,show:s,head:a}){let[l,c]=N(void 0),[d,u]=N(null),[p,h]=N(null),[f,g]=N(!1),[b,x]=N({}),y=L(
null),[k]=N(()=>Date.now()),v=ld(t),S=ue(()=>Jr(v.providers),[v.providers]),{history:A,batch:w,refresh:C}=R1({target:t,store:n.store,open:l?.batch??null}),M=A.data?.ok?A.data.batches:null,E=M?.find($=>$.
state==="running")??null,B=!!M&&A.dataUpdatedAt>=k;T(()=>{l===void 0&&B&&c(E?{batch:E.id}:null)},[l,B,E]);let K=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,G=K&&l.run?K.runs.find($=>$.folder===
l.run):null,_={catalog:v,marks:S,store:n.store,target:t},P=o($=>(y.current?.asked!==$&&(y.current={asked:$,request:RB()}),y.current.request),"requestFor"),R=o($=>{y.current=null,C(),c({batch:$.id})},"\
started"),I=o($=>{c(null),h($)},"compare"),F=o($=>{c(q=>q&&$.includes(q.batch)?null:q),u(q=>q&&$.includes(q.batch)?null:q),h(q=>q?.some(se=>$.includes(se))?null:q)},"close"),j=o($=>{C(),F($)},"left");
T(()=>typeof O.onEvent=="function"?O.onEvent(pd,$=>$?.payload?.deleted&&F($.payload.batches??[$.payload.batch])):void 0,[]),T(()=>{M&&!M.length&&g(!1)},[M]);let H=ue(()=>rd(K?.runs??[],v),[K,v]),J=f?"\
All batches":"Benchmark",Q=d&&K?.id===d.batch?K.runs.find($=>$.folder===d.run):null,z=o($=>{qw(()=>u(null)),u({batch:K.id,run:$})},"onPlay");if(Q)return i($w,{..._,back:G?H.get(G.folder):Ft(K),batch:K,
ctx:e.ctx,onBack:o(()=>u(null),"onBack"),run:Q},`play ${Q.folder}`);if(G)return i(g1,{..._,batch:K,label:H.get(G.folder),onBack:o(()=>c({batch:K.id}),"onBack"),onPlay:z,refresh:C,reread:r,run:G},"run");
if(K)return i(Zw,{..._,again:{off:!!E,requestFor:P,started:R},arranged:b.batch===K.id?b:{},back:J,batch:K,ctx:e.ctx,labels:H,onArrange:o($=>x(q=>({...q.batch===K.id?q:{},...$,batch:K.id})),"onArrange"),
onBack:o(()=>c(null),"onBack"),onDeleted:j,onPlay:z,onRun:o($=>c({batch:K.id,run:$}),"onRun"),refresh:C,reread:r},"batch");if(p&&!l)return i(r1,{..._,ids:p,onBack:o(()=>h(null),"onBack")},"compare");if(l){
let $=w.data?.error||w.error?.message;return $?[i("div",{className:"cs-bm-top",children:i(U,{onClick:o(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${J}`})},"top"),i("p",{className:"\
cs-bm-note",role:"alert",children:$},"note")]:[a,i(Xe,{quiet:!0,children:"Reading the batch…"},"wait")]}return f&&M?.length?i(jw,{batches:M,onBack:o(()=>g(!1),"onBack"),onCompare:I,onDeleted:j,onOpen:o(
$=>c({batch:$}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[i(Br,{id:"platformer"},"level"),a,i(K1,{ctx:e.ctx,target:t,state:n,reread:r,show:s,runs:{ready:B,
running:!!E,requestFor:P,started:R,refresh:C}},"setup"),M?.length?i(Ww,{batches:M,onAll:o(()=>g(!0),"onAll"),onOpen:o($=>c({batch:$}),"onOpen"),store:n.store,target:t},"shelf"):null]})}o(MB,"Views");var hm=o(
e=>i("div",{className:"cs-bm",children:e}),"page");function M1({shell:e}){let t=ze(),n=N1(),r=[Y,"benchmark",n.key],s=Se({queryKey:r,queryFn:o(async()=>{let c=Date.now();return{...await n.call(Qm),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),a=i("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=s.refetch;if(T(()=>typeof O.onEvent=="function"?O.onEvent(pd,c=>c?.payload?.
reset&&void l()):void 0,[l]),s.data?.ok){let c=s.data.store;return hm(i(MB,{head:a,shell:e,target:n,state:s.data,reread:o(()=>{s.refetch()},"reread"),show:o(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${s.data.store}`))}return s.data||s.isError?hm([a,i("p",{className:"cs-bm-note",role:"alert",children:s.data?.error||s.error?.message||"The benchmark could not be read\
."},"note")]):hm([a,i(Xe,{quiet:!0,children:"Reading your prompts…"},"wait")])}o(M1,"Benchmark");var P1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${ee}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var _1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${$e};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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
align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var T1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var PB="96px",_B="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",TB="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",I1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${_B}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${TB}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${PB}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var D1={id:"benchmark",label:"Benchmark",Page:M1,pad:"flush",css:[P1,I1,_1,T1],flag:"benchmark"};var gm=[Rv,Nb,Tw,D1];var O1=Object.freeze({benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),G1=o(e=>new Set(Array.isArray(e?.flags)?e.flags:
[]),"flagsOn");var IB=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),DB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),L1=/^[a-z][a-z0-9-]*$/,OB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,ti=o(e=>typeof e=="function","isFunction");function GB(e,t=O1){let n=[],r=new Set,s={events:new Set,
slots:new Set},a=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!L1.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!ti(l.Page)&&u.length>
0&&u.every(f=>f?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),a.push(...F1(l,d,
IB,n,t,p).map(f=>({...f,owner:l.id}))),!ti(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let h=new Set;for(let f of u){let g=`${d} (tab ${f?.id})`;(!L1.test(f?.id??"")||h.
has(f.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),ti(f?.Page)||n.push(`${g}: a tab needs a Page component`),h.add(f?.id),a.push(...F1(f??{},g,DB,n,t,p||f?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of a.filter(p=>p.kind==="events"||p.kind==="slots"))!OB.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):s[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),s[l].add(c);for(let{kind:l,name:c,where:d,value:u}of a)l===
"listens"&&!s.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!ti(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!s.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(ti))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}o(GB,"pageProblems");function F1(e,t,n,r,s,a){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!ti(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(s,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(s).join(", ")||"none"})`),a)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}o(F1,"describe");function LB(e,{events:t,slots:n}){let r=GB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let s=e.flatMap(a=>[{owner:a.id,item:a},...(a.tabs??[]).map(l=>({owner:a.id,item:l}))]);for(let{owner:a,item:l}of s)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,a,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,a,d));for(let{owner:a,item:l}of s)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,a)));return{pages:e,listeners:s.flatMap(({owner:a,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:a}))),registers:e.filter(a=>a.register).map(a=>a.
register)}}o(LB,"wirePages");var bm=LB(gm,{events:ci,slots:tu});Ew(gm);var z1=bm.pages,xm=o(e=>z1.find(t=>t.id===e)??null,"pageById");function j1(e,t=z1){let n=o(r=>r.flag==null||e.has(r.flag),"shown");
return t.filter(n).flatMap(r=>{let s=r.tabs?.filter(n);return!s||s.length===r.tabs.length?[r]:s.length||r.Page?[{...r,tabs:s}]:[]})}o(j1,"visiblePages");var FB=Bn();function U1(e){let t=FB(e);for(let n of bm.
registers)n(e);for(let{name:n,fn:r}of bm.listeners)t.add(ci.on(n,s=>{t.active()&&r(s,e)}))}o(U1,"startPages");var md=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var Jo=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],zB=["games","benchmark"],fd=Object.fromEntries(Jo.map(e=>[e.id,zB.includes(e.id)?"keep":"delete"])),km=o(
e=>Jo.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function Aa(e){return e?.route?.connectionId||O.activeConnectionId?.()||"local"}o(Aa,"connectionOf");function Am(){try{return O.
state.profile?.get?.()??null}catch{return null}}o(Am,"appProfile");var ka="resetDone",vm=["history","logs","games","benchmark","chats","settings","toolchain"],jB=6e5,wm=o(e=>Jo.find(t=>t.id===e)?.label??
e,"label");function W1(e,t={},n=Jo){let r={...e},s={};for(let{id:c}of Jo)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",s[c]=d);let a=o((c,d,u)=>{r[c]==="delete"&&
!s[d]&&(r[d]="delete",s[d]=u)},"takes");a("profile","chats","Deleted with the studio profile"),a("profile","settings","Deleted with the studio profile"),a("profile","history","Deleted with the studio \
profile"),a("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!s.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!s.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:s,notes:l}}o(W1,"settleChoices");function Sm(e){let t=o(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...vm.filter(t).map(n=>({id:n,label:wm(n)})),...t("profile")?[{id:"profile",label:wm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}o(Sm,"resetSteps");
async function UB(e,t){if(typeof O.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await O.deleteProfile(e.route??Te),Tf(
t,e.route)}o(UB,"deleteStudioProfile");async function ym(e,t,n={}){let r=await sn(e,Bf,{part:t,...n},jB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${wm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}o(ym,"backendPart");function q1(e){let t=qe(e,ka);return t&&typeof t=="object"?t:null}o(q1,"pendingReset");function Em(e){ke(
e,ka,null)}o(Em,"forgetReset");function WB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===Aa(t)}o(WB,"sameInstall");async function $1({ctx:e,choices:t,here:n,ambient:r,target:s,studio:a,
install:l,version:c,parts:d,onStep:u=o(()=>{},"onStep")}){let p=Ie(),h=Sm(t),f=new Set,g=o(()=>km(d).filter(y=>!f.has(y.id)).map(y=>y.label),"kept"),b={deleted:0,kept:g(),failed:null,update:null,from:c,
here:n,ambient:r,install:l},x=t.profile==="delete";for(let[y,k]of h.entries()){u(y);try{if(k.id!=="update"&&!f.has("profile")){let v=await En(a);if(v.length)throw new Error($s(v,"reset hermretro"))}if(k.
id==="stop")await ym(s,"stop",{parts:h.map(v=>v.id).filter(v=>vm.includes(v))});else if(vm.includes(k.id))b.deleted+=await ym(s,k.id);else if(k.id==="profile")await UB(a,p),f.add("profile").add("chats").
add("history").add("settings"),b.kept=g(),b.ambient===Te&&(b.ambient="default"),l&&await ym(l,"links");else if(l){let v=qe(e,Sn);if(v&&!WB(v,l))throw new Error("Another hermretro update is unfinished.\
 Finish it on the hermretro page first.");let S=o(A=>ke(e,Sn,{at:Date.now(),error:A,connectionId:Aa(l),profile:l.profile}),"mark");ke(e,ka,b),b.update=await kc({install:l,resume:!!v,studio:x?null:a,busy:o(
()=>En(x?null:a),"busy"),confirmInstallIdle:o(async()=>null,"confirmInstallIdle"),installed:o(()=>S(null),"installed"),refused:o(()=>ke(e,Sn,null),"refused"),remember:o(A=>{ke(e,Sn,null),ke(e,ao,{...A,
from:c}),ke(e,ka,{...b,update:{kind:"updated",restart:A.restart}})},"remember")}),b.update.kind==="partial"&&S(b.update.error??null)}}catch(v){b.failed={step:k.label,error:String(v?.message??v)},b.deleted+=
v?.removed??0,v?.partly&&(f.add(k.id),b.kept=g());break}k.id!=="stop"&&k.id!=="update"&&(f.add(k.id),b.kept=g())}return b.update&&ke(e,ka,b),b}o($1,"runReset");var Cm=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],Y1="reset",hd=o(e=>e.typed.trim().toLowerCase()===Y1,"typedReset");function qB(e,t){let n=t[e]??{},r=n.bytes>0?At(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
o(qB,"detail");function $B({reset:e}){let{parts:t}=e.context;return i("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[i("b",{children:r}),i("span",{children:[qB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),i("div",{"aria-label":r,role:"group",children:i(Fm,{"aria-label":r,disabled:!!e.
forced[n],onChange:o(s=>e.choose(n,s),"onChange"),options:Cm,sizing:"equal",value:e.choices[n]})})]},n))})}o($B,"Choose");function H1({title:e,kind:t,ids:n,parts:r,notes:s={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[i("h4",{children:e}),i("ul",{children:n.map(a=>m("li",{children:[i("span",{children:Jo.find(l=>l.id===a).label}),i("span",{children:s[a]??(r[a]?.bytes>0?At(r[a].bytes):
"")})]},a))})]})}o(H1,"Column");function HB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
i(H1,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),i(H1,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",i("b",{children:Y1})]}),i(Ra,{autoFocus:!0,onChange:o(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}o(HB,"Confirm");function YB({reset:e}){
return m("div",{children:[i("div",{className:"cs-rst-bar",children:i("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),i("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?i(D,{name:"check",size:13}):n===e.step?i(D,{name:"loading",size:13,spinning:!0}):i("i",{}),t.label]},t.id))})]})}o(YB,"Steps");function QB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Updated. Restart Hermes to finish.":n&&t&&n!==t?`${t} → ${n}`:"Updated";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"The\
 update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not finish"}`}}
o(QB,"versionLine");function VB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",At(t.deleted)],["Kept",t.kept.join(", ")||"Nothing"],["V\
ersion",QB(t.update,t.from,e.version)]].filter(([,r])=>r);return i("dl",{className:"cs-rst-done",children:n.map(([r,s])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[i("dt",{children:r}),
i("dd",{children:s})]},r))})}o(VB,"Done");function JB(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[i(D,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return i("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return i($B,{reset:e});case"confirm":return i(HB,{reset:e});case"running":return i(YB,{
reset:e});default:return i(VB,{reset:e})}}o(JB,"body");function XB(e){let t=i(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[i(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,i(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[i(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,i(U,{disabled:!hd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,i(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Reload & restart gateway"},"restart")];default:return[t]}}o(XB,"footer");var ZB={running:"Resetting hermretro",done:"hermretro is reset"};function gd({reset:e}){let t=e.phase==="running",n=e.phase==="\
done"&&e.summary?.failed;return i(ct,{open:e.phase!=="closed",onOpenChange:o(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(dt,{className:"cs-rst-dlg",showCloseButton:!t,children:[i(ot,{children:i(
st,{children:n?"The reset stopped":ZB[e.phase]??"Factory reset hermretro"})}),JB(e),i(zt,{className:"cs-rst-foot",children:XB(e)})]})})}o(gd,"ResetDialog");var e2="No studio profile",t2="Not made by hermretro";async function Km(e,t){let r=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).find(s=>tt(s)===e&&(s.connectionId||"local")===t);
return r?{route:r,profile:e}:null}o(Km,"profileOn");async function Q1(e,t,n=[]){let s=(typeof O.profileRoutes=="function"?await O.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(tt),
a=[...new Set([Te,t,...s].filter(l=>l&&!n.includes(l)))];for(let l of a){let c=await Km(l,e);if(c)try{let d=await sn(c,Mt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}o(Q1,"\
statusOn");async function V1(e){let t;try{t=await sn(e,Rd,{},12e4)}catch(n){throw ve(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}o(V1,"readPlan");async function n2(){let e=Aa({route:null}),t=Am(),n=await Q1(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:s}=n,a=r.profile?.studio??{},l=!!(r.profile?.is_studio||a.exists&&a.ours&&a.installed),c=l?s.profile===Te?s:await Km(Te,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??s,u=await V1(d),p=!l&&!!a.exists;if(c&&!u.parts.profile?.ours){let k=await Q1(e,t,[Te]);if(!k)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:s}=k,d=s,u=await V1(d)}let h=r.plugin?.installed_in??null,f=h?.linked?null:h?.profile??null,g=f?await Km(f,e):null;if(f&&
!g)throw new Error(`The ${f} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await sn(g,Rd,{},12e4).then(k=>!!k?.ok,()=>!1):!1,x=c?null:p?t2:e2,y=!!h?.linked||h?.profile===
Te;return{here:e,ambient:t,target:d,studio:c,install:g,version:r.plugin?.version??null,parts:u.parts,locked:{chats:x,profile:x??(y?"hermretro is installed here":u.parts.profile?.holds?"Holds your game\
s":typeof O.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${f??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}o(n2,"readContext");
function bd(e){let t=ze(),[n,r]=N(()=>{let k=q1(e);return k?{phase:"done",summary:k}:{phase:"closed"}}),[s,a]=N(fd),[l,c]=N(!1),[d,u]=N(""),p=n.context??null,h=km(p?.parts),f=W1(s,p?.locked,h);T(()=>{
if(n.phase!=="loading")return;let k=!0;return n2().then(v=>k&&r({phase:"choose",context:v}),v=>k&&r({phase:"failed",error:String(v?.message??v)})),()=>{k=!1}},[n.phase]);let g=n.phase==="done"&&n.summary?.
update?.kind==="updated";T(()=>{if(!g||n.version)return;let k=n.summary?.install;k&&sn(k,Mt,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(S=>({...S,version:v.plugin.version})),()=>{})},[g]);let b=o(async()=>{
let k=Sm(f.choices);r(S=>({...S,phase:"running",steps:k,step:0})),fn(!0);let v;try{v=await $1({ctx:e,choices:f.choices,...p,onStep:o(S=>r(A=>({...A,step:S})),"onStep")})}finally{fn(!1),f.choices.toolchain===
"delete"&&t.resetQueries({queryKey:vo})}r(S=>({...S,phase:"done",summary:v}))},"run"),x=o(()=>{n.phase!=="running"&&(Em(e),a(fd),u(""),r({phase:"closed"}))},"close"),y=o(async()=>{c(!0);try{let k=n.summary?.
here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(k&&Aa({route:null})!==k||v&&Am()!==v)throw new Error("Hermes is on another connection now.");await O.restartGateway()!==!1&&(Em(e),await wc())}catch(k){
O.notify({kind:"error",message:`The gateway did not restart: ${String(k?.message??k)}`})}finally{c(!1)}},"restart");return{...n,offered:h,choices:f.choices,forced:f.forced,notes:f.notes,typed:d,type:u,
choose:o((k,v)=>{u(""),a(S=>({...S,[k]:v}))},"choose"),deleteAll:o(()=>{u(""),a(Object.fromEntries(Object.keys(fd).map(k=>[k,"delete"])))},"deleteAll"),open:o(()=>r({phase:"loading"}),"open"),confirm:o(
()=>r(k=>({...k,phase:"confirm"})),"confirm"),back:o(()=>{u(""),r(k=>({...k,phase:"choose"}))},"back"),close:x,run:o(()=>{b()},"run"),canRestart:typeof O.restartGateway=="function",restarting:l,restart:o(
()=>{y()},"restart")}}o(bd,"useReset");function J1({ctx:e}){let t=bd(e);return m("div",{className:"cs-rst-page",children:[i("style",{children:md}),i(Hp,{ctx:e}),i("h3",{className:"cs-rst-head",children:"Reset"}),i("div",{className:"cs-rst-\
card",children:i(Im,{title:"Factory reset",action:i(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),i(gd,{reset:t})]})}o(J1,"SettingsPage");var X1=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Z1={hermes:X1};var tk="background",xd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],ek=ye(null);function r2(e){let t=qe(e,tk);return xd.some(n=>n.id===t)?t:xd[0].id}o(r2,"storedLook");function yd(e){
let t=ce(ek)??r2(e),n=Me(r=>{e.storage.set(tk,r),ek.set(r)},[]);return[t,n]}o(yd,"useLook");var vd=new Map(Hc.map(e=>[e.id,e]));function o2(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:o(s=>n.requestAnimationFrame(s),"raf"),caf:o(s=>n.cancelAnimationFrame(s),"caf"),setTimer:o(
(s,a)=>n.setTimeout(s,a),"setTimer"),clearTimer:o(s=>n.clearTimeout(s),"clearTimer"),afterPaint:o(s=>{let a=null,l=new n.ResizeObserver(()=>{l.disconnect(),a=n.setTimeout(s,0)});return l.observe(r),()=>{
l.disconnect(),a!==null&&n.clearTimeout(a)}},"afterPaint"),getStyle:o(s=>n.getComputedStyle(s),"getStyle"),isHidden:o(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:o(s=>{let a=new n.MutationObserver(s);return a.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",s),()=>{a.disconnect(),t.removeEventListener(
"visibilitychange",s)}},"onVisibilityChange"),onThemeChange:o(s=>{let a=new n.MutationObserver(s),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=o(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&s()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];a.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)a.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",s),()=>{a.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",s)}},"onThemeChange"),observeLayout:o((s,a)=>{let l=`[${s}]`,c=n.ResizeObserver&&new n.ResizeObserver(a),d=new Set,u=o(()=>{let f=new Set(r.querySelectorAll(l));for(let g of d)f.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of f)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=o(f=>f.nodeType===1&&(f.matches?.(l)||f.querySelector?.(l)),"hasMarker"),h=new n.MutationObserver(f=>{f.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),a())});return c?.observe(r),u(),h.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[s]}),()=>{h.disconnect(),c?.disconnect()}},
"observeLayout")}}o(o2,"browserEnv");function nk({background:e,shown:t}){let n=L(null);return pe(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:o2(r)})},[]),i("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}o(nk,"BackgroundSlot");var s2=1230;function rk({id:e}){let t=L(null),[n,r]=N(0);return pe(()=>{let s=t.current,a=s.ownerDocument.defaultView.ResizeObserver,
l=o(()=>r(s.clientWidth/s2),"measure"),c=typeof a=="function"?new a(l):null;return l(),c?.observe(s),()=>c?.disconnect()},[]),i("div",{className:"cs-bg-frame",ref:t,children:i("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:i(nk,{background:vd.get(e),shown:!0})})})}o(rk,"BackgroundPreview");function ok({ctx:e}){let[t]=yd(e),[n,r]=N(Yd),s=t==="blank"?null:n,[a,l]=N([]);pe(
()=>{let d=o(()=>r(Yd()),"update");return d(),dh(d)},[]),s&&!vd.has(s)&&console.warn(`[hermretro] no background "${s}" (page/backgrounds/index.js lists them)`);let c=s&&vd.has(s)&&!a.includes(s)?[...a,
s]:a;return pe(()=>{c!==a&&l(c)},[c,a]),c.map(d=>i(nk,{background:vd.get(d),shown:d===s},d))}o(ok,"BackgroundLayer");function sk({open:e,onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[i(D,{name:"settings-gear",size:14}),i("span",{className:"\
cs-opt-gear-label",children:"Settings"})]})}o(sk,"SettingsButton");var ik={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Restart to finish"],partial:["bad","Finish update"],
done:["good","Updated"]};function ak({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[s,a]=ik[n]??ik.idle;return i("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,
"aria-haspopup":"dialog","aria-label":`hermretro: ${a}`,className:`cs-chip cs-upd-chip ${s}`,"data-phase":n,onClick:o(()=>r(!0),"onClick"),title:a,type:"button",children:[n==="updating"?i(D,{name:"loa\
ding",size:11,spinning:!0}):i("i",{}),i("span",{className:"cs-lbl",children:a})]})})}o(ak,"UpdateChip");function Nm({pages:e,nav:t,onGo:n,onRefresh:r,options:s,progress:a=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=L(null);return T(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
h=u.current?.getBoundingClientRect();p&&p.left<h.left?u.current.scrollLeft-=h.left-p.left:p&&p.right>h.right&&(u.current.scrollLeft+=p.right-h.right)},[d]),m("header",{className:"cs-top",onClickCapture:o(
p=>{s?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),s.toggle())},"onClickCapture"),children:[m("div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:o(()=>n("build"),"onClick"),type:"button",children:["herm",i("span",{children:"retro"})]}),l?i(Ct,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:m("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[i(D,{name:"account",size:12}),l]})}):null]}),i("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:h,Badge:f})=>m("button",{"aria-current":d===p?"page":void 0,disabled:!!a&&!["build","emulator"].includes(p),onClick:o(()=>n(p),"onCli\
ck"),type:"button",children:[h,f?i(f,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[a,!a&&i("button",{type:"button",className:"cs-refresh",title:"Check studio connection",onClick:r,children:m(
"span",{children:[i(D,{name:"refresh",size:14}),i("span",{className:"cs-sr",children:"Check studio connection"})]})}),!a&&c?i(ak,{update:c}):null,!a&&i(sk,{onToggle:s.toggle,open:!!s.menu})]}),s?.menu]})}
o(Nm,"StudioNav");function lk({backend:e,status:t,gateway:n,onRefresh:r,refreshing:s}){let a=i("div",{className:"cs-actions",children:m(U,{disabled:s,onClick:r,size:"sm",variant:"default",children:[i(D,{name:"refresh",
size:14,spinning:s}),"Refresh"]})}),l="Checking hermretro…",c=i(Xe,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=i(Xe,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[i("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),a]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[i(St,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),i("pre",{className:"cs-error",children:ve(t.error).message||"Unknown error"}),a]});else if(e==="unavailable"){let{message:d,notLoaded:u}=ve(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[i(St,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),i("div",{className:"cs-actions",children:m(U,{onClick:o(()=>O.navigate(ns),"onClic\
k"),size:"sm",variant:"default",children:[i(D,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[i("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),i(Tg,{command:Wm})]}),!u&&d?i("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return i("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[i("p",{className:"cs-eyebrow",children:"Status"}),i("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}o(lk,"NotRunning");var i2=[{id:!0,label:"On"},{id:!1,label:"Off"}];function Sa({id:e,label:t,value:n="",gap:r=!1,tone:s,note:a}){return{id:e,label:t,value:n,gap:r,tone:s,note:a}}o(Sa,"row");function vt({choices:e,current:t,
choose:n,locked:r=!1,...s}){let a=Math.max(0,e.findIndex(c=>c.id===t)),l=o(c=>n(e[(a+c+e.length)%e.length].id),"step");return{...Sa({...s,value:e[a]?.label}),change:r||e.length<2?null:l}}o(vt,"choiceR\
ow");function Ea({on:e,set:t,...n}){return vt({...n,choices:i2,current:e,choose:t})}o(Ea,"toggleRow");function it({run:e,...t}){return{...Sa(t),open:e??null}}o(it,"actionRow");function fo({screen:e,...t}){
return{...Sa(t),screen:e}}o(fo,"screenRow");function Cn(e){return Sa(e)}o(Cn,"infoRow");function ni({picked:e,choose:t,title:n,verb:r="Choose",choices:s,current:a,switchTo:l,...c}){let{change:d}=s?vt(
{...c,choices:s,current:a,choose:l}):{};return{...Sa(c),title:n,picked:e,pick:t,verb:r,change:d}}o(ni,"itemRow");function Kn({studio:e,setting:t,label:n,forcedOn:r=!1,gap:s}){let{status:a,statusKey:l}=e,c=ze(),d=a?.[t],u=o(async p=>{let h=await Be(Kf,{key:t,value:p}).catch(f=>({ok:!1,error:Ve(f,"change this sett\
ing")}));if(!h?.ok){O.notify({kind:"error",message:h?.error||"The setting could not be changed."});return}c.setQueryData(l,f=>f&&{...f,...h.settings}),c.invalidateQueries({queryKey:Pn})},"set");return r?
Ea({id:t,label:n,gap:s,on:!0,locked:!0}):typeof d!="boolean"?Cn({id:t,label:n,gap:s}):Ea({id:t,label:n,gap:s,on:d,set:o(p=>{u(p)},"set")})}o(Kn,"useHermesSetting");function a2(e){return e.state==="done"?{value:e.id==="hardware"?"On":"Done",tone:"good"}:e.state==="blocked"?{value:"Unsupported"}:e.state==="waiting"?{value:"…"}:e.id==="hardware"?{value:"Off"}:{value:e.
id==="devicecli"?"Install":"To do",tone:"warn"}}o(a2,"shown");function l2({step:e,update:t,hardware:n,prompt:r}){return e.manual?()=>t({[Us[e.id]]:!e.complete}):e.id==="devicecli"?e.state==="todo"&&!r.
pending?()=>{r.send()}:null:n.change?()=>n.change(1):null}o(l2,"action");function c2({studio:e}){let t=Kn({studio:e,setting:"hardware_enabled",label:Ws.hardware}),n=e.steps.filter(s=>s.hardware);return{
rows:n.map(s=>it({id:s.id,label:Ws[s.id],...a2(s),run:l2({step:s,update:e.updateSetup,hardware:t,prompt:e.deviceSoftware})})),start:Math.max(0,n.findIndex(s=>!s.complete))}}o(c2,"useSetupRows");var ck={
title:"Set up",useRows:c2};function d2({studio:e}){let t=e.steps.filter(r=>r.hardware),n=t.filter(r=>r.complete).length;return{rows:[Kn({studio:e,setting:"hardware_enabled",label:"Hardware tools"}),fo({id:"setup",label:"Set up \
my Chromatic",value:`${n} of ${t.length}`,tone:n===t.length?"good":"warn",screen:ck})]}}o(d2,"useChromaticRows");var dk={id:"chromatic",label:"Chromatic",useRows:d2};function u2({ctx:e,back:t}){let{pick:n,providers:r,slug:s,chooseModel:a}=Fl(e),l=r.flatMap(c=>c.models.map(d=>ni({id:`${c.slug}:${d}`,label:_s(d),title:d,value:c.name,picked:c.slug===s&&d===n.model,choose:o(
()=>{a(c,d),t()},"choose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}o(u2,"useModelRows");var uk={title:"Model",useRows:u2};var p2=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function m2(e){let t=Qr(e)?[]:Vr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Ps("")},...t]}o(m2,"efforts");function f2({ctx:e,studio:t}){
let[n,r]=yh(),s=Fl(e),a=Kn({studio:t,setting:"live_player",label:"Playable copy",gap:!0}),l=s.pick.effort??"";return{rows:[vt({id:"start",label:"Start with",choices:p2,current:n,choose:r}),fo({id:"mod\
el",label:"Model",value:s.pick.model?_s(s.pick.model):"",screen:uk}),s.effortOpen?vt({id:"effort",label:"Effort",choices:m2(s.caps),current:l,choose:o(c=>s.change({effort:c}),"choose")}):Cn({id:"effor\
t",label:"Effort"}),s.fastOffered&&Ea({id:"fast",label:"Fast",on:s.pick.fast===!0,set:o(c=>s.change({fast:c}),"set")}),a]}}o(f2,"useGameRows");var pk={id:"game",label:"Game",useRows:f2};function h2({studio:e}){let t=o(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[Kn({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("benchmark")}),Kn({studio:e,setting:"\
flag_custom_games",label:"Custom games",forcedOn:t("custom_games")})]}}o(h2,"useLabsRows");var mk={id:"labs",label:"Labs",useRows:h2};function g2({ctx:e}){let[t,n]=yd(e);return{rows:[vt({id:"background",label:"Background",choices:xd,current:t,choose:n})],below:t==="blank"?i("div",{className:"cs-opt-preview blank"}):i("div",{className:"\
cs-opt-preview",children:i(rk,{id:t},t)})}}o(g2,"useLookRows");var fk={id:"look",label:"Look",useRows:g2};var b2=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],x2=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],y2=oo.map(e=>({id:e,label:lc(e)}));async function v2(e){let t=await xt(Rf).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){O.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await Xt(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}o(v2,"openSkinsFolder");function w2({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[i("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?i("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}o(w2,"SkinArt");function k2({ctx:e,studio:t}){let[n,r]=cc(e),s=Se({queryKey:[Y,
"optionSkins",t.scope],queryFn:o(d=>t.read(d,u=>u(pn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),a=On(t.games.find(d=>d.imageVersion)??null,t.ready),l=(s.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:s.data?.skin??"";return{rows:[vt({id:"view",label:"View",choices:b2,current:n.view,choose:o(d=>r({view:d}),"choose")}),vt({id:"skin",label:"Skin",choices:l,
current:c,choose:o(d=>r({finish:d}),"choose")}),vt({id:"scale",label:"Scale",choices:y2,current:n.scale,choose:o(d=>r({scale:d}),"choose")}),vt({id:"panel",label:"Playtest panel",choices:x2,current:n.
panel,choose:o(d=>r({panel:d}),"choose")}),it({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:o(()=>{v2(e)},"run")})],beside:i(w2,{screen:a?.thumb??null,skin:c,url:s.data?.ok?s.data.url:
null})}}o(k2,"usePlayerRows");var hk={id:"player",label:"Player",useRows:k2};function Bm(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}o(Bm,"containTab");function ri({title:e,onCancel:t,onSubmit:n,actions:r,children:s}){let a=L(null);T(()=>{let d=a.current?.ownerDocument.activeElement;return a.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=o(d=>{d.key==="Escape"&&t(),Bm(d,a.current)},"keys"),c=i("div",{className:"cs-opt-dlg-acts",children:r.map(d=>i("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return i("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:a,role:"dialog",tabIndex:-1,children:[i("h3",{children:e}),n?m("form",{onSubmit:o(d=>{d.preventDefault(),n()},"onSubmit"),children:[s,c]}):s,n?null:c]})})}o(ri,"Opt\
ionsDialog");function gk({request:e,ready:t}){let[n,r]=N("");return T(()=>{if(!t)return;let s=!0;return e("image_options").then(a=>s&&r(a.providers.find(l=>l.id===a.selected.provider)?.label??""),()=>{}),()=>{s=!1}},
[e,t]),n}o(gk,"useImageProvider");function oi(e){T(()=>{e&&O.notify({kind:"error",message:e})},[e])}o(oi,"useNotifyError");var wd=[{id:"key",label:"Add key"},{id:"sign-in",label:"Sign in"}];function A2(e,t,n){let r=o(c=>e.busy?null:c,"idle"),s=r(()=>{n.hold(),e.setKeys({}),e.setAdding(t.id)}),a=o(()=>O.navigate(Pa),"signI\
n"),l={id:t.id,label:t.label,gap:n.gap};if(an(t))return it({...l,value:"Use",run:r(()=>{e.use(t.id)})});if(t.keys.length&&t.status==="needs_sign_in"){let c=wd.find(d=>d.id===n.routes[t.id])??wd[0];return ni(
{...l,value:c.label,verb:c.label,choose:c===wd[0]?s:a,choices:wd,current:c.id,switchTo:o(d=>n.route(t.id,d),"switchTo")})}return t.keys.length?it({...l,value:"Add key",run:s}):t.status==="needs_sign_i\
n"?it({...l,value:"Sign in",run:a}):it(l)}o(A2,"otherRow");function S2({chosen:e,models:t,model:n,busy:r,choose:s}){if(!e)return[];let a=(t??[]).map(l=>({id:l.id,label:Pc(l)}));return[Cn({id:e.id,label:e.
label,value:"✓ Ready",tone:"good"}),vt({id:"model",label:"Model",choices:a,current:n,choose:o(l=>{s(l)},"choose"),locked:r})]}o(S2,"chosenRows");function E2({image:e,row:t,held:n}){let r=o(()=>e.setAdding(
null),"close"),s=o(async()=>{await e.saveKeys(t,n.request)&&await e.use(t.id,n.request)},"save");return i(ri,{title:t.label,onCancel:r,actions:[{label:"Cancel",run:r}],children:i(Mc,{row:t,keys:e.keys,
setKeys:e.setKeys,busy:e.busy,onSave:s})})}o(E2,"KeyDialog");function C2(){let e=co({checks:!1}),[t,n]=N({}),r=L(null),s=e.state?.first,a=!!(s?.completed&&s.studio_route&&s.image_decision!==void 0),l=_c(
{request:e.request,ready:a,fallback:!1}),c=l.rows?.find(p=>p.id===l.adding),d={routes:t,route:o((p,h)=>n(f=>({...f,[p]:h})),"route"),hold:o(()=>r.current=e.hold(),"hold")};if(oi(e.error||l.error),!l.rows)
return{rows:[e.error||l.error?it({id:"refresh",label:"Refresh",run:l.busy?null:a?l.reload:e.refresh}):Cn({id:"finding",label:"Finding image providers…"})]};let u=l.others.sort((p,h)=>Number(an(h))-Number(
an(p)));return{rows:[...S2(l),...u.map((p,h)=>A2(l,p,{...d,gap:h===0&&!!l.chosen}))],dialog:c&&r.current&&i(E2,{image:l,held:r.current,row:c})}}o(C2,"useImagesRows");var bk={title:"Images",useRows:C2};function K2(e,t){let n=e.sourceFor(t),r=e.selected.includes(n);return ni({id:t.provider,label:t.label,value:r?`Added · ${Dp(n)}`:Dp(n),tone:r?"good":void 0,verb:"Add or remove",choose:e.busy||n.kind===
"unavailable"?null:()=>e.toggle(t.provider),choices:e.busy?[]:t.sources,current:n.id,switchTo:o(s=>e.pickSource(t.provider,s),"switchTo")})}o(K2,"providerRow");function N2(e){let t=[{id:"",label:"Choo\
se a model"},...e.opts.map(n=>({id:JSON.stringify(n),label:n.model}))];return vt({id:"model",label:"Default model",gap:!0,choices:t,current:e.choice?e.model:"",choose:e.setModel,locked:e.busy})}o(N2,"\
modelRow");function B2(e){let{rows:t,selected:n,busy:r,login:s,error:a}=e,l=o(d=>r||!e.opened?null:()=>{e.perform(d)},"run"),c=!e.opts.length;return[s?.browser&&it({id:"sign-in",label:"Sign in",gap:c,
run:l("provider_sign_in")}),it({id:"import",label:Ys(t,n),gap:c&&!s?.browser,run:t.length>0&&!n.length?null:l("import_providers")}),a&&it({id:"refresh",label:"Refresh",run:r?null:e.reload})]}o(B2,"act\
ionRows");function R2({ctx:e,back:t}){let n=co({ctx:e,checks:!1}),r=n.state?.first,s=!!(r?.completed&&r.studio_route),a=Ec({ctx:e,request:n.request,restartNeeded:n.restartNeeded,ready:s,skipOnLeave:!0,
onDone:t});return oi(n.error||a.error),a.inventory?{rows:[],below:m("div",{children:[i("style",{children:jo}),i(Kc,{ctx:e,picker:a,settings:!0,read:n.read})]})}:a.rows?{rows:[...a.rows.map(l=>K2(a,l)),
a.opts.length>0&&N2(a),...B2(a)]}:{rows:[n.error||a.error?it({id:"refresh",label:"Refresh",run:n.busy?null:s?a.reload:n.refresh}):Cn({id:"finding",label:"Finding providers…"})]}}o(R2,"useProvidersRo\
ws");var xk={title:"Providers",useRows:R2};var M2=["loading","choose","confirm"];function P2({reset:e}){let t=o(()=>hd(e)&&e.run(),"go");return i(ri,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Re\
set",danger:!0,disabled:!hd(e),run:t}],children:i("input",{"aria-label":"Type reset",autoComplete:"off",onChange:o(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}o(P2,"TypeReset");
function _2({studio:e,back:t}){let{reset:n}=e,r=L(n),s=L(!1);return r.current=n,T(()=>(n.phase==="closed"&&n.open(),()=>M2.includes(r.current.phase)&&r.current.close()),[]),T(()=>{n.phase!=="closed"?s.
current=!0:s.current&&t()},[n.phase]),{rows:[...n.offered.map(({id:a,label:l})=>vt({id:a,label:l,note:n.forced[a]??n.notes[a],choices:Cm,current:n.choices[a],choose:o(c=>n.choose(a,c),"choose"),locked:!!n.
forced[a]})),it({id:"all",label:"Delete everything",tone:"danger",gap:!0,run:n.deleteAll}),it({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&
i(P2,{reset:n})}}o(_2,"useResetRows");var yk={title:"Reset",useRows:_2};function T2({removal:e}){return i(ri,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],children:i("\
p",{children:qp})})}o(T2,"RemoveDialog");function I2({studio:e}){let t=co({checks:!1}),n=L(null),r=$p({status:{refetch:t.refresh},removeTools:o(()=>n.current.removeTools(),"removeTools")}),s=t.state?.
first,a=!!(s?.completed&&s.studio_route),l=a&&s.image_decision!==void 0,c=gk({request:t.request,ready:l}),d=s?.state==="repair",u=o((p,h)=>()=>!t.busy&&void t.act(()=>t.request(p,{},h)),"run");return oi(
t.error),{rows:[Kn({studio:e,setting:"auto_update",label:"Auto update"}),Cn({id:"version",label:"Version",value:e.status?.plugin?.version??""}),a&&fo({id:"providers",label:"Model providers",gap:!0,screen:xk}),
l&&fo({id:"images",label:"Image generation",value:c,screen:bk}),it({id:"tools",label:"Game tools",value:d?"Repair":s?.completed?"Ready":"",tone:d?"warn":"good",gap:!0,run:d?u("retry_install"):a?u("ver\
ify"):null}),io(s)&&it({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:u("repair_profile",24e4)}),a&&it({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=
t.hold(),r.ask()}:null}),fo({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:yk})],dialog:r.state==="confirm"&&i(T2,{removal:r})}}o(I2,"useStudioRows");var vk={id:"studio",label:"Studio",
useRows:I2};var wk=[pk,hk,fk,dk,vk,mk];var D2=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Ak(e,t=!1,n=!1){return D2.filter(([,,r])=>r(e,t,n)).map(([r,s])=>[r,typeof s=="function"?s(e):s])}o(Ak,"footHints");function O2({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return i("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=o(s=>{s.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,i("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return i("span",{className:t,children:e.
value});let n=o((r,s,a)=>i("button",{"aria-label":`${a} ${e.label}`,onClick:o(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:s}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}o(O2,"Value");var kk=o(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function Sk({rows:e,at:t,onPoint:n,onHover:r,onLeave:s}){let a=L(
null);return pe(()=>{let l=a.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),i("div",{className:"cs-opt-list",ref:a,role:"list",children:e.flatMap((l,c)=>[l.gap?i("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:o(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:kk(["Enter"," "]),onKeyUp:c===
t?void 0:kk([" "]),onPointerMove:o(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:o(d=>d.pointerType==="mouse"&&c===t&&s(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[i("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&i("small",{children:l.note})]}),i(O2,{row:l})]},l.id)])})}o(Sk,"OptionRows");var kd=-1;function G2(e,t,n){let r=e.findIndex(s=>s.id===t);return e[(r+n+e.length)%e.length].id}o(G2,"nextTab");function L2({view:e,ctx:t,studio:n,bar:r,at:s,setAt:a,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:h,onRun:f,onHover:g,onLeave:b}){let{rows:x,beside:y,below:k,dialog:v,start:S=0}=e.useRows({ctx:t,studio:n,back:p}),A=x.filter(Boolean).map((K,G)=>{let _=K.screen?()=>h(K.screen):K.open,P=K.change&&
(R=>{M(G),K.change(R)});return{...K,change:P,open:_&&(()=>{M(G),_(),f()})}}),w=u?s:s==null?S:Math.max(0,A.findIndex(K=>K.id===s)),C=A[w],M=o(K=>{a(u?K:A[K]?.id),c(!0)},"point"),E=o(K=>Math.max(u?kd:0,
Math.min(A.length-1,w+K)),"next"),B=o(K=>E(K)!==w&&M(E(K)),"move");return d.current=(K,G)=>{if(K==="Escape")p();else if(l)if(K==="ArrowUp")B(-1);else if(K==="ArrowDown")B(1);else if(K==="ArrowLeft"||K===
"ArrowRight"){let _=K==="ArrowLeft"?-1:1;w===kd?u(_):C?.change?.(_)}else if(K==="Enter"&&G)(C?.pick??C?.open)?.();else return!1;else return K==="ArrowUp"||K==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,m("div",{className:y?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[i(Sk,{at:l?w:null,onHover:o((K,G)=>{M(K),g(G)},"onHover"),onLeave:o(
K=>{c(!1),b(K)},"onLeave"),onPoint:M,rows:A}),y&&i("div",{className:"cs-opt-aside",children:y}),k]}),i("div",{className:"cs-opt-foot",children:Ak(A,!!u,!l).map(([K,G])=>m("span",{children:[i("kbd",{children:K}),
G]},G))})]},"main"),v&&i("div",{className:"cs-opt-dlg-slot",onKeyDown:o(K=>K.stopPropagation(),"onKeyDown"),children:v},"dialog")]}o(L2,"OptionsBody");function F2({screens:e}){if(!e.length)return i("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[i("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}o(F2,"Title");function Ek({ctx:e,studio:t,
onClose:n,tabs:r=wk}){let[s,a]=N(r[0].id),[l,c]=N(0),[{screens:d,lit:u},p]=N({screens:[],lit:!1}),h=L(null),f=L(null),g=L(!1),b=L(!1),x=L(null),y=r.find(E=>E.id===s),k=d.at(-1);T(()=>{let E=h.current,
B=E.ownerDocument,K=B.activeElement,G=new B.defaultView.MutationObserver(()=>{let _=B.activeElement;(_===B.body||E.contains(_)&&_.matches(":disabled"))&&(E.querySelector(".cs-opt-dlg-box")??E).focus({
preventScroll:!0})});return G.observe(E,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{G.disconnect(),K?.focus?.({preventScroll:!0})}},[]),T(()=>h.current?.focus?.({preventScroll:!0}),[d.
length]);let v=o((E,B)=>{a(E),c(B),S(!1),h.current?.focus?.({preventScroll:!0})},"pick"),S=o(E=>p(B=>({...B,lit:E})),"setLit"),A=o(E=>p(B=>({...B,screens:E(B.screens)})),"setScreens"),w=o(E=>{let B=!g.
current;p(K=>{let G=E(K.screens);return G===K.screens?K:{screens:G,lit:B}})},"turn"),C=k?{at:k.at,onBack:o(()=>w(E=>E.at(-1)?.key===k.key?E.slice(0,-1):E),"onBack"),setAt:o(E=>A(B=>[...B.slice(0,-1),{
...B.at(-1),at:E}]),"setAt"),view:k}:{at:l,onBack:n,onTab:o(E=>v(G2(r,s,E),kd),"onTab"),setAt:c,view:y};return i("div",{className:"cs-opt",onClick:o(E=>{E.target===E.currentTarget&&n()},"onClick"),children:m(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:o(E=>{g.current=E.detail>0},"onClickCapture"),onFocus:o(E=>{x.current=b.current?E.target:null},"onFocus"),onKeyDown:o(E=>{E.stopPropagation(),
g.current=!1,b.current=!1,!(E.metaKey||E.ctrlKey||E.altKey||E.shiftKey)&&f.current?.(E.key,E.target===E.currentTarget)&&(S(!0),E.preventDefault(),E.key.startsWith("Arrow")&&h.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:o(E=>{E.target.closest(".cs-opt-dlg-slot")||Bm(E,E.currentTarget)},"onKeyDownCapture"),onPointerDown:o(()=>{b.current=!0},"onPointerDown"),ref:h,role:"dialog",tabIndex:-1,children:[
i(F2,{screens:d}),i(L2,{...C,bar:k?i("div",{className:"cs-opt-gap"}):i("div",{"aria-label":"Options tabs",className:u&&l===kd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(E=>i("button",
{"aria-selected":E.id===s,onClick:o(()=>v(E.id,0),"onClick"),role:"tab",type:"button",children:E.label},E.id))}),ctx:e,keys:f,lit:u,onHover:o(E=>{let B=h.current?.querySelector("button:focus");B&&!E.contains(
B)&&h.current.focus({preventScroll:!0})},"onHover"),onLeave:o(E=>{let B=E.ownerDocument.activeElement;B===x.current&&E.contains(B)&&h.current.focus({preventScroll:!0})},"onLeave"),onRun:o(()=>h.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:o(E=>w(B=>[...B,{...E,at:null,key:Symbol(E.title)}]),"onOpen"),setLit:S,studio:t},k?d.map(E=>E.title).join("/"):s)]})})}o(Ek,"OptionsMenu");function z2(e,t){let n=qe(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}o(z2,"storedTab");function j2({page:e,shell:t}){let[n,r]=N(()=>z2(t.ctx,e)),s=e.tabs.find(l=>l.id===n)??e.
tabs[0],a=o(l=>{r(l),ke(t.ctx,`tab:${e.id}`,l)},"pick");return[s?i("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>i("button",{"aria-selected":l.id===s.
id,className:l.id===s.id?"on":"",onClick:o(()=>a(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?i(e.Page,{shell:t,tab:s?.id??null},"page"):null,s?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[i(s.Page,{shell:t},s.id)]},"tab"):null]}o(j2,"TabbedPage");function Rm({page:e,shell:t}){return Array.isArray(e.tabs)?i(j2,{page:e,shell:t}):i(e.Page,{shell:t})}
o(Rm,"PageView");var U2=ye(null),Sd="emulatorGame";function Ck(e){let t=qe(e,Sd);return typeof t=="string"&&t?t:null}o(Ck,"pickedGame");function Kk({frameRef:e,target:t,profile:n,selection:r,game:s}){let a=L(null),l=a.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return pe(()=>{let d=e?.current;d&&s&&s.id===r.id?a.current={frame:d,target:t,profile:n,selection:r,game:s}:(!d||!c)&&(a.current=null)}),
s??(c&&l.profile!==n?l.game:null)}o(Kk,"useMountedGame");function Ca(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,s=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,s]),viaProfile:n?s:null}}o(Ca,"playerBackend");var Ad=o((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Nk({backend:e,canOpenPlayer:t,status:n,page:r,buildPlayer:s}){
let a=ze(),l=L(null),c=L(!1),d=L(null),u=Ie(),p=gt().selection,h=Ca(u,p),f=n.data?.routeRevision??0,g=e==="ok",b=g&&t()&&Mn(u,h.route,f),x=g||e==="checking",y=l.current,k=y&&Mn(y.owner,y.route,y.revision),
v=k&&y.key===h.key,S=v||k&&y.owner===u&&y.connection===h.connection&&!!y.route!=!!h.route,A=k&&(x&&y.owner===u||(p?.route?v:u.connectionId===y.owner.connectionId&&(y.route||u.profile===y.owner.profile))),
w=b?{...h,owner:u,revision:f,frameKey:S?y.frameKey:JSON.stringify([h.key,f]),token:v?y.token:{}}:(x||e==="failed")&&A?y:null,C=b;pe(()=>(l.current=w,c.current=C,()=>{c.current=!1}),[w,C]);let M=ce(_t),
E=M==="page",B=L(null),K=ce(s?.mountedGame??U2),G=!C&&!!(w&&E&&B.current),_=!C&&!!(w&&r==="build"&&s&&(K||d.current===s));pe(()=>{d.current=_?s:null},[_,s]);let P=o(()=>!!(w&&u===Ie()&&l.current?.token===
w.token&&Mn(w.owner,w.route,w.revision)),"stillCurrent"),R=o(()=>Ca(u,gt().selection).key===w.key,"onServingBackend"),I=L(null);pe(()=>{I.current=()=>c.current&&P()&&t()&&R()});let F=w?.token,j=Me(()=>!!(F&&
u===Ie()&&F===l.current?.token&&I.current?.()),[u,F]),H=o(()=>{if(!P()||!Ad(w,l.current))return!1;let z=O.state.focusedSessionId.get()??null,$=a.getQueryData([...Pn,z,u.profile,u.connectionId]);return $?.
routeVisit!==u.stamp||Ad(w,Ca(u,$.doctorTarget))},"metadataCurrent");return{liveOwner:M,pageLive:E,frameRef:B,buildFrame:K,retainingEmulator:G,retainingBuild:_,canUseBackend:j,actionsReady:C,canMovePlayer:o(
()=>H()&&Ad(w,Ca(u,gt().selection)),"canMovePlayer"),readMetadata:o((z,$)=>gi(z,H,()=>$((q,se)=>{let le=Ca(u,gt().selection),oe=Ad(w,le)?le.route:w.route;return oe?O.requestProfile(oe,q,se):O.request(
q,se)})),"readMetadata"),canHandoff:!!(w&&h.key===w.key),playerTarget:w?.frameKey??"null",gamesProfile:w?.viaProfile??null,metadataScope:w?.key??null}}o(Nk,"usePlayerContinuity");function Bk({enabled:e,showingGames:t,usingShelf:n,gamesProfile:r,metadataScope:s,readMetadata:a,selectedId:l}){let c=[Y,"games",r,s],d=JSON.stringify(c),[u,p]=N(null);u&&e&&(u.scope!==d||u.id!==l)&&p(
null);let h=o(A=>({enabled:e&&A,refetchInterval:A?3e4:!1,refetchOnWindowFocus:A,staleTime:2e3,retry:!1}),"rules"),f=Se({...h(t),queryKey:[...c,"catalog"],queryFn:o(A=>a(A,w=>Gd(w,{catalog:!0})),"query\
Fn")}),g=Se({...h(n&&!t),queryKey:c,queryFn:o(A=>a(A,Gd),"queryFn"),placeholderData:o(()=>f.data,"placeholderData")}),b=!f.data&&g.data?{...f,data:g.data}:f,x=Array.isArray(g.data?.games)?g.data.games:
[],y=(g.data??f.data)?.demo,k={...bo,...y&&typeof y=="object"?y:{},id:kt},v=u?.scope===d&&u.id===l?f.data?.games.find(A=>A.id===l):null;return{games:g,demo:k,gameList:x,shelf:t?b:g,catalogPick:v,seedPlay:o(
A=>p({id:A,scope:d}),"seedPlay")}}o(Bk,"useGamesShelf");function Rk({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:s}){let a=ze();T(()=>Zo("games.removed",l=>{let c={queryKey:[Y,"games"]},d=o(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");a.cancelQueries({...c,predicate:d}),a.invalidateQueries(c),a.invalidateQueries({queryKey:[Y,"gameBuildStatus"]}),!(!l?.id||!s())&&(l.id===t?r?.():l.id===e&&n?.())}),[a,e,t,n,r,s])}
o(Rk,"useRemovedGames");function Mk(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let s=r.getContext("2d");s.imageSmoothingEnabled=!1,s.drawImage(
n,0,0,160,144);let a=s.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<a.length&&!l;c+=4)l=a[c]!==a[0]||a[c+1]!==a[1]||a[c+2]!==a[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}o(Mk,"shrinkFrame");function Pk({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:s,snap:a,canUseBackend:l}){let[c,d]=N(null),u=L(null),p=L(new Set),h=ze();return pe(()=>{if(!r||!s||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let f=u.current,g=0,b,x=o(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),y=o(async v=>{
if(!x(v))return;let S=await a(),A=x(v)?await Mk(S):"";if(x(v)){if(!A){f.attempts+=1,k();return}p.current.add(r);try{await xt(Sf,{id:r,png:A}),h.invalidateQueries({queryKey:[Y,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",ve(w).message)}}},"capture"),k=o(()=>{let v=++g;b?.(),x(v)&&f.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{y(v)},f.attempts?5e3:3e3))},"schedule");return document.
addEventListener("visibilitychange",k),k(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",k)}},[e,t,n,r,c,s,h,a]),f=>{f.currentTarget===t.current&&d({frame:f.currentTarget,key:n})}}o(
Pk,"useTitleScreen");function _k({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:s,frameRef:a,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:h,optionsOpen:f,page:g,pageLive:b,playerTarget:x,
readMetadata:y,retainingBuild:k,retainingEmulator:v,running:S}){let A=g==="emulator",[w,C]=N(()=>({id:Ck(s),reload:0})),[M,E]=N(!1),[B,K]=N(null),[G,_]=N(!1),P=!!(w.id&&w.id!==kt),R=e&&P,I=Se({queryKey:[
Y,"gameBuildStatus",c,w.id,h],queryFn:o(Ne=>y(Ne,Qe=>Ic(Qe,w.id)),"queryFn"),enabled:R,refetchInterval:R&&A&&b?5e3:!1,refetchOnWindowFocus:A&&b,retry:!1}),F=I.data?.game,{games:j,shelf:H,demo:J,gameList:Q,
catalogPick:z,seedPlay:$}=Bk({enabled:e,showingGames:g==="games",usingShelf:g==="games"||g==="build"||f,gamesProfile:c,metadataScope:h,readMetadata:y,selectedId:w.id});Rk({emulator:v?w.id:null,inline:k?
t:null,refetchBuild:I.refetch,refetchShelf:j.refetch,isCurrentGateway:u});let q=H.isError?Ve(H.error,"list your games"):null,se=Q.find(Ne=>Ne.id===w.id),le=I.data?.code==="NO_GAME"&&!I.isFetching&&!I.
isError,oe=P&&(S||v)&&le,xe=oe||w.id===kt||!w.id?J:F?{...z??se,...F}:z??se??null,ge=Kk({frameRef:b?a:null,target:x,profile:c,selection:w,game:xe}),W=ge?null:I.isError?Ve(I.error,"read the game build"):
q;T(()=>{oe&&(C(Ne=>({id:null,reload:Ne.reload})),ke(s,Sd,null))},[oe,w.id]),T(()=>{A&&ge&&E(!0)},[A,ge?.id]),T(()=>{A&&S&&p===null&&Kt("page")},[A,S,p]),T(()=>()=>nn("page"),[]);let{player:Z,opened:de}=Gs(
{id:ge?.id??null,reload:w.reload,game:F,queryFn:qa(ge?.id,()=>!!xe&&n()),enabled:(S||v)&&M&&!!ge&&b,canRequest:e&&!!xe,target:x}),Ee=L(null),we=Os(I.isError?null:F,Z.data),V=!!(b&&we&&B!==we),ne=S&&!l&&
(M||A),X=(ne||v)&&b&&ge&&Z.data?.url&&!Z.isError&&!Z.data.error?`${de}:${Z.data.url}`:null,re=!!(ne||X)&&b&&A,ae=_n({ctx:s,frameKey:X,frameRef:a,onAnnotate:o(Ne=>ic(s,ge,Ne,r),"onAnnotate"),visible:re&&
!f}),fe=o(()=>ac(s,ge,ae.snap,r),"ask"),He=I.isError?null:F,Pe=On(He,e&&A&&b),je=e&&A&&b&&He?.id===ge?.id&&Pe&&!Pe.thumb?He?.id:null,ie=re&&ae.frame.ready&&!ae.frame.paused,he=Pk({ctx:s,frameKey:X,frameRef:a,
gameId:je,playing:ie,snap:ae.snap,canUseBackend:r});return{ask:fe,bridge:ae,capturesOpen:G,currentBuild:we,frameKey:X,game:ge,gameError:W,gameList:Q,games:j,libraryError:q,onEmulator:A,onFrameLoad:he,
play:o(Ne=>{ss("page",()=>{$(Ne),C(Qe=>({id:Ne,reload:Qe.reload+1})),ke(s,Sd,Ne)}),d("emulator")},"play"),player:Z,playerVisible:re,rebuilt:V,selected:xe,setCapturesOpen:_,setDismissed:K,setEmu:C,shelf:H,
showPlayerStage:ne,stageRef:Ee}}o(_k,"useStudioEmulator");var W2=["failed","running","done"];function Tk({reset:e}){return W2.includes(e.phase)&&[i("style",{children:md},"style"),i(gd,{reset:e},"dialog")]}o(Tk,"ResetRun");function Ik({ctx:e,flow:t}){let n=ce(_t),r=n==="setup",s=L(null);T(()=>{n===null&&Kt("setup")},[n]),T(()=>()=>nn("setup"),[]);let a=Se({queryKey:[Y,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:o(()=>t.read(pn,{id:kt},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1}),l=r?a.data?.url??null:null,c=_n({ctx:e,frameRef:s,frameKey:l,visible:r});
return r?a.isError?i(zn,{game:bo,player:a,onRefresh:a.refetch,refreshing:a.isFetching}):i(jn,{ctx:e,game:bo,visible:!0,frameKey:l,frameRef:s,player:a,ready:c.frame.ready}):i(to,{onBring:o(()=>Kt("setu\
p"),"onBring"),where:"Playing beside the chat"})}o(Ik,"SetupDemo");function Dk({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:s}){let a=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=L(l),d=t.data?.install?.finished_at??null,u=r&&a==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=L(null),h=L({fetching:!1,at:0,answerAt:0});T(()=>{let f=h.current;e.isFetching&&!f.fetching?f.at=Date.now():!e.isFetching&&f.fetching&&(f.answerAt=
f.at),f.fetching=!!e.isFetching},[e.isFetching]),T(()=>{let f=c.current;c.current=l,r&&f&&!l&&e.refetch?.()},[l,r]),T(()=>{if(!u||p.current===u)return;let f=Number(d)*1e3||0,g=h.current,b=g.answerAt||
Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?g.at>=f:!!(e.data||e.isError)&&b>=f;p.current=u,(!f||!x)&&e.refetch?.()},[u,e.isFetching]),T(()=>{let f=s&&s.state!=="done"&&s.state!=="\
checking",g={fast:!!f,pollDoctor:!!f&&l};n(b=>b.fast===g.fast&&b.pollDoctor===g.pollDoctor?b:g)},[s?.state,l])}o(Dk,"useInstallVerification");var Ok=o(e=>[Pn[1],vo[1]].includes(e.queryKey[1]),"backendQuery");async function Gk(e,t,n){if(!n())return;let r=Ie(),s=_f({rescan:!0}),a=o(()=>gt()===s,"current");if(await e.invalidateQueries({queryKey:[
Y],predicate:Ok,refetchType:"none"}),!a())return;let l=await t.refetch?.();if(a()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=o(()=>a()&&Mn(r,c.route,
d)&&Dd(r,c),"routeCurrent");e.prefetchQuery(Od(l.data)),sy(e,c,u)}e.invalidateQueries({queryKey:[Y],predicate:o(c=>!Ok(c)&&c.queryKey[1]!=="player","predicate")})}}o(Gk,"refreshStudio");var q2=[["new","New"],["fixed","Fixed"]];function $2({release:e,dated:t}){let n=q2.map(([s,a])=>[s,a,e.notes.filter(l=>l.kind===s)]).filter(([,,s])=>s.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[i("b",{children:`v${e.version}`}),r?i("span",{children:r}):null]}):
null,...n.map(([s,a,l])=>m("div",{className:"cs-upd-grp",children:[i("span",{className:"cs-upd-tag","data-kind":s,children:a}),i("ul",{children:l.map((c,d)=>i("li",{children:c.text},d))})]},s))]})}o($2,
"Release");function Ka({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?i("div",{className:"cs-upd-notes",children:t.map(n=>i($2,{dated:t.length>1,release:n},n.version))}):null}o(
Ka,"ReleaseNotes");function Yn({title:e,accent:t=null,from:n=null,to:r=null,onClose:s=null}){return m("div",{className:"cs-upd-head",children:[i("p",{className:"cs-eyebrow",children:"hermretro"}),m("h2",{className:"cs-w\
ord",children:[e,t?i("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:[n,i(D,{name:"arrow-right",size:12}),i("b",{children:r})]}):null,s?i("button",{"aria-label":"Close",
className:"cs-upd-x",onClick:s,type:"button",children:i(D,{name:"close",size:16})}):null]})}o(Yn,"UpdateHead");var Qn=o(({children:e})=>i("div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),Cr=o(
()=>i("span",{className:"cs-upd-fill"}),"Fill");function Na({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[i(D,{name:"clock",size:13}),e]}):null}o(Na,"WaitLine");function Ed({
update:e}){return e.queued?i(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):i(U,{disabled:!!e.blocked&&!e.queueable,onClick:e.start,size:"sm",variant:"default",children:"Update"})}
o(Ed,"UpdateButton");function Lk({update:e}){let t=L(null),{card:n,later:r}=e,s=L(r);return s.current=r,T(()=>{if(!n)return;let a=o(c=>{t.current?.contains(c.target)||s.current()},"away"),l=o(c=>{c.key==="Escape"&&s.current()},
"escape");return window.addEventListener("pointerdown",a,!0),window.addEventListener("keydown",l,!0),()=>{window.removeEventListener("pointerdown",a,!0),window.removeEventListener("keydown",l,!0)}},[n]),
n?i("div",{className:"cs-upd-card",ref:t,children:i("div",{"aria-label":"hermretro update",className:"cs-upd-dlg",role:"dialog",children:[i(Yn,{accent:"ready",from:e.version,onClose:r,title:"Update",to:e.
latest},"h"),i(Ka,{releases:e.notes},"n"),i(Na,{text:e.blocked},"w"),i(Qn,{children:[i(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"},"later"),i(Cr,{},"fill"),i(Ed,{update:e},"go")]},"f")]})}):
null}o(Lk,"UpdateCard");function H2({step:e,waiting:t}){let n=t?.length?yc.map((r,s)=>s===1?`Waiting for "${t[0]}" to finish building`:r):yc;return i("ol",{className:"cs-upd-steps",children:n.map((r,s)=>m("li",{"data-state":s<
e?"done":s===e?"now":"todo",children:[s<e?i(D,{name:"check",size:13}):s===e?i(D,{name:"loading",size:13,spinning:!0}):i("i",{}),r]},r))})}o(H2,"Steps");function Y2({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?i("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}o(Y2,"Findings");var Cd=o((e,t="p")=>i("p",{className:"cs-upd-text",children:e},t),"p");function Q2(e,t){let n={from:e.version,to:e.latest},r=i(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[i(Yn,{title:"Updating",...n},"h"),i("div",{className:"cs-upd-bar",children:i("i",{style:{width:`${(e.step+
1)/yc.length*100}%`}})},"bar"),i(H2,{step:e.step,waiting:e.waiting},"s"),i(Qn,{children:i("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[i(Yn,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[Cd(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?i(Y2,{review:e.review},"f"):null]},"b"),i(Qn,{children:[i(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),i(Cr,{},"fill"),i(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[i(Yn,{title:"\
Couldn't update",onClose:t},"h"),i("div",{className:"cs-upd-body",children:Cd(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),i(
Qn,{children:[r,i(Cr,{},"fill"),i(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[i(Yn,{title:"Almost there",onClose:t},
"h"),i("div",{className:"cs-upd-body",children:Cd(`The new version is installed, but ${String(e.error??"its last steps did not finish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},
"b"),i(Na,{text:e.blocked},"w"),i(Qn,{children:[r,i(Cr,{},"fill"),i(U,{disabled:!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":return[
i(Yn,{title:"Almost done",onClose:t},"h"),i("div",{className:"cs-upd-body",children:Cd(`The new version is installed. ${e.restartAdvice} to finish loading it; until then hermretro keeps working.`)},"b"),
i(Qn,{children:[i(Cr,{},"fill"),i(U,{onClick:t,size:"sm",variant:"default",children:"Got it"},"ok")]},"f")];case"done":return[i(Yn,{title:"You’re on",accent:e.version,onClose:t},"h"),i(Ka,{releases:e.
installedNotes},"n"),i(Qn,{children:[m("span",{className:"cs-upd-ok",children:[i(D,{name:"check",size:13}),"Ready to use"]},"ok"),i(Cr,{},"fill"),i(U,{onClick:t,size:"sm",variant:"default",children:"D\
one"},"done")]},"f")];default:return[i(Yn,{title:"A new version",accent:"is ready",onClose:t,...n},"h"),i(Ka,{releases:e.notes},"n"),e.notes.length?null:m(U,{className:"cs-upd-link",onClick:e.whatsNew,
size:"sm",variant:"link",children:["What's new",i(D,{name:"link-external",size:12})]},"new"),i(Na,{text:e.blocked},"w"),i(Qn,{children:[i(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.
queued?"Cancel":"Later"},"later"),i(Cr,{},"fill"),i(Ed,{update:e},"go")]},"f")]}}o(Q2,"content");var V2='button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function Fk({
update:e}){let{open:t,phase:n,setOpen:r}=e,s=n!=="updating",a=o(()=>r(!1),"close"),l=L(null),c=t&&!(n==="idle"&&!e.ready);return T(()=>{if(!c)return;let d=document.activeElement,u=o(()=>[...l.current?.
querySelectorAll(V2)??[]],"inside");(u()[0]??l.current)?.focus();let p=o(h=>{if(h.key!=="Tab")return;let f=u();if(!f.length){h.preventDefault();return}let g=f.indexOf(document.activeElement),b=h.shiftKey?
g<=0?f.length-1:g-1:g===-1||g===f.length-1?0:g+1;h.preventDefault(),f[b].focus()},"tab");return window.addEventListener("keydown",p,!0),()=>{window.removeEventListener("keydown",p,!0),d?.focus?.()}},[
c]),T(()=>{if(!c||!s)return;let d=o(u=>{u.key==="Escape"&&r(!1)},"escape");return window.addEventListener("keydown",d,!0),()=>window.removeEventListener("keydown",d,!0)},[c,s]),c?i("div",{className:"c\
s-upd-scrim",onPointerDown:o(d=>{s&&d.target===d.currentTarget&&a()},"onPointerDown"),children:i("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:l,role:"dialog",tabIndex:-1,
children:Q2(e,s?a:null)})}):null}o(Fk,"UpdateDialog");function zk({maintain:e,running:t,ready:n,revision:r,enabled:s,blocked:a,busy:l,phase:c,sampledAt:d,confirmInstallIdle:u,queryClient:p}){let h=L(null),[f,g]=N(0);return T(()=>{!e||!t||!n||!r||!s||a||l.
current||c!=="idle"||h.current===r||(h.current=r,l.current=!0,fn(!0),(async()=>{let b=null;try{if(await u()){h.current=null;return}b=[Y,"status"];let x=await e("maintain",{revision:r},315e3);b=["updat\
ed","current"].includes(x.result)?[Y]:null}catch{h.current=null}finally{l.current=!1,fn(!1),g(x=>x+1),b&&p.invalidateQueries({queryKey:b})}})())},[t,n,r,d,a,c,e,s]),f}o(zk,"useMaintenance");function jk(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}o(jk,"parts");function Uk(e,t){let[n,r]=[jk(e),jk(t)];if(!n||!r)return!1;let s=n.findIndex(
(a,l)=>a!==r[l]);return s!==-1&&n[s]>r[s]}o(Uk,"isNewer");function Mm(e,t,n=null){return(Array.isArray(e)?e:[]).filter(r=>Uk(r.version,t)&&(!n||!Uk(r.version,n)))}o(Mm,"releasesBetween");var Kd=30*6e4,J2=15*6e4,X2=5e3,Z2=o(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence"),Wk="updateLater";function Pm(e){let t=qe(e,Sn);return t&&typeof t=="\
object"?t:null}o(Pm,"pendingUpdate");function eR(e){let t=qe(e,ao);return t&&ke(e,ao,null),t&&Date.now()-Number(t.at??0)<J2?t:null}o(eR,"takeMarker");function tR(e,t){return t?"The game tools are bein\
g installed. The update starts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts\
 as soon as they finish.`}o(tR,"queuedSentence");var _m={hermes:"Restart Hermes",app:"Quit and reopen Hermes"};function qk({ctx:e,status:t,running:n,installing:r=!1,installError:s=null,confirmInstallIdle:a,
maintain:l}){let c=ze(),d=t.data?.plugin?.installed_in??null,u=d&&!d.linked?d.profile??null:null,p=t.data?.plugin?.version??null,h=Se({queryKey:[Y,"plugin-update",u],queryFn:o(async()=>{let W=await Ip(
d);return W?{target:W,row:L0(await sn(W,"plugins.manage",{action:"list"},6e4))}:{target:null,row:null}},"queryFn"),enabled:n&&!!u,refetchInterval:Kd,staleTime:Kd/2,refetchOnWindowFocus:!1,retry:!1}),f=Se(
{queryKey:[Y,"releases"],queryFn:o(async()=>(await Ut(Nf,{},3e4)).data,"queryFn"),enabled:n&&!!u,refetchInterval:Kd,staleTime:Kd/2,refetchOnWindowFocus:!1,retry:!1}),[g,b]=N(()=>{let W=eR(e);if(W)return{
phase:W.restart?"restart":"done",step:0,announce:!!W.restart,restartFor:"hermes",from:W.from??null};let Z=Pm(e);return Z?{phase:"partial",step:0,error:Z.error??null}:{phase:"idle",step:0}}),[x,y]=N(()=>g.
phase==="done"),[k,v]=N(()=>qe(e,Wk)),S=!!t.data?.restart_needed,A=L(!1),w=L({tried:!1,after:-1}),C=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists);T(()=>{g.announce&&O.notify({kind:"w\
arning",message:`hermretro was updated. ${_m.hermes} to finish loading it.`})},[]);let M=h.data?.row??null,E=h.data?.target??null,B=f.data?.ok?f.data.releases:[],K=Mm(B,p),G=K[0]?.version??null,_=!!E&&
(M?.update_available===!0||K.length>0&&!!M&&!M.pinned_sha),P=M?.update_target??null,R=!!(k&&(G&&k.version===G||P&&k.target===P||!G&&!P&&k.version===null)),I=n&&S&&!!d&&!d.linked,F=_&&g.phase==="idle"&&
(!R||x||!!g.queued||!!t.data?.auto_update)||g.phase==="partial"||I,j=Se({queryKey:[Y,"update-busy"],queryFn:o(async()=>En(await vc(C)),"queryFn"),enabled:n&&F,refetchInterval:X2,retry:!1}),H=g.raced&&
(j.dataUpdatedAt??0)>g.racedAt,J=!H&&g.raced||(Array.isArray(j.data)?j.data:[]);T(()=>{H&&b(W=>({...W,raced:void 0,racedAt:void 0}))},[H]);let Q=o(W=>r?Z2(W):s||(J.length?$s(J,W):null),"blockedFor"),z=Q(
"update"),$=zk({maintain:l,running:n,ready:_,revision:P??G,blocked:z,busy:A,phase:g.phase,enabled:!S&&t.data?.auto_update&&!d?.linked&&!M?.pinned_sha&&Array.isArray(j.data),sampledAt:j.dataUpdatedAt,confirmInstallIdle:a,
queryClient:c}),q=o(()=>{let W={version:G,target:P};v(W),ke(e,Wk,W)},"later"),se=o(async(W={})=>{if(A.current||!E)return;if(y(!0),z){s||b(we=>({...we,queued:W}));return}A.current=!0,fn(!0),b({phase:"u\
pdating",step:0});let Z=!!Pm(e),de;try{let we=null;try{we=await vc(C)}catch(V){de={kind:"failed",error:`Could not reach the hermretro profile (${String(V?.message??V)})`}}de??=await kc({install:E,studio:we,
options:W,resume:Z,busy:o(()=>En(we),"busy"),confirmInstallIdle:a,onStep:o(V=>b(ne=>({...ne,step:V})),"onStep"),onWaiting:o(V=>b(ne=>({...ne,waiting:V})),"onWaiting"),installed:o(()=>ke(e,Sn,{at:Date.
now(),error:null}),"installed"),refused:o(()=>ke(e,Sn,null),"refused"),remember:o(V=>{ke(e,Sn,null),ke(e,ao,{...V,from:p})},"remember")})}finally{A.current=!1,fn(!1)}c.invalidateQueries({queryKey:[Y]}),
de.kind==="partial"||Pm(e)&&["failed","blocked"].includes(de.kind)?(ke(e,Sn,{at:Date.now(),error:de.error??null}),b({phase:"partial",step:0,error:de.error??null})):de.kind==="updated"?b({phase:de.restart||
!de.pageRefreshed?"restart":"done",step:2,restartFor:de.restart?"hermes":"app",from:p}):de.kind==="current"?(b({phase:"idle",step:0}),y(!1),q(),O.notify({kind:"success",message:"hermretro is already u\
p to date."})):de.kind==="busy"?b(we=>({phase:Z?"partial":"idle",step:0,error:Z?we.error??null:null,queued:Z?!1:W,raced:de.chats,racedAt:j.dataUpdatedAt??0})):de.kind==="review"?b({phase:"review",step:0,
review:de}):b({phase:"failed",step:0,error:de.error})},"start"),le=o(async()=>{if(A.current)return;A.current=!0,fn(!0),b({phase:"updating",step:1});let W;try{let Z=null;try{let Ee=Ie();Z=await vc(C)??
{...Ee.discovery.selection,owner:Ee}}catch(Ee){W={kind:"failed",error:`Could not reach the hermretro profile (${String(Ee?.message??Ee)})`}}let de=await Ip(d);!W&&!de&&u&&u!==Te&&(W={kind:"failed",error:`\
Could not reach the ${u} profile, where hermretro is installed`}),W??=await Ac({install:de,studio:Z,busy:o(()=>En(Z),"busy"),confirmInstallIdle:a,loadedNow:o(()=>ke(e,ao,{result:"updated",restart:!1,at:Date.
now(),from:p}),"loadedNow")})}finally{A.current=!1,fn(!1)}(W.kind!=="reloaded"||!W.pageRefreshed)&&ke(e,ao,null),W.kind==="busy"?(w.current={tried:!1,after:Date.now()},b({phase:"idle",step:0})):W.kind===
"failed"?b({phase:"partial",step:0,error:W.error,reloadOnly:!0}):b({phase:W.kind==="reloaded"&&W.pageRefreshed?"done":"restart",step:2,restartFor:W.kind==="restart"?"hermes":"app",from:p}),c.invalidateQueries(
{queryKey:[Y]})},"reload"),oe=I&&["idle","failed"].includes(g.phase)&&Array.isArray(j.data)&&(j.dataUpdatedAt??0)>w.current.after&&!Q("reload");T(()=>{S||(w.current={tried:!1,after:-1})},[S]),T(()=>{oe&&
!w.current.tried&&!A.current&&(w.current={...w.current,tried:!0},le())},[oe,$]),T(()=>{g.queued&&g.phase==="idle"&&!z&&!A.current&&se(g.queued)},[g.queued,g.phase,z]);let xe=g.phase,ge=o(()=>b(W=>W.phase===
"done"?{phase:"idle",step:0}:W),"finished");return{visible:xe!=="idle"||_,ready:_,card:_&&xe==="idle"&&!g.queued&&!x&&!R,checked:!!M,linked:!!d?.linked,phase:xe,step:g.step,blocked:g.queued&&z&&!s?tR(
J,r):z,queued:!!g.queued,queueable:!s,waiting:g.waiting??null,error:g.error??null,review:g.review??null,version:p,latest:G,notes:K,installedNotes:g.from?Mm(B,g.from,p):B.filter(W=>W.version===p),restartAdvice:_m[g.
restartFor]??_m.hermes,open:x,setOpen:o(W=>{y(W),W||ge()},"setOpen"),start:o(()=>{se()},"start"),finish:o(()=>{g.reloadOnly?le():se()},"finish"),agree:o(()=>{se(g.review?.retry??{})},"agree"),cancel:o(
()=>{b({phase:"idle",step:0}),y(!1)},"cancel"),later:q,whatsNew:o(()=>{e.os?.openExternal?.(As.releases)},"whatsNew"),openPlugins:o(()=>O.navigate(ns),"openPlugins")}}o(qk,"usePluginUpdate");function Tm(e,t,n=null){let r=e==="build";return{page:e,visit:t,buildSelection:r?n:null,buildPending:[],buildPlayer:r?th():null}}o(Tm,"pageVisit");function $k({ctx:e}){let[t,n]=N({fast:!0,pollDoctor:!1}),
r=jp(e),s=qf({...t,enabled:r.state==="ready"||!!r.buildReady,checkTools:!r.buildReady});return i(Zi.Provider,{value:s.backend==="ok",children:i(Wa.Provider,{value:s.canOpenPlayer,children:i(nR,{ctx:e,
backendState:s,setPolling:n,flow:r})})})}o($k,"StudioPage");function nR({ctx:e,backendState:t,setPolling:n,flow:r}){let s=ze(),[a,l]=ia(e),[c,d]=N(()=>{let Re=qe(e,"page","build");return Tm(xm(Re)?Re:
"build",0)}),u=c.page,{backend:p,canOpenPlayer:h,doctor:f,gateway:g,isCurrentGateway:b,status:x,statusKey:y}=t,k=x.isFetching||f.isFetching,v=p==="ok",S=aa({backend:p,doctor:f,memory:a,status:x}),A=gt(),
w=v?x.data.via_profile??null:null,C=v?!w&&!!x.data.profile?.is_studio:null;pe(()=>{C!==null&&If(A,C)},[A,C]);let M=L(null);(M.current===null||x.data&&!x.isFetching)&&(M.current=G1(x.data));let E=j1(M.
current),B=E.find(Re=>Re.id===u)??E[0],K=B.id,G=ue(()=>K===u?c:Tm(K,c.visit+1),[K,u,c]);pe(()=>{v&&G!==c&&d(Re=>Re===c?G:Re)},[v,G,c]);let{buildSelection:_,buildPending:P,buildPlayer:R,visit:I}=G,F=Me(
Re=>{d(rt=>rt.page==="build"&&rt.visit===I?Re(rt):rt)},[I]),j=Me(Re=>{F(rt=>rt.buildSelection===Re?rt:{...rt,buildSelection:Re})},[F]),H=o(Re=>{F(rt=>({...rt,buildPending:Re(rt.buildPending)}))},"chan\
geBuildPending"),J=!!x.data?.hardware_enabled,Q=v&&(!!f.data||f.isError),[z,$]=N(null),q=L(null),se=!!z&&z.session===r.data?.session&&z.installation===r.data.installation&&z.owner===r.binding?.owner&&
z.revision===r.binding.revision,le=Js(r.data)&&(!r.buildReady||se)||se&&r.data.state==="ready"&&r.data.studio_route||r.arrived&&p==="checking";T(()=>{z&&(!se||!le)&&$(null)},[z,se,le]);let oe=le||r.state!==
"ready"&&!r.buildReady&&!r.reconciling,xe=se?"emulator":"build",ge=S.find(Re=>Re.id==="toolchain"),W=v&&ge?.state==="todo",Z=r.state==="ready"&&v,de=Rp({ctx:e,enabled:Z,polling:Z&&W}),Ee=qk({ctx:e,installing:de.
starting||de.busy,installError:de.updateBlock,confirmInstallIdle:de.confirmIdle,maintain:r.request,running:Z,status:x}),we=yn(v?xt:null);Dk({doctor:f,install:de,setPolling:n,studioActive:Z,toolchainStep:ge});
let V=o((Re,rt=null)=>{if(!E.some(dn=>dn.id===Re))return;let Ce=o(()=>{d(dn=>Re===dn.page&&rt===null?dn:Tm(Re,dn.visit+1,rt)),ke(e,"page",Re)},"visitPage");R&&(Re!==u||rt!==null)?R.leave(Ce):Ce()},"go"),
ne=L(V);ne.current=V,T(()=>$f((Re,rt)=>ne.current(Re,rt)),[]);let X=L(null);pe(()=>{if(!r.arrived)return;let Re="buildHandoff:"+r.data.installation,rt=r.data.session;X.current===Re+rt||qe(e,Re)===rt||
(X.current=Re+rt,ke(e,"buildSelected","new"),ke(e,Re,rt),ne.current("build","new"))},[e,r.arrived,r.data?.installation,r.data?.session]);let re=o(()=>Gk(s,x,b),"refresh"),ae=o(()=>{l({hardwareWanted:!0}),
O.navigate(ts)},"setUpDevice"),fe=Nk({backend:p,canOpenPlayer:h,status:x,page:K,buildPlayer:R}),{pageLive:He,frameRef:Pe,readMetadata:je,retainingBuild:ie,actionsReady:he,canUseBackend:Oe,canHandoff:Ne,
canMovePlayer:Qe}=fe,[me,Fe]=N(!1),_e=String(ce(za).id),ln=!oe&&me,cn=bd(e),Bt=Mp({canUseBackend:Oe,ready:he,scope:fe.metadataScope,onSignedIn:re}),Je=Up(e,Wp,$a(x.data?.doctorTarget?.route??null,h)),
Ae=_k({...fe,canOpenPlayer:h,ctx:e,gated:oe,go:V,isCurrentGateway:b,optionsOpen:me,page:K,running:v}),at=ie||!v&&Ae.playerVisible,wt={ambientStudio:!!C,draftFocus:q,preparing:le?r.data:null,ctx:e,page:K,
go:V,refresh:re,refreshing:k,backend:p,doctor:f,gateway:g,status:x,viaProfile:w,install:de,pluginUpdate:Ee,hardwareOn:J,setUpDevice:ae,buildSelection:_,buildPending:P,buildPlayer:R,retainingBuild:ie,changeBuildPending:H,
selectBuild:j,games:Ae.shelf,gameList:Ae.gameList,libraryError:Ae.libraryError,gamesChanged:o(()=>{s.invalidateQueries({queryKey:[Y,"games"]})},"gamesChanged"),play:Ae.play,player:{game:Ae.game,gameError:Ae.
gameError,query:Ae.player,focused:Ae.bridge.focused,rebuilt:Ae.rebuilt,capturesOpen:Ae.capturesOpen,ask:Ae.ask,fullScreen:o(()=>{Ae.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScree\
n"),later:o(()=>Ae.setDismissed(Ae.currentBuild),"later"),reload:o(()=>Ae.setEmu(Re=>({id:Ae.game.id,reload:Re.reload+1})),"reload"),refresh:o(()=>{re(),Ae.setEmu(Re=>({id:Re.id,reload:Re.reload+1}))},
"refresh"),toggleCaptures:o(()=>Ae.setCapturesOpen(Re=>!Re),"toggleCaptures")}},en=!oe&&(v||at),Ba=ue(()=>({key:fe.playerTarget,actionsReady:he,canUseBackend:Oe}),[fe.playerTarget,he,Oe]),si=v?null:i(
lk,{backend:p,gateway:g,onRefresh:re,refreshing:k,status:x},"off"),ii=en?i(no.Provider,{value:Ba,children:i(Rm,{page:B,shell:wt},K)},"page"):le?se?i(Ik,{flow:r,ctx:e},r.data.session):i(Rm,{page:xm("bu\
ild"),shell:wt},"draft"):oe?i(zp,{flow:r,ctx:e},"first-run"):si,ho=le?se?"flush":"build":oe?"cs-fr-pad":en?B.pad??null:null,Kr=Z&&Q&&!oe?S.find(Re=>!Re.hardware&&!Re.complete):null,Nn=en&&B.OverPlayer?
i(B.OverPlayer,{shell:wt},"over"):null,go=Ae.showPlayerStage||Ae.frameKey?He?i(jn,{ctx:e,frameKey:Ae.frameKey,frameRef:Pe,game:Ae.game,gameError:Ae.gameError,onLoad:Ae.onFrameLoad,player:Ae.player,ready:Ae.
bridge.frame.ready,stageRef:Ae.stageRef,visible:Ae.playerVisible,over:Nn},"player"):Ae.onEmulator?i(to,{onBring:o(()=>Kt("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return i(
Lm,{className:ln?"h-full cs-opt-lock":"h-full",style:{height:"100%",containerType:"size"},children:m("div",{className:"cs-page","data-page":le?xe:K,inert:r.reconciling||void 0,style:{visibility:r.reconciling?
"hidden":void 0,"--cs-hermes":`url("${Z1.hermes}")`,"--cs-cart":we?`url("${we.cart}")`:void 0},children:[i(Qc,{},"style"),!oe&&i(Lk,{update:Ee},"update-card"),!oe&&i(Fk,{update:Ee},"update-dialog"),i(
Tk,{reset:cn},"reset-run"),le?i(Nm,{pages:E.filter(Re=>["build","games","emulator"].includes(Re.id)),nav:{page:xe},progress:i(Tp,{flow:r,onBuild:se?()=>$(null):null},r.data.operation),onGo:o(Re=>$(Re===
"emulator"?{session:r.data.session,installation:r.data.installation,owner:r.binding.owner,revision:r.binding.revision}:null),"onGo")},"early-nav"):oe?null:i(Nm,{nav:{page:K,playing:!!(go&&Ae.game&&Ae.
player.data?.url)},onGo:o(Re=>{Fe(!1),V(Re)},"onGo"),onRefresh:re,progress:r.buildReady?i(Tp,{flow:r},r.data.operation):null,options:{toggle:o(()=>Fe(Re=>!Re),"toggle"),menu:me?i(Ek,{ctx:e,onClose:o(()=>Fe(
!1),"onClose"),studio:{games:Ae.gameList,read:je,ready:he,scope:fe.metadataScope,status:x.data,statusKey:y,steps:S,updateSetup:l,deviceSoftware:Je,reset:cn}},_e):null},pages:E,update:Ee,viaProfile:w},
"nav"),m("div",{className:ho?`cs-pad ${ho}`:"cs-pad",inert:ln||void 0,children:[i(ok,{ctx:e},"background"),Kr?i(Pp,{step:Kr,profile:x.data?.profile,signIn:Bt},"repair"):null,ii,oe?null:go,!oe&&ho&&Ne&&
Ae.selected&&B.BelowPlayer?i(B.BelowPlayer,{shell:wt,canMovePlayer:Qe},"side"):null,!oe&&at?si:null,ho?null:i($g,{ctx:e},"foot")]},"pad")]})})}o(nR,"StudioContents");var yle={id:Y,name:"hermretro",register(e){Wf(e),U1(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:o(()=>i(J1,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Om,data:{
path:es},render:o(()=>i($k,{ctx:e}),"render")},{id:"nav",area:zm,order:60,data:{codicon:"game",label:"HermRetro",path:es}},{id:"open",area:Dm,data:{id:`${Y}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:o(()=>O.navigate(es),"run")}}])}};export{yle as default};
