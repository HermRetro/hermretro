/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 e2437d712eaee3033a1a03dcb174f863101fb66c0d6d251dba39f4d365d402cd
 * body: sha256 ea402babc27582f248c9d7f3286851f5b9361bf52a3401b47b4370e19dfa6e41
 */
var cA=Object.defineProperty;var s=(e,t)=>cA(e,"name",{value:t,configurable:!0});import{atom as be,Button as q,Codicon as D,CopyButton as sl,Dialog as bt,DialogContent as xt,DialogFooter as Dt,DialogHeader as mt,DialogTitle as ht,host as F,Input as il,ListRow as Km,MessageTextContent as Si,
PALETTE_AREA as Nm,randomUuid as Zn,ROUTES_AREA as Rm,SandboxedFrame as Bm,ScrollArea as zB,SegmentedControl as Mm,SIDEBAR_NAV_AREA as Pm,Tip as Ot,ToolsetConfigPanel as Tm,useQuery as ve,useQueryClient as ze,
useTheme as _m,useValue as re}from"@hermes/plugin-sdk";import{createContext as Mt,createElement as jB,memo as zr,useCallback as De,useContext as et,useEffect as _,useId as al,useLayoutEffect as ce,useMemo as pe,
useRef as I,useState as R,useSyncExternalStore as Im}from"react";import{Fragment as Ye,jsx as a,jsxs as f}from"react/jsx-runtime";var $="hermretro",ys="/hermretro",Pt="demo",So={id:Pt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},Ae="hermretro",Dm=`hermes plugins enable ${$}`,Om=`/settings?tab=plugins&agent=${$}&profi\
le=${Ae}`,Eo=`/capabilities?tab=plugins&plugin=${$}`,Re="HermRetro";function Ur(e="accounts",t=Ae,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Ur,"providerSettings");function dA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(dA,"createEv\
ents");var Ei=dA(),ws=s((e,t)=>Ei.on(e,t),"on"),er=s((e,t)=>Ei.emit(e,t),"emit");function bn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(bn,"createRegistration");var ke=Object.freeze({asset:`plugin.${$}.asset`,asset_info:`plugin.${$}.asset_info`,asset_restore:`plugin.${$}.asset_restore`,assets:`plugin.${$}.assets`,benchmark:`plugin.${$}.benchmark`,benchmark_batch_delete:`\
plugin.${$}.benchmark_batch_delete`,benchmark_compare:`plugin.${$}.benchmark_compare`,benchmark_cover:`plugin.${$}.benchmark_cover`,benchmark_export:`plugin.${$}.benchmark_export`,benchmark_keep:`plug\
in.${$}.benchmark_keep`,benchmark_lineup_delete:`plugin.${$}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${$}.benchmark_lineup_save`,benchmark_play:`plugin.${$}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${$}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${$}.benchmark_prompt_save`,benchmark_rate:`plugin.${$}.benchmark_rate`,benchmark_run:`plugin.${$}.benchmark_run`,benchmark_run_start:`\
plugin.${$}.benchmark_run_start`,benchmark_run_stop:`plugin.${$}.benchmark_run_stop`,benchmark_runs:`plugin.${$}.benchmark_runs`,benchmark_setup_save:`plugin.${$}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${$}.benchmark_timeline`,benchmark_transcript:`plugin.${$}.benchmark_transcript`,build:`plugin.${$}.build`,build_restore:`plugin.${$}.build_restore`,builds:`plugin.${$}.builds`,capture_image:`p\
lugin.${$}.capture_image`,captures:`plugin.${$}.captures`,device_install:`plugin.${$}.device_install`,device_software:`plugin.${$}.device_software`,doctor:`plugin.${$}.doctor`,first_run:`plugin.${$}.f\
irst_run`,game_build_status:`plugin.${$}.game_build_status`,game_check_updates:`plugin.${$}.game_check_updates`,game_contributions:`plugin.${$}.game_contributions`,game_delete:`plugin.${$}.game_delete`,
game_go_back:`plugin.${$}.game_go_back`,game_image:`plugin.${$}.game_image`,game_inspect:`plugin.${$}.game_inspect`,game_install:`plugin.${$}.game_install`,game_jobs:`plugin.${$}.game_jobs`,game_share:`\
plugin.${$}.game_share`,game_share_setup:`plugin.${$}.game_share_setup`,game_thumb:`plugin.${$}.game_thumb`,game_update:`plugin.${$}.game_update`,game_updates:`plugin.${$}.game_updates`,games:`plugin.${$}\
.games`,install:`plugin.${$}.install`,page_art:`plugin.${$}.page_art`,player:`plugin.${$}.player`,plugin_setting:`plugin.${$}.plugin_setting`,presentations:`plugin.${$}.presentations`,recorder:`plugin\
.${$}.recorder`,releases:`plugin.${$}.releases`,remove_tools:`plugin.${$}.remove_tools`,reset:`plugin.${$}.reset`,reset_plan:`plugin.${$}.reset_plan`,skins_folder:`plugin.${$}.skins_folder`,status:`pl\
ugin.${$}.status`,studio_profile:`plugin.${$}.studio_profile`}),Gm=ke.asset,Lm=ke.asset_info,Fm=ke.asset_restore,zm=ke.assets,Um=ke.benchmark,jm=ke.benchmark_batch_delete,qm=ke.benchmark_compare,Wm=ke.
benchmark_cover,$m=ke.benchmark_export,Hm=ke.benchmark_keep,Ym=ke.benchmark_lineup_delete,Vm=ke.benchmark_lineup_save,Qm=ke.benchmark_play,Jm=ke.benchmark_prompt_delete,Xm=ke.benchmark_prompt_save,Zm=ke.
benchmark_rate,eh=ke.benchmark_run,ll=ke.benchmark_run_start,th=ke.benchmark_run_stop,nh=ke.benchmark_runs,rh=ke.benchmark_setup_save,oh=ke.benchmark_timeline,Vd=ke.benchmark_transcript,Qd=ke.build,sh=ke.
build_restore,ih=ke.builds,ah=ke.capture_image,lh=ke.captures,vs=ke.device_install,Jd=ke.device_software,Ci=ke.doctor,Dn=ke.first_run,ch=ke.game_build_status,dh=ke.game_check_updates,Co=ke.game_contributions,
Ki=ke.game_delete,ks=ke.game_go_back,uh=ke.game_image,tr=ke.game_inspect,Gt=ke.game_install,Xd=ke.game_jobs,Ko=ke.game_share,nr=ke.game_share_setup,ph=ke.game_thumb,Ni=ke.game_update,QB=ke.game_updates,
fh=ke.games,Sn=ke.install,mh=ke.page_art,On=ke.player,cl=ke.plugin_setting,dl=ke.presentations,hh=ke.recorder,gh=ke.releases,Ri=ke.remove_tools,bh=ke.reset,Zd=ke.reset_plan,xh=ke.skins_folder,vt=ke.status,
ul=ke.studio_profile;var uA=bn(),No,pA=0,pl,dt=be(0),Ro=be(0),As=new Map,rr=new Map;function yh(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(yh,"newDiscovery");function Ss(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(Ss,"activeProfile");var on=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function ue(){let e=on(),t=Ss();
if(No?.connectionId!==e||No?.profile!==t){let n=No,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?As.set(n.key,o):As.delete(n.key)}No=
{connectionId:e,profile:t,key:r,id:++pA,stamp:Symbol(),discovery:yh(As.get(r))},n&&pl?.(n)}return No}s(ue,"routingVisit");var xn={get:ue,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function wh(e,t){pl=t;let n=uA(e,()=>{let r=No;No=void 0,pl=void 0,As.clear();for(let{pending:o}of rr.values())for(let i of o)i();rr.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(ue)),n.add(F.state.profile?.listen?.(ue))}s(wh,"watchRouting");var ut=s(()=>ue().discovery,"currentRouting");function vh({owner:e=ue(),rescan:t=!1}={}){if(e!==ue())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=yh(null,t?0:r,n),pl?.(e),e.discovery}s(vh,"forgetRoute");var eu=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),fl=s((e,t)=>eu(t?.connectionId??
e.connectionId,lt(t)??e.profile),"targetRouteKey"),ml=s((e,t)=>(rr.get(e)?.deletedAt??0)>t,"deletedAfter"),sn=s((e,t,n=0)=>!ml(fl(e,t),n),"routeStillPresent");async function Bi(e,t,n={},r,o=dt.get()){
let i=fl(e,t),l=s(()=>!ml(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=rr.get(i)??{deletedAt:0,pending:new Set};rr.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let m={...n,sync:!1},h=yt(t,vt,m,r);p=await Promise.race([h,d])}catch(m){if(l())throw m}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&rr.get(i)===c&&rr.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Bi,"readRouteStatus");function yt(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(yt,"requestRoute");function kh(e,t){let n=ue(),r=eu(t?.connectionId??e.connectionId,lt(t)??Ae),o=rr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=dt.get()+1,rr.set(r,o);let i=s(
(c,d)=>c?.route&&eu(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of As)i(d)&&As.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();dt.set(o.deletedAt)}s(kh,"forgetDeletedStudio");var Gn=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Ah(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Ro.set(Ro.get()+1))}s(Ah,"setAmbientStudio");function pt(){let{selection:e,ambientStudio:t}=ut();
return e?.profile===Ae?e:t||Ss()===Ae?{route:null,profile:null}:null}s(pt,"studioTarget");var or=s(()=>pt()?.route?.connectionId??on(),"studioConnection"),Sh=3e4;function lt(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(lt,"routeProfile");async function fA(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(lt(o)===Ae)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(fA,"profileRoutes");async function*Eh(e,t,n){
let r=dt.get(),o=new Set;for(;t();){let i=dt.get(),l=await fA(e,t),c=n?l.filter(d=>lt(d)===Ae):l.filter(d=>(d?.profile??lt(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=fl(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:m}=await Bi(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;m()&&h&&(yield{
data:p,route:d,profile:lt(d),stillPresent:m,revision:r})}catch{}if(n&&!ml(u,r))return}}if(!c.some(d=>ml(fl(e,d),i)))return}}s(Eh,"probeRoutes");async function tu(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=tu(e),"resume")}}s(tu,"nextCandidate");function Ch(e,t){return tu(Eh(e,t,!1))}s(Ch,"findRoute");function Kh(e,t){return tu(Eh(e,t,!0))}s(Kh,"readStudioRoute");var hl=be(0),gl=s(()=>hl.set(hl.get()+1),"toolsChanged"),Bo=15e4;function Mo(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||lt(e.route)===Ae))}s(Mo,"verifiedStudio");function Nh(e){if(!Mo(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?Ae:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===ue()&&r===dt.get()&&d===ut(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>yt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Bi(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let m={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:m}}}}}s(Nh,"returningStudio");var wl=Mt(()=>!0);function Ee(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ee,"describeRequestError");var Rh=be(
null);function Mh(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Ss(),connectionId:on()}}s(Mh,"backendTarget");async function nu(e,t,n,r,o=null,i=null){let l=Mh(
o,i);return t===vt?{...await Bi(e,o,n,r),profile:i,target:l}:{data:await yt(o,t,n,r),profile:i,target:l}}s(nu,"requestBackend");function Zt(e,t={},n){let r=ue(),o=r.discovery;return Ph(r,o,()=>ut()===
o,e,t,n)}s(Zt,"callBackend");function Bh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(Bh,"keepFallbackProbe");async function mA(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<Sh)return;t.scannedAt=Date.now(),Bh(t,Ch(e,()=>ut()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){Bh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(mA,"discoverFallback");async function Ph(e,t,n,r,o,i){let l=t.selection;if(l?.profile===Ae)try{return await nu(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ee(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await nu(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===vt&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ee(d).notLoaded||!n()||!t.selection?.route&&(await mA(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await nu(e,r,o,i,u.route,u.profile)}catch(p){throw Ee(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Ph,"callDiscoveredBackend");async function hA(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await Ph(e,t,n,vt,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==Ae){let u=t.adoption??=
{first:Kh(e,()=>ut()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==Ae&&(t.scan=null,t.selection={route:p.route,profile:Ae}),t.selection.route===p.route))return{data:{...p.data,via_profile:Ae,doctorTarget:Mh(p.route,Ae)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(hA,"fetchStatus");var an=[$,"status"],Po=[$,"doctor"],gA=bn(),bl;
function ru(e,t){return!t?.doctorTarget||sn(e,t.doctorTarget.route,t.routeRevision)}s(ru,"statusTargetPresent");function xl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(xl,"statusMatchesSelection");function Th(e){wh(e,n=>{bl?.cancelQueries(
{queryKey:an,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),gA(e,()=>{bl=void 0}).add(dt.listen(()=>{bl?.invalidateQueries({queryKey:an,predicate:s(({queryKey:n,state:r})=>!ru(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Th,"startBackend");function yl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(yl,"\
cancelQuery");async function bA(e,t,n,r){let o=ue();if(o.profile!==t||o.connectionId!==n)return yl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>ut()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await hA(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(bA,"fetchStatusForQuery");async function To(e,t,n){
if(!t())return yl(e),null;try{let r=await n();return t()?r:null}finally{t()||yl(e)}}s(To,"fetchWhileCurrent");async function xA(e,t){if(e?.route)return F.requestProfile(e.route,Ci,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return To(t,()=>e.profile===Ss()&&e.connectionId===on(),()=>F.request(Ci,{},6e4))}s(xA,"fetchDoctor");function ou(e,t=Ss()){let n=e?.doctorTarget;return{queryKey:[
...Po,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>xA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(ou,"doctorQueryOptions");function yA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:an}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(yA,"lastStatus");function _h({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=ze();_(()=>{bl=l},[l]);let c=re(F.state.gateway);re(F.state.connectionId??Rh),re(F.state.
profile??Rh),re(dt);let d=ue(),{connectionId:u,profile:p}=d,m=re(F.state.focusedSessionId),h=c==="open",g=s(()=>d===ue(),"isCurrentGateway"),b=[...an,m??null,p,u];o&&b.push(o.key);let y=ve({queryKey:b,
queryFn:s(T=>bA(T,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(T=>e?4e3:o&&T.state?.data?.ok&&!T.state.error?Bo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>yA(l,p,u,o),"placeholderD\
ata"),retry:!1}),x=y.data,S=!!x?.ok,v=x?.doctorTarget,A=s(()=>g()&&n&&h&&S&&!y.isError&&ru(d,x)&&(!v||xl(d,v)&&(x.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),w=!!(v&&ru(d,x)&&(v.route||v.connectionId===
u&&v.profile===p)),k=o&&w&&S&&!y.isError&&!x.restart_needed&&x.engine?.present&&x.engine.verified&&x.engine.identity?o.operation:null,E=ou(y.data,p),N=l.getQueryState?.(E.queryKey),C=N?.status==="erro\
r"||N?.data&&(!N.data.ok||N.data.missing_required?.length!==0),B={...ve({...E,enabled:n&&r&&(!k||t||!!C)&&h&&S&&!y.isError&&w,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:k},
z="checking";return h?i?z="checking":y.isError?z=Ee(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?z="error":S&&(!o||w&&xl(d,v))&&(z="ok"):z="offline",{backend:z,canOpenPlayer:A,connected:h,
doctor:B,gateway:c,isCurrentGateway:g,status:y,statusKey:b}}s(_h,"useBackend");async function Lt(e,t={},n){let r=ut().selection?.route;return yt(r,e,t,n)}s(Lt,"callStudio");function vl(e,t){let n=ue();
return r=>n!==ue()||!t()?(yl(r),null):Lt(On,{id:e},3e4)}s(vl,"studioPlayerRequest");async function su(e=Lt,{catalog:t=!1}={}){let n=await e(fh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(su,"readGamesShelf");async function ye(e,t={},n,r){let o=pt();if(!o)throw new Gn;return yt(o.route,e,t,n,r)}s(
ye,"callStudioOnly");function tt(e,t){let{message:n,notLoaded:r}=Ee(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(tt,"studioEr\
ror");function qe(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(qe,"stored");function Te(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Te,"remember");var Mi=null;function Ih(e){return Mi=e,()=>{Mi===e&&(Mi=null)}}s(Ih,"lendGo");async function au(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(au,"insertText");
async function wA(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await au(t,n))return!0}return!1}s(wA,"insertWhenMount\
ed");var iu=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function vA(e,t,{fresh:n=!1,target:r=pt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await au(null,t)){iu();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await au(c,t)){iu();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await wA(e,"new",t,o)){iu();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(vA,"\
sendPromptToChat");var jt=s(e=>!!e&&e.id!==Pt&&e.source!==!0,"chatless");function en(e,t,n=null,r=()=>!0){if(r()){if(t.id===Pt)return n?vA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!jt(t)){if(n&&er("g\
ames.chatPromptRequested",{game:t,prompt:n}),Mi){Mi("build",t.id);return}Te(e,"page","build")&&Te(e,"buildSelected",t.id),F.navigate(ys)}}}s(en,"openGameChat");var sr=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ir=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function ar(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...sr,["ultra","Ultra","Maximum reasoning"]]:sr).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(ar,"effort\
Levels");var _o=s(e=>sr.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function kt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(kt,"modelName");
var Es=s(e=>{let{name:t,tags:n}=kt(e);return[t,...n].join(" ")},"modelTitle"),lu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function jr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(jr,
"providerMarks");var kA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},AA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},SA=new Map(Object.entries(AA).flatMap(([e,t])=>t.map(n=>[n,e]))),Dh=s(e=>kA[SA.get(String(e??"").toLowerCase())]??null,"providerBrand");var EA=[`${$}-session`,"page-art"];function Io(e=null){let{data:t}=ve({queryKey:EA,queryFn:s(()=>e(mh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Io,"usePageArt");function Oh(e){let t=Io()?.logos,n=Dh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Oh,"useProvider\
Logo");function ln({slug:e,letters:t,className:n,fallback:r}){let o=Oh(e),i=_m().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(ln,"ProviderMark");var Do="*starred",lr=s((e,t)=>`${e}:${t}`,"starKey");function Gh(e,t,n,r){return pe(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||kt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Do)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(lr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(Gh,"useModelRows");function Lh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>f("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return f("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Do,"Starred",a(D,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(ln,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
D,{name:"add",size:14})}):null]})}s(Lh,"ProviderRail");function CA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=kt(e.model);return f("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[f("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(D,{name:"check",size:11}):null}):null,a(ln,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?f("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(D,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(D,{name:i?"star-full":"star-empty",size:12})})]})}s(CA,"ModelRow");function Fh({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:m,onStar:h,empty:g,withProvider:b}){let y=e[0]?.rows[0];return f("div",{className:"cs-b-mp-models",
children:[f("label",{className:"cs-b-mp-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(x=>i(x.target.value),"onChange"),onKeyDown:s(x=>{x.key==="Ente\
r"&&y&&!(u&&!c(y))&&(x.preventDefault(),m(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(x=>x.rows.length)?e.flatMap(x=>[x.name?a("div",{className:"cs-b-mp-group",children:x.name},`g:${x.name}`):null,...x.rows.map(S=>a(CA,{closed:u&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:m,onStar:h,row:S,starred:p.has(lr(S.provider,S.model)),withProvider:b},lr(S.provider,S.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(Fh,"ModelList");
var Cs=s(e=>()=>{e(),F.navigate?.(Ur("accounts",void 0,or()))},"connectProvider");function Pi(e){let[t,n]=R(()=>{let o=qe(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Te(e,"buildModelStars",[...i])},
"toggle")]}s(Pi,"useModelStars");function Ti(e,t,n=null){let[r,o]=R(null),[i,l]=R(""),c=r===Do||e.find(m=>m.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=Gh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(m=>{o(m),l("")},"openTab"),query:i,setQuery:l}}s(Ti,"useModelBrowse");function KA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Do)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(KA,"listHead");function NA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Do?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(NA,"\
listEmpty");function _i({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:m,known:h,narrow:g=!1,many:b=!1,full:y=!1}){let{
activeTab:x,groups:S,needle:v,openTab:A,query:w,setQuery:k}=e,E=t.find(N=>N.slug===x)??null;return[a(Lh,{marks:n,onConnect:d,onTab:A,providers:t,tab:v?null:x},"rail"),a(Fh,{empty:NA(e,p,m,h),full:y,groups:S,
head:KA(e,E,g,u),many:b,marks:n,onChoose:c,onStar:s(N=>o(lr(N.provider,N.model)),"onStar"),picked:l,placeholder:"Search models",query:w,search:i,setQuery:k,stars:r,withProvider:!v&&x===Do},"list")]}s(
_i,"ModelBrowser");var zh=5e3,Uh="modelCatalogs",RA=4,cu=new Map,du=null,Ii=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),kl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),uu=s((e,t)=>kl(e).find(n=>n?.slug===
t.slug),"rowOf");function pu(e){du=e??null,cu.clear()}s(pu,"keepCatalogs");function jh(){let e=qe(du,Uh);return Array.isArray(e)?e.filter(Array.isArray):[]}s(jh,"saved");var qh=s(e=>cu.get(e)??{providers:jh().
find(([t])=>t===e)?.[1]},"settledOn");function Wh(e,t){let n=Ii(e),r=Ii(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(Wh,"keepListed");function BA(e,t){let n=qh(e),r=kl(t).map(o=>o.total_models>Ii(o).length?Wh(uu(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));cu.set(e,{providers:r}),Te(du,Uh,[...jh().filter(([o])=>o!==e).slice(1-RA),[e,r]])}s(BA,"settle");var MA=s((e,t)=>kl(
t).length?{...t,providers:t.providers.map(n=>Wh(uu(e,n),n))}:t,"keepModels"),PA=s((e,t)=>kl(t).some(n=>Ii(uu(e,n)).some(r=>!Ii(n).includes(r))),"leavesOut");function Di(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:qh(c),since:null},m=await r(),h=p.since!==null,
g=h&&d-p.since<zh;return h&&!g&&!PA(p.first,m)?(i?.promise===l&&o()&&BA(c,m),{answer:m,source:c,since:null}):{answer:MA(p.answer,m),latest:m,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
m}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?zh:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Di,"catalogRead");var Al=new Set(["openai-codex","openai-api"]),qr=s((e,t)=>Al.has(e)&&t?.fast===!0,"hasFastMode"),Ks=s((e,t)=>({model:t.model,provider:t.provider,...e&&!qr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function Sl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(Sl,"confirmedProvider");function fu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=Sl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(fu,"allowedDraft");function mu(e,t){if(!pt()||!e?.latest()||e.owner!==ue()||e.source!==or()||e.revision!==dt.get()||e.studio!==Ro.get()||!fu(e,t))throw new Error("Choose \
an available studio model.")}s(mu,"requireDraftRoute");function Oi(e,t){let n=I(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(Oi,"useModelReturn");var hu=0,$h=be(0);function gu(e,t){let n=pe(()=>be(++hu),
[e,t]);return Oi(!0,()=>n.set(++hu)),ce(()=>()=>n.set(++hu),[n]),n}s(gu,"useDraftCatalogVisit");function Oo(e,t=!0,n=$h){let r=re(xn),o=re(F.state.gateway),i=re(dt),l=re(Ro),c=pt(),d=or(),u=ze(),p=re(
n),m=[$,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&or()===d&&ue()===r&&dt.get()===i&&Ro.get()===l,"current"),b=Di(u,m,()=>d,()=>ye("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(A=>To(A,g,b.queryFn),"queryFn"),x=ve({...b,select:e?b.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});Oi(h&&
n===$h,()=>x.refetch?.({cancelRefetch:!1}));let S=u.getQueryState?.(m)?.dataUpdateCount,v=pe(()=>{if(e)return x.data;if(x.isError||x.isPending||!x.data||!c)return null;let A=s((k,E)=>({...k,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let N=u.getQueryState?.(m);return!u.getQueryState||N?.status==="success"&&N.fetchStatus==="idle"&&!N.isInvalidated&&N.dataUpdateCount===E},"latest")}),
"proof"),w=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:m,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:m,queryFn:y,staleTime:0,retry:!1});let k=u.getQueryState(m);return!g()||!k?.
data?null:A(k.data.latest??k.data.answer,k.dataUpdateCount)},"afterInstall");return{...A(x.data,S),afterInstall:w}},[e,x.data,x.isError,x.isPending,c,r,i,l,d,S,n,p]);return{...x,data:v}}s(Oo,"useModel\
Options");var Yh="buildModel",bu=be({saves:0,unsaved:null});function El(e){let t=qe(e,Yh);return t&&typeof t=="object"?t:{}}s(El,"savedDraftModel");function Cl(e,t){bu.set({saves:bu.get().saves+1,unsaved:Te(e,Yh,
t)?null:t})}s(Cl,"saveDraftModel");var TA=s((e,t)=>!e||!ir(e)&&ar(e).some(([n])=>n===t),"effortAllowed");function Hh({effort:e,...t},n){return e&&TA(n,e)?{...t,effort:e}:t}s(Hh,"withEffort");var Go=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Gi=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),xu=s((e,t,n)=>Gi(e,t)?.capabilities?.[n]??null,"modelCaps"),Li=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Kl(e,t){let{unsaved:n}=re(bu),r=Oo(null,t,e.modelVisit),o=n??El(e),i=o.provider||o.model?o:r.data,l=fu(r.data,i)?i:null,c=Go(r.data),d=xu(c,l?.provider,
l?.model),u=Hh({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(m=>{(m.effort??"")!==(u.effort??"")&&!Li(m,r)||Cl(e,Hh(m,xu(c,m.provider,m.model)))},"update"),r]}s(Kl,"useDraftPick");
function Nl(e){let[t,n,r]=Kl(e,!0),o=pe(()=>Go(r.data),[r.data]),i=Gi(o,t.provider)?.slug??t.provider,l=xu(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:qr(i,l),effortOpen:Li(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...Ks(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(Nl,"useNewChatModel");var Vh="buildStartWith",Wr=be(!1),yu=null,Qh=null;function wu(e){Qh=e}s(wu,"setStartPlanListener");function vu(e){yu=e??null;try{Wr.set(yu?.storage?.get(Vh,null)==="plan")}catch{}}s(vu,"restoreStartPl\
an");function ku(){let e=s(t=>{Wr.set(t),Te(yu,Vh,t?"plan":"build"),Qh?.(t)},"choose");return[re(Wr),e]}s(ku,"useStartPlan");async function Fi(e,t){let n=await e(ch,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Fi,"readGameBuildStatus");async function cr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Lt(ah,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:tt(n,"save screenshots")}}}s(cr,"saveCapture");function _A(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(_A,"annotationText");async function zi(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let{path:o,failure:i}=await cr(t,typeof n.image=="string"?n.image:"");r()&&(await en(e,t,_A(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(zi,"annotateGame");async function Ui(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await cr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await en(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Ui,"askAboutGame");var qt=be(null),Ns=new Set,ji=new Map;function Rl(e,t=()=>{}){let n=[...Ns].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(Rl,"afterSaves");var Ft=s((e,t=()=>{})=>{if(qt.get()!==e&&!ji.has(e)){let n=s(o=>()=>{ji.delete(e),o()},
"settled"),r=Rl(n(()=>qt.set(e)),n(t));r&&ji.set(e,r)}},"claimLive"),yn=s(e=>{ji.get(e)?.(),ji.delete(e),qt.get()===e&&qt.set(null)},"releaseLive"),Rs=s((e,t)=>qt.get()===e?Rl(t):t(),"leaveLive");var IA=be(null),Ml="emulatorGame";function Jh(e){let t=qe(e,Ml);return typeof t=="string"&&t?t:null}s(Jh,"pickedGame");function Xh({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=I(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ce(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(Xh,"useMountedGame");function qi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(qi,"playerBackend");var Bl=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Au({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=ze(),c=I(null),d=I(!1),u=I(null),p=ue(),m=ut().selection,h=qi(p,m),g=n.data?.routeRevision??0,b=e==="ok",y=b&&t()&&sn(p,h.route,g),x=b||e==="checking",S=c.current,v=S&&sn(S.owner,S.route,S.revision),
A=v&&S.key===h.key,w=A||v&&S.owner===p&&S.connection===h.connection&&!!S.route!=!!h.route,k=v&&(x&&S.owner===p||(m?.route?A:p.connectionId===S.owner.connectionId&&(S.route||p.profile===S.owner.profile))),
E=y?{...h,owner:p,revision:g,frameKey:w?S.frameKey:JSON.stringify([h.key,g]),token:A?S.token:{}}:(x||e==="failed")&&k?S:null,N=y;ce(()=>(c.current=E,d.current=N,()=>{d.current=!1}),[E,N]);let C=re(qt),
K=C==="page",B=I(null),z=re(i?.mountedGame??IA),T=!N&&!!(E&&K&&B.current),P=!N&&!!(E&&o==="build"&&i&&(z||u.current===i));ce(()=>{u.current=P?i:null},[P,i]);let M=s(()=>!!(E&&p===ue()&&c.current?.token===
E.token&&sn(E.owner,E.route,E.revision)),"stillCurrent"),U=s(()=>qi(p,ut().selection).key===E.key,"onServingBackend"),G=I(null);ce(()=>{G.current=()=>d.current&&M()&&t()&&U()});let O=E?.token,j=De(()=>!!(O&&
p===ue()&&O===c.current?.token&&G.current?.()),[p,O]),H=s(()=>{if(!M()||!Bl(E,c.current))return!1;let Y=F.state.focusedSessionId.get()??null,V=l.getQueryData([...an,Y,p.profile,p.connectionId,...r.slice(
5)]);return V?.routeVisit!==p.stamp||Bl(E,qi(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:K,frameRef:B,buildFrame:z,retainingEmulator:T,retainingBuild:P,canUseBackend:j,actionsReady:N,
canMovePlayer:s(()=>H()&&Bl(E,qi(p,ut().selection)),"canMovePlayer"),readMetadata:s((Y,V)=>To(Y,H,()=>V((ne,Z)=>{let ee=qi(p,ut().selection),ge=Bl(E,ee)?ee.route:E.route;return yt(ge,ne,Z)})),"readMet\
adata"),canHandoff:!!(E&&h.key===E.key),playerTarget:E?.frameKey??"null",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}s(Au,"usePlayerContinuity");var dr=be({});function Su({gameId:e,...t}){dr.set({...dr.get(),[e]:t})}s(Su,"notePresented");function Zh(e=null,t=void 0){let n=be(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ye(
dl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ee(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:dr.get(),since:n,
capture:o,startedChat:e}}s(Zh,"selectionState");async function Pl(e,t){let n=Zh(e,t);return await n.capture(),n}s(Pl,"playerSelection");function Eu(){let e=be(Zh()),t=be(null),n=null,r=s(i=>Rs(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Pl():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(Eu,"createBuildPlayerVisit");var St=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Wt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),cT=Object.freeze(["full","screen","device"]),dT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Lo=160,En=144,eg=850/1440,tg=.621177;var $r=Object.freeze(["fit",2,3,4]),Tl=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),DA=s(e=>({width:Lo*e,height:En*e}),"screenAt"),OA=s(e=>{let t=Lo*e/tg;return{width:t,height:t/eg}},"deviceAt");function GA(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(GA,"largestStep");function ng(e,t,n){let r=e==="device"?OA:DA,o=GA(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:$r.filter(l=>l==="fit"||l<=o)}}s(ng,"playerSize");var sg="inlinePlayer",rg={view:"screen",scale:"fit",finish:"",panel:!1},Cu=be(null);function ig(e){let t={...rg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:$r.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:rg.finish,panel:t.panel===!0}}s(ig,"clean");var og=s(e=>Cu.get()??ig(e.storage.get(sg,null)),"current");function Wi(e){
let t=re(Cu)??og(e),n=De(r=>{let o=ig({...og(e),...r});e.storage.set(sg,o),Cu.set(o)},[]);return[t,n]}s(Wi,"usePlayerPrefs");var _l=new Map,$i;function LA(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return $i??=new IntersectionObserver(n=>{for(let r of n)_l.get(r.target)?.(r.isIntersecting)}),_l.set(e,t),$i.
observe(e),()=>{_l.delete(e),$i.unobserve(e),_l.size||($i.disconnect(),$i=null)}}s(LA,"observe");function Fo(e=!0){let t=I(null),[n,r]=R(!1);return _(()=>e&&t.current?LA(t.current,r):void 0,[e]),[t,n]}
s(Fo,"useOnScreen");var FA={get:s(()=>null,"get")};function ag(e,t){let n=re(F.state.profile??FA),r=ut().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=ve({queryKey:[$,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Lt(
uh,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(ag,"useGameImageQuery");function cn(e,t){return ag(e,t).image}s(cn,"useGameImage");function ur(e){let[t,n]=Fo(!!e?.imageVersion),{image:r,pending:o}=ag(
e,n);return[t,r,o]}s(ur,"useVisibleGameImage");function zo({game:e,...t}){let[n,r,o]=ur(e);return a(zt,{...t,image:r,imageRef:n,pending:o})}s(zo,"Cartridge");function zt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,m=e?.cover,h=I(!1);return h.current||=n,f("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:m?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):f("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!m?f("span",{className:"nocover",children:[a(D,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(D,{name:"play",
size:22})})},"hov"):null]})}s(zt,"CartridgeButton");var Ku=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Bs(e){return`Build ${Ku(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Bs,"buildPrompt");function Nu({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[$,"games",t.profile,t.scope,t.key]:[$,"games",o,i],u=ut(),p=s((N,C)=>t?
To(N,()=>t.current(u),()=>C(t.request)):l(N,C),"read"),m=JSON.stringify(d),[h,g]=R(null);h&&e&&(h.scope!==m||h.id!==c)&&g(null);let b=s(N=>({enabled:(e||!!t)&&N,refetchInterval:N?C=>t&&C.state?.data&&
!C.state.error?Bo:3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),y=ve({...b(n),queryKey:[...d,"catalog"],queryFn:s(N=>p(N,C=>su(C,{catalog:!0})),"queryFn")}),x=ve({...b(r&&!n),queryKey:d,
queryFn:s(N=>p(N,su),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),S=!y.data&&x.data?{...y,data:x.data}:y,v=Array.isArray(x.data?.games)?x.data.games:[],A=(x.data??y.data)?.demo,w={...So,
...A&&typeof A=="object"?A:{},id:Pt},k=h?.scope===m&&h.id===c?y.data?.games.find(N=>N.id===c):null;return{games:x,demo:w,gameList:v,shelf:n?S:x,catalogPick:k,seedPlay:s(N=>g({id:N,scope:m}),"seedPlay")}}
s(Nu,"useGamesShelf");function Ct(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Ct,"formatBytes");function lg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(lg,"ago");function Ru(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=I(n);i.current=n,_(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(Ru,"useVisibleInterval");function Cn(e,t=1e3){let[n,r]=R(()=>Date.now());return Ru(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Cn,"useNow");function Ms(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Ms,"spanWords");function Hi(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Hi,"clock");function Ps(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Ps,"timeOfDay");function Ts({since:e}){let t=Cn(!!e);return e?Hi(t-e):""}s(Ts,"Elapsed");function Il(e,t,n){let r=I(n),o=I(!1);r.current=n,_(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Il,"useVisibleRefresh");var Dl={gbstudio:"GB Studio",gbdk:"GBDK"},_s={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Bu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Dl[e.kind]??e.kind??null:null,e.rom?.size?Ct(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${lg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(Bu,"gameMeta");function Mu(e){return`The last build of ${Ku(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(Mu,"fixPrompt");function Pu({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=ze();_(()=>ws("games.removed",l=>{let c={queryKey:[$,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(Pu,"useRemovedGames");var Tu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Q="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",He="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var wn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ut({ctx:e,href:t,children:n,variant:r="link"}){return f(q,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(D,{name:"link-external",size:12})]})}
s(Ut,"ExternalLink");function cg({command:e}){return f("div",{style:{...Tu.row,gap:4},children:[a("code",{className:"font-mono",style:Tu.code,children:e}),a(sl,{appearance:"icon",label:"Copy command",
text:e})]})}s(cg,"CommandLine");async function dn(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(dn,
"revealOrCopy");function dg({ctx:e}){return f("footer",{className:"cs-foot",children:[f("div",{className:"cs-row",style:{gap:16},children:[a(Ut,{ctx:e,href:wn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(dg,"Footer");function Is({title:e,children:t}){return f("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Is,"PageHead");function Ds({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=R(!1);return a(Ot,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:f(q,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(D,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Ds,"AsyncButton");function Kn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Kn,"Lede");function Yi({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(Yi,
"Small");var ug="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function st({children:e,quiet:t=!1}){return f("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[f("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:ug,pathLength:100}),a("path",{className:"run",d:ug,pathLength:100})]}),a("span",{children:e})]})}
s(st,"Working");function Ol(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Ol,"playableSha");function Gl(e){return e?.web?.buildId??Ol(e)}s(Gl,"playableIdentity");function Uo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Gl(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Uo,"playableUpdate");function fg(e,t){return t?.isError?Ee(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":tt(t.error,"run the player"):e?.
id===Pt&&t?.data?.error?String(t.data.error):null}s(fg,"playerFailure");function Nn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||fg(e,n);return i?f("div",{className:"cs-rp-note",role:"\
alert",children:[f("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),f(q,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(D,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Nn,"PlayerNotice");function pg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(st,{children:`Starting the player for ${e.title}…`})})}s(pg,"Starting");
var zA=8e3;function UA(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),zA);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(UA,"useFrameShown");function Rn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:m=null}){let h=UA(c??null,o),g=null;if(e){let b=n?.data;fg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):b?.error?g=f("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Kn,{children:b.error}),jt(e)?null:a(Ds,{icon:"comme\
nt-discussion",run:s(()=>en(u,e,Bs(e)),"run"),variant:"default",children:"Build it in chat"})]}):b?.url?g=[h?null:a(pg,{game:e},"starting"),a(Bm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${b.url}?${p}`:b.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(pg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(st,{quiet:!0,children:"Reading your games…"})}));
return f("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,m]})}s(Rn,"PlayerStage");function pr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Kn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),f(q,{onClick:t,size:"sm",variant:"default",children:[a(D,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(pr,"PlayerAway");var Gs=be(new Map),Os=null;function mg(e){return re(Gs).get(e)??{}}s(mg,"useInstallation");function hg(e,t){ce(()=>{if(t)return Os=e,()=>{Os===e&&(Os=null)}},[e,t])}s(hg,"usePlayingRequest");function _u(e,t){
Gs.set(new Map(Gs.get()).set(e,t))}s(_u,"update");function Iu(e,t){return Gs.get().get(e)?.pending?!1:(_u(e,{pending:t,held:null,saving:[]}),!0)}s(Iu,"restoreSwap");async function Du(e,t){let n=Gs.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Os?.id===e?Os:null,o=r?[...Ns].map(l=>l()).filter(Boolean):[];if(_u(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return Vi(e,t,!1),"Could not save the game. Try again."}s(Du,"holdForSwap");function Vi(e,t,n){let r=Gs.get().get(e);if(r?.pending===t){if(!n&&r.held===Os)for(let o of r.
saving)o.resume();_u(e,{revision:n?t:r.revision})}}s(Vi,"finishSwap");var gg=0,Ls=Mt(!0),fr=Mt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),bg=be(null),yg=be(null),wg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function jA(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||wg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>yt(i.route,On,c,d),"queryFn")}).catch(()=>{})}s(jA,"recoverOpen");function Ou(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[$,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:wg(l)+ +(l.state.fetchStatus!=="idle")}]));yg.set({target:t,isCurrent:n,attempts:i})}s(Ou,"recoverPlayerOpens");function xg(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(xg,"unavailable");function jo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=et(Ls),{revision:p,
pending:m,held:h}=mg(t),g=u&&d&&!m,b=ze(),y=re(yg);re(F.state.connectionId??bg),re(F.state.profile??bg);let x=ue(),[S,v]=R(null),[A,w]=R(()=>({target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:xg(
o,null),key:++gg})),[k,E]=R(null),N=S?.key===A.key?S:null,C=xg(o,N),K=l&&g?Uo(o,N):null,B=A.visit!==x&&(!N||c===null&&A.visit.connectionId!==x.connectionId),z=A.id===t&&A.revision!==p,T=z||B||A.target!==
c||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==C||K&&K!==A.build,P=T&&!z&&r&&!!N&&k!==A.key,M=T&&!P?{target:c,visit:x,id:t,reload:n,revision:p,enabled:r,empty:C,build:K,key:++gg}:A;M!==A&&w(M),_(
()=>{P&&Rl(()=>E(A.key))},[P,A.key,c,t,n,K]);let U=pe(()=>[$,"player",...e?[e]:[],M.id,M.reload,M.key],[e,M]),G=ve({queryKey:U,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),O=m&&M!==h?{isPending:!0}:G,{url:j,buildId:H,romSha256:W,builtAt:le}=O.data??{};return hg(M,r&&!!j),_(()=>{if(!r||!g||!y)return;let Y=b.getQueryCache().find({queryKey:U,exact:!0}),V=y.attempts.
get(Y);V&&(y.attempts.delete(Y),jA(b,Y,M.id,V,y))},[r,g,y,b,U,M.id]),_(()=>{r&&j&&v({key:M.key,url:j,buildId:H,romSha256:W,builtAt:le})},[M.key,r,j,H,W,le]),{player:O,opened:`${M.target}:${M.id}:${M.reload}\
:${M.revision??""}`}}s(jo,"usePlayerQuery");function vg(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(vg,"shrinkFrame");function Qi({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=R(null),u=I(null),p=I(new Set),m=ze();return ce(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,b,y=s(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),x=s(async v=>{
if(!y(v))return;let A=await i(),w=y(v)?await vg(A):"";if(y(v)){if(!w){h.attempts+=1,S();return}p.current.add(r);try{await Lt(ph,{id:r,png:w}),m.invalidateQueries({queryKey:[$,"games"]})}catch(k){console.
warn("[hermretro] title screen not saved:",Ee(k).message)}}},"capture"),S=s(()=>{let v=++g;b?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(b=e.setTimeout(()=>{x(v)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",S),S(),()=>{g+=1,b?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,o,m,i,l]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(Qi,"useTitleScreen");function Ll(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(Ll,"backgroundOf");var qA=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,WA=/^#[0-9a-f]{6}$/i;var Hr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),Ji=s(e=>typeof e=="string"&&e.length<=4e6&&qA.test(e)?e:"","cleanImage"),kg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&WA.test(t)):null,"cleanColors");function Ag(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Hr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Hr(
n,600)]))}s(Ag,"cleanMetadata");function $A(e,t){let n=kg(e?.colors),r=kg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Hr(e?.id,200),name:Hr(e?.name,120),role:Hr(e?.role,40),
metadata:Ag(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:Ji(e?.image)}}s($A,"cleanMark");var Gu=s(e=>Array.isArray(e)?e.slice(0,20).map($A).filter(t=>t.id):[],"cleanMarks");function Sg(e){
return{target:{name:Hr(e?.target?.name,120),role:Hr(e?.target?.role,40),metadata:Ag(e?.target?.metadata)},note:Hr(e?.note,2e3),image:Ji(e?.image)}}s(Sg,"cleanNote");var Eg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Cg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},Kg=s(e=>Object.hasOwn(Cg,e)?Cg[e]:e.length===1?e.toUpperCase():e,"cap"),HA=new Set(["shift","control","alt","meta","tab","escape"]);function Lu(e){
let t=new Map;for(let[r,o]of Object.entries(Eg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!HA.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(Eg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(Kg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Lu,"bindingsFor");var Ng=Lu(),Xi=Ng.buttons;function Rg(e,t=Ng){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?Kg(n):null}
s(Rg,"gameKey");var VA="input, textarea, select, [contenteditable]",QA="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",JA="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",Bg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),XA=2500;function ZA(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:Ll(e.parentElement,getComputedStyle).css,ink:t.color}}s(ZA,"appColours");function eS({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(eS,"themeCss");function Fu(e,t){let n=e.target;return!Rg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(VA)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(QA):!e.key.startsWith("Arrow")||!n?.closest?.(JA)}s(Fu,"forwardsGameKey");function Ln({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=R(!1),[
d,u]=R(Bg),[p,m]=R([]),h=I(new Map),g=I(0),b=I({}),y=I(),x=I(!o),S=I(!1),v=I(new Map);b.current={frameKey:i,onAnnotate:r,visible:n};let A=De(M=>{try{t.current?.contentWindow?.postMessage(M,"*")}catch{}},
[]),w=De((M,U={})=>A({cs:"cmd",...U,type:M}),[]),k=De(()=>w(b.current.visible?St.RELEASE:St.HOLD),[]),E=I(""),N=De(M=>{let U=t.current?eS(ZA(t.current)):"";U&&!(M&&U===E.current)&&(E.current=U,w(St.THEME,
{css:U}))},[]),C=De(()=>{for(let{key:M,code:U}of v.current.values())w(St.KEY,{key:M,code:U,down:!1});v.current.clear()},[]),K=De(()=>{y.current=void 0,u(Bg),m([]),v.current.clear(),S.current=!1;for(let M of h.
current.values())M();h.current.clear()},[]);_(K,[i,K]),_(()=>{if(!o)return;let M=s(U=>{x.current=!!(o.current&&U.target&&o.current.contains(U.target)),x.current||C()},"arm");return window.addEventListener(
"pointerdown",M,!0),window.addEventListener("focusin",M,!0),()=>{window.removeEventListener("pointerdown",M,!0),window.removeEventListener("focusin",M,!0)}},[]);let B=De((M,U,G=XA)=>new Promise(O=>{let j=++g.
current;h.current.set(j,(H=U)=>O(H)),w(M,{id:j}),e.setTimeout(()=>{h.current.has(j)&&(h.current.delete(j),O(U))},G)}),[]);_(()=>{let M=s((O,j)=>{let H=h.current.get(O);H&&(h.current.delete(O),H(j))},"\
answer"),U={[Wt.LISTENING]:O=>{K(),S.current=O.saves===!0,k(),N(!1)},[Wt.FOCUS]:O=>c(!!O.value),[Wt.SNAP]:O=>M(O.id,Ji(O.url)),[Wt.STATE]:O=>{N(!1),y.current=Lu(O.controls),u({key:b.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!O.paused,muted:!!O.muted,annotating:!!O.annotating,recording:!!O.recording})},[Wt.MARKS]:O=>m(Gu(O.marks)),[Wt.TAKEN]:O=>M(O.id,{image:Ji(O.image),marks:Gu(O.marks)}),
[Wt.FLUSHED]:O=>M(O.id,O.kept===!0),[Wt.NOTE]:O=>{b.current.onAnnotate?.(Sg(O))},[Wt.LOG]:O=>O.level==="error"&&console.warn("[Chromatic player]",String(O.text??"").slice(0,500))},G=s(O=>{let j=t.current,
H=O.data;j&&O.source===j.contentWindow&&H&&typeof H=="object"&&U[H.cs]?.(H)},"onMessage");return window.addEventListener("message",G),()=>window.removeEventListener("message",G)},[]),_(()=>{if(!n)return;
let M=s(U=>{let G=U.type==="keydown",O=U.code||U.key,j=v.current.get(O);if(!G&&j){v.current.delete(O),w(St.KEY,{...j,down:!1});return}!t.current||!x.current||!Fu(U,y.current)||(U.preventDefault(),U.repeat||
(G&&v.current.set(O,{key:U.key,code:U.code}),w(St.KEY,{key:U.key,code:U.code,down:G})))},"forward");return window.addEventListener("keydown",M),window.addEventListener("keyup",M),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",M),window.removeEventListener("keyup",M),window.removeEventListener("blur",C),C()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
N(!0);let M=new MutationObserver(()=>N(!0));return M.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>M.disconnect()},[n,i]),
_(k,[n,i]),_(()=>{let M=s(()=>S.current?{kept:B(St.FLUSH,!1),resume:s(()=>w(St.RESUME),"resume")}:null,"save");return Ns.add(M),()=>Ns.delete(M)},[]);let z=De(M=>w(St.PRESS,{action:M}),[]),T=De(()=>B(
St.SNAP,""),[]),P=De(()=>B(St.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:z},marks:p,snap:T,send:w,press:z,takeMarks:P}}s(Ln,"usePlayerBridge");function zu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:m,optionsOpen:h,page:g,pageLive:b,playerTarget:y,
readMetadata:x,returning:S,retainingBuild:v,retainingEmulator:A,running:w}){let k=g==="emulator",[E,N]=R(()=>({id:Jh(o),reload:0})),[C,K]=R(!1),[B,z]=R(null),[T,P]=R(!1),M=!!(E.id&&E.id!==Pt),U=e&&M,G=ve(
{queryKey:[$,"gameBuildStatus",c,E.id,m],queryFn:s(Ge=>x(Ge,rt=>Fi(rt,E.id)),"queryFn"),enabled:U,refetchInterval:U&&k&&b?5e3:!1,refetchOnWindowFocus:k&&b,retry:!1}),O=G.data?.game,{games:j,shelf:H,demo:W,
gameList:le,catalogPick:Y,seedPlay:V}=Nu({enabled:e,returning:S,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:c,metadataScope:m,readMetadata:x,selectedId:E.
id});Pu({emulator:A?E.id:null,inline:v?t:null,refetchBuild:G.refetch,refetchShelf:j.refetch,isCurrentGateway:u});let ne=H.isError?tt(H.error,"list your games"):null,Z=le.find(Ge=>Ge.id===E.id),ee=G.data?.
code==="NO_GAME"&&!G.isFetching&&!G.isError,ge=M&&(w||A)&&ee,de=ge||E.id===Pt||!E.id?W:O?{...Y??Z,...O}:Y??Z??null,L=Xh({frameRef:b?i:null,target:y,profile:c,selection:E,game:de}),X=L?null:G.isError?tt(
G.error,"read the game build"):ne;_(()=>{ge&&(N(Ge=>({id:null,reload:Ge.reload})),Te(o,Ml,null))},[ge,E.id]),_(()=>{k&&L&&K(!0)},[k,L?.id]),_(()=>{k&&w&&p===null&&Ft("page")},[k,w,p]),_(()=>()=>yn("pa\
ge"),[]);let{player:oe,opened:Ke}=jo({id:L?.id??null,reload:E.reload,game:O,queryFn:vl(L?.id,()=>!!de&&n()),enabled:(w||A)&&C&&!!L&&b,canRequest:e&&!!de,target:y}),Se=I(null),fe=Uo(G.isError?null:O,oe.
data),he=!!(b&&fe&&B!==fe),xe=w&&!l&&(C||k),ie=(xe||A)&&b&&L&&oe.data?.url&&!oe.isError&&!oe.data.error?`${Ke}:${oe.data.url}`:null,ae=!!(xe||ie)&&b&&k,Ne=Ln({ctx:o,frameKey:ie,frameRef:i,onAnnotate:s(
Ge=>zi(o,L,Ge,r),"onAnnotate"),visible:ae&&!h}),Qe=s(()=>Ui(o,L,Ne.snap,r),"ask"),Ue=G.isError?null:O,_e=cn(Ue,e&&k&&b),te=e&&k&&b&&Ue?.id===L?.id&&_e&&!_e.thumb?Ue?.id:null,we=ae&&Ne.frame.ready&&!Ne.
frame.paused,je=Qi({ctx:o,frameKey:ie,frameRef:i,gameId:te,playing:we,snap:Ne.snap,canUseBackend:r});return{ask:Qe,bridge:Ne,capturesOpen:T,currentBuild:fe,frameKey:ie,game:L,gameError:X,gameList:le,games:j,
libraryError:ne,onEmulator:k,onFrameLoad:je,play:s(Ge=>{Rs("page",()=>{V(Ge),N(rt=>({id:Ge,reload:rt.reload+1})),Te(o,Ml,Ge)}),d("emulator")},"play"),player:oe,playerVisible:ae,rebuilt:he,selected:de,
setCapturesOpen:P,setDismissed:z,setEmu:N,shelf:H,showPlayerStage:xe,stageRef:Se}}s(zu,"useStudioEmulator");var Mg="96px",Pg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
:1.15rem;margin:0}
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
transform:rotate(360deg)}}.cs-pr{color:var(--ui-text-primary);font-size:13px;overflow-wrap:anywhere}.cs-pr.cs-b-her{max-width:650px;align-items:flex-start}.cs-pr.cs-b-her:not(:empty){margin:16px 0}.cs\
-pr.cs-share-body{
padding-block:18px}.cs-pr-card{box-sizing:border-box;width:100%;padding:16px;border:1px solid var(--ui-stroke-secondary);border-radius:12px;background:color-mix(in srgb,var(--ui-text-primary) 4%,var(-\
-ui-bg-editor))}
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${He};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${Q};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${He};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${He};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

margin:10px 0;white-space:pre-wrap;max-height:210px;overflow:auto}.cs-pr-news{border-left:2px solid var(--ui-accent);padding-left:12px;line-height:1.6}.cs-pr-dot{background:var(--ui-yellow);width:7px;\

height:7px;border-radius:50%}.cs-b-new{box-sizing:border-box;display:flex;flex:1;flex-direction:column;gap:18px;justify-content:safe center;margin:0 auto;max-width:680px;min-height:0;overflow:auto;pad\
ding:24px
clamp(14px,3cqi,28px);width:100%}.cs-b-new .cs-title{margin:0;text-align:center}.cs-b-new .cs-b-comp{margin:0;max-width:none;width:100%}.cs-b-new .cs-b-comp textarea{max-height:220px;min-height:66px}.\
cs-b-opts{
display:grid;gap:10px;grid-template-columns:1fr 1fr}@container (max-width: 560px){.cs-b-opts{grid-template-columns:1fr}}.cs-b-opt{align-items:flex-start;background:transparent;border:0;box-shadow:inse\
t
0 0 0 1px var(--ui-stroke-secondary);color:inherit;cursor:pointer;display:flex;font:inherit;gap:10px;padding:12px 14px;text-align:left}.cs-b-opt:hover{box-shadow:inset 0 0 0 1px var(--ui-stroke-primar\
y,
var(--ui-text-tertiary))}.cs-b-opt:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 8%,transparent);box-shadow:inset 0 0 0\

1px var(--ui-accent)}.cs-b-opt-dot{border-radius:50%;box-shadow:inset 0 0 0 1px var(--ui-text-tertiary);flex:none;height:12px;margin-top:3px;width:12px}.cs-b-opt.on .cs-b-opt-dot{background:radial-gra\
dient(var(--ui-accent)
42%,transparent 48%);box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-opt b{color:var(--ui-text-primary);display:block;font-size:13.5px;font-weight:600}.cs-b-opt span span{color:var(--ui-text-tertiar\
y);
display:block;font-size:12.5px;line-height:1.45;margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${Q};font-style:normal;letter-spaci\
ng:.1em;
margin-top:7px;text-transform:uppercase}.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui\
-bg-tertiary));
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;p\
osition:relative;
z-index:1}.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(-\
-ui-yellow)}`,Tg=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
r:var(--ui-text-primary);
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
gap:4px}`,_g=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${Mg}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Mg}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
items:center;
display:flex;flex-direction:column;pointer-events:auto;text-align:center;width:100px}.cs-b-shelf-cart .cs-cart{filter:drop-shadow(0 6px 6px color-mix(in srgb,black 45%,transparent));width:100px}.cs-b-\
shelf-cart
.cs-cart:hover,.cs-b-shelf-cart .cs-cart:focus-visible{transform:translateY(-10px) rotate(-2deg)}.cs-b-shelf-cart .cap{align-items:center;box-sizing:border-box;display:flex;flex-direction:column;gap:2\
px;
height:var(--cs-b-cap);justify-content:flex-start;padding-top:3px}.cs-b-shelf-cart .cap b,.cs-b-shelf-cart .cap small{background:color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 80%,transparent)\
;
max-width:120px;overflow:hidden;padding:0 6px;text-overflow:ellipsis;white-space:nowrap}.cs-b-shelf-cart .cap b{color:var(--ui-text-primary);font-size:12px;font-weight:600;line-height:16px}.cs-b-shelf\
-cart:has(.cs-cart:hover)
.cap b,.cs-b-shelf-cart:has(.cs-cart:focus-visible) .cap b{color:var(--ui-accent)}.cs-b-shelf-cart .cap small{align-items:center;color:var(--ui-text-secondary);display:inline-flex;font-size:10.5px;gap\
:5px;
line-height:15px}.cs-b-shelf-cart.wait .cap small{color:var(--ui-yellow)}.cs-b-shelf-cart .cap small .dot{border-radius:50%;flex:none;height:7px;width:7px}.cs-b-shelf-cart .cap small .dot.wait{backgro\
und:var(--ui-yellow)}
.cs-b-shelf-cart .cap small .dot.new{background:var(--ui-accent)}.cs-b-shelf-cart .cap small .cs-b-spin{height:8px;width:8px}.cs-b-shelf-more{align-items:center;aspect-ratio:299 / 340;background:color\
-mix(in
srgb,var(--cs-at-bg, var(--ui-bg-editor)) 55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;display:\
grid;
font:700 18px ${Q};justify-content:center;width:100px}.cs-b-shelf-more:hover,.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:\
2px
solid var(--ui-accent);outline-offset:4px}`,Ig=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Fs=[],Uu=new Set,Dg=s(()=>{for(let e of Uu)e()},"changed");function ju(){return Fs.length?Fs[Fs.length-1].id:null}s(ju,"wantedBackground");function Og(e){return Uu.add(e),()=>Uu.delete(e)}s(Og,"on\
BackgroundChange");function Yr({id:e}){return ce(()=>{let t={id:e};return Fs.push(t),Dg(),()=>{Fs.splice(Fs.indexOf(t),1),Dg()}},[e]),null}s(Yr,"Background");function tS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(tS,"noProviderReady");function Gg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!tS(e.data)?null:f("div",{className:"cs-b-provider",role:"status",children:[a(D,{name:"warning",size:14}),f("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${Ae} profile yet.`}),` ${Re} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${Ae}\
.`]}),f(q,{onClick:s(()=>F.navigate?.(Ur("accounts",void 0,or())),"onClick"),size:"sm",variant:"outline",children:[a(D,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(Gg,"ProviderNoti\
ce");function Lg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",Ae,t.installation,t.session])}s(Lg,"studioWorkspace");function Vr(e,t){
return e.workspace?t+":"+e.workspace:t}s(Vr,"workspaceKey");function Fg(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=qe(e,t);if(n==null)continue;let r=Vr(e,t);Te(e,r,n)&&Te(e,
t,null)}}s(Fg,"restoreWorkspace");var Zi=new Map;function zg(e){Zi.clear(),vu(e),wu(t=>{for(let n of Zi.values())n.value.get().idea||n.edit({plan:t})})}s(zg,"registerDrafts");function Ug(e){let t=Vr(e,"buildNewGame");if(!Zi.has(t)){let n=qe(
e,t),r=be({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Wr.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Te(e,t,c.idea||c.plan!==Wr.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:Wr.get()})},"clear");Zi.set(t,{value:r,starting:be(!1),edit:o,clear:i})}return Zi.get(t)}s(Ug,"newGameDraft");var nS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Fl({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=Ug(e),m=re(c),h=m.idea,g=m.plan?"plan":"build",b=s(w=>u({idea:w}),"setIdea"),y=s(w=>u({plan:w==="plan"}),"setMode"),x=re(d),S=I(null);ce(()=>{let w=S.current;w&&(w.style.height="auto",w.style.
height=`${Math.min(Math.max(w.scrollHeight,66),220)}px`)},[h]),ce(()=>{let w=S.current;if(!(!w||!t)){if(t.current){let{start:k,end:E,direction:N}=t.current;t.current=null,w.focus(),w.setSelectionRange(
k,E,N)}return()=>{!n&&w.ownerDocument.activeElement===w&&(t.current={start:w.selectionStart,end:w.selectionEnd,direction:w.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(m)}finally{d.set(!1)}}},"start"),A=s(w=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(w.key)){w.preventDefault();let k=g===
"build"?"plan":"build";y(k),w.currentTarget.parentElement?.querySelector(`[data-mode="${k}"]`)?.focus?.()}},"onModeKey");return f("section",{className:"cs-b-new",children:[f("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),f("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:x,onChange:s(w=>b(
w.target.value),"onChange"),onKeyDown:s(w=>{w.key==="Enter"&&!w.shiftKey&&!w.nativeEvent?.isComposing&&(w.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:S,rows:3,value:h}),f("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||x||l||!h.trim(),onClick:s(()=>{v()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:x?"Starting…":"Start"},"label")]})]})]}),n&&a(Gg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:nS.map(w=>f("button",{"aria-checked":g===w.id,className:g===w.id?"cs-b-opt on":"cs-b-opt","data-mode":w.id,onClick:s(
()=>y(w.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:g===w.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),f("span",{children:[a("b",{children:w.title}),a("span",
{children:w.text}),a("em",{children:w.ends})]})]},w.id))})]})}s(Fl,"BuildNewGame");function rS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(rS,"createSlots");var qu=rS();
function Qr({name:e,props:t={},slots:n=qu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Qr,"Slot");var un=Mt(null),Qu=Mt(!1),mr=new Map,Fn=new Map,Ul=new Set,Jr=new Set,Hu=be(0),jg=200,Wu=32*1024*1024,oS=15e3,ea={state:"loading"},qg={state:"none"},zl=0,$u=0,Yu=!1,Wg=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),Vu=s(e=>mr.get(e)??Fn.get(e),"findAsset"),$g=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>oS,"expired");function Ju(e){let t=Fn.get(e);t&&(zl-=t.bytes,Fn.delete(e),Ul.delete(e))}s(Ju,"dropCac\
hedAsset");function sS(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=Fn.size<jg&&zl+r<=Wu;if(!(r>Wu||!e.listeners.size&&!o))for(e.bytes=r,Fn.set(e.
key,e),e.listeners.size||Ul.add(e.key),zl+=r;Fn.size>jg||zl>Wu;)Ju(Ul.values().next().value??Fn.keys().next().value)}s(sS,"keepCachedAsset");async function iS(e){let{path:t,version:n,root:r}=e,o=qg;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await ye(Gm,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(mr.get(e.key)===e&&!(!e.listeners.size&&(mr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),sS(e);for(let i of e.listeners)i(o)}}s(iS,"loadAsset");
function aS(){for(Yu=!1;$u<4&&Jr.size;){let e=Jr.values().next().value;if(Jr.delete(e),!e.listeners.size){mr.delete(e.key);continue}$u+=1,iS(e).finally(()=>{$u-=1,Hg()})}}s(aS,"pumpAssets");function Hg(){
!Yu&&Jr.size&&(Yu=!0,queueMicrotask(aS))}s(Hg,"scheduleAssetPump");function Xu(e,t,n,r){let o=Wg(e,t,n),i=Vu(o),l=$g(i);if(i?l?(Ju(o),i.result=ea,i.failedAt=0,Jr.add(i)):Fn.delete(o)&&(Fn.set(o,i),Ul.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:ea,failedAt:0},Jr.add(i)),mr.set(o,i),i.listeners.add(r),Hg(),l)for(let c of i.listeners)c(i.result);else i.result!==ea&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||mr.get(o)!==i||(Jr.delete(i)||i.result!==ea)&&mr.delete(o)})}}s(Xu,"subscribeAsset");function jl(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of Fn)n(o)&&Ju(r);for(let[r,o]of mr)n(o)&&(mr.delete(r),Jr.delete(o));Hu.set(Hu.get()+1)}s(jl,"forgetAsset");
function Zu(){return re(Hu)}s(Zu,"usePutBack");function $t(e,t){let n=Zu(),r=et(un),o=et(Qu),i=e?Wg(e,t,r):null,l=i&&!o?$g(Vu(i)):!1,c=De(d=>e&&!o?Xu(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Im(c,()=>i?Vu(
i)?.result??ea:qg)}s($t,"useAsset");function Xr(e,t){let n=et(un),r=$t(e,t),{state:o,asset:i}=r,l=I(null);ce(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Xr,"useAssetPreview");function ql(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(ql,"parts");function hr(e,t){let[n,r]=[ql(e),ql(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(hr,"isNewer");function ep(e,t,n){return ql(n)?(Array.isArray(e)?e:[]).filter(r=>hr(r.version,t)&&!hr(r.version,n)):[]}s(ep,"releasesBetween");function gr(e){
return ql(e)?.join(".")??null}s(gr,"stable");async function ta(e){let n=(await yt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===$);return n?.catalog_name&&n.update_available&&(await yt(e.route,vt,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(ta,"readPlugin");function tp(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=gr(n?e.catalog_version:r);return o&&t&&!hr(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(tp,"offerFor");function na(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(na,"sameOffer");async function Yg(e,t,n,r){let o=await ta(e);if(!o)throw new Error("Hermes could not confirm the instal\
led plugin.");let i=tp(o,t);if(r){let l=r.sha??r.offer?.revision,c=o.catalog_name?"catalog/"+o.catalog_name:"git";if(r.offer?.source&&r.offer.source!==c||o.pinned_sha&&!o.catalog_name||l&&o.installed_sha&&
l!==o.installed_sha)throw new Error("The HermRetro installation changed. Check Hermes Market before continuing.");if(r.confirmed||o.installed_sha&&o.installed_sha===l||!l&&hr(o.version,r.from??t))return{
reload:!0,restart:r.restart};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market before continuing.")}return n&&!na(n,i)?{changed:o}:
{offer:i}}s(Yg,"checkOffer");var Wl=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],qo="update",Nt="updatePending",lS=3e5;function Ht(e,t,n,r){return yt(e.route,t,n,r)}s(
Ht,"requestOn");async function Wo(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")
return null;let i=(await F.profileRoutes().catch(()=>[])??[]).find(l=>lt(l)===n&&(l.connectionId??"local")===r);return i&&t===ue()?{route:i,profile:n}:null}s(Wo,"installTarget");async function zs(e=!1){
let t=ue(),n=pt();if(n?.route?.connectionId===(t.connectionId??"local")&&lt(n.route)===Ae)return{route:n.route,profile:Ae,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>lt(i)===Ae&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==ue())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:Ae,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(zs,"studioReloadTarget");var cS=new Set(["starting","working","waiting","streaming"]);async function Yt(e){if(!e)return[];let t=await Ht(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>cS.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(Yt,"busyChats");function zn(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(zn,"busySentence");function np(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(np,"activationProblem");async function dS(e){if(e.owner&&e.owner!==ue())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!=
"function")return!1;let i=lt(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&lt(c)===i),!t||o!==ue())return!1}let n=s(o=>F.requestProfile(t,
"plugins.manage",{action:"toggle",name:$,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!np(r)}s(dS,"reloadStudio");async function Vg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:o=s(()=>{},"onWaiting"),waitMs:i=2e3,
checkTries:l=5}){for(let d=0;;){let u;try{u=await n(),d=0}catch(p){if(d+=1,d>=l)return{ok:!1,error:`Could not check whether a game is being built (${String(p?.message??p)})`};u=null}if(u&&!u.length)break;
u&&o(u),await new Promise(p=>globalThis.setTimeout(p,i))}if(o(null),e&&t.profile===Ae&&e.profile!==Ae){let d=await r();if(d)return{ok:!1,error:d};if(t.owner&&t.owner!==ue())return{ok:!1,error:"The act\
ive Hermes profile changed."};let u;try{u=await Ht(e,ul,{},24e4)}catch(p){u={ok:!1,error:String(p?.message??p)}}if(!u?.ok)return{ok:!1,error:`the hermretro profile's settings were not updated (${u?.error??
"no answer"})`};try{let p=await n();if(p.length)return{ok:!1,error:zn(p,"reload")}}catch(p){return{ok:!1,error:String(p.message??p)}}}let c=await r();if(c)return{ok:!1,error:c};try{return{ok:!0,reloaded:await dS(
t)}}catch(d){return{ok:!1,error:String(d?.message??d)}}}s(Vg,"loadIntoStudio");async function rp(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e];await Promise.all(r.map(async o=>{let i=await Ht(o,vt,{
sync:!1,activation_only:!0},15e3);if(!i?.ok||i.plugin?.root!==n||i.plugin.installed_in?.profile!==e.profile)throw new Error("Check the HermRetro installation for each profile in Hermes Market.")}))}s(
rp,"checkInstallation");async function ra({install:e,studio:t,options:n={},version:r,expected:o,root:i,owner:l,pending:c,busy:d=s(async()=>[],"busy"),confirmInstallIdle:u,onStep:p=s(()=>{},"onStep"),onWaiting:m=s(
()=>{},"onWaiting"),mark:h=s(()=>{},"mark"),refused:g=s(()=>{},"refused"),remember:b=s(()=>{},"remember"),waitMs:y=2e3,checkTries:x=5}){let S;try{if(c?.root&&c.root!==i)throw new Error("The HermRetro \
installation changed.");S=await Yg(e,r,o,c),i&&!S.changed&&(S.offer||S.reload)&&await rp(e,t,i)}catch(K){return{kind:c?"partial":"failed",error:String(K.message??K)}}if(S.changed)return c&&g(),{kind:"\
changed",row:S.changed,error:"Check for updates again on the hermretro page."};if(!S.reload&&!S.offer)return{kind:"current"};let v;try{v=await d()}catch(K){return{kind:"failed",error:`Could not check \
whether a game is being built (${String(K?.message??K)})`}}if(v.length)return{kind:"busy",chats:v};let A=await u();if(A)return{kind:"failed",error:A};if(l&&l!==ue())return{kind:"failed",error:"The act\
ive Hermes profile changed."};p(0);let w;if(S.reload)w={ok:!0,restart_required:S.restart};else{if(h({root:i,offer:S.offer,from:r})===!1)return{kind:"failed",error:"Could not save update progress."};let K=s(
B=>(c||g(),B),"refuse");try{w=await Ht(e,"plugins.manage",{action:"update",name:$,...n},lS)}catch(B){let z=String(B?.message??B??"The update did not finish.");return typeof B?.code=="number"?K({kind:"\
failed",error:z}):{kind:"partial",error:`Hermes's answer was lost (${z}), so the update may not have finished`}}if(w?.scan_blocked){let B=Array.isArray(w.scan_findings)?w.scan_findings:[];return K(w.scan_verdict===
"caution"&&!n.force?{kind:"review",findings:B,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopped this version (${w.scan_verdict??"blocked"}).`})}if(w?.consent_required)
return K(n.accept_capabilities?{kind:"failed",error:w.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.isArray(w.delta_lines)?w.delta_lines:[],retry:{...n,accept_capabilities:!0}});
if(!w?.ok)return K({kind:"failed",error:w?.error??"The update did not finish."});if(w.unchanged&&c)return{kind:"partial",error:"Hermes could not confirm the earlier installation."};if(w.unchanged)return K(
{kind:"current"});if(h({root:i,offer:S.offer,from:r,confirmed:!0,restart:np(w),sha:w.sha})===!1)return{kind:"partial",error:"Could not save update progress."}}if(l&&l!==ue())return{kind:"partial",error:"\
The active Hermes profile changed."};let E=(S.reload?S.restart:np(w))?[e.profile]:[];if(p(1),t&&t.profile!==e.profile){let K=await Vg({install:e,studio:t,busy:d,confirmInstallIdle:u,onWaiting:m,waitMs:y,
checkTries:x});if(!K.ok)return{kind:"partial",error:K.error};K.reloaded||E.push(t.profile)}p(2);let N=S.offer??c?.offer,C=E.length>0;return b({result:"updated",restart:C,gateways:E,at:Date.now(),sha:w.
sha??c?.sha??N?.revision,expected:N?.latest,source:N?.source}),{kind:"updated",restart:C}}s(ra,"runUpdate");async function oa({install:e,studio:t,busy:n=s(async()=>[],"busy"),confirmInstallIdle:r,loadedNow:o=s(
()=>{},"loadedNow"),onWaiting:i,waitMs:l,checkTries:c}){let d;try{d=await n()}catch(p){return{kind:"failed",error:`Could not check whether a game is being built (${String(p?.message??p)})`}}if(d.length)
return{kind:"busy",chats:d};let u=await Vg({install:e,studio:t,busy:n,confirmInstallIdle:r,onWaiting:i,waitMs:l,checkTries:c});return u.ok?u.reloaded?(o(),{kind:"reloaded"}):{kind:"restart"}:{kind:"fa\
iled",error:u.error}}s(oa,"runReload");var op="0.28.2:e2437d712eaee3033a1a03dcb174f863101fb66c0d6d251dba39f4d365d402cd",Qg=s(e=>Ht(e,vt,{sync:!1,activation_only:!0},15e3),"identity");async function Jg(e,t,n){let r=ue(),o=await Wo(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)
throw new Error("Installation unavailable.");let i=n&&e.profile!==Ae?await Wo({profile:Ae},r):null;if(n&&e.profile!==Ae&&!i)throw new Error("Studio unavailable.");let[l,c,d]=await Promise.all([Qg(o),i&&
Qg(i),t.sha&&ta(o)]);if(r!==ue())throw new Error("The Hermes profile changed.");let u=[[l,e.profile]];i&&u.push([c,Ae]);let p=t.gateways??(t.restart?[t.gateway??e.profile]:[]),m={...t.processes};for(let[
h,g]of u)(p.includes(g)||h?.restart_needed)&&(m[g]??=t.process??h?.process);for(let[h,g]of u){let b=h?.plugin;if(!h?.ok||!b?.root||b.installed_in?.profile!==e.profile||b.root!==l.plugin.root||t.root&&
t.root!==b.root)return{restartFor:"manager"};let y=p.includes(g);if(h.restart_needed||y&&(!m[g]||!h.process||m[g]===h.process))return{restartFor:"hermes",gateway:g,processes:m};if(h.restart_needed!==!1||
!h.desktop_build||!b.version||b.version!==l.plugin.version||h.desktop_build!==l.desktop_build)return{restartFor:"manager"}}return t.sha&&(!d||t.source&&t.source!==(d.catalog_name?"catalog/"+d.catalog_name:
"git")||d.catalog_name&&d.installed_sha!==t.sha||d.version&&d.version!==l.plugin.version||d.pinned_sha&&!d.catalog_name)?{restartFor:"manager"}:t.expected&&t.expected!==gr(l.plugin.version)?{restartFor:"\
manager"}:l.desktop_build!==op?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:l.plugin.version}}s(Jg,"verifyActivation");function sp(e,t){return!!(t&&e.profile===t&&e.connectionId==="l\
ocal"&&typeof F.restartGateway=="function")}s(sp,"canRestart");async function Xg(e,t,n,r){if(e!==ue()||!sp(e,t))return!1;let o=await zs(n),i=await Wo({profile:t},e);if(!i||(await Yt(i)).length||o&&t!==
Ae&&(await Yt(o)).length)throw new Error("Check that all chats are idle before restarting.");let l=await r();if(l)throw new Error(l);return e!==ue()?!1:await F.restartGateway()===!0}s(Xg,"restartHere");function $l(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s($l,"belongs");var ip=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function Un(e,t,n){return Te(
e,qo+ip(t),n?{...n,...t}:null)}s(Un,"saveActivation");function uS(e,t){let n=qe(e,qo+ip(t));if(n)return n;let r=qe(e,qo);return!r||!$l(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:
(Un(e,t,r)&&Te(e,qo,null),r)}s(uS,"receipt");function Zg({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:l,resolving:c,state:d,setState:u,offer:p,latest:m}){let h=ip(t),g=ue(),b=I(null),
[y,x]=R(null),[S,v]=R(null),A=S?.key===h?S:qe(e,"updateLater"+h)??qe(e,"updateLater"),w=!!(p&&(A?.target===p.revision||m&&A?.version===m)),k=JSON.stringify([h,p?.source,p?.revision]),E=d.phase==="idle"&&
!d.queued,N=b.current?.key===h&&b.current.visit===g,C=!t.profile&&b.current?.connectionId===t.connectionId&&d.phase==="partial",K=E?!!(p&&(y===k||!c&&!w)):y===h,B=r?.desktop_build;_(()=>{if(!l)return;
let T=qe(e,"updateVersion"+h),P=!N;if(b.current={key:h,visit:g,connectionId:t.connectionId},!P&&!E)return;if(P){x(null);let U=qe(e,Nt);if(U&&$l(U,t)){u({phase:"partial",step:0,error:U.error??null});return}
u({phase:"idle",step:0})}let M=uS(e,t);!M&&!i&&(hr(o,T)||B&&B!==op)&&(M={result:"updated",from:T,external:!0,at:Date.now(),root:r.plugin.root},Un(e,t,M)),M?u({phase:"verify",step:2,marker:M}):!i&&gr(o)&&
!gr(T)&&Te(e,"updateVersion"+h,o)},[h,g,o,B,i,l]),_(()=>{if(d.phase!=="verify"||!N)return;let T=ue(),P=d.marker,M=!0,U=s(G=>{if(!M||T!==ue())return;let O=qe(e,qo+h);if(O&&O.at!==P.at)return;let j={step:2,
from:P.from,external:P.external};if(!G.version){let H={...P,restart:G.restartFor==="hermes"||P.restart};G.gateway&&Object.assign(H,{gateway:G.gateway,processes:G.processes}),Un(e,t,H),u({...j,...G,phase:"\
restart",marker:H});return}if(!Te(e,"updateVersion"+h,G.version)||!Un(e,t,null)){u({...j,phase:"restart",restartFor:"manager",marker:P});return}u({...j,phase:"done",activated:G.version}),x(h)},"finish");
return Jg(t,P,n).then(U,()=>U({restartFor:"manager"})),()=>{M=!1}},[h,d.phase,d.marker,N]);let z=s(()=>{if(p){let T={key:h,version:m,target:p.revision};v(T),Te(e,"updateLater"+h,T)}x(null)},"later");return{
open:(N||C)&&K,initializedHere:N,later:z,show:s(()=>x(h),"show"),hide:s(()=>x(null),"hide"),setOpen(T){T?x(E?k:h):E?z():(x(null),d.phase==="done"&&u({phase:"idle",step:0}))}}}s(Zg,"useNotices");var eb={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function ap({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=eb[n]??eb.idle;return a("span",{className:"cs-upd",children:f("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(D,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(ap,"UpdateChip");var lp=be(!1);function Tt(){return!!lp.get()}s(Tt,"isUpdating");function sa(){return!!re(lp)}s(sa,"useUpdating");function Bn(e){lp.set(!!e)}s(Bn,"setUpdating");var pn="hermretro is updating. You can s\
tart again in a moment.";var pS=[["new","New"],["fixed","Fixed"]];function fS({release:e,dated:t}){let n=pS.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return f("section",{className:"cs-upd-rel",children:[t?f("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>f("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(fS,
"Release");function cp({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(fS,{dated:t.length>1,release:n},n.version))}):null}s(
cp,"ReleaseNotes");function mS(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(mS,"ridge");var hS=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:mS(t)}));function tb(){return f("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:f("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),hS.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(tb,"Sunset");function dp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(cp,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return f("div",{className:"cs-upd-scroll",children:[f("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>f("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(D,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),f("details",{children:[f("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(D,{name:"chevron-down",size:16})]}),a(cp,{releases:t})]})]})}s(dp,"Highlights");function Zr({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return f("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(tb,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),f("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?f("div",{className:"cs-upd-ver",children:["v"+n,a(D,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(D,{name:"close",size:16})}):null]})}s(Zr,"UpdateHead");var eo=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),$o=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function Hl({text:e}){return e?f("p",{className:"cs-upd-wait",role:"status",children:[a(D,
{name:"clock",size:13}),e]}):null}s(Hl,"WaitLine");function nb({update:e}){return e.queued?a(q,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(q,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(nb,"UpdateButton");function gS({step:e,waiting:t}){let n=t?.length?Wl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Wl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>f("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(D,{name:"check",size:13}):o===e?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(gS,"Steps");function bS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(bS,"Findings");var ia=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function xS(e,t){let n={from:e.version,to:e.latest},r=a(q,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(Zr,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Wl.length*100}%`}})},"bar"),a(gS,{step:e.step,waiting:e.waiting},"s"),a(eo,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(Zr,{title:"\
Review the new version",onClose:t,...n},"h"),f("div",{className:"cs-upd-body",children:[ia(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(bS,{review:e.review},"f"):null]},"b"),a(eo,{children:[a(q,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a($o,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(Zr,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ia(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
eo,{children:[r,a($o,{},"fill"),a(q,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(Zr,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?ia(e.error||"Hermes could not confirm the installation."):ia(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(Hl,{text:e.blocked},"w"),a(eo,{children:[r,a($o,{},"fill"),a(q,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"s\
m",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{let o=e.restartFor==="app",i=e.restartFor==="hermes",l=o?"Select “Reload desktop plugins” in the command palette, or qui\
t and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",c=o&&e.commands?a(q,{onClick:e.
commands,size:"sm",variant:"default",children:"Open commands"},"commands"):i&&e.restart?a(q,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},
"gateway"):r;return[a(Zr,{title:"Update installed",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ia(l)},"b"),a(Hl,{text:e.restartError||i&&e.blocked},"w"),a(eo,{children:[a(q,{onClick:t,size:"\
sm",variant:"ghost",children:"Later"},"later"),a($o,{},"fill"),!o&&a(q,{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),c]},"f")]}case"done":return[a(
Zr,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(dp,{releases:e.installedNotes},"n"),a(eo,{children:[
f("span",{className:"cs-upd-ok",children:[a(D,{name:"check",size:13}),"Ready to use"]},"ok"),a($o,{},"fill"),a(q,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[
a(Zr,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(dp,{releases:e.notes},"n"),e.notes.length?null:f(q,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:[
"What's new",a(D,{name:"link-external",size:12})]},"new"),a(Hl,{text:e.blocked},"w"),a(eo,{children:[a(q,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"lat\
er"),a($o,{},"fill"),a(nb,{update:e},"go")]},"f")]}}s(xS,"content");var yS='summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function up({update:e}){let{
open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="updating",l=s(()=>r(!1),"close"),c=I(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(
()=>[...c.current?.querySelectorAll(yS)??[]],"inside");(p()[0]??c.current)?.focus();let m=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let b=g.indexOf(document.activeElement),
y=h.shiftKey?b<=0?g.length-1:b-1:b===-1||b===g.length-1?0:b+1;h.preventDefault(),g[y].focus()},"tab");return window.addEventListener("keydown",m,!0),()=>{window.removeEventListener("keydown",m,!0),u?.
focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.
removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===u.currentTarget&&(u.stopPropagation(),l())},"onClick"),children:a("div",{"aria-label":"hermretro u\
pdate","aria-modal":"true",className:"cs-upd-dlg",ref:c,role:"dialog",tabIndex:-1,children:xS(e,i?l:null)})}):null}s(up,"UpdateDialog");var pp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
display:flex;flex-direction:column;max-height:min(640px,calc(100vh - 48px));overflow:hidden;width:min(520px,100%)}.cs-upd-head{display:flex;flex-direction:column;gap:10px;padding:22px 24px 16px;positi\
on:relative}
.cs-upd-head h2{font-size:30px;padding-right:24px}.cs-upd-head h2 span{color:var(--ui-accent)}.cs-upd-ver{align-items:center;color:var(--ui-text-secondary);display:flex;font:700 11px ${Q};gap:8px;
letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui-text-primary);padding:3px 7px}.cs-upd-x{appearance:none;background:non\
e;
border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-upd-notes,.cs-upd-body{border-top:1px solid var(--ui-stroke\
-secondary);
display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin\
:0}
.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top:1px dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10p\
x}
.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${Q};letter-spacing:.08em}.cs-upd-relh span{color:var(--ui-text-tertiary);font:11px ${Q}}.cs-upd-grp{display:flex;flex-direction:column;
gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${Q};letter-spacing:.14em;padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,va\
r(--ui-accent)
16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-mix(in srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:colu\
mn;
gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center\
;
border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px 24px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-it\
ems:center;
color:var(--ui-green);display:flex;font:700 11px ${Q};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{
background:var(--ui-accent);display:block;height:100%;transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:va\
r(--ui-text-primary);
display:flex;font-size:13px;gap:8px;line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px solid va\
r(--ui-stroke-secondary);
display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:flex;font-size:13.5px;gap:10px}.cs-\
upd-steps
li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text-secondary)}.cs-upd-steps li[data-state=\
done]>
:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:11.5px/1.5 ${Q};margin:0;max-height\
:160px;
overflow:auto;padding:8px 10px;white-space:pre-wrap}.cs-upd-chip[data-phase=idle]{background:transparent;box-shadow:none;gap:10px;padding:8px 5px}.cs-upd-chip[data-phase=idle]>i{background:var(--ui-gr\
een);
height:7px;width:7px;box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 18%,transparent)}.cs-upd-chip[data-phase=idle]:hover{color:var(--ui-green)}.cs-upd-sunset{background:color-mix(in srgb,var(-\
-ui-accent)
28%,black);color:color-mix(in srgb,var(--ui-accent) 9%,white);isolation:isolate;overflow:hidden;padding-block:24px}.cs-upd-sunset .cs-eyebrow,.cs-upd-sunset .cs-upd-ver,.cs-upd-sunset .cs-upd-x{color:\
color-mix(in
srgb,var(--ui-accent) 30%,white)}.cs-upd-sunset h2{color:inherit;font-size:clamp(21px,5.6cqi,31px)}.cs-upd-sunset h2 span{color:color-mix(in srgb,var(--ui-accent) 70%,white)}.cs-upd-sunset .cs-upd-ver\

b{background:color-mix(in srgb,var(--ui-accent) 48%,black);color:color-mix(in srgb,var(--ui-accent) 17%,white)}.cs-upd-scene{height:100%;right:0;bottom:0;position:absolute;z-index:-1;mask-image:linear\
-gradient(to
right,transparent 10%,black 56%)}.cs-upd-scroll{min-height:0;overflow:auto;overscroll-behavior:contain}.cs-upd-highlights{display:grid;padding:20px 24px;gap:13px}.cs-upd-highlight{display:flex;align-i\
tems:center;
gap:12px;font-size:14px;line-height:1.4;overflow-wrap:anywhere}.cs-upd-highlight>span{display:grid;place-items:center;flex:none;width:30px;height:30px;border-radius:6px;color:var(--ui-accent);backgrou\
nd:color-mix(in
srgb,var(--ui-accent) 12%,transparent)}.cs-upd-scroll summary{border-top:1px solid var(--ui-stroke-secondary);display:flex;align-items:center;justify-content:space-between;cursor:pointer;padding:13px \
24px;
font-weight:600;color:var(--ui-accent)}.cs-upd-scroll details[open] summary>:last-child{transform:rotate(180deg)}.cs-upd-foot button{min-height:32px}@container (max-width: 490px){.cs-upd-scene{right:-\
46px;
opacity:.7}.cs-upd-scrim{padding:12px}}`;var Yl=30*6e4,wS=5e3,vS=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function kS(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
kS,"queuedSentence");function fp({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let l=ze(),c=t.data?.plugin?.installed_in??null,d=c&&!c.linked?c.profile??null:null,
u=t.data?.plugin?.version??null,p=ue(),m={connectionId:p.connectionId??"local",profile:d},h=[$,"plugin-update",d,m.connectionId],g=ve({queryKey:h,queryFn:s(async()=>{let fe=await Wo(c,p);return fe?{target:fe,
row:await ta(fe)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:Yl,staleTime:Yl/2,refetchOnWindowFocus:!1,retry:!1}),[b,y]=R({phase:"idle",step:0}),x=!!t.data?.restart_needed,S=n&&
!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,v=g.data?.target??null,A=g.data?.row??null,w=n&&d&&v&&!x&&!g.isError?tp(A,u):null,k=!!(w&&!w.latest),E=ve({queryKey:[$,"releases",k],queryFn:s(async()=>(await Zt(
gh,{tags:k},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!w||b.phase==="done"),refetchInterval:Yl,staleTime:Yl/2,refetchOnWindowFocus:!1,retry:!1}),N=E.data?.ok?E.data.releases:[],C=w?.latest??(k?gr(N.find(
fe=>fe.sha===w.revision)?.version):null),K=!!w&&(!C||hr(C,u)),B=ep(N,u,C),z=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:T,setOpen:P,later:M,show:U,hide:G,initializedHere:O}=Zg(
{ctx:e,scope:m,version:u,stale:x,state:b,setState:y,settled:S,studioExists:z,status:t.data,resolving:k&&E.isFetching&&!E.data,offer:K?w:null,latest:C}),j=I(!1),H=I({tried:!1,after:-1}),W=S&&O&&x,le=K&&
b.phase==="idle"&&(T||!!b.queued)||b.phase==="partial"||W,Y=ve({queryKey:[$,"update-busy",m.connectionId],queryFn:s(async()=>Yt(await zs(z)),"queryFn"),enabled:n&&le,refetchInterval:wS,retry:!1}),V=b.
raced&&(Y.dataUpdatedAt??0)>b.racedAt,ne=!V&&b.raced||(Array.isArray(Y.data)?Y.data:[]);_(()=>{V&&y(fe=>({...fe,raced:void 0,racedAt:void 0}))},[V]);let Z=s(fe=>r?vS(fe):o||(ne.length?zn(ne,fe):null),
"blockedFor"),ee=Z("update"),ge=s(async(fe={options:{},offer:w,owner:p,profile:d})=>{if(j.current||!v)return;let he=qe(e,Nt),xe=!!he,{options:ie}=fe;if(fe.owner!==ue()||fe.profile!==d||!xe&&!na(fe.offer,
w)){y({phase:"idle",step:0}),G();return}if(U(),!$l(he,m)){y({phase:"failed",step:0,error:"Another Hermes installation has an unfinished update."});return}if(ee){o||y(Ue=>({...Ue,queued:fe}));return}j.
current=!0,Bn(!0),y({phase:"updating",step:0});let ae,Ne;try{let Ue=null;try{Ue=await zs(z)}catch(_e){ae={kind:"failed",error:`Could not reach the hermretro profile (${String(_e?.message??_e)})`}}ae??=
await ra({install:v,studio:Ue,options:ie,expected:fe.offer,root:t.data?.plugin?.root,owner:p,pending:he,version:u,busy:s(()=>Yt(Ue),"busy"),confirmInstallIdle:i,onStep:s(_e=>y(te=>({...te,step:_e})),"\
onStep"),onWaiting:s(_e=>y(te=>({...te,waiting:_e})),"onWaiting"),mark:s(_e=>Te(e,Nt,{...m,..._e,at:Date.now()}),"mark"),refused:s(()=>Te(e,Nt,null),"refused"),remember:s(_e=>{Ne={..._e,from:he?.from??
u,root:t.data?.plugin?.root},Un(e,m,Ne)&&Te(e,Nt,null)},"remember")})}finally{j.current=!1,Bn(!1)}if(p!==ue())return;if(ae.kind==="changed"){l.setQueryData(h,{target:v,row:ae.row}),y({phase:"idle",step:0}),
G();return}l.invalidateQueries({queryKey:[$]}),ae.kind==="partial"||qe(e,Nt)&&["failed","blocked"].includes(ae.kind)?(Te(e,Nt,{...qe(e,Nt),at:Date.now(),error:ae.error??null}),y({phase:"partial",step:0,
error:ae.error??null})):ae.kind==="updated"?y({phase:"verify",step:2,marker:Ne}):ae.kind==="current"?(y({phase:"idle",step:0}),M(),F.notify({kind:"success",message:"hermretro is already up to date."})):
ae.kind==="busy"?y(Ue=>({phase:xe?"partial":"idle",step:0,error:xe?Ue.error??null:null,queued:xe?!1:fe,raced:ae.chats,racedAt:Y.dataUpdatedAt??0})):ae.kind==="review"?y({phase:"review",step:0,review:ae,
attempt:fe}):y({phase:"failed",step:0,error:ae.error,attempt:fe})},"start"),de=s(async()=>{if(j.current)return;j.current=!0,Bn(!0),y({phase:"updating",step:1});let fe;try{let he=null;try{let ie=ue();he=
await zs(z)??{...ie.discovery.selection,owner:ie}}catch(ie){fe={kind:"failed",error:`Could not reach the hermretro profile (${String(ie?.message??ie)})`}}let xe=await Wo(c,p);if(!fe&&!xe&&d&&d!==Ae&&(fe=
{kind:"failed",error:`Could not reach the ${d} profile, where hermretro is installed`}),!fe&&xe&&t.data?.plugin?.root)try{await rp(xe,he,t.data.plugin.root)}catch(ie){fe={kind:"failed",error:String(ie.
message??ie)}}fe??=await oa({install:xe,studio:he,busy:s(()=>Yt(he),"busy"),confirmInstallIdle:i})}finally{j.current=!1,Bn(!1)}if(p===ue()){if(fe.kind==="busy")H.current={tried:!1,after:Date.now()},y(
{phase:"idle",step:0});else if(fe.kind==="failed")y({phase:"partial",step:0,error:fe.error,reloadOnly:!0});else{let he={result:"updated",external:!0,restart:fe.kind==="restart",gateway:Ae,from:u,at:Date.
now(),root:t.data?.plugin?.root};Un(e,m,he),y({phase:"verify",step:2,marker:he})}l.invalidateQueries({queryKey:[$]})}},"reload"),L=W&&["idle","failed"].includes(b.phase)&&Array.isArray(Y.data)&&(Y.dataUpdatedAt??
0)>H.current.after&&!Z("reload");_(()=>{S&&O&&!x&&(H.current={tried:!1,after:-1})},[S,O,x]),_(()=>{L&&!H.current.tried&&!j.current&&(H.current={...H.current,tried:!0},de())},[L]),_(()=>{let fe=b.queued||
b.attempt;fe&&(!na(fe.offer,w)||fe.owner!==p||fe.profile!==d)?(y({phase:"idle",step:0}),G()):b.queued&&b.phase==="idle"&&!ee&&!j.current&&ge(b.queued)},[b.queued,b.attempt,b.phase,p,d,ee,w?.revision,w?.
source,w?.latest]);let X=s(async()=>{if(!(j.current||ee)){j.current=!0,Bn(!0),y({...b,restarting:!0});try{let fe=await Xg(p,b.gateway,z,i);if(p!==ue())return;fe?(l.invalidateQueries({queryKey:[$]}),y(
{phase:"verify",step:2,marker:b.marker})):y(b)}catch(fe){p===ue()&&y({...b,restartError:String(fe.message??fe)})}finally{j.current=!1,Bn(!1)}}},"restart"),oe=s(()=>{G(),e.runAction?.("nav.commandPalet\
te")?.ok||F.navigate(Eo)},"commands"),Ke=b.phase==="verify"?"updating":b.phase,Se=b.activated??u;return{visible:Ke!=="idle"||O&&K,ready:K,external:b.external,from:b.from,checked:!!A,linked:!!c?.linked,
phase:Ke,step:b.step,blocked:b.queued&&ee&&!o?kS(ne,r):ee,queued:!!b.queued,queueable:!o,waiting:b.waiting??null,error:b.error??null,uncertain:Ke==="partial"&&!b.reloadOnly&&!qe(e,Nt)?.confirmed,review:b.
review??null,version:Se,latest:C,notes:B,installedNotes:b.from?ep(N,b.from,Se):N.filter(fe=>fe.version===Se),restartFor:b.restartFor,gateway:b.gateway,restarting:b.restarting,restartError:b.restartError,
restart:sp(p,b.gateway)?X:null,commands:typeof e.runAction=="function"?oe:null,recheck:s(()=>y({phase:"verify",marker:b.marker,step:2}),"recheck"),open:T,setOpen:P,start:s(()=>{ge()},"start"),canFinish:S&&
O&&(b.reloadOnly||!!v),finish:s(()=>{b.reloadOnly?de():ge()},"finish"),agree:s(()=>{ge({...b.attempt,options:b.review.retry})},"agree"),cancel:s(()=>{y({phase:"idle",step:0}),!b.attempt||na(b.attempt.
offer,w)?M():G()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(wn.releases)},"whatsNew"),openPlugins:s(()=>{G(),F.navigate(Eo)},"openPlugins")}}s(fp,"usePluginUpdate");function mp(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(mp,"containTab");function Ho({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=I(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),mp(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:f("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?f("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(Ho,"Opt\
ionsDialog");var to="Restart Hermes to load the updated plugin.";function AS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(AS,"requireAnswer");function nt({owner:e,route:t,revision:n}){return e===ue()&&sn(e,t,n)}s(nt,"bindingCurrent");function br(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(br,"repairable");async function rb(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>nt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await yt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(rb,"readAt");async function at(e,t,n,r){return AS(await rb(
e,t,n,r))}s(at,"requestAt");async function Us(e){return!!(await at(e,vt,{sync:!1,restart_only:!0})).restart_needed}s(Us,"restartNeeded");function SS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=ut();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Mo(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return at(l,Dn,{},5e3).then(c=>!nt(
l)||i!==ut()||i.selection?.route!==o||r!==dt.get()||!Mo({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(SS,"returningProbe");function ob(e,t,n){let{owner:r,route:o}=e,i=lt(o)??n.profile?.name??
r.profile,l=t.find(c=>c.connectionId===(r.connectionId??"local")&&c.targetProfile===i&&c.profile===(o?.profile??r.profile));return{...e,activationRoute:l,data:{state:"legacy",status:n}}}s(ob,"legacy");
async function aa(e,t){let n=await ES(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await at(n,vt,{sync:!1}),o=typeof F.profileRoutes=="function"?await F.profileRoutes():[];return ob(
n,o??[],r)}s(aa,"readFirstRun");async function ES(e,t){let n=dt.get(),r={owner:e,revision:n,route:null},o=SS(r,t),i;try{if(i=await at(r,Dn),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ee(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&nt(u)&&ut().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes=="function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(lt(p)===Ae)-+(lt(u)===Ae)),d=!1;for(let u of c){if(i&&lt(u)!==Ae)continue;let p={owner:e,revision:n,route:u},m;try{m=await at(p,Dn)}catch(h){if(Ee(h).notLoaded)
continue;throw h}if(!(i&&m.installation!==i.installation)){if(m.studio_route||!i)return{...p,data:m,stale:!m.studio_route&&lt(u)===Ae};d||=m.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...c.filter(p=>lt(p)===Ae),null,...c.filter(p=>lt(p)!==Ae)]){let p={owner:e,revision:n,route:u};try{let m=await at(p,vt,{sync:!1});if(m.plugin?.id==="hermretro")return ob(p,c,m)}catch(m){if(!Ee(m).notLoaded)
throw m}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(ES,"readBinding");async function sb(e,t=!1){let n=await aa(ue());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await rb(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(sb,"studi\
oModels");function la(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(la,"deviceSoftware");function CS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=R(!1),u="Set up Chromatic",m=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=f("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&f("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Ct(n.bytes)]}),n&&a(Ut,{ctx:e,href:wn.terms,children:"ModRetro’s terms"}),!t&&a(Ut,{ctx:e,href:wn.quickstart,children:"Firmware & activation"}),r&&n&&
f("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(Ho,{title:u,
onCancel:i,actions:m,children:h}):a(bt,{open:!0,onOpenChange:g=>{g||i()},children:f(xt,{children:[a(mt,{children:a(ht,{children:u})}),h,a(Dt,{children:m.map(({label:g,run:b,disabled:y},x)=>a(q,{size:"\
sm",variant:x?"default":"outline",disabled:y,onClick:b,children:g},x))})]})})}s(CS,"SetupDialog");function no(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=ze(),c=I(null),
[d,u]=R(null),[p,m]=R(!1),h=re(xn);_(()=>(u(null),m(!1),()=>{c.current=null}),[h]);let g=s(k=>{c.current===k&&(c.current=null,u(null),m(!1))},"finish");_(()=>{let k=c.current;!i&&k&&!k.submitted&&g(k)},
[i]);let b=s(k=>{if(c.current!==k||!nt(k.target)||(n?n.current!==k.target:pt()?.route!==k.target.route))throw new Error("The studio connection changed.")},"check"),y=s((k,E)=>{c.current===k&&(g(k),k.submitted&&
l.invalidateQueries({queryKey:an}),F.notify({kind:"error",message:tt(E,"set up your Chromatic")}))},"failed"),x=s(k=>{b(k),g(k),l.invalidateQueries({queryKey:an}),r?.(),k.ready?.(k.target)},"done"),S=s(
async(k,E)=>{if(c.current)return;let N=n?n.current:{owner:ue(),revision:dt.get(),route:pt()?.route},C={target:N,ready:E};c.current=C,m(!0);try{if(!N||!n&&N.route===void 0)throw new Error("Check the st\
udio connection.");b(C);let K=k?await at(N,vs,{action:"prepare",game:k.id}):await at(N,Jd,{action:"prepare"});b(C);let{download:B,hardware_enabled:z}=K;if(typeof z!="boolean"||B!==null&&B?.terms!==wn.
terms)throw new Error("Could not verify the Chromatic setup.");let T=!o&&!z;if(!B&&!T)return x(C);m(!1),u({task:C,download:B,enable:T})}catch(K){y(C,K)}},"start"),w=d&&a(CS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:k,download:E,enable:N}=d;if(!k.submitted){k.submitted=!0,m(!0);try{if(b(k),E){let C=await at(k.target,Jd,{action:"install",reviewed:E,acceptVendorTerms:!0},24e4);if(b(k),C.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(N&&(await at(k.target,cl,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");x(k)}catch(C){y(k,C)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:S,pending:p,dialog:w}}s(no,"u\
seDeviceSetup");function hp({ctx:e,flow:t}){let n=re(qt),r=n==="setup",o=I(null);_(()=>{n===null&&Ft("setup")},[n]),_(()=>()=>yn("setup"),[]);let i=ve({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(On,{id:Pt,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let l=r?i.data?.url??null:null,c=Ln({ctx:e,frameRef:o,frameKey:l,visible:r});return r?i.isError||i.data?.error?a(Nn,{game:So,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Rn,{ctx:e,game:So,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(pr,{onBring:s(()=>Ft("setup"),"onBring"),where:"Playing beside the chat"})}s(hp,"SetupDemo");function ca({binding:e}){let t=e?.route?.connectionId??on(),n=pe(()=>({profile:Ae,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!nt(e)?null:a(Tm,{toolset:"image_gen",profile:n},
t)}s(ca,"ImageSettings");var gp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function Vl(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):gp[e.key]&&r.length?r[(o+gp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(Vl,"moveFocus");function da(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=gp[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(da,"radioProps");var js="[role^=menuitem]";function xr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=I({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let m=i??window,h=s(b=>{t.current&&!t.current.contains(b.target)&&p.current.onClose()},"away"),g=s(b=>{b.key==="Escape"&&(c&&b.stopPropagation(),d&&b.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return m.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{m.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(xr,"useDismiss");function bp(){let[e,t]=R(!1),n=I(null),r=I(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return xr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(js))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(bp,
"usePop");var xp=s(e=>e.target.matches(js)?Vl(e,e.currentTarget,js):null,"menuKeys");var Yo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},KS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function ib(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(ib,"componentState");var ab={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function yp(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,m)=>p+(m[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Yo[u.id]).join(" + "),detail:Ct(l)+(c?" / "+Ct(c):"")+(d?" · "+Ct(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=ab[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Yo[r.id]}}s(yp,"instal\
lActivity");function NS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(NS,"statusLabel");function Ql({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[l,c]=R(""),d=I(null),{data:u,progress:p,retry:m}=e,h=Object.keys(Yo).find(E=>ib(p,E)==="failed"),g=yp(p),b=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",x=NS(e,h,b,g);xr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let S=s(async E=>{i(!0),c("");try{await E(),e.reload()}catch(N){c(N.
message)}finally{i(!1)}},"act"),v=s((E,N,C=!1)=>a("button",{type:"button",disabled:o||C,onClick:s(()=>{S(N)},"onClick"),children:E},E),"action"),A=p?.state==="cancelled",w=h&&p.run.components[h].error,
k=l||e.error||m&&(w||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):f("div",{className:"cs-fr-install",ref:d,onKeyDown:s(E=>{E.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[f("button",{className:"cs-fr-chip",type:"button","aria-label":x,"aria-expanded":n,"data-problem":!!(y||m),onClick:s(()=>r(
!n),"onClick"),children:[a(D,{name:y||m?"warning":"cloud-download",size:14}),a("span",{role:"status",children:x}),a(D,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&f("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:b??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Yo).map(([E,N])=>{let C=ib(p,E);return f(
"div",{children:[N,a("span",{"data-state":C,children:C==="running"&&ab[p.run?.components?.[E]?.activity?.stage]||KS[C]})]},E)}),k&&a("p",{role:"alert",children:k}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):m?v(h&&!A?"Retry "+Yo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),br(u)&&
v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(Ql,"InstallStatus");var lb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var cb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var Xl=[$,"install"],ua="installStartPending",db="start_admitted",RS=6e4,BS=new Set(["idle","running","done","failed","cancelled","interrupted"]),jn="The install status could not be confirmed.",pb="Th\
e game tools are being installed.";function pa(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&BS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(pa,"confirmedInstall");function qs(e){return pa(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?pb:null:jn}s(
qs,"installBlock");function Mn(e){return e.storage.get(ua,null)}s(Mn,"pendingStart");function fb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(fb,"val\
idAdmission");function ro(e,t){return fb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(ro,"sameAdmission");function wp(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(wp,"installBusy");async function ub(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await Zt(Sn,o,3e4);if(pa(i))return i;n=i}catch(o){let{message:i,
notLoaded:l}=Ee(o);n={error:i,unsupported:l}}let r=e.getQueryData(Xl);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||jn}}s(
ub,"fetchInstall");function Jl(e,t){return e&&t?.ok===!0&&ro(e.admission,t.expired_admission)}s(Jl,"expired");function vp({ctx:e,enabled:t,polling:n}){let r=ze(),o=I(!1),[i,l]=R(null),c=Mn(e),d=ve({queryKey:Xl,
queryFn:s(()=>ub(r,Mn(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let A=v?.state?v.state.data:v;return Mn(e)||A?.ok===!1||wp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&pa(d.data),p=wp(
d.data),m=c&&!Jl(c,d.data),h=i===!0||!!m&&ro(i,c.admission),g=d.isError?Ee(d.error).message:d.data?.error,b=m&&(c.error||jn)||!u&&(g||d.data&&jn)||null,y=!m&&!p&&u;return _(()=>{Jl(c,d.data)&&ro(c.admission,
Mn(e)?.admission)&&e.storage.set(ua,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||Mn(e)||Tt())return null;o.current=!0,l(!0);let v=null;try{let{data:A}=await Zt(
Sn,{action:"prepare_start"},3e4);if(A?.ok!==!0||!fb(A.admission))return{ok:!1,error:A?.error||jn};if(Mn(e)||Tt())return null;if(e.storage.set(ua,{admission:A.admission}),!ro(A.admission,Mn(e)?.admission))
return{ok:!1,error:jn};v=A.admission}catch(A){return{ok:!1,error:Ee(A).message||jn}}finally{o.current=!1,l(v)}try{let A;try{A=(await Zt(Sn,{action:db,admission:v},RS)).data}catch(E){A={error:Ee(E).message}}
let w=ro(v,A?.admission)&&pa(A,!0),k=A?.ok===!1&&(ro(v,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAVAILABLE"||A.error===`Unknown action '${db}'.`);if(!ro(v,Mn(e)?.admission))return null;
if(w){if(await r.cancelQueries({queryKey:Xl}),!ro(v,Mn(e)?.admission))return null;r.setQueryData(Xl,A)}if(w||k)e.storage.set(ua,null);else{let E=A?.error||jn;e.storage.set(ua,{admission:v,error:E}),A=
{...A,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),A}finally{l(A=>A===v?null:A)}},"start"),starting:h,unavailable:b,confirmIdle:s(async()=>{let v=Mn(e),A=await ub(r,v),w=Mn(e);return o.current||
wp(A)?pb:v&&!Jl(v,A)||w&&!Jl(w,A)?w?.error||v?.error||jn:pa(A)?null:A.error},"confirmIdle"),updateBlock:b||(u?null:jn)}}s(vp,"useInstall");async function MS(e){let{status:t}=e.data,n=lt(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==Ae)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(to);let o={profile:n,route:r,owner:e.owner},i=await oa({install:null,studio:o,busy:s(()=>Yt(o),"busy"),loadedNow:s(()=>{if(!nt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await at({...e,route:r},Sn,{action:"status"});return qs(l)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
zn(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(to)}s(MS,"activate");function mb({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async()=>{
r(!0);try{await MS(e),nt(e)&&t()}catch(c){nt(e)&&i(c.message)}finally{r(!1)}},"load");return f("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(Eo),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(mb,"LegacyGateway");function fa(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,l]=R(!1),[c,d]=R(""),u=ze(),p=I(null),m=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??on(),b=s(()=>u.invalidateQueries(
{queryKey:[$,"models",g]}),"invalidate"),y=s(()=>F.navigate(Ur("accounts",void 0,g)),"manage"),x=s(async S=>{let v={again:!1};p.current=v;let A=s(()=>p.current===v,"current");l(!0),d("");try{if(n&&!await n(
A)){v.again=!1;return}if(!h&&!S)return;let w=await sb(m,S);if(!A()||!nt(e))return;v.again||o(w),S&&b()}catch(w){A()&&!v.again&&(o(null),d(w.message))}finally{A()&&(p.current=null,v.again&&nt(e)?x(!1):
l(!1))}},"load");return Oi(!t&&h,()=>{p.current?p.current.again=!0:x(!1)}),ce(()=>(o(null),e&&x(!1),()=>{p.current=null}),[m,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:b,refresh:s(()=>x(!0),"re\
fresh")}}s(fa,"useProviderCatalog");function hb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=R(d?.provider?d:null),m=Sl(t?.providers??[],u?.provider??t?.provider),h=e.includes(m)?m:null,g=u?
h:h??e[0],b=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":b,x=g?.capabilities?.[y],S=!y||ir(x)?[]:ar(x),v=u?.effort??"",A=y&&(!v||S.some(([E])=>E===v)),w=s(
()=>{if(!A)return;let E={provider:g.slug,model:y,...v?{effort:v}:{}};p(E),n(E)},"submit"),k=s(E=>{let N=e.find(C=>C.slug===E);p({provider:E,model:N.models[0]})},"chooseProvider");return f("fieldset",{
disabled:c,children:[e.length?f(Ye,{children:[f("label",{className:"cs-fr-field",children:["Provider",f("select",{value:g?.slug??"",onChange:E=>k(E.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(E=>a("option",{value:E.slug,children:E.name||E.slug},E.slug))]})]}),g&&f("label",{className:"cs-fr-field",children:["Default model",f("select",{value:y,onChange:E=>p(
{provider:g.slug,model:E.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(E=>a("option",{value:E,children:Es(E)},E))]})]}),!!y&&(!!S.length||!A)&&
f("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...S].map(([E,N])=>a("button",{"ari\
a-pressed":E===v,onClick:()=>p({provider:g.slug,model:y,effort:E}),children:N},E))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),f("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!A,onClick:w,children:"Use for new games"})]})]})}s(hb,"ProviderDefaults");function Zl({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=R(!1),[c,d]=R(!1),[u,p]=R(""),m=!n,h=s(async k=>n&&await Us(t)?(k()&&d(!0),!1):k(),"beforeLoad"),{catalog:g,busy:b,error:y,manage:x,
invalidate:S,refresh:v}=fa(t,{paused:c,beforeLoad:h}),A=I(0);_(()=>()=>{A.current++},[t.data.session]);let w=s(async k=>{if(!nt(t))return;let E=++A.current,N=s(()=>E===A.current,"current");l(!0),p("");
try{if(r?.(k),k&&(Cl(e,k),m&&S()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!N()||!nt(t))return;o()}catch(C){N()&&(C.code==="UNKNOWN_ACTI\
ON"?d(!0):p(C.message))}finally{N()&&l(!1)}},"save");return c?a("p",{role:"alert",children:to}):f("section",{className:"cs-fr-providers",onKeyDown:k=>{k.key!=="Escape"&&k.key!=="Tab"&&k.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),b&&a("p",{role:"status",children:"Checking models…"}),a(hb,{saved:El(e),saving:i,options:Go(g),catalog:g,busy:b,
save:w,settings:m,refresh:()=>{p(""),v()},manage:x})]})}s(Zl,"ProviderPicker");var ma=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
border-bottom:1px solid var(--ui-stroke-secondary);margin-bottom:10px}.cs-fr-spec,.cs-fr-actions,.cs-fr-progress{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.cs-fr-spec{justify-content:spa\
ce-between}
.cs-fr-spec span,:is(.cs-fr,.cs-fr-providers) small{font-size:11px;color:var(--ui-text-secondary)}:is(.cs-fr,.cs-fr-providers) :is(button,select,input){font:inherit;color:var(--ui-text-primary);backgr\
ound:var(--ui-bg-secondary);
border:1px solid var(--ui-stroke-secondary);border-radius:3px}:is(.cs-fr,.cs-fr-providers) button{cursor:pointer;padding:7px 12px;font-weight:650}:is(.cs-fr,.cs-fr-providers) button:disabled{opacity:.\
52;
cursor:default}:is(.cs-fr,.cs-fr-providers) button.cs-fr-primary{background:var(--ui-accent);color:var(--ui-bg-editor)}:is(.cs-fr,.cs-fr-providers) :is(button,select,input):focus-visible{outline:2px s\
olid
var(--ui-accent);outline-offset:2px}.cs-fr-providers{min-width:0}.cs-maintenance .cs-fr-providers{margin-block:14px}:is(.cs-fr,.cs-fr-providers) select{max-width:100%;font-size:12px}:is(.cs-fr,.cs-fr-\
providers)
input{margin-top:8px;width:100%;padding:5px}.cs-fr-providers fieldset{padding:0;border:0;margin:0;min-width:0}.cs-fr-providers .cs-fr-field{display:grid;gap:6px;margin-block:15px;font-weight:600}.cs-f\
r-providers
.cs-fr-field select{width:100%;font-size:14px;padding:10px}.cs-fr-efforts{display:flex;gap:4px;flex-wrap:wrap}.cs-fr-providers .cs-fr-efforts button{padding:8px;flex:auto;font-size:12px}.cs-fr-efforts\

button[aria-pressed=true]{color:var(--ui-accent);border-color:var(--ui-accent)}.cs-fr-providers .cs-fr-actions{margin-top:14px}.cs-fr-providers .cs-fr-actions .cs-fr-primary{flex:1;min-height:38px}.cs\
-opt-body:has(.cs-fr-providers)
.cs-opt-list:empty{display:none}.cs-fr-progress{border-top:1px solid var(--ui-stroke-secondary);padding-top:12px}.cs-fr-progress div{flex:1;display:grid;grid-template-columns:1fr auto;font:12px monosp\
ace}
.cs-fr progress{grid-column:1/-1;width:100%;height:6px;accent-color:var(--ui-accent)}.cs-fr[data-scene=checking]{align-items:center;justify-content:center}@container (max-width:520px){.cs-fr-columns{g\
rid-template-columns:1fr;
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var PS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],gb={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function TS({manifest:e,blocker:t,begin:n,busy:r}){return f("div",{className:"cs-fr-intro",children:[...PS.
map(([o,i])=>f("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),f("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Ct(e.bytes,
{approx:!0})} download · ${Ct(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(TS,"Welcome");function kp({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async b=>{if(!n){r(!0),i("");try{await b(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=yp(u),m=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?f("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:ma}),a(st,{quiet:!0,children:gb.checking})]}):f("main",{className:"cs-fr","data-scene":c,style:g&&m!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,m))/100)}:
void 0,children:[a("style",{children:ma}),a(Yr,{id:"platformer"}),f("div",{className:"cs-fr-manual",children:[f("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${cb}")`}})]}),f("div",{className:"cs-fr-columns",children:[a("img",{src:lb,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(TS,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(mb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(Zl,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):f("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:gb[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),br(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&f("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&f("footer",{className:"cs-fr-progress",children:[f("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(b=>Yo[b]??b).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(m===null?"":`${m}%`)}),a("progress",{max:100,value:m??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(kp,
"FirstRunScreen");var ec="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function tc({status:e,removeTools:t}){let n=ze(),[r,o]=R("idle"),i=sa(),l=s(async()=>{if(Tt()){
F.notify({kind:"error",message:pn}),o("idle");return}o("working");try{let c=t?await t():(await Zt(Ri,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${Ct(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ee(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),gl(),n.resetQueries({queryKey:Po})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(tc,"useRemoveTools");function bb({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=tc(
{status:e,removeTools:t});return f("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?f("div",{className:"cs-row",children:[a("span",{children:ec}),a(q,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(q,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(q,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(bb,"RemoveTools");function xb(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return at(e,Dn,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(xb,"sender");function Vo({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,l]=R(!1),c=re(F.state.connectionId),d=re(F.state.profile),u=I(null),p=I(0),m=De(async()=>{let v=++p.current;try{let A=await aa(ue()),w,k;e&&A.data.completed&&A.data.studio_route&&
(w=await at(A,vt,{sync:!1}),k=await at(A,Ci)),v===p.current&&(u.current=A,n({first:A.data,data:w,report:k}),o(""))}catch(A){v===p.current&&o(A.message)}},[e]);_(()=>(u.current=null,n(null),m(),()=>{p.
current++}),[m,c,d]);let h=De((...v)=>xb(u.current)(...v),[]),g=s(async v=>{l(!0);try{await v(),await m()}catch(A){o(A.message)}finally{l(!1)}},"act"),b=De(()=>Us(u.current),[]),y=De(()=>at(u.current,
Ri,{},12e4),[]),x=De((v,A,w)=>at(u.current,v,A,w),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:m,request:h,read:x,act:g,removeTools:y,hold:s(()=>{let v=u.current;return{request:xb(
v),removeTools:s(()=>at(v,Ri,{},12e4),"removeTools")}},"hold"),restartNeeded:b}}s(Vo,"useStudioSetup");var yb=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var nc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${yb}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${Q};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${He};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${Q}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${Q};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;background:var(--ui-bg-tertiary);display:block;image\
-rendering:pixelated;
object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${Q};letter-spacing:.1em;padding:10px;text-align:center;text-transform:upp\
ercase}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Ap({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:m,request:h,act:g,removeTools:b}=Vo({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
x=no(e,{softwareOnly:!0,binding:d,refresh:m}),S=i?.data?.deps?.device_cli,v=la(S),A={data:i?.data,refetch:m},w=(i?.report?.components??[]).filter(k=>k.detected);return f("section",{className:"cs-maint\
enance",children:[a("style",{children:nc+ma}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...w.map(k=>`${k.label??k.id} ${k.detected}`)].filter(Boolean).join(" · ")}),a(q,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(q,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),br(i?.first)&&a(q,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&f("div",{children:[t?a(Zl,{ctx:e,binding:y,onDone:s(()=>{n(!1),
m()},"onDone")}):a(q,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(q,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(ca,{binding:y}),
a(bb,{status:A,removeTools:b}),f("details",{children:[a("summary",{children:"Chromatic"}),S?.state==="unsupported"?a(Yi,{tone:"warn",children:S.detail}):a(q,{disabled:c||!v.missing||x.pending,onClick:s(
()=>{x.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a(Ut,{ctx:e,href:wn.quickstart,children:"Firmware & activation"}),x.dialog]})]})]})}s(Ap,"Setu\
pSettings");var _S=new Set(["failed","cancelled","interrupted"]),wb="Restart Hermes to finish.",Ws=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),IS={state:"checking"},yr=null;function Qo(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(Qo,"canDraft");function rc(e,t){let n=!!(Qo(
e)&&e.studio_route&&e.build_ready&&!Ws(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(rc,"buildAccess");function oc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(oc,"sameOperation");function DS(e,t,n){if(Ws(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(DS,"nextDelay");function Sp(e){let t=re(F.state.gateway),n=re(dt),r=re(xn),o=re(hl),i=I(null),[l,c]=R(null),d=I(null),[u,p]=R(null),[m,h]=R(0),g=De(()=>h(T=>T+1),[]),b=De(async(T,P={},M)=>{let U=i.
current;if(!U||U.owner!==r)throw new Error("Reconnect to the current studio.");let{session:G,operation:O,snapshot:j}=U.data;return at(U,Dn,{session:G,operation:O,snapshot:j,...P,action:T},M)},[r]),y=De(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return Us(i.current)},[r]),x=I(null),S=I(null),v=I(null),A=I({}),w=I(null),k=I(null);_(()=>{let T=s(()=>{w.current=
k.current},"online"),P=s(()=>{w.current=null},"offline");return window.addEventListener("online",T),window.addEventListener("offline",P),()=>{window.removeEventListener("online",T),window.removeEventListener(
"offline",P)}},[]),_(()=>{let T=!0,P,M,U=!1,G=!1,O="",j=s(Z=>{if(T){if(Z.state==="ready"){let ee=JSON.stringify([r,n,Z.arrived??!1,Z.data]);if(ee===O)return;O=ee}else O="";p({owner:r,revision:n,tools:o,
...Z})}},"publish"),H=s(Z=>{T&&(clearTimeout(P),G=Z===3e4||Z===Bo,P=setTimeout(ne,Z))},"later"),W=s(()=>{if(T){if(document.visibilityState==="hidden"){G&&(clearTimeout(P),U=!0);return}U&&(U=!1,H(0))}},
"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",W);function le(Z){yr={owner:r,revision:n,route:i.current.route,data:Z,workspace:d.current};let ee=!!(Z.session&&x.current===
Z.session);j({data:Z,state:"ready",returning:ee?null:Nh(i.current),arrived:ee}),typeof document<"u"&&document.visibilityState==="hidden"?U=!0:H(Mo(i.current)?Bo:3e4)}s(le,"ready");async function Y(Z,ee){
let de=await b(ee?"verify_build":"verify");if(T){if(de?.studio_route&&nt(Z)&&oc(Z.data,de)&&Z.data.snapshot===de.snapshot&&!Ws(de)){if(!ee&&de.completed&&de.state==="ready"){i.current={...Z,data:de},le(
de);return}if(ee?.state==="running"&&de.build_ready&&de.state==="installing"){i.current={...Z,data:de},j({data:de,state:de.state,progress:ee,...rc(de)}),H(500);return}}H(0)}}s(Y,"verify");let V=!u&&!k.
current?yr:null;async function ne(){G=!1;let Z=V;V=null;let ee=!1,ge=!1;try{let de=M?{...M,data:await at(M,Dn)}:await aa(r,Z);if(!T)return;i.current=de,d.current=Lg(de),Fg({storage:e.storage,workspace:d.
current});let L=de.data;if(k.current={installation:L.installation,session:L.session,operation:L.operation},oc(w.current,L)||(w.current=null),M){let ae=M.data;if(de.data.installation===ae.installation&&
de.data.state===ae.state&&de.data.snapshot===ae.snapshot&&de.data.studio_route===ae.studio_route&&de.data.session===ae.session&&de.data.operation===ae.operation){j({state:"error",data:L,...rc(L),error:M.
problem||"Studio verification could not be confirmed."}),H(4e3);return}M=null}let X=L.state;if((X!=="ready"||!L.studio_route)&&(yr=null),X==="ready"&&L.studio_route){le(L);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(X)){j({data:L,state:X,shown:de}),H(4e3);return}if(!L.completed&&L.session&&L.provider_decision!=="legacy"&&(x.current=L.session),X==="recover"||X==="installing"&&
L.profile_state==="missing"){j({data:L,state:"profile"}),await b("profile"),H(0);return}if(X==="verify"||X==="connect"){if(de.stale){j({data:L,state:"error",error:wb}),H(1800);return}j({data:L,state:"\
connect"}),L.studio_route?(ee=!0,await Y(de)):H(1800);return}if(!["installing","repair"].includes(X))throw new Error("Reconnect to the updated HermRetro plugin.");X==="installing"&&L.profile_state==="\
owned"&&!L.completed&&!L.build_ready&&(L.provider_decision==="pending"||Qo(L))&&p(ae=>ae?.owner===r&&ae.revision===n&&ae.state===X&&oc(ae.data,L)&&ae.data.snapshot===L.snapshot&&ae.data.studio_route===
L.studio_route&&ae.data.provider_decision===L.provider_decision&&ae.data.image_decision===L.image_decision&&!ae.buildReady?ae:{owner:r,revision:n,state:X,data:L});let oe=(await at(de,Sn,{action:"statu\
s",progress_only:!0})).install;if(!T)return;if(!oe||typeof oe.state!="string")throw new Error("The installer could not be reached.");let Ke=oe.state==="running"||oe.elsewhere||oe.worker_left,Se=oe.state===
"interrupted"&&oe.resumable,fe=oe.state==="failed"&&oe.code==="NETWORK"&&oe.retry_network&&oc(w.current,L)&&window.navigator.onLine!==!1,he=L.admitted&&oe.run_id===L.operation&&(Se||fe),xe=X==="repair"&&
!["cancelled","interrupted"].includes(oe.state);if(!Ke&&(xe||he)&&!oe.cancel_requested_at&&!L.repair_paused&&S.current!==L.operation){w.current=null,S.current=L.operation;let ae=await b("retry_install",
{automatic:!0});S.current=ae.operation??L.operation,H(0);return}if(!Ke&&X==="installing"&&(!L.admitted||oe.run_id!==L.operation)&&(oe=(await b("install")).install,!T))return;let ie=!Ke&&(_S.has(oe.state)||
X==="repair");if(de.stale&&oe.state==="done"&&!Ke&&!ie&&!Ws(L)){j({data:L,state:"error",error:wb}),H(1500);return}if(j({data:L,state:"installing",progress:oe,retry:ie,...rc(L)}),Qo(L)&&L.image_decision===
"pending"){ge=!0,await b("skip_image"),H(0);return}if(Qo(L)&&L.studio_route&&L.build_ready===!1&&!Ws(L)&&oe.state!=="done"&&oe.run_id===L.operation&&!oe.worker_left&&v.current!==L.operation&&["gbdk","\
cli"].every(ae=>oe.run?.components?.[ae]?.state==="done")){await Y(de,oe),T&&(v.current=L.operation);return}if(ie){H(4e3);return}oe.state==="done"&&L.studio_route&&!Ws(L)&&!Ke?(ee=!0,await Y(de)):H(DS(
L,oe,A.current))}catch(de){if(de.code==="SETUP_CHANGED"||de.code==="INSTALL_IN_PROGRESS")H(1500);else if(T){yr=null,O="";let L=i.current,X=L?.owner===r&&L.revision===n?L.data:null,oe=rc(X,de.code),Ke=!ee&&
!ge&&X?.state==="installing"&&X.profile_state==="owned"&&X.provider_decision==="pending";j({state:Ke?"installing":"error",error:de.message,data:X,...oe}),ee&&(!de.answered||oe.buildReady)&&(M={...L,problem:de.
message}),(!ee||M)&&H(4e3)}}}return s(ne,"tick"),t==="open"?ne():(i.current=null,p(null)),()=>{T=!1,clearTimeout(P),typeof document<"u"&&document.removeEventListener("visibilitychange",W)}},[t,r,n,o,m,
b]);let E=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),N=!u&&yr?.owner===r&&yr.revision===n,C=E?u:N?{data:yr.data,state:"ready"}:IS,K=!E&&u?.state==="ready",B=E?i.current:null,z=N?Mo({data:yr.
data}):K&&!!u.returning;return{...C,workspace:N?yr.workspace:d.current,awaiting:z,reconciling:K,state:t==="open"||C.state==="ready"?C.state:"offline",request:b,reload:g,restartNeeded:y,binding:B,selectModel:s(
T=>c({owner:r,session:C.data.session,pick:T}),"selectModel"),setupModel:l?.owner===r&&l.session===C.data?.session?l.pick:null,read:B?(T,P,M)=>at(B,T,P,M):null,adopt:s(()=>at(C.shown,Dn,{action:"adopt",
session:C.data.session,snapshot:C.data.snapshot,adoptable:C.data.adoptable}),"adopt"),cancel:s(async()=>{let T=i.current;if(!T||C.progress?.run_id!==T.data.operation)throw new Error("This install chan\
ged.");await at(T,Sn,{action:"cancel",run_id:T.data.operation}),g()},"cancel")}}s(Sp,"useFirstRun");async function OS(e){if(Tt())throw new Error(pn);let{data:t}=await Zt(ul,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(OS,"createStudioProf\
ile");var Ep=null;function Cp(e){return Ep??=OS(e).finally(()=>{Ep=null}),Ep}s(Cp,"createStudioProfileOnce");function GS(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(GS,"nodeState");var vb={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function LS(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(LS,"toolchainState");function Kp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?GS(r.node).ok?LS(r,n):"blocked":"waiting"};return Object.keys(
vb).map(i=>({id:i,title:vb[i],state:o[i],complete:o[i]==="done"}))}s(Kp,"computeSteps");var kb={profile:"Studio profile",toolchain:"Game toolchain"};function Np({step:e}){return f("div",{className:"cs-repair",role:"status",children:[a(D,{name:"warning",size:14}),a("span",{children:`${kb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(q,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Om),"onClick"),children:"Repair"})]})}s(Np,"RepairBanner");function Rp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=I(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=I(null),m=I(!1),h=I({fetching:!1,at:0,answerAt:0});_(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),_(()=>{if(i==="running"&&(m.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,b=h.current,y=b.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),x=e.isFetching?b.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let S=!m.current&&e.verified&&e.verified===t.data.install.run_id;
m.current=!1,!S&&(!g||!x)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",b={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===b.fast&&y.pollDoctor===b.pollDoctor?y:
b)},[o?.state,l])}s(Rp,"useInstallVerification");var ha=new WeakMap;async function Ab(e){if(!e)return null;let{owner:t}=e;try{if(!await FS()&&!ha.has(t))return e;let r=Symbol();ha.set(t,r);let o=await e.afterInstall();return o?.latest()&&ha.get(t)===
r&&ha.delete(t),o}catch(n){throw ha.set(t,Symbol()),n}}s(Ab,"prepareBuildChat");async function FS(){let e=await ye(Qd,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(to):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(FS,"waitForPlugins");async function qn(e){let t=await ye(Qd,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(qn,"buildRpc");var oo=s(e=>e.key??e.path,"attachmentKey");function Bp(e,t){let n=new Set(e.map(oo));return[...e,...t.filter(r=>!n.has(oo(r)))]}s(Bp,"mergeAttachments");var Sb=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine");var ga="chromatic_present_game",Jo="chromatic_rom_build",Eb=new Set([Jo,"chromatic_web_preview"]),sc="chromatic_build_report",so="delegate_task";var ic=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Pp="async_delegation_complete",zS=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var ct=s(e=>typeof e=="string"?e:"","text"),Pn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),wr=s((e,t=220)=>{let n=ct(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function ba(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(ba,"helperStatus");var Kb=s(e=>e.status!=="working","settled");function US(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(US,"withTail");
function jS(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(jS,"activityOf");function Nb(e={},t,n=Date.now()){let r=t.payload??{},o=ct(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&Kb(i))return e;let c=t.type==="subagent.complete",d=c?ba(ct(r.status),!0):
"working",u=t.type==="subagent.tool"&&ct(r.tool_name)?{name:r.tool_name,text:wr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&wr(r.text)?{text:wr(r.
text)}:null,m=Pn(r.duration_seconds),h={id:o,parentId:ct(r.parent_id)||i?.parentId||null,depth:Pn(r.depth)??i?.depth??1,goal:ct(r.goal)||i?.goal||"",model:ct(r.model)||i?.model||null,delegationId:ct(r.
delegation_id)||i?.delegationId||null,childSession:ct(r.child_session_id)||i?.childSession||null,taskIndex:Pn(r.task_index)??i?.taskIndex??0,taskCount:Pn(r.task_count)??i?.taskCount??1,status:d,activity:jS(
i?.activity??null,t.type,u,p),tail:u?US(i?.tail??[],u):i?.tail??[],summary:c&&wr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?m:null},g={...e,[o]:h},b=Object.keys(
g);for(let y of b.slice(0,Math.max(0,b.length-60)))delete g[y];return g}s(Nb,"reduceHelpers");function Rb(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=ct(o?.subagent_id),l=r[i];
if(!i||l&&Kb(l))continue;let c=ba(ct(o.status)),d=Pn(o.started_at),u=ct(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:ct(o.parent_id)||l?.parentId||null,depth:Pn(o.depth)??l?.depth??1,goal:ct(o.goal)||l?.goal||"",model:ct(o.model)||l?.model||null,delegationId:ct(o.delegation_id)||l?.delegationId||null,childSession:ct(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(Rb,"rosterHelpers");function Cb(e,t){return{
index:Pn(e.task_index)??t,status:ba(ct(e.status)||(e.error?"failed":"completed"),!0),summary:wr(e.summary||e.error,400)||null,duration:Pn(e.duration_seconds),subagentId:ct(e.subagent_id)||null,model:ct(
e.model)||null}}s(Cb,"outcomeOf");var Mp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function Bb(e){if(!e||typeof e!="object")return null;let t=Mp(e.results),n=ct(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>wr(d,400)):[],o=Mp(e.refused).map(Cb),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>ct(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:Mp(e.units).
map(d=>({delegationId:ct(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Pn(u)!=null):[]})),results:t.map(Cb)}}s(Bb,"delegationOf");var qS={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},WS=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,$S=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function HS(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(HS,"metadataOf");function YS(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll($S)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:ba(l[2],!0),summary:wr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:ba(t,!0),summary:wr(
r,400)||null,duration:o?Number(o):null}]:[]}s(YS,"noticeTasks");function ac(e){return e?.display_kind?e.display_kind===Pp:zS.test(ct(e?.text??e?.content))}s(ac,"isHelperNotice");function lc(e,t=ct(e?.
text)||ct(e?.content)){let n=HS(e),r=ct(e?.display_text)||ct(n.display_text),o=WS.exec(r.trim()),i=YS(t),l=Pn(n.task_count)??(i.length||1),d=(Pn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?qS[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:ct(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:wr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(lc,"helperNotice");function cc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(cc,"noticesOf");function dc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(dc,"noticedTask");var VS=new Set(["added","changed","removed"]),QS=new Set(["passed","failed","not run","blocked","needs review"]),JS=100,XS=9,ZS=160,fn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),$s=s((e,t,n)=>Array.isArray(e)?e.map(r=>fn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Tp(e,t,n=null){let r=fn(e,ZS);return r?{reason:r,notVerified:$s(t,8,300),notCurrent:fn(n,300)}:null}
s(Tp,"normalizeUnfinished");function _p(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(_p,"mergeUnfinished");function Ip(e){if(!e||typeof e!="object")return null;let t=fn(e.title,60),n=fn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:fn(o?.id,XS),text:fn(o?.text,100),result:QS.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,JS);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:VS.has(o?.kind)?o.kind:"changed",text:fn(o?.text,140),asset:fn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:fn(o?.
check,80),question:fn(o?.question,140),works:fn(o?.works,32),issues:$s(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:$s(e.tested,6,100),untested:$s(e.untested,6,100),
checks:r,difficulty:fn(e.difficulty,240),notes:$s(e.notes,3,200),suggestions:$s(e.suggestions,4,60),unfinished:Tp(e.unfinished,e.notVerified)}}s(Ip,"normalizeReport");var xa=s(e=>`${e.id} · ${e.text}`,
"checkLine");function Mb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(xa)],failed:t.filter(r=>r.result==="failed").map(
xa),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${xa(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(Mb,"reportLines");var Hs=s((e,t)=>String(e??"")===sc?Ip(t):null,"rep\
ortOf");function Wn(e){if(e&&typeof e=="object")return e._multimodal?Wn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Wn,"toolResultObject");function Tb(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(Tb,"toolBuildRef");function _b(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(_b,"jsonValue");function Pb(e){let t=_b(e);return t&&typeof t=="object"?t:null}s(Pb,"callArgs");function Tn(e,t,n){let r=Pb(n);if(t==="to\
ol_call"){let o=_b(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:Pb(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(Tn,"unwrapCalls");function uc(e){let t=Wn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(uc,"toolFailed");function eE(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(eE,
"engineError");var tE=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
nE=16;function Xo(e){if(!e||typeof e!="object")return null;let t={};for(let n of tE){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,nE).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(Xo,"stepArgs");function pc(e,t,n=!0){let r=Wn(t),o=n&&e===Jo?Tb(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},c=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===sc&&i.ok===!0?
Ip(i.report):null,p=String(e??"")===ga&&i.ok===!0,m=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===so?Bb(i):null;return{error:(c(i.error)??eE(i,l))?.
slice(0,400)??null,projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...m.length?{assetPaths:m}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
Tp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(pc,"step\
Info");function vr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(vr,"withInfo");var fc=be(null),Dp=s(()=>fc.get(),"buildShowing"),io=be({});function Vs(e,t){let n=io.get();io.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Vs,"injectBuildDraft");var We=be({}),mc=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.lost?.length),"buildChatIdle"),ao=be(new Set),mn=new Map,ya=s(e=>mn.has(e),"isBuildSession"),Ys=new Map,Ib=["message.start","message.delta","message.interim",
"message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","clarify.request","approva\
l.settled","clarify.settled","error","session.replay_gap","session.info",...ic],Qs=be(null),Op=s((e,{key:t,id:n,origin:r})=>Qs.set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),hc=s(()=>Qs.set(null),
"closeHelperPanel"),Db=s(()=>typeof Zn=="function"?Zn():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Gp(){let e=pt()?.route;if(!e||
typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??on(),lt(e)??"default"]),n=Ys.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(e,{spawnPriority:"\
foreground"})).catch(o=>{Ys.get(t)===r&&Ys.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ee(o).message)});Ys.set(t,r),await r}s(Gp,"retainChatRoute");function gc(e){
return{...e,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(gc,"detachedChat");function Ob(){for(let n of Ys.values())n.then(r=>r?.()).catch(
()=>{});Ys.clear(),mn.clear();let e=We.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=gc(o);We.set(n)}}s(Ob,"releaseBuildChats");async function ft(e,t={},n){
let r=pt();if(!r)throw new Gn;return yt(r.route,e,t,n,{spawnPriority:"foreground"})}s(ft,"chatRequest");function Gb(e=[]){let t=new Set(e);for(let[n,r]of mn)t.has(r)&&mn.delete(n);for(let n of t)We.get()[n]&&
$e(n,r=>({...gc(r),busy:!1,missing:!0,deleted:!0}))}s(Gb,"forgetDeletedChats");function $e(e,t){let n=We.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&We.set({...n,[e]:o})}s($e,"\
patchChat");function Lb(e,t){return mu(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Al.has(e?.provider)?{fast:e.fast}:
{}}}s(Lb,"newChatChoice");var Fb=new Map;async function bc(e,t){let n=We.get()[e];return n?.runtime?($e(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:kr(e)):{ok:!1}}s(bc,"pic\
kBuildModel");async function kr(e,{confirmed:t=!1}={}){let n=We.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};$e(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ft(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return $e(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};$e(e,c=>vr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ft("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),$e(e,l=>vr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ft("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),$e(e,l=>vr(l,{fast:o}))),$e(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,m=c&&c!==r?c:null;return m?{...p,heldPick:m}:p});let i=We.get()[e];return i?.
heldPick&&!i.busy&&kr(e),{ok:!0}}catch(o){let{message:i}=Ee(o);return Fb.set(e,Date.now()),$e(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(kr,"applyBuildPick");async function zb(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=We.get()[e];if((Fb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await kr(e)}return{ok:!0}}s(zb,"settleBuildPick");function Ub(e){$e(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(Ub,"cancelBuildPick");var rE=200;function oE(e){let t=cc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===so&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!dc(t,
o,i)))}))}s(oE,"helpersMayRun");async function jb(e){let t=We.get()[e];if(!(!t?.runtime||!oE(t.items??[])))try{let n=await ft("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&$e(e,
r=>({...r,helpers:Rb(r.helpers,n.subagents)}))}catch{}}s(jb,"refreshHelpers");async function xc(e,t){let n=We.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ft("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ee(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(xc,"stopHelpers");async function qb(e,t,n=null){let r=We.get()[e]?.runtime;return r?ft("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:rE,...n?{cursor:n}:{}}):
null}s(qb,"readHelperTranscript");var sE=new Set(["signature","projection","data","type"]);function Lp(e,t){if(Array.isArray(e))e.forEach(n=>Lp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))sE.has(n)||Lp(r,t)}}s(Lp,"nestedReasoning");function iE(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),Lp(o,r);return n.join(`

`)}s(iE,"detailsText");function Wb(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(Wb,"displayRows");function $b(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??iE(n?.reasoning_details)}s($b,"storedThough\
t");function Fp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(Fp,"settledThoughts");function Hb({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(Hb,"thoughtBeforeWords");function aE(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(aE,"messageText");function lE(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(lE,"matchingStep");function Ar(e,t=!1,n=null,r=!1,o=!1){let i=[],l=Wb(n),c=new Map,d=!1,u=null,p=0,m=0,h=null,g=r?new Map:null,b=s(()=>{if(d){let x=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:x,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((x,S,v,A,w)=>{let k={id:`history-${p++}`,gatewayId:x.
id,name:x.name,args:Xo(x.args),report:Hs(x.name,x.args),state:x.name===Jo?"unknown":"done",startedAt:S},E=i[i.length-1];return r&&Object.assign(k,{sent:x.args,call:`${A}:${v}`,member:w}),E?.kind==="to\
ols"?E.tools.push(k):i.push({kind:"tools",tools:[k]}),k},"addTool");for(let x of Array.isArray(e)?e:[]){if(!x||x.display_kind==="hidden")continue;let S=aE(x),v=Number.isFinite(x.timestamp)&&x.timestamp>
0?x.timestamp:null,A=v===null?null:v*1e3;if(x.role==="user"){if(!S.trim())continue;if(ac({...x,text:S})){let k=lc(x,S);b(),i.push({kind:"user",text:k.title,at:A,notice:k});continue}let w=x.display_kind===
"steer";w||b(),i.push({kind:"user",text:S,at:A,followup:w})}else if(x.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++m,at:A,took:A&&h?(A-h)/1e3:null});let w=$b(x,l);w&&i.push({kind:"thought",
open:!1,held:!0,text:w,at:A}),S.trim()&&i.push({kind:"assistant",open:!1,text:S,at:A});for(let k of Array.isArray(x.tool_calls)?x.tool_calls:[]){let E=k?.id??null,N=k?.function?.name??k?.name,C=g?.get(
E)??0,K=Tn(E,N,k?.function?.arguments??k?.args).map((B,z)=>y(B,A,E,C,z));g?.set(E,C+1),E&&c.set(E,{name:N,steps:K,finished:new Set})}}else if(x.role==="tool"){d=!0;let w=x.tool_call_id??null,k=x.name??
x.tool_name,E=c.get(w),N=Tn(w,k,x.args),C=S||x.content,K=Wn(C),B=uc({result:K}),z=N.length===1&&(!E||E.steps.length===1),T=E?.name==="tool_call"&&N.length===1&&["tool_call","tool"].includes(N[0].name),
P;T&&(z||B)?P=E.steps.filter(M=>!E.finished.has(M)):P=N.map((M,U)=>{let G=lE(E,M,U,N.length)??y(M,A,w,(g?.get(w)??0)-1);return G.args=G.args??Xo(M.args),r&&(G.sent=G.sent??M.args),G});for(let M of P)M.
finishedAt=A,A&&M.startedAt&&(M.duration=Math.max(0,(A-M.startedAt)/1e3)),z&&typeof w=="string"&&v!==null&&(M.resultCall={id:w,timestamp:v}),C&&(r&&(M.returned=C),M.info=pc(M.name,C,z)??M.info,B?M.state=
"failed":M.state==="unknown"&&(M.info?.buildRef||K?.ok===!0||K?.structuredContent?.success===!0)&&(M.state="done")),E?.steps.includes(M)&&E.finished.add(M);E&&(T||E.finished.size===E.steps.length)&&c.
delete(w)}A&&(u=A),o&&(h=A)}if(t)for(let[x,{steps:S,finished:v}]of c)for(let A of S.filter(w=>!v.has(w)))Object.assign(A,{state:"running",callId:x,turn:null});else b();return i}s(Ar,"historyItems");async function yc(e,t){let n=await ye(ih,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(yc,"requestBuildSnapshots");function wc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(wc,"snapshotFor");var cE=400;async function Yb(e){let t=(await ft("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(Yb,"thoughtsShown");async function dE(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Jo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await yc(t,e).catch(()=>!1);return new Set(
r.filter(i=>wc(i,o)))}s(dE,"confirmedBuilds");function Vb(e,t,n,r){return[r.some(o=>o.held)?Yb(n).then(o=>({shown:o,confirmed:new Set})):null,dE(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(Vb,"historyAnswers");function Qb(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=We.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,cE);Promise.all(t).then(r)})}s(Qb,"answersSo\
on");function Jb(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:Fp(r,t)}s(
Jb,"answered");async function Xb(e,t){if(!We.get()[e]?.items.some(r=>r.held))return;let n=await Yb(t);n!==null&&$e(e,r=>({...r,items:Fp(r.items,n)}))}s(Xb,"settleThoughts");var Js=s(e=>e.items[e.items.length-1],"lastItem");function vc(e){let t=Js(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(vc,"closeThought");function gt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:vc(e)}s(gt,"sealText");function uE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...vc(
e),reply:{text:t,at:n}}}s(uE,"holdWords");function pE(e,t,n){let r=Js(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=gt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(pE,"appendThought");function zp(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(zp,"updateTool");function Zo(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(Zo,"touched");function fE(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===so&&r.state==="running"))return!0}return!1}s(fE,"waitsOnHelpers");function wa(e,t){
return e.activity===t?e:{...e,activity:t}}s(wa,"withActivity");function Xs(e,t,n=Date.now()){let r=gt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(Xs,"endTurn");function kc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(kc,"lostTurns");function Zb(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>ac(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(Zb,"queuedTurns");var Up=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function ex(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&Js(e)?.kind==="end"&&!e.reply))return e;if(ic.includes(t.type)){let i=Nb(e.helpers,t,o);return i===e.helpers?e:fE(e)?Zo({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||Js(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Pp){let d=lc(n);e={...gt(e),items:[...gt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...gt(e),items:[...gt(e).items,d],queued:c}}return{...gt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return gt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?Zo(wa({...uE(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?Zo(wa(i?pE(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?Zo({...e,items:Hb(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?Zo(wa(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?wa(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?gt(e):{...gt(e),items:[...gt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?Zo(wa(gt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&zp(e,n.tool_id,u=>u)!==
e)return e;let i=gt(e),l=Tn(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Xo(u.args),report:Hs(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=Js(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return Zo(zp(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=Tn(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=s(u=>({...u,args:u.args??Xo(n.args),report:u.report??Hs(u.name,i[0]?.args),state:uc(n)?"failed":"done",summary:n.summary??null,finishedAt:o,duration:typeof n.
duration_s=="number"?n.duration_s:u.startedAt?(o-u.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:pc(u.name,n.result,(u.gatewayId??u.id)===n.tool_id||!n.tool_id&&i.length===
1),progress:null}),"done"),c=zp(e,n.tool_id,l);return{...c!==e?c:{...gt(e),items:[...gt(e).items,{kind:"tools",tools:i.map(u=>l({id:u.id,name:u.name,args:Xo(u.args),report:Hs(u.name,u.args)}))}]},activity:e.
busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&Js(e)?.kind==="end"&&!e.reply)return e;let i=gt(e),l=typeof n.text=="string"?n.text:"";l&&!n.response_reused&&!(e.turnText>
0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&(i={...i,items:[...i.items,{kind:"error",
text:String(c)}]}),Xs(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??null;return i&&e.items.some(l=>l.requestId===
i)?e:{...gt(e),waiting:!0,lastEventAt:o,items:[...gt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval.settled":case"clarify.settled":{let i=n.request_id??
n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&!c.answered)}}case"session.info":{let i=vr(e,n);if(!Array.
isArray(n.pending))return i;let l=kc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,m)=>p.id!==c[m].id)?{...i,lost:l}:i;return l.length&&u.busy&&n.running===!1?{...gt(u),busy:!1,waiting:!1,activity:null,
turnStartedAt:null}:u}case"error":{let i={...gt(e),items:[...gt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};return e.busy?Xs(i,"error",o):{...i,busy:!1,waiting:!1}}default:
return e}}s(ex,"reduceChat");var Sr=null;function tx(){Sr??=new Map}s(tx,"startPromptChecks");function nx(){for(let e of Sr.values())clearTimeout(e);Sr=null}s(nx,"stopPromptChecks");function mE(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(mE,"toolRunning");function hE(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?gt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(hE,"mergeOpenRequests");async function gE(e,t){
if(Sr!==t)return;t.delete(e);let n=We.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ft("session.resume",{session_id:e,omit_messages:!0});if(Sr!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));$e(e,i=>{let l=hE(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
Xs(l,"complete"):l}),Sr===t&&!We.get()[e]?.busy&&We.get()[e]?.heldPick&&kr(e)}catch{if(Sr!==t)return;$e(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Sr===t&&We.get()[e]?.busy&&Zs(e,mE(We.get()[e])?
2500:4e3)}}s(gE,"checkOpenRequests");function Zs(e,t=1200){let n=Sr;n&&!n.has(e)&&n.set(e,setTimeout(()=>{gE(e,n)},t))}s(Zs,"schedulePromptCheck");var va={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function Ac(e,t){let n=We.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=Symbol(),o=s(()=>We.get()[e]?.openId===r,"active");$e(e,i=>({...i,game:t,openId:r,opening:!0,failure:null}));
try{if(await Gp(),!o())return;let i=await ft("session.resume",{session_id:e,display_projection:!0},6e4);if(!o())return;let l=i?.session_id;l&&mn.set(l,e);let c=typeof i?.running=="boolean"?i.running:!!We.
get()[e]?.busy,d=i?.pending??i?.info?.pending_submissions,u=Date.now(),p=Ar(i?.messages,c,i?.display_messages),m=!c&&!n?.items?.length;if($e(e,g=>({...vr(g,i?.info),runtime:l,opening:m,unsettled:m,items:g.
failedTurn?[...p,...g.failedTurn]:p,reply:null,queued:Zb(d,u),lost:kc(d),lostFailure:null,missing:!1,busy:c,turn:null,activity:c?g.activity??"thinking":null,turnStartedAt:c?g.turnStartedAt??Date.now():
null,lastEventAt:Date.now(),unreachable:0})),!o())return;l&&c&&Zs(e),jb(e);let h=Vb(e,t,l,p);for(let g of h)g.then(b=>{o()&&$e(e,y=>({...y,items:Jb(y.items,b)}))});if(m){if(await Qb(e,h),!o())return;$e(
e,g=>({...g,opening:!1,unsettled:!1}))}}catch(i){if(!o())return;let{message:l}=Ee(i),c=i?.code===4007||/^session not found$/i.test(l.trim());$e(e,d=>({...d,opening:!1,unsettled:!1,failure:l,missing:c}))}}
s(Ac,"openBuildChat");async function ka(e){if(!We.get()[e]?.opening){for(let[n,r]of mn)r===e&&mn.delete(n);$e(e,gc),await Ac(e)}}s(ka,"reopenBuildChat");async function jp(e,t,n){await Gp();let r=await Ab(
n);if(Tt())throw new Error(pn);let o=Lb(t,r),i=await ft("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error("H\
ermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.provider!==
o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return mn.set(c,l),$e(l,u=>({...vr(u,d),runtime:c,title:e,items:[]})),
l}s(jp,"createBuildChat");async function es(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,onAccepted:c}={}){if(Tt())return F.notify({kind:"warning",message:pn}),!1;if(!We.get()[e]?.
runtime&&(await Ac(e),Tt()))return F.notify({kind:"warning",message:pn}),!1;let d=We.get()[e],u=d?.runtime&&!d.busy&&d.heldPick?await zb(e):{ok:!0},p=We.get()[e];if(i&&(p?.assetChange!==i||!mc(p)))return!1;
let m=Date.now(),h=!!p?.runtime,g=!!p?.lost?.length,b=!!p?.busy||g,y=Db(),x={kind:"user",text:n,at:m,submission:y,followup:!!p?.busy,...i?{assetChange:i}:{},...p?.info?.model?{model:p.info.model,effort:p.
info.effort??""}:{},...r.length?{attachments:r}:{}};$e(e,v=>({...v,busy:h&&!g,activity:h&&!g?"thinking":v.activity,turnStartedAt:h&&!g?v.busy&&v.turnStartedAt?v.turnStartedAt:m:v.turnStartedAt,lastEventAt:m,
failedTurn:null,items:[...vc(v).items,x]})),c?.();function S(v){let A={kind:"error",text:v};l||(A.resend={text:t,shown:n,attachments:r}),$e(e,w=>{let k=Xs({...w,items:[...w.items,A]},"error");return{...k,
failedTurn:[{...x,followup:!1},A,k.items.at(-1)]}})}if(s(S,"failed"),!p?.runtime)return S("This conversation could not be opened, so the message was not sent."),!o;if(!u.ok)return S("The model change \
did not go through, so the message was not sent."),!o;Zs(e);try{let v=r.length?`${r.map(Sb).join(`
`)}
${t}`:t,A=await ft("prompt.submit",{session_id:p.runtime,submission_id:y,text:v});b&&(A?.status==="queued"||A?.status==="streaming")&&$e(e,w=>{let k=w.items.findIndex(B=>B.submission===y);if(k===-1)return w;
let E={...w.items[k],followup:!1},N=w.items.filter(B=>B.submission!==y);if(A.status==="queued")return{...w,items:N,queued:[...w.queued??[],E]};let C=N.findIndex((B,z)=>z>=k&&B.kind==="end"),K=C===-1?k:
C+1;return{...w,items:[...N.slice(0,K),E,...N.slice(K)]}})}catch(v){let{message:A}=Ee(v);return S(A),/not.?found|4007|unknown session/i.test(A)&&ka(e),!o}return!0}s(es,"sendBuildChat");async function qp(e){
let t=We.get()[e];t?.runtime&&await ft("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(qp,"stopBuildChat");async function rx(e){let t=We.get()[e];if(!(!t?.runtime||t.resuming)){if(Tt()){F.
notify({kind:"warning",message:pn});return}$e(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ft("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??
n?.info?.pending_submissions??[];for(let l of kc(o)){if(Tt()){$e(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:pn});return}await ft("prompt.resolve_unknown",{session_id:r,admission_id:l.
id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");$e(e,l=>({...l,lost:[],resuming:!1})),i||await es(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Conti\
nue")}catch(n){$e(e,r=>({...r,resuming:!1,lostFailure:Ee(n).message}))}}}s(rx,"resumeBuildChat");async function Wp(e,t,n){let r=We.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&
t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ft("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!Ee(l).notLoaded)throw l;if((await ft(
"request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ft("approval.resp\
ond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ft("cla\
rify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[va[n]??n]:Object.
values(n??{}).map(d=>String(d??"skipped"));$e(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",
message:`Could not answer Hermes: ${Ee(l).message}`})}}s(Wp,"answerBuildPrompt");function $n(e){let t=pt();t&&typeof F.openSession=="function"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(
n=>F.notify({kind:"error",message:`Could not open the chat: ${Ee(n).message}`}))}s($n,"openInFullChat");var $p=s(e=>mc(e)&&!e.assetChange,"canSendAssetChange");async function ox(e,t,n,r){if(!$p(We.get()[e]))return!1;let o={path:r[0].path,text:n};$e(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=We.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&jl(o.path),$e(e,m=>({...m,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=We.
listen(d);try{return c=await es(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(ox,"sendAssetChange");async function sx(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await ye(sh,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ee(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ee(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(sx,"restoreProjectBuild");function ix({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?f("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ts,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",f("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(ix,"BuildPill");var bE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function ax({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=R(!1),[d,u]=R(null),[p,m]=R(null),[h,g]=R(!1),b=I(null);xr(l,
b,()=>c(!1),{event:"mousedown",capture:!1}),_(()=>{if(!l){m(null);return}let w=!0;return u(null),yc(n.id,r).then(k=>w&&u(k)).catch(()=>w&&u(!1)),()=>{w=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,x=[
...e].reverse().map(w=>({build:w,snapshot:wc(w,d),key:w.key})),S=x.find(({build:w,snapshot:k})=>w.state==="built"||w.state==="unknown"&&k)?.build??null,v=new Set(x.map(w=>w.snapshot?.id)),A=[];for(let w of Array.
isArray(d)?d:[]){let k=String(w.id),E=w.builds?.length||w.reason==="build"&&!w.buildRefs?.length,N=w.reason==="before-restore"||Number.isFinite(w.backup?.at),C=Number.isFinite(w.backup?.at)?w.backup.at:
w.at,K=new Date(C);(N||E&&!v.has(k))&&Number.isFinite(C)&&Number.isFinite(K.getTime())&&A.push({key:`snapshot:${k}`,snapshot:{id:k},at:C,savedAt:bE.format(K),backup:N})}return x.push(...A.sort((w,k)=>k.
at-w.at)),f("div",{className:"cs-b-swwrap",ref:b,children:[f(q,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(D,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(D,{name:"chevron-down",size:11})]}),l?f("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),x.length?a("div",{className:"cs-b-sw-list",children:x.map(({build:w,snapshot:k,key:E,savedAt:N,backup:C})=>{let K=w===
y,B=w===S,z=!w||w.state!=="failed"&&!(B&&K&&n.state!=="changed"),T=k?.id===p?.snapshot.id&&k?.buildRef===p?.snapshot.buildRef,P=w?.title??(C?"Before-restore backup":"Saved snapshot"),M=w?`build #${w.n}`:
`${P.toLowerCase()} from ${N}`,U=w?[w.endAt?Ps(w.endAt):null,w.unfinished?"unfinished":null,w.state==="failed"?"didn’t finish":w.state==="unknown"&&!k?"outcome unknown":B?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${N} · ${k.id}`:N;return f("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[w?a("span",{className:`cs-b-bn${w.state===
"failed"?" bad":K?"":" old"}`,children:`#${w.n}`}):a(D,{name:"history",size:16}),f("span",{className:"cs-col cs-grow",children:[a("b",{children:P}),a("small",{children:U})]}),p?.key===E?f("span",{className:"\
cs-b-brow-acts",children:[a(q,{"aria-label":h?"Restoring…":`Restore ${M}`,disabled:h||t||!T||!z,onClick:s(async()=>{g(!0);try{await i(k,M,w?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":w?`Restore #${w.n}`:"Restore snapshot"}),a(q,{disabled:h,onClick:s(()=>m(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):f("span",{className:"cs-b-brow-acts",children:[
w?a(q,{onClick:s(()=>{c(!1),o(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,z?a(Ot,{label:t?`Wait until ${Re} finishes`:k?`Put the game back to ${M}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(q,{disabled:t||h||!k,onClick:s(()=>m({key:E,snapshot:k}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(ax,"BuildsMenu");function Rt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Rt,"watchSize");function lx({game:e}){let[t,n]=ur(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(D,{name:e?"game":"sparkle",size:12})})}s(lx,"SwitcherThumb");function cx(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Re} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(_s[i.state]??_s.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(cx,"switcherEntries");var Hp=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Re} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),xE=s(e=>(_s[e.state]??_s.unbuilt)[1],"libraryWhen");function dx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,m]=R(!1),[h,g]=R("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),m(!0),u())},[d?.seq]);let[b,y]=R(""),[x,S]=R(null),v=I(null),A=I(null),w=e.filter(W=>W.key!==n),k=w.filter(W=>W.state?.waiting).length,E=w.filter(W=>W.state?.busy&&!W.
state?.waiting).length,N=w.some(W=>W.state?.unread),C=b.trim().toLowerCase(),K=C?t.filter(W=>W.title.toLowerCase().includes(C)):t,B=s(()=>{m(!1),g("menu"),y(""),S(null)},"close");_(()=>{if(!p)return;let W=s(
()=>[...v.current?.querySelectorAll?.(x?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),le=s(V=>{v.current&&!v.current.contains(V.target)?B():x&&!V.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),Y=s(V=>{if(V.key==="Escape")V.preventDefault(),x?S(null):h==="library"?(g("menu"),y("")):(B(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let ne=W(),Z=ne.indexOf(document.activeElement);V.preventDefault(),ne[(Z+(V.key==="ArrowDown"?1:-1)+ne.length)%ne.length]?.focus?.()}},"key");return document.addEventListener("mousedown",le),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",le),window.removeEventListener("keydown",Y)}},[p,h,!!x]),_(()=>{if(p)if(x)v.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let W=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(W.find(le=>le.
getAttribute("aria-current")==="true")??W[0])?.focus?.()}},[p,h,x?.key]);let z=s(W=>{B(),o(W)},"pick"),T=s((W,le,Y)=>{if(!W.stored)return;let V=A.current?.getBoundingClientRect?.();S({key:W.key,x:V?le-
V.left:16,y:V?Y-V.top:16})},"openMenuAt"),P=x?e.find(W=>W.key===x.key):null,M=P?f("div",{"aria-label":`${P.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(x.x,200),top:x.y},children:[
f("button",{onClick:s(()=>{B(),i(P.stored)},"onClick"),role:"menuitem",type:"button",children:[a(D,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),f("button",{className:"danger",disabled:!!P.
state?.busy,onClick:s(()=>{B(),P.pending?c(P.pending):l(P.game)},"onClick"),role:"menuitem",title:P.state?.busy?`Wait for ${Re} to finish first`:void 0,type:"button",children:[a(D,{name:"close",size:12}),
P.pending?"Discard":"Stop editing"]})]}):null,G=e.filter(W=>W.game).map(W=>W.title),O=G.length?G.length===1?`${G[0]} is already open above.`:G.length===2?`${G[0]} and ${G[1]} are already open above.`:
`${G.length} games you’re editing are already open above.`:null,j=[f("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>z("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(D,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?f("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(D,{name:"edit",size:12})}),f("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(D,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((W,le)=>f("button",{"aria-current":n===W.key?"true":void 0,className:`cs-b-game${W.
state?.waiting?" wait":""}`,onClick:s(()=>z(W.key),"onClick"),onContextMenu:s(Y=>{W.stored&&(Y.preventDefault(),T(W,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(W.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let V=Y.currentTarget.getBoundingClientRect();T(W,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(lx,{game:W.game}),
f("span",{className:"nm",children:[a("b",{children:W.title}),a("small",{children:W.sub})]}),Hp(W.state),le<9?f("span",{className:"cs-b-sw-key",children:["Ctrl ",le+1]}):null]},W.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],H=[f("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(D,{name:"chevron-left",size:13}),"Edit a game"]},"back"),f("label",{className:"cs-b-sw-search",children:[a(D,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(W=>y(W.target.value),"onChange"),onKeyDown:s(W=>{W.key==="Enter"&&K[0]&&(W.preventDefault(),z(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:b})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map(W=>f("button",{className:"cs-b-game",onClick:s(()=>z(W.id),"onClick"),role:"menuitem",type:"button",children:[a(lx,{game:W}),f("span",{className:"nm",children:[a("b",{children:W.
title}),a("small",{children:xE(W)})]}),a("span",{className:"go",children:"Start editing"})]},W.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),O?a("p",{className:"cs-b-sw-foot",children:O},"foot"):null];return f("div",{className:"cs-b-swwrap",ref:v,children:[f("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?B():m(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(D,{name:"chevr\
on-down",size:14})]}),k?a("button",{className:"cs-b-needs",onClick:s(()=>m(!0),"onClick"),title:w.filter(W=>W.state?.waiting).map(W=>W.title).join(", "),type:"button",children:`${k} needs you`}):E?f("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?f("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?H:j,M]}):null]})}s(dx,"BuildSwitcher");var Yp=126,ux=560;function yE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(yE,"shelfOrder");function wE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(wE,"labelNote");function vE(e,t,n){let r=Math.max(1,Math.floor((e+26)/Yp));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(vE,"shelfFit");function px({entries:e,others:t,onSelect:n,onAll:r}){let o=I(
null),[i,l]=R({width:5*Yp,height:ux});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let m=s(()=>l({width:Math.min(p.clientWidth-48,8*Yp),height:p.clientHeight}),
"measure");return m(),Rt(m,p)},[]);let c=yE(e);if(!c.length||i.height<ux)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,vE(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return f("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>f("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(zo,{game:p.game,label:`${p.title}, ${p.sub}`,note:wE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),f("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),f("small",{
children:[Hp(p.state),p.sub]})]})]},p.key)),u?f("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),f("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(px,"CartShelf");var Vp=Mt(new Set),Hn=s(e=>et(Vp).has(e),"useFlag");var Sc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function fx(e,t,n){try{let r=await ye(Ko,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:tt(r,"reach Discover")}}}s(fx,"discover");function kE(e,t,n,r){let[o,i]=R(null),[l,c]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let m=p?.commit===n&&p.screenshots?.length;i(m?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,l,r]);function d(){
i(null),c(u=>u+1)}return s(d,"retry"),ce(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(kE,"useGallery");function mx(e,t,n,r,o){let[i,l]=R(!1),c=t?.github?.login,d=t?.published?.commit,u=o&&
i&&!!c,p=t?.card||e.card,m=u&&t.hasGallery,{gallery:h,loading:g,retry:b}=kE(e.id,c,m?d:null,n.verify),y=h?.listing||(n.commit&&n.commit!==d?null:n.listing),[x,S]=R(!1),[v,A]=R({}),[w,k]=R(null),E=e.rom?.
sha256,N=w?.build===E?w?.answer:null,[C,K]=R(0),B=I(null);ce(()=>{c&&(B.current?.account!==c||B.current.commit!==d)&&(A({}),S(!1),B.current={account:c,commit:d})},[c,d]),ce(()=>{o||(i&&r(),l(!1),A({}),
k(null),S(!1))},[o]),_(()=>{if(!u)return;let j=!0;return fx("discoverCheck",e.id).then(H=>{j&&k({build:E,answer:H})}),()=>{j=!1}},[u,C,e.id,E]);function z(j){r(),A(H=>({...H,...j}))}s(z,"edit");function T(j){
l(j),k(null),z({rights:!1,mirror:!1})}s(T,"toggle");function P(){r(),k(null),K(j=>j+1)}s(P,"recheck");let M=[...new Set([...h?.screenshots||[],...N?.screenshots||[]])],U=d?h?.screenshots||[]:M.slice(0,
1),G={title:v.title??(y?.title||p?.title||e.displayTitle||e.title||N?.title||""),description:v.description??(y?.description||p?.description||N?.description||p?.tagline||""),genre:v.genre??(y?.genre||p?.
genres?.find(j=>Sc.includes(j))||"Other"),screenshots:v.screenshots??U,rights:v.rights||!1,...v.mirror===!0?{mirror:!0}:{}},O=!g&&!x&&N?.ok&&!N.checks.some(j=>j.status==="failed")&&G.title.trim()&&G.title.
length<=64&&G.description.trim()&&G.description.length<=500&&Sc.includes(G.genre)&&G.screenshots.length&&G.screenshots.length<=3&&G.rights;return{enabled:u,toggle:T,reading:x,setReading:S,edit:z,captured:M,
local:N,recheck:P,listing:G,ready:O,loading:g,galleryError:!v.screenshots&&h?.error,retry:b}}s(mx,"useListing");function Ec(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,
failed:"discoverSubmit"}:r||{}),l=!!r,c=I(0),d=I(null),u=I(null);ce(()=>(u.current={started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,l]);let p=De(async(b,y)=>{let x=u.current,S=++x.started,
v=x.renamed,A=await fx(b,e,y);return x!==u.current||(A.code==="REPO_RENAMED"&&S>x.verified&&(x.renamed=S,d.current=null,i(w=>({error:A.error,busy:w.busy}))),(A.ok||A.code==="REPO_RENAMED")&&(x.verified=
Math.max(x.verified,S)),S<x.renamed||!A.ok&&x.renamed!==v)?null:A},[e]);function m(){if(d.current)return d.current;let b=h("discoverStatus",{},!0).finally(()=>{d.current===b&&(d.current=null)});return d.
current=b,b}s(m,"checkStatus");async function h(b,y,x=!1){let S=++c.current;x||i(A=>b==="discoverSubmit"?{busy:b,listing:y.commit===n?A.listing:null}:{...A,busy:b,error:null,backoff:0});let v=await p(
b,{account:t,...y});if(S===c.current){if(!v||v.code==="REPO_RENAMED"){x||i(A=>({...A,busy:null}));return}if(x&&(v.error||v.status===o.status&&v.number===o.number)){i(A=>({...v.error?A:{...v,listing:v.
listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>v.error?{...A,busy:null,error:v.error,failed:b}:{...v,listing:v.listing||A.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),
"refresh");return _(()=>(l||(i({}),t&&n&&g()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:g,checkStatus:m,verify:p,submit:s(b=>h("discoverSubmit",{rights:!0,...b?{commit:b}:{}}),"submi\
t"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(Ec,"useSubmission");var AE={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function Qp({checked:e,onChange:t}){return f("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(Qp,"Rights");function Cc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=R(null),[u,p]=R(!1),{status:m,error:h,busy:g,number:b,feedback:y,url:x,listing:S,failed:v}=t,A=["checking","inReview","publishing","awaitingApproval"].includes(m),w=!!b&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(m),k=w&&c===b;Il(A&&!g&&!k&&(!h||v==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let N=v===
"discoverSubmit",C=!r&&m==="changesRequested",K=!r&&(S||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(m),B=m==="unavailable"?"Retry checks":m==="none"?"Submit":"Resubmit",z={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function T(P){p(!1),d(P)}return s(T,"choose"),!o&&!h&&!g&&(!m||m==="none"&&!S)?null:f("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[f("div",{className:"cs-share-bar",children:[f("strong",{role:"status",children:["Discover · ",z[g]||AE[m]||(N?"Submission failed":"Status unavailabl\
e")]}),x&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(x)?f(Ut,{ctx:e,href:x,children:["#",b]}):null,f("button",{type:"button",disabled:!!g,onClick:()=>{T(null),t.refresh()},children:[
a(D,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&k?f("div",{className:"cs-share-bar",children:[f("\
strong",{children:["Withdraw submission #",b,"?"]}),a("button",{type:"button",onClick:()=>T(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{T(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&K&&c==="submit"?f(Ye,{children:[f("strong",{children:[S?.title&&S.title+" · ","v",n]}),a(Qp,{checked:u,onChange:p}),f("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>T(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{T(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(C||N||K||w)?f("div",{className:"c\
s-share-bar",children:[C?a("button",{type:"button",onClick:l,children:"Edit listing"}):N?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):K?f("button",{type:"button",onClick:()=>T(
"submit"),children:[B," v",n]}):null,w?a("button",{type:"button",onClick:()=>T(b),children:"Withdraw"}):null]}):null]})}s(Cc,"DiscoverStatus");function SE({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=Ec(t,n.account,n.commit,n.submission);return Hn("discover")?a(Cc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(SE,"SubmissionResult");function hx({ctx:e,result:t,close:n,game:r,onEdit:o}){let i=t.settled||t;return f("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Uplo\
ad interrupted":i.url?"Published":"Exported"}),f("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(SE,{ctx:e,game:r,result:t,record:i,onEdit:o}):null,f("div",{className:"cs-share-ac\
tions",children:[i.url?a(Ut,{ctx:e,href:i.url,children:"Open on GitHub"}):a(q,{variant:"outline",onClick:()=>{dn(e,i.path,"Export path copied.")},children:"Show in folder"}),i.url?a(q,{variant:"outlin\
e",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(q,{onClick:n,children:"Done"})]})]})}s(hx,"ShareResult");var Xp="gameJobs",Aa=be(null),Nc=new Set,lo=be({}),Kc=new Map,Jp=0,ts=be(0),EE={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},po=s(e=>EE[e?.kind]??"Working…","jobLabel"),it=s(e=>e?.state==="running","running");function gx(e){for(let[n,r]of Object.entries(e.storage.get(Xp,{})??{})){let o=lo.get()[n];if(o&&!it(o))continue;
let i=bx(r?.method,r?.params??{});i&&Iu(i,n)&&xx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Rc(e,n.
payload)}),t("plugin.hermretro.updates",()=>ts.set(ts.get()+1)))}s(gx,"watchJobs");function Rc(e,t){let n=lo.get()[t.id];n&&!it(n)||(lo.set({...lo.get(),[t.id]:t}),!it(t)&&n?.state!==t.state&&(ts.set(
ts.get()+1),ef(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),CE(t),KE(e,t)))}s(Rc,"record");function CE(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";er("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&er("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(CE,"removed");function KE(e,t){co(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&uo(e,t.id))}s(KE,"settle");function co(e){return Aa.get()===null&&Aa.set(e.storage.get(Xp,{})??{}),Aa.get()}s(co,"started");function Zp(e,t){e.storage.set(Xp,t),Aa.set(
t)}s(Zp,"keep");function uo(e,t){let{[t]:n,...r}=co(e);ef(t,!1),Zp(e,r)}s(uo,"forget");function vn(e){return co(e),re(Aa)}s(vn,"useStarted");function bx(e,t){if(e===Ni)return t.updateId;if(e===ks)return t.
id;if(e===Gt)return t.holder}s(bx,"swapTarget");function xx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(Jp||r||Nc.has(n))){r=!0;try{let i=await ye(Xd,{ids:[n]});if(!Kc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?Rc(e,l):yx(e,n)}catch{}finally{r=!1}}},2e3);Kc.set(n,{id:t,stop:o})}s(xx,"followSwap");function ef(e,t){let n=Kc.get(e);n&&(Kc.delete(e),n.stop(),Vi(n.id,
e,t))}s(ef,"endSwap");function yx(e,t){ef(t,!0),uo(e,t)}s(yx,"lostSwap");async function Vt(e,t,n){let r=Zn(),o=bx(t,n);if(o){let l=ue(),c=await Du(o,r);if(c)return{error:c};if(l!==ue())return Vi(o,r,!1),
{error:"The connection changed. Try again."};xx(e,o,r)}Zp(e,{...co(e),[r]:{method:t,params:n}}),Nc.add(r);let i;try{i=await ye(t,{...n,requestId:r})}catch(l){return l instanceof Gn||Ee(l).notLoaded?(uo(
e,r),{error:tt(l,"install games")}):{requestId:r}}finally{NE(e,r)}return i?.ok===!0&&i.job?(Rc(e,i.job),{job:i.job}):(uo(e,r),{error:i?.error||"The change could not start."})}s(Vt,"startJob");function NE(e,t){
Nc.delete(t);let n=co(e)[t];n&&Zp(e,{...co(e),[t]:{...n,sentAt:Date.now()}})}s(NE,"sent");function RE(e,t,n){return!Nc.has(t)&&(co(e)[t]?.sentAt??0)<n}s(RE,"couldSee");function Er(e,t,n){let r=ze(),o=re(
lo),i=re(ts),l=vn(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(it)||(n??[]).some(p=>it(p.job));_(()=>(Jp++,()=>{Jp--}),[]);let u=ve({queryKey:[$,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await ye(Xd,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(b=>b.id)),m=u.data.askedAt??0,h=s(b=>!p.has(b)&&RE(e,b,m),"gone");for(let b of u.data.jobs)Rc(e,b);for(let b of Object.keys(co(e)))h(b)&&yx(e,b);let g=Object.values(
lo.get()).filter(b=>it(b)&&h(b.id));g.length&&(lo.set(Object.fromEntries(Object.entries(lo.get()).filter(([b])=>!g.some(y=>y.id===b)))),ts.set(ts.get()+1))},[u.data]),_(()=>{i&&(r.invalidateQueries({queryKey:[
$,"games"]}),r.invalidateQueries({queryKey:[$,"gameBuildStatus"]}))},[i]),o}s(Er,"useJobs");function fo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&it(r))??
n}s(fo,"jobFor");var Bc=s(e=>"data:image/png;base64,"+e,"png");async function BE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Bc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(BE,"readScr\
eenshot");function ME({editor:e}){let t=I(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(m){let h=[...m.target.files];if(m.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(BE));if(!t.current)return;let b=[...i,...g];if(new Set(
b).size!==b.length)throw new Error("Choose different screenshots.");l({screenshots:b})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(m){r(""),l({screenshots:i.includes(m)?i.filter(
h=>h!==m):[...i,m]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):f("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?f("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,f("div",{className:"cs-share-bar",children:[
f("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),f("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(D,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((m,h)=>{let g=i.indexOf(m)+1;return f("button",{type:"button",disabled:c||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(m),children:[a("img",{alt:"",src:Bc(m)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(ME,"Screenshots");function PE({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return f("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):f("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>f("div",{"data-status":c,children:[a(D,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),f("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),f("button",{type:"button",onClick:t,children:[a(D,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(PE,"Checks");function wx({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=I(null);return _(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),f("section",{className:"cs-share-listing",ref:c,children:[f("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?f("div",{className:"cs-share-form",children:[f("div",{className:"cs-share-fields",children:[f("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),f("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:Sc.map(d=>a("option",{children:d},d))})]})]}),f("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(ME,{editor:e}),a(PE,{local:i,recheck:l}),a(Qp,{checked:r.rights,onChange:d=>o({rights:d})}),f("label",{className:"cs-share-check",children:[a("input",{type:"chec\
kbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No AI training\
."]})]}):null]})}s(wx,"DiscoverListing");function vx({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=I(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},[]),f("s\
ection",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[f("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Bc(n)}),f("div",{children:[a("h3",{children:e.title}),
f("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discover hosti\
ng enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Bc(i)},l))})]})}s(vx,"DiscoverPreview");function Sa({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?f(Ye,{children:[a("cod\
e",{children:o}),a(sl,{label:"Copy sign-in command",text:o}),a(q,{onClick:r,children:"Check GitHub sign-in"})]}):f(Ye,{children:[a(q,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),f(Ut,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):f(Ye,{children:[t.installer?a(q,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ut,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(Sa,"GithubSetup");function Mc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),l=I(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=f(Ye,{children:[a(D,{name:"\
link-external",size:r?14:13}),"Share"]});return f(Ye,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(q,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(bt,{open:o,onOpenChange:i,children:a(DE,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(Mc,"ShareButton");function kx(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(kx,"size");function tf({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>f("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(D,{name:l,size:14}):null,i]},o))})}s(tf,"Choices");function Cr({name:e,children:t}){return f("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Cr,"Row");function TE({game:e,report:t,github:n}){let r=cn(e,!0),o=Io(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&kx(i.reduce((d,u)=>d+u.size,0))];return f("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(zt,{disabled:!0,
image:r,title:l}):a(D,{name:"game",size:36})}),f("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?f("strong",{children:[a(D,{name:"\
globe",size:14}),"Public repository"]}):f("strong",{className:"cs-share-ok",children:[a(D,{name:"shield",size:14}),"No GitHub access"]})]})}s(TE,"GameSummary");function nf(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(nf,"setupProblem");function _E({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=I(null),l=r==="files"&&t?new Set(t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),f("div",{className:"cs-share-details",ref:i,children:[f("div",{className:"cs-share-review",children:[e?f("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(D,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?f("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(D,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Cr,{name:d.path,children:f("code",{children:[
l?.has(d.path)?"Changed · ":"",kx(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(_E,"ReviewDetails");var IE={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function DE({ctx:e,game:t,close:n,
opener:r}){let o=Er(e,"share",[t]),i=vn(e),[l,c]=R(()=>Object.keys(i||{}).find(se=>i[se].params.id===t.id&&[Ko,nr].includes(i[se].method))),d=o[l],[u,p]=R(()=>i?.[l]?.params.kind||(i?.[l]?.method===nr?
"publish":"export")),m=u==="publish",[h,g]=R(()=>["ready","unchecked"].includes(t.state)),[b,y]=R(()=>({mode:t.source===!1?"game":"source",format:h?"zip":"folder"})),[x,S]=R(null),[v,A]=R(!1),[w,k]=R(
null),[E,N]=R(!1),[C,K]=R(""),[B,z]=R(null),T=B!==null,[P,M]=R(0),[U,G]=R(null),O=I(0),j=s(()=>M(se=>se+1),"refresh"),H=!!(l&&(!d||it(d))),W=["installCli","installGit"].includes(d?.kind),le=d?.result&&
!W?d.result:x?.settled?x:null,Y=m&&x?.github?.signedIn?x.github.login:null,V=Hn("discover"),ne=Ec(t.id,V&&!le?Y:null,x?.published?.commit),Z=mx(t,x,ne,de,V),ee=Y&&Z.enabled?Z.listing:null;_(()=>{d?.state===
"failed"?(G(null),K(d.error?.error||"Try again."),c(null),A(!1),S(se=>U&&se?{...se,review:null}:null)):W&&d?.state==="succeeded"?(c(null),j()):l&&!d&&!i?.[l]&&(G(null),c(null),A(!1),S(null),K("Connect\
ion lost. Check the destination before retrying."))},[l,d,i,W]);async function ge(se){let Je=++O.current;z("review"),K("");try{if(m&&!se){let Ie=await ye(nr,{action:"status"});if(Je!==O.current)return;
if(!Ie?.ok)throw new Error(Ie?.error||"Could not check GitHub setup.");if(k(Ie),!Ie.git||!Ie.gh){S(null);return}}let Ze=se&&ee?{...ee,title:ee.title.trim(),description:ee.description.trim()}:null,Be=await ye(
Ko,{...b,id:t.id,kind:u,action:"review",...Ze?{account:Y,discover:Ze}:{}},Ze?12e4:void 0);if(Je!==O.current)return;if(!Be||Be.error){K(Be?.error||"Could not review the game."),S(Ie=>Ie&&{...Ie,review:null});
return}let Xe=Be.warnings?.some(Ie=>Ie.code==="ROM_OMITTED"),Fe=Be.blocking?.some(Ie=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(Ie.code));if(Be.rom?g(!0):(Xe||Fe)&&g(!1),!m&&!P&&!se&&b.
mode==="source"){let Ie=Be.blocking?.some(gn=>gn.code==="NO_SOURCE");if(Ie||b.format==="zip"&&Xe){y(Ie?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),j();return}}m&&Be.blocking?.some(nf)?
N(!0):m&&Be.github?.signedIn&&N(!1),S(Be),G(se&&Be.review?Ze:null),A(!!(se&&Be.review&&(!Z.enabled||Ze)))}catch(Ze){Je===O.current&&K(tt(Ze,"review the game"))}finally{Je===O.current&&z(null)}}s(ge,"r\
eview"),_(()=>(l||ge(!1),()=>{O.current+=1}),[u,P]);function de(){O.current+=1,G(null),z(se=>se==="review"?null:se),K(""),A(!1),S(se=>se&&{...se,review:null,blocking:[],warnings:[],manifest:null,removed:[]})}
s(de,"invalidate");function L(se,Je){se==="account"?(Z.toggle(!1),S(null)):de(),y(Ze=>({...Ze,[se]:Je,...se==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(
se)&&j()}s(L,"change");function X(){N(!1),S(se=>se&&{...se,blocking:se.blocking?.filter(Je=>!nf(Je))}),j()}s(X,"signedIn");function oe(se){se!==u&&(Z.enabled&&Z.toggle(!1),G(null),S(null),k(null),N(!1),
A(!1),p(se))}s(oe,"tab");async function Ke(se){if(U&&!V)return;z(se),K("");let Je=se!=="confirm",Ze=await Vt(e,Je?nr:Ko,Je?{action:se,id:t.id}:{action:se,id:t.id,kind:u,review:x.review,...U?{submit:!0}:
{}});z(null),Ze.error?(G(null),K(Ze.error),A(!1),S(Be=>U&&Be?{...Be,review:null}:null)):c(Ze.job?.id||Ze.requestId)}s(Ke,"begin");function Se(){Z.toggle(!0),c(null),S(null),y({account:le.account,mode:le.
mode||b.mode,format:b.format,destination:b.destination,name:b.name}),j()}s(Se,"editPublished");async function fe(){try{let se=await ye(Ko,{action:"cancel",id:t.id,requestId:l});se?.ok||K(se?.error)}catch(se){
K(tt(se,"cancel sharing"))}}s(fe,"cancel");async function he(){let se=await e.os.pickOpenPath({directories:!0,title:"Export destination"});se&&L("destination",se)}s(he,"browse");function xe(se,Je,Ze,Be){
let Xe=(v&&Je!=="bump"?Ze:b[Je])??Ze??"",Fe=Je==="changes"&&At;return a(Cr,{name:Fe?se+" *":se,children:Je==="destination"&&e.os?.pickOpenPath?f("div",{className:"cs-share-path",children:[a("input",{"\
aria-label":se,value:Xe,onChange:Ie=>L(Je,Ie.target.value)}),f("button",{type:"button",onClick:()=>{he()},children:[a(D,{name:"folder",size:14}),"Browse"]})]}):v?a("strong",{children:Xe}):Be?a("select",
{"aria-label":se,value:Xe,onChange:Ie=>L(Je,Ie.target.value),children:Be.map(Ie=>a("option",{value:Ie,children:Ie},Ie))}):a("input",{"aria-label":se,value:Xe,required:Fe,maxLength:Je==="changes"?300:void 0,
onChange:Ie=>L(Je,Ie.target.value)})})}s(xe,"field");let ie=x?.manifest,ae=h?"Game + Source":"Source only",Ne=[...new Set([x?.github?.login,...w?.accounts||[]].filter(Boolean))],Qe=x?.blocking||[],Ue=m&&
w&&(!w.gh||!w.git||E),_e=Ue?Qe.filter(se=>!nf(se)):Qe,te=x?.warnings?.find(se=>se.code==="PUBLIC_HISTORY"),we=(x?.warnings||[]).filter(se=>se.code!=="PUBLIC_HISTORY"),je=x?.repo?.state==="missing"?"Cr\
eate & publish":x?.published?"Publish update":"Publish",Oe=b.format==="zip"?"Export ZIP":"Export folder",Ge=x?.review&&(!m||v)&&(!U||V),rt=m&&Y&&!v,At=!!rt&&(!ee||!!x.published),me=T||At&&!b.changes?.
trim()||rt&&ee&&!Z.ready||m&&V&&["discoverSubmit","discoverWithdraw"].includes(ne.busy),wt=H||B==="confirm";function Ce(se){r.current?.isConnected&&(se.preventDefault(),r.current.focus({preventScroll:!0}))}
return s(Ce,"restoreFocus"),f(xt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Ce,children:[f(mt,{className:"c\
s-share-header",children:[a(ht,{className:"cs-share-heading",children:"Share game"}),!le&&!wt?f(Ye,{children:[a(tf,{label:"Destination",value:u,change:oe,choices:[["export","Export","desktop-download"],
["publish","GitHub","github"]]}),a("span",{children:m?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),le?a(hx,
{onEdit:Se,ctx:e,result:le,close:n,game:t.id}):wt?f("div",{className:"cs-share-result",role:"status",children:[IE[d?.step]||"Connecting…",d&&!W&&["starting","checking"].includes(d.step)?a(q,{variant:"\
outline",onClick:()=>{fe()},children:"Cancel"}):null,C]}):f(Ye,{children:[f("div",{className:"cs-share-body",children:[a(TE,{game:t,report:x,github:m}),a(Cr,{name:"Contents",children:v?a("strong",{children:b.
mode==="source"?ae:"Game only"}):a(tf,{label:"Contents",value:b.mode,change:se=>L("mode",se),choices:[["source",ae],["game","Game only"]]})}),ie?a(Cr,{name:"ROM",children:a("code",{children:x.rom||"No\
t included"})}):null,m?Ue?f(Ye,{children:[w.git&&w.gh&&Ne.length?a(Cr,{name:"Account",children:f("select",{"aria-label":"Account",value:"",onChange:se=>L("account",se.target.value),children:[a("option",
{value:"",disabled:!0,children:"Choose account"}),Ne.map(se=>a("option",{value:se,children:se},se))]})}):null,a(Sa,{ctx:e,setup:w,install:Ke,refresh:X})]}):x?.github?.signedIn?f(Ye,{children:[Ne.length>
1&&!v?xe("Account","account",x.github.login,Ne):f(Cr,{name:"Account",children:["@",x.github.login]}),x.published||v?a(Cr,{name:"Repository",children:a("code",{children:x.repo.name})}):xe("Repository",
"repo",x.repo.name),xe("License","license",x.licence,x.licenses),xe("Copyright","copyright",x.copyright),x.published?xe("Version bump","bump","patch",["patch","minor","major"]):null,xe("Changelog","ch\
anges",x.changes||b.changes),V&&!v&&x.published?a(Cc,{ctx:e,submission:ne,version:x.published.version,commit:x.published.commit,editing:Z.enabled,onEdit:()=>Z.toggle(!0)},Y):null,V&&(v?U&&a(vx,{listing:U,
report:x}):a(wx,{editor:Z})),x.published?f("details",{children:[a("summary",{children:"Publish history"}),[x.published,...x.published.history||[]].map(se=>a(Cr,{name:"v"+se.version,children:f("code",{
children:[se.commit.slice(0,8)," · ",se.source?"Source":"Game only"]})},se.commit))]}):null]}):null:f(Ye,{children:[a(Cr,{name:"Format",children:a(tf,{label:"Format",value:b.format,change:se=>L("form\
at",se),choices:[["folder","Folder"],["zip","ZIP"]]})}),xe("Destination","destination",x?.destination),xe("Name","name",x?.name)]}),C?a("div",{role:"alert",children:C}):null,_e.map((se,Je)=>a("div",{role:"\
alert",children:se.message},Je)),te?a("div",{className:"cs-share-warn",children:te.message}):null,x?.removed?.length?f("details",{open:!0,children:[f("summary",{children:["Removed from this version (",
x.removed.length,")"]}),x.removed.map(se=>a("div",{children:se},se))]}):null,ie||we.length?a(_E,{files:ie,changed:m&&x.changed,warnings:we}):null]},u+v),f("div",{className:"cs-share-actions",children:[
a("button",{type:"button",onClick:v?()=>A(!1):n,children:v?"Back":"Cancel"}),Ue?a("button",{type:"button",disabled:T,onClick:j,children:"Check again"}):f("button",{type:"button",className:"cs-share-pr\
imary",disabled:!!me,onClick:()=>Ge?void Ke("confirm"):void ge(!0),children:[a(D,{name:m?"cloud-upload":"desktop-download",size:15}),T?"Checking…":Ge?U?"Publish & submit":m?je:Oe:ee?"Preview listing":
m?"Review upload":"Review export"]})]})]})]})}s(DE,"SharePanel");var Ax=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${He};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
m,
.cs-share-preview,.cs-share-status{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:12px;padding:14px;background:var(--ui-bg-secondary);border-left:3px solid var(--ui-accent);margin-bl\
ock:0
14px}.cs-share-status{margin:8px 0;padding-block:10px;gap:7px}.cs-share-fields{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.cs-share-form label:not(.cs-share-check),.cs-share-bar>st\
rong,
.cs-share-checks summary{font:700 12px/1.4 ${Q};color:var(--ui-text-secondary)}.cs-share-form :is(input:not([type]),select,textarea){display:block;width:100%;min-width:0;margin-top:5px;padding:7px
9px;box-sizing:border-box;font:400 13px/1.4 ${Q};color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-form textarea{resize:\
vertical;
min-height:56px}.cs-share-form textarea:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share-bar{display:flex;gap:6px 12px;align-items:center;flex-wrap:wrap}.cs-share-bar>:fir\
st-child{
margin-right:auto}.cs-share-bar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 9px;min-height:30px;cursor:pointer;font:700 11px/1.3 ${Q};background:var(--ui-b\
g-editor);
color:var(--ui-accent);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-bar button:enabled:hover,.cs-share-shots button:enabled:hover{border-color:var(--ui-accent)}.cs-share-bar b\
utton:disabled,
.cs-share-shots button:disabled{opacity:.5;cursor:default}.cs-share-shots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.cs-share-form .cs-share-shots{margin-top:8px}.cs-share-sho\
ts
button{position:relative;padding:2px;background:var(--ui-bg-editor);border-radius:0;border:2px solid var(--ui-stroke-secondary);cursor:pointer}.cs-share-shots button[aria-pressed=true]{border-color:va\
r(--ui-accent)}
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${He};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
o:10/9;
image-rendering:pixelated}.cs-share-checks{align-items:flex-start;padding-block:8px;border-block:1px solid var(--ui-stroke-secondary)}.cs-share-checks>:first-child{flex:1;min-width:min(100%,150px)}.cs\
-share-checks
summary{padding-block:7px}.cs-share-checks details>div{display:flex;gap:6px;align-items:baseline;padding-block:5px}.cs-share-checks [data-status=failed]{color:var(--ui-red)}.cs-share-checks [data-stat\
us=warning]{
color:var(--ui-yellow)}.cs-share-checks [data-status=passed]{color:var(--ui-green)}.cs-share-status [role=status]{color:var(--ui-accent)}.cs-share-feedback{white-space:pre-wrap;line-height:1.5;overflo\
w-wrap:anywhere}
.cs-share-preview .cs-share-bar>img{width:58px;margin:0;image-rendering:pixelated}.cs-share-preview .cs-share-bar>div{flex:1;min-width:0}@media(max-width:480px){.cs-share-fields{grid-template-columns:\
minmax(0,1fr)}
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var Sx=Ax+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
kground:color-mix(in
srgb,black 58%,transparent)}:root .cs-share-modal.cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto 50%;transla\
te:-50%
-50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-\
bg-editor)
70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0}.cs-share .cs-share-head\
er{
align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share .cs-share-header .cs-share-heading,.cs-\
share
h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${He};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-hei\
ght:0;
overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-shar\
e-review
button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11px/1.3 ${Q};letter-spacing:.08em;text-tran\
sform:uppercase;
cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review \
button:hover{
color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share .cs-share-header .cs-share-options{gap:31px;border:0}.cs-share .cs-sh\
are-header
.cs-share-options button{font:700 17px/1 ${He};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share .cs-share-header .cs-share-options [aria-pressed=true]{background:trans\
parent;
color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share\
-game
strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${Q};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${Q};color:var(--ui-t\
ext-secondary);
overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-s\
econdary);
padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${He};text-transform:uppercase}.cs-share-path{display:flex;justify-c\
ontent:flex-end;
gap:6px}.cs-share-row input,.cs-share-path{width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-s\
econdary);
border:1px solid var(--ui-stroke-secondary);border-radius:0;font:12px/1.4 ${Q};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);\

padding:12px 0}.cs-share-review{position:sticky;top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review butto\
n{
padding:8px 0;background:transparent;color:var(--ui-accent)}.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-de\
tails
.cs-share-row{min-height:32px;font:12px/1.4 ${Q}}.cs-share-actions{justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid var(--ui-stroke-secondary)}.cs-share-actions button,\

.cs-share-path button{color:var(--ui-text-secondary);border:1px solid var(--ui-stroke-secondary);background:transparent;height:36px;padding:0 15px}.cs-share-path button{height:32px;padding:0 8px}.cs-s\
hare-actions
button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${He};letter-spacing:.015em;padding:0 19px;\

background:var(--ui-accent);color:var(--ui-bg-editor);border:0}.cs-share-actions .cs-share-primary:hover{background:color-mix(in srgb,var(--ui-accent) 85%,var(--ui-text-primary));color:var(--ui-bg-edi\
tor)}
.cs-share-actions button:disabled{opacity:.5;cursor:default;pointer-events:none}.cs-share :is(button,select,input,summary):focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share\
-setup,
.cs-share-warn,.cs-share [role=alert]{padding:7px 0}.cs-share .cs-share-warn{color:var(--ui-yellow)}.cs-share [role=alert]{color:var(--ui-red)}.cs-share-result{display:grid;gap:16px;padding:20px var(-\
-share-pad);
overflow:auto;overflow-wrap:anywhere}.cs-share-result .cs-share-actions{padding:14px 0 0}@media(max-width:566px),(max-height:580px){:root .cs-share-modal.cs-share[role=dialog]{--share-pad: 14px;--shar\
e-heading:
26px}.cs-share .cs-share-header{padding:14px 16px 12px;gap:6px;font-size:12px}.cs-share-game{padding:10px 0;gap:10px}.cs-share-game .cs-cart{width:45px}.cs-share-actions{padding-block:10px}.cs-share-a\
ctions
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var Ex=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
ev .dot{
background:var(--ui-text-quaternary);flex:none;height:8px;width:8px}.cs-dev.on .dot{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-dev .nm{color\
:var(--ui-text-primary);
font-weight:600}.cs-shelf{display:grid;gap:clamp(18px,2.2cqi,36px) clamp(16px,2cqi,30px);grid-template-columns:repeat(auto-fill,minmax(min(100%,clamp(200px,15cqi,300px)),1fr))}.cs-gcard{container:game\
-card
/ inline-size;display:grid;gap:10px;grid-template-rows:auto 1fr auto;min-width:0}.cs-cart{all:unset;aspect-ratio:299 / 340;container-type:inline-size;cursor:pointer;display:block;position:relative;tra\
nsition:transform
.16s ease;width:100%}.cs-cart::before{background:var(--cs-cart) center / 100% 100% no-repeat;content:"";inset:0;position:absolute}.cs-gcard:hover .cs-cart,.cs-cart:focus-visible{transform:translateY(-\
5px)
rotate(-1deg)}.cs-cart:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-cart .slot{border-radius:1.5cqw;display:grid;height:56.76%;left:13.38%;overflow:hidden;place-items:center\
;
position:absolute;top:28.82%;width:73.24%}.cs-cart .slot img{display:block;height:100%;image-rendering:pixelated;object-fit:cover;width:100%}.cs-cart .slot img.late{animation:cs-watch-in .2s ease-out}\

.cs-cart .ph{align-content:center;background:var(--ui-bg-elevated);color:var(--ui-text-tertiary);display:grid;font:700 5cqw/1.3 ${Q};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:c\
enter;
text-transform:uppercase;width:100%}.cs-cart .ph small{color:var(--ui-text-quaternary);font-size:3.6cqw}.cs-cart .hov{display:grid;inset:0;opacity:0;place-items:center;position:absolute;transition:opa\
city
.15s}.cs-gcard:hover .cs-cart .hov,.cs-cart:focus-visible .hov{opacity:1}.cs-cart .hov span{background:var(--ui-accent);border-radius:50%;color:var(--ui-bg-editor);display:grid;height:18cqw;place-item\
s:center;
width:18cqw}.cs-cart.ghost::before{filter:grayscale(1);opacity:.28}.cs-cart.ghost .slot{color:var(--ui-text-secondary)}.cs-gcard .info{display:flex;flex-direction:column;gap:4px;min-width:0}.cs-gcard \
h3{
font:700 20px/1 ${He};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
t:1.4;
margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-gtag.none{color:var(--ui-text-quaternary);font-style:italic}.cs-gtag.bad{color:var(--ui-red)}.cs-gline{align-items:center;color:v\
ar(--ui-text-tertiary);
display:flex;flex-wrap:wrap;font:11px ${Q};gap:4px 12px;min-height:18px}.cs-gst{align-items:center;display:inline-flex;font:700 10px/1 ${Q};gap:6px;letter-spacing:.08em;text-transform:uppercase;
white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-g\
st.quiet{
color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,black 72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1\

${Q};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform:uppercase}.cs-split{display:flex;align-self:end;gap:7px;position:relative}.cs-gprimary{display:fle\
x;
flex:1 0 auto}.cs-gprimary>:first-child{flex:1}.cs-split :is(.main,.caret,.secondary){align-items:center;appearance:none;border:1px solid transparent;cursor:pointer;display:inline-flex;font-family:inh\
erit;
font-size:13px;font-weight:500;gap:6px;height:34px;padding:0 12px;justify-content:center;border-radius:6px;white-space:nowrap}.cs-split .main{width:100%;border-radius:6px 0 0 6px;padding:0 5px}.cs-spl\
it
.caret{width:36px;flex:none;border-radius:0 6px 6px 0;padding:0}.cs-split .solid{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-split .caret.solid{border-left-color:color-mix(in srgb,var(--\
ui-bg-editor)
35%,transparent)}.cs-split .solid:is(:hover,[aria-expanded=true]):not(:disabled){filter:brightness(1.1)}.cs-split :is(.outline,.secondary){background:transparent;border-color:var(--ui-stroke-secondary\
);
color:var(--ui-text-primary)}.cs-split .caret.outline{border-left:0}.cs-split :is(.outline,.secondary):is(:hover,[aria-expanded=true]):not(:disabled){background:var(--ui-bg-quaternary)}.cs-split butto\
n:focus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px;z-index:1}.cs-split button:disabled{cursor:default;opacity:.6}@container game-card (width < 292px){.cs-split{gap:5px}.cs-split .secondary{padding:\
0
9px}.cs-split .secondary .codicon{display:none}.cs-split .caret{width:32px}}@container game-card (width < 240px){.cs-split .main .codicon{display:none}.cs-split .secondary{padding:0 6px}}@container ga\
me-card
(width < 200px){.cs-split{flex-wrap:wrap}.cs-gprimary{flex-basis:100%}.cs-split .secondary{flex:1}}.cs-gmenu{animation:cs-b-in .1s ease-out;background:linear-gradient(var(--ui-bg-tertiary, var(--ui-bg\
-secondary)),var(--ui-bg-tertiary,
var(--ui-bg-secondary))),var(--ui-bg-editor);border-radius:8px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 12px 30px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;g\
ap:1px;
left:0;width:min(100%,280px);overflow-y:auto;overscroll-behavior:contain;padding:4px;position:absolute;top:calc(100% + 6px);z-index:40}.cs-gmenu.above{bottom:calc(100% + 6px);top:auto}.cs-gmenu button\
{
align-items:center;appearance:none;background:transparent;border:0;border-radius:5px;color:var(--ui-text-secondary);cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;outline:none;paddi\
ng:7px
9px;text-align:left;overflow-wrap:anywhere;flex:none}.cs-gmenu button:hover:not(:disabled),.cs-gmenu button:focus-visible{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-gmenu butt\
on.danger{
color:var(--ui-red)}.cs-gmenu button.danger:not(:first-child){border-top:1px solid var(--ui-stroke-secondary);margin-top:3px}.cs-gmenu button:disabled{color:var(--ui-text-quaternary);cursor:default}.c\
s-gmenu
em{color:var(--ui-text-quaternary);font-size:11px;font-style:normal;margin-left:auto;padding-left:12px}.cs-hwchip{align-items:center;appearance:none;background:transparent;border:1px solid var(--ui-st\
roke-tertiary);
border-radius:999px;color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${Q};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip\
{
cursor:pointer}button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchi\
p.on
i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1f\
r)}
.cs-empty>.cs-col{gap:16px}.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflo\
w:hidden;
text-overflow:ellipsis;white-space:nowrap}`;var Cx=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Q};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var Ca=new Map,OE=bn();function Ea(e){clearTimeout(Ca.get(e)?.timer),Ca.delete(e)}s(Ea,"forget");function Kx(e){let t=OE(e,()=>Ca.forEach((r,o)=>Ea(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of Ca)
sn(o.owner,null,o.revision)?ue().key===o.owner.key&&(Ea(r),Yn("cancel",{session:r},o)):Ea(r)},"resume");t.add(xn.listen(n)),t.add(dt.listen(n))}s(Kx,"watchDeviceCleanup");async function Yn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ye(vs,o,r);if(!sn(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!nt(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,vs,o,r);
if(e==="cancel"&&ue().key!==n.owner.key){let{session:i}=t;return Ea(i),Ca.set(i,{target:n,timer:setTimeout(()=>Ea(i),12e4)}),{ok:!1}}return await F.request(vs,o,r)}catch(o){return{ok:!1,error:tt(o,"in\
stall on your Chromatic")}}}s(Yn,"askDevice");var rf=be(0),of=be(0),Ka=new Map,GE=["scanning","dispatching","flashing"],LE={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},FE=s(
()=>rf.set(rf.get()+1),"followFlashes"),Nx=s(()=>of.set(of.get()+1),"forgetDeviceStatus");function Rx(e){e?.requestId&&Ka.set(e.requestId,_n(e)?"following":"told"),FE()}s(Rx,"followFlash");var _n=s(e=>!!e&&
e.phase!=="settled","writing");function Pc(e){return _n(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":LE[e?.outcome]??null}s(Pc,"flashLabel");function Bx(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(Bx,"tell");function zE(e){for(let t of e){let n=Ka.get(t.requestId);_n(t)?n!=="told"&&Ka.set(t.requestId,"following"):n==="following"&&(Ka.set(t.requestId,"told"),Bx(t))}}s(zE,
"observe");function sf(e){let t=ze(),n=re(rf),r=re(of),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ve({queryKey:[$,"deviceInstall",r],queryFn:s(()=>Yn("status"),"queryFn"),enabled:n>
0||o.some(_n),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(_n)||GE.includes(p?.session?.state)||o.some(_n)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{zE(l),l.some(u=>u.phase==="\
settled"&&Ka.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Yn("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Bx(p.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}s(sf,"useDeviceOps");function Mx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(Mx,"Art");function Px({ctx:e,path:t}){return typeof t!="string"||!t?null:f("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),f(q,{onClick:s(()=>{dn(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(Px,"GamesFolder");var Kr=be(null);function Tx(){let e=re(Kr),t=re(xn),n=re(dt);return _(()=>{e&&e===Kr.get()&&!nt(e.target)&&Ra()},[e,t,n]),e&&nt(e.target)?e:null}s(Tx,"useFlash");var UE={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function _c(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?UE[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(_c,"installBlocked");var Tc=s(e=>Kr.get()===e&&nt(e.target),"current");function ei(e,t){let n={...e,...t};return Kr.set(n),
n}s(ei,"show");async function Na(e,t,n){if(!nt(n))return;let r=ei({surface:t,game:e,target:n},{step:"finding"}),o=await Yn("devices",{game:e.id},n,12e4);if(!Tc(r)){o.session&&Yn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?ei(r,{step:"none",diagnostics:o.diagnostics??[]}):(Kr.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=ei(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await af(l,i[0].choice)}s(Na,"startFlash");
async function af(e,t){if(!Tc(e))return;let n=ei(e,{step:"reading"}),r=await Yn("confirm",{session:e.session,choice:t},e.target);if(Tc(n)){if(r.ok!==!0){Ra(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}ei(n,{step:"confirm",facts:r})}}s(af,"chooseDevice");async function _x(e){if(!Tc(e))return;let t=ei(e,{step:"sending"}),n=await Yn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Kr.get()===t&&Kr.set(null),nt(e.target)&&(Rx(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(_x,"confirmFlash");function Ra(){let e=Kr.get();
!e||e.step==="sending"||(Kr.set(null),e.session&&Yn("cancel",{session:e.session},e.target))}s(Ra,"closeFlash");var jE=36e5,Ic=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Dc=s(e=>!e?.local&&Ic(e?.origin),"fromDiscover");function Ix(e){let t=Hn("discover"),n=ze();ve({queryKey:[$,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await ye(dh,{});return r&&n.invalidateQueries({queryKey:[$,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:jE,refetchOnWindowFocus:!1,retry:!1})}s(
Ix,"useUpdateCheck");function Dx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(Dx,"updateLabel");var Gx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Ox={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function qE(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:jt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>en(e,t,Mu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>en(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>en(e,t,Bs(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Re}\
 shows it beside the chat when it is built.`,run:s(()=>en(e,t,Bs(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(qE,"prim\
aryAction");function WE(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(WE,"changeRows");function $E({title:e,children:t}){let n=I(
null);return ce(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),m=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",m>h),r.style.maxHeight=Math.max(0,Math.max(m,
h)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s($E,"GameMenu");function HE({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:m,onMakeCover:h}){let[g,b]=R(!1),[y,x]=R(!1),S=I(null),v=I(
null),A=t.displayTitle||t.title,w=qE(e,t,m),k=!["failed","unbuilt","romChanged"].includes(t.state),E=t.card??null,N=n?.cover??t.cover,C=E?.complete&&(t.imageVersion?N:!0),K=!jt(t),B=K&&t.section!=="do\
wnloaded",z=_c(t,{busy:r});_(()=>{if(!g)return;if(r){b(!1);return}let O=s(()=>[...v.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),j=s(W=>{v.current&&!v.current.contains(
W.target)&&b(!1)},"onDown"),H=s(W=>{if(W.key==="Escape")b(!1),S.current?.focus();else if(W.key==="ArrowDown"||W.key==="ArrowUp"){let le=O(),Y=le.indexOf(document.activeElement);W.preventDefault(),le[(Y+
(W.key==="ArrowDown"?1:le.length-1))%le.length]?.focus?.()}},"onKey");return O()[0]?.focus?.(),window.addEventListener("mousedown",j),window.addEventListener("keydown",H),()=>{window.removeEventListener(
"mousedown",j),window.removeEventListener("keydown",H)}},[g,r]);let T=s(async O=>{b(!1),x(!0);try{await O()}finally{x(!1)}},"run"),P=s((O,j,H,{disabled:W=!1,why:le,danger:Y}={})=>f("button",{className:Y?
"danger":void 0,disabled:W,onClick:s(()=>{T(H)},"onClick"),role:"menuitem",title:le,type:"button",children:[a(D,{name:O,size:13}),a("span",{children:j}),le&&W?a("em",{children:le}):null]},j),"item"),M=s(
()=>(S.current?.focus({preventScroll:!0}),dn(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),U=[...WE(e,t,i,P,o),t.state==="changed"&&t.webExport?
P("play","Play last build",()=>m(t.id)):null,k?P("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!z,why:z??void 0}):null,l?.outcome==="unknown"&&u?P("question","Check",()=>u(t)):null,K&&
!B?P("comment-discussion","Open its chat",()=>en(e,t)):null,K&&!C&&h?P("sparkle",N?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?P("folder-opened","Show in folder",M):null,p?P("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Qr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:P}},"more")].filter(Boolean),G=w.tone??"solid";return f("div",{className:"\
cs-split",children:[f("div",{className:"cs-gprimary",ref:v,onBlur:s(O=>{O.relatedTarget&&!O.currentTarget.contains(O.relatedTarget)&&b(!1)},"onBlur"),children:[a(Ot,{label:w.title,children:f("button",
{className:`main ${G}`,disabled:r||y||w.disabled===!0,onClick:s(()=>{T(w.run)},"onClick"),type:"button",children:[!B||k?a(D,{name:w.icon,size:14}):null,w.label]})}),a("button",{ref:S,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${G}`,disabled:r,onClick:s(()=>b(!g),"onClick"),type:"button",children:a(D,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
$E,{title:A,children:U})]}),B&&!w.opensProject&&f("button",{className:"secondary",disabled:r||y,onClick:s(()=>en(e,t),"onClick"),type:"button",children:[a(D,{name:"edit",size:14}),"Edit"]}),a(Mc,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(HE,"GameActions");function YE({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?f("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(YE,"LayoutTag");function VE({folders:e}){return e?.length?f("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(VE,"DuplicateTag");var QE={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function JE({game:e,job:t,deviceOp:n,canUpdate:r}){if(it(t))return f("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),po(t)]});let o=Pc(n),i=s((l,c)=>f("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return _n(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",Dx(e.install.update)):o?i(QE[n.outcome]??"bad",o):null}s(JE,"ChangeTag");function Lx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let m=Hn("discover")||!Dc(t.install),[h,g,b]=ur(t),y=t.displayTitle||t.title,x=t.card??null,S=x?.tagline||x?.description,v=it(n)||
_n(o),A=!["unbuilt","failed","romChanged"].includes(t.state),w=A&&!v,[k,E]=Ox[t.state]??(t.state==="unchecked"?[]:Ox.unbuilt),N=E?Bu(t,{kind:!1}):[],C=N[N.length-1];return f("article",{className:"cs-g\
card",children:[a(zt,{disabled:!w,image:g,imageRef:h,pending:b,label:w?`Play ${y}`:y,note:A?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:w,title:y}),f("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):S?a("p",{className:"cs-gtag",title:[x.description||x.tagline,x.
genres?.length?x.genres.join(" · "):null].filter(Boolean).join(`
`),children:S}):a("p",{className:"cs-gtag none",children:"No description yet"}),f("div",{className:"cs-gline",title:N.join(" · "),children:[E?f("span",{className:`cs-gst ${k}`,children:[a("i",{}),E]}):
null,a("span",{children:C}),a(JE,{deviceOp:o,game:t,job:n,canUpdate:m}),a(YE,{layout:t.layout}),a(VE,{folders:t.duplicateId})]})]}),a(HE,{ctx:e,game:t,image:g,busy:v,canUpdate:m,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(Lx,"GameCard");var mo=be(null),XE={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function zx(e){let t={
game:e,plan:null};mo.set(t);let n;try{n=await ye(Ki,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:tt(r,"delete games")}}if(mo.get()===t){if(n?.ok!==!0){mo.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}mo.set({game:e,plan:n})}}s(zx,"askDelete");var Fx=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function ZE(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:XE[e.code]??"Not now"}s(ZE,"why");function Ux({ctx:e}){let t=re(mo),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{mo.
set(null);let c=await Vt(e,Ki,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=ZE(l,n);return a(q,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?f("span",{children:[Fx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Fx(l.part,
n.choices.length===1)},l.part)}):[];return a(bt,{open:!!t,onOpenChange:s(l=>{l||mo.set(null)},"onOpenChange"),children:t?f(xt,{className:"cs-delete",children:[a(mt,{children:a(ht,{children:`Delete ${r}\
?`})}),n?null:a(st,{quiet:!0,children:"Reading the game…"}),a(Dt,{children:[...i,a(q,{onClick:s(()=>mo.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(Ux,
"DeleteDialog");var jx=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function eC(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(eC,"lastFlashedLine");function Oc({label:e,value:t,mono:n=!1}){return f("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(Oc,"Fact");function Gc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Gc,"Notes");function tC(e){if(e.step==="finding")return a(st,{children:"Looking for your Chromatic…"});if(e.step==="none")return f("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Gc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return f("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(q,{onClick:s(()=>{af(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:jx(t)},t.choice))}),a(Gc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return f("div",{className:"cs-col",children:[f("dl",{className:"cs-flash-facts",children:[a(Oc,{label:"Version",value:t.version??"—"}),a(Oc,{label:"Device",value:jx(t.device)}),
a(Oc,{label:"ROM size",value:Ct(t.sizeBytes,{unit:"KB"})}),a(Oc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:eC(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Gc,{diagnostics:e.diagnostics})]})}return f("div",{className:"cs-col",children:[a(st,{children:"Re\
ading the game…"}),a(Gc,{diagnostics:e.diagnostics})]})}s(tC,"body");function nC(e){let t=a(q,{disabled:e.step==="sending",onClick:Ra,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(q,{onClick:s(()=>{Na(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(q,{disabled:e.step===
"sending",onClick:s(()=>{_x(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(nC,"actions");function lf({surface:e}){let t=Tx(),n=!!(t&&t.surface===e);return a(bt,{open:n,
onOpenChange:s(r=>{r||Ra()},"onOpenChange"),children:n?f(xt,{className:"cs-flash",children:[a(mt,{children:a(ht,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),tC(t),a(Dt,{children:nC(
t)})]}):null})}s(lf,"FlashDialog");var rC=64*1024*1024,cf=192*1024;function qx(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(qx,"selected");function df(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>oC(t);let n=qx(e.files);return()=>n}s(df,"gameDrop");async function oC(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(oC,"folderFiles");async function sC(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(sC,"encode");async function Wx(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>rC||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function m(){if(!n())throw new Error("Cancelled");let h=await ye(tr,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(m,"flush");try{for(let{file:h,path:g}of o)for(let b=0;b<h.size||b===0;b+=cf){if(!n())return null;let y=h.slice(b,b+cf);(u+y.size>cf||
d.length>=64)&&await m(),d.push({path:g,offset:b,data:await sC(y)}),u+=y.size}return d.length&&await m(),n()?await ye(tr,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&ye(tr,{action:"discard",requestId:t}).catch(()=>{})}}s(Wx,"transferFiles");function $x({select:e,compact:t=!1}){let n=I(null),r=I(null),o=s(i=>{i.target.files.length&&e(qx(i.target.files)),i.
target.value=""},"change");return f("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(df(i.dataTransfer)())},children:[!t&&a(D,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&f(Ye,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),f("div",{className:"dl-buttons",children:[f("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(D,{name:"file",size:15}),"Choose file"]}),f("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(D,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s($x,"Import");function iC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(iC,"blocker");var aC=60,Hx=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function lC(e,t){return[...e].length>aC?"Too long":t.some(n=>Hx(n)===Hx(e))?"Taken":null}s(lC,"titleBlocker");var cC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function uf({title:e,
items:t}){return t.length?f("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(uf,"List");function dC({changes:e,plan:t}){let n=t.chats?.length??0;
return f("div",{className:"cs-dl-changes",children:[a(uf,{items:[...e.deleted,...n?[cC(n,"chat")]:[]],title:"Deleted"}),a(uf,{items:e.replaced,title:"Replaced"}),a(uf,{items:e.added,title:"Added"})]})}
s(dC,"Changes");function Yx({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,m]=R(()=>new Set);_(()=>m(new Set),[e]),_(()=>ws("game\
s.removed",A=>{A?.left&&m(w=>new Set(w).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(A=>{i(null),n(A)},"choose"),b=s(async()=>{let A={plan:null};i(A);let w;try{w=await ye(Ki,{action:"plan",
id:l.id})}catch(k){w={ok:!1,error:tt(k,"overwrite games")}}if(w?.ok!==!0){h(),F.notify({kind:"error",message:w?.error||"The game could not be read."});return}i(k=>k===A?{plan:w}:k)},"overwrite"),y=s(()=>[
a(mt,{children:a(ht,{children:`You already have ${l.title}`})},"head"),a(Dt,{children:[a(q,{onClick:s(()=>{b()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(q,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(q,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),x=s(()=>{let A=u?iC(
u):null;return[a(mt,{children:a(ht,{children:`Overwrite ${l.title}?`})},"head"),u?a(dC,{changes:d,plan:u},"changes"):a(st,{quiet:!0,children:"Reading the game…"},"reading"),a(Dt,{children:[a(q,{disabled:!u||
!!A,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?f("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(q,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=s(()=>{let A=o.title.trim(),w=lC(A,c.taken.filter(N=>!p.
has(N.id)).map(N=>N.title)),k=!!A&&!w,E=s(()=>{k&&g({choice:"rename",holder:l.id,title:A})},"submit");return[a(mt,{children:a(ht,{children:"Rename"})},"head"),a(il,{"aria-label":"Title",autoFocus:!0,onChange:s(
N=>i({title:N.target.value}),"onChange"),onFocus:s(N=>N.target.select(),"onFocus"),onKeyDown:s(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),E())},"onKeyDown"),value:o.title},"\
title"),a(Dt,{children:[a(q,{disabled:!k,onClick:E,size:"sm",title:w??void 0,variant:"default",children:w?f("span",{children:["Rename",a("em",{className:"cs-why",children:w})]}):"Rename"},"rename"),a(
q,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(bt,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(xt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?S():x(),"shown")()}):null})}s(Yx,"ConflictDialog");var Nr="game+source",Vx=s(e=>e.version&&"v"+e.version,"version"),ff=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),Qx=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),pf=s(e=>e.filter(Boolean).join(" · "),"join"),Lc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function Jx({game:e,library:t}){let n=Io(),
r=cn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(zt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(Jx,"Cart");function ns({name:e,children:t}){return f("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(ns,"Row");function Xx({game:e,library:t}){return f("div",{className:"\
cs-share-game",children:[a(Jx,{game:e,library:t}),f("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:pf([e.author,Vx(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:pf([Qx(e),ff(e),e.licence])})]})]})}s(Xx,"Hero");function uC({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return f(Ye,{children:[f("div",{
className:"cs-share-review",children:[f("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(D,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Lc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>f("div",{className:"dl-fs",children:[a(D,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Lc(o.size)})]},o.path))}):
null]})}s(uC,"Files");function Zx({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],m=[Nr,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Nr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],b=l.url.startsWith("https://github.com/");return f(Ye,{children:[f("div",{className:"\
dl-origin",children:[a(D,{name:u?"file-zip":b?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:f("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(Xx,{game:e}),m.length?a(ns,{name:"Contents",children:m.length===1?a("div",{className:"dl-label",children:m[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:m.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(ns,{name:"ROM",children:d?f("div",{className:"dl-label",children:[a(D,{name:"check",size:15}),d.path," · ",Lc(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Nr&&e.project?a(ns,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(ns,{name:b?"GitHub account access":"Connection",children:f("div",{className:"\
dl-yes",children:[a(D,{name:"shield",size:15}),b?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Nr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(uC,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(Zx,"PackageDetails");function ey({answer:e,mode:t,
result:n}){let r=t===Nr;return f("div",{className:"dl-hero",children:[a(Jx,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:pf([Vx(e),r?ff(e):Qx(e),Lc(e.modes[t].size)])}),f("div",{className:"\
dl-status",children:[a(D,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(ey,"Ready");function ty({game:e,approval:t}){return f(Ye,
{children:[a(Xx,{game:{...e,...t},library:e}),a(ns,{name:"Imported from",children:a("code",{children:t.origin})}),a(ns,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(ns,{name:"\
Build tools",children:a("div",{className:"dl-label",children:ff(t)})}),f("div",{className:"dl-warn",children:[a(D,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(ty,"BuildDetails");function pC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(pC,"origin");var ny=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),ry=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Ba({icon:e,children:t,...n}){return f("button",{className:"cs-share-primary",...n,children:[a(D,{name:e,size:16}),t]})}s(Ba,"Primary");function oy({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,m]=R(()=>pC(t.game)),[h,g]=R(null),[b,y]=R(null),[x,S]=R(null),[v,A]=R(
"game"),[w,k]=R(!1),[E,N]=R(null),[C,K]=R(null),[B,z]=R(!1),[T,P]=R(!1),[M,U]=R(null),[G,O]=R(t.build?t.game:null),[j,H]=R(null),W=I(0),le=vn(e),Y=r[M],V=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,ne=ny(x),Z=o.find(me=>me.id===(ne?.id??x?.conflict?.holder.id)),ee=Object.values(r).find(me=>me.kind==="install"&&me.game===x?.id&&it(me)),ge=T||it(Y)||!!(M&&!Y&&le[M]),de=ge||!!ee||Z&&it(fo(r,Z)),
L=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),X=ne&&ne.commit===x.commit&&(x.local||ne.ref===x.source.ref)&&ne.mode===v,oe=X&&(ne.repair??Z?.install?.repair),Ke=X&&!oe,Se=u?"Import":"D\
ownload",fe=v==="game"?"game":x?.rom?"game + source":"source",he=oe?"Restore ROM":Ke?"Installed":ne?.mode===v?"Update":Se+" "+fe,xe=V&&!G,ie=V?.playable===!0,ae=G?"Allow build?":xe?(ie?"Game":"Source")+
(u?" imported":" downloaded"):t.game?"Download game":"Add game";function Ne(){W.current++,k(!1),N(null),S(null),g(null),y(null),K(null),U(null),l(null)}s(Ne,"reset");async function Qe({selection:me,access:wt=null,
build:Ce,chooseAccount:se=!1}={}){Ne();let Je=W.current,Ze=s(()=>Je===W.current,"active");k(!0),g(wt);try{if(se){let Fe=await ye(tr,{action:"accounts"});if(!Ze())return;Fe?.accounts?.length?y(Fe.accounts):
K({message:Fe?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Be=Ce?{action:"buildPreview",id:Ce.id}:{previewLink:p.trim(),...wt?{account:wt}:{}},Xe=me?await Wx(me,Zn(),
Ze,N):await ye(tr,Be,66e4);if(!Ze())return;if(Xe?.ok)if(Ce)H(Xe.approval);else{let Fe=ny(Xe),gn=t.source&&Fe&&Fe.id===t.game.id&&!Xe.local?Nr:Fe?.mode??Nr;A(Xe.modes[gn]?.ok?gn:Xe.modes.game?.ok?"game":
Nr),S(Xe),l(Xe.id)}else{let Fe=Be.previewLink&&Be.previewLink.length<=2048&&Xe?.code==="BAD_PARAMS";K({message:Fe?"Reload HermRetro to preview this game.":ry(Xe),code:Xe?.code})}}catch(Be){Ze()&&K({message:me?
Be.message:tt(Be,"read game links")})}finally{Ze()&&k(!1)}}s(Qe,"preview"),_(()=>(t.build?Qe({build:t.game}):t.drop?Qe({selection:t.drop()}):p&&Qe(),()=>{W.current++}),[]),_(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!V||G))&&n()},[Y?.state]);async function Ue(me){if(ge)return;if(!G&&x.conflict&&!me){z(!0);return}z(!1),P(!0),K(null);let wt=G?{action:"build",id:G.id,approval:j}:{reviewedSource:x.
source,commit:x.commit,mode:v,title:x.title,identity:x.id,...ne?{holder:ne.id,reviewedMode:!0}:{},...me?{conflict:me}:{}},Ce=await Vt(e,Gt,wt);P(!1),Ce.error?K({message:Ce.error}):U(Ce.job?.id??Ce.requestId)}
s(Ue,"start");async function _e(){if(!ge||G)return n();if(it(Y))try{let me=await ye(Gt,{action:"cancel",requestId:Y.id,game:Y.game});me?.ok?n():K({message:ry(me)})}catch(me){K({message:tt(me,"cancel d\
ownload")})}}s(_e,"cancel");function te(me){Ne(),d(me)}s(te,"tab");function we(me){Ne(),m(me)}s(we,"change");function je(){n(),ie?i(V.id):en(e,{id:V.id,source:!0})}s(je,"finish");function Oe(){let me=o.
find(wt=>wt.id===V.id)??{...x,id:V.id};O(me),Qe({build:me})}s(Oe,"build");let Ge=C?.message||Y?.error?.error,rt=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),At=w&&E!==null&&E<100?"Importing "+E+"%":"Reading…";
return a(bt,{open:!0,onOpenChange:me=>{me||n()},children:f(xt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:me=>{
t.opener?.isConnected&&(me.preventDefault(),t.opener.focus())},children:[a(mt,{className:"cs-share-header",children:a(ht,{className:"cs-share-heading",children:ae})}),f("div",{className:"cs-share-body",
children:[!xe&&!G&&f("div",{className:"dl-sources",children:[f("button",{disabled:ge,"aria-pressed":u,onClick:()=>te("local"),children:[a(D,{name:"folder-opened",size:16}),"Import from computer"]}),f(
"button",{disabled:ge,"aria-pressed":c==="github",onClick:()=>te("github"),children:[a(D,{name:"github",size:16}),"Download from GitHub"]})]}),G?j?a(ty,{game:G,approval:j}):null:xe?a(ey,{answer:x,mode:v,
result:V}):x?a(Zx,{answer:x,mode:v,setMode:A,edit:Ne,account:h,busy:ge}):c!=="github"?w?null:a($x,{compact:!c,select:me=>{d("local"),Qe({selection:me})}}):f("div",{className:"dl-link-entry",children:[
a("h3",{children:"Game link"}),f("div",{className:"dl-origin",children:[a(D,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,
onChange:me=>we(me.target.value),onKeyDown:me=>{me.key==="Enter"&&p.trim()&&!w&&Qe()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>we(""),children:a(D,{name:"close",size:15})}):null]}),f("div",
{className:"dl-yes dl-access",children:[a(D,{name:"shield",size:15}),rt?"SSH":h?"@"+h:"No GitHub account access"]}),b?f("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),
a("div",{className:"dl-buttons",children:b.map(me=>f("button",{className:"dl-browse",onClick:()=>Qe({access:me}),children:["@",me]},me))})]}):null]}),w&&(u||G)?a("p",{role:"status",children:At}):null,
ee&&!ge?a("p",{role:"status",children:po(ee)}):null,Ge?a("p",{role:"alert",children:Ge}):null]}),f("div",{className:"cs-share-actions",children:[a("button",{disabled:ge&&!it(Y),onClick:_e,children:xe?
"Done":G?ge?"Close":"Not now":"Cancel"}),ge&&!G?a("button",{onClick:n,children:"Hide"}):null,G?a(Ba,{icon:"tools",disabled:!j||ge,onClick:()=>Ue(),children:ge?"Building…":"Allow build"}):xe?f("div",
{className:"dl-buttons",children:[ie?null:f("button",{onClick:Oe,children:[a(D,{name:"tools",size:15}),"Build ROM"]}),a(Ba,{icon:ie?"play":"folder-opened",onClick:je,children:ie?"Play":"Open project"})]}):
L?a(Ba,{icon:"refresh",onClick:()=>u?Ne():Qe(),children:u?"Choose again":"Preview again"}):x?a(Ba,{icon:"cloud-download",disabled:de||Ke||!x.modes[v]?.ok,onClick:()=>Ue(),children:ge?po(Y):he}):c==="g\
ithub"?f("div",{className:"dl-buttons",children:[C?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>Qe({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Ba,{icon:"arrow-right",disabled:w||!p.trim(),
onClick:()=>Qe(),children:w?At:"Preview"})]}):null]}),x?.conflict?a(Yx,{conflict:x.conflict,mode:B?v:null,onChoose:Ue,onClose:()=>z(!1)}):null]})})}s(oy,"DownloadDialog");var fC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function mC(e,t,n){let r=t.expect?.baseline??{},o=e?fo(n,e):null;return!e||it(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(mC,"changedSince");var hC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function gC(e){if(!e?.saveWarning)return fC;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(gC,"choices");function bC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${hC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(bC,"choiceTitle");function Ma({ctx:e,jobs:t,games:n}){let r=vn(e),o=Object.values(t).find(m=>m.state==="needsChoice"&&r[m.id])??null,i=o?n.find(m=>m.id===o.game)??
null:null,l=Hn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==ks&&(Dc(i?.install)||Ic(o.expect?.source?.url)||Ic(c.params?.reviewedSource?.url)),u=o?d||mC(i,o,t):!1;_(()=>{o&&u&&uo(e,o.id)},[o?.id,u]);let p=s(
async m=>{if(u||(uo(e,o.id),m==="keep_mine"||!c))return;let h=await Vt(e,c.method,{...c.params,choice:m,expect:o.expect});h.error&&F.notify({kind:"error",message:h.error})},"choose");return a(bt,{open:!!(o&&
!u),onOpenChange:s(m=>{!m&&o&&uo(e,o.id)},"onOpenChange"),children:f(xt,{className:"cs-dl-choice",children:[a(mt,{children:a(ht,{children:bC(o?.expect,i)})}),a(Dt,{children:gC(o?.expect).map(([m,h])=>a(
q,{onClick:s(()=>{p(m)},"onClick"),size:"sm",variant:m==="keep_mine"?"outline":"default",children:h},m))})]})})}s(Ma,"ChoiceDialog");async function Fc(e,t,n){let r=await Vt(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(Fc,"changeGame");var sy=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Fc(e,Gt,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Fc(e,Ni,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Fc(e,ks,{id:n.id}),"goBack"),reinstall:s(n=>Fc(e,Ni,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function xC({job:e}){return f("article",{className:"cs-gcard",children:[
a(zo,{disabled:!0,game:null,label:e.title,title:e.title}),f("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:f("span",{className:"cs-gs\
t warn",children:[a("i",{}),po(e)]})})]})]})}s(xC,"Installing");function yC({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>fo(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(it).map(o=>`${n[o.game]??o.title}: ${po(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(yC,"Announcer");function iy({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&it(l)&&l.game!==o);return f("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(xC,{job:l},l.id))]}):null,a(Ma,{ctx:e,games:n,jobs:r}),
a(yC,{games:n,jobs:r})]})}s(iy,"Downloaded");function wC({hardwareOn:e,onSetUpDevice:t}){return e?f("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):f("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(q,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(wC,"DeviceStrip");function ay({ctx:e,game:t,label:n="Install"}){let r=no(e),{ops:o}=sf([t]),i=_c(t,{busy:it(t.job)||_n(o[t.id]??t.deviceOp)});return[a(Ds,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>Na(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(lf,{surface:"bar"},"dialog"),r.dialog]}s(ay,"InstallButton");function vC({hardwareOn:e,
onSetUpDevice:t}){return e?f("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):f("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(vC,"DeviceChip");function kC({games:e,ops:t}){let n=e.map(r=>[r,Pc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(kC,"FlashAnnouncer");function AC({onNewGame:e}){return f("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:f("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(D,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),f("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(AC,"NewGameCard");function SC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=no(e),p=s(
()=>{u.start()},"onSetUpDevice"),m=t.data?.games,h=a(Px,{ctx:e,path:t.data?.gamesDir},"folder"),[g,b]=R(null),[y,x]=R(null),S=sy(e,b),v=f(q,{onClick:s(K=>b({opener:K.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(D,{name:"cloud-download",size:14}),"Add game"]},"add"),A=f(q,{onClick:c,size:"sm",variant:"default",children:[a(D,{name:"add",size:14}),"New game"]}),w=[g?a(oy,{ctx:e,
initial:g,games:m??[],jobs:n,onPlay:l,onReview:x,close:s(()=>{b(null),x(null)},"close")},"download"):null,a(lf,{surface:"shelf"},"flash"),u.dialog,a(Ux,{ctx:e},"delete"),a(kC,{games:m??[],ops:r.ops},"\
announce")],k=s(K=>a(Lx,{ctx:e,game:K,job:fo(n,K),changes:S,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:zx,onInstall:s(B=>u.start(B,z=>Na(B,"shelf",z)),"onInstall"),onMakeCover:d,
onPlay:l},K.id),"card"),E=a(iy,{ctx:e,reviewing:y,cards:(m??[]).filter(K=>K.section==="downloaded").map(k),games:m??[],jobs:n},"downloaded"),N=o?a(Kn,{children:o}):null;if(o&&!m?.length)return[a(Is,{title:"\
Your games"},"head"),f("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:N}),a("div",{children:A})]},"err")];if(!m)return[a(Is,{title:"Your games"},"hea\
d"),a(st,{quiet:!0,children:"Reading your games…"},"wait")];let C=s(K=>a("div",{className:"cs-library",onDragOver:s(B=>{B.dataTransfer.types.includes("Files")&&B.preventDefault()},"onDragOver"),onDrop:s(
B=>{B.dataTransfer.types.includes("Files")&&(B.preventDefault(),!g&&B.currentTarget.contains(B.target)&&b({drop:df(B.dataTransfer),opener:B.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:K}),
"library");return m.length?C([a(Is,{title:"Your games",children:[a(vC,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:A},"new")]},"head"),N?a("div",{role:"alert",children:N},
"err"):null,f("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),f("div",{className:"cs-shelf",children:[...m.filter(K=>K.section!==
"downloaded").map(k),a(AC,{onNewGame:c},"new")]})]},"mine"),E,h,...w]):C([a(wC,{hardwareOn:i,onSetUpDevice:p},"dev"),f("div",{className:"cs-empty",children:[f("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Kn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[v,a(q,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(Mx,{})]},"empty"),E,...w])}s(SC,"GamesPage");function ly({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Er(
e.ctx,e.viaProfile,e.games.data?.games),o=sf(e.games.data?.games);return Ix(e.viaProfile),a(SC,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{er("games.coverRequested",{game:i,prompt:Gx}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(ly,"Games");var cy=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Q};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
condary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.ch\
ange
i{flex:none}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-change\
s
h4{font:700 11px/1 ${Q};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;font:12px ${Q};gap:2px;
margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-download .cs-share-game .cs-cart{width:132px;flex:n\
one}
.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-title p{font-size:14px;color:var(--ui-text-primar\
y);
line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${Q};color:var(--ui-text-secondary)}.cs-download .cs-share-title{flex:1;min-width:\
0}
.cs-download .dl-origin,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons{display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;ma\
rgin:20px
0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${Q}}.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button{color:var(--ui-accent);backgrou\
nd:none;
border:0;padding:0;font:600 12px/1 ${Q}}.cs-download .cs-share-review{position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-re\
view
code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.cs-download .cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 1\
2px/1.5
${Q};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{font:12px/1.3 ${Q};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:1\
6px}
.cs-download .dl-sources{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.cs-download .dl-sources button{display:flex;align-items:center;justify-content:center;flex:1 1 185px;gap:7px;min-height:4\
2px;
border-radius:6px;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;cursor:pointer}.cs-download .dl-sources button[aria-pressed=tru\
e],
.cs-download .dl-sources button:hover{border-color:var(--ui-accent)}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var(--ui-accent) 75%,transparent);background:color-mix(in srgb,var(--ui-ac\
cent)
5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-size:24px}.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-\
download
.dl-browse{font:600 12px/1.2 ${Q};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary)}.cs-download .dl-status{display:flex;align-i\
tems:center;
justify-content:center;gap:8px;font:600 12px/1.4 ${Q};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link-entry h3{font-size:19px;color:var(--ui-text-secondary);\

margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-download .dl-warn{font-size:14px;line-height:1.5;\

display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-buttons{justify-content:center}.cs-download .\
dl-label{
font:12px/1.5 ${Q}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;justify-items:center;gap:15px;padding:26px 0}
.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-download .dl-hero code{line-height:1}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin\

input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;border:0}.cs-download .dl-origin>button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-do\
wnload
.dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert]{color:var(--ui-yellow)}.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-w\
rap:anywhere}
.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disabled{cursor:default}@media(max-width:530px),(max-height:600px){.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-gam\
e{
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var dy={id:"games",label:"Games",Page:ly,css:[Ex,cy,Cx,Sx],register(e){gx(e),Kx(e)},listens:{"games.removed":Nx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Mc],"emulator.barActions":[ay]}};var EC=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),py=s(e=>new Date(e).toLocaleString(),"date"),mf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),CC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function fy({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?f("details",{className:"cs-pr-files",children:[f("summary",{children:[t?mf(t,"commit")+" · ":"",mf(e.length,"file"),e.some(r=>r.added||r.removed)?f(Ye,{children:[
"　",f("b",{children:["+",n("added")]})," ",f("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>f("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(fy,"Files");function KC({ctx:e,game:t,pull:n}){let r=cn(t,!0),o=n.state==="merged";return f("article",{className:"cs-pr-card","data-state":n.state,children:[f("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,f("div",{className:"cs-pr-info",children:[f("div",{className:"cs-pr-line",children:[a(D,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ut,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
f("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:py(n.mergedAt||n.closedAt)}):null]})]}),f("div",{className:"cs-pr-foot",children:[a(fy,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?f(Ye,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?f("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?f("details",{children:[f("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>f("p",{children:[f("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(KC,"PullCard");function NC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return f("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?f("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?f(Ye,{children:[f("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?f("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?f("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?f("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(fy,{files:r.files}),r.preserved?.length?f("details",{children:[f("summary",{children:["Keepin\
g ",mf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,f("div",{className:"\
cs-pr-foot",children:[a(q,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(q,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(q,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:CC[r.kind]})]})]})}s(NC,"Review");function RC({ctx:e,act:t}){let n=ve(
{queryKey:[$,"contributionSetup"],queryFn:s(()=>ye(nr,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?f("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Sa,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(q,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(RC,"Connect");function BC({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[l,c]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(m){
c(!0);try{if(m)i(await ye(Co,{id:e.id,local:!0,account:m}));else{let h=await ye(tr,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:tt(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?f(Ye,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(m=>f(q,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(m)},children:["@",m]},m)):a(q,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?f("details",{children:[f("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(m=>a("code",{children:m},m))]}):null}s(BC,"Comparison");function uy({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Er(e,"contributions",[t]),u=vn(e),[p,m]=R(()=>Object.keys(u||{}).find(C=>u[C].params.id===t.id&&[Co,nr].includes(u[C].method))),[h,g]=R(""),
[b,y]=R(!1),x=d[p],S=b||!!(p&&(!x||it(x)));_(()=>{!p||it(x)||!x&&u?.[p]||(x||g("Connection interrupted. Check the latest status."),x?.state==="failed"&&g(x.error?.error||"Try again."),m(null),r())},[p,
x,u]);async function v(C){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(C)){let K=C==="installCli",B=await Vt(e,K?nr:Co,K?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
B.error?g(B.error):m(B.job?.id||B.requestId)}else{let K=await ye(Co,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});K?.ok||g(K?.error||"Try again."),r()}}catch(K){g(tt(K,"update cont\
ributions"))}finally{y(!1)}}s(v,"act");let A=n.pulls.filter(C=>C.state==="open"),w=n.pulls.filter(C=>C.state==="merged").sort((C,K)=>String(K.mergedAt).localeCompare(String(C.mergedAt))),k=n.pulls.filter(
C=>C.state==="closed"),E=s(C=>a(KC,{ctx:e,game:t,pull:C},C.number),"card"),N=f(Ye,{children:[S?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let C=o.filter(P=>A.some(M=>M.number===P.number)&&(P.kind!=="offline"||n.error)),K=C.filter(P=>["opened","updated"].includes(P.kind)).at(-1),B=C.filter(P=>!["opened","updated","retired",
"adopted"].includes(P.kind)),z=o.filter(P=>["synced","patch","build","retired","adopted"].includes(P.kind)),T=K&&A.find(P=>P.number===K.number);return!S&&!h&&!n.draft&&!n.setup&&!n.pending&&!T&&!B.length&&
!z.length?null:f("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[N,T?E(T):null,B.slice(-4).map(P=>f("div",{className:"cs-pr-news",children:[f("b",{children:["#",P.number]})," ",P.text]},
P.id)),z.map(P=>P.kind==="patch"?a(q,{variant:"link",size:"sm",onClick:()=>{dn(e,P.text,"Patch path copied.")},children:"Show patch in folder"},P.id):a("span",{children:P.text},P.id)),o.length&&(C.length||
z.length)?a(q,{size:"inline",variant:"link",disabled:S,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!S&&!n.draft?f("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!S?a(RC,{ctx:e,act:v}):null,n.draft?a(NC,{draft:n.draft,act:v,waiting:S||i}):null]})}return f("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,N,!A.length&&k.length?a(q,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?f(Ye,{children:[f("div",{className:"cs-pr-line",children:[a(D,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+py(n.checked*1e3):null,a(q,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(q,{size:"sm",variant:"ghost",
disabled:S,onClick:()=>{v("refresh")},children:"Refresh"})]}),f("h3",{children:["Open (",A.length,")"]}),A.map(E)]}):null,a(BC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(q,{size:"sm",variant:"link",onClick:()=>{
dn(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,w.length?f("details",{children:[f("summary",{children:["History (",w.length,")"]}),w.map(E)]},"merged"):null,k.length?f(
"details",{children:[f("summary",{children:["Closed (",k.length,")"]}),k.map(E)]},"closed"):null]})}s(uy,"Contributions");function my(e,t,n,r){let o=ze(),i=s(()=>{o.invalidateQueries({queryKey:[$,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[$,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[$,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=R(null),u=l&&c===t.id,p=ve({queryKey:[$,"contributions",t?.id,n],queryFn:s(()=>ye(Co,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),m=ve({queryKey:[
$,"contributionFiles",t?.id,n],queryFn:s(()=>ye(Co,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(v=>v.state==="open"),b=h.events.slice(h.events.findIndex(v=>v.id===h.ack)+1),y=b.some(v=>v.kind==="comment"&&g.some(A=>A.number===v.number)),x={game:t,ctx:e,data:h,unread:b,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},S=t.id+":"+n;return{header:t.install?f(Ye,{children:[f(q,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(D,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(v=>v.state==="merged")?"History":"Contributions",y||g.some(EC)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(bt,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?f(xt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(mt,{className:"cs-shar\
e-header",children:a(ht,{className:"cs-share-heading",children:"Contributions"})}),a(uy,{...x,modal:!0,local:m},S)]}):null})]}):null,inline:a(uy,{...x},S)}}s(my,"useContributions");var hy="buildDrafts",ti=new Map;function hf(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(hf,"key");function gy(e){let t=qe(e,hy);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(gy,"history");function by(e,t,n){if(!e.workspace||!t.persistent)return;let r=gy(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Te(e,hy,r.slice(0,20))}s(by,"save");function xy(e,t,n,r){let o=hf(e,t,n),i=ti.get(o);i&&(ti.delete(o),i.key=hf(e,r),i.persistent=!0,ti.set(
i.key,i),by(e,i,o))}s(xy,"bindDraft");function MC(e,t,n){let r=hf(e,t,n);if(!ti.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&gy(e).find(l=>l.key===r);ti.set(r,{key:r,persistent:o,value:be({text:i?.
text??"",attachments:[]})})}return ti.get(r)}s(MC,"messageDraft");function PC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&by(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(PC,"editMessage");
function yy(e,t,n){let r=MC(e,t,n);return PC(e,r,re(r.value))}s(yy,"useMessageDraft");var Bt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ni=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ri=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function zc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Bt(e.path);return f("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(D,{name:"close",size:10})}):null]})}s(zc,"AttachmentCh\
ip");var oi=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var wy=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),vy=new WeakMap;function ho(e,t){let n=t?t.join(","):"plain",r=vy.get(e);if(r||(r=new Map,vy.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&wy.has(p)){let m=d[wy.get(p)];c[u]=m>>16&
255,c[u+1]=m>>8&255,c[u+2]=m&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(ho,"paintSheet");function gf(e){return e<16?0:e/2-8}s(gf,"spriteOriginX");function Rr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=gf(r);for(let p of n??[]){let m=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,b=d?r-m-8:m,y=o-16-h;e.save(),e.translate(i+(b+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Rr,"drawSpriteFrame");function Uc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Uc,"spriteAnimations");function si(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(si,"spriteFrameMs");function Pa({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Xr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(go,{animate:n==="lg",loaded:i})})}s(Pa,"AssetThumb");function xf(e,t){let[n,r]=R(0);return Ru(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(xf,"useSpriteTick");function TC({loaded:e,
animate:t=!1}){let n=I(null),r=rs(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=xf(!!l,si(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,m=o.canvasHeight??o.frameHeight??16;return ce(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let b=4,y=p*b,x=m*b;h.width!==y&&(h.width=y),
h.height!==x&&(h.height=x),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let S=ho(r,o.palette??null);d?.length?Rr(g,S,d,{flip:u,height:m,left:0,scale:b,top:0,width:p}):g.drawImage(S,0,0,
o.frameWidth??p,o.frameHeight??m,0,0,p*b,m*b)},[r,d,u,p,m,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${m}`}})}s(TC,"SpriteImage");function go({
loaded:e,animate:t=!1}){return e.sprite?a(TC,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(go,"SheetFrame");function ii({asset:e}){let{state:t,asset:n}=$t(e.path,e.version);return t===
"ok"?a(go,{loaded:n}):null}s(ii,"AssetImage");function ky({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return f("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Pa,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
ky,"AssetStrip");var bf=new WeakMap;function rs(e,t=null){let[n,r]=R(()=>(t&&bf.get(t))??null);return _(()=>{let o=(t&&bf.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&bf.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(rs,"useImage");function Ay({image:e,frame:t,scale:n}){let r=I(null);return ce(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(Ay,"FrameCanvas");var jc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Sy=/(^|\s)@([^\s@]{0,40})$/;function Ey({items:e,query:t,index:n,onPick:r,onHover:o}){return f("div",{className:"cs-b-mention",role:"listbox",children:[f("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>f("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(_C,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:jc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Re} draws them.`}):null]})}s(Ey,"MentionPicker");function ai(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return ye(zm,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(ai,"useProjectAssets");function _C({asset:e}){let{state:t,
asset:n}=$t(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(go,{loaded:n}):null})}s(_C,"AssetTile");function qc(e,t,n=""){let r=io.get(),o=r[e];io.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(qc,"attachToBuild");function Cy({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:m=null,review:h=null,ctx:g,conversation:b}){let{text:y,setText:x,attachments:S,setAttachments:v,submit:A}=yy(g,b,p),[w,k]=R(
null),[E,N]=R(0),C=re(io)[c??""]??null,K=I(null),B=ai(w&&p?p.id:null,w?"open":"closed"),z=(w?.query??"").toLowerCase(),T=Array.isArray(B)?B.filter(O=>!z||String(O.name).toLowerCase().includes(z)||String(
O.file??"").toLowerCase().includes(z)).slice(0,8):B===!1?[]:null;_(()=>{C&&!C.used&&(io.set({...io.get(),[c??""]:{...C,used:!0}}),C.attach?.length&&v(O=>Bp(O,C.attach)),C.text&&x(O=>O.trim()?`${O.trimEnd()}\

${C.text}`:C.text),oi(()=>K.current?.focus?.()))},[C?.seq,c]),ce(()=>{let O=K.current;O&&(O.style.height="auto",O.style.height=`${Math.min(O.scrollHeight,200)}px`)},[y]),ce(()=>{n&&k(null)},[n]);let P=s(
(O,j)=>{let H=p?Sy.exec(O.slice(0,j??O.length)):null;H?(k({start:(j??O.length)-H[2].length-1,query:H[2]}),N(0)):k(null)},"track"),M=s(O=>{if(!O||!w||t)return;let j=K.current,H=j?.selectionStart??y.length,
W=`${y.slice(0,w.start)}${y.slice(H)}`.replace(/^\s+$/,"");x(W),v(le=>Bp(le,[{path:O.path,name:O.name}])),k(null),oi(()=>{j?.focus?.(),j?.setSelectionRange?.(w.start,w.start)})},"choose"),U=s(()=>{let O=K.
current,j=O?.selectionStart??y.length,H=y.slice(0,j),W=H&&!/\s$/.test(H)?" @":"@",le=`${H}${W}${y.slice(j)}`;x(le),k({start:j+W.length-1,query:""}),N(0),oi(()=>{O?.focus?.(),O?.setSelectionRange?.(j+W.
length,j+W.length)})},"openPicker"),G=s(async()=>{!y.trim()&&!S.length||t||r||(k(null),await A(i))},"send");return m?f("div",{className:"cs-b-comp asking",children:[d,m,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ot,{label:`Stop ${Re}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):f("div",{className:"cs-b-comp",children:[d,h,w&&p&&!t?a(Ey,{index:E,items:T,onHover:N,onPick:M,query:w.query}):null,S.length?a("div",{className:"cs-b-ch\
ips",children:S.map(O=>a(zc,{item:O,disabled:t,onRemove:s(j=>v(H=>H.filter(W=>oo(W)!==oo(j))),"onRemove")},oo(O)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>k(null),
"onBlur"),onChange:s(O=>{x(O.target.value),t||P(O.target.value,O.target.selectionStart)},"onChange"),onKeyDown:s(O=>{if(!t&&w&&p){let j=T?.length??0;if(O.key==="Escape"){O.preventDefault(),k(null);return}
if(j&&(O.key==="ArrowDown"||O.key==="ArrowUp")){O.preventDefault(),N(H=>(H+(O.key==="ArrowDown"?1:j-1))%j);return}if(j&&(O.key==="Enter"||O.key==="Tab")&&!O.shiftKey){O.preventDefault(),M(T[Math.min(E,
j-1)]);return}}O.key==="Enter"&&!O.shiftKey&&!O.nativeEvent?.isComposing&&(O.preventDefault(),G())},"onKeyDown"),placeholder:o,ref:K,rows:1,value:y}),f("div",{className:"cs-b-comp-row",children:[p?a(Ot,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:f(q,{"aria-label":"Mention an asset",disabled:t,onClick:U,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Ot,{label:`Stop ${Re}`,children:f("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!S.length,onClick:G,type:"button",children:[
a(D,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(Cy,"BuildComposer");var IC="Quicker replies. Uses more of your plan";function Ky({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=ir(e),l=ar(e),c=l.find(([d])=>d===t.effort);return f("div",{className:"cs-b-mp-effor\
t",children:[f("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:kt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],m)=>f("button",{...da(l.map(([h])=>h),t.effort,m,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(D,{name:"check",size:12},"check"):null]},d))}),r?null:f("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(Ky,"EffortColumn");function Ny({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return f("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(D,{name:"zap",size:11},"zap"),"Fast"],IC]].map(([c,d,u,p],m)=>a("button",{...da(["normal","fast"],t?"fast":"normal",m,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Re} finishes this turn`}):f("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(D,{name:"chevron-right",size:11},"go")]})]})}s(Ny,"SpeedBar");var DC=560,OC=500,GC=440;function LC(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(LC,"panelArea");function Ry({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:m=!1,effortLocked:h=!1,up:g=!0,draft:b=!1}){let[y,x]=R(!1),[S,v]=Pi(e),A=I(null),w=I(null),k=i?.data,E=pe(()=>Go(k),[k]),N=b?null:k,
C={model:n?.model??t?.model??N?.model??null,provider:n?.provider??t?.provider??N?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=pe(()=>jr(E),[E]),B=Gi(E,C.provider),z=B?.
slug??C.provider,T=!!(k&&C.provider&&!B&&Array.isArray(k.providers)),P=b&&!i?.isError&&!i?.isPending&&!C.model&&E.length>0,M=B?.capabilities?.[C.model]??null,U=Ti(E,S,B?.slug),G=!U.needle&&U.activeTab===
z&&qr(z,M),O=C.model?kt(C.model).name:"Default model",[j,H]=R(null),W=!!(j&&j.width<OC),le=!!(j&&j.width<GC);ce(()=>{if(!y||!A.current?.getBoundingClientRect){H(null);return}let ne=s(()=>{if(!A.current)
return null;let ge=A.current.getBoundingClientRect().left,{start:de,end:L,clip:X}=LC(A.current),oe=Math.min(DC,L-de-24),Ke=Math.max(de+12-ge,Math.min(0,L-12-ge-oe));return H(Se=>Se&&Se.left===Ke&&Se.width===
oe?Se:{left:Ke,width:oe}),X},"measure"),Z=ne(),ee=Z?Rt(ne,Z):null;return window.addEventListener("resize",ne),()=>{ee?.(),window.removeEventListener("resize",ne)}},[y]),xr(y,A,()=>x(!1),{event:"moused\
own",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(U.openTab(null),oi(()=>w.current?.focus?.()))},[y]),_(()=>{o&&x(!0)},[o?.message]);let Y=s(ne=>{x(!1),!m&&(b||ne.model!==C.model||ne.provider!==
z)&&l(Ks(C.fast,ne),ne)},"choose"),V=s(()=>x(!1),"close");return f("div",{className:P?"cs-b-mp recover":"cs-b-mp",ref:A,children:[P&&f("span",{className:"cs-b-model-warning",children:[a(D,{name:"warni\
ng",size:14}),"Model unavailable"]}),f("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${T?" warn":""}`,disabled:m,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),x(!y)},"onClick"),title:C.model?`${C.model} · ${B?.name??C.provider??""}`:"Model and effort",type:"button",children:P?["Choose model"]:[T?a(D,{name:"war\
ning",size:12}):a(ln,{className:"cs-b-mp-mark",letters:K.get(B?.slug)??lu(z),slug:z}),a("span",{className:"cs-b-mp-name",children:T?`${C.provider} is signed out`:O}),T?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),T?null:a("span",{className:"cs-b-mp-effortname",children:_o(C.effort)}),!T&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
D,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Re} finishes this turn`,children:"next message"}):null,a(D,{name:"chevron-down",size:11})]}),y?f("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${W?" narrow":""}${le?" tiny":""}`,role:"dialog",style:j?{left:j.left,width:j.width}:void 0,children:[o?f("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(q,{onClick:u,size:"sm",children:"Use it"}),a(q,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,f("div",{className:"cs\
-b-mp-body",children:[a(_i,{browse:U,failed:i?.isError,known:!!k,marks:K,narrow:W,onChoose:Y,onConnect:Cs(V),onStar:v,picked:s(ne=>ne.model===C.model&&ne.provider===z,"picked"),providers:E,search:w,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Ky,{caps:M,disabled:m||h,narrow:W,onEffort:c,shown:C})]}),a(Ny,{disabled:m||!!o,fast:C.fast,held:r,narrow:W,
onFast:s(ne=>d(ne,{model:C.model,provider:C.provider}),"onFast"),onManage:Cs(V),speed:G})]}):null]})}s(Ry,"ModelPicker");function By({ctx:e,stored:t,chat:n,disabled:r}){let o=Oo(n?.runtime??null,!!n?.
runtime);return a(Ry,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>Ub(t),"onCancelConfirm"),onConfirm:s(
()=>{kr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{bc(t,{effort:i})},"onEffort"),onFast:s(i=>{bc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{bc(t,{...i,fastOk:qr(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(By,"ChatModelPicker");function yf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(Ry,{ctx:e,draft:!0,disabled:i,effortLocked:!Li(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(yf,"DraftModelPicker");var wf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var My=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),vf=s((e,t,n="a file")=>r=>{let o=Bt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
FC={music:"music",sound:"sound","music sound":"music and sound"},zC=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?FC[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),UC={...wf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:zC,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
matic feed"],play:["Streaming to the Chromatic","Streamed to the Chromatic"],flash:["Writing the cartridge","Wrote the cartridge"],setup:["Setting up the Chromatic","Set up the Chromatic"],skill_view:s(
e=>[`Reading the ${My(e)} guide`,`Read the ${My(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:vf("Writing","Wro\
te"),patch:vf("Editing","Edited"),read_file:vf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Bt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Ta=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(wf))t===null&&Ta.add(e);var kf=new Set(["rom_build","web_build","web_preview","present_game"]),Af=/\.(png|gif|jpe?g|webp)$/i,
Kt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Qt(e){let t=Kt(e.name),n=UC[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outc\
ome unknown"];if(r)return r;let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Qt,"stepWords");function Py(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)
return e.progress.message;if(Kt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(Py,"stepDetail");function Ty(e,t){return typeof e!="string"||!Af.test(e)?null:ni(e)?e.replace(/^file:\/\//,""):ri(t,e)}s(Ty,"image\
Path");function _y(e,t){return e.state!=="done"||!Kt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Ty(n,t)).filter(n=>n&&Br(n)==="Playtest frame")}s(_y,"capturedFrames");function Iy(e,t){
let n=[],r=s(o=>{let i=Ty(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(Iy,"stepImages");function Br(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Br,"assetKind");var jC=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Dy(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(jC)){let i=o[2].trim().replace(/^file:\/\//,""),l=ni(i)?
i:ri(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(Dy,"replySegments");function _a(e,t){return e.flatMap(n=>Dy(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Br(r.path),step:"In th\
e reply",at:n.at??null})))}s(_a,"replyAssets");function qC({asset:e,line:t,onOpen:n,featured:r}){let o=al(),{state:i,code:l,asset:c}=Xr(e.path,e.version);if(i==="none")return Si?a(Si,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return f("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(go,{loaded:c})}),f("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(qC,"ReplyImage");var kn=zr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=Dy(e.text,t),i=_a(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(qC,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),m=l[l.length-1];m?.images?m.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(Si?a(Si,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var $c=Mt(!1),li=Mt({aside:null,tail:null}),Wc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],bo=Object.fromEntries(Wc),ci=["style","title","cover"],Hc="Approved: ",WC=new RegExp(`^${Hc}(${Wc.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),Oy=s(e=>WC.test(e),"isApproval");function $C(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s($C,"planStep");var HC=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Gy({plan:e,work:t,onWork:n}){let r=Wc.findIndex(([o])=>o===$C(e));return f("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:Wc.map(([o,i],l)=>f("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(D,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(Gy,"PlanTrack");function YC(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(YC,"sections");function Ly({plan:e}){let t=ci.map(
n=>[n,e.approved.includes(n)?HC(e,n):null]).filter(([,n])=>n?.image);return f("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...YC(e.sheet).map(([n,
r])=>f("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>f("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:bo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),f("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Re}`})]})]})}s(Ly,"PlanSheet");function Mr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Mr,"deriveTurns");function Ia(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=e.items.some(E=>E.kind==="clarify");for(let E of e.items)if((E.kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",item:E});else if(E.
kind==="tools")for(let N of E.tools){let C=Kt(N.name),K=C==="build_report"&&N.state!=="failed"?N.info?.report??N.report:null;K&&(l=K,c=N.info?.reportedAt??N.finishedAt??N.startedAt??null),!Ta.has(C)&&
!(C==="clarify"&&d)&&n.push({type:"step",tool:N})}else E.kind==="clarify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?o.push(E):E.kind==="end"&&(i=E);let u=n.
length;for(;i&&u>0&&n[u-1].type==="thought";)u--;let p=n.findIndex(E=>E.type!=="text"),m=p===-1||p>=u?u:p,h=Math.max(m,n.slice(0,u).findLastIndex(E=>E.type!=="text")+1),g=n.slice(0,m),b=n.slice(h,u),y=[
...n.slice(m,h),...n.slice(u)].map(E=>E.type==="text"?{type:"note",item:E.item}:E),x=y.filter(E=>E.type==="step").map(E=>E.tool),S=[],v=[];for(let E of x){let N=_y(E,t),C=new Map;for(let K of Iy(E,t)){
let B=S.findIndex(P=>P.path===K),z=QC.test(Kt(E.name))&&(B===-1||S[B].looked);B!==-1&&S.splice(B,1);let T={path:K,version:E.id,kind:Br(K),step:Qt(E)[1],at:E.startedAt??null,looked:z};S.push(T),C.set(K,
T),!N.length&&!z&&T.kind==="Playtest frame"&&v.push(T)}for(let K of N)v.push(C.get(K))}let A=x.filter(E=>kf.has(Kt(E.name))),w=A[A.length-1]??null,k=[...x].reverse().find(E=>Kt(E.name)==="present_game"&&
E.state==="done")??null;return{intro:g.map(E=>E.item),outro:b.map(E=>E.item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:y,steps:x,prompts:r,errors:o,end:i,assets:S,frames:v,built:A.some(
E=>E.state==="done"),buildFailed:w?.state==="failed"?w.info?.error??"The build failed.":null,buildState:Ef(Sf(e)),report:l,reportAt:c,note:k?.info?.note??null,delivery:k?.args?.unfinished?null:k?.info?.
delivery??null,unfinished:_p(l?.unfinished,k?.info?.unfinished),running:x.find(E=>E.state==="running")??null}}s(Ia,"turnParts");var VC=new Set(["rom_build","web_build"]);function Sf(e){let t=null;for(let n of e.
items)if(n.kind==="tools")for(let r of n.tools)VC.has(Kt(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(Sf,"lastCompile");function Ef(e){return e?e.state==="done"?"built":e.
state:null}s(Ef,"compileState");function Fy(e){return Kt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(Fy,"isGameBuild");function Yc(e){let t=[];return e.forEach((n,r)=>{let o=Sf(n),
i=Ef(o);if(!i)return;let l=null,c=null,d=null,u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){Kt(g.name)==="build_report"&&g.state!=="failed"?l=g.
info?.report??g.report??l:Kt(g.name)==="present_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let b of g.state==="failed"?[]:g.info?.images??[])Br(b)==="Playtest frame"&&(u={path:b,version:g.
id,kind:"Playtest frame"})}let p=String(n.user?.text??"").trim(),m=Oy(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(m?m.length>48?`${m.slice(0,47)}…`:m:`Build ${t.length+1}`),endAt:d,unfinished:!!_p(l?.unfinished,c),buildRef:Fy(o)?o.info?.buildRef??
null:null,resultCall:Fy(o)?o.resultCall??null:null,thumb:u})}),t}s(Yc,"buildHistory");function zy(e){let t=Ef(Sf(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&kf.has(Kt(r.name))))}s(zy,"turnBuilt");var QC=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function Vc(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of _a(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(Vc,"madeAssets");var JC={failed:"error",stopped:"debug-stop",unknown:"question"},XC=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),os=zr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Qt(t),d=t.state==="running",u=Py(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return f("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(D,{name:JC[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Kt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(ky,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Ms(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),XC);var ZC=[];function Uy(e,t){let n=[],r=[],o=s(()=>{r.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:r.map(i=>a(os,{assets:ZC,tool:i},i.id))},`s${n.length}`)),r=[])},"endRun");for(let i of e)
i.kind==="assistant"?(o(),n.push(a(kn,{featuredPaths:[],item:i,onOpenAsset:null,root:t},`a${n.length}`))):i.kind==="tools"&&r.push(...i.tools.filter(l=>!Ta.has(Kt(l.name))));return o(),n}s(Uy,"workBlo\
cks");var eK=s(e=>e.name===so&&(!e.args?.action||e.args.action==="spawn"),"spawns"),qy=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(eK):[]),"spawnSteps"),Qc=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),jy=s((e,t)=>!!Qc(e)&&Qc(e).slice(0,400)===Qc(t).slice(0,400),"sameGoal");function Wy(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:Qc(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(Wy,"helperOf");function tK(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,m=[];for(let g=0;g<d;g++){let b=i?.refused.find(E=>E.index===g)??null,y=i?.results.find(E=>E.index===g)??b,x=i?.subagentIds[g]??
y?.subagentId??null,S=c[g]??"",v=s(E=>x?E.id===x:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?jy(E.goal,S):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&jy(E.goal,S)),"matc\
hes"),A=b?null:t.find(E=>!n.has(E.id)&&v(E))??null;A&&n.add(A.id);let w=i?dc(o,i,g):null,k={delegationId:u,callId:p,index:g,goal:S};m.push(Wy(`${e.id}:${g}`,g,S,{found:A,task:w,result:y,id:x,origin:k,
tool:e}))}return(!!i||m.some(g=>g.live||g.noticed))&&m.length?{stepId:e.id,ids:l,delegation:i,helpers:m}:null}s(tK,"spawnHelpers");function nK(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(nK,"noticedHelper");function rK(e){let t=e.flatMap(qy).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(rK,"namedIds");function Jc(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:rK(e),notices:cc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=qy(d).reverse().map(p=>tK(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>Wy(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],m=d.user?.notice?{...d.user.notice,helper:nK(i,d.user.notice)}:null;(p.length||m)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:m})}return c}s(
Jc,"helperGroups");var oK=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function Xc(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&oK(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(Xc,"findHelper");function $y(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s($y,
"withoutHelperSteps");var sK=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function iK(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return sK.find(([l])=>l.test(i))?.[1]??null}s(iK,"helperProvider");var aK=s(()=>null,"NO\
NE"),Da=Mt(aK);function Zc(e){let n=Oo(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return pe(()=>{let i={model:r,provider:o};return l=>iK(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(Zc,"useHelperProviders");var Hy=s(e=>et(Da)(e),"useHelperProvider");var ed={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function Yy({name:e,text:t},n){let r=Qt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Bt(t))?`${r} · ${t}`:r}s(Yy,"toolLine");function Vy(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?Yy(t,!t.done):t?.text??""}s(Vy,"helperLine");function Qy(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>Yy(n,t&&r===e.tail.length-1))}s(Qy,"helperTail");function xo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(xo,"helperElapsed");function Jy(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>xo(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&xo(l,t)!=null?l.startedAt+xo(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(Jy,"groupElapsed");var di=s(e=>e==null?"":Ms(e),"elapsedWords");function Oa({status:e,model:t=null}){let n=Hy(t);return f("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(ln,{className:"cs-b-hp-logo",slug:n,fallback:a(D,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Oa,"HelperAvatar");function lK({helper:e,now:t}){let n=xo(e,t),r=Qy(e),o=[e.model?["Model",kt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",di(n)]:null].filter(Boolean);return f("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(lK,"HelperCard");function Xy({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=Vy(e),time:c=null}){let[d,u]=R(!1),p=ed[e.status];return f("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[f("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Oa,{model:e.model,status:e.status}),f("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??di(xo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(D,{name:"chevron-right",size:12})})]}),d&&o?a(lK,{helper:e,now:t}):null]})}s(Xy,"HelperRow");function cK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
f("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(cK,"Summary");function Zy({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),l=Cn(i),c=e.
map(d=>a(Xy,{helper:d,now:l,onOpen:s(()=>Op(t,d),"onOpen"),selected:d===n},d.key));return f("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[f("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Oa,{model:d.model,status:d.status},d.key))}),f("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(cK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:di(Jy(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(D,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(Zy,"HelperGroup");function e0({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(Xy,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>Op(n,e.helper):null,time:Ps(t),title:o})})}s(e0,"HelperNotice");function t0({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await xc(t,o)}finally{r(!1)}},"stop");return f("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(q,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(t0,"HelperWaiting");var n0="buildHelperWidth",td=320,i0=420,r0=16,o0=s(e=>Number.isInteger(e)&&e>=td?e:null,"saved"),s0=s((e,t)=>Math.round(Math.max(td,Math.min(e,t-i0))),"fitWidth");function a0(e){let[t,n]=R(()=>o0(qe(e,
n0))),r=De((o,i=!0)=>{let l=o0(o);n(l),i&&Te(e,n0,l)},[]);return[t,r]}s(a0,"useHelperWidth");var l0=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function dK(e){let[t,n]=R({now:null,max:null});return ce(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(td,i.clientWidth-i0);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Rt(l,o,i)},[]),t}s(dK,"useBounds");function c0({width:e,onWidth:t}){let n=I(null),r=I(null),[o,i]=R(!1),l=dK(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":td,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?r0:u.key==="ArrowRight"?-r0:0;if(p&&!r.current){u.preventDefault();let{
room:m,width:h}=d(u.currentTarget),g=s0(h+p,m);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=s0(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(c0,"PanelEdge");var uK=2500,pK=10;function fK(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let m=!0;try{for(let h=0;h<pK;h++){let g=await qb(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){m=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){m=!Ee(h).notLoaded}!l&&r&&m&&(c=setTimeout(p,
uK))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(fK,"useHelperTranscript");function d0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=et(un),l=e?.items,c=e?.helpers,d=pe(()=>Mr(
l??[]),[l]),u=pe(()=>Xc(Jc(d,c),n),[d,c,n]),p=u?.status==="working",m=Cn(p),h=Zc(e),g=fK(t,e?.runtime??null,u?.id??null,p),b=pe(()=>Ar(g,p).filter(A=>A.kind!=="user"),[g,p]),y=I(null),x=I(!0);if(ce(()=>{
x.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[b]),_(()=>{u||hc()},[u]),!u)return null;let S=ed[u.status],v=di(xo(u,m));return a(Da.Provider,{value:h,children:f("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(c0,{onWidth:o,width:r}),f("div",{className:"cs-b-hp-panel-head",children:[a(Oa,{model:u.model,status:u.status}),f("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${kt(u.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:hc,type:"button",children:a(D,{name:"close",size:14})})]}),f("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let w=A.currentTarget;x.current=w.scrollHeight-w.scrollTop-w.clientHeight<48},"onScroll"),ref:y,children:[u.goal?f("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...Uy(b,i),!p&&u.summary&&!b.some(A=>A.kind==="assistant")?a(kn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),f("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Oa,{model:u.model,status:u.status}),a("span",{children:[S,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(q,{onClick:s(()=>{xc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(q,{onClick:hc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(d0,"HelperPanel");function nd(e,t){let n=et(un),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return ye(Lm,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(nd,"useAssetInfo");function u0(e,t){let n=et(un),r=Zu(),[o,i]=R({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(u=>Xu(u,t,n,({asset:p})=>{if(!p)return;let m=document.createElement("img");m.onload=()=>c&&i(h=>({...h,[u]:m})),m.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(u0,"useImages");var Cf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],mK=["Right","Left","Up","Down"],hK=/^(.*?)\s*\b(right|left|up|down)$/i,rd=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function p0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Cf.some(([u])=>u===d.kind)).map(d=>i(rd(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Cf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(p0,"pieceSections");function od(e){let t=[];for(let n of e){let r=n.name.match(hK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(od,"spriteStates");var sd=s(e=>mK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),ui=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function f0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(f0,"livelyState");var m0=s(e=>Cf.find(([t])=>t===e)?.[1]??null,"sectionName");function h0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(h0,"isCurrent");var ss=Mt(()=>{}),g0=[1,2,3,4,6,8,12,16],id=s(e=>g0.find(t=>t>e)??16,"zoomIn"),ad=s(e=>[...g0].reverse().find(t=>t<e)??1,"zoomOut");function b0(e){let[t,n]=R({width:0,height:0});return ce(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Rt(o,r)},[]),t}s(b0,"useBoxSize");function x0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(x0,"fitScale");function y0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Ay,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(y0,"ImageStage");function pi({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=I(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ce(()=>{let p=c.current,m=p?.getContext?.("2d");if(!m||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),m.imageSmoothingEnabled=!1,m.clearRect(0,0,p.width,p.height);let b=ho(e,i);l&&(m.globalAlpha=.28,Rr(m,b,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),m.globalAlpha=1),Rr(m,b,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(pi,"SpriteFrameCanvas");function gK({scale:e,setZoom:t}){return f("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(ad(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(id(e)),"onClick"),type:"button",children:"+"})]})}s(gK,
"ZoomControl");function w0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=I(null);return _(()=>{let p=l.current;if(!p||!d)return;let m=s(h=>{h.preventDefault(),
i(h.deltaY<0?id(o):ad(o))},"onWheel");return p.addEventListener("wheel",m,{passive:!1}),()=>p.removeEventListener("wheel",m)},[d,o]),f("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let m=l.current;p.button!==0||!m||m.scrollWidth<=m.clientWidth&&m.scrollHeight<=m.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:m.scrollLeft,top:m.scrollTop},
m.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let m=l.current;u.current&&m&&(m.scrollLeft=u.current.left-(p.clientX-u.current.x),m.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(D,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(D,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(gK,{scale:o,setZoom:i}):null,c?f("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Re} is working on it`})]}):null]})}s(w0,"StageViewport");function is(e=t=>t.parentElement){let t=I(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(is,"useInList");function bK({piece:e}){let{asset:t}=$t(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Bt(e.path)})}s(bK,"PieceName");function Kf({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(ii,{asset:e}):null})}s(Kf,"PieceThumb");function xK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=is();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),f("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(D,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Kf,{near:l||
t,piece:e}),l||t?a(bK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Bt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(xK,"P\
ieceRow");function yK({sprite:e,state:t,position:n}){let r=ui(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return f("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(pi,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(yK,"StateRow");function v0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
xK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,m)=>a(yK,{position:m,sprite:r,state:p},`${c.key}:${m}`)):[]]})])})}s(v0,"PieceList");var Nf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],wK=["all","new","noted"],vK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],k0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),A0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function kK(e,t,n){let r=(e||[]).filter(o=>Nf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(Nf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(kK,"artFilters");function S0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(S0,"artMarks");function AK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:vK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return f("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(AK,"ArtRail");function E0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=is(),l=et(ss),c=rd(e);return f("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[f("span",{className:"cs-b-pm-pic",children:[i&&t?a(ii,{asset:c}):null,...S0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(E0,"ArtTile");function SK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=ui(e,sd(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return f("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(pi,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(SK,"StateTile");function EK({asset:e,awake:t}){let n=et(ss),r=rd(e),
[o,i]=R(t);t&&!o&&i(!0);let l=nd(o?e.path:null,e.modifiedAt),{asset:c}=$t(t?r.path:null,r.version),d=rs(c?.dataUrl,c),u=l?.sprite??null,p=pe(()=>od(Uc(u)),[u]),m=t&&p.some(g=>Object.values(g.byDirection).
some(b=>b.frames.length>1)),h=xf(m,si(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,b)=>a(SK,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},b)):a(E0,{asset:e,awake:t})})}s(EK,"SpriteSet");function CK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=is();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[f("b",{children:[a("span",{children:e.name},"name"),...S0({fresh:n,noted:r})]},"name"),i?a(EK,{asset:e,awake:t},"states"):null]})}s(CK,"SpriteRow");function C0({game:e,notes:t,
since:n}){let r=ai(e?.id,e?.sourceDigest),[o,i]=R("all"),[l,c]=is(()=>null),d=I(null),u=kK(r,t,n),p=new Set(u.new.map(h=>h.path)),m=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),f("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?f("div",{className:"cs-b-pm-art",children:[a(AK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Nf.
flatMap(([h,g])=>{let b=u[o].filter(y=>y.kind===h);return b.length?[wK.includes(o)?a("small",{children:g},`h:${h}`):null,...b.map(y=>a(h==="sprite"?CK:E0,m(y),y.path))]:[]})})]}):null]})}s(C0,"ArtCard");function K0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(K0,"Screen");function Vn(e,t=!1){return!!(e?.webExport&&Ol(e)||t&&e?.rom)}s(Vn,"canPlayInBuild");function KK({game:e}){let[t,n]=ur(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(K0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(KK,"PlayScreen");function as({game:e,state:t,onPlay:n}){let r=t==="ready";return f("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(KK,{game:e})}),r?f("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(D,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(as,"PlayCard");var NK={done:"Done",now:"Building",next:"Next"};function RK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Qt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(RK,"doing");function BK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return f("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(zo,{disabled:!0,game:t,label:t.title,title:t.title}),
f("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),f("div",{className:"cs-b-pm-row",children:[Vn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Qr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(BK,"Ready");function N0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(BK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):f("div",{className:"cs-b-pm-card",children:[f("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>f("li",{className:u.state,
children:[f("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:RK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(D,{name:"check",
size:12}):null,a("em",{children:NK[u.state]})]},p))})]})}s(N0,"BuildProgress");var MK={...Xi,"D-pad":["←","↑","↓","→"]},PK="ABCDEFGHIJKL",R0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),B0=s((e,t)=>f("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function TK({controls:e}){return f("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:f("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),f("tbody",{children:[...e.map((t,n)=>f("tr",{children:[a("td",{children:t.action}),a("td",{children:R0(MK[t.button]??[])}),a("td",{children:R0([t.button])})]},n)),f("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(TK,"Controls");function _K({brief:e}){return f(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),B0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?B0("Controls",a(TK,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(_K,"BriefCard");function IK({stage:e,option:t}){return e==="cover"?a(zt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(IK,"Picture");function DK({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:bo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>f(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(IK,{option:i,stage:e}),f("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:PK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(DK,"OptionsCard");function OK({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:f("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${bo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>f("li",{children:[a("i",{}),bo[o]]},o))}),f("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(OK,"SkipDialog");function M0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return f("div",{className:"cs-b-pm-review",children:[a("b",{children:bo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(OK,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(M0,"ReviewBar");function Rf({tuning:e}){return f("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(Rf,"LevelCard");function P0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(_K,{brief:c}):null:l==="art"?a(C0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(Rf,{tuning:c.tuning}):null:c.options?.length?a(DK,{onPick:ci.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(P0,"StageCard");function T0({children:e}){let t=I(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(T0,"PlanTail");var GK=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function _0({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),l=I(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((m,h)=>h===n?u:m);i(
p),c?t(GK(e,p)):r(n+1)},"next");return f("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[f("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,m)=>m===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),f("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(_0,"QuestionForm");function LK(e,t,n){let r=ci.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${bo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${Hc}${o}. Skip the rest of the reviews and build the\
 game.`:`${Hc}${o}.`}s(LK,"approvalMessage");var FK=150;function zK(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,l=pe(()=>({key:i,seq:0}),[i]),c=I(null);ce(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=I(""),u=I({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let m=++l.seq;return i?qn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||m!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,b=g?JSON.stringify(g):"";b!==d.current&&(d.current=b,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let m=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!m){p();return}let h=setTimeout(()=>{p()},FK);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(zK,"usePlan");function I0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[m,h]=zK(u,p,u&&p?r?.items?.length??0:0),[g,b]=R(!1),[y,x]=R(
null),[S,v]=R({}),A=m?.shown??null;_(()=>{x(null),v({})},[A]),_(()=>{u&&!p&&c()},[p]);let w=m,k=w&&ci.includes(A)?w.cards[A]?.options??[]:[],E=!!(w&&A)&&!p,N=Object.keys(S).length,C=E&&A==="art",K=E&&
A==="level"?w.cards.level?.tuning??[]:null,B=pe(()=>K?.length?a(Rf,{tuning:K}):null,[K]),z=w&&E&&!w.building?A0(r?.items):null,T=pe(()=>{if(!w)return null;let U=null;return w.building?U=a(N0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:w}):E&&!(l&&K?.length)&&(U=a(P0,{game:t,notes:S,onPick:x,pick:y,plan:w,since:z})),U?a(T0,{children:U},w.building?"build":A):null},[w,p,w?.building?r:null,e,t,d,
i,E,l,K,S,y,z,A]),P=pe(()=>({aside:B,tail:T}),[B,T]);if(!w)return null;let M=s(async U=>{let G=await qn({action:"approve",...u,pick:y,rest:U,review:w.review,stage:A}).catch(()=>null);G?.ok?o(LK(w,y,U)):
F.notify({kind:"error",message:G?.error??"Could not approve it."}),h()},"approve");return{ask:w.questions.length&&!p?a(_0,{onSend:s(U=>{o(U)},"onSend"),questions:w.questions},w.questions.join(`
`)):null,notes:C?S:null,onNotes:C?v:null,placeholder:E?"Or say what to change…":null,review:E?a(M0,{notes:N,onApprove:s(U=>{M(U)},"onApprove"),onNotes:s(()=>{o(k0(S)),v({})},"onNotes"),plan:w,ready:!k.
length||y!=null}):null,sheet:a(Ly,{plan:w}),track:a(Gy,{onWork:s(()=>b(!g),"onWork"),plan:w,work:g}),quiet:!g,view:P}}s(I0,"usePlanSession");var UK={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Bf(e){return String(e??"").replace(/^game-/,"")||"frame"}s(Bf,"targetKind");function ld(e,t){let n=Bf(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":UK[n]??"Part of the screen"}s(ld,"targetLabel");function D0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(D0,"targetRect");function O0(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:De((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(St.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(St.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(St.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(St.MARK_REMOVE,{id:o}),"remove")}}s(O0,"useA\
nnotate");function G0(e){let t=D0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(G0,"markPosition");function jK(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Bf(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(jK,"markDetail");async function L0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await cr(t,d.image)),!!l())){if(!i()){c(p);return}qK({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(L0,"sendMarks");function qK({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${ld(p.
name,p.role)}`,image:p.image,detail:jK(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);qc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(qK,"attachMarks");function Mf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=R(!1),d=I(null),u=I(null),p=s((m=!0)=>{c(!1),m&&u.current?.focus()},"close");return xr(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{l&&d.current?.querySelector(js)?.focus()},[l]),f("span",{className:"cs-ip-menu",ref:d,children:[f("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(D,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(m=>m.key==="Tab"?p(!1):Vl(m,m.currentTarget,js),"onKeyDown"),role:"menu",children:r.map(m=>f("button",{"aria-checked":m.checked??void 0,className:"cs-ip-pop-row",disabled:m.disabled,onClick:s(
()=>{p(),o(m.id)},"onClick"),role:m.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[m.swatch?a("i",{className:"cs-ip-swatch",style:{background:m.swatch}}):m.icon?a(D,{name:m.icon,size:13}):
null,a("span",{children:m.label}),m.checked?a(D,{name:"check",size:12}):null]},m.id))}):null]})}s(Mf,"BarMenu");function Qn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return f("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(D,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Qn,"BarButton");function F0({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:m,onMore:h,onFull:g,onClose:b}){let y=o.find(x=>x.id===i);return f("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
Mf,{icon:"symbol-color",items:o.map(x=>({id:x.id,label:x.name,swatch:x.swatch,checked:x.id===y.id})),label:"Chromatic finish",onPick:s(x=>r({finish:x}),"onPick"),text:y.name}):null,a(Qn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Qn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Re}`,onClick:p}),a(Qn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Qn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Qn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:m}),a(Mf,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:$r.map(x=>({id:x,checked:n.scale===x,disabled:!l.includes(x),label:Tl(x)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Re}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(x=>{$r.includes(x)?r({scale:x}):x==="ask"?u():h(x)},"onPick")}),a(Qn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Qn,{icon:"close",label:"\
Close the game",local:!0,onClick:b})]})}s(F0,"ControlBar");function z0({title:e,count:t,busy:n,onCancel:r,onDone:o}){return f("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(D,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Qn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Qn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(z0,"AnnotateBar");function WK({mark:e,onColor:t}){let n=I(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return f("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>f("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(WK,"Colors");function $K({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return f("li",{className:"cs-ip-mark",children:[f("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,f("div",{className:"cs-ip-mark-name",children:[a("b",{children:ld(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:G0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(D,{name:"close",size:12})})]}),e.colors?.length?
a(WK,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s($K,"MarkCard");function U0({layout:e,annotate:t}){return f("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a($K,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Re}. Change its colours here to try them on the frozen frame.`})]})}s(
U0,"AnnotatePanel");var HK=12,j0=s(e=>String(e).trim().toLowerCase(),"keyOf"),YK={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},q0={failed:0,untested:1,review:1,todo:2};function VK(e){
let t=s((o,i)=>(o??[]).map(l=>({key:j0(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${j0(o.id)}`,text:xa(o),state:YK[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>q0[o.state]-q0[i.state])}s(VK,"reportChecks");var Pf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function W0(e,t,n={}){
let r=n[t]??Pf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([m,h])=>Number(m)>=Number(l)&&Number(m)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of VK(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(W0,"checklist");function $0(e,t,n,r){let o=e[t]??Pf(),i={...o.ticks};return r?i[n]=!0:delete i[n],Y0(
{...e,[t]:{...o,ticks:i}})}s($0,"withTick");function H0(e,t,n,r){let o=e[t]??Pf(),i={...o.ticks};return delete i[n],Y0({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(H0,"withReport");function Y0(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,HK).map(n=>[n,e[n]]))}s(Y0,"trim");function V0(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(V0,"promptFor");function Q0(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(Q0,"messageFor");var J0="playtest",QK=40,X0=s(e=>{let t=e.storage.get(J0,null);return t&&typeof t=="object"?t:{}},"readAll"),Pr=new Map,Tf=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function Z0(e,t,n){for(let[
r,o]of[...Pr]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Pr.delete(r),Pr.set(Tf(e,t,n,d,u),o))}}s(Z0,"bindPlaytest");function JK(e){let t=Pr.get(e)??be({entries:[],sending:!1});return Pr.delete(
e),Pr.set(e,t),Pr.size>6&&Pr.delete(Pr.keys().next().value),t}s(JK,"sessionFor");function XK(e,t,n,r){let o=X0(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?$0(i,n,c.key,!0):H0(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(J0,Object.fromEntries([...l.slice(-(QK-1)),[t,i]]))}s(XK,"remember");function ew({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=R(()=>JK(o)),{entries:u,sending:p}=re(d),m=I(!1);_(()=>(m.current=!0,()=>{m.current=!1}),[]);let h=u.map(([,v])=>v).filter(v=>v.text.trim()),g=X0(e)[t.id],
b=pe(()=>W0(r,n,n?g:{}),[r,n,g]),y=b.filter(v=>["fixed","failed","untested","review"].includes(v.state)),x=s((v,A)=>{let w=d.get();if(w.sending)return;let k=new Map(w.entries);A?k.set(v,A):k.delete(v),
d.set({entries:[...k],sending:!1})},"update"),S=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let v=c.current,A=s(()=>m.current&&v&&c.current===v&&l(),"current"),w=[];d.set({entries:u,sending:!0});
try{for(let[N,C]of h.entries()){if(!C.image)continue;if(!A())return!1;let{path:K,failure:B}=await cr(t,C.image);if(!K)return F.notify({kind:"warning",message:"Could not attach frame: "+B}),!1;let z="F\
rame "+(N+1);w.push({path:K,name:z,image:C.image,detail:z+" for item "+(N+1)+": "+K})}if(!A())return!1;let k=Q0(t,n,h);return await i(k,k,w,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&XK(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:b,pending:y,update:x,drafts:new Map(u),sending:p,send:S}}s(ew,"usePlaytest");var Ga=s((e,t)=>({x:Math.max(0,Math.min(Lo-1,Math.floor(e))),y:Math.max(0,Math.min(En-1,Math.floor(t)))}),"position");function _f({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Lo*100+"%",top:(e.y+.5)/En*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(_f,"Pin");function tw({capture:e,cancel:t}){let[n,r]=R(e.pin),o=I(null);return _(()=>{o.current?.focus()},
[]),f("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??Ga(80,72);r(Ga(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[f("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Ga(80,72):Ga(Lo*(c.clientX-d.left)/d.width,En*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(_f,{point:n})]}),f("div",{className:"cs-pt-row",children:[
f("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Ga(80,72)),children:[a(D,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(tw,"PinEditor");var Jn={key:null,text:"Report issue"},nw={text:"",image:"",pin:null},ZK=s(e=>e.state!=="done"&&e.state!=="reported","available");function rw({answer:e}){return e.image?f("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(_f,{point:e.pin})]}):null}s(rw,"Thumbnail");function eN({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return f(Ye,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>f("div",{className:"cs-pt-row cs-pt-answer",children:[a(rw,{answer:l}),f("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Jn),children:a(D,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(D,{name:"trash",size:14})})]},l.item?.key??""))}),f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(D,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),f("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(D,{name:"send",size:14}),
"Send feedback"]})]})]})}s(eN,"Review");function tN({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(ZK(i)?i.
state==="todo"?1:0:2)===r);return o.length?f("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>f("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(D,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(tN,"CheckList");function ow(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:m,
drafts:h,items:g,pending:b,update:y,send:x,sending:S}=ew(e),[v,A]=R("question"),[w,k]=R(null),[E,N]=R(!1),C=I(null),[K,B]=R(!1),z=I(null),T=I(null),P=b.filter(ie=>!h.get(ie.key)?.text.trim()),M=w??P[0]??
b[0]??Jn,U=M===Jn,G=h.get(M.key)??nw,O=U?{text:Jn.text,replies:[]}:V0(M,o),j=v==="review"&&m.length>0,H=v==="list"||!j&&!w&&!b.length&&g.length>0,W=b.findIndex(ie=>ie.key===M.key),le=!E&&!U&&b.slice(W+
1).find(ie=>!h.get(ie.key)?.text.trim()),Y=m.length,V=S||K,ne=c&&U&&!H&&!j;ce(()=>{ne&&(C.current=h.get(null))},[ne]);let Z=s((ie,ae=!1)=>{k(ie),N(ae),A("question"),d(!0)},"select"),ee=s(()=>{A("revie\
w"),d(!0)},"showReview"),ge=s(ie=>{k(M);let ae={item:U?null:M,question:O.text,...G,...ie},Ne=ae.choice==="Other"?"":ae.choice;ae.text=[Ne,ae.note?.trim()].filter(Boolean).join(" · "),y(M.key,ae)},"ch\
ange"),de=s(()=>{le?Z(le):Y?ee():(k(null),d(!1))},"next"),L=s(async(ie,ae=M)=>{let Ne=u.current,Qe=h.get(ae.key);B(!0);try{let Ue=ie&&Qe?.image||await t.snap();if(!Ne||u.current!==Ne)return;if(!Ue){F.
notify({kind:"warning",message:"The game frame could not be captured."});return}let _e=s(te=>y(ae.key,{...nw,item:ae===Jn?null:ae,question:ae===Jn?Jn.text:O.text,...Qe,image:Ue,pin:te}),"apply");k(ae),
ie?l({image:Ue,pin:Qe?.pin,apply:_e}):_e(null)}finally{B(!1)}},"capture"),X=s(()=>{Z(Jn),n&&!h.get(null)?.image&&L(!1,Jn)},"reportIssue"),oe=s(()=>{y(null,C.current),k(null),E?ee():d(!1)},"cancelIssue"),
Ke=s(async()=>{await x()&&(k(null),A("question"),d(!1))},"submit");_(()=>{if(!c||!T.current)return;let ie=T.current,ae=ie.closest(".cs-ip"),Ne=ie.closest(".cs-b-tx"),Qe=ae.offsetHeight;return Rt(Ue=>{
let _e=ae.offsetHeight-Qe;if(Qe=ae.offsetHeight,!Ue.some(te=>te.target===ie)){if(_e<=0)return;let te=ie.getBoundingClientRect(),we=Ne.getBoundingClientRect();if(te.top-_e>=we.bottom||te.bottom-_e<=we.
top)return}ie.scrollIntoView?.({block:"nearest"})},ie,ae)},[c]);let Se=U||G.choice==="Other"||G.addNote||G.image||E;_(()=>{c&&Se&&!V&&!j&&!H&&z.current?.focus()},[c,Se,V,j,H,M.key]);let fe=Y?f("button",
{type:"button",className:"cs-b-link",onClick:ee,children:[a(D,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return f("div",{className:"cs-pt-footer",children:[f("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>Z(null),children:[a(D,{name:"checklist",size:14}),"Playtest",P.length?a("span",{className:"cs-pt-badge",children:P.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),fe,f("button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:X,children:[a(D,{name:"flag",size:14}),"Report issue"]})]});
let he=s(()=>{P.length?Z(P[0]):g.length?A("list"):d(!1)},"back"),xe=s(ie=>{y(ie.item?.key??null,null),Y===1&&Z(ie.item??Jn)},"remove");return f("fieldset",{ref:T,className:"cs-pt-panel",disabled:V,"ar\
ia-label":"Playtest",children:[f("div",{className:"cs-b-pm-review",children:[a("b",{children:j?"Review feedback":H?"All checks":U?"Report issue":"Playtest"}),j&&r?f("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!H&&!j&&W>=0?f("span",{className:"cs-pt-progress",children:[W+1," of ",b.length]}):null,a("span",{className:"cs-grow"}),!j&&!H&&g.length?f("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>A("list"),children:["All checks (",g.length,")"]}):null,j?null:fe,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(D,{name:"\
chevron-down",size:14})})]}),j?a(eN,{answers:m,edit:ie=>Z(ie,!0),remove:xe,send:Ke,enabled:p,back:he}):H?a(tN,{items:g,choose:ie=>Z(ie)}):f(Ye,{children:[U?null:f(Ye,{children:[a("div",{className:"cs-\
pt-question",children:O.text}),a("div",{className:"cs-pt-row",children:[...O.replies,"Other"].map((ie,ae)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":G.choice===ie,onClick:()=>ge(
{choice:ie,outcome:ie==="Other"?null:ae===0?"works":"issue"}),children:ie},ie))})]}),Se?f("div",{className:"cs-pt-entry",children:[a(rw,{answer:G}),a("textarea",{ref:z,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:G.note??"",onChange:ie=>ge({note:ie.target.value,addNote:!0})}),G.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>ge({image:"",pin:null}),children:a(D,{name:"close",size:14})}):null]}):null,f("div",{className:"cs-pt-row",children:[f("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
L(!0)},children:[a(D,{name:"location",size:14}),G.pin?"Edit pin":"Pinpoint"]}),G.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{L(!1)},
children:a(D,{name:"device-camera",size:14})}),!Se&&G.choice?f("button",{type:"button",className:"cs-ip-btn",onClick:()=>ge({addNote:!0}),children:[a(D,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),U?a("button",{type:"button",className:"cs-ip-btn",onClick:oe,children:"Cancel"}):G.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(M.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:de,children:"Skip"}),G.text.trim()?f("button",{type:"button",className:"cs-b-pm-btn go",onClick:de,children:[le?"Save & next":"Review",a(
D,{name:"arrow-right",size:14})]}):null]})]})]})}s(ow,"PlaytestPanel");var nN=["Left","Up","Down","Right"],rN=["A","B","Start","Select"];function oN(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of nN){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===Xi[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...rN.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(oN,"rows");function sw({controls:e,bindings:t=Xi,frameRef:n,active:r,stacked:o}){
let[i,l]=R([]);return _(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Wt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Wt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:f("div",{className:"cs-pc-inner",children:[f("div",{className:"cs-pc-heading",children:[a(D,{name:"record-keys",size:16}),"PC controls"]}),oN(e,t).map(({label:c,button:d,keys:u,pad:p})=>f("di\
v",{className:"cs-pc-row",children:[f("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(m=>a("div",{className:p?
"cs-pc-pad":"",children:m.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},m[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(sw,"PcControls");async function sN({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await cr(e,n);o()&&(i?qc(t,[{key:i,path:i,name:"this frame"}],r):(Vs(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(sN,"attachFrame");async function iw({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await sN({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(iw,"askAboutMoment");var iN=300,aN=220,aw=176,If=16,lN=40,cN=760,dN=.74;function uN(e,t,n){let[r,o]=R({width:0,height:En});return ce(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let m=Math.round(window.innerHeight*(t?.38:dN));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),b=c.clientHeight-g-h-2*If-lN,y=Math.min(m,3*En);m=Math.max(y,Math.min(b,4*En))}o({width:i.clientWidth,height:m})},"measure"),p=Rt(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(uN,"useRoom");function pN(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(pN,"useFullScreen");function fi({ctx:e,game:t,stored:n,note:r,report:o,build:i,delivery:l,onSend:c,
onClose:d,onFrame:u}){let p=`build:${t.id}`,m=re(qt),h=m===p,g=et(wl);_(()=>{(m===null||m==="page")&&Ft(p)},[m,p]),_(()=>()=>yn(p),[p]);let[b,y]=R(0),[x,S]=Wi(e),v=g(),A=et(Ls)&&v,{key:w,actionsReady:k,
canUseBackend:E}=et(fr),{player:N,opened:C}=jo({scope:"build",id:t.id,reload:b,game:t,queryFn:vl(t.id,g),enabled:h,canRequest:v,followBuild:!0,target:w}),K=I(null),B=I(null),z=De(Fe=>{B.current=Fe,u(Fe)},
[u]),T=I(null),P=`${C}:${N.data?.buildId??N.data?.romSha256}`,M=h&&N.data?.url?`${P}:${N.data.url}`:null,U=I([]);_(()=>{let Fe=U.current.filter(Ie=>Ie.frame===B.current);if(U.current=A?[]:Fe,A)for(let Ie of Fe)
Ie.submit()},[M,A]);let[G,O]=R(null),j=G&&G.frame===M&&h?G:null,H=Ln({ctx:e,frameKey:M,frameRef:B,scopeRef:K,visible:h&&!j}),W=O0(H),{aside:le}=et(li),[Y,V]=R(()=>!le&&x.panel),[ne,Z]=R(!1),ee=Y&&!j&&
!W.active,ge=uN(K,ee,x.view),de=pN(T),L=!!le&&!W.active&&!Y,X=ge.width<(W.active?cN:aw+320+2*If),oe=Tf(w,t.id,n,i?.n,N.data?.buildId??N.data?.romSha256),Ke=I(x.panel);_(()=>{Ke.current!==x.panel&&(Ke.
current=x.panel,V(x.panel))},[x.panel]),_(()=>O(null),[M,oe]),_(()=>{if(!W.active)return;let Fe=s(Ie=>{Ie.key==="Escape"&&!Ie.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.
addEventListener("keydown",Fe),()=>window.removeEventListener("keydown",Fe)},[W.active]);let Se=N.data?.skins??[],fe=I(null),he=s(Fe=>Se.some(Ie=>Ie.id===Fe),"has"),xe=fe.current?.frame===M?fe.current.
id:null,ie=he(x.finish)?x.finish:xe??N.data?.skin??"";he(ie)&&(fe.current={frame:M,id:ie});let ae=pe(()=>`view=${x.view}&color=${ie}`,[M]),Ne=!!N.data?.url&&H.frame.ready,Qe=t.state==="ready"&&t.rom?.
sha256&&t.rom.sha256===N.data?.romSha256&&Gl(t)===(N.data.buildId??N.data.romSha256),Ue=h&&Ne&&k&&A&&!H.frame.paused&&!j&&!W.active,_e=re(dr)[t.id],we=l?.gameId===t.id&&l.at===t.presentedAt&&(!_e||_e.
t===l.at)&&Qe&&t.imageVersion!==void 0?t:null,je=cn(we,Ue),Oe=Qi({ctx:e,frameKey:M,frameRef:B,snap:H.snap,canUseBackend:E,gameId:je&&!je.thumb?we.id:null,playing:Ue}),Ge=s(()=>{H.send(St.VIEW,{view:x.
view}),H.send(St.FINISH,{id:ie})},"sync");_(()=>{Ne&&Ge()},[Ne,x.view,ie]);let rt=X?0:L?aN:W.active?iN:aw,At=de?{width:screen.width,height:screen.height}:{width:Math.max(160,ge.width-rt-2*If),height:Math.
max(En,ge.height)},me=ng(x.view,x.scale,At);_(()=>{L&&K.current?.scrollIntoView?.({block:"end"})},[L,me.height]);let wt={onAsk:s(()=>{iw({bridge:H,game:t,stored:n,canUseBackend:E})},"onAsk"),onAnnotate:W.
start,onShot:s(()=>H.press("screenshot"),"onShot")},Ce=s(async()=>{let Fe=B.current;if(Fe){Z(!0);try{await L0({bridge:H,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:E,sameFrame:s(()=>B.
current===Fe,"sameFrame"),defer:s(Ie=>U.current.push({frame:Fe,submit:Ie}),"defer")})}finally{Z(!1)}}},"done"),se=a(sw,{controls:t.card?.controls,bindings:H.frame.buttons,frameRef:B,active:Ne&&!j&&!H.
frame.paused,stacked:ee&&!X},P),Je=W.active?a(U0,{annotate:W,layout:X?"tabs":"side"}):L?f("div",{className:"cs-ip-aside",children:[se,le]}):se,Ze=N.data?.url&&a(ow,{bridge:H,build:i?.n,canUseBackend:E,
ctx:e,enabled:A&&Ne,frameRef:B,game:t,note:r,onSend:c,open:Y,ready:Ne,report:o,sessionKey:oe,setOpen:V,onPin:s(Fe=>O({...Fe,frame:M}),"onPin")},oe),Be=W.active?a(z0,{busy:ne,count:W.marks.length,onCancel:W.
cancel,onDone:s(()=>{Ce()},"onDone"),title:t.title}):a(F0,{...wt,fits:me.fits,finish:ie,frame:H.frame,build:i?.n,onClose:d,onFull:s(()=>{T.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(
Fe=>Fe==="restart"?H.press("restart"):H.press("record-video"),"onMore"),prefs:x,ready:Ne,setPrefs:S,skins:Se,title:t.title}),Xe=h?f("div",{className:j?"cs-ip-stage marking":"cs-ip-stage",children:[a(Nn,
{game:t,onRefresh:s(()=>y(Fe=>Fe+1),"onRefresh"),player:N,refreshing:N.isFetching}),a("div",{className:"cs-ip-screen","data-view":x.view,inert:j?!0:void 0,ref:T,children:a("div",{className:"cs-ip-fit",
style:{width:`${me.width}px`,height:`${me.height}px`},children:a(Rn,{ctx:e,frameKey:P,frameRef:z,game:t,onLoad:Oe,player:N,query:ae,ready:Ne,visible:!0})})}),j?a(tw,{capture:j,cancel:s(()=>O(null),"ca\
ncel")}):null]}):a(pr,{onBring:s(()=>Ft(p),"onBring"),where:"Playing beside the chat"});return f("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${X?" narrow":""}${ee?" testing":""}`,ref:K,children:[
j?null:Be,f("div",{className:"cs-ip-body",children:[Xe,X?null:Je]}),X?Je:null,a("div",{hidden:!!(j||W.active||!h),children:Ze})]})}s(fi,"InlinePlayer");var fN=new Set(["project_create","project_create_blank","project_select"]);function lw(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(fN.has(Kt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(lw,"rootOf");var cd=/\s*\((recommended|suggested)\)\s*$/i;function mN({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[l,c]=R({}),[d,u]=R(!1),p=r.every(b=>o[b.qid]),m=s((b,y)=>i(x=>({...x,[b]:y})),"pick"),h=I(null);_(()=>{let b=s(y=>{let x=y.target;if(y.metaKey||y.ctrlKey||y.altKey||x&&/^(INPUT|TEXTAREA|SELECT)$/.
test(x.tagName??"")||x?.isContentEditable)return;let S=Number(y.key),v=r.find(w=>!o[w.qid])??r[r.length-1],A=Array.isArray(v?.choices)?v.choices:[];S>=1&&S<=A.length&&(y.preventDefault(),m(v.qid,A[S-1]))},
"onKey");return window.addEventListener("keydown",b),()=>window.removeEventListener("keydown",b)},[o]);let g=s(async()=>{u(!0);try{await Wp(e,t,o)}finally{u(!1)}},"send");return f("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((b,y)=>f("div",{className:"cs-b-q",children:[f("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
b.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(b.choices)?b.choices:[]).map((x,S)=>{let v=cd.test(x),A=x.replace(cd,"");return f("button",{"aria-pressed":o[b.qid]===x,className:"\
cs-b-choice",onClick:s(()=>m(b.qid,x),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:A}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
x)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(x=>{let S=x.target.value;c(v=>({...v,[b.qid]:S})),m(b.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[b.qid]??""})]},b.qid)),f("div",{className:"cs-row",children:[a(q,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Re} is waiting for you`}),a(q,{onClick:s(()=>$n(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(mN,"BuildQuestions");function cw({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>va[i]);return f("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[f("div",{className:"cs-row",children:[a(D,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Re} needs your OK`:`${Re} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?f("div",{className:"cs-row",children:[...o.map(i=>a(q,
{onClick:s(()=>{Wp(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:va[i]},i)),a("span",{className:"cs-grow"}),a(q,{onClick:s(()=>$n(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(mN,{item:t,stored:e})]})}s(cw,"BuildPromptCard");function dw({chat:e,onStop:t}){let n=Cn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(m=>m.kind==="tools"&&m.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(m=>m.state==="running"):null,l=e.waiting||e.items.some(m=>(m.kind==="clarify"||m.kind==="approval")&&!m.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Re} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Re} is ${Qt(i)[0].replace(/^./,m=>m.toLowerCase())}`:e.activity==="writing"?`${Re} is writing`:e.activity==="compacting"?`${Re} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Re} is getting the next step ready`:`${Re} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Re} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:f("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Hi(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(q,{onClick:s(()=>$n(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(q,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(dw,"BuildStatus");var hN=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function uw(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(uw,"firstVisibleTurn");function pw(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(hN)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(pw,"placeFromTurns");function fw(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return pw(r,uw(r,t),t,n)}s(fw,"readingPlace");var La=new Map;function mw(e,t,n){if(n)return La.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=uw(i,r);return e&&l?La.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):La.delete(e),pw(i,l,r,o)}s(mw,"trackScrollPlace");function Df(e,t,n){let r=t.findIndex(o=>o.key===La.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Df,"placeLimit");function hw(e,t){let n=La.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(hw,"returnToPlace");function gw(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(gw,"firstSend");function bw(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(bw,"settleEntries");var gN={added:"+",changed:"~",removed:"−"};function xw(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(ni(r)?r:ri(t,r));return o?{path:o,version:n,kind:Br(o),step:e.text}:null}s(xw,"changeImage");
function yw(e,t){let n=Vc(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:xw(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&Af.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(m=>m.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Bt(p),unlisted:!0,image:xw({asset:p,text:Bt(p)},t,c)}))],edited:l,primary:i}}s(yw,"buildCardArt");function bN({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Xr(t?e:null,c),p=Xr(e,d),m=et(un),[h,g]=R(null),b=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!b&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
x=s(async()=>{g("busy");try{let A=await ye(Fm,{path:e,root:m,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");jl(e,A.path),g("undone")}catch(A){g(null),
F.notify({kind:"error",message:`Could not undo ${y}: ${Ee(A).message}`})}},"undo"),S=s((A,w,k)=>a("button",{"aria-label":b?`Look closer at ${w.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:k?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(E=>i?.({path:e,version:k?d:c,kind:Br(e),step:w},E.currentTarget),"onClick"),type:"button",children:a(go,{loaded:A})}),"side"),v=b&&r&&h!=="kept";return f("d\
iv",{className:"cs-b-ba",children:[f("div",{className:"cs-b-ba-pair",children:[b?S(u.asset,"Before",!1):null,b?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(p.asset,b?"A\
fter":y,!0),b?null:a("span",{className:"cs-b-ba-cap",children:y}),v&&h!=="undone"?a(q,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&h!==
"undone"?a(q,{disabled:h==="busy",onClick:s(()=>{x()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),v&&h==="undone"?f("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(q,{onClick:s(()=>l?.(`I put back the earlier version of ${Bt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(bN,"BeforeAfter");function ww({change:e,onOpen:t}){return f("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:gN[e.kind]??"~"}),e.image?a(Pa,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(ww,"ChangeRow");function xN({change:e,onOpen:t}){let{state:n}=Xr(e.image.path,
e.image.version);return n==="none"?null:a(ww,{change:e,onOpen:t})}s(xN,"UnlistedRow");function yN({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?xN:
ww,{change:n,onOpen:t},r))})}s(yN,"ChangeList");function vw({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(D,{name:e,size:13})})}s(vw,"Mark");function Of({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>f("li",{children:[a(vw,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(Of,"Lines");function mi({
heading:e,wide:t=!1,children:n}){return f("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(mi,"Section");function kw({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:m,onSend:h,playLabel:g}){let[b,y]=R(!1),x=o?.state==="failed",{changes:S,edited:v}=e,{tested:A,failed:w,untested:k}=Mb(l),E=l?.notes??
[],N=l?.difficulty,C=i.unfinished,K=x?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Bt(t):"Done"),B=l?.summary,z=[...new Set([t,...v])].filter(Boolean),T=[[A.length,"check","ok","play-tested"],
[w.length,"close","bad","failed"],[k.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([G])=>G),P=B||S.length||T.length||N||C||n,M=z.map(G=>a(bN,
{actions:d&&!p,alone:!o&&G===t,from:i.startedAt,onOpen:m,onSend:h,path:G,to:i.endedAt},G)),U=u&&!x;return f("div",{className:x?"cs-b-bc bad":U?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
x?null:r,...U?M:[],f("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:U?K:void 0,children:K}),x?null:f("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Ps(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),x&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...U?[]:M,T.length?a("ul",{className:"cs-b-bc-counts",
children:T.map(([G,O,j,H])=>f("li",{children:[a(vw,{icon:O,tone:j}),a("b",{children:G}),a("span",{children:H})]},H))}):null,x&&d&&!p?a("div",{className:"cs-row",children:a(q,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Re} to fix it`})}):null,P?f("button",{"aria-expanded":b,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!b),"onClick"),type:"button",children:["Details",a(D,{name:b?"chevron-down":"chevron-right",size:11})]}):null]}),b?f("div",{className:"cs-b-bc-details",children:[B?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:B}):null,C?f("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((G,O)=>a("p",{children:G},O))]}):null,S.length?a(mi,{heading:S.every(G=>G.kind==="added")?"Made":"Changed",wide:!0,children:a(yN,{changes:S,onOpen:m})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(mi,{heading:"Play-tested",wide:!0,children:a(Of,{icon:"check",lines:A,tone:"ok"})}):null,w.length?a(mi,{heading:"Failed",wide:!0,children:a(Of,{icon:"close",
lines:w,tone:"bad"})}):null,k.length?a(mi,{heading:"Not tested",children:a(Of,{icon:"circle-large",lines:k,one:!0})}):null,E.length?a(mi,{heading:"You might notice",children:E.map((G,O)=>a("p",{children:G},
O))}):null,N?a(mi,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}s(kw,"BuildCard");function Aw({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Vs(e,n),"onClick"),type:"button",children:n},n))})}s(Aw,"NextSteps");function Sw({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=$t(c.path,c.version),u=l===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),f("div",{className:"cs-b-replay",children:[a(Pa,{asset:c,onOpen:t,size:"lg"}),f("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?f("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),f("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(D,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(Sw,"FrameReplay");var wN="800px 0px",Ew=new WeakMap;function vN(e,t){let n=e.closest(".cs-b-tx"),r=Ew.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:wN})},Ew.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(vN,"whenNear");function Cw(){let e=I(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:vN(e.current,()=>n(!0)),[t]),[e,t]}s(Cw,"useNearView");var Gf=new Map;function Kw(e,t){let[n,r]=R(()=>e!=null&&Gf.has(e)?Gf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Gf.set(e,c),c}),"set")]}s(Kw,"useKeptState");var kN=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Nw(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
kN()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(Nw,"useFoldBody");var dd="cs-b-fold";function AN({text:e}){let t=I(null),[n,r]=R(!1),[o,i]=R(!1),l=I(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ce(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),ce(()=>Rt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(dd,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(m=>{(m.key==="Enter"||m.key===" ")&&(m.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(AN,"Thought");function ud({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:f("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(D,{name:t?"thinking":"comment",size:12})}),t?a(AN,{text:e.text.trim()}):
a(kn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(ud,"Said");function SN({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return f(
"div",{className:"cs-b-tool","data-state":"done",children:[f("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(D,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(cd,"")},r))}):null]})}s(SN,"Answered");function ls({at:e,since:t,children:n}){return f("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Hi(e-t):""}),n]})}s(ls,
"TraceRow");function EN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(ii,{asset:n})},`${n.path}\
#${n.version}`))})}s(EN,"AssetStack");function Fa({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=al(),[p,m]=Kw(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=Nw(h&&e.entries.length>0),b=I(null),y=I(!1);ce(()=>{let K=b.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,b.current.focus()),K&&(K.inert=!h)},[h]);let x=e.steps.
length,S=t?Date.now()-4e3:null,v=t?a("i",{className:"cs-b-spin"}):a(D,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),A=n&&r?Ms(r-n):null,w=t?e.running?Qt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,k=x?`${x} ${x===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",E=new Map;for(let K of e.assets){let B=E.get(K.version)??
[];B.push(K),E.set(K.version,B)}let N=Vc(e,i),C=g.drawn?e.entries.map((K,B)=>K.type==="step"?a(ls,{at:K.tool.startedAt,since:n,children:a(os,{assets:E.get(K.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${B}`):a(ls,{at:K.item.at,since:n,children:K.type==="asked"?a(SN,{item:K.item}):a(ud,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${B}`)):null;
return f("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[f("div",{className:"cs-b-wk-row",children:[f("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:b,onClick:s(()=>m({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:v}),w?a("b",{children:w}):null,k?a("span",{children:k}):null,
t?a("span",{className:"cs-b-dur",children:a(Ts,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,a(D,{name:h?"chevron-down":"chevron-right",size:12})]}),N.length&&!h?f("button",{"aria-la\
bel":`See the ${N.length===1?"picture":`${N.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(K=>l?.(N[0],K.currentTarget),"onClick"),type:"button",children:[a(EN,{assets:N}),a("\
span",{children:`${N.length} ${N.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}s(Fa,"Worked");function Rw({user:e,notice:t=null,stored:n}){return e.notice?a(e0,{at:e.at,notice:t??e.notice,stored:n}):f("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(zc,{item:r},oo(r)))}):null,a("span",{children:e.text})]})}s(Rw,"UserMessage");function CN({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:m,onPlay:h,onClosePlayer:g,onFrame:b,onOpenAsset:y,onSend:x,isLast:S,helpers:v=null,pickedHelper:A=null}){let w=v?.helpers??[],k=$y(Ia(e,d),v?.stepIds??
[]),E=w.filter(he=>he.status==="working"&&(he.waited||!t)),N=e.user,C=k.end,K=C?.at??null,B=t||e.items.length>0,z=N?.at??C?.startedAt??null,T=et($c),P=t||!T&&k.entries.length>0,M=C?.status==="complete"&&
l?.state==="failed"?"error":C?.status??null,U=k.report,G=!t&&(l||U),O=t?null:yw(k,d),j=l?.state==="failed"?null:O?.primary,H=k.frames,W=H.at(-1)??null,le=[...k.assets];for(let he of[...H,..._a(k.replies,
d),...O?.changes.map(xe=>xe.image)??[]])he&&!le.some(xe=>xe.path===he.path&&xe.version===he.version)&&le.push(he);let Y=I(null);Y.current=le;let V=De((he,xe)=>{let ie=Y.current,ae=ie.findIndex(Ne=>Ne.
path===he.path&&Ne.version===he.version);ae===-1?y([...ie,he],ie.length,xe):y(ie,ae,xe)},[y]),ne=m&&!o,[Z,ee]=Cw(),ge=!t&&l?.state!=="failed"&&!j&&W?a(Sw,{frames:H,onOpen:V}):null,de=j?l?[]:[j]:ge?H.map(
he=>he.path):[],L=null,X=null;i&&c&&(o?X=G?a("span",{children:`Playable again when ${Re} finishes`}):null:ne?L=a(fi,{onSend:x,build:l,ctx:u,game:c,note:k.note,onClose:g,onFrame:b,report:U,stored:p,delivery:k.
unfinished?null:k.delivery},`player:${c.id}`):Vn(c)?L=a(as,{game:c,onPlay:h,state:"ready"}):L=a(as,{game:c,state:"unplayable"}));let oe=ne||G||j?null:L,Ke=G||j?a(kw,{art:O,primary:j,replay:ge,play:ne?
null:L,at:K,build:l,chatBusy:o,isLast:S,line:!!l&&!i,onOpenAsset:V,onSend:x,parts:{...k,startedAt:z??null,endedAt:C?.at??null},playLabel:X,report:U}):ge,Se=k.outro.map((he,xe)=>a(kn,{item:he,featuredPaths:de,
onOpenAsset:V,root:d},`o${xe}`)),fe=f("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:Z,children:[N?a(Rw,{notice:v?.notice,stored:p,user:N}):null,...e.items.filter(he=>he.
kind==="user"&&he.followup).map((he,xe)=>a(Rw,{user:he},he.submission??`followup${xe}`)),B?f("div",{className:"cs-b-her",children:[N?.model&&r&&(N.model!==r.model||(N.effort??"")!==(r.effort??""))?a("\
div",{className:"cs-b-who",children:`${kt(N.model).name}${N.effort?` · ${_o(N.effort)}`:""}`}):null,...k.intro.map((he,xe)=>a(kn,{item:he,featuredPaths:de,onOpenAsset:V,root:d},`i${xe}`)),P?a(Fa,{endedAt:C?.
at??null,folded:T,foldKey:p&&`${p}:${e.key}`,live:t,onOpenAsset:V,parts:k,root:d,startedAt:z??n??(t?Date.now():null),status:M},"worked"):null,w.length?a(Zy,{helpers:w,picked:A,stored:p},"helpers"):null,
E.length?a(t0,{helpers:E,stored:p},"waiting"):null,...Se,Ke,ne?L:null,oe&&k.note?f("div",{className:"cs-b-bc",children:[oe,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:k.
note})})]}):oe,...k.errors.map((he,xe)=>f("div",{className:"cs-b-card bad",children:[f("div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",
{className:"cs-small",children:he.text}),S&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(he.text)&&a(q,{size:"sm",variant:"outline",onClick:s(
()=>F.navigate(Ur(/api key/i.test(he.text)?"keys":"accounts",void 0,on())),"onClick"),children:"Reconnect provider"}),S&&!o&&he.resend?a("div",{className:"cs-row",children:a(q,{onClick:s(()=>x(he.resend.
text,he.resend.shown,he.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${xe}`)),k.buildFailed&&!t&&!G?f("div",{className:"cs-b-card bad",children:[f("\
div",{className:"cs-row",children:[a(D,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:k.buildFailed}),S&&!o?a("div",{className:"cs-row",children:a(
q,{onClick:s(()=>x("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Re} to fix it`})}):null]}):null,C?.status==="interrupted"&&S&&!o?f("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(q,{onClick:s(()=>x("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,S&&!o&&!t?a(Aw,{stored:p,suggestions:U?.suggestions}):null]}):null]});return a(Qu.Provider,{value:!ee,children:fe})}s(CN,"TurnView");var KN=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Bw=zr(CN,(e,t)=>KN(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var hi=40,Mw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Pw({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:m=null,
onFocusHandled:h}){let g=et(li),b=t?.items??[],y=!!t?.busy,x=pe(()=>Mr(b,y),[b,y]),S=I(new Map),v=pe(()=>{let L=new Map;for(let X of Yc(x)){let oe=JSON.stringify(X),Ke=S.current.get(X.key),Se=Ke&&Ke.sig===
oe?Ke.build:X;S.current.set(X.key,{sig:oe,build:Se}),L.set(X.index,Se)}return L},[x]),A=I(new Map),w=pe(()=>{let L=new Map;for(let[X,oe]of Jc(x,t?.helpers)){let Ke=JSON.stringify(oe),Se=A.current.get(
X);A.current.set(X,Se&&Se.sig===Ke?Se:{sig:Ke,bundle:oe}),L.set(X,A.current.get(X).bundle)}return L},[x,t?.helpers]),k=re(Qs),E=pe(()=>k?.stored===r?Xc(w,k):null,[w,k,r]),N=et(un),C=I(null),K=I(!0),[B,
z]=R(!1),[T,P]=R(()=>Df(r,x,hi)??hi),M=I(!1);ce(()=>{let L=Df(r,x,hi);M.current=L!==null,K.current=L===null,P(L??hi),z(L!==null)},[r]),ce(()=>{gw(b)||bw(C.current)},[r,T]);let U=I(null);ce(()=>{let L=C.
current;L&&(M.current?(M.current=!1,hw(r,L),O()):U.current!=null?(L.scrollTop=L.scrollHeight-U.current,U.current=null):K.current?L.scrollTop=L.scrollHeight:z(!0))},[b,t?.queued,T]);let G=I(null),O=s(()=>{
G.current=fw(C.current)},"noteReading");_(()=>{let L=C.current,X=L?.firstElementChild;if(!X||typeof ResizeObserver!="function")return;let oe=new ResizeObserver(()=>{let Se=G.current;U.current==null&&(K.
current?L.scrollTop=L.scrollHeight:Se?.node.isConnected&&(L.scrollTop+=Se.node.getBoundingClientRect().top-L.getBoundingClientRect().top-Se.offset,K.current=!!Se.closing&&Mw(L),z(fe=>fe&&!K.current)))}),
Ke=s(Se=>{K.current=!1,G.current={...Se.detail,node:Se.target,offset:Se.target.getBoundingClientRect().top-L.getBoundingClientRect().top}},"hold");return oe.observe(X),L.addEventListener(dd,Ke),()=>{oe.
disconnect(),L.removeEventListener(dd,Ke)}},[r]);let j=s(()=>{let L=C.current;L&&(K.current=Mw(L),G.current=mw(r,L,K.current),K.current&&B&&z(!1))},"onScroll"),H=s(()=>{let L=C.current;K.current=!0,z(
!1),L?.scrollTo?.({behavior:"smooth",top:L.scrollHeight})},"jump"),[W,le]=R(null);_(()=>{if(!m)return;let L=x.findIndex(oe=>oe.key===m.key);if(L===-1)return;if(L<x.length-T){P(x.length-L);return}let X=C.
current?.querySelector?.(`[data-turn="${m.key}"]`);X&&(h(null),K.current=!1,X.scrollIntoView?.({block:"start"}),O(),le({node:X}))},[m,T,x,h]),_(()=>{if(!W)return;let{node:L}=W;L.setAttribute("data-fla\
sh","true");let X=setTimeout(()=>L.removeAttribute("data-flash"),1600);return()=>{clearTimeout(X),L.removeAttribute("data-flash")}},[W]);let Y=et(ss),V=De((L,X,oe)=>Y({assets:L,index:X,opener:oe}),[Y]),
ne=pe(()=>{for(let L=x.length-1;L>=0;L-=1)if(zy(x[L]))return L;return-1},[x]),Z=Math.max(0,x.length-T),ee=x.length-1,ge=pe(()=>{let L=[],X=null;return x.forEach((oe,Ke)=>{L[Ke]=X,oe.user?.model&&(X={model:oe.
user.model,effort:oe.user.effort??""})}),L},[x]),de=Zc(t);return a(Da.Provider,{value:de,children:f("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:j,ref:C,children:f("d\
iv",{className:"cs-b-col",children:[Z>0?a("div",{className:"cs-b-earlier",children:a(q,{onClick:s(()=>{let L=C.current;U.current=L?L.scrollHeight-L.scrollTop:null,P(X=>X+hi)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(Z,hi)} earlier messages`})},"earlier"):null,x.length?null:p,...x.slice(Z).map((L,X)=>{let oe=Z+X;return a(Bw,{build:v.get(oe)??null,chatBusy:y,ctx:e,game:oe===ne?o:null,
isLast:oe===ee,helpers:w.get(L.key)??null,pickedHelper:w.get(L.key)?.helpers.includes(E)?E:null,latestBuild:oe===ne,live:y&&oe===ee,turnStartedAt:y&&oe===ee?t?.turnStartedAt??null:null,previousModel:ge[oe]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:V,onPlay:l,onSend:u,playerOpen:oe===ne&&i,root:N,stored:r,turn:L},L.key)}),n,...Up(t).map((L,X)=>f("div",{className:"cs-b-user queued",children:[a("span",{className:"\
cs-b-qlabel",children:t.lost?.length?"Waiting · sent when you continue":`Queued · ${Re} reads this when it finishes`}),a("span",{children:L.text})]},`q${X}`)),t?.lost?.length&&!y?a(NN,{chat:t,stored:r},
"lost"):null,ne===-1&&(i||Vn(o))&&x.length&&!y?a("div",{className:"cs-b-her",children:i?a(fi,{delivery:null,onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(as,{game:o,
onPlay:l,state:"ready"})}):null,g.tail]})}),B?f("button",{className:"cs-b-jump",onClick:H,type:"button",children:[a(D,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(Pw,"Transcript");function NN({
chat:e,stored:t}){let n=Up(e).length,r=sa();return f("div",{className:"cs-b-card warn",children:[f("div",{className:"cs-row",children:[a(D,{name:"debug-pause",size:14}),a("b",{children:`${Re} stopped \
partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${Re} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?
"waiting message":`${n} waiting messages`}.`:`Continue to have ${Re} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",
children:a(q,{disabled:!!(e.resuming||r),onClick:s(()=>{rx(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(NN,"LostTurnCard");function Tw({state:e,mountedGame:t,leave:n},r,o,i,l){let c=r?.id,{key:d}=et(fr),u=re(t),p=De(k=>t.set(k?c:null),[t,c]),{openFor:m,since:h,capture:g}=re(e),b=re(h),y=re(dr),x=y[c],S=x?.fromHistory?x:null;
_(()=>{g()},[g,S]),_(()=>{if(!c||o?.busy||o?.opening)return;let k=e.get(),E=x&&x.seq>(k.seen[c]?.seq??0),N=k.startedChat&&[x?.sessionId,x?.conversationId].some(K=>K===k.startedChat||mn.get(K)===k.startedChat),
C=Number.isFinite(x?.t)?typeof b=="number"&&x.t>b:!S&&b!==void 0;k.since===h&&E&&(N||C)&&(e.set({...k,openFor:c,seen:y}),l())},[e,c,y,x,S,h,b,o?.busy,o?.opening,l]);let v=b!==void 0,A=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(v&&A&&c&&m===c&&Vn(r,u===c)),onBound:s(k=>Z0(d,c,k),"onBound"),onFrame:p,onPlay:De(()=>c&&e.set({...e.get(),openFor:c}),[e,c]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:dr.get()})),"onClosePlayer")}}s(Tw,"useInlinePlayer");function _w(e,t,n){let[r]=R(()=>t!==null?t:qe(e,Vr(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Te(e,Vr(e,"buildSelected"),t)},[e,n,o,t]),o}s(_w,"useBuildSelection");function Iw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:m}){let h=re(We),g=re(ao),[b,y]=R({
bound:{},released:{}}),x=_w(n,p,c),S=pe(()=>r.map(te=>{let we=te.session&&b.released[te.id]!==te.session.storedId?te.session:null,je=b.bound[te.id],Oe=we?.storedId,Ge=(!Oe||Oe===je?.replaces?je?.stored:
null)??Oe??null;return{...te,session:we,title:te.displayTitle||te.title,buildSession:Ge}}),[r,b.bound,b.released]),v=pe(()=>[...Array.isArray(d)?d:[],...i.filter(te=>!(d??[]).some(we=>we.storedId===te.
storedId))].filter(te=>!S.some(we=>we.buildSession===te.storedId)),[d,i,S]),A=x.startsWith("pending:")?x.slice(8):null,w=A?S.find(te=>te.buildSession===A):null;_(()=>{w&&c(w.id)},[w?.id]),_(()=>{v.some(
te=>h[te.storedId]?.busy===!1)&&l()},[v.map(te=>h[te.storedId]?.busy).join(",")]);let k=w??S.find(te=>te.id===x)??null,E=v.find(te=>te.storedId===A)??null,N=x!=="new"&&!k&&!E,C=o&&N&&!A&&m.includes(x),
K=o&&N&&(A?!h[A]?.busy:!C),B=N&&(!o||!A),z=s(te=>{e&&u.choose(te===x?null:()=>c(te))},"select");_(()=>{K&&z("new")},[K,x]),_(()=>(fc.set(k?.id??null),()=>fc.set(null)),[k?.id]);let T=!!(k?.session&&k.
session.thisProfile===!1),P=T?null:k?.buildSession??E?.storedId??null,M=P?h[P]:null,[U,G]=R({}),O=k&&P&&U[k.id]===P?P:null,j=!!(k&&!T&&(!P||O));_(()=>{G(te=>{let we=Object.entries(te).filter(([je,Oe])=>S.
some(Ge=>Ge.id===je&&Ge.buildSession===Oe));return we.length===Object.keys(te).length?te:Object.fromEntries(we)})},[S]);let[H,W,le]=Kl(n,x==="new"||j),Y=g.has(k?.id),V=!!(M?.opening||P&&!j&&!M?.runtime&&
!M?.failure&&!M?.missing&&!M?.deleted);_(()=>{P&&M?.runtime&&Xb(P,M.runtime)},[P]),_(()=>{!P||M?.runtime||M?.opening||M?.failure||M?.deleted||(k?.session?.storedId===P&&k.session.exists===!1?$e(P,te=>te.
missing?te:{...te,missing:!0}):Ac(P,k?.id))},[P,M?.runtime]),_(()=>{P&&M&&!M.busy&&(M.lastCompleteAt??0)>(M.seenAt??0)&&$e(P,te=>({...te,seenAt:Date.now()}))},[P,M?.lastCompleteAt,M?.busy]);let ne=Tw(
u,k,M,!B&&!T,l),Z=s(()=>Tt()?(F.notify({kind:"warning",message:pn}),!0):!1,"refuseWhileUpdating"),ee=s(async({idea:te,name:we,plan:je})=>{if(Z())return!1;let Oe=null;try{Oe=await jp(we.trim()||"New ga\
me",H,le.data);let Ge=await qn({action:"start",stored:Oe,name:we.trim()||null,plan:je}),rt=await Pl(Oe,Ge?.pending?.createdAt);if(!await es(Oe,te.trim(),te.trim(),[],{mustLand:!0}))return qn({action:"\
cancel",stored:Oe}).catch(()=>{}),Tt()||F.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let At={storedId:Oe,name:we.trim()||null,createdAt:Date.
now()/1e3};return t(me=>[...me,At]),u.accept(rt,()=>c(`pending:${Oe}`)),l(),!0}catch(Ge){return F.notify({kind:"error",message:`Could not start the conversation: ${Ee(Ge).message}`}),Oe&&qn({action:"c\
ancel",stored:Oe}).catch(()=>{}),!1}},"startGame"),ge=s(async te=>{try{await qn({action:"cancel",stored:te.storedId})}catch(we){F.notify({kind:"error",message:`Could not discard it: ${Ee(we).message}`});
return}t(we=>we.filter(je=>je.storedId!==te.storedId)),z("new"),l()},"discard"),de=j?null:P,L=de?M:null,X=L?.unsettled?null:L?.items??null,oe=b.bound[k?.id],Ke=oe&&oe.stored===P?oe.replaces??k.id:P??k?.
id??"",Se=I(null);(!L?.busy||Se.current===null)&&(Se.current=X);let fe=pe(()=>Yc(Mr(Se.current??[])),[Se.current]),he=s(async(te,we=[],je=te,Oe)=>{if(Z())return!1;let Ge=u.state.get().capture();if(!j)
return Ge&&await Ge,P?es(P,te,je,we,Oe):!1;let{id:rt,title:At}=k;if(ao.get().has(rt))return!1;ao.set(new Set([...ao.get(),rt]));try{let me=await jp(At,H,le.data);return Z()?!1:(await Promise.all([qn({
action:"bind",game:rt,stored:me,...O?{replace:O}:{}}),Ge]),ne.onBound(me),xy(n,P,k,me),y(wt=>({...wt,bound:{...wt.bound,[rt]:{stored:me,replaces:P}}})),l(),await es(me,te,je,we,Oe))}catch(me){return F.
notify({kind:"error",message:`Could not start the conversation: ${Ee(me).message}`}),!1}finally{ao.set(new Set([...ao.get()].filter(me=>me!==rt)))}},"send"),xe=s(()=>{k&&P&&M?.missing&&!ao.get().has(k.
id)&&G(te=>({...te,[k.id]:P}))},"startOver"),ie=s(async te=>{let we=te?.buildSession;if(we){try{await qn({action:"unbind",game:te.id,stored:we})}catch(je){F.notify({kind:"error",message:`Could not sto\
p editing ${te.title}: ${Ee(je).message}`});return}ft("session.set_hidden",{session_id:we,hidden:!1}).catch(je=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ee(je).message)),
y(je=>{let Oe={...je.bound};return delete Oe[te.id],{...je,bound:Oe,released:{...je.released,[te.id]:we}}}),x===te.id&&z("new"),l()}},"stopEditing"),ae=I({key:"",value:{}}),Ne=pe(()=>{let te={};for(let[
je,Oe]of Object.entries(h))te[je]={busy:!!Oe?.busy,waiting:!!Oe?.items?.some(Ge=>(Ge.kind==="clarify"||Ge.kind==="approval")&&!Ge.answered),unread:je!==P&&(Oe?.lastCompleteAt??0)>(Oe?.seenAt??0)};let we=JSON.
stringify(te);return we!==ae.current.key&&(ae.current={key:we,value:te}),ae.current.value},[h,P]),Qe=k?.title??E?.name??(B?"Build":"New game"),Ue=pe(()=>cx(S,v,Ne,x),[S,v,Ne,x]),_e=pe(()=>S.filter(te=>!te.
buildSession&&te.id!==x),[S,x]);return _(()=>{if(!e)return;let te=s(we=>{if(!(we.ctrlKey||we.metaKey)||we.altKey||we.shiftKey||!/^[1-9]$/.test(we.key))return;let je=Ue[Number(we.key)-1];je&&(we.preventDefault(),
z(je.key))},"onKey");return window.addEventListener("keydown",te),()=>window.removeEventListener("keydown",te)},[Ue,e]),{builds:fe,composerKey:Ke,discard:ge,draftOptions:le,draftPick:H,elsewhere:T,entries:Ue,
fresh:j,game:k,inlinePlayer:ne,library:_e,opening:V,pendingItem:E,refuseWhileUpdating:Z,select:z,selected:x,send:he,setDraftPick:W,shownChat:L,shownStored:de,startGame:ee,startingGame:Y,startOver:xe,stopEditing:ie,
stored:P,title:Qe,unreadable:C,waitingForSelection:B}}s(Iw,"useBuildConversation");function Dw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=u0(o,`scene:${r}`),l=I(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ce(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let m=e.background?
i[e.background]:null;m&&p.drawImage(m,0,0,m.naturalWidth*t,m.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let b=(Number(h.x)||0)*8-gf(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Rr(p,ho(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:b*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(b*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(Dw,"SceneCanvas");function Ow({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return f("div",{className:"cs-v-ingame",children:[f("figure",{children:[f("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),f("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),f("figure",{children:[
f("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),f("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),f("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(Ow,"CoverInGame");var RN=[["½×",.5],["1×",1],["2×",2]];function Gw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>f("span",{children:[a("kbd",{children:t}),n]},t))})}s(Gw,"HintBar");function Lf({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=R(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return f("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(Lf,"NoteBar");function BN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:f("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(BN,"Scrubber");function Lw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return f("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(D,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(D,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(D,{name:"debug-step-over",size:14})}),a(BN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:RN.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(Lw,"PlaybackBar");var In={width:160,height:144};function Fw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=I(null),{asset:d}=$t(e.path,e.version),u=rs(d?.dataUrl,d),{canvasWidth:p,canvasHeight:m}=t;
return ce(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=In.width*l,h.height=In.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,In.width,In.height,
0,0,In.width*l,In.height*l),n&&i)){let b=Math.floor((In.width-p)/2),y=Math.floor((In.height-m)/2);Rr(g,ho(n,r),i,{flip:o?.flip,height:m,left:b*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,m]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(Fw,"OnBackground");function MN({background:e,on:t,onPick:n}){let[r,o]=is();return f("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Kf,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(MN,"BackgroundChoice");function zw({backgrounds:e,picked:t,
onPick:n}){return f("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(MN,{background:r,on:r===t,onPick:n},r.key))]})}s(zw,"BackgroundStrip");var PN={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function Uw(e,t){let n=I(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=PN[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(Uw,"usePopupKeys");var Xn="On a background";function pd({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(pd,"Segment");function jw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=ai(
i?.id,i?.sourceDigest),m=o?.lastAssetChange,[h,g]=R(()=>({last:m,paths:new Set}));m&&h.last!==m&&g({last:m,paths:new Set(h.paths).add(m.path)});let b=pe(()=>p0(e,e[t],p,h.paths),[e,t,p,h.paths]),y=b.flatMap(
([,Pe])=>Pe),[x,S]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=y.find(Pe=>Pe.key===x.key)??y.find(Pe=>Pe.path===x.path)??null,A=x.path,{state:w,asset:k}=$t(A,h.paths.
has(A)?null:x.version),E=rs(k?.dataUrl,k),N=o?.lastCompleteAt??0,C=nd(A,N),K=C?.kind??(k?.sprite?"sprite":k?.kind)??"image",B=K==="sprite"?C?.sprite??null:null,z=pe(()=>od(Uc(B)),[B]),T=C?.scenes??[],
P=y.filter(Pe=>Pe.kind==="background"),M=K==="sprite"?["Alone",...B&&P.length?[Xn]:[],...T.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...T.length?["In game"]:[]]:
[],[U,G]=R(null),O=M.includes(U)?U:M[0]??"Image",[j,H]=R(null),[W,le]=R(null),[Y,V]=R(0),[ne,Z]=R(!0),[ee,ge]=R(1),[de,L]=R("fit"),[X,oe]=R(null),[Ke,Se]=R(0),fe=I(null),he=I(null),xe=I(null),ie=b0(xe),
ae=z[j]??z.find(Pe=>Pe.name===x.state)??z[f0(z)]??null,Ne=sd(ae),Qe=Ne.includes(W)?W:Ne[0]??"",Ue=ui(ae,Qe),_e=Ue?.frames??[],te=_e.length?Y%_e.length:0,we=(O==="Alone"||O===Xn)&&_e.length>1,je=O==="A\
lone"&&_e.length>1,Oe=C?.palette?.colors??null,Ge=P.find(Pe=>Pe.key===X)??P[0]??null,rt=T[Ke]??T[0]??null,At=o?.assetChange?.path===A,me=!!c,Ce=h0(k,C)&&(me||!!(d&&$p(o))),se=v?.name??k?.name??Bt(A),Je=B?.
name||se,Ze=K==="sprite"?[Je,z.length>1?ae?.name:""].filter(Boolean).join(" "):se;_(()=>{G(null),L("fit"),V(0),H(null),Se(0),Z(!0)},[A,x.version]),_(()=>V(0),[j,Qe]),_(()=>{if(!we||!ne)return;let Pe=setInterval(
()=>V(ki=>(ki+1)%_e.length),si(B?.animSpeed)/ee);return()=>clearInterval(Pe)},[we,ne,_e.length,B?.animSpeed,ee]),ce(()=>{let Pe=r??document.activeElement,ki=fe.current;return ki?.focus({preventScroll:!0}),
()=>{let Ai=document.activeElement;Pe?.isConnected&&(ki?.contains(Ai)||Ai===document.body)&&Pe.focus({preventScroll:!0})}},[r]);let Be=[E?.naturalWidth??0,E?.naturalHeight??0,48];O===Xn?Be=[In.width,In.
height,48]:O==="In game"&&rt?Be=[(Number(rt.width)||20)*8,(Number(rt.height)||18)*8,48]:Ue&&(Be=[B.canvasWidth,B.canvasHeight,140]);let Xe=de==="fit"?x0(ie,...Be):de,Fe=O!=="In game"||K!=="cover",Ie=s(
Pe=>{G(Pe),L("fit")},"showView"),gn=s(Pe=>S({key:Pe.key,path:Pe.path,version:Pe.version}),"pick"),wi=s(Pe=>gn(y[(y.indexOf(v)+Pe+y.length)%y.length]),"stepPiece"),vi=s(Pe=>{Z(!1),V((te+Pe+_e.length)%_e.
length)},"stepFrame"),Me=y.length>1&&v;Uw({background:M.includes(Xn)?()=>Ie(O===Xn?"Alone":Xn):null,close:u,note:Ce?()=>he.current?.focus():null,piece:Me?wi:null,play:we?()=>Z(Pe=>!Pe):null,side:je?vi:
Me?wi:null,zoom:Fe?Pe=>L(Pe>0?id(Xe):ad(Xe)):null},he);let ot;w==="loading"||!E&&w!=="none"?ot=a("span",{className:"cs-b-th lg loading"}):E?O===Xn?ot=a(Fw,{animation:Ue,background:Ge,colors:Oe,image:E,
scale:Xe,sprite:B,tiles:_e[te]}):O==="In game"&&K==="cover"?ot=a(Ow,{game:i,image:E}):O==="In game"&&rt?ot=a(Dw,{highlight:B?.id??null,refresh:N,scale:Xe,scene:rt}):Ue?ot=a(pi,{colors:Oe,flip:Ue.flip,
image:E,scale:Xe,sprite:B,tiles:_e[te]}):ot=a(y0,{image:E,scale:Xe}):ot=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Ao=null;O==="In game"&&K!=="cover"&&T.length>1?Ao=
a(pd,{labels:T.map(Pe=>Pe.name),onPick:Se,value:T.indexOf(rt)}):O!=="In game"&&Ne.length>1&&(Ao=a(pd,{labels:Ne,onPick:s(Pe=>le(Ne[Pe]),"onPick"),value:Ne.indexOf(Qe)}));let Fr=O!=="In game"&&z.length>
1?a(pd,{className:"cs-v-states",labels:z.map(Pe=>Pe.name||Je),onPick:H,value:z.indexOf(ae)}):null,lA=s(Pe=>{let{[A]:ki,...Ai}=l;return c(Pe?{...Ai,[A]:{name:se,text:Pe}}:Ai),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:u,children:f("div",{"aria-label":Ze,"aria-modal":"true",className:"cs-v",onClick:s(Pe=>Pe.stopPropagation(),"onClick"),ref:fe,role:"dialog",tabIndex:-1,children:[f("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${Je}`:m0(K)??jc[K]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:Ze}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(D,{name:"close",size:16})})]}),f("div",{className:"cs-v-cols",children:[a(v0,{notes:l,onPick:gn,sections:b,
selected:v,sprite:B&&z.length?{colors:Oe,direction:Qe,image:E,info:B,onState:H,stateIndex:z.indexOf(ae),states:z}:null}),f("div",{className:"cs-v-main",children:[M.length>1||Ao||Fr?f("div",{className:"\
cs-v-views",children:[M.length>1?a(pd,{labels:M,onPick:s(Pe=>Ie(M[Pe]),"onPick"),value:M.indexOf(O)}):null,Fr,a("span",{className:"cs-grow"}),Ao]}):null,a(w0,{dark:O===Xn,frameTag:je?`Frame ${te+1} / ${_e.
length}`:null,onStep:Me?wi:null,scale:Xe,setZoom:L,stageRef:xe,working:At,zoomable:Fe,children:ot}),O===Xn?a(zw,{backgrounds:P,onPick:s(Pe=>oe(Pe.key),"onPick"),picked:Ge}):null,je?a(Lw,{frame:te,frames:_e.
length,onFrame:s(Pe=>{Z(!1),V(Pe)},"onFrame"),onPlaying:Z,onSpeed:ge,onStep:vi,playing:ne,speed:ee}):null,me?a(Lf,{action:"Save note",disabled:!Ce,initial:l[A]?.text??"",inputRef:he,onSubmit:lA,placeholder:"\
Note on this piece"},A):a(Lf,{action:"Send",disabled:!Ce,inputRef:he,onSubmit:s(Pe=>!!Pe&&d(Pe,Pe,[{path:A,name:k?.name??Bt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(Gw,{hints:[Me?["↑ ↓",
"Pieces"]:null,je?["← →","Frames"]:Me?["← →","Pieces"]:null,we?["Space","Play"]:null,Fe?["+ −","Zoom"]:null,M.includes(Xn)?["B","Background"]:null,Ce?["N",me?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(jw,"AssetPopup");function qw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:m,playerVisit:h,hardwareOn:g=!1,backendReady:b=!0,
updating:y=!1}){let x=re(Qs),[S,v]=a0(e),[A,w]=R(null),[k,E]=R(null),N=Iw({backendReady:b,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:m,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:C,composerKey:K,discard:B,draftOptions:z,draftPick:T,elsewhere:P,entries:M,fresh:U,game:G,inlinePlayer:{onClosePlayer:O,onFrame:j,onPlay:H,playerOpen:W},library:le,
opening:Y,pendingItem:V,refuseWhileUpdating:ne,select:Z,selected:ee,send:ge,setDraftPick:de,shownChat:L,shownStored:X,startGame:oe,startingGame:Ke,startOver:Se,stopEditing:fe,stored:he,title:xe,unreadable:ie,
waitingForSelection:ae}=N,[Ne,Qe]=R(null);_(()=>Qe(null),[X,G?.id]);let Ue=s((Be,Xe,Fe,Ie)=>ge(Be,Fe??[],Xe??Be,Ie),"sendFromTurn"),_e=a(dx,{entries:M,library:le,onRequestSeen:s(()=>E(null),"onRequest\
Seen"),request:k,onDiscard:s(Be=>B(Be),"onDiscard"),onOpenChat:$n,onSelect:Z,onStop:fe,selected:ee,title:xe}),te=I0({chat:L,ctx:e,game:G,hardwareOn:g,onLibraryChanged:m,onPlay:H,pending:V,playing:W,send:s(
Be=>ge(Be),"send")}),we=my(e,!P&&b&&!y?G:null,X,L?.busy),je=ee==="new"?a("header",{className:"cs-b-head",children:_e}):f("header",{className:"cs-b-head",children:[_e,we.header,te?te.track:a(ix,{builds:C,
chat:L,game:G}),te?null:a("span",{className:"cs-grow"}),G&&!P?a(Qr,{name:"build.gameActions",props:{ctx:e,game:G,busy:!!(y||L?.busy)}}):null,G&&!P?a(ax,{builds:C,busy:!!(L?.busy||L?.opening||L?.missing||
L?.failure||Ke||y),game:G,stored:X,onRestore:s((Be,Xe,Fe)=>!ne()&&sx(G.id,Be,Xe,Fe,(Ie,gn)=>ge(Ie,[],gn,{mustLand:!0}),m),"onRestore"),onShow:s(Be=>w({key:Be,stored:X}),"onShow")},G.id):null,V&&!L?.busy?
a(q,{onClick:s(()=>{B(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Oe=L?.runtime&&L.busy?L.items?.find(Be=>(Be.kind==="clarify"||Be.kind==="approval")&&!Be.answered):null,Ge=a(
"div",{className:"cs-b-hello",children:f("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Re} what to make or change in ${xe}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),rt=u||(ie?"Could not read the selected game.":null),At=rt?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:rt},"library-error"):null,me;ae?me=rt?null:a("div",{className:"cs-b-empty",children:a(st,{quiet:!0,children:"Reading your games…"})}):P?me=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${G.session.profileName?`“${G.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):L?.missing?me=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),G?a(q,{disabled:Ke,
onClick:Se,size:"sm",children:"Start a new conversation"}):null]}):L?.failure?me=f("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${L.failure}`}),
a(q,{onClick:s(()=>{ka(X)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!L?.items?.length||L.unsettled)&&!L?.busy?me=a("div",{className:"cs-b-tx",children:f("div",{className:"cs-b\
-col",children:[Ge,we.inline,(W||Vn(G))&&!Y?a("div",{className:"cs-b-her",children:W?a(fi,{delivery:null,ctx:e,game:G,onSend:Ue,note:null,onClose:O,onFrame:j,stored:X},`player:${G.id}`):a(as,{game:G,onPlay:H,
state:"ready"})}):null]})}):me=a(Pw,{chat:L,contributions:we.inline,ctx:e,empty:Ge,game:G,onClosePlayer:O,onFrame:j,onPlay:H,onSend:Ue,focusTurn:A?.stored===X?A:null,onFocusHandled:w,playerOpen:W,stored:X},
X??"none");let wt=!!(T.model&&!z.isFetching),Ce=!b||y||Ke||P||L?.missing||L?.failure||L?.deleted,se=!ae&&a(Cy,{busy:!!L?.busy,game:G,disabled:!!(Ce||L?.opening||!U&&!L?.runtime),awaitingModel:U&&!wt,draftOnly:!!(!Ce&&
X&&Y&&G?.session?.exists!==!1),onSend:ge,onStop:s(()=>{qp(X)},"onStop"),picker:P||L?.missing?null:U?a(yf,{ctx:e,disabled:Ke||y,onPick:de,options:z,pick:T}):X?a(By,{chat:L,ctx:e,disabled:!L?.runtime,stored:X}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":Ke?"Starting the conversation…":L?.busy?`Reply to ${Re}…`:te?.placeholder??`Tell ${Re} what to change in ${xe}…`,status:L?
a(dw,{chat:{...L,stored:X},onStop:s(()=>{qp(X)},"onStop")}):null,ask:Oe&&X?a(cw,{item:Oe,stored:X},Oe.requestId??"prompt"):te?.ask??null,review:te?.review??null,stored:X,ctx:e,conversation:he},`compos\
er:${K}`),Je=ee==="new"?f("div",{className:"cs-b-chat cs-b-attract",children:[a(Yr,{id:"platformer"},"level"),je,At,a(Fl,{ctx:e,draftFocus:t,onStart:oe,modelReady:wt,options:z,updating:y,picker:a(yf,{
ctx:e,onPick:de,options:z,pick:T,up:!1})},"new"),a(px,{entries:M,onAll:s(Be=>E(Xe=>({view:Be,seq:(Xe?.seq??0)+1})),"onAll"),onSelect:Z,others:le},"shelf")]}):f("div",{className:"cs-b-chat",children:[je,
At,f("div",{className:"cs-b-body",children:[...te?[f("div",{className:"cs-b-plan",children:[f("div",{className:"cs-b-plan-main",children:[a(li.Provider,{value:te.view,children:a($c.Provider,{value:te.
quiet,children:me})},"body"),se]},"main"),te.sheet]},"plan")]:[me,se],Ne?a(jw,{...Ne,chat:L,game:G,notes:te?.notes,onClose:s(()=>Qe(null),"onClose"),onNotes:te?.onNotes,onSend:X?(...Be)=>ox(X,...Be):null},
"popup"):null]})]}),Ze=ee!=="new"&&L&&x?.stored===X?a(d0,{chat:L,onWidth:v,picked:x,stored:X,width:S},`helper:${X}:${x.key}`):null;return a(un.Provider,{value:lw(G,L?.items??[]),children:a(ss.Provider,
{value:Qe,children:f("div",{className:"cs-b","data-helper":Ze?"true":void 0,style:Ze?l0(S):void 0,children:[Je,Ze]})})})}s(qw,"BuildPage");function Ww({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await Cp(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return f("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Kn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(st,{children:l?"Repairing the profile…":"Creating the profile…"}):f("div",{className:"cs-col",children:[
c?a(st,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(q,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(Ww,"StudioNeeded");function $w(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s($w,"blockRetainedControls");function TN(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Fu(e)||$w(e)}s(TN,"blockRetainedKeys");function Hw({shell:e}){if(!e.preparing)return a(_N,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:f("div",{className:"cs-b-chat cs-b-attract",children:[a(Yr,{id:"platformer"}),a(Fl,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(Hw,"Build");function _N({shell:e}){let t=pe(()=>e.gameList.filter(o=>!jt(o)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
Ww,{status:e.status},"studio-needed");let n=a(qw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
$w:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?TN:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(_N,"ConnectedBuild");var za=new Map,yo=null,IN=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Ff(){yo=null;let e=[...za];za.clear();
for(let[t,n]of e){$e(t,o=>n.reduce(ex,o));let r=We.get()[t];r&&!r.busy&&r.heldPick&&kr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&Zs(t)}}s(Ff,"flushChat\
Events");function DN(e,t){let n=za.get(e);if(n?n.push(t):za.set(e,[t]),!IN.has(t.type)){yo&&yo.cancel(),Ff();return}if(!yo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(Ff);yo={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(Ff,50);yo={cancel:s(()=>clearTimeout(o),"cancel")}}}s(DN,"queueChatEvent");var ON=bn();
function Yw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;tx();let n=ON(e,()=>{nx(),yo?.cancel(),yo=null,za.clear(),Ob()});if(t)for(let r of Ib)n.add(t(r,
o=>{if(!n.active())return;let i=mn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){ka(i);return}DN(i,o)}}))}s(Yw,"watchBuildChats");var Vw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
55%,transparent)}70%,100%{box-shadow:0 0 0 7px transparent}}@media(prefers-reduced-motion:reduce){.cs-b-pulse,.cs-b-status{animation:none}}.cs-b-mp.recover{display:flex;align-items:center;flex-wrap:wr\
ap;
flex:1;gap:6px}.cs-b-model-warning{display:inline-flex;align-items:center;gap:6px;color:var(--ui-yellow);font-size:12px}.cs-b-mp.recover .cs-b-mp-chip{margin-left:auto;background:var(--ui-accent);colo\
r:var(--ui-bg-editor);
padding:7px 12px;font-weight:600;border-radius:6px}.cs-b-mp.recover~.cs-grow,.cs-b-mp.recover~.cs-b-send:disabled{display:none}.cs-b-mp{position:relative;min-width:0}.cs-b-mp-chip{align-items:center;a\
ppearance:none;
background:transparent;border:0;border-radius:8px;color:var(--ui-text-secondary);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;gap:6px;max-width:100%;min-width:0;padding:4px 8px 4px 5\
px;
transition:background .12s ease,color .12s ease;white-space:nowrap}.cs-b-mp-chip:hover,.cs-b-mp-chip.open{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-mp-chip.open{box-shadow:\
inset
0 0 0 1px var(--ui-stroke-secondary)}.cs-b-mp-chip:disabled{cursor:default;opacity:.55}.cs-b-mp-chip.warn{color:var(--ui-yellow)}.cs-b-mp-name{overflow:hidden;text-overflow:ellipsis}.cs-b-mp-dot{color\
:var(--ui-text-quaternary)}
.cs-b-mp-next{border:1px solid color-mix(in srgb,var(--ui-accent) 50%,transparent);border-radius:4px;color:var(--ui-accent);font-size:10px;line-height:15px;padding:0 5px}.cs-b-mp-mark{align-items:cent\
er;
background:color-mix(in srgb,var(--ui-accent) 22%,var(--ui-bg-quaternary));border-radius:4px;color:var(--ui-text-primary);display:inline-flex;flex:none;font:800 9px/1 var(--dt-font-sans, inherit);heig\
ht:16px;
justify-content:center;width:16px}.cs-b-logo{align-items:center;background:none;display:inline-flex;justify-content:center}.cs-b-logo img{display:block;max-height:100%;max-width:100%;object-fit:contai\
n}
.cs-b-logo.plate{background:var(--ui-text-primary);border-radius:4px;padding:2px}.cs-b-mp-pmark{display:inline-flex}.cs-b-mp-pmark.cs-b-logo{height:18px;width:18px}.cs-b-mp-glyph.cs-b-logo{height:14px\
}
.cs-b-mp-bolt{align-items:center;color:var(--ui-yellow);display:inline-flex;flex:none}.cs-b-mp-pop{animation:cs-b-in .14s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-seconda\
ry)),var(--ui-bg-editor);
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,Qw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
ix(in srgb,var(--ui-accent) 15%,transparent);box-shadow:none;color:var(--ui-accent)}.cs-b-mention{animation:cs-b-in .12s ease-out;background:linear-gradient(var(--ui-bg-secondary),var(--ui-bg-secondar\
y)),var(--ui-bg-editor);
border-radius:12px;bottom:calc(100% + 6px);box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 18px 48px color-mix(in srgb,black 45%,transparent);display:flex;flex-direction:column;gap:1px;left:0;max-he\
ight:min(50svh,380px);
overflow-y:auto;padding:6px;position:absolute;width:min(340px,100%);z-index:30}.cs-b-mention-head{align-items:center;display:flex;font-size:11px;justify-content:space-between;padding:4px 6px 6px}.cs-b\
-mention-row{
align-items:center;appearance:none;background:transparent;border:0;border-radius:7px;color:inherit;cursor:pointer;display:flex;font:inherit;font-size:12.5px;gap:9px;padding:5px 6px;text-align:left}.cs\
-b-mention-row
b{flex:1;font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-mention-row span.cs-faint{font-size:11px}.cs-b-mention-row[aria-selected=true]{background:color-mix\
(in
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var GN="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Jw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
ction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-head{align-items:center;
container-type:inline-size;display:flex;flex:1;gap:12px;min-width:0}.cs-b-pm-tag{color:var(--ui-accent);font:700 10px/1 ${Q};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-track{display:flex;
flex:1;gap:2px;list-style:none;margin:0;min-width:0;overflow:hidden;padding:0}.cs-b-pm-track li{align-items:center;color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:flex;flex:none;font:\
600
10px/1 ${Q};gap:6px;letter-spacing:.08em;padding:6px 8px;text-transform:uppercase}.cs-b-pm-track li i{background:currentColor;display:block;height:6px;opacity:.5;width:6px}.cs-b-pm-track li.done{color\
:var(--ui-green)}
.cs-b-pm-track li.now{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-track li.now i{background:var(--u\
i-accent);
opacity:1}.cs-b-pm-quiet{appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;flex:none;font:inherit;font-size:12.5px;padding:6px 4px}.cs-b-pm-quiet:hover{color\
:var(--ui-text-primary)}
.cs-b-pm-eyebrow{color:var(--ui-text-tertiary);font:700 10px/1 ${Q};letter-spacing:.14em;text-transform:uppercase}.cs-b-pm-tail{display:flex;flex-direction:column;gap:12px;margin-top:16px;position:rel\
ative}
.cs-b-pm-card{background:var(--ui-bg-secondary);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direction:column;font-size:13.5px;gap:12px;padding:14px 16px;position:relative}.\
cs-b-pm-card
h3{font:400 20px/1.1 ${He};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
y);
font:600 11px/1 ${Q};margin-right:4px;padding:4px 6px}.cs-b-pm-brief>p{color:var(--ui-text-secondary);line-height:1.55;margin:0}.cs-b-pm-part{display:flex;flex-direction:column;gap:8px}.cs-b-pm-part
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
${He};margin-right:8px}.cs-b-pm-one textarea{background:var(--ui-bg-editor);border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-primary);font:inherit;
font-size:13.5px;line-height:1.45;outline:none;padding:9px 11px;resize:none}.cs-b-pm-one textarea:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}@keyframes cs-b-pm-in{from{opacity:0;transform:scale\
(.94)}}
.cs-b-pm-row{align-items:center;display:flex;gap:8px}.cs-b-pm-btn{appearance:none;background:transparent;border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui\
-text-primary);
cursor:pointer;font:inherit;font-size:12.5px;font-weight:600;line-height:1;padding:8px 13px}.cs-b-pm-btn.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-b-pm-btn.quiet{box\
-shadow:none;
color:var(--ui-text-tertiary)}.cs-b-pm-btn.quiet:hover{color:var(--ui-text-primary)}.cs-b-pm-btn:disabled{cursor:default;opacity:.45}.cs-b-pm-review{align-items:center;border-bottom:1px solid var(--ui\
-stroke-tertiary);
display:flex;gap:10px;margin:-2px -4px 0;padding:0 0 9px 4px}.cs-b-pm-review>b{font:400 15px/1 ${He};letter-spacing:.03em;text-transform:uppercase}.cs-b-pm-veil{align-items:center;background:color-mix\
(in
srgb,var(--ui-bg-editor) 84%,transparent);display:flex;inset:0;justify-content:center;position:fixed;z-index:40}.cs-b-pm-pop{animation:cs-b-pm-in .12s ease-out;background:linear-gradient(var(--ui-bg-s\
econdary),var(--ui-bg-secondary)),var(--ui-bg-editor);
border-radius:14px;box-shadow:0 0 0 1px var(--ui-stroke-secondary),0 30px 80px color-mix(in srgb,var(--ui-bg-editor) 80%,transparent);display:flex;flex-direction:column;gap:16px;padding:22px 24px;widt\
h:380px}
.cs-b-pm-pop h3{font:400 20px/1.15 ${He};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-pop ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;gap:7px;list-style:non\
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
solid var(--ui-stroke-tertiary);font:400 17px/1 ${He};letter-spacing:.03em;margin:0 -20px;padding:16px 20px 14px;text-transform:uppercase}.cs-b-pm-sec{display:flex;flex-direction:column;gap:6px}.cs-b-\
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${Q};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

li.done .codicon{color:var(--ui-green)}.cs-b-pm-jobs li.now em{color:var(--ui-accent)}.cs-b-pm-ready{display:grid;gap:18px;grid-template-columns:170px 1fr}.cs-b-pm-ready>div{display:flex;flex-directio\
n:column;
gap:14px}.cs-b-pm-ready .cs-cart{pointer-events:none}@media(max-width:1100px){.cs-b-pm-sheet{display:none}}@container (max-width: 900px){.cs-b-pm-track li:not(.now){display:none}}@media(prefers-reduce\
d-motion:reduce){
.cs-b-pm-spin,.cs-b-pm-bar i.on,.cs-b-pm-pop{animation:none}}.cs-b-pm-artcard{container-type:inline-size}.cs-b-pm-art{display:grid;gap:14px;grid-template-columns:150px minmax(0,1fr);height:420px}.cs-b\
-pm-rail{
border-right:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:2px;min-height:0;overflow-y:auto;padding-right:12px}.cs-b-pm-rail button{align-items:center;appearance:none;back\
ground:none;
border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:7px 8px;text-align:left}.cs-b-pm-rail button:hover{color:var(--ui-text-primary\
)}
.cs-b-pm-rail button i{color:var(--ui-text-tertiary);font:600 10px/1 ${Q};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:start;display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right\
:4px}
.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5px/1 ${Q};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{
padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm\
-pic{
align-items:center;aspect-ratio:1;background:${GN};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
.cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-heig\
ht:100%;
max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focus-visible .cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{c\
olor:var(--ui-text-secondary);
font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${Q};font-style:normal\
;
letter-spacing:.1em;padding:3px 4px;text-transform:uppercase}.cs-b-pm-pic>i{left:4px;position:absolute;top:4px}.cs-b-pm-pic>em{background:var(--ui-yellow);height:7px;position:absolute;right:5px;top:5p\
x;
width:7px}.cs-b-pm-set{border-top:1px solid var(--ui-stroke-tertiary);display:grid;gap:12px;grid-column:1 / -1;grid-template-columns:188px minmax(0,1fr);padding:8px 0}.cs-b-pm-art-scroll>small+.cs-b-p\
m-set,
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${He}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Xw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
14px;width:300px}.cs-ip-panel.tabs{border-left:0;border-top:1px solid var(--ui-stroke-tertiary);padding-top:0;width:auto}.cs-ip-sh{align-items:center;color:var(--ui-text-quaternary);display:flex;font:\
700
10px ${Q};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-panel>.cs-ip-sh:first-child{margin-top:0}.cs-ip-note{color:var(--ui-text-secondary);line-he\
ight:1.45;
margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;fle\
x-direction:column;
gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;display:flex;gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${Q};height:18px;\

place-items:center;width:18px}.cs-ip-crop{border-radius:5px;box-shadow:0 0 0 1px var(--ui-stroke-secondary);flex:none;height:44px;image-rendering:pixelated;object-fit:contain;width:44px}.cs-ip-mark-na\
me{
display:flex;flex:1;flex-direction:column;min-width:0}.cs-ip-mark-name span{font-size:11px}.cs-ip-colors{align-items:center;display:flex;gap:6px}.cs-ip-swatch-in{border-radius:6px;cursor:pointer;displ\
ay:block;
height:24px;position:relative;width:24px}.cs-ip-swatch-in i{border-radius:6px;box-shadow:inset 0 0 0 1px color-mix(in srgb,white 22%,transparent);display:block;height:100%;width:100%}.cs-ip-swatch-in.\
changed{
outline:2px solid var(--ui-accent);outline-offset:1px}.cs-ip-swatch-in input{cursor:pointer;height:100%;inset:0;opacity:0;position:absolute;width:100%}.cs-ip-mark-note{background:var(--ui-bg-editor);b\
order:1px
solid var(--ui-stroke-secondary);border-radius:7px;color:var(--ui-text-primary);font:inherit;font-size:12.5px;padding:6px 8px;resize:vertical}.cs-ip-mark-note:focus{border-color:var(--ui-accent);outli\
ne:none}
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,Zw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
tiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secondary);border-left:1px
solid var(--ui-stroke-tertiary);display:flex;flex:none;justify-content:center;padding:14px;width:176px}.cs-pc-inner{width:100%}.cs-ip-aside .cs-pc{border:0;padding:0;width:100%}.cs-pc-heading{align-it\
ems:center;
border-bottom:1px solid var(--ui-stroke-secondary);display:flex;font:400 16px/1 ${He};gap:8px;letter-spacing:.025em;padding-bottom:14px;text-transform:uppercase}.cs-pc-heading .codicon{color:var(--ui-\
accent)}
.cs-pc-row{align-items:center;display:flex;font-size:12.5px;gap:6px;justify-content:space-between;padding:10px 0}.cs-pc-row+.cs-pc-row{border-top:1px solid var(--ui-stroke-tertiary)}.cs-pc-row:last-ch\
ild{
padding-bottom:0}.cs-pc-name{font-weight:600;line-height:1.4;min-width:0;overflow-wrap:anywhere}.cs-pc-name span{color:var(--ui-text-tertiary);display:block;font-size:11.5px;font-weight:400}.cs-pc-cap\
s{
display:grid;flex:none;gap:4px;max-width:100%}.cs-pc-caps>div{display:flex;flex-wrap:wrap;gap:3px}.cs-pc-caps kbd{background:var(--ui-bg-tertiary);border:1px solid var(--ui-stroke-secondary);border-bo\
ttom-width:2px;
border-radius:5px;color:var(--ui-text-primary);display:inline-grid;font:600 11px/1 ${Q};height:23px;min-width:21px;padding:0 4px;place-items:center}.cs-pc-caps kbd.held{background:var(--ui-accent);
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
background:color-mix(in srgb,var(--ui-accent) 18%,transparent);border-radius:5px;font:600 11px ${Q};padding:2px 5px}.cs-pt-panel{display:flex;flex-direction:column;gap:12px;padding:14px 16px;scroll-ma\
rgin-block:12px}
.cs-pt-panel .cs-b-pm-review{flex-wrap:wrap}.cs-pt-panel .cs-b-pm-review>b{font-size:17px}.cs-pt-progress{color:var(--ui-text-tertiary);font:11px ${Q}}.cs-pt-question{font-size:14.5px;font-weight:600;\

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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var ev=50,tv=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${ev}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
--ui-stroke-secondary);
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
[data-tool-media-paragraph]){margin-block:var(--paragraph-gap, 0.7rem) 0}.cs-b-agent .aui-md>:first-child{margin-top:0}.cs-b-agent .aui-md img{margin:0}@keyframes cs-b-in{from{opacity:0;transform:tran\
slateY(4px)}}
.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-items:center;align-self:flex-start;ap\
pearance:none;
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
flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-quaternary);font:10.5px/20px ${Q};font-variant-numeric:tabular-nums;paddi\
ng-top:3px;
text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-direction:column;font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animat\
ion:none}
.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-primary)}.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-\
accent)}
.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs-b-tool-name{flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;mi\
n-width:0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${Q}}.cs-b-said{align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-t\
ext-quaternary);
height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;white-space:pre-wrap}.cs-b-said-text[data-open=false]{-webkit-box-orient:verti\
cal;
display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role=button]:hover{color:var(--ui-text-secondary)}.cs-b-said-text\
[role=button]:focus-visible{
outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-height: 20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b\
-note
.aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-\
b-tool-detail{
font:11px ${Q}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:normal}.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${Q};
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
srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{color:var(--u\
i-text-quaternary);
font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 8px 8px;border:0;border-radius:6px;box-\
shadow:inset
0 0 0 1px var(--ui-stroke-secondary);cursor:zoom-in;display:inline-flex;flex:none;height:40px;justify-content:center;overflow:hidden;padding:0;transition:box-shadow .15s ease,transform .15s ease;width\
:40px}
.cs-b-th:hover{box-shadow:inset 0 0 0 1px var(--ui-accent);transform:translateY(-1px)}.cs-b-th img{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-spr{display:block;height:10\
0%;
image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:100%}.cs-b-th.xs{border-radius:4px;height:20px;width:20px}.cs-b-th.lg{border-radius:8px;height:84px;width:112px}.cs-b-\
th.screen{
aspect-ratio:160 / 144;border-radius:4px;height:auto;width:100%}.cs-b-th.fresh{animation:cs-b-pop .35s ease-out;box-shadow:inset 0 0 0 1px var(--ui-accent),0 0 0 3px color-mix(in srgb,var(--ui-accent)\

22%,transparent)}.cs-b-th.loading{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaternary);cursor:default}@keyframes cs-b-pop{from{opacity:0;transform:scale(.85)}}@keyframes cs\
-b-skel{50%{
opacity:.45}}`,nv=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp .cs-b-card.ask,.cs-b-comp .cs-b-card.warn{anima\
tion:none;gap:8px;padding:2px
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
.cs-b-choice kbd{border:1px solid var(--ui-stroke-secondary);border-bottom-width:2px;border-radius:3px;color:var(--ui-text-tertiary);font:600 10px ${Q};padding:0 4px}.cs-b-choice[aria-pressed=true]{
background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-b-choice[aria-pressed=true] kbd{border-color:var(--ui-text-secondary);color:var(--ui-text-primary)}.cs-b-sugg{color:var(--ui-text-qu\
aternary);
flex:none;font-size:11.5px}.cs-b-own{background:transparent;border:0;color:var(--ui-text-primary);font:inherit;outline:none;padding:6px 8px 2px 36px}.cs-b-own::placeholder{color:var(--ui-text-quaterna\
ry)}
.cs-b-own:focus-visible{border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary)}.cs-b-cmd{background:var(--ui-bg-quaternary);border-radius:6px;font:11px/1.5 ${Q};margin:0;overflow:auto\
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,rv=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
rap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);
padding-left:12px}.cs-b-bc-info{align-items:flex-start;display:flex;flex:1 1 220px;flex-direction:column;gap:8px;min-width:0}.cs-b-bc-title{color:var(--ui-text-primary);font-size:14.5px;font-weight:60\
0;
line-height:1.35;min-width:0;overflow-wrap:anywhere}.cs-b-bc.bad .cs-b-bc-title{color:var(--ui-red)}.cs-b-bc-meta{align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font-size\
:12px;
gap:4px 10px;margin-top:-5px}.cs-b-bn{border-radius:5px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);flex:none;font:700 10.5px/1 ${Q};padding:4px 6px}.cs-b-bn.o\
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
0 0;padding:0}.cs-b-bc-changes li{align-items:center;color:var(--ui-text-secondary);display:flex;gap:8px;min-width:0}.cs-b-bc-mark{color:var(--ui-yellow);flex:none;font:700 12px ${Q};text-align:center\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,ov=`.cs-b-hp-group{border\
:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;flex-direction:column;transition:opacity .2s}.cs-b-hp-group[data-settled]{opacity:.6}.cs-b-hp-group[data-settled]:hover,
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
.cs-b-hp-group{transition:none}}.cs-b[data-helper]{grid-template-columns:minmax(0,1fr) clamp(320px,var(--cs-hp-w, min(420px, 45%)),max(320px,calc(100% - 420px)))}.cs-b-hp-panel{border-left:1px solid v\
ar(--ui-stroke-tertiary);
display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-hp-edge{bottom:0;cursor:col-resize;left:-4px;position:absolute;top:0;touch-action:none;width:7px;z-index:2}.cs-b-hp-\
edge::after{
background:var(--ui-accent);bottom:0;content:"";left:3px;opacity:0;position:absolute;top:0;transition:opacity .12s;width:2px}.cs-b-hp-edge:hover::after,.cs-b-hp-edge:focus-visible::after,.cs-b-hp-edge\
[data-dragging]::after{
opacity:1}.cs-b-hp-edge:focus-visible{outline:none}.cs-b:has(.cs-b-hp-edge[data-dragging]){cursor:col-resize;user-select:none;-webkit-user-select:none}.cs-b-hp-panel-head{align-items:center;border-bot\
tom:1px
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${ev}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
:none;
background:none;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;padding:4px}.cs-b-hp-x:hover{color:var(--ui-text-primary)}.cs-b-hp-panel-body{display:flex;f\
lex:1;
flex-direction:column;gap:12px;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:16px}.cs-b-hp-task{background:var(--ui-bg-quaternary);border-radius:10px;color:var(--ui-text-secondary);\

font-size:12px;line-height:1.55;overflow-wrap:anywhere;padding:9px 12px;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-b-hp-task b{color:var(--ui-text-tertiary);display:block;font-\
size:10.5px;
font-weight:600;letter-spacing:.04em;margin-bottom:3px;text-transform:uppercase}.cs-b-hp-steps{display:flex;flex-direction:column;gap:2px}.cs-b-hp-panel-foot{align-items:center;border-top:1px solid va\
r(--ui-stroke-tertiary);
color:var(--ui-text-tertiary);display:flex;font-size:11.5px;gap:10px;padding:10px 16px}@container (max-width: 760px){.cs-b[data-helper]{grid-template-columns:minmax(0,1fr)}.cs-b[data-helper]>.cs-b-cha\
t{
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var sv="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",iv=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${Q};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${He};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
ase;
white-space:nowrap}.cs-v-cols{display:grid;flex:1;grid-template-columns:230px minmax(0,1fr);min-height:0}.cs-v-list{border-right:1px solid var(--ui-stroke-secondary);display:flex;flex-direction:column\
;
min-height:0;overflow-y:auto;padding:6px 0}.cs-v-list small{color:var(--ui-text-tertiary);display:block;font:700 9.5px/1 ${Q};letter-spacing:.14em;padding:12px 12px 6px;text-transform:uppercase}.cs-v-\
row{
align-items:center;appearance:none;background:none;border:0;color:var(--ui-text-secondary);cursor:pointer;display:flex;flex:none;font:inherit;font-size:13px;gap:8px;padding:4px 12px 4px 8px;text-align\
:left}
.cs-v-row:hover{color:var(--ui-text-primary)}.cs-v-row>.codicon{color:var(--ui-text-tertiary);flex:none}.cs-v-row.sub{font-size:12.5px;padding-left:30px}.cs-v-row.on{background:color-mix(in srgb,var(-\
-ui-accent)
14%,transparent);box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-v-row-name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-v-row>i{color:va\
r(--ui-text-tertiary);
flex:none;font:600 10px/1 ${Q};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${sv} / 6px 6px;box-shadow:inset 0
0 0 1px var(--ui-stroke-tertiary);display:flex;flex:none;height:30px;justify-content:center;overflow:hidden;width:30px}.cs-v-th.small{height:24px;width:24px}.cs-v-th.wide{width:36px}.cs-v-th img,.cs-v\
-th
canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-v-main{display:flex;flex-direction:column;min-height:0;min-width:0}.cs-v-views{align-items:center;border-bottom:1px solid\

var(--ui-stroke-secondary);display:flex;flex:none;flex-wrap:wrap;gap:8px;padding:10px 14px}.cs-v-seg{display:inline-flex;flex-wrap:wrap}.cs-v-states{display:none}.cs-v-seg .cs-v-b+.cs-v-b{margin-left:\
-1px}
.cs-v-b{align-items:center;appearance:none;background:var(--ui-bg-editor);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);cursor:pointer;display:inline-fl\
ex;
flex:none;font:700 10.5px/1 ${Q};gap:6px;height:30px;justify-content:center;letter-spacing:.1em;min-width:30px;padding:0 10px;text-transform:uppercase;white-space:nowrap}.cs-v-b:hover{color:var(--ui-t\
ext-primary)}
.cs-v-b.on{background:color-mix(in srgb,var(--ui-accent) 16%,var(--ui-bg-editor));box-shadow:inset 0 0 0 1px var(--ui-accent);color:var(--ui-text-primary);position:relative}.cs-v-b.wide{min-width:52px\
}
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${He};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${sv}
/ 16px 16px;flex:1;min-height:0;overflow:hidden;position:relative}.cs-v-stage.dark{background:color-mix(in srgb,black 80%,var(--ui-bg-editor))}.cs-v-scroll{inset:0;overflow:auto;position:absolute}.cs-\
v-scroll:active{
cursor:grabbing}.cs-v-stage-in{align-items:center;box-sizing:border-box;display:flex;justify-content:center;min-height:100%;min-width:100%;padding:24px 60px;width:max-content}.cs-v-canvas{flex:none}.c\
s-v-canvas
canvas,.cs-v-px{display:block;image-rendering:pixelated}.cs-v-arrow{align-items:center;appearance:none;background:color-mix(in srgb,var(--ui-bg-editor) 85%,transparent);border:0;box-shadow:inset 0 0 0\

1px var(--ui-stroke-secondary);color:var(--ui-text-primary);cursor:pointer;display:flex;height:48px;justify-content:center;position:absolute;top:calc(50% - 24px);width:36px;z-index:2}.cs-v-arrow:hover\
{
box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-v-arrow.left{left:12px}.cs-v-arrow.right{right:12px}.cs-v-float{position:absolute;z-index:2}.cs-v-float.tl{left:12px;top:12px}.cs-v-float.br{bottom:12px\
;
right:12px}.cs-v-tag{background:var(--ui-bg-editor);box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 10px/1 ${Q};letter-spacing:.1em;padding:7px 8px;text-t\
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
0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-secondary);font:700 9.5px/1 ${Q};margin-right:5px;padding:3px 5px}.cs-v-bgs{align-items:center;border-top:1px solid var(--ui-stroke-secondary);\

display:flex;flex:none;gap:8px;overflow-x:auto;padding:8px 14px}.cs-v-bgs .cs-v-crumb{color:var(--ui-text-tertiary);margin-right:4px}.cs-v-bg{align-items:center;appearance:none;background:none;border:\
0;
color:var(--ui-text-tertiary);cursor:pointer;display:flex;flex:none;flex-direction:column;gap:5px;padding:0}.cs-v-bg .cs-v-th{height:56px;width:70px}.cs-v-bg>span:last-child{font:600 9.5px/1 ${Q};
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function av({game:e,prompt:t}){if(jt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Vs(n?e.session.storedId:"",t)}s(av,"coverRequested");var lv={id:"build",label:"Build",
Page:Hw,pad:"build",css:[Pg,tv,iv,Xw,nv,Vw,rv,Tg,Qw,_g,ov,Jw,Zw,Ig],register:s(e=>{Yw(e),zg(e),pu(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":av,"games.chatPromptRequested":av,"emulator.presented":s(e=>Su(e),"emulator.presented"),"games.removed":s(e=>Gb(e?.deleted),"games.removed")}};var zf=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function cv(e,t){let[n,r]=R(()=>({base:3e4,delay:zf(3e4)})),o=ze(),i=ve({queryKey:[$,"discoverList",e],queryFn:s(async({queryKey:g})=>{let b=o.getQueryData(
g),y=t&&b?.cards?void 0:b?.revision,x=await ye(Gt,{action:"discoverList",cards:!t,since:y},12e4);if(x?.ok&&x.unchanged&&y&&y===x.revision)return b;if(!x?.ok||!Array.isArray(x.games))throw new Error(x?.
error||"Could not load Discover.");return t&&b?.batchCovers?{...x,batchCovers:!0}:x},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),l=t&&i.data?.cards&&i.data.games.length>0,c=I(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{l?!u&&c.current!==p&&(c.current=p,d({cancelRefetch:!1})):c.current=null},[l,u,p,d]);async function m(g){let b=await i.refetch(g);!b.isError&&b.data===i.data&&
o.invalidateQueries({queryKey:[$,"discoverDetail",e],predicate:s(x=>x.isActive()&&x.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=b.isError||b.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:zf(y)}),b}s(m,"refetch"),Il(!0,n.delay,()=>m({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[$,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:m,retryImages:h,needsDescriptions:l}}s(cv,"useCatalogue");function Ua(e,t,n,r=!0,o){let i=ze();return ve({queryKey:[$,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:l})=>{if(o&&!i.getQueryState(l)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let c=await ye(Gt,{action:"discoverAsset",id:t,sha256:n},3e4);if(!c?.ok||!c.
base64)throw new Error(c?.error||"Could not load image.");return"data:image/png;base64,"+c.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(l=>zf(2e3*2**l),"retryDelay")})}s(Ua,"useImag\
e");function dv(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.
genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(dv,"results");function uv(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)LN(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(uv,"coverLoader");async function LN(e){let t=e.map(r=>r.file),n;try{let r=await ye(Gt,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(LN,"read");function FN({viaProfile:e,game:t,shot:n,index:r}){let o=Ua(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(FN,"Screenshot");function zN({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(N=>N.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[m,h]=R(null),[g,b]=R(null),y=I(!1),x=vn(r),S=n[g],v=u||it(S)||!!(g&&!S&&x[g]),A=!!(d&&!c.repair||S?.
state==="succeeded"),w=A?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function k(){if(!v){if(A)return t.go("games");p(!0),b(null),h(null);
try{let N=await ye(Gt,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!N?.ok||!N.modes?.game?.ok)throw new Error(N?.error||N?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(N.source?.url!==i||N.commit!==e.commit||N.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(N.conflict)throw new Error(
"Another game in Games has this identity.");let C=N.alreadyInstalled?.find(B=>B.sameSource),K=await Vt(r,Gt,{reviewedSource:N.source,identity:N.id,title:N.title,commit:N.commit,mode:"game",...C?{holder:C.
id,reviewedMode:!0}:{}});if(K.error)throw new Error(K.error);b(K.job?.id??K.requestId)}catch(N){h(N.message||"Could not add this game.")}finally{p(!1)}}}s(k,"add");let E=m||S?.error?.error;return f(Ye,
{children:[f(q,{size:"sm",variant:"outline",disabled:v,onClick:k,children:[a(D,{name:v?"loading":A?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":w]}),E?a("p",{className:"cs-err\
or",role:"alert",children:E}):null]})}s(zN,"AddGame");function pv({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,l=ve({queryKey:[$,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await ye(Gt,{action:"discoverDetail",id:i},3e4).catch(b=>({code:"DISCOVER_UNAVAILABLE",error:b.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[c,d]=R(null),u=l.isSuccess?l.data:null,p=t.cards?u:e,m=t.cards&&(l.isPending||l.error?.code==="DISCOVER_U\
NAVAILABLE"),h=m?c:p;return ce(()=>{m||d(p)},[m,p]),h?a(UN,{game:h,shell:n,jobs:r,back:o},h.commit):f(Ye,{children:[f("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(D,{name:"arr\
ow-left",size:16}),"Discover"]}),l.isError?a("p",{role:"alert",className:"cs-error",children:l.error.message}):a(st,{quiet:!0,children:"Loading game…"})]})}s(pv,"ListingDetail");function UN({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=Ua(o,e.id,e.cover.sha256),l=I(null);return _(()=>{l.current?.focus(),l.current?.scrollIntoView?.({block:"start"})},[]),f(Ye,{children:[f("button",{type:"b\
utton",className:"cs-dis-back",ref:l,onClick:r,children:[a(D,{name:"arrow-left",size:16}),"Discover"]}),f("article",{className:"cs-dis-game",children:[a(zt,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),f("div",{className:"cs-dis-info",children:[f("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
f("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(zN,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(FN,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?f("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(UN,"GameDetail");var ja=20;function jN({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=Fo(),l=Ua(t,e.id,e.cover.sha256,i,r);return f("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[l.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:l.data}):a("span",{className:"cs-screen ph",children:l.isError?a(D,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),f("span",{className:"cs-dis-meta",children:[f("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(jN,"Cover");function fv({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Er(t,n,r),[i,l]=R(""),c=cv(n,!!i.trim()),d=c.data?.games??[],u=pe(uv,[]),[p,m]=R(""),[h,g]=R("title"),[b,y]=R(ja),[x,S]=R(null),[v,A]=R(!1),w=I(null),k=I(null),E=[...new Set([...d.map(
M=>M.genre),p].filter(Boolean))].sort(),N=pe(()=>dv(d,i,p,h),[d,i,p,h]),C=c.isPending||c.needsDescriptions&&!c.isError,K=d.find(M=>M.id===x);ce(()=>{if(K||!w.current)return;let M=N.findIndex(O=>O.id===
w.current);if(M>=b){y(Math.ceil((M+1)/ja)*ja);return}let G=[...k.current?.querySelectorAll("button")||[]].find(O=>O.dataset.game===w.current);G?.focus(),G?.scrollIntoView?.({block:"nearest"}),w.current=
null},[K,b,N]),ce(()=>{c.isError||A(!1)},[c.isError]);async function B(){c.retryImages();let M=await c.refetch({cancelRefetch:!1});A(M.isError)}s(B,"refresh");function z(M){w.current=M.id,S(M.id)}s(z,
"open");function T(){w.current=N[b].id,y(b+ja)}s(T,"more");function P(M){return U=>{M(U.target.value),y(ja)}}return s(P,"filter"),f("section",{className:"cs-dis",children:[K?a(pv,{entry:K,snapshot:c.data,
shell:e,jobs:o,back:()=>S(null)},JSON.stringify([n,K.id])):f(Ye,{children:[a(Is,{title:"Discover",children:f(q,{size:"sm",variant:"outline",disabled:c.isFetching,onClick:()=>{B()},children:[a(D,{name:"\
refresh",size:14}),"Refresh"]})}),f("div",{className:"cs-dis-tools",children:[f("label",{children:[a(D,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:P(l)})]}),f("select",{"aria-label":"Genre",value:p,onChange:P(m),children:[a("option",{value:"",children:"All genres"}),E.map(M=>a("option",{children:M},M))]}),f("select",{"ar\
ia-label":"Sort by",value:h,onChange:P(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),c.isError&&(!c.data||v||c.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:c.error?.message||"Could not load Discover."}):null,
c.isError&&!c.data?null:C?a(st,{quiet:!0,children:"Loading games…"}):!N.length&&c.needsDescriptions?null:N.length?a("div",{ref:k,className:"cs-dis-grid",children:N.slice(0,b).map(M=>a(jN,{game:M,viaProfile:n,
open:z,batch:c.data.batchCovers?u:void 0},M.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!C&&b<N.length?a(q,{size:"sm",variant:"outline",onClick:T,children:"Show \
more"}):null]}),e.games.data?a(Ma,{ctx:t,jobs:o,games:r}):null]})}s(fv,"DiscoverPage");var mv=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
-dis-tools
label,.cs-dis-tools select{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);color:var(--ui-text-primary);font:12px/1.4 ${Q};min-width:0;padding:0 12px;height:38px}.cs-dis-too\
ls
label{align-items:center;display:flex;gap:9px;color:var(--ui-text-tertiary)}.cs-dis-tools input{background:transparent;border:none;color:var(--ui-text-primary);flex:1;font:inherit;min-width:0;outline:\
none}
.cs-dis-tools select{cursor:pointer}.cs-dis-tools label:focus-within,.cs-dis-tools select:focus-visible{border-color:var(--ui-accent);outline:1px solid var(--ui-accent)}.cs-dis-grid{display:grid;grid-\
template-columns:repeat(auto-fill,minmax(min(100%,clamp(178px,16cqi,280px)),1fr));
gap:28px clamp(14px,1.7cqi,26px)}.cs-dis-cover{all:unset;cursor:pointer;min-width:0;display:grid;align-content:start;gap:7px;grid-template-columns:minmax(0,1fr)}.cs-dis-cover .cs-screen,.cs-dis-shots \
img{
outline:1px solid var(--ui-stroke-secondary);outline-offset:-1px}.cs-dis-cover .cs-screen{margin-bottom:5px}.cs-dis-cover:hover .cs-screen,.cs-dis-cover:focus-visible .cs-screen{outline:2px solid var(\
--ui-accent);
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${He};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
hidden}
.cs-dis-meta{display:flex;justify-content:space-between;gap:8px;font:11px/1.4 ${Q};color:var(--ui-text-secondary)}.cs-dis-meta span+span{flex:none;color:var(--ui-accent)}.cs-dis-back{all:unset;align-i\
tems:center;
display:inline-flex;gap:8px;cursor:pointer;color:var(--ui-text-secondary);font:700 12px/1.4 ${Q};justify-self:start;scroll-margin-top:85px}.cs-dis-back:hover{color:var(--ui-accent)}.cs-dis-back:focus-\
visible{
outline:2px solid var(--ui-accent);outline-offset:4px}.cs-dis-game{display:grid;align-items:center;grid-template-columns:minmax(160px,min(28%,270px)) minmax(0,1fr);gap:clamp(24px,4cqi,64px)}.cs-dis-ga\
me
.cs-cart{pointer-events:none}.cs-dis-info{display:flex;flex-direction:column;gap:14px;overflow-wrap:anywhere;align-items:start}.cs-dis-author{color:var(--ui-accent);font:13px/1.4 ${Q}}.cs-dis .cs-lede\
{
white-space:pre-wrap;overflow-wrap:anywhere}.cs-dis .cs-error{flex-basis:100%}.cs-dis-shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:clamp(12px,2cqi,24px);ma\
x-width:1020px}
.cs-dis-shots .cs-screen{max-width:320px}@container (max-width: 620px){.cs-dis-tools{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-dis-tools label{grid-column:1 / -1}.cs-dis-grid{grid-template-col\
umns:repeat(2,minmax(0,1fr))}
.cs-dis-cover strong{font-size:16px}.cs-dis-meta{flex-wrap:wrap;gap:3px 8px}.cs-dis-game{grid-template-columns:minmax(0,1fr)}.cs-dis-game .cs-cart{width:min(52%,184px);justify-self:center}.cs-dis-shot\
s{
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var hv={id:"discover",label:"Discover",Page:fv,flag:"discover",css:[mv]};function qN({game:e,open:t}){let n=ve({queryKey:[$,"captures",e?.id??null],queryFn:s(()=>Lt(lh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Yi,{children:tt(n.error,"list captures")}):r.length?r.map(o=>f("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(Yi,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(qN,"Captures");function fd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Pt;return[f("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ot,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:f("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Qr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,jt(t)?null:a(Ds,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ot,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:f(q,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(D,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ot,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(q,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(D,{name:"screen-full",size:14})})})})]},"bar"),a(qN,{game:t,
open:u&&i},"caps")]}s(fd,"EmulatorBar");function md({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?f("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),f("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),f(q,{onClick:n,size:"sm",
variant:"default",children:[a(D,{name:"refresh",size:14}),"Load the new build"]}),a(q,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(md,"OverPlayer");var hd="",Uf=new WeakMap,gv="hermretro-page-style";function bv(e){hd=e}s(bv,"installPageStyles");function gd(){return ce(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=Uf.get(e);
if(!t){let n=e.getElementById(gv);n||(n=e.createElement("style"),n.id=gv,e.head.appendChild(n)),t={count:0,node:n},Uf.set(e,t)}return t.node.textContent!==hd&&(t.node.textContent=hd),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),Uf.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:hd}):null}s(gd,"PageStyle");var xv=be(!0),Tr=be(0),qa=be({}),bd=be({}),gi=new Map,xd=new Set,jf=s(e=>`side:${e}`,"sideSurface"),yv=s(e=>`${$}.emulator.${e}`,"sideKey");var yd=s((e,t)=>bd.set({...bd.get(),[e]:t}),"wait");function wd(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=yv(t.id),r=jf(t.id),o=document.documentElement.dataset.shell==="portal";o?
yd(t.id,!0):Ft(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(D,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a($N,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{gi.delete(t.id),yd(t.id,!1),yn(r)},"onClose")});return gi.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return yd(t.id,!1),yn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(wd,"openSideEmulator");function WN(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Rt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(WN,"useOnScreen");function $N({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Pt,i=jf(r),l=re(qt),c=re(Tr),[d]=R(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):xv),u=I(null),p=WN(u),m=re(d)!==!1&&p,h=!!re(bd)[r],g=l===i,b=g&&m&&!o;_(()=>{m&&(h||l===null)&&(yd(r,!1),Ft(i))},[l,m,h]),_(()=>()=>yn(i),[]);let y=ve({
queryKey:[$,"gameBuildStatus","side",r],queryFn:s(()=>Fi(Lt,r),"queryFn"),enabled:b,refetchInterval:b?5e3:!1,staleTime:2e3,retry:!1}),x=I({checking:b,tick:c}),S=y.data?.code==="NO_GAME";_(()=>ws("game\
s.removed",V=>V?.id===r&&void y.refetch?.()),[r]),_(()=>{S&&!y.isError&&!y.isFetching&&gi.get(r)?.()},[S,y.isError,y.isFetching]),_(()=>{let V=x.current;x.current={checking:b,tick:c},b&&(!V.checking||
c!==V.tick)&&y.refetch?.({cancelRefetch:V.checking})},[b,c]);let v=o?So:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,w]=R(0),[k,E]=R(null),[N,C]=R(!1),K=re(qa)[r]??null,B=I(K?.seq??
0),[z,T]=R(null);_(()=>{let V=K?.seq??0;V!==B.current&&(B.current=V,E(null),w(ne=>ne+1))},[K?.seq]);let P=K?.note&&z!==K.seq?K.note:null,{player:M,opened:U}=jo({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await Zt(On,{id:r},3e4)).data,"queryFn"),enabled:g}),G=I(null),O=I(null),j=y.isError?null:Uo(y.data?.game,M.data),H=!!(g&&j&&k!==j),W=g&&M.data?.url?`${U}:${M.data.url}`:null,
le=Ln({ctx:e,frameKey:W,frameRef:G,onAnnotate:s(V=>zi(e,v,V),"onAnnotate"),scopeRef:u,visible:g&&m}),Y=!!y.data?.device?.hardwareEnabled;return f("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(gd,{},"style"),...g?[a(fd,{capturesOpen:N,ctx:e,focused:le.focused,game:v,hardwareOn:Y,onAsk:s(()=>Ui(e,v,le.snap),"onAsk"),onFull:s(()=>{O.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>C(V=>!V),"onToggleCaptures"),player:M},"bar"),P?f("div",{className:"cs-side-note",role:"note",children:[a(D,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:P}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>T(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(D,{name:"close",size:12})})]},
"note"):null,a(Nn,{game:v,onRefresh:s(()=>w(V=>V+1),"onRefresh"),player:M,refreshing:M.isFetching},"notice"),a(Rn,{ctx:e,frameKey:W,frameRef:G,game:v,player:M,ready:le.frame.ready,stageRef:O,visible:!0,
over:a(md,{game:v,onLater:s(()=>E(j),"onLater"),onReload:s(()=>w(V=>V+1),"onReload"),rebuilt:H},"over")},"player")]:[a(pr,{onBring:s(()=>Ft(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s($N,
"SideEmulator");function wv({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return f("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?f(q,{onClick:s(()=>{n()&&wd(e,t)&&document.documentElement.dataset.shell==="portal"&&Rs("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(D,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(wv,"SideEmulatorRow");function HN(e){let t=e?.name==="tool_call"?Tn(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==ga||e.error)return null;let n=Wn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(HN,"presentedGame");function vv(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
xd.has(u))return!1;xd.add(u);let p=qa.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return qa.set(
{...p,[t]:h}),er("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Tr.set(Tr.get()+1),i||Dp()===t?!1:wd(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(vv,"presentGame");
var YN=bn();function kv(e){let t=YN(e,()=>{xd.clear();for(let l of[...gi.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?Tn(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Eb.has(u))Tr.set(Tr.get()+1);else if(u===ga){let p=HN(c);p&&vv(e,p,{fromBuild:p.buildConversation===!0||ya(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Tr.set(Tr.get()+1);let u,p=o;try{u=(await Zt(dl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let m=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let b of h)b&&typeof b.gameId=="strin\
g"&&b.thisProfile!==!1&&b.t>m&&g.set(b.gameId,b);for(let b of g.values()){let y=b.buildConversation===!0||ya(b.sessionId)||ya(b.conversationId);vv(e,{gameId:b.gameId,title:b.title,note:b.note,presentedAt:b.
t},{fromBuild:y,fromHistory:!0,sessionId:b.sessionId,conversationId:b.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(kv,"watchBuilds");function Av({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=et(fr);return[a(fd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Nn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(Av,"Emulator");function Sv({shell:e}){let{player:t}=e;return a(md,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(Sv,"EmulatorOverPlayer");var Ev=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
dary);box-shadow:0
-1px 0 var(--ui-stroke-tertiary);color:var(--ui-text-primary);display:flex;flex-wrap:wrap;gap:12px;padding:10px clamp(12px,2cqi,32px)}.cs-reload .dot{animation:cs-pulse 1.2s ease-in-out infinite;backg\
round:var(--ui-accent);
flex:none;height:8px;width:8px}@keyframes cs-pulse{50%{opacity:.3}}.cs-rp-bar{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex-wrap:wrap;gap:6px;padding:8px clamp\
(12px,2cqi,32px)}
.cs-rp-focus{align-items:center;color:var(--ui-text-quaternary);display:inline-flex;font:700 9.5px ${Q};gap:6px;letter-spacing:.1em;padding:0 8px;text-transform:uppercase}.cs-rp-focus i{background:var\
(--ui-text-quaternary);
border-radius:50%;height:7px;width:7px}.cs-rp-focus.on{color:var(--ui-green)}.cs-rp-focus.on i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 25%,transparent)}.cs-rp\
-caps{
animation:cs-watch-in .2s ease-out;background:var(--ui-bg-quaternary);border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;gap:12px;overflow-x:auto;padding:12px clamp(12px,2cqi,32px)}.cs-rp-\
caps
figure{display:flex;flex:none;flex-direction:column;gap:4px;margin:0}.cs-rp-caps img,.cs-rp-caps video{aspect-ratio:auto 10 / 9;background:var(--ui-bg-tertiary);height:120px;image-rendering:pixelated}\

.cs-rp-caps figcaption{color:var(--ui-text-tertiary);font:10px ${Q};max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-rp-stage{height:max(560px,calc(100svh - 150px));positi\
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
margin:0 auto;max-width:560px;padding:24px}`;function VN({shell:e,canMovePlayer:t}){return a(wv,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(VN,"BelowPlayer");function QN({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(QN,"EmulatorBadge");var Cv={id:"emulator",label:"Emulator",Page:Av,Badge:QN,pad:"flush",BelowPlayer:VN,OverPlayer:Sv,css:[Ev],register:kv,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var $a={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},wo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function cs(e){if(!wo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(cs,"d\
uration");var Ha=s(e=>wo(e)?`$${e.toFixed(2)}`:"—","usd"),_t=s(e=>wo(e)?e.toLocaleString("en-US"):"—","count");function vd(e){return wo(e)?e<1e4?_t(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(vd,"compact");function nn(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(nn,"batchTitle");var Wf={gbdk:"GBDK",gbstudio:"GB Studio"},_r=s(e=>wo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),tn=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:cs},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Ha},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:_t},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:_t},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:_t}],Wa=s((e,t)=>wo(e.of(t))?e.of(t):null,"reported"),qf=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),kd=s(e=>qf(e)===0,"isRanked");
function $f(e,t){let n=t.filter(r=>kd(r)&&Wa(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s($f,"best");function Kv(e,t,n){let r=Math.max(0,...n.map(i=>Wa(e,i)??0)),o=Wa(e,t);
return o===null||r===0?0:o/r}s(Kv,"share");function Nv(e,t,n){let r=s(o=>Wa(t,o),"value");return[...e].sort((o,i)=>qf(o)-qf(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(Nv,"boardOrder");
var Rv=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:wo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Bv(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Wa(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(tn[0]),usd:n(tn[1])}}s(Bv,"totals");var JN=[{label:"\
Fastest",metric:tn[0]},{label:"Cheapest to finish",metric:tn[1]},{label:"Fewest mistakes",metric:tn[3]}],Mv=s(e=>JN.map(({label:t,metric:n})=>({label:t,run:$f(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Pv(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(wo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(Pv,"toolRows");function rn({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(rn,"useStoreChange");function Hf({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ve({enabled:o,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(Wm,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(Hf,"useCover");function Ad(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>kt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(Ad,"run\
Labels");function bi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=Hf({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(zt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?$a[r.state]:"No game"})}s(bi,"RunCart");function xi({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),f("span",{className:"cs-bm-by",children:[a(ln,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(xi,"RunName");var Sd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:$a[e.state]??e.state}),"RunState");var XN=5,Tv=212,ZN=40,e2=6,t2=s(e=>Math.max(0,Math.min(e2,Math.floor((e+ZN)/Tv)-1)),"stacksThatFit");function _v(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?$a.stopped:`${t} of ${e.runs.length} finished`}}s(_v,"batchState");function Iv({batch:e}){let{state:t,told:n}=_v(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(Iv,"BatchState");function Dv({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=Hf({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=kt(r.model);return a(zt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(Dv,"StripCart");function Ov({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=Fo(),d=nn(n),u=_r(n);return f("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,f("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(Dv,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(Iv,{batch:n})]})}s(Ov,"BatchRow");function n2({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=Fo(),l=nn(n);return f("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,XN).map(c=>a(Dv,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),f("button",{"aria-label":`${l}, ${_r(n)}, ${_v(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(Iv,{batch:n})]})]})}
s(n2,"BatchStack");function Gv({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=I(null),[l,c]=R(5*Tv);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Rt(u,d)},[]),f("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,t2(l)).map(d=>a(n2,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),f("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(Gv,"BatchShelf");var r2=8;function Yf({target:e,store:t,reread:n,onDeleted:r}){let o=rn({call:e.call,store:t,reread:n}),[i,l]=R(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(jm,{batches:u});p&&r(p.deleted)},
"remove"),d=a(bt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?f(xt,{children:[a(mt,{children:a(ht,{children:`Delete ${i.title}?`})}),a(Dt,{children:[a(q,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(q,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(Yf,"useDeleteBatches");function Lv({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(x=>x.id===y&&x.state!=="running")),m=s(y=>u(p.includes(y)?p.filter(x=>x!==y):[...p,y]),"tick"),h=Yf({target:e,store:t,reread:n,onDeleted:s(y=>{u(x=>x?.filter(S=>!y.includes(S))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(x=>x.id===p[0]):null;h.ask(p,y?nn(y):`${p.length} batches`)},"askDelete"),b=d?[a(q,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(q,{disabled:p.length<2||p.length>r2,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(q,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(q,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return f("div",{className:"cs-bm-all-batches",children:[f("div",{className:"cs-bm-top",children:[a(q,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...b]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(Ov,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>m(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(Lv,"AllBatches");var Vf="benchmark",o2=2e4,s2=3e3,Fv=s(e=>Ft(Vf,e),"takePlayer"),Ya=s(({onClick:e})=>f(q,{onClick:e,size:"sm",variant:"default",children:[a(D,{name:"play",size:14}),"Play"]}),"PlayButton");function zv({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=re(qt)===Vf,[d,u]=R(0),[p,m]=R(null),h=I(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>yn(Vf),[]);
let b=I(c);_(()=>{c?b.current=!0:b.current&&l()},[c]);let[y,x]=R({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};_(()=>{let C=c;return C&&t.call(Qm,{store:n,batch:r.id,run:o.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>C&&x({attempt:d,...K})),()=>{C=!1}},[d,c]);let v=c&&S.data?.url?`${d}:${S.data.url}`:null,w=Ln({ctx:e,frameKey:v,
frameRef:h,visible:c}).frame.ready,k=s(()=>u(C=>C+1),"again"),E=I({heard:!1,wait:null});_(()=>{let C=E.current={heard:!1,wait:null},K=s(B=>{h.current&&B.source===h.current.contentWindow&&B.data?.cs===
Wt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(C.wait)}},[v]);let N=s(()=>{let C=E.current,K=s(()=>{C.heard||
m(v),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?K():C.wait=setTimeout(K,s2)},"onLoad");return _(()=>{if(!v||w)return;let C=setTimeout(()=>m(v),o2);return()=>clearTimeout(C)},[v,w]),f("div",{className:"\
cs-bm-play",children:[f("div",{className:"cs-bm-top",children:[a(q,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Nn,{game:g,onRefresh:k,
player:S,refreshing:S.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:f("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Ya,{onClick:k})]})}):a(Rn,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:N,player:S,ready:w,visible:!0})]})}s(zv,"PlayView");var i2=[1,2,3,4,5];function Ed({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=rn({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(Zm,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return f("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:i2.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(Ed,"Stars");var Uv=s(e=>e.stopPropagation(),"keep"),a2={key:"time",down:!1};function l2({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return f("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Kv(e,t,n)*100)}%`}})})]})}s(l2,"Measure");function c2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return f("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...tn.map(o=>t?r(o.label):r(f("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(D,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(c2,"Head");function d2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:Uv,role:"cell",children:!i&&r.result?a(Ed,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:Uv,role:"cell",children:r.game?.playable?a(Ya,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(d2,"After");function jv({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=a2,onSort:u,onRun:p,onPlay:m,refresh:h,reread:g}){let b=tn.
find(v=>v.key===d.key),y=c?r:Nv(r,b,d.down),x=new Map(tn.map(v=>[v.key,c?null:$f(v,r)]));return f("div",{className:"cs-bm-board",role:"table",children:[a(c2,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((v,A)=>f("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&kd(v)?A+1:""}),a("span",{role:"cell",children:a(bi,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),f("div",{className:"cs-bm-who",role:"rowheader",children:[a(xi,{catalog:i,label:o.
get(v.folder),marks:l,run:v}),a(Sd,{run:v})]}),...tn.map(w=>a(l2,{metric:w,off:!c&&!kd(v),run:v,runs:r,top:x.get(w.key)===v},w.key)),a(d2,{batch:n,label:o.get(v.folder),onPlay:m,refresh:h,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}s(jv,"Board");var qv="Other",Wv=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],u2=s(e=>Wv.find(([,t])=>t.test(e))?.[0]??qv,"kindOf"),p2=s(e=>e.reduce((t,n)=>t+n,0),"total");function $v(e){let t=Pv(e);return[...Wv.map(([n])=>n),qv].map(n=>({name:n,tools:t.
filter(r=>u2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>p2(n.tools.map(i=>i.counts[o])))}))}s($v,"toolKinds");var f2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function m2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[f("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:f("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(D,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:f2(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>f("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(m2,"kindRows");function Hv({runs:e,labels:t,open:n=[],onOpen:r}){let o=$v(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:f("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>m2({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(Hv,"ToolTable");function h2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=Mv(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>f("div",{children:[a(bi,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(h2,"Verdicts");
function g2({batch:e,runs:t}){let n=Bv(t),r=e.effort?sr.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",cs(n.seconds)],["Cost",
Ha(n.usd)]].filter(Boolean);return f("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>f("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(g2,"Asked");function Yv({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:m,onPlay:h,onRun:g,refresh:b,reread:y,again:x}){let S=rn(
{call:t.call,store:n,reread:y}),v=Yf({target:t,store:n,reread:y,onDeleted:m}),A=S.busy||v.busy,w=S.problem||v.problem,k=r.state==="running",E=Cn(k),{runs:N}=r,C=N.filter(P=>!["waiting","running"].includes(
P.state)).length,K=k?N.map(P=>Rv(P,E)):N,B=s(async()=>{await S.ask(th,{batch:r.id}),b()},"stop"),z=s(async()=>{let P=await S.ask($m,{batch:r.id});P&&await dn(e,P.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),T=s(async()=>{let P=await S.ask(ll,{request:x.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.
map(({provider:M,model:U})=>({provider:M,model:U})),effort:r.effort,turns:r.turns});P?x.started(P.batch):b()},"runAgain");return f("div",{className:"cs-bm-batch",children:[f("div",{className:"cs-bm-le\
ad",children:[f("div",{className:"cs-bm-top",children:[f("div",{className:"cs-bm-named",children:[a(q,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:nn(
r)}),a("span",{className:"cs-bm-note",children:_r(r)})]}),f("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:k?`Running · ${Math.min(C+1,N.length)}\
 of ${N.length}`:r.state}),k?a(q,{disabled:A,onClick:B,size:"sm",variant:"outline",children:"Stop"}):null,k?null:a(q,{disabled:A,onClick:z,size:"sm",variant:"outline",children:"Export"}),k?null:a(q,{disabled:A,
onClick:s(()=>v.ask([r.id],nn(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),k?null:a(q,{disabled:A||x.off,onClick:T,size:"sm",variant:"default",children:"Run again"})]})]}),a(g2,{batch:r,
runs:K})]}),w?a("p",{className:"cs-bm-note",role:"alert",children:w}):null,k?null:a(h2,{batch:r,labels:o,onRun:g,store:n,target:t}),a(jv,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(P=>u(
{sort:P}),"onSort"),refresh:b,reread:y,running:k,runs:K,sort:c.sort,store:n,target:t}),k?null:a(Hv,{labels:o,onOpen:s(P=>u({open:P}),"onOpen"),open:c.open,runs:N}),v.dialog]})}s(Yv,"BatchView");var b2="custom";function Cd(e){let t=ve({...Di(ze(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return pe(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==b2&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(Cd,"useCatalog");var Qv=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),Jv=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function x2(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(tn.map(c=>[c.key,
Qv(l.map(c.of).filter(Jv))])),rating:Qv(i.map(c=>c.rating).filter(Jv))}})}s(x2,"modelRows");var y2=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function Xv({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=ve({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(qm,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=pe(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=pe(()=>x2(c??[]),[c]),u=pe(()=>Ad([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,m=a("div",{className:"cs-bm-top",children:a(q,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?f("div",{className:"cs-bm-batch",children:[
m,a("ul",{className:"cs-bm-compared",children:c.map(h=>f("li",{children:[a("b",{children:nn(h)}),a("span",{className:"cs-bm-note",children:_r(h)}),a("span",{className:"cs-bm-note",children:Wf[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:f("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:f("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...tn.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>f("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(xi,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:Wf[h.kind]},"kind")]})}),a("td",{children:`${_t(h.finished)} of ${_t(
h.runs)}`}),...tn.map(g=>a("td",{className:y2(d.filter(b=>b.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[m,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(st,{quiet:!0,children:"Reading the batches…"},"wait")]}s(Xv,"CompareVie\
w");var Zv=s((e,t)=>e.map((n,r)=>a(kn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function e1({items:e,running:t}){let n=Mr(e);return n.flatMap((r,o)=>{let i=Ia(r,null),l=t&&
o===n.length-1;return[...Zv(i.intro,`i${r.key}`),i.entries.length||l?a(Fa,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...Zv(i.outro,`o${r.key}`)]})}s(e1,"SimpleChat");var w2=6,v2=600,k2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,Qf=s(e=>e<10?`${e.toFixed(1)} s`:cs(e),"stepSeconds");function A2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(A2,"sentCode");function S2(e){let t=Wn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(S2,"returnedCode");function E2(e){let t=e.split(k2);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(E2,"colored");function t1({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=R(!1),c=e.split(`
`,w2).join(`
`).slice(0,v2),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?E2(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(t1,"Clamped");var n1=s(({label:e,children:t})=>f("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),r1=zr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=R(null),m=u??{args:t,returned:n},h=A2(e,m.args),g=pe(()=>typeof m.returned=="string"&&m.returned?S2(m.returned):null,
[m.returned]),b=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return f("div",{className:"cs-bm-io","data-state":l,children:[f("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?f("span",{children:["running ",a(Ts,{since:c})]}):typeof d=="number"?a("span",{children:`took ${Qf(d)}`}):null,g?a("span",{children:`returned ${vd(r??n.length)} characters`}):null]}),a(n1,
{label:"Sent",children:h?a(t1,{code:h,held:i&&!u,more:b}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(n1,{label:"Returned",children:a(t1,{bad:l==="failed",code:g,more:b})}):null]})});var C2=[];function K2(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ls,{at:e.startedAt,since:t,children:f("div",{className:"cs-bm-step",children:[
a(os,{assets:C2,named:!0,tool:e}),a(r1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(K2,"stepView");function N2(e){return a(ls,{children:f("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${Qf(e.took)}`}):null]})},`call${e.number}`)}s(N2,"callView");function R2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>K2(o,n,r)):e.kind==="call"?N2(e):e.kind==="thought"||e.
kind==="assistant"?a(ls,{at:e.at,since:n,children:a(ud,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(R2,"itemView");function o1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>R2(o,i,n,r))})})}s(o1,"TechnicalChat");var B2=2e3,M2=200,P2=32e3,T2=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function _2(e){let{message:t,notLoaded:n}=Ee(e);return n||e?.code===4007||T2.test(t.trim())}s(_2,"ref\
used");function I2(e,t,n){let[r,o]=R([]),[i,l]=R(!1),c=I(e.call),d=I({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,m=null,h=0,g=s(async()=>{let b=!1;try{for(;!b;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:M2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let x=y?.rows??[];u.rows=y?.reset?[...x]:[...u.rows,...x],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,b=!x.length||!y?.next_cursor}}catch(y){
if(p)return;if(_2(y)){l(!0);return}h+=1}!p&&(n||!b)&&(m=setTimeout(g,Math.min(B2*2**h,P2)))},"pull");return g(),()=>{p=!0,clearTimeout(m)}},[e.key,t,n]),{rows:r,gone:i}}s(I2,"useChatRows");var s1=[["s\
imple","Simple"],["technical","Technical"]],D2=s1.map(([e])=>e);function i1({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=I2(e,t,n),d=pe(()=>Ar(l,n,null,!0),[l,n]),u=d.
find(b=>b.kind==="user")?.at,[p,m]=R("simple"),h=I(null),g=I(!0);return ce(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:f("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[f("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:s1.map(([b,y],x)=>a("button",{...da(D2,p,x,m,!1),"aria-checked":b===p,onClick:s(
()=>m(b),"onClick"),role:"radio",type:"button",children:y},b))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(b=>{let y=b.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:f("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(e1,{items:d,running:n}):a(o1,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(i1,"LiveChat");async function O2(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(Vd,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(O2,"readStored");function a1({target:e,store:t,batch:n,run:r}){
let o=I(e.call);o.current=e.call;let i=pe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ve({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>O2(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=pe(()=>c?Ar(c.messages,!1,null,!0,!0):null,[c]),u=De(async p=>{let m=await o.current(Vd,{...i,call:p.call}).catch(()=>null),
h=m?.ok?m.call:null;return h&&{args:Tn(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(a1,"useStoredChat");function G2(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(G2,"clockAt");var L2=s(e=>Qt({name:e})[1],"words");function l1({target:e,store:t,batch:n,run:r}){let o=ve({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(oh,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(l1,"useTimeline");function c1({data:e}){return e?.
steps.length?f("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>f("li",{className:t.errors?"bad":"",children:[
a("time",{children:G2(t.at)}),a("span",{children:L2(t.tool)}),t.calls>1?a("small",{children:`×${_t(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${_t(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${_t(e.more)} more`}):null]}):null}s(c1,"Timeline");var F2=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],d1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),_t(n)]),"byUse"),ds=s(({label:e,value:t,bad:n=!1})=>f("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function Jf({
label:e,rows:t}){return f("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>f("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(Jf,"List");function z2({numbers:e,seconds:t}){return f("div",{className:"cs-bm-stats",children:[a(ds,{label:"Time",value:cs(t)}),a(ds,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ha(e.cost?.usd)}),a(ds,{label:"Model calls",value:_t(e.calls)}),a(ds,{label:"Tool calls",value:_t(e.tool_calls)}),a(ds,{bad:e.tool_errors>0,label:"Mistakes",value:_t(e.tool_errors)}),a(ds,
{label:"Builds",value:_t(e.builds)}),e.kind?a(ds,{label:"Made with",value:Dl[e.kind]}):null]})}s(z2,"Facts");function u1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let m=ze(),h=rn({call:e.call,store:t,reread:p}),g=l1({target:e,store:t,batch:n.id,run:r}),b=a1({target:e,store:t,batch:n.id,run:r}),y=r.result,x=r.state==="running",S=y??r.live,v=Cn(x),A=s(
async()=>{await h.ask(Hm,{batch:n.id,run:r.folder})&&(m.invalidateQueries({queryKey:[$,"games"]}),u())},"keep"),w=y?y.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,k=d1(S?.tools),
E=d1(g?.errors),N=a(c1,{data:g}),C=[r.game?.playable?a(Ya,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(q,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(q,{onClick:s(()=>$n(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return f("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(q,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${nn(n)} · ${_r(n)}`})}),f("div",{className:"cs-bm-hero",children:[a(bi,{batch:n.id,
label:o,run:r,store:t,target:e}),f("div",{className:"cs-bm-who",children:[a(xi,{catalog:i,label:o,marks:l,run:r}),f("div",{className:"cs-bm-standing",children:[x?a("i",{className:"cs-b-spin"}):null,a(
Sd,{run:r}),y?a(Ed,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),S?a(z2,{numbers:S,seconds:w}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,f("div",{className:"cs-bm-under",children:[r.watch?a(i1,{
fallback:N,prompt:n.prompt?.text??null,running:x,session:r.watch,stored:b,target:e}):N,f("aside",{className:"cs-bm-side",children:[S?a(Jf,{label:"Tokens",rows:F2.map(([K,B])=>[K,vd(S.tokens?.[B])])}):
null,k.length?a(Jf,{label:"Tools",rows:k}):null,E.length?a(Jf,{label:"Mistakes",rows:E}):null]})]})]})}s(u1,"RunView");var U2=600,j2=new Set(["STORE_CHANGED","FLAG_OFF"]),Va={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},p1=s(e=>Object.keys(Va).find(t=>Va[t].fields.includes(e)),"groupOf"),q2={prompt:null,text:"",models:[],
effort:"high"},Xf=new Map;function W2(e,t){let n=new Set,r=new Set,o={...q2,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,m=!1,h=0,g=0,b=0,y=0,x=null,S=s(()=>{l=
{...o,problem:i,taken:g,alone:b},n.forEach(k=>k())},"show"),v=s(k=>{let E=JSON.stringify(o.models);for(let[N,{fields:C}]of Object.entries(Va))r.has(N)||(o={...o,...Object.fromEntries(C.filter(K=>K in k).
map(K=>[K,k[K]]))});g+=JSON.stringify(o.models)===E?0:1},"refresh");async function A(){if(p){m=!0;return}if(u||!c||!r.size)return;let k=[...r],E=Object.fromEntries(k.flatMap(K=>Va[K].fields.map(B=>[B,
o[B]]))),N=[];r.clear(),p=!0,m=!1;try{let K=await c(rh,{store:e,...E});if(K?.ok){i=null,N=k.filter(z=>!Va[z].kept(K.setup,E));let B=g;v(Object.fromEntries(Object.entries(K.setup).filter(([z])=>!k.includes(
p1(z))))),b=g===B?b:Date.now()}else N=k,j2.has(K?.code)?(u=!0,d()):i=K?.error||"The benchmark could not be saved.";S()}catch{N=k}finally{p=!1,y=Date.now()}let C=r.size>0||m;N.forEach(K=>r.add(K)),C&&A()}
s(A,"send");let w=s(()=>{clearTimeout(x),x=setTimeout(()=>{A()},U2)},"later");return{get:s(()=>l,"get"),listen:s(k=>(n.add(k),()=>n.delete(k)),"listen"),change:s(k=>{h+="prompt"in k?1:0,Object.keys(k).
forEach(E=>r.add(p1(E))),o={...o,...k},S(),w()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(x),A()},"flush"),reach:s((k,E)=>{c=k,d=E},"reach"),answered:s((k,E)=>{u=!1,!p&&E>y&&(v(k),
S()),r.size&&w()},"answered")}}s(W2,"makeDraft");function f1(e,t){let n=JSON.stringify([e,t.store]);return Xf.has(n)||Xf.set(n,W2(t.store,t.setup)),Xf.get(n)}s(f1,"draftFor");var $2=80;function Zf({on:e,disabled:t,onClick:n,children:r}){return f("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(D,{name:"check",size:13}):null},"tick"),r]})}s(Zf,"MenuChoice");function m1({effort:e,onChange:t}){let n=bp(),r=sr.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return f("span",{className:"\
cs-bm-pop",ref:n.root,children:[f("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(D,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:xp,role:"menu",children:sr.map(([i,l])=>a(Zf,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(m1,"EffortMenu");function Kd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:m}){let h=bp(),[g,b]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,x=`Unsaved ${e}`,S=i||c;_(()=>{h.open||(b(null),m())},[h.open]);let v=s(async N=>{let C=h.opening(),K=await N;C()?K&&h.close():m()},"answered"),A=s((N,C)=>{
v(u(N,C))},"save"),w=s(N=>{h.close(),d(N)},"choose"),k=s((N,C,K)=>f("button",{disabled:C,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),E=g===
null?[n?k("Save changes",S||!r||!o,()=>A(n.name,n.id)):null,k("Save as new",S||!r,()=>b("")),n?k("Delete",S,()=>{v(p())}):null]:f("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:$2,onChange:s(N=>b(N.target.value),"onChange"),onKeyDown:s(N=>{N.key==="Enter"&&g.trim()&&!S&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(q,{disabled:S||!g.
trim(),onClick:s(()=>A(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return f("span",{className:"cs-bm-pop",ref:h.root,children:[f("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??x}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??x}),a(D,{name:"chevron-down",size:12})]}),h.open?f("div",
{className:"cs-bm-menu",onKeyDown:xp,role:"menu",children:[f("div",{className:"cs-bm-choices",children:[...t.map(N=>a(Zf,{disabled:S,on:N.id===n?.id,onClick:s(()=>w(N.id),"onClick"),children:N.name},N.
id)),a(Zf,{disabled:S,on:!n,onClick:s(()=>w(null),"onClick"),children:x},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
Kd,"SavedMenu");var h1=24,H2=6,b1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(D,{name:"warning",size:12})}),"NotAvailable"),g1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function Y2({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Pi(e),d=I(null),{providers:u}=t,
p=pe(()=>jr(u),[u]),m=pe(()=>new Set(n.map(g=>lr(g.provider,g.model))),[n]),h=Ti(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(_i,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Cs(()=>{}):null,onStar:c,picked:s(g=>m.has(lr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(Y2,"ModelPanel");function V2({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=kt(e.model);return f("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(b1,{}):a(ln,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(D,{name:"close",size:11})})]})}s(V2,"ModelChip");function x1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,m=rn({call:l,store:n.store,reread:c}),[h,g]=R(!1),b=I(null),[y,x]=R(null),S=n.lineups!==null&&n.asked>=o.alone,v=S?u.find(B=>y?B.id===y.id:g1(B.models,
p))??null:null;_(()=>{x(null),n.asked<o.alone&&c()},[o.taken]);let A=pe(()=>jr(i.providers),[i.providers]),w=s(B=>{let z=p.filter(T=>T.provider!==B.provider||T.model!==B.model);(z.length<p.length||p.length<
h1)&&(x({id:v?.id??null}),r.change({models:z.length<p.length?z:[...p,B]}))},"toggle"),k=s(async(B,z)=>{let T=await m.ask(Vm,{id:z,name:B,models:p});return T&&(d({lineups:T.lineups}),x({id:T.lineup})),
!!T},"save"),E=s(async()=>{let B=await m.ask(Ym,{id:v.id});return B&&(d({lineups:B.lineups}),x({id:null})),!!B},"remove"),N=s(B=>{let z=u.find(T=>T.id===B);x({id:z?.id??null}),z&&r.change({models:z.models})},
"choose"),C=s(B=>A.get(B.provider)??B.provider.slice(0,1).toUpperCase(),"mark"),K=s(B=>`${B.provider}:${B.model}`,"id");return[f("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:b,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,H2).map(B=>a("i",{children:a(ln,{className:"cs-bm-chip-mark",letters:C(B),slug:B.
provider})},K(B)))},"marks"):null,p.every(i.available)?null:a(b1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(D,{name:"chevron-down",
size:12},"more")]},"pill"),a(bt,{open:h,onOpenChange:g,children:h?f(xt,{className:"cs-bm-sheet",onCloseAutoFocus:s(B=>{B.preventDefault(),b.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(mt,{children:a(ht,{children:"Models"})}),f("div",{className:"cs-bm-foot",children:[a(Kd,{busy:m.busy,changed:v?!g1(v.models,p):!0,chosen:v,items:u,off:!S,onChoose:N,onClosed:m.forget,onDelete:E,onSave:k,
problem:m.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(q,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(B=>a(V2,{mark:C(B),missing:!i.available(B),onRemove:s(()=>w(B),"onRemove"),pair:B,provider:i.providers.find(z=>z.slug===B.provider)},K(B)))}),a(
Y2,{catalog:i,ctx:e,full:p.length>=h1,models:p,onToggle:w,settingsHere:t.here})]}):null},"sheet")]}s(x1,"ModelsBox");var Q2=8e3;function y1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=rn({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let b=t.choices(),y=await c.
ask(Xm,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===b&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(Jm,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),m=s(h=>{let g=l.find(b=>b.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return f("div",{className:"cs-bm-\
prompt",children:[a(Kd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:m,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:Q2,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(y1,"PromptBox");function J2({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(ll,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return f(q,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(D,{name:"play",size:13}),"Run"]})}s(J2,"RunBox");function w1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=f1(t.key,n),c=re(l),d=Cd(t),u=rn({call:t.call,
reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[f("div",{className:"cs-bm-box",children:[a(y1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),f("div",{className:"cs-bm-foot",children:[a(x1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(m1,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(J2,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(w1,"Setup");function v1(){let e=ue(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Gn;if(ue()!==e)throw new Error(
"The connection changed.");return yt(n,o,i)},"call")}}s(v1,"benchmarkTarget");var k1=2e3,Nd="plugin.hermretro.benchmark";function A1({target:e,store:t,open:n}){let r=ve({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(nh,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?k1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ve({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(eh,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?k1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");_(()=>typeof F.
onEvent=="function"?F.onEvent(Nd,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(A1,"useWatch");var X2=s(()=>Zn().replaceAll("-","").slice(0,16),"requestId");function Z2({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=R(void 0),[d,u]=R(null),[p,m]=R(null),[h,g]=R(!1),[b,y]=R({}),x=I(
null),[S]=R(()=>Date.now()),v=Cd(t),A=pe(()=>jr(v.providers),[v.providers]),{history:w,batch:k,refresh:E}=A1({target:t,store:n.store,open:l?.batch??null}),N=w.data?.ok?w.data.batches:null,C=N?.find(Y=>Y.
state==="running")??null,K=!!N&&w.dataUpdatedAt>=S;_(()=>{l===void 0&&K&&c(C?{batch:C.id}:null)},[l,K,C]);let B=l&&k.data?.ok&&k.data.batch.id===l.batch?k.data.batch:null,z=B&&l.run?B.runs.find(Y=>Y.folder===
l.run):null,T={catalog:v,marks:A,store:n.store,target:t},P=s(Y=>(x.current?.asked!==Y&&(x.current={asked:Y,request:X2()}),x.current.request),"requestFor"),M=s(Y=>{x.current=null,E(),c({batch:Y.id})},"\
started"),U=s(Y=>{c(null),m(Y)},"compare"),G=s(Y=>{c(V=>V&&Y.includes(V.batch)?null:V),u(V=>V&&Y.includes(V.batch)?null:V),m(V=>V?.some(ne=>Y.includes(ne))?null:V)},"close"),O=s(Y=>{E(),G(Y)},"left");
_(()=>typeof F.onEvent=="function"?F.onEvent(Nd,Y=>Y?.payload?.deleted&&G(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{N&&!N.length&&g(!1)},[N]);let j=pe(()=>Ad(B?.runs??[],v),[B,v]),H=h?"\
All batches":"Benchmark",W=d&&B?.id===d.batch?B.runs.find(Y=>Y.folder===d.run):null,le=s(Y=>{Fv(()=>u(null)),u({batch:B.id,run:Y})},"onPlay");if(W)return a(zv,{...T,back:z?j.get(z.folder):nn(B),batch:B,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:W},`play ${W.folder}`);if(z)return a(u1,{...T,batch:B,label:j.get(z.folder),onBack:s(()=>c({batch:B.id}),"onBack"),onPlay:le,refresh:E,reread:r,run:z},"run");
if(B)return a(Yv,{...T,again:{off:!!C,requestFor:P,started:M},arranged:b.batch===B.id?b:{},back:H,batch:B,ctx:e.ctx,labels:j,onArrange:s(Y=>y(V=>({...V.batch===B.id?V:{},...Y,batch:B.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:O,onPlay:le,onRun:s(Y=>c({batch:B.id,run:Y}),"onRun"),refresh:E,reread:r},"batch");if(p&&!l)return a(Xv,{...T,ids:p,onBack:s(()=>m(null),"onBack")},"compare");
if(l){let Y=k.data?.error||k.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(q,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${H}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(st,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&N?.length?a(Lv,{batches:N,onBack:s(()=>g(!1),"onBack"),onCompare:U,onDeleted:O,onOpen:s(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):f("div",{className:"cs-bm-setup",children:[a(Yr,{id:"platformer"},"level"),i,a(w1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:K,
running:!!C,requestFor:P,started:M,refresh:E}},"setup"),N?.length?a(Gv,{batches:N,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(Z2,"Views");var em=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function S1({shell:e}){let t=ze(),n=v1(),r=[$,"benchmark",n.key],o=ve({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(Um),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(_(()=>typeof F.onEvent=="function"?F.onEvent(Nd,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return em(a(Z2,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?em([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):em([i,a(st,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(S1,"Benchmark");var E1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
gap:28px;
min-height:calc(100svh - 130px);padding:26px clamp(16px,3.5cqi,64px) var(--cs-bm-foot)}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-bm-grow{flex:1}.cs-bm-note{color:var(--ui-t\
ext-secondary);
font-size:13px;margin:0}.cs-bm-label{color:var(--ui-text-tertiary);font:700 11px/1 ${Q};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-bm-effort{background:var(--ui-bg-quaternary);border-ra\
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
.cs-bm-panel{border:1px solid var(--ui-stroke-tertiary);border-radius:10px;display:flex;height:320px;min-height:0;overflow:hidden}.cs-bm-state{color:var(--ui-text-tertiary);font:700 11px/1 ${Q};letter\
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
font-weight:600}.cs-bm-tools thead td{border-top:0}.cs-bm-tools tbody th{font:12px ${Q}}.cs-bm-tools td{color:var(--ui-text-primary);font:12px ${Q};text-align:right}.cs-bm-play{display:flex;flex-direc\
tion:column;
gap:14px}.cs-bm-bar{align-items:center;display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.cs-bm-stars{display:flex;flex-direction:column;gap:6px}.cs-bm-stars [role=radiogroup]{display:inline-flex;gap\
:1px}
.cs-bm-stars button{appearance:none;background:transparent;border:0;border-radius:4px;color:var(--ui-stroke-secondary);cursor:pointer;font-size:17px;line-height:1;padding:2px}.cs-bm-stars button.on{co\
lor:var(--ui-accent)}
.cs-bm-stars button:hover:not(:disabled){color:var(--ui-text-primary)}.cs-bm-stars button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:1px}.cs-bm-steps{display:flex;flex-direction:c\
olumn;
gap:10px;min-width:0}.cs-bm-steps ol{display:flex;flex-direction:column;list-style:none;margin:0;padding:0}.cs-bm-steps li{align-items:baseline;border-top:1px solid var(--ui-stroke-tertiary);color:var\
(--ui-text-primary);
display:flex;font-size:12.5px;gap:12px;padding:5px 0}.cs-bm-steps time{color:var(--ui-text-tertiary);flex:none;font:12px ${Q};min-width:52px;text-align:right}.cs-bm-steps small{color:var(--ui-text-ter\
tiary);
font:12px ${Q}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var C1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
*{flex:none}
.cs-bm-named .cs-title{flex:0 1 auto;margin:0 4px 0 2px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-actions{align-items:center;display:flex;flex-wrap:wrap;gap:10px;mar\
gin-left:auto}
.cs-bm-asked{align-items:center;border-block:1px solid var(--ui-stroke-tertiary);display:flex;gap:28px;justify-content:space-between;padding:12px 2px}.cs-bm-asked p{-webkit-box-orient:vertical;-webkit\
-line-clamp:3;
color:var(--ui-text-secondary);display:-webkit-box;font-size:13.5px;line-height:1.5;margin:0;max-width:68ch;overflow:hidden;white-space:pre-line}.cs-bm-asked dl{display:flex;flex:none;gap:28px;margin:\
0}
.cs-bm-asked dt{color:var(--ui-text-tertiary);font-size:11px}.cs-bm-asked dd{color:var(--ui-text-primary);font:600 14px/1.3 ${Q};margin:3px 0 0;white-space:nowrap}.cs-bm-wins{display:grid;gap:12px;
grid-template-columns:repeat(auto-fit,minmax(240px,1fr))}.cs-bm-wins>div{align-content:center;background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;column-ga\
p:14px;
display:grid;grid-template-columns:44px minmax(0,1fr) auto;padding:12px 16px 12px 12px}.cs-bm-wins .cs-cart{grid-row:span 2}.cs-bm-wins small{color:var(--ui-text-tertiary);font-size:11.5px;grid-column\
:2}
.cs-bm-wins b{color:var(--ui-text-primary);font-size:14.5px;font-weight:700;grid-column:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-wins span{align-self:center;color:var(--ui-te\
xt-primary);
font:600 20px/1 ${Q};grid-column:3;grid-row:1 / span 2;letter-spacing:-.02em}.cs-bm-board{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;overflow-x:au\
to}
.cs-bm-row{align-items:center;border-top:1px solid var(--ui-stroke-tertiary);cursor:pointer;display:grid;gap:0 18px;grid-template-columns:18px 46px minmax(190px,1.7fr) repeat(5,minmax(70px,1fr)) 96px \
70px;
min-width:980px;padding:9px 16px}.cs-bm-row:hover{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent)}.cs-bm-row[data-state=not_run]{opacity:.45}.cs-bm-row.head{border-top:0;color:var(\
--ui-text-tertiary);
cursor:default;font-size:11.5px}.cs-bm-row.head:hover{background:none}.cs-bm-row.head button{align-items:center;appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:inline-fle\
x;
font:inherit;gap:4px;justify-self:start;padding:0}.cs-bm-row.head button:hover,.cs-bm-row.head button.on{color:var(--ui-text-primary)}.cs-bm-row.head button.on{font-weight:600}.cs-bm-row.head button:f\
ocus-visible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${He};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
grid-template-columns:auto minmax(0,1fr);min-width:0;row-gap:3px}.cs-bm-who .cs-bm-model{grid-column:1 / -1;margin:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-state{a\
lign-items:center;
display:inline-flex;font:600 11.5px/1.2 var(--dt-font-sans, inherit);gap:6px;grid-column:1;grid-row:2;letter-spacing:0;text-transform:none}.cs-bm-who .cs-bm-state::before{background:currentColor;borde\
r-radius:50%;
content:"";height:6px;width:6px}.cs-bm-who .cs-bm-by{display:block;grid-column:2;grid-row:2;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-bm-who .cs-bm-chip-mark{margin-right:6px;verti\
cal-align:-2px}
.cs-bm-measure{display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-measure b{color:var(--ui-text-primary);font:600 13px/1 ${Q}}.cs-bm-measure i{background:color-mix(in srgb,var(--ui-text-pri\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-kinds td span{border-radius:5px;color:var(--ui-text-primary);display:block;font:12px ${Q};min-height:24px;padding:5px 9px}.cs-bm-kind-tool
code{color:var(--ui-text-tertiary);font:11.5px ${Q};padding-left:18px}.cs-bm-kind-tool td span{color:var(--ui-text-secondary);min-height:0;padding-block:2px}@container (max-width: 760px){.cs-bm-asked{\

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var K1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
80px,1fr)
auto}.cs-bm-who{align-items:flex-start;display:flex;flex-direction:column;gap:5px;min-width:0}.cs-bm-who .cs-bm-model{font-size:19px;margin:0}.cs-bm-who .cs-bm-bar{margin-top:4px}.cs-bm-standing{align\
-items:center;
display:flex;flex-wrap:wrap;gap:4px 8px}.cs-bm-standing .cs-bm-state{font-family:inherit;font-size:12px;font-weight:600;letter-spacing:0;line-height:1.4;text-transform:none}.cs-bm-stats{display:flex;f\
lex-wrap:wrap;
row-gap:12px}.cs-bm-stats>div{border-left:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:5px;min-width:104px;padding:2px 20px}.cs-bm-stats b{color:var(--ui-text-primary);fo\
nt:600
24px/1 ${Q};letter-spacing:-.02em}.cs-bm-stats small{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-stats .bad b{color:var(--ui-red)}.cs-bm-under{display:grid;flex:1 0 160px;gap:26px;grid-templ\
ate-columns:minmax(0,1fr)
216px;min-height:0}.cs-bm-under>.cs-bm-steps{min-height:0;overflow-y:auto}.cs-bm-side{display:flex;flex-direction:column;gap:22px;grid-column:2;min-height:0;overflow-y:auto}.cs-bm-list{border-collapse\
:collapse;
font-size:12px;width:100%}.cs-bm-list caption{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;padding-bottom:6px;text-align:left}.cs-bm-list th{color:var(--ui-text-secondary);font-weigh\
t:400;
max-width:0;overflow:hidden;padding:3px 12px 3px 0;text-align:left;text-overflow:ellipsis;white-space:nowrap;width:100%}.cs-bm-list td{color:var(--ui-text-primary);font:12px ${Q};padding:3px 0;text-al\
ign:right;
white-space:nowrap}.cs-bm-chat{background:var(--ui-bg-secondary);border:1px solid var(--ui-stroke-secondary);border-radius:12px;display:flex;flex-direction:column;min-height:0;min-width:0;overflow:hid\
den}
.cs-bm-chat-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);display:flex;flex:none;gap:10px;padding:8px 10px 8px 16px}.cs-bm-chat-head b{font-size:12.5px;font-weight:600}.cs-\
bm-chat-head
.cs-bm-effort{margin-left:auto}.cs-bm-partial{color:var(--ui-text-tertiary);font-size:11.5px}.cs-bm-chat-body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:18px 20px 20px}.cs\
-bm-chat-body>
.cs-b-turn{margin:0 auto;max-width:54rem}.cs-bm-step{display:flex;flex-direction:column;min-width:0}.cs-bm-call{align-items:baseline;color:var(--ui-text-quaternary);display:flex;font:10.5px ${Q};gap:1\
4px;
padding:10px 0 3px}.cs-bm-call b{color:var(--ui-text-secondary);font-weight:600}.cs-bm-io{background:color-mix(in srgb,var(--ui-text-primary) 4%,transparent);border-radius:6px;display:flex;flex-direct\
ion:column;
gap:6px;margin:1px 0 6px 22px;padding:8px 12px 9px}.cs-bm-io[data-state=failed]{background:color-mix(in srgb,var(--ui-red) 8%,transparent)}.cs-bm-io[data-state=running]{background:color-mix(in srgb,va\
r(--ui-accent)
9%,transparent)}.cs-bm-io-meta{align-items:baseline;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font:10.5px ${Q};gap:2px 14px}.cs-bm-io-meta code{color:var(--ui-text-secondary);font:in\
herit}
.cs-bm-io-pair{display:grid;gap:0 12px;grid-template-columns:58px minmax(0,1fr)}.cs-bm-io-pair>span{color:var(--ui-text-quaternary);font-size:11px;line-height:18.4px}.cs-bm-code{color:var(--ui-text-se\
condary);
font:11.5px/1.6 ${Q};margin:0;overflow-wrap:anywhere;white-space:pre-wrap;-webkit-user-select:text;user-select:text}.cs-bm-code .k{color:var(--ui-text-primary)}.cs-bm-code .s{color:color-mix(in srgb,v\
ar(--ui-green)
72%,var(--ui-text-primary))}.cs-bm-code .n{color:var(--ui-accent)}.cs-bm-code.bad,.cs-bm-code.bad .s{color:color-mix(in srgb,var(--ui-red) 80%,var(--ui-text-primary))}.cs-bm-code.none{color:var(--ui-t\
ext-quaternary)}
.cs-bm-all{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:11px;grid-column:2;justify-self:start;padding:2px 0 0}@container (max-width: 1000px){.c\
s-bm-hero{
grid-template-columns:78px minmax(0,1fr)}.cs-bm-stats{grid-column:1 / -1}.cs-bm-stats>div:first-child{border-left:0;padding-left:0}.cs-bm-under{gap:18px;grid-template-columns:minmax(0,1fr) 168px}}@con\
tainer (max-width:
640px){.cs-bm-under{flex-basis:288px;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(160px,1fr) auto}.cs-bm-side{flex-direction:row;flex-wrap:wrap;gap:16px 40px;grid-column:1;max-height:\
112px}
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var eR="96px",tR="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",nR="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",N1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${tR}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${nR}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${eR}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
55%,transparent);border:2px dashed var(--ui-text-quaternary, var(--ui-text-tertiary));border-radius:6px;box-sizing:border-box;color:var(--ui-text-secondary);display:grid;font:700 18px ${Q};justify-con\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var R1={id:"benchmark",label:"Benchmark",Page:S1,pad:"flush",css:[E1,N1,C1,K1],flag:"benchmark"};var tm=[lv,dy,hv,Cv,R1];var B1=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},benchmark:{hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new \
game is written in C",setting:!0}}),M1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var P1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Rd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Rd,"rngOf");var Et=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Jt=32;function T1(e){let t=Math.ceil(e.W/Jt)+1,n=Math.ceil((e.H+64)/Jt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Jt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Jt)),u=Math.max(0,Math.floor((l.y+64)/Jt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Jt));for(let m=u;m<=p;m++)for(let h=c;h<=d;h++)i[m*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(T1,"indexColliders");function us(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Jt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Jt)),d=Math.max(0,Math.floor((n.y-8+64)/Jt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Jt));for(let p=d;p<=u;p++)for(let m=l;m<=
c;m++)for(let h of t[p*e.gw+m])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(us,"near");function Xt(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
us(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?us(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)Et(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,m=t.y;t.y+=t.vy;for(let h of c)Et(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&m>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(Xt,"physStep");function _1(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of us(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of us(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(_1,"solidAt");var ps=2,I1=1e3/60,rR=150,oR=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function sR(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ps),Math.ceil((i.right-n.left)/ps)])}return r}s(sR,"flatSpans");function D1({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:m,motion:h,isHidden:g,onVisibilityChange:b,onThemeChange:y}=r,x=null,S="",v="",
A="",w=null,k=null,E=null,N=0,C=null,K=null,B=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ps}px`);let z=s(()=>{w!==null&&l(w),w=null,E=null},"pause"),T=s(H=>{if(w=null,g()||
B()){z();return}N+=Math.min(100,H-(E??H)),E=H;let W=0;for(;N>=I1&&W<4;)x.step(),N-=I1,W++;W&&x.render(),w=i(T)},"frame"),P=s(()=>{if(k=null,g())return;let H={width:e.offsetWidth,height:e.offsetHeight};
if(H.width<40||H.height<40){z();return}let W=Math.ceil(H.width/ps),le=Math.ceil(H.height/ps),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),V=sR(e,t),ne=JSON.stringify(V),Z=Ll(e,p),ee=oR(Z.rgb);if(Z.
css!==A&&e.style.setProperty("--cs-at-bg",Z.css),A=Z.css,!x||x.W!==W||x.H!==le||S!==ne){let ge=x;if(x=n(o),x.build(W,le,{flat:V}),S=ne,t.style.width=`${W*ps}px`,t.style.height=`${le*ps}px`,x.attach(t,
ee),B())for(let de=0;de<90;de++)x.step();ge&&Object.assign(x,{score:ge.score,coinsGot:ge.coinsGot}),(Y||ge?.arriving)&&(x.arrive(),x.arriving=Y),x.render()}else v!==ee&&(x.setPalette(ee),x.render());!!x.
arriving!==Y&&(Y&&x.arrive(),x.arriving=Y,x.render()),v=ee,!B()&&w===null&&(w=i(T))},"sync"),M=s((H,W=!x)=>{g()||k!==null||C||(W?C=u(()=>{C=null,P()}):k=c(P,H))},"schedule"),U=s(()=>{C?.(),C=null,k!==
null&&d(k),k=null},"cancelSync"),G=s(()=>{(g()||B())&&z(),!C&&(U(),M(0))},"motionChanged"),O=s(()=>{if(g())z(),e.style.removeProperty("--cs-at-bg"),A="",K?.(),K=null;else if(!K){let H=m("data-at-flat",
()=>M(rR)),W=y(()=>M(0));K=s(()=>{H(),W()},"unwatchPage")}U(),M(0,!0)},"visibilityChanged"),j=b(O);return h?.addEventListener("change",G),O(),()=>{z(),U(),K?.(),j(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",G)}}s(D1,"runAttract");function G1(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of iR(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(G1,"buildSurfaces");function iR(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of us(e,e.sGrid,d))if(Et(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(iR,"standRuns");function aR(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of us(e,e.sGrid,c))if(Et(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(aR,"trimSpan");function ms(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(ms,"surfaceAt");function Ir(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let m=i.x+10/2,h=Math.abs(o-m)>1.2?Math.sign(o-m):0;i.vx=h*1.4;let g=Xt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:ms(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Ir,"simulate");function L1(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Xt(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(L1,"trail");function rm(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Xt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:ms(e,r.x+10/2,r.y+28)}return null}s(rm,"landsFrom");var O1=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function F1(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let m=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||m<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:m})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of O1)r(Ir(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of O1)r(Ir(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Ir(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Ir(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(F1,"edgesFor");function Md(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Md,"withoutMovers");function z1(e){Md(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,F1(e,t))})}s(z1,"buildEdges");function U1(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of hs(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(k=>!d.has(k.id)&&!i.has(k.id)).sort((k,E)=>E.y-k.y);if(!u.length)break;let p=u[0],
m=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,b=null,y=s((k,E)=>{if(k>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let N=E;N<E+3;N++)if(!t(N,k)||e.at(N,k)!==0||e.at(N,k-1)!==0||e.at(N,k-2)!==0||e.
at(N,k+1)!==0||N>0&&e.at(N-1,k)!==0&&N===E||e.at(N+1,k)!==0&&N===E+2)return!1;return!0},"tryAt");for(let k of[3,2]){for(let E of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(m+k,E)){b={r:m+k,c:E};
break}if(b)break}if(!b){i.add(p.id);continue}let{r:x,c:S}=b;for(let k=S;k<S+3;k++)e.grid[x*e.cols+k]=5;let v={x:S*24,y:e.oy+x*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let A=e.gw;for(let k=Math.
max(0,Math.floor((v.y+64)/Jt));k<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Jt));k++)for(let E=Math.max(0,Math.floor(v.x/Jt));E<=Math.min(A-1,Math.floor((v.x+v.w)/Jt));E++)e.oGrid[k*A+E].push(v);let w={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!aR(e,w)){i.add(p.id);continue}e.surfaces.push(w),Md(e,()=>{for(let k of e.surfaces)(k===w||Math.abs(k.y-w.y)<160&&k.x1>w.x0-160&&k.x0<w.x1+160)&&e.edges.
set(k.id,F1(e,k))}),l++}return l}s(U1,"connect");function hs(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(hs,"shortest");function j1(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(j1,"firstEdge");function q1(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(b=>{for(let y of e.solids)if(Et({x:b.x-2,y:b.y-2,w:b.w+4,h:b.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&Et({x:b.x-1,
y:b.y,w:b.w+2,h:b.h+3},y))return!0;return b.x<2||b.x+b.w>n-2||b.y<14},"blocked"),l=n*r>38e4?56:42,c=s(b=>e.coinSpots.some(y=>Math.hypot(y.x-b.x,y.y-b.y)<l),"crowded"),d=s((b,y)=>{let x=[];for(let S of b){
let v={x:S.x,y:S.y,w:12,h:16};if(i(v)||c(v))return null;x.push(S)}for(let S of x)y&&(S.arc=y),e.coinSpots.push(S);return x},"add"),u=e.surfaces.map(b=>b.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Md(e,()=>{for(let b of u){if(e.arcs.length>=p)break;let y=e.surfaces[b],x=(e.edges.get(b)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of x){
let v=L1(e,S.tx,y.y,S.lx);if(!v)continue;let A=[],w=null;for(let K of v)(!w||Math.hypot(K.x-w.x,K.y-w.y)>=30)&&(A.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),w=K);let k=A.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(k.length<3)continue;let E=Math.floor((k.length-Math.min(4,k.length))/2),N={from:b,to:S.to,tx:S.tx,lx:S.lx,coins:[]},C=d(k.slice(E,E+Math.min(4,k.length)),N);if(C){N.coins=
C,e.arcs.push(N);break}}}});let m=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let b of e.surfaces)b.r-b.l>=34&&h[Math.min(3,Math.floor(b.y/(e.groundY/4+.01)))].push(b);for(let b of h)b.sort(()=>t()-
.5);let g=[];for(let b=0;h.some(y=>y.length);b++){let y=h[b%4];y.length&&g.push(y.shift())}for(let b of g){if(e.coinSpots.length>=m)break;if(e.arcs.some(S=>S.from===b.id||S.to===b.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((b.r-b.l)/200)),x=(b.r-b.l)/y;for(let S=0;S<y&&e.coinSpots.length<m;S++){let v=b.l+S*x,A=v+x,w=A-v>=90&&t()<.6?3:2,k=30,E=t()<.25?52:0,N=(w-1)*k,C=v+N/2+t()*Math.max(
0,A-v-N);d(Array.from({length:w},(K,B)=>({x:Math.round(C+(B-(w-1)/2)*k)-6,y:b.y-22-E})))}}e.coinSpots=e.coinSpots.filter(b=>{if(b.arc)return!0;let y={x:b.x,y:b.y,w:12,h:16},x=null;for(let A of e.surfaces)
b.x+6>=A.l-1&&b.x+6<=A.r+1&&A.y>=b.y+16&&(!x||A.y<x.y)&&(x=A);if(!x)return!1;let S={x:b.x+6-10/2,y:x.y-28,w:10,h:28,vx:0,vy:0};if(Et(S,y))return!0;let v={...S,vy:-6.6};for(let A=0;A<90;A++){if(Xt(e,v,
!1),Et(v,y))return!0;if(v.vy===0&&A>2)break}return!1})}s(q1,"placeCoins");function W1(e,t,n,{flat:r=[]}={}){let o=Rd(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((T,P)=>T<0||T>=i||P<0||P>=l?0:d[P*i+T],"at"),p=s((T,P,M)=>{T>=0&&T<i&&
P>=0&&P<l&&(d[P*i+T]=M)},"set"),m=s(T=>c+T*24,"cellY"),h=s((T,P)=>P>=1,"free"),g=l-2;for(let T=0;T<i;T++)p(T,g,1),p(T,g+1,2);let b=new Uint8Array(i),y=s((T,P)=>{for(let M=Math.max(0,T);M<=Math.min(i-1,
P);M++)b[M]=1},"claim"),x=s((T,P)=>{for(let M=T;M<=P;M++)if(M<2||M>i-3||b[M])return!1;return!0},"open"),S=[],v=s((T,P,M)=>{for(let U=1;U<=M;U++)p(T,g-U,6),p(T+1,g-U,6);S.push({c:T,dir:P,h:M,x:T*24,y:m(
g-M),timer:60+Math.floor(o()*300)}),y(T-1,T+2)},"pipe");for(let[T,P]of r)y(Math.floor(T/24)-1,Math.ceil(P/24));if(i>=10&&l>=6){!b[1]&&!b[2]&&(v(1,1,2),y(0,4)),!b[i-3]&&!b[i-2]&&(v(i-3,-1,2),y(i-5,i-1));
let T=Math.floor(i/26);for(let P=0;P<T*3&&S.length<2+T;P++){let M=4+Math.floor(o()*(i-8));x(M-1,M+2)&&v(M,o()<.5?-1:1,2)}}let A=[];if(i>=14){let T=Math.max(1,Math.round(i/18));for(let P=0;P<T*6&&A.length<
T;P++){let U=3+Math.floor(o()*(i-6-2));if(x(U-2,U+2+1)){for(let G=U;G<U+2;G++)p(G,g,0),p(G,g+1,0);A.push({c0:U,c1:U+2-1}),y(U-2,U+2+1)}}}if(l>=9){let T=Math.floor(i/22);for(let P=0,M=0;P<T*6&&M<T;P++){
let U=2+Math.floor(o()*2),G=3+Math.floor(o()*(i-6-2*U));if(x(G-1,G+2*U)){for(let O=0;O<U;O++)for(let j=0;j<=O;j++)p(G+O,g-1-j,8),p(G+2*U-1-O,g-1-j,8);y(G-1,G+2*U),M++}}}if(l>=18){let T=Math.floor(i/30);
for(let P=0,M=0;P<T*8&&M<T;P++){let U=4+Math.floor(o()*Math.min(6,l/4)),G=4+Math.floor(o()*(i-9)),O=x(G-1,G+2);for(let j=1;j<=U+2&&O;j++)for(let H=G-1;H<=G+2;H++)(!h(H,g-j)||u(H,g-j)!==0)&&(O=!1);if(O){
for(let j=1;j<=U;j++)p(G,g-j,8),p(G+1,g-j,8);p(G-1,g-U,5),p(G+2,g-U,5),y(G-1,G+2),M++}}}let w=[],k=s((T,P,M=3)=>{for(let U=0;U<=M;U++)if(u(T,P+U)!==0&&U>0)return!1;return u(T,P)===0},"clear");{let T=[];
for(let P=g-3;P>=1;P-=3)T.push(P);T[T.length-1]>1&&T.push(1),T.forEach((P,M)=>{let U=M===T.length-1,G=(M%2?0:3)+Math.floor(o()*2),O="";for(;G<i;){let j=U?3+Math.floor(o()*3):3+Math.floor(o()*2),H=[];for(let ee=G;ee<
Math.min(i,G+j);ee++)H.push(ee);let W=s(ee=>u(ee,P-1)===0&&(P<2||u(ee,P-2)===0),"head"),le=H.filter(ee=>h(ee,P)&&u(ee,P)===0&&W(ee)&&k(ee,P,2)),Y=H.filter(ee=>h(ee,P)&&u(ee,P)===0&&W(ee)&&k(ee,P,2)),V=o();
(U||M===0)&&(V=0);let ne=V<.52?"ledge":V<.84?"brick":"qline";ne===O&&ne!=="ledge"&&(ne="ledge"),ne==="island"&&(P>g-4||Y.length<3||Y.some(ee=>!h(ee,P+1)||u(ee,P+1)!==0))&&(ne="ledge"),(ne==="brick"||ne===
"qline")&&Y.length<3&&(ne="ledge");let Z=!1;if(ne==="ledge")for(let ee of le)p(ee,P,5),Z=!0;else if(ne==="brick"){for(let ge of Y)p(ge,P,3);let ee=Y[1+Math.floor(o()*(Y.length-2))];p(ee,P,4),Z=!0}else if(ne===
"island"){for(let ee of Y)p(ee,P,1),p(ee,P+1,2);Z=!0}else{for(let ee=0;ee<Y.length;ee+=2)p(Y[ee],P,4);Z=!0}Z&&(O=ne),G+=j+(Z?2+Math.floor(o()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let T of[1,-1]){let P=Math.
max(4,Math.floor(i/4)),M=[];for(let O=3;O<g-3;O++)for(let j=0;j<P;j++){let H=T>0?i-1-j:j;(u(H,O)===5||u(H,O)===3)&&u(H,O-1)===0&&u(H-T,O-1)===0&&h(H,O-1)&&M.push([H,O])}if(!M.length)continue;let[U,G]=M[Math.
floor(o()*M.length)];p(U,G-1,7),E.push({c:U,r:G-1,x:U*24,y:m(G-1),timer:100+Math.floor(o()*200),dir:-T})}let N=null;if(i>=18){for(let T=i-5;T>i-11;T--)if(u(T,g)===1&&u(T,g-1)===0&&u(T+1,g-1)===0){N={x:T*
24+11,y:m(g),h:Math.min(5,g-2)*24};break}}for(let T of A){let P=g-3,M=T.c0*24-40,U=(T.c1+1)*24-8+48;for(let G=Math.floor(M/24)-1;G<=Math.ceil(U/24);G++)for(let O of[P,P-1])u(G,O)===5&&p(G,O,0);for(let G=Math.
floor(M/24)-2;G<=Math.ceil(U/24)+1;G++)for(let O of[P-2,P-3])(u(G,O)===3||u(G,O)===4)&&p(G,O,5)}let C=[],K=[];for(let T=0;T<l;T++){let P=0;for(;P<i;){let M=u(P,T);if(M===1||M===2||M===3||M===6||M===7||
M===8){let U=P;for(;U+1<i&&[1,2,3,6,7,8].includes(u(U+1,T));)U++;C.push({x:P*24,y:m(T),w:(U-P+1)*24,h:24,kind:"tile"}),P=U+1}else if(M===4){let U={c:P,r:T,x:P*24,y:m(T),active:!0,bump:0,reset:0};w.push(
U),C.push({x:U.x,y:U.y,w:24,h:24,kind:"block",ref:U}),P++}else if(M===5){let U=P;for(;U+1<i&&u(U+1,T)===5;)U++;K.push({x:P*24,y:m(T),w:(U-P+1)*24,h:8,kind:"ledge"}),P=U+1}else P++}}let B=[];for(let T of A){
let P=m(g-3);if(P<48)continue;let M=T.c0*24-40,U=(T.c1+1)*24-8,G={x:M,y:P,w:48,h:8,x0:M,x1:U,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};B.push(G),K.push(G)}let z={W:e,H:t,cols:i,rows:l,oy:c,gTop:g,grid:d,
at:u,solids:C,oneways:K,surfaces:[],edges:new Map,blocks:w,pipes:S,pits:A,movers:B,cannons:E,flag:N,rng:o,groundY:m(g)};T1(z),G1(z),z1(z),z.steps=U1(z,h),q1(z,o),z.decos=[];for(let T=0;T<i;T++){if(u(T,
g)!==1||u(T,g-1)!==0)continue;let P=o();P<.22?z.decos.push({type:"bush",x:T*24,y:z.groundY}):P<.36?z.decos.push({type:"flower",x:T*24+4,y:z.groundY,ph:Math.floor(o()*60)}):P<.42&&z.decos.push({type:"t\
ree",x:T*24,y:z.groundY})}return z}s(W1,"buildLevel");var $1={pickGoal(e){let t=this.L,n=this.girl,r=hs(t,e.id),o=[],i=s((m,h,g)=>{let b=null;for(let y of t.surfaces)m>=y.x0-2&&m<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!b||y.y<b.y)&&(b=y);return b},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let m of this.coins){if(!m.on||m.arc||m.loose&&!m.rest||m.skipUntil>this.frame)continue;let h=i(m.x+6,m.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:m,s:h,x:m.x+6,jump:m.y+16<h.y-28+2,w:(m.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let m of t.arcs){let h=m.live.filter(b=>b.on).length;if(!h||m.skipUntil>this.frame)continue;let g=r.
dist.get(m.from);g!==void 0&&o.push({kind:"arc",ref:m,s:t.surfaces[m.from],x:m.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let m of t.blocks){if(!m.active||m.skipUntil>this.frame)continue;let h=i(
m.x+24/2,m.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:m,s:h,x:m.x+24/2,jump:!0,w:1.3,cost:g})}for(let m of this.items){let h=i(m.x+11,m.y+m.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:m,s:h,x:m.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(m=>m!==e&&r.dist.has(m.id));for(let m of d){let h=this.frame-(n.seen.get(m.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let b=Math.abs(m.y-t.groundY)<1,y=(t.groundY-m.y)/t.groundY;o.push({kind:"wander",s:m,x:m.l+this.rng()*(m.r-m.l),jump:!1,w:g*(b?1.5:1+.35*y),cost:r.dist.get(m.id),
far:!0})}let u=null,p=-1;for(let m of o){if((m.kind==="block"||m.kind==="coin")&&Math.abs(Math.max(m.s.l,Math.min(m.s.r,m.x))-m.x)>(m.kind==="block"?6:8))continue;let h=m.w*(.6+this.rng()*.8)/(1+m.cost/
(m.far?520:140));h>p&&(p=h,u=m)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let m=l.x+10/2;l.vx=Math.abs(n-m)>1.2?Math.sign(n-m)*1.4:0;let h=l.y+28,g=Xt(i,l,!1);if(r.path){let b=r.
path(p+1);u.x=b.x-2,u.y=b.y}else u.x+=r.vx;if(!d&&Et(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let b=r.path?r.path(p+10):null,y=b?{x:b.x-2,y:b.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!Et(l,y))&&!!ms(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(rm(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(rm(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:ms(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?ms(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Ir(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=hs(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:ms(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let m of p)if(d.box?this.safeJump(r,o,m,d.box):(()=>{let h=Ir(
t,r,o,"jump",m);return h&&h.s&&h.rise>=d.need})()){u=m;break}if(u===null&&!e.retreat){let m=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(m-r)>8&&(e.retreat=50,e.retreatTo=m)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let m=p.
x-r;Math.abs(m)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(m)}else{e.pathsFrom!==c.id&&(e.paths=hs(t,c.id),e.pathsFrom=c.id);let m=j1(
e.paths,c.id,p.s.id);m?Math.abs(m.tx-r)<=1.4?(e.x=m.tx-10/2,e.wait>0?e.wait--:m.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(m.lx,m.mode))?e.wait=6:(this.startExec(m.mode,m.lx),n=Math.abs(m.lx-r)>1.2?
Math.sign(m.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(m.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,m=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[m*56,m*28,0,-m*28,-m*56,m*84,-m*84]:[m*56,m*34],g=!1;for(let b of h){let y=Ir(t,r,o,"jump",r+b);if(y&&y.s){this.startExec("jump",r+b),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let b of[
m*40,-m*40,m*70,-m*70]){let y=Ir(t,r,o,"walk",r+b);if(y&&y.s){this.startExec("walk",r+b),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Xt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&Et(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)Et(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var lR=[-1,1],cR=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],dR={bug:[20,15],spiny:[20,14],blob:[18,13]},H1={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
this.hearts--,this.hearts<=0&&(this.hearts=3,this.sparkle(n.x,n.y,6)),e){this.respawn();return}n.inv=120,n.stun=16,n.vy=-2.6,n.vx=-n.face*1.3,n.exec=null,n.ground=null},bumpBlock(e){if(e.active){e.active=
!1,e.bump=8,this.lastCoin=this.frame,this.rng()<.22&&this.items.length===0?this.items.push({x:e.x+1,y:e.y,w:22,h:15,rise:18,got:!1,t:0}):(this.coinsGot++,this.score+=100,this.parts.push({type:"coinpop",
x:e.x+6,y:e.y-12,vy:-3,g:.16,t:0,life:30}),this.parts.push({type:"text",s:"100",x:e.x+4,y:e.y-20,vy:-.4,t:-18,life:50}));for(let t of this.enemies)t.state==="walk"&&Math.abs(t.y+t.h-e.y)<2&&t.x+t.w>e.
x&&t.x<e.x+24&&this.kill(t,!0)}},kill(e,t){t?(e.state="flip",e.vy=-2.5,e.vx=.6*Math.sign(e.vx||1),e.t=0):(e.state="squish",e.t=0),this.addScore(200,e.x,e.y-6)},updateItems(){let e=!1;for(let t of this.
items){if(t.t++,t.rise>0){t.y-=1,t.rise--;continue}t.y+=Math.sin(t.t*.08)*.15,t.t>900&&(t.got=!0),t.got&&(e=!0)}e&&(this.items=this.items.filter(t=>!t.got))},blobStep(e,t=this.L){if(e.ground&&e.vy===0&&
(e.vx=0,--e.hopT<=0)){let r=e.dir||1,o={x:e.x,y:e.y,w:e.w,h:e.h,vx:.9*r,vy:-3.4},i=!1;for(let l=0;l<80;l++){let c=Xt(t,o,!1);if(c.wall)break;if(c.ground){i=Math.abs(o.y-e.y)<30;break}}i||(e.dir=-r),e.
vx=.9*(e.dir||1),e.vy=-3.4,e.hopT=70+(e.x*7|0)%40,e.ground=null}let n=Xt(t,e,!1);n.wall&&(e.dir=-(e.dir||1),e.vx=-e.vx),n.ground?(e.ground||(e.landT=8),e.ground=n.ground):e.ground=null,e.landT>0&&e.landT--,
e.res=n},enemyPath(e,t=160){if(e.kind!=="blob")return null;if(e.pathF===this.frame&&e.pathC)return e.pathC;let n={...e,res:null},r=[];for(let o=0;o<t;o++)this.blobStep(n),r.push({x:n.x,y:n.y});return e.
pathF=this.frame,e.pathC=o=>r[Math.min(r.length-1,Math.max(0,o-1))],e.pathC},updateEnemies(){let e=this.L,t=this.girl,n=this.rng,r=this.H<160?1:Math.max(1,Math.min(8,Math.round(this.W*this.H/6e4)));for(let i of e.
pipes)if(!(--i.timer>0)&&(i.timer=Math.round((320+n()*380)*Math.max(1,e.pipes.length/3)),this.enemies.length<r&&!this.enemies.some(l=>Math.abs(l.x-i.x-14)<40&&Math.abs(l.y-i.y)<28))){let l=n(),c=l<.5?
"bug":l<.75?"spiny":"blob",d=dR[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Xt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;_1(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),Et(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!Et(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};Et(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,Et(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of lR)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of cR)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var Y1={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Pd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:Y1,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:Y1,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var uR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],om=uR.map(e=>[...e].reverse().join("")),pR=22,Td=12,_d=15,sm=s(([e,t])=>[pR-1-e,t],"ngM"),im={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(sm),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(sm),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(sm)},V1=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],fR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function X1(){return Array.from({length:40},()=>Array(30).fill("."))}s(X1,"ngGrid");function Dr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Dr,"ngPut");function Ja(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Dr(e,n+l,r+i,o[l])})}s(Ja,"ngStamp");function am(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Dr(e,t,n,i),!(t===r&&n===o);){let m=2*p;m>=c&&(p+=c,t+=d),m<=l&&(p+=l,n+=u)}}s(am,"ngLine");function Xa(e,t,n,r,o,i){
am(e,t,n,r,o,i),am(e,t+1,n,r+1,o,i)}s(Xa,"ngThick");var Id=s(e=>e*Math.PI/180,"ngRad");function Q1(e,t,n,r,o,i){let l=e+Math.sin(Id(n))*o,c=t+Math.cos(Id(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(Id(
d))*i,ey:c+Math.cos(Id(d))*i}}s(Q1,"ngLimb");function Z1(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(Z1,"ngOutline");function Dd(e,t,n=()=>!0){let r=X1();t(r),Z1(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(Dd,"n\
gLayer");var gs={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function J1(e){let t=X1(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(C=>{let[K,B]=e.legs[C];return{k:C,...Q1(n+(C==="f"?1:-2),i,K,-B,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,u=i-2,p=u-V1.length,m=p+1,h=n-Td+d,g=p-om.length+1+(e.lag||0),b=s(C=>{let K=n+d+(C==="\
f"?gs.dx:-gs.dx),[B,z]=e.arms[C];return{sx:K,...Q1(K,m+1,B,z,gs.upper,gs.fore)}},"arm"),y=s((C,K)=>{let B=gs.thick?Xa:am,z=gs.ink||"W";B(C,K.sx,m+1,K.kx,K.ky,z),B(C,K.kx,K.ky,K.ex,K.ey,z),gs.hand&&Dr(
C,K.ex,K.ey+1,"W")},"drawArm"),x=s((C,K,B)=>{let z=Math.round(K.ex),T=Math.round(K.ey)+1;for(let P=-1;P<=(B?2:1);P++)Dr(C,z+P,T,"K");Dr(C,z,T-1,"K"),Dr(C,z+1,T-1,"K")},"shoe"),S=om.slice(_d),v=S.map(C=>C.
slice(0,Td-1)),A=S.map(C=>".".repeat(Td-1)+C.slice(Td-1));Ja(t,v,h,g+_d);let w=b("b");Dd(t,C=>y(C,w));let k=l[0];Dd(t,C=>{Xa(C,n-2,i,k.kx,k.ky,"W"),Xa(C,k.kx,k.ky,k.ex,k.ey,"W")}),x(t,k,!1),Ja(t,fR[e.
skirt||"still"],n-6,u),Ja(t,V1,n-5+d,p);let E=l[1];if(Dd(t,C=>{Xa(C,n+1,i+1,E.kx,E.ky,"W"),Xa(C,E.kx,E.ky,E.ex,E.ey,"W")},(C,K,B)=>!(B==="K"&&K<i+1)),x(t,E,!0),Ja(t,om.slice(0,_d),h,g),Ja(t,A,h,g+_d),
e.blink)for(let[C,K]of im.open)Dr(t,h+C,g+K,"W");if(e.eyes==="x"){for(let[C,K]of im.hurtW)Dr(t,h+C,g+K,"W");for(let[C,K]of im.hurtK)Dr(t,h+C,g+K,"K")}let N=b("f");return Dd(t,C=>y(C,N)),Z1(t),t.map(C=>C.
join(""))}s(J1,"ngDraw");var mR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function ek(){let e={};for(let[t,n]of Object.entries(mR))e[t]=Array.isArray(n)?n.
map(J1):J1(n);return e}s(ek,"ngFrames");var tk=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],nk=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],rk=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],lm=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],ok=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],sk=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],cm=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],ik=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var ak=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],lk=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],ck=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],dk=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],uk=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],pk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Lr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Lr,"canvas");function Gr(e,t){let n=Lr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Gr,"sprite");function hR(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(hR,"outlined");function Or(e,t){let n=Gr(e,t);return[n,fk(n)]}s(Or,"pair");function fk(e){let t=Lr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(fk,"flipped");var gR=ek();function mk(e){let t=Pd[e],n=s((i,l)=>{let c=i[0].length+2,d=Gr([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
hR(d,t.girlLine),[d,fk(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(gR).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:ak.map(i=>Or(i,t.bug)),bugFlat:Or(lk,t.bug),spiny:ck.map(i=>Or(i,t.spiny)),blob:dk.map(i=>Or(i,t.blob)),blobFlat:Or(uk,t.blob),bat:pk.map(i=>Or(i,t.bat)),bullet:Or(nk,t.bullet),cannon:Or(
ok,t.cannon),coin:tk.map(i=>Gr(i,t.coin)),coinHud:Gr(sk,t.coin),wing:Or(rk,t.wing),heart:Gr(cm,{K:t.hud[0],R:t.hud[2]}),heartOff:Gr(cm,{K:t.hud[0],R:t.hud[4]}),spark:ik.map(i=>Gr(i,{W:t.spark})),q:Gr(
lm,{K:t.block[3]}),qHi:Gr(lm,{K:t.block[2]})}}s(mk,"makeSprites");var bR={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},xR={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},Za=new Map;function hk(e,t){return Za.has(e)||(Za.size>300&&Za.clear(),Za.set(e,t())),
Za.get(e)}s(hk,"remember");function Od(e,t){return hk(`t|${e}|${t}`,()=>{let n=Lr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(bR[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Od,"pixelText");function gk(e,t){return hk(`s|${e}|${t}`,()=>{let n=Lr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=xR[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(gk,"smal\
lText");function bk(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Od("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Od("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Od("DEMO PLAY",n.hud[3]),p=Od("WORLD 1-1",n.hud[1]),m=r-6-u.width;e.frame%70<48&&t.drawImage(u,m,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<m-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(bk,"drawHud");var yR=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),wR=[[3,3],[20,3],[3,20],[20,20]],vR=[[4,4],[19,4],[4,19],[19,19]],kR=[0,0,1,2,3],AR=[-6,-2,2,6],SR=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],xk={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Pd[e],this.spr=mk(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Lr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Lr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),b=t.sky.map(yR);for(let y=0;y<r;y++){let x=y/r*h,S=Math.min(
h-1,Math.floor(x)),v=x-S;for(let A=0;A<n;A++){let w=S;S<h-1&&v>.78&&(w=(A+y)%2===0?S+1:S),S<h-1&&v>.9&&(w=S+1-((A+y*3)%4===0?1:0));let k=(y*n+A)*4,E=b[w];g.data[k]=E[0],g.data[k+1]=E[1],g.data[k+2]=E[2],
g.data[k+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let x=y/4%2*2;x<n;x+=4)i.fillStyle=t.dither,i.fillRect(x,y,1,1);if(t.moon){let y=Math.round(n*.84),x=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let S=-9;S<=9;S++)for(let v=-9;v<=9;v++)v*v+S*S<=81&&(v+4)**2+(S-2)**2>40&&i.fillRect(y+v,x+S,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let b=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:b<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:b>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,g,b,y,x,S)=>{i.fillStyle=S;for(let v=0;v<n;v++){let A=Math.round(g+h*(.5+.5*Math.sin(v*b+x))+h*.35*Math.sin(v*y+x*2));i.fillRect(v,c-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Lr(n,r),p=u.getContext("2d"),m=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let b=e.at(g,h),y=g*24,x=e.oy+h*24;b===1?this.drawGround(p,y,x,!m(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):b===2?this.drawDirt(p,y,x,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):b===3?this.drawBrick(p,y,x):b===5?this.drawLedge(p,y,x,e.at(g-1,h)!==5,e.at(g+1,h)!==5):b===8&&this.drawStone(p,y,x)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,m]of wR)
this.px(e,n.block[3],c.x+p,d+m,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of vR)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let m=0;m<u;m++)(m+(o>>3))%6<2&&this.px(e,n.water[1],d+m,p,1,1);for(let m=0;m<
u;m+=1)(m*3+(o>>4))%11===0&&this.px(e,n.water[1],d+m,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=kR[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let m=u[p>0?0:1];e.drawImage(m,Math.round(l.x+10/2-m.width/2),Math.round(l.y+28-m.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(gk(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of AR)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||bk(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of SR)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
px(e,l.dirt[2],t+c,n+d+1,1,1);r&&this.px(e,l.dirt[2],t,n,1,24),o&&this.px(e,l.dirt[2],t+24-1,n,1,24)},drawBrick(e,t,n){let r=this.p;this.px(e,r.brick[0],t,n,24,24),this.px(e,r.brick[1],t,n+11,24,1),this.
px(e,r.brick[1],t,n+23,24,1),this.px(e,r.brick[1],t+11,n,1,11),this.px(e,r.brick[1],t+23,n,1,11),this.px(e,r.brick[1],t+5,n+12,1,11),this.px(e,r.brick[1],t+17,n+12,1,11),this.px(e,r.brick[2],t,n,11,1),
this.px(e,r.brick[2],t+12,n,11,1),this.px(e,r.brick[2],t,n+12,5,1),this.px(e,r.brick[2],t+6,n+12,11,1),this.px(e,r.brick[2],t+18,n+12,5,1)},drawLedge(e,t,n,r,o){let i=this.p;this.px(e,i.ledge[0],t,n,24,
1),this.px(e,i.ledge[1],t,n+1,24,6),this.px(e,i.ledge[2],t,n+7,24,1),this.px(e,i.ledge[0],t,n+2,24,1);for(let l=3;l<24;l+=8)this.px(e,i.ledge[2],t+l,n+4,2,2),this.px(e,i.ledge[0],t+l,n+4,1,1);r&&(this.
px(e,i.ledge[2],t,n,1,8),this.px(e,i.ledge[2],t+3,n+8,3,4),this.px(e,i.ledge[2],t+4,n+12,1,2)),o&&(this.px(e,i.ledge[2],t+24-1,n,1,8),this.px(e,i.ledge[2],t+24-6,n+8,3,4),this.px(e,i.ledge[2],t+24-5,n+
12,1,2))},drawPipe(e,t,n,r=2){let o=this.p,i=48,l=12,c=r*24-l;this.px(e,o.pipe[3],t,n,i,l),this.px(e,o.pipe[0],t+1,n+1,i-2,l-2),this.px(e,o.pipe[2],t+5,n+1,4,l-2),this.px(e,o.pipe[1],t+i-9,n+1,7,l-2),
this.px(e,o.pipe[3],t+3,n+l,i-6,c),this.px(e,o.pipe[0],t+4,n+l,i-8,c),this.px(e,o.pipe[2],t+8,n+l,4,c),this.px(e,o.pipe[1],t+i-13,n+l,7,c)},drawCannon(e,t,n,r=-1){e.drawImage(this.spr.cannon[r<0?0:1],
r<0?t-2:t,n)},drawStone(e,t,n){let r=this.p;this.px(e,r.dirt[2],t,n,24,24),this.px(e,r.ledge[1],t+1,n+1,22,22),this.px(e,r.ledge[0],t+1,n+1,22,1),this.px(e,r.ledge[0],t+1,n+1,1,22),this.px(e,r.ledge[2],
t+2,n+24-2,21,1),this.px(e,r.ledge[2],t+24-2,n+2,1,21),this.px(e,r.ledge[0],t+5,n+5,3,3),this.px(e,r.ledge[2],t+15,n+14,3,3)},drawPole(e,t){let n=this.p;this.px(e,n.dirt[2],t.x-4,t.y-8,10,8),this.px(e,
n.ledge[1],t.x-3,t.y-7,8,6),this.px(e,n.hud[0],t.x,t.y-t.h,2,t.h-8),this.px(e,n.ledge[0],t.x,t.y-t.h,1,t.h-8),this.px(e,n.hud[0],t.x-2,t.y-t.h-5,6,6),this.px(e,n.block[0],t.x-1,t.y-t.h-4,4,4),this.px(
e,n.block[2],t.x-1,t.y-t.h-4,1,1)},drawBush(e,t,n){let r=this.p;["......DDDDD.............","...DDDLLLDDD....DDD.....","..DLLLLDDDDDD..DLLLDD...",".DLLLDDDDDDDDDDLLDDDDDD.","DLLDDDDDDDDDDDDDDDDDDDDD",
"DDDDDDDDDDDDDDDDDDDDDDDD","DDDDDDDDDDDDDDDDDDDDDDDD"].forEach((i,l)=>{for(let c=0;c<24;c++){let d=i[c];d!=="."&&this.px(e,d==="L"?r.deco[0]:r.deco[1],t+c,n-7+l,1,1)}})},drawTree(e,t,n){let r=this.p;this.
px(e,r.dirt[2],t+6,n-22,4,22);for(let o=-40;o<-16;o++)for(let i=-6;i<22;i++){let l=i-8,c=o+28;l*l/160+c*c/120<=1&&this.px(e,c>4||l>6?r.deco[1]:r.deco[0],t+i,n+o)}},drawEnemy(e,t){let n=this.spr,r=t.kind||
"bug",o=(r==="blob"?t.dir||1:t.vx)>0?0:1,i=Math.round(t.x-1),l=Math.round(t.y+t.h),c;if(r==="bug"?c=t.state==="squish"?n.bugFlat[o]:n.bug[t.state==="flip"?0:(t.t>>3)%4][o]:r==="spiny"?c=n.spiny[t.state===
"flip"?0:t.t>>3&1][o]:c=t.state==="squish"?n.blobFlat[o]:n.blob[t.state==="flip"?0:t.ground?t.landT>0||t.hopT<10?1:0:2][o],t.state==="flip"){e.save(),e.translate(i,l),e.scale(1,-1),e.drawImage(c,0,0),
e.restore();return}e.drawImage(c,i,l-c.height+(t.state==="squish"?0:r==="bug"?1:0))},drawLedgeLive(e,t,n,r){let o=this.p;this.px(e,o.ledge[0],t,n,r,1),this.px(e,o.ledge[1],t,n+1,r,6),this.px(e,o.ledge[0],
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var el=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Rd(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=W1(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=hs(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Xt(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(el.prototype,$1,H1,xk);var yk={id:"platformer",css:[P1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=D1({host:e,canvasEl:r,
makeWorld:s(i=>new el(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Gd=[yk];var wk=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var vk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var kk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Q};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt{-webkit-backdrop-filter:blur(3px);ba\
ckdrop-filter:blur(3px);
background:color-mix(in srgb,black 38%,transparent);height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:col\
or-mix(in
srgb,var(--ui-bg-editor) 94%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;paddin\
g:30px
40px;position:relative;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${He};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(-\
-ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${He};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${He};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
grid-template-columns:var(--cs-opt-mark) minmax(50%,1fr) minmax(0,max-content)}.cs-opt-row>i{color:transparent;font-style:normal}.cs-opt-row>b{color:var(--ui-text-secondary);font-weight:700;overflow:h\
idden;
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${Q};letter-spacing:.\
12em;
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${He};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${Q};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${He};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${Q};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${He};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${Q};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
ui-stroke-secondary);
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var Ak=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
dden}.cs-seg
button:disabled{opacity:.48;cursor:default}.cs-fr-install{position:relative}.cs-fr-chip,.cs-fr-install section button{display:flex;align-items:center;gap:7px;padding:7px 10px;border:1px solid var(--ui\
-stroke-secondary);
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
cursor:pointer;font:700 18px/.9 ${He};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
ne-offset:4px}
.cs-brand:focus-visible{outline:2px solid var(--ui-accent);outline-offset:4px}.cs-seg{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:inline-flex;min-width:0;overflow-x:auto;scrollbar-wi\
dth:none}
.cs-seg button{align-items:center;appearance:none;background:transparent;border:0;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;font:700 10.5px/1 ${Q};gap:7px;letter-spacing:.12em;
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
display:inline-flex;font:400 11px/1 ${Q};gap:6px;padding:5px 8px;white-space:nowrap}.cs-chip>i{background:var(--ui-text-quaternary);display:block;flex:none;height:6px;width:6px}.cs-chip.good>i{backgro\
und:var(--ui-green)}
.cs-chip.warn>i{background:var(--ui-yellow)}.cs-chip.bad>i{background:var(--ui-red)}.cs-chip.accent>i{background:var(--ui-accent)}.cs-tag{font:700 9.5px/1 ${Q};letter-spacing:.1em;padding:4px 6px;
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
font:700 10.5px/1 ${Q};letter-spacing:.12em;padding:8px 12px;text-transform:uppercase}.cs-tabs button:hover{color:var(--ui-text-primary)}.cs-tabs button.on{border-bottom-color:var(--ui-accent);color:v\
ar(--ui-text-primary)}
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function Sk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[nc,Ak,pp,kk,vk,...Gd.flatMap(n=>n.css??[]),...e.flatMap(t),wk].join("")}s(Sk,"composeStyles");var ER=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),CR=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),Ek=/^[a-z][a-z0-9-]*$/,KR=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,yi=s(e=>typeof e=="function","isFunction");function NR(e,t=B1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!Ek.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!yi(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Ck(l,d,
ER,n,t,p).map(h=>({...h,owner:l.id}))),!yi(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let m=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!Ek.test(h?.id??"")||m.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),yi(h?.Page)||n.push(`${g}: a tab needs a Page component`),m.add(h?.id),i.push(...Ck(h??{},g,CR,n,t,p||h?.flag!=null).
map(b=>({...b,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!KR.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!yi(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(yi))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(NR,"pageProblems");function Ck(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!yi(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(Ck,"describe");function RR(e,{events:t,slots:n}){let r=NR(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(RR,"wirePages");var dm=RR(tm,{events:Ei,slots:qu});bv(Sk(tm));var Kk=dm.pages,um=s(e=>Kk.find(t=>t.id===e)??null,"pageById");function Nk(e,t=Kk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(Nk,"visiblePages");var BR=bn();function Rk(e){let t=BR(e);for(let n of dm.
registers)n(e);for(let{name:n,fn:r}of dm.listeners)t.add(Ei.on(n,o=>{t.active()&&r(o,e)}))}s(Rk,"startPages");var Ld=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var bs=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],MR=["games","benchmark"],Fd=Object.fromEntries(bs.map(e=>[e.id,MR.includes(e.id)?"keep":"delete"])),hm=s(
e=>bs.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function nl(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s(nl,"connectionOf");function gm(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(gm,"appProfile");var tl="resetDone",fm=["history","logs","games","benchmark","chats","settings","toolchain"],PR=6e5,mm=s(e=>bs.find(t=>t.id===e)?.label??
e,"label");function Bk(e,t={},n=bs){let r={...e},o={};for(let{id:c}of bs)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(Bk,"settleChoices");function bm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...fm.filter(t).map(n=>({id:n,label:mm(n)})),...t("profile")?[{id:"profile",label:mm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(bm,"resetSteps");
async function TR(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??Ae),kh(
t,e.route)}s(TR,"deleteStudioProfile");async function pm(e,t,n={}){let r=await Ht(e,bh,{part:t,...n},PR);if(!r?.ok)throw Object.assign(new Error(r?.error||`${mm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(pm,"backendPart");function Mk(e){let t=qe(e,tl);return t&&typeof t=="object"?t:null}s(Mk,"pendingReset");function xm(e){Te(
e,tl,null)}s(xm,"forgetReset");function _R(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===nl(t)}s(_R,"sameInstall");async function ym(e){try{return qs(await Ht(e,Sn,{action:"status"},15e3))}catch{
return qs(null)}}s(ym,"installIdle");async function Pk({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:l,root:c,version:d,parts:u,onStep:p=s(()=>{},"onStep")}){let m=ue(),h=bm(t),g=new Set,
b=s(()=>hm(u).filter(S=>!g.has(S.id)).map(S=>S.label),"kept"),y={deleted:0,kept:b(),failed:null,update:null,from:d,here:n,ambient:r,install:l},x=t.profile==="delete";for(let[S,v]of h.entries()){p(S);try{
if(v.id!=="update"&&!g.has("profile")){let A=await Yt(i);if(A.length)throw new Error(zn(A,"reset hermretro"))}if(v.id==="stop")await pm(o,"stop",{parts:h.map(A=>A.id).filter(A=>fm.includes(A))});else if(fm.
includes(v.id))y.deleted+=await pm(o,v.id);else if(v.id==="profile")await TR(i,m),g.add("profile").add("chats").add("history").add("settings"),y.kept=b(),y.ambient===Ae&&(y.ambient="default"),l&&await pm(
l,"links");else if(l){let A=qe(e,Nt);if(A&&!_R(A,l))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let w=s(k=>Te(e,Nt,{at:Date.now(),...k,connectionId:nl(
l),profile:l.profile}),"mark");Te(e,tl,y),y.update=await ra({install:l,pending:A,version:d,root:c,owner:x?ue():m,studio:x?null:i,busy:s(()=>Yt(x?null:i),"busy"),confirmInstallIdle:s(()=>ym(x?l:i??l),"\
confirmInstallIdle"),mark:w,refused:s(()=>Te(e,Nt,null),"refused"),remember:s(k=>{let E={profile:l.profile,connectionId:n};Un(e,E,{...k,root:c,from:d})&&Te(e,Nt,null),Te(e,tl,{...y,update:{kind:"updat\
ed",restart:k.restart}})},"remember")}),y.update.kind==="partial"&&w({...qe(e,Nt),error:y.update.error??null})}}catch(A){y.failed={step:v.label,error:String(A?.message??A)},y.deleted+=A?.removed??0,A?.
partly&&(g.add(v.id),y.kept=b());break}v.id!=="stop"&&v.id!=="update"&&(g.add(v.id),y.kept=b())}return y.update&&Te(e,tl,y),y}s(Pk,"runReset");var wm=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],_k="reset",zd=s(e=>e.typed.trim().toLowerCase()===_k,"typedReset");function IR(e,t){let n=t[e]??{},r=n.bytes>0?Ct(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(IR,"detail");function DR({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>f("li",{className:"cs-rst-part",children:[f("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[IR(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Mm,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:wm,sizing:"equal",value:e.choices[n]})})]},n))})}s(DR,"Choose");function Tk({title:e,kind:t,ids:n,parts:r,notes:o={}}){return f("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>f("li",{children:[a("span",{children:bs.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Ct(r[i].bytes):
"")})]},i))})]})}s(Tk,"Column");function OR({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return f("div",{className:"cs-rst-confirm",children:[f("div",{className:"cs-rst-cols",children:[
a(Tk,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(Tk,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),f("label",{className:"\
cs-rst-type",children:[f("span",{children:["Type ",a("b",{children:_k})]}),a(il,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(OR,"Confirm");function GR({reset:e}){
return f("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>f("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(D,{name:"check",size:13}):n===e.step?a(D,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(GR,"Steps");function LR(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(LR,"versionLine");function FR({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Ct(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",LR(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>f("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(FR,"Done");function zR(e){switch(e.phase){case"loading":return f("p",{className:"cs-rst-note",children:[a(D,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(DR,{reset:e});case"confirm":return a(OR,{reset:e});case"running":return a(GR,{
reset:e});default:return a(FR,{reset:e})}}s(zR,"body");function UR(e){let t=a(q,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(q,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(q,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(q,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(q,{disabled:!zd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(q,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(UR,"footer");var jR={running:"Resetting hermretro",done:"hermretro is reset"};function Ud({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(bt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:f(xt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(mt,{children:a(ht,{children:n?
"The reset stopped":jR[e.phase]??"Factory reset hermretro"})}),zR(e),a(Dt,{className:"cs-rst-foot",children:UR(e)})]})})}s(Ud,"ResetDialog");var qR="No studio profile",WR="Not made by hermretro";async function jd(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>lt(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(jd,"profileOn");async function Ik(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(lt),
i=[...new Set([Ae,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await jd(l,e);if(c)try{let d=await Ht(c,vt,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(Ik,"\
statusOn");async function Dk(e){let t;try{t=await Ht(e,Zd,{},12e4)}catch(n){throw Ee(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(Dk,"readPlan");async function $R(){let e=nl({route:null}),t=gm(),n=await Ik(e,t);if(!n)throw new Error("hermretro did\
 not answer on this Hermes.");let{status:r,answered:o}=n,i=r.profile?.studio??{},l=!!(r.profile?.is_studio||i.exists&&i.ours&&i.installed),c=l?o.profile===Ae?o:await jd(Ae,e):null;if(l&&!c)throw new Error(
"The hermretro profile cannot be reached right now.");let d=c??o,u=await Dk(d),p=!l&&!!i.exists;if(c&&!u.parts.profile?.ours){let S=await Ik(e,t,[Ae]);if(!S)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");c=null,p=!0,{status:r,answered:o}=S,d=o,u=await Dk(d)}let m=r.plugin?.installed_in??null,h=m?.linked?null:m?.profile??null,g=h?await jd(h,e):null;if(h&&
!g)throw new Error(`The ${h} profile, where hermretro is installed, cannot be reached right now.`);let b=g?await Ht(g,Zd,{},12e4).then(S=>!!S?.ok,()=>!1):!1,y=c?null:p?WR:qR,x=!!m?.linked||m?.profile===
Ae;return{here:e,ambient:t,target:d,studio:c,install:g,root:r.plugin?.root,version:r.plugin?.version??null,parts:u.parts,locked:{chats:y,profile:y??(x?"hermretro is installed here":u.parts.profile?.holds?
"Holds your games":typeof F.deleteProfile!="function"?"Update Hermes to delete it":b?null:`Turn hermretro on in ${h??"its profile"}`),toolchain:u.parts.toolchain?.custom?"A folder you chose":null}}}s(
$R,"readContext");function qd(e){let t=ze(),[n,r]=R(()=>{let S=Mk(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[o,i]=R(Fd),[l,c]=R(!1),[d,u]=R(""),p=n.context??null,m=hm(p?.parts),h=Bk(o,p?.
locked,m);_(()=>{if(n.phase!=="loading")return;let S=!0;return $R().then(v=>S&&r({phase:"choose",context:v}),v=>S&&r({phase:"failed",error:String(v?.message??v)})),()=>{S=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";_(()=>{if(!g||n.version)return;let S=n.summary?.install;S&&Ht(S,vt,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(A=>({...A,version:v.plugin.version})),()=>{})},
[g]);let b=s(async()=>{let S=bm(h.choices);r(A=>({...A,phase:"running",steps:S,step:0})),Bn(!0);let v;try{v=await Pk({ctx:e,choices:h.choices,...p,onStep:s(A=>r(w=>({...w,step:A})),"onStep")})}finally{
Bn(!1),h.choices.toolchain==="delete"&&(gl(),t.resetQueries({queryKey:Po}))}r(A=>({...A,phase:"done",summary:v}))},"run"),y=s(()=>{n.phase!=="running"&&(xm(e),i(Fd),u(""),r({phase:"closed"}))},"close"),
x=s(async()=>{c(!0);try{let S=n.summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(S&&nl({route:null})!==S||v&&gm()!==v)throw new Error("Hermes is on another connection now.");
let A=ue(),w=await jd(v,S);if(!w)throw new Error("The gateway is unavailable.");let k=await Yt(w);if(k.length)throw new Error(zn(k,"restart"));let E=await ym(w);if(E)throw new Error(E);if(A!==ue())throw new Error(
"The active Hermes profile changed.");await F.restartGateway()===!0&&xm(e)}catch(S){F.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");
return{...n,offered:m,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:u,choose:s((S,v)=>{u(""),i(A=>({...A,[S]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Fd).
map(S=>[S,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:s(
()=>{b()},"run"),canRestart:typeof F.restartGateway=="function",restarting:l,restart:s(()=>{x()},"restart")}}s(qd,"useReset");function Ok({ctx:e}){let t=qd(e);return f("div",{className:"cs-rst-page",children:[a("style",{children:Ld}),a(Ap,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Km,{title:"Factory reset",action:a(q,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Ud,{reset:t})]})}s(Ok,"SettingsPage");var Gk=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var Lk={hermes:Gk};var zk="background",Wd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],Fk=be(null);function HR(e){let t=qe(e,zk);return Wd.some(n=>n.id===t)?t:Wd[0].id}s(HR,"storedLook");function $d(e){
let t=re(Fk)??HR(e),n=De(r=>{e.storage.set(zk,r),Fk.set(r)},[]);return[t,n]}s($d,"useLook");var Hd=new Map(Gd.map(e=>[e.id,e]));function YR(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),m=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),m.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{m.disconnect(),c?.disconnect()}},
"observeLayout")}}s(YR,"browserEnv");function Uk({background:e,shown:t}){let n=I(null);return ce(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:YR(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(Uk,"BackgroundSlot");var VR=1230;function jk({id:e}){let t=I(null),[n,r]=R(0);return ce(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/VR),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(Uk,{background:Hd.get(e),shown:!0})})})}s(jk,"BackgroundPreview");function qk({ctx:e}){let[t]=$d(e),[n,r]=R(ju),o=t==="blank"?null:n,[i,l]=R([]);ce(
()=>{let d=s(()=>r(ju()),"update");return d(),Og(d)},[]),o&&!Hd.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&Hd.has(o)&&!i.includes(o)?[...i,
o]:i;return ce(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(Uk,{background:Hd.get(d),shown:d===o},d))}s(qk,"BackgroundLayer");var QR=[{id:!0,label:"On"},{id:!1,label:"Off"}];function rl({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(rl,"row");function hn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...rl({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(hn,"choiceR\
ow");function ol({on:e,set:t,...n}){return hn({...n,choices:QR,current:e,choose:t})}s(ol,"toggleRow");function It({run:e,...t}){return{...rl(t),open:e??null}}s(It,"actionRow");function ko({screen:e,...t}){
return{...rl(t),screen:e}}s(ko,"screenRow");function An(e){return rl(e)}s(An,"infoRow");function Wk({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?hn(
{...c,choices:o,current:i,choose:l}):{};return{...rl(c),title:n,picked:e,pick:t,verb:r,change:d}}s(Wk,"itemRow");function xs({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=ze(),d=i?.[t],u=s(async p=>{let m=await ye(cl,{key:t,value:p}).catch(h=>({ok:!1,error:tt(h,"change this sett\
ing")}));if(!m?.ok){F.notify({kind:"error",message:m?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...m.settings}),c.invalidateQueries({queryKey:an})},"set");return r?
ol({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?An({id:t,label:n,gap:o}):ol({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(xs,"useHermesSetting");var JR=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function XR(e){let t=ir(e)?[]:ar(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:_o("")},...t]}s(XR,"efforts");function ZR({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=Nl(e),l=r.flatMap(c=>c.models.map(d=>Wk({id:`${c.slug}:${d}`,label:Es(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(ZR,"useModelRows");var eB={title:"Model",useRows:ZR};function tB({ctx:e,studio:t}){let[n,r]=ku(),o=Nl(e),i=xs({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[hn({id:"start",label:"Start with",choices:JR,current:n,choose:r}),ko({id:"model",label:"Model",value:o.pick.model?Es(o.pick.
model):"",screen:eB}),o.effortOpen?hn({id:"effort",label:"Effort",choices:XR(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):An({id:"effort",label:"Effort"}),o.fastOffered&&ol({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(tB,"useGameRows");var $k={id:"game",label:"Game",useRows:tB};var km="HermRetro Recorder",nB="https://github.com/HermRetro/hermretro-recorder",Hk={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},vm={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function Yk(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),l=I(null),
c=I(!1);async function d(u,p){let m=l.current;if(!(c.current||!m)){c.current=!0,r(!0);try{let h=await at(m,hh,{action:u,reviewed:p},18e4);if(m!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(h){m===l.current&&nt(m)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,m===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=pt();if(!u){t({state:"unreleased"});return}return l.current={owner:ue(),revision:dt.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(Yk,"useRecorder");function rB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=Yk(),[l,c]=R(!1),d=t?.release&&vm[t.state],u=t?.installed?.version??t?.release?.version,p=s(b=>{c(b),o("prepare")},"ask"),m=l?"Uninstall":r&&vm[r.state],h=l?r?.installed:r?.release,g=m&&h&&a(
Ho,{title:`${m} ${km} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":m,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&An({id:"\
version",label:"Version",value:u}),An({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),An({id:"status",label:"Status",value:Hk[t?.state]??"…"}),d&&It({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&It({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&It({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),It({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(nB)},"run")})],dialog:g}}s(rB,"useRecorderRows");var oB={title:km,useRows:rB};function sB(){let{plan:e}=Yk(),t=e?.release&&vm[e.state]||
Hk[e?.state]||"…";return{rows:[ko({id:"recorder",label:km,value:t,screen:oB})]}}s(sB,"useRows");var Vk={id:"external",label:"External",useRows:sB};var iB=["loading","choose","confirm"];function Am(e){_(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(Am,"useNotifyError");function aB(){let e=Vo({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&nt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=fa(n?t:null);Am(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>An({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let m=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(An({id:"providers",label:"Connected providers",value:m}))}return{start:u.length,
rows:[...u,It({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),It({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(aB,"useProvidersRows");var lB={title:"Provider\
s",useRows:aB};function cB(){let e=Vo({checks:!1});return Am(e.error),{rows:[],below:a(ca,{binding:e.binding.current})}}s(cB,"useImageRows");var dB={title:"Image generation",useRows:cB};function uB({reset:e}){
let t=s(()=>zd(e)&&e.run(),"go");return a(Ho,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!zd(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(uB,"TypeReset");function pB({studio:e,back:t}){let{reset:n}=e,r=I(n),o=I(!1);
return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>iB.includes(r.current.phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>hn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:wm,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),It({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),It({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(uB,{reset:n})}}s(pB,"useResetRows");var fB={title:"Re\
set",useRows:pB};function mB({removal:e}){return a(Ho,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:ec})})}s(mB,"RemoveDialog");function hB({studio:e}){let t=Vo({checks:!1}),n=I(null),r=tc({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return Am(t.error),{rows:[An({id:"version",label:"Version",value:e.
status?.plugin?.version??""}),i&&ko({id:"providers",label:"Model providers",gap:!0,screen:lB}),i&&ko({id:"images",label:"Image generation",screen:dB}),It({id:"tools",label:"Game tools",value:l?"Repair":
o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),br(o)&&It({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),
i&&It({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),ko({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:fB})],dialog:r.state===
"confirm"&&a(mB,{removal:r})}}s(hB,"useStudioRows");var Qk={id:"studio",label:"Studio",useRows:hB};var gB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],bB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],xB=$r.map(e=>({id:e,label:Tl(e)}));async function yB(e){let t=await Lt(xh).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await dn(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(yB,"openSkinsFolder");function wB({url:e,skin:t,screen:n}){return!e||!t?null:f("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(wB,"SkinArt");function vB({ctx:e,studio:t}){let[n,r]=Wi(e),o=ve({queryKey:[$,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(On,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=cn(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[hn({id:"view",label:"View",choices:gB,current:n.view,choose:s(d=>r({view:d}),"choose")}),hn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),hn({id:"scale",label:"Scale",choices:xB,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),hn({id:"panel",label:"Playtest panel",choices:bB,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),It({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{yB(e)},"run")})],beside:a(wB,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(vB,"usePlayerRows");var kB={id:"player",label:"Player",useRows:vB};function AB({ctx:e}){let[t,n]=$d(e);return{rows:[hn({id:"background",label:"Background",choices:Wd,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(jk,{id:t},t)})}}s(AB,"useLookRows");var SB={id:"look",label:"Look",useRows:AB};function EB({ctx:e,studio:t}){
let n=t.deviceSetup,r=la(t.status?.deps?.device_cli);return{rows:[xs({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),It({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),It({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(wn.quickstart)},"run")})],dialog:n.dialog}}s(EB,"useChromaticRows");var CB={id:"chromat\
ic",label:"Chromatic",useRows:EB};function KB({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[xs({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),xs({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")}),xs({studio:e,setting:"flag_discover",label:"Discover",forcedOn:t("discover")})]}}s(KB,"useLabsR\
ows");var NB={id:"labs",label:"Labs",useRows:KB},Jk=[$k,kB,SB,CB,Vk,Qk,NB];var RB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function Zk(e,t=!1,n=!1){return RB.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(Zk,"footHints");function BB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return f("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return f("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(BB,"Value");var Xk=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function eA({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=I(
null);return ce(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,f("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:Xk(["Enter"," "]),onKeyUp:c===
t?void 0:Xk([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),f("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(BB,{row:l})]},l.id)])})}s(eA,"OptionRows");var Yd=-1;function MB(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(MB,"nextTab");function PB({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:m,onRun:h,onHover:g,onLeave:b}){let{rows:y,beside:x,below:S,dialog:v,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),w=y.filter(Boolean).map((B,z)=>{let T=B.screen?()=>m(B.screen):B.open,P=B.change&&
(M=>{N(z),B.change(M)});return{...B,change:P,open:T&&(()=>{N(z),T(),h()})}}),k=u?o:o==null?A:Math.max(0,w.findIndex(B=>B.id===o)),E=w[k],N=s(B=>{i(u?B:w[B]?.id),c(!0)},"point"),C=s(B=>Math.max(u?Yd:0,
Math.min(w.length-1,k+B)),"next"),K=s(B=>C(B)!==k&&N(C(B)),"move");return d.current=(B,z)=>{if(B==="Escape")p();else if(l)if(B==="ArrowUp")K(-1);else if(B==="ArrowDown")K(1);else if(B==="ArrowLeft"||B===
"ArrowRight"){let T=B==="ArrowLeft"?-1:1;k===Yd?u(T):E?.change?.(T)}else if(B==="Enter"&&z)(E?.pick??E?.open)?.();else return!1;else return B==="ArrowUp"||B==="ArrowDown";return!0},[f("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,f("div",{className:x?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(eA,{at:l?k:null,onHover:s((B,z)=>{N(B),g(z)},"onHover"),onLeave:s(
B=>{c(!1),b(B)},"onLeave"),onPoint:N,rows:w}),x&&a("div",{className:"cs-opt-aside",children:x}),S]}),a("div",{className:"cs-opt-foot",children:Zk(w,!!u,!l).map(([B,z])=>f("span",{children:[a("kbd",{children:B}),
z]},z))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(B=>B.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(PB,"OptionsBody");function TB({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return f("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(TB,"Title");function tA({ctx:e,studio:t,
onClose:n,tabs:r=Jk}){let[o,i]=R(r[0].id),[l,c]=R(0),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),m=I(null),h=I(null),g=I(!1),b=I(!1),y=I(null),x=r.find(C=>C.id===o),S=d.at(-1);_(()=>{let C=m.current,
K=C.ownerDocument,B=K.activeElement,z=new K.defaultView.MutationObserver(()=>{let T=K.activeElement;(T===K.body||C.contains(T)&&T.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return z.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{z.disconnect(),B?.focus?.({preventScroll:!0})}},[]),_(()=>m.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((C,K)=>{i(C),c(K),A(!1),m.current?.focus?.({preventScroll:!0})},"pick"),A=s(C=>p(K=>({...K,lit:C})),"setLit"),w=s(C=>p(K=>({...K,screens:C(K.screens)})),"setScreens"),k=s(C=>{let K=!g.
current;p(B=>{let z=C(B.screens);return z===B.screens?B:{screens:z,lit:K}})},"turn"),E=S?{at:S.at,onBack:s(()=>k(C=>C.at(-1)?.key===S.key?C.slice(0,-1):C),"onBack"),setAt:s(C=>w(K=>[...K.slice(0,-1),{
...K.at(-1),at:C}]),"setAt"),view:S}:{at:l,onBack:n,onTab:s(C=>v(MB(r,o,C),Yd),"onTab"),setAt:c,view:x};return a("div",{className:"cs-opt",onClick:s(C=>{C.target===C.currentTarget&&n()},"onClick"),children:f(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:s(C=>{y.current=b.current?C.target:null},"onFocus"),onKeyDown:s(C=>{C.stopPropagation(),
g.current=!1,b.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&h.current?.(C.key,C.target===C.currentTarget)&&(A(!0),C.preventDefault(),C.key.startsWith("Arrow")&&m.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(C=>{C.target.closest(".cs-opt-dlg-slot")||mp(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{b.current=!0},"onPointerDown"),ref:m,role:"dialog",tabIndex:-1,children:[
a(TB,{screens:d}),a(PB,{...E,bar:S?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===Yd?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",
{"aria-selected":C.id===o,onClick:s(()=>v(C.id,0),"onClick"),role:"tab",type:"button",children:C.label},C.id))}),ctx:e,keys:h,lit:u,onHover:s(C=>{let K=m.current?.querySelector("button:focus");K&&!C.contains(
K)&&m.current.focus({preventScroll:!0})},"onHover"),onLeave:s(C=>{let K=C.ownerDocument.activeElement;K===y.current&&C.contains(K)&&m.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>m.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(C=>k(K=>[...K,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:A,studio:t},S?d.map(C=>C.title).join("/"):o)]})})}s(tA,"OptionsMenu");function nA({open:e,
onToggle:t}){return f("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(D,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(nA,"SettingsButton");function Sm({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=I(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
m=u.current?.getBoundingClientRect();p&&p.left<m.left?u.current.scrollLeft-=m.left-p.left:p&&p.right>m.right&&(u.current.scrollLeft+=p.right-m.right)},[d]),f("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[f("div",{className:"cs-top-start",children:[f("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Ot,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:f("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(D,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:m,Badge:h})=>f("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[m,h?a(h,{nav:t}):null]},p))}),f("div",{className:"cs-top-end",children:[i,!i&&c?a(ap,{update:c}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:f("span",{children:[a(D,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(nA,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(Sm,"StudioNav");function rA({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:f(q,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(D,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(st,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(st,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=f("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=f("div",{className:"cs-content",children:[a(Kn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ee(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ee(t.error);l=
"hermretro is not switched on in any profile",c=f("div",{className:"cs-content",children:[a(Kn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:f(q,{onClick:s(()=>F.navigate(Eo),"onClic\
k"),size:"sm",variant:"default",children:[a(D,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),f("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(cg,{command:Dm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:f("div",{className:"cs-stage",style:{display:"contents"},children:[f("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(rA,"NotRunning");function _B(e,t){let n=qe(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(_B,"storedTab");function IB({page:e,shell:t}){let[n,r]=R(()=>_B(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Te(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?f("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(IB,"TabbedPage");function Em({page:e,shell:t}){return Array.isArray(e.tabs)?a(IB,{page:e,shell:t}):a(e.Page,{shell:t})}
s(Em,"PageView");var DB=["failed","running","done"];function oA({reset:e}){return DB.includes(e.phase)&&[a("style",{children:Ld},"style"),a(Ud,{reset:e},"dialog")]}s(oA,"ResetRun");var sA=s(e=>[an[1],Po[1]].includes(e.queryKey[1]),"backendQuery");async function iA(e,t,n){if(!n())return;let r=ue(),o=vh({rescan:!0}),i=s(()=>ut()===o,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:sA,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&sn(r,c.route,
d)&&xl(r,c),"routeCurrent");e.prefetchQuery(ou(l.data)),Ou(e,c,u)}e.invalidateQueries({queryKey:[$],predicate:s(c=>!sA(c)&&c.queryKey[1]!=="player","predicate")})}}s(iA,"refreshStudio");function Cm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?Eu():null}}s(Cm,"pageVisit");function aA({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=Sp(e),o=r.workspace,i=gu(o,r.awaiting),l=pe(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=_h({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Ls.Provider,{value:c.backend==="ok",children:a(wl.Provider,{value:c.canOpenPlayer,children:a(OB,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(aA,"StudioPage");function OB({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=ze(),[l,c]=R(()=>{let Me=qe(e,"page","build");return Cm(um(Me)?Me:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:m,gateway:h,isCurrentGateway:g,status:b,statusKey:y}=n,x=b.isFetching||m.isFetching,S=u==="ok",v=Kp({backend:u,doctor:m,status:b}),A=ut(),w=S?b.data.via_profile??null:null,k=S?!w&&
!!b.data.profile?.is_studio:null;ce(()=>{k!==null&&Ah(A,k)},[A,k]);let E=I(null);(E.current===null||b.data&&!b.isFetching)&&(E.current=M1(b.data));let N=Nk(E.current),C=N.find(Me=>Me.id===d)??N[0],K=C.
id,B=pe(()=>K===d&&l.workspace===t.workspace?l:Cm(K,l.visit+1,t.workspace),[K,d,l,t.workspace]);ce(()=>{S&&B!==l&&c(Me=>Me===l?B:Me)},[S,B,l]);let{buildSelection:z,buildPending:T,buildPlayer:P,visit:M}=B,
U=De(Me=>{c(ot=>ot.page==="build"&&ot.visit===M?Me(ot):ot)},[M]),G=De(Me=>{U(ot=>ot.buildSelection===Me?ot:{...ot,buildSelection:Me})},[U]),O=s(Me=>{U(ot=>({...ot,buildPending:Me(ot.buildPending)}))},
"changeBuildPending"),j=!!b.data?.hardware_enabled,H=S&&(!!(m.data||m.verified)||m.isError),[W,le]=R(null),Y=I(null),V=!!W&&W.session===o.data?.session&&W.installation===o.data.installation&&W.owner===
o.binding?.owner&&W.revision===o.binding.revision,ne=Qo(o.data)&&(!o.buildReady||V)||V&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{W&&(!V||!ne)&&le(null)},[W,V,ne]);
let Z=ne||o.state!=="ready"&&!o.buildReady&&!o.reconciling,ee=V?"emulator":"build",ge=v.find(Me=>Me.id==="toolchain"),de=S&&ge?.state==="todo",L=o.state==="ready"&&S,X=vp({ctx:e,enabled:L,polling:L&&de}),
oe=fp({ctx:e,installing:X.starting||X.busy,installError:X.updateBlock,confirmInstallIdle:X.confirmIdle,running:L,status:b}),Ke=Io(S?Lt:null);Rp({doctor:m,install:X,setPolling:r,studioActive:L,toolchainStep:ge});
let Se=s((Me,ot=null)=>{if(!N.some(Fr=>Fr.id===Me))return;let Ao=s(()=>{c(Fr=>Me===Fr.page&&ot===null?Fr:Cm(Me,Fr.visit+1,t.workspace,ot)),Te(e,"page",Me)},"visitPage");P&&(Me!==d||ot!==null)?P.leave(
Ao):Ao()},"go"),fe=I(Se);fe.current=Se,_(()=>Ih((Me,ot)=>fe.current(Me,ot)),[]);let he=I(null);ce(()=>{if(!o.arrived)return;let Me="buildHandoff:"+o.data.installation,ot=o.data.session;he.current===Me+
ot||qe(e,Me)===ot||(he.current=Me+ot,Te(e,Vr(t,"buildSelected"),"new"),Te(e,Me,ot),fe.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let xe=s(()=>iA(i,b,g),"refresh"),ie=Au(
{backend:u,canOpenPlayer:p,status:b,statusKey:y,page:K,buildPlayer:P}),{pageLive:ae,frameRef:Ne,readMetadata:Qe,retainingBuild:Ue,actionsReady:_e,canUseBackend:te,canHandoff:we,canMovePlayer:je}=ie,[Oe,
Ge]=R(!1),rt=String(re(xn).id),At=!Z&&Oe,me=qd(e),wt=no(e,{options:!0,softwareOnly:!0,visible:At}),Ce=zu({...ie,returning:o.returning,canOpenPlayer:p,ctx:e,gated:Z,go:Se,isCurrentGateway:g,optionsOpen:Oe,
page:K,running:S}),se=Ue||!S&&Ce.playerVisible,Je={ambientStudio:!!k,draftFocus:Y,preparing:ne?o.data:null,setupModel:o.setupModel,ctx:ne||K==="build"?t:e,page:K,go:Se,refresh:xe,refreshing:x,backend:u,
doctor:m,gateway:h,status:b,viaProfile:w,install:X,pluginUpdate:oe,hardwareOn:j,buildSelection:z,buildPending:T,buildPlayer:P,retainingBuild:Ue,changeBuildPending:O,selectBuild:G,games:Ce.shelf,gameList:Ce.
gameList,libraryError:Ce.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Ce.play,player:{game:Ce.game,gameError:Ce.gameError,query:Ce.player,focused:Ce.
bridge.focused,rebuilt:Ce.rebuilt,capturesOpen:Ce.capturesOpen,ask:Ce.ask,fullScreen:s(()=>{Ce.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Ce.setDismissed(Ce.currentBuild),
"later"),reload:s(()=>Ce.setEmu(Me=>({id:Ce.game.id,reload:Me.reload+1})),"reload"),refresh:s(()=>{xe(),Ce.setEmu(Me=>({id:Me.id,reload:Me.reload+1}))},"refresh"),toggleCaptures:s(()=>Ce.setCapturesOpen(
Me=>!Me),"toggleCaptures")}},Ze=!Z&&(S||se),Be=pe(()=>({key:ie.playerTarget,actionsReady:_e,canUseBackend:te}),[ie.playerTarget,_e,te]),Xe=S?null:a(rA,{backend:u,gateway:h,onRefresh:xe,refreshing:x,status:b},
"off"),Fe=Ze?a(fr.Provider,{value:Be,children:a(Em,{page:C,shell:Je},K==="build"?K+t.workspace:K)},"page"):ne?V?a(hp,{flow:o,ctx:e},o.data.session):a(Em,{page:um("build"),shell:Je},"draft"):Z?a(kp,{flow:o,
ctx:e},"first-run"):Xe,Ie=ne?V?"flush":"build":Z?"cs-fr-pad":Ze?C.pad??null:null,gn=L&&H&&!Z?v.find(Me=>!Me.complete):null,wi=Ze&&C.OverPlayer?a(C.OverPlayer,{shell:Je},"over"):null,vi=Ce.showPlayerStage||
Ce.frameKey?ae?a(Rn,{ctx:e,frameKey:Ce.frameKey,frameRef:Ne,game:Ce.game,gameError:Ce.gameError,onLoad:Ce.onFrameLoad,player:Ce.player,ready:Ce.bridge.frame.ready,stageRef:Ce.stageRef,visible:Ce.playerVisible,
over:wi},"player"):Ce.onEmulator?a(pr,{onBring:s(()=>Ft("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${At?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:f("div",{className:"cs-page","data-page":ne?ee:K,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-herme\
s":`url("${Lk.hermes}")`,"--cs-cart":Ke?`url("${Ke.cart}")`:void 0},children:[a(gd,{},"style"),!Z&&a(up,{update:oe},"update-dialog"),a(oA,{reset:me},"reset-run"),ne?a(Sm,{pages:N.filter(Me=>["build","\
games","emulator"].includes(Me.id)),nav:{page:ee},progress:a(Ql,{flow:o,onBuild:V?()=>le(null):null},o.data.operation),onGo:s(Me=>le(Me==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):Z?null:a(Sm,{nav:{page:K,playing:!!(vi&&Ce.game&&Ce.player.data?.url)},onGo:s(Me=>{Ge(!1),Se(Me)},"onGo"),onRefresh:xe,progress:o.
buildReady?a(Ql,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Oe&&m.verified&&m.refetch(),Ge(Me=>!Me)},"toggle"),menu:Oe?a(tA,{ctx:t,onClose:s(()=>Ge(!1),"onClose"),studio:{games:Ce.gameList,
read:Qe,ready:_e,scope:ie.metadataScope,status:b.data,statusKey:y,reset:me,deviceSetup:wt}},rt):null},pages:N,update:oe,viaProfile:w},"nav"),f("div",{className:Ie?`cs-pad ${Ie}`:"cs-pad",inert:At||void 0,
children:[a(qk,{ctx:e},"background"),gn?a(Np,{step:gn},"repair"):null,a(Vp.Provider,{value:E.current,children:Fe}),Z?null:vi,!Z&&Ie&&we&&Ce.selected&&C.BelowPlayer?a(C.BelowPlayer,{shell:Je,canMovePlayer:je},
"side"):null,!Z&&se?Xe:null,Ie?null:a(dg,{ctx:e},"foot")]},"pad")]})})}s(OB,"StudioContents");var jie={id:$,name:"hermretro",register(e){Th(e),Rk(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(Ok,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Rm,data:{
path:ys},render:s(()=>a(aA,{ctx:e}),"render")},{id:"nav",area:Pm,order:60,data:{codicon:"game",label:"HermRetro",path:ys}},{id:"open",area:Nm,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(ys),"run")}}])}};export{jie as default};
