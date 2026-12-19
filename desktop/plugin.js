/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 7002c87700a42e24143babb33b24d564f688b02a465337dc4f0c6bb038632378
 * body: sha256 53c9899b74594795be75763a2f89bc4665a14a9b24fc424a43a783c57e0d1c88
 */
var BA=Object.defineProperty;var s=(e,t)=>BA(e,"name",{value:t,configurable:!0});import{atom as ye,Button as U,Codicon as O,CopyButton as al,Dialog as vt,DialogContent as wt,DialogFooter as Dt,DialogHeader as gt,DialogTitle as bt,host as F,Input as ll,ListRow as Fm,MessageTextContent as Ni,
PALETTE_AREA as zm,randomUuid as tr,ROUTES_AREA as Um,SandboxedFrame as jm,ScrollArea as cM,SegmentedControl as qm,SIDEBAR_NAV_AREA as Wm,Tip as Ot,ToolsetConfigPanel as $m,useQuery as we,useQueryClient as We,
useTheme as Hm,useValue as re}from"@hermes/plugin-sdk";import{createContext as Bt,createElement as uM,memo as zr,useCallback as Le,useContext as tt,useEffect as _,useId as cl,useLayoutEffect as ce,useMemo as fe,
useRef as D,useState as R,useSyncExternalStore as Ym}from"react";import{Fragment as Ve,jsx as a,jsxs as m}from"react/jsx-runtime";var $="hermretro",ys="/hermretro",Mt="demo",Eo={id:Mt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},ke="hermretro",Vm=`hermes plugins enable ${$}`,Qm=`/settings?tab=plugins&agent=${$}&profi\
le=${ke}`,Co=`/capabilities?tab=plugins&plugin=${$}`,Re="HermRetro";function Ur(e="accounts",t=ke,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(Ur,"providerSettings");function MA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(MA,"createEv\
ents");var Ri=MA(),vs=s((e,t)=>Ri.on(e,t),"on"),nr=s((e,t)=>Ri.emit(e,t),"emit");function xn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(xn,"createRegistration");var Ae=Object.freeze({asset:`plugin.${$}.asset`,asset_info:`plugin.${$}.asset_info`,asset_restore:`plugin.${$}.asset_restore`,assets:`plugin.${$}.assets`,benchmark:`plugin.${$}.benchmark`,benchmark_batch_delete:`\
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
ugin.${$}.status`,studio_profile:`plugin.${$}.studio_profile`}),Jm=Ae.asset,Xm=Ae.asset_info,Zm=Ae.asset_restore,eh=Ae.assets,th=Ae.benchmark,nh=Ae.benchmark_batch_delete,rh=Ae.benchmark_compare,oh=Ae.
benchmark_cover,sh=Ae.benchmark_export,ih=Ae.benchmark_keep,ah=Ae.benchmark_lineup_delete,lh=Ae.benchmark_lineup_save,ch=Ae.benchmark_play,dh=Ae.benchmark_prompt_delete,uh=Ae.benchmark_prompt_save,ph=Ae.
benchmark_rate,fh=Ae.benchmark_run,dl=Ae.benchmark_run_start,mh=Ae.benchmark_run_stop,hh=Ae.benchmark_runs,gh=Ae.benchmark_setup_save,bh=Ae.benchmark_timeline,ru=Ae.benchmark_transcript,ou=Ae.build,xh=Ae.
build_restore,yh=Ae.builds,vh=Ae.capture_image,wh=Ae.captures,ws=Ae.device_install,su=Ae.device_software,Bi=Ae.doctor,Fn=Ae.first_run,kh=Ae.game_build_status,Ah=Ae.game_check_updates,Ko=Ae.game_contributions,
Mi=Ae.game_delete,ks=Ae.game_go_back,Sh=Ae.game_image,rr=Ae.game_inspect,Gt=Ae.game_install,iu=Ae.game_jobs,No=Ae.game_share,or=Ae.game_share_setup,Eh=Ae.game_thumb,Pi=Ae.game_update,xM=Ae.game_updates,
Ch=Ae.games,Nn=Ae.install,Kh=Ae.page_art,zn=Ae.player,ul=Ae.plugin_setting,pl=Ae.presentations,Nh=Ae.recorder,Rh=Ae.releases,Ti=Ae.remove_tools,Bh=Ae.reset,au=Ae.reset_plan,Mh=Ae.skins_folder,Ct=Ae.status,
fl=Ae.studio_profile;var PA=xn(),Ro,TA=0,ml,ut=ye(0),Bo=ye(0),As=new Map,sr=new Map;function Ph(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(Ph,"newDiscovery");function Ss(){try{
return F.state.profile?.get?.()??null}catch{return null}}s(Ss,"activeProfile");var sn=s(()=>F.activeConnectionId?.()??F.state.connectionId?.get()??null,"ambientConnection");function de(){let e=sn(),t=Ss();
if(Ro?.connectionId!==e||Ro?.profile!==t){let n=Ro,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?As.set(n.key,o):As.delete(n.key)}Ro=
{connectionId:e,profile:t,key:r,id:++TA,stamp:Symbol(),discovery:Ph(As.get(r))},n&&ml?.(n)}return Ro}s(de,"routingVisit");var yn={get:de,listen(e){let t=F.state.connectionId?.listen?.(e),n=F.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function Th(e,t){ml=t;let n=PA(e,()=>{let r=Ro;Ro=void 0,ml=void 0,As.clear();for(let{pending:o}of sr.values())for(let i of o)i();sr.clear(),r&&t(r)});n.add(F.state.
connectionId?.listen?.(de)),n.add(F.state.profile?.listen?.(de))}s(Th,"watchRouting");var mt=s(()=>de().discovery,"currentRouting");function _h({owner:e=de(),rescan:t=!1}={}){if(e!==de())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Ph(null,t?0:r,n),ml?.(e),e.discovery}s(_h,"forgetRoute");var lu=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),hl=s((e,t)=>lu(t?.connectionId??
e.connectionId,ct(t)??e.profile),"targetRouteKey"),gl=s((e,t)=>(sr.get(e)?.deletedAt??0)>t,"deletedAfter"),an=s((e,t,n=0)=>!gl(hl(e,t),n),"routeStillPresent");async function _i(e,t,n={},r,o=ut.get()){
let i=hl(e,t),l=s(()=>!gl(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=sr.get(i)??{deletedAt:0,pending:new Set};sr.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let f={...n,sync:!1},h=xt(t,Ct,f,r);p=await Promise.race([h,d])}catch(f){if(l())throw f}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&sr.get(i)===c&&sr.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(_i,"readRouteStatus");function xt(e,t,n,r,o){return e?o!==void 0?F.requestProfile(e,t,n,r,o):r===void 0?F.requestProfile(e,t,n):F.requestProfile(e,t,n,r):r===void 0?F.request(
t,n):F.request(t,n,r)}s(xt,"requestRoute");function Ih(e,t){let n=de(),r=lu(t?.connectionId??e.connectionId,ct(t)??ke),o=sr.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=ut.get()+1,sr.set(r,o);let i=s(
(c,d)=>c?.route&&lu(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of As)i(d)&&As.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();ut.set(o.deletedAt)}s(Ih,"forgetDeletedStudio");var Un=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Dh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Bo.set(Bo.get()+1))}s(Dh,"setAmbientStudio");function pt(){let{selection:e,ambientStudio:t}=mt();
return e?.profile===ke?e:t||Ss()===ke?{route:null,profile:null}:null}s(pt,"studioTarget");var Pt=s(()=>pt()?.route?.connectionId??sn(),"studioConnection"),Oh=3e4;function ct(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(ct,"routeProfile");async function _A(e,t){if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")return[];let n=await F.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(ct(o)===ke)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(_A,"profileRoutes");async function*Gh(e,t,n){
let r=ut.get(),o=new Set;for(;t();){let i=ut.get(),l=await _A(e,t),c=n?l.filter(d=>ct(d)===ke):l.filter(d=>(d?.profile??ct(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=hl(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:f}=await _i(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;f()&&h&&(yield{
data:p,route:d,profile:ct(d),stillPresent:f,revision:r})}catch{}if(n&&!gl(u,r))return}}if(!c.some(d=>gl(hl(e,d),i)))return}}s(Gh,"probeRoutes");async function cu(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=cu(e),"resume")}}s(cu,"nextCandidate");function Lh(e,t){return cu(Gh(e,t,!1))}s(Lh,"findRoute");function Fh(e,t){return cu(Gh(e,t,!0))}s(Fh,"readStudioRoute");var bl=ye(0),xl=s(()=>bl.set(bl.get()+1),"toolsChanged"),Mo=15e4;function Po(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||ct(e.route)===ke))}s(Po,"verifiedStudio");function zh(e){if(!Po(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?ke:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===de()&&r===ut.get()&&d===mt(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>xt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await _i(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let f={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:f}}}}}s(zh,"returningStudio");var kl=Bt(()=>!0);function Ee(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ee,"describeRequestError");var Uh=ye(
null);function qh(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Ss(),connectionId:sn()}}s(qh,"backendTarget");async function du(e,t,n,r,o=null,i=null){let l=qh(
o,i);return t===Ct?{...await _i(e,o,n,r),profile:i,target:l}:{data:await xt(o,t,n,r),profile:i,target:l}}s(du,"requestBackend");function Zt(e,t={},n){let r=de(),o=r.discovery;return Wh(r,o,()=>mt()===
o,e,t,n)}s(Zt,"callBackend");function jh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(jh,"keepFallbackProbe");async function IA(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<Oh)return;t.scannedAt=Date.now(),jh(t,Lh(e,()=>mt()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){jh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(IA,"discoverFallback");async function Wh(e,t,n,r,o,i){let l=t.selection;if(l?.profile===ke)try{return await du(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ee(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await du(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===Ct&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ee(d).notLoaded||!n()||!t.selection?.route&&(await IA(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await du(e,r,o,i,u.route,u.profile)}catch(p){throw Ee(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s(Wh,"callDiscoveredBackend");async function DA(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await Wh(e,t,n,Ct,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==ke){let u=t.adoption??=
{first:Fh(e,()=>mt()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==ke&&(t.scan=null,t.selection={route:p.route,profile:ke}),t.selection.route===p.route))return{data:{...p.data,via_profile:ke,doctorTarget:qh(p.route,ke)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(DA,"fetchStatus");var ln=[$,"status"],To=[$,"doctor"],OA=xn(),yl;
function uu(e,t){return!t?.doctorTarget||an(e,t.doctorTarget.route,t.routeRevision)}s(uu,"statusTargetPresent");function vl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(vl,"statusMatchesSelection");function $h(e){Th(e,n=>{yl?.cancelQueries(
{queryKey:ln,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),OA(e,()=>{yl=void 0}).add(ut.listen(()=>{yl?.invalidateQueries({queryKey:ln,predicate:s(({queryKey:n,state:r})=>!uu(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s($h,"startBackend");function wl({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(wl,"\
cancelQuery");async function GA(e,t,n,r){let o=de();if(o.profile!==t||o.connectionId!==n)return wl(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>mt()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await DA(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(GA,"fetchStatusForQuery");async function _o(e,t,n){
if(!t())return wl(e),null;try{let r=await n();return t()?r:null}finally{t()||wl(e)}}s(_o,"fetchWhileCurrent");async function LA(e,t){if(e?.route)return F.requestProfile(e.route,Bi,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return _o(t,()=>e.profile===Ss()&&e.connectionId===sn(),()=>F.request(Bi,{},6e4))}s(LA,"fetchDoctor");function pu(e,t=Ss()){let n=e?.doctorTarget;return{queryKey:[
...To,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>LA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(pu,"doctorQueryOptions");function FA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:ln}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(FA,"lastStatus");function Hh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=We();_(()=>{yl=l},[l]);let c=re(F.state.gateway);re(F.state.connectionId??Uh),re(F.state.
profile??Uh),re(ut);let d=de(),{connectionId:u,profile:p}=d,f=re(F.state.focusedSessionId),h=c==="open",g=s(()=>d===de(),"isCurrentGateway"),x=[...ln,f??null,p,u];o&&x.push(o.key);let y=we({queryKey:x,
queryFn:s(P=>GA(P,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(P=>e?4e3:o&&P.state?.data?.ok&&!P.state.error?Mo:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>FA(l,p,u,o),"placeholderD\
ata"),retry:!1}),b=y.data,S=!!b?.ok,v=b?.doctorTarget,A=s(()=>g()&&n&&h&&S&&!y.isError&&uu(d,b)&&(!v||vl(d,v)&&(b.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),k=!!(v&&uu(d,b)&&(v.route||v.connectionId===
u&&v.profile===p)),w=o&&k&&S&&!y.isError&&!b.restart_needed&&b.engine?.present&&b.engine.verified&&b.engine.identity?o.operation:null,E=pu(y.data,p),K=l.getQueryState?.(E.queryKey),C=K?.status==="erro\
r"||K?.data&&(!K.data.ok||K.data.missing_required?.length!==0),M={...we({...E,enabled:n&&r&&(!w||t||!!C)&&h&&S&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:w},
z="checking";return h?i?z="checking":y.isError?z=Ee(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?z="error":S&&(!o||k&&vl(d,v))&&(z="ok"):z="offline",{backend:z,canOpenPlayer:A,connected:h,
doctor:M,gateway:c,isCurrentGateway:g,status:y,statusKey:x}}s(Hh,"useBackend");async function Lt(e,t={},n){let r=mt().selection?.route;return xt(r,e,t,n)}s(Lt,"callStudio");function Al(e,t){let n=de();
return r=>n!==de()||!t()?(wl(r),null):Lt(zn,{id:e},3e4)}s(Al,"studioPlayerRequest");async function fu(e=Lt,{catalog:t=!1}={}){let n=await e(Ch,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(fu,"readGamesShelf");async function ve(e,t={},n,r){let o=pt();if(!o)throw new Un;return xt(o.route,e,t,n,r)}s(
ve,"callStudioOnly");function nt(e,t){let{message:n,notLoaded:r}=Ee(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(nt,"studioEr\
ror");function ze(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(ze,"stored");function Be(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Be,"remember");var Ii=null;function Yh(e){return Ii=e,()=>{Ii===e&&(Ii=null)}}s(Yh,"lendGo");async function hu(e,t){try{return await F.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(hu,"insertText");
async function zA(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await hu(t,n))return!0}return!1}s(zA,"insertWhenMount\
ed");var mu=s(()=>F.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function UA(e,t,{fresh:n=!1,target:r=pt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);F.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await hu(null,t)){mu();return}if(!o())return;let c=F.state.focusedSessionId.get();if(c&&await hu(c,t)){mu();return}}if(!o())
return;if(typeof F.newChat=="function")try{if(await(i?F.newChat(r.chatRoute??i):F.newChat()),await zA(e,"new",t,o)){mu();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
F.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(UA,"\
sendPromptToChat");var jt=s(e=>!!e&&e.id!==Mt&&e.source!==!0,"chatless");function en(e,t,n=null,r=()=>!0){if(r()){if(t.id===Mt)return n?UA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!jt(t)){if(n&&nr("g\
ames.chatPromptRequested",{game:t,prompt:n}),Ii){Ii("build",t.id);return}Be(e,"page","build")&&Be(e,"buildSelected",t.id),F.navigate(ys)}}}s(en,"openGameChat");var ir=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],ar=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function lr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...ir,["ultra","Ultra","Maximum reasoning"]]:ir).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(lr,"effort\
Levels");var Io=s(e=>ir.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function kt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(kt,"modelName");
var Es=s(e=>{let{name:t,tags:n}=kt(e);return[t,...n].join(" ")},"modelTitle"),gu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function jr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(jr,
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},qA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},WA=new Map(Object.entries(qA).flatMap(([e,t])=>t.map(n=>[n,e]))),Vh=s(e=>jA[WA.get(String(e??"").toLowerCase())]??null,"providerBrand");var $A=[`${$}-session`,"page-art"];function Do(e=null){let{data:t}=we({queryKey:$A,queryFn:s(()=>e(Kh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Do,"usePageArt");function Qh(e){let t=Do()?.logos,n=Vh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Qh,"useProvider\
Logo");function cn({slug:e,letters:t,className:n,fallback:r}){let o=Qh(e),i=Hm().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(cn,"ProviderMark");var Oo="*starred",cr=s((e,t)=>`${e}:${t}`,"starKey");function Jh(e,t,n,r){return fe(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||kt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Oo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(cr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(Jh,"useModelRows");function Xh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Oo,"Starred",a(O,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(cn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
O,{name:"add",size:14})}):null]})}s(Xh,"ProviderRail");function HA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=kt(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(O,{name:"check",size:11}):null}):null,a(cn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(O,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(O,{name:i?"star-full":"star-empty",size:12})})]})}s(HA,"ModelRow");function Zh({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:f,onStar:h,empty:g,withProvider:x}){let y=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(b=>i(b.target.value),"onChange"),onKeyDown:s(b=>{b.key==="Ente\
r"&&y&&!(u&&!c(y))&&(b.preventDefault(),f(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(b=>b.rows.length)?e.flatMap(b=>[b.name?a("div",{className:"cs-b-mp-group",children:b.name},`g:${b.name}`):null,...b.rows.map(S=>a(HA,{closed:u&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:f,onStar:h,row:S,starred:p.has(cr(S.provider,S.model)),withProvider:x},cr(S.provider,S.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(Zh,"ModelList");
var Cs=s(e=>()=>{e(),F.navigate?.(Ur("accounts",void 0,Pt()))},"connectProvider");function Di(e){let[t,n]=R(()=>{let o=ze(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Be(e,"buildModelStars",[...i])},
"toggle")]}s(Di,"useModelStars");function Oi(e,t,n=null){let[r,o]=R(null),[i,l]=R(""),c=r===Oo||e.find(f=>f.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=Jh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(f=>{o(f),l("")},"openTab"),query:i,setQuery:l}}s(Oi,"useModelBrowse");function YA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Oo)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(YA,"listHead");function VA({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Oo?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(VA,"\
listEmpty");function Gi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:f,known:h,narrow:g=!1,many:x=!1,full:y=!1}){let{
activeTab:b,groups:S,needle:v,openTab:A,query:k,setQuery:w}=e,E=t.find(K=>K.slug===b)??null;return[a(Xh,{marks:n,onConnect:d,onTab:A,providers:t,tab:v?null:b},"rail"),a(Zh,{empty:VA(e,p,f,h),full:y,groups:S,
head:YA(e,E,g,u),many:x,marks:n,onChoose:c,onStar:s(K=>o(cr(K.provider,K.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&b===Oo},"list")]}s(
Gi,"ModelBrowser");var eg=5e3,tg="modelCatalogs",QA=4,bu=new Map,xu=null,Li=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),Sl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),yu=s((e,t)=>Sl(e).find(n=>n?.slug===
t.slug),"rowOf");function vu(e){xu=e??null,bu.clear()}s(vu,"keepCatalogs");function ng(){let e=ze(xu,tg);return Array.isArray(e)?e.filter(Array.isArray):[]}s(ng,"saved");var rg=s(e=>bu.get(e)??{providers:ng().
find(([t])=>t===e)?.[1]},"settledOn");function og(e,t){let n=Li(e),r=Li(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(og,"keepListed");function JA(e,t){let n=rg(e),r=Sl(t).map(o=>o.total_models>Li(o).length?og(yu(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));bu.set(e,{providers:r}),Be(xu,tg,[...ng().filter(([o])=>o!==e).slice(1-QA),[e,r]])}s(JA,"settle");var XA=s((e,t)=>Sl(
t).length?{...t,providers:t.providers.map(n=>og(yu(e,n),n))}:t,"keepModels"),ZA=s((e,t)=>Sl(t).some(n=>Li(yu(e,n)).some(r=>!Li(n).includes(r))),"leavesOut");function Fi(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:rg(c),since:null},f=await r(),h=p.since!==null,
g=h&&d-p.since<eg;return h&&!g&&!ZA(p.first,f)?(i?.promise===l&&o()&&JA(c,f),{answer:f,source:c,since:null}):{answer:XA(p.answer,f),latest:f,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
f}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?eg:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(Fi,"catalogRead");var El=new Set(["openai-codex","openai-api"]),qr=s((e,t)=>El.has(e)&&t?.fast===!0,"hasFastMode"),Ks=s((e,t)=>({model:t.model,provider:t.provider,...e&&!qr(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function Cl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(Cl,"confirmedProvider");function wu(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=Cl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(wu,"allowedDraft");function ku(e,t){if(!pt()||!e?.latest()||e.owner!==de()||e.source!==Pt()||e.revision!==ut.get()||e.studio!==Bo.get()||!wu(e,t))throw new Error("Choose \
an available studio model.")}s(ku,"requireDraftRoute");function zi(e,t){let n=D(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(zi,"useModelReturn");var Au=0,sg=ye(0);function Su(e,t){let n=fe(()=>ye(++Au),
[e,t]);return zi(!0,()=>n.set(++Au)),ce(()=>()=>n.set(++Au),[n]),n}s(Su,"useDraftCatalogVisit");function Go(e,t=!0,n=sg){let r=re(yn),o=re(F.state.gateway),i=re(ut),l=re(Bo),c=pt(),d=Pt(),u=We(),p=re(
n),f=[$,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&Pt()===d&&de()===r&&ut.get()===i&&Bo.get()===l,"current"),x=Fi(u,f,()=>d,()=>ve("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(A=>_o(A,g,x.queryFn),"queryFn"),b=we({...x,select:e?x.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});zi(h&&
n===sg,()=>b.refetch?.({cancelRefetch:!1}));let S=u.getQueryState?.(f)?.dataUpdateCount,v=fe(()=>{if(e)return b.data;if(b.isError||b.isPending||!b.data||!c)return null;let A=s((w,E)=>({...w,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let K=u.getQueryState?.(f);return!u.getQueryState||K?.status==="success"&&K.fetchStatus==="idle"&&!K.isInvalidated&&K.dataUpdateCount===E},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:f,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:f,queryFn:y,staleTime:0,retry:!1});let w=u.getQueryState(f);return!g()||!w?.
data?null:A(w.data.latest??w.data.answer,w.dataUpdateCount)},"afterInstall");return{...A(b.data,S),afterInstall:k}},[e,b.data,b.isError,b.isPending,c,r,i,l,d,S,n,p]);return{...b,data:v}}s(Go,"useModel\
Options");var ag="buildModel",Eu=ye({saves:0,unsaved:null});function Kl(e){let t=ze(e,ag);return t&&typeof t=="object"?t:{}}s(Kl,"savedDraftModel");function Nl(e,t){Eu.set({saves:Eu.get().saves+1,unsaved:Be(e,ag,
t)?null:t})}s(Nl,"saveDraftModel");var eS=s((e,t)=>!e||!ar(e)&&lr(e).some(([n])=>n===t),"effortAllowed");function ig({effort:e,...t},n){return e&&eS(n,e)?{...t,effort:e}:t}s(ig,"withEffort");var Lo=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Ui=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Cu=s((e,t,n)=>Ui(e,t)?.capabilities?.[n]??null,"modelCaps"),ji=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Rl(e,t){let{unsaved:n}=re(Eu),r=Go(null,t,e.modelVisit),o=n??Kl(e),i=o.provider||o.model?o:r.data,l=wu(r.data,i)?i:null,c=Lo(r.data),d=Cu(c,l?.provider,
l?.model),u=ig({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(f=>{(f.effort??"")!==(u.effort??"")&&!ji(f,r)||Nl(e,ig(f,Cu(c,f.provider,f.model)))},"update"),r]}s(Rl,"useDraftPick");
function Bl(e){let[t,n,r]=Rl(e,!0),o=fe(()=>Lo(r.data),[r.data]),i=Ui(o,t.provider)?.slug??t.provider,l=Cu(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:qr(i,l),effortOpen:ji(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...Ks(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(Bl,"useNewChatModel");var lg="buildStartWith",Wr=ye(!1),Ku=null,cg=null;function Nu(e){cg=e}s(Nu,"setStartPlanListener");function Ru(e){Ku=e??null;try{Wr.set(Ku?.storage?.get(lg,null)==="plan")}catch{}}s(Ru,"restoreStartPl\
an");function Bu(){let e=s(t=>{Wr.set(t),Be(Ku,lg,t?"plan":"build"),cg?.(t)},"choose");return[re(Wr),e]}s(Bu,"useStartPlan");async function qi(e,t){let n=await e(kh,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(qi,"readGameBuildStatus");async function dr(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Lt(vh,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:nt(n,"save screenshots")}}}s(dr,"saveCapture");function tS(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(tS,"annotationText");async function Wi(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let{path:o,failure:i}=await dr(t,typeof n.image=="string"?n.image:"");r()&&(await en(e,t,tS(t,n,o),r),i&&F.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(Wi,"annotateGame");async function $i(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await dr(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await en(e,t,c,r),l&&F.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s($i,"askAboutGame");var qt=ye(null),Ns=new Set,Hi=new Map;function Ml(e,t=()=>{}){let n=[...Ns].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(Ml,"afterSaves");var Ft=s((e,t=()=>{})=>{if(qt.get()!==e&&!Hi.has(e)){let n=s(o=>()=>{Hi.delete(e),o()},
"settled"),r=Ml(n(()=>qt.set(e)),n(t));r&&Hi.set(e,r)}},"claimLive"),vn=s(e=>{Hi.get(e)?.(),Hi.delete(e),qt.get()===e&&qt.set(null)},"releaseLive"),Rs=s((e,t)=>qt.get()===e?Ml(t):t(),"leaveLive");var nS=ye(null),Tl="emulatorGame";function dg(e){let t=ze(e,Tl);return typeof t=="string"&&t?t:null}s(dg,"pickedGame");function ug({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=D(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ce(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(ug,"useMountedGame");function Yi(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Yi,"playerBackend");var Pl=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Mu({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=We(),c=D(null),d=D(!1),u=D(null),p=de(),f=mt().selection,h=Yi(p,f),g=n.data?.routeRevision??0,x=e==="ok",y=x&&t()&&an(p,h.route,g),b=x||e==="checking",S=c.current,v=S&&an(S.owner,S.route,S.revision),
A=v&&S.key===h.key,k=A||v&&S.owner===p&&S.connection===h.connection&&!!S.route!=!!h.route,w=v&&(b&&S.owner===p||(f?.route?A:p.connectionId===S.owner.connectionId&&(S.route||p.profile===S.owner.profile))),
E=y?{...h,owner:p,revision:g,frameKey:k?S.frameKey:JSON.stringify([h.key,g]),token:A?S.token:{}}:(b||e==="failed")&&w?S:null,K=y;ce(()=>(c.current=E,d.current=K,()=>{d.current=!1}),[E,K]);let C=re(qt),
N=C==="page",M=D(null),z=re(i?.mountedGame??nS),P=!K&&!!(E&&N&&M.current),B=!K&&!!(E&&o==="build"&&i&&(z||u.current===i));ce(()=>{u.current=B?i:null},[B,i]);let T=s(()=>!!(E&&p===de()&&c.current?.token===
E.token&&an(E.owner,E.route,E.revision)),"stillCurrent"),G=s(()=>Yi(p,mt().selection).key===E.key,"onServingBackend"),L=D(null);ce(()=>{L.current=()=>d.current&&T()&&t()&&G()});let I=E?.token,j=Le(()=>!!(I&&
p===de()&&I===c.current?.token&&L.current?.()),[p,I]),W=s(()=>{if(!T()||!Pl(E,c.current))return!1;let V=F.state.focusedSessionId.get()??null,Q=l.getQueryData([...ln,V,p.profile,p.connectionId,...r.slice(
5)]);return Q?.routeVisit!==p.stamp||Pl(E,Yi(p,Q.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:N,frameRef:M,buildFrame:z,retainingEmulator:P,retainingBuild:B,canUseBackend:j,actionsReady:K,
canMovePlayer:s(()=>W()&&Pl(E,Yi(p,mt().selection)),"canMovePlayer"),readMetadata:s((V,Q)=>_o(V,W,()=>Q((oe,te)=>{let Z=Yi(p,mt().selection),he=Pl(E,Z)?Z.route:E.route;return xt(he,oe,te)})),"readMeta\
data"),canHandoff:!!(E&&h.key===E.key),playerTarget:E?.frameKey??"null",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}s(Mu,"usePlayerContinuity");var ur=ye({});function Pu({gameId:e,...t}){ur.set({...ur.get(),[e]:t})}s(Pu,"notePresented");function pg(e=null,t=void 0){let n=ye(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ve(
pl,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ee(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:ur.get(),since:n,
capture:o,startedChat:e}}s(pg,"selectionState");async function _l(e,t){let n=pg(e,t);return await n.capture(),n}s(_l,"playerSelection");function Tu(){let e=ye(pg()),t=ye(null),n=null,r=s(i=>Rs(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?_l():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(Tu,"createBuildPlayerVisit");var At=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Wt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),MT=Object.freeze(["full","screen","device"]),PT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Fo=160,Rn=144,fg=850/1440,mg=.621177;var $r=Object.freeze(["fit",2,3,4]),Il=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),rS=s(e=>({width:Fo*e,height:Rn*e}),"screenAt"),oS=s(e=>{let t=Fo*e/mg;return{width:t,height:t/fg}},"deviceAt");function sS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(sS,"largestStep");function hg(e,t,n){let r=e==="device"?oS:rS,o=sS(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:$r.filter(l=>l==="fit"||l<=o)}}s(hg,"playerSize");var xg="inlinePlayer",gg={view:"screen",scale:"fit",finish:"",panel:!1},_u=ye(null);function yg(e){let t={...gg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:$r.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:gg.finish,panel:t.panel===!0}}s(yg,"clean");var bg=s(e=>_u.get()??yg(e.storage.get(xg,null)),"current");function Vi(e){
let t=re(_u)??bg(e),n=Le(r=>{let o=yg({...bg(e),...r});e.storage.set(xg,o),_u.set(o)},[]);return[t,n]}s(Vi,"usePlayerPrefs");var Dl=new Map,Qi;function iS(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Qi??=new IntersectionObserver(n=>{for(let r of n)Dl.get(r.target)?.(r.isIntersecting)}),Dl.set(e,t),Qi.
observe(e),()=>{Dl.delete(e),Qi.unobserve(e),Dl.size||(Qi.disconnect(),Qi=null)}}s(iS,"observe");function zo(e=!0){let t=D(null),[n,r]=R(!1);return _(()=>e&&t.current?iS(t.current,r):void 0,[e]),[t,n]}
s(zo,"useOnScreen");var aS={get:s(()=>null,"get")};function vg(e,t){let n=re(F.state.profile??aS),r=mt().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=we({queryKey:[$,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Lt(
Sh,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(vg,"useGameImageQuery");function dn(e,t){return vg(e,t).image}s(dn,"useGameImage");function pr(e){let[t,n]=zo(!!e?.imageVersion),{image:r,pending:o}=vg(
e,n);return[t,r,o]}s(pr,"useVisibleGameImage");function Uo({game:e,...t}){let[n,r,o]=pr(e);return a(zt,{...t,image:r,imageRef:n,pending:o})}s(Uo,"Cartridge");function zt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,f=e?.cover,h=D(!1);return h.current||=n,m("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:f?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):m("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!f?m("span",{className:"nocover",children:[a(O,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(O,{name:"play",
size:22})})},"hov"):null]})}s(zt,"CartridgeButton");var Iu=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Bs(e){return`Build ${Iu(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Bs,"buildPrompt");function Du({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[$,"games",t.profile,t.scope,t.key]:[$,"games",o,i],u=mt(),p=s((K,C)=>t?
_o(K,()=>t.current(u),()=>C(t.request)):l(K,C),"read"),f=JSON.stringify(d),[h,g]=R(null);h&&e&&(h.scope!==f||h.id!==c)&&g(null);let x=s(K=>({enabled:(e||!!t)&&K,refetchInterval:K?C=>t&&C.state?.data&&
!C.state.error?Mo:3e4:!1,refetchOnWindowFocus:K,staleTime:2e3,retry:!1}),"rules"),y=we({...x(n),queryKey:[...d,"catalog"],queryFn:s(K=>p(K,C=>fu(C,{catalog:!0})),"queryFn")}),b=we({...x(r&&!n),queryKey:d,
queryFn:s(K=>p(K,fu),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),S=!y.data&&b.data?{...y,data:b.data}:y,v=Array.isArray(b.data?.games)?b.data.games:[],A=(b.data??y.data)?.demo,k={...Eo,
...A&&typeof A=="object"?A:{},id:Mt},w=h?.scope===f&&h.id===c?y.data?.games.find(K=>K.id===c):null;return{games:b,demo:k,gameList:v,shelf:n?S:b,catalogPick:w,seedPlay:s(K=>g({id:K,scope:f}),"seedPlay")}}
s(Du,"useGamesShelf");function Kt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Kt,"formatBytes");function wg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(wg,"ago");function Ou(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=D(n);i.current=n,_(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(Ou,"useVisibleInterval");function Bn(e,t=1e3){let[n,r]=R(()=>Date.now());return Ou(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Bn,"useNow");function Ms(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(Ms,"spanWords");function Ji(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(Ji,"clock");function Ps(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Ps,"timeOfDay");function Ts({since:e}){let t=Bn(!!e);return e?Ji(t-e):""}s(Ts,"Elapsed");function Ol(e,t,n){let r=D(n),o=D(!1);r.current=n,_(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Ol,"useVisibleRefresh");var Gl={gbstudio:"GB Studio",gbdk:"GBDK"},_s={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Gu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Gl[e.kind]??e.kind??null:null,e.rom?.size?Kt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${wg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(Gu,"gameMeta");function Lu(e){return`The last build of ${Iu(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(Lu,"fixPrompt");function Fu({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=We();_(()=>vs("games.removed",l=>{let c={queryKey:[$,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[$,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(Fu,"useRemovedGames");var zu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},J="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",He="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var wn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ut({ctx:e,href:t,children:n,variant:r="link"}){return m(U,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(O,{name:"link-external",size:12})]})}
s(Ut,"ExternalLink");function kg({command:e}){return m("div",{style:{...zu.row,gap:4},children:[a("code",{className:"font-mono",style:zu.code,children:e}),a(al,{appearance:"icon",label:"Copy command",
text:e})]})}s(kg,"CommandLine");async function un(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);F.notify({kind:"info",message:o?n:t})}}s(un,
"revealOrCopy");function Ag({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(Ut,{ctx:e,href:wn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(Ag,"Footer");function Is({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Is,"PageHead");function Ds({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=R(!1);return a(Ot,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(U,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(O,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Ds,"AsyncButton");function Mn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Mn,"Lede");function Xi({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(Xi,
"Small");var Sg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function st({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Sg,pathLength:100}),a("path",{className:"run",d:Sg,pathLength:100})]}),a("span",{children:e})]})}
s(st,"Working");function Ll(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(Ll,"playableSha");function Fl(e){return e?.web?.buildId??Ll(e)}s(Fl,"playableIdentity");function jo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Fl(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(jo,"playableUpdate");function Cg(e,t){return t?.isError?Ee(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":nt(t.error,"run the player"):e?.
id===Mt&&t?.data?.error?String(t.data.error):null}s(Cg,"playerFailure");function Pn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||Cg(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(U,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(O,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Pn,"PlayerNotice");function Eg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(st,{children:`Starting the player for ${e.title}…`})})}s(Eg,"Starting");
var lS=8e3;function cS(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),lS);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(cS,"useFrameShown");function Tn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:f=null}){let h=cS(c??null,o),g=null;if(e){let x=n?.data;Cg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):x?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Mn,{children:x.error}),jt(e)?null:a(Ds,{icon:"comme\
nt-discussion",run:s(()=>en(u,e,Bs(e)),"run"),variant:"default",children:"Build it in chat"})]}):x?.url?g=[h?null:a(Eg,{game:e},"starting"),a(jm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${x.url}?${p}`:x.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Eg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(st,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,f]})}s(Tn,"PlayerStage");function fr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Mn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(U,{onClick:t,size:"sm",variant:"default",children:[a(O,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(fr,"PlayerAway");var Gs=ye(new Map),Os=null;function Kg(e){return re(Gs).get(e)??{}}s(Kg,"useInstallation");function Ng(e,t){ce(()=>{if(t)return Os=e,()=>{Os===e&&(Os=null)}},[e,t])}s(Ng,"usePlayingRequest");function Uu(e,t){
Gs.set(new Map(Gs.get()).set(e,t))}s(Uu,"update");function ju(e,t){return Gs.get().get(e)?.pending?!1:(Uu(e,{pending:t,held:null,saving:[]}),!0)}s(ju,"restoreSwap");async function qu(e,t){let n=Gs.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Os?.id===e?Os:null,o=r?[...Ns].map(l=>l()).filter(Boolean):[];if(Uu(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return Zi(e,t,!1),"Could not save the game. Try again."}s(qu,"holdForSwap");function Zi(e,t,n){let r=Gs.get().get(e);if(r?.pending===t){if(!n&&r.held===Os)for(let o of r.
saving)o.resume();Uu(e,{revision:n?t:r.revision})}}s(Zi,"finishSwap");var Rg=0,Ls=Bt(!0),mr=Bt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Bg=ye(null),Pg=ye(null),Tg=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function dS(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||F.state.gateway.get()!=="open"||!t.isActive()||Tg(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>xt(i.route,zn,c,d),"queryFn")}).catch(()=>{})}s(dS,"recoverOpen");function Wu(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[$,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:Tg(l)+ +(l.state.fetchStatus!=="idle")}]));Pg.set({target:t,isCurrent:n,attempts:i})}s(Wu,"recoverPlayerOpens");function Mg(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(Mg,"unavailable");function qo({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=tt(Ls),{revision:p,
pending:f,held:h}=Kg(t),g=u&&d&&!f,x=We(),y=re(Pg);re(F.state.connectionId??Bg),re(F.state.profile??Bg);let b=de(),[S,v]=R(null),[A,k]=R(()=>({target:c,visit:b,id:t,reload:n,revision:p,enabled:r,empty:Mg(
o,null),key:++Rg})),[w,E]=R(null),K=S?.key===A.key?S:null,C=Mg(o,K),N=l&&g?jo(o,K):null,M=A.visit!==b&&(!K||c===null&&A.visit.connectionId!==b.connectionId),z=A.id===t&&A.revision!==p,P=z||M||A.target!==
c||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==C||N&&N!==A.build,B=P&&!z&&r&&!!K&&w!==A.key,T=P&&!B?{target:c,visit:b,id:t,reload:n,revision:p,enabled:r,empty:C,build:N,key:++Rg}:A;T!==A&&k(T),_(
()=>{B&&Ml(()=>E(A.key))},[B,A.key,c,t,n,N]);let G=fe(()=>[$,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),L=we({queryKey:G,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),I=f&&T!==h?{isPending:!0}:L,{url:j,buildId:W,romSha256:q,builtAt:ae}=I.data??{};return Ng(T,r&&!!j),_(()=>{if(!r||!g||!y)return;let V=x.getQueryCache().find({queryKey:G,exact:!0}),Q=y.attempts.
get(V);Q&&(y.attempts.delete(V),dS(x,V,T.id,Q,y))},[r,g,y,x,G,T.id]),_(()=>{r&&j&&v({key:T.key,url:j,buildId:W,romSha256:q,builtAt:ae})},[T.key,r,j,W,q,ae]),{player:I,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s(qo,"usePlayerQuery");function _g(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(_g,"shrinkFrame");function ea({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=R(null),u=D(null),p=D(new Set),f=We();return ce(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,x,y=s(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),b=s(async v=>{
if(!y(v))return;let A=await i(),k=y(v)?await _g(A):"";if(y(v)){if(!k){h.attempts+=1,S();return}p.current.add(r);try{await Lt(Eh,{id:r,png:k}),f.invalidateQueries({queryKey:[$,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",Ee(w).message)}}},"capture"),S=s(()=>{let v=++g;x?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(x=e.setTimeout(()=>{b(v)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",S),S(),()=>{g+=1,x?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,o,f,i,l]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(ea,"useTitleScreen");function zl(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(zl,"backgroundOf");var uS=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,pS=/^#[0-9a-f]{6}$/i;var Hr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),ta=s(e=>typeof e=="string"&&e.length<=4e6&&uS.test(e)?e:"","cleanImage"),Ig=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&pS.test(t)):null,"cleanColors");function Dg(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Hr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Hr(
n,600)]))}s(Dg,"cleanMetadata");function fS(e,t){let n=Ig(e?.colors),r=Ig(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Hr(e?.id,200),name:Hr(e?.name,120),role:Hr(e?.role,40),
metadata:Dg(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:ta(e?.image)}}s(fS,"cleanMark");var $u=s(e=>Array.isArray(e)?e.slice(0,20).map(fS).filter(t=>t.id):[],"cleanMarks");function Og(e){
return{target:{name:Hr(e?.target?.name,120),role:Hr(e?.target?.role,40),metadata:Dg(e?.target?.metadata)},note:Hr(e?.note,2e3),image:ta(e?.image)}}s(Og,"cleanNote");var Gg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Lg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},Fg=s(e=>Object.hasOwn(Lg,e)?Lg[e]:e.length===1?e.toUpperCase():e,"cap"),mS=new Set(["shift","control","alt","meta","tab","escape"]);function Hu(e){
let t=new Map;for(let[r,o]of Object.entries(Gg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!mS.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(Gg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(Fg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Hu,"bindingsFor");var zg=Hu(),na=zg.buttons;function Ug(e,t=zg){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?Fg(n):null}
s(Ug,"gameKey");var gS="input, textarea, select, [contenteditable]",bS="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",xS="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",jg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),yS=2500;function vS(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:zl(e.parentElement,getComputedStyle).css,ink:t.color}}s(vS,"appColours");function wS({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(wS,"themeCss");function Yu(e,t){let n=e.target;return!Ug(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(gS)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(bS):!e.key.startsWith("Arrow")||!n?.closest?.(xS)}s(Yu,"forwardsGameKey");function jn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=R(!1),[
d,u]=R(jg),[p,f]=R([]),h=D(new Map),g=D(0),x=D({}),y=D(),b=D(!o),S=D(!1),v=D(new Map);x.current={frameKey:i,onAnnotate:r,visible:n};let A=Le(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),k=Le((T,G={})=>A({cs:"cmd",...G,type:T}),[]),w=Le(()=>k(x.current.visible?At.RELEASE:At.HOLD),[]),E=D(""),K=Le(T=>{let G=t.current?wS(vS(t.current)):"";G&&!(T&&G===E.current)&&(E.current=G,k(At.THEME,
{css:G}))},[]),C=Le(()=>{for(let{key:T,code:G}of v.current.values())k(At.KEY,{key:T,code:G,down:!1});v.current.clear()},[]),N=Le(()=>{y.current=void 0,u(jg),f([]),v.current.clear(),S.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);_(N,[i,N]),_(()=>{if(!o)return;let T=s(G=>{b.current=!!(o.current&&G.target&&o.current.contains(G.target)),b.current||C()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let M=Le((T,G,L=yS)=>new Promise(I=>{let j=++g.
current;h.current.set(j,(W=G)=>I(W)),k(T,{id:j}),e.setTimeout(()=>{h.current.has(j)&&(h.current.delete(j),I(G))},L)}),[]);_(()=>{let T=s((I,j)=>{let W=h.current.get(I);W&&(h.current.delete(I),W(j))},"\
answer"),G={[Wt.LISTENING]:I=>{N(),S.current=I.saves===!0,w(),K(!1)},[Wt.FOCUS]:I=>c(!!I.value),[Wt.SNAP]:I=>T(I.id,ta(I.url)),[Wt.STATE]:I=>{K(!1),y.current=Hu(I.controls),u({key:x.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!I.paused,muted:!!I.muted,annotating:!!I.annotating,recording:!!I.recording})},[Wt.MARKS]:I=>f($u(I.marks)),[Wt.TAKEN]:I=>T(I.id,{image:ta(I.image),marks:$u(I.marks)}),
[Wt.FLUSHED]:I=>T(I.id,I.kept===!0),[Wt.NOTE]:I=>{x.current.onAnnotate?.(Og(I))},[Wt.LOG]:I=>I.level==="error"&&console.warn("[Chromatic player]",String(I.text??"").slice(0,500))},L=s(I=>{let j=t.current,
W=I.data;j&&I.source===j.contentWindow&&W&&typeof W=="object"&&G[W.cs]?.(W)},"onMessage");return window.addEventListener("message",L),()=>window.removeEventListener("message",L)},[]),_(()=>{if(!n)return;
let T=s(G=>{let L=G.type==="keydown",I=G.code||G.key,j=v.current.get(I);if(!L&&j){v.current.delete(I),k(At.KEY,{...j,down:!1});return}!t.current||!b.current||!Yu(G,y.current)||(G.preventDefault(),G.repeat||
(L&&v.current.set(I,{key:G.key,code:G.code}),k(At.KEY,{key:G.key,code:G.code,down:L})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",C),C()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
K(!0);let T=new MutationObserver(()=>K(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
_(w,[n,i]),_(()=>{let T=s(()=>S.current?{kept:M(At.FLUSH,!1),resume:s(()=>k(At.RESUME),"resume")}:null,"save");return Ns.add(T),()=>Ns.delete(T)},[]);let z=Le(T=>k(At.PRESS,{action:T}),[]),P=Le(()=>M(
At.SNAP,""),[]),B=Le(()=>M(At.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:z},marks:p,snap:P,send:k,press:z,takeMarks:B}}s(jn,"usePlayerBridge");function Vu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:f,optionsOpen:h,page:g,pageLive:x,playerTarget:y,
readMetadata:b,returning:S,retainingBuild:v,retainingEmulator:A,running:k}){let w=g==="emulator",[E,K]=R(()=>({id:dg(o),reload:0})),[C,N]=R(!1),[M,z]=R(null),[P,B]=R(!1),T=!!(E.id&&E.id!==Mt),G=e&&T,L=we(
{queryKey:[$,"gameBuildStatus",c,E.id,f],queryFn:s(Ce=>b(Ce,Ye=>qi(Ye,E.id)),"queryFn"),enabled:G,refetchInterval:G&&w&&x?5e3:!1,refetchOnWindowFocus:w&&x,retry:!1}),I=L.data?.game,{games:j,shelf:W,demo:q,
gameList:ae,catalogPick:V,seedPlay:Q}=Du({enabled:e,returning:S,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:c,metadataScope:f,readMetadata:b,selectedId:E.
id});Fu({emulator:A?E.id:null,inline:v?t:null,refetchBuild:L.refetch,refetchShelf:j.refetch,isCurrentGateway:u});let oe=W.isError?nt(W.error,"list your games"):null,te=ae.find(Ce=>Ce.id===E.id),Z=L.data?.
code==="NO_GAME"&&!L.isFetching&&!L.isError,he=T&&(k||A)&&Z,pe=he||E.id===Mt||!E.id?q:I?{...V??te,...I}:V??te??null,H=ug({frameRef:x?i:null,target:y,profile:c,selection:E,game:pe}),Y=H?null:L.isError?
nt(L.error,"read the game build"):oe;_(()=>{he&&(K(Ce=>({id:null,reload:Ce.reload})),Be(o,Tl,null))},[he,E.id]),_(()=>{w&&H&&N(!0)},[w,H?.id]),_(()=>{w&&k&&p===null&&Ft("page")},[w,k,p]),_(()=>()=>vn(
"page"),[]);let{player:ne,opened:ge}=qo({id:H?.id??null,reload:E.reload,game:I,queryFn:Al(H?.id,()=>!!pe&&n()),enabled:(k||A)&&C&&!!H&&x,canRequest:e&&!!pe,target:y}),_e=D(null),Pe=jo(L.isError?null:I,
ne.data),ee=!!(x&&Pe&&M!==Pe),me=k&&!l&&(C||w),le=(me||A)&&x&&H&&ne.data?.url&&!ne.isError&&!ne.data.error?`${ge}:${ne.data.url}`:null,ue=!!(me||le)&&x&&w,be=jn({ctx:o,frameKey:le,frameRef:i,onAnnotate:s(
Ce=>Wi(o,H,Ce,r),"onAnnotate"),visible:ue&&!h}),$e=s(()=>$i(o,H,be.snap,r),"ask"),et=L.isError?null:I,Fe=dn(et,e&&w&&x),De=e&&w&&x&&et?.id===H?.id&&Fe&&!Fe.thumb?et?.id:null,se=ue&&be.frame.ready&&!be.
frame.paused,Ke=ea({ctx:o,frameKey:le,frameRef:i,gameId:De,playing:se,snap:be.snap,canUseBackend:r});return{ask:$e,bridge:be,capturesOpen:P,currentBuild:Pe,frameKey:le,game:H,gameError:Y,gameList:ae,games:j,
libraryError:oe,onEmulator:w,onFrameLoad:Ke,play:s(Ce=>{Rs("page",()=>{Q(Ce),K(Ye=>({id:Ce,reload:Ye.reload+1})),Be(o,Tl,Ce)}),d("emulator")},"play"),player:ne,playerVisible:ue,rebuilt:ee,selected:pe,
setCapturesOpen:B,setDismissed:z,setEmu:K,shelf:W,showPlayerStage:me,stageRef:_e}}s(Vu,"useStudioEmulator");var qg="96px",Wg=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${J};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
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
display:block;font-size:12.5px;line-height:1.45;margin-top:2px}.cs-b-opt em{color:var(--ui-text-quaternary, var(--ui-text-tertiary));display:block;font:700 10px/1.3 ${J};font-style:normal;letter-spaci\
ng:.1em;
margin-top:7px;text-transform:uppercase}.cs-b-provider{align-items:center;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass, var(--ui\
-bg-tertiary));
box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ui-yellow) 55%,transparent);color:var(--ui-text-secondary);display:flex;flex-wrap:wrap;font-size:12.5px;gap:10px;line-height:1.45;padding:10px 12px;p\
osition:relative;
z-index:1}.cs-b-provider>span{flex:1 1 260px;min-width:0}.cs-b-provider>.codicon{flex:none}.cs-b-provider b{color:var(--ui-text-primary);font-weight:600}.cs-b-provider>.codicon:first-child{color:var(-\
-ui-yellow)}`,$g=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Hg=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${qg}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${qg}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
font:700 18px ${J};justify-content:center;width:100px}.cs-b-shelf-more:hover,.cs-b-shelf-more:focus-visible{border-color:var(--ui-accent);color:var(--ui-accent)}.cs-b-shelf-more:focus-visible{outline:\
2px
solid var(--ui-accent);outline-offset:4px}`,Yg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var Fs=[],Qu=new Set,Vg=s(()=>{for(let e of Qu)e()},"changed");function Ju(){return Fs.length?Fs[Fs.length-1].id:null}s(Ju,"wantedBackground");function Qg(e){return Qu.add(e),()=>Qu.delete(e)}s(Qg,"on\
BackgroundChange");function Yr({id:e}){return ce(()=>{let t={id:e};return Fs.push(t),Vg(),()=>{Fs.splice(Fs.indexOf(t),1),Vg()}},[e]),null}s(Yr,"Background");function kS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(kS,"noProviderReady");function Jg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!kS(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(O,{name:"warning",size:14}),m("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${ke} profile yet.`}),` ${Re} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${ke}\
.`]}),m(U,{onClick:s(()=>F.navigate?.(Ur("accounts",void 0,Pt())),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(Jg,"ProviderNoti\
ce");function Xg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",ke,t.installation,t.session])}s(Xg,"studioWorkspace");function Vr(e,t){
return e.workspace?t+":"+e.workspace:t}s(Vr,"workspaceKey");function Zg(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=ze(e,t);if(n==null)continue;let r=Vr(e,t);Be(e,r,n)&&Be(e,
t,null)}}s(Zg,"restoreWorkspace");var ra=new Map;function eb(e){ra.clear(),Ru(e),Nu(t=>{for(let n of ra.values())n.value.get().idea||n.edit({plan:t})})}s(eb,"registerDrafts");function tb(e){let t=Vr(e,"buildNewGame");if(!ra.has(t)){let n=ze(
e,t),r=ye({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Wr.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Be(e,t,c.idea||c.plan!==Wr.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:Wr.get()})},"clear");ra.set(t,{value:r,starting:ye(!1),edit:o,clear:i})}return ra.get(t)}s(tb,"newGameDraft");var AS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function Ul({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=tb(e),f=re(c),h=f.idea,g=f.plan?"plan":"build",x=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),b=re(d),S=D(null);ce(()=>{let k=S.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),ce(()=>{let k=S.current;if(!(!k||!t)){if(t.current){let{start:w,end:E,direction:K}=t.current;t.current=null,k.focus(),k.setSelectionRange(
w,E,K)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(f)}finally{d.set(!1)}}},"start"),A=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let w=g===
"build"?"plan":"build";y(w),k.currentTarget.parentElement?.querySelector(`[data-mode="${w}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"cs-b-new",children:[m("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:b,onChange:s(k=>x(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:S,rows:3,value:h}),m("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||b||l||!h.trim(),onClick:s(()=>{v()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:b?"Starting…":"Start"},"label")]})]})]}),n&&a(Jg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:AS.map(k=>m("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(Ul,"BuildNewGame");function SS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(SS,"createSlots");var Xu=SS();
function Qr({name:e,props:t={},slots:n=Xu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Qr,"Slot");var pn=Bt(null),op=Bt(!1),hr=new Map,qn=new Map,ql=new Set,Jr=new Set,tp=ye(0),nb=200,Zu=32*1024*1024,ES=15e3,oa={state:"loading"},rb={state:"none"},jl=0,ep=0,np=!1,ob=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),rp=s(e=>hr.get(e)??qn.get(e),"findAsset"),sb=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>ES,"expired");function sp(e){let t=qn.get(e);t&&(jl-=t.bytes,qn.delete(e),ql.delete(e))}s(sp,"dropCac\
hedAsset");function CS(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=qn.size<nb&&jl+r<=Zu;if(!(r>Zu||!e.listeners.size&&!o))for(e.bytes=r,qn.set(e.
key,e),e.listeners.size||ql.add(e.key),jl+=r;qn.size>nb||jl>Zu;)sp(ql.values().next().value??qn.keys().next().value)}s(CS,"keepCachedAsset");async function KS(e){let{path:t,version:n,root:r}=e,o=rb;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await ve(Jm,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(hr.get(e.key)===e&&!(!e.listeners.size&&(hr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),CS(e);for(let i of e.listeners)i(o)}}s(KS,"loadAsset");
function NS(){for(np=!1;ep<4&&Jr.size;){let e=Jr.values().next().value;if(Jr.delete(e),!e.listeners.size){hr.delete(e.key);continue}ep+=1,KS(e).finally(()=>{ep-=1,ib()})}}s(NS,"pumpAssets");function ib(){
!np&&Jr.size&&(np=!0,queueMicrotask(NS))}s(ib,"scheduleAssetPump");function ip(e,t,n,r){let o=ob(e,t,n),i=rp(o),l=sb(i);if(i?l?(sp(o),i.result=oa,i.failedAt=0,Jr.add(i)):qn.delete(o)&&(qn.set(o,i),ql.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:oa,failedAt:0},Jr.add(i)),hr.set(o,i),i.listeners.add(r),ib(),l)for(let c of i.listeners)c(i.result);else i.result!==oa&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||hr.get(o)!==i||(Jr.delete(i)||i.result!==oa)&&hr.delete(o)})}}s(ip,"subscribeAsset");function Wl(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of qn)n(o)&&sp(r);for(let[r,o]of hr)n(o)&&(hr.delete(r),Jr.delete(o));tp.set(tp.get()+1)}s(Wl,"forgetAsset");
function ap(){return re(tp)}s(ap,"usePutBack");function $t(e,t){let n=ap(),r=tt(pn),o=tt(op),i=e?ob(e,t,r):null,l=i&&!o?sb(rp(i)):!1,c=Le(d=>e&&!o?ip(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Ym(c,()=>i?rp(
i)?.result??oa:rb)}s($t,"useAsset");function Xr(e,t){let n=tt(pn),r=$t(e,t),{state:o,asset:i}=r,l=D(null);ce(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(Xr,"useAssetPreview");function $l(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s($l,"parts");function tn(e,t){let[n,r]=[$l(e),$l(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(tn,"isNewer");function lp(e,t,n){return $l(n)?(Array.isArray(e)?e:[]).filter(r=>tn(r.version,t)&&!tn(r.version,n)):[]}s(lp,"releasesBetween");function Ht(e){
return $l(e)?.join(".")??null}s(Ht,"stable");async function sa(e){let n=(await xt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===$);return n?.catalog_name&&n.update_available&&(await xt(e.route,Ct,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(sa,"readPlugin");function cp(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=Ht(n?e.catalog_version:r);return o&&t&&!tn(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(cp,"offerFor");function zs(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(zs,"sameOffer");var Hl=s(e=>e.catalog_name?"catalog/"+e.catalog_name:"git","sourceOf");function dp(e,t,n){let r=e?.revision;
return{source:e?.source,revision:r,sha:t||(Ht(r)?null:r),expected:n??e?.latest}}s(dp,"activationTarget");function ab({revision:e,sha:t}){return e&&!Ht(e)&&t&&e!==t}s(ab,"conflictingCommits");function up(e,t){
let n=Ht(t.version);return e.source&&Hl(t)!==e.source||e.sha&&t.installed_sha&&e.sha!==t.installed_sha||ab(e)||e.expected&&n&&e.expected!==n&&n!==Ht(e.from)}s(up,"differentInstall");function lb(e,t){return!e.
sha||e.source!==Hl(t)?!1:t.installed_sha?e.sha===t.installed_sha:!t.catalog_name&&ab(e)}s(lb,"sameReply");function cb(e,t){let n=Ht(t.version);if(!t.installed_sha&&!tn(n,e.from))return null;let r=lb(e,
t);return{external:!0,replaced:!0,source:Hl(t),expected:n,sha:t.installed_sha??(r?e.sha:null),root:e.root,from:e.from,at:Date.now(),deferred:!!(e.deferred&&n&&n===e.expected),restart:r&&e.restart,gateways:r?
e.gateways:[],processes:r?e.processes:{}}}s(cb,"replacementFor");async function db(e,t,n,r){let o=await sa(e);if(!o)throw new Error("Hermes could not confirm the installed plugin.");let i=cp(o,t);if(r){
let l=dp(r.offer,r.sha,r.expected),c=l.sha,d=tn(o.version,r.from??t);if(o.pinned_sha&&!o.catalog_name)return{changed:o};if(up({...l,from:r.from},o)&&!(r.confirmed&&lb(l,o)))return{changed:o};if(r.confirmed||
c&&o.installed_sha===c||!c&&d||d&&!o.installed_sha&&!o.catalog_name&&!i){let u=!r.confirmed&&!o.installed_sha&&d?{external:!0,source:Hl(o),expected:Ht(o.version)}:null;return{reload:!0,restart:r.restart,
external:u}}if(i&&r.offer&&!zs(i,r.offer))return{changed:o};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market before contin\
uing.")}return n&&!zs(n,i)?{changed:o}:{offer:i}}s(db,"checkOffer");var Yl=s(e=>xt(e.route,Ct,{sync:!1,activation_only:!0},15e3),"identity");async function pp(e,t,n){let r=await Yl(e);if(!r?.ok||r.plugin?.root!==n||r.plugin.installed_in?.profile!==t.profile)throw new Error(
"Check the HermRetro installation for each profile in Hermes Market.");return r.process}s(pp,"installedProcess");async function Vl(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e],o=await Promise.all(r.
map(async i=>{let l=await pp(i,e,n);return[i.profile,l]}));return Object.fromEntries(o)}s(Vl,"checkInstallation");var Ql=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],Zr="update",Wo="updatePending",RS=3e5;function kn(e,t,n,r){return xt(e.route,t,n,r)}s(
kn,"requestOn");async function $o(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="function")
return null;let i=(await F.profileRoutes().catch(()=>[])??[]).find(l=>ct(l)===n&&(l.connectionId??"local")===r);return i&&t===de()?{route:i,profile:n}:null}s($o,"installTarget");async function Us(e=!1){
let t=de(),n=pt();if(n?.route?.connectionId===(t.connectionId??"local")&&ct(n.route)===ke)return{route:n.route,profile:ke,owner:t};if(typeof F.profileRoutes!="function"||typeof F.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await F.profileRoutes()??[]).find(i=>ct(i)===ke&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==de())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:ke,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(Us,"studioReloadTarget");var BS=new Set(["starting","working","waiting","streaming"]);async function Yt(e){if(!e)return[];let t=await kn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>BS.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(Yt,"busyChats");function Wn(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(Wn,"busySentence");function fp(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(fp,"activationProblem");async function MS(e){if(e.owner&&e.owner!==de())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof F.profileRoutes!=
"function")return!1;let i=ct(t)??e.profile??o.profile;if(t=(await F.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&ct(c)===i),!t||o!==de())return!1}let n=s(o=>F.requestProfile(t,
"plugins.manage",{action:"toggle",name:$,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!fp(r)}s(MS,"reloadStudio");async function ub({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:i=s(()=>{},"onWaiting"),
waitMs:l=2e3,checkTries:c=5}){for(let u=0;;){let p;try{p=await r(),u=0}catch(f){if(u+=1,u>=c)return{ok:!1,error:`Could not check whether a game is being built (${String(f?.message??f)})`};p=null}if(p&&
!p.length)break;p&&i(p),await new Promise(f=>globalThis.setTimeout(f,l))}if(i(null),e&&t.profile===ke&&e.profile!==ke){let u=await o();if(u)return{ok:!1,error:u};if(t.owner&&t.owner!==de())return{ok:!1,
error:"The active Hermes profile changed."};let p;try{p=await kn(e,fl,{},24e4)}catch(f){p={ok:!1,error:String(f?.message??f)}}if(!p?.ok)return{ok:!1,error:`the hermretro profile's settings were not up\
dated (${p?.error??"no answer"})`};try{let f=await r();if(f.length)return{ok:!1,error:Wn(f,"reload")}}catch(f){return{ok:!1,error:String(f.message??f)}}}let d=await o();if(d)return{ok:!1,error:d};try{
let u=n&&e?await pp(t,e,n):void 0;return{ok:!0,reloaded:await MS(t),process:u}}catch(u){return{ok:!1,error:String(u?.message??u)}}}s(ub,"loadIntoStudio");async function ia({install:e,studio:t,options:n={},
version:r,expected:o,latest:i,root:l,owner:c,pending:d,busy:u=s(async()=>[],"busy"),confirmInstallIdle:p,onStep:f=s(()=>{},"onStep"),onWaiting:h=s(()=>{},"onWaiting"),mark:g=s(()=>{},"mark"),refused:x=s(
()=>{},"refused"),remember:y=s(()=>{},"remember"),waitMs:b=2e3,checkTries:S=5}){let v,A={...d?.processes};try{if(d?.root&&d.root!==l)throw new Error("The HermRetro installation changed.");if(v=await db(
e,r,o,d),l&&!v.changed&&(v.offer||v.reload)){A=await Vl(e,t,l);let P=d?.processes?.[e.profile];d?.restart&&P&&(A[e.profile]=P)}}catch(P){return{kind:d?"partial":"failed",error:String(P.message??P)}}if(v.
changed)return d&&x(),{kind:"changed",row:v.changed,error:"Check for updates again on the hermretro page."};if(!v.reload&&!v.offer)return{kind:"current"};let k;try{k=await u()}catch(P){return{kind:"fa\
iled",error:`Could not check whether a game is being built (${String(P?.message??P)})`}}if(k.length)return{kind:"busy",chats:k};let w=await p();if(w)return{kind:"failed",error:w};if(c&&c!==de())return{
kind:"failed",error:"The active Hermes profile changed."};f(0);let E;if(v.reload)E={ok:!0,restart_required:v.restart};else{if(g({root:l,processes:A,offer:v.offer,expected:i,from:r})===!1)return{kind:"\
failed",error:"Could not save update progress."};let P=s(B=>(d||x(),B),"refuse");try{E=await kn(e,"plugins.manage",{action:"update",name:$,...n},RS)}catch(B){let T=String(B?.message??B??"The update di\
d not finish.");return typeof B?.code=="number"?P({kind:"failed",error:T}):{kind:"partial",error:`Hermes's answer was lost (${T}), so the update may not have finished`}}if(E?.scan_blocked){let B=Array.
isArray(E.scan_findings)?E.scan_findings:[];return P(E.scan_verdict==="caution"&&!n.force?{kind:"review",findings:B,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopp\
ed this version (${E.scan_verdict??"blocked"}).`})}if(E?.consent_required)return P(n.accept_capabilities?{kind:"failed",error:E.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.
isArray(E.delta_lines)?E.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!E?.ok)return P({kind:"failed",error:E?.error??"The update did not finish."});if(E.unchanged)return P({kind:"current"});
if(g({root:l,processes:A,offer:v.offer,expected:i,from:r,confirmed:!0,restart:fp(E),sha:E.sha})===!1)return{kind:"partial",error:"Could not save update progress."}}if(c&&c!==de())return{kind:"partial",
error:"The active Hermes profile changed."};let C=(v.reload?v.restart:fp(E))?[e.profile]:[];if(f(1),t&&t.profile!==e.profile){let P=await ub({install:e,studio:t,root:l,busy:u,confirmInstallIdle:p,onWaiting:h,
waitMs:b,checkTries:S});if(!P.ok)return{kind:"partial",error:P.error};P.reloaded||(C.push(t.profile),A[t.profile]=P.process)}f(2);let N=v.offer??d?.offer,M=C.length>0,z=v.external??dp(N,E.sha??d?.sha,
d?d.expected:i);return y({result:"updated",restart:M,gateways:C,processes:A,at:Date.now(),...z}),{kind:"updated",restart:M}}s(ia,"runUpdate");async function aa({install:e,studio:t,root:n,busy:r=s(async()=>[],
"busy"),confirmInstallIdle:o,loadedNow:i=s(()=>{},"loadedNow"),onWaiting:l,waitMs:c,checkTries:d}){let u;try{u=await r()}catch(f){return{kind:"failed",error:`Could not check whether a game is being bu\
ilt (${String(f?.message??f)})`}}if(u.length)return{kind:"busy",chats:u};let p=await ub({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:l,waitMs:c,checkTries:d});return p.ok?p.reloaded?
(i(),{kind:"reloaded"}):{kind:"restart",gateway:t.profile??ke,process:p.process}:{kind:"failed",error:p.error}}s(aa,"runReload");var mp="0.28.2:7002c87700a42e24143babb33b24d564f688b02a465337dc4f0c6bb038632378";async function pb(e,t,n){let r=de(),o=await $o(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)throw new Error("Installation unavailable.");let i=n&&e.profile!==
ke?await $o({profile:ke},r):null;if(n&&e.profile!==ke&&!i)throw new Error("Studio unavailable.");let l=t.source||t.sha||t.expected,[c,d,u]=await Promise.all([Yl(o),i&&Yl(i),l&&sa(o)]);if(r!==de())throw new Error(
"The Hermes profile changed.");let p=[[c,e.profile]];if(i&&p.push([d,ke]),l){if(!u)return{restartFor:"manager"};if(up(t,u)){let g=cb(t,u);return g?{replacement:g}:{restartFor:"manager"}}if(u.catalog_name&&
!u.installed_sha||u.pinned_sha&&!u.catalog_name&&!t.replaced)return{restartFor:"manager"}}let f=t.gateways??(t.restart?[t.gateway??e.profile]:[]),h={...t.processes};for(let[g,x]of p){let y=g?.plugin;if(!g?.
ok||!y?.root||y.installed_in?.profile!==e.profile||y.root!==c.plugin.root||t.root&&t.root!==y.root)return{restartFor:"manager"};let b=h[x]??t.process,S=b?!!(g.process&&g.process!==b):!t.gateways&&tn(y.
version,t.from);if(g.restart_needed||f.includes(x)&&!S)return h[x]??=b??g.process,{restartFor:"hermes",gateway:x,processes:h};if(g.restart_needed!==!1||!g.desktop_build||!y.version||y.version!==c.plugin.
version||g.desktop_build!==c.desktop_build)return{restartFor:"manager"}}return u?.version&&u.version!==c.plugin.version?{restartFor:"manager"}:t.expected&&t.expected!==Ht(c.plugin.version)?{restartFor:"\
manager"}:c.desktop_build!==mp?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:c.plugin.version}}s(pb,"verifyActivation");function hp(e,t){return!!(t&&e.profile===t&&e.connectionId==="l\
ocal"&&typeof F.restartGateway=="function")}s(hp,"canRestart");async function fb(e,t,n,r){if(e!==de()||!hp(e,t))return!1;let o=await Us(n),i=await $o({profile:t},e);if(!i||(await Yt(i)).length||o&&t!==
ke&&(await Yt(o)).length)throw new Error("Check that all chats are idle before restarting.");let l=await r();if(l)throw new Error(l);return e!==de()?!1:await F.restartGateway()===!0}s(fb,"restartHere");function gp(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(gp,"belongs");var Jl=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function js(e,t){let n=ze(
e,Wo);return n&&gp(n,t)?Wo:Wo+Jl(t)}s(js,"pendingKey");function An(e,t,n){return Be(e,Zr+Jl(t),n?{...n,...t}:null)}s(An,"saveActivation");function PS(e,t){let n=ze(e,Zr+Jl(t));if(n)return n;let r=ze(e,
Zr);return!r||!gp(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:(An(e,t,r)&&Be(e,Zr,null),r)}s(PS,"receipt");function mb({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:l,
resolving:c,state:d,setState:u,offer:p,latest:f}){let h=Jl(t),g=de(),x=D(null),[y,b]=R(null),[S,v]=R(null),A=S?.key===h?S:ze(e,"updateLater"+h)??ze(e,"updateLater"),k=!!(p&&(A?.target===p.revision||f&&
A?.version===f)),w=JSON.stringify([h,p?.source,p?.revision]),E=d.phase==="idle"&&!d.queued,K=x.current?.key===h&&x.current.visit===g,C=!t.profile&&x.current?.connectionId===t.connectionId&&d.phase==="\
partial",N=E?!!(p&&(y===w||!c&&!k)):y===h,M=r?.desktop_build;_(()=>{if(!l)return;let P=ze(e,"updateVersion"+h),B=!K;if(x.current={key:h,visit:g,connectionId:t.connectionId},!B&&!E)return;if(B){b(null);
let G=ze(e,js(e,t));if(G&&gp(G,t)){u({phase:"partial",step:0,error:G.error??null});return}u({phase:"idle",step:0})}let T=PS(e,t);!T&&!i&&(tn(o,P)||M&&M!==mp)&&(T={result:"updated",from:P,external:!0,at:Date.
now(),root:r.plugin.root},An(e,t,T)),T?u({phase:"verify",step:2,marker:T}):!i&&Ht(o)&&!Ht(P)&&Be(e,"updateVersion"+h,o)},[h,g,o,M,i,l]),_(()=>{if(d.phase!=="verify"||!K)return;let P=de(),B=d.marker,T=!0,
G=s(L=>{if(!T||P!==de())return;let I=ze(e,Zr+h);if(I&&I.at!==B.at)return;if(L.replacement&&!d.followed&&An(e,t,L.replacement)){u({phase:"verify",step:2,marker:L.replacement,followed:!0});return}L.replacement&&
(L={restartFor:"manager"});let j={step:2,from:B.from,external:B.external};if(!L.version){let W={...B,restart:L.restartFor==="hermes"||B.restart};L.gateway&&Object.assign(W,{gateway:L.gateway,processes:L.
processes}),An(e,t,W),u({...j,...L,phase:"restart",marker:W});return}if(!Be(e,"updateVersion"+h,L.version)||!An(e,t,null)){u({...j,phase:"restart",restartFor:"manager",marker:B});return}if(B.replaced&&
!tn(L.version,B.from)){u({phase:"idle",step:0}),b(null);return}u({...j,phase:"done",activated:L.version,revision:B.revision??B.sha}),!B.deferred&&!I?.deferred&&b(h)},"finish");return pb(t,B,n).then(G,
()=>G({restartFor:"manager"})),()=>{T=!1}},[h,d.phase,d.marker,K]),_(()=>{d.phase==="done"&&!N&&p&&p.revision!==d.revision&&(!f||tn(f,d.activated))&&u({phase:"idle",step:0})},[d.phase,N,p?.revision,f]);
let z=s(()=>{if(p){let P={key:h,version:f,target:p.revision};v(P),Be(e,"updateLater"+h,P)}b(null)},"later");return{open:(K||C)&&N,initializedHere:K,later:z,show:s(()=>b(h),"show"),hide:s(()=>b(null),"\
hide"),setOpen(P){if(P)b(E?w:h);else if(E)z();else{if(d.phase==="restart"&&K){let B={...d.marker,deferred:!0};ze(e,Zr+h)?.at===B.at&&(An(e,t,B),Be(e,"updateLater"+h,{target:B.revision??B.sha,version:B.
expected}),u({...d,marker:B}))}b(null),d.phase==="done"&&u({phase:"idle",step:0})}}}}s(mb,"useNotices");var hb={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function bp({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=hb[n]??hb.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(O,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(bp,"UpdateChip");var qs=ye(!1);function St(){return!!qs.get()}s(St,"isUpdating");function Ws(){return!!re(qs)}s(Ws,"useUpdating");function _n(e){qs.set(!!e)}s(_n,"setUpdating");var fn="hermretro is updating. You can s\
tart again in a moment.";var TS=[["new","New"],["fixed","Fixed"]];function _S({release:e,dated:t}){let n=TS.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(_S,
"Release");function xp({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(_S,{dated:t.length>1,release:n},n.version))}):null}s(
xp,"ReleaseNotes");function IS(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(IS,"ridge");var DS=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:IS(t)}));function gb(){return m("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:m("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),DS.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(gb,"Sunset");function yp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(xp,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return m("div",{className:"cs-upd-scroll",children:[m("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>m("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(O,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),m("details",{children:[m("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(O,{name:"chevron-down",size:16})]}),a(xp,{releases:t})]})]})}s(yp,"Highlights");function eo({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return m("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(gb,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),m("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:["v"+n,a(O,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(O,{name:"close",size:16})}):null]})}s(eo,"UpdateHead");var to=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),Ho=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function Xl({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(O,
{name:"clock",size:13}),e]}):null}s(Xl,"WaitLine");function bb({update:e}){return e.queued?a(U,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(U,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(bb,"UpdateButton");function OS({step:e,waiting:t}){let n=t?.length?Ql.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Ql;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>m("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(O,{name:"check",size:13}):o===e?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(OS,"Steps");function GS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(GS,"Findings");var la=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function LS(e,t){let n={from:e.version,to:e.latest},r=a(U,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(eo,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Ql.length*100}%`}})},"bar"),a(OS,{step:e.step,waiting:e.waiting},"s"),a(to,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(eo,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[la(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(GS,{review:e.review},"f"):null]},"b"),a(to,{children:[a(U,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(Ho,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(eo,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:la(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
to,{children:[r,a(Ho,{},"fill"),a(U,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(eo,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?la(e.error||"Hermes could not confirm the installation."):la(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(Xl,{text:e.blocked},"w"),a(to,{children:[r,a(Ho,{},"fill"),e.uncertain&&a(U,{disabled:!e.canFinish,onClick:e.discard,size:"\
sm",variant:"ghost",children:"Dismiss request"},"discard"),a(U,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{
let o=e.restartFor==="app",i=e.restartFor==="hermes",l=o?"Select “Reload desktop plugins” in the command palette, or quit and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish \
loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",c=o&&e.commands?a(U,{onClick:e.commands,size:"sm",variant:"default",children:"Open commands"},"commands"):
i&&e.restart?a(U,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},"gateway"):r;return[a(eo,{title:"Update installed",onClose:t},"h"),a("div",
{className:"cs-upd-body",children:la(l)},"b"),a(Xl,{text:e.restartError||i&&e.blocked},"w"),a(to,{children:[a(U,{onClick:t,size:"sm",variant:"ghost",children:"Later"},"later"),a(Ho,{},"fill"),!o&&a(U,
{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),c]},"f")]}case"done":return[a(eo,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,
onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(yp,{releases:e.installedNotes},"n"),a(to,{children:[m("span",{className:"cs-upd-ok",children:[a(O,{name:"check",size:13}),
"Ready to use"]},"ok"),a(Ho,{},"fill"),a(U,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[a(eo,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(
yp,{releases:e.notes},"n"),e.notes.length?null:m(U,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:["What's new",a(O,{name:"link-external",size:12})]},"new"),a(Xl,{text:e.
blocked},"w"),a(to,{children:[a(U,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"later"),a(Ho,{},"fill"),a(bb,{update:e},"go")]},"f")]}}s(LS,"content");var FS='\
summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function vp({update:e}){let{open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="up\
dating",l=s(()=>r(!1),"close"),c=D(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(()=>[...c.current?.querySelectorAll(FS)??[]],"inside");(p()[0]??c.current)?.
focus();let f=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let x=g.indexOf(document.activeElement),y=h.shiftKey?x<=0?g.length-1:x-1:x===-1||x===g.length-1?0:x+1;h.preventDefault(),
g[y].focus()},"tab");return window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("keydown",f,!0),u?.focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),
p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===
u.currentTarget&&(u.stopPropagation(),l())},"onClick"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:c,role:"dialog",tabIndex:-1,children:LS(e,i?l:null)})}):
null}s(vp,"UpdateDialog");var wp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
.cs-upd-head h2{font-size:30px;padding-right:24px}.cs-upd-head h2 span{color:var(--ui-accent)}.cs-upd-ver{align-items:center;color:var(--ui-text-secondary);display:flex;font:700 11px ${J};gap:8px;
letter-spacing:.1em}.cs-upd-ver b{background:color-mix(in srgb,var(--ui-accent) 16%,transparent);border-radius:4px;color:var(--ui-text-primary);padding:3px 7px}.cs-upd-x{appearance:none;background:non\
e;
border:0;color:var(--ui-text-tertiary);cursor:pointer;position:absolute;right:14px;top:14px}.cs-upd-x:hover{color:var(--ui-text-primary)}.cs-upd-notes,.cs-upd-body{border-top:1px solid var(--ui-stroke\
-secondary);
display:flex;flex-direction:column;gap:18px;min-height:0;overflow:auto;padding:16px 24px 18px}.cs-upd-body{gap:10px}.cs-upd-text{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45;margin\
:0}
.cs-upd-rel{display:flex;flex-direction:column;gap:10px}.cs-upd-rel+.cs-upd-rel{border-top:1px dashed var(--ui-stroke-secondary);padding-top:16px}.cs-upd-relh{align-items:baseline;display:flex;gap:10p\
x}
.cs-upd-relh b{color:var(--ui-text-primary);font:700 12px ${J};letter-spacing:.08em}.cs-upd-relh span{color:var(--ui-text-tertiary);font:11px ${J}}.cs-upd-grp{display:flex;flex-direction:column;
gap:6px}.cs-upd-tag{align-self:flex-start;border-radius:3px;font:700 9.5px ${J};letter-spacing:.14em;padding:2px 6px;text-transform:uppercase}.cs-upd-tag[data-kind=new]{background:color-mix(in srgb,va\
r(--ui-accent)
16%,transparent);color:var(--ui-accent)}.cs-upd-tag[data-kind=fixed]{background:color-mix(in srgb,var(--ui-green) 14%,transparent);color:var(--ui-green)}.cs-upd-grp ul{display:flex;flex-direction:colu\
mn;
gap:5px;margin:0;padding-left:18px}.cs-upd-grp li{color:var(--ui-text-secondary);font-size:13.5px;line-height:1.45}.cs-upd-link{align-self:flex-start;margin:0 24px 12px}.cs-upd-foot{align-items:center\
;
border-top:1px solid var(--ui-stroke-secondary);display:flex;flex-wrap:wrap;gap:10px;padding:14px 24px}.cs-upd-fill{flex:1}.cs-upd-note{color:var(--ui-text-tertiary);font-size:12px}.cs-upd-ok{align-it\
ems:center;
color:var(--ui-green);display:flex;font:700 11px ${J};gap:8px;letter-spacing:.12em;text-transform:uppercase}.cs-upd-bar{background:var(--ui-bg-quaternary);height:3px;overflow:hidden}.cs-upd-bar i{
background:var(--ui-accent);display:block;height:100%;transition:width .3s}.cs-upd-wait{align-items:flex-start;background:color-mix(in srgb,var(--ui-yellow) 10%,transparent);border-radius:6px;color:va\
r(--ui-text-primary);
display:flex;font-size:13px;gap:8px;line-height:1.45;margin:0 24px 14px;padding:9px 11px}.cs-upd-wait>:first-child{color:var(--ui-yellow);flex:none;margin-top:2px}.cs-upd-steps{border-top:1px solid va\
r(--ui-stroke-secondary);
display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:16px 24px 18px}.cs-upd-steps li{align-items:center;color:var(--ui-text-tertiary);display:flex;font-size:13.5px;gap:10px}.cs-\
upd-steps
li>:first-child{box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:block;height:13px;width:13px}.cs-upd-steps li[data-state=done]{color:var(--ui-text-secondary)}.cs-upd-steps li[data-state=\
done]>
:first-child{color:var(--ui-green)}.cs-upd-steps li[data-state=now]{color:var(--ui-text-primary);font-weight:600}.cs-upd-pre{background:var(--ui-bg-quaternary);font:11.5px/1.5 ${J};margin:0;max-height\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var Zl=30*6e4,zS=5e3,US=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function jS(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
jS,"queuedSentence");function kp({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let l=We(),c=t.data?.plugin?.installed_in??null,d=c&&!c.linked?c.profile??null:null,
u=t.data?.plugin?.version??null,p=de(),f={connectionId:p.connectionId??"local",profile:d},h=js(e,f),g=[$,"plugin-update",d,f.connectionId],x=we({queryKey:g,queryFn:s(async()=>{let ee=await $o(c,p);return ee?
{target:ee,row:await sa(ee)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:Zl,staleTime:Zl/2,refetchOnWindowFocus:!1,retry:!1}),[y,b]=R({phase:"idle",step:0}),S=!!t.data?.restart_needed,
v=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,A=x.data?.target??null,k=x.data?.row??null,w=n&&d&&A&&!S&&!x.isError?cp(k,u):null,E=!!(w&&!w.latest),K=we({queryKey:[$,"releases",E],queryFn:s(
async()=>(await Zt(Rh,{tags:E},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!w||y.phase==="done"),refetchInterval:Zl,staleTime:Zl/2,refetchOnWindowFocus:!1,retry:!1}),C=K.data?.ok?K.data.releases:[],N=w?.latest??
(E?Ht(C.find(ee=>ee.sha===w.revision)?.version):null),M=!!w&&(!N||tn(N,u)),z=lp(C,u,N),P=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:B,setOpen:T,later:G,show:L,hide:I,initializedHere:j}=mb(
{ctx:e,scope:f,version:u,stale:S,state:y,setState:b,settled:v,studioExists:P,status:t.data,resolving:E&&K.isFetching&&!K.data,offer:M?w:null,latest:N}),W=D(!1),q=D({tried:!1,after:-1}),ae=v&&j&&S,V=M&&
y.phase==="idle"&&(B||!!y.queued)||y.phase==="partial"||ae,Q=we({queryKey:[$,"update-busy",f.connectionId],queryFn:s(async()=>Yt(await Us(P)),"queryFn"),enabled:n&&V,refetchInterval:zS,retry:!1}),oe=y.
raced&&(Q.dataUpdatedAt??0)>y.racedAt,te=!oe&&y.raced||(Array.isArray(Q.data)?Q.data:[]);_(()=>{oe&&b(ee=>({...ee,raced:void 0,racedAt:void 0}))},[oe]);let Z=s(ee=>r?US(ee):o||(te.length?Wn(te,ee):null),
"blockedFor"),he=Z("update"),pe=s(async(ee={options:{},offer:w,latest:N,owner:p,profile:d})=>{if(W.current||!A)return;let me=ze(e,h),le=!!me,{options:ue}=ee;if(ee.owner!==de()||ee.profile!==d||!le&&!zs(
ee.offer,w)){b({phase:"idle",step:0}),I();return}if(L(),he){o||b(Fe=>({...Fe,queued:ee}));return}W.current=!0,_n(!0),b({phase:"updating",step:0});let be,$e;try{let Fe=null;try{Fe=await Us(P)}catch(De){
be={kind:"failed",error:`Could not reach the hermretro profile (${String(De?.message??De)})`}}be??=await ia({install:A,studio:Fe,options:ue,expected:ee.offer,latest:ee.latest,root:t.data?.plugin?.root,
owner:p,pending:me,version:u,busy:s(()=>Yt(Fe),"busy"),confirmInstallIdle:i,onStep:s(De=>b(se=>({...se,step:De})),"onStep"),onWaiting:s(De=>b(se=>({...se,waiting:De})),"onWaiting"),mark:s(De=>Be(e,h,{
...f,...De,at:Date.now()}),"mark"),refused:s(()=>Be(e,h,null),"refused"),remember:s(De=>{$e={...De,from:me?.from??u,root:t.data?.plugin?.root},An(e,f,$e)&&Be(e,h,null)},"remember")})}finally{W.current=
!1,_n(!1)}if(p!==de())return;if(be.kind==="changed"){l.setQueryData(g,{target:A,row:be.row}),b({phase:"idle",step:0}),I();return}l.invalidateQueries({queryKey:[$]}),be.kind==="partial"||ze(e,h)&&["fai\
led","blocked"].includes(be.kind)?(Be(e,h,{...ze(e,h),at:Date.now(),error:be.error??null}),b({phase:"partial",step:0,error:be.error??null})):be.kind==="updated"?b({phase:"verify",step:2,marker:$e}):be.
kind==="current"?(b({phase:"idle",step:0}),G(),F.notify({kind:"success",message:"hermretro is already up to date."})):be.kind==="busy"?b(Fe=>({phase:le?"partial":"idle",step:0,error:le?Fe.error??null:
null,queued:le?!1:ee,raced:be.chats,racedAt:Q.dataUpdatedAt??0})):be.kind==="review"?b({phase:"review",step:0,review:be,attempt:ee}):b({phase:"failed",step:0,error:be.error,attempt:ee})},"start"),H=s(
async()=>{if(W.current)return;W.current=!0,_n(!0),b({phase:"updating",step:1});let ee;try{let me=null;try{let ue=de();me=await Us(P)??{...ue.discovery.selection,owner:ue}}catch(ue){ee={kind:"failed",error:`\
Could not reach the hermretro profile (${String(ue?.message??ue)})`}}let le=await $o(c,p);if(!ee&&!le&&d&&d!==ke&&(ee={kind:"failed",error:`Could not reach the ${d} profile, where hermretro is install\
ed`}),!ee&&le&&t.data?.plugin?.root)try{await Vl(le,me,t.data.plugin.root)}catch(ue){ee={kind:"failed",error:String(ue.message??ue)}}ee??=await aa({root:t.data?.plugin?.root,install:le,studio:me,busy:s(
()=>Yt(me),"busy"),confirmInstallIdle:i})}finally{W.current=!1,_n(!1)}if(p===de()){if(ee.kind==="busy")q.current={tried:!1,after:Date.now()},b({phase:"idle",step:0});else if(ee.kind==="failed")b({phase:"\
partial",step:0,error:ee.error,reloadOnly:!0});else{let me=ee.kind==="restart",le={result:"updated",external:!0,restart:me,gateways:me?[ee.gateway]:[],processes:me?{[ee.gateway]:ee.process}:{},from:u,
at:Date.now(),root:t.data?.plugin?.root};An(e,f,le),b({phase:"verify",step:2,marker:le})}l.invalidateQueries({queryKey:[$]})}},"reload"),Y=ae&&["idle","failed"].includes(y.phase)&&Array.isArray(Q.data)&&
(Q.dataUpdatedAt??0)>q.current.after&&!Z("reload");_(()=>{v&&j&&!S&&(q.current={tried:!1,after:-1})},[v,j,S]),_(()=>{Y&&!q.current.tried&&!W.current&&(q.current={...q.current,tried:!0},H())},[Y]),_(()=>{
let ee=y.queued||y.attempt;ee&&(!zs(ee.offer,w)||ee.owner!==p||ee.profile!==d)?(b({phase:"idle",step:0}),I()):y.queued&&y.phase==="idle"&&!he&&!W.current&&pe(y.queued)},[y.queued,y.attempt,y.phase,p,d,
he,w?.revision,w?.source,w?.latest]);let ne=s(async()=>{if(!(W.current||he)){W.current=!0,_n(!0),b({...y,restarting:!0});try{let ee=await fb(p,y.gateway,P,i);if(p!==de())return;ee?(l.invalidateQueries(
{queryKey:[$]}),b(me=>({phase:"verify",step:2,marker:me.marker}))):b(me=>({...me,restarting:!1}))}catch(ee){p===de()&&b(me=>({...me,restarting:!1,restartError:String(ee.message??ee)}))}finally{W.current=
!1,_n(!1)}}},"restart"),ge=s(()=>{I(),e.runAction?.("nav.commandPalette")?.ok||F.navigate(Co)},"commands"),_e=y.phase==="verify"?"updating":y.phase,Pe=y.activated??u;return{visible:_e!=="idle"||j&&M,ready:M,
external:y.external,from:y.from,checked:!!k,linked:!!c?.linked,phase:_e,step:y.step,blocked:y.queued&&he&&!o?jS(te,r):he,queued:!!y.queued,queueable:!o,waiting:y.waiting??null,error:y.error??null,discard:s(
()=>{W.current||p!==de()||!j||!v||ze(e,h)?.confirmed||Be(e,h,null)&&(I(),b({phase:"idle",step:0}),l.invalidateQueries({queryKey:g}))},"discard"),uncertain:_e==="partial"&&!y.reloadOnly&&!ze(e,h)?.confirmed,
review:y.review??null,version:Pe,latest:N,notes:z,installedNotes:y.from?lp(C,y.from,Pe):C.filter(ee=>ee.version===Pe),restartFor:y.restartFor,gateway:y.gateway,restarting:y.restarting,restartError:y.restartError,
restart:hp(p,y.gateway)?ne:null,commands:typeof e.runAction=="function"?ge:null,recheck:s(()=>b({phase:"verify",marker:y.marker,step:2}),"recheck"),open:B,setOpen:T,start:s(()=>{pe()},"start"),canFinish:v&&
j&&(y.reloadOnly||!!A),finish:s(()=>{y.reloadOnly?H():pe()},"finish"),agree:s(()=>{pe({...y.attempt,options:y.review.retry})},"agree"),cancel:s(()=>{b({phase:"idle",step:0}),!y.attempt||zs(y.attempt.offer,
w)?G():I()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(wn.releases)},"whatsNew"),openPlugins:s(()=>{I(),F.navigate(Co)},"openPlugins")}}s(kp,"usePluginUpdate");function Ap(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(Ap,"containTab");function Yo({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=D(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),Ap(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?m("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(Yo,"Opt\
ionsDialog");var no="Restart Hermes to load the updated plugin.";function qS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(qS,"requireAnswer");function rt({owner:e,route:t,revision:n}){return e===de()&&an(e,t,n)}s(rt,"bindingCurrent");function gr(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(gr,"repairable");async function xb(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>rt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await xt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(xb,"readAt");async function lt(e,t,n,r){return qS(await xb(
e,t,n,r))}s(lt,"requestAt");async function $s(e){return!!(await lt(e,Ct,{sync:!1,restart_only:!0})).restart_needed}s($s,"restartNeeded");function WS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=mt();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!Po(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return lt(l,Fn,{},5e3).then(c=>!rt(
l)||i!==mt()||i.selection?.route!==o||r!==ut.get()||!Po({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(WS,"returningProbe");function yb(e,t,n){let{owner:r,route:o}=e,i=ct(o)??n.profile?.name??
r.profile,l=t.find(c=>c.connectionId===(r.connectionId??"local")&&c.targetProfile===i&&c.profile===(o?.profile??r.profile));return{...e,activationRoute:l,data:{state:"legacy",status:n}}}s(yb,"legacy");
async function ca(e,t){let n=await $S(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await lt(n,Ct,{sync:!1}),o=typeof F.profileRoutes=="function"?await F.profileRoutes():[];return yb(
n,o??[],r)}s(ca,"readFirstRun");async function $S(e,t){let n=ut.get(),r={owner:e,revision:n,route:null},o=WS(r,t),i;try{if(i=await lt(r,Fn),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ee(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&rt(u)&&mt().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof F.profileRoutes=="function"?await F.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(ct(p)===ke)-+(ct(u)===ke)),d=!1;for(let u of c){if(i&&ct(u)!==ke)continue;let p={owner:e,revision:n,route:u},f;try{f=await lt(p,Fn)}catch(h){if(Ee(h).notLoaded)
continue;throw h}if(!(i&&f.installation!==i.installation)){if(f.studio_route||!i)return{...p,data:f,stale:!f.studio_route&&ct(u)===ke};d||=f.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...c.filter(p=>ct(p)===ke),null,...c.filter(p=>ct(p)!==ke)]){let p={owner:e,revision:n,route:u};try{let f=await lt(p,Ct,{sync:!1});if(f.plugin?.id==="hermretro")return yb(p,c,f)}catch(f){if(!Ee(f).notLoaded)
throw f}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s($S,"readBinding");async function vb(e,t=!1){let n=await ca(de());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await xb(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(vb,"studi\
oModels");function da(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(da,"deviceSoftware");function HS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=R(!1),u="Set up Chromatic",f=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=m("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&m("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Kt(n.bytes)]}),n&&a(Ut,{ctx:e,href:wn.terms,children:"ModRetro’s terms"}),!t&&a(Ut,{ctx:e,href:wn.quickstart,children:"Firmware & activation"}),r&&n&&
m("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(Yo,{title:u,
onCancel:i,actions:f,children:h}):a(vt,{open:!0,onOpenChange:g=>{g||i()},children:m(wt,{children:[a(gt,{children:a(bt,{children:u})}),h,a(Dt,{children:f.map(({label:g,run:x,disabled:y},b)=>a(U,{size:"\
sm",variant:b?"default":"outline",disabled:y,onClick:x,children:g},b))})]})})}s(HS,"SetupDialog");function ro(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=We(),c=D(null),
[d,u]=R(null),[p,f]=R(!1),h=re(yn);_(()=>(u(null),f(!1),()=>{c.current=null}),[h]);let g=s(w=>{c.current===w&&(c.current=null,u(null),f(!1))},"finish");_(()=>{let w=c.current;!i&&w&&!w.submitted&&g(w)},
[i]);let x=s(w=>{if(c.current!==w||!rt(w.target)||(n?n.current!==w.target:pt()?.route!==w.target.route))throw new Error("The studio connection changed.")},"check"),y=s((w,E)=>{c.current===w&&(g(w),w.submitted&&
l.invalidateQueries({queryKey:ln}),F.notify({kind:"error",message:nt(E,"set up your Chromatic")}))},"failed"),b=s(w=>{x(w),g(w),l.invalidateQueries({queryKey:ln}),r?.(),w.ready?.(w.target)},"done"),S=s(
async(w,E)=>{if(c.current)return;let K=n?n.current:{owner:de(),revision:ut.get(),route:pt()?.route},C={target:K,ready:E};c.current=C,f(!0);try{if(!K||!n&&K.route===void 0)throw new Error("Check the st\
udio connection.");x(C);let N=w?await lt(K,ws,{action:"prepare",game:w.id}):await lt(K,su,{action:"prepare"});x(C);let{download:M,hardware_enabled:z}=N;if(typeof z!="boolean"||M!==null&&M?.terms!==wn.
terms)throw new Error("Could not verify the Chromatic setup.");let P=!o&&!z;if(!M&&!P)return b(C);f(!1),u({task:C,download:M,enable:P})}catch(N){y(C,N)}},"start"),k=d&&a(HS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:w,download:E,enable:K}=d;if(!w.submitted){w.submitted=!0,f(!0);try{if(x(w),E){let C=await lt(w.target,su,{action:"install",reviewed:E,acceptVendorTerms:!0},24e4);if(x(w),C.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(K&&(await lt(w.target,ul,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");b(w)}catch(C){y(w,C)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:S,pending:p,dialog:k}}s(ro,"u\
seDeviceSetup");function Sp({ctx:e,flow:t}){let n=re(qt),r=n==="setup",o=D(null);_(()=>{n===null&&Ft("setup")},[n]),_(()=>()=>vn("setup"),[]);let i=we({queryKey:[$,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(zn,{id:Mt,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let l=r?i.data?.url??null:null,c=jn({ctx:e,frameRef:o,frameKey:l,visible:r});return r?i.isError||i.data?.error?a(Pn,{game:Eo,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Tn,{ctx:e,game:Eo,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(fr,{onBring:s(()=>Ft("setup"),"onBring"),where:"Playing beside the chat"})}s(Sp,"SetupDemo");function ua({binding:e}){let t=e?.route?.connectionId??sn(),n=fe(()=>({profile:ke,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!rt(e)?null:a($m,{toolset:"image_gen",profile:n},
t)}s(ua,"ImageSettings");var Ep={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function ec(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Ep[e.key]&&r.length?r[(o+Ep[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(ec,"moveFocus");function pa(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=Ep[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(pa,"radioProps");var Hs="[role^=menuitem]";function br(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=D({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let f=i??window,h=s(x=>{t.current&&!t.current.contains(x.target)&&p.current.onClose()},"away"),g=s(x=>{x.key==="Escape"&&(c&&x.stopPropagation(),d&&x.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return f.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{f.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(br,"useDismiss");function Cp(){let[e,t]=R(!1),n=D(null),r=D(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return br(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(Hs))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(Cp,
"usePop");var Kp=s(e=>e.target.matches(Hs)?ec(e,e.currentTarget,Hs):null,"menuKeys");var Vo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},YS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function wb(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(wb,"componentState");var kb={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function Np(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,f)=>p+(f[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Vo[u.id]).join(" + "),detail:Kt(l)+(c?" / "+Kt(c):"")+(d?" · "+Kt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=kb[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Vo[r.id]}}s(Np,"instal\
lActivity");function VS(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(VS,"statusLabel");function tc({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[l,c]=R(""),d=D(null),{data:u,progress:p,retry:f}=e,h=Object.keys(Vo).find(E=>wb(p,E)==="failed"),g=Np(p),x=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",b=VS(e,h,x,g);br(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let S=s(async E=>{i(!0),c("");try{await E(),e.reload()}catch(K){c(K.
message)}finally{i(!1)}},"act"),v=s((E,K,C=!1)=>a("button",{type:"button",disabled:o||C,onClick:s(()=>{S(K)},"onClick"),children:E},E),"action"),A=p?.state==="cancelled",k=h&&p.run.components[h].error,
w=l||e.error||f&&(k||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):m("div",{className:"cs-fr-install",ref:d,onKeyDown:s(E=>{E.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[m("button",{className:"cs-fr-chip",type:"button","aria-label":b,"aria-expanded":n,"data-problem":!!(y||f),onClick:s(()=>r(
!n),"onClick"),children:[a(O,{name:y||f?"warning":"cloud-download",size:14}),a("span",{role:"status",children:b}),a(O,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&m("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:x??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Vo).map(([E,K])=>{let C=wb(p,E);return m(
"div",{children:[K,a("span",{"data-state":C,children:C==="running"&&kb[p.run?.components?.[E]?.activity?.stage]||YS[C]})]},E)}),w&&a("p",{role:"alert",children:w}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):f?v(h&&!A?"Retry "+Vo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),gr(u)&&
v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(tc,"InstallStatus");var Ab=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Sb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var rc=[$,"install"],fa="installStartPending",Eb="start_admitted",QS=6e4,JS=new Set(["idle","running","done","failed","cancelled","interrupted"]),$n="The install status could not be confirmed.",Kb="Th\
e game tools are being installed.";function ma(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&JS.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(ma,"confirmedInstall");function Ys(e){return ma(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?Kb:null:$n}s(
Ys,"installBlock");function In(e){return e.storage.get(fa,null)}s(In,"pendingStart");function Nb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Nb,"val\
idAdmission");function oo(e,t){return Nb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(oo,"sameAdmission");function Rp(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(Rp,"installBusy");async function Cb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await Zt(Nn,o,3e4);if(ma(i))return i;n=i}catch(o){let{message:i,
notLoaded:l}=Ee(o);n={error:i,unsupported:l}}let r=e.getQueryData(rc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||$n}}s(
Cb,"fetchInstall");function nc(e,t){return e&&t?.ok===!0&&oo(e.admission,t.expired_admission)}s(nc,"expired");function Bp({ctx:e,enabled:t,polling:n}){let r=We(),o=D(!1),[i,l]=R(null),c=In(e),d=we({queryKey:rc,
queryFn:s(()=>Cb(r,In(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let A=v?.state?v.state.data:v;return In(e)||A?.ok===!1||Rp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&ma(d.data),p=Rp(
d.data),f=c&&!nc(c,d.data),h=i===!0||!!f&&oo(i,c.admission),g=d.isError?Ee(d.error).message:d.data?.error,x=f&&(c.error||$n)||!u&&(g||d.data&&$n)||null,y=!f&&!p&&u;return _(()=>{nc(c,d.data)&&oo(c.admission,
In(e)?.admission)&&e.storage.set(fa,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||In(e)||St())return null;o.current=!0,l(!0);let v=null;try{let{data:A}=await Zt(
Nn,{action:"prepare_start"},3e4);if(A?.ok!==!0||!Nb(A.admission))return{ok:!1,error:A?.error||$n};if(In(e)||St())return null;if(e.storage.set(fa,{admission:A.admission}),!oo(A.admission,In(e)?.admission))
return{ok:!1,error:$n};v=A.admission}catch(A){return{ok:!1,error:Ee(A).message||$n}}finally{o.current=!1,l(v)}try{let A;try{A=(await Zt(Nn,{action:Eb,admission:v},QS)).data}catch(E){A={error:Ee(E).message}}
let k=oo(v,A?.admission)&&ma(A,!0),w=A?.ok===!1&&(oo(v,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAVAILABLE"||A.error===`Unknown action '${Eb}'.`);if(!oo(v,In(e)?.admission))return null;
if(k){if(await r.cancelQueries({queryKey:rc}),!oo(v,In(e)?.admission))return null;r.setQueryData(rc,A)}if(k||w)e.storage.set(fa,null);else{let E=A?.error||$n;e.storage.set(fa,{admission:v,error:E}),A=
{...A,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),A}finally{l(A=>A===v?null:A)}},"start"),starting:h,unavailable:x,confirmIdle:s(async()=>{let v=In(e),A=await Cb(r,v),k=In(e);return o.current||
Rp(A)?Kb:v&&!nc(v,A)||k&&!nc(k,A)?k?.error||v?.error||$n:ma(A)?null:A.error},"confirmIdle"),updateBlock:x||(u?null:$n)}}s(Bp,"useInstall");async function XS(e){let{status:t}=e.data,n=ct(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==ke)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(no);let o={profile:n,route:r,owner:e.owner},i=await aa({install:null,studio:o,busy:s(()=>Yt(o),"busy"),loadedNow:s(()=>{if(!rt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await lt({...e,route:r},Nn,{action:"status"});return Ys(l)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
Wn(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(no)}s(XS,"activate");function Rb({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async()=>{
r(!0);try{await XS(e),rt(e)&&t()}catch(c){rt(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>F.navigate(Co),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(Rb,"LegacyGateway");function ha(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,l]=R(!1),[c,d]=R(""),u=We(),p=D(null),f=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??sn(),x=s(()=>u.invalidateQueries(
{queryKey:[$,"models",g]}),"invalidate"),y=s(()=>F.navigate(Ur("accounts",void 0,g)),"manage"),b=s(async S=>{let v={again:!1};p.current=v;let A=s(()=>p.current===v,"current");l(!0),d("");try{if(n&&!await n(
A)){v.again=!1;return}if(!h&&!S)return;let k=await vb(f,S);if(!A()||!rt(e))return;v.again||o(k),S&&x()}catch(k){A()&&!v.again&&(o(null),d(k.message))}finally{A()&&(p.current=null,v.again&&rt(e)?b(!1):
l(!1))}},"load");return zi(!t&&h,()=>{p.current?p.current.again=!0:b(!1)}),ce(()=>(o(null),e&&b(!1),()=>{p.current=null}),[f,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:x,refresh:s(()=>b(!0),"re\
fresh")}}s(ha,"useProviderCatalog");function Bb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=R(d?.provider?d:null),f=Cl(t?.providers??[],u?.provider??t?.provider),h=e.includes(f)?f:null,g=u?
h:h??e[0],x=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":x,b=g?.capabilities?.[y],S=!y||ar(b)?[]:lr(b),v=u?.effort??"",A=y&&(!v||S.some(([E])=>E===v)),k=s(
()=>{if(!A)return;let E={provider:g.slug,model:y,...v?{effort:v}:{}};p(E),n(E)},"submit"),w=s(E=>{let K=e.find(C=>C.slug===E);p({provider:E,model:K.models[0]})},"chooseProvider");return m("fieldset",{
disabled:c,children:[e.length?m(Ve,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:g?.slug??"",onChange:E=>w(E.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(E=>a("option",{value:E.slug,children:E.name||E.slug},E.slug))]})]}),g&&m("label",{className:"cs-fr-field",children:["Default model",m("select",{value:y,onChange:E=>p(
{provider:g.slug,model:E.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(E=>a("option",{value:E,children:Es(E)},E))]})]}),!!y&&(!!S.length||!A)&&
m("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...S].map(([E,K])=>a("button",{"ari\
a-pressed":E===v,onClick:()=>p({provider:g.slug,model:y,effort:E}),children:K},E))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),m("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!A,onClick:k,children:"Use for new games"})]})]})}s(Bb,"ProviderDefaults");function oc({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=R(!1),[c,d]=R(!1),[u,p]=R(""),f=!n,h=s(async w=>n&&await $s(t)?(w()&&d(!0),!1):w(),"beforeLoad"),{catalog:g,busy:x,error:y,manage:b,
invalidate:S,refresh:v}=ha(t,{paused:c,beforeLoad:h}),A=D(0);_(()=>()=>{A.current++},[t.data.session]);let k=s(async w=>{if(!rt(t))return;let E=++A.current,K=s(()=>E===A.current,"current");l(!0),p("");
try{if(r?.(w),w&&(Nl(e,w),f&&S()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!K()||!rt(t))return;o()}catch(C){K()&&(C.code==="UNKNOWN_ACTI\
ON"?d(!0):p(C.message))}finally{K()&&l(!1)}},"save");return c?a("p",{role:"alert",children:no}):m("section",{className:"cs-fr-providers",onKeyDown:w=>{w.key!=="Escape"&&w.key!=="Tab"&&w.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),x&&a("p",{role:"status",children:"Checking models…"}),a(Bb,{saved:Kl(e),saving:i,options:Lo(g),catalog:g,busy:x,
save:k,settings:f,refresh:()=>{p(""),v()},manage:b})]})}s(oc,"ProviderPicker");var ga=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var ZS=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],Mb={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function eE({manifest:e,blocker:t,begin:n,busy:r}){return m("div",{className:"cs-fr-intro",children:[...ZS.
map(([o,i])=>m("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),m("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Kt(e.bytes,
{approx:!0})} download · ${Kt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(eE,"Welcome");function Mp({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async x=>{if(!n){r(!0),i("");try{await x(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=Np(u),f=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?m("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:ga}),a(st,{quiet:!0,children:Mb.checking})]}):m("main",{className:"cs-fr","data-scene":c,style:g&&f!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,f))/100)}:
void 0,children:[a("style",{children:ga}),a(Yr,{id:"platformer"}),m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${Sb}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:Ab,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(eE,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(Rb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(oc,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Mb[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),gr(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&m("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(x=>Vo[x]??x).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(f===null?"":`${f}%`)}),a("progress",{max:100,value:f??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(Mp,
"FirstRunScreen");var sc="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function ic({status:e,removeTools:t}){let n=We(),[r,o]=R("idle"),i=Ws(),l=s(async()=>{if(St()){
F.notify({kind:"error",message:fn}),o("idle");return}o("working");try{let c=t?await t():(await Zt(Ti,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");F.notify({kind:"\
success",message:`Downloaded tools removed (${Kt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ee(c);F.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),xl(),n.resetQueries({queryKey:To})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(ic,"useRemoveTools");function Pb({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=ic(
{status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-row",children:[a("span",{children:sc}),a(U,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(U,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(U,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Pb,"RemoveTools");function Tb(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return lt(e,Fn,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(Tb,"sender");function Qo({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,l]=R(!1),c=re(F.state.connectionId),d=re(F.state.profile),u=D(null),p=D(0),f=Le(async()=>{let v=++p.current;try{let A=await ca(de()),k,w;e&&A.data.completed&&A.data.studio_route&&
(k=await lt(A,Ct,{sync:!1}),w=await lt(A,Bi)),v===p.current&&(u.current=A,n({first:A.data,data:k,report:w}),o(""))}catch(A){v===p.current&&o(A.message)}},[e]);_(()=>(u.current=null,n(null),f(),()=>{p.
current++}),[f,c,d]);let h=Le((...v)=>Tb(u.current)(...v),[]),g=s(async v=>{l(!0);try{await v(),await f()}catch(A){o(A.message)}finally{l(!1)}},"act"),x=Le(()=>$s(u.current),[]),y=Le(()=>lt(u.current,
Ti,{},12e4),[]),b=Le((v,A,k)=>lt(u.current,v,A,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:f,request:h,read:b,act:g,removeTools:y,hold:s(()=>{let v=u.current;return{request:Tb(
v),removeTools:s(()=>lt(v,Ti,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}s(Qo,"useStudioSetup");var _b=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var ac=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${_b}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${J};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${He};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
ar(--ui-text-secondary);
font-size:14px;line-height:1.6;margin:0;max-width:62ch;text-wrap:pretty}.cs-small{color:var(--ui-text-tertiary);font-size:12px;line-height:1.55;margin:0}.cs-faint{color:var(--ui-text-quaternary);font-\
size:11.5px;
line-height:1.5;margin:0;overflow-wrap:anywhere}.cs-mono{font-family:${J}}.cs-row{align-items:center;display:flex;flex-wrap:wrap;gap:8px}.cs-col{display:flex;flex-direction:column;gap:8px;min-width:0}\

.cs-grow{flex:1}.cs-error{color:var(--ui-red);font:12px/1.5 ${J};margin:0;overflow-wrap:anywhere;white-space:pre-wrap}.cs-warn{color:var(--ui-yellow)}.cs-bad{color:var(--ui-red)}.cs-good{color:var(--u\
i-green)}
.cs-foot{border-top:1px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:10px;padding-top:16px}.cs-screen{aspect-ratio:10 / 9;background:var(--ui-bg-tertiary);display:block;image\
-rendering:pixelated;
object-fit:cover;width:100%}.cs-screen.ph{align-content:center;color:var(--ui-text-quaternary);display:grid;font:700 10px/1.4 ${J};letter-spacing:.1em;padding:10px;text-align:center;text-transform:upp\
ercase}
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Pp({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:f,request:h,act:g,removeTools:x}=Qo({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
b=ro(e,{softwareOnly:!0,binding:d,refresh:f}),S=i?.data?.deps?.device_cli,v=da(S),A={data:i?.data,refetch:f},k=(i?.report?.components??[]).filter(w=>w.detected);return m("section",{className:"cs-maint\
enance",children:[a("style",{children:ac+ga}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(w=>`${w.label??w.id} ${w.detected}`)].filter(Boolean).join(" · ")}),a(U,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(U,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),gr(i?.first)&&a(U,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&m("div",{children:[t?a(oc,{ctx:e,binding:y,onDone:s(()=>{n(!1),
f()},"onDone")}):a(U,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(U,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(ua,{binding:y}),
a(Pb,{status:A,removeTools:x}),m("details",{children:[a("summary",{children:"Chromatic"}),S?.state==="unsupported"?a(Xi,{tone:"warn",children:S.detail}):a(U,{disabled:c||!v.missing||b.pending,onClick:s(
()=>{b.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a(Ut,{ctx:e,href:wn.quickstart,children:"Firmware & activation"}),b.dialog]})]})]})}s(Pp,"Setu\
pSettings");var tE=new Set(["failed","cancelled","interrupted"]),Ib="Restart Hermes to finish.",Vs=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),nE={state:"checking"},xr=null;function Jo(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(Jo,"canDraft");function lc(e,t){let n=!!(Jo(
e)&&e.studio_route&&e.build_ready&&!Vs(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(lc,"buildAccess");function cc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(cc,"sameOperation");function rE(e,t,n){if(Vs(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(rE,"nextDelay");function Tp(e){let t=re(F.state.gateway),n=re(ut),r=re(yn),o=re(bl),i=D(null),[l,c]=R(null),d=D(null),[u,p]=R(null),[f,h]=R(0),g=Le(()=>h(P=>P+1),[]),x=Le(async(P,B={},T)=>{let G=i.
current;if(!G||G.owner!==r)throw new Error("Reconnect to the current studio.");let{session:L,operation:I,snapshot:j}=G.data;return lt(G,Fn,{session:L,operation:I,snapshot:j,...B,action:P},T)},[r]),y=Le(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return $s(i.current)},[r]),b=D(null),S=D(null),v=D(null),A=D({}),k=D(null),w=D(null);_(()=>{let P=s(()=>{k.current=
w.current},"online"),B=s(()=>{k.current=null},"offline");return window.addEventListener("online",P),window.addEventListener("offline",B),()=>{window.removeEventListener("online",P),window.removeEventListener(
"offline",B)}},[]),_(()=>{let P=!0,B,T,G=!1,L=!1,I="",j=s(te=>{if(P){if(te.state==="ready"){let Z=JSON.stringify([r,n,te.arrived??!1,te.data]);if(Z===I)return;I=Z}else I="";p({owner:r,revision:n,tools:o,
...te})}},"publish"),W=s(te=>{P&&(clearTimeout(B),L=te===3e4||te===Mo,B=setTimeout(oe,te))},"later"),q=s(()=>{if(P){if(document.visibilityState==="hidden"){L&&(clearTimeout(B),G=!0);return}G&&(G=!1,W(
0))}},"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",q);function ae(te){xr={owner:r,revision:n,route:i.current.route,data:te,workspace:d.current};let Z=!!(te.session&&
b.current===te.session);j({data:te,state:"ready",returning:Z?null:zh(i.current),arrived:Z}),typeof document<"u"&&document.visibilityState==="hidden"?G=!0:W(Po(i.current)?Mo:3e4)}s(ae,"ready");async function V(te,Z){
let pe=await x(Z?"verify_build":"verify");if(P){if(pe?.studio_route&&rt(te)&&cc(te.data,pe)&&te.data.snapshot===pe.snapshot&&!Vs(pe)){if(!Z&&pe.completed&&pe.state==="ready"){i.current={...te,data:pe},
ae(pe);return}if(Z?.state==="running"&&pe.build_ready&&pe.state==="installing"){i.current={...te,data:pe},j({data:pe,state:pe.state,progress:Z,...lc(pe)}),W(500);return}}W(0)}}s(V,"verify");let Q=!u&&
!w.current?xr:null;async function oe(){L=!1;let te=Q;Q=null;let Z=!1,he=!1;try{let pe=T?{...T,data:await lt(T,Fn)}:await ca(r,te);if(!P)return;i.current=pe,d.current=Xg(pe),Zg({storage:e.storage,workspace:d.
current});let H=pe.data;if(w.current={installation:H.installation,session:H.session,operation:H.operation},cc(k.current,H)||(k.current=null),T){let ue=T.data;if(pe.data.installation===ue.installation&&
pe.data.state===ue.state&&pe.data.snapshot===ue.snapshot&&pe.data.studio_route===ue.studio_route&&pe.data.session===ue.session&&pe.data.operation===ue.operation){j({state:"error",data:H,...lc(H),error:T.
problem||"Studio verification could not be confirmed."}),W(4e3);return}T=null}let Y=H.state;if((Y!=="ready"||!H.studio_route)&&(xr=null),Y==="ready"&&H.studio_route){ae(H);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(Y)){j({data:H,state:Y,shown:pe}),W(4e3);return}if(!H.completed&&H.session&&H.provider_decision!=="legacy"&&(b.current=H.session),Y==="recover"||Y==="installing"&&
H.profile_state==="missing"){j({data:H,state:"profile"}),await x("profile"),W(0);return}if(Y==="verify"||Y==="connect"){if(pe.stale){j({data:H,state:"error",error:Ib}),W(1800);return}j({data:H,state:"\
connect"}),H.studio_route?(Z=!0,await V(pe)):W(1800);return}if(!["installing","repair"].includes(Y))throw new Error("Reconnect to the updated HermRetro plugin.");Y==="installing"&&H.profile_state==="o\
wned"&&!H.completed&&!H.build_ready&&(H.provider_decision==="pending"||Jo(H))&&p(ue=>ue?.owner===r&&ue.revision===n&&ue.state===Y&&cc(ue.data,H)&&ue.data.snapshot===H.snapshot&&ue.data.studio_route===
H.studio_route&&ue.data.provider_decision===H.provider_decision&&ue.data.image_decision===H.image_decision&&!ue.buildReady?ue:{owner:r,revision:n,state:Y,data:H});let ne=(await lt(pe,Nn,{action:"statu\
s",progress_only:!0})).install;if(!P)return;if(!ne||typeof ne.state!="string")throw new Error("The installer could not be reached.");let ge=ne.state==="running"||ne.elsewhere||ne.worker_left,_e=ne.state===
"interrupted"&&ne.resumable,Pe=ne.state==="failed"&&ne.code==="NETWORK"&&ne.retry_network&&cc(k.current,H)&&window.navigator.onLine!==!1,ee=H.admitted&&ne.run_id===H.operation&&(_e||Pe),me=Y==="repair"&&
!["cancelled","interrupted"].includes(ne.state);if(!ge&&(me||ee)&&!ne.cancel_requested_at&&!H.repair_paused&&S.current!==H.operation){k.current=null,S.current=H.operation;let ue=await x("retry_install",
{automatic:!0});S.current=ue.operation??H.operation,W(0);return}if(!ge&&Y==="installing"&&(!H.admitted||ne.run_id!==H.operation)&&(ne=(await x("install")).install,!P))return;let le=!ge&&(tE.has(ne.state)||
Y==="repair");if(pe.stale&&ne.state==="done"&&!ge&&!le&&!Vs(H)){j({data:H,state:"error",error:Ib}),W(1500);return}if(j({data:H,state:"installing",progress:ne,retry:le,...lc(H)}),Jo(H)&&H.image_decision===
"pending"){he=!0,await x("skip_image"),W(0);return}if(Jo(H)&&H.studio_route&&H.build_ready===!1&&!Vs(H)&&ne.state!=="done"&&ne.run_id===H.operation&&!ne.worker_left&&v.current!==H.operation&&["gbdk","\
cli"].every(ue=>ne.run?.components?.[ue]?.state==="done")){await V(pe,ne),P&&(v.current=H.operation);return}if(le){W(4e3);return}ne.state==="done"&&H.studio_route&&!Vs(H)&&!ge?(Z=!0,await V(pe)):W(rE(
H,ne,A.current))}catch(pe){if(pe.code==="SETUP_CHANGED"||pe.code==="INSTALL_IN_PROGRESS")W(1500);else if(P){xr=null,I="";let H=i.current,Y=H?.owner===r&&H.revision===n?H.data:null,ne=lc(Y,pe.code),ge=!Z&&
!he&&Y?.state==="installing"&&Y.profile_state==="owned"&&Y.provider_decision==="pending";j({state:ge?"installing":"error",error:pe.message,data:Y,...ne}),Z&&(!pe.answered||ne.buildReady)&&(T={...H,problem:pe.
message}),(!Z||T)&&W(4e3)}}}return s(oe,"tick"),t==="open"?oe():(i.current=null,p(null)),()=>{P=!1,clearTimeout(B),typeof document<"u"&&document.removeEventListener("visibilitychange",q)}},[t,r,n,o,f,
x]);let E=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),K=!u&&xr?.owner===r&&xr.revision===n,C=E?u:K?{data:xr.data,state:"ready"}:nE,N=!E&&u?.state==="ready",M=E?i.current:null,z=K?Po({data:xr.
data}):N&&!!u.returning;return{...C,workspace:K?xr.workspace:d.current,awaiting:z,reconciling:N,state:t==="open"||C.state==="ready"?C.state:"offline",request:x,reload:g,restartNeeded:y,binding:M,selectModel:s(
P=>c({owner:r,session:C.data.session,pick:P}),"selectModel"),setupModel:l?.owner===r&&l.session===C.data?.session?l.pick:null,read:M?(P,B,T)=>lt(M,P,B,T):null,adopt:s(()=>lt(C.shown,Fn,{action:"adopt",
session:C.data.session,snapshot:C.data.snapshot,adoptable:C.data.adoptable}),"adopt"),cancel:s(async()=>{let P=i.current;if(!P||C.progress?.run_id!==P.data.operation)throw new Error("This install chan\
ged.");await lt(P,Nn,{action:"cancel",run_id:P.data.operation}),g()},"cancel")}}s(Tp,"useFirstRun");async function oE(e){if(St())throw new Error(fn);let{data:t}=await Zt(fl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(oE,"createStudioProf\
ile");var _p=null;function Ip(e){return _p??=oE(e).finally(()=>{_p=null}),_p}s(Ip,"createStudioProfileOnce");function sE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(sE,"nodeState");var Db={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function iE(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(iE,"toolchainState");function Dp({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?sE(r.node).ok?iE(r,n):"blocked":"waiting"};return Object.keys(
Db).map(i=>({id:i,title:Db[i],state:o[i],complete:o[i]==="done"}))}s(Dp,"computeSteps");var Ob={profile:"Studio profile",toolchain:"Game toolchain"};function Op({step:e}){return m("div",{className:"cs-repair",role:"status",children:[a(O,{name:"warning",size:14}),a("span",{children:`${Ob[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(U,{size:"sm",variant:"outline",onClick:s(()=>F.navigate(Qm),"onClick"),children:"Repair"})]})}s(Op,"RepairBanner");function Gp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=D(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=D(null),f=D(!1),h=D({fetching:!1,at:0,answerAt:0});_(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),_(()=>{if(i==="running"&&(f.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,x=h.current,y=x.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),b=e.isFetching?x.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let S=!f.current&&e.verified&&e.verified===t.data.install.run_id;
f.current=!1,!S&&(!g||!b)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",x={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===x.fast&&y.pollDoctor===x.pollDoctor?y:
x)},[o?.state,l])}s(Gp,"useInstallVerification");var ba=new WeakMap;async function Gb(e){if(!e)return null;let{owner:t}=e;try{if(!await Lp()&&!ba.has(t))return e;let r=Symbol();ba.set(t,r);let o=await e.afterInstall();return o?.latest()&&ba.get(t)===
r&&ba.delete(t),o}catch(n){throw ba.set(t,Symbol()),n}}s(Gb,"prepareBuildChat");async function Lp(){let e=await ve(ou,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(no):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(Lp,"waitForPlugins");async function Hn(e){let t=await ve(ou,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(Hn,"buildRpc");var so=s(e=>e.key??e.path,"attachmentKey");function Fp(e,t){let n=new Set(e.map(so));return[...e,...t.filter(r=>!n.has(so(r)))]}s(Fp,"mergeAttachments");var aE=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine"),dc=s((e,t)=>t.length?`${t.map(aE).join(`
`)}
${e}`:e,"messageWithAttachments");var xa="chromatic_present_game",Xo="chromatic_rom_build",Lb=new Set([Xo,"chromatic_web_preview"]),uc="chromatic_build_report",io="delegate_task";var pc=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],Up="async_delegation_complete",lE=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var dt=s(e=>typeof e=="string"?e:"","text"),Dn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),yr=s((e,t=220)=>{let n=dt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function ya(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(ya,"helperStatus");var zb=s(e=>e.status!=="working","settled");function cE(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(cE,"withTail");
function dE(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(dE,"activityOf");function Ub(e={},t,n=Date.now()){let r=t.payload??{},o=dt(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&zb(i))return e;let c=t.type==="subagent.complete",d=c?ya(dt(r.status),!0):
"working",u=t.type==="subagent.tool"&&dt(r.tool_name)?{name:r.tool_name,text:yr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&yr(r.text)?{text:yr(r.
text)}:null,f=Dn(r.duration_seconds),h={id:o,parentId:dt(r.parent_id)||i?.parentId||null,depth:Dn(r.depth)??i?.depth??1,goal:dt(r.goal)||i?.goal||"",model:dt(r.model)||i?.model||null,delegationId:dt(r.
delegation_id)||i?.delegationId||null,childSession:dt(r.child_session_id)||i?.childSession||null,taskIndex:Dn(r.task_index)??i?.taskIndex??0,taskCount:Dn(r.task_count)??i?.taskCount??1,status:d,activity:dE(
i?.activity??null,t.type,u,p),tail:u?cE(i?.tail??[],u):i?.tail??[],summary:c&&yr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?f:null},g={...e,[o]:h},x=Object.keys(
g);for(let y of x.slice(0,Math.max(0,x.length-60)))delete g[y];return g}s(Ub,"reduceHelpers");function jb(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=dt(o?.subagent_id),l=r[i];
if(!i||l&&zb(l))continue;let c=ya(dt(o.status)),d=Dn(o.started_at),u=dt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:dt(o.parent_id)||l?.parentId||null,depth:Dn(o.depth)??l?.depth??1,goal:dt(o.goal)||l?.goal||"",model:dt(o.model)||l?.model||null,delegationId:dt(o.delegation_id)||l?.delegationId||null,childSession:dt(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(jb,"rosterHelpers");function Fb(e,t){return{
index:Dn(e.task_index)??t,status:ya(dt(e.status)||(e.error?"failed":"completed"),!0),summary:yr(e.summary||e.error,400)||null,duration:Dn(e.duration_seconds),subagentId:dt(e.subagent_id)||null,model:dt(
e.model)||null}}s(Fb,"outcomeOf");var zp=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function qb(e){if(!e||typeof e!="object")return null;let t=zp(e.results),n=dt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>yr(d,400)):[],o=zp(e.refused).map(Fb),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>dt(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:zp(e.units).
map(d=>({delegationId:dt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Dn(u)!=null):[]})),results:t.map(Fb)}}s(qb,"delegationOf");var uE={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},pE=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,fE=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function mE(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(mE,"metadataOf");function hE(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(fE)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:ya(l[2],!0),summary:yr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:ya(t,!0),summary:yr(
r,400)||null,duration:o?Number(o):null}]:[]}s(hE,"noticeTasks");function fc(e){return e?.display_kind?e.display_kind===Up:lE.test(dt(e?.text??e?.content))}s(fc,"isHelperNotice");function mc(e,t=dt(e?.
text)||dt(e?.content)){let n=mE(e),r=dt(e?.display_text)||dt(n.display_text),o=pE.exec(r.trim()),i=hE(t),l=Dn(n.task_count)??(i.length||1),d=(Dn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?uE[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:dt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:yr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(mc,"helperNotice");function hc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(hc,"noticesOf");function gc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(gc,"noticedTask");var gE=new Set(["added","changed","removed"]),bE=new Set(["passed","failed","not run","blocked","needs review"]),xE=100,yE=9,vE=160,mn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),Qs=s((e,t,n)=>Array.isArray(e)?e.map(r=>mn(r,n)).filter(Boolean).slice(0,t):[],"lines");function jp(e,t,n=null){let r=mn(e,vE);return r?{reason:r,notVerified:Qs(t,8,300),notCurrent:mn(n,300)}:null}
s(jp,"normalizeUnfinished");function qp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(qp,"mergeUnfinished");function Wp(e){if(!e||typeof e!="object")return null;let t=mn(e.title,60),n=mn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:mn(o?.id,yE),text:mn(o?.text,100),result:bE.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,xE);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:gE.has(o?.kind)?o.kind:"changed",text:mn(o?.text,140),asset:mn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:mn(o?.
check,80),question:mn(o?.question,140),works:mn(o?.works,32),issues:Qs(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:Qs(e.tested,6,100),untested:Qs(e.untested,6,100),
checks:r,difficulty:mn(e.difficulty,240),notes:Qs(e.notes,3,200),suggestions:Qs(e.suggestions,4,60),unfinished:jp(e.unfinished,e.notVerified)}}s(Wp,"normalizeReport");var va=s(e=>`${e.id} · ${e.text}`,
"checkLine");function Wb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(va)],failed:t.filter(r=>r.result==="failed").map(
va),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${va(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(Wb,"reportLines");var Js=s((e,t)=>String(e??"")===uc?Wp(t):null,"rep\
ortOf");function Yn(e){if(e&&typeof e=="object")return e._multimodal?Yn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Yn,"toolResultObject");function Hb(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(Hb,"toolBuildRef");function Yb(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(Yb,"jsonValue");function $b(e){let t=Yb(e);return t&&typeof t=="object"?t:null}s($b,"callArgs");function On(e,t,n){let r=$b(n);if(t==="to\
ol_call"){let o=Yb(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:$b(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(On,"unwrapCalls");function bc(e){let t=Yn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(bc,"toolFailed");function wE(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(wE,
"engineError");var kE=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
AE=16;function Zo(e){if(!e||typeof e!="object")return null;let t={};for(let n of kE){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,AE).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(Zo,"stepArgs");function xc(e,t,n=!0){let r=Yn(t),o=n&&e===Xo?Hb(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},c=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===uc&&i.ok===!0?
Wp(i.report):null,p=String(e??"")===xa&&i.ok===!0,f=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===io?qb(i):null;return{error:(c(i.error)??wE(i,l))?.
slice(0,400)??null,projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...f.length?{assetPaths:f}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
jp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(xc,"step\
Info");function vr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(vr,"withInfo");var yc=ye(null),$p=s(()=>yc.get(),"buildShowing"),ao=ye({});function Zs(e,t){let n=ao.get();ao.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Zs,"injectBuildDraft");var Ne=ye({}),vc=s(e=>!!(e?.runtime&&
!e.busy&&!e.opening&&!e.queued?.length&&!e.outbox?.rows.length&&!e.lost?.length),"buildChatIdle"),lo=ye(new Set),hn=new Map,wa=s(e=>hn.has(e),"isBuildSession"),Xs=new Map,Vb=["message.start","message.\
delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.start","tool.progress","tool.complete","approval.request","\
clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...pc],ei=ye(null),Hp=s((e,{key:t,id:n,origin:r})=>ei.set({stored:e,key:t,id:n,origin:r}),"openHelperP\
anel"),wc=s(()=>ei.set(null),"closeHelperPanel"),kc=s(()=>typeof tr=="function"?tr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(16).slice(2)}`,"newId");async function Yp(){
let e=pt()?.route;if(!e||typeof F.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??sn(),ct(e)??"default"]),n=Xs.get(t);if(n){await n;return}let r=Promise.resolve().then(()=>F.retainProfile(
e,{spawnPriority:"foreground"})).catch(o=>{Xs.get(t)===r&&Xs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ee(o).message)});Xs.set(t,r),await r}s(Yp,"retainCh\
atRoute");function Ac(e){return{...e,outbox:null,delivering:null,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,failure:null}}s(Ac,"detachedChat");function Qb(){
for(let n of Xs.values())n.then(r=>r?.()).catch(()=>{});Xs.clear(),hn.clear();let e=Ne.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.length){let n={...e};for(let[r,o]of t)n[r]=Ac(
o);Ne.set(n)}}s(Qb,"releaseBuildChats");async function ft(e,t={},n){let r=pt();if(!r)throw new Un;return xt(r.route,e,t,n,{spawnPriority:"foreground"})}s(ft,"chatRequest");function Jb(e=[]){let t=new Set(
e);for(let[n,r]of hn)t.has(r)&&hn.delete(n);for(let n of t)Ne.get()[n]&&Oe(n,r=>({...Ac(r),busy:!1,missing:!0,deleted:!0}))}s(Jb,"forgetDeletedChats");function Oe(e,t){let n=Ne.get(),r=n[e]??{stored:e,
items:[],busy:!1,segments:{}},o=t(r);o!==r&&Ne.set({...n,[e]:o})}s(Oe,"patchChat");function Xb(e,t){return ku(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&El.has(e?.provider)?{fast:e.fast}:
{}}}s(Xb,"newChatChoice");var Zb=new Map;async function Sc(e,t){let n=Ne.get()[e];return n?.runtime?(Oe(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:wr(e)):{ok:!1}}s(Sc,"pic\
kBuildModel");async function wr(e,{confirmed:t=!1}={}){let n=Ne.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Oe(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ft(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Oe(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Oe(e,c=>vr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ft("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Oe(e,l=>vr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ft("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),Oe(e,l=>vr(l,{fast:o}))),Oe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,f=c&&c!==r?c:null;return f?{...p,heldPick:f}:p});let i=Ne.get()[e];return i?.
heldPick&&!i.busy&&wr(e),{ok:!0}}catch(o){let{message:i}=Ee(o);return Zb.set(e,Date.now()),Oe(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),F.notify({kind:"error",message:`Could\
 not switch: ${i}`}),{ok:!1}}}s(wr,"applyBuildPick");async function ex(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ne.get()[e];if((Zb.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await wr(e)}return{ok:!0}}s(ex,"settleBuildPick");function tx(e){Oe(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(tx,"cancelBuildPick");var SE=200;function EE(e){let t=hc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===io&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!gc(t,
o,i)))}))}s(EE,"helpersMayRun");async function nx(e){let t=Ne.get()[e];if(!(!t?.runtime||!EE(t.items??[])))try{let n=await ft("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Oe(e,
r=>({...r,helpers:jb(r.helpers,n.subagents)}))}catch{}}s(nx,"refreshHelpers");async function Ec(e,t){let n=Ne.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ft("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ee(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&F.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(Ec,"stopHelpers");async function rx(e,t,n=null){let r=Ne.get()[e]?.runtime;return r?ft("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:SE,...n?{cursor:n}:{}}):
null}s(rx,"readHelperTranscript");var CE=new Set(["signature","projection","data","type"]);function Vp(e,t){if(Array.isArray(e))e.forEach(n=>Vp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))CE.has(n)||Vp(r,t)}}s(Vp,"nestedReasoning");function KE(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),Vp(o,r);return n.join(`

`)}s(KE,"detailsText");function ox(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(ox,"displayRows");function sx(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??KE(n?.reasoning_details)}s(sx,"storedThough\
t");function Qp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(Qp,"settledThoughts");function ix({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(ix,"thoughtBeforeWords");function NE(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(NE,"messageText");function RE(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(RE,"matchingStep");function kr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=ox(n),c=new Map,d=!1,u=null,p=0,f=0,h=null,g=r?new Map:null,x=s(()=>{if(d){let b=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:b,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((b,S,v,A,k)=>{let w={id:`history-${p++}`,gatewayId:b.
id,name:b.name,args:Zo(b.args),report:Js(b.name,b.args),state:b.name===Xo?"unknown":"done",startedAt:S},E=i[i.length-1];return r&&Object.assign(w,{sent:b.args,call:`${A}:${v}`,member:k}),E?.kind==="to\
ols"?E.tools.push(w):i.push({kind:"tools",tools:[w]}),w},"addTool");for(let b of Array.isArray(e)?e:[]){if(!b||b.display_kind==="hidden")continue;let S=b.display_kind==="steer"?l?.get(b.row_id):null,v=NE(
S??b),A=Number.isFinite(b.timestamp)&&b.timestamp>0?b.timestamp:null,k=A===null?null:A*1e3;if(b.role==="user"){if(!v.trim())continue;if(fc({...b,text:v})){let E=mc(b,v);x(),i.push({kind:"user",text:E.
title,at:k,notice:E});continue}let w=b.display_kind==="steer";w||x(),i.push({kind:"user",text:v,at:k,followup:w})}else if(b.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++f,at:k,took:k&&h?(k-
h)/1e3:null});let w=sx(b,l);w&&i.push({kind:"thought",open:!1,held:!0,text:w,at:k}),v.trim()&&i.push({kind:"assistant",open:!1,text:v,at:k});for(let E of Array.isArray(b.tool_calls)?b.tool_calls:[]){let K=E?.
id??null,C=E?.function?.name??E?.name,N=g?.get(K)??0,M=On(K,C,E?.function?.arguments??E?.args).map((z,P)=>y(z,k,K,N,P));g?.set(K,N+1),K&&c.set(K,{name:C,steps:M,finished:new Set})}}else if(b.role==="t\
ool"){d=!0;let w=b.tool_call_id??null,E=b.name??b.tool_name,K=c.get(w),C=On(w,E,b.args),N=v||b.content,M=Yn(N),z=bc({result:M})?Symbol():null,P=C.length===1&&(!K||K.steps.length===1),B=K?.name==="tool\
_call"&&C.length===1&&["tool_call","tool"].includes(C[0].name),T;B&&(P||z)?T=K.steps.filter(G=>!K.finished.has(G)):T=C.map((G,L)=>{let I=RE(K,G,L,C.length)??y(G,k,w,(g?.get(w)??0)-1);return I.args=I.args??
Zo(G.args),r&&(I.sent=I.sent??G.args),I});for(let G of T)G.finishedAt=k,k&&G.startedAt&&(G.duration=Math.max(0,(k-G.startedAt)/1e3)),P&&typeof w=="string"&&A!==null&&(G.resultCall={id:w,timestamp:A}),
N&&(r&&(G.returned=N),G.info=xc(G.name,N,P)??G.info,z?(G.state="failed",G.failureId=z):G.state==="unknown"&&(G.info?.buildRef||M?.ok===!0||M?.structuredContent?.success===!0)&&(G.state="done")),K?.steps.
includes(G)&&K.finished.add(G);K&&(B||K.finished.size===K.steps.length)&&c.delete(w)}k&&(u=k),o&&(h=k)}if(t)for(let[b,{steps:S,finished:v}]of c)for(let A of S.filter(k=>!v.has(k)))Object.assign(A,{state:"\
running",callId:b,turn:null});else x();return i}s(kr,"historyItems");async function Cc(e,t){let n=await ve(yh,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(Cc,"requestBuildSnapshots");function Kc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(Kc,"snapshotFor");var BE=400;async function ax(e){let t=(await ft("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(ax,"thoughtsShown");async function ME(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===Xo&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await Cc(t,e).catch(()=>!1);return new Set(
r.filter(i=>Kc(i,o)))}s(ME,"confirmedBuilds");function lx(e,t,n,r){return[r.some(o=>o.held)?ax(n).then(o=>({shown:o,confirmed:new Set})):null,ME(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(lx,"historyAnswers");function cx(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Ne.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,BE);Promise.all(t).then(r)})}s(cx,"answersSo\
on");function dx(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:Qp(r,t)}s(
dx,"answered");async function ux(e,t){if(!Ne.get()[e]?.items.some(r=>r.held))return;let n=await ax(t);n!==null&&Oe(e,r=>({...r,items:Qp(r.items,n)}))}s(ux,"settleThoughts");var ti=s(e=>e.items[e.items.length-1],"lastItem");function Nc(e){let t=ti(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(Nc,"closeThought");function yt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:Nc(e)}s(yt,"sealText");function PE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...Nc(
e),reply:{text:t,at:n}}}s(PE,"holdWords");function TE(e,t,n){let r=ti(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=yt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(TE,"appendThought");function Jp(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(Jp,"updateTool");function es(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(es,"touched");function _E(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===io&&r.state==="running"))return!0}return!1}s(_E,"waitsOnHelpers");function ka(e,t){
return e.activity===t?e:{...e,activity:t}}s(ka,"withActivity");function ni(e,t,n=Date.now()){let r=yt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(ni,"endTurn");function Rc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(Rc,"lostTurns");function px(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>fc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(px,"queuedTurns");var Xp=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function fx(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&ti(e)?.kind==="end"&&!e.reply))return e;if(pc.includes(t.type)){let i=Ub(e.helpers,t,o);return i===e.helpers?e:_E(e)?es({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||ti(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===Up){let d=mc(n);e={...yt(e),items:[...yt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...yt(e),items:[...yt(e).items,d],queued:c}}return{...yt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return yt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?es(ka({...PE(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?es(ka(i?TE(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?es({...e,items:ix(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?es(ka(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?ka(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?yt(e):{...yt(e),items:[...yt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?es(ka(yt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&Jp(e,n.tool_id,u=>u)!==
e)return e;let i=yt(e),l=On(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:Zo(u.args),report:Js(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=ti(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return es(Jp(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=On(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=bc(n)?Symbol():null,c=s(p=>({...p,args:p.args??Zo(n.args),report:p.report??Js(p.name,i[0]?.args),state:l?"failed":"done",failureId:l,summary:n.summary??
null,finishedAt:o,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(o-p.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:xc(p.name,n.result,(p.gatewayId??p.
id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),d=Jp(e,n.tool_id,c);return{...d!==e?d:{...yt(e),items:[...yt(e).items,{kind:"tools",tools:i.map(p=>c({id:p.id,name:p.name,args:Zo(p.args),
report:Js(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&ti(e)?.kind==="end"&&!e.reply)return e;let i=yt(e),l=typeof n.text=="string"?n.text:
"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&
(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),ni(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??
null;return i&&e.items.some(l=>l.requestId===i)?e:{...yt(e),waiting:!0,lastEventAt:o,items:[...yt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval\
.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&
!c.answered)}}case"session.info":{let i=vr(e,n);if(!Array.isArray(n.pending))return i;let l=Rc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,f)=>p.id!==c[f].id)?{...i,lost:l}:i;return l.length&&
u.busy&&n.running===!1?{...yt(u),busy:!1,waiting:!1,activity:null,turnStartedAt:null}:u}case"error":{let i={...yt(e),items:[...yt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};
return e.busy?ni(i,"error",o):{...i,busy:!1,waiting:!1}}default:return e}}s(fx,"reduceChat");var Ar=null;function mx(){Ar??=new Map}s(mx,"startPromptChecks");function hx(){for(let e of Ar.values())clearTimeout(e);Ar=null}s(hx,"stopPromptChecks");function IE(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(IE,"toolRunning");function DE(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?yt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(DE,"mergeOpenRequests");async function OE(e,t){
if(Ar!==t)return;t.delete(e);let n=Ne.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ft("session.resume",{session_id:e,omit_messages:!0});if(Ar!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Oe(e,i=>{let l=DE(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
ni(l,"complete"):l}),Ar===t&&!Ne.get()[e]?.busy&&Ne.get()[e]?.heldPick&&wr(e)}catch{if(Ar!==t)return;Oe(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Ar===t&&Ne.get()[e]?.busy&&ri(e,IE(Ne.get()[e])?
2500:4e3)}}s(OE,"checkOpenRequests");function ri(e,t=1200){let n=Ar;n&&!n.has(e)&&n.set(e,setTimeout(()=>{OE(e,n)},t))}s(ri,"schedulePromptCheck");var Aa={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function Bc(e,t){let n=Ne.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=de(),o=Pt(),i=s(()=>de()===r&&Pt()===o,"sameRoute"),l=!1,c=Symbol(),d=s(()=>Ne.get()[e]?.openId===c,"active");
function u(){if(!d())return!1;if(!i())throw new Error("The studio connection changed.");return!0}s(u,"stillOpening"),Oe(e,p=>({...p,game:t,openId:c,opening:!0,failure:null}));try{if(await Yp(),!u()||(await Lp(),
!u()))return;l=!0;let p=await ft("session.resume",{session_id:e,display_projection:!0},6e4);if(!u())return;let f=p?.session_id;f&&hn.set(f,e);let h=typeof p?.running=="boolean"?p.running:!!Ne.get()[e]?.
busy,g=p?.pending??p?.info?.pending_submissions,x=Date.now(),y=kr(p?.messages,h,p?.display_messages),b=!h&&!n?.items?.length;if(Oe(e,v=>({...vr(v,p?.info),runtime:f,opening:b,unsettled:b,items:v.failedTurn?
[...y,...v.failedTurn]:y,reply:null,queued:px(g,x),lost:Rc(g),lostFailure:null,missing:!1,busy:h,turn:null,activity:h?v.activity??"thinking":null,turnStartedAt:h?v.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!d())return;f&&h&&ri(e),nx(e);let S=lx(e,t,f,y);for(let v of S)v.then(A=>{d()&&Oe(e,k=>({...k,items:dx(k.items,A)}))});if(b){if(await cx(e,S),!d())return;Oe(e,v=>({...v,opening:!1,
unsettled:!1}))}}catch(p){if(!d())return;let{message:f}=Ee(p),h=l&&i()&&(p?.code===4007||/^session not found$/i.test(f.trim()));Oe(e,g=>({...g,opening:!1,unsettled:!1,failure:f,missing:h}))}}s(Bc,"ope\
nBuildChat");async function Sa(e){if(!Ne.get()[e]?.opening){for(let[t,n]of hn)n===e&&hn.delete(t);Oe(e,t=>({...Ac(t),outbox:t.outbox})),await Bc(e)}}s(Sa,"reopenBuildChat");async function Zp(e,t,n){await Yp();
let r=await Gb(n);if(St())throw new Error(fn);let o=Xb(t,r),i=await ft("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error(
"Hermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.
provider!==o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return hn.set(c,l),Oe(l,u=>({...vr(u,d),runtime:c,title:e,
items:[]})),l}s(Zp,"createBuildChat");async function Sr(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,submission:c=kc(),onAccepted:d}={}){if(St())return F.notify({kind:"warning",message:fn}),
!1;if(!Ne.get()[e]?.runtime&&(await Bc(e),St()))return F.notify({kind:"warning",message:fn}),!1;let u=Ne.get()[e],p=u?.runtime&&!u.busy&&u.heldPick?await ex(e):{ok:!0},f=Ne.get()[e];if(i&&(f?.assetChange!==
i||!vc(f)))return!1;let h=Date.now(),g=!!f?.runtime,x=!!f?.lost?.length,y=!!f?.busy||x,b={kind:"user",text:n,at:h,submission:c,followup:!!f?.busy,...i?{assetChange:i}:{},...f?.info?.model?{model:f.info.
model,effort:f.info.effort??""}:{},...r.length?{attachments:r}:{}};Oe(e,v=>({...v,busy:g&&!x,activity:g&&!x?"thinking":v.activity,turnStartedAt:g&&!x?v.busy&&v.turnStartedAt?v.turnStartedAt:h:v.turnStartedAt,
lastEventAt:h,failedTurn:null,items:[...Nc(v).items,b]})),d?.();function S(v){let A={kind:"error",text:v};l||(A.resend={text:t,shown:n,attachments:r}),Oe(e,k=>{let w=ni({...k,items:[...k.items,A]},"er\
ror");return{...w,failedTurn:[{...b,followup:!1},A,w.items.at(-1)]}})}if(s(S,"failed"),!f?.runtime)return S("This conversation could not be opened, so the message was not sent."),!o;if(!p.ok)return S(
"The model change did not go through, so the message was not sent."),!o;ri(e);try{let v=dc(t,r),A=await ft("prompt.submit",{session_id:f.runtime,submission_id:c,text:v});y&&(A?.status==="queued"||A?.status===
"streaming")&&Oe(e,k=>{let w=k.items.findIndex(M=>M.submission===c);if(w===-1)return k;let E={...k.items[w],followup:!1},K=k.items.filter(M=>M.submission!==c);if(A.status==="queued")return{...k,items:K,
queued:[...k.queued??[],E]};let C=K.findIndex((M,z)=>z>=w&&M.kind==="end"),N=C===-1?w:C+1;return{...k,items:[...K.slice(0,N),E,...K.slice(N)]}})}catch(v){let{message:A}=Ee(v);return S(A),/not.?found|4007|unknown session/i.
test(A)&&Sa(e),!o}return!0}s(Sr,"sendBuildChat");async function ef(e){let t=Ne.get()[e];t?.runtime&&await ft("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(ef,"stopBuildChat");async function gx(e){
let t=Ne.get()[e];if(!(!t?.runtime||t.resuming)){if(St()){F.notify({kind:"warning",message:fn});return}Oe(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ft("session.resume",{session_id:e,
omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??n?.info?.pending_submissions??[];for(let l of Rc(o)){if(St()){Oe(e,c=>({...c,resuming:!1})),F.notify({kind:"warning",message:fn});return}
await ft("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let i=Array.isArray(o)&&o.some(l=>l?.status==="queued");Oe(e,l=>({...l,lost:[],resuming:!1})),!i&&!t.outbox?.rows.length&&await Sr(e,
"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){Oe(e,r=>({...r,resuming:!1,lostFailure:Ee(n).message}))}}}s(gx,"resumeBuildChat");async function tf(e,t,n){
let r=Ne.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{try{for(let[l,c]of Object.entries(n??{}))await ft("clarify.lock",{request_id:t.requestId,question_id:l,
answer:c??""})}catch(l){if(!Ee(l).notLoaded)throw l;if((await ft("request.answer",{id:t.requestId,result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has alrea\
dy closed.")}})();else if(t.kind==="approval")i=ft("approval.respond",{session_id:r.runtime,choice:n,...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="st\
ring"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ft("clarify.respond",{session_id:r.runtime,answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??
"skipped").join("; "),c=typeof n=="string"?[Aa[n]??n]:Object.values(n??{}).map(d=>String(d??"skipped"));Oe(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,
answered:l,answers:c}:u)}))}catch(l){F.notify({kind:"error",message:`Could not answer Hermes: ${Ee(l).message}`})}}s(tf,"answerBuildPrompt");function Vn(e){let t=pt();t&&typeof F.openSession=="functio\
n"&&F.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>F.notify({kind:"error",message:`Could not open the chat: ${Ee(n).message}`}))}s(Vn,"openInFullChat");var nf=s(e=>vc(e)&&!e.assetChange,"canSendAssetChange");async function bx(e,t,n,r){if(!nf(Ne.get()[e]))return!1;let o={path:r[0].path,text:n};Oe(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=Ne.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&Wl(o.path),Oe(e,f=>({...f,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=Ne.
listen(d);try{return c=await Sr(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(bx,"sendAssetChange");async function xx(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await ve(xh,{game:e,...t},6e4)}catch(d){return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ee(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return F.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),F.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return F.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return F.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ee(d).message}`}),!0}return F.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(xx,"restoreProjectBuild");function yx({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ts,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(yx,"BuildPill");var GE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function vx({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=R(!1),[d,u]=R(null),[p,f]=R(null),[h,g]=R(!1),x=D(null);br(l,
x,()=>c(!1),{event:"mousedown",capture:!1}),_(()=>{if(!l){f(null);return}let k=!0;return u(null),Cc(n.id,r).then(w=>k&&u(w)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,b=[
...e].reverse().map(k=>({build:k,snapshot:Kc(k,d),key:k.key})),S=b.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(b.map(k=>k.snapshot?.id)),A=[];for(let k of Array.
isArray(d)?d:[]){let w=String(k.id),E=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,K=k.reason==="before-restore"||Number.isFinite(k.backup?.at),C=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,N=new Date(C);(K||E&&!v.has(w))&&Number.isFinite(C)&&Number.isFinite(N.getTime())&&A.push({key:`snapshot:${w}`,snapshot:{id:w},at:C,savedAt:GE.format(N),backup:K})}return b.push(...A.sort((k,w)=>w.
at-k.at)),m("div",{className:"cs-b-swwrap",ref:x,children:[m(U,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(O,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(O,{name:"chevron-down",size:11})]}),l?m("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),b.length?a("div",{className:"cs-b-sw-list",children:b.map(({build:k,snapshot:w,key:E,savedAt:K,backup:C})=>{let N=k===
y,M=k===S,z=!k||k.state!=="failed"&&!(M&&N&&n.state!=="changed"),P=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,B=k?.title??(C?"Before-restore backup":"Saved snapshot"),T=k?`build #${k.n}`:
`${B.toLowerCase()} from ${K}`,G=k?[k.endAt?Ps(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":M?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${K} · ${w.id}`:K;return m("div",{className:N?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":N?"":" old"}`,children:`#${k.n}`}):a(O,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:B}),a("small",{children:G})]}),p?.key===E?m("span",{className:"\
cs-b-brow-acts",children:[a(U,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!P||!z,onClick:s(async()=>{g(!0);try{await i(w,T,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(U,{disabled:h,onClick:s(()=>f(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"cs-b-brow-acts",children:[
k?a(U,{onClick:s(()=>{c(!1),o(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,z?a(Ot,{label:t?`Wait until ${Re} finishes`:w?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(U,{disabled:t||h||!w,onClick:s(()=>f({key:E,snapshot:w}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(vx,"BuildsMenu");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Nt,"watchSize");function wx({game:e}){let[t,n]=pr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(O,{name:e?"game":"sparkle",size:12})})}s(wx,"SwitcherThumb");function kx(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Re} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(_s[i.state]??_s.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(kx,"switcherEntries");var rf=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Re} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),LE=s(e=>(_s[e.state]??_s.unbuilt)[1],"libraryWhen");function Ax({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,f]=R(!1),[h,g]=R("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),f(!0),u())},[d?.seq]);let[x,y]=R(""),[b,S]=R(null),v=D(null),A=D(null),k=e.filter(q=>q.key!==n),w=k.filter(q=>q.state?.waiting).length,E=k.filter(q=>q.state?.busy&&!q.
state?.waiting).length,K=k.some(q=>q.state?.unread),C=x.trim().toLowerCase(),N=C?t.filter(q=>q.title.toLowerCase().includes(C)):t,M=s(()=>{f(!1),g("menu"),y(""),S(null)},"close");_(()=>{if(!p)return;let q=s(
()=>[...v.current?.querySelectorAll?.(b?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ae=s(Q=>{v.current&&!v.current.contains(Q.target)?M():b&&!Q.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),V=s(Q=>{if(Q.key==="Escape")Q.preventDefault(),b?S(null):h==="library"?(g("menu"),y("")):(M(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(Q.key==="ArrowDown"||Q.key==="\
ArrowUp"){let oe=q(),te=oe.indexOf(document.activeElement);Q.preventDefault(),oe[(te+(Q.key==="ArrowDown"?1:-1)+oe.length)%oe.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ae),
window.addEventListener("keydown",V),()=>{document.removeEventListener("mousedown",ae),window.removeEventListener("keydown",V)}},[p,h,!!b]),_(()=>{if(p)if(b)v.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let q=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(q.find(ae=>ae.
getAttribute("aria-current")==="true")??q[0])?.focus?.()}},[p,h,b?.key]);let z=s(q=>{M(),o(q)},"pick"),P=s((q,ae,V)=>{if(!q.stored)return;let Q=A.current?.getBoundingClientRect?.();S({key:q.key,x:Q?ae-
Q.left:16,y:Q?V-Q.top:16})},"openMenuAt"),B=b?e.find(q=>q.key===b.key):null,T=B?m("div",{"aria-label":`${B.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(b.x,200),top:b.y},children:[
m("button",{onClick:s(()=>{M(),i(B.stored)},"onClick"),role:"menuitem",type:"button",children:[a(O,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!B.
state?.busy,onClick:s(()=>{M(),B.pending?c(B.pending):l(B.game)},"onClick"),role:"menuitem",title:B.state?.busy?`Wait for ${Re} to finish first`:void 0,type:"button",children:[a(O,{name:"close",size:12}),
B.pending?"Discard":"Stop editing"]})]}):null,L=e.filter(q=>q.game).map(q=>q.title),I=L.length?L.length===1?`${L[0]} is already open above.`:L.length===2?`${L[0]} and ${L[1]} are already open above.`:
`${L.length} games you’re editing are already open above.`:null,j=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>z("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(O,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(O,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(O,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((q,ae)=>m("button",{"aria-current":n===q.key?"true":void 0,className:`cs-b-game${q.
state?.waiting?" wait":""}`,onClick:s(()=>z(q.key),"onClick"),onContextMenu:s(V=>{q.stored&&(V.preventDefault(),P(q,V.clientX,V.clientY))},"onContextMenu"),onKeyDown:s(V=>{if(q.stored&&(V.key==="Conte\
xtMenu"||V.shiftKey&&V.key==="F10")){V.preventDefault();let Q=V.currentTarget.getBoundingClientRect();P(q,Q.left+40,Q.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(wx,{game:q.game}),
m("span",{className:"nm",children:[a("b",{children:q.title}),a("small",{children:q.sub})]}),rf(q.state),ae<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",ae+1]}):null]},q.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],W=[m("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(O,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(q=>y(q.target.value),"onChange"),onKeyDown:s(q=>{q.key==="Enter"&&N[0]&&(q.preventDefault(),z(N[0].id))},"onKeyDown"),placeholder:"Search your games",value:x})]},"search"),a("div",{className:"\
cs-b-sw-list",children:N.map(q=>m("button",{className:"cs-b-game",onClick:s(()=>z(q.id),"onClick"),role:"menuitem",type:"button",children:[a(wx,{game:q}),m("span",{className:"nm",children:[a("b",{children:q.
title}),a("small",{children:LE(q)})]}),a("span",{className:"go",children:"Start editing"})]},q.id))},"shelf"),N.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),I?a("p",{className:"cs-b-sw-foot",children:I},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:v,children:[m("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?M():f(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(O,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:s(()=>f(!0),"onClick"),title:k.filter(q=>q.state?.waiting).map(q=>q.title).join(", "),type:"button",children:`${w} needs you`}):E?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):K?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?m("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?W:j,T]}):null]})}s(Ax,"BuildSwitcher");var of=126,Sx=560;function FE(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s(FE,"shelfOrder");function zE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(zE,"labelNote");function UE(e,t,n){let r=Math.max(1,Math.floor((e+26)/of));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(UE,"shelfFit");function Ex({entries:e,others:t,onSelect:n,onAll:r}){let o=D(
null),[i,l]=R({width:5*of,height:Sx});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let f=s(()=>l({width:Math.min(p.clientWidth-48,8*of),height:p.clientHeight}),
"measure");return f(),Nt(f,p)},[]);let c=FE(e);if(!c.length||i.height<Sx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,UE(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>m("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(Uo,{game:p.game,label:`${p.title}, ${p.sub}`,note:zE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),m("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),m("small",{
children:[rf(p.state),p.sub]})]})]},p.key)),u?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(Ex,"CartShelf");var sf=Bt(new Set),Sn=s(e=>tt(sf).has(e),"useFlag");var Mc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function Cx(e,t,n){try{let r=await ve(No,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:nt(r,"reach Discover")}}}s(Cx,"discover");function jE(e,t,n,r){let[o,i]=R(null),[l,c]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let f=p?.commit===n&&p.screenshots?.length;i(f?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,l,r]);function d(){
i(null),c(u=>u+1)}return s(d,"retry"),ce(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(jE,"useGallery");function Kx(e,t,n,r,o,i){let l=Sn("discover_hosting"),[c,d]=R(!1),u=t?.github?.login,
p=t?.published?.commit,f=o&&c&&!!u,h=t?.card||e.card,g=f&&t.hasGallery,{gallery:x,loading:y,retry:b}=jE(e.id,u,g?p:null,n.verify),S=x?.listing||(n.commit&&n.commit!==p?null:n.listing),[v,A]=R(!1),[k,w]=R(
{}),[E,K]=R(null),C=e.rom?.sha256,N=E?.build===C?E?.answer:null,[M,z]=R(0),P=D(null);ce(()=>{u&&(P.current?.account!==u||P.current.commit!==p)&&(w({}),A(!1),P.current={account:u,commit:p})},[u,p]),ce(
()=>{o||(c&&r(),d(!1),w({}),K(null),A(!1))},[o]),_(()=>{if(!f)return;let q=!0;return Cx("discoverCheck",e.id).then(ae=>{q&&K({build:C,answer:ae})}),()=>{q=!1}},[f,M,e.id,C]);function B(q){r(),w(ae=>({
...ae,...q}))}s(B,"edit"),ce(()=>{o&&!l&&(k.mirror||i?.mirror)&&B({mirror:!1})},[o,l,k.mirror,i?.mirror]);function T(q){d(q),K(null),B({rights:!1,mirror:!1})}s(T,"toggle");function G(){r(),K(null),z(q=>q+
1)}s(G,"recheck");let L=[...new Set([...x?.screenshots||[],...N?.screenshots||[]])],I=p?x?.screenshots||[]:L.slice(0,1),j={title:k.title??(S?.title||h?.title||e.displayTitle||e.title||N?.title||""),description:k.
description??(S?.description||h?.description||N?.description||h?.tagline||""),genre:k.genre??(S?.genre||h?.genres?.find(q=>Mc.includes(q))||"Other"),screenshots:k.screenshots??I,rights:k.rights||!1,...l&&
k.mirror===!0?{mirror:!0}:{}},W=!y&&!v&&N?.ok&&!N.checks.some(q=>q.status==="failed")&&j.title.trim()&&j.title.length<=64&&j.description.trim()&&j.description.length<=500&&Mc.includes(j.genre)&&j.screenshots.
length&&j.screenshots.length<=3&&j.rights;return{enabled:f,hosting:l,toggle:T,reading:v,setReading:A,edit:B,captured:L,local:N,recheck:G,listing:j,ready:W,loading:y,galleryError:!k.screenshots&&x?.error,
retry:b}}s(Kx,"useListing");function Pc(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,failed:"discoverSubmit"}:r||{}),l=!!r,c=D(0),d=D(null),u=D(null);ce(()=>(u.current=
{started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,l]);let p=Le(async(x,y)=>{let b=u.current,S=++b.started,v=b.renamed,A=await Cx(x,e,y);return b!==u.current||(A.code==="REPO_RENAMED"&&S>b.
verified&&(b.renamed=S,d.current=null,i(k=>({error:A.error,busy:k.busy}))),(A.ok||A.code==="REPO_RENAMED")&&(b.verified=Math.max(b.verified,S)),S<b.renamed||!A.ok&&b.renamed!==v)?null:A},[e]);function f(){
if(d.current)return d.current;let x=h("discoverStatus",{},!0).finally(()=>{d.current===x&&(d.current=null)});return d.current=x,x}s(f,"checkStatus");async function h(x,y,b=!1){let S=++c.current;b||i(A=>x===
"discoverSubmit"?{busy:x,listing:y.commit===n?A.listing:null}:{...A,busy:x,error:null,backoff:0});let v=await p(x,{account:t,...y});if(S===c.current){if(!v||v.code==="REPO_RENAMED"){b||i(A=>({...A,busy:null}));
return}if(b&&(v.error||v.status===o.status&&v.number===o.number)){i(A=>({...v.error?A:{...v,listing:v.listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>v.error?{...A,busy:null,error:v.
error,failed:x}:{...v,listing:v.listing||A.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),"refresh");return _(()=>(l||(i({}),t&&n&&g()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:g,
checkStatus:f,verify:p,submit:s(x=>h("discoverSubmit",{rights:!0,...x?{commit:x}:{}}),"submit"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(Pc,"useSubmission");var qE={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function af({checked:e,onChange:t}){return m("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(af,"Rights");function Tc({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=R(null),[u,p]=R(!1),{status:f,error:h,busy:g,number:x,feedback:y,url:b,listing:S,failed:v}=t,A=["checking","inReview","publishing","awaitingApproval"].includes(f),k=!!x&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(f),w=k&&c===x;Ol(A&&!g&&!w&&(!h||v==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let K=v===
"discoverSubmit",C=!r&&f==="changesRequested",N=!r&&(S||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(f),M=f==="unavailable"?"Retry checks":f==="none"?"Submit":"Resubmit",z={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function P(B){p(!1),d(B)}return s(P,"choose"),!o&&!h&&!g&&(!f||f==="none"&&!S)?null:m("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[m("div",{className:"cs-share-bar",children:[m("strong",{role:"status",children:["Discover · ",z[g]||qE[f]||(K?"Submission failed":"Status unavailabl\
e")]}),b&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(b)?m(Ut,{ctx:e,href:b,children:["#",x]}):null,m("button",{type:"button",disabled:!!g,onClick:()=>{P(null),t.refresh()},children:[
a(O,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&w?m("div",{className:"cs-share-bar",children:[m("\
strong",{children:["Withdraw submission #",x,"?"]}),a("button",{type:"button",onClick:()=>P(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{P(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&N&&c==="submit"?m(Ve,{children:[m("strong",{children:[S?.title&&S.title+" · ","v",n]}),a(af,{checked:u,onChange:p}),m("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>P(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{P(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(C||K||N||k)?m("div",{className:"c\
s-share-bar",children:[C?a("button",{type:"button",onClick:l,children:"Edit listing"}):K?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):N?m("button",{type:"button",onClick:()=>P(
"submit"),children:[M," v",n]}):null,k?a("button",{type:"button",onClick:()=>P(x),children:"Withdraw"}):null]}):null]})}s(Tc,"DiscoverStatus");function WE({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=Pc(t,n.account,n.commit,n.submission);return Sn("discover")?a(Tc,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(WE,"SubmissionResult");function Nx({ctx:e,result:t,close:n,game:r,onEdit:o}){let i=t.settled||t;return m("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Uplo\
ad interrupted":i.url?"Published":"Exported"}),m("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(WE,{ctx:e,game:r,result:t,record:i,onEdit:o}):null,m("div",{className:"cs-share-ac\
tions",children:[i.url?a(Ut,{ctx:e,href:i.url,children:"Open on GitHub"}):a(U,{variant:"outline",onClick:()=>{un(e,i.path,"Export path copied.")},children:"Show in folder"}),i.url?a(U,{variant:"outlin\
e",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(U,{onClick:n,children:"Done"})]})]})}s(Nx,"ShareResult");var cf="gameJobs",Ea=ye(null),Ic=new Set,co=ye({}),_c=new Map,lf=0,ts=ye(0),$E={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},fo=s(e=>$E[e?.kind]??"Working…","jobLabel"),it=s(e=>e?.state==="running","running");function Rx(e){for(let[n,r]of Object.entries(e.storage.get(cf,{})??{})){let o=co.get()[n];if(o&&!it(o))continue;
let i=Bx(r?.method,r?.params??{});i&&ju(i,n)&&Mx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Dc(e,n.
payload)}),t("plugin.hermretro.updates",()=>ts.set(ts.get()+1)))}s(Rx,"watchJobs");function Dc(e,t){let n=co.get()[t.id];n&&!it(n)||(co.set({...co.get(),[t.id]:t}),!it(t)&&n?.state!==t.state&&(ts.set(
ts.get()+1),uf(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),HE(t),YE(e,t)))}s(Dc,"record");function HE(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";nr("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&nr("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(HE,"removed");function YE(e,t){uo(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&F.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&F.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&po(e,t.id))}s(YE,"settle");function uo(e){return Ea.get()===null&&Ea.set(e.storage.get(cf,{})??{}),Ea.get()}s(uo,"started");function df(e,t){e.storage.set(cf,t),Ea.set(
t)}s(df,"keep");function po(e,t){let{[t]:n,...r}=uo(e);uf(t,!1),df(e,r)}s(po,"forget");function En(e){return uo(e),re(Ea)}s(En,"useStarted");function Bx(e,t){if(e===Pi)return t.updateId;if(e===ks)return t.
id;if(e===Gt)return t.holder}s(Bx,"swapTarget");function Mx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(lf||r||Ic.has(n))){r=!0;try{let i=await ve(iu,{ids:[n]});if(!_c.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?Dc(e,l):Px(e,n)}catch{}finally{r=!1}}},2e3);_c.set(n,{id:t,stop:o})}s(Mx,"followSwap");function uf(e,t){let n=_c.get(e);n&&(_c.delete(e),n.stop(),Zi(n.id,
e,t))}s(uf,"endSwap");function Px(e,t){uf(t,!0),po(e,t)}s(Px,"lostSwap");async function Vt(e,t,n){let r=tr(),o=Bx(t,n);if(o){let l=de(),c=await qu(o,r);if(c)return{error:c};if(l!==de())return Zi(o,r,!1),
{error:"The connection changed. Try again."};Mx(e,o,r)}df(e,{...uo(e),[r]:{method:t,params:n}}),Ic.add(r);let i;try{i=await ve(t,{...n,requestId:r})}catch(l){return l instanceof Un||Ee(l).notLoaded?(po(
e,r),{error:nt(l,"install games")}):{requestId:r}}finally{VE(e,r)}return i?.ok===!0&&i.job?(Dc(e,i.job),{job:i.job}):(po(e,r),{error:i?.error||"The change could not start."})}s(Vt,"startJob");function VE(e,t){
Ic.delete(t);let n=uo(e)[t];n&&df(e,{...uo(e),[t]:{...n,sentAt:Date.now()}})}s(VE,"sent");function QE(e,t,n){return!Ic.has(t)&&(uo(e)[t]?.sentAt??0)<n}s(QE,"couldSee");function Er(e,t,n){let r=We(),o=re(
co),i=re(ts),l=En(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(it)||(n??[]).some(p=>it(p.job));_(()=>(lf++,()=>{lf--}),[]);let u=we({queryKey:[$,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await ve(iu,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(x=>x.id)),f=u.data.askedAt??0,h=s(x=>!p.has(x)&&QE(e,x,f),"gone");for(let x of u.data.jobs)Dc(e,x);for(let x of Object.keys(uo(e)))h(x)&&Px(e,x);let g=Object.values(
co.get()).filter(x=>it(x)&&h(x.id));g.length&&(co.set(Object.fromEntries(Object.entries(co.get()).filter(([x])=>!g.some(y=>y.id===x)))),ts.set(ts.get()+1))},[u.data]),_(()=>{i&&(r.invalidateQueries({queryKey:[
$,"games"]}),r.invalidateQueries({queryKey:[$,"gameBuildStatus"]}))},[i]),o}s(Er,"useJobs");function mo(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&it(r))??
n}s(mo,"jobFor");var Oc=s(e=>"data:image/png;base64,"+e,"png");async function JE(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Oc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(JE,"readScr\
eenshot");function XE({editor:e}){let t=D(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(f){let h=[...f.target.files];if(f.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(JE));if(!t.current)return;let x=[...i,...g];if(new Set(
x).size!==x.length)throw new Error("Choose different screenshots.");l({screenshots:x})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(f){r(""),l({screenshots:i.includes(f)?i.filter(
h=>h!==f):[...i,f]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):m("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?m("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,m("div",{className:"cs-share-bar",children:[
m("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),m("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(O,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((f,h)=>{let g=i.indexOf(f)+1;return m("button",{type:"button",disabled:c||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(f),children:[a("img",{alt:"",src:Oc(f)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(XE,"Screenshots");function ZE({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return m("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):m("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>m("div",{"data-status":c,children:[a(O,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),m("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),m("button",{type:"button",onClick:t,children:[a(O,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(ZE,"Checks");function Tx({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=D(null);return _(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),m("section",{className:"cs-share-listing",ref:c,children:[m("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?m("div",{className:"cs-share-form",children:[m("div",{className:"cs-share-fields",children:[m("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),m("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:Mc.map(d=>a("option",{children:d},d))})]})]}),m("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(XE,{editor:e}),a(ZE,{local:i,recheck:l}),a(af,{checked:r.rights,onChange:d=>o({rights:d})}),e.hosting&&m("label",{className:"cs-share-check",children:[a("input",
{type:"checkbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No \
AI training."]})]}):null]})}s(Tx,"DiscoverListing");function _x({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=D(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},
[]),m("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[m("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Oc(n)}),m("div",{children:[a("h3",{children:e.
title}),m("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discov\
er hosting enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Oc(i)},l))})]})}s(_x,"DiscoverPreview");function Ca({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?m(Ve,{children:[a("cod\
e",{children:o}),a(al,{label:"Copy sign-in command",text:o}),a(U,{onClick:r,children:"Check GitHub sign-in"})]}):m(Ve,{children:[a(U,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),m(Ut,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):m(Ve,{children:[t.installer?a(U,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ut,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(Ca,"GithubSetup");function Gc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),l=D(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=m(Ve,{children:[a(O,{name:"\
link-external",size:r?14:13}),"Share"]});return m(Ve,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(U,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(vt,{open:o,onOpenChange:i,children:a(rC,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(Gc,"ShareButton");function Ix(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(Ix,"size");function pf({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>m("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(O,{name:l,size:14}):null,i]},o))})}s(pf,"Choices");function Cr({name:e,children:t}){return m("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Cr,"Row");function eC({game:e,report:t,github:n}){let r=dn(e,!0),o=Do(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&Ix(i.reduce((d,u)=>d+u.size,0))];return m("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(zt,{disabled:!0,
image:r,title:l}):a(O,{name:"game",size:36})}),m("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?m("strong",{children:[a(O,{name:"\
globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[a(O,{name:"shield",size:14}),"No GitHub access"]})]})}s(eC,"GameSummary");function ff(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(ff,"setupProblem");function tC({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=D(null),l=r==="files"&&t?new Set(t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),m("div",{className:"cs-share-details",ref:i,children:[m("div",{className:"cs-share-review",children:[e?m("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(O,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?m("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(O,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Cr,{name:d.path,children:m("code",{children:[
l?.has(d.path)?"Changed · ":"",Ix(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(tC,"ReviewDetails");var nC={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function rC({ctx:e,game:t,close:n,
opener:r}){let o=Er(e,"share",[t]),i=En(e),[l,c]=R(()=>Object.keys(i||{}).find(ie=>i[ie].params.id===t.id&&[No,or].includes(i[ie].method))),d=o[l],[u,p]=R(()=>i?.[l]?.params.kind||(i?.[l]?.method===or?
"publish":"export")),f=u==="publish",[h,g]=R(()=>["ready","unchecked"].includes(t.state)),[x,y]=R(()=>({mode:t.source===!1?"game":"source",format:h?"zip":"folder"})),[b,S]=R(null),[v,A]=R(!1),[k,w]=R(
null),[E,K]=R(!1),[C,N]=R(""),[M,z]=R(null),P=M!==null,[B,T]=R(0),[G,L]=R(null),I=D(0),j=s(()=>T(ie=>ie+1),"refresh"),W=!!(l&&(!d||it(d))),q=["installCli","installGit"].includes(d?.kind),ae=d?.result&&
!q?d.result:b?.settled?b:null,V=f&&b?.github?.signedIn?b.github.login:null,Q=Sn("discover"),oe=Pc(t.id,Q&&!ae?V:null,b?.published?.commit),te=Kx(t,b,oe,pe,Q,G),Z=V&&te.enabled?te.listing:null;_(()=>{d?.
state==="failed"?(L(null),N(d.error?.error||"Try again."),c(null),A(!1),S(ie=>G&&ie?{...ie,review:null}:null)):q&&d?.state==="succeeded"?(c(null),j()):l&&!d&&!i?.[l]&&(L(null),c(null),A(!1),S(null),N(
"Connection lost. Check the destination before retrying."))},[l,d,i,q]);async function he(ie){let Je=++I.current;z("review"),N("");try{if(f&&!ie){let Ge=await ve(or,{action:"status"});if(Je!==I.current)
return;if(!Ge?.ok)throw new Error(Ge?.error||"Could not check GitHub setup.");if(w(Ge),!Ge.git||!Ge.gh){S(null);return}}let Ze=ie&&Z?{...Z,title:Z.title.trim(),description:Z.description.trim()}:null,Me=await ve(
No,{...x,id:t.id,kind:u,action:"review",...Ze?{account:V,discover:Ze}:{}},Ze?12e4:void 0);if(Je!==I.current)return;if(!Me||Me.error){N(Me?.error||"Could not review the game."),S(Ge=>Ge&&{...Ge,review:null});
return}let Xe=Me.warnings?.some(Ge=>Ge.code==="ROM_OMITTED"),qe=Me.blocking?.some(Ge=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(Ge.code));if(Me.rom?g(!0):(Xe||qe)&&g(!1),!f&&!B&&!ie&&x.
mode==="source"){let Ge=Me.blocking?.some(bn=>bn.code==="NO_SOURCE");if(Ge||x.format==="zip"&&Xe){y(Ge?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),j();return}}f&&Me.blocking?.some(ff)?
K(!0):f&&Me.github?.signedIn&&K(!1),S(Me),L(ie&&Me.review?Ze:null),A(!!(ie&&Me.review&&(!te.enabled||Ze)))}catch(Ze){Je===I.current&&N(nt(Ze,"review the game"))}finally{Je===I.current&&z(null)}}s(he,"\
review"),_(()=>(l||he(!1),()=>{I.current+=1}),[u,B]);function pe(){I.current+=1,L(null),z(ie=>ie==="review"?null:ie),N(""),A(!1),S(ie=>ie&&{...ie,review:null,blocking:[],warnings:[],manifest:null,removed:[]})}
s(pe,"invalidate");function H(ie,Je){ie==="account"?(te.toggle(!1),S(null)):pe(),y(Ze=>({...Ze,[ie]:Je,...ie==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bump"].includes(
ie)&&j()}s(H,"change");function Y(){K(!1),S(ie=>ie&&{...ie,blocking:ie.blocking?.filter(Je=>!ff(Je))}),j()}s(Y,"signedIn");function ne(ie){ie!==u&&(te.enabled&&te.toggle(!1),L(null),S(null),w(null),K(
!1),A(!1),p(ie))}s(ne,"tab");async function ge(ie){if(G&&!Q)return;z(ie),N("");let Je=ie!=="confirm",Ze=await Vt(e,Je?or:No,Je?{action:ie,id:t.id}:{action:ie,id:t.id,kind:u,review:b.review,...G?{submit:!0}:
{}});z(null),Ze.error?(L(null),N(Ze.error),A(!1),S(Me=>G&&Me?{...Me,review:null}:null)):c(Ze.job?.id||Ze.requestId)}s(ge,"begin");function _e(){te.toggle(!0),c(null),S(null),y({account:ae.account,mode:ae.
mode||x.mode,format:x.format,destination:x.destination,name:x.name}),j()}s(_e,"editPublished");async function Pe(){try{let ie=await ve(No,{action:"cancel",id:t.id,requestId:l});ie?.ok||N(ie?.error)}catch(ie){
N(nt(ie,"cancel sharing"))}}s(Pe,"cancel");async function ee(){let ie=await e.os.pickOpenPath({directories:!0,title:"Export destination"});ie&&H("destination",ie)}s(ee,"browse");function me(ie,Je,Ze,Me){
let Xe=(v&&Je!=="bump"?Ze:x[Je])??Ze??"",qe=Je==="changes"&&ht;return a(Cr,{name:qe?ie+" *":ie,children:Je==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[a("input",{"\
aria-label":ie,value:Xe,onChange:Ge=>H(Je,Ge.target.value)}),m("button",{type:"button",onClick:()=>{ee()},children:[a(O,{name:"folder",size:14}),"Browse"]})]}):v?a("strong",{children:Xe}):Me?a("select",
{"aria-label":ie,value:Xe,onChange:Ge=>H(Je,Ge.target.value),children:Me.map(Ge=>a("option",{value:Ge,children:Ge},Ge))}):a("input",{"aria-label":ie,value:Xe,required:qe,maxLength:Je==="changes"?300:void 0,
onChange:Ge=>H(Je,Ge.target.value)})})}s(me,"field");let le=b?.manifest,ue=h?"Game + Source":"Source only",be=[...new Set([b?.github?.login,...k?.accounts||[]].filter(Boolean))],$e=b?.blocking||[],et=f&&
k&&(!k.gh||!k.git||E),Fe=et?$e.filter(ie=>!ff(ie)):$e,De=b?.warnings?.find(ie=>ie.code==="PUBLIC_HISTORY"),se=(b?.warnings||[]).filter(ie=>ie.code!=="PUBLIC_HISTORY"),Ke=b?.repo?.state==="missing"?"Cr\
eate & publish":b?.published?"Publish update":"Publish",je=x.format==="zip"?"Export ZIP":"Export folder",Ce=b?.review&&(!f||v)&&(!G||Q),Ye=f&&V&&!v,ht=!!Ye&&(!Z||!!b.published),xe=P||ht&&!x.changes?.trim()||
Ye&&Z&&!te.ready||f&&Q&&["discoverSubmit","discoverWithdraw"].includes(oe.busy),at=W||M==="confirm";function Se(ie){r.current?.isConnected&&(ie.preventDefault(),r.current.focus({preventScroll:!0}))}return s(
Se,"restoreFocus"),m(wt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Se,children:[m(gt,{className:"cs-share-h\
eader",children:[a(bt,{className:"cs-share-heading",children:"Share game"}),!ae&&!at?m(Ve,{children:[a(pf,{label:"Destination",value:u,change:ne,choices:[["export","Export","desktop-download"],["publi\
sh","GitHub","github"]]}),a("span",{children:f?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),ae?a(Nx,{onEdit:_e,
ctx:e,result:ae,close:n,game:t.id}):at?m("div",{className:"cs-share-result",role:"status",children:[nC[d?.step]||"Connecting…",d&&!q&&["starting","checking"].includes(d.step)?a(U,{variant:"outline",
onClick:()=>{Pe()},children:"Cancel"}):null,C]}):m(Ve,{children:[m("div",{className:"cs-share-body",children:[a(eC,{game:t,report:b,github:f}),a(Cr,{name:"Contents",children:v?a("strong",{children:x.mode===
"source"?ue:"Game only"}):a(pf,{label:"Contents",value:x.mode,change:ie=>H("mode",ie),choices:[["source",ue],["game","Game only"]]})}),le?a(Cr,{name:"ROM",children:a("code",{children:b.rom||"Not inclu\
ded"})}):null,f?et?m(Ve,{children:[k.git&&k.gh&&be.length?a(Cr,{name:"Account",children:m("select",{"aria-label":"Account",value:"",onChange:ie=>H("account",ie.target.value),children:[a("option",{value:"",
disabled:!0,children:"Choose account"}),be.map(ie=>a("option",{value:ie,children:ie},ie))]})}):null,a(Ca,{ctx:e,setup:k,install:ge,refresh:Y})]}):b?.github?.signedIn?m(Ve,{children:[be.length>1&&!v?me(
"Account","account",b.github.login,be):m(Cr,{name:"Account",children:["@",b.github.login]}),b.published||v?a(Cr,{name:"Repository",children:a("code",{children:b.repo.name})}):me("Repository","repo",b.
repo.name),me("License","license",b.licence,b.licenses),me("Copyright","copyright",b.copyright),b.published?me("Version bump","bump","patch",["patch","minor","major"]):null,me("Changelog","changes",b.
changes||x.changes),Q&&!v&&b.published?a(Tc,{ctx:e,submission:oe,version:b.published.version,commit:b.published.commit,editing:te.enabled,onEdit:()=>te.toggle(!0)},V):null,Q&&(v?G&&a(_x,{listing:G,report:b}):
a(Tx,{editor:te})),b.published?m("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(ie=>a(Cr,{name:"v"+ie.version,children:m("code",{children:[
ie.commit.slice(0,8)," · ",ie.source?"Source":"Game only"]})},ie.commit))]}):null]}):null:m(Ve,{children:[a(Cr,{name:"Format",children:a(pf,{label:"Format",value:x.format,change:ie=>H("format",ie),choices:[
["folder","Folder"],["zip","ZIP"]]})}),me("Destination","destination",b?.destination),me("Name","name",b?.name)]}),C?a("div",{role:"alert",children:C}):null,Fe.map((ie,Je)=>a("div",{role:"alert",children:ie.
message},Je)),De?a("div",{className:"cs-share-warn",children:De.message}):null,b?.removed?.length?m("details",{open:!0,children:[m("summary",{children:["Removed from this version (",b.removed.length,"\
)"]}),b.removed.map(ie=>a("div",{children:ie},ie))]}):null,le||se.length?a(tC,{files:le,changed:f&&b.changed,warnings:se}):null]},u+v),m("div",{className:"cs-share-actions",children:[a("button",{type:"\
button",onClick:v?()=>A(!1):n,children:v?"Back":"Cancel"}),et?a("button",{type:"button",disabled:P,onClick:j,children:"Check again"}):m("button",{type:"button",className:"cs-share-primary",disabled:!!xe,
onClick:()=>Ce?void ge("confirm"):void he(!0),children:[a(O,{name:f?"cloud-upload":"desktop-download",size:15}),P?"Checking…":Ce?G?"Publish & submit":f?Ke:je:Z?"Preview listing":f?"Review upload":"R\
eview export"]})]})]})]})}s(rC,"SharePanel");var Dx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${He};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
m,
.cs-share-preview,.cs-share-status{display:grid;min-width:0;grid-template-columns:minmax(0,1fr);gap:12px;padding:14px;background:var(--ui-bg-secondary);border-left:3px solid var(--ui-accent);margin-bl\
ock:0
14px}.cs-share-status{margin:8px 0;padding-block:10px;gap:7px}.cs-share-fields{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px}.cs-share-form label:not(.cs-share-check),.cs-share-bar>st\
rong,
.cs-share-checks summary{font:700 12px/1.4 ${J};color:var(--ui-text-secondary)}.cs-share-form :is(input:not([type]),select,textarea){display:block;width:100%;min-width:0;margin-top:5px;padding:7px
9px;box-sizing:border-box;font:400 13px/1.4 ${J};color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);border-radius:0}.cs-share-form textarea{resize:\
vertical;
min-height:56px}.cs-share-form textarea:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-share-bar{display:flex;gap:6px 12px;align-items:center;flex-wrap:wrap}.cs-share-bar>:fir\
st-child{
margin-right:auto}.cs-share-bar button{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:6px 9px;min-height:30px;cursor:pointer;font:700 11px/1.3 ${J};background:var(--ui-b\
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
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var Ox=Dx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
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
button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11px/1.3 ${J};letter-spacing:.08em;text-tran\
sform:uppercase;
cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review \
button:hover{
color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share .cs-share-header .cs-share-options{gap:31px;border:0}.cs-share .cs-sh\
are-header
.cs-share-options button{font:700 17px/1 ${He};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share .cs-share-header .cs-share-options [aria-pressed=true]{background:trans\
parent;
color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share\
-game
strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${J};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${J};color:var(--ui-t\
ext-secondary);
overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-s\
econdary);
padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${He};text-transform:uppercase}.cs-share-path{display:flex;justify-c\
ontent:flex-end;
gap:6px}.cs-share-row input,.cs-share-path{width:58%}.cs-share-row .cs-share-path input{flex:1;min-width:0}.cs-share-row input,.cs-share-row select{padding:6px 9px;height:32px;background:var(--ui-bg-s\
econdary);
border:1px solid var(--ui-stroke-secondary);border-radius:0;font:12px/1.4 ${J};color:var(--ui-text-primary)}.cs-share-row select{max-width:100%}.cs-share summary{cursor:pointer;color:var(--ui-accent);\

padding:12px 0}.cs-share-review{position:sticky;top:0;background:var(--ui-bg-editor);border-top:1px solid var(--ui-stroke-secondary);justify-content:space-between;padding:10px 0}.cs-share-review butto\
n{
padding:8px 0;background:transparent;color:var(--ui-accent)}.cs-share-review button[aria-expanded=true]{text-decoration:underline;text-underline-offset:4px}.cs-share details .cs-share-row,.cs-share-de\
tails
.cs-share-row{min-height:32px;font:12px/1.4 ${J}}.cs-share-actions{justify-content:space-between;padding:14px var(--share-pad);border-top:1px solid var(--ui-stroke-secondary)}.cs-share-actions button,\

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
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var Gx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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

.cs-cart .ph{align-content:center;background:var(--ui-bg-elevated);color:var(--ui-text-tertiary);display:grid;font:700 5cqw/1.3 ${J};gap:3cqw;height:100%;letter-spacing:.06em;padding:6cqw;text-align:c\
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
display:flex;flex-wrap:wrap;font:11px ${J};gap:4px 12px;min-height:18px}.cs-gst{align-items:center;display:inline-flex;font:700 10px/1 ${J};gap:6px;letter-spacing:.08em;text-transform:uppercase;
white-space:nowrap}.cs-gst i{background:currentColor;border-radius:50%;height:7px;width:7px}.cs-gst.good{color:var(--ui-green)}.cs-gst.warn{color:var(--ui-yellow)}.cs-gst.bad{color:var(--ui-red)}.cs-g\
st.quiet{
color:var(--ui-text-tertiary)}.cs-cart .nocover{align-items:center;background:color-mix(in srgb,black 72%,transparent);border-radius:1cqw;bottom:17.5%;color:white;display:inline-flex;font:700 3.4cqw/1\

${J};gap:1.4cqw;letter-spacing:.08em;padding:1.4cqw 2.2cqw;position:absolute;right:16%;text-transform:uppercase}.cs-split{display:flex;align-self:end;gap:7px;position:relative}.cs-gprimary{display:fle\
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
border-radius:999px;color:var(--ui-text-secondary);display:inline-flex;font:700 10.5px/1 ${J};gap:8px;letter-spacing:.08em;padding:7px 11px;text-transform:uppercase;white-space:nowrap}button.cs-hwchip\
{
cursor:pointer}button.cs-hwchip:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-hwchip i{background:var(--ui-text-quaternary);border-radius:50%;height:7px;width:7px}.cs-hwchi\
p.on
i{background:var(--ui-green);box-shadow:0 0 0 3px color-mix(in srgb,var(--ui-green) 22%,transparent)}.cs-empty{align-items:start;display:grid;gap:48px;grid-template-columns:minmax(0,560px) minmax(0,1f\
r)}
.cs-empty>.cs-col{gap:16px}.cs-empty>.cs-art{max-width:340px}.cs-gfolder{align-items:center;display:flex;flex-wrap:wrap;gap:4px 10px;margin-top:8px;min-width:0}.cs-gfolder>.cs-mono{min-width:0;overflo\
w:hidden;
text-overflow:ellipsis;white-space:nowrap}`;var Lx=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${J};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var Na=new Map,oC=xn();function Ka(e){clearTimeout(Na.get(e)?.timer),Na.delete(e)}s(Ka,"forget");function Fx(e){let t=oC(e,()=>Na.forEach((r,o)=>Ka(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of Na)
an(o.owner,null,o.revision)?de().key===o.owner.key&&(Ka(r),Qn("cancel",{session:r},o)):Ka(r)},"resume");t.add(yn.listen(n)),t.add(ut.listen(n))}s(Fx,"watchDeviceCleanup");async function Qn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ve(ws,o,r);if(!an(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!rt(n))return{ok:!1};if(n.route)return await F.requestProfile(n.route,ws,o,r);
if(e==="cancel"&&de().key!==n.owner.key){let{session:i}=t;return Ka(i),Na.set(i,{target:n,timer:setTimeout(()=>Ka(i),12e4)}),{ok:!1}}return await F.request(ws,o,r)}catch(o){return{ok:!1,error:nt(o,"in\
stall on your Chromatic")}}}s(Qn,"askDevice");var mf=ye(0),hf=ye(0),Ra=new Map,sC=["scanning","dispatching","flashing"],iC={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},aC=s(
()=>mf.set(mf.get()+1),"followFlashes"),zx=s(()=>hf.set(hf.get()+1),"forgetDeviceStatus");function Ux(e){e?.requestId&&Ra.set(e.requestId,Gn(e)?"following":"told"),aC()}s(Ux,"followFlash");var Gn=s(e=>!!e&&
e.phase!=="settled","writing");function Lc(e){return Gn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":iC[e?.outcome]??null}s(Lc,"flashLabel");function jx(e){e.outcome===
"succeeded"?F.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&F.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(jx,"tell");function lC(e){for(let t of e){let n=Ra.get(t.requestId);Gn(t)?n!=="told"&&Ra.set(t.requestId,"following"):n==="following"&&(Ra.set(t.requestId,"told"),jx(t))}}s(lC,
"observe");function gf(e){let t=We(),n=re(mf),r=re(hf),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=we({queryKey:[$,"deviceInstall",r],queryFn:s(()=>Qn("status"),"queryFn"),enabled:n>
0||o.some(Gn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(Gn)||sC.includes(p?.session?.state)||o.some(Gn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{lC(l),l.some(u=>u.phase==="\
settled"&&Ra.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[$,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Qn("check",{game:u.id});p.ok!==!0?F.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?F.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&jx(p.record),t.invalidateQueries({queryKey:[
$,"games"]}),i.refetch?.()},"check")}}s(gf,"useDeviceOps");function qx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(qx,"Art");function Wx({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(U,{onClick:s(()=>{un(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(Wx,"GamesFolder");var Kr=ye(null);function $x(){let e=re(Kr),t=re(yn),n=re(ut);return _(()=>{e&&e===Kr.get()&&!rt(e.target)&&Ma()},[e,t,n]),e&&rt(e.target)?e:null}s($x,"useFlash");var cC={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function zc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?cC[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(zc,"installBlocked");var Fc=s(e=>Kr.get()===e&&rt(e.target),"current");function oi(e,t){let n={...e,...t};return Kr.set(n),
n}s(oi,"show");async function Ba(e,t,n){if(!rt(n))return;let r=oi({surface:t,game:e,target:n},{step:"finding"}),o=await Qn("devices",{game:e.id},n,12e4);if(!Fc(r)){o.session&&Qn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?oi(r,{step:"none",diagnostics:o.diagnostics??[]}):(Kr.set(null),F.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=oi(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await bf(l,i[0].choice)}s(Ba,"startFlash");
async function bf(e,t){if(!Fc(e))return;let n=oi(e,{step:"reading"}),r=await Qn("confirm",{session:e.session,choice:t},e.target);if(Fc(n)){if(r.ok!==!0){Ma(),F.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}oi(n,{step:"confirm",facts:r})}}s(bf,"chooseDevice");async function Hx(e){if(!Fc(e))return;let t=oi(e,{step:"sending"}),n=await Qn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Kr.get()===t&&Kr.set(null),rt(e.target)&&(Ux(n.record),n.ok!==!0&&F.notify({kind:"error",message:n.error||"Install failed."}))}s(Hx,"confirmFlash");function Ma(){let e=Kr.get();
!e||e.step==="sending"||(Kr.set(null),e.session&&Qn("cancel",{session:e.session},e.target))}s(Ma,"closeFlash");var dC=36e5,Uc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),jc=s(e=>!e?.local&&Uc(e?.origin),"fromDiscover");function Yx(e){let t=Sn("discover"),n=We();we({queryKey:[$,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await ve(Ah,{});return r&&n.invalidateQueries({queryKey:[$,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:dC,refetchOnWindowFocus:!1,retry:!1})}s(
Yx,"useUpdateCheck");function Vx(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(Vx,"updateLabel");var Jx="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",Qx={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function uC(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:jt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>en(e,t,Lu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>en(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>en(e,t,Bs(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Re}\
 shows it beside the chat when it is built.`,run:s(()=>en(e,t,Bs(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(uC,"prim\
aryAction");function pC(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(pC,"changeRows");function fC({title:e,children:t}){let n=D(
null);return ce(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),f=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",f>h),r.style.maxHeight=Math.max(0,Math.max(f,
h)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(fC,"GameMenu");function mC({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:f,onMakeCover:h}){let[g,x]=R(!1),[y,b]=R(!1),S=D(null),v=D(
null),A=t.displayTitle||t.title,k=uC(e,t,f),w=!["failed","unbuilt","romChanged"].includes(t.state),E=t.card??null,K=n?.cover??t.cover,C=E?.complete&&(t.imageVersion?K:!0),N=!jt(t),M=N&&t.section!=="do\
wnloaded",z=zc(t,{busy:r});_(()=>{if(!g)return;if(r){x(!1);return}let I=s(()=>[...v.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),j=s(q=>{v.current&&!v.current.contains(
q.target)&&x(!1)},"onDown"),W=s(q=>{if(q.key==="Escape")x(!1),S.current?.focus();else if(q.key==="ArrowDown"||q.key==="ArrowUp"){let ae=I(),V=ae.indexOf(document.activeElement);q.preventDefault(),ae[(V+
(q.key==="ArrowDown"?1:ae.length-1))%ae.length]?.focus?.()}},"onKey");return I()[0]?.focus?.(),window.addEventListener("mousedown",j),window.addEventListener("keydown",W),()=>{window.removeEventListener(
"mousedown",j),window.removeEventListener("keydown",W)}},[g,r]);let P=s(async I=>{x(!1),b(!0);try{await I()}finally{b(!1)}},"run"),B=s((I,j,W,{disabled:q=!1,why:ae,danger:V}={})=>m("button",{className:V?
"danger":void 0,disabled:q,onClick:s(()=>{P(W)},"onClick"),role:"menuitem",title:ae,type:"button",children:[a(O,{name:I,size:13}),a("span",{children:j}),ae&&q?a("em",{children:ae}):null]},j),"item"),T=s(
()=>(S.current?.focus({preventScroll:!0}),un(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),G=[...pC(e,t,i,B,o),t.state==="changed"&&t.webExport?
B("play","Play last build",()=>f(t.id)):null,w?B("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!z,why:z??void 0}):null,l?.outcome==="unknown"&&u?B("question","Check",()=>u(t)):null,N&&
!M?B("comment-discussion","Open its chat",()=>en(e,t)):null,N&&!C&&h?B("sparkle",K?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?B("folder-opened","Show in folder",T):null,p?B("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Qr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:B}},"more")].filter(Boolean),L=k.tone??"solid";return m("div",{className:"\
cs-split",children:[m("div",{className:"cs-gprimary",ref:v,onBlur:s(I=>{I.relatedTarget&&!I.currentTarget.contains(I.relatedTarget)&&x(!1)},"onBlur"),children:[a(Ot,{label:k.title,children:m("button",
{className:`main ${L}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{P(k.run)},"onClick"),type:"button",children:[!M||w?a(O,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:S,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${L}`,disabled:r,onClick:s(()=>x(!g),"onClick"),type:"button",children:a(O,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
fC,{title:A,children:G})]}),M&&!k.opensProject&&m("button",{className:"secondary",disabled:r||y,onClick:s(()=>en(e,t),"onClick"),type:"button",children:[a(O,{name:"edit",size:14}),"Edit"]}),a(Gc,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(mC,"GameActions");function hC({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(hC,"LayoutTag");function gC({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(gC,"DuplicateTag");var bC={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function xC({game:e,job:t,deviceOp:n,canUpdate:r}){if(it(t))return m("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),fo(t)]});let o=Lc(n),i=s((l,c)=>m("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return Gn(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",Vx(e.install.update)):o?i(bC[n.outcome]??"bad",o):null}s(xC,"ChangeTag");function Xx({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let f=Sn("discover")||!jc(t.install),[h,g,x]=pr(t),y=t.displayTitle||t.title,b=t.card??null,S=b?.tagline||b?.description,v=it(n)||
Gn(o),A=!["unbuilt","failed","romChanged"].includes(t.state),k=A&&!v,[w,E]=Qx[t.state]??(t.state==="unchecked"?[]:Qx.unbuilt),K=E?Gu(t,{kind:!1}):[],C=K[K.length-1];return m("article",{className:"cs-g\
card",children:[a(zt,{disabled:!k,image:g,imageRef:h,pending:x,label:k?`Play ${y}`:y,note:A?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),m("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):S?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.
genres?.length?b.genres.join(" · "):null].filter(Boolean).join(`
`),children:S}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:K.join(" · "),children:[E?m("span",{className:`cs-gst ${w}`,children:[a("i",{}),E]}):
null,a("span",{children:C}),a(xC,{deviceOp:o,game:t,job:n,canUpdate:f}),a(hC,{layout:t.layout}),a(gC,{folders:t.duplicateId})]})]}),a(mC,{ctx:e,game:t,image:g,busy:v,canUpdate:f,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(Xx,"GameCard");var ho=ye(null),yC={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function ey(e){let t={
game:e,plan:null};ho.set(t);let n;try{n=await ve(Mi,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:nt(r,"delete games")}}if(ho.get()===t){if(n?.ok!==!0){ho.set(null),F.notify({kind:"error",message:n?.
error||"The game could not be read."});return}ho.set({game:e,plan:n})}}s(ey,"askDelete");var Zx=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function vC(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:yC[e.code]??"Not now"}s(vC,"why");function ty({ctx:e}){let t=re(ho),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{ho.
set(null);let c=await Vt(e,Mi,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&F.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=vC(l,n);return a(U,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[Zx(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):Zx(l.part,
n.choices.length===1)},l.part)}):[];return a(vt,{open:!!t,onOpenChange:s(l=>{l||ho.set(null)},"onOpenChange"),children:t?m(wt,{className:"cs-delete",children:[a(gt,{children:a(bt,{children:`Delete ${r}\
?`})}),n?null:a(st,{quiet:!0,children:"Reading the game…"}),a(Dt,{children:[...i,a(U,{onClick:s(()=>ho.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(ty,
"DeleteDialog");var ny=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function wC(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(wC,"lastFlashedLine");function qc({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s(qc,"Fact");function Wc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Wc,"Notes");function kC(e){if(e.step==="finding")return a(st,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Wc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(U,{onClick:s(()=>{bf(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:ny(t)},t.choice))}),a(Wc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a(qc,{label:"Version",value:t.version??"—"}),a(qc,{label:"Device",value:ny(t.device)}),
a(qc,{label:"ROM size",value:Kt(t.sizeBytes,{unit:"KB"})}),a(qc,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:wC(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Wc,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(st,{children:"Re\
ading the game…"}),a(Wc,{diagnostics:e.diagnostics})]})}s(kC,"body");function AC(e){let t=a(U,{disabled:e.step==="sending",onClick:Ma,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(U,{onClick:s(()=>{Ba(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(U,{disabled:e.step===
"sending",onClick:s(()=>{Hx(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(AC,"actions");function xf({surface:e}){let t=$x(),n=!!(t&&t.surface===e);return a(vt,{open:n,
onOpenChange:s(r=>{r||Ma()},"onOpenChange"),children:n?m(wt,{className:"cs-flash",children:[a(gt,{children:a(bt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),kC(t),a(Dt,{children:AC(
t)})]}):null})}s(xf,"FlashDialog");var SC=64*1024*1024,yf=192*1024;function ry(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(ry,"selected");function vf(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>EC(t);let n=ry(e.files);return()=>n}s(vf,"gameDrop");async function EC(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(EC,"folderFiles");async function CC(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(CC,"encode");async function oy(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>SC||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function f(){if(!n())throw new Error("Cancelled");let h=await ve(rr,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(f,"flush");try{for(let{file:h,path:g}of o)for(let x=0;x<h.size||x===0;x+=yf){if(!n())return null;let y=h.slice(x,x+yf);(u+y.size>yf||
d.length>=64)&&await f(),d.push({path:g,offset:x,data:await CC(y)}),u+=y.size}return d.length&&await f(),n()?await ve(rr,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&ve(rr,{action:"discard",requestId:t}).catch(()=>{})}}s(oy,"transferFiles");function sy({select:e,compact:t=!1}){let n=D(null),r=D(null),o=s(i=>{i.target.files.length&&e(ry(i.target.files)),i.
target.value=""},"change");return m("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(vf(i.dataTransfer)())},children:[!t&&a(O,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&m(Ve,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),m("div",{className:"dl-buttons",children:[m("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(O,{name:"file",size:15}),"Choose file"]}),m("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(O,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(sy,"Import");function KC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(KC,"blocker");var NC=60,iy=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function RC(e,t){return[...e].length>NC?"Too long":t.some(n=>iy(n)===iy(e))?"Taken":null}s(RC,"titleBlocker");var BC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function wf({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(wf,"List");function MC({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(wf,{items:[...e.deleted,...n?[BC(n,"chat")]:[]],title:"Deleted"}),a(wf,{items:e.replaced,title:"Replaced"}),a(wf,{items:e.added,title:"Added"})]})}
s(MC,"Changes");function ay({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,f]=R(()=>new Set);_(()=>f(new Set),[e]),_(()=>vs("game\
s.removed",A=>{A?.left&&f(k=>new Set(k).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(A=>{i(null),n(A)},"choose"),x=s(async()=>{let A={plan:null};i(A);let k;try{k=await ve(Mi,{action:"plan",
id:l.id})}catch(w){k={ok:!1,error:nt(w,"overwrite games")}}if(k?.ok!==!0){h(),F.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===A?{plan:k}:w)},"overwrite"),y=s(()=>[
a(gt,{children:a(bt,{children:`You already have ${l.title}`})},"head"),a(Dt,{children:[a(U,{onClick:s(()=>{x()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(U,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(U,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),b=s(()=>{let A=u?KC(
u):null;return[a(gt,{children:a(bt,{children:`Overwrite ${l.title}?`})},"head"),u?a(MC,{changes:d,plan:u},"changes"):a(st,{quiet:!0,children:"Reading the game…"},"reading"),a(Dt,{children:[a(U,{disabled:!u||
!!A,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(U,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=s(()=>{let A=o.title.trim(),k=RC(A,c.taken.filter(K=>!p.
has(K.id)).map(K=>K.title)),w=!!A&&!k,E=s(()=>{w&&g({choice:"rename",holder:l.id,title:A})},"submit");return[a(gt,{children:a(bt,{children:"Rename"})},"head"),a(ll,{"aria-label":"Title",autoFocus:!0,onChange:s(
K=>i({title:K.target.value}),"onChange"),onFocus:s(K=>K.target.select(),"onFocus"),onKeyDown:s(K=>{K.key==="Enter"&&!K.nativeEvent?.isComposing&&(K.preventDefault(),E())},"onKeyDown"),value:o.title},"\
title"),a(Dt,{children:[a(U,{disabled:!w,onClick:E,size:"sm",title:k??void 0,variant:"default",children:k?m("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
U,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(vt,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(wt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?S():b(),"shown")()}):null})}s(ay,"ConflictDialog");var Nr="game+source",ly=s(e=>e.version&&"v"+e.version,"version"),Af=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),cy=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),kf=s(e=>e.filter(Boolean).join(" · "),"join"),$c=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function dy({game:e,library:t}){let n=Do(),
r=dn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(zt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(dy,"Cart");function ns({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(ns,"Row");function uy({game:e,library:t}){return m("div",{className:"\
cs-share-game",children:[a(dy,{game:e,library:t}),m("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:kf([e.author,ly(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:kf([cy(e),Af(e),e.licence])})]})]})}s(uy,"Hero");function PC({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return m(Ve,{children:[m("div",{
className:"cs-share-review",children:[m("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(O,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:$c(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>m("div",{className:"dl-fs",children:[a(O,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:$c(o.size)})]},o.path))}):
null]})}s(PC,"Files");function py({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],f=[Nr,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Nr]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],x=l.url.startsWith("https://github.com/");return m(Ve,{children:[m("div",{className:"\
dl-origin",children:[a(O,{name:u?"file-zip":x?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:m("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(uy,{game:e}),f.length?a(ns,{name:"Contents",children:f.length===1?a("div",{className:"dl-label",children:f[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:f.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(ns,{name:"ROM",children:d?m("div",{className:"dl-label",children:[a(O,{name:"check",size:15}),d.path," · ",$c(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Nr&&e.project?a(ns,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(ns,{name:x?"GitHub account access":"Connection",children:m("div",{className:"\
dl-yes",children:[a(O,{name:"shield",size:15}),x?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Nr?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(PC,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(py,"PackageDetails");function fy({answer:e,mode:t,
result:n}){let r=t===Nr;return m("div",{className:"dl-hero",children:[a(dy,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:kf([ly(e),r?Af(e):cy(e),$c(e.modes[t].size)])}),m("div",{className:"\
dl-status",children:[a(O,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(fy,"Ready");function my({game:e,approval:t}){return m(Ve,
{children:[a(uy,{game:{...e,...t},library:e}),a(ns,{name:"Imported from",children:a("code",{children:t.origin})}),a(ns,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(ns,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Af(t)})}),m("div",{className:"dl-warn",children:[a(O,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(my,"BuildDetails");function TC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(TC,"origin");var hy=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),gy=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Pa({icon:e,children:t,...n}){return m("button",{className:"cs-share-primary",...n,children:[a(O,{name:e,size:16}),t]})}s(Pa,"Primary");function by({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,f]=R(()=>TC(t.game)),[h,g]=R(null),[x,y]=R(null),[b,S]=R(null),[v,A]=R(
"game"),[k,w]=R(!1),[E,K]=R(null),[C,N]=R(null),[M,z]=R(!1),[P,B]=R(!1),[T,G]=R(null),[L,I]=R(t.build?t.game:null),[j,W]=R(null),q=D(0),ae=En(e),V=r[T],Q=V?.state==="succeeded"&&V.result?.id?V.result:
null,oe=hy(b),te=o.find(xe=>xe.id===(oe?.id??b?.conflict?.holder.id)),Z=Object.values(r).find(xe=>xe.kind==="install"&&xe.game===b?.id&&it(xe)),he=P||it(V)||!!(T&&!V&&ae[T]),pe=he||!!Z||te&&it(mo(r,te)),
H=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(V?.error?.code),Y=oe&&oe.commit===b.commit&&(b.local||oe.ref===b.source.ref)&&oe.mode===v,ne=Y&&(oe.repair??te?.install?.repair),ge=Y&&!ne,_e=u?"Import":"\
Download",Pe=v==="game"?"game":b?.rom?"game + source":"source",ee=ne?"Restore ROM":ge?"Installed":oe?.mode===v?"Update":_e+" "+Pe,me=Q&&!L,le=Q?.playable===!0,ue=L?"Allow build?":me?(le?"Game":"Source")+
(u?" imported":" downloaded"):t.game?"Download game":"Add game";function be(){q.current++,w(!1),K(null),S(null),g(null),y(null),N(null),G(null),l(null)}s(be,"reset");async function $e({selection:xe,access:at=null,
build:Se,chooseAccount:ie=!1}={}){be();let Je=q.current,Ze=s(()=>Je===q.current,"active");w(!0),g(at);try{if(ie){let qe=await ve(rr,{action:"accounts"});if(!Ze())return;qe?.accounts?.length?y(qe.accounts):
N({message:qe?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Me=Se?{action:"buildPreview",id:Se.id}:{previewLink:p.trim(),...at?{account:at}:{}},Xe=xe?await oy(xe,tr(),
Ze,K):await ve(rr,Me,66e4);if(!Ze())return;if(Xe?.ok)if(Se)W(Xe.approval);else{let qe=hy(Xe),bn=t.source&&qe&&qe.id===t.game.id&&!Xe.local?Nr:qe?.mode??Nr;A(Xe.modes[bn]?.ok?bn:Xe.modes.game?.ok?"game":
Nr),S(Xe),l(Xe.id)}else{let qe=Me.previewLink&&Me.previewLink.length<=2048&&Xe?.code==="BAD_PARAMS";N({message:qe?"Reload HermRetro to preview this game.":gy(Xe),code:Xe?.code})}}catch(Me){Ze()&&N({message:xe?
Me.message:nt(Me,"read game links")})}finally{Ze()&&w(!1)}}s($e,"preview"),_(()=>(t.build?$e({build:t.game}):t.drop?$e({selection:t.drop()}):p&&$e(),()=>{q.current++}),[]),_(()=>{(V?.state==="needsCho\
ice"||V?.state==="succeeded"&&(!Q||L))&&n()},[V?.state]);async function et(xe){if(he)return;if(!L&&b.conflict&&!xe){z(!0);return}z(!1),B(!0),N(null);let at=L?{action:"build",id:L.id,approval:j}:{reviewedSource:b.
source,commit:b.commit,mode:v,title:b.title,identity:b.id,...oe?{holder:oe.id,reviewedMode:!0}:{},...xe?{conflict:xe}:{}},Se=await Vt(e,Gt,at);B(!1),Se.error?N({message:Se.error}):G(Se.job?.id??Se.requestId)}
s(et,"start");async function Fe(){if(!he||L)return n();if(it(V))try{let xe=await ve(Gt,{action:"cancel",requestId:V.id,game:V.game});xe?.ok?n():N({message:gy(xe)})}catch(xe){N({message:nt(xe,"cancel d\
ownload")})}}s(Fe,"cancel");function De(xe){be(),d(xe)}s(De,"tab");function se(xe){be(),f(xe)}s(se,"change");function Ke(){n(),le?i(Q.id):en(e,{id:Q.id,source:!0})}s(Ke,"finish");function je(){let xe=o.
find(at=>at.id===Q.id)??{...b,id:Q.id};I(xe),$e({build:xe})}s(je,"build");let Ce=C?.message||V?.error?.error,Ye=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),ht=k&&E!==null&&E<100?"Importing "+E+"%":"Reading…";
return a(vt,{open:!0,onOpenChange:xe=>{xe||n()},children:m(wt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:xe=>{
t.opener?.isConnected&&(xe.preventDefault(),t.opener.focus())},children:[a(gt,{className:"cs-share-header",children:a(bt,{className:"cs-share-heading",children:ue})}),m("div",{className:"cs-share-body",
children:[!me&&!L&&m("div",{className:"dl-sources",children:[m("button",{disabled:he,"aria-pressed":u,onClick:()=>De("local"),children:[a(O,{name:"folder-opened",size:16}),"Import from computer"]}),m(
"button",{disabled:he,"aria-pressed":c==="github",onClick:()=>De("github"),children:[a(O,{name:"github",size:16}),"Download from GitHub"]})]}),L?j?a(my,{game:L,approval:j}):null:me?a(fy,{answer:b,mode:v,
result:Q}):b?a(py,{answer:b,mode:v,setMode:A,edit:be,account:h,busy:he}):c!=="github"?k?null:a(sy,{compact:!c,select:xe=>{d("local"),$e({selection:xe})}}):m("div",{className:"dl-link-entry",children:[
a("h3",{children:"Game link"}),m("div",{className:"dl-origin",children:[a(O,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,
onChange:xe=>se(xe.target.value),onKeyDown:xe=>{xe.key==="Enter"&&p.trim()&&!k&&$e()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>se(""),children:a(O,{name:"close",size:15})}):null]}),m("div",
{className:"dl-yes dl-access",children:[a(O,{name:"shield",size:15}),Ye?"SSH":h?"@"+h:"No GitHub account access"]}),x?m("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),
a("div",{className:"dl-buttons",children:x.map(xe=>m("button",{className:"dl-browse",onClick:()=>$e({access:xe}),children:["@",xe]},xe))})]}):null]}),k&&(u||L)?a("p",{role:"status",children:ht}):null,
Z&&!he?a("p",{role:"status",children:fo(Z)}):null,Ce?a("p",{role:"alert",children:Ce}):null]}),m("div",{className:"cs-share-actions",children:[a("button",{disabled:he&&!it(V),onClick:Fe,children:me?"D\
one":L?he?"Close":"Not now":"Cancel"}),he&&!L?a("button",{onClick:n,children:"Hide"}):null,L?a(Pa,{icon:"tools",disabled:!j||he,onClick:()=>et(),children:he?"Building…":"Allow build"}):me?m("div",{className:"\
dl-buttons",children:[le?null:m("button",{onClick:je,children:[a(O,{name:"tools",size:15}),"Build ROM"]}),a(Pa,{icon:le?"play":"folder-opened",onClick:Ke,children:le?"Play":"Open project"})]}):H?a(Pa,
{icon:"refresh",onClick:()=>u?be():$e(),children:u?"Choose again":"Preview again"}):b?a(Pa,{icon:"cloud-download",disabled:pe||ge||!b.modes[v]?.ok,onClick:()=>et(),children:he?fo(V):ee}):c==="github"?
m("div",{className:"dl-buttons",children:[C?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>$e({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Pa,{icon:"arrow-right",disabled:k||!p.trim(),onClick:()=>$e(),
children:k?ht:"Preview"})]}):null]}),b?.conflict?a(ay,{conflict:b.conflict,mode:M?v:null,onChoose:et,onClose:()=>z(!1)}):null]})})}s(by,"DownloadDialog");var _C=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function IC(e,t,n){let r=t.expect?.baseline??{},o=e?mo(n,e):null;return!e||it(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(IC,"changedSince");var DC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function OC(e){if(!e?.saveWarning)return _C;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(OC,"choices");function GC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${DC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(GC,"choiceTitle");function Ta({ctx:e,jobs:t,games:n}){let r=En(e),o=Object.values(t).find(f=>f.state==="needsChoice"&&r[f.id])??null,i=o?n.find(f=>f.id===o.game)??
null:null,l=Sn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==ks&&(jc(i?.install)||Uc(o.expect?.source?.url)||Uc(c.params?.reviewedSource?.url)),u=o?d||IC(i,o,t):!1;_(()=>{o&&u&&po(e,o.id)},[o?.id,u]);let p=s(
async f=>{if(u||(po(e,o.id),f==="keep_mine"||!c))return;let h=await Vt(e,c.method,{...c.params,choice:f,expect:o.expect});h.error&&F.notify({kind:"error",message:h.error})},"choose");return a(vt,{open:!!(o&&
!u),onOpenChange:s(f=>{!f&&o&&po(e,o.id)},"onOpenChange"),children:m(wt,{className:"cs-dl-choice",children:[a(gt,{children:a(bt,{children:GC(o?.expect,i)})}),a(Dt,{children:OC(o?.expect).map(([f,h])=>a(
U,{onClick:s(()=>{p(f)},"onClick"),size:"sm",variant:f==="keep_mine"?"outline":"default",children:h},f))})]})})}s(Ta,"ChoiceDialog");async function Hc(e,t,n){let r=await Vt(e,t,n);r.error&&F.notify({kind:"error",message:r.error})}s(Hc,"changeGame");var xy=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Hc(e,Gt,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Hc(e,Pi,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Hc(e,ks,{id:n.id}),"goBack"),reinstall:s(n=>Hc(e,Pi,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function LC({job:e}){return m("article",{className:"cs-gcard",children:[
a(Uo,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gs\
t warn",children:[a("i",{}),fo(e)]})})]})]})}s(LC,"Installing");function FC({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>mo(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(it).map(o=>`${n[o.game]??o.title}: ${fo(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s(FC,"Announcer");function yy({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&it(l)&&l.game!==o);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(LC,{job:l},l.id))]}):null,a(Ta,{ctx:e,games:n,jobs:r}),
a(FC,{games:n,jobs:r})]})}s(yy,"Downloaded");function zC({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(U,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(zC,"DeviceStrip");function vy({ctx:e,game:t,label:n="Install"}){let r=ro(e),{ops:o}=gf([t]),i=zc(t,{busy:it(t.job)||Gn(o[t.id]??t.deviceOp)});return[a(Ds,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>Ba(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(xf,{surface:"bar"},"dialog"),r.dialog]}s(vy,"InstallButton");function UC({hardwareOn:e,
onSetUpDevice:t}){return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(UC,"DeviceChip");function jC({games:e,ops:t}){let n=e.map(r=>[r,Lc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(jC,"FlashAnnouncer");function qC({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(O,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(qC,"NewGameCard");function WC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=ro(e),p=s(
()=>{u.start()},"onSetUpDevice"),f=t.data?.games,h=a(Wx,{ctx:e,path:t.data?.gamesDir},"folder"),[g,x]=R(null),[y,b]=R(null),S=xy(e,x),v=m(U,{onClick:s(N=>x({opener:N.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(O,{name:"cloud-download",size:14}),"Add game"]},"add"),A=m(U,{onClick:c,size:"sm",variant:"default",children:[a(O,{name:"add",size:14}),"New game"]}),k=[g?a(by,{ctx:e,
initial:g,games:f??[],jobs:n,onPlay:l,onReview:b,close:s(()=>{x(null),b(null)},"close")},"download"):null,a(xf,{surface:"shelf"},"flash"),u.dialog,a(ty,{ctx:e},"delete"),a(jC,{games:f??[],ops:r.ops},"\
announce")],w=s(N=>a(Xx,{ctx:e,game:N,job:mo(n,N),changes:S,deviceOp:r.ops[N.id]??N.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:ey,onInstall:s(M=>u.start(M,z=>Ba(M,"shelf",z)),"onInstall"),onMakeCover:d,
onPlay:l},N.id),"card"),E=a(yy,{ctx:e,reviewing:y,cards:(f??[]).filter(N=>N.section==="downloaded").map(w),games:f??[],jobs:n},"downloaded"),K=o?a(Mn,{children:o}):null;if(o&&!f?.length)return[a(Is,{title:"\
Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:K}),a("div",{children:A})]},"err")];if(!f)return[a(Is,{title:"Your games"},"hea\
d"),a(st,{quiet:!0,children:"Reading your games…"},"wait")];let C=s(N=>a("div",{className:"cs-library",onDragOver:s(M=>{M.dataTransfer.types.includes("Files")&&M.preventDefault()},"onDragOver"),onDrop:s(
M=>{M.dataTransfer.types.includes("Files")&&(M.preventDefault(),!g&&M.currentTarget.contains(M.target)&&x({drop:vf(M.dataTransfer),opener:M.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:N}),
"library");return f.length?C([a(Is,{title:"Your games",children:[a(UC,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:A},"new")]},"head"),K?a("div",{role:"alert",children:K},
"err"):null,m("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...f.filter(N=>N.section!==
"downloaded").map(w),a(qC,{onNewGame:c},"new")]})]},"mine"),E,h,...k]):C([a(zC,{hardwareOn:i,onSetUpDevice:p},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Mn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[v,a(U,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(qx,{})]},"empty"),E,...k])}s(WC,"GamesPage");function wy({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Er(
e.ctx,e.viaProfile,e.games.data?.games),o=gf(e.games.data?.games);return Yx(e.viaProfile),a(WC,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{nr("games.coverRequested",{game:i,prompt:Jx}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(wy,"Games");var ky=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${J};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
condary);
display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-dl-findings:empty{display:none}.cs-gline .cs-gst.change{line-height:1.3;white-space:normal}.cs-gline .cs-gst.ch\
ange
i{flex:none}.cs-dl-conflict .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}.cs-dl-changes{display:flex;flex-direction:column;gap:12px;max-height:50vh;overflow-y:auto}.cs-dl-change\
s
h4{font:700 11px/1 ${J};letter-spacing:.08em;margin:0 0 6px;text-transform:uppercase}.cs-dl-changes ul{color:var(--ui-text-secondary);display:flex;flex-direction:column;font:12px ${J};gap:2px;
margin:0;overflow-wrap:anywhere;padding-left:16px}.cs-download .cs-share-body{font-size:14px}.cs-download .cs-share-game{gap:24px;padding:22px 0}.cs-download .cs-share-game .cs-cart{width:132px;flex:n\
one}
.cs-download .cs-share-title h3{font-size:30px;line-height:1.12;margin:0 0 6px}.cs-download .cs-share-title code{font-size:12px}.cs-download .cs-share-title p{font-size:14px;color:var(--ui-text-primar\
y);
line-height:1.5;margin:11px 0 0;max-width:370px}.cs-download .cs-share-title .meta{margin-top:11px;font:500 12px/1.45 ${J};color:var(--ui-text-secondary)}.cs-download .cs-share-title{flex:1;min-width:\
0}
.cs-download .dl-origin,.cs-download .dl-fs,.cs-download .dl-label,.cs-download .dl-browse,.cs-download .dl-buttons{display:flex;align-items:center;gap:9px}.cs-download .dl-origin{padding:10px 12px;ma\
rgin:20px
0 0;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-secondary);font:12px/18px ${J}}.cs-download .dl-origin>span{flex:1}.cs-download .dl-origin>button{color:var(--ui-accent);backgrou\
nd:none;
border:0;padding:0;font:600 12px/1 ${J}}.cs-download .cs-share-review{position:static;background:transparent;padding:9px 0}.cs-download .cs-share-review button{font-size:12px}.cs-download .cs-share-re\
view
code{font-size:12px}.cs-download .cs-share-row{min-height:48px}.cs-download .cs-share-row .cs-share-options button{font-size:12px;padding:8px 14px}.cs-download .dl-yes{color:var(--ui-green);font:600 1\
2px/1.5
${J};display:flex;align-items:center;gap:7px}.cs-download .dl-fs{font:12px/1.3 ${J};padding:5px 0;gap:9px}.cs-download .dl-fs span:first-of-type{flex:1}.cs-download .dl-fs:last-of-type{margin-bottom:1\
6px}
.cs-download .dl-sources{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}.cs-download .dl-sources button{display:flex;align-items:center;justify-content:center;flex:1 1 185px;gap:7px;min-height:4\
2px;
border-radius:6px;border:1px solid var(--ui-stroke-secondary);background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;cursor:pointer}.cs-download .dl-sources button[aria-pressed=tru\
e],
.cs-download .dl-sources button:hover{border-color:var(--ui-accent)}.cs-download .dl-drop{border:1px dashed color-mix(in srgb,var(--ui-accent) 75%,transparent);background:color-mix(in srgb,var(--ui-ac\
cent)
5%,transparent);display:grid;justify-items:center;gap:13px;padding:36px 16px;margin:24px 0}.cs-download .dl-drop h3{margin:4px 0 0;font-size:24px}.cs-download .dl-drop .dl-buttons{margin-top:10px}.cs-\
download
.dl-browse{font:600 12px/1.2 ${J};padding:10px 16px;color:var(--ui-text-primary);background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary)}.cs-download .dl-status{display:flex;align-i\
tems:center;
justify-content:center;gap:8px;font:600 12px/1.4 ${J};color:var(--ui-green)}.cs-download .dl-link-entry{padding:25px 0 4px}.cs-download .dl-link-entry h3{font-size:19px;color:var(--ui-text-secondary);\

margin:0 0 11px}.cs-download .dl-link-entry .dl-origin{margin:0;border-color:var(--ui-accent);padding:12px}.cs-download .dl-files{padding:0 0 10px}.cs-download .dl-warn{font-size:14px;line-height:1.5;\

display:flex;align-items:center;gap:12px;padding:17px 0;border-top:1px solid var(--ui-stroke-secondary)}.cs-download .dl-warn>span{flex:1}.cs-download .dl-buttons{justify-content:center}.cs-download .\
dl-label{
font:12px/1.5 ${J}}.cs-download .cs-share-actions .cs-share-primary{font-size:18px;min-width:124px}.cs-download .dl-hero{text-align:center;display:grid;justify-items:center;gap:15px;padding:26px 0}
.cs-download .dl-hero h3{margin:0;font-size:28px}.cs-download .dl-hero .cs-cart{width:150px}.cs-download .dl-hero code{line-height:1}.cs-download .dl-buttons button{height:36px}.cs-download .dl-origin\

input{flex:1;min-width:0;font:inherit;background:transparent;color:inherit;border:0}.cs-download .dl-origin>button,.cs-download .dl-browse{cursor:pointer}.cs-download .dl-buttons{flex-wrap:wrap}.cs-do\
wnload
.dl-access{padding:12px 0 22px}.cs-download .dl-warn,.cs-download [role=alert]{color:var(--ui-yellow)}.cs-download .dl-hero .cs-cart{pointer-events:none}.cs-download .dl-fs span{min-width:0;overflow-w\
rap:anywhere}
.cs-download .dl-fs code{flex-shrink:0}.cs-download button:disabled{cursor:default}@media(max-width:530px),(max-height:600px){.cs-download .cs-share-game .cs-cart{width:78px}.cs-download .cs-share-gam\
e{
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Ay={id:"games",label:"Games",Page:wy,css:[Gx,ky,Lx,Ox],register(e){Rx(e),Fx(e)},listens:{"games.removed":zx},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Gc],"emulator.barActions":[vy]}};var $C=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),Ey=s(e=>new Date(e).toLocaleString(),"date"),Sf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),HC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function Cy({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?m("details",{className:"cs-pr-files",children:[m("summary",{children:[t?Sf(t,"commit")+" · ":"",Sf(e.length,"file"),e.some(r=>r.added||r.removed)?m(Ve,{children:[
"　",m("b",{children:["+",n("added")]})," ",m("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>m("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(Cy,"Files");function YC({ctx:e,game:t,pull:n}){let r=dn(t,!0),o=n.state==="merged";return m("article",{className:"cs-pr-card","data-state":n.state,children:[m("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,m("div",{className:"cs-pr-info",children:[m("div",{className:"cs-pr-line",children:[a(O,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ut,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
m("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:Ey(n.mergedAt||n.closedAt)}):null]})]}),m("div",{className:"cs-pr-foot",children:[a(Cy,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?m(Ve,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?m("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?m("details",{children:[m("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>m("p",{children:[m("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(YC,"PullCard");function VC({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return m("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?m("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?m(Ve,{children:[m("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?m("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?m("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?m("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(Cy,{files:r.files}),r.preserved?.length?m("details",{children:[m("summary",{children:["Keepin\
g ",Sf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,m("div",{className:"\
cs-pr-foot",children:[a(U,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(U,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(U,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:HC[r.kind]})]})]})}s(VC,"Review");function QC({ctx:e,act:t}){let n=we(
{queryKey:[$,"contributionSetup"],queryFn:s(()=>ve(or,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?m("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Ca,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(U,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(QC,"Connect");function JC({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[l,c]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(f){
c(!0);try{if(f)i(await ve(Ko,{id:e.id,local:!0,account:f}));else{let h=await ve(rr,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:nt(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?m(Ve,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(f=>m(U,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(f)},children:["@",f]},f)):a(U,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?m("details",{children:[m("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(f=>a("code",{children:f},f))]}):null}s(JC,"Comparison");function Sy({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Er(e,"contributions",[t]),u=En(e),[p,f]=R(()=>Object.keys(u||{}).find(C=>u[C].params.id===t.id&&[Ko,or].includes(u[C].method))),[h,g]=R(""),
[x,y]=R(!1),b=d[p],S=x||!!(p&&(!b||it(b)));_(()=>{!p||it(b)||!b&&u?.[p]||(b||g("Connection interrupted. Check the latest status."),b?.state==="failed"&&g(b.error?.error||"Try again."),f(null),r())},[p,
b,u]);async function v(C){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(C)){let N=C==="installCli",M=await Vt(e,N?or:Ko,N?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
M.error?g(M.error):f(M.job?.id||M.requestId)}else{let N=await ve(Ko,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});N?.ok||g(N?.error||"Try again."),r()}}catch(N){g(nt(N,"update cont\
ributions"))}finally{y(!1)}}s(v,"act");let A=n.pulls.filter(C=>C.state==="open"),k=n.pulls.filter(C=>C.state==="merged").sort((C,N)=>String(N.mergedAt).localeCompare(String(C.mergedAt))),w=n.pulls.filter(
C=>C.state==="closed"),E=s(C=>a(YC,{ctx:e,game:t,pull:C},C.number),"card"),K=m(Ve,{children:[S?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let C=o.filter(B=>A.some(T=>T.number===B.number)&&(B.kind!=="offline"||n.error)),N=C.filter(B=>["opened","updated"].includes(B.kind)).at(-1),M=C.filter(B=>!["opened","updated","retired",
"adopted"].includes(B.kind)),z=o.filter(B=>["synced","patch","build","retired","adopted"].includes(B.kind)),P=N&&A.find(B=>B.number===N.number);return!S&&!h&&!n.draft&&!n.setup&&!n.pending&&!P&&!M.length&&
!z.length?null:m("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[K,P?E(P):null,M.slice(-4).map(B=>m("div",{className:"cs-pr-news",children:[m("b",{children:["#",B.number]})," ",B.text]},
B.id)),z.map(B=>B.kind==="patch"?a(U,{variant:"link",size:"sm",onClick:()=>{un(e,B.text,"Patch path copied.")},children:"Show patch in folder"},B.id):a("span",{children:B.text},B.id)),o.length&&(C.length||
z.length)?a(U,{size:"inline",variant:"link",disabled:S,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!S&&!n.draft?m("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!S?a(QC,{ctx:e,act:v}):null,n.draft?a(VC,{draft:n.draft,act:v,waiting:S||i}):null]})}return m("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,K,!A.length&&w.length?a(U,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?m(Ve,{children:[m("div",{className:"cs-pr-line",children:[a(O,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+Ey(n.checked*1e3):null,a(U,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(U,{size:"sm",variant:"ghost",
disabled:S,onClick:()=>{v("refresh")},children:"Refresh"})]}),m("h3",{children:["Open (",A.length,")"]}),A.map(E)]}):null,a(JC,{game:t,local:c},c.dataUpdatedAt),n.patch?a(U,{size:"sm",variant:"link",onClick:()=>{
un(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?m("details",{children:[m("summary",{children:["History (",k.length,")"]}),k.map(E)]},"merged"):null,w.length?m(
"details",{children:[m("summary",{children:["Closed (",w.length,")"]}),w.map(E)]},"closed"):null]})}s(Sy,"Contributions");function Ky(e,t,n,r){let o=We(),i=s(()=>{o.invalidateQueries({queryKey:[$,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[$,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[$,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=R(null),u=l&&c===t.id,p=we({queryKey:[$,"contributions",t?.id,n],queryFn:s(()=>ve(Ko,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),f=we({queryKey:[
$,"contributionFiles",t?.id,n],queryFn:s(()=>ve(Ko,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(v=>v.state==="open"),x=h.events.slice(h.events.findIndex(v=>v.id===h.ack)+1),y=x.some(v=>v.kind==="comment"&&g.some(A=>A.number===v.number)),b={game:t,ctx:e,data:h,unread:x,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},S=t.id+":"+n;return{header:t.install?m(Ve,{children:[m(U,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(O,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(v=>v.state==="merged")?"History":"Contributions",y||g.some($C)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(vt,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?m(wt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(gt,{className:"cs-shar\
e-header",children:a(bt,{className:"cs-share-heading",children:"Contributions"})}),a(Sy,{...b,modal:!0,local:f},S)]}):null})]}):null,inline:a(Sy,{...b},S)}}s(Ky,"useContributions");var Ny="buildDrafts",si=new Map;function Ef(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(Ef,"key");function Ry(e){let t=ze(e,Ny);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(Ry,"history");function By(e,t,n){if(!e.workspace||!t.persistent)return;let r=Ry(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Be(e,Ny,r.slice(0,20))}s(By,"save");function My(e,t,n,r){let o=Ef(e,t,n),i=si.get(o);i&&(si.delete(o),i.key=Ef(e,r),i.persistent=!0,si.set(
i.key,i),By(e,i,o))}s(My,"bindDraft");function XC(e,t,n){let r=Ef(e,t,n);if(!si.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&Ry(e).find(l=>l.key===r);si.set(r,{key:r,persistent:o,value:ye({text:i?.
text??"",attachments:[]})})}return si.get(r)}s(XC,"messageDraft");function ZC(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&By(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(ZC,"editMessage");
function Py(e,t,n){let r=XC(e,t,n);return ZC(e,r,re(r.value))}s(Py,"useMessageDraft");var Rt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),ii=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ai=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function Yc({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Rt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(O,{name:"close",size:10})}):null]})}s(Yc,"AttachmentCh\
ip");var li=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Ty=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),_y=new WeakMap;function go(e,t){let n=t?t.join(","):"plain",r=_y.get(e);if(r||(r=new Map,_y.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&Ty.has(p)){let f=d[Ty.get(p)];c[u]=f>>16&
255,c[u+1]=f>>8&255,c[u+2]=f&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(go,"paintSheet");function Cf(e){return e<16?0:e/2-8}s(Cf,"spriteOriginX");function Rr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=Cf(r);for(let p of n??[]){let f=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,x=d?r-f-8:f,y=o-16-h;e.save(),e.translate(i+(x+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Rr,"drawSpriteFrame");function Vc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Vc,"spriteAnimations");function ci(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(ci,"spriteFrameMs");function _a({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=Xr(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(bo,{animate:n==="lg",loaded:i})})}s(_a,"AssetThumb");function Nf(e,t){let[n,r]=R(0);return Ou(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Nf,"useSpriteTick");function eK({loaded:e,
animate:t=!1}){let n=D(null),r=rs(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=Nf(!!l,ci(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,f=o.canvasHeight??o.frameHeight??16;return ce(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let x=4,y=p*x,b=f*x;h.width!==y&&(h.width=y),
h.height!==b&&(h.height=b),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let S=go(r,o.palette??null);d?.length?Rr(g,S,d,{flip:u,height:f,left:0,scale:x,top:0,width:p}):g.drawImage(S,0,0,
o.frameWidth??p,o.frameHeight??f,0,0,p*x,f*x)},[r,d,u,p,f,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${f}`}})}s(eK,"SpriteImage");function bo({
loaded:e,animate:t=!1}){return e.sprite?a(eK,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(bo,"SheetFrame");function di({asset:e}){let{state:t,asset:n}=$t(e.path,e.version);return t===
"ok"?a(bo,{loaded:n}):null}s(di,"AssetImage");function Iy({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return m("span",{className:"cs-b-strip",children:[
...o.map(i=>a(_a,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
Iy,"AssetStrip");var Kf=new WeakMap;function rs(e,t=null){let[n,r]=R(()=>(t&&Kf.get(t))??null);return _(()=>{let o=(t&&Kf.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&Kf.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(rs,"useImage");function Dy({image:e,frame:t,scale:n}){let r=D(null);return ce(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(Dy,"FrameCanvas");var Qc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Oy=/(^|\s)@([^\s@]{0,40})$/;function Gy({items:e,query:t,index:n,onPick:r,onHover:o}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(tK,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Qc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Re} draws them.`}):null]})}s(Gy,"MentionPicker");function ui(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return ve(eh,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(ui,"useProjectAssets");function tK({asset:e}){let{state:t,
asset:n}=$t(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(bo,{loaded:n}):null})}s(tK,"AssetTile");function Jc(e,t,n=""){let r=ao.get(),o=r[e];ao.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Jc,"attachToBuild");function Ly({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:f=null,review:h=null,ctx:g,conversation:x}){let{text:y,setText:b,attachments:S,setAttachments:v,submit:A}=Py(g,x,p),[k,w]=R(
null),[E,K]=R(0),C=re(ao)[c??""]??null,N=D(null),M=ui(k&&p?p.id:null,k?"open":"closed"),z=(k?.query??"").toLowerCase(),P=Array.isArray(M)?M.filter(I=>!z||String(I.name).toLowerCase().includes(z)||String(
I.file??"").toLowerCase().includes(z)).slice(0,8):M===!1?[]:null;_(()=>{C&&!C.used&&(ao.set({...ao.get(),[c??""]:{...C,used:!0}}),C.attach?.length&&v(I=>Fp(I,C.attach)),C.text&&b(I=>I.trim()?`${I.trimEnd()}\

${C.text}`:C.text),li(()=>N.current?.focus?.()))},[C?.seq,c]),ce(()=>{let I=N.current;I&&(I.style.height="auto",I.style.height=`${Math.min(I.scrollHeight,200)}px`)},[y]),ce(()=>{n&&w(null)},[n]);let B=s(
(I,j)=>{let W=p?Oy.exec(I.slice(0,j??I.length)):null;W?(w({start:(j??I.length)-W[2].length-1,query:W[2]}),K(0)):w(null)},"track"),T=s(I=>{if(!I||!k||t)return;let j=N.current,W=j?.selectionStart??y.length,
q=`${y.slice(0,k.start)}${y.slice(W)}`.replace(/^\s+$/,"");b(q),v(ae=>Fp(ae,[{path:I.path,name:I.name}])),w(null),li(()=>{j?.focus?.(),j?.setSelectionRange?.(k.start,k.start)})},"choose"),G=s(()=>{let I=N.
current,j=I?.selectionStart??y.length,W=y.slice(0,j),q=W&&!/\s$/.test(W)?" @":"@",ae=`${W}${q}${y.slice(j)}`;b(ae),w({start:j+q.length-1,query:""}),K(0),li(()=>{I?.focus?.(),I?.setSelectionRange?.(j+q.
length,j+q.length)})},"openPicker"),L=s(async()=>{!y.trim()&&!S.length||t||r||(w(null),await A(i))},"send");return f?m("div",{className:"cs-b-comp asking",children:[d,f,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ot,{label:`Stop ${Re}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(Gy,{index:E,items:P,onHover:K,onPick:T,query:k.query}):null,S.length?a("div",{className:"cs-b-ch\
ips",children:S.map(I=>a(Yc,{item:I,disabled:t,onRemove:s(j=>v(W=>W.filter(q=>so(q)!==so(j))),"onRemove")},so(I)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>w(null),
"onBlur"),onChange:s(I=>{b(I.target.value),t||B(I.target.value,I.target.selectionStart)},"onChange"),onKeyDown:s(I=>{if(!t&&k&&p){let j=P?.length??0;if(I.key==="Escape"){I.preventDefault(),w(null);return}
if(j&&(I.key==="ArrowDown"||I.key==="ArrowUp")){I.preventDefault(),K(W=>(W+(I.key==="ArrowDown"?1:j-1))%j);return}if(j&&(I.key==="Enter"||I.key==="Tab")&&!I.shiftKey){I.preventDefault(),T(P[Math.min(E,
j-1)]);return}}I.key==="Enter"&&!I.shiftKey&&!I.nativeEvent?.isComposing&&(I.preventDefault(),L())},"onKeyDown"),placeholder:o,ref:N,rows:1,value:y}),m("div",{className:"cs-b-comp-row",children:[p?a(Ot,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Mention an asset",disabled:t,onClick:G,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Ot,{label:`Stop ${Re}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!S.length,onClick:L,type:"button",children:[
a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(Ly,"BuildComposer");var nK="Quicker replies. Uses more of your plan";function Fy({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=ar(e),l=lr(e),c=l.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:kt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],f)=>m("button",{...pa(l.map(([h])=>h),t.effort,f,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(O,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(Fy,"EffortColumn");function zy({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(O,{name:"zap",size:11},"zap"),"Fast"],nK]].map(([c,d,u,p],f)=>a("button",{...pa(["normal","fast"],t?"fast":"normal",f,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Re} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(O,{name:"chevron-right",size:11},"go")]})]})}s(zy,"SpeedBar");var rK=560,oK=500,sK=440;function iK(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(iK,"panelArea");function Uy({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:f=!1,effortLocked:h=!1,up:g=!0,draft:x=!1}){let[y,b]=R(!1),[S,v]=Di(e),A=D(null),k=D(null),w=i?.data,E=fe(()=>Lo(w),[w]),K=x?null:w,
C={model:n?.model??t?.model??K?.model??null,provider:n?.provider??t?.provider??K?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},N=fe(()=>jr(E),[E]),M=Ui(E,C.provider),z=M?.
slug??C.provider,P=!!(w&&C.provider&&!M&&Array.isArray(w.providers)),B=x&&!i?.isError&&!i?.isPending&&!C.model&&E.length>0,T=M?.capabilities?.[C.model]??null,G=Oi(E,S,M?.slug),L=!G.needle&&G.activeTab===
z&&qr(z,T),I=C.model?kt(C.model).name:"Default model",[j,W]=R(null),q=!!(j&&j.width<oK),ae=!!(j&&j.width<sK);ce(()=>{if(!y||!A.current?.getBoundingClientRect){W(null);return}let oe=s(()=>{if(!A.current)
return null;let he=A.current.getBoundingClientRect().left,{start:pe,end:H,clip:Y}=iK(A.current),ne=Math.min(rK,H-pe-24),ge=Math.max(pe+12-he,Math.min(0,H-12-he-ne));return W(_e=>_e&&_e.left===ge&&_e.width===
ne?_e:{left:ge,width:ne}),Y},"measure"),te=oe(),Z=te?Nt(oe,te):null;return window.addEventListener("resize",oe),()=>{Z?.(),window.removeEventListener("resize",oe)}},[y]),br(y,A,()=>b(!1),{event:"mouse\
down",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(G.openTab(null),li(()=>k.current?.focus?.()))},[y]),_(()=>{o&&b(!0)},[o?.message]);let V=s(oe=>{b(!1),!f&&(x||oe.model!==C.model||oe.provider!==
z)&&l(Ks(C.fast,oe),oe)},"choose"),Q=s(()=>b(!1),"close");return m("div",{className:B?"cs-b-mp recover":"cs-b-mp",ref:A,children:[B&&m("span",{className:"cs-b-model-warning",children:[a(O,{name:"warni\
ng",size:14}),"Model unavailable"]}),m("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${P?" warn":""}`,disabled:f,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),b(!y)},"onClick"),title:C.model?`${C.model} · ${M?.name??C.provider??""}`:"Model and effort",type:"button",children:B?["Choose model"]:[P?a(O,{name:"war\
ning",size:12}):a(cn,{className:"cs-b-mp-mark",letters:N.get(M?.slug)??gu(z),slug:z}),a("span",{className:"cs-b-mp-name",children:P?`${C.provider} is signed out`:I}),P?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),P?null:a("span",{className:"cs-b-mp-effortname",children:Io(C.effort)}),!P&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
O,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Re} finishes this turn`,children:"next message"}):null,a(O,{name:"chevron-down",size:11})]}),y?m("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${q?" narrow":""}${ae?" tiny":""}`,role:"dialog",style:j?{left:j.left,width:j.width}:void 0,children:[o?m("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(U,{onClick:u,size:"sm",children:"Use it"}),a(U,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,m("div",{className:"cs\
-b-mp-body",children:[a(Gi,{browse:G,failed:i?.isError,known:!!w,marks:N,narrow:q,onChoose:V,onConnect:Cs(Q),onStar:v,picked:s(oe=>oe.model===C.model&&oe.provider===z,"picked"),providers:E,search:k,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Fy,{caps:T,disabled:f||h,narrow:q,onEffort:c,shown:C})]}),a(zy,{disabled:f||!!o,fast:C.fast,held:r,narrow:q,
onFast:s(oe=>d(oe,{model:C.model,provider:C.provider}),"onFast"),onManage:Cs(Q),speed:L})]}):null]})}s(Uy,"ModelPicker");function jy({ctx:e,stored:t,chat:n,disabled:r}){let o=Go(n?.runtime??null,!!n?.
runtime);return a(Uy,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>tx(t),"onCancelConfirm"),onConfirm:s(
()=>{wr(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{Sc(t,{effort:i})},"onEffort"),onFast:s(i=>{Sc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{Sc(t,{...i,fastOk:qr(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(jy,"ChatModelPicker");function Rf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(Uy,{ctx:e,draft:!0,disabled:i,effortLocked:!ji(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(Rf,"DraftModelPicker");var Bf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var qy=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),Mf=s((e,t,n="a file")=>r=>{let o=Rt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
aK={music:"music",sound:"sound","music sound":"music and sound"},lK=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?aK[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),cK={...Bf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:lK,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${qy(e)} guide`,`Read the ${qy(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:Mf("Writing","Wro\
te"),patch:Mf("Editing","Edited"),read_file:Mf("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Rt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Wy=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Bf))t===null&&Wy.add(e);var Pf=new Set(["rom_build","web_build","web_preview","present_game"]),Tf=/\.(png|gif|jpe?g|webp)$/i,
Tt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Xc(e=!1){let t=new Set;return n=>{let r=Tt(n.name);return Wy.has(r)||r==="clarify"&&e||t.has(n.failureId)?!1:(n.failureId&&t.add(n.
failureId),!0)}}s(Xc,"stepFilter");function Qt(e){let t=Tt(e.name),n=cK[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;
let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Qt,"stepWords");function $y(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;
if(Tt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s($y,"stepDetail");function Hy(e,t){return typeof e!="string"||!Tf.test(e)?null:ii(e)?e.replace(/^file:\/\//,""):ai(t,e)}s(Hy,"image\
Path");function Yy(e,t){return e.state!=="done"||!Tt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Hy(n,t)).filter(n=>n&&Br(n)==="Playtest frame")}s(Yy,"capturedFrames");function Vy(e,t){
let n=[],r=s(o=>{let i=Hy(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(Vy,"stepImages");function Br(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Br,"assetKind");var dK=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function Qy(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(dK)){let i=o[2].trim().replace(/^file:\/\//,""),l=ii(i)?
i:ai(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(Qy,"replySegments");function Ia(e,t){return e.flatMap(n=>Qy(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Br(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ia,"replyAssets");function uK({asset:e,line:t,onOpen:n,featured:r}){let o=cl(),{state:i,code:l,asset:c}=Xr(e.path,e.version);if(i==="none")return Ni?a(Ni,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(bo,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(uK,"ReplyImage");var Cn=zr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=Qy(e.text,t),i=Ia(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(uK,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),f=l[l.length-1];f?.images?f.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(Ni?a(Ni,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var ed=Bt(!1),pi=Bt({aside:null,tail:null}),Zc=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],xo=Object.fromEntries(Zc),fi=["style","title","cover"],td="Approved: ",pK=new RegExp(`^${td}(${Zc.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),Jy=s(e=>pK.test(e),"isApproval");function fK(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(fK,"planStep");var mK=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function Xy({plan:e,work:t,onWork:n}){let r=Zc.findIndex(([o])=>o===fK(e));return m("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:Zc.map(([o,i],l)=>m("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(O,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(Xy,"PlanTrack");function hK(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(hK,"sections");function Zy({plan:e}){let t=fi.map(
n=>[n,e.approved.includes(n)?mK(e,n):null]).filter(([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...hK(e.sheet).map(([n,
r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:xo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Re}`})]})]})}s(Zy,"PlanSheet");function Mr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Mr,"deriveTurns");function Da(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=[],u=Xc(e.items.some(E=>E.kind==="clarify"));for(let E of e.items)if((E.kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",
item:E});else if(E.kind==="tools")for(let K of E.tools){let C=Tt(K.name),N=C==="build_report"&&K.state!=="failed"?K.info?.report??K.report:null;N&&(l=N,c=K.info?.reportedAt??K.finishedAt??K.startedAt??
null),Pf.has(C)&&d.push(K),u(K)&&n.push({type:"step",tool:K})}else E.kind==="clarify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?o.push(E):E.kind==="end"&&
(i=E);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let f=n.findIndex(E=>E.type!=="text"),h=f===-1||f>=p?p:f,g=Math.max(h,n.slice(0,p).findLastIndex(E=>E.type!=="text")+1),x=n.slice(0,h),y=n.
slice(g,p),b=[...n.slice(h,g),...n.slice(p)].map(E=>E.type==="text"?{type:"note",item:E.item}:E),S=b.filter(E=>E.type==="step").map(E=>E.tool),v=[],A=[];for(let E of S){let K=Yy(E,t),C=new Map;for(let N of Vy(
E,t)){let M=v.findIndex(B=>B.path===N),z=bK.test(Tt(E.name))&&(M===-1||v[M].looked);M!==-1&&v.splice(M,1);let P={path:N,version:E.id,kind:Br(N),step:Qt(E)[1],at:E.startedAt??null,looked:z};v.push(P),C.
set(N,P),!K.length&&!z&&P.kind==="Playtest frame"&&A.push(P)}for(let N of K)A.push(C.get(N))}let k=d[d.length-1]??null,w=[...S].reverse().find(E=>Tt(E.name)==="present_game"&&E.state==="done")??null;return{
intro:x.map(E=>E.item),outro:y.map(E=>E.item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:b,steps:S,prompts:r,errors:o,end:i,assets:v,frames:A,built:d.some(E=>E.state==="done"),buildFailed:k?.
state==="failed"?k.info?.error??"The build failed.":null,buildState:If(_f(e)),report:l,reportAt:c,note:w?.info?.note??null,delivery:w?.args?.unfinished?null:w?.info?.delivery??null,unfinished:qp(l?.unfinished,
w?.info?.unfinished),running:S.find(E=>E.state==="running")??null}}s(Da,"turnParts");var gK=new Set(["rom_build","web_build"]);function _f(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.
tools)gK.has(Tt(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(_f,"lastCompile");function If(e){return e?e.state==="done"?"built":e.state:null}s(If,"compileState");function e0(e){
return Tt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(e0,"isGameBuild");function nd(e){let t=[];return e.forEach((n,r)=>{let o=_f(n),i=If(o);if(!i)return;let l=null,c=null,d=null,
u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){Tt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:Tt(g.name)==="prese\
nt_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let x of g.state==="failed"?[]:g.info?.images??[])Br(x)==="Playtest frame"&&(u={path:x,version:g.id,kind:"Playtest frame"})}let p=String(n.
user?.text??"").trim(),f=Jy(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(f?f.length>48?`${f.slice(0,47)}…`:f:`Build ${t.length+1}`),endAt:d,unfinished:!!qp(l?.unfinished,c),buildRef:e0(o)?o.info?.buildRef??
null:null,resultCall:e0(o)?o.resultCall??null:null,thumb:u})}),t}s(nd,"buildHistory");function t0(e){let t=If(_f(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&Pf.has(Tt(r.name))))}s(t0,"turnBuilt");var bK=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function rd(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ia(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(rd,"madeAssets");var xK={failed:"error",stopped:"debug-stop",unknown:"question"},yK=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),os=zr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Qt(t),d=t.state==="running",u=$y(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(O,{name:xK[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Tt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(Iy,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:Ms(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),yK);var vK=[];function n0(e,t){let n=[],r=Xc(),o=[],i=s(()=>{o.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:o.map(l=>a(os,{assets:vK,tool:l},l.id))},`s${n.length}`)),o=[])},"endRun");for(let l of e)
l.kind==="assistant"?(i(),n.push(a(Cn,{featuredPaths:[],item:l,onOpenAsset:null,root:t},`a${n.length}`))):l.kind==="tools"&&o.push(...l.tools.filter(r));return i(),n}s(n0,"workBlocks");var wK=s(e=>e.name===io&&(!e.args?.action||e.args.action==="spawn"),"spawns"),o0=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(wK):[]),"spawnSteps"),od=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),r0=s((e,t)=>!!od(e)&&od(e).slice(0,400)===od(t).slice(0,400),"sameGoal");function s0(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:od(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(s0,"helperOf");function kK(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,f=[];for(let g=0;g<d;g++){let x=i?.refused.find(E=>E.index===g)??null,y=i?.results.find(E=>E.index===g)??x,b=i?.subagentIds[g]??
y?.subagentId??null,S=c[g]??"",v=s(E=>b?E.id===b:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?r0(E.goal,S):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&r0(E.goal,S)),"matc\
hes"),A=x?null:t.find(E=>!n.has(E.id)&&v(E))??null;A&&n.add(A.id);let k=i?gc(o,i,g):null,w={delegationId:u,callId:p,index:g,goal:S};f.push(s0(`${e.id}:${g}`,g,S,{found:A,task:k,result:y,id:b,origin:w,
tool:e}))}return(!!i||f.some(g=>g.live||g.noticed))&&f.length?{stepId:e.id,ids:l,delegation:i,helpers:f}:null}s(kK,"spawnHelpers");function AK(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(AK,"noticedHelper");function SK(e){let t=e.flatMap(o0).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(SK,"namedIds");function sd(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:SK(e),notices:hc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=o0(d).reverse().map(p=>kK(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>s0(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],f=d.user?.notice?{...d.user.notice,helper:AK(i,d.user.notice)}:null;(p.length||f)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:f})}return c}s(
sd,"helperGroups");var EK=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function id(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&EK(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(id,"findHelper");function i0(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(i0,
"withoutHelperSteps");var CK=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function KK(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return CK.find(([l])=>l.test(i))?.[1]??null}s(KK,"helperProvider");var NK=s(()=>null,"NO\
NE"),Oa=Bt(NK);function ad(e){let n=Go(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return fe(()=>{let i={model:r,provider:o};return l=>KK(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(ad,"useHelperProviders");var a0=s(e=>tt(Oa)(e),"useHelperProvider");var ld={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function l0({name:e,text:t},n){let r=Qt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Rt(t))?`${r} · ${t}`:r}s(l0,"toolLine");function c0(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?l0(t,!t.done):t?.text??""}s(c0,"helperLine");function d0(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>l0(n,t&&r===e.tail.length-1))}s(d0,"helperTail");function yo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(yo,"helperElapsed");function u0(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>yo(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&yo(l,t)!=null?l.startedAt+yo(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(u0,"groupElapsed");var mi=s(e=>e==null?"":Ms(e),"elapsedWords");function Ga({status:e,model:t=null}){let n=a0(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(cn,{className:"cs-b-hp-logo",slug:n,fallback:a(O,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(Ga,"HelperAvatar");function RK({helper:e,now:t}){let n=yo(e,t),r=d0(e),o=[e.model?["Model",kt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",mi(n)]:null].filter(Boolean);return m("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(RK,"HelperCard");function p0({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=c0(e),time:c=null}){let[d,u]=R(!1),p=ld[e.status];return m("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(Ga,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??mi(yo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(O,{name:"chevron-right",size:12})})]}),d&&o?a(RK,{helper:e,now:t}):null]})}s(p0,"HelperRow");function BK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(BK,"Summary");function f0({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),l=Bn(i),c=e.
map(d=>a(p0,{helper:d,now:l,onOpen:s(()=>Hp(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[m("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(Ga,{model:d.model,status:d.status},d.key))}),m("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(BK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:mi(u0(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(O,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(f0,"HelperGroup");function m0({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(p0,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>Hp(n,e.helper):null,time:Ps(t),title:o})})}s(m0,"HelperNotice");function h0({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await Ec(t,o)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(U,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(h0,"HelperWaiting");var g0="buildHelperWidth",cd=320,v0=420,b0=16,x0=s(e=>Number.isInteger(e)&&e>=cd?e:null,"saved"),y0=s((e,t)=>Math.round(Math.max(cd,Math.min(e,t-v0))),"fitWidth");function w0(e){let[t,n]=R(()=>x0(ze(e,
g0))),r=Le((o,i=!0)=>{let l=x0(o);n(l),i&&Be(e,g0,l)},[]);return[t,r]}s(w0,"useHelperWidth");var k0=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function MK(e){let[t,n]=R({now:null,max:null});return ce(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(cd,i.clientWidth-v0);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Nt(l,o,i)},[]),t}s(MK,"useBounds");function A0({width:e,onWidth:t}){let n=D(null),r=D(null),[o,i]=R(!1),l=MK(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":cd,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?b0:u.key==="ArrowRight"?-b0:0;if(p&&!r.current){u.preventDefault();let{
room:f,width:h}=d(u.currentTarget),g=y0(h+p,f);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=y0(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(A0,"PanelEdge");var PK=2500,TK=10;function _K(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let f=!0;try{for(let h=0;h<TK;h++){let g=await rx(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){f=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){f=!Ee(h).notLoaded}!l&&r&&f&&(c=setTimeout(p,
PK))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(_K,"useHelperTranscript");function S0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=tt(pn),l=e?.items,c=e?.helpers,d=fe(()=>Mr(
l??[]),[l]),u=fe(()=>id(sd(d,c),n),[d,c,n]),p=u?.status==="working",f=Bn(p),h=ad(e),g=_K(t,e?.runtime??null,u?.id??null,p),x=fe(()=>kr(g,p).filter(A=>A.kind!=="user"),[g,p]),y=D(null),b=D(!0);if(ce(()=>{
b.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[x]),_(()=>{u||wc()},[u]),!u)return null;let S=ld[u.status],v=mi(yo(u,f));return a(Oa.Provider,{value:h,children:m("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(A0,{onWidth:o,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(Ga,{model:u.model,status:u.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${kt(u.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:wc,type:"button",children:a(O,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let k=A.currentTarget;b.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...n0(x,i),!p&&u.summary&&!x.some(A=>A.kind==="assistant")?a(Cn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(Ga,{model:u.model,status:u.status}),a("span",{children:[S,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(U,{onClick:s(()=>{Ec(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(U,{onClick:wc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(S0,"HelperPanel");function dd(e,t){let n=tt(pn),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return ve(Xm,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(dd,"useAssetInfo");function E0(e,t){let n=tt(pn),r=ap(),[o,i]=R({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(u=>ip(u,t,n,({asset:p})=>{if(!p)return;let f=document.createElement("img");f.onload=()=>c&&i(h=>({...h,[u]:f})),f.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(E0,"useImages");var Df=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],IK=["Right","Left","Up","Down"],DK=/^(.*?)\s*\b(right|left|up|down)$/i,ud=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function C0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Df.some(([u])=>u===d.kind)).map(d=>i(ud(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Df.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(C0,"pieceSections");function pd(e){let t=[];for(let n of e){let r=n.name.match(DK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(pd,"spriteStates");var fd=s(e=>IK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),hi=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function K0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(K0,"livelyState");var N0=s(e=>Df.find(([t])=>t===e)?.[1]??null,"sectionName");function R0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(R0,"isCurrent");var ss=Bt(()=>{}),B0=[1,2,3,4,6,8,12,16],md=s(e=>B0.find(t=>t>e)??16,"zoomIn"),hd=s(e=>[...B0].reverse().find(t=>t<e)??1,"zoomOut");function M0(e){let[t,n]=R({width:0,height:0});return ce(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Nt(o,r)},[]),t}s(M0,"useBoxSize");function P0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(P0,"fitScale");function T0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(Dy,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(T0,"ImageStage");function gi({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=D(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ce(()=>{let p=c.current,f=p?.getContext?.("2d");if(!f||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),f.imageSmoothingEnabled=!1,f.clearRect(0,0,p.width,p.height);let x=go(e,i);l&&(f.globalAlpha=.28,Rr(f,x,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),f.globalAlpha=1),Rr(f,x,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(gi,"SpriteFrameCanvas");function OK({scale:e,setZoom:t}){return m("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(hd(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(md(e)),"onClick"),type:"button",children:"+"})]})}s(OK,
"ZoomControl");function _0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=D(null);return _(()=>{let p=l.current;if(!p||!d)return;let f=s(h=>{h.preventDefault(),
i(h.deltaY<0?md(o):hd(o))},"onWheel");return p.addEventListener("wheel",f,{passive:!1}),()=>p.removeEventListener("wheel",f)},[d,o]),m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let f=l.current;p.button!==0||!f||f.scrollWidth<=f.clientWidth&&f.scrollHeight<=f.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:f.scrollLeft,top:f.scrollTop},
f.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let f=l.current;u.current&&f&&(f.scrollLeft=u.current.left-(p.clientX-u.current.x),f.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(O,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(O,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(OK,{scale:o,setZoom:i}):null,c?m("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Re} is working on it`})]}):null]})}s(_0,"StageViewport");function is(e=t=>t.parentElement){let t=D(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(is,"useInList");function GK({piece:e}){let{asset:t}=$t(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Rt(e.path)})}s(GK,"PieceName");function Of({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(di,{asset:e}):null})}s(Of,"PieceThumb");function LK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=is();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(O,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Of,{near:l||
t,piece:e}),l||t?a(GK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Rt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(LK,"P\
ieceRow");function FK({sprite:e,state:t,position:n}){let r=hi(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(gi,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s(FK,"StateRow");function I0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
LK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,f)=>a(FK,{position:f,sprite:r,state:p},`${c.key}:${f}`)):[]]})])})}s(I0,"PieceList");var Gf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],zK=["all","new","noted"],UK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],D0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),O0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function jK(e,t,n){let r=(e||[]).filter(o=>Gf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(Gf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(jK,"artFilters");function G0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(G0,"artMarks");function qK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:UK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return m("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(qK,"ArtRail");function L0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=is(),l=tt(ss),c=ud(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[m("span",{className:"cs-b-pm-pic",children:[i&&t?a(di,{asset:c}):null,...G0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(L0,"ArtTile");function WK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=hi(e,fd(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return m("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(gi,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(WK,"StateTile");function $K({asset:e,awake:t}){let n=tt(ss),r=ud(e),
[o,i]=R(t);t&&!o&&i(!0);let l=dd(o?e.path:null,e.modifiedAt),{asset:c}=$t(t?r.path:null,r.version),d=rs(c?.dataUrl,c),u=l?.sprite??null,p=fe(()=>pd(Vc(u)),[u]),f=t&&p.some(g=>Object.values(g.byDirection).
some(x=>x.frames.length>1)),h=Nf(f,ci(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,x)=>a(WK,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},x)):a(L0,{asset:e,awake:t})})}s($K,"SpriteSet");function HK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=is();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[m("b",{children:[a("span",{children:e.name},"name"),...G0({fresh:n,noted:r})]},"name"),i?a($K,{asset:e,awake:t},"states"):null]})}s(HK,"SpriteRow");function F0({game:e,notes:t,
since:n}){let r=ui(e?.id,e?.sourceDigest),[o,i]=R("all"),[l,c]=is(()=>null),d=D(null),u=jK(r,t,n),p=new Set(u.new.map(h=>h.path)),f=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?m("div",{className:"cs-b-pm-art",children:[a(qK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:Gf.
flatMap(([h,g])=>{let x=u[o].filter(y=>y.kind===h);return x.length?[zK.includes(o)?a("small",{children:g},`h:${h}`):null,...x.map(y=>a(h==="sprite"?HK:L0,f(y),y.path))]:[]})})]}):null]})}s(F0,"ArtCard");function z0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s(z0,"Screen");function Jn(e,t=!1){return!!(e?.webExport&&Ll(e)||t&&e?.rom)}s(Jn,"canPlayInBuild");function YK({game:e}){let[t,n]=pr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a(z0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(YK,"PlayScreen");function as({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(YK,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(O,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(as,"PlayCard");var VK={done:"Done",now:"Building",next:"Next"};function QK(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Qt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(QK,"doing");function JK({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(Uo,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[Jn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Qr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(JK,"Ready");function U0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(JK,{ctx:r,game:o,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>m("li",{className:u.state,
children:[m("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:QK(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(O,{name:"check",
size:12}):null,a("em",{children:VK[u.state]})]},p))})]})}s(U0,"BuildProgress");var XK={...na,"D-pad":["←","↑","↓","→"]},ZK="ABCDEFGHIJKL",j0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),q0=s((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function eN({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:j0(XK[t.button]??[])}),a("td",{children:j0([t.button])})]},n)),m("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(eN,"Controls");function tN({brief:e}){return m(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),q0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?q0("Controls",a(eN,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(tN,"BriefCard");function nN({stage:e,option:t}){return e==="cover"?a(zt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(nN,"Picture");function rN({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:xo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(nN,{option:i,stage:e}),m("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:ZK[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(rN,"OptionsCard");function oN({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${xo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>m("li",{children:[a("i",{}),xo[o]]},o))}),m("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(oN,"SkipDialog");function W0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:xo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(oN,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(W0,"ReviewBar");function Lf({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(Lf,"LevelCard");function $0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(tN,{brief:c}):null:l==="art"?a(F0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(Lf,{tuning:c.tuning}):null:c.options?.length?a(rN,{onPick:fi.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s($0,"StageCard");function H0({children:e}){let t=D(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(H0,"PlanTail");var sN=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Y0({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),l=D(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((f,h)=>h===n?u:f);i(
p),c?t(sN(e,p)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,f)=>f===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(Y0,"QuestionForm");function iN(e,t,n){let r=fi.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${xo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${td}${o}. Skip the rest of the reviews and build the\
 game.`:`${td}${o}.`}s(iN,"approvalMessage");var aN=150;function lN(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,l=fe(()=>({key:i,seq:0}),[i]),c=D(null);ce(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=D(""),u=D({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let f=++l.seq;return i?Hn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||f!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,x=g?JSON.stringify(g):"";x!==d.current&&(d.current=x,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let f=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!f){p();return}let h=setTimeout(()=>{p()},aN);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(lN,"usePlan");function V0({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[f,h]=lN(u,p,u&&p?r?.items?.length??0:0),[g,x]=R(!1),[y,b]=R(
null),[S,v]=R({}),A=f?.shown??null;_(()=>{b(null),v({})},[A]),_(()=>{u&&!p&&c()},[p]);let k=f,w=k&&fi.includes(A)?k.cards[A]?.options??[]:[],E=!!(k&&A)&&!p,K=Object.keys(S).length,C=E&&A==="art",N=E&&
A==="level"?k.cards.level?.tuning??[]:null,M=fe(()=>N?.length?a(Lf,{tuning:N}):null,[N]),z=k&&E&&!k.building?O0(r?.items):null,P=fe(()=>{if(!k)return null;let G=null;return k.building?G=a(U0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):E&&!(l&&N?.length)&&(G=a($0,{game:t,notes:S,onPick:b,pick:y,plan:k,since:z})),G?a(H0,{children:G},k.building?"build":A):null},[k,p,k?.building?r:null,e,t,d,
i,E,l,N,S,y,z,A]),B=fe(()=>({aside:M,tail:P}),[M,P]);if(!k)return null;let T=s(async G=>{let L=await Hn({action:"approve",...u,pick:y,rest:G,review:k.review,stage:A}).catch(()=>null);L?.ok?o(iN(k,y,G)):
F.notify({kind:"error",message:L?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(Y0,{onSend:s(G=>{o(G)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:C?S:null,onNotes:C?v:null,placeholder:E?"Or say what to change…":null,review:E?a(W0,{notes:K,onApprove:s(G=>{T(G)},"onApprove"),onNotes:s(()=>{o(D0(S)),v({})},"onNotes"),plan:k,ready:!w.
length||y!=null}):null,sheet:a(Zy,{plan:k}),track:a(Xy,{onWork:s(()=>x(!g),"onWork"),plan:k,work:g}),quiet:!g,view:B}}s(V0,"usePlanSession");var cN={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function Ff(e){return String(e??"").replace(/^game-/,"")||"frame"}s(Ff,"targetKind");function gd(e,t){let n=Ff(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":cN[n]??"Part of the screen"}s(gd,"targetLabel");function Q0(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(Q0,"targetRect");function J0(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Le((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(At.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(At.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(At.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(At.MARK_REMOVE,{id:o}),"remove")}}s(J0,"useA\
nnotate");function X0(e){let t=Q0(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(X0,"markPosition");function dN(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${Ff(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(dN,"markDetail");async function Z0({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){F.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await dr(t,d.image)),!!l())){if(!i()){c(p);return}uN({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(Z0,"sendMarks");function uN({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${gd(p.
name,p.role)}`,image:p.image,detail:dN(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Jc(e,d,u),l&&F.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(uN,"attachMarks");function zf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=R(!1),d=D(null),u=D(null),p=s((f=!0)=>{c(!1),f&&u.current?.focus()},"close");return br(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{l&&d.current?.querySelector(Hs)?.focus()},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(O,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(f=>f.key==="Tab"?p(!1):ec(f,f.currentTarget,Hs),"onKeyDown"),role:"menu",children:r.map(f=>m("button",{"aria-checked":f.checked??void 0,className:"cs-ip-pop-row",disabled:f.disabled,onClick:s(
()=>{p(),o(f.id)},"onClick"),role:f.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[f.swatch?a("i",{className:"cs-ip-swatch",style:{background:f.swatch}}):f.icon?a(O,{name:f.icon,size:13}):
null,a("span",{children:f.label}),f.checked?a(O,{name:"check",size:12}):null]},f.id))}):null]})}s(zf,"BarMenu");function Xn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(O,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Xn,"BarButton");function ev({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:f,onMore:h,onFull:g,onClose:x}){let y=o.find(b=>b.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
zf,{icon:"symbol-color",items:o.map(b=>({id:b.id,label:b.name,swatch:b.swatch,checked:b.id===y.id})),label:"Chromatic finish",onPick:s(b=>r({finish:b}),"onPick"),text:y.name}):null,a(Xn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Xn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Re}`,onClick:p}),a(Xn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Xn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Xn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:f}),a(zf,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:$r.map(b=>({id:b,checked:n.scale===b,disabled:!l.includes(b),label:Il(b)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Re}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(b=>{$r.includes(b)?r({scale:b}):b==="ask"?u():h(b)},"onPick")}),a(Xn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Xn,{icon:"close",label:"\
Close the game",local:!0,onClick:x})]})}s(ev,"ControlBar");function tv({title:e,count:t,busy:n,onCancel:r,onDone:o}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(O,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Xn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Xn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(tv,"AnnotateBar");function pN({mark:e,onColor:t}){let n=D(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(pN,"Colors");function fN({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:gd(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:X0(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(O,{name:"close",size:12})})]}),e.colors?.length?
a(pN,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(fN,"MarkCard");function nv({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(fN,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Re}. Change its colours here to try them on the frozen frame.`})]})}s(
nv,"AnnotatePanel");var mN=12,rv=s(e=>String(e).trim().toLowerCase(),"keyOf"),hN={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},ov={failed:0,untested:1,review:1,todo:2};function gN(e){
let t=s((o,i)=>(o??[]).map(l=>({key:rv(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${rv(o.id)}`,text:va(o),state:hN[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>ov[o.state]-ov[i.state])}s(gN,"reportChecks");var Uf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function sv(e,t,n={}){
let r=n[t]??Uf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([f,h])=>Number(f)>=Number(l)&&Number(f)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of gN(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(sv,"checklist");function iv(e,t,n,r){let o=e[t]??Uf(),i={...o.ticks};return r?i[n]=!0:delete i[n],lv(
{...e,[t]:{...o,ticks:i}})}s(iv,"withTick");function av(e,t,n,r){let o=e[t]??Uf(),i={...o.ticks};return delete i[n],lv({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(av,"withReport");function lv(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,mN).map(n=>[n,e[n]]))}s(lv,"trim");function cv(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(cv,"promptFor");function dv(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(dv,"messageFor");var uv="playtest",bN=40,pv=s(e=>{let t=e.storage.get(uv,null);return t&&typeof t=="object"?t:{}},"readAll"),Pr=new Map,jf=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function fv(e,t,n){for(let[
r,o]of[...Pr]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(Pr.delete(r),Pr.set(jf(e,t,n,d,u),o))}}s(fv,"bindPlaytest");function xN(e){let t=Pr.get(e)??ye({entries:[],sending:!1});return Pr.delete(
e),Pr.set(e,t),Pr.size>6&&Pr.delete(Pr.keys().next().value),t}s(xN,"sessionFor");function yN(e,t,n,r){let o=pv(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?iv(i,n,c.key,!0):av(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(uv,Object.fromEntries([...l.slice(-(bN-1)),[t,i]]))}s(yN,"remember");function mv({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=R(()=>xN(o)),{entries:u,sending:p}=re(d),f=D(!1);_(()=>(f.current=!0,()=>{f.current=!1}),[]);let h=u.map(([,v])=>v).filter(v=>v.text.trim()),g=pv(e)[t.id],
x=fe(()=>sv(r,n,n?g:{}),[r,n,g]),y=x.filter(v=>["fixed","failed","untested","review"].includes(v.state)),b=s((v,A)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);A?w.set(v,A):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),S=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let v=c.current,A=s(()=>f.current&&v&&c.current===v&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[K,C]of h.entries()){if(!C.image)continue;if(!A())return!1;let{path:N,failure:M}=await dr(t,C.image);if(!N)return F.notify({kind:"warning",message:"Could not attach frame: "+M}),!1;let z="F\
rame "+(K+1);k.push({path:N,name:z,image:C.image,detail:z+" for item "+(K+1)+": "+N})}if(!A())return!1;let w=dv(t,n,h);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&yN(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:x,pending:y,update:b,drafts:new Map(u),sending:p,send:S}}s(mv,"usePlaytest");var La=s((e,t)=>({x:Math.max(0,Math.min(Fo-1,Math.floor(e))),y:Math.max(0,Math.min(Rn-1,Math.floor(t)))}),"position");function qf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Fo*100+"%",top:(e.y+.5)/Rn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(qf,"Pin");function hv({capture:e,cancel:t}){let[n,r]=R(e.pin),o=D(null);return _(()=>{o.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??La(80,72);r(La(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??La(80,72):La(Fo*(c.clientX-d.left)/d.width,Rn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(qf,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:La(80,72)),children:[a(O,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(hv,"PinEditor");var Zn={key:null,text:"Report issue"},gv={text:"",image:"",pin:null},vN=s(e=>e.state!=="done"&&e.state!=="reported","available");function bv({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(qf,{point:e.pin})]}):null}s(bv,"Thumbnail");function wN({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return m(Ve,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(bv,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??Zn),children:a(O,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(O,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(O,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(O,{name:"send",size:14}),
"Send feedback"]})]})]})}s(wN,"Review");function kN({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(vN(i)?i.
state==="todo"?1:0:2)===r);return o.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(O,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(kN,"CheckList");function xv(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:f,
drafts:h,items:g,pending:x,update:y,send:b,sending:S}=mv(e),[v,A]=R("question"),[k,w]=R(null),[E,K]=R(!1),C=D(null),[N,M]=R(!1),z=D(null),P=D(null),B=x.filter(le=>!h.get(le.key)?.text.trim()),T=k??B[0]??
x[0]??Zn,G=T===Zn,L=h.get(T.key)??gv,I=G?{text:Zn.text,replies:[]}:cv(T,o),j=v==="review"&&f.length>0,W=v==="list"||!j&&!k&&!x.length&&g.length>0,q=x.findIndex(le=>le.key===T.key),ae=!E&&!G&&x.slice(q+
1).find(le=>!h.get(le.key)?.text.trim()),V=f.length,Q=S||N,oe=c&&G&&!W&&!j;ce(()=>{oe&&(C.current=h.get(null))},[oe]);let te=s((le,ue=!1)=>{w(le),K(ue),A("question"),d(!0)},"select"),Z=s(()=>{A("revie\
w"),d(!0)},"showReview"),he=s(le=>{w(T);let ue={item:G?null:T,question:I.text,...L,...le},be=ue.choice==="Other"?"":ue.choice;ue.text=[be,ue.note?.trim()].filter(Boolean).join(" · "),y(T.key,ue)},"ch\
ange"),pe=s(()=>{ae?te(ae):V?Z():(w(null),d(!1))},"next"),H=s(async(le,ue=T)=>{let be=u.current,$e=h.get(ue.key);M(!0);try{let et=le&&$e?.image||await t.snap();if(!be||u.current!==be)return;if(!et){F.
notify({kind:"warning",message:"The game frame could not be captured."});return}let Fe=s(De=>y(ue.key,{...gv,item:ue===Zn?null:ue,question:ue===Zn?Zn.text:I.text,...$e,image:et,pin:De}),"apply");w(ue),
le?l({image:et,pin:$e?.pin,apply:Fe}):Fe(null)}finally{M(!1)}},"capture"),Y=s(()=>{te(Zn),n&&!h.get(null)?.image&&H(!1,Zn)},"reportIssue"),ne=s(()=>{y(null,C.current),w(null),E?Z():d(!1)},"cancelIssue"),
ge=s(async()=>{await b()&&(w(null),A("question"),d(!1))},"submit");_(()=>{if(!c||!P.current)return;let le=P.current,ue=le.closest(".cs-ip"),be=le.closest(".cs-b-tx"),$e=ue.offsetHeight;return Nt(et=>{
let Fe=ue.offsetHeight-$e;if($e=ue.offsetHeight,!et.some(De=>De.target===le)){if(Fe<=0)return;let De=le.getBoundingClientRect(),se=be.getBoundingClientRect();if(De.top-Fe>=se.bottom||De.bottom-Fe<=se.
top)return}le.scrollIntoView?.({block:"nearest"})},le,ue)},[c]);let _e=G||L.choice==="Other"||L.addNote||L.image||E;_(()=>{c&&_e&&!Q&&!j&&!W&&z.current?.focus()},[c,_e,Q,j,W,T.key]);let Pe=V?m("button",
{type:"button",className:"cs-b-link",onClick:Z,children:[a(O,{name:"note",size:14})," Review (",V,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>te(null),children:[a(O,{name:"checklist",size:14}),"Playtest",B.length?a("span",{className:"cs-pt-badge",children:B.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Pe,m("button",{type:"button",className:"cs-ip-btn",disabled:Q,onClick:Y,children:[a(O,{name:"flag",size:14}),"Report issue"]})]});
let ee=s(()=>{B.length?te(B[0]):g.length?A("list"):d(!1)},"back"),me=s(le=>{y(le.item?.key??null,null),V===1&&te(le.item??Zn)},"remove");return m("fieldset",{ref:P,className:"cs-pt-panel",disabled:Q,"\
aria-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[a("b",{children:j?"Review feedback":W?"All checks":G?"Report issue":"Playtest"}),j&&r?m("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!W&&!j&&q>=0?m("span",{className:"cs-pt-progress",children:[q+1," of ",x.length]}):null,a("span",{className:"cs-grow"}),!j&&!W&&g.length?m("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>A("list"),children:["All checks (",g.length,")"]}):null,j?null:Pe,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(O,{name:"\
chevron-down",size:14})})]}),j?a(wN,{answers:f,edit:le=>te(le,!0),remove:me,send:ge,enabled:p,back:ee}):W?a(kN,{items:g,choose:le=>te(le)}):m(Ve,{children:[G?null:m(Ve,{children:[a("div",{className:"c\
s-pt-question",children:I.text}),a("div",{className:"cs-pt-row",children:[...I.replies,"Other"].map((le,ue)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":L.choice===le,onClick:()=>he(
{choice:le,outcome:le==="Other"?null:ue===0?"works":"issue"}),children:le},le))})]}),_e?m("div",{className:"cs-pt-entry",children:[a(bv,{answer:L}),a("textarea",{ref:z,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:L.note??"",onChange:le=>he({note:le.target.value,addNote:!0})}),L.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>he({image:"",pin:null}),children:a(O,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
H(!0)},children:[a(O,{name:"location",size:14}),L.pin?"Edit pin":"Pinpoint"]}),L.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{H(!1)},
children:a(O,{name:"device-camera",size:14})}),!_e&&L.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>he({addNote:!0}),children:[a(O,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),G?a("button",{type:"button",className:"cs-ip-btn",onClick:ne,children:"Cancel"}):L.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:pe,children:"Skip"}),L.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:pe,children:[ae?"Save & next":"Review",a(
O,{name:"arrow-right",size:14})]}):null]})]})]})}s(xv,"PlaytestPanel");var AN=["Left","Up","Down","Right"],SN=["A","B","Start","Select"];function EN(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of AN){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===na[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...SN.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(EN,"rows");function yv({controls:e,bindings:t=na,frameRef:n,active:r,stacked:o}){
let[i,l]=R([]);return _(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Wt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Wt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(O,{name:"record-keys",size:16}),"PC controls"]}),EN(e,t).map(({label:c,button:d,keys:u,pad:p})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(f=>a("div",{className:p?
"cs-pc-pad":"",children:f.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},f[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(yv,"PcControls");async function CN({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await dr(e,n);o()&&(i?Jc(t,[{key:i,path:i,name:"this frame"}],r):(Zs(t,r),F.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(CN,"attachFrame");async function vv({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await CN({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(vv,"askAboutMoment");var KN=300,NN=220,wv=176,Wf=16,RN=40,BN=760,MN=.74;function PN(e,t,n){let[r,o]=R({width:0,height:Rn});return ce(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let f=Math.round(window.innerHeight*(t?.38:MN));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),x=c.clientHeight-g-h-2*Wf-RN,y=Math.min(f,3*Rn);f=Math.max(y,Math.min(x,4*Rn))}o({width:i.clientWidth,height:f})},"measure"),p=Nt(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(PN,"useRoom");function TN(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(TN,"useFullScreen");function bi({ctx:e,game:t,stored:n,note:r,report:o,build:i,delivery:l,onSend:c,
onClose:d,onFrame:u}){let p=`build:${t.id}`,f=re(qt),h=f===p,g=tt(kl);_(()=>{(f===null||f==="page")&&Ft(p)},[f,p]),_(()=>()=>vn(p),[p]);let[x,y]=R(0),[b,S]=Vi(e),v=g(),A=tt(Ls)&&v,{key:k,actionsReady:w,
canUseBackend:E}=tt(mr),{player:K,opened:C}=qo({scope:"build",id:t.id,reload:x,game:t,queryFn:Al(t.id,g),enabled:h,canRequest:v,followBuild:!0,target:k}),N=D(null),M=D(null),z=Le(qe=>{M.current=qe,u(qe)},
[u]),P=D(null),B=`${C}:${K.data?.buildId??K.data?.romSha256}`,T=h&&K.data?.url?`${B}:${K.data.url}`:null,G=D([]);_(()=>{let qe=G.current.filter(Ge=>Ge.frame===M.current);if(G.current=A?[]:qe,A)for(let Ge of qe)
Ge.submit()},[T,A]);let[L,I]=R(null),j=L&&L.frame===T&&h?L:null,W=jn({ctx:e,frameKey:T,frameRef:M,scopeRef:N,visible:h&&!j}),q=J0(W),{aside:ae}=tt(pi),[V,Q]=R(()=>!ae&&b.panel),[oe,te]=R(!1),Z=V&&!j&&
!q.active,he=PN(N,Z,b.view),pe=TN(P),H=!!ae&&!q.active&&!V,Y=he.width<(q.active?BN:wv+320+2*Wf),ne=jf(k,t.id,n,i?.n,K.data?.buildId??K.data?.romSha256),ge=D(b.panel);_(()=>{ge.current!==b.panel&&(ge.current=
b.panel,Q(b.panel))},[b.panel]),_(()=>I(null),[T,ne]),_(()=>{if(!q.active)return;let qe=s(Ge=>{Ge.key==="Escape"&&!Ge.target?.closest?.("textarea, input")&&q.cancel()},"escape");return window.addEventListener(
"keydown",qe),()=>window.removeEventListener("keydown",qe)},[q.active]);let _e=K.data?.skins??[],Pe=D(null),ee=s(qe=>_e.some(Ge=>Ge.id===qe),"has"),me=Pe.current?.frame===T?Pe.current.id:null,le=ee(b.
finish)?b.finish:me??K.data?.skin??"";ee(le)&&(Pe.current={frame:T,id:le});let ue=fe(()=>`view=${b.view}&color=${le}`,[T]),be=!!K.data?.url&&W.frame.ready,$e=t.state==="ready"&&t.rom?.sha256&&t.rom.sha256===
K.data?.romSha256&&Fl(t)===(K.data.buildId??K.data.romSha256),et=h&&be&&w&&A&&!W.frame.paused&&!j&&!q.active,Fe=re(ur)[t.id],se=l?.gameId===t.id&&l.at===t.presentedAt&&(!Fe||Fe.t===l.at)&&$e&&t.imageVersion!==
void 0?t:null,Ke=dn(se,et),je=ea({ctx:e,frameKey:T,frameRef:M,snap:W.snap,canUseBackend:E,gameId:Ke&&!Ke.thumb?se.id:null,playing:et}),Ce=s(()=>{W.send(At.VIEW,{view:b.view}),W.send(At.FINISH,{id:le})},
"sync");_(()=>{be&&Ce()},[be,b.view,le]);let Ye=Y?0:H?NN:q.active?KN:wv,ht=pe?{width:screen.width,height:screen.height}:{width:Math.max(160,he.width-Ye-2*Wf),height:Math.max(Rn,he.height)},xe=hg(b.view,
b.scale,ht);_(()=>{H&&N.current?.scrollIntoView?.({block:"end"})},[H,xe.height]);let at={onAsk:s(()=>{vv({bridge:W,game:t,stored:n,canUseBackend:E})},"onAsk"),onAnnotate:q.start,onShot:s(()=>W.press("\
screenshot"),"onShot")},Se=s(async()=>{let qe=M.current;if(qe){te(!0);try{await Z0({bridge:W,build:i?.n??null,game:t,notes:q.notes,stored:n,canUseBackend:E,sameFrame:s(()=>M.current===qe,"sameFrame"),
defer:s(Ge=>G.current.push({frame:qe,submit:Ge}),"defer")})}finally{te(!1)}}},"done"),ie=a(yv,{controls:t.card?.controls,bindings:W.frame.buttons,frameRef:M,active:be&&!j&&!W.frame.paused,stacked:Z&&!Y},
B),Je=q.active?a(nv,{annotate:q,layout:Y?"tabs":"side"}):H?m("div",{className:"cs-ip-aside",children:[ie,ae]}):ie,Ze=K.data?.url&&a(xv,{bridge:W,build:i?.n,canUseBackend:E,ctx:e,enabled:A&&be,frameRef:M,
game:t,note:r,onSend:c,open:V,ready:be,report:o,sessionKey:ne,setOpen:Q,onPin:s(qe=>I({...qe,frame:T}),"onPin")},ne),Me=q.active?a(tv,{busy:oe,count:q.marks.length,onCancel:q.cancel,onDone:s(()=>{Se()},
"onDone"),title:t.title}):a(ev,{...at,fits:xe.fits,finish:le,frame:W.frame,build:i?.n,onClose:d,onFull:s(()=>{P.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(qe=>qe==="restart"?W.
press("restart"):W.press("record-video"),"onMore"),prefs:b,ready:be,setPrefs:S,skins:_e,title:t.title}),Xe=h?m("div",{className:j?"cs-ip-stage marking":"cs-ip-stage",children:[a(Pn,{game:t,onRefresh:s(
()=>y(qe=>qe+1),"onRefresh"),player:K,refreshing:K.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,inert:j?!0:void 0,ref:P,children:a("div",{className:"cs-ip-fit",style:{width:`${xe.
width}px`,height:`${xe.height}px`},children:a(Tn,{ctx:e,frameKey:B,frameRef:z,game:t,onLoad:je,player:K,query:ue,ready:be,visible:!0})})}),j?a(hv,{capture:j,cancel:s(()=>I(null),"cancel")}):null]}):a(
fr,{onBring:s(()=>Ft(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${Y?" narrow":""}${Z?" testing":""}`,ref:N,children:[j?null:Me,m("di\
v",{className:"cs-ip-body",children:[Xe,Y?null:Je]}),Y?Je:null,a("div",{hidden:!!(j||q.active||!h),children:Ze})]})}s(bi,"InlinePlayer");var _N=new Set(["project_create","project_create_blank","project_select"]);function kv(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(_N.has(Tt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(kv,"rootOf");var bd=/\s*\((recommended|suggested)\)\s*$/i;function IN({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[l,c]=R({}),[d,u]=R(!1),p=r.every(x=>o[x.qid]),f=s((x,y)=>i(b=>({...b,[x]:y})),"pick"),h=D(null);_(()=>{let x=s(y=>{let b=y.target;if(y.metaKey||y.ctrlKey||y.altKey||b&&/^(INPUT|TEXTAREA|SELECT)$/.
test(b.tagName??"")||b?.isContentEditable)return;let S=Number(y.key),v=r.find(k=>!o[k.qid])??r[r.length-1],A=Array.isArray(v?.choices)?v.choices:[];S>=1&&S<=A.length&&(y.preventDefault(),f(v.qid,A[S-1]))},
"onKey");return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o]);let g=s(async()=>{u(!0);try{await tf(e,t,o)}finally{u(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((x,y)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
x.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(x.choices)?x.choices:[]).map((b,S)=>{let v=bd.test(b),A=b.replace(bd,"");return m("button",{"aria-pressed":o[x.qid]===b,className:"\
cs-b-choice",onClick:s(()=>f(x.qid,b),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:A}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
b)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(b=>{let S=b.target.value;c(v=>({...v,[x.qid]:S})),f(x.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[x.qid]??""})]},x.qid)),m("div",{className:"cs-row",children:[a(U,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Re} is waiting for you`}),a(U,{onClick:s(()=>Vn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(IN,"BuildQuestions");function Av({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Aa[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(O,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Re} needs your OK`:`${Re} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...o.map(i=>a(U,
{onClick:s(()=>{tf(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Aa[i]},i)),a("span",{className:"cs-grow"}),a(U,{onClick:s(()=>Vn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(IN,{item:t,stored:e})]})}s(Av,"BuildPromptCard");function Sv({chat:e,onStop:t}){let n=Bn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(f=>f.kind==="tools"&&f.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(f=>f.state==="running"):null,l=e.waiting||e.items.some(f=>(f.kind==="clarify"||f.kind==="approval")&&!f.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Re} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Re} is ${Qt(i)[0].replace(/^./,f=>f.toLowerCase())}`:e.activity==="writing"?`${Re} is writing`:e.activity==="compacting"?`${Re} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Re} is getting the next step ready`:`${Re} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Re} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:Ji(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(U,{onClick:s(()=>Vn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(U,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(Sv,"BuildStatus");function DN(e,t){return"buildQueue:"+JSON.stringify([Pt(),e.workspace,t])}s(DN,"keyFor");function $f(e,t){let n=DN(e,t);if(Ne.get()[t]?.outbox?.key===n)return;let r=ze(e,n),o=Array.isArray(r)?r.filter(
i=>i&&typeof i.submission=="string"&&typeof i.text=="string"&&Array.isArray(i.attachments)):[];Oe(t,i=>({...i,delivering:null,outbox:{key:n,connection:Pt(),rows:o}}))}s($f,"restoreQueue");function Fa(e,t,n,r=o=>o){
let o=Ne.get()[t].outbox;return Be(e,o.key,n.length?n:null)?(Oe(t,i=>r({...i,outbox:{...o,rows:n}})),!0):(F.notify({kind:"error",message:"Could not save the message queue."}),!1)}s(Fa,"saveQueue");function Ev(e,t,n,r,o){
$f(e,t);let{rows:i}=Ne.get()[t].outbox,l={submission:kc(),text:n,attachments:r};return Fa(e,t,[...i,l])?(o(),!0):!1}s(Ev,"queueReply");var Hf=s(e=>(e?.outbox?.rows??[]).filter(t=>t!==e.delivering||t.uncertain),
"queuedReplies");function Cv(e,t,n){return _(()=>{t&&n&&$f(e,t)},[t,n,e.workspace]),(r,o,i,l)=>{let c=Ne.get()[t];return St()?!1:l?.onAccepted&&c?.runtime&&!c.lost?.length&&(c.busy||c.outbox?.rows.length)?Ev(e,t,r,i,l.
onAccepted):t?Sr(t,r,o,i,l):!1}}s(Cv,"useReplyQueue");function Kv(e){return e?.runtime&&pt()&&!e.opening&&!e.lost?.length&&!e.resuming&&!e.delivering&&e.outbox?.connection===Pt()&&!St()}s(Kv,"ready");
function Yf(e,t){return e?.outbox?.rows.includes(t)&&!e.lost?.length&&(e.busy||t.uncertain)}s(Yf,"canSendNow");async function Nv(e,t,n){let r=Ne.get()[t];if(!Kv(r)||!Yf(r,n))return;if(!r.busy)return Bv(
e,t,n);let o={...n,uncertain:!0},i=r.outbox.rows.map(p=>p===n?o:p),l=r.items.length;if(!Fa(e,t,i,p=>({...p,delivering:o})))return;let c;try{c=await ft("session.steer",{session_id:r.runtime,text:dc(n.text,
n.attachments)})}catch(p){["session_idle","stale_generation","execution_not_ready","unsupported_control"].includes(p?.data?.reason)&&(c={delivered:!1})}let d=Ne.get()[t];if(d?.delivering!==o)return;let u=d.
outbox.rows;if(c?.status==="queued"){let p={...n,kind:"user",followup:!0,at:Date.now()},f=d.items.findIndex((g,x)=>x>=l&&g.kind==="end"),h=[...d.items];h.splice(f<0?h.length:f,0,p),Rv(e,t,o,h);return}else
c?.delivered===!1?(Fa(e,t,u.map(p=>p===o?{...n,uncertain:!1}:p)),F.notify({kind:"warning",message:"Could not send now. Message still queued."})):F.notify({kind:"warning",message:"Delivery unconfirmed.\
 Check the conversation before retrying."});Oe(t,p=>({...p,delivering:null}))}s(Nv,"sendQueued");function Rv(e,t,n,r){let{outbox:o}=Ne.get()[t],i=o.rows.filter(c=>c!==n),l=s(c=>({...c,items:r,delivering:null}),
"finish");Fa(e,t,i,l)||Oe(t,c=>l({...c,outbox:{...o,rows:i}}))}s(Rv,"finishDelivery");async function Bv(e,t,n){Oe(t,i=>({...i,delivering:n}));let r=await Sr(t,n.text,n.text,n.attachments,{submission:n.
submission}),o=Ne.get()[t];o?.delivering===n&&(r?Rv(e,t,n,o.items):Oe(t,i=>({...i,delivering:null})))}s(Bv,"deliver");function Mv(e){let t=s(()=>{for(let o of Object.keys(Ne.get())){let i=Ne.get()[o],
l=i.outbox?.rows.find(c=>!c.uncertain);!l||i.busy||i.queued?.length||i.heldPick||!Kv(i)||Bv(e,o,l)}},"drain"),n=Ne.listen(t),r=qs.listen(t);return()=>{n(),r()}}s(Mv,"watchQueue");var ON=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Pv(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(Pv,"firstVisibleTurn");function Tv(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(ON)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(Tv,"placeFromTurns");function _v(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return Tv(r,Pv(r,t),t,n)}s(_v,"readingPlace");var za=new Map;function Iv(e,t,n){if(n)return za.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=Pv(i,r);return e&&l?za.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):za.delete(e),Tv(i,l,r,o)}s(Iv,"trackScrollPlace");function Vf(e,t,n){let r=t.findIndex(o=>o.key===za.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Vf,"placeLimit");function Dv(e,t){let n=za.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(Dv,"returnToPlace");function Ov(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(Ov,"firstSend");function Gv(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(Gv,"settleEntries");var GN={added:"+",changed:"~",removed:"−"};function Lv(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(ii(r)?r:ai(t,r));return o?{path:o,version:n,kind:Br(o),step:e.text}:null}s(Lv,"changeImage");
function Fv(e,t){let n=rd(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:Lv(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&Tf.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(f=>f.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Rt(p),unlisted:!0,image:Lv({asset:p,text:Rt(p)},t,c)}))],edited:l,primary:i}}s(Fv,"buildCardArt");function LN({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=Xr(t?e:null,c),p=Xr(e,d),f=tt(pn),[h,g]=R(null),x=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!x&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
b=s(async()=>{g("busy");try{let A=await ve(Zm,{path:e,root:f,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");Wl(e,A.path),g("undone")}catch(A){g(null),
F.notify({kind:"error",message:`Could not undo ${y}: ${Ee(A).message}`})}},"undo"),S=s((A,k,w)=>a("button",{"aria-label":x?`Look closer at ${k.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(E=>i?.({path:e,version:w?d:c,kind:Br(e),step:k},E.currentTarget),"onClick"),type:"button",children:a(bo,{loaded:A})}),"side"),v=x&&r&&h!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[x?S(u.asset,"Before",!1):null,x?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(p.asset,x?"A\
fter":y,!0),x?null:a("span",{className:"cs-b-ba-cap",children:y}),v&&h!=="undone"?a(U,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&h!==
"undone"?a(U,{disabled:h==="busy",onClick:s(()=>{b()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),v&&h==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(U,{onClick:s(()=>l?.(`I put back the earlier version of ${Rt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(LN,"BeforeAfter");function zv({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:GN[e.kind]??"~"}),e.image?a(_a,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s(zv,"ChangeRow");function FN({change:e,onOpen:t}){let{state:n}=Xr(e.image.path,
e.image.version);return n==="none"?null:a(zv,{change:e,onOpen:t})}s(FN,"UnlistedRow");function zN({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?FN:
zv,{change:n,onOpen:t},r))})}s(zN,"ChangeList");function Uv({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(O,{name:e,size:13})})}s(Uv,"Mark");function Qf({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>m("li",{children:[a(Uv,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(Qf,"Lines");function xi({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(xi,"Section");function jv({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:f,onSend:h,playLabel:g}){let[x,y]=R(!1),b=o?.state==="failed",{changes:S,edited:v}=e,{tested:A,failed:k,untested:w}=Wb(l),E=l?.notes??
[],K=l?.difficulty,C=i.unfinished,N=b?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Rt(t):"Done"),M=l?.summary,z=[...new Set([t,...v])].filter(Boolean),P=[[A.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([L])=>L),B=M||S.length||P.length||K||C||n,T=z.map(L=>a(LN,
{actions:d&&!p,alone:!o&&L===t,from:i.startedAt,onOpen:f,onSend:h,path:L,to:i.endedAt},L)),G=u&&!b;return m("div",{className:b?"cs-b-bc bad":G?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
b?null:r,...G?T:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:G?N:void 0,children:N}),b?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Ps(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),b&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...G?[]:T,P.length?a("ul",{className:"cs-b-bc-counts",
children:P.map(([L,I,j,W])=>m("li",{children:[a(Uv,{icon:I,tone:j}),a("b",{children:L}),a("span",{children:W})]},W))}):null,b&&d&&!p?a("div",{className:"cs-row",children:a(U,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Re} to fix it`})}):null,B?m("button",{"aria-expanded":x,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!x),"onClick"),type:"button",children:["Details",a(O,{name:x?"chevron-down":"chevron-right",size:11})]}):null]}),x?m("div",{className:"cs-b-bc-details",children:[M?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:M}):null,C?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((L,I)=>a("p",{children:L},I))]}):null,S.length?a(xi,{heading:S.every(L=>L.kind==="added")?"Made":"Changed",wide:!0,children:a(zN,{changes:S,onOpen:f})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(xi,{heading:"Play-tested",wide:!0,children:a(Qf,{icon:"check",lines:A,tone:"ok"})}):null,k.length?a(xi,{heading:"Failed",wide:!0,children:a(Qf,{icon:"close",
lines:k,tone:"bad"})}):null,w.length?a(xi,{heading:"Not tested",children:a(Qf,{icon:"circle-large",lines:w,one:!0})}):null,E.length?a(xi,{heading:"You might notice",children:E.map((L,I)=>a("p",{children:L},
I))}):null,K?a(xi,{heading:"Difficulty",children:a("p",{children:K})}):null]}):null]})}s(jv,"BuildCard");function qv({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Zs(e,n),"onClick"),type:"button",children:n},n))})}s(qv,"NextSteps");function Wv({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=$t(c.path,c.version),u=l===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(_a,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(O,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(Wv,"FrameReplay");var UN="800px 0px",$v=new WeakMap;function jN(e,t){let n=e.closest(".cs-b-tx"),r=$v.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:UN})},$v.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(jN,"whenNear");function Hv(){let e=D(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:jN(e.current,()=>n(!0)),[t]),[e,t]}s(Hv,"useNearView");var Jf=new Map;function Yv(e,t){let[n,r]=R(()=>e!=null&&Jf.has(e)?Jf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Jf.set(e,c),c}),"set")]}s(Yv,"useKeptState");var qN=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function Vv(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
qN()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(Vv,"useFoldBody");var xd="cs-b-fold";function WN({text:e}){let t=D(null),[n,r]=R(!1),[o,i]=R(!1),l=D(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ce(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),ce(()=>Nt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(xd,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(WN,"Thought");function yd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(O,{name:t?"thinking":"comment",size:12})}),t?a(WN,{text:e.text.trim()}):
a(Cn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(yd,"Said");function $N({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(O,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(bd,"")},r))}):null]})}s($N,"Answered");function ls({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?Ji(e-t):""}),n]})}s(ls,
"TraceRow");function HN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(di,{asset:n})},`${n.path}\
#${n.version}`))})}s(HN,"AssetStack");function Ua({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=cl(),[p,f]=Yv(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=Vv(h&&e.entries.length>0),x=D(null),y=D(!1);ce(()=>{let N=x.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,x.current.focus()),N&&(N.inert=!h)},[h]);let b=e.steps.
length,S=t?Date.now()-4e3:null,v=t?a("i",{className:"cs-b-spin"}):a(O,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),A=n&&r?Ms(r-n):null,k=t?e.running?Qt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,w=b?`${b} ${b===1?"step":"steps"}`:t?null:e.entries.every(N=>N.type==="thought")?"Thought":"Activity",E=new Map;for(let N of e.assets){let M=E.get(N.version)??
[];M.push(N),E.set(N.version,M)}let K=rd(e,i),C=g.drawn?e.entries.map((N,M)=>N.type==="step"?a(ls,{at:N.tool.startedAt,since:n,children:a(os,{assets:E.get(N.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:N.tool})},N.tool.id??`step${M}`):a(ls,{at:N.item.at,since:n,children:N.type==="asked"?a($N,{item:N.item}):a(yd,{item:N.item,onOpenAsset:l,root:i,thought:N.type==="thought"})},`${N.type}${M}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:x,onClick:s(()=>f({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:v}),k?a("b",{children:k}):null,w?a("span",{children:w}):null,
t?a("span",{className:"cs-b-dur",children:a(Ts,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,a(O,{name:h?"chevron-down":"chevron-right",size:12})]}),K.length&&!h?m("button",{"aria-la\
bel":`See the ${K.length===1?"picture":`${K.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(N=>l?.(K[0],N.currentTarget),"onClick"),type:"button",children:[a(HN,{assets:K}),a("\
span",{children:`${K.length} ${K.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}s(Ua,"Worked");function Qv({user:e,notice:t=null,stored:n}){return e.notice?a(m0,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(Yc,{item:r},so(r)))}):null,a("span",{children:e.text})]})}s(Qv,"UserMessage");function YN({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:f,onPlay:h,onClosePlayer:g,onFrame:x,onOpenAsset:y,onSend:b,isLast:S,helpers:v=null,pickedHelper:A=null}){let k=v?.helpers??[],w=i0(Da(e,d),v?.stepIds??
[]),E=k.filter(ee=>ee.status==="working"&&(ee.waited||!t)),K=e.user,C=w.end,N=C?.at??null,M=t||e.items.length>0,z=K?.at??C?.startedAt??null,P=tt(ed),B=t||!P&&w.entries.length>0,T=C?.status==="complete"&&
l?.state==="failed"?"error":C?.status??null,G=w.report,L=!t&&(l||G),I=t?null:Fv(w,d),j=l?.state==="failed"?null:I?.primary,W=w.frames,q=W.at(-1)??null,ae=[...w.assets];for(let ee of[...W,...Ia(w.replies,
d),...I?.changes.map(me=>me.image)??[]])ee&&!ae.some(me=>me.path===ee.path&&me.version===ee.version)&&ae.push(ee);let V=D(null);V.current=ae;let Q=Le((ee,me)=>{let le=V.current,ue=le.findIndex(be=>be.
path===ee.path&&be.version===ee.version);ue===-1?y([...le,ee],le.length,me):y(le,ue,me)},[y]),oe=f&&!o,[te,Z]=Hv(),he=!t&&l?.state!=="failed"&&!j&&q?a(Wv,{frames:W,onOpen:Q}):null,pe=j?l?[]:[j]:he?W.map(
ee=>ee.path):[],H=null,Y=null;i&&c&&(o?Y=L?a("span",{children:`Playable again when ${Re} finishes`}):null:oe?H=a(bi,{onSend:b,build:l,ctx:u,game:c,note:w.note,onClose:g,onFrame:x,report:G,stored:p,delivery:w.
unfinished?null:w.delivery},`player:${c.id}`):Jn(c)?H=a(as,{game:c,onPlay:h,state:"ready"}):H=a(as,{game:c,state:"unplayable"}));let ne=oe||L||j?null:H,ge=L||j?a(jv,{art:I,primary:j,replay:he,play:oe?
null:H,at:N,build:l,chatBusy:o,isLast:S,line:!!l&&!i,onOpenAsset:Q,onSend:b,parts:{...w,startedAt:z??null,endedAt:C?.at??null},playLabel:Y,report:G}):he,_e=w.outro.map((ee,me)=>a(Cn,{item:ee,featuredPaths:pe,
onOpenAsset:Q,root:d},`o${me}`)),Pe=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:te,children:[K?a(Qv,{notice:v?.notice,stored:p,user:K}):null,...e.items.filter(ee=>ee.
kind==="user"&&ee.followup).map((ee,me)=>a(Qv,{user:ee},ee.submission??`followup${me}`)),M?m("div",{className:"cs-b-her",children:[K?.model&&r&&(K.model!==r.model||(K.effort??"")!==(r.effort??""))?a("\
div",{className:"cs-b-who",children:`${kt(K.model).name}${K.effort?` · ${Io(K.effort)}`:""}`}):null,...w.intro.map((ee,me)=>a(Cn,{item:ee,featuredPaths:pe,onOpenAsset:Q,root:d},`i${me}`)),B?a(Ua,{endedAt:C?.
at??null,folded:P,foldKey:p&&`${p}:${e.key}`,live:t,onOpenAsset:Q,parts:w,root:d,startedAt:z??n??(t?Date.now():null),status:T},"worked"):null,k.length?a(f0,{helpers:k,picked:A,stored:p},"helpers"):null,
E.length?a(h0,{helpers:E,stored:p},"waiting"):null,..._e,ge,oe?H:null,ne&&w.note?m("div",{className:"cs-b-bc",children:[ne,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:w.
note})})]}):ne,...w.errors.map((ee,me)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",
{className:"cs-small",children:ee.text}),S&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(ee.text)&&a(U,{size:"sm",variant:"outline",onClick:s(
()=>F.navigate(Ur(/api key/i.test(ee.text)?"keys":"accounts",void 0,sn())),"onClick"),children:"Reconnect provider"}),S&&!o&&ee.resend?a("div",{className:"cs-row",children:a(U,{onClick:s(()=>b(ee.resend.
text,ee.resend.shown,ee.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${me}`)),w.buildFailed&&!t&&!L?m("div",{className:"cs-b-card bad",children:[m("\
div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:w.buildFailed}),S&&!o?a("div",{className:"cs-row",children:a(
U,{onClick:s(()=>b("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Re} to fix it`})}):null]}):null,C?.status==="interrupted"&&S&&!o?m("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(U,{onClick:s(()=>b("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,S&&!o&&!t?a(qv,{stored:p,suggestions:G?.suggestions}):null]}):null]});return a(op.Provider,{value:!Z,children:Pe})}s(YN,"TurnView");var VN=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),Jv=zr(YN,(e,t)=>VN(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var yi=40,Xv=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function Zv({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:f=null,
onFocusHandled:h}){let g=tt(pi),x=t?.items??[],y=!!t?.busy,b=Ws(),S=fe(()=>Mr(x,y),[x,y]),v=D(new Map),A=fe(()=>{let Y=new Map;for(let ne of nd(S)){let ge=JSON.stringify(ne),_e=v.current.get(ne.key),Pe=_e&&
_e.sig===ge?_e.build:ne;v.current.set(ne.key,{sig:ge,build:Pe}),Y.set(ne.index,Pe)}return Y},[S]),k=D(new Map),w=fe(()=>{let Y=new Map;for(let[ne,ge]of sd(S,t?.helpers)){let _e=JSON.stringify(ge),Pe=k.
current.get(ne);k.current.set(ne,Pe&&Pe.sig===_e?Pe:{sig:_e,bundle:ge}),Y.set(ne,k.current.get(ne).bundle)}return Y},[S,t?.helpers]),E=re(ei),K=fe(()=>E?.stored===r?id(w,E):null,[w,E,r]),C=tt(pn),N=D(
null),M=D(!0),[z,P]=R(!1),[B,T]=R(()=>Vf(r,S,yi)??yi),G=D(!1);ce(()=>{let Y=Vf(r,S,yi);G.current=Y!==null,M.current=Y===null,T(Y??yi),P(Y!==null)},[r]),ce(()=>{Ov(x)||Gv(N.current)},[r,B]);let L=D(null);
ce(()=>{let Y=N.current;Y&&(G.current?(G.current=!1,Dv(r,Y),j()):L.current!=null?(Y.scrollTop=Y.scrollHeight-L.current,L.current=null):M.current?Y.scrollTop=Y.scrollHeight:P(!0))},[x,t?.queued,t?.outbox,
B]);let I=D(null),j=s(()=>{I.current=_v(N.current)},"noteReading");_(()=>{let Y=N.current,ne=Y?.firstElementChild;if(!ne||typeof ResizeObserver!="function")return;let ge=new ResizeObserver(()=>{let Pe=I.
current;L.current==null&&(M.current?Y.scrollTop=Y.scrollHeight:Pe?.node.isConnected&&(Y.scrollTop+=Pe.node.getBoundingClientRect().top-Y.getBoundingClientRect().top-Pe.offset,M.current=!!Pe.closing&&Xv(
Y),P(ee=>ee&&!M.current)))}),_e=s(Pe=>{M.current=!1,I.current={...Pe.detail,node:Pe.target,offset:Pe.target.getBoundingClientRect().top-Y.getBoundingClientRect().top}},"hold");return ge.observe(ne),Y.
addEventListener(xd,_e),()=>{ge.disconnect(),Y.removeEventListener(xd,_e)}},[r]);let W=s(()=>{let Y=N.current;Y&&(M.current=Xv(Y),I.current=Iv(r,Y,M.current),M.current&&z&&P(!1))},"onScroll"),q=s(()=>{
let Y=N.current;M.current=!0,P(!1),Y?.scrollTo?.({behavior:"smooth",top:Y.scrollHeight})},"jump"),[ae,V]=R(null);_(()=>{if(!f)return;let Y=S.findIndex(ge=>ge.key===f.key);if(Y===-1)return;if(Y<S.length-
B){T(S.length-Y);return}let ne=N.current?.querySelector?.(`[data-turn="${f.key}"]`);ne&&(h(null),M.current=!1,ne.scrollIntoView?.({block:"start"}),j(),V({node:ne}))},[f,B,S,h]),_(()=>{if(!ae)return;let{
node:Y}=ae;Y.setAttribute("data-flash","true");let ne=setTimeout(()=>Y.removeAttribute("data-flash"),1600);return()=>{clearTimeout(ne),Y.removeAttribute("data-flash")}},[ae]);let Q=tt(ss),oe=Le((Y,ne,ge)=>Q(
{assets:Y,index:ne,opener:ge}),[Q]),te=fe(()=>{for(let Y=S.length-1;Y>=0;Y-=1)if(t0(S[Y]))return Y;return-1},[S]),Z=Math.max(0,S.length-B),he=S.length-1,pe=fe(()=>{let Y=[],ne=null;return S.forEach((ge,_e)=>{
Y[_e]=ne,ge.user?.model&&(ne={model:ge.user.model,effort:ge.user.effort??""})}),Y},[S]),H=ad(t);return a(Oa.Provider,{value:H,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs\
-b-tx",onScroll:W,ref:N,children:m("div",{className:"cs-b-col",children:[Z>0?a("div",{className:"cs-b-earlier",children:a(U,{onClick:s(()=>{let Y=N.current;L.current=Y?Y.scrollHeight-Y.scrollTop:null,
T(ne=>ne+yi)},"onClick"),size:"sm",variant:"ghost",children:`Show ${Math.min(Z,yi)} earlier messages`})},"earlier"):null,S.length?null:p,...S.slice(Z).map((Y,ne)=>{let ge=Z+ne;return a(Jv,{build:A.get(
ge)??null,chatBusy:y,ctx:e,game:ge===te?o:null,isLast:ge===he,helpers:w.get(Y.key)??null,pickedHelper:w.get(Y.key)?.helpers.includes(K)?K:null,latestBuild:ge===te,live:y&&ge===he,turnStartedAt:y&&ge===
he?t?.turnStartedAt??null:null,previousModel:pe[ge]??null,onClosePlayer:c,onFrame:d,onOpenAsset:oe,onPlay:l,onSend:u,playerOpen:ge===te&&i,root:C,stored:r,turn:Y},Y.key)}),n,...[...Xp(t),...Hf(t)].map(
(Y,ne)=>m("div",{className:"cs-b-user queued",children:[m("div",{className:"cs-b-qlabel",children:[a("span",{children:Y.uncertain&&t.delivering!==Y?"Delivery unconfirmed":t.lost?.length?"Waiting · sen\
t when you continue":`Queued · ${Re} reads this when it finishes`}),Yf(t,Y)?a("button",{type:"button",disabled:!!(b||t.delivering||!t.runtime||t.opening),onClick:s(()=>{Nv(e,r,Y)},"onClick"),children:t.
delivering===Y?"Sending…":Y.uncertain?"Try again":"Send now"}):null]}),a("span",{children:Y.text})]},Y.submission??`q${ne}`)),t?.lost?.length&&!y?a(QN,{chat:t,stored:r},"lost"):null,te===-1&&(i||Jn(
o))&&S.length&&!y?a("div",{className:"cs-b-her",children:i?a(bi,{delivery:null,onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,stored:r},`player:${o.id}`):a(as,{game:o,onPlay:l,state:"ready"})}):null,
g.tail]})}),z?m("button",{className:"cs-b-jump",onClick:q,type:"button",children:[a(O,{name:"arrow-down",size:12}),"Latest"]}):null]})})}s(Zv,"Transcript");function QN({chat:e,stored:t}){let n=Xp(e).length+
Hf(e).length,r=Ws();return m("div",{className:"cs-b-card warn",children:[m("div",{className:"cs-row",children:[a(O,{name:"debug-pause",size:14}),a("b",{children:`${Re} stopped partway through`})]}),a(
"p",{className:"cs-small",children:`Hermes restarted while ${Re} was working, so its last turn did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} \
waiting messages`}.`:`Continue to have ${Re} pick up where it stopped.`}`}),e.lostFailure?a("p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(U,{disabled:!!(e.
resuming||r),onClick:s(()=>{gx(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":"Continue"})})]})}s(QN,"LostTurnCard");function ew({state:e,mountedGame:t,leave:n},r,o,i,l){let c=r?.id,{key:d}=tt(mr),u=re(t),p=Le(w=>t.set(w?c:null),[t,c]),{openFor:f,since:h,capture:g}=re(e),x=re(h),y=re(ur),b=y[c],S=b?.fromHistory?b:null;
_(()=>{g()},[g,S]),_(()=>{if(!c||o?.busy||o?.opening)return;let w=e.get(),E=b&&b.seq>(w.seen[c]?.seq??0),K=w.startedChat&&[b?.sessionId,b?.conversationId].some(N=>N===w.startedChat||hn.get(N)===w.startedChat),
C=Number.isFinite(b?.t)?typeof x=="number"&&b.t>x:!S&&x!==void 0;w.since===h&&E&&(K||C)&&(e.set({...w,openFor:c,seen:y}),l())},[e,c,y,b,S,h,x,o?.busy,o?.opening,l]);let v=x!==void 0,A=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(v&&A&&c&&f===c&&Jn(r,u===c)),onBound:s(w=>fv(d,c,w),"onBound"),onFrame:p,onPlay:Le(()=>c&&e.set({...e.get(),openFor:c}),[e,c]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:ur.get()})),"onClosePlayer")}}s(ew,"useInlinePlayer");function tw(e,t,n){let[r]=R(()=>t!==null?t:ze(e,Vr(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Be(e,Vr(e,"buildSelected"),t)},[e,n,o,t]),o}s(tw,"useBuildSelection");function nw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:f}){let h=re(Ne),g=re(lo),[x,y]=R({
bound:{},released:{}}),b=tw(n,p,c),S=fe(()=>r.map(se=>{let Ke=se.session&&x.released[se.id]!==se.session.storedId?se.session:null,je=x.bound[se.id],Ce=Ke?.storedId,Ye=(!Ce||Ce===je?.replaces?je?.stored:
null)??Ce??null;return{...se,session:Ke,title:se.displayTitle||se.title,buildSession:Ye}}),[r,x.bound,x.released]),v=fe(()=>[...Array.isArray(d)?d:[],...i.filter(se=>!(d??[]).some(Ke=>Ke.storedId===se.
storedId))].filter(se=>!S.some(Ke=>Ke.buildSession===se.storedId)),[d,i,S]),A=b.startsWith("pending:")?b.slice(8):null,k=A?S.find(se=>se.buildSession===A):null;_(()=>{k&&c(k.id)},[k?.id]),_(()=>{v.some(
se=>h[se.storedId]?.busy===!1)&&l()},[v.map(se=>h[se.storedId]?.busy).join(",")]);let w=k??S.find(se=>se.id===b)??null,E=v.find(se=>se.storedId===A)??null,K=b!=="new"&&!w&&!E,C=o&&K&&!A&&f.includes(b),
N=o&&K&&(A?!h[A]?.busy:!C),M=K&&(!o||!A),z=s(se=>{e&&u.choose(se===b?null:()=>c(se))},"select");_(()=>{N&&z("new")},[N,b]),_(()=>(yc.set(w?.id??null),()=>yc.set(null)),[w?.id]);let P=!!(w?.session&&w.
session.thisProfile===!1),B=P?null:w?.buildSession??E?.storedId??null,T=B?h[B]:null,[G,L]=R({}),I=w&&B&&G[w.id]===B?B:null,j=!!(w&&!P&&(!B||I));_(()=>{L(se=>{let Ke=Object.entries(se).filter(([je,Ce])=>S.
some(Ye=>Ye.id===je&&Ye.buildSession===Ce));return Ke.length===Object.keys(se).length?se:Object.fromEntries(Ke)})},[S]);let[W,q,ae]=Rl(n,b==="new"||j),V=g.has(w?.id),Q=!!(T?.opening||B&&!j&&!T?.runtime&&
!T?.failure&&!T?.missing&&!T?.deleted),oe=Cv(n,B,T?.runtime);_(()=>{B&&T?.runtime&&ux(B,T.runtime)},[B]),_(()=>{!B||T?.runtime||T?.opening||T?.failure||T?.deleted||(w?.session?.storedId===B&&w.session.
exists===!1?Oe(B,se=>se.missing?se:{...se,missing:!0}):Bc(B,w?.id))},[B,T?.runtime]),_(()=>{B&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&Oe(B,se=>({...se,seenAt:Date.now()}))},[B,T?.lastCompleteAt,
T?.busy]);let te=ew(u,w,T,!M&&!P,l),Z=s(()=>St()?(F.notify({kind:"warning",message:fn}),!0):!1,"refuseWhileUpdating"),he=s(async({idea:se,name:Ke,plan:je})=>{if(Z())return!1;let Ce=null;try{Ce=await Zp(
Ke.trim()||"New game",W,ae.data);let Ye=await Hn({action:"start",stored:Ce,name:Ke.trim()||null,plan:je}),ht=await _l(Ce,Ye?.pending?.createdAt);if(!await Sr(Ce,se.trim(),se.trim(),[],{mustLand:!0}))return Hn(
{action:"cancel",stored:Ce}).catch(()=>{}),St()||F.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let xe={storedId:Ce,name:Ke.trim()||null,
createdAt:Date.now()/1e3};return t(at=>[...at,xe]),u.accept(ht,()=>c(`pending:${Ce}`)),l(),!0}catch(Ye){return F.notify({kind:"error",message:`Could not start the conversation: ${Ee(Ye).message}`}),Ce&&
Hn({action:"cancel",stored:Ce}).catch(()=>{}),!1}},"startGame"),pe=s(async se=>{try{await Hn({action:"cancel",stored:se.storedId})}catch(Ke){F.notify({kind:"error",message:`Could not discard it: ${Ee(
Ke).message}`});return}t(Ke=>Ke.filter(je=>je.storedId!==se.storedId)),z("new"),l()},"discard"),H=j?null:B,Y=H?T:null,ne=Y?.unsettled?null:Y?.items??null,ge=x.bound[w?.id],_e=ge&&ge.stored===B?ge.replaces??
w.id:B??w?.id??"",Pe=D(null);(!Y?.busy||Pe.current===null)&&(Pe.current=ne);let ee=fe(()=>nd(Mr(Pe.current??[])),[Pe.current]),me=s(async(se,Ke=[],je=se,Ce)=>{if(Z())return!1;let Ye=u.state.get().capture();
if(!j)return Ye&&await Ye,oe(se,je,Ke,Ce);let{id:ht,title:xe}=w;if(lo.get().has(ht))return!1;lo.set(new Set([...lo.get(),ht]));try{let at=await Zp(xe,W,ae.data);return Z()?!1:(await Promise.all([Hn({action:"\
bind",game:ht,stored:at,...I?{replace:I}:{}}),Ye]),te.onBound(at),My(n,B,w,at),y(Se=>({...Se,bound:{...Se.bound,[ht]:{stored:at,replaces:B}}})),l(),await Sr(at,se,je,Ke,Ce))}catch(at){return F.notify(
{kind:"error",message:`Could not start the conversation: ${Ee(at).message}`}),!1}finally{lo.set(new Set([...lo.get()].filter(at=>at!==ht)))}},"send"),le=s(()=>{w&&B&&T?.missing&&!lo.get().has(w.id)&&L(
se=>({...se,[w.id]:B}))},"startOver"),ue=s(async se=>{let Ke=se?.buildSession;if(Ke){try{await Hn({action:"unbind",game:se.id,stored:Ke})}catch(je){F.notify({kind:"error",message:`Could not stop editi\
ng ${se.title}: ${Ee(je).message}`});return}ft("session.set_hidden",{session_id:Ke,hidden:!1}).catch(je=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ee(je).message)),
y(je=>{let Ce={...je.bound};return delete Ce[se.id],{...je,bound:Ce,released:{...je.released,[se.id]:Ke}}}),b===se.id&&z("new"),l()}},"stopEditing"),be=D({key:"",value:{}}),$e=fe(()=>{let se={};for(let[
je,Ce]of Object.entries(h))se[je]={busy:!!Ce?.busy,waiting:!!Ce?.items?.some(Ye=>(Ye.kind==="clarify"||Ye.kind==="approval")&&!Ye.answered),unread:je!==B&&(Ce?.lastCompleteAt??0)>(Ce?.seenAt??0)};let Ke=JSON.
stringify(se);return Ke!==be.current.key&&(be.current={key:Ke,value:se}),be.current.value},[h,B]),et=w?.title??E?.name??(M?"Build":"New game"),Fe=fe(()=>kx(S,v,$e,b),[S,v,$e,b]),De=fe(()=>S.filter(se=>!se.
buildSession&&se.id!==b),[S,b]);return _(()=>{if(!e)return;let se=s(Ke=>{if(!(Ke.ctrlKey||Ke.metaKey)||Ke.altKey||Ke.shiftKey||!/^[1-9]$/.test(Ke.key))return;let je=Fe[Number(Ke.key)-1];je&&(Ke.preventDefault(),
z(je.key))},"onKey");return window.addEventListener("keydown",se),()=>window.removeEventListener("keydown",se)},[Fe,e]),{builds:ee,composerKey:_e,discard:pe,draftOptions:ae,draftPick:W,elsewhere:P,entries:Fe,
fresh:j,game:w,inlinePlayer:te,library:De,opening:Q,pendingItem:E,refuseWhileUpdating:Z,select:z,selected:b,send:me,setDraftPick:q,shownChat:Y,shownStored:H,startGame:he,startingGame:V,startOver:le,stopEditing:ue,
stored:B,title:et,unreadable:C,waitingForSelection:M}}s(nw,"useBuildConversation");function rw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=E0(o,`scene:${r}`),l=D(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ce(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let f=e.background?
i[e.background]:null;f&&p.drawImage(f,0,0,f.naturalWidth*t,f.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let x=(Number(h.x)||0)*8-Cf(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Rr(p,go(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:x*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(x*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(rw,"SceneCanvas");function ow({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(ow,"CoverInGame");var JN=[["½×",.5],["1×",1],["2×",2]];function sw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}s(sw,"HintBar");function Xf({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=R(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(Xf,"NoteBar");function XN({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(XN,"Scrubber");function iw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(O,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(O,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(O,{name:"debug-step-over",size:14})}),a(XN,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:JN.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(iw,"PlaybackBar");var Ln={width:160,height:144};function aw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=D(null),{asset:d}=$t(e.path,e.version),u=rs(d?.dataUrl,d),{canvasWidth:p,canvasHeight:f}=t;
return ce(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=Ln.width*l,h.height=Ln.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Ln.width,Ln.height,
0,0,Ln.width*l,Ln.height*l),n&&i)){let x=Math.floor((Ln.width-p)/2),y=Math.floor((Ln.height-f)/2);Rr(g,go(n,r),i,{flip:o?.flip,height:f,left:x*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,f]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(aw,"OnBackground");function ZN({background:e,on:t,onPick:n}){let[r,o]=is();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Of,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(ZN,"BackgroundChoice");function lw({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(ZN,{background:r,on:r===t,onPick:n},r.key))]})}s(lw,"BackgroundStrip");var e2={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function cw(e,t){let n=D(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=e2[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(cw,"usePopupKeys");var er="On a background";function vd({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(vd,"Segment");function dw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=ui(
i?.id,i?.sourceDigest),f=o?.lastAssetChange,[h,g]=R(()=>({last:f,paths:new Set}));f&&h.last!==f&&g({last:f,paths:new Set(h.paths).add(f.path)});let x=fe(()=>C0(e,e[t],p,h.paths),[e,t,p,h.paths]),y=x.flatMap(
([,Ie])=>Ie),[b,S]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=y.find(Ie=>Ie.key===b.key)??y.find(Ie=>Ie.path===b.path)??null,A=b.path,{state:k,asset:w}=$t(A,h.paths.
has(A)?null:b.version),E=rs(w?.dataUrl,w),K=o?.lastCompleteAt??0,C=dd(A,K),N=C?.kind??(w?.sprite?"sprite":w?.kind)??"image",M=N==="sprite"?C?.sprite??null:null,z=fe(()=>pd(Vc(M)),[M]),P=C?.scenes??[],
B=y.filter(Ie=>Ie.kind==="background"),T=N==="sprite"?["Alone",...M&&B.length?[er]:[],...P.length?["In game"]:[]]:N==="cover"?["Image","In game"]:N==="background"?["Image",...P.length?["In game"]:[]]:
[],[G,L]=R(null),I=T.includes(G)?G:T[0]??"Image",[j,W]=R(null),[q,ae]=R(null),[V,Q]=R(0),[oe,te]=R(!0),[Z,he]=R(1),[pe,H]=R("fit"),[Y,ne]=R(null),[ge,_e]=R(0),Pe=D(null),ee=D(null),me=D(null),le=M0(me),
ue=z[j]??z.find(Ie=>Ie.name===b.state)??z[K0(z)]??null,be=fd(ue),$e=be.includes(q)?q:be[0]??"",et=hi(ue,$e),Fe=et?.frames??[],De=Fe.length?V%Fe.length:0,se=(I==="Alone"||I===er)&&Fe.length>1,Ke=I==="A\
lone"&&Fe.length>1,je=C?.palette?.colors??null,Ce=B.find(Ie=>Ie.key===Y)??B[0]??null,Ye=P[ge]??P[0]??null,ht=o?.assetChange?.path===A,xe=!!c,Se=R0(w,C)&&(xe||!!(d&&nf(o))),ie=v?.name??w?.name??Rt(A),Je=M?.
name||ie,Ze=N==="sprite"?[Je,z.length>1?ue?.name:""].filter(Boolean).join(" "):ie;_(()=>{L(null),H("fit"),Q(0),W(null),_e(0),te(!0)},[A,b.version]),_(()=>Q(0),[j,$e]),_(()=>{if(!se||!oe)return;let Ie=setInterval(
()=>Q(Ci=>(Ci+1)%Fe.length),ci(M?.animSpeed)/Z);return()=>clearInterval(Ie)},[se,oe,Fe.length,M?.animSpeed,Z]),ce(()=>{let Ie=r??document.activeElement,Ci=Pe.current;return Ci?.focus({preventScroll:!0}),
()=>{let Ki=document.activeElement;Ie?.isConnected&&(Ci?.contains(Ki)||Ki===document.body)&&Ie.focus({preventScroll:!0})}},[r]);let Me=[E?.naturalWidth??0,E?.naturalHeight??0,48];I===er?Me=[Ln.width,Ln.
height,48]:I==="In game"&&Ye?Me=[(Number(Ye.width)||20)*8,(Number(Ye.height)||18)*8,48]:et&&(Me=[M.canvasWidth,M.canvasHeight,140]);let Xe=pe==="fit"?P0(le,...Me):pe,qe=I!=="In game"||N!=="cover",Ge=s(
Ie=>{L(Ie),H("fit")},"showView"),bn=s(Ie=>S({key:Ie.key,path:Ie.path,version:Ie.version}),"pick"),Si=s(Ie=>bn(y[(y.indexOf(v)+Ie+y.length)%y.length]),"stepPiece"),Ei=s(Ie=>{te(!1),Q((De+Ie+Fe.length)%
Fe.length)},"stepFrame"),Te=y.length>1&&v;cw({background:T.includes(er)?()=>Ge(I===er?"Alone":er):null,close:u,note:Se?()=>ee.current?.focus():null,piece:Te?Si:null,play:se?()=>te(Ie=>!Ie):null,side:Ke?
Ei:Te?Si:null,zoom:qe?Ie=>H(Ie>0?md(Xe):hd(Xe)):null},ee);let ot;k==="loading"||!E&&k!=="none"?ot=a("span",{className:"cs-b-th lg loading"}):E?I===er?ot=a(aw,{animation:et,background:Ce,colors:je,image:E,
scale:Xe,sprite:M,tiles:Fe[De]}):I==="In game"&&N==="cover"?ot=a(ow,{game:i,image:E}):I==="In game"&&Ye?ot=a(rw,{highlight:M?.id??null,refresh:K,scale:Xe,scene:Ye}):et?ot=a(gi,{colors:je,flip:et.flip,
image:E,scale:Xe,sprite:M,tiles:Fe[De]}):ot=a(T0,{image:E,scale:Xe}):ot=a("p",{className:"cs-small",children:"This picture could not be loaded."});let So=null;I==="In game"&&N!=="cover"&&P.length>1?So=
a(vd,{labels:P.map(Ie=>Ie.name),onPick:_e,value:P.indexOf(Ye)}):I!=="In game"&&be.length>1&&(So=a(vd,{labels:be,onPick:s(Ie=>ae(be[Ie]),"onPick"),value:be.indexOf($e)}));let Fr=I!=="In game"&&z.length>
1?a(vd,{className:"cs-v-states",labels:z.map(Ie=>Ie.name||Je),onPick:W,value:z.indexOf(ue)}):null,RA=s(Ie=>{let{[A]:Ci,...Ki}=l;return c(Ie?{...Ki,[A]:{name:ie,text:Ie}}:Ki),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:u,children:m("div",{"aria-label":Ze,"aria-modal":"true",className:"cs-v",onClick:s(Ie=>Ie.stopPropagation(),"onClick"),ref:Pe,role:"dialog",tabIndex:-1,children:[m("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:N==="sprite"?`Sprites / ${Je}`:N0(N)??Qc[N]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:Ze}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(O,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(I0,{notes:l,onPick:bn,sections:x,
selected:v,sprite:M&&z.length?{colors:je,direction:$e,image:E,info:M,onState:W,stateIndex:z.indexOf(ue),states:z}:null}),m("div",{className:"cs-v-main",children:[T.length>1||So||Fr?m("div",{className:"\
cs-v-views",children:[T.length>1?a(vd,{labels:T,onPick:s(Ie=>Ge(T[Ie]),"onPick"),value:T.indexOf(I)}):null,Fr,a("span",{className:"cs-grow"}),So]}):null,a(_0,{dark:I===er,frameTag:Ke?`Frame ${De+1} / ${Fe.
length}`:null,onStep:Te?Si:null,scale:Xe,setZoom:H,stageRef:me,working:ht,zoomable:qe,children:ot}),I===er?a(lw,{backgrounds:B,onPick:s(Ie=>ne(Ie.key),"onPick"),picked:Ce}):null,Ke?a(iw,{frame:De,frames:Fe.
length,onFrame:s(Ie=>{te(!1),Q(Ie)},"onFrame"),onPlaying:te,onSpeed:he,onStep:Ei,playing:oe,speed:Z}):null,xe?a(Xf,{action:"Save note",disabled:!Se,initial:l[A]?.text??"",inputRef:ee,onSubmit:RA,placeholder:"\
Note on this piece"},A):a(Xf,{action:"Send",disabled:!Se,inputRef:ee,onSubmit:s(Ie=>!!Ie&&d(Ie,Ie,[{path:A,name:w?.name??Rt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(sw,{hints:[Te?["↑ ↓",
"Pieces"]:null,Ke?["← →","Frames"]:Te?["← →","Pieces"]:null,se?["Space","Play"]:null,qe?["+ −","Zoom"]:null,T.includes(er)?["B","Background"]:null,Se?["N",xe?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(dw,"AssetPopup");function uw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:f,playerVisit:h,hardwareOn:g=!1,backendReady:x=!0,
updating:y=!1}){let b=re(ei),[S,v]=w0(e),[A,k]=R(null),[w,E]=R(null),K=nw({backendReady:x,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:f,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:C,composerKey:N,discard:M,draftOptions:z,draftPick:P,elsewhere:B,entries:T,fresh:G,game:L,inlinePlayer:{onClosePlayer:I,onFrame:j,onPlay:W,playerOpen:q},library:ae,
opening:V,pendingItem:Q,refuseWhileUpdating:oe,select:te,selected:Z,send:he,setDraftPick:pe,shownChat:H,shownStored:Y,startGame:ne,startingGame:ge,startOver:_e,stopEditing:Pe,stored:ee,title:me,unreadable:le,
waitingForSelection:ue}=K,[be,$e]=R(null);_(()=>$e(null),[Y,L?.id]);let et=s((Me,Xe,qe,Ge)=>he(Me,qe??[],Xe??Me,Ge),"sendFromTurn"),Fe=a(Ax,{entries:T,library:ae,onRequestSeen:s(()=>E(null),"onRequest\
Seen"),request:w,onDiscard:s(Me=>M(Me),"onDiscard"),onOpenChat:Vn,onSelect:te,onStop:Pe,selected:Z,title:me}),De=V0({chat:H,ctx:e,game:L,hardwareOn:g,onLibraryChanged:f,onPlay:W,pending:Q,playing:q,send:s(
Me=>he(Me),"send")}),se=Ky(e,!B&&x&&!y?L:null,Y,H?.busy),Ke=Z==="new"?a("header",{className:"cs-b-head",children:Fe}):m("header",{className:"cs-b-head",children:[Fe,se.header,De?De.track:a(yx,{builds:C,
chat:H,game:L}),De?null:a("span",{className:"cs-grow"}),L&&!B?a(Qr,{name:"build.gameActions",props:{ctx:e,game:L,busy:!!(y||H?.busy)}}):null,L&&!B?a(vx,{builds:C,busy:!!(H?.busy||H?.opening||H?.missing||
H?.failure||ge||y),game:L,stored:Y,onRestore:s((Me,Xe,qe)=>!oe()&&xx(L.id,Me,Xe,qe,(Ge,bn)=>he(Ge,[],bn,{mustLand:!0}),f),"onRestore"),onShow:s(Me=>k({key:Me,stored:Y}),"onShow")},L.id):null,Q&&!H?.busy?
a(U,{onClick:s(()=>{M(Q)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),je=H?.runtime&&H.busy?H.items?.find(Me=>(Me.kind==="clarify"||Me.kind==="approval")&&!Me.answered):null,Ce=a(
"div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:V?"Opening the conversation…":`Tell ${Re} what to make or change in ${me}.`}),V?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),Ye=u||(le?"Could not read the selected game.":null),ht=Ye?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:Ye},"library-error"):null,xe;ue?xe=Ye?null:a("div",{className:"cs-b-empty",children:a(st,{quiet:!0,children:"Reading your games…"})}):B?xe=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${L.session.profileName?`“${L.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):H?.missing?xe=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),L?a(U,{disabled:ge,
onClick:_e,size:"sm",children:"Start a new conversation"}):null]}):H?.failure?xe=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${H.failure}`}),
a(U,{onClick:s(()=>{Sa(Y)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!H?.items?.length||H.unsettled)&&!H?.busy?xe=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b\
-col",children:[Ce,se.inline,(q||Jn(L))&&!V?a("div",{className:"cs-b-her",children:q?a(bi,{delivery:null,ctx:e,game:L,onSend:et,note:null,onClose:I,onFrame:j,stored:Y},`player:${L.id}`):a(as,{game:L,onPlay:W,
state:"ready"})}):null]})}):xe=a(Zv,{chat:H,contributions:se.inline,ctx:e,empty:Ce,game:L,onClosePlayer:I,onFrame:j,onPlay:W,onSend:et,focusTurn:A?.stored===Y?A:null,onFocusHandled:k,playerOpen:q,stored:Y},
Y??"none");let at=!!(P.model&&!z.isFetching),Se=!x||y||ge||B||H?.missing||H?.failure||H?.deleted,ie=!ue&&a(Ly,{busy:!!H?.busy,game:L,disabled:!!(Se||H?.opening||!G&&!H?.runtime),awaitingModel:G&&!at,draftOnly:!!(!Se&&
Y&&V&&L?.session?.exists!==!1),onSend:he,onStop:s(()=>{ef(Y)},"onStop"),picker:B||H?.missing?null:G?a(Rf,{ctx:e,disabled:ge||y,onPick:pe,options:z,pick:P}):Y?a(jy,{chat:H,ctx:e,disabled:!H?.runtime,stored:Y}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":ge?"Starting the conversation…":H?.busy?`Reply to ${Re}…`:De?.placeholder??`Tell ${Re} what to change in ${me}…`,status:H?
a(Sv,{chat:{...H,stored:Y},onStop:s(()=>{ef(Y)},"onStop")}):null,ask:je&&Y?a(Av,{item:je,stored:Y},je.requestId??"prompt"):De?.ask??null,review:De?.review??null,stored:Y,ctx:e,conversation:ee},`compos\
er:${N}`),Je=Z==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(Yr,{id:"platformer"},"level"),Ke,ht,a(Ul,{ctx:e,draftFocus:t,onStart:ne,modelReady:at,options:z,updating:y,picker:a(Rf,{ctx:e,
onPick:pe,options:z,pick:P,up:!1})},"new"),a(Ex,{entries:T,onAll:s(Me=>E(Xe=>({view:Me,seq:(Xe?.seq??0)+1})),"onAll"),onSelect:te,others:ae},"shelf")]}):m("div",{className:"cs-b-chat",children:[Ke,ht,
m("div",{className:"cs-b-body",children:[...De?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[a(pi.Provider,{value:De.view,children:a(ed.Provider,{value:De.quiet,
children:xe})},"body"),ie]},"main"),De.sheet]},"plan")]:[xe,ie],be?a(dw,{...be,chat:H,game:L,notes:De?.notes,onClose:s(()=>$e(null),"onClose"),onNotes:De?.onNotes,onSend:Y?(...Me)=>bx(Y,...Me):null},"\
popup"):null]})]}),Ze=Z!=="new"&&H&&b?.stored===Y?a(S0,{chat:H,onWidth:v,picked:b,stored:Y,width:S},`helper:${Y}:${b.key}`):null;return a(pn.Provider,{value:kv(L,H?.items??[]),children:a(ss.Provider,{
value:$e,children:m("div",{className:"cs-b","data-helper":Ze?"true":void 0,style:Ze?k0(S):void 0,children:[Je,Ze]})})})}s(uw,"BuildPage");function pw({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await Ip(t),F.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Mn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(st,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(st,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(U,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(pw,"StudioNeeded");function fw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(fw,"blockRetainedControls");function t2(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Yu(e)||fw(e)}s(t2,"blockRetainedKeys");function mw({shell:e}){if(!e.preparing)return a(n2,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:m("div",{className:"cs-b-chat cs-b-attract",children:[a(Yr,{id:"platformer"}),a(Ul,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(mw,"Build");function n2({shell:e}){let t=fe(()=>e.gameList.filter(o=>!jt(o)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
pw,{status:e.status},"studio-needed");let n=a(uw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
fw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?t2:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(n2,"ConnectedBuild");var ja=new Map,vo=null,r2=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function Zf(){vo=null;let e=[...ja];ja.clear();
for(let[t,n]of e){Oe(t,o=>n.reduce(fx,o));let r=Ne.get()[t];r&&!r.busy&&r.heldPick&&wr(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&ri(t)}}s(Zf,"flushChat\
Events");function o2(e,t){let n=ja.get(e);if(n?n.push(t):ja.set(e,[t]),!r2.has(t.type)){vo&&vo.cancel(),Zf();return}if(!vo)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(Zf);vo={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(Zf,50);vo={cancel:s(()=>clearTimeout(o),"cancel")}}}s(o2,"queueChatEvent");var s2=xn();
function hw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;mx();let n=s2(e,()=>{hx(),vo?.cancel(),vo=null,ja.clear(),Qb()});if(n.add(Mv(e)),!!t)for(let r of Vb)
n.add(t(r,o=>{if(!n.active())return;let i=hn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){Sa(i);return}o2(i,o)}}))}s(hw,"watchBuildChats");var gw=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,bw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var i2="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",xw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
ction:column;margin:0 auto;max-width:calc(var(--cs-b-width) + 120px);min-height:0;min-width:0}.cs-b-pm-head{align-items:center;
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
h3{font:400 20px/1.1 ${He};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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

li.done,.cs-b-pm-jobs li.now{color:var(--ui-text-primary)}.cs-b-pm-jobs li em{font:600 10px/1 ${J};font-style:normal;letter-spacing:.1em;text-transform:uppercase}.cs-b-pm-jobs li.done em,.cs-b-pm-jobs\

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
.cs-b-pm-rail button i{color:var(--ui-text-tertiary);font:600 10px/1 ${J};font-style:normal;margin-left:auto}.cs-b-pm-rail button.on{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);
box-shadow:inset 2px 0 0 var(--ui-accent);color:var(--ui-text-primary)}.cs-b-pm-rail button:disabled{cursor:default;opacity:.45}.cs-b-pm-rail hr{border:0;border-top:1px solid var(--ui-stroke-tertiary)\
;
flex:none;margin:6px 0;width:100%}.cs-b-pm-art-scroll{align-content:start;display:grid;gap:10px 8px;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));min-height:0;overflow-y:auto;padding-right\
:4px}
.cs-b-pm-art-scroll>small{color:var(--ui-text-tertiary);font:700 9.5px/1 ${J};grid-column:1 / -1;letter-spacing:.14em;padding:6px 0 2px;text-transform:uppercase}.cs-b-pm-art-scroll>small:first-child{
padding-top:0}.cs-b-pm-tile{appearance:none;background:none;border:0;color:inherit;cursor:pointer;display:flex;flex-direction:column;font:inherit;gap:5px;min-width:0;padding:0;text-align:left}.cs-b-pm\
-pic{
align-items:center;aspect-ratio:1;background:${i2};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
.cs-b-pm-pic{aspect-ratio:160 / 144}.cs-b-pm-pic img,.cs-b-pm-pic canvas{height:100%;image-rendering:pixelated;object-fit:contain;width:100%}.cs-b-pm-tile.pose .cs-b-pm-pic canvas{height:auto;max-heig\
ht:100%;
max-width:100%;width:auto}.cs-b-pm-tile:hover .cs-b-pm-pic,.cs-b-pm-tile:focus-visible .cs-b-pm-pic{box-shadow:inset 0 0 0 2px var(--ui-accent)}.cs-b-pm-tile:focus-visible{outline:none}.cs-b-pm-name{c\
olor:var(--ui-text-secondary);
font-size:11.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-pic>i,.cs-b-pm-set b>i{background:var(--ui-accent);color:var(--ui-bg-editor);font:700 8.5px/1 ${J};font-style:normal\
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
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var yw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
10px ${J};justify-content:space-between;letter-spacing:.08em;margin-top:10px;text-transform:uppercase}.cs-ip-panel>.cs-ip-sh:first-child{margin-top:0}.cs-ip-note{color:var(--ui-text-secondary);line-he\
ight:1.45;
margin:0}.cs-ip-marks{display:flex;flex-direction:column;gap:8px;list-style:none;margin:0;padding:0}.cs-ip-mark{border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;fle\
x-direction:column;
gap:8px;padding:8px}.cs-ip-mark-head{align-items:center;display:flex;gap:8px}.cs-ip-n{background:var(--ui-accent);border-radius:50%;color:white;display:grid;flex:none;font:700 10.5px ${J};height:18px;\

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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,vw=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var ww=50,kw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${ww}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
.cs-b-user.queued+.cs-b-user.queued{margin-top:8px}.cs-b-qlabel{align-items:center;color:var(--ui-text-quaternary);display:flex;flex-wrap:wrap;font-size:11px;gap:4px 12px}.cs-b-qlabel button{backgroun\
d:var(--ui-bg-quaternary);
border:0;border-radius:6px;color:var(--ui-text-secondary);cursor:pointer;flex:none;font:inherit;font-weight:600;margin-left:auto;padding:3px 8px}.cs-b-qlabel button:hover:not(:disabled){color:var(--ui\
-text-primary);
background:var(--ui-stroke-secondary)}.cs-b-qlabel button:disabled{cursor:default;opacity:.6}.cs-b-her{animation:cs-b-in .2s ease-out;display:flex;flex-direction:column;gap:10px;min-width:0}.cs-b-who{\

color:var(--ui-text-quaternary);font-size:11.5px}.cs-b-agent{color:var(--ui-text-primary);line-height:1.65;min-width:0;overflow-wrap:anywhere}.cs-b-user,.cs-b-agent,.cs-b-card p,.cs-b-qt{-webkit-user-\
select:text;
user-select:text}.cs-b-agent .aui-md :where(p,[data-tool-media-paragraph]){margin-block:var(--paragraph-gap, 0.7rem) 0}.cs-b-agent .aui-md>:first-child{margin-top:0}.cs-b-agent .aui-md img{margin:0}@k\
eyframes cs-b-in{from{
opacity:0;transform:translateY(4px)}}.cs-b-wk{container-type:inline-size;display:flex;flex-direction:column}.cs-b-wk-row{align-items:center;display:flex;flex-wrap:wrap;gap:4px 8px}.cs-b-wk-head{align-\
items:center;
align-self:flex-start;appearance:none;background:transparent;border:0;border-radius:6px;color:var(--ui-text-tertiary);cursor:pointer;display:inline-flex;flex-wrap:wrap;font:inherit;font-size:12px;gap:\
7px;
margin-left:-6px;max-width:100%;padding:4px 8px 4px 6px;transition:background .12s ease,color .12s ease}.cs-b-wk-head:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-secondary)}.cs-b-wk-h\
ead
b{color:var(--ui-text-secondary);font-weight:600}.cs-b-ico{align-items:center;color:var(--ui-green);display:inline-flex;flex:none;height:14px;justify-content:center;width:14px}.cs-b-ico.interrupted{co\
lor:var(--ui-text-tertiary)}
.cs-b-ico.error{color:var(--ui-red)}.cs-b-wk-body{border-left:2px solid var(--ui-stroke-tertiary);display:flex;flex-direction:column;gap:3px;margin:6px 0 2px 6px;padding-left:10px}.cs-b-wk-fold{displa\
y:grid;
grid-template-rows:1fr;transition:grid-template-rows .18s ease}.cs-b-wk-fold[data-open=false]{grid-template-rows:0fr}.cs-b-wk-fold>div{min-height:0;overflow:hidden}@starting-style{.cs-b-wk-fold.moved{\

grid-template-rows:0fr}}.cs-b-wk.live .cs-b-wk-body{border-left-color:color-mix(in srgb,var(--ui-accent) 55%,transparent)}.cs-b-tr{align-items:start;display:grid;gap:0 10px;grid-template-columns:5ch m\
inmax(0,1fr)}
@container (max-width: 520px){.cs-b-tr .cs-b-tool-line:not(.cs-b-said){flex-wrap:wrap;row-gap:0}.cs-b-tr .cs-b-tool-detail{flex-basis:100%;order:1;padding-left:22px}}.cs-b-tr-at{color:var(--ui-text-qu\
aternary);
font:10.5px/20px ${J};font-variant-numeric:tabular-nums;padding-top:3px;text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-d\
irection:column;
font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animation:none}.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-\
primary)}
.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-accent)}.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs\
-b-tool-name{
flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${J}}.cs-b-said\
{
align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-text-quaternary);height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;wh\
ite-space:pre-wrap}
.cs-b-said-text[data-open=false]{-webkit-box-orient:vertical;display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role\
=button]:hover{
color:var(--ui-text-secondary)}.cs-b-said-text[role=button]:focus-visible{outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-h\
eight:
20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b-note .aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:\
0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-b-tool-detail{font:11px ${J}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:\
normal}
.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${J};font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;
max-width:220px;overflow:hidden}.cs-b-bar i{background:var(--ui-accent);display:block;height:100%;transition:width .3s ease}.cs-b-shimmer{animation:cs-b-sheen 2.2s linear infinite;background:linear-gr\
adient(90deg,var(--ui-text-secondary)
0%,var(--ui-text-primary) 40%,var(--ui-text-secondary) 60%) 0 0 / 200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}@keyframes cs-b-sheen{to{background-position:-200% 0}}.c\
s-b-wk-assets{
align-items:center;appearance:none;background:transparent;border:0;border-radius:6px;color:var(--ui-accent);cursor:pointer;display:inline-flex;font:inherit;font-size:12px;gap:7px;padding:3px 7px 3px 4\
px;
transition:background .12s ease}.cs-b-wk-assets:hover{background:var(--ui-bg-quaternary)}.cs-b-stack{align-items:center;display:inline-flex}.cs-b-stack-i{background:repeating-conic-gradient(var(--ui-b\
g-quaternary)
0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 6px 6px;border-radius:4px;box-shadow:0 0 0 1.5px var(--ui-bg-editor);display:inline-flex;height:20px;overflow:hidden;width:20px}.cs-b-stack-i+.cs-b-stack-i{ma\
rgin-left:-6px}
.cs-b-stack-i img{height:100%;image-rendering:pixelated;object-fit:cover;width:100%}.cs-b-rimgs{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 4px}.cs-b-rchip{align-items:center;appearance:none;bac\
kground:var(--ui-bg-secondary);
border:0;border-radius:8px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:inherit;cursor:zoom-in;display:inline-flex;font:inherit;gap:9px;max-width:280px;min-width:0;padding:5px 12px 5px \
5px;
text-align:left;transition:box-shadow .15s ease}.cs-b-rchip:hover{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-b-rchip .cs-col{gap:0;line-height:1.35;min-width:0}.cs-b-rchip b{font-size:12.5px;font\
-weight:600;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-rchip .cs-col>span{color:var(--ui-text-tertiary);font-size:11px}.cs-b-rchip.loading{animation:cs-b-skel 1.2s ease-in-out infinite;backgr\
ound:var(--ui-bg-quaternary);
height:50px;width:180px}.cs-b-rchip .cs-b-th{pointer-events:none}.cs-b-turn[data-flash] .cs-b-her{animation:cs-b-flash 1.6s ease-out;border-radius:10px}@keyframes cs-b-flash{0%,40%{box-shadow:0 0 0 6p\
x
color-mix(in srgb,var(--ui-accent) 16%,transparent);background:color-mix(in srgb,var(--ui-accent) 6%,transparent)}}.cs-b-strip{align-items:center;display:inline-flex;flex-wrap:wrap;gap:6px}.cs-b-more{\

color:var(--ui-text-quaternary);font-size:11px}.cs-b-th{align-items:center;appearance:none;background:repeating-conic-gradient(var(--ui-bg-quaternary) 0 25%,var(--ui-bg-secondary) 0 50%) 0 0 / 8px 8px\
;
border:0;border-radius:6px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);cursor:zoom-in;display:inline-flex;flex:none;height:40px;justify-content:center;overflow:hidden;padding:0;transition:bo\
x-shadow
.15s ease,transform .15s ease;width:40px}.cs-b-th:hover{box-shadow:inset 0 0 0 1px var(--ui-accent);transform:translateY(-1px)}.cs-b-th img{height:100%;image-rendering:pixelated;object-fit:contain;wid\
th:100%}
.cs-b-spr{display:block;height:100%;image-rendering:pixelated;max-height:100%;max-width:100%;object-fit:contain;width:100%}.cs-b-th.xs{border-radius:4px;height:20px;width:20px}.cs-b-th.lg{border-radiu\
s:8px;
height:84px;width:112px}.cs-b-th.screen{aspect-ratio:160 / 144;border-radius:4px;height:auto;width:100%}.cs-b-th.fresh{animation:cs-b-pop .35s ease-out;box-shadow:inset 0 0 0 1px var(--ui-accent),0 0 \
0
3px color-mix(in srgb,var(--ui-accent) 22%,transparent)}.cs-b-th.loading{animation:cs-b-skel 1.2s ease-in-out infinite;background:var(--ui-bg-quaternary);cursor:default}@keyframes cs-b-pop{from{opacit\
y:0;
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,Aw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
.cs-b-card.ask,.cs-b-comp .cs-b-card.warn{animation:none;gap:8px;padding:2px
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,Sw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
rap;gap:14px 18px;min-width:0}.cs-b-bc.bad{border-left:2px solid color-mix(in srgb,var(--ui-red) 70%,transparent);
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,Ew=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${ww}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Cw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Kw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${J};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${He};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${J};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Cw} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${He};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Cw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function Nw({game:e,prompt:t}){if(jt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Zs(n?e.session.storedId:"",t)}s(Nw,"coverRequested");var Rw={id:"build",label:"Build",
Page:mw,pad:"build",css:[Wg,kw,Kw,yw,Aw,gw,Sw,$g,bw,Hg,Ew,xw,vw,Yg],register:s(e=>{hw(e),eb(e),vu(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":Nw,"games.chatPromptRequested":Nw,"emulator.presented":s(e=>Pu(e),"emulator.presented"),"games.removed":s(e=>Jb(e?.deleted),"games.removed")}};var em=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function Bw(e,t){let[n,r]=R(()=>({base:3e4,delay:em(3e4)})),o=We(),i=we({queryKey:[$,"discoverList",e],queryFn:s(async({queryKey:g})=>{let x=o.getQueryData(
g),y=t&&x?.cards?void 0:x?.revision,b=await ve(Gt,{action:"discoverList",cards:!t,since:y},12e4);if(b?.ok&&b.unchanged&&y&&y===b.revision)return x;if(!b?.ok||!Array.isArray(b.games))throw new Error(b?.
error||"Could not load Discover.");return t&&x?.batchCovers?{...b,batchCovers:!0}:b},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),l=t&&i.data?.cards&&i.data.games.length>0,c=D(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{l?!u&&c.current!==p&&(c.current=p,d({cancelRefetch:!1})):c.current=null},[l,u,p,d]);async function f(g){let x=await i.refetch(g);!x.isError&&x.data===i.data&&
o.invalidateQueries({queryKey:[$,"discoverDetail",e],predicate:s(b=>b.isActive()&&b.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=x.isError||x.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:em(y)}),x}s(f,"refetch"),Ol(!0,n.delay,()=>f({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[$,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:f,retryImages:h,needsDescriptions:l}}s(Bw,"useCatalogue");function qa(e,t,n,r=!0,o){let i=We();return we({queryKey:[$,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:l})=>{if(o&&!i.getQueryState(l)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let c=await ve(Gt,{action:"discoverAsset",id:t,sha256:n},3e4);if(!c?.ok||!c.
base64)throw new Error(c?.error||"Could not load image.");return"data:image/png;base64,"+c.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(l=>em(2e3*2**l),"retryDelay")})}s(qa,"useImag\
e");function Mw(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.
genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(Mw,"results");function Pw(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)a2(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(Pw,"coverLoader");async function a2(e){let t=e.map(r=>r.file),n;try{let r=await ve(Gt,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(a2,"read");function l2({viaProfile:e,game:t,shot:n,index:r}){let o=qa(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(l2,"Screenshot");function c2({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(K=>K.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[f,h]=R(null),[g,x]=R(null),y=D(!1),b=En(r),S=n[g],v=u||it(S)||!!(g&&!S&&b[g]),A=!!(d&&!c.repair||S?.
state==="succeeded"),k=A?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function w(){if(!v){if(A)return t.go("games");p(!0),x(null),h(null);
try{let K=await ve(Gt,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!K?.ok||!K.modes?.game?.ok)throw new Error(K?.error||K?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(K.source?.url!==i||K.commit!==e.commit||K.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(K.conflict)throw new Error(
"Another game in Games has this identity.");let C=K.alreadyInstalled?.find(M=>M.sameSource),N=await Vt(r,Gt,{reviewedSource:K.source,identity:K.id,title:K.title,commit:K.commit,mode:"game",...C?{holder:C.
id,reviewedMode:!0}:{}});if(N.error)throw new Error(N.error);x(N.job?.id??N.requestId)}catch(K){h(K.message||"Could not add this game.")}finally{p(!1)}}}s(w,"add");let E=f||S?.error?.error;return m(Ve,
{children:[m(U,{size:"sm",variant:"outline",disabled:v,onClick:w,children:[a(O,{name:v?"loading":A?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":k]}),E?a("p",{className:"cs-err\
or",role:"alert",children:E}):null]})}s(c2,"AddGame");function Tw({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,l=we({queryKey:[$,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await ve(Gt,{action:"discoverDetail",id:i},3e4).catch(x=>({code:"DISCOVER_UNAVAILABLE",error:x.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[c,d]=R(null),u=l.isSuccess?l.data:null,p=t.cards?u:e,f=t.cards&&(l.isPending||l.error?.code==="DISCOVER_U\
NAVAILABLE"),h=f?c:p;return ce(()=>{f||d(p)},[f,p]),h?a(d2,{game:h,shell:n,jobs:r,back:o},h.commit):m(Ve,{children:[m("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(O,{name:"arr\
ow-left",size:16}),"Discover"]}),l.isError?a("p",{role:"alert",className:"cs-error",children:l.error.message}):a(st,{quiet:!0,children:"Loading game…"})]})}s(Tw,"ListingDetail");function d2({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=qa(o,e.id,e.cover.sha256),l=D(null);return _(()=>{l.current?.focus(),l.current?.scrollIntoView?.({block:"start"})},[]),m(Ve,{children:[m("button",{type:"b\
utton",className:"cs-dis-back",ref:l,onClick:r,children:[a(O,{name:"arrow-left",size:16}),"Discover"]}),m("article",{className:"cs-dis-game",children:[a(zt,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),m("div",{className:"cs-dis-info",children:[m("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
m("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(c2,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(l2,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?m("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(d2,"GameDetail");var Wa=20;function u2({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=zo(),l=qa(t,e.id,e.cover.sha256,i,r);return m("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[l.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:l.data}):a("span",{className:"cs-screen ph",children:l.isError?a(O,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),m("span",{className:"cs-dis-meta",children:[m("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(u2,"Cover");function _w({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Er(t,n,r),[i,l]=R(""),c=Bw(n,!!i.trim()),d=c.data?.games??[],u=fe(Pw,[]),[p,f]=R(""),[h,g]=R("title"),[x,y]=R(Wa),[b,S]=R(null),[v,A]=R(!1),k=D(null),w=D(null),E=[...new Set([...d.map(
T=>T.genre),p].filter(Boolean))].sort(),K=fe(()=>Mw(d,i,p,h),[d,i,p,h]),C=c.isPending||c.needsDescriptions&&!c.isError,N=d.find(T=>T.id===b);ce(()=>{if(N||!k.current)return;let T=K.findIndex(I=>I.id===
k.current);if(T>=x){y(Math.ceil((T+1)/Wa)*Wa);return}let L=[...w.current?.querySelectorAll("button")||[]].find(I=>I.dataset.game===k.current);L?.focus(),L?.scrollIntoView?.({block:"nearest"}),k.current=
null},[N,x,K]),ce(()=>{c.isError||A(!1)},[c.isError]);async function M(){c.retryImages();let T=await c.refetch({cancelRefetch:!1});A(T.isError)}s(M,"refresh");function z(T){k.current=T.id,S(T.id)}s(z,
"open");function P(){k.current=K[x].id,y(x+Wa)}s(P,"more");function B(T){return G=>{T(G.target.value),y(Wa)}}return s(B,"filter"),m("section",{className:"cs-dis",children:[N?a(Tw,{entry:N,snapshot:c.data,
shell:e,jobs:o,back:()=>S(null)},JSON.stringify([n,N.id])):m(Ve,{children:[a(Is,{title:"Discover",children:m(U,{size:"sm",variant:"outline",disabled:c.isFetching,onClick:()=>{M()},children:[a(O,{name:"\
refresh",size:14}),"Refresh"]})}),m("div",{className:"cs-dis-tools",children:[m("label",{children:[a(O,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:B(l)})]}),m("select",{"aria-label":"Genre",value:p,onChange:B(f),children:[a("option",{value:"",children:"All genres"}),E.map(T=>a("option",{children:T},T))]}),m("select",{"ar\
ia-label":"Sort by",value:h,onChange:B(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),c.isError&&(!c.data||v||c.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:c.error?.message||"Could not load Discover."}):null,
c.isError&&!c.data?null:C?a(st,{quiet:!0,children:"Loading games…"}):!K.length&&c.needsDescriptions?null:K.length?a("div",{ref:w,className:"cs-dis-grid",children:K.slice(0,x).map(T=>a(u2,{game:T,viaProfile:n,
open:z,batch:c.data.batchCovers?u:void 0},T.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!C&&x<K.length?a(U,{size:"sm",variant:"outline",onClick:P,children:"Show \
more"}):null]}),e.games.data?a(Ta,{ctx:t,jobs:o,games:r}):null]})}s(_w,"DiscoverPage");var Iw=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
-dis-tools
label,.cs-dis-tools select{background:var(--ui-bg-editor);border:1px solid var(--ui-stroke-secondary);color:var(--ui-text-primary);font:12px/1.4 ${J};min-width:0;padding:0 12px;height:38px}.cs-dis-too\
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
.cs-dis-meta{display:flex;justify-content:space-between;gap:8px;font:11px/1.4 ${J};color:var(--ui-text-secondary)}.cs-dis-meta span+span{flex:none;color:var(--ui-accent)}.cs-dis-back{all:unset;align-i\
tems:center;
display:inline-flex;gap:8px;cursor:pointer;color:var(--ui-text-secondary);font:700 12px/1.4 ${J};justify-self:start;scroll-margin-top:85px}.cs-dis-back:hover{color:var(--ui-accent)}.cs-dis-back:focus-\
visible{
outline:2px solid var(--ui-accent);outline-offset:4px}.cs-dis-game{display:grid;align-items:center;grid-template-columns:minmax(160px,min(28%,270px)) minmax(0,1fr);gap:clamp(24px,4cqi,64px)}.cs-dis-ga\
me
.cs-cart{pointer-events:none}.cs-dis-info{display:flex;flex-direction:column;gap:14px;overflow-wrap:anywhere;align-items:start}.cs-dis-author{color:var(--ui-accent);font:13px/1.4 ${J}}.cs-dis .cs-lede\
{
white-space:pre-wrap;overflow-wrap:anywhere}.cs-dis .cs-error{flex-basis:100%}.cs-dis-shots{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,160px),1fr));gap:clamp(12px,2cqi,24px);ma\
x-width:1020px}
.cs-dis-shots .cs-screen{max-width:320px}@container (max-width: 620px){.cs-dis-tools{grid-template-columns:repeat(2,minmax(0,1fr))}.cs-dis-tools label{grid-column:1 / -1}.cs-dis-grid{grid-template-col\
umns:repeat(2,minmax(0,1fr))}
.cs-dis-cover strong{font-size:16px}.cs-dis-meta{flex-wrap:wrap;gap:3px 8px}.cs-dis-game{grid-template-columns:minmax(0,1fr)}.cs-dis-game .cs-cart{width:min(52%,184px);justify-self:center}.cs-dis-shot\
s{
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var Dw={id:"discover",label:"Discover",Page:_w,flag:"discover",css:[Iw]};function p2({game:e,open:t}){let n=we({queryKey:[$,"captures",e?.id??null],queryFn:s(()=>Lt(wh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(Xi,{children:nt(n.error,"list captures")}):r.length?r.map(o=>m("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(Xi,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(p2,"Captures");function wd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Mt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ot,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Qr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,jt(t)?null:a(Ds,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ot,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(U,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(O,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ot,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(U,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(O,{name:"screen-full",size:14})})})})]},"bar"),a(p2,{game:t,
open:u&&i},"caps")]}s(wd,"EmulatorBar");function kd({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(U,{onClick:n,size:"sm",
variant:"default",children:[a(O,{name:"refresh",size:14}),"Load the new build"]}),a(U,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(kd,"OverPlayer");var Ad="",tm=new WeakMap,Ow="hermretro-page-style";function Gw(e){Ad=e}s(Gw,"installPageStyles");function Sd(){return ce(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=tm.get(e);
if(!t){let n=e.getElementById(Ow);n||(n=e.createElement("style"),n.id=Ow,e.head.appendChild(n)),t={count:0,node:n},tm.set(e,t)}return t.node.textContent!==Ad&&(t.node.textContent=Ad),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),tm.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Ad}):null}s(Sd,"PageStyle");var Lw=ye(!0),Tr=ye(0),$a=ye({}),Ed=ye({}),vi=new Map,Cd=new Set,nm=s(e=>`side:${e}`,"sideSurface"),Fw=s(e=>`${$}.emulator.${e}`,"sideKey");var Kd=s((e,t)=>Ed.set({...Ed.get(),[e]:t}),"wait");function Nd(e,t){if(!t||typeof F.openWorkspace!="function")return!1;let n=Fw(t.id),r=nm(t.id),o=document.documentElement.dataset.shell==="portal";o?
Kd(t.id,!0):Ft(r);try{let i=F.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(O,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(m2,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{vi.delete(t.id),Kd(t.id,!1),vn(r)},"onClose")});return vi.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Kd(t.id,!1),vn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(Nd,"openSideEmulator");function f2(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(f2,"useOnScreen");function m2({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Mt,i=nm(r),l=re(qt),c=re(Tr),[d]=R(()=>typeof F.
paneVisibility=="function"?F.paneVisibility(n):Lw),u=D(null),p=f2(u),f=re(d)!==!1&&p,h=!!re(Ed)[r],g=l===i,x=g&&f&&!o;_(()=>{f&&(h||l===null)&&(Kd(r,!1),Ft(i))},[l,f,h]),_(()=>()=>vn(i),[]);let y=we({
queryKey:[$,"gameBuildStatus","side",r],queryFn:s(()=>qi(Lt,r),"queryFn"),enabled:x,refetchInterval:x?5e3:!1,staleTime:2e3,retry:!1}),b=D({checking:x,tick:c}),S=y.data?.code==="NO_GAME";_(()=>vs("game\
s.removed",Q=>Q?.id===r&&void y.refetch?.()),[r]),_(()=>{S&&!y.isError&&!y.isFetching&&vi.get(r)?.()},[S,y.isError,y.isFetching]),_(()=>{let Q=b.current;b.current={checking:x,tick:c},x&&(!Q.checking||
c!==Q.tick)&&y.refetch?.({cancelRefetch:Q.checking})},[x,c]);let v=o?Eo:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,k]=R(0),[w,E]=R(null),[K,C]=R(!1),N=re($a)[r]??null,M=D(N?.seq??
0),[z,P]=R(null);_(()=>{let Q=N?.seq??0;Q!==M.current&&(M.current=Q,E(null),k(oe=>oe+1))},[N?.seq]);let B=N?.note&&z!==N.seq?N.note:null,{player:T,opened:G}=qo({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await Zt(zn,{id:r},3e4)).data,"queryFn"),enabled:g}),L=D(null),I=D(null),j=y.isError?null:jo(y.data?.game,T.data),W=!!(g&&j&&w!==j),q=g&&T.data?.url?`${G}:${T.data.url}`:null,
ae=jn({ctx:e,frameKey:q,frameRef:L,onAnnotate:s(Q=>Wi(e,v,Q),"onAnnotate"),scopeRef:u,visible:g&&f}),V=!!y.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(Sd,{},"style"),...g?[a(wd,{capturesOpen:K,ctx:e,focused:ae.focused,game:v,hardwareOn:V,onAsk:s(()=>$i(e,v,ae.snap),"onAsk"),onFull:s(()=>{I.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>C(Q=>!Q),"onToggleCaptures"),player:T},"bar"),B?m("div",{className:"cs-side-note",role:"note",children:[a(O,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:B}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>P(N.seq),"onClick"),title:"Dismiss",type:"button",children:a(O,{name:"close",size:12})})]},
"note"):null,a(Pn,{game:v,onRefresh:s(()=>k(Q=>Q+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Tn,{ctx:e,frameKey:q,frameRef:L,game:v,player:T,ready:ae.frame.ready,stageRef:I,visible:!0,
over:a(kd,{game:v,onLater:s(()=>E(j),"onLater"),onReload:s(()=>k(Q=>Q+1),"onReload"),rebuilt:W},"over")},"player")]:[a(fr,{onBring:s(()=>Ft(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(m2,
"SideEmulator");function zw({ctx:e,game:t,canMovePlayer:n}){let r=typeof F.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(U,{onClick:s(()=>{n()&&Nd(e,t)&&document.documentElement.dataset.shell==="portal"&&Rs("page",()=>F.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s(zw,"SideEmulatorRow");function h2(e){let t=e?.name==="tool_call"?On(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==xa||e.error)return null;let n=Yn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(h2,"presentedGame");function Uw(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
Cd.has(u))return!1;Cd.add(u);let p=$a.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return $a.set(
{...p,[t]:h}),nr("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Tr.set(Tr.get()+1),i||$p()===t?!1:Nd(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(Uw,"presentGame");
var g2=xn();function jw(e){let t=g2(e,()=>{Cd.clear();for(let l of[...vi.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof F.onEvent=="function"?F.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?On(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Lb.has(u))Tr.set(Tr.get()+1);else if(u===xa){let p=h2(c);p&&Uw(e,p,{fromBuild:p.buildConversation===!0||wa(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Tr.set(Tr.get()+1);let u,p=o;try{u=(await Zt(pl,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let f=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let x of h)x&&typeof x.gameId=="strin\
g"&&x.thisProfile!==!1&&x.t>f&&g.set(x.gameId,x);for(let x of g.values()){let y=x.buildConversation===!0||wa(x.sessionId)||wa(x.conversationId);Uw(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.
t},{fromBuild:y,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(jw,"watchBuilds");function qw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=tt(mr);return[a(wd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Pn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(qw,"Emulator");function Ww({shell:e}){let{player:t}=e;return a(kd,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(Ww,"EmulatorOverPlayer");var $w=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function b2({shell:e,canMovePlayer:t}){return a(zw,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(b2,"BelowPlayer");function x2({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(x2,"EmulatorBadge");var Hw={id:"emulator",label:"Emulator",Page:qw,Badge:x2,pad:"flush",BelowPlayer:b2,OverPlayer:Ww,css:[$w],register:jw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Ya={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},wo=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function cs(e){if(!wo(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(cs,"d\
uration");var Va=s(e=>wo(e)?`$${e.toFixed(2)}`:"—","usd"),_t=s(e=>wo(e)?e.toLocaleString("en-US"):"—","count");function Rd(e){return wo(e)?e<1e4?_t(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(Rd,"compact");function rn(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(rn,"batchTitle");var om={gbdk:"GBDK",gbstudio:"GB Studio"},_r=s(e=>wo(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),nn=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:cs},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Va},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:_t},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:_t},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:_t}],Ha=s((e,t)=>wo(e.of(t))?e.of(t):null,"reported"),rm=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Bd=s(e=>rm(e)===0,"isRanked");
function sm(e,t){let n=t.filter(r=>Bd(r)&&Ha(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(sm,"best");function Yw(e,t,n){let r=Math.max(0,...n.map(i=>Ha(e,i)??0)),o=Ha(e,t);
return o===null||r===0?0:o/r}s(Yw,"share");function Vw(e,t,n){let r=s(o=>Ha(t,o),"value");return[...e].sort((o,i)=>rm(o)-rm(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(Vw,"boardOrder");
var Qw=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:wo(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function Jw(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Ha(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(nn[0]),usd:n(nn[1])}}s(Jw,"totals");var y2=[{label:"\
Fastest",metric:nn[0]},{label:"Cheapest to finish",metric:nn[1]},{label:"Fewest mistakes",metric:nn[3]}],Xw=s(e=>y2.map(({label:t,metric:n})=>({label:t,run:sm(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function Zw(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(wo(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(Zw,"toolRows");function on({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(on,"useStoreChange");function im({target:e,store:t,batch:n,folder:r,enabled:o}){let i=we({enabled:o,queryKey:[$,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(oh,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(im,"useCover");function Md(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>kt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(Md,"run\
Labels");function wi({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=im({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(zt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Ya[r.state]:"No game"})}s(wi,"RunCart");function ki({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(cn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(ki,"RunName");var Pd=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Ya[e.state]??e.state}),"RunState");var v2=5,e1=212,w2=40,k2=6,A2=s(e=>Math.max(0,Math.min(k2,Math.floor((e+w2)/e1)-1)),"stacksThatFit");function t1(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Ya.stopped:`${t} of ${e.runs.length} finished`}}s(t1,"batchState");function n1({batch:e}){let{state:t,told:n}=t1(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(n1,"BatchState");function r1({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=im({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=kt(r.model);return a(zt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(r1,"StripCart");function o1({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=zo(),d=rn(n),u=_r(n);return m("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(r1,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(n1,{batch:n})]})}s(o1,"BatchRow");function S2({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=zo(),l=rn(n);return m("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,v2).map(c=>a(r1,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-label":`${l}, ${_r(n)}, ${t1(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(n1,{batch:n})]})]})}
s(S2,"BatchStack");function s1({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=D(null),[l,c]=R(5*e1);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Nt(u,d)},[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,A2(l)).map(d=>a(S2,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),m("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(s1,"BatchShelf");var E2=8;function am({target:e,store:t,reread:n,onDeleted:r}){let o=on({call:e.call,store:t,reread:n}),[i,l]=R(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(nh,{batches:u});p&&r(p.deleted)},
"remove"),d=a(vt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?m(wt,{children:[a(gt,{children:a(bt,{children:`Delete ${i.title}?`})}),a(Dt,{children:[a(U,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(U,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(am,"useDeleteBatches");function i1({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(b=>b.id===y&&b.state!=="running")),f=s(y=>u(p.includes(y)?p.filter(b=>b!==y):[...p,y]),"tick"),h=am({target:e,store:t,reread:n,onDeleted:s(y=>{u(b=>b?.filter(S=>!y.includes(S))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(b=>b.id===p[0]):null;h.ask(p,y?rn(y):`${p.length} batches`)},"askDelete"),x=d?[a(U,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(U,{disabled:p.length<2||p.length>E2,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(U,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(U,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"cs-bm-top",children:[a(U,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...x]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(o1,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>f(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(i1,"AllBatches");var lm="benchmark",C2=2e4,K2=3e3,a1=s(e=>Ft(lm,e),"takePlayer"),Qa=s(({onClick:e})=>m(U,{onClick:e,size:"sm",variant:"default",children:[a(O,{name:"play",size:14}),"Play"]}),"PlayButton");function l1({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=re(qt)===lm,[d,u]=R(0),[p,f]=R(null),h=D(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>vn(lm),[]);
let x=D(c);_(()=>{c?x.current=!0:x.current&&l()},[c]);let[y,b]=R({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};_(()=>{let C=c;return C&&t.call(ch,{store:n,batch:r.id,run:o.folder}).then(N=>({data:N?.
ok?N:{error:N?.error||"This game could not be played."}}),N=>({isError:!0,error:N})).then(N=>C&&b({attempt:d,...N})),()=>{C=!1}},[d,c]);let v=c&&S.data?.url?`${d}:${S.data.url}`:null,k=jn({ctx:e,frameKey:v,
frameRef:h,visible:c}).frame.ready,w=s(()=>u(C=>C+1),"again"),E=D({heard:!1,wait:null});_(()=>{let C=E.current={heard:!1,wait:null},N=s(M=>{h.current&&M.source===h.current.contentWindow&&M.data?.cs===
Wt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",N),()=>{window.removeEventListener("message",N),clearTimeout(C.wait)}},[v]);let K=s(()=>{let C=E.current,N=s(()=>{C.heard||
f(v),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?N():C.wait=setTimeout(N,K2)},"onLoad");return _(()=>{if(!v||k)return;let C=setTimeout(()=>f(v),C2);return()=>clearTimeout(C)},[v,k]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(U,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Pn,{game:g,onRefresh:w,
player:S,refreshing:S.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Qa,{onClick:w})]})}):a(Tn,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:K,player:S,ready:k,visible:!0})]})}s(l1,"PlayView");var N2=[1,2,3,4,5];function Td({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=on({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(ph,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:N2.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(Td,"Stars");var c1=s(e=>e.stopPropagation(),"keep"),R2={key:"time",down:!1};function B2({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Yw(e,t,n)*100)}%`}})})]})}s(B2,"Measure");function M2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...nn.map(o=>t?r(o.label):r(m("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(O,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(M2,"Head");function P2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:c1,role:"cell",children:!i&&r.result?a(Td,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:c1,role:"cell",children:r.game?.playable?a(Qa,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(P2,"After");function d1({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=R2,onSort:u,onRun:p,onPlay:f,refresh:h,reread:g}){let x=nn.
find(v=>v.key===d.key),y=c?r:Vw(r,x,d.down),b=new Map(nn.map(v=>[v.key,c?null:sm(v,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(M2,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((v,A)=>m("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Bd(v)?A+1:""}),a("span",{role:"cell",children:a(wi,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(ki,{catalog:i,label:o.
get(v.folder),marks:l,run:v}),a(Pd,{run:v})]}),...nn.map(k=>a(B2,{metric:k,off:!c&&!Bd(v),run:v,runs:r,top:b.get(k.key)===v},k.key)),a(P2,{batch:n,label:o.get(v.folder),onPlay:f,refresh:h,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}s(d1,"Board");var u1="Other",p1=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],T2=s(e=>p1.find(([,t])=>t.test(e))?.[0]??u1,"kindOf"),_2=s(e=>e.reduce((t,n)=>t+n,0),"total");function f1(e){let t=Zw(e);return[...p1.map(([n])=>n),u1].map(n=>({name:n,tools:t.
filter(r=>T2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>_2(n.tools.map(i=>i.counts[o])))}))}s(f1,"toolKinds");var I2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function D2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(O,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:I2(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(D2,"kindRows");function m1({runs:e,labels:t,open:n=[],onOpen:r}){let o=f1(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>D2({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(m1,"ToolTable");function O2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=Xw(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(wi,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(O2,"Verdicts");
function G2({batch:e,runs:t}){let n=Jw(t),r=e.effort?ir.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",cs(n.seconds)],["Cost",
Va(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(G2,"Asked");function h1({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:f,onPlay:h,onRun:g,refresh:x,reread:y,again:b}){let S=on(
{call:t.call,store:n,reread:y}),v=am({target:t,store:n,reread:y,onDeleted:f}),A=S.busy||v.busy,k=S.problem||v.problem,w=r.state==="running",E=Bn(w),{runs:K}=r,C=K.filter(B=>!["waiting","running"].includes(
B.state)).length,N=w?K.map(B=>Qw(B,E)):K,M=s(async()=>{await S.ask(mh,{batch:r.id}),x()},"stop"),z=s(async()=>{let B=await S.ask(sh,{batch:r.id});B&&await un(e,B.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),P=s(async()=>{let B=await S.ask(dl,{request:b.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:K.
map(({provider:T,model:G})=>({provider:T,model:G})),effort:r.effort,turns:r.turns});B?b.started(B.batch):x()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(U,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:rn(
r)}),a("span",{className:"cs-bm-note",children:_r(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(C+1,K.length)}\
 of ${K.length}`:r.state}),w?a(U,{disabled:A,onClick:M,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(U,{disabled:A,onClick:z,size:"sm",variant:"outline",children:"Export"}),w?null:a(U,{disabled:A,
onClick:s(()=>v.ask([r.id],rn(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(U,{disabled:A||b.off,onClick:P,size:"sm",variant:"default",children:"Run again"})]})]}),a(G2,{batch:r,
runs:N})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(O2,{batch:r,labels:o,onRun:g,store:n,target:t}),a(d1,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(B=>u(
{sort:B}),"onSort"),refresh:x,reread:y,running:w,runs:N,sort:c.sort,store:n,target:t}),w?null:a(m1,{labels:o,onOpen:s(B=>u({open:B}),"onOpen"),open:c.open,runs:K}),v.dialog]})}s(h1,"BatchView");var L2="custom";function _d(e){let t=we({...Fi(We(),[$,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return fe(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==L2&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(_d,"useCatalog");var b1=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),x1=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function F2(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(nn.map(c=>[c.key,
b1(l.map(c.of).filter(x1))])),rating:b1(i.map(c=>c.rating).filter(x1))}})}s(F2,"modelRows");var z2=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function y1({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=we({queryKey:[$,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(rh,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=fe(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=fe(()=>F2(c??[]),[c]),u=fe(()=>Md([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,f=a("div",{className:"cs-bm-top",children:a(U,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
f,a("ul",{className:"cs-bm-compared",children:c.map(h=>m("li",{children:[a("b",{children:rn(h)}),a("span",{className:"cs-bm-note",children:_r(h)}),a("span",{className:"cs-bm-note",children:om[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...nn.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(ki,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:om[h.kind]},"kind")]})}),a("td",{children:`${_t(h.finished)} of ${_t(
h.runs)}`}),...nn.map(g=>a("td",{className:z2(d.filter(x=>x.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[f,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(st,{quiet:!0,children:"Reading the batches…"},"wait")]}s(y1,"CompareVie\
w");var v1=s((e,t)=>e.map((n,r)=>a(Cn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function w1({items:e,running:t}){let n=Mr(e);return n.flatMap((r,o)=>{let i=Da(r,null),l=t&&
o===n.length-1;return[...v1(i.intro,`i${r.key}`),i.entries.length||l?a(Ua,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...v1(i.outro,`o${r.key}`)]})}s(w1,"SimpleChat");var U2=6,j2=600,q2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,cm=s(e=>e<10?`${e.toFixed(1)} s`:cs(e),"stepSeconds");function W2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(W2,"sentCode");function $2(e){let t=Yn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s($2,"returnedCode");function H2(e){let t=e.split(q2);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(H2,"colored");function k1({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=R(!1),c=e.split(`
`,U2).join(`
`).slice(0,j2),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?H2(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(k1,"Clamped");var A1=s(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),S1=zr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=R(null),f=u??{args:t,returned:n},h=W2(e,f.args),g=fe(()=>typeof f.returned=="string"&&f.returned?$2(f.returned):null,
[f.returned]),x=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(Ts,{since:c})]}):typeof d=="number"?a("span",{children:`took ${cm(d)}`}):null,g?a("span",{children:`returned ${Rd(r??n.length)} characters`}):null]}),a(A1,
{label:"Sent",children:h?a(k1,{code:h,held:i&&!u,more:x}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(A1,{label:"Returned",children:a(k1,{bad:l==="failed",code:g,more:x})}):null]})});var Y2=[];function V2(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(ls,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(os,{assets:Y2,named:!0,tool:e}),a(S1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(V2,"stepView");function Q2(e){return a(ls,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${cm(e.took)}`}):null]})},`call${e.number}`)}s(Q2,"callView");function J2(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>V2(o,n,r)):e.kind==="call"?Q2(e):e.kind==="thought"||e.
kind==="assistant"?a(ls,{at:e.at,since:n,children:a(yd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(J2,"itemView");function E1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>J2(o,i,n,r))})})}s(E1,"TechnicalChat");var X2=2e3,Z2=200,eR=32e3,tR=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function nR(e){let{message:t,notLoaded:n}=Ee(e);return n||e?.code===4007||tR.test(t.trim())}s(nR,"ref\
used");function rR(e,t,n){let[r,o]=R([]),[i,l]=R(!1),c=D(e.call),d=D({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,f=null,h=0,g=s(async()=>{let x=!1;try{for(;!x;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:Z2,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let b=y?.rows??[];u.rows=y?.reset?[...b]:[...u.rows,...b],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,x=!b.length||!y?.next_cursor}}catch(y){
if(p)return;if(nR(y)){l(!0);return}h+=1}!p&&(n||!x)&&(f=setTimeout(g,Math.min(X2*2**h,eR)))},"pull");return g(),()=>{p=!0,clearTimeout(f)}},[e.key,t,n]),{rows:r,gone:i}}s(rR,"useChatRows");var C1=[["s\
imple","Simple"],["technical","Technical"]],oR=C1.map(([e])=>e);function K1({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=rR(e,t,n),d=fe(()=>kr(l,n,null,!0),[l,n]),u=d.
find(x=>x.kind==="user")?.at,[p,f]=R("simple"),h=D(null),g=D(!0);return ce(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:C1.map(([x,y],b)=>a("button",{...pa(oR,p,b,f,!1),"aria-checked":x===p,onClick:s(
()=>f(x),"onClick"),role:"radio",type:"button",children:y},x))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(x=>{let y=x.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(w1,{items:d,running:n}):a(E1,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(K1,"LiveChat");async function sR(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(ru,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(sR,"readStored");function N1({target:e,store:t,batch:n,run:r}){
let o=D(e.call);o.current=e.call;let i=fe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=we({enabled:!!(r.result&&r.watch),queryKey:[$,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>sR(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=fe(()=>c?kr(c.messages,!1,null,!0,!0):null,[c]),u=Le(async p=>{let f=await o.current(ru,{...i,call:p.call}).catch(()=>null),
h=f?.ok?f.call:null;return h&&{args:On(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(N1,"useStoredChat");function iR(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(iR,"clockAt");var aR=s(e=>Qt({name:e})[1],"words");function R1({target:e,store:t,batch:n,run:r}){let o=we({enabled:!!r.result,queryKey:[$,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(bh,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(R1,"useTimeline");function B1({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:iR(t.at)}),a("span",{children:aR(t.tool)}),t.calls>1?a("small",{children:`×${_t(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${_t(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${_t(e.more)} more`}):null]}):null}s(B1,"Timeline");var lR=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],M1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),_t(n)]),"byUse"),ds=s(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function dm({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(dm,"List");function cR({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(ds,{label:"Time",value:cs(t)}),a(ds,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Va(e.cost?.usd)}),a(ds,{label:"Model calls",value:_t(e.calls)}),a(ds,{label:"Tool calls",value:_t(e.tool_calls)}),a(ds,{bad:e.tool_errors>0,label:"Mistakes",value:_t(e.tool_errors)}),a(ds,
{label:"Builds",value:_t(e.builds)}),e.kind?a(ds,{label:"Made with",value:Gl[e.kind]}):null]})}s(cR,"Facts");function P1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let f=We(),h=on({call:e.call,store:t,reread:p}),g=R1({target:e,store:t,batch:n.id,run:r}),x=N1({target:e,store:t,batch:n.id,run:r}),y=r.result,b=r.state==="running",S=y??r.live,v=Bn(b),A=s(
async()=>{await h.ask(ih,{batch:n.id,run:r.folder})&&(f.invalidateQueries({queryKey:[$,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=M1(S?.tools),
E=M1(g?.errors),K=a(B1,{data:g}),C=[r.game?.playable?a(Qa,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(U,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(U,{onClick:s(()=>Vn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(U,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${rn(n)} · ${_r(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(wi,{batch:n.id,
label:o,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(ki,{catalog:i,label:o,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[b?a("i",{className:"cs-b-spin"}):null,a(
Pd,{run:r}),y?a(Td,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),S?a(cR,{numbers:S,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(K1,{
fallback:K,prompt:n.prompt?.text??null,running:b,session:r.watch,stored:x,target:e}):K,m("aside",{className:"cs-bm-side",children:[S?a(dm,{label:"Tokens",rows:lR.map(([N,M])=>[N,Rd(S.tokens?.[M])])}):
null,w.length?a(dm,{label:"Tools",rows:w}):null,E.length?a(dm,{label:"Mistakes",rows:E}):null]})]})]})}s(P1,"RunView");var dR=600,uR=new Set(["STORE_CHANGED","FLAG_OFF"]),Ja={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},T1=s(e=>Object.keys(Ja).find(t=>Ja[t].fields.includes(e)),"groupOf"),pR={prompt:null,text:"",models:[],
effort:"high"},um=new Map;function fR(e,t){let n=new Set,r=new Set,o={...pR,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,f=!1,h=0,g=0,x=0,y=0,b=null,S=s(()=>{l=
{...o,problem:i,taken:g,alone:x},n.forEach(w=>w())},"show"),v=s(w=>{let E=JSON.stringify(o.models);for(let[K,{fields:C}]of Object.entries(Ja))r.has(K)||(o={...o,...Object.fromEntries(C.filter(N=>N in w).
map(N=>[N,w[N]]))});g+=JSON.stringify(o.models)===E?0:1},"refresh");async function A(){if(p){f=!0;return}if(u||!c||!r.size)return;let w=[...r],E=Object.fromEntries(w.flatMap(N=>Ja[N].fields.map(M=>[M,
o[M]]))),K=[];r.clear(),p=!0,f=!1;try{let N=await c(gh,{store:e,...E});if(N?.ok){i=null,K=w.filter(z=>!Ja[z].kept(N.setup,E));let M=g;v(Object.fromEntries(Object.entries(N.setup).filter(([z])=>!w.includes(
T1(z))))),x=g===M?x:Date.now()}else K=w,uR.has(N?.code)?(u=!0,d()):i=N?.error||"The benchmark could not be saved.";S()}catch{K=w}finally{p=!1,y=Date.now()}let C=r.size>0||f;K.forEach(N=>r.add(N)),C&&A()}
s(A,"send");let k=s(()=>{clearTimeout(b),b=setTimeout(()=>{A()},dR)},"later");return{get:s(()=>l,"get"),listen:s(w=>(n.add(w),()=>n.delete(w)),"listen"),change:s(w=>{h+="prompt"in w?1:0,Object.keys(w).
forEach(E=>r.add(T1(E))),o={...o,...w},S(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(b),A()},"flush"),reach:s((w,E)=>{c=w,d=E},"reach"),answered:s((w,E)=>{u=!1,!p&&E>y&&(v(w),
S()),r.size&&k()},"answered")}}s(fR,"makeDraft");function _1(e,t){let n=JSON.stringify([e,t.store]);return um.has(n)||um.set(n,fR(t.store,t.setup)),um.get(n)}s(_1,"draftFor");var mR=80;function pm({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(O,{name:"check",size:13}):null},"tick"),r]})}s(pm,"MenuChoice");function I1({effort:e,onChange:t}){let n=Cp(),r=ir.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return m("span",{className:"\
cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(O,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Kp,role:"menu",children:ir.map(([i,l])=>a(pm,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(I1,"EffortMenu");function Id({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:f}){let h=Cp(),[g,x]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,b=`Unsaved ${e}`,S=i||c;_(()=>{h.open||(x(null),f())},[h.open]);let v=s(async K=>{let C=h.opening(),N=await K;C()?N&&h.close():f()},"answered"),A=s((K,C)=>{
v(u(K,C))},"save"),k=s(K=>{h.close(),d(K)},"choose"),w=s((K,C,N)=>m("button",{disabled:C,onClick:N,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),K]},K),"action"),E=g===
null?[n?w("Save changes",S||!r||!o,()=>A(n.name,n.id)):null,w("Save as new",S||!r,()=>x("")),n?w("Delete",S,()=>{v(p())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:mR,onChange:s(K=>x(K.target.value),"onChange"),onKeyDown:s(K=>{K.key==="Enter"&&g.trim()&&!S&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(U,{disabled:S||!g.
trim(),onClick:s(()=>A(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:h.root,children:[m("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??b}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??b}),a(O,{name:"chevron-down",size:12})]}),h.open?m("div",
{className:"cs-bm-menu",onKeyDown:Kp,role:"menu",children:[m("div",{className:"cs-bm-choices",children:[...t.map(K=>a(pm,{disabled:S,on:K.id===n?.id,onClick:s(()=>k(K.id),"onClick"),children:K.name},K.
id)),a(pm,{disabled:S,on:!n,onClick:s(()=>k(null),"onClick"),children:b},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
Id,"SavedMenu");var D1=24,hR=6,G1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(O,{name:"warning",size:12})}),"NotAvailable"),O1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function gR({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Di(e),d=D(null),{providers:u}=t,
p=fe(()=>jr(u),[u]),f=fe(()=>new Set(n.map(g=>cr(g.provider,g.model))),[n]),h=Oi(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(Gi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Cs(()=>{}):null,onStar:c,picked:s(g=>f.has(cr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(gR,"ModelPanel");function bR({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=kt(e.model);return m("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(G1,{}):a(cn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(O,{name:"close",size:11})})]})}s(bR,"ModelChip");function L1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,f=on({call:l,store:n.store,reread:c}),[h,g]=R(!1),x=D(null),[y,b]=R(null),S=n.lineups!==null&&n.asked>=o.alone,v=S?u.find(M=>y?M.id===y.id:O1(M.models,
p))??null:null;_(()=>{b(null),n.asked<o.alone&&c()},[o.taken]);let A=fe(()=>jr(i.providers),[i.providers]),k=s(M=>{let z=p.filter(P=>P.provider!==M.provider||P.model!==M.model);(z.length<p.length||p.length<
D1)&&(b({id:v?.id??null}),r.change({models:z.length<p.length?z:[...p,M]}))},"toggle"),w=s(async(M,z)=>{let P=await f.ask(lh,{id:z,name:M,models:p});return P&&(d({lineups:P.lineups}),b({id:P.lineup})),
!!P},"save"),E=s(async()=>{let M=await f.ask(ah,{id:v.id});return M&&(d({lineups:M.lineups}),b({id:null})),!!M},"remove"),K=s(M=>{let z=u.find(P=>P.id===M);b({id:z?.id??null}),z&&r.change({models:z.models})},
"choose"),C=s(M=>A.get(M.provider)??M.provider.slice(0,1).toUpperCase(),"mark"),N=s(M=>`${M.provider}:${M.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:x,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,hR).map(M=>a("i",{children:a(cn,{className:"cs-bm-chip-mark",letters:C(M),slug:M.
provider})},N(M)))},"marks"):null,p.every(i.available)?null:a(G1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(O,{name:"chevron-down",
size:12},"more")]},"pill"),a(vt,{open:h,onOpenChange:g,children:h?m(wt,{className:"cs-bm-sheet",onCloseAutoFocus:s(M=>{M.preventDefault(),x.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(gt,{children:a(bt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(Id,{busy:f.busy,changed:v?!O1(v.models,p):!0,chosen:v,items:u,off:!S,onChoose:K,onClosed:f.forget,onDelete:E,onSave:w,
problem:f.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(U,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(M=>a(bR,{mark:C(M),missing:!i.available(M),onRemove:s(()=>k(M),"onRemove"),pair:M,provider:i.providers.find(z=>z.slug===M.provider)},N(M)))}),a(
gR,{catalog:i,ctx:e,full:p.length>=D1,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(L1,"ModelsBox");var xR=8e3;function F1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=on({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let x=t.choices(),y=await c.
ask(uh,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===x&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(dh,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),f=s(h=>{let g=l.find(x=>x.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(Id,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:f,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:xR,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(F1,"PromptBox");function yR({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(dl,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(U,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(O,{name:"play",size:13}),"Run"]})}s(yR,"RunBox");function z1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=_1(t.key,n),c=re(l),d=_d(t),u=on({call:t.call,
reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(F1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(L1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(I1,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(yR,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s(z1,"Setup");function U1(){let e=de(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Un;if(de()!==e)throw new Error(
"The connection changed.");return xt(n,o,i)},"call")}}s(U1,"benchmarkTarget");var j1=2e3,Dd="plugin.hermretro.benchmark";function q1({target:e,store:t,open:n}){let r=we({queryKey:[$,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(hh,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?j1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=we({enabled:!!n,queryKey:[$,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(fh,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?j1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");_(()=>typeof F.
onEvent=="function"?F.onEvent(Dd,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(q1,"useWatch");var vR=s(()=>tr().replaceAll("-","").slice(0,16),"requestId");function wR({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=R(void 0),[d,u]=R(null),[p,f]=R(null),[h,g]=R(!1),[x,y]=R({}),b=D(
null),[S]=R(()=>Date.now()),v=_d(t),A=fe(()=>jr(v.providers),[v.providers]),{history:k,batch:w,refresh:E}=q1({target:t,store:n.store,open:l?.batch??null}),K=k.data?.ok?k.data.batches:null,C=K?.find(V=>V.
state==="running")??null,N=!!K&&k.dataUpdatedAt>=S;_(()=>{l===void 0&&N&&c(C?{batch:C.id}:null)},[l,N,C]);let M=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,z=M&&l.run?M.runs.find(V=>V.folder===
l.run):null,P={catalog:v,marks:A,store:n.store,target:t},B=s(V=>(b.current?.asked!==V&&(b.current={asked:V,request:vR()}),b.current.request),"requestFor"),T=s(V=>{b.current=null,E(),c({batch:V.id})},"\
started"),G=s(V=>{c(null),f(V)},"compare"),L=s(V=>{c(Q=>Q&&V.includes(Q.batch)?null:Q),u(Q=>Q&&V.includes(Q.batch)?null:Q),f(Q=>Q?.some(oe=>V.includes(oe))?null:Q)},"close"),I=s(V=>{E(),L(V)},"left");
_(()=>typeof F.onEvent=="function"?F.onEvent(Dd,V=>V?.payload?.deleted&&L(V.payload.batches??[V.payload.batch])):void 0,[]),_(()=>{K&&!K.length&&g(!1)},[K]);let j=fe(()=>Md(M?.runs??[],v),[M,v]),W=h?"\
All batches":"Benchmark",q=d&&M?.id===d.batch?M.runs.find(V=>V.folder===d.run):null,ae=s(V=>{a1(()=>u(null)),u({batch:M.id,run:V})},"onPlay");if(q)return a(l1,{...P,back:z?j.get(z.folder):rn(M),batch:M,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:q},`play ${q.folder}`);if(z)return a(P1,{...P,batch:M,label:j.get(z.folder),onBack:s(()=>c({batch:M.id}),"onBack"),onPlay:ae,refresh:E,reread:r,run:z},"run");
if(M)return a(h1,{...P,again:{off:!!C,requestFor:B,started:T},arranged:x.batch===M.id?x:{},back:W,batch:M,ctx:e.ctx,labels:j,onArrange:s(V=>y(Q=>({...Q.batch===M.id?Q:{},...V,batch:M.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:I,onPlay:ae,onRun:s(V=>c({batch:M.id,run:V}),"onRun"),refresh:E,reread:r},"batch");if(p&&!l)return a(y1,{...P,ids:p,onBack:s(()=>f(null),"onBack")},"compare");
if(l){let V=w.data?.error||w.error?.message;return V?[a("div",{className:"cs-bm-top",children:a(U,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${W}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:V},"note")]:[i,a(st,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&K?.length?a(i1,{batches:K,onBack:s(()=>g(!1),"onBack"),onCompare:G,onDeleted:I,onOpen:s(
V=>c({batch:V}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(Yr,{id:"platformer"},"level"),i,a(z1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:N,
running:!!C,requestFor:B,started:T,refresh:E}},"setup"),K?.length?a(s1,{batches:K,onAll:s(()=>g(!0),"onAll"),onOpen:s(V=>c({batch:V}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(wR,"Views");var fm=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function W1({shell:e}){let t=We(),n=U1(),r=[$,"benchmark",n.key],o=we({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(th),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(_(()=>typeof F.onEvent=="function"?F.onEvent(Dd,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return fm(a(wR,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?fm([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):fm([i,a(st,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(W1,"Benchmark");var $1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${J}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var H1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${He};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var Y1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var kR="96px",AR="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",SR="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",V1=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${AR}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${SR}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${kR}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var Q1={id:"benchmark",label:"Benchmark",Page:W1,pad:"flush",css:[$1,V1,H1,Y1],flag:"benchmark"};var mm=[Rw,Ay,Dw,Hw,Q1];var J1=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},discover_hosting:{hides:"temporary hosting consent for Discover releases",setting:!1},benchmark:{
hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),X1=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var Z1=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Od(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Od,"rngOf");var Et=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Jt=32;function ek(e){let t=Math.ceil(e.W/Jt)+1,n=Math.ceil((e.H+64)/Jt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Jt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Jt)),u=Math.max(0,Math.floor((l.y+64)/Jt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Jt));for(let f=u;f<=p;f++)for(let h=c;h<=d;h++)i[f*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(ek,"indexColliders");function us(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Jt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Jt)),d=Math.max(0,Math.floor((n.y-8+64)/Jt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Jt));for(let p=d;p<=u;p++)for(let f=l;f<=
c;f++)for(let h of t[p*e.gw+f])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(us,"near");function Xt(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
us(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?us(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)Et(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,f=t.y;t.y+=t.vy;for(let h of c)Et(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&f>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(Xt,"physStep");function tk(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of us(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of us(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(tk,"solidAt");var ps=2,nk=1e3/60,ER=150,CR=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function KR(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/ps),Math.ceil((i.right-n.left)/ps)])}return r}s(KR,"flatSpans");function rk({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:f,motion:h,isHidden:g,onVisibilityChange:x,onThemeChange:y}=r,b=null,S="",v="",
A="",k=null,w=null,E=null,K=0,C=null,N=null,M=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*ps}px`);let z=s(()=>{k!==null&&l(k),k=null,E=null},"pause"),P=s(W=>{if(k=null,g()||
M()){z();return}K+=Math.min(100,W-(E??W)),E=W;let q=0;for(;K>=nk&&q<4;)b.step(),K-=nk,q++;q&&b.render(),k=i(P)},"frame"),B=s(()=>{if(w=null,g())return;let W={width:e.offsetWidth,height:e.offsetHeight};
if(W.width<40||W.height<40){z();return}let q=Math.ceil(W.width/ps),ae=Math.ceil(W.height/ps),V=!!e.querySelector?.('[data-at-flat="arrival"]'),Q=KR(e,t),oe=JSON.stringify(Q),te=zl(e,p),Z=CR(te.rgb);if(te.
css!==A&&e.style.setProperty("--cs-at-bg",te.css),A=te.css,!b||b.W!==q||b.H!==ae||S!==oe){let he=b;if(b=n(o),b.build(q,ae,{flat:Q}),S=oe,t.style.width=`${q*ps}px`,t.style.height=`${ae*ps}px`,b.attach(
t,Z),M())for(let pe=0;pe<90;pe++)b.step();he&&Object.assign(b,{score:he.score,coinsGot:he.coinsGot}),(V||he?.arriving)&&(b.arrive(),b.arriving=V),b.render()}else v!==Z&&(b.setPalette(Z),b.render());!!b.
arriving!==V&&(V&&b.arrive(),b.arriving=V,b.render()),v=Z,!M()&&k===null&&(k=i(P))},"sync"),T=s((W,q=!b)=>{g()||w!==null||C||(q?C=u(()=>{C=null,B()}):w=c(B,W))},"schedule"),G=s(()=>{C?.(),C=null,w!==null&&
d(w),w=null},"cancelSync"),L=s(()=>{(g()||M())&&z(),!C&&(G(),T(0))},"motionChanged"),I=s(()=>{if(g())z(),e.style.removeProperty("--cs-at-bg"),A="",N?.(),N=null;else if(!N){let W=f("data-at-flat",()=>T(
ER)),q=y(()=>T(0));N=s(()=>{W(),q()},"unwatchPage")}G(),T(0,!0)},"visibilityChanged"),j=x(I);return h?.addEventListener("change",L),I(),()=>{z(),G(),N?.(),j(),e.style.removeProperty("--cs-at-bg"),e.style.
removeProperty("--cs-at-ground"),h?.removeEventListener("change",L)}}s(rk,"runAttract");function sk(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of NR(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(sk,"buildSurfaces");function NR(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of us(e,e.sGrid,d))if(Et(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(NR,"standRuns");function RR(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of us(e,e.sGrid,c))if(Et(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(RR,"trimSpan");function ms(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(ms,"surfaceAt");function Ir(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let f=i.x+10/2,h=Math.abs(o-f)>1.2?Math.sign(o-f):0;i.vx=h*1.4;let g=Xt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:ms(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Ir,"simulate");function ik(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Xt(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(ik,"trail");function gm(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Xt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:ms(e,r.x+10/2,r.y+28)}return null}s(gm,"landsFrom");var ok=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function ak(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let f=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||f<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:f})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of ok)r(Ir(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of ok)r(Ir(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Ir(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Ir(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(ak,"edgesFor");function Ld(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Ld,"withoutMovers");function lk(e){Ld(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,ak(e,t))})}s(lk,"buildEdges");function ck(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of hs(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,E)=>E.y-w.y);if(!u.length)break;let p=u[0],
f=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,x=null,y=s((w,E)=>{if(w>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let K=E;K<E+3;K++)if(!t(K,w)||e.at(K,w)!==0||e.at(K,w-1)!==0||e.at(K,w-2)!==0||e.
at(K,w+1)!==0||K>0&&e.at(K-1,w)!==0&&K===E||e.at(K+1,w)!==0&&K===E+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let E of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(f+w,E)){x={r:f+w,c:E};
break}if(x)break}if(!x){i.add(p.id);continue}let{r:b,c:S}=x;for(let w=S;w<S+3;w++)e.grid[b*e.cols+w]=5;let v={x:S*24,y:e.oy+b*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let A=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/Jt));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Jt));w++)for(let E=Math.max(0,Math.floor(v.x/Jt));E<=Math.min(A-1,Math.floor((v.x+v.w)/Jt));E++)e.oGrid[w*A+E].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!RR(e,k)){i.add(p.id);continue}e.surfaces.push(k),Ld(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,ak(e,w))}),l++}return l}s(ck,"connect");function hs(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(hs,"shortest");function dk(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(dk,"firstEdge");function uk(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(x=>{for(let y of e.solids)if(Et({x:x.x-2,y:x.y-2,w:x.w+4,h:x.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&Et({x:x.x-1,
y:x.y,w:x.w+2,h:x.h+3},y))return!0;return x.x<2||x.x+x.w>n-2||x.y<14},"blocked"),l=n*r>38e4?56:42,c=s(x=>e.coinSpots.some(y=>Math.hypot(y.x-x.x,y.y-x.y)<l),"crowded"),d=s((x,y)=>{let b=[];for(let S of x){
let v={x:S.x,y:S.y,w:12,h:16};if(i(v)||c(v))return null;b.push(S)}for(let S of b)y&&(S.arc=y),e.coinSpots.push(S);return b},"add"),u=e.surfaces.map(x=>x.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Ld(e,()=>{for(let x of u){if(e.arcs.length>=p)break;let y=e.surfaces[x],b=(e.edges.get(x)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of b){
let v=ik(e,S.tx,y.y,S.lx);if(!v)continue;let A=[],k=null;for(let N of v)(!k||Math.hypot(N.x-k.x,N.y-k.y)>=30)&&(A.push({x:Math.round(N.x)-6,y:Math.round(N.y)-8}),k=N);let w=A.slice(1,-1).filter(N=>!i(
{x:N.x,y:N.y,w:12,h:16}));if(w.length<3)continue;let E=Math.floor((w.length-Math.min(4,w.length))/2),K={from:x,to:S.to,tx:S.tx,lx:S.lx,coins:[]},C=d(w.slice(E,E+Math.min(4,w.length)),K);if(C){K.coins=
C,e.arcs.push(K);break}}}});let f=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let x of e.surfaces)x.r-x.l>=34&&h[Math.min(3,Math.floor(x.y/(e.groundY/4+.01)))].push(x);for(let x of h)x.sort(()=>t()-
.5);let g=[];for(let x=0;h.some(y=>y.length);x++){let y=h[x%4];y.length&&g.push(y.shift())}for(let x of g){if(e.coinSpots.length>=f)break;if(e.arcs.some(S=>S.from===x.id||S.to===x.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((x.r-x.l)/200)),b=(x.r-x.l)/y;for(let S=0;S<y&&e.coinSpots.length<f;S++){let v=x.l+S*b,A=v+b,k=A-v>=90&&t()<.6?3:2,w=30,E=t()<.25?52:0,K=(k-1)*w,C=v+K/2+t()*Math.max(
0,A-v-K);d(Array.from({length:k},(N,M)=>({x:Math.round(C+(M-(k-1)/2)*w)-6,y:x.y-22-E})))}}e.coinSpots=e.coinSpots.filter(x=>{if(x.arc)return!0;let y={x:x.x,y:x.y,w:12,h:16},b=null;for(let A of e.surfaces)
x.x+6>=A.l-1&&x.x+6<=A.r+1&&A.y>=x.y+16&&(!b||A.y<b.y)&&(b=A);if(!b)return!1;let S={x:x.x+6-10/2,y:b.y-28,w:10,h:28,vx:0,vy:0};if(Et(S,y))return!0;let v={...S,vy:-6.6};for(let A=0;A<90;A++){if(Xt(e,v,
!1),Et(v,y))return!0;if(v.vy===0&&A>2)break}return!1})}s(uk,"placeCoins");function pk(e,t,n,{flat:r=[]}={}){let o=Od(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((P,B)=>P<0||P>=i||B<0||B>=l?0:d[B*i+P],"at"),p=s((P,B,T)=>{P>=0&&P<i&&
B>=0&&B<l&&(d[B*i+P]=T)},"set"),f=s(P=>c+P*24,"cellY"),h=s((P,B)=>B>=1,"free"),g=l-2;for(let P=0;P<i;P++)p(P,g,1),p(P,g+1,2);let x=new Uint8Array(i),y=s((P,B)=>{for(let T=Math.max(0,P);T<=Math.min(i-1,
B);T++)x[T]=1},"claim"),b=s((P,B)=>{for(let T=P;T<=B;T++)if(T<2||T>i-3||x[T])return!1;return!0},"open"),S=[],v=s((P,B,T)=>{for(let G=1;G<=T;G++)p(P,g-G,6),p(P+1,g-G,6);S.push({c:P,dir:B,h:T,x:P*24,y:f(
g-T),timer:60+Math.floor(o()*300)}),y(P-1,P+2)},"pipe");for(let[P,B]of r)y(Math.floor(P/24)-1,Math.ceil(B/24));if(i>=10&&l>=6){!x[1]&&!x[2]&&(v(1,1,2),y(0,4)),!x[i-3]&&!x[i-2]&&(v(i-3,-1,2),y(i-5,i-1));
let P=Math.floor(i/26);for(let B=0;B<P*3&&S.length<2+P;B++){let T=4+Math.floor(o()*(i-8));b(T-1,T+2)&&v(T,o()<.5?-1:1,2)}}let A=[];if(i>=14){let P=Math.max(1,Math.round(i/18));for(let B=0;B<P*6&&A.length<
P;B++){let G=3+Math.floor(o()*(i-6-2));if(b(G-2,G+2+1)){for(let L=G;L<G+2;L++)p(L,g,0),p(L,g+1,0);A.push({c0:G,c1:G+2-1}),y(G-2,G+2+1)}}}if(l>=9){let P=Math.floor(i/22);for(let B=0,T=0;B<P*6&&T<P;B++){
let G=2+Math.floor(o()*2),L=3+Math.floor(o()*(i-6-2*G));if(b(L-1,L+2*G)){for(let I=0;I<G;I++)for(let j=0;j<=I;j++)p(L+I,g-1-j,8),p(L+2*G-1-I,g-1-j,8);y(L-1,L+2*G),T++}}}if(l>=18){let P=Math.floor(i/30);
for(let B=0,T=0;B<P*8&&T<P;B++){let G=4+Math.floor(o()*Math.min(6,l/4)),L=4+Math.floor(o()*(i-9)),I=b(L-1,L+2);for(let j=1;j<=G+2&&I;j++)for(let W=L-1;W<=L+2;W++)(!h(W,g-j)||u(W,g-j)!==0)&&(I=!1);if(I){
for(let j=1;j<=G;j++)p(L,g-j,8),p(L+1,g-j,8);p(L-1,g-G,5),p(L+2,g-G,5),y(L-1,L+2),T++}}}let k=[],w=s((P,B,T=3)=>{for(let G=0;G<=T;G++)if(u(P,B+G)!==0&&G>0)return!1;return u(P,B)===0},"clear");{let P=[];
for(let B=g-3;B>=1;B-=3)P.push(B);P[P.length-1]>1&&P.push(1),P.forEach((B,T)=>{let G=T===P.length-1,L=(T%2?0:3)+Math.floor(o()*2),I="";for(;L<i;){let j=G?3+Math.floor(o()*3):3+Math.floor(o()*2),W=[];for(let Z=L;Z<
Math.min(i,L+j);Z++)W.push(Z);let q=s(Z=>u(Z,B-1)===0&&(B<2||u(Z,B-2)===0),"head"),ae=W.filter(Z=>h(Z,B)&&u(Z,B)===0&&q(Z)&&w(Z,B,2)),V=W.filter(Z=>h(Z,B)&&u(Z,B)===0&&q(Z)&&w(Z,B,2)),Q=o();(G||T===0)&&
(Q=0);let oe=Q<.52?"ledge":Q<.84?"brick":"qline";oe===I&&oe!=="ledge"&&(oe="ledge"),oe==="island"&&(B>g-4||V.length<3||V.some(Z=>!h(Z,B+1)||u(Z,B+1)!==0))&&(oe="ledge"),(oe==="brick"||oe==="qline")&&V.
length<3&&(oe="ledge");let te=!1;if(oe==="ledge")for(let Z of ae)p(Z,B,5),te=!0;else if(oe==="brick"){for(let he of V)p(he,B,3);let Z=V[1+Math.floor(o()*(V.length-2))];p(Z,B,4),te=!0}else if(oe==="isl\
and"){for(let Z of V)p(Z,B,1),p(Z,B+1,2);te=!0}else{for(let Z=0;Z<V.length;Z+=2)p(V[Z],B,4);te=!0}te&&(I=oe),L+=j+(te?2+Math.floor(o()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let P of[1,-1]){let B=Math.
max(4,Math.floor(i/4)),T=[];for(let I=3;I<g-3;I++)for(let j=0;j<B;j++){let W=P>0?i-1-j:j;(u(W,I)===5||u(W,I)===3)&&u(W,I-1)===0&&u(W-P,I-1)===0&&h(W,I-1)&&T.push([W,I])}if(!T.length)continue;let[G,L]=T[Math.
floor(o()*T.length)];p(G,L-1,7),E.push({c:G,r:L-1,x:G*24,y:f(L-1),timer:100+Math.floor(o()*200),dir:-P})}let K=null;if(i>=18){for(let P=i-5;P>i-11;P--)if(u(P,g)===1&&u(P,g-1)===0&&u(P+1,g-1)===0){K={x:P*
24+11,y:f(g),h:Math.min(5,g-2)*24};break}}for(let P of A){let B=g-3,T=P.c0*24-40,G=(P.c1+1)*24-8+48;for(let L=Math.floor(T/24)-1;L<=Math.ceil(G/24);L++)for(let I of[B,B-1])u(L,I)===5&&p(L,I,0);for(let L=Math.
floor(T/24)-2;L<=Math.ceil(G/24)+1;L++)for(let I of[B-2,B-3])(u(L,I)===3||u(L,I)===4)&&p(L,I,5)}let C=[],N=[];for(let P=0;P<l;P++){let B=0;for(;B<i;){let T=u(B,P);if(T===1||T===2||T===3||T===6||T===7||
T===8){let G=B;for(;G+1<i&&[1,2,3,6,7,8].includes(u(G+1,P));)G++;C.push({x:B*24,y:f(P),w:(G-B+1)*24,h:24,kind:"tile"}),B=G+1}else if(T===4){let G={c:B,r:P,x:B*24,y:f(P),active:!0,bump:0,reset:0};k.push(
G),C.push({x:G.x,y:G.y,w:24,h:24,kind:"block",ref:G}),B++}else if(T===5){let G=B;for(;G+1<i&&u(G+1,P)===5;)G++;N.push({x:B*24,y:f(P),w:(G-B+1)*24,h:8,kind:"ledge"}),B=G+1}else B++}}let M=[];for(let P of A){
let B=f(g-3);if(B<48)continue;let T=P.c0*24-40,G=(P.c1+1)*24-8,L={x:T,y:B,w:48,h:8,x0:T,x1:G,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};M.push(L),N.push(L)}let z={W:e,H:t,cols:i,rows:l,oy:c,gTop:g,grid:d,
at:u,solids:C,oneways:N,surfaces:[],edges:new Map,blocks:k,pipes:S,pits:A,movers:M,cannons:E,flag:K,rng:o,groundY:f(g)};ek(z),sk(z),lk(z),z.steps=ck(z,h),uk(z,o),z.decos=[];for(let P=0;P<i;P++){if(u(P,
g)!==1||u(P,g-1)!==0)continue;let B=o();B<.22?z.decos.push({type:"bush",x:P*24,y:z.groundY}):B<.36?z.decos.push({type:"flower",x:P*24+4,y:z.groundY,ph:Math.floor(o()*60)}):B<.42&&z.decos.push({type:"t\
ree",x:P*24,y:z.groundY})}return z}s(pk,"buildLevel");var fk={pickGoal(e){let t=this.L,n=this.girl,r=hs(t,e.id),o=[],i=s((f,h,g)=>{let x=null;for(let y of t.surfaces)f>=y.x0-2&&f<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!x||y.y<x.y)&&(x=y);return x},"below"),l=this.coinsLeft(),
c=l.all?1-l.n/l.all:0;for(let f of this.coins){if(!f.on||f.arc||f.loose&&!f.rest||f.skipUntil>this.frame)continue;let h=i(f.x+6,f.y+16,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"\
coin",ref:f,s:h,x:f.x+6,jump:f.y+16<h.y-28+2,w:(f.loose?2.2:1+this.rng()*.5)*(1+2*c),cost:g,far:c>.5})}for(let f of t.arcs){let h=f.live.filter(x=>x.on).length;if(!h||f.skipUntil>this.frame)continue;let g=r.
dist.get(f.from);g!==void 0&&o.push({kind:"arc",ref:f,s:t.surfaces[f.from],x:f.tx,jump:!1,w:(.5+.35*h)*(1+2*c),cost:g,far:c>.5})}for(let f of t.blocks){if(!f.active||f.skipUntil>this.frame)continue;let h=i(
f.x+24/2,f.y+24,70);if(!h)continue;let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"block",ref:f,s:h,x:f.x+24/2,jump:!0,w:1.3,cost:g})}for(let f of this.items){let h=i(f.x+11,f.y+f.h-1,40);if(!h)continue;
let g=r.dist.get(h.id);g!==void 0&&o.push({kind:"item",ref:f,s:h,x:f.x+11,jump:!1,w:4,cost:g})}let d=t.surfaces.filter(f=>f!==e&&r.dist.has(f.id));for(let f of d){let h=this.frame-(n.seen.get(f.id)??-1e9),
g=Math.min(1,h/2400);if(g<.25)continue;let x=Math.abs(f.y-t.groundY)<1,y=(t.groundY-f.y)/t.groundY;o.push({kind:"wander",s:f,x:f.l+this.rng()*(f.r-f.l),jump:!1,w:g*(x?1.5:1+.35*y),cost:r.dist.get(f.id),
far:!0})}let u=null,p=-1;for(let f of o){if((f.kind==="block"||f.kind==="coin")&&Math.abs(Math.max(f.s.l,Math.min(f.s.r,f.x))-f.x)>(f.kind==="block"?6:8))continue;let h=f.w*(.6+this.rng()*.8)/(1+f.cost/
(f.far?520:140));h>p&&(p=h,u=f)}u&&(u.x=Math.max(u.s.l,Math.min(u.s.r,u.x))),n.goalTries=0,n.goal=u,n.goalT=720,n.paths=r,n.pathsFrom=e.id},goalValid(e){return e?e.kind==="coin"?e.ref.on:e.kind==="blo\
ck"?e.ref.active:e.kind==="item"?this.items.includes(e.ref):e.kind==="arc"?e.ref.live.some(t=>t.on):!0:!1},safeJump(e,t,n,r,o="jump"){let i=this.L,l={x:e-10/2,y:t-28,w:10,h:28,vx:0,vy:-6.6},c=o!=="dju\
mp",d=!1,u={x:r.x-2,y:r.y,w:r.w+4,h:r.h};for(let p=0;p<160;p++){!c&&p>0&&l.vy>=-.5&&(l.vy=-5.2,c=!0);let f=l.x+10/2;l.vx=Math.abs(n-f)>1.2?Math.sign(n-f)*1.4:0;let h=l.y+28,g=Xt(i,l,!1);if(r.path){let x=r.
path(p+1);u.x=x.x-2,u.y=x.y}else u.x+=r.vx;if(!d&&Et(l,u)){if(!(r.stompable&&l.vy>0&&h<=u.y+3))return!1;d=!0}if(g.ground&&p>0){let x=r.path?r.path(p+10):null,y=x?{x:x.x-2,y:x.y,w:u.w,h:u.h}:{x:u.x+r.vx*
10,y:u.y,w:u.w,h:u.h};return(d||!Et(l,y))&&!!ms(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(gm(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(gm(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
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
let c=e.ground.mover?null:ms(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let f of p)if(d.box?this.safeJump(r,o,f,d.box):(()=>{let h=Ir(
t,r,o,"jump",f);return h&&h.s&&h.rise>=d.need})()){u=f;break}if(u===null&&!e.retreat){let f=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(f-r)>8&&(e.retreat=50,e.retreatTo=f)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let f=p.
x-r;Math.abs(f)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(f)}else{e.pathsFrom!==c.id&&(e.paths=hs(t,c.id),e.pathsFrom=c.id);let f=dk(
e.paths,c.id,p.s.id);f?Math.abs(f.tx-r)<=1.4?(e.x=f.tx-10/2,e.wait>0?e.wait--:f.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(f.lx,f.mode))?e.wait=6:(this.startExec(f.mode,f.lx),n=Math.abs(f.lx-r)>1.2?
Math.sign(f.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(f.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,f=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[f*56,f*28,0,-f*28,-f*56,f*84,-f*84]:[f*56,f*34],g=!1;for(let x of h){let y=Ir(t,r,o,"jump",r+x);if(y&&y.s){this.startExec("jump",r+x),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let x of[
f*40,-f*40,f*70,-f*70]){let y=Ir(t,r,o,"walk",r+x);if(y&&y.s){this.startExec("walk",r+x),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Xt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&Et(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)Et(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var BR=[-1,1],MR=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],PR={bug:[20,15],spiny:[20,14],blob:[18,13]},mk={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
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
"bug":l<.75?"spiny":"blob",d=PR[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Xt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;tk(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),Et(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!Et(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};Et(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,Et(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of BR)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of MR)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var hk={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},Fd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:hk,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:hk,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var TR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],bm=TR.map(e=>[...e].reverse().join("")),_R=22,zd=12,Ud=15,xm=s(([e,t])=>[_R-1-e,t],"ngM"),ym={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(xm),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(xm),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(xm)},gk=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],IR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function yk(){return Array.from({length:40},()=>Array(30).fill("."))}s(yk,"ngGrid");function Dr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Dr,"ngPut");function Za(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Dr(e,n+l,r+i,o[l])})}s(Za,"ngStamp");function vm(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Dr(e,t,n,i),!(t===r&&n===o);){let f=2*p;f>=c&&(p+=c,t+=d),f<=l&&(p+=l,n+=u)}}s(vm,"ngLine");function el(e,t,n,r,o,i){
vm(e,t,n,r,o,i),vm(e,t+1,n,r+1,o,i)}s(el,"ngThick");var jd=s(e=>e*Math.PI/180,"ngRad");function bk(e,t,n,r,o,i){let l=e+Math.sin(jd(n))*o,c=t+Math.cos(jd(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(jd(
d))*i,ey:c+Math.cos(jd(d))*i}}s(bk,"ngLimb");function vk(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(vk,"ngOutline");function qd(e,t,n=()=>!0){let r=yk();t(r),vk(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(qd,"n\
gLayer");var gs={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function xk(e){let t=yk(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(C=>{let[N,M]=e.legs[C];return{k:C,...bk(n+(C==="f"?1:-2),i,N,-M,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,u=i-2,p=u-gk.length,f=p+1,h=n-zd+d,g=p-bm.length+1+(e.lag||0),x=s(C=>{let N=n+d+(C==="\
f"?gs.dx:-gs.dx),[M,z]=e.arms[C];return{sx:N,...bk(N,f+1,M,z,gs.upper,gs.fore)}},"arm"),y=s((C,N)=>{let M=gs.thick?el:vm,z=gs.ink||"W";M(C,N.sx,f+1,N.kx,N.ky,z),M(C,N.kx,N.ky,N.ex,N.ey,z),gs.hand&&Dr(
C,N.ex,N.ey+1,"W")},"drawArm"),b=s((C,N,M)=>{let z=Math.round(N.ex),P=Math.round(N.ey)+1;for(let B=-1;B<=(M?2:1);B++)Dr(C,z+B,P,"K");Dr(C,z,P-1,"K"),Dr(C,z+1,P-1,"K")},"shoe"),S=bm.slice(Ud),v=S.map(C=>C.
slice(0,zd-1)),A=S.map(C=>".".repeat(zd-1)+C.slice(zd-1));Za(t,v,h,g+Ud);let k=x("b");qd(t,C=>y(C,k));let w=l[0];qd(t,C=>{el(C,n-2,i,w.kx,w.ky,"W"),el(C,w.kx,w.ky,w.ex,w.ey,"W")}),b(t,w,!1),Za(t,IR[e.
skirt||"still"],n-6,u),Za(t,gk,n-5+d,p);let E=l[1];if(qd(t,C=>{el(C,n+1,i+1,E.kx,E.ky,"W"),el(C,E.kx,E.ky,E.ex,E.ey,"W")},(C,N,M)=>!(M==="K"&&N<i+1)),b(t,E,!0),Za(t,bm.slice(0,Ud),h,g),Za(t,A,h,g+Ud),
e.blink)for(let[C,N]of ym.open)Dr(t,h+C,g+N,"W");if(e.eyes==="x"){for(let[C,N]of ym.hurtW)Dr(t,h+C,g+N,"W");for(let[C,N]of ym.hurtK)Dr(t,h+C,g+N,"K")}let K=x("f");return qd(t,C=>y(C,K)),vk(t),t.map(C=>C.
join(""))}s(xk,"ngDraw");var DR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function wk(){let e={};for(let[t,n]of Object.entries(DR))e[t]=Array.isArray(n)?n.
map(xk):xk(n);return e}s(wk,"ngFrames");var kk=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Ak=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Sk=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],wm=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Ek=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Ck=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],km=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Kk=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Nk=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],Rk=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Bk=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Mk=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Pk=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Tk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function Lr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(Lr,"canvas");function Gr(e,t){let n=Lr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Gr,"sprite");function OR(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(OR,"outlined");function Or(e,t){let n=Gr(e,t);return[n,_k(n)]}s(Or,"pair");function _k(e){let t=Lr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(_k,"flipped");var GR=wk();function Ik(e){let t=Fd[e],n=s((i,l)=>{let c=i[0].length+2,d=Gr([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
OR(d,t.girlLine),[d,_k(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(GR).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:Nk.map(i=>Or(i,t.bug)),bugFlat:Or(Rk,t.bug),spiny:Bk.map(i=>Or(i,t.spiny)),blob:Mk.map(i=>Or(i,t.blob)),blobFlat:Or(Pk,t.blob),bat:Tk.map(i=>Or(i,t.bat)),bullet:Or(Ak,t.bullet),cannon:Or(
Ek,t.cannon),coin:kk.map(i=>Gr(i,t.coin)),coinHud:Gr(Ck,t.coin),wing:Or(Sk,t.wing),heart:Gr(km,{K:t.hud[0],R:t.hud[2]}),heartOff:Gr(km,{K:t.hud[0],R:t.hud[4]}),spark:Kk.map(i=>Gr(i,{W:t.spark})),q:Gr(
wm,{K:t.block[3]}),qHi:Gr(wm,{K:t.block[2]})}}s(Ik,"makeSprites");var LR={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},FR={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},tl=new Map;function Dk(e,t){return tl.has(e)||(tl.size>300&&tl.clear(),tl.set(e,t())),
tl.get(e)}s(Dk,"remember");function Wd(e,t){return Dk(`t|${e}|${t}`,()=>{let n=Lr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(LR[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s(Wd,"pixelText");function Ok(e,t){return Dk(`s|${e}|${t}`,()=>{let n=Lr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=FR[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(Ok,"smal\
lText");function Gk(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=Wd("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=Wd("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=Wd("DEMO PLAY",n.hud[3]),p=Wd("WORLD 1-1",n.hud[1]),f=r-6-u.width;e.frame%70<48&&t.drawImage(u,f,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<f-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(Gk,"drawHud");var zR=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),UR=[[3,3],[20,3],[3,20],[20,20]],jR=[[4,4],[19,4],[4,19],[19,19]],qR=[0,0,1,2,3],WR=[-6,-2,2,6],$R=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],Lk={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=Fd[e],this.spr=Ik(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=Lr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=Lr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),x=t.sky.map(zR);for(let y=0;y<r;y++){let b=y/r*h,S=Math.min(
h-1,Math.floor(b)),v=b-S;for(let A=0;A<n;A++){let k=S;S<h-1&&v>.78&&(k=(A+y)%2===0?S+1:S),S<h-1&&v>.9&&(k=S+1-((A+y*3)%4===0?1:0));let w=(y*n+A)*4,E=x[k];g.data[w]=E[0],g.data[w+1]=E[1],g.data[w+2]=E[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let b=y/4%2*2;b<n;b+=4)i.fillStyle=t.dither,i.fillRect(b,y,1,1);if(t.moon){let y=Math.round(n*.84),b=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let S=-9;S<=9;S++)for(let v=-9;v<=9;v++)v*v+S*S<=81&&(v+4)**2+(S-2)**2>40&&i.fillRect(y+v,b+S,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let x=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:x<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:x>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,g,x,y,b,S)=>{i.fillStyle=S;for(let v=0;v<n;v++){let A=Math.round(g+h*(.5+.5*Math.sin(v*x+b))+h*.35*Math.sin(v*y+b*2));i.fillRect(v,c-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=Lr(n,r),p=u.getContext("2d"),f=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let x=e.at(g,h),y=g*24,b=e.oy+h*24;x===1?this.drawGround(p,y,b,!f(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):x===2?this.drawDirt(p,y,b,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):x===3?this.drawBrick(p,y,b):x===5?this.drawLedge(p,y,b,e.at(g-1,h)!==5,e.at(g+1,h)!==5):x===8&&this.drawStone(p,y,b)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,f]of UR)
this.px(e,n.block[3],c.x+p,d+f,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of jR)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let f=0;f<u;f++)(f+(o>>3))%6<2&&this.px(e,n.water[1],d+f,p,1,1);for(let f=0;f<
u;f+=1)(f*3+(o>>4))%11===0&&this.px(e,n.water[1],d+f,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=qR[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let f=u[p>0?0:1];e.drawImage(f,Math.round(l.x+10/2-f.width/2),Math.round(l.y+28-f.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(Ok(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of WR)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||Gk(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of $R)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var nl=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Od(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=pk(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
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
r}};Object.assign(nl.prototype,fk,mk,Lk);var Fk={id:"platformer",css:[Z1],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=rk({host:e,canvasEl:r,
makeWorld:s(i=>new nl(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var $d=[Fk];var zk=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Uk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var jk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${J};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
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
text-overflow:ellipsis}.cs-opt-row:has(>b>small){height:auto;min-height:41px;padding-block:6px}.cs-opt-row>b>small{color:var(--ui-text-tertiary);display:block;font:700 10.5px/1.3 ${J};letter-spacing:.\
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
font:13px/1.5 ${J};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${He};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${J};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${He};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
--ui-accent)
20%,transparent);outline:none}.cs-opt-dlg button.danger{color:var(--ui-red)}.cs-opt-dlg button:disabled{cursor:default;opacity:.45}.cs-opt-foot{color:var(--ui-text-tertiary);display:flex;flex-wrap:wra\
p;
font:700 10.5px/1 ${J};gap:20px;justify-content:center;letter-spacing:.12em;margin-top:24px;text-transform:uppercase}.cs-opt-foot kbd{background:var(--ui-bg-tertiary);box-shadow:inset 0 0 0 1px var(--\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var qk=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function Wk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[ac,qk,wp,jk,Uk,...$d.flatMap(n=>n.css??[]),...e.flatMap(t),zk].join("")}s(Wk,"composeStyles");var HR=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),YR=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),$k=/^[a-z][a-z0-9-]*$/,VR=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Ai=s(e=>typeof e=="function","isFunction");function QR(e,t=J1){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!$k.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!Ai(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Hk(l,d,
HR,n,t,p).map(h=>({...h,owner:l.id}))),!Ai(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let f=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!$k.test(h?.id??"")||f.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Ai(h?.Page)||n.push(`${g}: a tab needs a Page component`),f.add(h?.id),i.push(...Hk(h??{},g,YR,n,t,p||h?.flag!=null).
map(x=>({...x,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!VR.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Ai(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(Ai))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(QR,"pageProblems");function Hk(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Ai(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(Hk,"describe");function JR(e,{events:t,slots:n}){let r=QR(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(JR,"wirePages");var Am=JR(mm,{events:Ri,slots:Xu});Gw(Wk(mm));var Yk=Am.pages,Sm=s(e=>Yk.find(t=>t.id===e)??null,"pageById");function Vk(e,t=Yk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(Vk,"visiblePages");var XR=xn();function Qk(e){let t=XR(e);for(let n of Am.
registers)n(e);for(let{name:n,fn:r}of Am.listeners)t.add(Ri.on(n,o=>{t.active()&&r(o,e)}))}s(Qk,"startPages");var Hd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],ZR=["games","benchmark"],Yd=Object.fromEntries(bs.map(e=>[e.id,ZR.includes(e.id)?"keep":"delete"])),Nm=s(
e=>bs.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function ol(e){return e?.route?.connectionId||F.activeConnectionId?.()||"local"}s(ol,"connectionOf");function Rm(){try{return F.
state.profile?.get?.()??null}catch{return null}}s(Rm,"appProfile");var rl="resetDone",Cm=["history","logs","games","benchmark","chats","settings","toolchain"],eB=6e5,Km=s(e=>bs.find(t=>t.id===e)?.label??
e,"label");function Jk(e,t={},n=bs){let r={...e},o={};for(let{id:c}of bs)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(Jk,"settleChoices");function Bm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Cm.filter(t).map(n=>({id:n,label:Km(n)})),...t("profile")?[{id:"profile",label:Km("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(Bm,"resetSteps");
async function tB(e,t){if(typeof F.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await F.deleteProfile(e.route??ke),Ih(
t,e.route)}s(tB,"deleteStudioProfile");async function Em(e,t,n={}){let r=await kn(e,Bh,{part:t,...n},eB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Km(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(Em,"backendPart");function Xk(e){let t=ze(e,rl);return t&&typeof t=="object"?t:null}s(Xk,"pendingReset");function Mm(e){Be(
e,rl,null)}s(Mm,"forgetReset");function nB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===ol(t)}s(nB,"sameInstall");async function Pm(e){try{return Ys(await kn(e,Nn,{action:"status"},15e3))}catch{
return Ys(null)}}s(Pm,"installIdle");async function Zk({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:l,root:c,version:d,parts:u,owner:p,onStep:f=s(()=>{},"onStep")}){let h=p,g=Bm(t),x=new Set,
y=s(()=>Nm(u).filter(v=>!x.has(v.id)).map(v=>v.label),"kept"),b={deleted:0,kept:y(),failed:null,update:null,from:d,here:n,ambient:r,install:l},S=t.profile==="delete";for(let[v,A]of g.entries()){f(v);try{
if(A.id!=="update"&&!x.has("profile")){let k=await Yt(i);if(k.length)throw new Error(Wn(k,"reset hermretro"))}if(A.id==="stop")await Em(o,"stop",{parts:g.map(k=>k.id).filter(k=>Cm.includes(k))});else if(Cm.
includes(A.id))b.deleted+=await Em(o,A.id);else if(A.id==="profile"){let k=de();await tB(i,p);let w=de();k===p&&p.profile===ke&&w.profile==="default"&&w.connectionId===p.connectionId&&w.id===p.id+1&&(h=
w),x.add("profile").add("chats").add("history").add("settings"),b.kept=y(),b.ambient===ke&&(b.ambient="default"),l&&await Em(l,"links")}else if(l){let k={profile:l.profile,connectionId:n},w=js(e,k),E=ze(
e,w),K=ze(e,Wo);if(K&&!nB(K,l))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let C=s(N=>Be(e,w,{at:Date.now(),...N,connectionId:ol(l),profile:l.profile}),
"mark");Be(e,rl,b),b.update=await ia({install:l,pending:E,version:d,root:c,owner:h,studio:!S&&i?{...i,owner:h}:null,busy:s(()=>Yt(S?null:i),"busy"),confirmInstallIdle:s(()=>Pm(S?l:i??l),"confirmInstal\
lIdle"),mark:C,refused:s(()=>Be(e,w,null),"refused"),remember:s(N=>{An(e,k,{...N,root:c,from:d})&&Be(e,w,null),Be(e,rl,{...b,update:{kind:"updated",restart:N.restart}})},"remember")}),b.update.kind===
"partial"&&C({...ze(e,w),error:b.update.error??null})}}catch(k){b.failed={step:A.label,error:String(k?.message??k)},b.deleted+=k?.removed??0,k?.partly&&(x.add(A.id),b.kept=y());break}A.id!=="stop"&&A.
id!=="update"&&(x.add(A.id),b.kept=y())}return b.update&&Be(e,rl,b),b}s(Zk,"runReset");var Tm=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],tA="reset",Vd=s(e=>e.typed.trim().toLowerCase()===tA,"typedReset");function rB(e,t){let n=t[e]??{},r=n.bytes>0?Kt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(rB,"detail");function oB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[rB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(qm,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:Tm,sizing:"equal",value:e.choices[n]})})]},n))})}s(oB,"Choose");function eA({title:e,kind:t,ids:n,parts:r,notes:o={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:bs.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Kt(r[i].bytes):
"")})]},i))})]})}s(eA,"Column");function sB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(eA,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(eA,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:tA})]}),a(ll,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(sB,"Confirm");function iB({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(O,{name:"check",size:13}):n===e.step?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(iB,"Steps");function aB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(aB,"versionLine");function lB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Kt(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",aB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(lB,"Done");function cB(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(O,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(oB,{reset:e});case"confirm":return a(sB,{reset:e});case"running":return a(iB,{
reset:e});default:return a(lB,{reset:e})}}s(cB,"body");function dB(e){let t=a(U,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(U,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(U,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(U,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(U,{disabled:!Vd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(U,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(dB,"footer");var uB={running:"Resetting hermretro",done:"hermretro is reset"};function Qd({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(vt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(wt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(gt,{children:a(bt,{children:n?
"The reset stopped":uB[e.phase]??"Factory reset hermretro"})}),cB(e),a(Dt,{className:"cs-rst-foot",children:dB(e)})]})})}s(Qd,"ResetDialog");var pB="No studio profile",fB="Not made by hermretro";async function Jd(e,t){let r=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).find(o=>ct(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(Jd,"profileOn");async function nA(e,t,n=[]){let o=(typeof F.profileRoutes=="function"?await F.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(ct),
i=[...new Set([ke,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Jd(l,e);if(c)try{let d=await kn(c,Ct,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(nA,"\
statusOn");async function rA(e){let t;try{t=await kn(e,au,{},12e4)}catch(n){throw Ee(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(rA,"readPlan");async function mB(){let e=de(),t=ol({route:null}),n=Rm(),r=await nA(t,n);if(!r)throw new Error("hermre\
tro did not answer on this Hermes.");let{status:o,answered:i}=r,l=o.profile?.studio??{},c=!!(o.profile?.is_studio||l.exists&&l.ours&&l.installed),d=c?i.profile===ke?i:await Jd(ke,t):null;if(c&&!d)throw new Error(
"The hermretro profile cannot be reached right now.");let u=d??i,p=await rA(u),f=!c&&!!l.exists;if(d&&!p.parts.profile?.ours){let v=await nA(t,n,[ke]);if(!v)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");d=null,f=!0,{status:o,answered:i}=v,u=i,p=await rA(u)}let h=o.plugin?.installed_in??null,g=h?.linked?null:h?.profile??null,x=g?await Jd(g,t):null;if(g&&
!x)throw new Error(`The ${g} profile, where hermretro is installed, cannot be reached right now.`);let y=x?await kn(x,au,{},12e4).then(v=>!!v?.ok,()=>!1):!1,b=d?null:f?fB:pB,S=!!h?.linked||h?.profile===
ke;return{owner:e,here:t,ambient:n,target:u,studio:d,install:x,root:o.plugin?.root,version:o.plugin?.version??null,parts:p.parts,locked:{chats:b,profile:b??(S?"hermretro is installed here":p.parts.profile?.
holds?"Holds your games":typeof F.deleteProfile!="function"?"Update Hermes to delete it":y?null:`Turn hermretro on in ${g??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}
s(mB,"readContext");function Xd(e){let t=We(),[n,r]=R(()=>{let S=Xk(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[o,i]=R(Yd),[l,c]=R(!1),[d,u]=R(""),p=n.context??null,f=Nm(p?.parts),h=Jk(o,
p?.locked,f);_(()=>{if(n.phase!=="loading")return;let S=!0;return mB().then(v=>S&&r({phase:"choose",context:v}),v=>S&&r({phase:"failed",error:String(v?.message??v)})),()=>{S=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";_(()=>{if(!g||n.version)return;let S=n.summary?.install;S&&kn(S,Ct,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(A=>({...A,version:v.plugin.version})),()=>{})},
[g]);let x=s(async()=>{let S=Bm(h.choices);r(A=>({...A,phase:"running",steps:S,step:0})),_n(!0);let v;try{v=await Zk({ctx:e,choices:h.choices,...p,onStep:s(A=>r(k=>({...k,step:A})),"onStep")})}finally{
_n(!1),h.choices.toolchain==="delete"&&(xl(),t.resetQueries({queryKey:To}))}r(A=>({...A,phase:"done",summary:v}))},"run"),y=s(()=>{n.phase!=="running"&&(Mm(e),i(Yd),u(""),r({phase:"closed"}))},"close"),
b=s(async()=>{c(!0);try{let S=n.summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(S&&ol({route:null})!==S||v&&Rm()!==v)throw new Error("Hermes is on another connection now.");
let A=de(),k=await Jd(v,S);if(!k)throw new Error("The gateway is unavailable.");let w=await Yt(k);if(w.length)throw new Error(Wn(w,"restart"));let E=await Pm(k);if(E)throw new Error(E);if(A!==de())throw new Error(
"The active Hermes profile changed.");await F.restartGateway()===!0&&Mm(e)}catch(S){F.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");
return{...n,offered:f,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:u,choose:s((S,v)=>{u(""),i(A=>({...A,[S]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Yd).
map(S=>[S,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:s(
()=>{x()},"run"),canRestart:typeof F.restartGateway=="function",restarting:l,restart:s(()=>{b()},"restart")}}s(Xd,"useReset");function oA({ctx:e}){let t=Xd(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Hd}),a(Pp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(Fm,{title:"Factory reset",action:a(U,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Qd,{reset:t})]})}s(oA,"SettingsPage");var sA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var iA={hermes:sA};var lA="background",Zd=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],aA=ye(null);function hB(e){let t=ze(e,lA);return Zd.some(n=>n.id===t)?t:Zd[0].id}s(hB,"storedLook");function eu(e){
let t=re(aA)??hB(e),n=Le(r=>{e.storage.set(lA,r),aA.set(r)},[]);return[t,n]}s(eu,"useLook");var tu=new Map($d.map(e=>[e.id,e]));function gB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),f=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),f.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{f.disconnect(),c?.disconnect()}},
"observeLayout")}}s(gB,"browserEnv");function cA({background:e,shown:t}){let n=D(null);return ce(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:gB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(cA,"BackgroundSlot");var bB=1230;function dA({id:e}){let t=D(null),[n,r]=R(0);return ce(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/bB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(cA,{background:tu.get(e),shown:!0})})})}s(dA,"BackgroundPreview");function uA({ctx:e}){let[t]=eu(e),[n,r]=R(Ju),o=t==="blank"?null:n,[i,l]=R([]);ce(
()=>{let d=s(()=>r(Ju()),"update");return d(),Qg(d)},[]),o&&!tu.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&tu.has(o)&&!i.includes(o)?[...i,
o]:i;return ce(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(cA,{background:tu.get(d),shown:d===o},d))}s(uA,"BackgroundLayer");var xB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function sl({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(sl,"row");function gn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...sl({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(gn,"choiceR\
ow");function il({on:e,set:t,...n}){return gn({...n,choices:xB,current:e,choose:t})}s(il,"toggleRow");function It({run:e,...t}){return{...sl(t),open:e??null}}s(It,"actionRow");function Ao({screen:e,...t}){
return{...sl(t),screen:e}}s(Ao,"screenRow");function Kn(e){return sl(e)}s(Kn,"infoRow");function pA({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?gn(
{...c,choices:o,current:i,choose:l}):{};return{...sl(c),title:n,picked:e,pick:t,verb:r,change:d}}s(pA,"itemRow");function xs({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=We(),d=i?.[t],u=s(async p=>{let f=await ve(ul,{key:t,value:p}).catch(h=>({ok:!1,error:nt(h,"change this sett\
ing")}));if(!f?.ok){F.notify({kind:"error",message:f?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...f.settings}),c.invalidateQueries({queryKey:ln})},"set");return r?
il({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?Kn({id:t,label:n,gap:o}):il({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(xs,"useHermesSetting");var yB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function vB(e){let t=ar(e)?[]:lr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Io("")},...t]}s(vB,"efforts");function wB({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=Bl(e),l=r.flatMap(c=>c.models.map(d=>pA({id:`${c.slug}:${d}`,label:Es(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(wB,"useModelRows");var kB={title:"Model",useRows:wB};function AB({ctx:e,studio:t}){let[n,r]=Bu(),o=Bl(e),i=xs({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[gn({id:"start",label:"Start with",choices:yB,current:n,choose:r}),Ao({id:"model",label:"Model",value:o.pick.model?Es(o.pick.
model):"",screen:kB}),o.effortOpen?gn({id:"effort",label:"Effort",choices:vB(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):Kn({id:"effort",label:"Effort"}),o.fastOffered&&il({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(AB,"useGameRows");var fA={id:"game",label:"Game",useRows:AB};var Im="HermRetro Recorder",SB="https://github.com/HermRetro/hermretro-recorder",mA={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},_m={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function hA(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),l=D(null),
c=D(!1);async function d(u,p){let f=l.current;if(!(c.current||!f)){c.current=!0,r(!0);try{let h=await lt(f,Nh,{action:u,reviewed:p},18e4);if(f!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&F.notify({kind:"success",message:"Recorder verified."})}catch(h){f===l.current&&rt(f)&&(u==="status"&&t({state:"unreleased"}),F.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,f===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=pt();if(!u){t({state:"unreleased"});return}return l.current={owner:de(),revision:ut.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(hA,"useRecorder");function EB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=hA(),[l,c]=R(!1),d=t?.release&&_m[t.state],u=t?.installed?.version??t?.release?.version,p=s(x=>{c(x),o("prepare")},"ask"),f=l?"Uninstall":r&&_m[r.state],h=l?r?.installed:r?.release,g=f&&h&&a(
Yo,{title:`${f} ${Im} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":f,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&Kn({id:"\
version",label:"Version",value:u}),Kn({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),Kn({id:"status",label:"Status",value:mA[t?.state]??"…"}),d&&It({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&It({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&It({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),It({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(SB)},"run")})],dialog:g}}s(EB,"useRecorderRows");var CB={title:Im,useRows:EB};function KB(){let{plan:e}=hA(),t=e?.release&&_m[e.state]||
mA[e?.state]||"…";return{rows:[Ao({id:"recorder",label:Im,value:t,screen:CB})]}}s(KB,"useRows");var gA={id:"external",label:"External",useRows:KB};var NB=["loading","choose","confirm"];function Dm(e){_(()=>{e&&F.notify({kind:"error",message:e})},[e])}s(Dm,"useNotifyError");function RB(){let e=Qo({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&rt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=ha(n?t:null);Dm(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>Kn({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let f=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(Kn({id:"providers",label:"Connected providers",value:f}))}return{start:u.length,
rows:[...u,It({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),It({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(RB,"useProvidersRows");var BB={title:"Provider\
s",useRows:RB};function MB(){let e=Qo({checks:!1});return Dm(e.error),{rows:[],below:a(ua,{binding:e.binding.current})}}s(MB,"useImageRows");var PB={title:"Image generation",useRows:MB};function TB({reset:e}){
let t=s(()=>Vd(e)&&e.run(),"go");return a(Yo,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Vd(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(TB,"TypeReset");function _B({studio:e,back:t}){let{reset:n}=e,r=D(n),o=D(!1);
return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>NB.includes(r.current.phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>gn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:Tm,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),It({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),It({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(TB,{reset:n})}}s(_B,"useResetRows");var IB={title:"Re\
set",useRows:_B};function DB({removal:e}){return a(Yo,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:sc})})}s(DB,"RemoveDialog");function OB({studio:e}){let t=Qo({checks:!1}),n=D(null),r=ic({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return Dm(t.error),{rows:[Kn({id:"version",label:"Version",value:e.
status?.plugin?.version??""}),i&&Ao({id:"providers",label:"Model providers",gap:!0,screen:BB}),i&&Ao({id:"images",label:"Image generation",screen:PB}),It({id:"tools",label:"Game tools",value:l?"Repair":
o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),gr(o)&&It({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),
i&&It({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),Ao({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:IB})],dialog:r.state===
"confirm"&&a(DB,{removal:r})}}s(OB,"useStudioRows");var bA={id:"studio",label:"Studio",useRows:OB};var GB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],LB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],FB=$r.map(e=>({id:e,label:Il(e)}));async function zB(e){let t=await Lt(Mh).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){F.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await un(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(zB,"openSkinsFolder");function UB({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(UB,"SkinArt");function jB({ctx:e,studio:t}){let[n,r]=Vi(e),o=we({queryKey:[$,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(zn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=dn(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[gn({id:"view",label:"View",choices:GB,current:n.view,choose:s(d=>r({view:d}),"choose")}),gn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),gn({id:"scale",label:"Scale",choices:FB,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),gn({id:"panel",label:"Playtest panel",choices:LB,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),It({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{zB(e)},"run")})],beside:a(UB,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(jB,"usePlayerRows");var qB={id:"player",label:"Player",useRows:jB};function WB({ctx:e}){let[t,n]=eu(e);return{rows:[gn({id:"background",label:"Background",choices:Zd,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(dA,{id:t},t)})}}s(WB,"useLookRows");var $B={id:"look",label:"Look",useRows:WB};function HB({ctx:e,studio:t}){
let n=t.deviceSetup,r=da(t.status?.deps?.device_cli);return{rows:[xs({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),It({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),It({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(wn.quickstart)},"run")})],dialog:n.dialog}}s(HB,"useChromaticRows");var YB={id:"chromat\
ic",label:"Chromatic",useRows:HB};function VB({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[xs({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),xs({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")}),xs({studio:e,setting:"flag_discover",label:"Discover",forcedOn:t("discover")})]}}s(VB,"useLabsR\
ows");var QB={id:"labs",label:"Labs",useRows:VB},xA=[fA,qB,$B,YB,gA,bA,QB];var JB=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function vA(e,t=!1,n=!1){return JB.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(vA,"footHints");function XB({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(XB,"Value");var yA=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function wA({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=D(
null);return ce(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:yA(["Enter"," "]),onKeyUp:c===
t?void 0:yA([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(XB,{row:l})]},l.id)])})}s(wA,"OptionRows");var nu=-1;function ZB(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(ZB,"nextTab");function eM({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:f,onRun:h,onHover:g,onLeave:x}){let{rows:y,beside:b,below:S,dialog:v,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((M,z)=>{let P=M.screen?()=>f(M.screen):M.open,B=M.change&&
(T=>{K(z),M.change(T)});return{...M,change:B,open:P&&(()=>{K(z),P(),h()})}}),w=u?o:o==null?A:Math.max(0,k.findIndex(M=>M.id===o)),E=k[w],K=s(M=>{i(u?M:k[M]?.id),c(!0)},"point"),C=s(M=>Math.max(u?nu:0,
Math.min(k.length-1,w+M)),"next"),N=s(M=>C(M)!==w&&K(C(M)),"move");return d.current=(M,z)=>{if(M==="Escape")p();else if(l)if(M==="ArrowUp")N(-1);else if(M==="ArrowDown")N(1);else if(M==="ArrowLeft"||M===
"ArrowRight"){let P=M==="ArrowLeft"?-1:1;w===nu?u(P):E?.change?.(P)}else if(M==="Enter"&&z)(E?.pick??E?.open)?.();else return!1;else return M==="ArrowUp"||M==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,m("div",{className:b?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(wA,{at:l?w:null,onHover:s((M,z)=>{K(M),g(z)},"onHover"),onLeave:s(
M=>{c(!1),x(M)},"onLeave"),onPoint:K,rows:k}),b&&a("div",{className:"cs-opt-aside",children:b}),S]}),a("div",{className:"cs-opt-foot",children:vA(k,!!u,!l).map(([M,z])=>m("span",{children:[a("kbd",{children:M}),
z]},z))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(M=>M.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(eM,"OptionsBody");function tM({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(tM,"Title");function kA({ctx:e,studio:t,
onClose:n,tabs:r=xA}){let[o,i]=R(r[0].id),[l,c]=R(0),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),f=D(null),h=D(null),g=D(!1),x=D(!1),y=D(null),b=r.find(C=>C.id===o),S=d.at(-1);_(()=>{let C=f.current,
N=C.ownerDocument,M=N.activeElement,z=new N.defaultView.MutationObserver(()=>{let P=N.activeElement;(P===N.body||C.contains(P)&&P.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return z.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{z.disconnect(),M?.focus?.({preventScroll:!0})}},[]),_(()=>f.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((C,N)=>{i(C),c(N),A(!1),f.current?.focus?.({preventScroll:!0})},"pick"),A=s(C=>p(N=>({...N,lit:C})),"setLit"),k=s(C=>p(N=>({...N,screens:C(N.screens)})),"setScreens"),w=s(C=>{let N=!g.
current;p(M=>{let z=C(M.screens);return z===M.screens?M:{screens:z,lit:N}})},"turn"),E=S?{at:S.at,onBack:s(()=>w(C=>C.at(-1)?.key===S.key?C.slice(0,-1):C),"onBack"),setAt:s(C=>k(N=>[...N.slice(0,-1),{
...N.at(-1),at:C}]),"setAt"),view:S}:{at:l,onBack:n,onTab:s(C=>v(ZB(r,o,C),nu),"onTab"),setAt:c,view:b};return a("div",{className:"cs-opt",onClick:s(C=>{C.target===C.currentTarget&&n()},"onClick"),children:m(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:s(C=>{y.current=x.current?C.target:null},"onFocus"),onKeyDown:s(C=>{C.stopPropagation(),
g.current=!1,x.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&h.current?.(C.key,C.target===C.currentTarget)&&(A(!0),C.preventDefault(),C.key.startsWith("Arrow")&&f.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(C=>{C.target.closest(".cs-opt-dlg-slot")||Ap(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{x.current=!0},"onPointerDown"),ref:f,role:"dialog",tabIndex:-1,children:[
a(tM,{screens:d}),a(eM,{...E,bar:S?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===nu?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",
{"aria-selected":C.id===o,onClick:s(()=>v(C.id,0),"onClick"),role:"tab",type:"button",children:C.label},C.id))}),ctx:e,keys:h,lit:u,onHover:s(C=>{let N=f.current?.querySelector("button:focus");N&&!C.contains(
N)&&f.current.focus({preventScroll:!0})},"onHover"),onLeave:s(C=>{let N=C.ownerDocument.activeElement;N===y.current&&C.contains(N)&&f.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>f.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(C=>w(N=>[...N,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:A,studio:t},S?d.map(C=>C.title).join("/"):o)]})})}s(kA,"OptionsMenu");function AA({open:e,
onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(O,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(AA,"SettingsButton");function Om({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=D(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
f=u.current?.getBoundingClientRect();p&&p.left<f.left?u.current.scrollLeft-=f.left-p.left:p&&p.right>f.right&&(u.current.scrollLeft+=p.right-f.right)},[d]),m("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[m("div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Ot,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:m("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(O,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:f,Badge:h})=>m("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[f,h?a(h,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[i,!i&&c?a(bp,{update:c}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:m("span",{children:[a(O,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(AA,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(Om,"StudioNav");function SA({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:m(U,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(O,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(st,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(st,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(Mn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ee(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ee(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(Mn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(U,{onClick:s(()=>F.navigate(Co),"onClic\
k"),size:"sm",variant:"default",children:[a(O,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(kg,{command:Vm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(SA,"NotRunning");function nM(e,t){let n=ze(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(nM,"storedTab");function rM({page:e,shell:t}){let[n,r]=R(()=>nM(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Be(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(rM,"TabbedPage");function Gm({page:e,shell:t}){return Array.isArray(e.tabs)?a(rM,{page:e,shell:t}):a(e.Page,{shell:t})}
s(Gm,"PageView");var oM=["failed","running","done"];function EA({reset:e}){return oM.includes(e.phase)&&[a("style",{children:Hd},"style"),a(Qd,{reset:e},"dialog")]}s(EA,"ResetRun");var CA=s(e=>[ln[1],To[1]].includes(e.queryKey[1]),"backendQuery");async function KA(e,t,n){if(!n())return;let r=de(),o=_h({rescan:!0}),i=s(()=>mt()===o,"current");if(await e.invalidateQueries({queryKey:[
$],predicate:CA,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&an(r,c.route,
d)&&vl(r,c),"routeCurrent");e.prefetchQuery(pu(l.data)),Wu(e,c,u)}e.invalidateQueries({queryKey:[$],predicate:s(c=>!CA(c)&&c.queryKey[1]!=="player","predicate")})}}s(KA,"refreshStudio");function Lm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?Tu():null}}s(Lm,"pageVisit");function NA({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=Tp(e),o=r.workspace,i=Su(o,r.awaiting),l=fe(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Hh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Ls.Provider,{value:c.backend==="ok",children:a(kl.Provider,{value:c.canOpenPlayer,children:a(sM,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(NA,"StudioPage");function sM({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=We(),[l,c]=R(()=>{let Te=ze(e,"page","build");return Lm(Sm(Te)?Te:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:f,gateway:h,isCurrentGateway:g,status:x,statusKey:y}=n,b=x.isFetching||f.isFetching,S=u==="ok",v=Dp({backend:u,doctor:f,status:x}),A=mt(),k=S?x.data.via_profile??null:null,w=S?!k&&
!!x.data.profile?.is_studio:null;ce(()=>{w!==null&&Dh(A,w)},[A,w]);let E=D(null);(E.current===null||x.data&&!x.isFetching)&&(E.current=X1(x.data));let K=Vk(E.current),C=K.find(Te=>Te.id===d)??K[0],N=C.
id,M=fe(()=>N===d&&l.workspace===t.workspace?l:Lm(N,l.visit+1,t.workspace),[N,d,l,t.workspace]);ce(()=>{S&&M!==l&&c(Te=>Te===l?M:Te)},[S,M,l]);let{buildSelection:z,buildPending:P,buildPlayer:B,visit:T}=M,
G=Le(Te=>{c(ot=>ot.page==="build"&&ot.visit===T?Te(ot):ot)},[T]),L=Le(Te=>{G(ot=>ot.buildSelection===Te?ot:{...ot,buildSelection:Te})},[G]),I=s(Te=>{G(ot=>({...ot,buildPending:Te(ot.buildPending)}))},
"changeBuildPending"),j=!!x.data?.hardware_enabled,W=S&&(!!(f.data||f.verified)||f.isError),[q,ae]=R(null),V=D(null),Q=!!q&&q.session===o.data?.session&&q.installation===o.data.installation&&q.owner===
o.binding?.owner&&q.revision===o.binding.revision,oe=Jo(o.data)&&(!o.buildReady||Q)||Q&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{q&&(!Q||!oe)&&ae(null)},[q,Q,oe]);
let te=oe||o.state!=="ready"&&!o.buildReady&&!o.reconciling,Z=Q?"emulator":"build",he=v.find(Te=>Te.id==="toolchain"),pe=S&&he?.state==="todo",H=o.state==="ready"&&S,Y=Bp({ctx:e,enabled:H,polling:H&&pe}),
ne=kp({ctx:e,installing:Y.starting||Y.busy,installError:Y.updateBlock,confirmInstallIdle:Y.confirmIdle,running:H,status:x}),ge=Do(S?Lt:null);Gp({doctor:f,install:Y,setPolling:r,studioActive:H,toolchainStep:he});
let _e=s((Te,ot=null)=>{if(!K.some(Fr=>Fr.id===Te))return;let So=s(()=>{c(Fr=>Te===Fr.page&&ot===null?Fr:Lm(Te,Fr.visit+1,t.workspace,ot)),Be(e,"page",Te)},"visitPage");B&&(Te!==d||ot!==null)?B.leave(
So):So()},"go"),Pe=D(_e);Pe.current=_e,_(()=>Yh((Te,ot)=>Pe.current(Te,ot)),[]);let ee=D(null);ce(()=>{if(!o.arrived)return;let Te="buildHandoff:"+o.data.installation,ot=o.data.session;ee.current===Te+
ot||ze(e,Te)===ot||(ee.current=Te+ot,Be(e,Vr(t,"buildSelected"),"new"),Be(e,Te,ot),Pe.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let me=s(()=>KA(i,x,g),"refresh"),le=Mu(
{backend:u,canOpenPlayer:p,status:x,statusKey:y,page:N,buildPlayer:B}),{pageLive:ue,frameRef:be,readMetadata:$e,retainingBuild:et,actionsReady:Fe,canUseBackend:De,canHandoff:se,canMovePlayer:Ke}=le,[je,
Ce]=R(!1),Ye=String(re(yn).id),ht=!te&&je,xe=Xd(e),at=ro(e,{options:!0,softwareOnly:!0,visible:ht}),Se=Vu({...le,returning:o.returning,canOpenPlayer:p,ctx:e,gated:te,go:_e,isCurrentGateway:g,optionsOpen:je,
page:N,running:S}),ie=et||!S&&Se.playerVisible,Je={ambientStudio:!!w,draftFocus:V,preparing:oe?o.data:null,setupModel:o.setupModel,ctx:oe||N==="build"?t:e,page:N,go:_e,refresh:me,refreshing:b,backend:u,
doctor:f,gateway:h,status:x,viaProfile:k,install:Y,pluginUpdate:ne,hardwareOn:j,buildSelection:z,buildPending:P,buildPlayer:B,retainingBuild:et,changeBuildPending:I,selectBuild:L,games:Se.shelf,gameList:Se.
gameList,libraryError:Se.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[$,"games"]})},"gamesChanged"),play:Se.play,player:{game:Se.game,gameError:Se.gameError,query:Se.player,focused:Se.
bridge.focused,rebuilt:Se.rebuilt,capturesOpen:Se.capturesOpen,ask:Se.ask,fullScreen:s(()=>{Se.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Se.setDismissed(Se.currentBuild),
"later"),reload:s(()=>Se.setEmu(Te=>({id:Se.game.id,reload:Te.reload+1})),"reload"),refresh:s(()=>{me(),Se.setEmu(Te=>({id:Te.id,reload:Te.reload+1}))},"refresh"),toggleCaptures:s(()=>Se.setCapturesOpen(
Te=>!Te),"toggleCaptures")}},Ze=!te&&(S||ie),Me=fe(()=>({key:le.playerTarget,actionsReady:Fe,canUseBackend:De}),[le.playerTarget,Fe,De]),Xe=S?null:a(SA,{backend:u,gateway:h,onRefresh:me,refreshing:b,status:x},
"off"),qe=Ze?a(mr.Provider,{value:Me,children:a(Gm,{page:C,shell:Je},N==="build"?N+t.workspace:N)},"page"):oe?Q?a(Sp,{flow:o,ctx:e},o.data.session):a(Gm,{page:Sm("build"),shell:Je},"draft"):te?a(Mp,{flow:o,
ctx:e},"first-run"):Xe,Ge=oe?Q?"flush":"build":te?"cs-fr-pad":Ze?C.pad??null:null,bn=H&&W&&!te?v.find(Te=>!Te.complete):null,Si=Ze&&C.OverPlayer?a(C.OverPlayer,{shell:Je},"over"):null,Ei=Se.showPlayerStage||
Se.frameKey?ue?a(Tn,{ctx:e,frameKey:Se.frameKey,frameRef:be,game:Se.game,gameError:Se.gameError,onLoad:Se.onFrameLoad,player:Se.player,ready:Se.bridge.frame.ready,stageRef:Se.stageRef,visible:Se.playerVisible,
over:Si},"player"):Se.onEmulator?a(fr,{onBring:s(()=>Ft("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${ht?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:m("div",{className:"cs-page","data-page":oe?Z:N,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-hermes":`\
url("${iA.hermes}")`,"--cs-cart":ge?`url("${ge.cart}")`:void 0},children:[a(Sd,{},"style"),!te&&a(vp,{update:ne},"update-dialog"),a(EA,{reset:xe},"reset-run"),oe?a(Om,{pages:K.filter(Te=>["build","gam\
es","emulator"].includes(Te.id)),nav:{page:Z},progress:a(tc,{flow:o,onBuild:Q?()=>ae(null):null},o.data.operation),onGo:s(Te=>ae(Te==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):te?null:a(Om,{nav:{page:N,playing:!!(Ei&&Se.game&&Se.player.data?.url)},onGo:s(Te=>{Ce(!1),_e(Te)},"onGo"),onRefresh:me,progress:o.
buildReady?a(tc,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!je&&f.verified&&f.refetch(),Ce(Te=>!Te)},"toggle"),menu:je?a(kA,{ctx:t,onClose:s(()=>Ce(!1),"onClose"),studio:{games:Se.gameList,
read:$e,ready:Fe,scope:le.metadataScope,status:x.data,statusKey:y,reset:xe,deviceSetup:at}},Ye):null},pages:K,update:ne,viaProfile:k},"nav"),m("div",{className:Ge?`cs-pad ${Ge}`:"cs-pad",inert:ht||void 0,
children:[a(uA,{ctx:e},"background"),bn?a(Op,{step:bn},"repair"):null,a(sf.Provider,{value:E.current,children:qe}),te?null:Ei,!te&&Ge&&se&&Se.selected&&C.BelowPlayer?a(C.BelowPlayer,{shell:Je,canMovePlayer:Ke},
"side"):null,!te&&ie?Xe:null,Ge?null:a(Ag,{ctx:e},"foot")]},"pad")]})})}s(sM,"StudioContents");var Oae={id:$,name:"hermretro",register(e){$h(e),Qk(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(oA,{ctx:e}),"render")}),e.registerMany([{id:"page",area:Um,data:{
path:ys},render:s(()=>a(NA,{ctx:e}),"render")},{id:"nav",area:Wm,order:60,data:{codicon:"game",label:"HermRetro",path:ys}},{id:"open",area:zm,data:{id:`${$}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>F.navigate(ys),"run")}}])}};export{Oae as default};
