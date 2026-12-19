/**
 * hermretro — Hermes Desktop half. GENERATED FILE, do not edit.
 * Source: page/ (one folder per page). Rebuild: node tools/bundle/bundle.mjs
 * Minified ESM (functions and classes keep their names); imports only @hermes/plugin-sdk, react and react/jsx-runtime.
 * Shows provider logos from art/providers/, asked of the backend and not embedded: each belongs to its company, is
 * used only to name its provider and is not covered by the MIT licence; its source is in page/shared/art/providers/index.js.
 * build: esbuild 0.28.2
 * sources: sha256 e76d8f2710082ae0aa431ec500559845c24ab1786f347c0d3494ab60595debd7
 * body: sha256 9378412614428260ecd1fad0d25329e13d02cecb7522a3010f115f4e2b5ca5ca
 */
var IA=Object.defineProperty;var s=(e,t)=>IA(e,"name",{value:t,configurable:!0});import{atom as xe,Button as j,Codicon as O,CopyButton as cl,Dialog as vt,DialogContent as wt,DialogFooter as Dt,DialogHeader as gt,DialogTitle as bt,host as z,Input as dl,ListRow as zm,MessageTextContent as Mi,
PALETTE_AREA as Um,randomUuid as nr,ROUTES_AREA as jm,SandboxedFrame as qm,ScrollArea as hM,SegmentedControl as Wm,SIDEBAR_NAV_AREA as $m,Tip as Ot,ToolsetConfigPanel as Hm,useQuery as ve,useQueryClient as qe,
useTheme as Ym,useValue as re}from"@hermes/plugin-sdk";import{createContext as Bt,createElement as bM,memo as jr,useCallback as Ge,useContext as tt,useEffect as _,useId as ul,useLayoutEffect as ce,useMemo as fe,
useRef as I,useState as R,useSyncExternalStore as Vm}from"react";import{Fragment as Ye,jsx as a,jsxs as m}from"react/jsx-runtime";var H="hermretro",ks="/hermretro",Mt="demo",Ko={id:Mt,title:"Hello Color",kind:"gbdk",note:"ModRetro example"},we="hermretro",Qm=`hermes plugins enable ${H}`,Jm=`/settings?tab=plugins&agent=${H}&profi\
le=${we}`,No=`/capabilities?tab=plugins&plugin=${H}`,Re="HermRetro";function qr(e="accounts",t=we,n){let r=new URLSearchParams({panel:"settings",full:"1",tab:"agent:providers",agentProfile:t,pview:e});
return n&&n!=="local"&&r.set("connection",n),"/settings?"+r}s(qr,"providerSettings");function DA(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown page event "${r}": declare it in the owning page's index.js (events: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`page event "${r}" is declared by both ${e.get(r).owner} and ${o}: one page owns each event`);e.set(r,{owner:o,doc:i})},declared:s(()=>new Map(e),"declared"),on(r,o){n(r);let i=t.
get(r)??new Set;return t.set(r,i),i.add(o),()=>i.delete(o)},emit(r,o){n(r);for(let i of[...t.get(r)??[]])try{i(o)}catch(l){console.error(`[hermretro] a listener of "${r}" failed:`,l)}}}}s(DA,"createEv\
ents");var Pi=DA(),As=s((e,t)=>Pi.on(e,t),"on"),rr=s((e,t)=>Pi.emit(e,t),"emit");function xn(){let e;function t(n){for(let r of n.splice(0))try{r()}catch{}}return s(t,"stopAll"),(n,r)=>{let o=e,i=[];e=
i,o&&t(o);let l=s(()=>e===i,"active");return n.onDispose?.(()=>{l()&&(e=null,t(i),r?.())}),{active:l,add(c){typeof c=="function"&&i.push(c)}}}}s(xn,"createRegistration");var ke=Object.freeze({asset:`plugin.${H}.asset`,asset_info:`plugin.${H}.asset_info`,asset_restore:`plugin.${H}.asset_restore`,assets:`plugin.${H}.assets`,benchmark:`plugin.${H}.benchmark`,benchmark_batch_delete:`\
plugin.${H}.benchmark_batch_delete`,benchmark_compare:`plugin.${H}.benchmark_compare`,benchmark_cover:`plugin.${H}.benchmark_cover`,benchmark_export:`plugin.${H}.benchmark_export`,benchmark_keep:`plug\
in.${H}.benchmark_keep`,benchmark_lineup_delete:`plugin.${H}.benchmark_lineup_delete`,benchmark_lineup_save:`plugin.${H}.benchmark_lineup_save`,benchmark_play:`plugin.${H}.benchmark_play`,benchmark_prompt_delete:`\
plugin.${H}.benchmark_prompt_delete`,benchmark_prompt_save:`plugin.${H}.benchmark_prompt_save`,benchmark_rate:`plugin.${H}.benchmark_rate`,benchmark_run:`plugin.${H}.benchmark_run`,benchmark_run_start:`\
plugin.${H}.benchmark_run_start`,benchmark_run_stop:`plugin.${H}.benchmark_run_stop`,benchmark_runs:`plugin.${H}.benchmark_runs`,benchmark_setup_save:`plugin.${H}.benchmark_setup_save`,benchmark_timeline:`\
plugin.${H}.benchmark_timeline`,benchmark_transcript:`plugin.${H}.benchmark_transcript`,build:`plugin.${H}.build`,build_restore:`plugin.${H}.build_restore`,builds:`plugin.${H}.builds`,capture_image:`p\
lugin.${H}.capture_image`,captures:`plugin.${H}.captures`,device_install:`plugin.${H}.device_install`,device_software:`plugin.${H}.device_software`,doctor:`plugin.${H}.doctor`,first_run:`plugin.${H}.f\
irst_run`,game_build_status:`plugin.${H}.game_build_status`,game_check_updates:`plugin.${H}.game_check_updates`,game_contributions:`plugin.${H}.game_contributions`,game_delete:`plugin.${H}.game_delete`,
game_go_back:`plugin.${H}.game_go_back`,game_image:`plugin.${H}.game_image`,game_inspect:`plugin.${H}.game_inspect`,game_install:`plugin.${H}.game_install`,game_jobs:`plugin.${H}.game_jobs`,game_share:`\
plugin.${H}.game_share`,game_share_setup:`plugin.${H}.game_share_setup`,game_thumb:`plugin.${H}.game_thumb`,game_update:`plugin.${H}.game_update`,game_updates:`plugin.${H}.game_updates`,games:`plugin.${H}\
.games`,install:`plugin.${H}.install`,page_art:`plugin.${H}.page_art`,player:`plugin.${H}.player`,plugin_setting:`plugin.${H}.plugin_setting`,presentations:`plugin.${H}.presentations`,recorder:`plugin\
.${H}.recorder`,releases:`plugin.${H}.releases`,remove_tools:`plugin.${H}.remove_tools`,reset:`plugin.${H}.reset`,reset_plan:`plugin.${H}.reset_plan`,skins_folder:`plugin.${H}.skins_folder`,status:`pl\
ugin.${H}.status`,studio_profile:`plugin.${H}.studio_profile`}),Xm=ke.asset,Zm=ke.asset_info,eh=ke.asset_restore,th=ke.assets,nh=ke.benchmark,rh=ke.benchmark_batch_delete,oh=ke.benchmark_compare,sh=ke.
benchmark_cover,ih=ke.benchmark_export,ah=ke.benchmark_keep,lh=ke.benchmark_lineup_delete,ch=ke.benchmark_lineup_save,dh=ke.benchmark_play,uh=ke.benchmark_prompt_delete,ph=ke.benchmark_prompt_save,fh=ke.
benchmark_rate,mh=ke.benchmark_run,pl=ke.benchmark_run_start,hh=ke.benchmark_run_stop,gh=ke.benchmark_runs,bh=ke.benchmark_setup_save,xh=ke.benchmark_timeline,ou=ke.benchmark_transcript,su=ke.build,yh=ke.
build_restore,vh=ke.builds,wh=ke.capture_image,kh=ke.captures,Ss=ke.device_install,iu=ke.device_software,Ti=ke.doctor,Fn=ke.first_run,Ah=ke.game_build_status,Sh=ke.game_check_updates,Ro=ke.game_contributions,
_i=ke.game_delete,Es=ke.game_go_back,Eh=ke.game_image,or=ke.game_inspect,Gt=ke.game_install,au=ke.game_jobs,Bo=ke.game_share,sr=ke.game_share_setup,Ch=ke.game_thumb,Ii=ke.game_update,SM=ke.game_updates,
Kh=ke.games,Nn=ke.install,Nh=ke.page_art,zn=ke.player,fl=ke.plugin_setting,ml=ke.presentations,Rh=ke.recorder,Bh=ke.releases,Di=ke.remove_tools,Mh=ke.reset,lu=ke.reset_plan,Ph=ke.skins_folder,Ct=ke.status,
hl=ke.studio_profile;var OA=xn(),Mo,GA=0,gl,ut=xe(0),Po=xe(0),Cs=new Map,ir=new Map;function Th(e=null,t=0,n=!1){return{selection:e,scannedAt:t,ambientStudio:n,scan:null,adoption:null}}s(Th,"newDiscovery");function Ks(){try{
return z.state.profile?.get?.()??null}catch{return null}}s(Ks,"activeProfile");var sn=s(()=>z.activeConnectionId?.()??z.state.connectionId?.get()??null,"ambientConnection");function de(){let e=sn(),t=Ks();
if(Mo?.connectionId!==e||Mo?.profile!==t){let n=Mo,r=JSON.stringify([e,t]);if(n){let o=n.discovery.selection;n.connectionId&&o?.route?.connectionId===n.connectionId?Cs.set(n.key,o):Cs.delete(n.key)}Mo=
{connectionId:e,profile:t,key:r,id:++GA,stamp:Symbol(),discovery:Th(Cs.get(r))},n&&gl?.(n)}return Mo}s(de,"routingVisit");var yn={get:de,listen(e){let t=z.state.connectionId?.listen?.(e),n=z.state.profile?.
listen?.(e);return()=>{t?.(),n?.()}}};function _h(e,t){gl=t;let n=OA(e,()=>{let r=Mo;Mo=void 0,gl=void 0,Cs.clear();for(let{pending:o}of ir.values())for(let i of o)i();ir.clear(),r&&t(r)});n.add(z.state.
connectionId?.listen?.(de)),n.add(z.state.profile?.listen?.(de))}s(_h,"watchRouting");var mt=s(()=>de().discovery,"currentRouting");function Ih({owner:e=de(),rescan:t=!1}={}){if(e!==de())return null;let{
ambientStudio:n,scannedAt:r}=e.discovery;return e.discovery=Th(null,t?0:r,n),gl?.(e),e.discovery}s(Ih,"forgetRoute");var cu=s((e,t)=>JSON.stringify([e??"local",t]),"routeKey"),bl=s((e,t)=>cu(t?.connectionId??
e.connectionId,ct(t)??e.profile),"targetRouteKey"),xl=s((e,t)=>(ir.get(e)?.deletedAt??0)>t,"deletedAfter"),an=s((e,t,n=0)=>!xl(bl(e,t),n),"routeStillPresent");async function Oi(e,t,n={},r,o=ut.get()){
let i=bl(e,t),l=s(()=>!xl(i,o),"stillPresent");if(!l())return{stillPresent:l,revision:o};let c=ir.get(i)??{deletedAt:0,pending:new Set};ir.set(i,c);let{promise:d,resolve:u}=Promise.withResolvers();c.pending.
add(u);let p;try{let f={...n,sync:!1},h=xt(t,Ct,f,r);p=await Promise.race([h,d])}catch(f){if(l())throw f}finally{c.pending.delete(u),!c.deletedAt&&!c.pending.size&&ir.get(i)===c&&ir.delete(i)}return{data:p,
stillPresent:l,revision:o}}s(Oi,"readRouteStatus");function xt(e,t,n,r,o){return e?o!==void 0?z.requestProfile(e,t,n,r,o):r===void 0?z.requestProfile(e,t,n):z.requestProfile(e,t,n,r):r===void 0?z.request(
t,n):z.request(t,n,r)}s(xt,"requestRoute");function Dh(e,t){let n=de(),r=cu(t?.connectionId??e.connectionId,ct(t)??we),o=ir.get(r)??{deletedAt:0,pending:new Set};o.deletedAt=ut.get()+1,ir.set(r,o);let i=s(
(c,d)=>c?.route&&cu(c.route.connectionId??d,c.profile)===r,"matches");for(let[c,d]of Cs)i(d)&&Cs.delete(c);let l=n.discovery;i(l.selection,n.connectionId)&&(l.selection=null),l.scannedAt=0;for(let c of o.
pending)c();ut.set(o.deletedAt)}s(Dh,"forgetDeletedStudio");var Un=class extends Error{static{s(this,"StudioProfileMissing")}constructor(){super("The hermretro profile is not set up. Open HermRetro to\
 repair it."),this.code="STUDIO_PROFILE_MISSING"}};function Oh(e,t){let n=!!t;e.ambientStudio!==n&&(e.ambientStudio=n,Po.set(Po.get()+1))}s(Oh,"setAmbientStudio");function pt(){let{selection:e,ambientStudio:t}=mt();
return e?.profile===we?e:t||Ks()===we?{route:null,profile:null}:null}s(pt,"studioTarget");var Pt=s(()=>pt()?.route?.connectionId??sn(),"studioConnection"),Gh=3e4;function ct(e){return typeof e=="strin\
g"?e:e?.targetProfile??e?.profile??null}s(ct,"routeProfile");async function LA(e,t){if(typeof z.profileRoutes!="function"||typeof z.requestProfile!="function")return[];let n=await z.profileRoutes().catch(
()=>[])??[];if(!t())return[];let r=s(o=>+(ct(o)===we)*2+ +(!!e.connectionId&&o?.connectionId===e.connectionId),"rank");return[...n].sort((o,i)=>r(i)-r(o))}s(LA,"profileRoutes");async function*Lh(e,t,n){
let r=ut.get(),o=new Set;for(;t();){let i=ut.get(),l=await LA(e,t),c=n?l.filter(d=>ct(d)===we):l.filter(d=>(d?.profile??ct(d))!==e.profile||e.connectionId&&d?.connectionId&&d.connectionId!==e.connectionId);
for(let d of c){if(!t())return;let u=bl(e,d);if(!o.has(u)){o.add(u);try{let{data:p,stillPresent:f}=await Oi(e,d,{},void 0,r),h=n?p?.ok&&p.profile?.is_studio:p&&typeof p=="object"&&"ok"in p;f()&&h&&(yield{
data:p,route:d,profile:ct(d),stillPresent:f,revision:r})}catch{}if(n&&!xl(u,r))return}}if(!c.some(d=>xl(bl(e,d),i)))return}}s(Lh,"probeRoutes");async function du(e){let{value:t}=await e.next();if(!t)return null;
let n;return{...t,resume:s(()=>n??=du(e),"resume")}}s(du,"nextCandidate");function Fh(e,t){return du(Lh(e,t,!1))}s(Fh,"findRoute");function zh(e,t){return du(Lh(e,t,!0))}s(zh,"readStudioRoute");var yl=xe(0),vl=s(()=>yl.set(yl.get()+1),"toolsChanged"),To=15e4;function _o(e){let t=e?.data;return!!(t?.state==="ready"&&t.studio_route&&t.completed&&t.profile_state==="owned"&&t.session&&t.installation&&
t.snapshot&&t.operation&&(!e.route||ct(e.route)===we))}s(_o,"verifiedStudio");function Uh(e){if(!_o(e))return null;let{owner:t,route:n,revision:r,data:o}=e,i=n?we:null,l=n?.connectionId??t.connectionId,
c=s(d=>t===de()&&r===ut.get()&&d===mt(),"current");return{key:JSON.stringify([t.id,r,i,l,o.installation,o.session,o.snapshot,o.operation]),operation:o.operation,profile:i,scope:JSON.stringify([l,i??t.
profile]),current:c,request:s((d,u)=>xt(n,d,u),"request"),async status(d,u){if(!c(d))return null;let p=await Oi(t,n,{sync:!1},void 0,r);if(!u()||!c(d)||!p.stillPresent())return null;if(!p.data?.ok)return p;
if(!p.data.profile?.is_studio)throw new Error("Reconnect to the current studio.");d.selection=n?{route:n,profile:i}:null;let f={route:n,profile:i??t.profile,connectionId:l};return{...p,data:{...p.data,
via_profile:i,doctorTarget:f}}}}}s(Uh,"returningStudio");var Sl=Bt(()=>!0);function Ee(e){let t=String(e?.message??e??""),n=e?.code===-32601||/-32601|unknown method|method not found/i.test(t);return{message:t,notLoaded:n}}s(Ee,"describeRequestError");var jh=xe(
null);function Wh(e,t){return e?{route:e,profile:t,connectionId:e.connectionId??null}:{route:null,profile:Ks(),connectionId:sn()}}s(Wh,"backendTarget");async function uu(e,t,n,r,o=null,i=null){let l=Wh(
o,i);return t===Ct?{...await Oi(e,o,n,r),profile:i,target:l}:{data:await xt(o,t,n,r),profile:i,target:l}}s(uu,"requestBackend");function Zt(e,t={},n){let r=de(),o=r.discovery;return $h(r,o,()=>mt()===
o,e,t,n)}s(Zt,"callBackend");function qh(e,t){let n=t.then(r=>(!r&&e.scan===n&&(e.scan=null),r));e.scan=n}s(qh,"keepFallbackProbe");async function FA(e,t,n,r){for(;!t.selection?.route&&n();){if(!t.scan){
if(Date.now()-t.scannedAt<Gh)return;t.scannedAt=Date.now(),qh(t,Fh(e,()=>mt()===t))}let o=t.scan,i=await o;if(!n()||!i||!t.scan)return;if(t.scan===o){if(!i.stillPresent()){qh(t,i.resume());continue}t.
selection===r&&(t.scan=null,t.selection={route:i.route,profile:i.profile});return}}}s(FA,"discoverFallback");async function $h(e,t,n,r,o,i){let l=t.selection;if(l?.profile===we)try{return await uu(e,r,
o,i,l.route,l.profile)}catch(d){if(!Ee(d).notLoaded||!n()||t.selection!==l)throw d;t.selection=null}let c=t.selection;try{let d=await uu(e,r,o,i);return n()&&d.stillPresent?.()!==!1&&(t.selection===c&&
(t.selection=null),r===Ct&&d.data?.ok&&!t.selection?.route&&(t.scan=null)),d}catch(d){if(!Ee(d).notLoaded||!n()||!t.selection?.route&&(await FA(e,t,n,c),!n()))throw d;let u=t.selection;if(!u?.route)throw d;
try{return await uu(e,r,o,i,u.route,u.profile)}catch(p){throw Ee(p).notLoaded&&n()&&t.selection===u&&(t.selection=null),p}}}s($h,"callDiscoveredBackend");async function zA(e,t,n){let{data:r,profile:o,
target:i,stillPresent:l,revision:c}=await $h(e,t,n,Ct,{});if(!n())return null;if(l()&&r?.ok&&r.profile&&!r.profile.is_studio&&r.profile.studio?.installed&&t.selection?.profile!==we){let u=t.adoption??=
{first:zh(e,()=>mt()===t),waiters:0};u.waiters++;let p;try{for(p=await u.first;n()&&p&&!p.stillPresent();)p=await p.resume()}finally{u.waiters--,u.waiters===0&&(t.adoption=null)}if(!n())return null;if(p?.
stillPresent()&&(t.selection?.profile!==we&&(t.scan=null,t.selection={route:p.route,profile:we}),t.selection.route===p.route))return{data:{...p.data,via_profile:we,doctorTarget:Wh(p.route,we)},stillPresent:p.
stillPresent,revision:p.revision}}let d=o?{...r,via_profile:o}:r;return{data:d?.ok?{...d,doctorTarget:i}:d,stillPresent:l,revision:c}}s(zA,"fetchStatus");var ln=[H,"status"],Io=[H,"doctor"],UA=xn(),wl;
function pu(e,t){return!t?.doctorTarget||an(e,t.doctorTarget.route,t.routeRevision)}s(pu,"statusTargetPresent");function kl(e,t){let n=e.discovery.selection;return n?.route?!!t.route&&t.profile===n.profile&&
(t.connectionId??e.connectionId)===(n.route.connectionId??e.connectionId):!t.route&&t.profile===e.profile&&t.connectionId===e.connectionId}s(kl,"statusMatchesSelection");function Hh(e){_h(e,n=>{wl?.cancelQueries(
{queryKey:ln,predicate:s(({queryKey:r})=>r[3]===n.profile&&r[4]===n.connectionId,"predicate")})}),UA(e,()=>{wl=void 0}).add(ut.listen(()=>{wl?.invalidateQueries({queryKey:ln,predicate:s(({queryKey:n,state:r})=>!pu(
{profile:n[3],connectionId:n[4]},r?.data),"predicate")},{cancelRefetch:!1})}))}s(Hh,"startBackend");function Al({client:e,queryKey:t,signal:n}){n.aborted||e.cancelQueries({queryKey:t,exact:!0})}s(Al,"\
cancelQuery");async function jA(e,t,n,r){let o=de();if(o.profile!==t||o.connectionId!==n)return Al(e),null;let i=o.discovery,l=e.client.getQueryCache?.().find?.({queryKey:e.queryKey,exact:!0}),c=l?.promise,
d=s(()=>mt()===i&&(!c||l.promise===c&&l.state.fetchStatus==="fetching"),"current");for(;d();){let u=r?await r.status(i,d):await zA(o,i,d);if(!d()||!u)return null;if(u.stillPresent())return u.data?.ok?
(i.ambientStudio=!(u.data.via_profile??null)&&!!u.data.profile?.is_studio,{...u.data,routeVisit:o.stamp,routeRevision:u.revision}):u.data}return null}s(jA,"fetchStatusForQuery");async function Do(e,t,n){
if(!t())return Al(e),null;try{let r=await n();return t()?r:null}finally{t()||Al(e)}}s(Do,"fetchWhileCurrent");async function qA(e,t){if(e?.route)return z.requestProfile(e.route,Ti,{},6e4);if(!e)throw new Error(
"The toolchain profile is unavailable.");return Do(t,()=>e.profile===Ks()&&e.connectionId===sn(),()=>z.request(Ti,{},6e4))}s(qA,"fetchDoctor");function fu(e,t=Ks()){let n=e?.doctorTarget;return{queryKey:[
...Io,n?.profile??e?.via_profile??e?.profile?.name??t,n?.connectionId??null,e?.deps?.toolchain_root,e?.deps?.engine_root,e?.engine?.identity],queryFn:s(r=>qA(n,r),"queryFn"),staleTime:s(r=>r.state.status===
"success"&&r.state.data?.ok&&r.state.data.missing_required?.length===0?6e4:0,"staleTime"),retry:!1}}s(fu,"doctorQueryOptions");function WA(e,t,n,r){let o=s(({state:l})=>Math.max(l.dataUpdatedAt,l.errorUpdatedAt),
"settled"),i=e.getQueryCache().findAll({queryKey:ln}).filter(({queryKey:l})=>l[3]===t&&l[4]===n&&l[5]===r?.key).sort((l,c)=>o(c)-o(l))[0]?.state;return i?.status==="success"&&i.data?.ok?i.data:void 0}
s(WA,"lastStatus");function Yh({fast:e,pollDoctor:t,enabled:n=!0,checkTools:r=!0,returning:o,awaiting:i}){let l=qe();_(()=>{wl=l},[l]);let c=re(z.state.gateway);re(z.state.connectionId??jh),re(z.state.
profile??jh),re(ut);let d=de(),{connectionId:u,profile:p}=d,f=re(z.state.focusedSessionId),h=c==="open",g=s(()=>d===de(),"isCurrentGateway"),x=[...ln,f??null,p,u];o&&x.push(o.key);let y=ve({queryKey:x,
queryFn:s(M=>jA(M,p,u,o),"queryFn"),enabled:n&&h,refetchInterval:s(M=>e?4e3:o&&M.state?.data?.ok&&!M.state.error?To:3e4,"refetchInterval"),staleTime:2e3,placeholderData:s(()=>WA(l,p,u,o),"placeholderD\
ata"),retry:!1}),b=y.data,S=!!b?.ok,v=b?.doctorTarget,A=s(()=>g()&&n&&h&&S&&!y.isError&&pu(d,b)&&(!v||kl(d,v)&&(b.routeVisit===d.stamp||!!v.route)),"canOpenPlayer"),k=!!(v&&pu(d,b)&&(v.route||v.connectionId===
u&&v.profile===p)),w=o&&k&&S&&!y.isError&&!b.restart_needed&&b.engine?.present&&b.engine.verified&&b.engine.identity?o.operation:null,E=fu(y.data,p),N=l.getQueryState?.(E.queryKey),C=N?.status==="erro\
r"||N?.data&&(!N.data.ok||N.data.missing_required?.length!==0),P={...ve({...E,enabled:n&&r&&(!w||t||!!C)&&h&&S&&!y.isError&&k,refetchInterval:t?8e3:!1,refetchOnReconnect:!1,refetchOnWindowFocus:!1}),verified:w},
U="checking";return h?i?U="checking":y.isError?U=Ee(y.error).notLoaded?"unavailable":"failed":y.data&&!y.data.ok?U="error":S&&(!o||k&&kl(d,v))&&(U="ok"):U="offline",{backend:U,canOpenPlayer:A,connected:h,
doctor:P,gateway:c,isCurrentGateway:g,status:y,statusKey:x}}s(Yh,"useBackend");async function Lt(e,t={},n){let r=mt().selection?.route;return xt(r,e,t,n)}s(Lt,"callStudio");function El(e,t){let n=de();
return r=>n!==de()||!t()?(Al(r),null):Lt(zn,{id:e},3e4)}s(El,"studioPlayerRequest");async function mu(e=Lt,{catalog:t=!1}={}){let n=await e(Kh,t?{summary:!0,catalog:!0}:{summary:!0});if(n?.ok!==!0||!Array.
isArray(n.games))throw new Error(n?.error||"The games list could not be read.");return n}s(mu,"readGamesShelf");async function ye(e,t={},n,r){let o=pt();if(!o)throw new Un;return xt(o.route,e,t,n,r)}s(
ye,"callStudioOnly");function nt(e,t){let{message:n,notLoaded:r}=Ee(e);return r?`This hermretro backend cannot ${t} yet. Update the plugin in the profile it runs in.`:n||"Unknown error"}s(nt,"studioEr\
ror");function Fe(e,t,n=null){try{return e.storage.get(t,n)}catch{return n}}s(Fe,"stored");function Me(e,t,n){try{return e.storage.set(t,n),!0}catch{return!1}}s(Me,"remember");var Gi=null;function Vh(e){return Gi=e,()=>{Gi===e&&(Gi=null)}}s(Vh,"lendGo");async function gu(e,t){try{return await z.composer.insertText(e,t,{mode:"block"})===!0}catch{return!1}}s(gu,"insertText");
async function $A(e,t,n,r){let o=s(i=>new Promise(l=>e.setTimeout(l,i)),"sleep");for(let i of[150,250,400,600,900]){if(await o(i),!r())return!1;if(await gu(t,n))return!0}return!1}s($A,"insertWhenMount\
ed");var hu=s(()=>z.notify({kind:"success",message:"Prompt added to the composer"}),"promptAdded");async function HA(e,t,{fresh:n=!1,target:r=pt(),canUseBackend:o=s(()=>!0,"canUseBackend")}={}){if(!o())
return;if(!r){let c=await e.os.writeClipboard(t).catch(()=>!1);z.notify({kind:"warning",message:`The hermretro profile is not set up yet, so no chat can use this prompt. Open HermRetro to set up the s\
tudio${c?"; the prompt is copied":""}.`});return}let i=r.profile;if(!i&&!n){if(await gu(null,t)){hu();return}if(!o())return;let c=z.state.focusedSessionId.get();if(c&&await gu(c,t)){hu();return}}if(!o())
return;if(typeof z.newChat=="function")try{if(await(i?z.newChat(r.chatRoute??i):z.newChat()),await $A(e,"new",t,o)){hu();return}}catch{}if(!o())return;let l=await e.os.writeClipboard(t).catch(()=>!1);
z.notify(l?{kind:"info",message:"Prompt copied — paste it into a chat to use it."}:{kind:"warning",message:"Could not reach a chat composer or the clipboard. Copy the prompt from the page."})}s(HA,"\
sendPromptToChat");var jt=s(e=>!!e&&e.id!==Mt&&e.source!==!0,"chatless");function en(e,t,n=null,r=()=>!0){if(r()){if(t.id===Mt)return n?HA(e,n,{fresh:!0,canUseBackend:r}):void 0;if(!jt(t)){if(n&&rr("g\
ames.chatPromptRequested",{game:t,prompt:n}),Gi){Gi("build",t.id);return}Me(e,"page","build")&&Me(e,"buildSelected",t.id),z.navigate(ks)}}}s(en,"openGameChat");var ar=[["none","Off","No extra thinking"],["minimal","Minimal","Fastest. Fine for small tweaks"],["low","Low","Quick edits: text, colours, timing"],["medium","Medium","Most changes"],["high","High","\
New mechanics, tricky bugs"],["xhigh","X-high","Big features, whole levels"],["max","Max","Slowest, uses the most of your plan"]],lr=s(e=>e?e.reasoning===!1:!1,"fixedEffort");function cr(e){let t=e?.reasoning_efforts??
e?.supported_efforts;return(t?.includes("ultra")?[...ar,["ultra","Ultra","Maximum reasoning"]]:ar).filter(([r])=>r==="none"?e?.can_disable_reasoning!==!1:!Array.isArray(t)||t.includes(r))}s(cr,"effort\
Levels");var Oo=s(e=>ar.find(([t])=>t===e)?.[1]??(e==="ultra"?"Ultra":e||"Default"),"effortLabel");function kt(e){let t=String(e??"").split("/").pop(),n=[];t=t.replace(/\[(\d+)m\]$/i,(i,l)=>(n.push(`${l}\
M`),"")),t=t.replace(/-(\d+)k$/i,(i,l)=>(n.push(`${l}K`),"")),t=t.replace(/-\d{8}$/,"");let r=[];for(let i of t.split("-").filter(Boolean)){let l=r[r.length-1];/^\d+$/.test(i)&&l&&/\d$/.test(l)?r[r.length-
1]=`${l}.${i}`:r.push(i)}return{name:r.map(i=>/^gpt$/i.test(i)?"GPT":/^[a-z]/.test(i)?i[0].toUpperCase()+i.slice(1):i).join(" ").replace(/^GPT (\d)/,"GPT-$1")||String(e??""),tags:n}}s(kt,"modelName");
var Ns=s(e=>{let{name:t,tags:n}=kt(e);return[t,...n].join(" ")},"modelTitle"),bu=s(e=>(String(e??"?").replace(/[^A-Za-z0-9]/g,"")[0]??"?").toUpperCase(),"providerMark");function Wr(e){let t=e.map(r=>String(
r.name??r.slug??"?").replace(/[^A-Za-z0-9]/g,"")),n=t.map(r=>(r[0]??"?").toUpperCase());return new Map(e.map((r,o)=>[r.slug,n.filter(i=>i===n[o]).length>1?n[o]+(t[o][1]??"").toLowerCase():n[o]]))}s(Wr,
"providerMarks");var YA={nous:{name:"Nous Research",light:"nous.png",dark:"nous-dark.png",source:"https://nousresearch.com/ (its header badge, the girl’s head only, as the owner asked: black, white on dark)"},fireworks:{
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
tps://router.com/"},upstage:{name:"Upstage",light:"upstage.png",dark:"upstage.png",source:"https://www.upstage.ai/resources/brand-resource-center"}},VA={nous:["nous"],fireworks:["fireworks","fireworks\
-ai","fw"],openrouter:["openrouter"],novita:["novita","novita-ai","novitaai"],lmstudio:["lmstudio"],anthropic:["anthropic"],claude:["claude-subscription-directsdk-experimental"],openai:["openai","open\
ai-api","openai-codex"],qwen:["alibaba","qwen-oauth"],xai:["xai","xai-oauth"],xiaomimimo:["xiaomi"],tencentcloud:["tencent-tokenhub","tencent-tokenplan"],nvidia:["nvidia"],huggingface:["huggingface"],
gemini:["gemini"],vertexai:["vertex"],deepseek:["deepseek"],zai:["zai"],kimi:["kimi-coding","kimi-coding-cn"],stepfun:["stepfun"],minimax:["minimax","minimax-cn","minimax-oauth"],ollama:["ollama-cloud"],
arcee:["arcee"],gmi:["gmi"],kilocode:["kilocode"],opencode:["opencode-go","opencode-zen"],bedrock:["bedrock"],azurefoundry:["azure-foundry"],vercel:["ai-gateway"],actual:["actual"],alibabacloud:["alib\
aba-cloud-cn","alibaba-cn","alibaba-coding-cn","alibaba-coding-plan","alibaba-coding-plan-cn","alibaba-token-plan","alibaba-token-plan-cn","dashscope-cn","dashscope-coding-cn","dashscope-token-plan","\
dashscope-token-plan-cn"],commandcode:["commandcode","commandcode-anthropic","commandcode-chat","commandcode-claude"],deepinfra:["deep-infra","deepinfra","deepinfra-ai"],meta:["meta","meta-ai","model-\
api","msl","muse","muse-spark"],nebius:["nebius","nebius-tf","nebius-token-factory","nebius-tokenfactory","token-factory","tokenfactory"],ramp:["ramp","ramp-router","router","router.com"],upstage:["so\
lar","upstage"]},QA=new Map(Object.entries(VA).flatMap(([e,t])=>t.map(n=>[n,e]))),Qh=s(e=>YA[QA.get(String(e??"").toLowerCase())]??null,"providerBrand");var JA=[`${H}-session`,"page-art"];function Go(e=null){let{data:t}=ve({queryKey:JA,queryFn:s(()=>e(Nh,{},3e4).catch(()=>null),"queryFn"),enabled:!!e,staleTime:1/0,gcTime:1/0,refetchOnMount:!1,refetchOnWindowFocus:!1,
refetchOnReconnect:!1,retry:!1});return t?.ok?t:null}s(Go,"usePageArt");function Jh(e){let t=Go()?.logos,n=Qh(e),r=t?.[n?.light],o=t?.[n?.dark];return r&&o?{...n,light:r,dark:o}:null}s(Jh,"useProvider\
Logo");function cn({slug:e,letters:t,className:n,fallback:r}){let o=Jh(e),i=Ym().renderedMode==="dark";return o?a("span",{"aria-hidden":!0,className:`${n} cs-b-logo${o.plate===(i?"dark":"light")?" plate":""}`,
"data-brand":o.name,children:a("img",{alt:"",draggable:!1,src:i?o.dark:o.light})}):r??a("span",{"aria-hidden":!0,className:n,children:t})}s(cn,"ProviderMark");var Lo="*starred",dr=s((e,t)=>`${e}:${t}`,"starKey");function Xh(e,t,n,r){return fe(()=>{let o=s((l,c)=>({model:c,provider:l.slug,providerName:l.name,caps:l.capabilities?.[c]??null}),"row");if(n)return e.
map(l=>({name:l.name,rows:l.models.filter(c=>c.toLowerCase().includes(n)||kt(c).name.toLowerCase().includes(n)).map(c=>o(l,c))})).filter(l=>l.rows.length);if(t===Lo)return[{name:null,rows:e.flatMap(l=>l.
models.filter(c=>r.has(dr(l.slug,c))).map(c=>o(l,c)))}];let i=e.find(l=>l.slug===t);return i?[{name:null,rows:i.models.map(l=>o(i,l))}]:[]},[e,t,n,r])}s(Xh,"useModelRows");function Zh({providers:e,marks:t,
tab:n,onTab:r,onConnect:o}){let i=s((l,c,d,u={})=>m("button",{"aria-label":c,"aria-pressed":n===l,className:`cs-b-mp-tile${u.className?` ${u.className}`:""}`,onClick:s(()=>r(l),"onClick"),title:c,type:"\
button",children:[d,a("span",{className:"cs-sr cs-b-mp-pname",children:c})]},l),"tile");return m("div",{"aria-label":"Providers",className:"cs-b-mp-rail",role:"group",children:[i(Lo,"Starred",a(O,{name:"\
star-full",size:14}),{className:"cs-b-mp-starred"}),a("span",{"aria-hidden":!0,className:"cs-b-mp-sep"}),...e.map(l=>i(l.slug,l.name,a(cn,{className:"cs-b-mp-pmark",letters:t.get(l.slug),slug:l.slug}),
{className:"cs-b-mp-prov"})),a("span",{className:"cs-grow"}),o?a("button",{"aria-label":"Connect another provider",className:"cs-b-mp-tile",onClick:o,title:"Connect another provider",type:"button",children:a(
O,{name:"add",size:14})}):null]})}s(Zh,"ProviderRail");function XA({row:e,mark:t,on:n,many:r,closed:o,starred:i,withProvider:l,onChoose:c,onStar:d}){let u=kt(e.model);return m("div",{className:`cs-b-m\
p-item${n?" on":""}${i?" starred":""}`,children:[m("button",{"aria-selected":n,className:"cs-b-mp-row",disabled:o,onClick:s(()=>c(e),"onClick"),role:"option",title:`${e.model} · ${e.providerName}`,type:"\
button",children:[r?a("span",{"aria-hidden":!0,className:"cs-b-mp-tick",children:n?a(O,{name:"check",size:11}):null}):null,a(cn,{className:"cs-b-mp-glyph",letters:t,slug:e.provider}),l?m("span",{className:"\
cs-b-mp-label two",children:[a("span",{children:u.name}),a("small",{className:"cs-b-mp-from",children:e.providerName})]}):a("span",{className:"cs-b-mp-label",children:u.name}),...u.tags.map(p=>a("span",
{className:"cs-b-mp-tag",children:p},p)),n&&!r?a("span",{className:"cs-b-mp-check",children:a(O,{name:"check",size:12})}):null]}),a("button",{"aria-label":i?`Unstar ${u.name}`:`Star ${u.name}`,"aria-p\
ressed":i,className:"cs-b-mp-star",onClick:s(()=>d(e),"onClick"),title:i?"Unstar":"Star",type:"button",children:a(O,{name:i?"star-full":"star-empty",size:12})})]})}s(XA,"ModelRow");function eg({groups:e,
marks:t,head:n,search:r,query:o,setQuery:i,placeholder:l,picked:c,many:d=!1,full:u=!1,stars:p,onChoose:f,onStar:h,empty:g,withProvider:x}){let y=e[0]?.rows[0];return m("div",{className:"cs-b-mp-models",
children:[m("label",{className:"cs-b-mp-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search models",onChange:s(b=>i(b.target.value),"onChange"),onKeyDown:s(b=>{b.key==="Ente\
r"&&y&&!(u&&!c(y))&&(b.preventDefault(),f(y))},"onKeyDown"),placeholder:l,ref:r,value:o})]}),n?a("div",{className:"cs-b-mp-head",children:n}):null,a("div",{"aria-multiselectable":d||void 0,className:"\
cs-b-mp-list",role:"listbox",children:e.some(b=>b.rows.length)?e.flatMap(b=>[b.name?a("div",{className:"cs-b-mp-group",children:b.name},`g:${b.name}`):null,...b.rows.map(S=>a(XA,{closed:u&&!c(S),many:d,
mark:t.get(S.provider),on:c(S),onChoose:f,onStar:h,row:S,starred:p.has(dr(S.provider,S.model)),withProvider:x},dr(S.provider,S.model)))]):a("p",{className:"cs-faint",children:g})})]})}s(eg,"ModelList");
var Rs=s(e=>()=>{e(),z.navigate?.(qr("accounts",void 0,Pt()))},"connectProvider");function Li(e){let[t,n]=R(()=>{let o=Fe(e,"buildModelStars",[]);return new Set(Array.isArray(o)?o:[])});return[t,s(o=>{let i=new Set(t);i.has(o)?i.delete(o):i.add(o),n(i),Me(e,"buildModelStars",[...i])},
"toggle")]}s(Li,"useModelStars");function Fi(e,t,n=null){let[r,o]=R(null),[i,l]=R(""),c=r===Lo||e.find(f=>f.slug===r)?r:n??e[0]?.slug??null,d=i.trim().toLowerCase(),u=Xh(e,c,d,t);return{activeTab:c,groups:u,
needle:d,openTab:s(f=>{o(f),l("")},"openTab"),query:i,setQuery:l}}s(Fi,"useModelBrowse");function ZA({activeTab:e,needle:t},n,r,o){if(t)return null;if(e===Lo)return[a("b",{children:"Starred"},"b"),r||
!o?null:a("span",{children:`· ${o}`},"n")];if(!n)return null;let i=n.total_models??n.models.length;return[a("b",{title:n.name,children:n.name},"b"),a("span",{children:r?`· ${i}`:`· ${i} ${i===1?"mo\
del":"models"}`},"n")]}s(ZA,"listHead");function eS({activeTab:e,needle:t},n,r,o){return t?"No model matches.":e===Lo?n:r?"Could not list the models.":o?"No provider is connected.":"Loading…"}s(eS,"\
listEmpty");function zi({browse:e,providers:t,marks:n,stars:r,onStar:o,search:i,picked:l,onChoose:c,onConnect:d,starredNote:u=null,starredEmpty:p,failed:f,known:h,narrow:g=!1,many:x=!1,full:y=!1}){let{
activeTab:b,groups:S,needle:v,openTab:A,query:k,setQuery:w}=e,E=t.find(N=>N.slug===b)??null;return[a(Zh,{marks:n,onConnect:d,onTab:A,providers:t,tab:v?null:b},"rail"),a(eg,{empty:eS(e,p,f,h),full:y,groups:S,
head:ZA(e,E,g,u),many:x,marks:n,onChoose:c,onStar:s(N=>o(dr(N.provider,N.model)),"onStar"),picked:l,placeholder:"Search models",query:k,search:i,setQuery:w,stars:r,withProvider:!v&&b===Lo},"list")]}s(
zi,"ModelBrowser");var tg=5e3,ng="modelCatalogs",tS=4,xu=new Map,yu=null,Ui=s(e=>Array.isArray(e?.models)?e.models:[],"listed"),Cl=s(e=>Array.isArray(e?.providers)?e.providers:[],"rows"),vu=s((e,t)=>Cl(e).find(n=>n?.slug===
t.slug),"rowOf");function wu(e){yu=e??null,xu.clear()}s(wu,"keepCatalogs");function rg(){let e=Fe(yu,ng);return Array.isArray(e)?e.filter(Array.isArray):[]}s(rg,"saved");var og=s(e=>xu.get(e)??{providers:rg().
find(([t])=>t===e)?.[1]},"settledOn");function sg(e,t){let n=Ui(e),r=Ui(t);if(n.every(i=>r.includes(i)))return t;let o=[...n,...r.filter(i=>!n.includes(i))];return{...t,models:o,capabilities:{...e.capabilities,
...t.capabilities},total_models:Math.max(t.total_models??0,o.length),partial:t.total_models>r.length}}s(sg,"keepListed");function nS(e,t){let n=og(e),r=Cl(t).map(o=>o.total_models>Ui(o).length?sg(vu(n,
o),o):o).map(({slug:o,models:i,capabilities:l})=>({slug:o,models:i,capabilities:l}));xu.set(e,{providers:r}),Me(yu,ng,[...rg().filter(([o])=>o!==e).slice(1-tS),[e,r]])}s(nS,"settle");var rS=s((e,t)=>Cl(
t).length?{...t,providers:t.providers.map(n=>sg(vu(e,n),n))}:t,"keepModels"),oS=s((e,t)=>Cl(t).some(n=>Ui(vu(e,n)).some(r=>!Ui(n).includes(r))),"leavesOut");function ji(e,t,n,r,o=()=>!0){return{queryKey:t,
queryFn:s(async()=>{let i=e.getQueryCache().find?.({queryKey:t,exact:!0}),l=i?.promise,c=n(),d=Date.now(),u=e.getQueryData(t),p=u&&u.source===c?u:{answer:og(c),since:null},f=await r(),h=p.since!==null,
g=h&&d-p.since<tg;return h&&!g&&!oS(p.first,f)?(i?.promise===l&&o()&&nS(c,f),{answer:f,source:c,since:null}):{answer:rS(p.answer,f),latest:f,source:c,since:g?p.since:Date.now(),first:g?p.first:h?null:
f}},"queryFn"),refetchInterval:s(i=>i.state.status==="success"&&i.state.data.since!==null?tg:!1,"refetchInterval"),select:s(i=>i.answer,"select")}}s(ji,"catalogRead");var Kl=new Set(["openai-codex","openai-api"]),$r=s((e,t)=>Kl.has(e)&&t?.fast===!0,"hasFastMode"),Bs=s((e,t)=>({model:t.model,provider:t.provider,...e&&!$r(t.provider,t.caps)?{fast:!1}:{}}),"modelChoic\
e");function Nl(e,t){let n=e.find(i=>i.slug===t);if(n||!t?.startsWith("custom:"))return n;let r=e.find(i=>i.is_user_defined&&"custom:"+i.slug===t);if(r)return r;let o=e.filter(i=>i.is_user_defined&&i.aliases?.
includes(t));return o.length===1?o[0]:null}s(Nl,"confirmedProvider");function ku(e,t){if(!t?.model||!t.provider||t.provider==="auto")return!1;let n=Nl(e?.providers??[],t.provider);return n?.authenticated&&
n.models?.includes(t.model)}s(ku,"allowedDraft");function Au(e,t){if(!pt()||!e?.latest()||e.owner!==de()||e.source!==Pt()||e.revision!==ut.get()||e.studio!==Po.get()||!ku(e,t))throw new Error("Choose \
an available studio model.")}s(Au,"requireDraftRoute");function qi(e,t){let n=I(t);n.current=t,_(()=>{if(!e)return;let r=s(()=>{document.visibilityState!=="hidden"&&n.current()},"refreshVisible");return window.addEventListener("focus",r),document.addEventListener(
"visibilitychange",r),()=>{window.removeEventListener("focus",r),document.removeEventListener("visibilitychange",r)}},[e])}s(qi,"useModelReturn");var Su=0,ig=xe(0);function Eu(e,t){let n=fe(()=>xe(++Su),
[e,t]);return qi(!0,()=>n.set(++Su)),ce(()=>()=>n.set(++Su),[n]),n}s(Eu,"useDraftCatalogVisit");function Fo(e,t=!0,n=ig){let r=re(yn),o=re(z.state.gateway),i=re(ut),l=re(Po),c=pt(),d=Pt(),u=qe(),p=re(
n),f=[H,"models",d,e??"profile",r.id,i,l,p],h=t&&o==="open"&&!!c,g=s(()=>n.get()===p&&Pt()===d&&de()===r&&ut.get()===i&&Po.get()===l,"current"),x=ji(u,f,()=>d,()=>ye("model.options",e?{session_id:e}:{},
3e4,{spawnPriority:"foreground"}),g),y=s(A=>Do(A,g,x.queryFn),"queryFn"),b=ve({...x,select:e?x.select:A=>A.latest??A.answer,queryFn:y,enabled:h,staleTime:5*6e4,refetchOnWindowFocus:!1,retry:1});qi(h&&
n===ig,()=>b.refetch?.({cancelRefetch:!1}));let S=u.getQueryState?.(f)?.dataUpdateCount,v=fe(()=>{if(e)return b.data;if(b.isError||b.isPending||!b.data||!c)return null;let A=s((w,E)=>({...w,owner:r,revision:i,
studio:l,source:d,latest:s(()=>{if(!g())return!1;let N=u.getQueryState?.(f);return!u.getQueryState||N?.status==="success"&&N.fetchStatus==="idle"&&!N.isInvalidated&&N.dataUpdateCount===E},"latest")}),
"proof"),k=s(async()=>{if(!g()||(await u.cancelQueries({queryKey:f,exact:!0}),!g()))return null;await u.fetchQuery({queryKey:f,queryFn:y,staleTime:0,retry:!1});let w=u.getQueryState(f);return!g()||!w?.
data?null:A(w.data.latest??w.data.answer,w.dataUpdateCount)},"afterInstall");return{...A(b.data,S),afterInstall:k}},[e,b.data,b.isError,b.isPending,c,r,i,l,d,S,n,p]);return{...b,data:v}}s(Fo,"useModel\
Options");var lg="buildModel",Cu=xe({saves:0,unsaved:null});function Rl(e){let t=Fe(e,lg);return t&&typeof t=="object"?t:{}}s(Rl,"savedDraftModel");function Bl(e,t){Cu.set({saves:Cu.get().saves+1,unsaved:Me(e,lg,
t)?null:t})}s(Bl,"saveDraftModel");var sS=s((e,t)=>!e||!lr(e)&&cr(e).some(([n])=>n===t),"effortAllowed");function ag({effort:e,...t},n){return e&&sS(n,e)?{...t,effort:e}:t}s(ag,"withEffort");var zo=s(
e=>Array.isArray(e?.providers)?e.providers.filter(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length):[],"signedInProviders"),Wi=s((e,t)=>e.find(n=>n.slug===t)??(t?.startsWith("custom:")?e.
find(n=>n.is_user_defined&&`custom:${n.slug}`===t)??e.find(n=>n.aliases?.includes(t)):null)??null,"sessionProvider"),Ku=s((e,t,n)=>Wi(e,t)?.capabilities?.[n]??null,"modelCaps"),$i=s((e,t)=>!!(e.model&&
e.provider)&&!t.isPending,"effortReady");function Ml(e,t){let{unsaved:n}=re(Cu),r=Fo(null,t,e.modelVisit),o=n??Rl(e),i=o.provider||o.model?o:r.data,l=ku(r.data,i)?i:null,c=zo(r.data),d=Ku(c,l?.provider,
l?.model),u=ag({...l!==o?{}:o,model:l?.model,provider:l?.provider},d);return[u,s(f=>{(f.effort??"")!==(u.effort??"")&&!$i(f,r)||Bl(e,ag(f,Ku(c,f.provider,f.model)))},"update"),r]}s(Ml,"useDraftPick");
function Pl(e){let[t,n,r]=Ml(e,!0),o=fe(()=>zo(r.data),[r.data]),i=Wi(o,t.provider)?.slug??t.provider,l=Ku(o,t.provider,t.model);return{pick:t,providers:o,slug:i,caps:l,fastOffered:$r(i,l),effortOpen:$i(
t,r),change:s(c=>n({...t,...c}),"change"),chooseModel:s((c,d)=>n({...t,...Bs(t.fast,{model:d,provider:c.slug,caps:c.capabilities?.[d]??null})}),"chooseModel")}}s(Pl,"useNewChatModel");var cg="buildStartWith",Hr=xe(!1),Nu=null,dg=null;function Ru(e){dg=e}s(Ru,"setStartPlanListener");function Bu(e){Nu=e??null;try{Hr.set(Nu?.storage?.get(cg,null)==="plan")}catch{}}s(Bu,"restoreStartPl\
an");function Mu(){let e=s(t=>{Hr.set(t),Me(Nu,cg,t?"plan":"build"),dg?.(t)},"choose");return[re(Hr),e]}s(Mu,"useStartPlan");async function Hi(e,t){let n=await e(Ah,{id:t,summary:!0});if(n?.ok===!0||n?.code==="NO_GAME")return n;throw new Error(n?.error||"Could not read the game build.")}s(Hi,"readGameBuildStatus");async function ur(e,t){if(!t)return{path:null,failure:"the frame could not be captured"};try{let n=await Lt(wh,{id:e.id,png:t});return n?.path?{path:n.path,failure:null}:{path:null,failure:n?.error||"\
no path returned"}}catch(n){return{path:null,failure:nt(n,"save screenshots")}}}s(ur,"saveCapture");function iS(e,t,n){let r=t.target??{},o=String(r.role??"").replace(/^game-/,""),i=[`In ${e.title}, I\
 marked ${r.name||"part of the screen"}${o?` (${o})`:""}.`];return t.note&&i.push(String(t.note)),r.metadata&&typeof r.metadata=="object"&&Object.keys(r.metadata).length&&i.push(`Details: ${JSON.stringify(
r.metadata).slice(0,800)}`),n&&i.push(`Screenshot: ${n}`),i.join(`
`)}s(iS,"annotationText");async function Yi(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let{path:o,failure:i}=await ur(t,typeof n.image=="string"?n.image:"");r()&&(await en(e,t,iS(t,n,o),r),i&&z.notify(
{kind:"warning",message:`The screenshot was not saved: ${i}`}))}s(Yi,"annotateGame");async function Vi(e,t,n,r=()=>!0){if(!t||jt(t)||!r())return;let o=await n();if(!r())return;let{path:i,failure:l}=await ur(
t,o);if(!r())return;let c=[`Here is what ${t.title} shows right now.`,i?`Screenshot: ${i}`:null].filter(Boolean).join(`
`)+`
`;await en(e,t,c,r),l&&z.notify({kind:"warning",message:`The screenshot was not saved: ${l}`})}s(Vi,"askAboutGame");var qt=xe(null),Ms=new Set,Qi=new Map;function Tl(e,t=()=>{}){let n=[...Ms].map(i=>i()).filter(Boolean),r=s(()=>n.forEach(i=>i.resume()),"resume");if(!n.length){e();return}let o=!0;return Promise.all(
n.map(({kept:i})=>i)).then(i=>{o&&(o=!1,i.every(Boolean)?e():(r(),t()))}),()=>{o&&(o=!1,r())}}s(Tl,"afterSaves");var Ft=s((e,t=()=>{})=>{if(qt.get()!==e&&!Qi.has(e)){let n=s(o=>()=>{Qi.delete(e),o()},
"settled"),r=Tl(n(()=>qt.set(e)),n(t));r&&Qi.set(e,r)}},"claimLive"),vn=s(e=>{Qi.get(e)?.(),Qi.delete(e),qt.get()===e&&qt.set(null)},"releaseLive"),Ps=s((e,t)=>qt.get()===e?Tl(t):t(),"leaveLive");var aS=xe(null),Il="emulatorGame";function ug(e){let t=Fe(e,Il);return typeof t=="string"&&t?t:null}s(ug,"pickedGame");function pg({frameRef:e,target:t,profile:n,selection:r,game:o}){let i=I(null),l=i.
current,c=l&&l.frame===e?.current&&l.target===t&&l.selection===r;return ce(()=>{let d=e?.current;d&&o&&o.id===r.id?i.current={frame:d,target:t,profile:n,selection:r,game:o}:(!d||!c)&&(i.current=null)}),
o??(c&&l.profile!==n?l.game:null)}s(pg,"useMountedGame");function Ji(e,t){let n=t?.route??null,r=n?.connectionId??e.connectionId,o=n?t.profile:e.profile;return{route:n,connection:r,key:JSON.stringify(
[r,o]),viaProfile:n?o:null}}s(Ji,"playerBackend");var _l=s((e,t)=>e.key===t.key&&e.viaProfile===t.viaProfile,"sameMetadataBackend");function Pu({backend:e,canOpenPlayer:t,status:n,statusKey:r,page:o,buildPlayer:i}){
let l=qe(),c=I(null),d=I(!1),u=I(null),p=de(),f=mt().selection,h=Ji(p,f),g=n.data?.routeRevision??0,x=e==="ok",y=x&&t()&&an(p,h.route,g),b=x||e==="checking",S=c.current,v=S&&an(S.owner,S.route,S.revision),
A=v&&S.key===h.key,k=A||v&&S.owner===p&&S.connection===h.connection&&!!S.route!=!!h.route,w=v&&(b&&S.owner===p||(f?.route?A:p.connectionId===S.owner.connectionId&&(S.route||p.profile===S.owner.profile))),
E=y?{...h,owner:p,revision:g,frameKey:k?S.frameKey:JSON.stringify([h.key,g]),token:A?S.token:{}}:(b||e==="failed")&&w?S:null,N=y;ce(()=>(c.current=E,d.current=N,()=>{d.current=!1}),[E,N]);let C=re(qt),
K=C==="page",P=I(null),U=re(i?.mountedGame??aS),M=!N&&!!(E&&K&&P.current),B=!N&&!!(E&&o==="build"&&i&&(U||u.current===i));ce(()=>{u.current=B?i:null},[B,i]);let T=s(()=>!!(E&&p===de()&&c.current?.token===
E.token&&an(E.owner,E.route,E.revision)),"stillCurrent"),G=s(()=>Ji(p,mt().selection).key===E.key,"onServingBackend"),L=I(null);ce(()=>{L.current=()=>d.current&&T()&&t()&&G()});let D=E?.token,q=Ge(()=>!!(D&&
p===de()&&D===c.current?.token&&L.current?.()),[p,D]),$=s(()=>{if(!T()||!_l(E,c.current))return!1;let Y=z.state.focusedSessionId.get()??null,V=l.getQueryData([...ln,Y,p.profile,p.connectionId,...r.slice(
5)]);return V?.routeVisit!==p.stamp||_l(E,Ji(p,V.doctorTarget))},"metadataCurrent");return{liveOwner:C,pageLive:K,frameRef:P,buildFrame:U,retainingEmulator:M,retainingBuild:B,canUseBackend:q,actionsReady:N,
canMovePlayer:s(()=>$()&&_l(E,Ji(p,mt().selection)),"canMovePlayer"),readMetadata:s((Y,V)=>Do(Y,$,()=>V((ne,Z)=>{let ee=Ji(p,mt().selection),he=_l(E,ee)?ee.route:E.route;return xt(he,ne,Z)})),"readMet\
adata"),canHandoff:!!(E&&h.key===E.key),playerTarget:E?.frameKey??"null",gamesProfile:E?.viaProfile??null,metadataScope:E?.key??null}}s(Pu,"usePlayerContinuity");var pr=xe({});function Tu({gameId:e,...t}){pr.set({...pr.get(),[e]:t})}s(Tu,"notePresented");function fg(e=null,t=void 0){let n=xe(Number.isFinite(t)?t:void 0),r=null,o=s(()=>(n.get()==null&&!r&&(r=ye(
ml,{cursorOnly:!0},3e3).then(i=>{n.set(i?.ok&&Number.isFinite(i.now)?i.now:null)}).catch(i=>n.set(Ee(i).notLoaded?-1/0:null)).finally(()=>{r=null})),r),"capture");return{openFor:null,seen:pr.get(),since:n,
capture:o,startedChat:e}}s(fg,"selectionState");async function Dl(e,t){let n=fg(e,t);return await n.capture(),n}s(Dl,"playerSelection");function _u(){let e=xe(fg()),t=xe(null),n=null,r=s(i=>Ps(`build:${t.
get()}`,i),"leave"),o=s((i,l=()=>{})=>{n=null,r(()=>{e.set(i),l()})},"accept");return{state:e,mountedGame:t,accept:o,leave:r,async choose(i){let l=i?Dl():null;if(n=l,l){let c=await l;n===l&&o(c,i)}}}}
s(_u,"createBuildPlayerVisit");var At=Object.freeze({KEY:"key",SNAP:"snap",HOLD:"hold",RELEASE:"release",THEME:"theme",VIEW:"view",PRESS:"press",FINISH:"finish",ANNOTATE:"annotate",MARK_COLOR:"mark-color",MARK_REMOVE:"mark-remove",
MARKS_TAKE:"marks-take",FLUSH:"flush",RESUME:"resume"}),Wt=Object.freeze({LISTENING:"listening",LOG:"log",FOCUS:"focus",KEYS:"keys",SNAP:"snap",NOTE:"annotate",STATE:"state",MARKS:"marks",TAKEN:"marks\
-taken",FLUSHED:"flushed"}),OT=Object.freeze(["full","screen","device"]),GT=Object.freeze(["play","sound","restart","history","screenshot","record-video","annotate"]),Uo=160,Rn=144,mg=850/1440,hg=.621177;var Yr=Object.freeze(["fit",2,3,4]),Ol=s(e=>e==="fit"?"Fit":`${e}×`,"scaleLabel"),lS=s(e=>({width:Uo*e,height:Rn*e}),"screenAt"),cS=s(e=>{let t=Uo*e/hg;return{width:t,height:t/mg}},"deviceAt");function dS(e,t){
let n=1;for(;n<12;){let r=e(n+1);if(r.width>t.width||r.height>t.height)break;n+=1}return n}s(dS,"largestStep");function gg(e,t,n){let r=e==="device"?cS:lS,o=dS(r,n),i=t==="fit"||e==="device"?o:Math.min(
Number(t)||o,o);return{...r(i),step:i,fits:Yr.filter(l=>l==="fit"||l<=o)}}s(gg,"playerSize");var yg="inlinePlayer",bg={view:"screen",scale:"fit",finish:"",panel:!1},Iu=xe(null);function vg(e){let t={...bg,...e&&typeof e=="object"?e:{}};return{view:t.view==="device"?"device":"screen",scale:Yr.
includes(t.scale)?t.scale:"fit",finish:/^[a-z0-9-]{1,40}$/.test(String(t.finish))?t.finish:bg.finish,panel:t.panel===!0}}s(vg,"clean");var xg=s(e=>Iu.get()??vg(e.storage.get(yg,null)),"current");function Xi(e){
let t=re(Iu)??xg(e),n=Ge(r=>{let o=vg({...xg(e),...r});e.storage.set(yg,o),Iu.set(o)},[]);return[t,n]}s(Xi,"usePlayerPrefs");var Gl=new Map,Zi;function uS(e,t){if(typeof IntersectionObserver!="function"){t(!0);return}return Zi??=new IntersectionObserver(n=>{for(let r of n)Gl.get(r.target)?.(r.isIntersecting)}),Gl.set(e,t),Zi.
observe(e),()=>{Gl.delete(e),Zi.unobserve(e),Gl.size||(Zi.disconnect(),Zi=null)}}s(uS,"observe");function jo(e=!0){let t=I(null),[n,r]=R(!1);return _(()=>e&&t.current?uS(t.current,r):void 0,[e]),[t,n]}
s(jo,"useOnScreen");var pS={get:s(()=>null,"get")};function wg(e,t){let n=re(z.state.profile??pS),r=mt().selection?.profile??n,o=e?.imageVersion,i=e?.id,l=ve({queryKey:[H,"gameImage",r,i,o],queryFn:s(async()=>{let c=await Lt(
Eh,{id:i,version:o});if(c?.ok!==!0)throw Object.assign(new Error(c?.error||"Could not read the game image."),{code:c?.code});return c},"queryFn"),enabled:!!(t&&i&&o),staleTime:1/0,gcTime:30*6e4,refetchInterval:s(
c=>t&&c.state.error?.code==="UNAVAILABLE"?3e4:!1,"refetchInterval"),retry:s((c,d)=>c<1&&!["CHANGED","NO_GAME","INVALID"].includes(d?.code),"retry")});return o?{image:l.data??null,pending:!l.data&&!l.isError}:
{image:e?{thumb:null,cover:!1}:null,pending:!1}}s(wg,"useGameImageQuery");function dn(e,t){return wg(e,t).image}s(dn,"useGameImage");function fr(e){let[t,n]=jo(!!e?.imageVersion),{image:r,pending:o}=wg(
e,n);return[t,r,o]}s(fr,"useVisibleGameImage");function qo({game:e,...t}){let[n,r,o]=fr(e);return a(zt,{...t,image:r,imageRef:n,pending:o})}s(qo,"Cartridge");function zt({image:e,imageRef:t,pending:n=!1,title:r,note:o=null,label:i,disabled:l=!1,play:c=!1,
onClick:d,className:u=""}){let p=e?.thumb,f=e?.cover,h=I(!1);return h.current||=n,m("button",{"aria-label":i??r,className:u?`cs-cart ${u}`:"cs-cart",disabled:l,onClick:d,ref:t,type:"button",children:[
a("span",{className:"slot",children:p?a("img",{alt:f?`${r} cover art`:`${r} title screen`,className:h.current?"late":void 0,draggable:!1,src:p}):m("span",{className:"ph",children:[r,o&&!n?a("small",{children:o},
"note"):null]})},"slot"),p&&!f?m("span",{className:"nocover",children:[a(O,{name:"sparkle",size:9}),"No cover"]},"nocover"):null,c?a("span",{className:"hov",children:a("span",{children:a(O,{name:"play",
size:22})})},"hov"):null]})}s(zt,"CartridgeButton");var Du=s(e=>`"${e.title}"${e.projectRoot?` (${e.projectRoot})`:""}`,"gameLabel");function Ts(e){return`Build ${Du(e)} and its playable web player, so I can play it on the Emulator page of hermretro.`}
s(Ts,"buildPrompt");function Ou({enabled:e,returning:t,showingGames:n,usingShelf:r,gamesProfile:o,metadataScope:i,readMetadata:l,selectedId:c}){let d=t?[H,"games",t.profile,t.scope,t.key]:[H,"games",o,i],u=mt(),p=s((N,C)=>t?
Do(N,()=>t.current(u),()=>C(t.request)):l(N,C),"read"),f=JSON.stringify(d),[h,g]=R(null);h&&e&&(h.scope!==f||h.id!==c)&&g(null);let x=s(N=>({enabled:(e||!!t)&&N,refetchInterval:N?C=>t&&C.state?.data&&
!C.state.error?To:3e4:!1,refetchOnWindowFocus:N,staleTime:2e3,retry:!1}),"rules"),y=ve({...x(n),queryKey:[...d,"catalog"],queryFn:s(N=>p(N,C=>mu(C,{catalog:!0})),"queryFn")}),b=ve({...x(r&&!n),queryKey:d,
queryFn:s(N=>p(N,mu),"queryFn"),placeholderData:s(()=>y.data,"placeholderData")}),S=!y.data&&b.data?{...y,data:b.data}:y,v=Array.isArray(b.data?.games)?b.data.games:[],A=(b.data??y.data)?.demo,k={...Ko,
...A&&typeof A=="object"?A:{},id:Mt},w=h?.scope===f&&h.id===c?y.data?.games.find(N=>N.id===c):null;return{games:b,demo:k,gameList:v,shelf:n?S:b,catalogPick:w,seedPlay:s(N=>g({id:N,scope:f}),"seedPlay")}}
s(Ou,"useGamesShelf");function Kt(e,{approx:t=!1,unit:n=null}={}){if(n==="MB"&&(e=e||0),!Number.isFinite(e)||e<0)return"";let r=e/1e6,o=n==="MB"?`${Math.round(r).toLocaleString()} MB`:n==="KB"?`${Math.max(1,Math.round(e/1024))}\
 KB`:r>=1e3?`${(r/1e3).toFixed(1)} GB`:r>=100?`${Math.round(r)} MB`:`${r.toFixed(1)} MB`;return t?`≈ ${o}`:o}s(Kt,"formatBytes");function kg(e,t){let n=Math.max(0,Math.round(t/1e3-e));return n<5?"just now":n<60?`${n}s ago`:n<3600?`${Math.round(n/60)} min ago`:`${Math.round(n/3600)} h ago`}s(kg,"ago");function Gu(e,t,n,{immediate:r=!1,
reducedMotion:o=!1}={}){let i=I(n);i.current=n,_(()=>{if(!e)return;let l=o&&typeof window<"u"?window.matchMedia?.("(prefers-reduced-motion: reduce)"):null,c=null,d=s(()=>{c!==null&&(clearInterval(c),c=
null)},"stop"),u=s(()=>{if(typeof document<"u"&&document.visibilityState==="hidden"||l?.matches){d();return}r&&i.current(),c===null&&(c=setInterval(()=>i.current(),t))},"sync");return u(),typeof document<
"u"&&document.addEventListener("visibilitychange",u),l?.addEventListener?.("change",u),()=>{d(),typeof document<"u"&&document.removeEventListener("visibilitychange",u),l?.removeEventListener?.("change",
u)}},[e,t,r,o])}s(Gu,"useVisibleInterval");function Bn(e,t=1e3){let[n,r]=R(()=>Date.now());return Gu(e,t,()=>r(Date.now()),{immediate:!0}),n}s(Bn,"useNow");function _s(e){let t=Math.max(0,Math.round(e/
1e3));if(t<60)return`${t}s`;let n=Math.floor(t/60);return n<60?`${n}m ${String(t%60).padStart(2,"0")}s`:`${Math.floor(n/60)}h ${n%60}m`}s(_s,"spanWords");function ea(e){let t=Math.max(0,Math.floor(e/1e3));
return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}s(ea,"clock");function Is(e){if(!e)return"";try{return new Date(e).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}catch{return""}}
s(Is,"timeOfDay");function Ds({since:e}){let t=Bn(!!e);return e?ea(t-e):""}s(Ds,"Elapsed");function Ll(e,t,n){let r=I(n),o=I(!1);r.current=n,_(()=>{if(!e)return;let i=!1,l;function c(){clearTimeout(l),
!i&&document.visibilityState!=="hidden"&&(l=setTimeout(d,t))}s(c,"schedule");async function d(){if(clearTimeout(l),!(i||document.visibilityState==="hidden")){if(o.current){c();return}o.current=!0;try{
await r.current()}finally{o.current=!1,c()}}}return s(d,"check"),c(),window.addEventListener("focus",d),document.addEventListener("visibilitychange",d),()=>{i=!0,clearTimeout(l),window.removeEventListener(
"focus",d),document.removeEventListener("visibilitychange",d)}},[e,t])}s(Ll,"useVisibleRefresh");var Fl={gbstudio:"GB Studio",gbdk:"GBDK"},Os={ready:["good","Ready"],changed:["warn","Changed since last build"],failed:["bad","Build failed"],unbuilt:["quiet","Not built yet"],romChanged:["bad","ROM \
changed"]};function Lu(e,{kind:t=!0,now:n=Date.now()}={}){return[t?Fl[e.kind]??e.kind??null:null,e.rom?.size?Kt(e.rom.size,{unit:"KB"}):null,e.rom?.builtAt?`built ${kg(e.rom.builtAt,n)}`:"never built"].
filter(Boolean)}s(Lu,"gameMeta");function Fu(e){return`The last build of ${Du(e)} failed${e.error?`:
${e.error}
`:". "}Find the cause, fix it, rebuild, and show me the result.`}s(Fu,"fixPrompt");function zu({emulator:e,inline:t,refetchBuild:n,refetchShelf:r,isCurrentGateway:o}){let i=qe();_(()=>As("games.removed",l=>{let c={queryKey:[H,"games"]},d=s(u=>u.queryKey.at(-1)==="catalog"&&u.state.data===
void 0,"firstCatalog");i.cancelQueries({...c,predicate:d}),i.invalidateQueries(c),i.invalidateQueries({queryKey:[H,"gameBuildStatus"]}),!(!l?.id||!o())&&(l.id===t?r?.():l.id===e&&n?.())}),[i,e,t,n,r,o])}
s(zu,"useRemovedGames");var Uu={row:{alignItems:"center",display:"flex",flexWrap:"wrap",gap:8},code:{background:"var(--ui-bg-quaternary)",borderRadius:4,color:"var(--ui-text-primary)",fontSize:12,overflowWrap:"anywhere",padding:"\
4px 8px",userSelect:"text"}},Q="var(--dt-font-mono, 'JetBrains Mono', ui-monospace, monospace)",$e="'Hermretro Pixel', var(--dt-font-sans, system-ui), sans-serif";var wn={terms:"https://modretro.com/eula",quickstart:"https://support.modretro.com/en_us/chromatic-codex-edition-quickstart-guide-By1iOlcMg",releases:"https://github.com/HermRetro/hermretro/releases"};
function Ut({ctx:e,href:t,children:n,variant:r="link"}){return m(j,{onClick:s(()=>{e.os.openExternal(t)},"onClick"),size:r==="link"?"inline":"sm",variant:r,children:[n,a(O,{name:"link-external",size:12})]})}
s(Ut,"ExternalLink");function Ag({command:e}){return m("div",{style:{...Uu.row,gap:4},children:[a("code",{className:"font-mono",style:Uu.code,children:e}),a(cl,{appearance:"icon",label:"Copy command",
text:e})]})}s(Ag,"CommandLine");async function un(e,t,n){if(!await e.os?.revealPath?.(t).catch(()=>!1)){let o=await e.os?.writeClipboard?.(t).catch(()=>!1);z.notify({kind:"info",message:o?n:t})}}s(un,
"revealOrCopy");function Sg({ctx:e}){return m("footer",{className:"cs-foot",children:[m("div",{className:"cs-row",style:{gap:16},children:[a(Ut,{ctx:e,href:wn.quickstart,children:"ModRetro Chromatic quickstart"})]}),
a("p",{className:"cs-faint",children:"For original, user-created ROMs only. Do not use it for piracy or commercial games. Developer Mode is at your own risk. hermretro is an independent plugin and is \
not made or endorsed by ModRetro."})]})}s(Sg,"Footer");function Gs({title:e,children:t}){return m("div",{className:"cs-page-head",children:[a("div",{className:"cs-col",children:a("h2",{className:"cs-w\
ord cs-title",children:e})}),t?a("div",{className:"cs-row",children:t}):null]})}s(Gs,"PageHead");function Ls({run:e,disabled:t,icon:n,title:r,variant:o="outline",children:i}){let[l,c]=R(!1);return a(Ot,
{label:r??i,children:a("span",{style:{display:"inline-flex"},children:m(j,{disabled:t||l,onClick:s(async()=>{c(!0);try{await e()}finally{c(!1)}},"onClick"),size:"sm",variant:o,"aria-label":n&&typeof i==
"string"?i:void 0,children:[n?a(O,{name:l?"loading":n,size:14,spinning:l}):null,n?a("span",{className:"cs-lbl",children:i}):i]})})})}s(Ls,"AsyncButton");function Mn({children:e}){return a("p",{className:"cs-lede",children:e})}s(Mn,"Lede");function ta({children:e,tone:t}){return a("p",{className:t==="warn"?"cs-small cs-warn":"cs-small",children:e})}s(ta,
"Small");var Eg="M0 0C.35-.6 1.15-.6 1.15 0S.35.6 0 0-1.15-.6-1.15 0-.35.6 0 0Z";function st({children:e,quiet:t=!1}){return m("div",{className:t?"cs-watch quiet":"cs-watch",role:"status",children:[m("svg",{"a\
ria-hidden":!0,className:"cs-lem",viewBox:"-1.25 -0.62 2.5 1.24",children:[a("path",{className:"track",d:Eg,pathLength:100}),a("path",{className:"run",d:Eg,pathLength:100})]}),a("span",{children:e})]})}
s(st,"Working");function zl(e){return e?.web===void 0?e?.rom?.sha256??null:e.web?.sha256??null}s(zl,"playableSha");function Ul(e){return e?.web?.buildId??zl(e)}s(Ul,"playableIdentity");function Wo(e,t){let n=t?.url&&
(t.buildId??t.romSha256),r=Ul(e),o=t?.buildId&&!e?.web?.buildId&&(r===t.romSha256||e?.web?.builtAt<t.builtAt);return n&&r!==n&&!o?r:null}s(Wo,"playableUpdate");function Kg(e,t){return t?.isError?Ee(t.
error).notLoaded?"This profile is running an older copy of the hermretro backend. Reload the plugin (Hermes Market › Plugins, switch it off and on) and press Refresh.":nt(t.error,"run the player"):e?.
id===Mt&&t?.data?.error?String(t.data.error):null}s(Kg,"playerFailure");function Pn({game:e,gameError:t,player:n,onRefresh:r,refreshing:o}){let i=t||Kg(e,n);return i?m("div",{className:"cs-rp-note",role:"\
alert",children:[m("div",{children:[a("b",{children:"The player could not start"}),a("span",{children:i})]}),m(j,{disabled:o,onClick:r,size:"sm",variant:"outline",children:[a(O,{name:"refresh",size:14}),
"Refresh"]})]}):null}s(Pn,"PlayerNotice");function Cg({game:e}){return a("div",{className:"cs-rp-msg cs-rp-starting",children:a(st,{children:`Starting the player for ${e.title}…`})})}s(Cg,"Starting");
var fS=8e3;function mS(e,t){let[n,r]=R(null);return _(()=>{if(r(null),!e||t)return;let o=setTimeout(()=>r(e),fS);return()=>clearTimeout(o)},[e,t]),t||e!==null&&n===e}s(mS,"useFrameShown");function Tn({
game:e,gameError:t,player:n,visible:r,ready:o=!1,frameRef:i,stageRef:l,frameKey:c,onLoad:d,ctx:u,query:p="",over:f=null}){let h=mS(c??null,o),g=null;if(e){let x=n?.data;Kg(e,n)?g=a("div",{"aria-hidden":!0,
className:"cs-rp-void"}):x?.error?g=m("div",{className:"cs-rp-msg",children:[a("p",{className:"cs-eyebrow",children:"The player could not start"}),a(Mn,{children:x.error}),jt(e)?null:a(Ls,{icon:"comme\
nt-discussion",run:s(()=>en(u,e,Ts(e)),"run"),variant:"default",children:"Build it in chat"})]}):x?.url?g=[h?null:a(Cg,{game:e},"starting"),a(qm,{onLoad:d,ref:i,sandbox:"allow-scripts allow-downloads",
src:p?`${x.url}?${p}`:x.url,title:`${e.title} in ModRetro's Chromatic player`},c)]:g=a(Cg,{game:e})}else t||(g=a("div",{className:"cs-rp-msg",children:a(st,{quiet:!0,children:"Reading your games…"})}));
return m("div",{"aria-hidden":r?void 0:!0,className:r?"cs-rp-stage":"cs-rp-stage off","data-shown":h||void 0,ref:l,children:[g,f]})}s(Tn,"PlayerStage");function mr({where:e,onBring:t}){return a("div",
{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg cs-rp-away",children:[a("p",{className:"cs-eyebrow",children:e}),a(Mn,{children:"The game runs in one place at a time. Bringing it here \
starts it again from the title screen."}),m(j,{onClick:t,size:"sm",variant:"default",children:[a(O,{name:"arrow-swap",size:14}),"Bring it here"]})]})})}s(mr,"PlayerAway");var zs=xe(new Map),Fs=null;function Ng(e){return re(zs).get(e)??{}}s(Ng,"useInstallation");function Rg(e,t){ce(()=>{if(t)return Fs=e,()=>{Fs===e&&(Fs=null)}},[e,t])}s(Rg,"usePlayingRequest");function ju(e,t){
zs.set(new Map(zs.get()).set(e,t))}s(ju,"update");function qu(e,t){return zs.get().get(e)?.pending?!1:(ju(e,{pending:t,held:null,saving:[]}),!0)}s(qu,"restoreSwap");async function Wu(e,t){let n=zs.get().
get(e);if(n?.pending)return"This game is already changing.";let r=Fs?.id===e?Fs:null,o=r?[...Ms].map(l=>l()).filter(Boolean):[];if(ju(e,{revision:n?.revision,pending:t,held:r,saving:o}),!(await Promise.
all(o.map(l=>l.kept))).every(Boolean))return na(e,t,!1),"Could not save the game. Try again."}s(Wu,"holdForSwap");function na(e,t,n){let r=zs.get().get(e);if(r?.pending===t){if(!n&&r.held===Fs)for(let o of r.
saving)o.resume();ju(e,{revision:n?t:r.revision})}}s(na,"finishSwap");var Bg=0,Us=Bt(!0),hr=Bt({key:null,actionsReady:!0,canUseBackend:s(()=>!0,"canUseBackend")}),Mg=xe(null),Tg=xe(null),_g=s(e=>e.state.dataUpdateCount+e.state.errorUpdateCount,"settledCount");async function hS(e,t,n,{
promise:r,expectedCount:o},{target:i,isCurrent:l}){if(r&&await r.catch(()=>{}),!l()||z.state.gateway.get()!=="open"||!t.isActive()||_g(t)!==o||t.state.fetchStatus!=="idle"||t.state.status==="pending"||
t.state.data?.url)return;let c={id:n},d=3e4;await e.fetchQuery({...t.options,staleTime:0,networkMode:"always",queryFn:s(()=>xt(i.route,zn,c,d),"queryFn")}).catch(()=>{})}s(hS,"recoverOpen");function $u(e,t,n){
let r=s(l=>l.getObserversCount()>0&&!l.state.data?.url&&(l.state.fetchStatus!=="idle"||l.state.status!=="pending"),"predicate"),o=e.getQueryCache().findAll({queryKey:[H,"player"],predicate:r});if(!o.length)
return;let i=new WeakMap(o.map(l=>[l,{promise:l.promise,expectedCount:_g(l)+ +(l.state.fetchStatus!=="idle")}]));Tg.set({target:t,isCurrent:n,attempts:i})}s($u,"recoverPlayerOpens");function Pg(e,t){let n=t?.
buildId&&e?.rom;return!!e&&!e.webExport&&!n}s(Pg,"unavailable");function $o({scope:e,id:t,reload:n,enabled:r,game:o,queryFn:i,followBuild:l=!1,target:c=null,canRequest:d=!0}){let u=tt(Us),{revision:p,
pending:f,held:h}=Ng(t),g=u&&d&&!f,x=qe(),y=re(Tg);re(z.state.connectionId??Mg),re(z.state.profile??Mg);let b=de(),[S,v]=R(null),[A,k]=R(()=>({target:c,visit:b,id:t,reload:n,revision:p,enabled:r,empty:Pg(
o,null),key:++Bg})),[w,E]=R(null),N=S?.key===A.key?S:null,C=Pg(o,N),K=l&&g?Wo(o,N):null,P=A.visit!==b&&(!N||c===null&&A.visit.connectionId!==b.connectionId),U=A.id===t&&A.revision!==p,M=U||P||A.target!==
c||A.id!==t||A.reload!==n||A.enabled!==r||A.empty!==C||K&&K!==A.build,B=M&&!U&&r&&!!N&&w!==A.key,T=M&&!B?{target:c,visit:b,id:t,reload:n,revision:p,enabled:r,empty:C,build:K,key:++Bg}:A;T!==A&&k(T),_(
()=>{B&&Tl(()=>E(A.key))},[B,A.key,c,t,n,K]);let G=fe(()=>[H,"player",...e?[e]:[],T.id,T.reload,T.key],[e,T]),L=ve({queryKey:G,queryFn:i,enabled:r&&g,staleTime:1/0,refetchOnWindowFocus:!1,refetchOnReconnect:!1,
retry:!1}),D=f&&T!==h?{isPending:!0}:L,{url:q,buildId:$,romSha256:W,builtAt:ae}=D.data??{};return Rg(T,r&&!!q),_(()=>{if(!r||!g||!y)return;let Y=x.getQueryCache().find({queryKey:G,exact:!0}),V=y.attempts.
get(Y);V&&(y.attempts.delete(Y),hS(x,Y,T.id,V,y))},[r,g,y,x,G,T.id]),_(()=>{r&&q&&v({key:T.key,url:q,buildId:$,romSha256:W,builtAt:ae})},[T.key,r,q,$,W,ae]),{player:D,opened:`${T.target}:${T.id}:${T.reload}\
:${T.revision??""}`}}s($o,"usePlayerQuery");function Ig(e){return new Promise(t=>{try{let n=new Image;n.onload=()=>{try{let r=document.createElement("canvas");r.width=160,r.height=144;let o=r.getContext("2d");o.imageSmoothingEnabled=!1,o.drawImage(
n,0,0,160,144);let i=o.getImageData(0,0,160,144).data,l=!1;for(let c=4;c<i.length&&!l;c+=4)l=i[c]!==i[0]||i[c+1]!==i[1]||i[c+2]!==i[2];t(l?r.toDataURL("image/png"):"")}catch{t("")}},n.onerror=()=>t(""),
n.src=e}catch{t("")}})}s(Ig,"shrinkFrame");function ra({ctx:e,frameRef:t,frameKey:n,gameId:r,playing:o,snap:i,canUseBackend:l}){let[c,d]=R(null),u=I(null),p=I(new Set),f=qe();return ce(()=>{if(!r||!o||!c||c.frame!==t.current||c.key!==n||p.current.
has(r))return;(u.current?.loaded!==c||u.current.gameId!==r)&&(u.current={gameId:r,loaded:c,attempts:0});let h=u.current,g=0,x,y=s(v=>v===g&&!document.hidden&&c.frame===t.current&&l(),"current"),b=s(async v=>{
if(!y(v))return;let A=await i(),k=y(v)?await Ig(A):"";if(y(v)){if(!k){h.attempts+=1,S();return}p.current.add(r);try{await Lt(Ch,{id:r,png:k}),f.invalidateQueries({queryKey:[H,"games"]})}catch(w){console.
warn("[hermretro] title screen not saved:",Ee(w).message)}}},"capture"),S=s(()=>{let v=++g;x?.(),!document.hidden&&h.attempts<4&&!p.current.has(r)&&(x=e.setTimeout(()=>{b(v)},h.attempts?5e3:3e3))},"sc\
hedule");return document.addEventListener("visibilitychange",S),S(),()=>{g+=1,x?.(),document.removeEventListener("visibilitychange",S)}},[e,t,n,r,c,o,f,i,l]),h=>{h.currentTarget===t.current&&d({frame:h.
currentTarget,key:n})}}s(ra,"useTitleScreen");function jl(e,t){for(let n=e;n&&n.nodeType===1;n=n.parentElement){let r=t(n).backgroundColor,o=(r.match(/[\d.]+/g)||[]).map(Number),i=r.startsWith("color(")?255:1;if(o.length>=3&&(o.length<4||o[3]>.5))
return{css:r,rgb:o.slice(0,3).map(l=>l*i)}}return{css:"rgb(16 18 24)",rgb:[16,18,24]}}s(jl,"backgroundOf");var gS=/^data:image\/png;base64,[A-Za-z0-9+/=]+$/,bS=/^#[0-9a-f]{6}$/i;var Vr=s((e,t=300)=>typeof e=="string"?e.slice(0,t):"","text"),oa=s(e=>typeof e=="string"&&e.length<=4e6&&gS.test(e)?e:"","cleanImage"),Dg=s(e=>Array.isArray(e)?e.slice(0,4).filter(t=>typeof t=="strin\
g"&&bS.test(t)):null,"cleanColors");function Og(e){return!e||typeof e!="object"?{}:Object.fromEntries(Object.entries(e).slice(0,12).map(([t,n])=>[Vr(t,40),Number.isFinite(n)||typeof n=="boolean"?n:Vr(
n,600)]))}s(Og,"cleanMetadata");function xS(e,t){let n=Dg(e?.colors),r=Dg(e?.original);return{n:Number.isInteger(e?.n)&&e.n>0&&e.n<=20?e.n:t+1,id:Vr(e?.id,200),name:Vr(e?.name,120),role:Vr(e?.role,40),
metadata:Og(e?.metadata),colors:n,original:n&&r?.length===n.length?r:n,image:oa(e?.image)}}s(xS,"cleanMark");var Hu=s(e=>Array.isArray(e)?e.slice(0,20).map(xS).filter(t=>t.id):[],"cleanMarks");function Gg(e){
return{target:{name:Vr(e?.target?.name,120),role:Vr(e?.target?.role,40),metadata:Og(e?.target?.metadata)},note:Vr(e?.note,2e3),image:oa(e?.image)}}s(Gg,"cleanNote");var Lg={Down:["ArrowDown","s"],Left:["ArrowLeft","a"],Right:["ArrowRight","d"],Up:["ArrowUp","w"],A:["z","j","Alt"],B:["x","k","Control"],Start:["Enter"],Select:["Shift"]},Fg={arrowup:"↑",arrowdown:"\
↓",arrowleft:"←",arrowright:"→",enter:"Enter"," ":"Space"},zg=s(e=>Object.hasOwn(Fg,e)?Fg[e]:e.length===1?e.toUpperCase():e,"cap"),yS=new Set(["shift","control","alt","meta","tab","escape"]);function Yu(e){
let t=new Map;for(let[r,o]of Object.entries(Lg)){let i=e?.[r.toLowerCase()],l=Array.isArray(i)&&i.length?i:o;for(let c of l)typeof c=="string"&&c&&c.length<=24&&!yS.has(c.toLowerCase())&&t.set(c.toLowerCase(),
r)}t.set("p","Select");let n=Object.fromEntries(Object.keys(Lg).map(r=>[r,[]]));for(let[r,o]of t)n[o].push(zg(r));for(let[r,o,i]of[["A","Z","J"],["B","X","K"]])n[r].includes(o)&&n[r].includes(i)&&(n[r]=
n[r].filter(l=>l!==i));return{buttons:n,owner:t}}s(Yu,"bindingsFor");var Ug=Yu(),sa=Ug.buttons;function jg(e,t=Ug){if(typeof e!="string")return null;let n=e.toLowerCase();return t.owner.get(n)?zg(n):null}
s(jg,"gameKey");var wS="input, textarea, select, [contenteditable]",kS="button, a[href], [role=button], [role=tab], [role=radio], [role=menuitem], [role=menuitemradio]",AS="[role=tab], [role=radio], [role=menuitem], \
[role=menuitemradio]",qg=Object.freeze({ready:!1,paused:!1,muted:!1,annotating:!1,recording:!1}),SS=2500;function ES(e){let t=getComputedStyle(e);return{accent:t.getPropertyValue("--ui-accent").trim()||
"#3d7bff",background:jl(e.parentElement,getComputedStyle).css,ink:t.color}}s(ES,"appColours");function CS({accent:e,background:t,ink:n}){return`:root{--hr-accent:${e}}body.codex-game-view-mounted{--cg\
v-background:${t}!important;--cgv-ink:${n}!important}`}s(CS,"themeCss");function Vu(e,t){let n=e.target;return!jg(e.key,t)||e.metaKey||e.ctrlKey||e.altKey||n?.closest?.(wS)?!1:e.key==="Enter"||e.key===
" "?!n?.closest?.(kS):!e.key.startsWith("Arrow")||!n?.closest?.(AS)}s(Vu,"forwardsGameKey");function jn({ctx:e,frameRef:t,visible:n,onAnnotate:r=null,scopeRef:o=null,frameKey:i=null}){let[l,c]=R(!1),[
d,u]=R(qg),[p,f]=R([]),h=I(new Map),g=I(0),x=I({}),y=I(),b=I(!o),S=I(!1),v=I(new Map);x.current={frameKey:i,onAnnotate:r,visible:n};let A=Ge(T=>{try{t.current?.contentWindow?.postMessage(T,"*")}catch{}},
[]),k=Ge((T,G={})=>A({cs:"cmd",...G,type:T}),[]),w=Ge(()=>k(x.current.visible?At.RELEASE:At.HOLD),[]),E=I(""),N=Ge(T=>{let G=t.current?CS(ES(t.current)):"";G&&!(T&&G===E.current)&&(E.current=G,k(At.THEME,
{css:G}))},[]),C=Ge(()=>{for(let{key:T,code:G}of v.current.values())k(At.KEY,{key:T,code:G,down:!1});v.current.clear()},[]),K=Ge(()=>{y.current=void 0,u(qg),f([]),v.current.clear(),S.current=!1;for(let T of h.
current.values())T();h.current.clear()},[]);_(K,[i,K]),_(()=>{if(!o)return;let T=s(G=>{b.current=!!(o.current&&G.target&&o.current.contains(G.target)),b.current||C()},"arm");return window.addEventListener(
"pointerdown",T,!0),window.addEventListener("focusin",T,!0),()=>{window.removeEventListener("pointerdown",T,!0),window.removeEventListener("focusin",T,!0)}},[]);let P=Ge((T,G,L=SS)=>new Promise(D=>{let q=++g.
current;h.current.set(q,($=G)=>D($)),k(T,{id:q}),e.setTimeout(()=>{h.current.has(q)&&(h.current.delete(q),D(G))},L)}),[]);_(()=>{let T=s((D,q)=>{let $=h.current.get(D);$&&(h.current.delete(D),$(q))},"\
answer"),G={[Wt.LISTENING]:D=>{K(),S.current=D.saves===!0,w(),N(!1)},[Wt.FOCUS]:D=>c(!!D.value),[Wt.SNAP]:D=>T(D.id,oa(D.url)),[Wt.STATE]:D=>{N(!1),y.current=Yu(D.controls),u({key:x.current.frameKey,buttons:y.
current.buttons,ready:!0,paused:!!D.paused,muted:!!D.muted,annotating:!!D.annotating,recording:!!D.recording})},[Wt.MARKS]:D=>f(Hu(D.marks)),[Wt.TAKEN]:D=>T(D.id,{image:oa(D.image),marks:Hu(D.marks)}),
[Wt.FLUSHED]:D=>T(D.id,D.kept===!0),[Wt.NOTE]:D=>{x.current.onAnnotate?.(Gg(D))},[Wt.LOG]:D=>D.level==="error"&&console.warn("[Chromatic player]",String(D.text??"").slice(0,500))},L=s(D=>{let q=t.current,
$=D.data;q&&D.source===q.contentWindow&&$&&typeof $=="object"&&G[$.cs]?.($)},"onMessage");return window.addEventListener("message",L),()=>window.removeEventListener("message",L)},[]),_(()=>{if(!n)return;
let T=s(G=>{let L=G.type==="keydown",D=G.code||G.key,q=v.current.get(D);if(!L&&q){v.current.delete(D),k(At.KEY,{...q,down:!1});return}!t.current||!b.current||!Vu(G,y.current)||(G.preventDefault(),G.repeat||
(L&&v.current.set(D,{key:G.key,code:G.code}),k(At.KEY,{key:G.key,code:G.code,down:L})))},"forward");return window.addEventListener("keydown",T),window.addEventListener("keyup",T),window.addEventListener(
"blur",C),()=>{window.removeEventListener("keydown",T),window.removeEventListener("keyup",T),window.removeEventListener("blur",C),C()}},[n]),_(()=>{if(!n||!i||typeof MutationObserver!="function")return;
N(!0);let T=new MutationObserver(()=>N(!0));return T.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-hermes-mode","data-hermes-theme"]}),()=>T.disconnect()},[n,i]),
_(w,[n,i]),_(()=>{let T=s(()=>S.current?{kept:P(At.FLUSH,!1),resume:s(()=>k(At.RESUME),"resume")}:null,"save");return Ms.add(T),()=>Ms.delete(T)},[]);let U=Ge(T=>k(At.PRESS,{action:T}),[]),M=Ge(()=>P(
At.SNAP,""),[]),B=Ge(()=>P(At.MARKS_TAKE,null,1e4),[]);return{focused:l,frame:{...d,ready:d.ready&&d.key===i,press:U},marks:p,snap:M,send:k,press:U,takeMarks:B}}s(jn,"usePlayerBridge");function Qu({actionsReady:e,buildFrame:t,canOpenPlayer:n,canUseBackend:r,ctx:o,frameRef:i,gated:l,gamesProfile:c,go:d,isCurrentGateway:u,liveOwner:p,metadataScope:f,optionsOpen:h,page:g,pageLive:x,playerTarget:y,
readMetadata:b,returning:S,retainingBuild:v,retainingEmulator:A,running:k}){let w=g==="emulator",[E,N]=R(()=>({id:ug(o),reload:0})),[C,K]=R(!1),[P,U]=R(null),[M,B]=R(!1),T=!!(E.id&&E.id!==Mt),G=e&&T,L=ve(
{queryKey:[H,"gameBuildStatus",c,E.id,f],queryFn:s(Ce=>b(Ce,He=>Hi(He,E.id)),"queryFn"),enabled:G,refetchInterval:G&&w&&x?5e3:!1,refetchOnWindowFocus:w&&x,retry:!1}),D=L.data?.game,{games:q,shelf:$,demo:W,
gameList:ae,catalogPick:Y,seedPlay:V}=Ou({enabled:e,returning:S,showingGames:g==="games",usingShelf:g==="games"||g==="discover"||g==="build"||h,gamesProfile:c,metadataScope:f,readMetadata:b,selectedId:E.
id});zu({emulator:A?E.id:null,inline:v?t:null,refetchBuild:L.refetch,refetchShelf:q.refetch,isCurrentGateway:u});let ne=$.isError?nt($.error,"list your games"):null,Z=ae.find(Ce=>Ce.id===E.id),ee=L.data?.
code==="NO_GAME"&&!L.isFetching&&!L.isError,he=T&&(k||A)&&ee,pe=he||E.id===Mt||!E.id?W:D?{...Y??Z,...D}:Y??Z??null,F=pg({frameRef:x?i:null,target:y,profile:c,selection:E,game:pe}),X=F?null:L.isError?nt(
L.error,"read the game build"):ne;_(()=>{he&&(N(Ce=>({id:null,reload:Ce.reload})),Me(o,Il,null))},[he,E.id]),_(()=>{w&&F&&K(!0)},[w,F?.id]),_(()=>{w&&k&&p===null&&Ft("page")},[w,k,p]),_(()=>()=>vn("pa\
ge"),[]);let{player:ie,opened:Be}=$o({id:F?.id??null,reload:E.reload,game:D,queryFn:El(F?.id,()=>!!pe&&n()),enabled:(k||A)&&C&&!!F&&x,canRequest:e&&!!pe,target:y}),Ke=I(null),Qe=Wo(L.isError?null:D,ie.
data),te=!!(x&&Qe&&P!==Qe),me=k&&!l&&(C||w),le=(me||A)&&x&&F&&ie.data?.url&&!ie.isError&&!ie.data.error?`${Be}:${ie.data.url}`:null,ue=!!(me||le)&&x&&w,ge=jn({ctx:o,frameKey:le,frameRef:i,onAnnotate:s(
Ce=>Yi(o,F,Ce,r),"onAnnotate"),visible:ue&&!h}),We=s(()=>Vi(o,F,ge.snap,r),"ask"),et=L.isError?null:D,Le=dn(et,e&&w&&x),De=e&&w&&x&&et?.id===F?.id&&Le&&!Le.thumb?et?.id:null,oe=ue&&ge.frame.ready&&!ge.
frame.paused,Ne=ra({ctx:o,frameKey:le,frameRef:i,gameId:De,playing:oe,snap:ge.snap,canUseBackend:r});return{ask:We,bridge:ge,capturesOpen:M,currentBuild:Qe,frameKey:le,game:F,gameError:X,gameList:ae,games:q,
libraryError:ne,onEmulator:w,onFrameLoad:Ne,play:s(Ce=>{Ps("page",()=>{V(Ce),N(He=>({id:Ce,reload:He.reload+1})),Me(o,Il,Ce)}),d("emulator")},"play"),player:ie,playerVisible:ue,rebuilt:te,selected:pe,
setCapturesOpen:B,setDismissed:U,setEmu:N,shelf:$,showPlayerStage:me,stageRef:Ke}}s(Qu,"useStudioEmulator");var Wg="96px",$g=`.cs-pad.build{flex:none;gap:0;padding:0}.cs-studio-needed{align-self:center;display:flex;flex-direction:column;gap:12px;margin:48px auto;max-width:60ch}.cs-studio-needed>h2{font-size\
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
.cs-pr-card+.cs-pr-card,.cs-pr>details,.cs-pr h3{margin-top:12px}.cs-pr h3{font:700 23px/1.15 ${$e};text-transform:uppercase;margin-bottom:8px}.cs-pr-card h3{margin-top:0}.cs-pr-row,.cs-pr-line,.cs-pr\
-foot{
display:flex;align-items:center;gap:10px}.cs-pr-row{gap:15px}.cs-pr-row img{width:min(22%,92px);aspect-ratio:10/9;image-rendering:pixelated;border:1px solid var(--ui-stroke-secondary);border-radius:5p\
x}
.cs-pr-info{min-width:0}.cs-pr-info button{white-space:normal;text-align:left;height:auto;font-size:17px;font-weight:600;color:var(--ui-text-primary);margin:6px 0;justify-content:start}.cs-pr-line,.cs\
-pr
code,.cs-pr time,.cs-pr-files{font:12px/1.6 ${Q};color:var(--ui-text-secondary)}.cs-pr-line,.cs-pr-foot{flex-wrap:wrap}.cs-pr code{display:block}.cs-pr-chip{font-size:11px;color:var(--ui-green);border\
:1px
solid color-mix(in srgb,currentColor 28%,transparent);background:color-mix(in srgb,currentColor 9%,transparent);padding:1px 9px;border-radius:12px}.cs-pr [data-state=merged] .cs-pr-chip{color:var(--ui\
-accent)}
.cs-pr [data-state=closed] .cs-pr-chip,.cs-pr i{color:var(--ui-red)}.cs-pr [data-state=merged] .cs-pr-info button{font:700 23px/1 ${$e};text-transform:uppercase}.cs-pr-foot{border-top:1px solid var(--\
ui-stroke-secondary);
margin-top:14px;padding-top:10px;font-size:12px;color:var(--ui-text-secondary)}.cs-pr-foot>:first-child{margin-right:auto}.cs-pr-files[open]{width:100%}.cs-pr b{color:var(--ui-green)}.cs-pr strong{dis\
play:block;
color:var(--ui-yellow)}.cs-pr summary{cursor:pointer;padding:4px 0}.cs-pr>details>summary{font:700 21px/1.35 ${$e};text-transform:uppercase}.cs-pr-text h4{margin:9px 0 3px;font-weight:600}.cs-pr-text{\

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
-ui-yellow)}`,Hg=`.cs-b-swwrap{align-items:center;display:flex;gap:10px;min-width:0;position:relative}.cs-b-sw{align-items:center;appearance:none;background:transparent;border:0;border-radius:8px;colo\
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
gap:4px}`,Yg=`.cs-b-attract{--cs-at-glass: color-mix(in srgb, var(--cs-at-bg, var(--ui-bg-editor)) 60%, transparent)}.cs-b-attract>*{position:relative;z-index:1}.cs-b-attract>.cs-b-head{z-index:2}.cs-\
b-attract .cs-b-new
.cs-title{align-self:center;text-shadow:0 2px 0 color-mix(in srgb,var(--cs-at-bg, var(--ui-bg-editor)) 70%,black),0 0 18px var(--cs-at-bg, var(--ui-bg-editor)),0 0 6px var(--cs-at-bg, var(--ui-bg-edit\
or))}
.cs-b-attract .cs-b-new .cs-b-comp{position:relative;z-index:2;-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) saturate(.8);background:var(--cs-at-glass);box-shadow:inset 0 \
0
0 1px var(--ui-stroke-secondary),0 0 0 1px color-mix(in srgb,var(--ui-accent) 45%,transparent)}.cs-b-attract .cs-b-opt{-webkit-backdrop-filter:blur(10px) saturate(.8);backdrop-filter:blur(10px) satura\
te(.8);
background:var(--cs-at-glass)}.cs-b-attract .cs-b-opt.on{background:color-mix(in srgb,var(--ui-accent) 10%,var(--cs-at-glass))}.cs-b-attract>.cs-b-shelf,.cs-b-attract>.cs-b-shelf-probe{position:absolu\
te}
.cs-b-shelf-probe{height:0;width:0}.cs-b-attract{--cs-b-cap: 38px}.cs-b-shelf{align-items:flex-end;bottom:calc(var(--cs-at-ground, ${Wg}) - var(--cs-b-cap));display:flex;gap:26px;left:50%;pointer-even\
ts:none;
transform:translateX(-50%)}.cs-b-attract:has(>.cs-b-shelf) .cs-b-new{padding-bottom:calc(var(--cs-at-ground, ${Wg}) + 140px)}.cs-b-attract:has(.cs-b-mp-pop)>.cs-b-new{z-index:2}.cs-b-shelf-cart{align-\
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
solid var(--ui-accent);outline-offset:4px}`,Vg=`@container (max-width: 640px){.cs-b-sw-pop.cs-b-builds{width:min(420px,calc(100cqi - 24px))}.cs-b-ba-pair{gap:8px}}@media(prefers-reduced-motion:reduce)\
{.cs-b-spin,.cs-b-shimmer,.cs-b-pulse,.cs-b-live.on,
.cs-b-game .dot.wait,.cs-b-th.loading,.cs-b-skel i{animation:none}.cs-b-shimmer{color:var(--ui-text-primary)}.cs-b-user,.cs-b-her,.cs-b-tool,.cs-b-card,.cs-b-pc,.cs-b-dim,.cs-b-status,.cs-b-th.fresh{a\
nimation:none}
.cs-b-mp-pop,.cs-b-sw-pop,.cs-b-ctx,.cs-b-bc,.cs-b-mention,.cs-b-rchip.loading{animation:none}.cs-b-wk-fold{transition:none}}`;var js=[],Ju=new Set,Qg=s(()=>{for(let e of Ju)e()},"changed");function Xu(){return js.length?js[js.length-1].id:null}s(Xu,"wantedBackground");function Jg(e){return Ju.add(e),()=>Ju.delete(e)}s(Jg,"on\
BackgroundChange");function Qr({id:e}){return ce(()=>{let t={id:e};return js.push(t),Qg(),()=>{js.splice(js.indexOf(t),1),Qg()}},[e]),null}s(Qr,"Background");function KS(e){return!!(e&&Array.isArray(e.providers)&&!e.providers.some(t=>t?.authenticated&&Array.isArray(t.models)&&t.models.length))}s(KS,"noProviderReady");function Xg({options:e}){return e.isPending||
e.isError||e.isFetching&&!e.isFetchedAfterMount||!KS(e.data)?null:m("div",{className:"cs-b-provider",role:"status",children:[a(O,{name:"warning",size:14}),m("span",{className:"cs-grow",children:[a("b",
{children:`No model provider is signed in for the ${we} profile yet.`}),` ${Re} needs one to answer. Your idea stays here until you send it.`,` In Settings › Providers, check that “Applies to” is ${we}\
.`]}),m(j,{onClick:s(()=>z.navigate?.(qr("accounts",void 0,Pt())),"onClick"),size:"sm",variant:"outline",children:[a(O,{name:"settings-gear",size:14}),"Open provider settings"]})]})}s(Xg,"ProviderNoti\
ce");function Zg(e){let t=e?.data;return!t?.installation||!t.session||t.profile_state!=="owned"?null:JSON.stringify([e.owner.connectionId??"local",we,t.installation,t.session])}s(Zg,"studioWorkspace");function Jr(e,t){
return e.workspace?t+":"+e.workspace:t}s(Jr,"workspaceKey");function eb(e){if(e.workspace)for(let t of["buildSelected","buildNewGame"]){let n=Fe(e,t);if(n==null)continue;let r=Jr(e,t);Me(e,r,n)&&Me(e,
t,null)}}s(eb,"restoreWorkspace");var ia=new Map;function tb(e){ia.clear(),Bu(e),Ru(t=>{for(let n of ia.values())n.value.get().idea||n.edit({plan:t})})}s(tb,"registerDrafts");function nb(e){let t=Jr(e,"buildNewGame");if(!ia.has(t)){let n=Fe(
e,t),r=xe({idea:typeof n?.idea=="string"?n.idea:"",plan:typeof n?.plan=="boolean"?n.plan:Hr.get()}),o=s(l=>{let c={...r.get(),...l};r.set(c),Me(e,t,c.idea||c.plan!==Hr.get()?c:null)},"edit"),i=s(l=>{r.
get()===l&&o({idea:"",plan:Hr.get()})},"clear");ia.set(t,{value:r,starting:xe(!1),edit:o,clear:i})}return ia.get(t)}s(nb,"newGameDraft");var NS=[{id:"build",title:"Build it",text:"Approve a short list before the project is created.",ends:"Ends with a game you can play"},{id:"plan",title:"Plan first",text:"Answer a few questions, then a\
pprove each part as it is made.",ends:"Ends with a game you can play"}];function ql({ctx:e,draftFocus:t,onStart:n,modelReady:r=!1,options:o,picker:i=null,updating:l=!1}){let{value:c,starting:d,edit:u,
clear:p}=nb(e),f=re(c),h=f.idea,g=f.plan?"plan":"build",x=s(k=>u({idea:k}),"setIdea"),y=s(k=>u({plan:k==="plan"}),"setMode"),b=re(d),S=I(null);ce(()=>{let k=S.current;k&&(k.style.height="auto",k.style.
height=`${Math.min(Math.max(k.scrollHeight,66),220)}px`)},[h]),ce(()=>{let k=S.current;if(!(!k||!t)){if(t.current){let{start:w,end:E,direction:N}=t.current;t.current=null,k.focus(),k.setSelectionRange(
w,E,N)}return()=>{!n&&k.ownerDocument.activeElement===k&&(t.current={start:k.selectionStart,end:k.selectionEnd,direction:k.selectionDirection})}}},[]);let v=s(async()=>{if(!(!n||!r||d.get()||!h.trim()||
l)){d.set(!0);try{await n({idea:h,name:"",plan:g==="plan"})===!0&&p(f)}finally{d.set(!1)}}},"start"),A=s(k=>{if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(k.key)){k.preventDefault();let w=g===
"build"?"plan":"build";y(w),k.currentTarget.parentElement?.querySelector(`[data-mode="${w}"]`)?.focus?.()}},"onModeKey");return m("section",{className:"cs-b-new",children:[m("h1",{className:"cs-word c\
s-title",children:["What are we ",a("span",{className:"cs-accent",children:"making?"})]}),m("div",{className:"cs-b-comp",children:[a("textarea",{"aria-label":"Your game idea",disabled:b,onChange:s(k=>x(
k.target.value),"onChange"),onKeyDown:s(k=>{k.key==="Enter"&&!k.shiftKey&&!k.nativeEvent?.isComposing&&(k.preventDefault(),v())},"onKeyDown"),placeholder:"A lighthouse keeper who has to keep the lamp \
lit through one stormy night…",ref:S,rows:3,value:h}),m("div",{className:"cs-b-comp-row",children:[i,a("span",{className:"cs-grow"}),a("button",{"aria-label":g==="plan"?"Start planning":"Start build\
ing",className:"cs-b-send",disabled:!n||!r||b||l||!h.trim(),onClick:s(()=>{v()},"onClick"),title:n?l?"hermretro is updating. You can start in a moment.":g==="plan"?"Start planning":"Start building":"I\
nstalling game tools",type:"button",children:[a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:b?"Starting…":"Start"},"label")]})]})]}),n&&a(Xg,{options:o},"providers"),a("\
div",{"aria-label":"How to start",className:"cs-b-opts",role:"radiogroup",children:NS.map(k=>m("button",{"aria-checked":g===k.id,className:g===k.id?"cs-b-opt on":"cs-b-opt","data-mode":k.id,onClick:s(
()=>y(k.id),"onClick"),onKeyDown:A,role:"radio",tabIndex:g===k.id?0:-1,type:"button",children:[a("i",{"aria-hidden":!0,className:"cs-b-opt-dot"}),m("span",{children:[a("b",{children:k.title}),a("span",
{children:k.text}),a("em",{children:k.ends})]})]},k.id))})]})}s(ql,"BuildNewGame");function RS(){let e=new Map,t=new Map,n=s(r=>{if(!e.has(r))throw new Error(`unknown UI slot "${r}": declare it in the host page's index.js (slots: { '${r}': '...' })`)},"known");return{declare(r,o,i){
if(e.has(r))throw new Error(`UI slot "${r}" is declared by both ${e.get(r).owner} and ${o}: one page hosts each slot`);e.set(r,{owner:o,doc:i}),t.set(r,[])},declared:s(()=>new Map(e),"declared"),fill(r,o,i){
if(n(r),typeof o!="function")throw new Error(`${i} contributes something that is not a component to the UI slot "${r}"`);t.get(r).push(o)},contributions(r){return n(r),t.get(r)}}}s(RS,"createSlots");var Zu=RS();
function Xr({name:e,props:t={},slots:n=Zu}){let r=n.contributions(e);return r.length?r.map((o,i)=>a(o,{...t},`${e}:${i}`)):null}s(Xr,"Slot");var pn=Bt(null),sp=Bt(!1),gr=new Map,qn=new Map,$l=new Set,Zr=new Set,np=xe(0),rb=200,ep=32*1024*1024,BS=15e3,aa={state:"loading"},ob={state:"none"},Wl=0,tp=0,rp=!1,sb=s((e,t,n)=>JSON.stringify([n,e,t]),
"assetKey"),op=s(e=>gr.get(e)??qn.get(e),"findAsset"),ib=s(e=>!!e?.failedAt&&Date.now()-e.failedAt>BS,"expired");function ip(e){let t=qn.get(e);t&&(Wl-=t.bytes,qn.delete(e),$l.delete(e))}s(ip,"dropCac\
hedAsset");function MS(e){let{dataUrl:t="",...n}=e.result.asset??{},r=2*(e.key.length+t.length+JSON.stringify(n).length),o=qn.size<rb&&Wl+r<=ep;if(!(r>ep||!e.listeners.size&&!o))for(e.bytes=r,qn.set(e.
key,e),e.listeners.size||$l.add(e.key),Wl+=r;qn.size>rb||Wl>ep;)ip($l.values().next().value??qn.keys().next().value)}s(MS,"keepCachedAsset");async function PS(e){let{path:t,version:n,root:r}=e,o=ob;try{
let i=typeof n=="string"&&n.startsWith("reply:")&&Number(n.slice(6))||null,l=await ye(Xm,{path:t,root:r,...i?{at:i}:{}},2e4);o=l?.ok&&typeof l.dataUrl=="string"?{state:"ok",asset:l}:{state:"none",code:l?.
code??null}}catch{}if(gr.get(e.key)===e&&!(!e.listeners.size&&(gr.delete(e.key),o.state!=="ok"))){e.result=o,e.failedAt=o.state==="ok"?0:Date.now(),MS(e);for(let i of e.listeners)i(o)}}s(PS,"loadAsset");
function TS(){for(rp=!1;tp<4&&Zr.size;){let e=Zr.values().next().value;if(Zr.delete(e),!e.listeners.size){gr.delete(e.key);continue}tp+=1,PS(e).finally(()=>{tp-=1,ab()})}}s(TS,"pumpAssets");function ab(){
!rp&&Zr.size&&(rp=!0,queueMicrotask(TS))}s(ab,"scheduleAssetPump");function ap(e,t,n,r){let o=sb(e,t,n),i=op(o),l=ib(i);if(i?l?(ip(o),i.result=aa,i.failedAt=0,Zr.add(i)):qn.delete(o)&&(qn.set(o,i),$l.
delete(o)):(i={key:o,path:e,version:t,root:n,listeners:new Set,result:aa,failedAt:0},Zr.add(i)),gr.set(o,i),i.listeners.add(r),ab(),l)for(let c of i.listeners)c(i.result);else i.result!==aa&&r(i.result);
return()=>{i.listeners.delete(r),i.listeners.size||queueMicrotask(()=>{i.listeners.size||gr.get(o)!==i||(Zr.delete(i)||i.result!==aa)&&gr.delete(o)})}}s(ap,"subscribeAsset");function Hl(...e){let t=new Set(
e.filter(Boolean)),n=s(r=>t.has(r.path)||t.has(r.result.asset?.path),"matches");for(let[r,o]of qn)n(o)&&ip(r);for(let[r,o]of gr)n(o)&&(gr.delete(r),Zr.delete(o));np.set(np.get()+1)}s(Hl,"forgetAsset");
function lp(){return re(np)}s(lp,"usePutBack");function $t(e,t){let n=lp(),r=tt(pn),o=tt(sp),i=e?sb(e,t,r):null,l=i&&!o?ib(op(i)):!1,c=Ge(d=>e&&!o?ap(e,t,r,d):()=>{},[e,t,r,n,l,o]);return Vm(c,()=>i?op(
i)?.result??aa:ob)}s($t,"useAsset");function eo(e,t){let n=tt(pn),r=$t(e,t),{state:o,asset:i}=r,l=I(null);ce(()=>{o!=="loading"&&(l.current=o==="ok"?{path:e,version:t,root:n,asset:i}:null)},[e,t,n,o,i]);
let c=l.current;return o==="loading"&&c?.path===e&&c.version===t&&c.root===n?{state:"ok",asset:c.asset}:r}s(eo,"useAssetPreview");function Yl(e){let t=/^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(e??"").trim());return t?t.slice(1).map(Number):null}s(Yl,"parts");function tn(e,t){let[n,r]=[Yl(e),Yl(t)];if(!n||!r)return!1;let o=n.findIndex(
(i,l)=>i!==r[l]);return o!==-1&&n[o]>r[o]}s(tn,"isNewer");function cp(e,t,n){return Yl(n)?(Array.isArray(e)?e:[]).filter(r=>tn(r.version,t)&&!tn(r.version,n)):[]}s(cp,"releasesBetween");function Ht(e){
return Yl(e)?.join(".")??null}s(Ht,"stable");async function la(e){let n=(await xt(e.route,"plugins.manage",{action:"list"},6e4))?.plugins?.find(r=>(r?.key||r?.name)===H);return n?.catalog_name&&n.update_available&&(await xt(e.route,Ct,{catalog_only:!0},
15e3))?.follows_catalog!==!0?{...n,update_available:!1}:n??null}s(la,"readPlugin");function dp(e,t){if(e?.update_available!==!0)return null;let n=e.catalog_name;if(!n&&e.pinned_sha)return null;let r=n?
e.catalog_sha:e.update_target;if(!r||r===e.installed_sha)return null;let o=Ht(n?e.catalog_version:r);return o&&t&&!tn(o,t)?null:{source:n?"catalog/"+n:"git",revision:r,latest:o}}s(dp,"offerFor");function qs(e,t){
return e&&t&&e.source===t.source&&e.revision===t.revision&&e.latest===t.latest}s(qs,"sameOffer");var Vl=s(e=>e.catalog_name?"catalog/"+e.catalog_name:"git","sourceOf");function up(e,t,n){let r=e?.revision;
return{source:e?.source,revision:r,sha:t||(Ht(r)?null:r),expected:n??e?.latest}}s(up,"activationTarget");function lb({revision:e,sha:t}){return e&&!Ht(e)&&t&&e!==t}s(lb,"conflictingCommits");function pp(e,t){
let n=Ht(t.version);return e.source&&Vl(t)!==e.source||e.sha&&t.installed_sha&&e.sha!==t.installed_sha||lb(e)||e.expected&&n&&e.expected!==n&&n!==Ht(e.from)}s(pp,"differentInstall");function cb(e,t){return!e.
sha||e.source!==Vl(t)?!1:t.installed_sha?e.sha===t.installed_sha:!t.catalog_name&&lb(e)}s(cb,"sameReply");function db(e,t){let n=Ht(t.version);if(!t.installed_sha&&!tn(n,e.from))return null;let r=cb(e,
t);return{external:!0,replaced:!0,source:Vl(t),expected:n,sha:t.installed_sha??(r?e.sha:null),root:e.root,from:e.from,at:Date.now(),deferred:!!(e.deferred&&n&&n===e.expected),restart:r&&e.restart,gateways:r?
e.gateways:[],processes:r?e.processes:{}}}s(db,"replacementFor");async function ub(e,t,n,r){let o=await la(e);if(!o)throw new Error("Hermes could not confirm the installed plugin.");let i=dp(o,t);if(r){
let l=up(r.offer,r.sha,r.expected),c=l.sha,d=tn(o.version,r.from??t);if(o.pinned_sha&&!o.catalog_name)return{changed:o};if(pp({...l,from:r.from},o)&&!(r.confirmed&&cb(l,o)))return{changed:o};if(r.confirmed||
c&&o.installed_sha===c||!c&&d||d&&!o.installed_sha&&!o.catalog_name&&!i){let u=!r.confirmed&&!o.installed_sha&&d?{external:!0,source:Vl(o),expected:Ht(o.version)}:null;return{reload:!0,restart:r.restart,
external:u}}if(i&&r.offer&&!qs(i,r.offer))return{changed:o};if(!r.offer&&!r.from)return{changed:o};throw new Error("Hermes could not confirm the earlier installation. Check Hermes Market before contin\
uing.")}return n&&!qs(n,i)?{changed:o}:{offer:i}}s(ub,"checkOffer");var Ql=s(e=>xt(e.route,Ct,{sync:!1,activation_only:!0},15e3),"identity");async function fp(e,t,n){let r=await Ql(e);if(!r?.ok||r.plugin?.root!==n||r.plugin.installed_in?.profile!==t.profile)throw new Error(
"Check the HermRetro installation for each profile in Hermes Market.");return r.process}s(fp,"installedProcess");async function Jl(e,t,n){let r=t&&t.profile!==e.profile?[e,t]:[e],o=await Promise.all(r.
map(async i=>{let l=await fp(i,e,n);return[i.profile,l]}));return Object.fromEntries(o)}s(Jl,"checkInstallation");var Xl=["Downloading and checking the new version","Loading it into the hermretro profile","Checking activation"],to="update",Ho="updatePending",_S=3e5;function kn(e,t,n,r){return xt(e.route,t,n,r)}s(
kn,"requestOn");async function Yo(e,t){let n=e?.linked?null:e?.profile??null;if(!n)return null;let r=t.connectionId??"local";if(typeof z.profileRoutes!="function"||typeof z.requestProfile!="function")
return null;let i=(await z.profileRoutes().catch(()=>[])??[]).find(l=>ct(l)===n&&(l.connectionId??"local")===r);return i&&t===de()?{route:i,profile:n}:null}s(Yo,"installTarget");async function Ws(e=!1){
let t=de(),n=pt();if(n?.route?.connectionId===(t.connectionId??"local")&&ct(n.route)===we)return{route:n.route,profile:we,owner:t};if(typeof z.profileRoutes!="function"||typeof z.requestProfile!="func\
tion"){if(e)throw new Error("this Hermes cannot reach the hermretro profile from here");return null}let o=(await z.profileRoutes()??[]).find(i=>ct(i)===we&&(i.connectionId??"local")===(t.connectionId??
"local"));if(t!==de())throw new Error("The active Hermes profile changed.");if(o)return{route:o,profile:we,owner:t};if(e)throw new Error("the hermretro profile is not reachable right now");return null}
s(Ws,"studioReloadTarget");var IS=new Set(["starting","working","waiting","streaming"]);async function Yt(e){if(!e)return[];let t=await kn(e,"session.active_list",{},15e3);if(!Array.isArray(t?.sessions))
throw new Error("The studio could not confirm active chats.");return t.sessions.filter(n=>IS.has(n?.status)).map(n=>String(n.title||n.preview||"a chat").trim())}s(Yt,"busyChats");function Wn(e,t="upda\
te"){let n=e.slice(0,2).map(r=>`"${r}"`).join(" and ");return e.length===1?`A game is being built in ${n}. You can ${t} when it finishes.`:`Games are being built in ${e.length} chats (${n}${e.length>2?
"…":""}). You can ${t} when they finish.`}s(Wn,"busySentence");function mp(e){return!!(e.restart_required||e.gateway_reloaded===!1||e.activation?.load_error||e.activation?.missing_dependencies?.length)}
s(mp,"activationProblem");async function DS(e){if(e.owner&&e.owner!==de())throw new Error("The active Hermes profile changed.");let t=e.route;if(!t?.connectionId){let o=e.owner;if(!o||typeof z.profileRoutes!=
"function")return!1;let i=ct(t)??e.profile??o.profile;if(t=(await z.profileRoutes())?.find(c=>c.connectionId===(o.connectionId??"local")&&ct(c)===i),!t||o!==de())return!1}let n=s(o=>z.requestProfile(t,
"plugins.manage",{action:"toggle",name:H,enable:o},6e4),"toggle");await n(!1).catch(()=>null);let r=null;for(let o=0;o<2&&!r?.ok;o+=1)r=await n(!0).catch(()=>null);if(!r?.ok)throw new Error("hermretro\
 could not be switched back on in the hermretro profile.");return!mp(r)}s(DS,"reloadStudio");async function pb({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:i=s(()=>{},"onWaiting"),
waitMs:l=2e3,checkTries:c=5}){for(let u=0;;){let p;try{p=await r(),u=0}catch(f){if(u+=1,u>=c)return{ok:!1,error:`Could not check whether a game is being built (${String(f?.message??f)})`};p=null}if(p&&
!p.length)break;p&&i(p),await new Promise(f=>globalThis.setTimeout(f,l))}if(i(null),e&&t.profile===we&&e.profile!==we){let u=await o();if(u)return{ok:!1,error:u};if(t.owner&&t.owner!==de())return{ok:!1,
error:"The active Hermes profile changed."};let p;try{p=await kn(e,hl,{},24e4)}catch(f){p={ok:!1,error:String(f?.message??f)}}if(!p?.ok)return{ok:!1,error:`the hermretro profile's settings were not up\
dated (${p?.error??"no answer"})`};try{let f=await r();if(f.length)return{ok:!1,error:Wn(f,"reload")}}catch(f){return{ok:!1,error:String(f.message??f)}}}let d=await o();if(d)return{ok:!1,error:d};try{
let u=n&&e?await fp(t,e,n):void 0;return{ok:!0,reloaded:await DS(t),process:u}}catch(u){return{ok:!1,error:String(u?.message??u)}}}s(pb,"loadIntoStudio");async function ca({install:e,studio:t,options:n={},
version:r,expected:o,latest:i,root:l,owner:c,pending:d,busy:u=s(async()=>[],"busy"),confirmInstallIdle:p,onStep:f=s(()=>{},"onStep"),onWaiting:h=s(()=>{},"onWaiting"),mark:g=s(()=>{},"mark"),refused:x=s(
()=>{},"refused"),remember:y=s(()=>{},"remember"),waitMs:b=2e3,checkTries:S=5}){let v,A={...d?.processes};try{if(d?.root&&d.root!==l)throw new Error("The HermRetro installation changed.");if(v=await ub(
e,r,o,d),l&&!v.changed&&(v.offer||v.reload)){A=await Jl(e,t,l);let M=d?.processes?.[e.profile];d?.restart&&M&&(A[e.profile]=M)}}catch(M){return{kind:d?"partial":"failed",error:String(M.message??M)}}if(v.
changed)return d&&x(),{kind:"changed",row:v.changed,error:"Check for updates again on the hermretro page."};if(!v.reload&&!v.offer)return{kind:"current"};let k;try{k=await u()}catch(M){return{kind:"fa\
iled",error:`Could not check whether a game is being built (${String(M?.message??M)})`}}if(k.length)return{kind:"busy",chats:k};let w=await p();if(w)return{kind:"failed",error:w};if(c&&c!==de())return{
kind:"failed",error:"The active Hermes profile changed."};f(0);let E;if(v.reload)E={ok:!0,restart_required:v.restart};else{if(g({root:l,processes:A,offer:v.offer,expected:i,from:r})===!1)return{kind:"\
failed",error:"Could not save update progress."};let M=s(B=>(d||x(),B),"refuse");try{E=await kn(e,"plugins.manage",{action:"update",name:H,...n},_S)}catch(B){let T=String(B?.message??B??"The update di\
d not finish.");return typeof B?.code=="number"?M({kind:"failed",error:T}):{kind:"partial",error:`Hermes's answer was lost (${T}), so the update may not have finished`}}if(E?.scan_blocked){let B=Array.
isArray(E.scan_findings)?E.scan_findings:[];return M(E.scan_verdict==="caution"&&!n.force?{kind:"review",findings:B,lines:[],retry:{...n,force:!0}}:{kind:"blocked",error:`Hermes's security check stopp\
ed this version (${E.scan_verdict??"blocked"}).`})}if(E?.consent_required)return M(n.accept_capabilities?{kind:"failed",error:E.error??"Hermes did not apply the update."}:{kind:"review",findings:[],lines:Array.
isArray(E.delta_lines)?E.delta_lines:[],retry:{...n,accept_capabilities:!0}});if(!E?.ok)return M({kind:"failed",error:E?.error??"The update did not finish."});if(E.unchanged)return M({kind:"current"});
if(g({root:l,processes:A,offer:v.offer,expected:i,from:r,confirmed:!0,restart:mp(E),sha:E.sha})===!1)return{kind:"partial",error:"Could not save update progress."}}if(c&&c!==de())return{kind:"partial",
error:"The active Hermes profile changed."};let C=(v.reload?v.restart:mp(E))?[e.profile]:[];if(f(1),t&&t.profile!==e.profile){let M=await pb({install:e,studio:t,root:l,busy:u,confirmInstallIdle:p,onWaiting:h,
waitMs:b,checkTries:S});if(!M.ok)return{kind:"partial",error:M.error};M.reloaded||(C.push(t.profile),A[t.profile]=M.process)}f(2);let K=v.offer??d?.offer,P=C.length>0,U=v.external??up(K,E.sha??d?.sha,
d?d.expected:i);return y({result:"updated",restart:P,gateways:C,processes:A,at:Date.now(),...U}),{kind:"updated",restart:P}}s(ca,"runUpdate");async function da({install:e,studio:t,root:n,busy:r=s(async()=>[],
"busy"),confirmInstallIdle:o,loadedNow:i=s(()=>{},"loadedNow"),onWaiting:l,waitMs:c,checkTries:d}){let u;try{u=await r()}catch(f){return{kind:"failed",error:`Could not check whether a game is being bu\
ilt (${String(f?.message??f)})`}}if(u.length)return{kind:"busy",chats:u};let p=await pb({install:e,studio:t,root:n,busy:r,confirmInstallIdle:o,onWaiting:l,waitMs:c,checkTries:d});return p.ok?p.reloaded?
(i(),{kind:"reloaded"}):{kind:"restart",gateway:t.profile??we,process:p.process}:{kind:"failed",error:p.error}}s(da,"runReload");var hp="0.28.2:e76d8f2710082ae0aa431ec500559845c24ab1786f347c0d3494ab60595debd7";async function fb(e,t,n){let r=de(),o=await Yo(e,r);if(!o||(r.connectionId??"local")!==e.connectionId)throw new Error("Installation unavailable.");let i=n&&e.profile!==
we?await Yo({profile:we},r):null;if(n&&e.profile!==we&&!i)throw new Error("Studio unavailable.");let l=t.source||t.sha||t.expected,[c,d,u]=await Promise.all([Ql(o),i&&Ql(i),l&&la(o)]);if(r!==de())throw new Error(
"The Hermes profile changed.");let p=[[c,e.profile]];if(i&&p.push([d,we]),l){if(!u)return{restartFor:"manager"};if(pp(t,u)){let g=db(t,u);return g?{replacement:g}:{restartFor:"manager"}}if(u.catalog_name&&
!u.installed_sha||u.pinned_sha&&!u.catalog_name&&!t.replaced)return{restartFor:"manager"}}let f=t.gateways??(t.restart?[t.gateway??e.profile]:[]),h={...t.processes};for(let[g,x]of p){let y=g?.plugin;if(!g?.
ok||!y?.root||y.installed_in?.profile!==e.profile||y.root!==c.plugin.root||t.root&&t.root!==y.root)return{restartFor:"manager"};let b=h[x]??t.process,S=b?!!(g.process&&g.process!==b):!t.gateways&&tn(y.
version,t.from);if(g.restart_needed||f.includes(x)&&!S)return h[x]??=b??g.process,{restartFor:"hermes",gateway:x,processes:h};if(g.restart_needed!==!1||!g.desktop_build||!y.version||y.version!==c.plugin.
version||g.desktop_build!==c.desktop_build)return{restartFor:"manager"}}return u?.version&&u.version!==c.plugin.version?{restartFor:"manager"}:t.expected&&t.expected!==Ht(c.plugin.version)?{restartFor:"\
manager"}:c.desktop_build!==hp?{restartFor:e.connectionId==="local"?"app":"manager"}:{version:c.plugin.version}}s(fb,"verifyActivation");function gp(e,t){return!!(t&&e.profile===t&&e.connectionId==="l\
ocal"&&typeof z.restartGateway=="function")}s(gp,"canRestart");async function mb(e,t,n,r){if(e!==de()||!gp(e,t))return!1;let o=await Ws(n),i=await Yo({profile:t},e);if(!i||(await Yt(i)).length||o&&t!==
we&&(await Yt(o)).length)throw new Error("Check that all chats are idle before restarting.");let l=await r();if(l)throw new Error(l);return e!==de()?!1:await z.restartGateway()===!0}s(mb,"restartHere");function bp(e,t){return!e?.profile||e.profile===t.profile&&e.connectionId===t.connectionId}s(bp,"belongs");var Zl=s(e=>JSON.stringify([e.connectionId,e.profile]),"scopeKey");function $s(e,t){let n=Fe(
e,Ho);return n&&bp(n,t)?Ho:Ho+Zl(t)}s($s,"pendingKey");function An(e,t,n){return Me(e,to+Zl(t),n?{...n,...t}:null)}s(An,"saveActivation");function OS(e,t){let n=Fe(e,to+Zl(t));if(n)return n;let r=Fe(e,
to);return!r||!bp(r,t)||Date.now()-Number(r.at??0)>15*6e4&&!r.restart&&!r.sha?null:(An(e,t,r)&&Me(e,to,null),r)}s(OS,"receipt");function hb({ctx:e,scope:t,studioExists:n,status:r,version:o,stale:i,settled:l,
resolving:c,state:d,setState:u,offer:p,latest:f}){let h=Zl(t),g=de(),x=I(null),[y,b]=R(null),[S,v]=R(null),A=S?.key===h?S:Fe(e,"updateLater"+h)??Fe(e,"updateLater"),k=!!(p&&(A?.target===p.revision||f&&
A?.version===f)),w=JSON.stringify([h,p?.source,p?.revision]),E=d.phase==="idle"&&!d.queued,N=x.current?.key===h&&x.current.visit===g,C=!t.profile&&x.current?.connectionId===t.connectionId&&d.phase==="\
partial",K=E?!!(p&&(y===w||!c&&!k)):y===h,P=r?.desktop_build;_(()=>{if(!l)return;let M=Fe(e,"updateVersion"+h),B=!N;if(x.current={key:h,visit:g,connectionId:t.connectionId},!B&&!E)return;if(B){b(null);
let G=Fe(e,$s(e,t));if(G&&bp(G,t)){u({phase:"partial",step:0,error:G.error??null});return}u({phase:"idle",step:0})}let T=OS(e,t);!T&&!i&&(tn(o,M)||P&&P!==hp)&&(T={result:"updated",from:M,external:!0,at:Date.
now(),root:r.plugin.root},An(e,t,T)),T?u({phase:"verify",step:2,marker:T}):!i&&Ht(o)&&!Ht(M)&&Me(e,"updateVersion"+h,o)},[h,g,o,P,i,l]),_(()=>{if(d.phase!=="verify"||!N)return;let M=de(),B=d.marker,T=!0,
G=s(L=>{if(!T||M!==de())return;let D=Fe(e,to+h);if(D&&D.at!==B.at)return;if(L.replacement&&!d.followed&&An(e,t,L.replacement)){u({phase:"verify",step:2,marker:L.replacement,followed:!0});return}L.replacement&&
(L={restartFor:"manager"});let q={step:2,from:B.from,external:B.external};if(!L.version){let $={...B,restart:L.restartFor==="hermes"||B.restart};L.gateway&&Object.assign($,{gateway:L.gateway,processes:L.
processes}),An(e,t,$),u({...q,...L,phase:"restart",marker:$});return}if(!Me(e,"updateVersion"+h,L.version)||!An(e,t,null)){u({...q,phase:"restart",restartFor:"manager",marker:B});return}if(B.replaced&&
!tn(L.version,B.from)){u({phase:"idle",step:0}),b(null);return}u({...q,phase:"done",activated:L.version,revision:B.revision??B.sha}),!B.deferred&&!D?.deferred&&b(h)},"finish");return fb(t,B,n).then(G,
()=>G({restartFor:"manager"})),()=>{T=!1}},[h,d.phase,d.marker,N]),_(()=>{d.phase==="done"&&!K&&p&&p.revision!==d.revision&&(!f||tn(f,d.activated))&&u({phase:"idle",step:0})},[d.phase,K,p?.revision,f]);
let U=s(()=>{if(p){let M={key:h,version:f,target:p.revision};v(M),Me(e,"updateLater"+h,M)}b(null)},"later");return{open:(N||C)&&K,initializedHere:N,later:U,show:s(()=>b(h),"show"),hide:s(()=>b(null),"\
hide"),setOpen(M){if(M)b(E?w:h);else if(E)U();else{if(d.phase==="restart"&&N){let B={...d.marker,deferred:!0};Fe(e,to+h)?.at===B.at&&(An(e,t,B),Me(e,"updateLater"+h,{target:B.revision??B.sha,version:B.
expected}),u({...d,marker:B}))}b(null),d.phase==="done"&&u({phase:"idle",step:0})}}}}s(hb,"useNotices");var gb={idle:["accent","Update ready"],updating:["accent","Updating"],review:["warn","Needs a look"],failed:["bad","Update failed"],restart:["warn","Finish update"],partial:["bad","Finish update"],done:[
"good","Updated"]};function xp({update:e}){if(!e.visible)return null;let{open:t,phase:n,setOpen:r}=e,[o,i]=gb[n]??gb.idle;return a("span",{className:"cs-upd",children:m("button",{"aria-expanded":t,"ar\
ia-haspopup":"dialog","aria-label":`hermretro: ${i}`,className:`cs-chip cs-upd-chip ${o}`,"data-phase":n,onClick:s(()=>r(!0),"onClick"),title:i,type:"button",children:[n==="updating"?a(O,{name:"loadin\
g",size:11,spinning:!0}):a("i",{}),a("span",{className:"cs-lbl",children:i})]})})}s(xp,"UpdateChip");var Hs=xe(!1);function St(){return!!Hs.get()}s(St,"isUpdating");function Vo(){return!!re(Hs)}s(Vo,"useUpdating");function _n(e){Hs.set(!!e)}s(_n,"setUpdating");var fn="hermretro is updating. You can s\
tart again in a moment.";var GS=[["new","New"],["fixed","Fixed"]];function LS({release:e,dated:t}){let n=GS.map(([o,i])=>[o,i,e.notes.filter(l=>l.kind===o)]).filter(([,,o])=>o.length),r=e.date?new Date(e.date).toLocaleDateString(
void 0,{day:"numeric",month:"short"}):"";return m("section",{className:"cs-upd-rel",children:[t?m("div",{className:"cs-upd-relh",children:[a("b",{children:`v${e.version}`}),r?a("span",{children:r}):null]}):
null,...n.map(([o,i,l])=>m("div",{className:"cs-upd-grp",children:[a("span",{className:"cs-upd-tag","data-kind":o,children:i}),a("ul",{children:l.map((c,d)=>a("li",{children:c.text},d))})]},o))]})}s(LS,
"Release");function yp({releases:e}){let t=(e??[]).filter(n=>n.notes?.length);return t.length?a("div",{className:"cs-upd-notes",children:t.map(n=>a(LS,{dated:t.length>1,release:n},n.version))}):null}s(
yp,"ReleaseNotes");function FS(e){let t="M0 70";for(let n=0;n<134;n++){let r=43+8*e+Math.sin(n/7+4*e)*4+Math.sin(n/12+e)*6;t+="V"+Math.round(r)+"h1"}return t+"V70Z"}s(FS,"ridge");var zS=["#6862af","#413f83","#2b2b5d"].map(
(e,t)=>({fill:e,d:FS(t)}));function bb(){return m("svg",{"aria-hidden":"true",className:"cs-upd-scene",viewBox:"0 0 134 70",shapeRendering:"crispEdges",children:[a("defs",{children:m("linearGradient",
{id:"cs-upd-sky",x2:"0",y2:"1",children:[a("stop",{stopColor:"#252454"}),a("stop",{offset:".43",stopColor:"#655ab3"}),a("stop",{offset:".78",stopColor:"#ff9b98"}),a("stop",{offset:"1",stopColor:"#ffcf\
96"})]})}),a("path",{fill:"url(#cs-upd-sky)",d:"M0 0h134v70H0z"}),a("path",{fill:"#fff",d:"M77 15h1v2h2v1h-2v2h-1v-2h-2v-1h2zM115 25h1v2h2v1h-2v2h-1v-2h-2v-1h2zM62 12h1v1h-1zM92 8h1v1h-1zM106 14h1v1h-\
1zM54 22h1v1h-1zM100 18h1v1h-1zM87 13h1v1h-1zM95 5h1v1h-1zM65 26h1v1h-1z"}),a("circle",{cx:"91",cy:"35",r:"12",fill:"#ffe2a3"}),a("path",{fill:"#f9a59b",d:"M78 38h26v1H78zM77 41h25v1H77zM77 44h25v1H77\
z"}),zS.map(({fill:e,d:t})=>a("path",{fill:e,d:t},e)),a("path",{fill:"#191937",d:"M68 70V67H82V63H94V59H101V56H115V50H134V70Z"}),a("path",{fill:"#ece1da",d:"M102 56V35h1V56M102 34h2v2h-2z"}),a("path",
{fill:"#ff776c",d:"M103 36h8v1h4v6h-6v-1h-6z"}),a("path",{fill:"#191937",d:"M115 50v-2h5v-4h-2v-3h2v-3h1v-2h1v-3h1v-3h1v3h1v3h1v3h1v3h2v2h-4v4h9v2z"})]})}s(bb,"Sunset");function vp({releases:e}){let t=e.
filter(o=>o.notes?.length);if(!t.length)return null;let n=t.flatMap(o=>o.notes);if(t.length===1&&n.length<=3)return a(yp,{releases:t});let r=[...t.map(o=>o.notes[0]),...t.flatMap(o=>o.notes.slice(1))].
slice(0,3);return m("div",{className:"cs-upd-scroll",children:[m("section",{className:"cs-upd-highlights",children:[a("h3",{className:"cs-eyebrow",children:"Highlights"}),r.map((o,i)=>m("div",{className:"\
cs-upd-highlight",children:[a("span",{children:a(O,{name:o.kind==="fixed"?"tools":"sparkle",size:17})}),o.text]},i))]}),m("details",{children:[m("summary",{children:["All changes · ",t.length," ",t.length===
1?"release":"releases",a(O,{name:"chevron-down",size:16})]}),a(yp,{releases:t})]})]})}s(vp,"Highlights");function no({title:e,accent:t=null,from:n=null,to:r=null,onClose:o=null,art:i=!1}){return m("div",{className:i?"cs-upd-head cs-upd-sunset":"cs-upd-head",children:[i&&a(bb,{},"art"),a("p",{className:"c\
s-eyebrow",children:"hermretro"}),m("h2",{className:"cs-word",children:[e,t?a("span",{children:` ${t}`}):null]}),n&&r?m("div",{className:"cs-upd-ver",children:["v"+n,a(O,{name:"arrow-right",size:12}),
a("b",{children:"v"+r})]}):null,o?a("button",{"aria-label":"Close",className:"cs-upd-x",onClick:o,type:"button",children:a(O,{name:"close",size:16})}):null]})}s(no,"UpdateHead");var ro=s(({children:e})=>a(
"div",{className:"cs-upd-foot",children:e}),"UpdateFoot"),Qo=s(()=>a("span",{className:"cs-upd-fill"}),"Fill");function ec({text:e}){return e?m("p",{className:"cs-upd-wait",role:"status",children:[a(O,
{name:"clock",size:13}),e]}):null}s(ec,"WaitLine");function xb({update:e}){return e.queued?a(j,{disabled:!0,size:"sm",variant:"default",children:"Waiting…"}):a(j,{disabled:!!e.blocked&&!e.queueable,
onClick:e.start,size:"sm",variant:"default",children:"Update"})}s(xb,"UpdateButton");function US({step:e,waiting:t}){let n=t?.length?Xl.map((r,o)=>o===1?`Waiting for "${t[0]}" to finish building`:r):Xl;return a("ol",{className:"cs-upd-steps",children:n.map((r,o)=>m("li",{"data-state":o<
e?"done":o===e?"now":"todo",children:[o<e?a(O,{name:"check",size:13}):o===e?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),r]},r))})}s(US,"Steps");function jS({review:e}){let t=e.findings.length?
e.findings.slice(0,6).map(n=>`${String(n.severity??"").toUpperCase()}  ${n.file??""}:${n.line??""}  ${n.description||n.category||""}`):e.lines.slice(0,8);return t.length?a("pre",{className:"cs-upd-pre",
children:t.join(`
`)}):null}s(jS,"Findings");var ua=s((e,t="p")=>a("p",{className:"cs-upd-text",children:e},t),"p");function qS(e,t){let n={from:e.version,to:e.latest},r=a(j,{onClick:e.openPlugins,size:"sm",variant:"li\
nk",children:"Open Hermes Market → Plugins"},"plugins");switch(e.phase){case"updating":return[a(no,{title:"Updating",...n},"h"),a("div",{className:"cs-upd-bar",children:a("i",{style:{width:`${(e.step+
1)/Xl.length*100}%`}})},"bar"),a(US,{step:e.step,waiting:e.waiting},"s"),a(ro,{children:a("span",{className:"cs-upd-note",children:"You can keep using Hermes."})},"f")];case"review":return[a(no,{title:"\
Review the new version",onClose:t,...n},"h"),m("div",{className:"cs-upd-body",children:[ua(e.review?.findings?.length?"Hermes's security check found something to look at before installing it. Nothing \
has changed yet.":"The new version adds to what hermretro can do in Hermes. Nothing has changed yet."),e.review?a(jS,{review:e.review},"f"):null]},"b"),a(ro,{children:[a(j,{onClick:e.cancel,size:"sm",
variant:"ghost",children:"Cancel"},"no"),a(Qo,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.agree,size:"sm",variant:"default",children:"Install anyway"},"yes")]},"f")];case"failed":return[a(no,{title:"\
Couldn't update",onClose:t},"h"),a("div",{className:"cs-upd-body",children:ua(`${e.error??"The update did not finish."} Nothing was changed${e.version?`; you are still on ${e.version}`:""}.`)},"b"),a(
ro,{children:[r,a(Qo,{},"fill"),a(j,{disabled:!!e.blocked,onClick:e.start,size:"sm",variant:"default",children:"Try again"},"again")]},"f")];case"partial":return[a(no,{title:"Almost there",onClose:t},
"h"),a("div",{className:"cs-upd-body",children:e.uncertain?ua(e.error||"Hermes could not confirm the installation."):ua(`The new version is installed, but ${String(e.error??"its last steps did not fin\
ish").replace(/\.$/,"")}. Finish the update to load it everywhere.`)},"b"),a(ec,{text:e.blocked},"w"),a(ro,{children:[r,a(Qo,{},"fill"),e.uncertain&&a(j,{disabled:!e.canFinish,onClick:e.discard,size:"\
sm",variant:"ghost",children:"Dismiss request"},"discard"),a(j,{disabled:!e.canFinish||!!e.blocked,onClick:e.finish,size:"sm",variant:"default",children:"Finish update"},"finish")]},"f")];case"restart":{
let o=e.restartFor==="app",i=e.restartFor==="hermes",l=o?"Select “Reload desktop plugins” in the command palette, or quit and reopen Hermes Desktop.":i?`Restart the ${e.gateway} gateway to finish \
loading HermRetro.`:"Check the installed version and Desktop copy in Hermes Market → Plugins.",c=o&&e.commands?a(j,{onClick:e.commands,size:"sm",variant:"default",children:"Open commands"},"commands"):
i&&e.restart?a(j,{onClick:e.restart,disabled:e.restarting||!!e.blocked,size:"sm",variant:"default",children:"Restart gateway"},"gateway"):r;return[a(no,{title:"Update installed",onClose:t},"h"),a("div",
{className:"cs-upd-body",children:ua(l)},"b"),a(ec,{text:e.restartError||i&&e.blocked},"w"),a(ro,{children:[a(j,{onClick:t,size:"sm",variant:"ghost",children:"Later"},"later"),a(Qo,{},"fill"),!o&&a(j,
{onClick:e.recheck,disabled:e.restarting,size:"sm",variant:"ghost",children:"Check again"},"check"),c]},"f")]}case"done":return[a(no,e.external?{title:"What’s",accent:"new",from:e.from,to:e.version,
onClose:t,art:!0}:{title:"You’re on",accent:e.version,onClose:t,art:!0},"h"),a(vp,{releases:e.installedNotes},"n"),a(ro,{children:[m("span",{className:"cs-upd-ok",children:[a(O,{name:"check",size:13}),
"Ready to use"]},"ok"),a(Qo,{},"fill"),a(j,{onClick:t,size:"sm",variant:"default",children:"Done"},"done")]},"f")];default:return[a(no,{title:"Update",accent:"available",art:!0,onClose:t,...n},"h"),a(
vp,{releases:e.notes},"n"),e.notes.length?null:m(j,{className:"cs-upd-link",onClick:e.whatsNew,size:"sm",variant:"link",children:["What's new",a(O,{name:"link-external",size:12})]},"new"),a(ec,{text:e.
blocked},"w"),a(ro,{children:[a(j,{onClick:e.queued?e.cancel:t,size:"sm",variant:"ghost",children:e.queued?"Cancel":"Later"},"later"),a(Qo,{},"fill"),a(xb,{update:e},"go")]},"f")]}}s(qS,"content");var WS='\
summary, button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';function wp({update:e}){let{open:t,phase:n,setOpen:r}=e,o=n==="idle"&&!e.queued||n==="done",i=n!=="up\
dating",l=s(()=>r(!1),"close"),c=I(null),d=t&&!(n==="idle"&&!e.ready);return _(()=>{if(!d)return;let u=document.activeElement,p=s(()=>[...c.current?.querySelectorAll(WS)??[]],"inside");(p()[0]??c.current)?.
focus();let f=s(h=>{if(h.key!=="Tab")return;let g=p();if(!g.length){h.preventDefault();return}let x=g.indexOf(document.activeElement),y=h.shiftKey?x<=0?g.length-1:x-1:x===-1||x===g.length-1?0:x+1;h.preventDefault(),
g[y].focus()},"tab");return window.addEventListener("keydown",f,!0),()=>{window.removeEventListener("keydown",f,!0),u?.focus?.()}},[d]),_(()=>{if(!d||!i)return;let u=s(p=>{(o||p.key==="Escape")&&(p.preventDefault(),
p.stopImmediatePropagation(),r(!1))},"escape");return window.addEventListener("keydown",u,!0),()=>window.removeEventListener("keydown",u,!0)}),d?a("div",{className:"cs-upd-scrim",onClick:s(u=>{i&&u.target===
u.currentTarget&&(u.stopPropagation(),l())},"onClick"),children:a("div",{"aria-label":"hermretro update","aria-modal":"true",className:"cs-upd-dlg",ref:c,role:"dialog",tabIndex:-1,children:qS(e,i?l:null)})}):
null}s(wp,"UpdateDialog");var kp=`.cs-top-end{align-items:center;gap:10px}.cs-upd{position:relative}.cs-upd-chip{appearance:none;border:0;color:var(--ui-text-primary);cursor:pointer;font-weight:700;letter-spacing:.08em;text-tr\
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
opacity:.7}.cs-upd-scrim{padding:12px}}`;var tc=30*6e4,$S=5e3,HS=s(e=>`The game tools are being installed. You can ${e} when that finishes.`,"installingSentence");function YS(e,t){return t?"The game tools are being installed. The update star\
ts as soon as that finishes.":e.length===1?`"${e[0]}" is building. The update starts as soon as it finishes.`:`Games are being built in ${e.length} chats. The update starts as soon as they finish.`}s(
YS,"queuedSentence");function Ap({ctx:e,status:t,running:n,installing:r=!1,installError:o=null,confirmInstallIdle:i}){let l=qe(),c=t.data?.plugin?.installed_in??null,d=c&&!c.linked?c.profile??null:null,
u=t.data?.plugin?.version??null,p=de(),f={connectionId:p.connectionId??"local",profile:d},h=$s(e,f),g=[H,"plugin-update",d,f.connectionId],x=ve({queryKey:g,queryFn:s(async()=>{let te=await Yo(c,p);return te?
{target:te,row:await la(te)}:{target:null,row:null}},"queryFn"),enabled:n&&!!d,refetchInterval:tc,staleTime:tc/2,refetchOnWindowFocus:!1,retry:!1}),[y,b]=R({phase:"idle",step:0}),S=!!t.data?.restart_needed,
v=n&&!!d&&!t.isFetching&&!t.isPlaceholderData&&!t.isError,A=x.data?.target??null,k=x.data?.row??null,w=n&&d&&A&&!S&&!x.isError?dp(k,u):null,E=!!(w&&!w.latest),N=ve({queryKey:[H,"releases",E],queryFn:s(
async()=>(await Zt(Bh,{tags:E},3e4)).data,"queryFn"),enabled:n&&!!d&&(!!w||y.phase==="done"),refetchInterval:tc,staleTime:tc/2,refetchOnWindowFocus:!1,retry:!1}),C=N.data?.ok?N.data.releases:[],K=w?.latest??
(E?Ht(C.find(te=>te.sha===w.revision)?.version):null),P=!!w&&(!K||tn(K,u)),U=cp(C,u,K),M=!!(t.data?.profile?.is_studio||t.data?.profile?.studio?.exists),{open:B,setOpen:T,later:G,show:L,hide:D,initializedHere:q}=hb(
{ctx:e,scope:f,version:u,stale:S,state:y,setState:b,settled:v,studioExists:M,status:t.data,resolving:E&&N.isFetching&&!N.data,offer:P?w:null,latest:K}),$=I(!1),W=I({tried:!1,after:-1}),ae=v&&q&&S,Y=P&&
y.phase==="idle"&&(B||!!y.queued)||y.phase==="partial"||ae,V=ve({queryKey:[H,"update-busy",f.connectionId],queryFn:s(async()=>Yt(await Ws(M)),"queryFn"),enabled:n&&Y,refetchInterval:$S,retry:!1}),ne=y.
raced&&(V.dataUpdatedAt??0)>y.racedAt,Z=!ne&&y.raced||(Array.isArray(V.data)?V.data:[]);_(()=>{ne&&b(te=>({...te,raced:void 0,racedAt:void 0}))},[ne]);let ee=s(te=>r?HS(te):o||(Z.length?Wn(Z,te):null),
"blockedFor"),he=ee("update"),pe=s(async(te={options:{},offer:w,latest:K,owner:p,profile:d})=>{if($.current||!A)return;let me=Fe(e,h),le=!!me,{options:ue}=te;if(te.owner!==de()||te.profile!==d||!le&&!qs(
te.offer,w)){b({phase:"idle",step:0}),D();return}if(L(),he){o||b(Le=>({...Le,queued:te}));return}$.current=!0,_n(!0),b({phase:"updating",step:0});let ge,We;try{let Le=null;try{Le=await Ws(M)}catch(De){
ge={kind:"failed",error:`Could not reach the hermretro profile (${String(De?.message??De)})`}}ge??=await ca({install:A,studio:Le,options:ue,expected:te.offer,latest:te.latest,root:t.data?.plugin?.root,
owner:p,pending:me,version:u,busy:s(()=>Yt(Le),"busy"),confirmInstallIdle:i,onStep:s(De=>b(oe=>({...oe,step:De})),"onStep"),onWaiting:s(De=>b(oe=>({...oe,waiting:De})),"onWaiting"),mark:s(De=>Me(e,h,{
...f,...De,at:Date.now()}),"mark"),refused:s(()=>Me(e,h,null),"refused"),remember:s(De=>{We={...De,from:me?.from??u,root:t.data?.plugin?.root},An(e,f,We)&&Me(e,h,null)},"remember")})}finally{$.current=
!1,_n(!1)}if(p!==de())return;if(ge.kind==="changed"){l.setQueryData(g,{target:A,row:ge.row}),b({phase:"idle",step:0}),D();return}l.invalidateQueries({queryKey:[H]}),ge.kind==="partial"||Fe(e,h)&&["fai\
led","blocked"].includes(ge.kind)?(Me(e,h,{...Fe(e,h),at:Date.now(),error:ge.error??null}),b({phase:"partial",step:0,error:ge.error??null})):ge.kind==="updated"?b({phase:"verify",step:2,marker:We}):ge.
kind==="current"?(b({phase:"idle",step:0}),G(),z.notify({kind:"success",message:"hermretro is already up to date."})):ge.kind==="busy"?b(Le=>({phase:le?"partial":"idle",step:0,error:le?Le.error??null:
null,queued:le?!1:te,raced:ge.chats,racedAt:V.dataUpdatedAt??0})):ge.kind==="review"?b({phase:"review",step:0,review:ge,attempt:te}):b({phase:"failed",step:0,error:ge.error,attempt:te})},"start"),F=s(
async()=>{if($.current)return;$.current=!0,_n(!0),b({phase:"updating",step:1});let te;try{let me=null;try{let ue=de();me=await Ws(M)??{...ue.discovery.selection,owner:ue}}catch(ue){te={kind:"failed",error:`\
Could not reach the hermretro profile (${String(ue?.message??ue)})`}}let le=await Yo(c,p);if(!te&&!le&&d&&d!==we&&(te={kind:"failed",error:`Could not reach the ${d} profile, where hermretro is install\
ed`}),!te&&le&&t.data?.plugin?.root)try{await Jl(le,me,t.data.plugin.root)}catch(ue){te={kind:"failed",error:String(ue.message??ue)}}te??=await da({root:t.data?.plugin?.root,install:le,studio:me,busy:s(
()=>Yt(me),"busy"),confirmInstallIdle:i})}finally{$.current=!1,_n(!1)}if(p===de()){if(te.kind==="busy")W.current={tried:!1,after:Date.now()},b({phase:"idle",step:0});else if(te.kind==="failed")b({phase:"\
partial",step:0,error:te.error,reloadOnly:!0});else{let me=te.kind==="restart",le={result:"updated",external:!0,restart:me,gateways:me?[te.gateway]:[],processes:me?{[te.gateway]:te.process}:{},from:u,
at:Date.now(),root:t.data?.plugin?.root};An(e,f,le),b({phase:"verify",step:2,marker:le})}l.invalidateQueries({queryKey:[H]})}},"reload"),X=ae&&["idle","failed"].includes(y.phase)&&Array.isArray(V.data)&&
(V.dataUpdatedAt??0)>W.current.after&&!ee("reload");_(()=>{v&&q&&!S&&(W.current={tried:!1,after:-1})},[v,q,S]),_(()=>{X&&!W.current.tried&&!$.current&&(W.current={...W.current,tried:!0},F())},[X]),_(()=>{
let te=y.queued||y.attempt;te&&(!qs(te.offer,w)||te.owner!==p||te.profile!==d)?(b({phase:"idle",step:0}),D()):y.queued&&y.phase==="idle"&&!he&&!$.current&&pe(y.queued)},[y.queued,y.attempt,y.phase,p,d,
he,w?.revision,w?.source,w?.latest]);let ie=s(async()=>{if(!($.current||he)){$.current=!0,_n(!0),b({...y,restarting:!0});try{let te=await mb(p,y.gateway,M,i);if(p!==de())return;te?(l.invalidateQueries(
{queryKey:[H]}),b(me=>({phase:"verify",step:2,marker:me.marker}))):b(me=>({...me,restarting:!1}))}catch(te){p===de()&&b(me=>({...me,restarting:!1,restartError:String(te.message??te)}))}finally{$.current=
!1,_n(!1)}}},"restart"),Be=s(()=>{D(),e.runAction?.("nav.commandPalette")?.ok||z.navigate(No)},"commands"),Ke=y.phase==="verify"?"updating":y.phase,Qe=y.activated??u;return{visible:Ke!=="idle"||q&&P,ready:P,
external:y.external,from:y.from,checked:!!k,linked:!!c?.linked,phase:Ke,step:y.step,blocked:y.queued&&he&&!o?YS(Z,r):he,queued:!!y.queued,queueable:!o,waiting:y.waiting??null,error:y.error??null,discard:s(
()=>{$.current||p!==de()||!q||!v||Fe(e,h)?.confirmed||Me(e,h,null)&&(D(),b({phase:"idle",step:0}),l.invalidateQueries({queryKey:g}))},"discard"),uncertain:Ke==="partial"&&!y.reloadOnly&&!Fe(e,h)?.confirmed,
review:y.review??null,version:Qe,latest:K,notes:U,installedNotes:y.from?cp(C,y.from,Qe):C.filter(te=>te.version===Qe),restartFor:y.restartFor,gateway:y.gateway,restarting:y.restarting,restartError:y.restartError,
restart:gp(p,y.gateway)?ie:null,commands:typeof e.runAction=="function"?Be:null,recheck:s(()=>b({phase:"verify",marker:y.marker,step:2}),"recheck"),open:B,setOpen:T,start:s(()=>{pe()},"start"),canFinish:v&&
q&&(y.reloadOnly||!!A),finish:s(()=>{y.reloadOnly?F():pe()},"finish"),agree:s(()=>{pe({...y.attempt,options:y.review.retry})},"agree"),cancel:s(()=>{b({phase:"idle",step:0}),!y.attempt||qs(y.attempt.offer,
w)?G():D()},"cancel"),whatsNew:s(()=>{e.os?.openExternal?.(wn.releases)},"whatsNew"),openPlugins:s(()=>{D(),z.navigate(No)},"openPlugins")}}s(Ap,"usePluginUpdate");function Sp(e,t){if(e.key!=="Tab")return;let n=[...t.querySelectorAll(":is(input, button, select):not(:disabled)")],r=e.shiftKey?n[0]:n.at(-1);(e.target===r||!n.includes(e.target))&&(e.preventDefault(),
(e.shiftKey?n.at(-1):n[0])?.focus())}s(Sp,"containTab");function Jo({title:e,onCancel:t,onSubmit:n,actions:r,children:o}){let i=I(null);_(()=>{let d=i.current?.ownerDocument.activeElement;return i.current?.
querySelector("input, button")?.focus(),()=>d?.focus?.({preventScroll:!0})},[]);let l=s(d=>{d.key==="Escape"&&t(),Sp(d,i.current)},"keys"),c=a("div",{className:"cs-opt-dlg-acts",children:r.map(d=>a("b\
utton",{className:d.danger?"danger":void 0,disabled:d.disabled,onClick:d.run,type:"button",children:d.label},d.label))});return a("div",{className:"cs-opt-dlg",onKeyDown:l,children:m("div",{"aria-labe\
l":e,className:"cs-opt-dlg-box",ref:i,role:"dialog",tabIndex:-1,children:[a("h3",{children:e}),n?m("form",{onSubmit:s(d=>{d.preventDefault(),n()},"onSubmit"),children:[o,c]}):o,n?null:c]})})}s(Jo,"Opt\
ionsDialog");var oo="Restart Hermes to load the updated plugin.";function VS(e){if(e?.ok===!0)return e;throw Object.assign(new Error(e?.error||"HermRetro could not confirm setup."),{answered:e?.ok===!1,code:e?.code,
browser:e?.browser,source:e?.source})}s(VS,"requireAnswer");function rt({owner:e,route:t,revision:n}){return e===de()&&an(e,t,n)}s(rt,"bindingCurrent");function br(e){return e?.state==="repair_profile"||
e?.profile_state==="owned"&&!e.studio_route&&["installing","verify","connect","repair"].includes(e.state)}s(br,"repairable");async function yb(e,t,n={},r=6e4){let{route:o}=e,i=s(()=>rt(e),"current");if(!i())
throw new Error("The studio connection changed.");let l=await xt(o,t,n,r);if(!i())throw new Error("The studio connection changed.");return l}s(yb,"readAt");async function lt(e,t,n,r){return VS(await yb(
e,t,n,r))}s(lt,"requestAt");async function Ys(e){return!!(await lt(e,Ct,{sync:!1,restart_only:!0})).restart_needed}s(Ys,"restartNeeded");function QS(e,t){let{owner:n,revision:r}=e,o=t?.route,i=mt();if(!o?.
connectionId||o.connectionId!==(n.connectionId??"local")||t.owner!==n||t.revision!==r||!_o(t)||i.selection?.route!==o)return null;let l={owner:n,revision:r,route:o};return lt(l,Fn,{},5e3).then(c=>!rt(
l)||i!==mt()||i.selection?.route!==o||r!==ut.get()||!_o({route:o,data:c})?null:{...l,data:c}).catch(()=>null)}s(QS,"returningProbe");function vb(e,t,n){let{owner:r,route:o}=e,i=ct(o)??n.profile?.name??
r.profile,l=t.find(c=>c.connectionId===(r.connectionId??"local")&&c.targetProfile===i&&c.profile===(o?.profile??r.profile));return{...e,activationRoute:l,data:{state:"legacy",status:n}}}s(vb,"legacy");
async function pa(e,t){let n=await JS(e,t);if(!n.data.studio_route||n.data.player_runtime)return n;let r=await lt(n,Ct,{sync:!1}),o=typeof z.profileRoutes=="function"?await z.profileRoutes():[];return vb(
n,o??[],r)}s(pa,"readFirstRun");async function JS(e,t){let n=ut.get(),r={owner:e,revision:n,route:null},o=QS(r,t),i;try{if(i=await lt(r,Fn),i.studio_route||["welcome","conflict"].includes(i.state))return{
...r,data:i}}catch(u){if(!Ee(u).notLoaded)throw u}if(o&&i?.state==="connect"&&i.completed&&i.profile_state==="owned"){let u=await o;if(u&&rt(u)&&mt().selection?.route===u.route&&["installation","sessi\
on","operation","snapshot"].every(p=>i[p]===u.data[p]&&i[p]===t.data[p]))return u}let c=((typeof z.profileRoutes=="function"?await z.profileRoutes():[])??[]).filter(u=>!u?.connectionId||u.connectionId===
(e.connectionId??"local")).sort((u,p)=>+(ct(p)===we)-+(ct(u)===we)),d=!1;for(let u of c){if(i&&ct(u)!==we)continue;let p={owner:e,revision:n,route:u},f;try{f=await lt(p,Fn)}catch(h){if(Ee(h).notLoaded)
continue;throw h}if(!(i&&f.installation!==i.installation)){if(f.studio_route||!i)return{...p,data:f,stale:!f.studio_route&&ct(u)===we};d||=f.session===i.session}}if(i)return{...r,data:i,stale:d};for(let u of[
...c.filter(p=>ct(p)===we),null,...c.filter(p=>ct(p)!==we)]){let p={owner:e,revision:n,route:u};try{let f=await lt(p,Ct,{sync:!1});if(f.plugin?.id==="hermretro")return vb(p,c,f)}catch(f){if(!Ee(f).notLoaded)
throw f}}throw new Error("Reconnect to a gateway with the current HermRetro plugin.")}s(JS,"readBinding");async function wb(e,t=!1){let n=await pa(de());if(!n.data.studio_route||n.data.session!==e)throw new Error(
"Reconnect to HermRetro to load models.");let r=await yb(n,"model.options",t?{refresh:!0}:{},3e4);if(!Array.isArray(r?.providers))throw new Error("Studio models are unavailable.");return r}s(wb,"studi\
oModels");function fa(e){return e?e.state==="unsupported"?{value:"Unsupported",tone:"warn"}:e.state==="installed"||e.state==="bundled"?{value:"Installed",tone:"good"}:{value:"Install",tone:"warn",missing:!0}:{value:"\
…"}}s(fa,"deviceSoftware");function XS({ctx:e,options:t,download:n,enable:r,pending:o,cancel:i,approve:l}){let[c,d]=R(!1),u="Set up Chromatic",f=[{label:"Cancel",run:i,disabled:o},{label:o?n?"Instal\
ling…":"Enabling…":n?"Accept & install":"Enable hardware tools",run:l,disabled:o||n&&r&&!c}],h=m("div",{className:"cs-col",style:{gap:12,alignItems:t?"center":"flex-start"},children:[n&&m("p",{children:[
"ModRetro Chromatic CLI ",n.version," · npm · ",Kt(n.bytes)]}),n&&a(Ut,{ctx:e,href:wn.terms,children:"ModRetro’s terms"}),!t&&a(Ut,{ctx:e,href:wn.quickstart,children:"Firmware & activation"}),r&&n&&
m("label",{className:"cs-row",style:{gap:8},children:[a("input",{type:"checkbox",disabled:o,checked:c,onChange:g=>d(g.target.checked)})," Enable Chromatic hardware tools"]})]});return t?a(Jo,{title:u,
onCancel:i,actions:f,children:h}):a(vt,{open:!0,onOpenChange:g=>{g||i()},children:m(wt,{children:[a(gt,{children:a(bt,{children:u})}),h,a(Dt,{children:f.map(({label:g,run:x,disabled:y},b)=>a(j,{size:"\
sm",variant:b?"default":"outline",disabled:y,onClick:x,children:g},b))})]})})}s(XS,"SetupDialog");function so(e,{options:t,binding:n,refresh:r,softwareOnly:o=!1,visible:i=!0}={}){let l=qe(),c=I(null),
[d,u]=R(null),[p,f]=R(!1),h=re(yn);_(()=>(u(null),f(!1),()=>{c.current=null}),[h]);let g=s(w=>{c.current===w&&(c.current=null,u(null),f(!1))},"finish");_(()=>{let w=c.current;!i&&w&&!w.submitted&&g(w)},
[i]);let x=s(w=>{if(c.current!==w||!rt(w.target)||(n?n.current!==w.target:pt()?.route!==w.target.route))throw new Error("The studio connection changed.")},"check"),y=s((w,E)=>{c.current===w&&(g(w),w.submitted&&
l.invalidateQueries({queryKey:ln}),z.notify({kind:"error",message:nt(E,"set up your Chromatic")}))},"failed"),b=s(w=>{x(w),g(w),l.invalidateQueries({queryKey:ln}),r?.(),w.ready?.(w.target)},"done"),S=s(
async(w,E)=>{if(c.current)return;let N=n?n.current:{owner:de(),revision:ut.get(),route:pt()?.route},C={target:N,ready:E};c.current=C,f(!0);try{if(!N||!n&&N.route===void 0)throw new Error("Check the st\
udio connection.");x(C);let K=w?await lt(N,Ss,{action:"prepare",game:w.id}):await lt(N,iu,{action:"prepare"});x(C);let{download:P,hardware_enabled:U}=K;if(typeof U!="boolean"||P!==null&&P?.terms!==wn.
terms)throw new Error("Could not verify the Chromatic setup.");let M=!o&&!U;if(!P&&!M)return b(C);f(!1),u({task:C,download:P,enable:M})}catch(K){y(C,K)}},"start"),k=d&&a(XS,{ctx:e,options:t,pending:p,
approve:s(async()=>{let{task:w,download:E,enable:N}=d;if(!w.submitted){w.submitted=!0,f(!0);try{if(x(w),E){let C=await lt(w.target,iu,{action:"install",reviewed:E,acceptVendorTerms:!0},24e4);if(x(w),C.
installed!==!0)throw new Error("Could not verify the Chromatic software.")}if(N&&(await lt(w.target,fl,{key:"hardware_enabled",value:!0})).settings?.hardware_enabled!==!0)throw new Error("Chromatic ha\
rdware tools are off.");b(w)}catch(C){y(w,C)}}},"approve"),cancel:s(()=>{d.task.submitted||g(d.task)},"cancel"),download:d.download,enable:d.enable},"setup");return{start:S,pending:p,dialog:k}}s(so,"u\
seDeviceSetup");function Ep({ctx:e,flow:t}){let n=re(qt),r=n==="setup",o=I(null);_(()=>{n===null&&Ft("setup")},[n]),_(()=>()=>vn("setup"),[]);let i=ve({queryKey:[H,"setup-demo",t.binding.owner.id,t.binding.revision,t.
data.session],queryFn:s(()=>t.read(zn,{id:Mt,preparing:t.state==="installing"},3e4),"queryFn"),enabled:r&&t.state!=="offline",staleTime:1/0,gcTime:0,retry:!1});_(()=>{if(!r||!i.data?.pending||i.isFetching||
i.isError||t.retry||t.state!=="ready"&&t.state!=="installing")return;let d=setTimeout(()=>i.refetch(),t.state==="ready"?0:600);return()=>clearTimeout(d)},[r,i.data?.pending,i.dataUpdatedAt,i.isFetching,
i.isError,i.refetch,t.state,t.retry]);let l=r?i.data?.url??null:null,c=jn({ctx:e,frameRef:o,frameKey:l,visible:r});return r?i.isError||i.data?.error?a(Pn,{game:Ko,player:i,onRefresh:i.refetch,refreshing:i.
isFetching}):a(Tn,{ctx:e,game:Ko,visible:!0,frameKey:l,frameRef:o,player:i,ready:c.frame.ready}):a(mr,{onBring:s(()=>Ft("setup"),"onBring"),where:"Playing beside the chat"})}s(Ep,"SetupDemo");function ma({binding:e}){let t=e?.route?.connectionId??sn(),n=fe(()=>({profile:we,connectionId:t}),[t]);return!e?.data.completed||!e.data.studio_route||!rt(e)?null:a(Hm,{toolset:"image_gen",profile:n},
t)}s(ma,"ImageSettings");var Cp={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};function nc(e,t,n){let r=[...t?.querySelectorAll(n)??[]].filter(l=>!l.disabled),o=r.indexOf(e.target),i=e.key==="Home"?r[0]:e.key==="End"?r.at(
-1):Cp[e.key]&&r.length?r[(o+Cp[e.key]+r.length)%r.length]:null;return i?(e.preventDefault(),i.focus(),i):null}s(nc,"moveFocus");function ha(e,t,n,r,o){return{"data-key":e[n],tabIndex:(e.includes(t)?e[n]===
t:n===0)?0:-1,onKeyDown:s(i=>{let l=Cp[i.key];if(!l||o)return;i.preventDefault();let c=e[(n+l+e.length)%e.length];r(c),i.currentTarget.parentElement?.querySelector(`[data-key="${c}"]`)?.focus?.()},"on\
KeyDown")}}s(ha,"radioProps");var Vs="[role^=menuitem]";function xr(e,t,n,{event:r="pointerdown",capture:o=!0,target:i=null,escape:l=!0,stopEscape:c=!1,preventEscape:d=!1,onEscape:u=null}={}){let p=I({onClose:n,onEscape:u});p.current=
{onClose:n,onEscape:u},_(()=>{if(!e)return;let f=i??window,h=s(x=>{t.current&&!t.current.contains(x.target)&&p.current.onClose()},"away"),g=s(x=>{x.key==="Escape"&&(c&&x.stopPropagation(),d&&x.preventDefault(),
(p.current.onEscape??p.current.onClose)())},"key");return f.addEventListener(r,h,o),l&&window.addEventListener("keydown",g,o),()=>{f.removeEventListener(r,h,o),l&&window.removeEventListener("keydown",
g,o)}},[e,r,o,i,l,c,d])}s(xr,"useDismiss");function Kp(){let[e,t]=R(!1),n=I(null),r=I(0),o=s(()=>{t(!1),n.current?.querySelector("button")?.focus()},"close");return xr(e,n,()=>t(!1),{stopEscape:!0,onEscape:o}),
_(()=>{if(!e)return;let l=n.current,c=s(d=>{d.relatedTarget&&!l.contains(d.relatedTarget)&&t(!1)},"left");return(l.querySelector("[aria-checked=true]")??l.querySelector(Vs))?.focus(),l.addEventListener(
"focusout",c),()=>{r.current+=1,l.removeEventListener("focusout",c)}},[e]),{open:e,root:n,toggle:s(()=>t(!e),"toggle"),close:o,opening:s(()=>{let l=r.current;return()=>r.current===l},"opening")}}s(Kp,
"usePop");var Np=s(e=>e.target.matches(Vs)?nc(e,e.currentTarget,Vs):null,"menuKeys");var Xo={gbdk:"GBDK",cli:"GB Studio",uv:"uv",emulator:"Python and PyBoy"},ZS={done:"Ready",running:"Installing",pending:"Waiting",paused:"Paused",blocked:"Blocked",failed:"Failed"};function kb(e,t){if(e?.
play_only&&["gbdk","cli"].includes(t)||e?.state==="done")return"done";let n=e?.run?.components?.[t];if(n?.status==="blocked")return"blocked";if(n?.status==="not-run")return"pending";let r=n?.state??(t===
e?.current?"running":"pending");return e?.state==="cancelled"&&(n?.status==="cancelled"||r==="running")?"paused":r}s(kb,"componentState");var Ab={preparing:"Preparing",extracting:"Extracting",retrying:"\
Retrying",verifying:"Verifying",downloading:"Downloading",python:"Installing Python",packages:"Installing playtesting tools"};function Rp(e){if(!e?.run?.staged||e.state!=="running")return null;let t=(e.
active??[]).map(i=>({id:i,...e.run.components[i]?.activity})),n=t.filter(i=>i.stage==="downloading");if(n.length){let i=s(u=>n.reduce((p,f)=>p+(f[u]??0),0),"sum"),l=i("bytes"),c=n.every(u=>u.total>0)?
i("total"):0,d=i("rate");return{label:"Downloading "+n.map(u=>Xo[u.id]).join(" + "),detail:Kt(l)+(c?" / "+Kt(c):"")+(d?" · "+Kt(d,{unit:d<1e5?"KB":null})+"/s":""),percent:c?Math.min(100,100*l/c):null}}
let r=t.find(i=>i.stage==="retrying")??t[0];if(!r)return{label:"Checking game tools"};let o=Ab[r.stage]??"Checking";return{label:r.stage==="python"||r.stage==="packages"?o:o+" "+Xo[r.id]}}s(Rp,"instal\
lActivity");function eE(e,t,n,r){return e.state==="offline"?"Offline":e.state==="error"?"Check setup":e.retry?e.progress.state==="cancelled"?"Paused":t||e.progress.state==="failed"?"Install failed":e.
progress.state==="done"?"Repair needed":"Paused":!e.progress||e.progress.state==="done"?"Verifying":r?r.label:n===null?"Installing":"Installing "+n+"%"}s(eE,"statusLabel");function rc({flow:e,onBuild:t}){
let[n,r]=R(!1),[o,i]=R(!1),[l,c]=R(""),d=I(null),{data:u,progress:p,retry:f}=e,h=Object.keys(Xo).find(E=>kb(p,E)==="failed"),g=Rp(p),x=p?.run?.staged?g?.percent:Number.isFinite(p?.fraction)?Math.round(
p.fraction*100):null,y=e.state==="error"||e.state==="offline",b=eE(e,h,x,g);xr(n,d,()=>r(!1),{capture:!1,target:document,escape:!1});let S=s(async E=>{i(!0),c("");try{await E(),e.reload()}catch(N){c(N.
message)}finally{i(!1)}},"act"),v=s((E,N,C=!1)=>a("button",{type:"button",disabled:o||C,onClick:s(()=>{S(N)},"onClick"),children:E},E),"action"),A=p?.state==="cancelled",k=h&&p.run.components[h].error,
w=l||e.error||f&&(k||!A&&p.error);return e.state==="ready"&&t?a("button",{className:"cs-fr-chip",onClick:t,children:"Open New Game"}):m("div",{className:"cs-fr-install",ref:d,onKeyDown:s(E=>{E.key==="\
Escape"&&(r(!1),d.current?.firstElementChild?.focus())},"onKeyDown"),children:[m("button",{className:"cs-fr-chip",type:"button","aria-label":b,"aria-expanded":n,"data-problem":!!(y||f),onClick:s(()=>r(
!n),"onClick"),children:[a(O,{name:y||f?"warning":"cloud-download",size:14}),a("span",{role:"status",children:b}),a(O,{name:n?"chevron-up":"chevron-down",size:12})]}),n&&m("section",{"aria-label":"Gam\
e tools",children:[g?.detail&&a("span",{children:g.detail}),a("progress",{max:100,value:x??void 0,"aria-label":g?.label??"Game tools installed"}),...Object.entries(Xo).map(([E,N])=>{let C=kb(p,E);return m(
"div",{children:[N,a("span",{"data-state":C,children:C==="running"&&Ab[p.run?.components?.[E]?.activity?.stage]||ZS[C]})]},E)}),w&&a("p",{role:"alert",children:w}),y?a("button",{type:"button",onClick:e.
reload,children:"Check again"}):f?v(h&&!A?"Retry "+Xo[h]:"Resume install",()=>e.request("retry_install")):p?.state==="running"&&p.run_id===u.operation&&v("Pause",e.cancel,!!p.cancel_requested_at),br(u)&&
v("Repair studio profile",()=>e.request("repair_profile",{},24e4))]})]})}s(rc,"InstallStatus");var Sb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAAPAAAAEGCAMAAABsN+gQAAABIFBMVEUJFSuaoJ8NFjA1WJyk2LY2WJvRoY1qlJU1VphobXOX","bG/y7NFTbZHko2bazqc3Wpj+xnE0TF5KZa4fLFVCZrNDZ7iJbYUjL2hOcc2WhXgVVmy\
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
A81WkD8APwA/AD8APwA/AD8APwF+n/X+apc0WXu32awAAAABJRU5ErkJggg=="].join("");var Eb=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAADkAAAAHCAYAAACyaOVYAAAAnUlEQVR42sVUwRGAIAxLOaZgATZxaDZhAdbAF3e9XilU8ewH","FUlKEqCUrw4ArRYCAPl+ugY+rx2uN30F/FStFpLCflXRo7zmdspXHyP/pj17ndZEsHi\
0/1stFPhiqegsylb0tIZma1dHRROI","J8Di4RjRUs3azMwdzT0rjhqGN76rlMQTIE/P5HBT4p/mCzubG82cviCsmEo+OefBvAFV963KDkTfqQAAAABJRU5ErkJggg=="].join("");var sc=[H,"install"],ga="installStartPending",Cb="start_admitted",tE=6e4,nE=new Set(["idle","running","done","failed","cancelled","interrupted"]),$n="The install status could not be confirmed.",Nb="Th\
e game tools are being installed.";function ba(e,t=!1){let n=e?.install,r=typeof n?.run_id=="string"&&!!n.run_id.trim();return e?.ok===!0&&nE.has(n?.state)&&(!t||n.state!=="idle")&&(n.worker_left===void 0||
typeof n.worker_left=="boolean")&&(t?r:n.state!=="running"||r)}s(ba,"confirmedInstall");function Qs(e){return ba(e)?e.install.state==="running"||e.install.elsewhere||e.install.worker_left?Nb:null:$n}s(
Qs,"installBlock");function In(e){return e.storage.get(ga,null)}s(In,"pendingStart");function Rb(e){return typeof e?.boot_id=="string"&&!!e.boot_id&&Number.isFinite(e.deadline)&&e.deadline>0}s(Rb,"val\
idAdmission");function io(e,t){return Rb(e)&&e.boot_id===t?.boot_id&&e.deadline===t?.deadline}s(io,"sameAdmission");function Bp(e){return e?.install?.state==="running"||e?.install?.elsewhere===!0||e?.
install?.worker_left===!0}s(Bp,"installBusy");async function Kb(e,t){let n;try{let o={action:"status"};t&&(o.admission=t.admission);let{data:i}=await Zt(Nn,o,3e4);if(ba(i))return i;n=i}catch(o){let{message:i,
notLoaded:l}=Ee(o);n={error:i,unsupported:l}}let r=e.getQueryData(sc);return{...r,...n,ok:!1,install:r?.install,code:n?.code,expired_admission:void 0,unsupported:!!n?.unsupported,error:n?.error||$n}}s(
Kb,"fetchInstall");function oc(e,t){return e&&t?.ok===!0&&io(e.admission,t.expired_admission)}s(oc,"expired");function Mp({ctx:e,enabled:t,polling:n}){let r=qe(),o=I(!1),[i,l]=R(null),c=In(e),d=ve({queryKey:sc,
queryFn:s(()=>Kb(r,In(e)),"queryFn"),enabled:t,refetchInterval:t?v=>{let A=v?.state?v.state.data:v;return In(e)||A?.ok===!1||Bp(A)?1500:n?5e3:!1}:!1,staleTime:1e3,retry:!1}),u=!d.isError&&ba(d.data),p=Bp(
d.data),f=c&&!oc(c,d.data),h=i===!0||!!f&&io(i,c.admission),g=d.isError?Ee(d.error).message:d.data?.error,x=f&&(c.error||$n)||!u&&(g||d.data&&$n)||null,y=!f&&!p&&u;return _(()=>{oc(c,d.data)&&io(c.admission,
In(e)?.admission)&&e.storage.set(ga,null)},[e,c,d.data]),{...d,busy:p,canStart:y,start:s(async()=>{if(!t||!y||o.current||In(e)||St())return null;o.current=!0,l(!0);let v=null;try{let{data:A}=await Zt(
Nn,{action:"prepare_start"},3e4);if(A?.ok!==!0||!Rb(A.admission))return{ok:!1,error:A?.error||$n};if(In(e)||St())return null;if(e.storage.set(ga,{admission:A.admission}),!io(A.admission,In(e)?.admission))
return{ok:!1,error:$n};v=A.admission}catch(A){return{ok:!1,error:Ee(A).message||$n}}finally{o.current=!1,l(v)}try{let A;try{A=(await Zt(Nn,{action:Cb,admission:v},tE)).data}catch(E){A={error:Ee(E).message}}
let k=io(v,A?.admission)&&ba(A,!0),w=A?.ok===!1&&(io(v,A.admission)&&typeof A.code=="string"&&!!A.code&&A.code!=="UNAVAILABLE"||A.error===`Unknown action '${Cb}'.`);if(!io(v,In(e)?.admission))return null;
if(k){if(await r.cancelQueries({queryKey:sc}),!io(v,In(e)?.admission))return null;r.setQueryData(sc,A)}if(k||w)e.storage.set(ga,null);else{let E=A?.error||$n;e.storage.set(ga,{admission:v,error:E}),A=
{...A,ok:!1,code:"UNAVAILABLE",error:E}}return d.refetch?.(),A}finally{l(A=>A===v?null:A)}},"start"),starting:h,unavailable:x,confirmIdle:s(async()=>{let v=In(e),A=await Kb(r,v),k=In(e);return o.current||
Bp(A)?Nb:v&&!oc(v,A)||k&&!oc(k,A)?k?.error||v?.error||$n:ba(A)?null:A.error},"confirmIdle"),updateBlock:x||(u?null:$n)}}s(Mp,"useInstall");async function rE(e){let{status:t}=e.data,n=ct(e.route)??e.owner.profile;if(t.profile?.studio?.exists&&!t.profile?.is_studio&&n!==we)throw new Error("Reconnect the hermretro profile before loading the\
 update.");let r=e.activationRoute;if(!r)throw new Error(oo);let o={profile:n,route:r,owner:e.owner},i=await da({install:null,studio:o,busy:s(()=>Yt(o),"busy"),loadedNow:s(()=>{if(!rt(e))throw new Error(
"The studio connection changed.")},"loadedNow"),confirmInstallIdle:s(async()=>{let l=await lt({...e,route:r},Nn,{action:"status"});return Qs(l)},"confirmInstallIdle")});if(i.kind==="busy")throw new Error(
Wn(i.chats,"reload"));if(i.kind==="failed")throw new Error(i.error);if(i.kind==="restart")throw new Error(oo)}s(rE,"activate");function Bb({binding:e,reload:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async()=>{
r(!0);try{await rE(e),rt(e)&&t()}catch(c){rt(e)&&i(c.message)}finally{r(!1)}},"load");return m("section",{className:"cs-fr-state",children:[a("h2",{children:"Load the current HermRetro plugin"}),o&&a(
"p",{role:"alert",children:o}),e?.data.status.restart_needed&&a("button",{disabled:n,onClick:l,children:"Load updated plugin"}),a("button",{disabled:n,onClick:s(()=>z.navigate(No),"onClick"),children:"\
Open plugin settings"}),a("button",{disabled:n,onClick:t,children:"Check again"})]})}s(Bb,"LegacyGateway");function xa(e,{paused:t,beforeLoad:n}={}){let[r,o]=R(null),[i,l]=R(!1),[c,d]=R(""),u=qe(),p=I(null),f=e?.data.session,h=e?.data.studio_route,g=e?.route?.connectionId??sn(),x=s(()=>u.invalidateQueries(
{queryKey:[H,"models",g]}),"invalidate"),y=s(()=>z.navigate(qr("accounts",void 0,g)),"manage"),b=s(async S=>{let v={again:!1};p.current=v;let A=s(()=>p.current===v,"current");l(!0),d("");try{if(n&&!await n(
A)){v.again=!1;return}if(!h&&!S)return;let k=await wb(f,S);if(!A()||!rt(e))return;v.again||o(k),S&&x()}catch(k){A()&&!v.again&&(o(null),d(k.message))}finally{A()&&(p.current=null,v.again&&rt(e)?b(!1):
l(!1))}},"load");return qi(!t&&h,()=>{p.current?p.current.again=!0:b(!1)}),ce(()=>(o(null),e&&b(!1),()=>{p.current=null}),[f,h]),{catalog:r,busy:i,error:c,manage:y,invalidate:x,refresh:s(()=>b(!0),"re\
fresh")}}s(xa,"useProviderCatalog");function Mb({options:e,catalog:t,save:n,refresh:r,manage:o,settings:i,busy:l,saving:c,saved:d}){let[u,p]=R(d?.provider?d:null),f=Nl(t?.providers??[],u?.provider??t?.provider),h=e.includes(f)?f:null,g=u?
h:h??e[0],x=h?.models.includes(t?.model)?t.model:g?.models[0],y=u?g?.models.includes(u.model)?u.model:"":x,b=g?.capabilities?.[y],S=!y||lr(b)?[]:cr(b),v=u?.effort??"",A=y&&(!v||S.some(([E])=>E===v)),k=s(
()=>{if(!A)return;let E={provider:g.slug,model:y,...v?{effort:v}:{}};p(E),n(E)},"submit"),w=s(E=>{let N=e.find(C=>C.slug===E);p({provider:E,model:N.models[0]})},"chooseProvider");return m("fieldset",{
disabled:c,children:[e.length?m(Ye,{children:[m("label",{className:"cs-fr-field",children:["Provider",m("select",{value:g?.slug??"",onChange:E=>w(E.target.value),children:[!g&&a("option",{disabled:!0,
value:"",children:"Choose a provider"}),e.map(E=>a("option",{value:E.slug,children:E.name||E.slug},E.slug))]})]}),g&&m("label",{className:"cs-fr-field",children:["Default model",m("select",{value:y,onChange:E=>p(
{provider:g.slug,model:E.target.value}),children:[!y&&a("option",{disabled:!0,value:"",children:"Choose a model"}),g.models.map(E=>a("option",{value:E,children:Ns(E)},E))]})]}),!!y&&(!!S.length||!A)&&
m("div",{className:"cs-fr-field",children:["Reasoning level",a("div",{role:"group","aria-label":"Reasoning level",className:"cs-fr-efforts",children:[["","Default"],...S].map(([E,N])=>a("button",{"ari\
a-pressed":E===v,onClick:()=>p({provider:g.slug,model:y,effort:E}),children:N},E))})]})]}):!l&&t&&a("p",{role:"status",children:"No studio models available"}),m("div",{className:"cs-fr-actions",children:[
a("button",{onClick:o,children:"Manage in Hermes"}),a("button",{disabled:l,onClick:r,children:"Refresh models"}),a("button",{onClick:()=>n(null),children:i?"Back":"Skip for now"}),!!e.length&&a("butto\
n",{className:"cs-fr-primary",disabled:l||!A,onClick:k,children:"Use for new games"})]})]})}s(Mb,"ProviderDefaults");function ic({ctx:e,binding:t,request:n,selectModel:r,onDone:o}){let[i,l]=R(!1),[c,d]=R(!1),[u,p]=R(""),f=!n,h=s(async w=>n&&await Ys(t)?(w()&&d(!0),!1):w(),"beforeLoad"),{catalog:g,busy:x,error:y,manage:b,
invalidate:S,refresh:v}=xa(t,{paused:c,beforeLoad:h}),A=I(0);_(()=>()=>{A.current++},[t.data.session]);let k=s(async w=>{if(!rt(t))return;let E=++A.current,N=s(()=>E===A.current,"current");l(!0),p("");
try{if(r?.(w),w&&(Bl(e,w),f&&S()),n&&await n("finish_models",{session:t.data.session,operation:t.data.operation,snapshot:t.data.snapshot}),!N()||!rt(t))return;o()}catch(C){N()&&(C.code==="UNKNOWN_ACTI\
ON"?d(!0):p(C.message))}finally{N()&&l(!1)}},"save");return c?a("p",{role:"alert",children:oo}):m("section",{className:"cs-fr-providers",onKeyDown:w=>{w.key!=="Escape"&&w.key!=="Tab"&&w.stopPropagation()},
children:[a("h2",{children:"Model defaults"}),(u||y)&&a("p",{role:"alert",children:u||y}),x&&a("p",{role:"status",children:"Checking models…"}),a(Mb,{saved:Rl(e),saving:i,options:zo(g),catalog:g,busy:x,
save:k,settings:f,refresh:()=>{p(""),v()},manage:b})]})}s(ic,"ProviderPicker");var ya=`.cs-pad.cs-fr-pad{padding:0;gap:0;min-height:100%}.cs-fr{color:var(--ui-text-primary);container-type:inline-size;display:flex;flex:1;min-height:min(530px,100dvh);isolation:isolate}.cs-fr-manua\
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
gap:12px;padding-block:14px}.cs-fr-cart{width:100px;max-height:100px}.cs-fr-manual{padding:16px}}`;var oE=[["Studio profile","Create the hermretro profile in Hermes with its game-making skills."],["Game tools","GB Studio, GBVM and GBDK build your games. uv installs Python, PyBoy and Pillow for play\
testing."]],Pb={profile:"Preparing the studio profile…",checking:"Checking HermRetro…",connect:"Connecting to the studio…",offline:"Reconnect to Hermes to continue.",conflict:"A different profil\
e already uses the name hermretro.",repair_profile:"The HermRetro studio profile needs repair."};function sE({manifest:e,blocker:t,begin:n,busy:r}){return m("div",{className:"cs-fr-intro",children:[...oE.
map(([o,i])=>m("section",{children:[a("h2",{children:o}),a("p",{children:i})]},o)),m("div",{className:"cs-fr-spec",children:[t?a("span",{role:"alert",children:t.error}):e&&a("span",{children:`${Kt(e.bytes,
{approx:!0})} download · ${Kt(e.disk_bytes,{approx:!0})} on disk`}),a("button",{className:"cs-fr-primary",disabled:r||!!t,onClick:n,children:"Setup HermRetro"})]})]})}s(sE,"Welcome");function Pp({flow:e,
ctx:t}){let[n,r]=R(!1),[o,i]=R(""),l=s(async x=>{if(!n){r(!0),i("");try{await x(),e.reload()}catch(y){i(y.message)}finally{r(!1)}}},"act"),{state:c,data:d,progress:u}=e,p=Rp(u),f=u?.run?.staged?p?.percent??
null:Number.isFinite(u?.fraction)?Math.round(u.fraction*100):null,h=u?.active?.length?u.active:u?.current?[u.current]:[],g=c==="installing";return c==="checking"?m("main",{className:"cs-fr","data-scen\
e":c,children:[a("style",{children:ya}),a(st,{quiet:!0,children:Pb.checking})]}):m("main",{className:"cs-fr","data-scene":c,style:g&&f!==null?{"--cs-fr-veil":String(1-.28*Math.min(100,Math.max(0,f))/100)}:
void 0,children:[a("style",{children:ya}),a(Qr,{id:"platformer"}),m("div",{className:"cs-fr-manual",children:[m("h1",{className:"cs-fr-title",children:["Setup ",a("span",{role:"img","aria-label":"Herm\
Retro",style:{maskImage:`url("${Eb}")`}})]}),m("div",{className:"cs-fr-columns",children:[a("img",{src:Sb,alt:"",className:"cs-fr-cart"}),c==="welcome"?a(sE,{manifest:d.manifest,blocker:d.blocker,busy:n,
begin:s(()=>l(()=>e.request("begin")),"begin")}):c==="legacy"?a(Bb,{binding:e.binding,reload:e.reload}):g&&d.provider_decision==="pending"?a(ic,{ctx:t,request:e.request,selectModel:e.selectModel,binding:e.
binding,onDone:e.reload},d.session):m("section",{className:"cs-fr-state",children:[a("h2",{role:"status",children:Pb[c]??(g?"Game tools":"Setup unavailable")}),(c==="error"||o)&&a("p",{role:"alert",children:o||
e.error}),g&&!e.retry&&a("p",{children:u?.state==="done"?"Verifying your studio…":"Preparing your game tools…"}),br(d)&&a("button",{disabled:n,onClick:s(()=>l(()=>e.request("repair_profile",{},24e4)),
"onClick"),children:"Repair studio profile"}),c==="conflict"&&d.adoptable&&a("button",{disabled:n,onClick:s(()=>l(e.adopt),"onClick"),children:"Use this profile"}),["error","offline","conflict"].includes(
c)&&a("button",{onClick:e.reload,children:"Check again"})]})]}),o&&c!=="error"&&a("p",{role:"alert",children:o}),g&&e.error&&m("footer",{className:"cs-fr-progress",children:[a("div",{role:"alert",children:e.
error}),a("button",{type:"button",onClick:e.reload,children:"Check again"})]}),g&&u&&m("footer",{className:"cs-fr-progress",children:[m("div",{children:[a("span",{role:"status",children:e.retry?u.state===
"cancelled"?"Paused":u.error||"Installation paused":p?p.label:h.length?`Installing ${h.map(x=>Xo[x]??x).join(" + ")}`:u.state==="done"?"Game tools installed":"Installing game tools"}),a("b",{children:p?.
detail??(f===null?"":`${f}%`)}),a("progress",{max:100,value:f??void 0,"aria-label":p?.label??"Game tools installed"})]}),e.retry?a("button",{disabled:n,onClick:s(()=>l(()=>e.request("retry_install")),
"onClick"),children:"Resume install"}):u.state==="running"&&u.run_id===d.operation&&a("button",{disabled:n||!!u.cancel_requested_at,onClick:s(()=>l(e.cancel),"onClick"),children:"Pause"})]})]})]})}s(Pp,
"FirstRunScreen");var ac="Delete the downloaded tools? Your games stay. Building again needs a new install (about a minute).";function lc({status:e,removeTools:t}){let n=qe(),[r,o]=R("idle"),i=Vo(),l=s(async()=>{if(St()){
z.notify({kind:"error",message:fn}),o("idle");return}o("working");try{let c=t?await t():(await Zt(Di,{},12e4)).data;if(!c?.ok)throw new Error(c?.error||"The tools could not be removed.");z.notify({kind:"\
success",message:`Downloaded tools removed (${Kt(c.removed_bytes,{unit:"MB"})}). Your games are untouched.`}),o("idle")}catch(c){let{message:d,notLoaded:u}=Ee(c);z.notify({kind:"error",message:u?"This\
 hermretro backend cannot remove the tools yet. Restart Hermes, then try again.":d||String(c)}),o("idle")}finally{e.refetch?.(),vl(),n.resetQueries({queryKey:Io})}},"remove");return{state:r,updating:i,
ask:s(()=>o("confirm"),"ask"),cancel:s(()=>o("idle"),"cancel"),remove:s(()=>{l()},"remove")}}s(lc,"useRemoveTools");function Tb({status:e,removeTools:t}){let{state:n,updating:r,ask:o,cancel:i,remove:l}=lc(
{status:e,removeTools:t});return m("div",{className:"cs-col",style:{gap:8},children:[n==="confirm"?m("div",{className:"cs-row",children:[a("span",{children:ac}),a(j,{disabled:r,onClick:l,size:"sm",variant:"\
destructive",children:"Remove"}),a(j,{onClick:i,size:"sm",variant:"ghost",children:"Cancel"})]}):a("div",{children:a(j,{disabled:n==="working"||r,onClick:o,size:"sm",variant:"ghost",children:n==="work\
ing"?"Removing…":"Remove downloaded tools"})})]})}s(Tb,"RemoveTools");function _b(e){return(t,n={},r)=>{let{session:o,snapshot:i,operation:l}=e.data;return lt(e,Fn,{session:o,snapshot:i,operation:l,...n,action:t},r)}}s(_b,"sender");function Zo({checks:e=!0}={}){let[t,n]=R(
null),[r,o]=R(""),[i,l]=R(!1),c=re(z.state.connectionId),d=re(z.state.profile),u=I(null),p=I(0),f=Ge(async()=>{let v=++p.current;try{let A=await pa(de()),k,w;e&&A.data.completed&&A.data.studio_route&&
(k=await lt(A,Ct,{sync:!1}),w=await lt(A,Ti)),v===p.current&&(u.current=A,n({first:A.data,data:k,report:w}),o(""))}catch(A){v===p.current&&o(A.message)}},[e]);_(()=>(u.current=null,n(null),f(),()=>{p.
current++}),[f,c,d]);let h=Ge((...v)=>_b(u.current)(...v),[]),g=s(async v=>{l(!0);try{await v(),await f()}catch(A){o(A.message)}finally{l(!1)}},"act"),x=Ge(()=>Ys(u.current),[]),y=Ge(()=>lt(u.current,
Di,{},12e4),[]),b=Ge((v,A,k)=>lt(u.current,v,A,k),[]);return{state:t,error:r,busy:i,binding:u,connection:c,profile:d,refresh:f,request:h,read:b,act:g,removeTools:y,hold:s(()=>{let v=u.current;return{request:_b(
v),removeTools:s(()=>lt(v,Di,{},12e4),"removeTools")}},"hold"),restartNeeded:x}}s(Zo,"useStudioSetup");var Ib=["data:font/ttf;base64,","AAEAAAAKAIAAAwAgT1MvMl75WkAAAACsAAAAYGNtYXADywVpAAABDAAAAMxnbHlmYPJkWAAAAdgAAArSaGVhZGFPQ7YAAAys","AAAANmhoZWEFUgJCAAAM5AAAACRobXR4bqAAAAAADQgAAADkbG9jYQABOQ4AAA3sAAAA\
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
AAAAAAAAAAAAA=="].join("");var cc=`@font-face{font-display:block;font-family:"Hermretro Pixel";font-weight:100 900;src:url(${Ib}) format("truetype")}.cs-page{container-type:inline-size;box-sizing:border-box;color:var(--ui-text-\
primary);
display:flex;flex-direction:column;font-size:13px;line-height:1.55;min-height:100%;overflow-x:clip;position:relative;width:100%}.cs-page *,.cs-page *::before,.cs-page *::after{box-sizing:border-box}.c\
s-eyebrow{
align-items:center;color:var(--ui-text-tertiary);display:flex;flex-wrap:wrap;font:700 10.5px/1.3 ${Q};gap:4px 10px;letter-spacing:.14em;margin:0;text-transform:uppercase}.cs-accent{color:var(--ui-acce\
nt)}
.cs-word{color:var(--ui-text-primary);font-family:${$e};font-weight:700;line-height:.92;margin:0;text-transform:uppercase;text-wrap:balance}.cs-title{font-size:clamp(28px,3.4cqi,60px)}.cs-lede{color:v\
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
.cs-sr{clip:rect(0 0 0 0);height:1px;overflow:hidden;position:absolute;white-space:nowrap;width:1px}`;function Tp({ctx:e}){let[t,n]=R(!1),[r,o]=R(!1),{state:i,error:l,busy:c,binding:d,connection:u,profile:p,refresh:f,request:h,act:g,removeTools:x}=Zo({ctx:e});_(()=>{n(!1),o(!1)},[u,p]);let y=d.current,
b=so(e,{softwareOnly:!0,binding:d,refresh:f}),S=i?.data?.deps?.device_cli,v=fa(S),A={data:i?.data,refetch:f},k=(i?.report?.components??[]).filter(w=>w.detected);return m("section",{className:"cs-maint\
enance",children:[a("style",{children:cc+ya}),a("h3",{className:"cs-rst-head",children:"Studio maintenance"}),l&&a("p",{role:"alert",children:l}),i?.data&&a("p",{children:[i.data.plugin?.version&&`Her\
mRetro ${i.data.plugin.version}`,...k.map(w=>`${w.label??w.id} ${w.detected}`)].filter(Boolean).join(" · ")}),a(j,{disabled:c,onClick:s(()=>{g(async()=>{i?.first.studio_route&&i.first.completed&&await h(
"verify")})},"onClick"),children:"Check again"}),i?.first.state==="repair"&&a(j,{disabled:c,onClick:s(()=>{g(()=>h("retry_install"))},"onClick"),children:"Repair game tools"}),br(i?.first)&&a(j,{disabled:c,
onClick:s(()=>{g(()=>h("repair_profile",{},24e4))},"onClick"),children:"Repair studio profile"}),i?.first.completed&&i.first.studio_route&&m("div",{children:[t?a(ic,{ctx:e,binding:y,onDone:s(()=>{n(!1),
f()},"onDone")}):a(j,{disabled:c,onClick:s(()=>n(!0),"onClick"),children:"Manage model providers"}),a(j,{disabled:c,onClick:s(()=>o(!r),"onClick"),children:"Manage image generation"}),r&&a(ma,{binding:y}),
a(Tb,{status:A,removeTools:x}),m("details",{children:[a("summary",{children:"Chromatic"}),S?.state==="unsupported"?a(ta,{tone:"warn",children:S.detail}):a(j,{disabled:c||!v.missing||b.pending,onClick:s(
()=>{b.start()},"onClick"),children:v.missing?"Install device software":`Device software · ${v.value}`}),a(Ut,{ctx:e,href:wn.quickstart,children:"Firmware & activation"}),b.dialog]})]})]})}s(Tp,"Setu\
pSettings");var iE=new Set(["failed","cancelled","interrupted"]),Db="Restart Hermes to finish.",Js=s(e=>e.provider_decision==="pending"||e.image_decision==="pending","stepPending"),aE={state:"checking"},yr=null;function es(e){
return["installing","repair"].includes(e?.state)&&e.profile_state==="owned"&&e.session&&!e.completed&&["imported","empty","skipped"].includes(e.provider_decision)}s(es,"canDraft");function dc(e,t){let n=!!(es(
e)&&e.studio_route&&e.build_ready&&!Js(e)&&!["STUDIO_REQUIRED","RESTART_REQUIRED"].includes(t));return{buildReady:n,arrived:n}}s(dc,"buildAccess");function uc(e,t){return!!(e?.operation&&e.operation===
t.operation&&e.installation===t.installation&&e.session===t.session)}s(uc,"sameOperation");function lE(e,t,n){if(Js(e)||e.build_ready!==!1)return 1500;n.operation!==e.operation&&Object.assign(n,{operation:e.
operation,remaining:10});let r=t.run?.components;return t.run?.staged&&t.run_id===e.operation&&t.state==="running"&&r?.gbdk?.state==="done"&&r.cli?.state==="running"&&n.remaining>0?(n.remaining--,100):
500}s(lE,"nextDelay");function _p(e){let t=re(z.state.gateway),n=re(ut),r=re(yn),o=re(yl),i=I(null),[l,c]=R(null),d=I(null),[u,p]=R(null),[f,h]=R(0),g=Ge(()=>h(M=>M+1),[]),x=Ge(async(M,B={},T)=>{let G=i.
current;if(!G||G.owner!==r)throw new Error("Reconnect to the current studio.");let{session:L,operation:D,snapshot:q}=G.data;return lt(G,Fn,{session:L,operation:D,snapshot:q,...B,action:M},T)},[r]),y=Ge(
async()=>{if(i.current?.owner!==r)throw new Error("Reconnect to the current studio.");return Ys(i.current)},[r]),b=I(null),S=I(null),v=I(null),A=I({}),k=I(null),w=I(null);_(()=>{let M=s(()=>{k.current=
w.current},"online"),B=s(()=>{k.current=null},"offline");return window.addEventListener("online",M),window.addEventListener("offline",B),()=>{window.removeEventListener("online",M),window.removeEventListener(
"offline",B)}},[]),_(()=>{let M=!0,B,T,G=!1,L=!1,D="",q=s(Z=>{if(M){if(Z.state==="ready"){let ee=JSON.stringify([r,n,Z.arrived??!1,Z.data]);if(ee===D)return;D=ee}else D="";p({owner:r,revision:n,tools:o,
...Z})}},"publish"),$=s(Z=>{M&&(clearTimeout(B),L=Z===3e4||Z===To,B=setTimeout(ne,Z))},"later"),W=s(()=>{if(M){if(document.visibilityState==="hidden"){L&&(clearTimeout(B),G=!0);return}G&&(G=!1,$(0))}},
"onVisibility");typeof document<"u"&&document.addEventListener("visibilitychange",W);function ae(Z){yr={owner:r,revision:n,route:i.current.route,data:Z,workspace:d.current};let ee=!!(Z.session&&b.current===
Z.session);q({data:Z,state:"ready",returning:ee?null:Uh(i.current),arrived:ee}),typeof document<"u"&&document.visibilityState==="hidden"?G=!0:$(_o(i.current)?To:3e4)}s(ae,"ready");async function Y(Z,ee){
let pe=await x(ee?"verify_build":"verify");if(M){if(pe?.studio_route&&rt(Z)&&uc(Z.data,pe)&&Z.data.snapshot===pe.snapshot&&!Js(pe)){if(!ee&&pe.completed&&pe.state==="ready"){i.current={...Z,data:pe},ae(
pe);return}if(ee?.state==="running"&&pe.build_ready&&pe.state==="installing"){i.current={...Z,data:pe},q({data:pe,state:pe.state,progress:ee,...dc(pe)}),$(500);return}}$(0)}}s(Y,"verify");let V=!u&&!w.
current?yr:null;async function ne(){L=!1;let Z=V;V=null;let ee=!1,he=!1;try{let pe=T?{...T,data:await lt(T,Fn)}:await pa(r,Z);if(!M)return;i.current=pe,d.current=Zg(pe),eb({storage:e.storage,workspace:d.
current});let F=pe.data;if(w.current={installation:F.installation,session:F.session,operation:F.operation},uc(k.current,F)||(k.current=null),T){let ue=T.data;if(pe.data.installation===ue.installation&&
pe.data.state===ue.state&&pe.data.snapshot===ue.snapshot&&pe.data.studio_route===ue.studio_route&&pe.data.session===ue.session&&pe.data.operation===ue.operation){q({state:"error",data:F,...dc(F),error:T.
problem||"Studio verification could not be confirmed."}),$(4e3);return}T=null}let X=F.state;if((X!=="ready"||!F.studio_route)&&(yr=null),X==="ready"&&F.studio_route){ae(F);return}if(["welcome","confli\
ct","legacy","repair_profile"].includes(X)){q({data:F,state:X,shown:pe}),$(4e3);return}if(!F.completed&&F.session&&F.provider_decision!=="legacy"&&(b.current=F.session),X==="recover"||X==="installing"&&
F.profile_state==="missing"){q({data:F,state:"profile"}),await x("profile"),$(0);return}if(X==="verify"||X==="connect"){if(pe.stale){q({data:F,state:"error",error:Db}),$(1800);return}q({data:F,state:"\
connect"}),F.studio_route?(ee=!0,await Y(pe)):$(1800);return}if(!["installing","repair"].includes(X))throw new Error("Reconnect to the updated HermRetro plugin.");X==="installing"&&F.profile_state==="\
owned"&&!F.completed&&!F.build_ready&&(F.provider_decision==="pending"||es(F))&&p(ue=>ue?.owner===r&&ue.revision===n&&ue.state===X&&uc(ue.data,F)&&ue.data.snapshot===F.snapshot&&ue.data.studio_route===
F.studio_route&&ue.data.provider_decision===F.provider_decision&&ue.data.image_decision===F.image_decision&&!ue.buildReady?ue:{owner:r,revision:n,state:X,data:F});let ie=(await lt(pe,Nn,{action:"statu\
s",progress_only:!0})).install;if(!M)return;if(!ie||typeof ie.state!="string")throw new Error("The installer could not be reached.");let Be=ie.state==="running"||ie.elsewhere||ie.worker_left,Ke=ie.state===
"interrupted"&&ie.resumable,Qe=ie.state==="failed"&&ie.code==="NETWORK"&&ie.retry_network&&uc(k.current,F)&&window.navigator.onLine!==!1,te=F.admitted&&ie.run_id===F.operation&&(Ke||Qe),me=X==="repair"&&
!["cancelled","interrupted"].includes(ie.state);if(!Be&&(me||te)&&!ie.cancel_requested_at&&!F.repair_paused&&S.current!==F.operation){k.current=null,S.current=F.operation;let ue=await x("retry_install",
{automatic:!0});S.current=ue.operation??F.operation,$(0);return}if(!Be&&X==="installing"&&(!F.admitted||ie.run_id!==F.operation)&&(ie=(await x("install")).install,!M))return;let le=!Be&&(iE.has(ie.state)||
X==="repair");if(pe.stale&&ie.state==="done"&&!Be&&!le&&!Js(F)){q({data:F,state:"error",error:Db}),$(1500);return}if(q({data:F,state:"installing",progress:ie,retry:le,...dc(F)}),es(F)&&F.image_decision===
"pending"){he=!0,await x("skip_image"),$(0);return}if(es(F)&&F.studio_route&&F.build_ready===!1&&!Js(F)&&ie.state!=="done"&&ie.run_id===F.operation&&!ie.worker_left&&v.current!==F.operation&&["gbdk","\
cli"].every(ue=>ie.run?.components?.[ue]?.state==="done")){await Y(pe,ie),M&&(v.current=F.operation);return}if(le){$(4e3);return}ie.state==="done"&&F.studio_route&&!Js(F)&&!Be?(ee=!0,await Y(pe)):$(lE(
F,ie,A.current))}catch(pe){if(pe.code==="SETUP_CHANGED"||pe.code==="INSTALL_IN_PROGRESS")$(1500);else if(M){yr=null,D="";let F=i.current,X=F?.owner===r&&F.revision===n?F.data:null,ie=dc(X,pe.code),Be=!ee&&
!he&&X?.state==="installing"&&X.profile_state==="owned"&&X.provider_decision==="pending";q({state:Be?"installing":"error",error:pe.message,data:X,...ie}),ee&&(!pe.answered||ie.buildReady)&&(T={...F,problem:pe.
message}),(!ee||T)&&$(4e3)}}}return s(ne,"tick"),t==="open"?ne():(i.current=null,p(null)),()=>{M=!1,clearTimeout(B),typeof document<"u"&&document.removeEventListener("visibilitychange",W)}},[t,r,n,o,f,
x]);let E=u?.owner===r&&u.revision===n&&(!u.returning||u.tools===o),N=!u&&yr?.owner===r&&yr.revision===n,C=E?u:N?{data:yr.data,state:"ready"}:aE,K=!E&&u?.state==="ready",P=E?i.current:null,U=N?_o({data:yr.
data}):K&&!!u.returning;return{...C,workspace:N?yr.workspace:d.current,awaiting:U,reconciling:K,state:t==="open"||C.state==="ready"?C.state:"offline",request:x,reload:g,restartNeeded:y,binding:P,selectModel:s(
M=>c({owner:r,session:C.data.session,pick:M}),"selectModel"),setupModel:l?.owner===r&&l.session===C.data?.session?l.pick:null,read:P?(M,B,T)=>lt(P,M,B,T):null,adopt:s(()=>lt(C.shown,Fn,{action:"adopt",
session:C.data.session,snapshot:C.data.snapshot,adoptable:C.data.adoptable}),"adopt"),cancel:s(async()=>{let M=i.current;if(!M||C.progress?.run_id!==M.data.operation)throw new Error("This install chan\
ged.");await lt(M,Nn,{action:"cancel",run_id:M.data.operation}),g()},"cancel")}}s(_p,"useFirstRun");async function cE(e){if(St())throw new Error(fn);let{data:t}=await Zt(hl,{create:!e.studio?.exists},24e4);if(!t?.ok)throw new Error(t?.error||"The profile could not be set up.")}s(cE,"createStudioProf\
ile");var Ip=null;function Dp(e){return Ip??=cE(e).finally(()=>{Ip=null}),Ip}s(Dp,"createStudioProfileOnce");function dE(e){if(!e)return{ok:!1,label:"Unknown"};let t=parseInt(String(e.required??"22"),10)||22,n=parseInt(String(e.version??"").replace(/^v/i,""),10);return{ok:!!e.found&&Number.isFinite(n)&&n>=t,
required:t,version:e.found?e.version:null}}s(dE,"nodeState");var Ob={profile:"Create the hermretro profile",toolchain:"Install the game toolchain"};function uE(e,t){let n=t.data,r=e.engine??{};if(t.isError||
n&&!n.ok)return"error";if(!n)return t.verified?"done":"checking";let o=r.verified===!1&&!e.restart_needed;return(n.missing_required??[]).length||!r.present||o?"todo":"done"}s(uE,"toolchainState");function Op({
backend:e,status:t,doctor:n}){let r=e==="ok"?t.data:null,o={profile:r?!r.profile||r.profile.is_studio?"done":"todo":"waiting",toolchain:r?dE(r.node).ok?uE(r,n):"blocked":"waiting"};return Object.keys(
Ob).map(i=>({id:i,title:Ob[i],state:o[i],complete:o[i]==="done"}))}s(Op,"computeSteps");var Gb={profile:"Studio profile",toolchain:"Game toolchain"};function Gp({step:e}){return m("div",{className:"cs-repair",role:"status",children:[a(O,{name:"warning",size:14}),a("span",{children:`${Gb[e.id]} needs attention: ${e.title.toLowerCase()} again to kee\
p building games.`}),a(j,{size:"sm",variant:"outline",onClick:s(()=>z.navigate(Jm),"onClick"),children:"Repair"})]})}s(Gp,"RepairBanner");function Lp({doctor:e,install:t,setPolling:n,studioActive:r,toolchainStep:o}){let i=t.data?.install?.state??null,l=!!t.data?.install?.elsewhere,c=I(l),d=t.data?.install?.finished_at??null,u=r&&i==="do\
ne"?`${t.data?.install?.run_id??""}@${d??""}`:null,p=I(null),f=I(!1),h=I({fetching:!1,at:0,answerAt:0});_(()=>{let g=h.current;e.isFetching&&!g.fetching?g.at=Date.now():!e.isFetching&&g.fetching&&(g.answerAt=
g.at),g.fetching=!!e.isFetching},[e.isFetching]),_(()=>{let g=c.current;c.current=l,r&&g&&!l&&e.refetch?.()},[l,r]),_(()=>{if(i==="running"&&(f.current=!0),!u||p.current===u)return;let g=Number(d)*1e3||
0,x=h.current,y=x.answerAt||Math.max(e.dataUpdatedAt??0,e.errorUpdatedAt??0),b=e.isFetching?x.at>=g:!!(e.data||e.isError)&&y>=g;p.current=u;let S=!f.current&&e.verified&&e.verified===t.data.install.run_id;
f.current=!1,!S&&(!g||!b)&&e.refetch?.()},[u,i,e.isFetching]),_(()=>{let g=o&&o.state!=="done"&&o.state!=="checking",x={fast:!!g,pollDoctor:!!g&&l};n(y=>y.fast===x.fast&&y.pollDoctor===x.pollDoctor?y:
x)},[o?.state,l])}s(Lp,"useInstallVerification");var va=new WeakMap;async function Lb(e){if(!e)return null;let{owner:t}=e;try{if(!await Fp()&&!va.has(t))return e;let r=Symbol();va.set(t,r);let o=await e.afterInstall();return o?.latest()&&va.get(t)===
r&&va.delete(t),o}catch(n){throw va.set(t,Symbol()),n}}s(Lb,"prepareBuildChat");async function Fp(){let e=await ye(su,{action:"prepare"},45e3);if(e?.ok===!0)return e.waited===!0;throw e?.code==="INVAL\
ID"&&e.error==="Unknown action."?new Error(oo):new Error(e?.error||"Hermes could not confirm the studio tools are ready.")}s(Fp,"waitForPlugins");async function Hn(e){let t=await ye(su,e);if(t&&t.ok===
!1)throw Object.assign(new Error(t.error||"The backend refused."),{code:t.code});return t}s(Hn,"buildRpc");var Yn=s(e=>e.key??e.path,"attachmentKey");function zp(e,t){let n=new Set(e.map(Yn));return[...e,...t.filter(r=>!n.has(Yn(r)))]}s(zp,"mergeAttachments");var pE=s(e=>e.detail??`About ${e.path}:`,"attac\
hmentLine"),pc=s((e,t)=>t.length?`${t.map(pE).join(`
`)}
${e}`:e,"messageWithAttachments");var fc=["subagent.spawn_requested","subagent.start","subagent.tool","subagent.thinking","subagent.progress","subagent.complete"],jp="async_delegation_complete",fE=/^\[ASYNC DELEGATION (?:BATCH COMPLETE|COMPLETE|TASK FAILED) — [^\]\n]+\]\r?\n(?:A background (?:fan-out unit|subagent) you dispatched earlier|One subagent in a background fan-out you dispatched)/;var dt=s(e=>typeof e=="string"?e:"","text"),Dn=s(e=>typeof e=="number"&&Number.isFinite(e)?e:null,"number"),vr=s((e,t=220)=>{let n=dt(e).replace(/\s+/g," ").trim();return n.length>t?`${n.slice(0,t-1)}\
…`:n},"oneLine");function wa(e,t=!1){return e==="completed"||e==="success"?"done":["interrupted","cancelled","canceled"].includes(e)?"stopped":t||["failed","error","timeout","rejected","stalled"].includes(
e)?"failed":"working"}s(wa,"helperStatus");var zb=s(e=>e.status!=="working","settled");function mE(e,t){let n=e.at(-1);return n&&n.name===t.name&&n.text===t.text?e:[...e,t].slice(-4)}s(mE,"withTail");
function hE(e,t,n,r){return n||(t==="subagent.thinking"?r??(e?.name?{...e,done:!0}:e):r&&!e?.name?r:e)}s(hE,"activityOf");function Ub(e={},t,n=Date.now()){let r=t.payload??{},o=dt(r.subagent_id);if(!o)
return e;let i=e[o],l=t.type==="subagent.spawn_requested"||t.type==="subagent.start";if(!i&&!l&&t.type!=="subagent.complete"||i&&zb(i))return e;let c=t.type==="subagent.complete",d=c?wa(dt(r.status),!0):
"working",u=t.type==="subagent.tool"&&dt(r.tool_name)?{name:r.tool_name,text:vr(r.tool_preview??r.text,160)}:null,p=(t.type==="subagent.thinking"||t.type==="subagent.progress")&&vr(r.text)?{text:vr(r.
text)}:null,f=Dn(r.duration_seconds),h={id:o,parentId:dt(r.parent_id)||i?.parentId||null,depth:Dn(r.depth)??i?.depth??1,goal:dt(r.goal)||i?.goal||"",model:dt(r.model)||i?.model||null,delegationId:dt(r.
delegation_id)||i?.delegationId||null,childSession:dt(r.child_session_id)||i?.childSession||null,taskIndex:Dn(r.task_index)??i?.taskIndex??0,taskCount:Dn(r.task_count)??i?.taskCount??1,status:d,activity:hE(
i?.activity??null,t.type,u,p),tail:u?mE(i?.tail??[],u):i?.tail??[],summary:c&&vr(r.summary||r.text,400)||null,startedAt:i?.startedAt??n,endedAt:c?n:null,duration:c?f:null},g={...e,[o]:h},x=Object.keys(
g);for(let y of x.slice(0,Math.max(0,x.length-60)))delete g[y];return g}s(Ub,"reduceHelpers");function jb(e={},t=[],n=Date.now()){let r=e;for(let o of Array.isArray(t)?t:[]){let i=dt(o?.subagent_id),l=r[i];
if(!i||l&&zb(l))continue;let c=wa(dt(o.status)),d=Dn(o.started_at),u=dt(o.last_tool);r={...r,[i]:{tail:[],activity:u?{name:u,text:""}:null,summary:null,endedAt:c==="working"?null:n,duration:null,...l,
id:i,parentId:dt(o.parent_id)||l?.parentId||null,depth:Dn(o.depth)??l?.depth??1,goal:dt(o.goal)||l?.goal||"",model:dt(o.model)||l?.model||null,delegationId:dt(o.delegation_id)||l?.delegationId||null,childSession:dt(
o.child_session_id)||l?.childSession||null,taskIndex:l?.taskIndex??null,taskCount:l?.taskCount??null,status:c,startedAt:d?d*1e3:l?.startedAt??n}}}return r}s(jb,"rosterHelpers");function Fb(e,t){return{
index:Dn(e.task_index)??t,status:wa(dt(e.status)||(e.error?"failed":"completed"),!0),summary:vr(e.summary||e.error,400)||null,duration:Dn(e.duration_seconds),subagentId:dt(e.subagent_id)||null,model:dt(
e.model)||null}}s(Fb,"outcomeOf");var Up=s(e=>Array.isArray(e)?e.filter(t=>t&&typeof t=="object"):[],"entries");function qb(e){if(!e||typeof e!="object")return null;let t=Up(e.results),n=dt(e.delegation_id)||
null;if(!n&&!t.length)return null;let r=Array.isArray(e.goals)?e.goals.map(d=>vr(d,400)):[],o=Up(e.refused).map(Fb),i=Array.isArray(e.subagent_ids)?e.subagent_ids.map(d=>dt(d)||null):[],l=r.length?r.map(
(d,u)=>u).filter(d=>!o.some(u=>u.index===d)):i.map((d,u)=>u),c=[];return i.forEach((d,u)=>{c[l[u]??u]=d}),{delegationId:n,goals:r,started:l,subagentIds:Array.from(c,d=>d??null),refused:o,units:Up(e.units).
map(d=>({delegationId:dt(d.delegation_id)||null,indexes:Array.isArray(d.task_indexes)?d.task_indexes.filter(u=>Dn(u)!=null):[]})),results:t.map(Fb)}}s(qb,"delegationOf");var gE={Completed:"done",Incomplete:"\
done",Cancelled:"stopped",Interrupted:"stopped"},bE=/^Subagent Tasks? ([A-Za-z ]+?): ([\s\S]*?)(?: \(\d+ tasks\))?$/,xE=/^--- [✓✗⚠] TASK (\d+)\/\d+(?:: [\s\S]*?)? {2}\(status=([a-z_]+)[^\n]*\) ---\r?\n/gm;
function yE(e){let t=e?.display_metadata;if(typeof t=="string")try{return JSON.parse(t)??{}}catch{return{}}return t&&typeof t=="object"?t:{}}s(yE,"metadataOf");function vE(e){if(e.startsWith("[ASYNC D\
ELEGATION BATCH COMPLETE")){let i=[...e.matchAll(xE)];return i.map((l,c)=>{let d=i[c+1]?.index??e.length,u=e.slice(l.index+l[0].length,d).replace(/\nFull live transcript[^\n]*/g,""),p=/, ([\d.]+)s(?:,|\) ---)/.
exec(l[0])?.[1];return{index:Number(l[1])-1,status:wa(l[2],!0),summary:vr(u,400)||null,duration:p?Number(p):null}})}let t=/^Status: ([a-z_]+)/m.exec(e)?.[1],n=/^\[ASYNC DELEGATION TASK FAILED[^\]]*, task (\d+)\/\d+\]/.
exec(e)?.[1],r=n?/^Error: (.*)$/m.exec(e)?.[1]??"":/^--- (?:RESULT|ERROR) ---\r?\n([\s\S]*)$/m.exec(e)?.[1]??"",o=/Duration: ([\d.]+)s/.exec(e)?.[1];return t?[{index:n?Number(n)-1:0,status:wa(t,!0),summary:vr(
r,400)||null,duration:o?Number(o):null}]:[]}s(vE,"noticeTasks");function mc(e){return e?.display_kind?e.display_kind===jp:fE.test(dt(e?.text??e?.content))}s(mc,"isHelperNotice");function hc(e,t=dt(e?.
text)||dt(e?.content)){let n=yE(e),r=dt(e?.display_text)||dt(n.display_text),o=bE.exec(r.trim()),i=vE(t),l=Dn(n.task_count)??(i.length||1),d=(Dn(n.failed_count)??i.filter(p=>p.status==="failed").length)<
l?"done":"failed",u=o?gE[o[1]]??(/Issues/.test(o[1])?d:"failed"):i.length?d:"done";return{delegationId:dt(n.delegation_id)||/^\[ASYNC DELEGATION[^\]—]*— ([^\],]+)/.exec(t)?.[1]?.trim()||null,title:vr(
o?.[2]??/^Original goal: (.*)$/m.exec(t)?.[1]??"",200),outcome:u,line:l===1?i[0]?.summary??null:null,count:l,tasks:i,early:t.startsWith("[ASYNC DELEGATION TASK FAILED")}}s(hc,"helperNotice");function gc(e){
let t=new Map;for(let n of e.map(r=>r.notice).filter(r=>r?.delegationId))t.set(n.delegationId,[...t.get(n.delegationId)??[],n]);return t}s(gc,"noticesOf");function bc(e,t,n){let r=[t.delegationId,...t.
units.filter(i=>i.indexes.includes(n)).map(i=>i.delegationId)],o=null;for(let i of r.flatMap(l=>l?e.get(l)??[]:[]))o=i.tasks.find(l=>l.index===n)??(i.tasks.length||i.early?null:{index:n,status:i.outcome,
summary:null,duration:null})??o;return o}s(bc,"noticedTask");var xc=xe(null),qp=s(()=>xc.get(),"buildShowing"),ao=xe({});function Zs(e,t){let n=ao.get();ao.set({...n,[e]:{seq:(n[e]?.seq??0)+1,text:t}})}s(Zs,"injectBuildDraft");var Ae=xe({}),wr=s(e=>e?.outbox?.rows.
find(t=>!t.uncertain),"nextReply"),yc=s(e=>!!(e?.runtime&&!e.busy&&!e.opening&&!e.queued?.length&&!wr(e)&&!e.delivering&&!e.lost?.length),"buildChatIdle"),lo=xe(new Set),mn=new Map,ka=s(e=>mn.has(e),"\
isBuildSession"),Xs=new Map,Wb=["message.start","message.delta","message.interim","message.complete","reasoning.delta","reasoning.available","thinking.delta","status.update","tool.generating","tool.st\
art","tool.progress","tool.complete","approval.request","clarify.request","approval.settled","clarify.settled","error","session.replay_gap","session.info",...fc],ei=xe(null),Wp=s((e,{key:t,id:n,origin:r})=>ei.
set({stored:e,key:t,id:n,origin:r}),"openHelperPanel"),vc=s(()=>ei.set(null),"closeHelperPanel"),wc=s(()=>typeof nr=="function"?nr():globalThis.crypto?.randomUUID?.()??`${Date.now()}-${Math.random().toString(
16).slice(2)}`,"newId");async function $p(){let e=pt()?.route;if(!e||typeof z.retainProfile!="function")return;let t=JSON.stringify([e.connectionId??sn(),ct(e)??"default"]),n=Xs.get(t);if(n){await n;return}
let r=Promise.resolve().then(()=>z.retainProfile(e,{spawnPriority:"foreground"})).catch(o=>{Xs.get(t)===r&&Xs.delete(t),console.warn("[hermretro] could not keep the studio profile connection open:",Ee(
o).message)});Xs.set(t,r),await r}s($p,"retainChatRoute");function kc(e){return{...e,outbox:null,delivering:null,openId:null,runtime:null,seq:null,epoch:null,segments:{},opening:!1,unsettled:!1,waiting:!1,
failure:null}}s(kc,"detachedChat");function $b(){for(let n of Xs.values())n.then(r=>r?.()).catch(()=>{});Xs.clear(),mn.clear();let e=Ae.get(),t=Object.entries(e).filter(([,n])=>n.runtime||n.opening);if(t.
length){let n={...e};for(let[r,o]of t)n[r]=kc(o);Ae.set(n)}}s($b,"releaseBuildChats");async function ft(e,t={},n){let r=pt();if(!r)throw new Un;return xt(r.route,e,t,n,{spawnPriority:"foreground"})}s(
ft,"chatRequest");function Hb(e=[]){let t=new Set(e);for(let[n,r]of mn)t.has(r)&&mn.delete(n);for(let n of t)Ae.get()[n]&&Ie(n,r=>({...kc(r),busy:!1,missing:!0,deleted:!0}))}s(Hb,"forgetDeletedChats");
function Ie(e,t){let n=Ae.get(),r=n[e]??{stored:e,items:[],busy:!1,segments:{}},o=t(r);o!==r&&Ae.set({...n,[e]:o})}s(Ie,"patchChat");function wE(e,t){return"buildQueue:"+JSON.stringify([Pt(),e.workspace,t])}s(wE,"keyFor");function Hp(e,t){let n=wE(e,t);if(Ae.get()[t]?.outbox?.key===n)return;let r=Fe(e,n),o=Array.isArray(r)?r.filter(
i=>i&&typeof i.submission=="string"&&typeof i.text=="string"&&Array.isArray(i.attachments)):[];Ie(t,i=>({...i,delivering:null,outbox:{key:n,storage:e.storage,connection:Pt(),rows:o}}))}s(Hp,"restoreQu\
eue");function co(e,t,n=r=>r){let r=Ae.get()[e].outbox;return Me(r,r.key,t.length?t:null)?(Ie(e,o=>n({...o,outbox:{...r,rows:t}})),!0):(z.notify({kind:"error",message:"Could not save the message queue\
."}),!1)}s(co,"saveQueue");function Yb(e,t,n,r,o){Hp(e,t);let{rows:i}=Ae.get()[t].outbox,l={submission:wc(),text:n,attachments:r};return co(t,[...i,l])?(o(),!0):!1}s(Yb,"queueReply");var Yp=s(e=>(e?.outbox?.
rows??[]).filter(t=>t!==e.delivering||t.uncertain),"queuedReplies");function Vb(e){let t=Ae.get()[e],n=wr(t);if(!n||n.retry)return;let r=t.outbox.rows.map(o=>o===n?{...n,retry:!0}:o);co(e,r)||Ie(e,o=>({
...o,outbox:{...o.outbox,rows:r}}))}s(Vb,"pauseQueue");function Qb(e,t){let n=Ae.get()[e];!t.uncertain||n?.delivering||!n?.outbox?.rows.includes(t)||co(e,n.outbox.rows.filter(r=>r!==t))}s(Qb,"dismissU\
nconfirmed");function Jb(e,t,n){Ae.get()[e]?.delivering===t&&(z.notify({kind:"error",message:n}),Ie(e,o=>{let i=o.items.filter(l=>l.submission!==t.submission);return o.items.at(-1)?.submission!==t.submission||
o.reply?{...o,items:i}:{...o,items:i,busy:!1,activity:null,turnStartedAt:null}}))}s(Jb,"failedDelivery");var Aa="chromatic_present_game",ts="chromatic_rom_build",Xb=new Set([ts,"chromatic_web_preview"]),Ac="chromatic_build_report",uo="delegate_task";var kE=new Set(["added","changed","removed"]),AE=new Set(["passed","failed","not run","blocked","needs review"]),SE=100,EE=9,CE=160,hn=s((e,t)=>typeof e=="string"&&e.trim()?e.trim().slice(0,t):null,"l\
ine"),ti=s((e,t,n)=>Array.isArray(e)?e.map(r=>hn(r,n)).filter(Boolean).slice(0,t):[],"lines");function Vp(e,t,n=null){let r=hn(e,CE);return r?{reason:r,notVerified:ti(t,8,300),notCurrent:hn(n,300)}:null}
s(Vp,"normalizeUnfinished");function Qp(...e){let t=e.filter(Boolean);return t.length?{reason:t[0].reason,notVerified:[...new Set(t.flatMap(n=>n.notVerified))],notCurrent:t.find(n=>n.notCurrent)?.notCurrent??
null}:null}s(Qp,"mergeUnfinished");function Jp(e){if(!e||typeof e!="object")return null;let t=hn(e.title,60),n=hn(e.summary,400);if(!t&&!n)return null;let r=(Array.isArray(e.checks)?e.checks:[]).map(o=>({
id:hn(o?.id,EE),text:hn(o?.text,100),result:AE.has(o?.result)?o.result:"not run"})).filter(o=>o.id&&o.text).slice(0,SE);return{title:t,summary:n,changes:(Array.isArray(e.changes)?e.changes:[]).map(o=>({
kind:kE.has(o?.kind)?o.kind:"changed",text:hn(o?.text,140),asset:hn(o?.asset,4096)})).filter(o=>o.text).slice(0,8),questions:(Array.isArray(e.questions)?e.questions:[]).slice(0,6).map(o=>({check:hn(o?.
check,80),question:hn(o?.question,140),works:hn(o?.works,32),issues:ti(o?.issues,2,32)})).filter(o=>o.check&&o.question&&o.works&&o.issues.length),tested:ti(e.tested,6,100),untested:ti(e.untested,6,100),
checks:r,difficulty:hn(e.difficulty,240),notes:ti(e.notes,3,200),suggestions:ti(e.suggestions,4,60),unfinished:Vp(e.unfinished,e.notVerified)}}s(Jp,"normalizeReport");var Sa=s(e=>`${e.id} · ${e.text}`,
"checkLine");function Zb(e){let t=e?.checks??[],n=new Set(["passed","failed"]);return{tested:[...e?.tested??[],...t.filter(r=>r.result==="passed").map(Sa)],failed:t.filter(r=>r.result==="failed").map(
Sa),untested:[...e?.untested??[],...t.filter(r=>!n.has(r.result)).map(r=>`${Sa(r)}${r.result==="not run"?"":` (${r.result})`}`)]}}s(Zb,"reportLines");var ni=s((e,t)=>String(e??"")===Ac?Jp(t):null,"rep\
ortOf");function Vn(e){if(e&&typeof e=="object")return e._multimodal?Vn(e.text_summary??e.content?.[0]?.text):e;if(typeof e=="string")try{let t=JSON.parse(e);return t&&typeof t=="object"?t:null}catch{return null}
return null}s(Vn,"toolResultObject");function tx(e,t){if(typeof t?.buildRef=="string"&&t.buildRef)return t.buildRef;let n=t?.truncated===!0?t.output:e,r=typeof n=="string"&&n.startsWith(`<persisted-ou\
tput>
`)?n.split(/^Preview \(first [0-9]+ chars\):\n/m,2)[1]:t?.truncated===!0?n:null;return/^\{\s*"buildRef"\s*:\s*"([0-9a-f]{32})"\s*[,}]/.exec(r??"")?.[1]??null}s(tx,"toolBuildRef");function nx(e){if(typeof e==
"string")try{return JSON.parse(e)}catch{return null}return e}s(nx,"jsonValue");function ex(e){let t=nx(e);return t&&typeof t=="object"?t:null}s(ex,"callArgs");function On(e,t,n){let r=ex(n);if(t==="to\
ol_call"){let o=nx(r?.calls??(r?.name?[r]:null)),i=Array.isArray(o)?o:o&&typeof o=="object"?[o]:[];if(i.length)return i.map((l,c)=>({id:e==null||i.length===1?e:`${e}:${c}`,name:String(l?.name??"tool").
trim(),args:ex(l?.arguments)}))}return[{id:e,name:String(t??"tool"),args:r}]}s(On,"unwrapCalls");function Sc(e){let t=Vn(e?.result);return!!(e?.error||e?.is_error===!0||t?.ok===!1||t?.isError===!0||t?.structuredContent?.success===!1||t&&typeof t.error=="string"&&t.error)}s(Sc,"toolFailed");function KE(e,t){
return t.success!==!1?null:(Array.isArray(t.diagnostics)?t.diagnostics:[]).find(o=>o?.severity==="error"&&typeof o.message=="string")?.message??(typeof e.result=="string"&&e.result?e.result:null)}s(KE,
"engineError");var NE=["name","file_path","path","command","image_url","assetPath","outputPath","sourcePath","kind","query","url","question","questions","goal","sceneId","note","action","unfinished"],
RE=16;function ns(e){if(!e||typeof e!="object")return null;let t={};for(let n of NE){let r=e[n];typeof r=="string"?t[n]=r.length>400?`${r.slice(0,400)}…`:r:n==="questions"&&Array.isArray(r)&&(t.questions=
r.slice(0,8).map(o=>typeof o=="string"?o:String(o?.question??"")).filter(Boolean))}return Array.isArray(e.tasks)&&(t.goals=e.tasks.slice(0,RE).map(n=>String(n?.goal??"").trim().slice(0,400))),Object.keys(
t).length?t:null}s(ns,"stepArgs");function Ec(e,t,n=!0){let r=Vn(t),o=n&&e===ts?tx(t,r):null;if(!r&&!o)return null;let i=r??{},l=i.structuredContent&&typeof i.structuredContent=="object"?i.structuredContent:
{},c=s(g=>typeof g=="string"&&g?g:null,"text"),d=(Array.isArray(i.images)?i.images:[]).map(g=>typeof g?.file=="string"?g.file.replace(/^MEDIA:/,""):null).filter(Boolean),u=String(e??"")===Ac&&i.ok===!0?
Jp(i.report):null,p=String(e??"")===Aa&&i.ok===!0,f=(Array.isArray(l.imported)?l.imported:[]).map(g=>c(g?.assetPath)).filter(Boolean),h=String(e??"")===uo?qb(i):null;return{error:(c(i.error)??KE(i,l))?.
slice(0,400)??null,projectRoot:c(l.projectRoot),assetPath:c(l.assetPath),...f.length?{assetPaths:f}:{},outputPath:c(l.outputPath)??(c(l.path)&&/\.(png|gif)$/i.test(l.path)?l.path:null),buildRef:o,images:/(?:^|_)emulator_/.
test(String(e))?d:d.slice(0,8),note:p?c(i.studio?.note):null,...p&&!i.studio?.preview&&Number.isFinite(i.studio?.presentedAt)?{delivery:{gameId:i.studio.gameId,at:i.studio.presentedAt}}:{},unfinished:p?
Vp(i.unfinished?.request,i.unfinished?.notVerified,i.unfinished?.notCurrent):null,report:u,reportedAt:u&&Number.isFinite(i.reportedAt)&&i.reportedAt>0?i.reportedAt:null,...h?{helpers:h}:{}}}s(Ec,"step\
Info");function kr(e,t){if(!t||typeof t!="object")return e;let n=e.info??{},r={model:typeof t.model=="string"&&t.model?t.model:n.model??null,provider:typeof t.provider=="string"&&t.provider?t.provider:
n.provider??null,effort:typeof t.reasoning_effort=="string"?t.reasoning_effort:n.effort??"",fast:typeof t.fast=="boolean"?t.fast:n.fast??!1};return r.model===n.model&&r.provider===n.provider&&r.effort===
n.effort&&r.fast===n.fast?e:{...e,info:r}}s(kr,"withInfo");function rx(e,t){return Au(t,e),{...e?.model&&e?.provider?{model:e.model,provider:e.provider}:{},...e?.effort?{reasoning_effort:e.effort}:{},...typeof e?.fast=="boolean"&&Kl.has(e?.provider)?{fast:e.fast}:
{}}}s(rx,"newChatChoice");var ox=new Map;async function Cc(e,t){let n=Ae.get()[e];return n?.runtime?(Ie(e,r=>({...r,heldPick:{...r.heldPick??{},...t}})),n.busy?{ok:!0,held:!0}:Ar(e)):{ok:!1}}s(Cc,"pic\
kBuildModel");async function Ar(e,{confirmed:t=!1}={}){let n=Ae.get()[e],r=n?.heldPick;if(!n?.runtime||!r||n.applyingPick)return{ok:!1};Ie(e,o=>({...o,applyingPick:!0}));try{if(r.model&&r.provider){let l=await ft(
"config.set",{session_id:n.runtime,key:"model",value:`${r.model} --provider ${r.provider} --session`,...t?{confirm_expensive_model:!0}:{}});if(l?.confirm_required)return Ie(e,c=>({...c,applyingPick:!1,
pickConfirm:{message:String(l.confirm_message||"This model costs more to run.")}})),{ok:!1,confirm:!0};Ie(e,c=>kr(c,{model:r.model,provider:r.provider}))}r.effort&&(await ft("config.set",{session_id:n.
runtime,key:"reasoning",value:r.effort}),Ie(e,l=>kr(l,{reasoning_effort:r.effort})));let o=r.fast===!0&&r.model&&r.fastOk===!1?!1:r.fast;typeof o=="boolean"&&(await ft("config.set",{session_id:n.runtime,
key:"fast",value:o?"fast":"normal"}),Ie(e,l=>kr(l,{fast:o}))),Ie(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l,f=c&&c!==r?c:null;return f?{...p,heldPick:f}:p});let i=Ae.get()[e];return i?.
heldPick&&!i.busy&&Ar(e),{ok:!0}}catch(o){let{message:i}=Ee(o);return ox.set(e,Date.now()),Vb(e),Ie(e,l=>{let{heldPick:c,applyingPick:d,pickConfirm:u,...p}=l;return p}),z.notify({kind:"error",message:`\
Could not switch: ${i}`}),{ok:!1}}}s(Ar,"applyBuildPick");async function sx(e,t=3e4){let n=Date.now();for(;Date.now()-n<t;){let r=Ae.get()[e];if((ox.get(e)??0)>=n)return{ok:!1};if(!r?.heldPick||r.pickConfirm)
return{ok:!0};r.applyingPick?await new Promise(o=>setTimeout(o,25)):await Ar(e)}return{ok:!0}}s(sx,"settleBuildPick");function ix(e){Ie(e,t=>{let{heldPick:n,pickConfirm:r,applyingPick:o,...i}=t;return i})}
s(ix,"cancelBuildPick");var BE=200;function ME(e){let t=gc(e);return e.some(n=>n.kind==="tools"&&n.tools.some(r=>{let o=r.info?.helpers;return r.name===uo&&(r.state==="running"||o&&!o.results.length&&o.started.some(i=>!bc(t,
o,i)))}))}s(ME,"helpersMayRun");async function ax(e){let t=Ae.get()[e];if(!(!t?.runtime||!ME(t.items??[])))try{let n=await ft("subagent.list",{session_id:t.runtime});Array.isArray(n?.subagents)&&Ie(e,
r=>({...r,helpers:jb(r.helpers,n.subagents)}))}catch{}}s(ax,"refreshHelpers");async function Kc(e,t){let n=Ae.get()[e]?.runtime;if(!n||!t.length)return;let r=await Promise.all(t.map(i=>ft("subagent.in\
terrupt",{session_id:n,subagent_id:i}).then(l=>l?.found===!1?"It had already finished.":null,l=>Ee(l).message))),o=r.find(Boolean);o&&r.every(Boolean)&&z.notify({kind:"error",message:`Could not stop t\
he helper: ${o}`})}s(Kc,"stopHelpers");async function lx(e,t,n=null){let r=Ae.get()[e]?.runtime;return r?ft("session.transcript",{session_id:r,subagent_id:t,order:"oldest",limit:BE,...n?{cursor:n}:{}}):
null}s(lx,"readHelperTranscript");var PE=new Set(["signature","projection","data","type"]);function Xp(e,t){if(Array.isArray(e))e.forEach(n=>Xp(n,t));else if(e&&typeof e=="object"){t(e.type==="reasoning.summary"?e.summary:e.type==="re\
asoning.text"?e.text:e.thinking);for(let[n,r]of Object.entries(e))PE.has(n)||Xp(r,t)}}s(Xp,"nestedReasoning");function TE(e){let t=e;if(typeof t=="string"){if(!/^\s*[[{]/.test(t))return t.trim();try{t=
JSON.parse(t)}catch{return""}}let n=[],r=s(o=>{let i=typeof o=="string"?o.trim():"";i&&!n.includes(i)&&n.push(i)},"keep");for(let o of Array.isArray(t)?t:[t])r(typeof o=="string"?o:[o?.summary,o?.thinking,
o?.content,o?.text].find(i=>typeof i=="string"&&i.trim())),Xp(o,r);return n.join(`

`)}s(TE,"detailsText");function cx(e){return Array.isArray(e)?new Map(e.filter(t=>t?.row_id!=null).map(t=>[t.row_id,t])):null}s(cx,"displayRows");function dx(e,t){let n=t&&e.row_id!=null?t.get(e.row_id):
e;return typeof n?.display_reasoning=="string"?n.display_reasoning.trim():[n?.reasoning,n?.reasoning_content].find(o=>typeof o=="string"&&o.trim())?.trim()??TE(n?.reasoning_details)}s(dx,"storedThough\
t");function Zp(e,t){return t?e.map(n=>n.held?{...n,held:!1}:n):e.filter(n=>!n.held)}s(Zp,"settledThoughts");function ux({items:e,reply:t},n,r){let o=!t&&e.at(-1)?.kind==="assistant"?e.length-1:e.length;
return[...e.slice(0,o),{kind:"thought",open:!1,text:n,at:(t??e[o])?.at??r},...e.slice(o)]}s(ux,"thoughtBeforeWords");function _E(e){return typeof e.text=="string"&&e.text?e.text:typeof e.content=="string"?e.content:Array.isArray(e.content)?e.content.map(t=>t?.type==="text"&&typeof t.text=="string"?t.text:"").join(""):
""}s(_E,"messageText");function IE(e,t,n,r){if(!e)return null;let{steps:o,finished:i}=e;if(r===o.length){let c=o[n];return!i.has(c)&&(c.name===t.name||t.name==="tool")?c:null}let l=o.filter(c=>c.name===
t.name&&!i.has(c));return l.length===1?l[0]:null}s(IE,"matchingStep");function Sr(e,t=!1,n=null,r=!1,o=!1){let i=[],l=cx(n),c=new Map,d=!1,u=null,p=0,f=0,h=null,g=r?new Map:null,x=s(()=>{if(d){let b=i.
findLast(S=>S.kind==="user"&&!S.followup)?.at??null;i.push({kind:"end",status:"complete",at:u,startedAt:b,history:!0})}d=!1,c.clear()},"closeTurn"),y=s((b,S,v,A,k)=>{let w={id:`history-${p++}`,gatewayId:b.
id,name:b.name,args:ns(b.args),report:ni(b.name,b.args),state:b.name===ts?"unknown":"done",startedAt:S},E=i[i.length-1];return r&&Object.assign(w,{sent:b.args,call:`${A}:${v}`,member:k}),E?.kind==="to\
ols"?E.tools.push(w):i.push({kind:"tools",tools:[w]}),w},"addTool");for(let b of Array.isArray(e)?e:[]){if(!b||b.display_kind==="hidden")continue;let S=b.display_kind==="steer"?l?.get(b.row_id):null,v=_E(
S??b),A=Number.isFinite(b.timestamp)&&b.timestamp>0?b.timestamp:null,k=A===null?null:A*1e3;if(b.role==="user"){if(!v.trim())continue;if(mc({...b,text:v})){let E=hc(b,v);x(),i.push({kind:"user",text:E.
title,at:k,notice:E});continue}let w=b.display_kind==="steer";w||x(),i.push({kind:"user",text:v,at:k,followup:w})}else if(b.role==="assistant"){d=!0,o&&i.push({kind:"call",number:++f,at:k,took:k&&h?(k-
h)/1e3:null});let w=dx(b,l);w&&i.push({kind:"thought",open:!1,held:!0,text:w,at:k}),v.trim()&&i.push({kind:"assistant",open:!1,text:v,at:k});for(let E of Array.isArray(b.tool_calls)?b.tool_calls:[]){let N=E?.
id??null,C=E?.function?.name??E?.name,K=g?.get(N)??0,P=On(N,C,E?.function?.arguments??E?.args).map((U,M)=>y(U,k,N,K,M));g?.set(N,K+1),N&&c.set(N,{name:C,steps:P,finished:new Set})}}else if(b.role==="t\
ool"){d=!0;let w=b.tool_call_id??null,E=b.name??b.tool_name,N=c.get(w),C=On(w,E,b.args),K=v||b.content,P=Vn(K),U=Sc({result:P})?Symbol():null,M=C.length===1&&(!N||N.steps.length===1),B=N?.name==="tool\
_call"&&C.length===1&&["tool_call","tool"].includes(C[0].name),T;B&&(M||U)?T=N.steps.filter(G=>!N.finished.has(G)):T=C.map((G,L)=>{let D=IE(N,G,L,C.length)??y(G,k,w,(g?.get(w)??0)-1);return D.args=D.args??
ns(G.args),r&&(D.sent=D.sent??G.args),D});for(let G of T)G.finishedAt=k,k&&G.startedAt&&(G.duration=Math.max(0,(k-G.startedAt)/1e3)),M&&typeof w=="string"&&A!==null&&(G.resultCall={id:w,timestamp:A}),
K&&(r&&(G.returned=K),G.info=Ec(G.name,K,M)??G.info,U?(G.state="failed",G.failureId=U):G.state==="unknown"&&(G.info?.buildRef||P?.ok===!0||P?.structuredContent?.success===!0)&&(G.state="done")),N?.steps.
includes(G)&&N.finished.add(G);N&&(B||N.finished.size===N.steps.length)&&c.delete(w)}k&&(u=k),o&&(h=k)}if(t)for(let[b,{steps:S,finished:v}]of c)for(let A of S.filter(k=>!v.has(k)))Object.assign(A,{state:"\
running",callId:b,turn:null});else x();return i}s(Sr,"historyItems");async function Nc(e,t){let n=await ye(vh,{game:e,stored:t},2e4);return n?.ok&&Array.isArray(n.builds)?n.builds:!1}s(Nc,"requestBuildSnapshots");function Rc(e,t){if(!Array.isArray(t))return null;let n=t.
flatMap(r=>{let o=Array.isArray(r.buildRefs)?r.buildRefs:[],i=Array.isArray(r.buildCalls)?r.buildCalls:[];return(e.buildRef?[e.buildRef]:i.filter(c=>e.resultCall&&e.resultCall.id===c.id&&e.resultCall.
timestamp===c.timestamp).map(c=>c.ref)).filter(c=>o.includes(c)).map(c=>({id:String(r.id),buildRef:c}))});return n.length===1?n[0]:null}s(Rc,"snapshotFor");var DE=400;async function px(e){let t=(await ft("config.get",{key:"show_reasoning",session_id:e},1e4).catch(()=>null))?.value;return t==="1"?!0:t==="0"?!1:null}s(px,"thoughtsShown");async function OE(e,t,n){
let r=n.flatMap(i=>i.kind==="tools"?i.tools:[]).filter(i=>i.name===ts&&i.state==="unknown"&&i.resultCall&&!i.args?.sourcePath);if(!t||!r.length)return new Set;let o=await Nc(t,e).catch(()=>!1);return new Set(
r.filter(i=>Rc(i,o)))}s(OE,"confirmedBuilds");function fx(e,t,n,r){return[r.some(o=>o.held)?px(n).then(o=>({shown:o,confirmed:new Set})):null,OE(e,t,r).then(o=>({shown:null,confirmed:o}))].filter(Boolean)}
s(fx,"historyAnswers");function mx(e,t){return new Promise(n=>{let r=s(()=>{o(),clearTimeout(i),n()},"done"),o=Ae.listen(l=>l[e]?.busy&&r()),i=setTimeout(r,DE);Promise.all(t).then(r)})}s(mx,"answersSo\
on");function hx(e,{shown:t,confirmed:n}){let r=n.size?e.map(o=>o.kind==="tools"&&o.tools.some(i=>n.has(i))?{...o,tools:o.tools.map(i=>n.has(i)?{...i,state:"done"}:i)}:o):e;return t===null?r:Zp(r,t)}s(
hx,"answered");async function gx(e,t){if(!Ae.get()[e]?.items.some(r=>r.held))return;let n=await px(t);n!==null&&Ie(e,r=>({...r,items:Zp(r.items,n)}))}s(gx,"settleThoughts");var ri=s(e=>e.items[e.items.length-1],"lastItem");function Bc(e){let t=ri(e);return t?.kind==="thought"&&t.open?{...e,items:[...e.items.slice(0,-1),{...t,open:!1}]}:e}s(Bc,"closeThought");function yt(e){
return e.reply?{...e,items:[...e.items,{kind:"assistant",open:!1,...e.reply}],reply:null}:Bc(e)}s(yt,"sealText");function GE(e,t,n){return e.reply?{...e,reply:{...e.reply,text:e.reply.text+t}}:{...Bc(
e),reply:{text:t,at:n}}}s(GE,"holdWords");function LE(e,t,n){let r=ri(e);if(r?.kind==="thought"&&r.open)return{...e,items:[...e.items.slice(0,-1),{...r,text:r.text+t}]};let o=yt(e);return{...o,items:[
...o.items,{kind:"thought",open:!0,text:t,at:n}]}}s(LE,"appendThought");function ef(e,t,n){if(!t)return e;let r=s(o=>o.callId===t&&o.state==="running"&&o.turn===(e.turn??null),"matches");for(let o=e.items.
length-1;o>=0;o--){let i=e.items[o];if(i.kind==="user"&&!i.followup||i.kind==="end")break;if(i.kind==="tools"&&i.tools.some(r)){let l=[...e.items];return l[o]={...i,tools:i.tools.map(c=>r(c)?n(c):c)},
{...e,items:l}}}return e}s(ef,"updateTool");function rs(e,t=Date.now()){return t-(e.lastEventAt??0)>500?{...e,lastEventAt:t}:e}s(rs,"touched");function FE(e){if(!e.busy)return!1;for(let t=e.items.length-
1;t>=0;t--){let n=e.items[t];if(n.kind==="user"&&!n.followup||n.kind==="end")return!1;if(n.kind==="tools"&&n.tools.some(r=>r.name===uo&&r.state==="running"))return!0}return!1}s(FE,"waitsOnHelpers");function Ea(e,t){
return e.activity===t?e:{...e,activity:t}}s(Ea,"withActivity");function oi(e,t,n=Date.now()){let r=yt(e).items.map(o=>o.kind==="tools"&&o.tools.some(i=>i.state==="running")?{...o,tools:o.tools.map(i=>i.
state==="running"?{...i,state:t==="interrupted"?"stopped":"done"}:i)}:o);return{...e,items:[...r,{kind:"end",status:t,at:n,startedAt:e.turnStartedAt??null}],busy:!1,waiting:!1,turnText:0,reply:null,activity:null,
turnStartedAt:null,lastCompleteAt:n,lastEventAt:n}}s(oi,"endTurn");function Mc(e){return Array.isArray(e)?e.filter(t=>t?.status==="unknown"&&typeof t.admission_id=="string").map(t=>({id:t.admission_id})):
[]}s(Mc,"lostTurns");function bx(e,t){return(Array.isArray(e)?e:[]).filter(n=>n?.status==="queued"&&typeof n.text=="string"&&n.text).map(n=>mc(n)?{kind:"user",text:n.text,at:t,helperNotice:!0}:{kind:"\
user",text:n.text,at:t})}s(bx,"queuedTurns");var tf=s(e=>(e?.queued??[]).filter(t=>!t.helperNotice),"waitingMessages");function xx(e,t){let n=t.payload??{},r=t.replay_epoch??n.replay_epoch;if(typeof r==
"string"&&r!==e.epoch&&(e={...e,epoch:r,seq:null,segments:{}}),typeof t.seq=="number"){if(typeof e.seq=="number"&&t.seq<=e.seq)return e;e={...e,seq:t.seq}}let o=Date.now();if(t.type?.startsWith("tool.")&&
n.turn_id&&e.turn&&(n.turn_id!==e.turn||!e.busy&&ri(e)?.kind==="end"&&!e.reply))return e;if(fc.includes(t.type)){let i=Ub(e.helpers,t,o);return i===e.helpers?e:FE(e)?rs({...e,helpers:i},o):{...e,helpers:i}}
switch(t.type){case"message.start":{let i=!e.busy||ri(e)?.kind==="end",[l,...c]=i?e.queued??[]:[];if(n.display_kind===jp){let d=hc(n);e={...yt(e),items:[...yt(e).items,{kind:"user",text:d.title,at:o,notice:d}],
queued:l?.helperNotice?c:e.queued}}else if(l){let d=l.helperNotice?{kind:"user",text:l.text,at:o}:{...l,at:o};e={...yt(e),items:[...yt(e).items,d],queued:c}}return{...yt(e),busy:!0,turn:n.turn_id??null,
turnText:0,segments:{},activity:"thinking",turnStartedAt:e.busy&&e.turnStartedAt?e.turnStartedAt:o,lastEventAt:o}}case"message.delta":{if(n.text==null)return yt(e);let i=String(n.text);if(typeof n.offset==
"number"){let l=`${n.turn_id??""}:${n.segment??0}`,c=e.segments?.[l]??0;if(n.offset+i.length<=c)return e;i=n.offset<c?i.slice(c-n.offset):i,e={...e,segments:{...e.segments,[l]:n.offset+n.text.length}}}
return i?rs(Ea({...GE(e,i,o),turnText:(e.turnText??0)+i.length},"writing"),o):e}case"reasoning.delta":case"thinking.delta":{let i=t.type==="reasoning.delta"&&typeof n.text=="string"?n.text:"";return e.
busy?rs(Ea(i?LE(e,i,o):e,"thinking"),o):e}case"reasoning.available":return e.busy&&n.text?rs({...e,items:ux(e,String(n.text),o)},o):e;case"status.update":{let i=String(n.kind??"");return/compress|compact/.
test(i)&&e.busy?rs(Ea(e,"compacting"),o):e.activity==="compacting"&&i==="ready"?Ea(e,"thinking"):e}case"message.interim":return n.already_streamed||!n.text?yt(e):{...yt(e),items:[...yt(e).items,{kind:"\
assistant",open:!1,text:String(n.text),at:o}],turnText:(e.turnText??0)+1};case"tool.generating":return e.busy?rs(Ea(yt(e),"preparing"),o):e;case"tool.start":{if(n.tool_id!=null&&ef(e,n.tool_id,u=>u)!==
e)return e;let i=yt(e),l=On(n.tool_id??`t${o}`,String(n.name??""),n.args).map(u=>({id:u.id,callId:n.tool_id,turn:e.turn??null,name:u.name,args:ns(u.args),report:ni(u.name,u.args),preview:n.preview??n.
context??null,state:"running",startedAt:o})),c=ri(i),d=c?.kind==="tools"?[...i.items.slice(0,-1),{...c,tools:[...c.tools,...l]}]:[...i.items,{kind:"tools",tools:l}];return{...i,items:d,activity:"tool",
lastEventAt:o}}case"tool.progress":{let i={percent:typeof n.percent=="number"?n.percent:null,message:n.message??null};return rs(ef(e,n.tool_id,l=>({...l,progress:i})),o)}case"tool.complete":{let i=On(
n.tool_id||`t${o}`,String(n.name??""),n.args),l=Sc(n)?Symbol():null,c=s(p=>({...p,args:p.args??ns(n.args),report:p.report??ni(p.name,i[0]?.args),state:l?"failed":"done",failureId:l,summary:n.summary??
null,finishedAt:o,duration:typeof n.duration_s=="number"?n.duration_s:p.startedAt?(o-p.startedAt)/1e3:null,image:typeof n.image_path=="string"?n.image_path:null,info:Ec(p.name,n.result,(p.gatewayId??p.
id)===n.tool_id||!n.tool_id&&i.length===1),progress:null}),"done"),d=ef(e,n.tool_id,c);return{...d!==e?d:{...yt(e),items:[...yt(e).items,{kind:"tools",tools:i.map(p=>c({id:p.id,name:p.name,args:ns(p.args),
report:ni(p.name,p.args)}))}]},activity:e.busy?"thinking":e.activity,lastEventAt:o}}case"message.complete":{if(!e.busy&&ri(e)?.kind==="end"&&!e.reply)return e;let i=yt(e),l=typeof n.text=="string"?n.text:
"";l&&!n.response_reused&&!(e.turnText>0)&&(i={...i,items:[...i.items,{kind:"assistant",open:!1,text:l,at:o}]});let c=n.error??n.failure_reason??(n.status==="error"?"The turn failed.":null);return c&&
(i={...i,items:[...i.items,{kind:"error",text:String(c)}]}),oi(i,n.status==="interrupted"?"interrupted":c?"error":"complete",o)}case"approval.request":case"clarify.request":{let i=n.request_id??n.prompt_id??
null;return i&&e.items.some(l=>l.requestId===i)?e:{...yt(e),waiting:!0,lastEventAt:o,items:[...yt(e).items,{kind:t.type==="approval.request"?"approval":"clarify",payload:n,requestId:i}]}}case"approval\
.settled":case"clarify.settled":{let i=n.request_id??n.prompt_id??null,l=e.items.map(c=>i&&c.requestId===i&&!c.answered?{...c,answered:"answered"}:c);return{...e,items:l,waiting:l.some(c=>c.requestId&&
!c.answered)}}case"session.info":{let i=kr(e,n);if(!Array.isArray(n.pending))return i;let l=Mc(n.pending),c=i.lost??[],u=l.length!==c.length||l.some((p,f)=>p.id!==c[f].id)?{...i,lost:l}:i;return l.length&&
u.busy&&n.running===!1?{...yt(u),busy:!1,waiting:!1,activity:null,turnStartedAt:null}:u}case"error":{let i={...yt(e),items:[...yt(e).items,{kind:"error",text:String(n.message??"Something went wrong.")}]};
return e.busy?oi(i,"error",o):{...i,busy:!1,waiting:!1}}default:return e}}s(xx,"reduceChat");var Er=null;function yx(){Er??=new Map}s(yx,"startPromptChecks");function vx(){for(let e of Er.values())clearTimeout(e);Er=null}s(vx,"stopPromptChecks");function zE(e){return!!(e?.busy&&e.items.some(t=>t.
kind==="tools"&&t.tools.some(n=>n.state==="running")))}s(zE,"toolRunning");function UE(e,t){let n=new Set(t.map(c=>c.id)),r=new Set(e.items.filter(c=>c.requestId).map(c=>c.requestId)),o=t.filter(c=>!r.
has(c.id)).map(c=>({kind:c.method==="approval"?"approval":"clarify",requestId:c.id,payload:c.params??{}})),i=o.length?yt(e):e,l=i.items.map(c=>c.requestId&&!c.answered&&!n.has(c.requestId)?{...c,answered:"\
answered elsewhere"}:c);return o.length||l.some((c,d)=>c!==e.items[d])?{...i,items:[...l,...o],waiting:o.length>0||l.some(c=>c.requestId&&!c.answered)}:e}s(UE,"mergeOpenRequests");async function jE(e,t){
if(Er!==t)return;t.delete(e);let n=Ae.get()[e];if(!(!n?.runtime||!n.busy)){try{let r=await ft("session.resume",{session_id:e,omit_messages:!0});if(Er!==t)return;let o=(Array.isArray(r?.open_requests)?
r.open_requests:[]).filter(i=>i&&typeof i.id=="string"&&(i.method==="clarify"||i.method==="approval"));Ie(e,i=>{let l=UE(i.unreachable?{...i,unreachable:0}:i,o);return r?.running===!1&&!o.length&&l.busy?
oi(l,"complete"):l}),Er===t&&!Ae.get()[e]?.busy&&Ae.get()[e]?.heldPick&&Ar(e)}catch{if(Er!==t)return;Ie(e,r=>({...r,unreachable:(r.unreachable??0)+1}))}Er===t&&Ae.get()[e]?.busy&&si(e,zE(Ae.get()[e])?
2500:4e3)}}s(jE,"checkOpenRequests");function si(e,t=1200){let n=Er;n&&!n.has(e)&&n.set(e,setTimeout(()=>{jE(e,n)},t))}s(si,"schedulePromptCheck");var Ca={once:"Allow once",session:"Allow for this cha\
t",always:"Always allow",deny:"Deny"};async function Pc(e,t){let n=Ae.get()[e];if(n?.runtime||n?.opening)return;t??=n?.game;let r=de(),o=Pt(),i=s(()=>de()===r&&Pt()===o,"sameRoute"),l=!1,c=Symbol(),d=s(()=>Ae.get()[e]?.openId===c,"active");
function u(){if(!d())return!1;if(!i())throw new Error("The studio connection changed.");return!0}s(u,"stillOpening"),Ie(e,p=>({...p,game:t,openId:c,opening:!0,failure:null}));try{if(await $p(),!u()||(await Fp(),
!u()))return;l=!0;let p=await ft("session.resume",{session_id:e,display_projection:!0},6e4);if(!u())return;let f=p?.session_id;f&&mn.set(f,e);let h=typeof p?.running=="boolean"?p.running:!!Ae.get()[e]?.
busy,g=p?.pending??p?.info?.pending_submissions,x=Date.now(),y=Sr(p?.messages,h,p?.display_messages),b=!h&&!n?.items?.length;if(Ie(e,v=>({...kr(v,p?.info),runtime:f,opening:b,unsettled:b,items:v.failedTurn?
[...y,...v.failedTurn]:y,reply:null,queued:bx(g,x),lost:Mc(g),lostFailure:null,missing:!1,busy:h,turn:null,activity:h?v.activity??"thinking":null,turnStartedAt:h?v.turnStartedAt??Date.now():null,lastEventAt:Date.
now(),unreachable:0})),!d())return;f&&h&&si(e),ax(e);let S=fx(e,t,f,y);for(let v of S)v.then(A=>{d()&&Ie(e,k=>({...k,items:hx(k.items,A)}))});if(b){if(await mx(e,S),!d())return;Ie(e,v=>({...v,opening:!1,
unsettled:!1}))}}catch(p){if(!d())return;let{message:f}=Ee(p),h=l&&i()&&(p?.code===4007||/^session not found$/i.test(f.trim()));Ie(e,g=>({...g,opening:!1,unsettled:!1,failure:f,missing:h}))}}s(Pc,"ope\
nBuildChat");async function Ka(e){if(!Ae.get()[e]?.opening){for(let[t,n]of mn)n===e&&mn.delete(t);Ie(e,t=>({...kc(t),outbox:t.outbox})),await Pc(e)}}s(Ka,"reopenBuildChat");async function nf(e,t,n){await $p();
let r=await Lb(n);if(St())throw new Error(fn);let o=rx(t,r),i=await ft("session.create",{hidden:!0,source:"gui",...o},6e4),l=i?.stored_session_id??i?.session_id,c=i?.session_id,d=i?.info;if(!l||!c)throw new Error(
"Hermes did not return a session.");if(i.message_count>0||i.messages?.length)throw new Error("Hermes returned an existing conversation. Your message was not sent.");if(o.model&&(d?.model!==o.model||d?.
provider!==o.provider))throw new Error(`Hermes did not confirm ${o.model} (${o.provider}) for the new conversation. Your message was not sent.`);return mn.set(c,l),Ie(l,u=>({...kr(u,d),runtime:c,title:e,
items:[]})),l}s(nf,"createBuildChat");async function Cr(e,t,n=t,r=[],{mustLand:o=!1,assetChange:i=null,retryInPlayer:l=!1,queuedReply:c=null,onAccepted:d}={}){if(St())return z.notify({kind:"warning",message:fn}),
!1;if(!Ae.get()[e]?.runtime&&(await Pc(e),St()))return z.notify({kind:"warning",message:fn}),!1;let u=Ae.get()[e],p=u?.runtime&&!u.busy&&u.heldPick?await sx(e):{ok:!0},f=Ae.get()[e];if(i&&(f?.assetChange!==
i||!yc(f)))return!1;let h=Date.now(),g=!!f?.runtime,x=!!f?.lost?.length,y=!!f?.busy||x,b={kind:"user",text:n,at:h,submission:c?.submission??wc(),followup:!!f?.busy,...i?{assetChange:i}:{},...f?.info?.
model?{model:f.info.model,effort:f.info.effort??""}:{},...r.length?{attachments:r}:{}};Ie(e,v=>({...v,busy:g&&!x,activity:g&&!x?"thinking":v.activity,turnStartedAt:g&&!x?v.busy&&v.turnStartedAt?v.turnStartedAt:
h:v.turnStartedAt,lastEventAt:h,failedTurn:null,items:[...Bc(v).items,b]})),d?.();function S(v){if(c)return Jb(e,c,v);let A={kind:"error",text:v};l||(A.resend={text:t,shown:n,attachments:r}),Ie(e,k=>{
let w=oi({...k,items:[...k.items,A]},"error");return{...w,failedTurn:[{...b,followup:!1},A,w.items.at(-1)]}})}if(s(S,"failed"),!f?.runtime)return S("This conversation could not be opened, so the messa\
ge was not sent."),!o;if(!p.ok)return S("The model change did not go through, so the message was not sent."),!o;si(e);try{let v=pc(t,r),A=await ft("prompt.submit",{session_id:f.runtime,submission_id:b.
submission,text:v});y&&(A?.status==="queued"||A?.status==="streaming")&&Ie(e,k=>{let w=k.items.findIndex(P=>P.submission===b.submission);if(w===-1)return k;let E={...k.items[w],followup:!1},N=k.items.
filter(P=>P.submission!==b.submission);if(A.status==="queued")return{...k,items:N,queued:[...k.queued??[],E]};let C=N.findIndex((P,U)=>U>=w&&P.kind==="end"),K=C===-1?w:C+1;return{...k,items:[...N.slice(
0,K),E,...N.slice(K)]}})}catch(v){let{message:A}=Ee(v);return S(A),/not.?found|4007|unknown session/i.test(A)&&Ka(e),!o}return!0}s(Cr,"sendBuildChat");async function rf(e){let t=Ae.get()[e];t?.runtime&&
await ft("session.interrupt",{session_id:t.runtime}).catch(()=>{})}s(rf,"stopBuildChat");async function wx(e){let t=Ae.get()[e];if(!(!t?.runtime||t.resuming)){if(St()){z.notify({kind:"warning",message:fn});
return}Ie(e,n=>({...n,resuming:!0,lostFailure:null}));try{let n=await ft("session.resume",{session_id:e,omit_messages:!0},6e4),r=n?.session_id??t.runtime,o=n?.pending??n?.info?.pending_submissions??[];
for(let l of Mc(o)){if(St()){Ie(e,c=>({...c,resuming:!1})),z.notify({kind:"warning",message:fn});return}await ft("prompt.resolve_unknown",{session_id:r,admission_id:l.id})}let i=Array.isArray(o)&&o.some(
l=>l?.status==="queued");Ie(e,l=>({...l,lost:[],resuming:!1})),!i&&!wr(t)&&await Cr(e,"Your last turn was cut off when Hermes restarted. Continue where you left off.","Continue")}catch(n){Ie(e,r=>({...r,
resuming:!1,lostFailure:Ee(n).message}))}}}s(wx,"resumeBuildChat");async function of(e,t,n){let r=Ae.get()[e];if(!r?.runtime)return;let o=t.payload??{},i;if(t.requestId&&t.kind==="clarify")i=(async()=>{
try{for(let[l,c]of Object.entries(n??{}))await ft("clarify.lock",{request_id:t.requestId,question_id:l,answer:c??""})}catch(l){if(!Ee(l).notLoaded)throw l;if((await ft("request.answer",{id:t.requestId,
result:{answers:n,outcome:"submitted"}}))?.status==="expired")throw new Error("That question has already closed.")}})();else if(t.kind==="approval")i=ft("approval.respond",{session_id:r.runtime,choice:n,
...o.request_id?{request_id:o.request_id}:{}});else{let l=o.prompt_id??o.request_id,c=typeof n=="string"?n:Object.values(n??{}).filter(Boolean).join("; ");i=ft("clarify.respond",{session_id:r.runtime,
answer:c,...l?{request_id:l}:{}})}try{await i;let l=typeof n=="string"?n:Object.values(n??{}).map(d=>d??"skipped").join("; "),c=typeof n=="string"?[Ca[n]??n]:Object.values(n??{}).map(d=>String(d??"ski\
pped"));Ie(e,d=>({...d,waiting:!1,items:d.items.map(u=>u===t||t.requestId&&u.requestId===t.requestId?{...u,answered:l,answers:c}:u)}))}catch(l){z.notify({kind:"error",message:`Could not answer Hermes:\
 ${Ee(l).message}`})}}s(of,"answerBuildPrompt");function Qn(e){let t=pt();t&&typeof z.openSession=="function"&&z.openSession(e,t.profile?{profile:t.profile}:{}).catch(n=>z.notify({kind:"error",message:`\
Could not open the chat: ${Ee(n).message}`}))}s(Qn,"openInFullChat");var sf=s(e=>yc(e)&&!e.assetChange,"canSendAssetChange");async function kx(e,t,n,r){if(!sf(Ae.get()[e]))return!1;let o={path:r[0].path,text:n};Ie(e,p=>({...p,assetChange:o}));let i=!1,l=!1,c=null,d=s(()=>{
let p=Ae.get()[e];i||=p.items.at(-1)?.assetChange===o,l||=i&&!p.busy&&!p.opening,!(c===null||c&&!l)&&(u(),c&&Hl(o.path),Ie(e,f=>({...f,assetChange:null,...c?{lastAssetChange:o}:{}})))},"finish"),u=Ae.
listen(d);try{return c=await Cr(e,t,n,r,{assetChange:o,mustLand:!0}),c}finally{c??=!1,d()}}s(kx,"sendAssetChange");async function Ax(e,t,n,r,o,i){let l=n[0].toUpperCase()+n.slice(1),c;try{c=await ye(yh,{game:e,...t},6e4)}catch(d){return i(),z.notify({kind:"error",message:`Could not confirm restore of ${n}: ${Ee(d).
message}`}),!0}if(c?.code==="PARTIAL"||c?.problems?.length){i();let d=c.problems?.[0],u=c.backup?` (snapshot ${c.backup})`:"";return z.notify({kind:"error",message:`Restore of ${n} was incomplete. The\
 previous files were saved${u}.${d?` ${d}`:""}`}),!0}if(!c||c.code==="ERROR")return i(),z.notify({kind:"error",message:`Could not confirm restore of ${n}: ${c?.error??"No restore result was returned."}`}),
!0;if(!c.ok)return z.notify({kind:"error",message:`Could not restore ${n}: ${c.error??"Restore failed."}`}),!1;i();try{let d=r?`${n} ("${r}")`:`${n} (snapshot ${t.id})`;if(await o(`I restored the game\
 to ${d} from the hermretro Builds menu. The previous files are saved. Please build it again and check that it still works.`,r?`Restore ${n} · ${r}`:`Restore ${n}`))return!0}catch(d){return z.notify(
{kind:"error",message:`${l} was restored, but the rebuild request failed: ${Ee(d).message}`}),!0}return z.notify({kind:"error",message:`${l} was restored. The rebuild request could not be confirmed.`}),
!0}s(Ax,"restoreProjectBuild");function Sx({builds:e,chat:t,game:n}){let r=e[e.length-1]??null,o=[...e].reverse().find(c=>c.state==="built")??null,i="quiet",l;return t?.busy?m("span",{className:"cs-b-pill busy",children:[a("i",{className:"\
cs-b-spin"}),"Working · ",a(Ds,{since:t.turnStartedAt??Date.now()})]}):(n?r?.state==="failed"?(i="bad",l=`Build #${r.n} didn’t finish`):r?.state==="unknown"?l=`Build #${r.n} · outcome unknown`:n.state===
"changed"?(i="warn",l=o?`Edited since build #${o.n}`:"Edited since the last build"):o?(i="good",l=`Build #${o.n} · up to date`):n.state==="ready"?(i="good",l="Built · up to date"):n.state==="failed"?
(i="bad",l="The last build failed"):l="No builds yet":l="Setting up",m("span",{className:`cs-b-pill ${i}`,children:[i==="quiet"?null:a("i",{className:"cs-b-pill-dot"}),l]}))}s(Sx,"BuildPill");var qE=new Intl.
DateTimeFormat(void 0,{dateStyle:"medium",timeStyle:"medium"});function Ex({builds:e,busy:t,game:n,stored:r,onShow:o,onRestore:i}){let[l,c]=R(!1),[d,u]=R(null),[p,f]=R(null),[h,g]=R(!1),x=I(null);xr(l,
x,()=>c(!1),{event:"mousedown",capture:!1}),_(()=>{if(!l){f(null);return}let k=!0;return u(null),Nc(n.id,r).then(w=>k&&u(w)).catch(()=>k&&u(!1)),()=>{k=!1}},[l,n.id,r,e]);let y=e[e.length-1]??null,b=[
...e].reverse().map(k=>({build:k,snapshot:Rc(k,d),key:k.key})),S=b.find(({build:k,snapshot:w})=>k.state==="built"||k.state==="unknown"&&w)?.build??null,v=new Set(b.map(k=>k.snapshot?.id)),A=[];for(let k of Array.
isArray(d)?d:[]){let w=String(k.id),E=k.builds?.length||k.reason==="build"&&!k.buildRefs?.length,N=k.reason==="before-restore"||Number.isFinite(k.backup?.at),C=Number.isFinite(k.backup?.at)?k.backup.at:
k.at,K=new Date(C);(N||E&&!v.has(w))&&Number.isFinite(C)&&Number.isFinite(K.getTime())&&A.push({key:`snapshot:${w}`,snapshot:{id:w},at:C,savedAt:qE.format(K),backup:N})}return b.push(...A.sort((k,w)=>w.
at-k.at)),m("div",{className:"cs-b-swwrap",ref:x,children:[m(j,{"aria-expanded":l,"aria-haspopup":"menu",onClick:s(()=>c(!l),"onClick"),size:"sm",variant:l?"secondary":"ghost",children:[a(O,{name:"his\
tory",size:13}),a("span",{className:"cs-lbl",children:"Builds"}),e.length?a("span",{className:"cs-faint",children:e.length}):null,a(O,{name:"chevron-down",size:11})]}),l?m("div",{className:"cs-b-sw-po\
p cs-b-builds",role:"menu",children:[a("span",{className:"cs-eyebrow",children:"Builds"}),b.length?a("div",{className:"cs-b-sw-list",children:b.map(({build:k,snapshot:w,key:E,savedAt:N,backup:C})=>{let K=k===
y,P=k===S,U=!k||k.state!=="failed"&&!(P&&K&&n.state!=="changed"),M=w?.id===p?.snapshot.id&&w?.buildRef===p?.snapshot.buildRef,B=k?.title??(C?"Before-restore backup":"Saved snapshot"),T=k?`build #${k.n}`:
`${B.toLowerCase()} from ${N}`,G=k?[k.endAt?Is(k.endAt):null,k.unfinished?"unfinished":null,k.state==="failed"?"didn’t finish":k.state==="unknown"&&!w?"outcome unknown":P?n.state==="changed"?"playin\
g now · edited since":"playing now":null].filter(Boolean).join(" · "):C?`${N} · ${w.id}`:N;return m("div",{className:K?"cs-b-brow on":"cs-b-brow",children:[k?a("span",{className:`cs-b-bn${k.state===
"failed"?" bad":K?"":" old"}`,children:`#${k.n}`}):a(O,{name:"history",size:16}),m("span",{className:"cs-col cs-grow",children:[a("b",{children:B}),a("small",{children:G})]}),p?.key===E?m("span",{className:"\
cs-b-brow-acts",children:[a(j,{"aria-label":h?"Restoring…":`Restore ${T}`,disabled:h||t||!M||!U,onClick:s(async()=>{g(!0);try{await i(w,T,k?.title)&&c(!1)}finally{g(!1)}},"onClick"),size:"sm",children:h?
"Restoring…":k?`Restore #${k.n}`:"Restore snapshot"}),a(j,{disabled:h,onClick:s(()=>f(null),"onClick"),size:"sm",variant:"ghost",children:"Cancel"})]}):m("span",{className:"cs-b-brow-acts",children:[
k?a(j,{onClick:s(()=>{c(!1),o(E)},"onClick"),size:"sm",variant:"ghost",children:"Show"}):null,U?a(Ot,{label:t?`Wait until ${Re} finishes`:w?`Put the game back to ${T}`:d===null?"Looking for this build\
’s files…":d===!1?"Could not load saved builds":"No saved files match this build",children:a("span",{style:{display:"inline-flex"},children:a(j,{disabled:t||h||!w,onClick:s(()=>f({key:E,snapshot:w}),
"onClick"),size:"sm",variant:"outline",children:"Restore"})})}):null]})]},E)})}):d===null?null:a("p",{className:"cs-b-sw-empty cs-small cs-faint",children:d===!1?"Could not load saved builds":"No buil\
ds yet."}),a("p",{className:"cs-b-sw-foot",children:p?"The game as it is now is saved first, then HermRetro builds the restored files as a new build.":"Restore puts back the files from an earlier buil\
d."})]}):null]})}s(Ex,"BuildsMenu");function Nt(e,...t){if(typeof ResizeObserver!="function")return;let n=new ResizeObserver(e);for(let r of t)n.observe(r);return()=>n.disconnect()}s(Nt,"watchSize");function Cx({game:e}){let[t,n]=fr(e);return a("span",{"aria-hidden":!0,className:n?.thumb?"cs-b-sw-thumb":"cs-b-sw-thumb ph",ref:t,children:n?.thumb?a("img",{alt:"",className:"cs-b-sw-thumb",draggable:!1,
src:n.thumb}):a(O,{name:e?"game":"sparkle",size:12})})}s(Cx,"SwitcherThumb");function Kx(e,t,n,r){let o=s((i,l)=>i?.waiting?"Needs your answer":i?.busy?`${Re} is working…`:i?.unread?"New reply":l,"s\
ub");return[...t.map(i=>{let l=n[i.storedId]??null;return{key:`pending:${i.storedId}`,title:i.name||"New game",sub:o(l,"Setting up…"),state:l,game:null,pending:i,stored:i.storedId}}),...e.filter(i=>i.
buildSession||i.id===r).map(i=>{let l=i.buildSession?n[i.buildSession]??null:null,c=!!i.buildSession&&i.session?.thisProfile!==!1;return{key:i.id,title:i.title,sub:i.buildSession?o(l,(Os[i.state]??Os.
unbuilt)[1]):"New editing chat",state:l,game:i,stored:c?i.buildSession:null}})]}s(Kx,"switcherEntries");var af=s(e=>e?.waiting?a("i",{"aria-label":"Needs your answer",className:"dot wait"}):e?.busy?a(
"i",{"aria-label":`${Re} is working`,className:"cs-b-spin"}):e?.unread?a("i",{"aria-label":"New reply",className:"dot new"}):null,"statusMark"),WE=s(e=>(Os[e.state]??Os.unbuilt)[1],"libraryWhen");function Nx({
entries:e,library:t,selected:n,title:r,onSelect:o,onOpenChat:i,onStop:l,onDiscard:c,request:d=null,onRequestSeen:u=s(()=>{},"onRequestSeen")}){let[p,f]=R(!1),[h,g]=R("menu");_(()=>{d&&(g(d.view==="lib\
rary"&&t.length?"library":"menu"),f(!0),u())},[d?.seq]);let[x,y]=R(""),[b,S]=R(null),v=I(null),A=I(null),k=e.filter(W=>W.key!==n),w=k.filter(W=>W.state?.waiting).length,E=k.filter(W=>W.state?.busy&&!W.
state?.waiting).length,N=k.some(W=>W.state?.unread),C=x.trim().toLowerCase(),K=C?t.filter(W=>W.title.toLowerCase().includes(C)):t,P=s(()=>{f(!1),g("menu"),y(""),S(null)},"close");_(()=>{if(!p)return;let W=s(
()=>[...v.current?.querySelectorAll?.(b?".cs-b-ctx button:not(:disabled)":".cs-b-sw-pop button")??[]],"items"),ae=s(V=>{v.current&&!v.current.contains(V.target)?P():b&&!V.target.closest?.(".cs-b-ctx")&&
S(null)},"away"),Y=s(V=>{if(V.key==="Escape")V.preventDefault(),b?S(null):h==="library"?(g("menu"),y("")):(P(),v.current?.querySelector?.(".cs-b-sw")?.focus?.());else if(V.key==="ArrowDown"||V.key==="\
ArrowUp"){let ne=W(),Z=ne.indexOf(document.activeElement);V.preventDefault(),ne[(Z+(V.key==="ArrowDown"?1:-1)+ne.length)%ne.length]?.focus?.()}},"key");return document.addEventListener("mousedown",ae),
window.addEventListener("keydown",Y),()=>{document.removeEventListener("mousedown",ae),window.removeEventListener("keydown",Y)}},[p,h,!!b]),_(()=>{if(p)if(b)v.current?.querySelector?.(".cs-b-ctx butto\
n:not(:disabled)")?.focus?.();else if(h==="library")v.current?.querySelector?.(".cs-b-sw-search input")?.focus?.();else{let W=[...v.current?.querySelectorAll?.(".cs-b-sw-pop button")??[]];(W.find(ae=>ae.
getAttribute("aria-current")==="true")??W[0])?.focus?.()}},[p,h,b?.key]);let U=s(W=>{P(),o(W)},"pick"),M=s((W,ae,Y)=>{if(!W.stored)return;let V=A.current?.getBoundingClientRect?.();S({key:W.key,x:V?ae-
V.left:16,y:V?Y-V.top:16})},"openMenuAt"),B=b?e.find(W=>W.key===b.key):null,T=B?m("div",{"aria-label":`${B.title} options`,className:"cs-b-ctx",role:"menu",style:{left:Math.min(b.x,200),top:b.y},children:[
m("button",{onClick:s(()=>{P(),i(B.stored)},"onClick"),role:"menuitem",type:"button",children:[a(O,{name:"link-external",size:12}),"Open in full chat"]}),a("hr",{}),m("button",{className:"danger",disabled:!!B.
state?.busy,onClick:s(()=>{P(),B.pending?c(B.pending):l(B.game)},"onClick"),role:"menuitem",title:B.state?.busy?`Wait for ${Re} to finish first`:void 0,type:"button",children:[a(O,{name:"close",size:12}),
B.pending?"Discard":"Stop editing"]})]}):null,L=e.filter(W=>W.game).map(W=>W.title),D=L.length?L.length===1?`${L[0]} is already open above.`:L.length===2?`${L[0]} and ${L[1]} are already open above.`:
`${L.length} games you’re editing are already open above.`:null,q=[m("button",{"aria-current":n==="new"?"true":void 0,className:"cs-b-game cs-b-sw-new",onClick:s(()=>U("new"),"onClick"),role:"menuit\
em",type:"button",children:[a("span",{className:"cs-b-sw-thumb add",children:a(O,{name:"add",size:14})}),a("b",{children:"New game"})]},"new"),t.length?m("button",{"aria-haspopup":"menu",className:"cs\
-b-game cs-b-sw-new",onClick:s(()=>g("library"),"onClick"),role:"menuitem",type:"button",children:[a("span",{className:"cs-b-sw-thumb edit",children:a(O,{name:"edit",size:12})}),m("span",{className:"n\
m",children:[a("b",{children:"Edit a game"}),a("small",{children:"Open one from your library"})]}),a("span",{className:"cs-b-sw-go",children:a(O,{name:"chevron-right",size:13})})]},"edit"):null,e.length?
a("p",{className:"cs-eyebrow",children:"Editing now"},"eyebrow"):null,a("div",{className:"cs-b-sw-list",children:e.map((W,ae)=>m("button",{"aria-current":n===W.key?"true":void 0,className:`cs-b-game${W.
state?.waiting?" wait":""}`,onClick:s(()=>U(W.key),"onClick"),onContextMenu:s(Y=>{W.stored&&(Y.preventDefault(),M(W,Y.clientX,Y.clientY))},"onContextMenu"),onKeyDown:s(Y=>{if(W.stored&&(Y.key==="Conte\
xtMenu"||Y.shiftKey&&Y.key==="F10")){Y.preventDefault();let V=Y.currentTarget.getBoundingClientRect();M(W,V.left+40,V.bottom-4)}},"onKeyDown"),role:"menuitem",type:"button",children:[a(Cx,{game:W.game}),
m("span",{className:"nm",children:[a("b",{children:W.title}),a("small",{children:W.sub})]}),af(W.state),ae<9?m("span",{className:"cs-b-sw-key",children:["Ctrl ",ae+1]}):null]},W.key))},"list"),e.length||
t.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:"Games you make here show up in this list."},"empty")],$=[m("button",{className:"cs-b-sw-back",onClick:s(()=>{g("menu"),y("")},"onClick"),
type:"button",children:[a(O,{name:"chevron-left",size:13}),"Edit a game"]},"back"),m("label",{className:"cs-b-sw-search",children:[a(O,{name:"search",size:12}),a("input",{"aria-label":"Search your gam\
es",onChange:s(W=>y(W.target.value),"onChange"),onKeyDown:s(W=>{W.key==="Enter"&&K[0]&&(W.preventDefault(),U(K[0].id))},"onKeyDown"),placeholder:"Search your games",value:x})]},"search"),a("div",{className:"\
cs-b-sw-list",children:K.map(W=>m("button",{className:"cs-b-game",onClick:s(()=>U(W.id),"onClick"),role:"menuitem",type:"button",children:[a(Cx,{game:W}),m("span",{className:"nm",children:[a("b",{children:W.
title}),a("small",{children:WE(W)})]}),a("span",{className:"go",children:"Start editing"})]},W.id))},"shelf"),K.length?null:a("p",{className:"cs-faint cs-b-sw-empty",children:C?"No game by that name.":
"Every game is already open above."},"none"),D?a("p",{className:"cs-b-sw-foot",children:D},"foot"):null];return m("div",{className:"cs-b-swwrap",ref:v,children:[m("button",{"aria-expanded":p,"aria-has\
popup":"menu","aria-label":`${r}: switch game`,className:`cs-b-sw${p?" open":""}`,onClick:s(()=>p?P():f(!0),"onClick"),type:"button",children:[a("h2",{className:"cs-word",children:r}),a(O,{name:"chevr\
on-down",size:14})]}),w?a("button",{className:"cs-b-needs",onClick:s(()=>f(!0),"onClick"),title:k.filter(W=>W.state?.waiting).map(W=>W.title).join(", "),type:"button",children:`${w} needs you`}):E?m("\
span",{className:"cs-b-others",children:[a("i",{className:"cs-b-spin"}),`${E} working`]}):N?a("i",{"aria-label":"Another game has a new reply",className:"cs-b-otherdot"}):null,p?m("div",{"aria-label":h===
"library"?"Edit a game":"Your games",className:`cs-b-sw-pop${h==="library"?" lib":""}`,ref:A,role:"menu",children:[...h==="library"?$:q,T]}):null]})}s(Nx,"BuildSwitcher");var lf=126,Rx=560;function $E(e){let t=s(r=>r.state?.waiting?0:r.pending?1:2,"rank"),n=s(r=>r.pending?r.pending.createdAt??1/0:0,"started");return e.map((r,o)=>({entry:r,index:o})).sort((r,o)=>t(r.entry)-
t(o.entry)||n(o.entry)-n(r.entry)||r.index-o.index).map(r=>r.entry)}s($E,"shelfOrder");function HE(e){return e?e.state==="unbuilt"||e.state==="failed"?"No build yet":"Title screen after first play":"B\
eing set up"}s(HE,"labelNote");function YE(e,t,n){let r=Math.max(1,Math.floor((e+26)/lf));return t+(n?1:0)<=r?t:Math.max(0,r-1)}s(YE,"shelfFit");function Bx({entries:e,others:t,onSelect:n,onAll:r}){let o=I(
null),[i,l]=R({width:5*lf,height:Rx});_(()=>{let p=o.current?.parentElement;if(!p||typeof ResizeObserver!="function")return;let f=s(()=>l({width:Math.min(p.clientWidth-48,8*lf),height:p.clientHeight}),
"measure");return f(),Nt(f,p)},[]);let c=$E(e);if(!c.length||i.height<Rx)return a("div",{"aria-hidden":!0,className:"cs-b-shelf-probe",ref:o});let d=c.slice(0,YE(i.width,c.length,t.length>0)),u=c.length-
d.length+t.length;return m("nav",{"aria-label":"Your games",className:"cs-b-shelf","data-at-flat":"",ref:o,children:[...d.map(p=>m("div",{className:`cs-b-shelf-cart${p.state?.waiting?" wait":""}`,children:[
a(qo,{game:p.game,label:`${p.title}, ${p.sub}`,note:HE(p.game),onClick:s(()=>n(p.key),"onClick"),title:p.title}),m("span",{className:"cap",children:[a("b",{title:p.title,children:p.title}),m("small",{
children:[af(p.state),p.sub]})]})]},p.key)),u?m("div",{className:"cs-b-shelf-cart all",children:[a("button",{"aria-label":`All games: ${u} more`,className:"cs-b-shelf-more",onClick:s(()=>r(c.length>d.
length?"menu":"library"),"onClick"),type:"button",children:`+${u}`}),m("span",{className:"cap",children:[a("b",{children:"All games"}),a("small",{children:t.length?"With your library":"Being worked on"})]})]},
"all"):null]})}s(Bx,"CartShelf");var cf=Bt(new Set),Sn=s(e=>tt(cf).has(e),"useFlag");var Tc=["Action","Adventure","Arcade","Platformer","Puzzle","Racing","RPG","Sports","Strategy","Other"];async function Mx(e,t,n){try{let r=await ye(Bo,{action:e,game:t,...n},12e4);return r?.ok?r:{code:r?.
code,error:r?.error||"Discover is unavailable. Try again."}}catch(r){return{error:nt(r,"reach Discover")}}}s(Mx,"discover");function VE(e,t,n,r){let[o,i]=R(null),[l,c]=R(0);_(()=>{if(!n)return;let u=!0;
return r("discoverGallery",{account:t,commit:n}).then(p=>{if(!u)return;let f=p?.commit===n&&p.screenshots?.length;i(f?p:{error:"Could not load published screenshots."})}),()=>{u=!1}},[e,t,n,l,r]);function d(){
i(null),c(u=>u+1)}return s(d,"retry"),ce(()=>{i(null)},[e,t,n]),{gallery:o,loading:!!n&&!o,retry:d}}s(VE,"useGallery");function Px(e,t,n,r,o,i){let l=Sn("discover_hosting"),[c,d]=R(!1),u=t?.github?.login,
p=t?.published?.commit,f=o&&c&&!!u,h=t?.card||e.card,g=f&&t.hasGallery,{gallery:x,loading:y,retry:b}=VE(e.id,u,g?p:null,n.verify),S=x?.listing||(n.commit&&n.commit!==p?null:n.listing),[v,A]=R(!1),[k,w]=R(
{}),[E,N]=R(null),C=e.rom?.sha256,K=E?.build===C?E?.answer:null,[P,U]=R(0),M=I(null);ce(()=>{u&&(M.current?.account!==u||M.current.commit!==p)&&(w({}),A(!1),M.current={account:u,commit:p})},[u,p]),ce(
()=>{o||(c&&r(),d(!1),w({}),N(null),A(!1))},[o]),_(()=>{if(!f)return;let W=!0;return Mx("discoverCheck",e.id).then(ae=>{W&&N({build:C,answer:ae})}),()=>{W=!1}},[f,P,e.id,C]);function B(W){r(),w(ae=>({
...ae,...W}))}s(B,"edit"),ce(()=>{o&&!l&&(k.mirror||i?.mirror)&&B({mirror:!1})},[o,l,k.mirror,i?.mirror]);function T(W){d(W),N(null),B({rights:!1,mirror:!1})}s(T,"toggle");function G(){r(),N(null),U(W=>W+
1)}s(G,"recheck");let L=[...new Set([...x?.screenshots||[],...K?.screenshots||[]])],D=p?x?.screenshots||[]:L.slice(0,1),q={title:k.title??(S?.title||h?.title||e.displayTitle||e.title||K?.title||""),description:k.
description??(S?.description||h?.description||K?.description||h?.tagline||""),genre:k.genre??(S?.genre||h?.genres?.find(W=>Tc.includes(W))||"Other"),screenshots:k.screenshots??D,rights:k.rights||!1,...l&&
k.mirror===!0?{mirror:!0}:{}},$=!y&&!v&&K?.ok&&!K.checks.some(W=>W.status==="failed")&&q.title.trim()&&q.title.length<=64&&q.description.trim()&&q.description.length<=500&&Tc.includes(q.genre)&&q.screenshots.
length&&q.screenshots.length<=3&&q.rights;return{enabled:f,hosting:l,toggle:T,reading:v,setReading:A,edit:B,captured:L,local:K,recheck:G,listing:q,ready:$,loading:y,galleryError:!k.screenshots&&x?.error,
retry:b}}s(Px,"useListing");function _c(e,t,n,r){let[o,i]=R(()=>r?.code==="REPO_RENAMED"?{error:r.error}:r?.error?{...r,failed:"discoverSubmit"}:r||{}),l=!!r,c=I(0),d=I(null),u=I(null);ce(()=>(u.current=
{started:0,verified:0,renamed:0},()=>{u.current=null}),[e,t,n,l]);let p=Ge(async(x,y)=>{let b=u.current,S=++b.started,v=b.renamed,A=await Mx(x,e,y);return b!==u.current||(A.code==="REPO_RENAMED"&&S>b.
verified&&(b.renamed=S,d.current=null,i(k=>({error:A.error,busy:k.busy}))),(A.ok||A.code==="REPO_RENAMED")&&(b.verified=Math.max(b.verified,S)),S<b.renamed||!A.ok&&b.renamed!==v)?null:A},[e]);function f(){
if(d.current)return d.current;let x=h("discoverStatus",{},!0).finally(()=>{d.current===x&&(d.current=null)});return d.current=x,x}s(f,"checkStatus");async function h(x,y,b=!1){let S=++c.current;b||i(A=>x===
"discoverSubmit"?{busy:x,listing:y.commit===n?A.listing:null}:{...A,busy:x,error:null,backoff:0});let v=await p(x,{account:t,...y});if(S===c.current){if(!v||v.code==="REPO_RENAMED"){b||i(A=>({...A,busy:null}));
return}if(b&&(v.error||v.status===o.status&&v.number===o.number)){i(A=>({...v.error?A:{...v,listing:v.listing||A.listing},backoff:Math.min(3,(A.backoff||0)+1)}));return}i(A=>v.error?{...A,busy:null,error:v.
error,failed:x}:{...v,listing:v.listing||A.listing})}}s(h,"run");let g=s(()=>h("discoverStatus"),"refresh");return _(()=>(l||(i({}),t&&n&&g()),()=>{c.current+=1,d.current=null}),[e,t,n,l]),{...o,refresh:g,
checkStatus:f,verify:p,submit:s(x=>h("discoverSubmit",{rights:!0,...x?{commit:x}:{}}),"submit"),withdraw:s(()=>h("discoverWithdraw",{number:o.number}),"withdraw")}}s(_c,"useSubmission");var QE={awaitingApproval:"Awaiting check approval",checking:"Checking",inReview:"In review",changesRequested:"Changes requested",failed:"Checks failed",unavailable:"Checks unavailable",rejected:"Rejec\
ted",withdrawn:"Withdrawn",publishing:"Publishing",notLive:"Not live",live:"Live",none:"Not submitted"};function df({checked:e,onChange:t}){return m("label",{className:"cs-share-check",children:[a("in\
put",{type:"checkbox",checked:e,onChange:n=>t(n.target.checked)}),"I have the rights to share this game and its artwork."]})}s(df,"Rights");function Ic({ctx:e,submission:t,version:n,editing:r,justPublished:o,
commit:i,onEdit:l}){let[c,d]=R(null),[u,p]=R(!1),{status:f,error:h,busy:g,number:x,feedback:y,url:b,listing:S,failed:v}=t,A=["checking","inReview","publishing","awaitingApproval"].includes(f),k=!!x&&[
"awaitingApproval","checking","inReview","changesRequested","failed","unavailable","none"].includes(f),w=k&&c===x;Ll(A&&!g&&!w&&(!h||v==="discoverStatus")&&!r,3e4*2**(t.backoff||0),t.checkStatus);let N=v===
"discoverSubmit",C=!r&&f==="changesRequested",K=!r&&(S||o)&&["none","withdrawn","failed","unavailable","rejected"].includes(f),P=f==="unavailable"?"Retry checks":f==="none"?"Submit":"Resubmit",U={discoverSubmit:"\
Submitting…",discoverWithdraw:"Withdrawing…",discoverStatus:"Refreshing…"};function M(B){p(!1),d(B)}return s(M,"choose"),!o&&!h&&!g&&(!f||f==="none"&&!S)?null:m("section",{className:"cs-share-st\
atus","aria-label":"Discover submission",children:[m("div",{className:"cs-share-bar",children:[m("strong",{role:"status",children:["Discover · ",U[g]||QE[f]||(N?"Submission failed":"Status unavailabl\
e")]}),b&&/^https:\/\/github\.com\/HermRetro\/discover\/pull\/\d+$/i.test(b)?m(Ut,{ctx:e,href:b,children:["#",x]}):null,m("button",{type:"button",disabled:!!g,onClick:()=>{M(null),t.refresh()},children:[
a(O,{name:"refresh",size:13}),"Refresh"]})]}),y?a("div",{className:"cs-share-feedback",children:y}):null,h?a("div",{role:"alert",children:h}):null,!g&&w?m("div",{className:"cs-share-bar",children:[m("\
strong",{children:["Withdraw submission #",x,"?"]}),a("button",{type:"button",onClick:()=>M(null),children:"Keep submission"}),a("button",{type:"button",onClick:()=>{M(null),t.withdraw()},children:"Co\
nfirm withdrawal"})]}):!g&&K&&c==="submit"?m(Ye,{children:[m("strong",{children:[S?.title&&S.title+" · ","v",n]}),a(df,{checked:u,onChange:p}),m("div",{className:"cs-share-bar",children:[a("button",{
type:"button",onClick:()=>M(null),children:"Back"}),a("button",{type:"button",disabled:!u,onClick:()=>{M(null),t.submit(i)},children:"Confirm submission"})]})]}):!g&&(C||N||K||k)?m("div",{className:"c\
s-share-bar",children:[C?a("button",{type:"button",onClick:l,children:"Edit listing"}):N?a("button",{type:"button",onClick:()=>{t.submit(i)},children:"Retry submission"}):K?m("button",{type:"button",onClick:()=>M(
"submit"),children:[P," v",n]}):null,k?a("button",{type:"button",onClick:()=>M(x),children:"Withdraw"}):null]}):null]})}s(Ic,"DiscoverStatus");function JE({ctx:e,game:t,result:n,record:r,onEdit:o}){let i=_c(t,n.account,n.commit,n.submission);return Sn("discover")?a(Ic,{ctx:e,submission:i,version:r.version,commit:r.commit,onEdit:o,justPublished:!0}):
null}s(JE,"SubmissionResult");function Tx({ctx:e,result:t,close:n,game:r,onEdit:o}){let i=t.settled||t;return m("div",{className:"cs-share-result",children:[a("h3",{children:i.result==="dropped"?"Uplo\
ad interrupted":i.url?"Published":"Exported"}),m("code",{children:[i.path||i.repo," · v",i.version]}),t.submission?a(JE,{ctx:e,game:r,result:t,record:i,onEdit:o}):null,m("div",{className:"cs-share-ac\
tions",children:[i.url?a(Ut,{ctx:e,href:i.url,children:"Open on GitHub"}):a(j,{variant:"outline",onClick:()=>{un(e,i.path,"Export path copied.")},children:"Show in folder"}),i.url?a(j,{variant:"outlin\
e",onClick:()=>{e.os.writeClipboard(i.url)},children:"Copy link"}):null,a(j,{onClick:n,children:"Done"})]})]})}s(Tx,"ShareResult");var pf="gameJobs",Na=xe(null),Oc=new Set,po=xe({}),Dc=new Map,uf=0,os=xe(0),XE={build:"Building…",remix:"Copying…",install:"Installing…",update:"Updating…",go_back:"Going back…",delete:"Dele\
ting…"},ho=s(e=>XE[e?.kind]??"Working…","jobLabel"),it=s(e=>e?.state==="running","running");function _x(e){for(let[n,r]of Object.entries(e.storage.get(pf,{})??{})){let o=po.get()[n];if(o&&!it(o))continue;
let i=Ix(r?.method,r?.params??{});i&&qu(i,n)&&Dx(e,i,n)}let t=typeof e.onEvent=="function"?e.onEvent:typeof z.onEvent=="function"?z.onEvent:null;t&&(t("plugin.hermretro.job",n=>{n?.payload?.id&&Gc(e,n.
payload)}),t("plugin.hermretro.updates",()=>os.set(os.get()+1)))}s(_x,"watchJobs");function Gc(e,t){let n=po.get()[t.id];n&&!it(n)||(po.set({...po.get(),[t.id]:t}),!it(t)&&n?.state!==t.state&&(os.set(
os.get()+1),mf(t.id,t.state==="succeeded"&&t.result?.changed!==!1||t.error?.changed===!0||t.error?.code==="RECOVERY_NEEDED"),ZE(t),eC(e,t)))}s(Gc,"record");function ZE(e){let t=e.kind==="delete"?e.result??
e.error:null,n=e.kind==="install"&&e.state==="succeeded"?e.result?.replaced:null;if(t?.part&&(e.state==="succeeded"||t.trashed?.length)){let r=t.part==="everything"&&e.state==="succeeded";rr("games.re\
moved",{id:e.game,part:t.part,deleted:t.deleted??[],left:r})}n&&rr("games.removed",{id:n.id,part:"everything",deleted:n.deleted??[],left:!1})}s(ZE,"removed");function eC(e,t){fo(e)[t.id]&&(t.state==="\
failed"&&t.error?.code!=="CANCELLED"&&z.notify({kind:"error",message:t.error?.error||"The change did not finish."}),t.state==="succeeded"&&t.result?.warning&&z.notify({kind:"warning",message:t.result.
warning}),t.state!=="needsChoice"&&mo(e,t.id))}s(eC,"settle");function fo(e){return Na.get()===null&&Na.set(e.storage.get(pf,{})??{}),Na.get()}s(fo,"started");function ff(e,t){e.storage.set(pf,t),Na.set(
t)}s(ff,"keep");function mo(e,t){let{[t]:n,...r}=fo(e);mf(t,!1),ff(e,r)}s(mo,"forget");function En(e){return fo(e),re(Na)}s(En,"useStarted");function Ix(e,t){if(e===Ii)return t.updateId;if(e===Es)return t.
id;if(e===Gt)return t.holder}s(Ix,"swapTarget");function Dx(e,t,n){let r=!1,o=e.setInterval(async()=>{if(!(uf||r||Oc.has(n))){r=!0;try{let i=await ye(au,{ids:[n]});if(!Dc.has(n)||!i?.ok||!Array.isArray(
i.jobs))return;let l=i.jobs.find(c=>c.id===n);l?Gc(e,l):Ox(e,n)}catch{}finally{r=!1}}},2e3);Dc.set(n,{id:t,stop:o})}s(Dx,"followSwap");function mf(e,t){let n=Dc.get(e);n&&(Dc.delete(e),n.stop(),na(n.id,
e,t))}s(mf,"endSwap");function Ox(e,t){mf(t,!0),mo(e,t)}s(Ox,"lostSwap");async function Vt(e,t,n){let r=nr(),o=Ix(t,n);if(o){let l=de(),c=await Wu(o,r);if(c)return{error:c};if(l!==de())return na(o,r,!1),
{error:"The connection changed. Try again."};Dx(e,o,r)}ff(e,{...fo(e),[r]:{method:t,params:n}}),Oc.add(r);let i;try{i=await ye(t,{...n,requestId:r})}catch(l){return l instanceof Un||Ee(l).notLoaded?(mo(
e,r),{error:nt(l,"install games")}):{requestId:r}}finally{tC(e,r)}return i?.ok===!0&&i.job?(Gc(e,i.job),{job:i.job}):(mo(e,r),{error:i?.error||"The change could not start."})}s(Vt,"startJob");function tC(e,t){
Oc.delete(t);let n=fo(e)[t];n&&ff(e,{...fo(e),[t]:{...n,sentAt:Date.now()}})}s(tC,"sent");function nC(e,t,n){return!Oc.has(t)&&(fo(e)[t]?.sentAt??0)<n}s(nC,"couldSee");function Kr(e,t,n){let r=qe(),o=re(
po),i=re(os),l=En(e),d=Object.keys(l??{}).some(p=>!o[p])||Object.values(o).some(it)||(n??[]).some(p=>it(p.job));_(()=>(uf++,()=>{uf--}),[]);let u=ve({queryKey:[H,"gameJobs",t],queryFn:s(async()=>{let p=Date.
now();return{...await ye(au,{}),askedAt:p}},"queryFn"),refetchOnMount:"always",refetchInterval:d?2e3:!1,refetchOnWindowFocus:!1,retry:!1});return _(()=>{if(u.data?.ok!==!0||!Array.isArray(u.data.jobs))
return;let p=new Set(u.data.jobs.map(x=>x.id)),f=u.data.askedAt??0,h=s(x=>!p.has(x)&&nC(e,x,f),"gone");for(let x of u.data.jobs)Gc(e,x);for(let x of Object.keys(fo(e)))h(x)&&Ox(e,x);let g=Object.values(
po.get()).filter(x=>it(x)&&h(x.id));g.length&&(po.set(Object.fromEntries(Object.entries(po.get()).filter(([x])=>!g.some(y=>y.id===x)))),os.set(os.get()+1))},[u.data]),_(()=>{i&&(r.invalidateQueries({queryKey:[
H,"games"]}),r.invalidateQueries({queryKey:[H,"gameBuildStatus"]}))},[i]),o}s(Kr,"useJobs");function go(e,t){let n=t.job?e[t.job.id]??t.job:null;return Object.values(e).find(r=>r.game===t.id&&it(r))??
n}s(go,"jobFor");var Lc=s(e=>"data:image/png;base64,"+e,"png");async function rC(e){if(e.size>512*1024)throw new Error("Choose a PNG up to 512 KB.");let t=new Uint8Array(await e.arrayBuffer()),n=new DataView(t.buffer);
if(t.length<24||n.getUint32(0)!==2303741511||n.getUint32(4)!==218765834||n.getUint32(16)!==160||n.getUint32(20)!==144)throw new Error("Choose a 160×144 PNG.");let r="";for(let l=0;l<t.length;l+=8192)
r+=String.fromCharCode(...t.subarray(l,l+8192));let o=btoa(r),i=document.createElement("img");return i.src=Lc(o),await i.decode().catch(()=>{throw new Error("Choose a readable PNG.")}),o}s(rC,"readScr\
eenshot");function oC({editor:e}){let t=I(null),[n,r]=R(""),{captured:o,listing:{screenshots:i},edit:l,reading:c}=e,d=[...new Set([...o,...i])];async function u(f){let h=[...f.target.files];if(f.target.
value="",!!h.length){if(i.length+h.length>3){r("Choose up to three screenshots.");return}r(""),e.setReading(!0);try{let g=await Promise.all(h.map(rC));if(!t.current)return;let x=[...i,...g];if(new Set(
x).size!==x.length)throw new Error("Choose different screenshots.");l({screenshots:x})}catch(g){r(g.message)}finally{e.setReading(!1)}}}s(u,"add");function p(f){r(""),l({screenshots:i.includes(f)?i.filter(
h=>h!==f):[...i,f]})}return s(p,"toggle"),e.loading?a("strong",{role:"status",children:"Loading screenshots…"}):m("div",{role:"group","aria-label":"Screenshots",children:[e.galleryError?m("div",{className:"\
cs-share-bar",children:[a("span",{role:"alert",children:e.galleryError}),a("button",{type:"button",disabled:c,onClick:e.retry,children:"Retry screenshots"})]}):null,m("div",{className:"cs-share-bar",children:[
m("strong",{children:["Screenshots · ",i.length,"/3"]}),a("input",{type:"file",hidden:!0,multiple:!0,accept:"image/png,.png",ref:t,onChange:u}),m("button",{type:"button",disabled:c||i.length===3,onClick:()=>t.
current.click(),children:[a(O,{name:"add",size:13}),c?"Reading…":"Add PNG"]})]}),a("div",{className:"cs-share-shots",children:d.map((f,h)=>{let g=i.indexOf(f)+1;return m("button",{type:"button",disabled:c||
!g&&i.length===3,"aria-label":"Screenshot "+(h+1)+(g?", selected "+g:""),"aria-pressed":!!g,onClick:()=>p(f),children:[a("img",{alt:"",src:Lc(f)}),g?a("span",{children:g}):null]},h)})}),n?a("div",{role:"\
alert",children:n}):null,!n&&!e.galleryError&&e.local?.ok&&!i.length?a("div",{role:"alert",children:"Select a screenshot or add a 160×144 PNG."}):null]})}s(oC,"Screenshots");function sC({local:e,recheck:t}){
if(!e)return a("strong",{role:"status",children:"Checking game…"});let n=e.checks||[],r=n.filter(l=>l.status==="failed").length,o=n.filter(l=>l.status==="warning").length,i=[r&&r+" failed",o&&o+(o===
1?" warning":" warnings")].filter(Boolean).join(" · ");return m("div",{className:"cs-share-bar cs-share-checks",children:[e.error?a("div",{role:"alert",children:e.error}):m("details",{open:!!r,children:[
a("summary",{"data-status":r?"failed":o?"warning":"passed",children:i||n.length+" checks passed"}),n.map(({name:l,status:c,message:d},u)=>m("div",{"data-status":c,children:[a(O,{name:c==="passed"?"che\
ck":c==="warning"?"warning":"error",size:14}),m("span",{children:[a("strong",{children:l}),d?" · "+d:""]})]},u))]}),m("button",{type:"button",onClick:t,children:[a(O,{name:"refresh",size:13}),"Rechec\
k"]})]})}s(sC,"Checks");function Gx({editor:e}){let{enabled:t,toggle:n,listing:r,edit:o,local:i,recheck:l}=e,c=I(null);return _(()=>{t&&(c.current?.scrollIntoView?.({block:"start"}),c.current?.querySelector(
"[aria-label=Title]")?.focus({preventScroll:!0}))},[t]),m("section",{className:"cs-share-listing",ref:c,children:[m("label",{className:"cs-share-check cs-share-opt",children:[a("input",{type:"checkbox",
checked:t,onChange:d=>n(d.target.checked)}),"Submit to Discover"]}),t?m("div",{className:"cs-share-form",children:[m("div",{className:"cs-share-fields",children:[m("label",{children:["Title",a("input",
{"aria-label":"Title",required:!0,value:r.title,maxLength:64,onChange:d=>o({title:d.target.value})})]}),m("label",{children:["Genre",a("select",{"aria-label":"Genre",value:r.genre,onChange:d=>o({genre:d.
target.value}),children:Tc.map(d=>a("option",{children:d},d))})]})]}),m("label",{children:["Description",a("textarea",{"aria-label":"Description",required:!0,rows:3,maxLength:500,value:r.description,onChange:d=>o(
{description:d.target.value})})]}),r.title.length>64?a("div",{role:"alert",children:"Shorten the title to 64 characters."}):null,r.description.length>500?a("div",{role:"alert",children:"Shorten the de\
scription to 500 characters."}):null,a(oC,{editor:e}),a(sC,{local:i,recheck:l}),a(df,{checked:r.rights,onChange:d=>o({rights:d})}),e.hosting&&m("label",{className:"cs-share-check",children:[a("input",
{type:"checkbox",checked:!!r.mirror,onChange:d=>o({mirror:d.target.checked})}),"Allow Discover to temporarily store this release’s ROM, artwork and license for reliable delivery only while listed. No \
AI training."]})]}):null]})}s(Gx,"DiscoverListing");function Lx({listing:e,report:t}){let{cover:n,screenshots:r}=t.discoverPreview,o=I(null);return _(()=>{o.current?.scrollIntoView?.({block:"nearest"})},
[]),m("section",{className:"cs-share-preview","aria-label":"Discover preview",ref:o,children:[m("div",{className:"cs-share-bar",children:[a("img",{alt:"",src:Lc(n)}),m("div",{children:[a("h3",{children:e.
title}),m("code",{children:["@",t.github.login," · ",e.genre," · v",t.version]})]})]}),a("div",{className:"cs-share-feedback",children:e.description}),e.mirror?a("strong",{children:"Temporary Discov\
er hosting enabled"}):null,a("div",{className:"cs-share-shots",children:r.map((i,l)=>a("img",{alt:"Screenshot "+(l+1),src:Lc(i)},l))})]})}s(Lx,"DiscoverPreview");function Ra({ctx:e,setup:t,install:n,refresh:r}){let o=t.loginCommand||"gh auth login --hostname github.com --web";return a("div",{className:"cs-share-setup",children:t.git?t.gh?m(Ye,{children:[a("cod\
e",{children:o}),a(cl,{label:"Copy sign-in command",text:o}),a(j,{onClick:r,children:"Check GitHub sign-in"})]}):m(Ye,{children:[a(j,{onClick:()=>{n("installCli")},children:"Install GitHub CLI for Her\
mRetro"}),m(Ut,{ctx:e,href:"https://github.com/cli/cli/releases/tag/v"+t.version,children:["GitHub CLI v",t.version]})]}):m(Ye,{children:[t.installer?a(j,{onClick:()=>{n("installGit")},children:"Insta\
ll Git with system tools"}):null,a(Ut,{ctx:e,href:"https://git-scm.com/downloads",children:"Git installation guide"})]})})}s(Ra,"GithubSetup");function Fc({ctx:e,game:t,busy:n,shelf:r=!1}){let[o,i]=R(!1),l=I(null);if(!t||t.install||t.imported)return null;function c(u){l.current=u.currentTarget,i(!0)}s(c,"show");let d=m(Ye,{children:[a(O,{name:"\
link-external",size:r?14:13}),"Share"]});return m(Ye,{children:[r?a("button",{className:"secondary",type:"button",disabled:n,onClick:c,children:d}):a(j,{variant:"outline",size:"sm",disabled:n,onClick:c,
children:d}),o&&a(vt,{open:o,onOpenChange:i,children:a(cC,{opener:l,ctx:e,game:t,close:()=>i(!1)},t.id)})]})}s(Fc,"ShareButton");function Fx(e){return e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/
1048576).toFixed(1)+" MB"}s(Fx,"size");function hf({label:e,choices:t,value:n,change:r}){return a("div",{className:"cs-share-options",role:"group","aria-label":e,children:t.map(([o,i,l])=>m("button",{
type:"button","aria-pressed":o===n,onClick:()=>r(o),children:[l?a(O,{name:l,size:14}):null,i]},o))})}s(hf,"Choices");function Nr({name:e,children:t}){return m("div",{className:"cs-share-row",children:[
a("span",{children:e}),t]})}s(Nr,"Row");function iC({game:e,report:t,github:n}){let r=dn(e,!0),o=Go(),i=t?.manifest,l=e.displayTitle||e.title,c=[t?.version&&"v"+t.version,i&&i.length+(i.length===1?" f\
ile":" files"),i&&Fx(i.reduce((d,u)=>d+u.size,0))];return m("div",{className:"cs-share-game",children:[a("div",{"aria-hidden":"true",style:{"--cs-cart":o?`url("${o.cart}")`:void 0},children:o?a(zt,{disabled:!0,
image:r,title:l}):a(O,{name:"game",size:36})}),m("div",{className:"cs-share-title",children:[a("h3",{children:l}),a("code",{children:c.filter(Boolean).join(" · ")})]}),n?m("strong",{children:[a(O,{name:"\
globe",size:14}),"Public repository"]}):m("strong",{className:"cs-share-ok",children:[a(O,{name:"shield",size:14}),"No GitHub access"]})]})}s(iC,"GameSummary");function gf(e){return e.code==="GH_MISSI\
NG"||e.code==="GH_SIGNED_OUT"}s(gf,"setupProblem");function aC({files:e,changed:t,warnings:n}){let[r,o]=R(null),i=I(null),l=r==="files"&&t?new Set(t):null;_(()=>{r&&i.current?.scrollIntoView?.({block:"\
start"})},[r]);function c(d){o(u=>u===d?null:d)}return s(c,"toggle"),m("div",{className:"cs-share-details",ref:i,children:[m("div",{className:"cs-share-review",children:[e?m("button",{type:"button","a\
ria-expanded":r==="files",onClick:()=>c("files"),children:[a(O,{name:"file",size:14}),"Review files (",e.length,")"]}):null,n.length?m("button",{type:"button",className:"cs-share-warn","aria-expanded":r===
"warnings",onClick:()=>c("warnings"),children:[a(O,{name:"warning",size:14}),n.length," ",n.length===1?"warning":"warnings"]}):null]}),r==="files"?e?.map(d=>a(Nr,{name:d.path,children:m("code",{children:[
l?.has(d.path)?"Changed · ":"",Fx(d.size)]})},d.path)):null,r==="warnings"?n.map((d,u)=>a("div",{className:"cs-share-warn",children:d.message},u)):null]})}s(aC,"ReviewDetails");var lC={starting:"Star\
ting…",checking:"Checking files…",saving:"Saving…",creating:"Creating repository…",publishing:"Publishing…",submitting:"Submitting…",installing:"Installing…"};function cC({ctx:e,game:t,close:n,
opener:r}){let o=Kr(e,"share",[t]),i=En(e),[l,c]=R(()=>Object.keys(i||{}).find(se=>i[se].params.id===t.id&&[Bo,sr].includes(i[se].method))),d=o[l],[u,p]=R(()=>i?.[l]?.params.kind||(i?.[l]?.method===sr?
"publish":"export")),f=u==="publish",[h,g]=R(()=>["ready","unchecked"].includes(t.state)),[x,y]=R(()=>({mode:t.source===!1?"game":"source",format:h?"zip":"folder"})),[b,S]=R(null),[v,A]=R(!1),[k,w]=R(
null),[E,N]=R(!1),[C,K]=R(""),[P,U]=R(null),M=P!==null,[B,T]=R(0),[G,L]=R(null),D=I(0),q=s(()=>T(se=>se+1),"refresh"),$=!!(l&&(!d||it(d))),W=["installCli","installGit"].includes(d?.kind),ae=d?.result&&
!W?d.result:b?.settled?b:null,Y=f&&b?.github?.signedIn?b.github.login:null,V=Sn("discover"),ne=_c(t.id,V&&!ae?Y:null,b?.published?.commit),Z=Px(t,b,ne,pe,V,G),ee=Y&&Z.enabled?Z.listing:null;_(()=>{d?.
state==="failed"?(L(null),K(d.error?.error||"Try again."),c(null),A(!1),S(se=>G&&se?{...se,review:null}:null)):W&&d?.state==="succeeded"?(c(null),q()):l&&!d&&!i?.[l]&&(L(null),c(null),A(!1),S(null),K(
"Connection lost. Check the destination before retrying."))},[l,d,i,W]);async function he(se){let Je=++D.current;U("review"),K("");try{if(f&&!se){let Oe=await ye(sr,{action:"status"});if(Je!==D.current)
return;if(!Oe?.ok)throw new Error(Oe?.error||"Could not check GitHub setup.");if(w(Oe),!Oe.git||!Oe.gh){S(null);return}}let Ze=se&&ee?{...ee,title:ee.title.trim(),description:ee.description.trim()}:null,
Pe=await ye(Bo,{...x,id:t.id,kind:u,action:"review",...Ze?{account:Y,discover:Ze}:{}},Ze?12e4:void 0);if(Je!==D.current)return;if(!Pe||Pe.error){K(Pe?.error||"Could not review the game."),S(Oe=>Oe&&{...Oe,
review:null});return}let Xe=Pe.warnings?.some(Oe=>Oe.code==="ROM_OMITTED"),je=Pe.blocking?.some(Oe=>["NO_ROM","ROM_OLD","ROM_UNFIT","ROM_SHA_STALE"].includes(Oe.code));if(Pe.rom?g(!0):(Xe||je)&&g(!1),
!f&&!B&&!se&&x.mode==="source"){let Oe=Pe.blocking?.some(bn=>bn.code==="NO_SOURCE");if(Oe||x.format==="zip"&&Xe){y(Oe?{mode:"game",format:"zip"}:{mode:"source",format:"folder"}),q();return}}f&&Pe.blocking?.
some(gf)?N(!0):f&&Pe.github?.signedIn&&N(!1),S(Pe),L(se&&Pe.review?Ze:null),A(!!(se&&Pe.review&&(!Z.enabled||Ze)))}catch(Ze){Je===D.current&&K(nt(Ze,"review the game"))}finally{Je===D.current&&U(null)}}
s(he,"review"),_(()=>(l||he(!1),()=>{D.current+=1}),[u,B]);function pe(){D.current+=1,L(null),U(se=>se==="review"?null:se),K(""),A(!1),S(se=>se&&{...se,review:null,blocking:[],warnings:[],manifest:null,
removed:[]})}s(pe,"invalidate");function F(se,Je){se==="account"?(Z.toggle(!1),S(null)):pe(),y(Ze=>({...Ze,[se]:Je,...se==="account"?{repo:void 0,copyright:void 0}:{}})),["mode","format","account","bu\
mp"].includes(se)&&q()}s(F,"change");function X(){N(!1),S(se=>se&&{...se,blocking:se.blocking?.filter(Je=>!gf(Je))}),q()}s(X,"signedIn");function ie(se){se!==u&&(Z.enabled&&Z.toggle(!1),L(null),S(null),
w(null),N(!1),A(!1),p(se))}s(ie,"tab");async function Be(se){if(G&&!V)return;U(se),K("");let Je=se!=="confirm",Ze=await Vt(e,Je?sr:Bo,Je?{action:se,id:t.id}:{action:se,id:t.id,kind:u,review:b.review,...G?
{submit:!0}:{}});U(null),Ze.error?(L(null),K(Ze.error),A(!1),S(Pe=>G&&Pe?{...Pe,review:null}:null)):c(Ze.job?.id||Ze.requestId)}s(Be,"begin");function Ke(){Z.toggle(!0),c(null),S(null),y({account:ae.account,
mode:ae.mode||x.mode,format:x.format,destination:x.destination,name:x.name}),q()}s(Ke,"editPublished");async function Qe(){try{let se=await ye(Bo,{action:"cancel",id:t.id,requestId:l});se?.ok||K(se?.error)}catch(se){
K(nt(se,"cancel sharing"))}}s(Qe,"cancel");async function te(){let se=await e.os.pickOpenPath({directories:!0,title:"Export destination"});se&&F("destination",se)}s(te,"browse");function me(se,Je,Ze,Pe){
let Xe=(v&&Je!=="bump"?Ze:x[Je])??Ze??"",je=Je==="changes"&&ht;return a(Nr,{name:je?se+" *":se,children:Je==="destination"&&e.os?.pickOpenPath?m("div",{className:"cs-share-path",children:[a("input",{"\
aria-label":se,value:Xe,onChange:Oe=>F(Je,Oe.target.value)}),m("button",{type:"button",onClick:()=>{te()},children:[a(O,{name:"folder",size:14}),"Browse"]})]}):v?a("strong",{children:Xe}):Pe?a("select",
{"aria-label":se,value:Xe,onChange:Oe=>F(Je,Oe.target.value),children:Pe.map(Oe=>a("option",{value:Oe,children:Oe},Oe))}):a("input",{"aria-label":se,value:Xe,required:je,maxLength:Je==="changes"?300:void 0,
onChange:Oe=>F(Je,Oe.target.value)})})}s(me,"field");let le=b?.manifest,ue=h?"Game + Source":"Source only",ge=[...new Set([b?.github?.login,...k?.accounts||[]].filter(Boolean))],We=b?.blocking||[],et=f&&
k&&(!k.gh||!k.git||E),Le=et?We.filter(se=>!gf(se)):We,De=b?.warnings?.find(se=>se.code==="PUBLIC_HISTORY"),oe=(b?.warnings||[]).filter(se=>se.code!=="PUBLIC_HISTORY"),Ne=b?.repo?.state==="missing"?"Cr\
eate & publish":b?.published?"Publish update":"Publish",Ue=x.format==="zip"?"Export ZIP":"Export folder",Ce=b?.review&&(!f||v)&&(!G||V),He=f&&Y&&!v,ht=!!He&&(!ee||!!b.published),be=M||ht&&!x.changes?.
trim()||He&&ee&&!Z.ready||f&&V&&["discoverSubmit","discoverWithdraw"].includes(ne.busy),at=$||P==="confirm";function Se(se){r.current?.isConnected&&(se.preventDefault(),r.current.focus({preventScroll:!0}))}
return s(Se,"restoreFocus"),m(wt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:Se,children:[m(gt,{className:"c\
s-share-header",children:[a(bt,{className:"cs-share-heading",children:"Share game"}),!ae&&!at?m(Ye,{children:[a(hf,{label:"Destination",value:u,change:ie,choices:[["export","Export","desktop-download"],
["publish","GitHub","github"]]}),a("span",{children:f?"Publish your files to a public repository using GitHub CLI.":"Save your game as a folder or ZIP file without uploading it."})]}):null]}),ae?a(Tx,
{onEdit:Ke,ctx:e,result:ae,close:n,game:t.id}):at?m("div",{className:"cs-share-result",role:"status",children:[lC[d?.step]||"Connecting…",d&&!W&&["starting","checking"].includes(d.step)?a(j,{variant:"\
outline",onClick:()=>{Qe()},children:"Cancel"}):null,C]}):m(Ye,{children:[m("div",{className:"cs-share-body",children:[a(iC,{game:t,report:b,github:f}),a(Nr,{name:"Contents",children:v?a("strong",{children:x.
mode==="source"?ue:"Game only"}):a(hf,{label:"Contents",value:x.mode,change:se=>F("mode",se),choices:[["source",ue],["game","Game only"]]})}),le?a(Nr,{name:"ROM",children:a("code",{children:b.rom||"No\
t included"})}):null,f?et?m(Ye,{children:[k.git&&k.gh&&ge.length?a(Nr,{name:"Account",children:m("select",{"aria-label":"Account",value:"",onChange:se=>F("account",se.target.value),children:[a("option",
{value:"",disabled:!0,children:"Choose account"}),ge.map(se=>a("option",{value:se,children:se},se))]})}):null,a(Ra,{ctx:e,setup:k,install:Be,refresh:X})]}):b?.github?.signedIn?m(Ye,{children:[ge.length>
1&&!v?me("Account","account",b.github.login,ge):m(Nr,{name:"Account",children:["@",b.github.login]}),b.published||v?a(Nr,{name:"Repository",children:a("code",{children:b.repo.name})}):me("Repository",
"repo",b.repo.name),me("License","license",b.licence,b.licenses),me("Copyright","copyright",b.copyright),b.published?me("Version bump","bump","patch",["patch","minor","major"]):null,me("Changelog","ch\
anges",b.changes||x.changes),V&&!v&&b.published?a(Ic,{ctx:e,submission:ne,version:b.published.version,commit:b.published.commit,editing:Z.enabled,onEdit:()=>Z.toggle(!0)},Y):null,V&&(v?G&&a(Lx,{listing:G,
report:b}):a(Gx,{editor:Z})),b.published?m("details",{children:[a("summary",{children:"Publish history"}),[b.published,...b.published.history||[]].map(se=>a(Nr,{name:"v"+se.version,children:m("code",{
children:[se.commit.slice(0,8)," · ",se.source?"Source":"Game only"]})},se.commit))]}):null]}):null:m(Ye,{children:[a(Nr,{name:"Format",children:a(hf,{label:"Format",value:x.format,change:se=>F("form\
at",se),choices:[["folder","Folder"],["zip","ZIP"]]})}),me("Destination","destination",b?.destination),me("Name","name",b?.name)]}),C?a("div",{role:"alert",children:C}):null,Le.map((se,Je)=>a("div",{role:"\
alert",children:se.message},Je)),De?a("div",{className:"cs-share-warn",children:De.message}):null,b?.removed?.length?m("details",{open:!0,children:[m("summary",{children:["Removed from this version (",
b.removed.length,")"]}),b.removed.map(se=>a("div",{children:se},se))]}):null,le||oe.length?a(aC,{files:le,changed:f&&b.changed,warnings:oe}):null]},u+v),m("div",{className:"cs-share-actions",children:[
a("button",{type:"button",onClick:v?()=>A(!1):n,children:v?"Back":"Cancel"}),et?a("button",{type:"button",disabled:M,onClick:q,children:"Check again"}):m("button",{type:"button",className:"cs-share-pr\
imary",disabled:!!be,onClick:()=>Ce?void Be("confirm"):void he(!0),children:[a(O,{name:f?"cloud-upload":"desktop-download",size:15}),M?"Checking…":Ce?G?"Publish & submit":f?Ne:Ue:ee?"Preview listing":
f?"Review upload":"Review export"]})]})]})]})}s(cC,"SharePanel");var zx=`.cs-share-listing{border-block:1px solid var(--ui-stroke-secondary)}.cs-share-check{display:flex;align-items:center;gap:10px;cursor:pointer;padding:4px 0}.cs-share-check input{flex:none;width:\
17px;height:17px;
margin:0;accent-color:var(--ui-accent);cursor:pointer}.cs-share-opt{padding-block:13px;font:700 18px/1.1 ${$e};text-transform:uppercase}.cs-share-opt:has(:checked){color:var(--ui-accent)}.cs-share-for\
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
.cs-share-shots span{position:absolute;top:0;left:0;padding:3px 6px;font:700 16px/1 ${$e};background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share-shots img{display:block;width:100%;aspect-rati\
o:10/9;
image-rendering:pixelated}.cs-share-checks{align-items:flex-start;padding-block:8px;border-block:1px solid var(--ui-stroke-secondary)}.cs-share-checks>:first-child{flex:1;min-width:min(100%,150px)}.cs\
-share-checks
summary{padding-block:7px}.cs-share-checks details>div{display:flex;gap:6px;align-items:baseline;padding-block:5px}.cs-share-checks [data-status=failed]{color:var(--ui-red)}.cs-share-checks [data-stat\
us=warning]{
color:var(--ui-yellow)}.cs-share-checks [data-status=passed]{color:var(--ui-green)}.cs-share-status [role=status]{color:var(--ui-accent)}.cs-share-feedback{white-space:pre-wrap;line-height:1.5;overflo\
w-wrap:anywhere}
.cs-share-preview .cs-share-bar>img{width:58px;margin:0;image-rendering:pixelated}.cs-share-preview .cs-share-bar>div{flex:1;min-width:0}@media(max-width:480px){.cs-share-fields{grid-template-columns:\
minmax(0,1fr)}
.cs-share-form,.cs-share-preview,.cs-share-status{padding:10px;gap:9px}.cs-share-shots{gap:5px}.cs-share-checks>:first-child{min-width:112px}.cs-share-bar button{min-height:36px}}`;var Ux=zx+`.cs-share-actions,.cs-share-game,.cs-share-setup,.cs-share-review{display:flex;align-items:center;gap:8px;flex-wrap:wrap}:root .cs-share-modal.cs-share-overlay{backdrop-filter:blur(2px);bac\
kground:color-mix(in
srgb,black 58%,transparent)}:root .cs-share-modal.cs-share[role=dialog]{--share-pad: 30px;width:min(648px,calc(100% - 32px));max-width:none;max-height:calc(100% - 32px);inset:50% auto auto 50%;transla\
te:-50%
-50%;height:auto;border:3px solid var(--ui-accent);border-radius:0;padding:0;background:var(--ui-bg-editor);color:var(--ui-text-primary);font-size:13px;box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-\
bg-editor)
70%,transparent),0 18px 58px color-mix(in srgb,black 50%,transparent)}.cs-share .cs-share-inner{display:flex;flex-direction:column;gap:0;min-height:0;overflow:hidden;padding:0}.cs-share .cs-share-head\
er{
align-items:center;text-align:center;gap:11px;padding:24px 20px 17px;color:var(--ui-text-secondary);border-bottom:1px solid var(--ui-stroke-secondary)}.cs-share .cs-share-header .cs-share-heading,.cs-\
share
h3{letter-spacing:normal;font:700 var(--share-heading, 34px)/1 ${$e};margin:0;text-transform:uppercase;color:var(--ui-text-primary)}.cs-share h3{font-size:22px;margin-bottom:5px}.cs-share-body{min-hei\
ght:0;
overflow:auto;overscroll-behavior:contain;overflow-wrap:anywhere;padding:0 var(--share-pad)}.cs-share-options{display:flex;border:1px solid var(--ui-stroke-secondary)}.cs-share-options button,.cs-shar\
e-review
button,.cs-share-path button,.cs-share-actions button,.cs-share-setup button{display:inline-flex;justify-content:center;align-items:center;gap:7px;font:700 11px/1.3 ${Q};letter-spacing:.08em;text-tran\
sform:uppercase;
cursor:pointer;border-radius:0}.cs-share-options button{background:transparent;color:var(--ui-text-secondary);padding:7px 12px}.cs-share-options button:not([aria-pressed=true]):hover,.cs-share-review \
button:hover{
color:var(--ui-text-primary)}.cs-share-options [aria-pressed=true]{background:var(--ui-accent);color:var(--ui-bg-editor)}.cs-share .cs-share-header .cs-share-options{gap:31px;border:0}.cs-share .cs-sh\
are-header
.cs-share-options button{font:700 17px/1 ${$e};letter-spacing:normal;padding:5px 0;border-bottom:2px solid transparent}.cs-share .cs-share-header .cs-share-options [aria-pressed=true]{background:trans\
parent;
color:var(--ui-accent);border-color:currentColor}.cs-share-game{gap:14px;padding:16px 0}.cs-share-game .cs-cart{width:64px;pointer-events:none}.cs-share-title{flex:1;min-width:min(175px,60%)}.cs-share\
-game
strong{display:inline-flex;align-items:center;gap:6px;font:700 11px/1.4 ${Q};color:var(--ui-accent)}.cs-share-game .cs-share-ok{color:var(--ui-green)}.cs-share code{font:12px/1.6 ${Q};color:var(--ui-t\
ext-secondary);
overflow-wrap:anywhere}.cs-share-game code{font-size:11px}.cs-share-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;justify-content:space-between;border-top:1px solid var(--ui-stroke-s\
econdary);
padding:7px 0;min-height:46px}.cs-share-row>span{color:var(--ui-text-secondary)}.cs-share-body>.cs-share-row>span{font:700 17px/1.2 ${$e};text-transform:uppercase}.cs-share-path{display:flex;justify-c\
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
button:hover,.cs-share-path button:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-share-actions .cs-share-primary{font:700 16px/1 ${$e};letter-spacing:.015em;padding:0 19px;\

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
button,.cs-share-actions .cs-share-primary,.cs-share-options button{padding-inline:8px}}@media(max-width:480px){.cs-share-row input,.cs-share-path{width:100%}}`;var jx=`.cs-library{display:flex;flex-direction:column;gap:inherit;flex:1}.cs-dev{align-items:center;background:var(--ui-bg-quaternary);display:flex;flex-wrap:wrap;gap:8px 14px;padding:11px 14px}.cs-d\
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
font:700 20px/1 ${$e};letter-spacing:.03em;margin:0;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase;white-space:nowrap}.cs-gtag{color:var(--ui-text-secondary);font-size:12px;line-heigh\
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
text-overflow:ellipsis;white-space:nowrap}`;var qx=`.cs-mine{display:flex;flex-direction:column;gap:14px}.cs-flash .cs-col{gap:10px}.cs-flash-facts{display:grid;gap:6px 14px;grid-template-columns:max-content minmax(0,1fr);margin:0}.cs-flash-fac\
t{display:contents}
.cs-flash-fact dt{color:var(--ui-text-tertiary);font-size:12px}.cs-flash-fact dd{color:var(--ui-text-primary);font-size:12.5px;margin:0;min-width:0}.cs-flash-fact dd.mono{font:11.5px ${Q};overflow-wra\
p:anywhere}
.cs-flash-warn{color:var(--ui-yellow);font-size:12.5px;margin:0}.cs-flash-notes{color:var(--ui-text-secondary);display:flex;flex-direction:column;font-size:12px;gap:4px;margin:0;padding-left:16px}.cs-\
flash-devices{
display:flex;flex-direction:column;gap:6px}.cs-delete .cs-why{font-size:11px;font-style:normal;margin-left:8px;opacity:.8}`;var Ma=new Map,dC=xn();function Ba(e){clearTimeout(Ma.get(e)?.timer),Ma.delete(e)}s(Ba,"forget");function Wx(e){let t=dC(e,()=>Ma.forEach((r,o)=>Ba(o))),n=s(()=>{if(t.active())for(let[r,{target:o}]of Ma)
an(o.owner,null,o.revision)?de().key===o.owner.key&&(Ba(r),Jn("cancel",{session:r},o)):Ba(r)},"resume");t.add(yn.listen(n)),t.add(ut.listen(n))}s(Wx,"watchDeviceCleanup");async function Jn(e,t={},n,r){
try{let o={action:e,...t};if(!n)return await ye(Ss,o,r);if(!an(n.owner,n.route,n.revision))return{ok:!1};if(e!=="cancel"&&!rt(n))return{ok:!1};if(n.route)return await z.requestProfile(n.route,Ss,o,r);
if(e==="cancel"&&de().key!==n.owner.key){let{session:i}=t;return Ba(i),Ma.set(i,{target:n,timer:setTimeout(()=>Ba(i),12e4)}),{ok:!1}}return await z.request(Ss,o,r)}catch(o){return{ok:!1,error:nt(o,"in\
stall on your Chromatic")}}}s(Jn,"askDevice");var bf=xe(0),xf=xe(0),Pa=new Map,uC=["scanning","dispatching","flashing"],pC={succeeded:"Installed on Chromatic",failed:"Install failed",refused:"Install failed",unknown:"Install outcome unknown"},fC=s(
()=>bf.set(bf.get()+1),"followFlashes"),$x=s(()=>xf.set(xf.get()+1),"forgetDeviceStatus");function Hx(e){e?.requestId&&Pa.set(e.requestId,Gn(e)?"following":"told"),fC()}s(Hx,"followFlash");var Gn=s(e=>!!e&&
e.phase!=="settled","writing");function zc(e){return Gn(e)?e.stage?`Installing on Chromatic… (${e.stage})`:"Installing on Chromatic…":pC[e?.outcome]??null}s(zc,"flashLabel");function Yx(e){e.outcome===
"succeeded"?z.notify({kind:"success",message:`Installed on Chromatic: ${e.title??"the game"}`}):(e.outcome==="failed"||e.outcome==="refused")&&z.notify({kind:"error",message:`Install failed${e.error?`\
: ${e.error}`:"."}`})}s(Yx,"tell");function mC(e){for(let t of e){let n=Pa.get(t.requestId);Gn(t)?n!=="told"&&Pa.set(t.requestId,"following"):n==="following"&&(Pa.set(t.requestId,"told"),Yx(t))}}s(mC,
"observe");function yf(e){let t=qe(),n=re(bf),r=re(xf),o=(e??[]).filter(u=>u.deviceOp).map(u=>({...u.deviceOp,game:u.id})),i=ve({queryKey:[H,"deviceInstall",r],queryFn:s(()=>Jn("status"),"queryFn"),enabled:n>
0||o.some(Gn),refetchInterval:s(u=>{let p=u.state.data;return Object.values(p?.records??{}).some(Gn)||uC.includes(p?.session?.state)||o.some(Gn)?1e3:!1},"refetchInterval"),refetchOnWindowFocus:!1,retry:!1}),
l=i.data?.ok===!0?Object.values(i.data.records??{}).filter(u=>u?.game):[],c=Object.fromEntries([...o,...l].map(u=>[u.game,u]));return _(()=>{n>0&&i.refetch?.()},[n]),_(()=>{mC(l),l.some(u=>u.phase==="\
settled"&&Pa.get(u.requestId)==="told")&&t.invalidateQueries({queryKey:[H,"games"]})},[i.data]),{ops:c,check:s(async u=>{let p=await Jn("check",{game:u.id});p.ok!==!0?z.notify({kind:"error",message:p.
error||"The install could not be checked."}):p.record?.outcome==="unknown"?z.notify({kind:"info",message:"The install outcome is still unknown."}):p.record&&Yx(p.record),t.invalidateQueries({queryKey:[
H,"games"]}),i.refetch?.()},"check")}}s(yf,"useDeviceOps");function Vx(){return a("div",{"aria-hidden":!0,className:"cs-art"})}s(Vx,"Art");function Qx({ctx:e,path:t}){return typeof t!="string"||!t?null:m("div",{className:"cs-gfolder",children:[a("span",{className:"cs-faint",children:"Games folder"}),a("span",{className:"cs-mono",title:t,
children:t}),m(j,{onClick:s(()=>{un(e,t,"The games folder is on the computer running Hermes. Its path is copied.")},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"folder-opened",size:14}),"\
Open games folder"]})]})}s(Qx,"GamesFolder");var Rr=xe(null);function Jx(){let e=re(Rr),t=re(yn),n=re(ut);return _(()=>{e&&e===Rr.get()&&!rt(e.target)&&_a()},[e,t,n]),e&&rt(e.target)?e:null}s(Jx,"useFlash");var hC={NOT_BUILT:"Build it first",CHANGED:"\
Changed since its build",ROM_CHANGED:"ROM changed",NO_PROVENANCE:"No checksum from its author",NOT_A_ROM:"Not a cartridge ROM"};function jc(e,{busy:t}){return t?"Busy":e.state==="unchecked"?null:e.flash?.
ok===!1?hC[e.flash.code]??"Not ready":e.flash||e.rom?null:"Build it first"}s(jc,"installBlocked");var Uc=s(e=>Rr.get()===e&&rt(e.target),"current");function ii(e,t){let n={...e,...t};return Rr.set(n),
n}s(ii,"show");async function Ta(e,t,n){if(!rt(n))return;let r=ii({surface:t,game:e,target:n},{step:"finding"}),o=await Jn("devices",{game:e.id},n,12e4);if(!Uc(r)){o.session&&Jn("cancel",{session:o.session},
n);return}let i=Array.isArray(o.devices)?o.devices:[];if(o.ok!==!0||!i.length){o.ok===!0||o.code==="NO_DEVICE"?ii(r,{step:"none",diagnostics:o.diagnostics??[]}):(Rr.set(null),z.notify({kind:"error",message:o.
error||"Install on Chromatic could not start."}));return}let l=ii(r,{step:"choose",session:o.session,devices:i,diagnostics:o.diagnostics??[]});i.length===1&&await vf(l,i[0].choice)}s(Ta,"startFlash");
async function vf(e,t){if(!Uc(e))return;let n=ii(e,{step:"reading"}),r=await Jn("confirm",{session:e.session,choice:t},e.target);if(Uc(n)){if(r.ok!==!0){_a(),z.notify({kind:"error",message:r.error||"T\
he game could not be read."});return}ii(n,{step:"confirm",facts:r})}}s(vf,"chooseDevice");async function Xx(e){if(!Uc(e))return;let t=ii(e,{step:"sending"}),n=await Jn("flash",{session:e.session,confirm:e.
facts.confirm},e.target);Rr.get()===t&&Rr.set(null),rt(e.target)&&(Hx(n.record),n.ok!==!0&&z.notify({kind:"error",message:n.error||"Install failed."}))}s(Xx,"confirmFlash");function _a(){let e=Rr.get();
!e||e.step==="sending"||(Rr.set(null),e.session&&Jn("cancel",{session:e.session},e.target))}s(_a,"closeFlash");var gC=36e5,qc=s(e=>typeof e=="string"&&e.startsWith("discover:"),"discoverSource"),Wc=s(e=>!e?.local&&qc(e?.origin),"fromDiscover");function Zx(e){let t=Sn("discover"),n=qe();ve({queryKey:[H,"gameUpd\
ates",e,t],queryFn:s(async()=>{let r=await ye(Sh,{});return r&&n.invalidateQueries({queryKey:[H,"games"]}),r},"queryFn"),refetchOnMount:"always",refetchInterval:gC,refetchOnWindowFocus:!1,retry:!1})}s(
Zx,"useUpdateCheck");function ey(e){let{version:t,remoteVersion:n}=e??{};return t&&n&&t!==n?`Update available: ${t} → ${n}`:"Update available"}s(ey,"updateLabel");var ny="Make this game’s card: draw a 160x144 pixel-art cover in the game’s own palette and write its tagline, description and genres, with chromatic_game_info.",ty={ready:["good","Ready"],changed:[
"warn","Changed"],failed:["bad","Build failed"],unbuilt:["quiet","Not built"],romChanged:["bad","ROM changed"]};function bC(e,t,n){return t.state==="romChanged"?{icon:"play",label:"Play",tone:"outline",
disabled:!0,title:"ROM changed since it was installed",run:s(()=>null,"run")}:jt(t)&&!["ready","unchecked"].includes(t.state)?{icon:"play",label:"Play",tone:"outline",disabled:!0,title:"No ROM to play",
run:s(()=>null,"run")}:t.state==="failed"?{icon:"tools",label:"Fix in chat",tone:"outline",title:"Puts the build error in its chat, not sent",run:s(()=>en(e,t,Fu(t)),"run")}:(t.install||t.imported)&&t.
state==="unbuilt"?{icon:"folder-opened",opensProject:!0,label:t.install?"Open project":"Edit",title:"Open project",run:s(()=>en(e,t),"run")}:t.state==="unbuilt"?{icon:"play",label:"Build",title:"Puts \
a build prompt in its chat, not sent",run:s(()=>en(e,t,Ts(t)),"run")}:t.state==="changed"?{icon:"play",label:"Rebuild",title:`Edited since its last build: puts a build prompt in its chat, not sent. ${Re}\
 shows it beside the chat when it is built.`,run:s(()=>en(e,t,Ts(t)),"run")}:{icon:"play",label:"Play",title:`Play ${t.displayTitle||t.title} on the Emulator page`,run:s(()=>n(t.id),"run")}}s(bC,"prim\
aryAction");function xC(e,t,n,r,o){let i=t.install,l=!t.rom&&["unbuilt","failed"].includes(t.state);if(n&&t.imported&&!i&&t.source&&l)return[r("tools","Build ROM",()=>n.build(t))];if(!i||!n)return[];let c=i.
previous,d=c?.mode&&c.mode!==i.mode?c.mode==="game"?"Game only":"Source":c?.playable===!1?"Source only":null,u=[c?.version,d].filter(Boolean).join(" · "),p=i.origin?.startsWith("https://github.com/")?
i.origin.replace(/\.git$/,""):null;return[i.mode==="game+source"&&l?r("tools","Build ROM",()=>n.build(t)):null,i.mode==="game+source"?r("repo-forked","Create remix",()=>n.remix(t)):null,p||i.local?r("\
cloud-download",i.local?"Import another version":i.mode==="game"?"Download source":"Review download",()=>n.preview(t,!!(p&&i.mode==="game"))):null,p?r("github","View on GitHub",()=>e.os.openExternal(p)):
null,p?r("history","Version history",()=>e.os.openExternal(p+"/commits/"+encodeURIComponent(i.branch||"HEAD"))):null,o&&i.update?.available?r("cloud-download","Update",()=>n.update(t)):null,c?r("histo\
ry",u?`Go back to ${u}`:"Go back",()=>n.goBack(t)):null,o&&i.repair?r("refresh","Reinstall",()=>p||i.local?n.preview(t):n.reinstall(t)):null]}s(xC,"changeRows");function yC({title:e,children:t}){let n=I(
null);return ce(()=>{let r=n.current,o=r.closest(".cs-split"),i=r.closest(".cs-studio-scroll"),l=i?.querySelector(".cs-top"),c=s(()=>{let u=i?.getBoundingClientRect(),p=o.getBoundingClientRect(),f=p.top-
Math.max(0,u?.top??0,l?.getBoundingClientRect().bottom??0),h=Math.min(window.innerHeight,u?.bottom??window.innerHeight)-p.bottom;r.classList.toggle("above",f>h),r.style.maxHeight=Math.max(0,Math.max(f,
h)-12)+"px"},"place");c();let d=typeof ResizeObserver=="function"?new ResizeObserver(c):null;return i&&d?.observe(i),l&&d?.observe(l),d?.observe(o),window.addEventListener("resize",c),window.addEventListener(
"scroll",c,!0),()=>{d?.disconnect(),window.removeEventListener("resize",c),window.removeEventListener("scroll",c,!0)}},[]),a("div",{ref:n,"aria-label":`${e} actions`,className:"cs-gmenu",role:"menu",children:t})}
s(yC,"GameMenu");function vC({ctx:e,game:t,image:n,busy:r,canUpdate:o,changes:i,deviceOp:l,hardwareOn:c,onInstall:d,onCheck:u,onDelete:p,onPlay:f,onMakeCover:h}){let[g,x]=R(!1),[y,b]=R(!1),S=I(null),v=I(
null),A=t.displayTitle||t.title,k=bC(e,t,f),w=!["failed","unbuilt","romChanged"].includes(t.state),E=t.card??null,N=n?.cover??t.cover,C=E?.complete&&(t.imageVersion?N:!0),K=!jt(t),P=K&&t.section!=="do\
wnloaded",U=jc(t,{busy:r});_(()=>{if(!g)return;if(r){x(!1);return}let D=s(()=>[...v.current?.querySelectorAll?.(".cs-gmenu button:not(:disabled)")??[]],"items"),q=s(W=>{v.current&&!v.current.contains(
W.target)&&x(!1)},"onDown"),$=s(W=>{if(W.key==="Escape")x(!1),S.current?.focus();else if(W.key==="ArrowDown"||W.key==="ArrowUp"){let ae=D(),Y=ae.indexOf(document.activeElement);W.preventDefault(),ae[(Y+
(W.key==="ArrowDown"?1:ae.length-1))%ae.length]?.focus?.()}},"onKey");return D()[0]?.focus?.(),window.addEventListener("mousedown",q),window.addEventListener("keydown",$),()=>{window.removeEventListener(
"mousedown",q),window.removeEventListener("keydown",$)}},[g,r]);let M=s(async D=>{x(!1),b(!0);try{await D()}finally{b(!1)}},"run"),B=s((D,q,$,{disabled:W=!1,why:ae,danger:Y}={})=>m("button",{className:Y?
"danger":void 0,disabled:W,onClick:s(()=>{M($)},"onClick"),role:"menuitem",title:ae,type:"button",children:[a(O,{name:D,size:13}),a("span",{children:q}),ae&&W?a("em",{children:ae}):null]},q),"item"),T=s(
()=>(S.current?.focus({preventScroll:!0}),un(e,t.projectRoot,"The game is on the computer running Hermes. Its folder path is copied.")),"showInFolder"),G=[...xC(e,t,i,B,o),t.state==="changed"&&t.webExport?
B("play","Play last build",()=>f(t.id)):null,w?B("desktop-download","Install on Chromatic",()=>d(t),{disabled:!!U,why:U??void 0}):null,l?.outcome==="unknown"&&u?B("question","Check",()=>u(t)):null,K&&
!P?B("comment-discussion","Open its chat",()=>en(e,t)):null,K&&!C&&h?B("sparkle",N?"Finish card":"Make cover art",()=>h(t)):null,t.projectRoot?B("folder-opened","Show in folder",T):null,p?B("trash","D\
elete",()=>p(t),{danger:!0,disabled:r,why:r?"Busy":void 0}):null,a(Xr,{name:"games.cardMenu",props:{ctx:e,game:t,hardwareOn:c,item:B}},"more")].filter(Boolean),L=k.tone??"solid";return m("div",{className:"\
cs-split",children:[m("div",{className:"cs-gprimary",ref:v,onBlur:s(D=>{D.relatedTarget&&!D.currentTarget.contains(D.relatedTarget)&&x(!1)},"onBlur"),children:[a(Ot,{label:k.title,children:m("button",
{className:`main ${L}`,disabled:r||y||k.disabled===!0,onClick:s(()=>{M(k.run)},"onClick"),type:"button",children:[!P||w?a(O,{name:k.icon,size:14}):null,k.label]})}),a("button",{ref:S,"aria-expanded":g,
"aria-haspopup":"menu","aria-label":`More for ${A}`,className:`caret ${L}`,disabled:r,onClick:s(()=>x(!g),"onClick"),type:"button",children:a(O,{name:g?"chevron-up":"chevron-down",size:16})}),g&&!r&&a(
yC,{title:A,children:G})]}),P&&!k.opensProject&&m("button",{className:"secondary",disabled:r||y,onClick:s(()=>en(e,t),"onClick"),type:"button",children:[a(O,{name:"edit",size:14}),"Edit"]}),a(Fc,{ctx:e,
game:t,busy:r||y,shelf:!0})]})}s(vC,"GameActions");function wC({layout:e}){let t=[...e?.problems??[],...e?.warnings??[]];return t.length?m("span",{className:`cs-gst ${e.problems?.length?"bad":"warn"}`,
title:t.map(n=>n.message||n.path||n.code).join(`
`),children:[a("i",{}),"Layout"]}):null}s(wC,"LayoutTag");function kC({folders:e}){return e?.length?m("span",{className:"cs-gst warn",title:e.join(`
`),children:[a("i",{}),"Same id"]}):null}s(kC,"DuplicateTag");var AC={succeeded:"good",failed:"bad",refused:"bad",unknown:"bad"};function SC({game:e,job:t,deviceOp:n,canUpdate:r}){if(it(t))return m("s\
pan",{className:"cs-gst change warn",children:[a("i",{}),ho(t)]});let o=zc(n),i=s((l,c)=>m("span",{className:`cs-gst change ${l}`,children:[a("i",{}),c]}),"tag");return Gn(n)?i("warn",o):n?.outcome===
"unknown"?i("bad",o):r&&e.install?.update?.available?i("good",ey(e.install.update)):o?i(AC[n.outcome]??"bad",o):null}s(SC,"ChangeTag");function ry({ctx:e,game:t,job:n=null,changes:r=null,deviceOp:o=null,
hardwareOn:i,onInstall:l,onCheck:c,onDelete:d,onPlay:u,onMakeCover:p}){let f=Sn("discover")||!Wc(t.install),[h,g,x]=fr(t),y=t.displayTitle||t.title,b=t.card??null,S=b?.tagline||b?.description,v=it(n)||
Gn(o),A=!["unbuilt","failed","romChanged"].includes(t.state),k=A&&!v,[w,E]=ty[t.state]??(t.state==="unchecked"?[]:ty.unbuilt),N=E?Lu(t,{kind:!1}):[],C=N[N.length-1];return m("article",{className:"cs-g\
card",children:[a(zt,{disabled:!k,image:g,imageRef:h,pending:x,label:k?`Play ${y}`:y,note:A?"Title screen after first play":"No build yet",onClick:s(()=>u(t.id),"onClick"),play:k,title:y}),m("div",{className:"\
info",children:[a("h3",{title:y,children:y}),t.state==="failed"&&t.error?a("p",{className:"cs-gtag bad",title:t.error,children:t.error}):S?a("p",{className:"cs-gtag",title:[b.description||b.tagline,b.
genres?.length?b.genres.join(" · "):null].filter(Boolean).join(`
`),children:S}):a("p",{className:"cs-gtag none",children:"No description yet"}),m("div",{className:"cs-gline",title:N.join(" · "),children:[E?m("span",{className:`cs-gst ${w}`,children:[a("i",{}),E]}):
null,a("span",{children:C}),a(SC,{deviceOp:o,game:t,job:n,canUpdate:f}),a(wC,{layout:t.layout}),a(kC,{folders:t.duplicateId})]})]}),a(vC,{ctx:e,game:t,image:g,busy:v,canUpdate:f,changes:r,deviceOp:o,hardwareOn:i,
onCheck:c,onDelete:d,onInstall:l,onMakeCover:p,onPlay:u})]})}s(ry,"GameCard");var bo=xe(null),EC={OUTSIDE_GAMES:"Not in the games folder",NESTED_GAME:"Holds another game",NO_ROM_SHA:"No checksum from its author",NO_CHECKED_ROM:"Its checked ROM is gone"};async function sy(e){let t={
game:e,plan:null};bo.set(t);let n;try{n=await ye(_i,{action:"plan",id:e.id})}catch(r){n={ok:!1,error:nt(r,"delete games")}}if(bo.get()===t){if(n?.ok!==!0){bo.set(null),z.notify({kind:"error",message:n?.
error||"The game could not be read."});return}bo.set({game:e,plan:n})}}s(sy,"askDelete");var oy=s((e,t)=>t?"Delete":{game:"Game",source:"Source",everything:"Both"}[e],"label");function CC(e,t){return t.
trash?.ok===!1?"No trash for this folder":t.busy?"Busy":e.ok?null:EC[e.code]??"Not now"}s(CC,"why");function iy({ctx:e}){let t=re(bo),n=t?.plan,r=t?t.game.displayTitle||t.game.title:"",o=s(async l=>{bo.
set(null);let c=await Vt(e,_i,{action:"delete",id:t.game.id,part:l,revision:n.revision});c.error&&z.notify({kind:"error",message:c.error})},"choose"),i=n?n.choices.map(l=>{let c=CC(l,n);return a(j,{disabled:!!c,
onClick:s(()=>{o(l.part)},"onClick"),size:"sm",title:c??void 0,variant:"destructive",children:c?m("span",{children:[oy(l.part,n.choices.length===1),a("em",{className:"cs-why",children:c})]}):oy(l.part,
n.choices.length===1)},l.part)}):[];return a(vt,{open:!!t,onOpenChange:s(l=>{l||bo.set(null)},"onOpenChange"),children:t?m(wt,{className:"cs-delete",children:[a(gt,{children:a(bt,{children:`Delete ${r}\
?`})}),n?null:a(st,{quiet:!0,children:"Reading the game…"}),a(Dt,{children:[...i,a(j,{onClick:s(()=>bo.set(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null})}s(iy,
"DeleteDialog");var ay=s(e=>[`Player ${e?.player??"?"}`,e?.location].filter(Boolean).join(" · "),"deviceName");function KC(e){if(!e)return null;let t=e.gameVersion??String(e.romSha256??"").slice(0,12),n=e.device?.player?
` (Player ${e.device.player})`:"";return`Last flashed from this computer: ${t}${n}`}s(KC,"lastFlashedLine");function $c({label:e,value:t,mono:n=!1}){return m("div",{className:"cs-flash-fact",children:[
a("dt",{children:e}),a("dd",{className:n?"mono":void 0,children:t})]})}s($c,"Fact");function Hc({diagnostics:e}){return e?.length?a("ul",{className:"cs-flash-notes",children:e.map((t,n)=>a("li",{children:t?.
message??String(t)},n))}):null}s(Hc,"Notes");function NC(e){if(e.step==="finding")return a(st,{children:"Looking for your Chromatic…"});if(e.step==="none")return m("div",{className:"cs-col",children:[
a("p",{children:"No Chromatic found"}),a(Hc,{diagnostics:e.diagnostics})]});if(e.step==="choose")return m("div",{className:"cs-col",children:[a("div",{className:"cs-flash-devices",role:"list",children:e.
devices.map(t=>a(j,{onClick:s(()=>{vf(e,t.choice)},"onClick"),role:"listitem",size:"sm",variant:"outline",children:ay(t)},t.choice))}),a(Hc,{diagnostics:e.diagnostics})]});if(e.step==="confirm"||e.step===
"sending"){let t=e.facts;return m("div",{className:"cs-col",children:[m("dl",{className:"cs-flash-facts",children:[a($c,{label:"Version",value:t.version??"—"}),a($c,{label:"Device",value:ay(t.device)}),
a($c,{label:"ROM size",value:Kt(t.sizeBytes,{unit:"KB"})}),a($c,{label:"SHA-256",mono:!0,value:t.sha256})]}),t.lastFlashed?a("p",{className:"cs-faint",children:KC(t.lastFlashed)}):null,a("p",{className:"\
cs-flash-warn",role:"note",children:"This erases the game data on the cartridge, saves included."}),a(Hc,{diagnostics:e.diagnostics})]})}return m("div",{className:"cs-col",children:[a(st,{children:"Re\
ading the game…"}),a(Hc,{diagnostics:e.diagnostics})]})}s(NC,"body");function RC(e){let t=a(j,{disabled:e.step==="sending",onClick:_a,size:"sm",variant:"outline",children:"Cancel"},"cancel");return e.
step==="none"?[a(j,{onClick:s(()=>{Ta(e.game,e.surface,e.target)},"onClick"),size:"sm",variant:"default",children:"Try again"},"again"),t]:e.step==="confirm"||e.step==="sending"?[a(j,{disabled:e.step===
"sending",onClick:s(()=>{Xx(e)},"onClick"),size:"sm",variant:"default",children:"Install"},"install"),t]:[t]}s(RC,"actions");function wf({surface:e}){let t=Jx(),n=!!(t&&t.surface===e);return a(vt,{open:n,
onOpenChange:s(r=>{r||_a()},"onOpenChange"),children:n?m(wt,{className:"cs-flash",children:[a(gt,{children:a(bt,{children:t.facts?.title||t.game.displayTitle||t.game.title})}),NC(t),a(Dt,{children:RC(
t)})]}):null})}s(wf,"FlashDialog");var BC=64*1024*1024,kf=192*1024;function ly(e){return[...e].map(t=>({file:t,path:t.webkitRelativePath||t.name}))}s(ly,"selected");function Af(e){let t=[...e.items??[]].map(r=>r.webkitGetAsEntry?.());if(t.
some(r=>r?.isDirectory))return()=>MC(t);let n=ly(e.files);return()=>n}s(Af,"gameDrop");async function MC(e){if(e.length!==1)throw new Error("Choose one game folder.");let t=[];async function n(r,o){let i=o+
r.name;if(r.isFile){let c=await new Promise((d,u)=>r.file(d,u));if(t.push({file:c,path:i}),t.length>5e3)throw new Error("Choose a smaller game.");return}let l=r.createReader();for(;;){let c=await new Promise(
(d,u)=>l.readEntries(d,u));if(!c.length)return;for(let d of c)await n(d,i+"/")}}return s(n,"visit"),await n(e[0],""),t}s(MC,"folderFiles");async function PC(e){let t=new Uint8Array(await e.arrayBuffer()),
n="";for(let r=0;r<t.length;r+=8192)n+=String.fromCharCode(...t.subarray(r,r+8192));return btoa(n)}s(PC,"encode");async function cy(e,t,n,r){let o=await e;if(!o.length)throw new Error("The folder is e\
mpty.");let i=o[0].path.includes("/");if(!i&&o.length!==1)throw new Error("Choose one game at a time.");let l=o.reduce((h,{file:g})=>h+g.size,0);if(l>BC||o.length>5e3)throw new Error("Choose a smaller\
 game.");let c=0,d=[],u=0,p=0;async function f(){if(!n())throw new Error("Cancelled");let h=await ye(or,{action:"chunk",requestId:t,sequence:c++,chunks:d});if(!h?.ok)throw new Error(h?.error||"Choose \
the game again.");p+=u,n()&&r(Math.round(100*p/(l||1))),d=[],u=0}s(f,"flush");try{for(let{file:h,path:g}of o)for(let x=0;x<h.size||x===0;x+=kf){if(!n())return null;let y=h.slice(x,x+kf);(u+y.size>kf||
d.length>=64)&&await f(),d.push({path:g,offset:x,data:await PC(y)}),u+=y.size}return d.length&&await f(),n()?await ye(or,{action:"files",directory:i,requestId:t,sequence:c},12e4):null}finally{(!n()||d.
length)&&ye(or,{action:"discard",requestId:t}).catch(()=>{})}}s(cy,"transferFiles");function dy({select:e,compact:t=!1}){let n=I(null),r=I(null),o=s(i=>{i.target.files.length&&e(ly(i.target.files)),i.
target.value=""},"change");return m("div",{className:"dl-drop",onDragOver:i=>i.preventDefault(),onDrop:i=>{i.preventDefault(),i.stopPropagation(),e(Af(i.dataTransfer)())},children:[!t&&a(O,{name:"fold\
er-opened",size:38}),a("h3",{children:"Drop a game here"}),a("code",{children:"HermRetro ZIP or folder · .gb · .gbc"}),!t&&m(Ye,{children:[a("input",{hidden:!0,type:"file",ref:n,accept:".zip,.gb,.gb\
c",onChange:o}),a("input",{hidden:!0,type:"file",ref:r,webkitdirectory:"",multiple:!0,onChange:o}),m("div",{className:"dl-buttons",children:[m("button",{className:"dl-browse",onClick:()=>n.current.click(),
children:[a(O,{name:"file",size:15}),"Choose file"]}),m("button",{className:"dl-browse",onClick:()=>r.current.click(),children:[a(O,{name:"folder",size:15}),"Choose folder"]})]})]})]})}s(dy,"Import");function TC(e){return e.trash?.ok===!1?"No trash for this folder":e.busy?"Busy":e.choices?.find(t=>t.part==="everything")?.ok===!1?"Not now":null}s(TC,"blocker");var _C=60,uy=s(e=>e.toLowerCase().toUpperCase().
toLowerCase(),"fold");function IC(e,t){return[...e].length>_C?"Too long":t.some(n=>uy(n)===uy(e))?"Taken":null}s(IC,"titleBlocker");var DC=s((e,t)=>`${e} ${t}${e===1?"":"s"}`,"plural");function Sf({title:e,
items:t}){return t.length?m("section",{children:[a("h4",{children:e}),a("ul",{children:t.map(n=>a("li",{children:n},n))})]}):null}s(Sf,"List");function OC({changes:e,plan:t}){let n=t.chats?.length??0;
return m("div",{className:"cs-dl-changes",children:[a(Sf,{items:[...e.deleted,...n?[DC(n,"chat")]:[]],title:"Deleted"}),a(Sf,{items:e.replaced,title:"Replaced"}),a(Sf,{items:e.added,title:"Added"})]})}
s(OC,"Changes");function py({conflict:e,mode:t,onChoose:n,onClose:r}){let[o,i]=R(null),{holder:l,rename:c}=e,d=t?e.changes?.[t]:null,u=o?.plan,[p,f]=R(()=>new Set);_(()=>f(new Set),[e]),_(()=>As("game\
s.removed",A=>{A?.left&&f(k=>new Set(k).add(A.id))}),[]);let h=s(()=>{i(null),r()},"close"),g=s(A=>{i(null),n(A)},"choose"),x=s(async()=>{let A={plan:null};i(A);let k;try{k=await ye(_i,{action:"plan",
id:l.id})}catch(w){k={ok:!1,error:nt(w,"overwrite games")}}if(k?.ok!==!0){h(),z.notify({kind:"error",message:k?.error||"The game could not be read."});return}i(w=>w===A?{plan:k}:w)},"overwrite"),y=s(()=>[
a(gt,{children:a(bt,{children:`You already have ${l.title}`})},"head"),a(Dt,{children:[a(j,{onClick:s(()=>{x()},"onClick"),size:"sm",variant:"destructive",children:"Overwrite"},"overwrite"),a(j,{onClick:s(
()=>i({title:c.title}),"onClick"),size:"sm",variant:"default",children:"Rename"},"rename"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Skip"},"skip")]},"foot")],"asking"),b=s(()=>{let A=u?TC(
u):null;return[a(gt,{children:a(bt,{children:`Overwrite ${l.title}?`})},"head"),u?a(OC,{changes:d,plan:u},"changes"):a(st,{quiet:!0,children:"Reading the game…"},"reading"),a(Dt,{children:[a(j,{disabled:!u||
!!A,onClick:s(()=>g({choice:"overwrite",holder:l.id,revision:u.revision}),"onClick"),size:"sm",title:A??void 0,variant:"destructive",children:A?m("span",{children:["Overwrite",a("em",{className:"cs-wh\
y",children:A})]}):"Overwrite"},"overwrite"),a(j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"confirmation"),S=s(()=>{let A=o.title.trim(),k=IC(A,c.taken.filter(N=>!p.
has(N.id)).map(N=>N.title)),w=!!A&&!k,E=s(()=>{w&&g({choice:"rename",holder:l.id,title:A})},"submit");return[a(gt,{children:a(bt,{children:"Rename"})},"head"),a(dl,{"aria-label":"Title",autoFocus:!0,onChange:s(
N=>i({title:N.target.value}),"onChange"),onFocus:s(N=>N.target.select(),"onFocus"),onKeyDown:s(N=>{N.key==="Enter"&&!N.nativeEvent?.isComposing&&(N.preventDefault(),E())},"onKeyDown"),value:o.title},"\
title"),a(Dt,{children:[a(j,{disabled:!w,onClick:E,size:"sm",title:k??void 0,variant:"default",children:k?m("span",{children:["Rename",a("em",{className:"cs-why",children:k})]}):"Rename"},"rename"),a(
j,{onClick:h,size:"sm",variant:"outline",children:"Cancel"},"cancel")]},"foot")]},"renaming");return a(vt,{open:!!(t&&d),onOpenChange:s(A=>{A||h()},"onOpenChange"),children:t&&d?a(wt,{className:"cs-dl\
-conflict",children:s(()=>o===null?y():"title"in o?S():b(),"shown")()}):null})}s(py,"ConflictDialog");var Br="game+source",fy=s(e=>e.version&&"v"+e.version,"version"),Cf=s(e=>({gbdk:"C / GBDK",gbstudio:"GB Studio"})[e.kind],"tools"),my=s(e=>e.rom?.path?e.rom.path.endsWith(".gbc")?"Game Boy Color":"Gam\
e Boy":null,"system"),Ef=s(e=>e.filter(Boolean).join(" · "),"join"),Yc=s(e=>e<1024?e+" B":e<1048576?Math.ceil(e/1024)+" KB":(e/1048576).toFixed(1)+" MB","size");function hy({game:e,library:t}){let n=Go(),
r=dn(t,!!t);return a("div",{"aria-hidden":"true",style:{"--cs-cart":n?'url("'+n.cart+'")':void 0},children:a(zt,{disabled:!0,title:e.title,image:e.cover&&typeof e.cover=="string"?{thumb:e.cover,cover:!0}:
r})})}s(hy,"Cart");function ss({name:e,children:t}){return m("div",{className:"cs-share-row",children:[a("span",{children:e}),t]})}s(ss,"Row");function gy({game:e,library:t}){return m("div",{className:"\
cs-share-game",children:[a(hy,{game:e,library:t}),m("div",{className:"cs-share-title",children:[a("h3",{children:e.title}),a("code",{children:Ef([e.author,fy(e)])}),e.description?a("p",{children:e.description}):
null,a("div",{className:"meta",children:Ef([my(e),Cf(e),e.licence])})]})]})}s(gy,"Hero");function GC({report:e}){let[t,n]=R(!1);if(!e?.ok)return null;let r=e.files??[];return m(Ye,{children:[m("div",{
className:"cs-share-review",children:[m("button",{"aria-expanded":t,onClick:()=>n(!t),children:[a(O,{name:t?"chevron-down":"chevron-right",size:14}),"Package files (",r.length,")"]}),a("code",{children:Yc(
e.size)})]}),t?a("div",{className:"dl-files",children:r.map(o=>m("div",{className:"dl-fs",children:[a(O,{name:"file",size:14}),a("span",{children:o.path}),a("code",{children:Yc(o.size)})]},o.path))}):
null]})}s(GC,"Files");function by({answer:e,mode:t,setMode:n,edit:r,account:o,busy:i}){let{source:l,modes:c,rom:d,local:u}=e,p=c[t],f=[Br,"game"].filter(y=>c[y]?.ok),h=[...e.warnings??[],...Object.values(
c).flatMap(y=>y?.problems??[]).filter(y=>!(y.code==="NO_ROM"&&c[Br]?.ok&&!d))],g=[...new Set(h.map(y=>y.message))],x=l.url.startsWith("https://github.com/");return m(Ye,{children:[m("div",{className:"\
dl-origin",children:[a(O,{name:u?"file-zip":x?"github":"link",size:17}),a("span",{children:u?l.ref:l.url.replace(/^https:\/\//,"")+(l.subdir?"/"+l.subdir:"")}),u?null:m("code",{children:[l.ref," · ",
e.commit.slice(0,7)]}),a("button",{onClick:r,disabled:i,children:u?"Change":"Edit"})]}),a(gy,{game:e}),f.length?a(ss,{name:"Contents",children:f.length===1?a("div",{className:"dl-label",children:f[0]===
"game"?"Game only":d?"Game + Source":"Source only"}):a("div",{className:"cs-share-options",role:"group","aria-label":"Contents",children:f.map(y=>a("button",{disabled:i,"aria-pressed":t===y,onClick:()=>n(
y),children:y==="game"?"Game only":"Game + Source"},y))})}):null,a(ss,{name:"ROM",children:d?m("div",{className:"dl-label",children:[a(O,{name:"check",size:15}),d.path," · ",Yc(d.sizeBytes)]}):a("cod\
e",{children:"Not built"})}),t===Br&&e.project?a(ss,{name:"Project",children:a("code",{children:e.project})}):null,u?null:a(ss,{name:x?"GitHub account access":"Connection",children:m("div",{className:"\
dl-yes",children:[a(O,{name:"shield",size:15}),x?o?"@"+e.account:"None":"SSH"]})}),e.containsCode&&t===Br?a("div",{className:"dl-warn",title:e.plugins?.join(`
`),children:"Contains code"}):null,a(GC,{report:p}),g.length?a("ul",{className:"cs-dl-findings",children:g.map(y=>a("li",{children:y},y))}):null]})}s(by,"PackageDetails");function xy({answer:e,mode:t,
result:n}){let r=t===Br;return m("div",{className:"dl-hero",children:[a(hy,{game:e}),a("h3",{children:n.title||e.title}),a("code",{children:Ef([fy(e),r?Cf(e):my(e),Yc(e.modes[t].size)])}),m("div",{className:"\
dl-status",children:[a(O,{name:"check",size:16}),n.playable?r?"Ready to play · Source included":"Ready to play":"Source only · No ROM"]})]})}s(xy,"Ready");function yy({game:e,approval:t}){return m(Ye,
{children:[a(gy,{game:{...e,...t},library:e}),a(ss,{name:"Imported from",children:a("code",{children:t.origin})}),a(ss,{name:"Revision",children:a("code",{children:t.commit.slice(0,12)})}),a(ss,{name:"\
Build tools",children:a("div",{className:"dl-label",children:Cf(t)})}),m("div",{className:"dl-warn",children:[a(O,{name:"warning",size:20}),a("span",{children:"Only build this version if you trust the\
 source of these files."})]})]})}s(yy,"BuildDetails");function LC(e){let t=e?.install;if(!t||t.local)return"";let n=t.origin||t.url;if(!n||!t.branch)return n||"";let r=[t.branch,t.subdir].filter(Boolean).join("/").split("/").map(encodeURIComponent).join(
"/");return n.replace(/\.git$/,"")+"/tree/"+r}s(LC,"origin");var vy=s(e=>e?.alreadyInstalled?.find(t=>t.sameSource),"holder"),wy=s(e=>e?.problems?.map(t=>t.message).join(" ")||e?.error||"Could not rea\
d the game.","errorOf");function Ia({icon:e,children:t,...n}){return m("button",{className:"cs-share-primary",...n,children:[a(O,{name:e,size:16}),t]})}s(Ia,"Primary");function ky({ctx:e,initial:t,close:n,
jobs:r,games:o,onPlay:i,onReview:l}){let[c,d]=R(()=>t.drop||t.game?.install?.local?"local":t.game?"github":null),u=c==="local",[p,f]=R(()=>LC(t.game)),[h,g]=R(null),[x,y]=R(null),[b,S]=R(null),[v,A]=R(
"game"),[k,w]=R(!1),[E,N]=R(null),[C,K]=R(null),[P,U]=R(!1),[M,B]=R(!1),[T,G]=R(null),[L,D]=R(t.build?t.game:null),[q,$]=R(null),W=I(0),ae=En(e),Y=r[T],V=Y?.state==="succeeded"&&Y.result?.id?Y.result:
null,ne=vy(b),Z=o.find(be=>be.id===(ne?.id??b?.conflict?.holder.id)),ee=Object.values(r).find(be=>be.kind==="install"&&be.game===b?.id&&it(be)),he=M||it(Y)||!!(T&&!Y&&ae[T]),pe=he||!!ee||Z&&it(go(r,Z)),
F=["SOURCE_MOVED","PREVIEW_EXPIRED"].includes(Y?.error?.code),X=ne&&ne.commit===b.commit&&(b.local||ne.ref===b.source.ref)&&ne.mode===v,ie=X&&(ne.repair??Z?.install?.repair),Be=X&&!ie,Ke=u?"Import":"D\
ownload",Qe=v==="game"?"game":b?.rom?"game + source":"source",te=ie?"Restore ROM":Be?"Installed":ne?.mode===v?"Update":Ke+" "+Qe,me=V&&!L,le=V?.playable===!0,ue=L?"Allow build?":me?(le?"Game":"Source")+
(u?" imported":" downloaded"):t.game?"Download game":"Add game";function ge(){W.current++,w(!1),N(null),S(null),g(null),y(null),K(null),G(null),l(null)}s(ge,"reset");async function We({selection:be,access:at=null,
build:Se,chooseAccount:se=!1}={}){ge();let Je=W.current,Ze=s(()=>Je===W.current,"active");w(!0),g(at);try{if(se){let je=await ye(or,{action:"accounts"});if(!Ze())return;je?.accounts?.length?y(je.accounts):
K({message:je?.error||"No signed-in GitHub accounts found.",code:"GITHUB_ACCESS"});return}let Pe=Se?{action:"buildPreview",id:Se.id}:{previewLink:p.trim(),...at?{account:at}:{}},Xe=be?await cy(be,nr(),
Ze,N):await ye(or,Pe,66e4);if(!Ze())return;if(Xe?.ok)if(Se)$(Xe.approval);else{let je=vy(Xe),bn=t.source&&je&&je.id===t.game.id&&!Xe.local?Br:je?.mode??Br;A(Xe.modes[bn]?.ok?bn:Xe.modes.game?.ok?"game":
Br),S(Xe),l(Xe.id)}else{let je=Pe.previewLink&&Pe.previewLink.length<=2048&&Xe?.code==="BAD_PARAMS";K({message:je?"Reload HermRetro to preview this game.":wy(Xe),code:Xe?.code})}}catch(Pe){Ze()&&K({message:be?
Pe.message:nt(Pe,"read game links")})}finally{Ze()&&w(!1)}}s(We,"preview"),_(()=>(t.build?We({build:t.game}):t.drop?We({selection:t.drop()}):p&&We(),()=>{W.current++}),[]),_(()=>{(Y?.state==="needsCho\
ice"||Y?.state==="succeeded"&&(!V||L))&&n()},[Y?.state]);async function et(be){if(he)return;if(!L&&b.conflict&&!be){U(!0);return}U(!1),B(!0),K(null);let at=L?{action:"build",id:L.id,approval:q}:{reviewedSource:b.
source,commit:b.commit,mode:v,title:b.title,identity:b.id,...ne?{holder:ne.id,reviewedMode:!0}:{},...be?{conflict:be}:{}},Se=await Vt(e,Gt,at);B(!1),Se.error?K({message:Se.error}):G(Se.job?.id??Se.requestId)}
s(et,"start");async function Le(){if(!he||L)return n();if(it(Y))try{let be=await ye(Gt,{action:"cancel",requestId:Y.id,game:Y.game});be?.ok?n():K({message:wy(be)})}catch(be){K({message:nt(be,"cancel d\
ownload")})}}s(Le,"cancel");function De(be){ge(),d(be)}s(De,"tab");function oe(be){ge(),f(be)}s(oe,"change");function Ne(){n(),le?i(V.id):en(e,{id:V.id,source:!0})}s(Ne,"finish");function Ue(){let be=o.
find(at=>at.id===V.id)??{...b,id:V.id};D(be),We({build:be})}s(Ue,"build");let Ce=C?.message||Y?.error?.error,He=/^(ssh:\/\/|[^/]+@)/.test(p.trim()),ht=k&&E!==null&&E<100?"Importing "+E+"%":"Reading…";
return a(vt,{open:!0,onOpenChange:be=>{be||n()},children:m(wt,{className:"cs-share-modal cs-share cs-download",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",onCloseAutoFocus:be=>{
t.opener?.isConnected&&(be.preventDefault(),t.opener.focus())},children:[a(gt,{className:"cs-share-header",children:a(bt,{className:"cs-share-heading",children:ue})}),m("div",{className:"cs-share-body",
children:[!me&&!L&&m("div",{className:"dl-sources",children:[m("button",{disabled:he,"aria-pressed":u,onClick:()=>De("local"),children:[a(O,{name:"folder-opened",size:16}),"Import from computer"]}),m(
"button",{disabled:he,"aria-pressed":c==="github",onClick:()=>De("github"),children:[a(O,{name:"github",size:16}),"Download from GitHub"]})]}),L?q?a(yy,{game:L,approval:q}):null:me?a(xy,{answer:b,mode:v,
result:V}):b?a(by,{answer:b,mode:v,setMode:A,edit:ge,account:h,busy:he}):c!=="github"?k?null:a(dy,{compact:!c,select:be=>{d("local"),We({selection:be})}}):m("div",{className:"dl-link-entry",children:[
a("h3",{children:"Game link"}),m("div",{className:"dl-origin",children:[a(O,{name:"link",size:15}),a("input",{"aria-label":"Game link",placeholder:"https://github.com/owner/game",spellCheck:!1,value:p,
onChange:be=>oe(be.target.value),onKeyDown:be=>{be.key==="Enter"&&p.trim()&&!k&&We()}}),p?a("button",{"aria-label":"Clear link",onClick:()=>oe(""),children:a(O,{name:"close",size:15})}):null]}),m("div",
{className:"dl-yes dl-access",children:[a(O,{name:"shield",size:15}),He?"SSH":h?"@"+h:"No GitHub account access"]}),x?m("div",{className:"cs-share-row",children:[a("span",{children:"GitHub account"}),
a("div",{className:"dl-buttons",children:x.map(be=>m("button",{className:"dl-browse",onClick:()=>We({access:be}),children:["@",be]},be))})]}):null]}),k&&(u||L)?a("p",{role:"status",children:ht}):null,
ee&&!he?a("p",{role:"status",children:ho(ee)}):null,Ce?a("p",{role:"alert",children:Ce}):null]}),m("div",{className:"cs-share-actions",children:[a("button",{disabled:he&&!it(Y),onClick:Le,children:me?
"Done":L?he?"Close":"Not now":"Cancel"}),he&&!L?a("button",{onClick:n,children:"Hide"}):null,L?a(Ia,{icon:"tools",disabled:!q||he,onClick:()=>et(),children:he?"Building…":"Allow build"}):me?m("div",
{className:"dl-buttons",children:[le?null:m("button",{onClick:Ue,children:[a(O,{name:"tools",size:15}),"Build ROM"]}),a(Ia,{icon:le?"play":"folder-opened",onClick:Ne,children:le?"Play":"Open project"})]}):
F?a(Ia,{icon:"refresh",onClick:()=>u?ge():We(),children:u?"Choose again":"Preview again"}):b?a(Ia,{icon:"cloud-download",disabled:pe||Be||!b.modes[v]?.ok,onClick:()=>et(),children:he?ho(Y):te}):c==="g\
ithub"?m("div",{className:"dl-buttons",children:[C?.code==="GITHUB_ACCESS"?a("button",{onClick:()=>We({chooseAccount:!0}),children:"Use GitHub account"}):null,a(Ia,{icon:"arrow-right",disabled:k||!p.trim(),
onClick:()=>We(),children:k?ht:"Preview"})]}):null]}),b?.conflict?a(py,{conflict:b.conflict,mode:P?v:null,onChoose:et,onClose:()=>U(!1)}):null]})})}s(ky,"DownloadDialog");var FC=[["keep_mine","Keep mine"],["take_theirs","Take theirs"],["keep_both","Keep both"]];function zC(e,t,n){let r=t.expect?.baseline??{},o=e?go(n,e):null;return!e||it(o)&&o.id!==t.id||e.install?.commit!==
r.commit||e.install?.mode!==r.mode}s(zC,"changedSince");var UC={layout:"The cartridge save layout may have changed. Saves may be incompatible.",compatibility:"Your save may not work with this update.",
restore:"Go back and replace your current save with the previous save?",clear:"Go back to the version without a save?"};function jC(e){if(!e?.saveWarning)return FC;let t=e.previous?"Go back":"Update a\
nyway";return[["keep_mine","Cancel"],["take_theirs",e.baseline.edited?t+" and replace edits":t],...e.baseline.edited?[["keep_both","Keep both"]]:[]]}s(jC,"choices");function qC(e,t){return e?.saveWarning&&
t?`${t.displayTitle||t.title} — ${UC[e.saveWarning]}`:e?.removeSource?"Go back to Game only and remove source?":e?.removeRom?"Go back to Source without a ROM?":e?.mode==="game"?"Replace your source \
with Game only?":"You edited this game"}s(qC,"choiceTitle");function Da({ctx:e,jobs:t,games:n}){let r=En(e),o=Object.values(t).find(f=>f.state==="needsChoice"&&r[f.id])??null,i=o?n.find(f=>f.id===o.game)??
null:null,l=Sn("discover"),c=o&&r[o.id],d=!l&&c&&c.method!==Es&&(Wc(i?.install)||qc(o.expect?.source?.url)||qc(c.params?.reviewedSource?.url)),u=o?d||zC(i,o,t):!1;_(()=>{o&&u&&mo(e,o.id)},[o?.id,u]);let p=s(
async f=>{if(u||(mo(e,o.id),f==="keep_mine"||!c))return;let h=await Vt(e,c.method,{...c.params,choice:f,expect:o.expect});h.error&&z.notify({kind:"error",message:h.error})},"choose");return a(vt,{open:!!(o&&
!u),onOpenChange:s(f=>{!f&&o&&mo(e,o.id)},"onOpenChange"),children:m(wt,{className:"cs-dl-choice",children:[a(gt,{children:a(bt,{children:qC(o?.expect,i)})}),a(Dt,{children:jC(o?.expect).map(([f,h])=>a(
j,{onClick:s(()=>{p(f)},"onClick"),size:"sm",variant:f==="keep_mine"?"outline":"default",children:h},f))})]})})}s(Da,"ChoiceDialog");async function Vc(e,t,n){let r=await Vt(e,t,n);r.error&&z.notify({kind:"error",message:r.error})}s(Vc,"changeGame");var Ay=s((e,t)=>({preview:s((n,r=!1)=>t({game:n,source:r}),"preview"),build:s(n=>t({
game:n,build:!0}),"build"),remix:s(n=>Vc(e,Gt,{id:n.id,action:"remix",commit:n.install.commit}),"remix"),update:s(n=>{let r=n.install.update.advertised;return Vc(e,Ii,{updateId:n.id,...r?{advertised:r}:
{}})},"update"),goBack:s(n=>Vc(e,Es,{id:n.id}),"goBack"),reinstall:s(n=>Vc(e,Ii,{updateId:n.id,repair:!0}),"reinstall")}),"gameChanges");function WC({job:e}){return m("article",{className:"cs-gcard",children:[
a(qo,{disabled:!0,game:null,label:e.title,title:e.title}),m("div",{className:"info",children:[a("h3",{title:e.title,children:e.title}),a("div",{className:"cs-gline",children:m("span",{className:"cs-gs\
t warn",children:[a("i",{}),ho(e)]})})]})]})}s(WC,"Installing");function $C({jobs:e,games:t}){let n=Object.fromEntries(t.map(o=>[o.id,o.displayTitle||o.title])),r=[...t.map(o=>go(e,o)),...Object.values(
e).filter(o=>o.kind==="install")].filter(it).map(o=>`${n[o.game]??o.title}: ${ho(o)}`);return a("div",{"aria-live":"polite",className:"cs-sr",children:[...new Set(r)].join(". ")})}s($C,"Announcer");function Sy({
ctx:e,cards:t=[],games:n,jobs:r,reviewing:o}){let i=Object.values(r).filter(l=>l.kind==="install"&&it(l)&&l.game!==o);return m("section",{"aria-label":"Downloaded",className:"cs-dl",children:[t.length||
i.length?a("h3",{className:"cs-dl-title",children:"Downloaded"}):null,t.length||i.length?a("div",{className:"cs-shelf",children:[...t,...i.map(l=>a(WC,{job:l},l.id))]}):null,a(Da,{ctx:e,games:n,jobs:r}),
a($C,{games:n,jobs:r})]})}s(Sy,"Downloaded");function HC({hardwareOn:e,onSetUpDevice:t}){return e?m("div",{className:"cs-dev on",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Chromatic hardware tools are on"})]}):m("di\
v",{className:"cs-dev",children:[a("span",{className:"dot"}),a("span",{className:"nm",children:"Playing in the emulator."}),a("span",{className:"cs-grow"}),a(j,{onClick:t,size:"sm",variant:"outline",children:"\
Set up my Chromatic"})]})}s(HC,"DeviceStrip");function Ey({ctx:e,game:t,label:n="Install"}){let r=so(e),{ops:o}=yf([t]),i=jc(t,{busy:it(t.job)||Gn(o[t.id]??t.deviceOp)});return[a(Ls,{disabled:!!i,icon:"\
desktop-download",run:s(()=>r.start(t,l=>Ta(t,"bar",l)),"run"),title:i??void 0,variant:"outline",children:n},"install"),a(wf,{surface:"bar"},"dialog"),r.dialog]}s(Ey,"InstallButton");function YC({hardwareOn:e,
onSetUpDevice:t}){return e?m("span",{className:"cs-hwchip on",children:[a("i",{}),"Chromatic tools on"]}):m("button",{className:"cs-hwchip",onClick:t,type:"button",children:[a("i",{}),"Emulator only ·\
 Set up my Chromatic"]})}s(YC,"DeviceChip");function VC({games:e,ops:t}){let n=e.map(r=>[r,zc(t[r.id]??r.deviceOp)]).filter(([,r])=>r);return a("div",{"aria-live":"polite",className:"cs-sr",children:n.
map(([r,o])=>`${r.displayTitle||r.title}: ${o}`).join(". ")})}s(VC,"FlashAnnouncer");function QC({onNewGame:e}){return m("article",{className:"cs-gcard",children:[a("button",{"aria-label":"New game",className:"\
cs-cart ghost",onClick:e,type:"button",children:a("span",{className:"slot",children:m("span",{className:"cs-col",style:{alignItems:"center",gap:8},children:[a(O,{name:"add",size:26}),a("span",{className:"\
cs-eyebrow",children:"New game"})]})})}),m("div",{className:"info",children:[a("h3",{style:{color:"var(--ui-text-tertiary)"},children:"Blank cartridge"}),a("p",{className:"cs-gtag none",children:"Make\
 a new game with Hermes"})]})]})}s(QC,"NewGameCard");function JC({ctx:e,games:t,jobs:n={},device:r={ops:{},check:null},libraryError:o,hardwareOn:i,onPlay:l,onNewGame:c,onMakeCover:d}){let u=so(e),p=s(
()=>{u.start()},"onSetUpDevice"),f=t.data?.games,h=a(Qx,{ctx:e,path:t.data?.gamesDir},"folder"),[g,x]=R(null),[y,b]=R(null),S=Ay(e,x),v=m(j,{onClick:s(K=>x({opener:K.currentTarget}),"onClick"),size:"s\
m",variant:"outline",children:[a(O,{name:"cloud-download",size:14}),"Add game"]},"add"),A=m(j,{onClick:c,size:"sm",variant:"default",children:[a(O,{name:"add",size:14}),"New game"]}),k=[g?a(ky,{ctx:e,
initial:g,games:f??[],jobs:n,onPlay:l,onReview:b,close:s(()=>{x(null),b(null)},"close")},"download"):null,a(wf,{surface:"shelf"},"flash"),u.dialog,a(iy,{ctx:e},"delete"),a(VC,{games:f??[],ops:r.ops},"\
announce")],w=s(K=>a(ry,{ctx:e,game:K,job:go(n,K),changes:S,deviceOp:r.ops[K.id]??K.deviceOp??null,hardwareOn:i,onCheck:r.check,onDelete:sy,onInstall:s(P=>u.start(P,U=>Ta(P,"shelf",U)),"onInstall"),onMakeCover:d,
onPlay:l},K.id),"card"),E=a(Sy,{ctx:e,reviewing:y,cards:(f??[]).filter(K=>K.section==="downloaded").map(w),games:f??[],jobs:n},"downloaded"),N=o?a(Mn,{children:o}):null;if(o&&!f?.length)return[a(Gs,{title:"\
Your games"},"head"),m("div",{className:"cs-col",style:{gap:12,maxWidth:"72ch"},children:[a("div",{role:"alert",children:N}),a("div",{children:A})]},"err")];if(!f)return[a(Gs,{title:"Your games"},"hea\
d"),a(st,{quiet:!0,children:"Reading your games…"},"wait")];let C=s(K=>a("div",{className:"cs-library",onDragOver:s(P=>{P.dataTransfer.types.includes("Files")&&P.preventDefault()},"onDragOver"),onDrop:s(
P=>{P.dataTransfer.types.includes("Files")&&(P.preventDefault(),!g&&P.currentTarget.contains(P.target)&&x({drop:Af(P.dataTransfer),opener:P.currentTarget.ownerDocument.activeElement}))},"onDrop"),children:K}),
"library");return f.length?C([a(Gs,{title:"Your games",children:[a(YC,{hardwareOn:i,onSetUpDevice:p},"hw"),v,a("span",{style:{display:"contents"},children:A},"new")]},"head"),N?a("div",{role:"alert",children:N},
"err"):null,m("section",{"aria-label":"My games",className:"cs-mine",children:[a("h3",{className:"cs-dl-title",children:"My games"}),m("div",{className:"cs-shelf",children:[...f.filter(K=>K.section!==
"downloaded").map(w),a(QC,{onNewGame:c},"new")]})]},"mine"),E,h,...k]):C([a(HC,{hardwareOn:i,onSetUpDevice:p},"dev"),m("div",{className:"cs-empty",children:[m("div",{className:"cs-col",children:[a("h2",
{className:"cs-word cs-title",children:"No games yet"}),a(Mn,{children:"Games you make with Hermes land here, ready to play in the emulator or install on your Chromatic."}),a("div",{className:"cs-acti\
ons",children:[v,a(j,{onClick:c,size:"sm",variant:"default",children:"Create a new game"},"create")]}),a("p",{className:"cs-faint",children:"Already have a GB Studio project? Ask Hermes to select it a\
nd it shows up here."}),h]}),a(Vx,{})]},"empty"),E,...k])}s(JC,"GamesPage");function Cy({shell:e}){let t=e.games.data?.unavailable,n=Array.isArray(t)&&t.length?"Some games could not be read.":null,r=Kr(
e.ctx,e.viaProfile,e.games.data?.games),o=yf(e.games.data?.games);return Zx(e.viaProfile),a(JC,{ctx:e.ctx,games:e.games,jobs:r,device:o,libraryError:e.libraryError||n,hardwareOn:e.hardwareOn,onMakeCover:s(
i=>{rr("games.coverRequested",{game:i,prompt:ny}),e.go("build",i.id)},"onMakeCover"),onNewGame:s(()=>e.go("build","new"),"onNewGame"),onPlay:e.play})}s(Cy,"Games");var Ky=`.cs-dl{display:flex;flex-direction:column;gap:14px;margin-top:8px}.cs-dl-title{font:700 13px/1 ${Q};letter-spacing:.1em;margin:0;text-transform:uppercase}.cs-dl-findings{color:var(--ui-text-se\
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
gap:12px;padding:10px 0}.cs-download .cs-share-game h3{font-size:22px}.cs-download .cs-share-actions{flex-wrap:wrap}}`;var Ny={id:"games",label:"Games",Page:Cy,css:[jx,Ky,qx,Ux],register(e){_x(e),Wx(e)},listens:{"games.removed":$x},events:{"games.coverRequested":"Make cover art (or Finish card) was picked for a game: \
{ game, prompt }. The game opens on Build with the prompt in its message box, not sent.","games.chatPromptRequested":"A prompt for a game's own Build conversation (Fix or Build in chat, the player's A\
sk Hermes and notes): { game, prompt }. Emitted by openGameChat (core/chat-insert.js), which opens the game on Build; the prompt waits in its message box, not sent, and sending it makes and binds the \
conversation when it has none. Never for a game without its source, which has no chat.","games.removed":"A delete removed a game, its ROM or its source, or an install overwrote a game: { id, part ('ev\
erything', 'game' or 'source'), deleted (the chat ids it deleted), left (the game left the library: a whole delete that finished) }. The Studio reads the library again whichever page is shown, Build l\
ets go of the deleted chats, and the emulator tab beside the chat reads the game again (gone: it closes; no ROM: its player unloads). A delete that failed part way tells what it moved too."},slots:{"g\
ames.cardMenu":"Extra items at the end of a game's More menu on the shelf. Props: { ctx, game, hardwareOn, item(icon, label, run, { disabled, why }) }; return item(...) for a menu button. icon is a Co\
dicon name, e.g. 'folder-opened', 'copy'."},contributes:{"build.gameActions":[Fc],"emulator.barActions":[Ey]}};var XC=s(e=>e.conflict||e.review==="changes"||e.checks==="failed","attention"),By=s(e=>new Date(e).toLocaleString(),"date"),Kf=s((e,t)=>e+" "+t+(e===1?"":"s"),"count"),ZC={pr:"Open pull request",patch:"\
Export patch",build:"Allow build",recover:"Resume submission",retire:"Stop local recovery",adopt:"Use GitHub revision",sync:"Update game"};function My({files:e=[],commits:t}){let n=s(r=>e.reduce((o,i)=>o+
(i[r]||0),0),"total");return e.length?m("details",{className:"cs-pr-files",children:[m("summary",{children:[t?Kf(t,"commit")+" · ":"",Kf(e.length,"file"),e.some(r=>r.added||r.removed)?m(Ye,{children:[
"　",m("b",{children:["+",n("added")]})," ",m("i",{children:["−",n("removed")]})]}):null]}),e.map(r=>m("div",{children:[r.path," · ",r.change," ",r.added!=null?"+"+r.added+" −"+r.removed:""]},r.
path))]}):null}s(My,"Files");function eK({ctx:e,game:t,pull:n}){let r=dn(t,!0),o=n.state==="merged";return m("article",{className:"cs-pr-card","data-state":n.state,children:[m("div",{className:"cs-pr-\
row",children:[r?.thumb?a("img",{alt:"",src:r.thumb}):null,m("div",{className:"cs-pr-info",children:[m("div",{className:"cs-pr-line",children:[a(O,{name:o?"git-merge":"git-pull-request",size:14}),"Pul\
l request #",n.number," ",a("span",{className:"cs-pr-chip",children:o?"Merged":n.state==="closed"?"Closed":"Open"})]}),a(Ut,{ctx:e,href:"https://github.com/"+n.repo+"/pull/"+n.number,children:n.title}),
m("code",{children:[n.repo," → ",n.base]}),n.closedAt?a("time",{children:By(n.mergedAt||n.closedAt)}):null]})]}),m("div",{className:"cs-pr-foot",children:[a(My,{files:n.files,commits:n.commits}),n.tested&&
(!n.remoteHead||n.head===n.remoteHead)?a("span",{children:"✓ Local build passed"}):null,n.state==="open"?m(Ye,{children:[n.conflict?a("strong",{children:"Conflicts"}):null,n.review==="approved"?"App\
roved":n.review==="changes"?a("strong",{children:"Changes requested"}):null,n.checks?m("span",{children:["Checks ",n.checks]}):null,n.error?a("strong",{children:"Reconnecting…"}):null]}):n.state==="\
closed"&&n.error?a("strong",{children:n.error}):null]}),n.feedback?.length?m("details",{children:[m("summary",{children:["Feedback (",n.feedback.length,")"]}),n.feedback.map(i=>m("p",{children:[m("b",
{children:["@",i.author]})," ",i.path," ",i.text||i.state]},i.id))]}):null]})}s(eK,"PullCard");function tK({draft:e,act:t,waiting:n}){let r=e.summary,o=r.destination,i=r.approval;return m("section",{className:"\
cs-pr-card",children:[a("h3",{children:r.title}),r.kind==="pr"?m("code",{children:[o.number?"Commit to #"+o.number:"New pull request"," · ",o.subdir||"/"]}):null,o?.repo?m(Ye,{children:[m("code",{children:[
"@",o.login," · ",o.private?"Private":"Public"," · ",o.repo," → ",o.base,o.tip?" · "+o.tip.slice(0,10):""]}),o.fork?m("code",{children:[o.forkId?"Branch in ":"Create fork ",o.fork,o.branch?" · "+
o.branch:""]}):null]}):null,i?m("code",{children:[i.origin," · ",i.commit.slice(0,12)," · ",i.kind]}):null,o?.path?a("code",{children:o.path}):null,r.kind==="adopt"?m("code",{children:["#",r.number,
" · ",r.previous.slice(0,12)," → ",r.head.slice(0,12)]}):null,r.commit?a("code",{children:r.commit.slice(0,12)}):null,r.body?a("div",{className:"cs-pr-text",children:r.body.split(`
`).map((l,c)=>l.startsWith("## ")?a("h4",{children:l.slice(3)},c):l?a("div",{children:l},c):null)}):null,a(My,{files:r.files}),r.preserved?.length?m("details",{children:[m("summary",{children:["Keepin\
g ",Kf(r.preserved.length,"local file")]}),r.preserved.join(", ")]}):null,r.warnings?.map((l,c)=>a("strong",{children:l.message},c)),e.tested?a("b",{children:"✓ Local build passed"}):null,m("div",{className:"\
cs-pr-foot",children:[a(j,{size:"sm",disabled:n,variant:"ghost",onClick:()=>{t("dismiss")},children:"Cancel"}),r.kind==="pr"&&!e.tested?a(j,{size:"sm",variant:"outline",disabled:n,onClick:()=>{t("test")},
children:"Test build"}):null,a(j,{size:"sm",disabled:n,onClick:()=>{t("confirm")},children:r.kind==="pr"&&o.number?"Update #"+o.number:ZC[r.kind]})]})]})}s(tK,"Review");function nK({ctx:e,act:t}){let n=ve(
{queryKey:[H,"contributionSetup"],queryFn:s(()=>ye(sr,{action:"status"}),"queryFn"),refetchOnMount:"always"});async function r(){let o=await n.refetch();!o.isError&&o.data?.ok&&o.data.accounts?.length&&
await t("connected")}return s(r,"checkLogin"),n.isError||n.data?.error?a("p",{role:"alert",children:n.data?.error||"Could not check GitHub."}):n.data?m("section",{className:"cs-pr-card",children:[n.data.
accounts?.length?a("code",{children:n.data.accounts.join(" · ")}):null,a(Ra,{ctx:e,setup:{...n.data,git:!0},install:t,refresh:r}),a(j,{size:"sm",variant:"ghost",onClick:()=>{t("connected")},children:"\
Done"})]}):null}s(nK,"Connect");function rK({game:e,local:t}){let[n,r]=R([]),[o,i]=R(null),[l,c]=R(!1),d=o||t.data,u=d?.ok?d.comparisonError:d?.error||(t.isError?"Comparison unavailable":null);async function p(f){
c(!0);try{if(f)i(await ye(Ro,{id:e.id,local:!0,account:f}));else{let h=await ye(or,{action:"accounts"});h?.accounts?.length?r(h.accounts):i({error:h?.error||"No signed-in GitHub accounts found."})}}catch(h){
i({error:nt(h,"compare game files")})}finally{c(!1)}}return s(p,"compare"),u?m(Ye,{children:[a("strong",{children:u}),t.data?.comparisonCode==="GITHUB_ACCESS"?a("div",{className:"cs-pr-line",children:n.
length?n.map(f=>m(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p(f)},children:["@",f]},f)):a(j,{size:"sm",variant:"ghost",disabled:l,onClick:()=>{p()},children:"Use GitHub account"})}):null]}):
d?.files?.length?m("details",{children:[m("summary",{children:["On this computer (",d.files.length,")"]}),d.files.map(f=>a("code",{children:f},f))]}):null}s(rK,"Comparison");function Ry({ctx:e,game:t,
data:n,refresh:r,unread:o,busy:i,modal:l=!1,local:c}){let d=Kr(e,"contributions",[t]),u=En(e),[p,f]=R(()=>Object.keys(u||{}).find(C=>u[C].params.id===t.id&&[Ro,sr].includes(u[C].method))),[h,g]=R(""),
[x,y]=R(!1),b=d[p],S=x||!!(p&&(!b||it(b)));_(()=>{!p||it(b)||!b&&u?.[p]||(b||g("Connection interrupted. Check the latest status."),b?.state==="failed"&&g(b.error?.error||"Try again."),f(null),r())},[p,
b,u]);async function v(C){y(!0),g("");try{if(["confirm","test","refresh","installCli"].includes(C)){let K=C==="installCli",P=await Vt(e,K?sr:Ro,K?{action:C,id:t.id}:{action:C,id:t.id,review:n.draft?.key});
P.error?g(P.error):f(P.job?.id||P.requestId)}else{let K=await ye(Ro,{action:C,id:t.id,review:n.draft?.key,event:n.events.at(-1)?.id});K?.ok||g(K?.error||"Try again."),r()}}catch(K){g(nt(K,"update cont\
ributions"))}finally{y(!1)}}s(v,"act");let A=n.pulls.filter(C=>C.state==="open"),k=n.pulls.filter(C=>C.state==="merged").sort((C,K)=>String(K.mergedAt).localeCompare(String(C.mergedAt))),w=n.pulls.filter(
C=>C.state==="closed"),E=s(C=>a(eK,{ctx:e,game:t,pull:C},C.number),"card"),N=m(Ye,{children:[S?a("span",{role:"status",children:"Working…"}):null,h?a("p",{role:"alert",className:"cs-error",children:h}):
null]});if(!l){let C=o.filter(B=>A.some(T=>T.number===B.number)&&(B.kind!=="offline"||n.error)),K=C.filter(B=>["opened","updated"].includes(B.kind)).at(-1),P=C.filter(B=>!["opened","updated","retired",
"adopted"].includes(B.kind)),U=o.filter(B=>["synced","patch","build","retired","adopted"].includes(B.kind)),M=K&&A.find(B=>B.number===K.number);return!S&&!h&&!n.draft&&!n.setup&&!n.pending&&!M&&!P.length&&
!U.length?null:m("div",{className:"cs-pr cs-b-her","aria-live":"polite",children:[N,M?E(M):null,P.slice(-4).map(B=>m("div",{className:"cs-pr-news",children:[m("b",{children:["#",B.number]})," ",B.text]},
B.id)),U.map(B=>B.kind==="patch"?a(j,{variant:"link",size:"sm",onClick:()=>{un(e,B.text,"Patch path copied.")},children:"Show patch in folder"},B.id):a("span",{children:B.text},B.id)),o.length&&(C.length||
U.length)?a(j,{size:"inline",variant:"link",disabled:S,onClick:()=>{v("ack")},children:"Mark read"}):null,n.pending&&!S&&!n.draft?m("strong",{role:"status",children:[n.awaitingConfirmation?"Awaiting G\
itHub confirmation":"Submission interrupted"," · ",n.pending]}):null,n.setup&&!S?a(nK,{ctx:e,act:v}):null,n.draft?a(tK,{draft:n.draft,act:v,waiting:S||i}):null]})}return m("div",{className:"cs-pr cs-\
share-body",children:[!n.pulls.length&&!c.data?.files?.length?a("h3",{children:"No pull requests"}):null,N,!A.length&&w.length?a(j,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v("refresh")},children:"\
Refresh"}):null,n.error?a("strong",{children:n.error}):null,A.length?m(Ye,{children:[m("div",{className:"cs-pr-line",children:[a(O,{name:"eye",size:14}),n.paused?"Paused":n.error?"Reconnecting…":"Wa\
tching",n.checked?" · "+By(n.checked*1e3):null,a(j,{size:"sm",variant:"ghost",disabled:S,onClick:()=>{v(n.paused?"resume":"pause")},children:n.paused?"Resume":"Pause"}),a(j,{size:"sm",variant:"ghost",
disabled:S,onClick:()=>{v("refresh")},children:"Refresh"})]}),m("h3",{children:["Open (",A.length,")"]}),A.map(E)]}):null,a(rK,{game:t,local:c},c.dataUpdatedAt),n.patch?a(j,{size:"sm",variant:"link",onClick:()=>{
un(e,n.patch.path,"Patch path copied.")},children:"Show patch in folder"}):null,k.length?m("details",{children:[m("summary",{children:["History (",k.length,")"]}),k.map(E)]},"merged"):null,w.length?m(
"details",{children:[m("summary",{children:["Closed (",w.length,")"]}),w.map(E)]},"closed"):null]})}s(Ry,"Contributions");function Py(e,t,n,r){let o=qe(),i=s(()=>{o.invalidateQueries({queryKey:[H,"con\
tributions",t.id]}),o.invalidateQueries({queryKey:[H,"contributionFiles",t.id]}),o.invalidateQueries({queryKey:[H,"contributionSetup"]})},"refresh"),l=!!(t?.id&&(t.install?.mode==="game+source"||t.imported&&
t.source)),[c,d]=R(null),u=l&&c===t.id,p=ve({queryKey:[H,"contributions",t?.id,n],queryFn:s(()=>ye(Ro,{id:t.id}),"queryFn"),enabled:l,refetchOnMount:"always",refetchInterval:l?5e3:!1}),f=ve({queryKey:[
H,"contributionFiles",t?.id,n],queryFn:s(()=>ye(Ro,{id:t.id,local:!0}),"queryFn"),enabled:u,refetchOnMount:"always",refetchOnWindowFocus:!1});_(()=>{l&&!r&&i()},[t?.id,n,r,l]);let h=p.data;if(!l||!h?.
ok)return{};let g=h.pulls.filter(v=>v.state==="open"),x=h.events.slice(h.events.findIndex(v=>v.id===h.ack)+1),y=x.some(v=>v.kind==="comment"&&g.some(A=>A.number===v.number)),b={game:t,ctx:e,data:h,unread:x,
busy:r||h.draft?.session&&h.draft.session!==n,refresh:i},S=t.id+":"+n;return{header:t.install?m(Ye,{children:[m(j,{size:"sm",variant:"ghost",onClick:()=>d(t.id),"aria-label":"Contributions",children:[
a(O,{name:"git-pull-request",size:14}),g.length?g.length+" open":h.pulls.some(v=>v.state==="merged")?"History":"Contributions",y||g.some(XC)||h.error?a("span",{className:"cs-pr-dot"}):null]}),a(vt,{open:u,
onOpenChange:v=>d(v?t.id:null),children:u?m(wt,{className:"cs-share-modal cs-share",bodyClassName:"cs-share-inner",overlayClassName:"cs-share-modal cs-share-overlay",children:[a(gt,{className:"cs-shar\
e-header",children:a(bt,{className:"cs-share-heading",children:"Contributions"})}),a(Ry,{...b,modal:!0,local:f},S)]}):null})]}):null,inline:a(Ry,{...b},S)}}s(Py,"useContributions");var Ty="buildDrafts",ai=new Map;function Nf(e,t,n){return JSON.stringify(t?[e.workspace,"chat",t]:[e.workspace,"game",n?.id,n?.gameIdentity])}s(Nf,"key");function _y(e){let t=Fe(e,Ty);return Array.isArray(
t)?t.filter(n=>typeof n?.key=="string"&&typeof n.text=="string"):[]}s(_y,"history");function Iy(e,t,n){if(!e.workspace||!t.persistent)return;let r=_y(e).filter(i=>i.key!==t.key&&i.key!==n),{text:o}=t.
value.get();o&&o.length<=32768&&r.unshift({key:t.key,text:o}),Me(e,Ty,r.slice(0,20))}s(Iy,"save");function Dy(e,t,n,r){let o=Nf(e,t,n),i=ai.get(o);i&&(ai.delete(o),i.key=Nf(e,r),i.persistent=!0,ai.set(
i.key,i),Iy(e,i,o))}s(Dy,"bindDraft");function oK(e,t,n){let r=Nf(e,t,n);if(!ai.has(r)){let o=!!(t||n?.gameIdentity),i=e.workspace&&o&&_y(e).find(l=>l.key===r);ai.set(r,{key:r,persistent:o,value:xe({text:i?.
text??"",attachments:[]})})}return ai.get(r)}s(oK,"messageDraft");function sK(e,t,n){let r=s(i=>{let l=t.value.get();t.value.set({...l,...i}),i.text!==void 0&&Iy(e,t)},"change"),o=s(i=>l=>r({[i]:typeof l==
"function"?l(t.value.get()[i]):l}),"setter");return{...n,setText:o("text"),setAttachments:o("attachments"),async submit(i){if(t.pending||t.value.get()!==n)return;t.pending=n;let l=s(()=>{t.value.get()===
n&&r({text:"",attachments:[]}),t.pending===n&&(t.pending=null)},"accepted");try{await i(n.text.trim(),n.attachments,void 0,{onAccepted:l})}finally{t.pending===n&&(t.pending=null)}}}}s(sK,"editMessage");
function Oy(e,t,n){let r=oK(e,t,n);return sK(e,r,re(r.value))}s(Oy,"useMessageDraft");var Rt=s(e=>String(e??"").split(/[\\/]/).filter(Boolean).pop()??"","baseName"),li=s(e=>typeof e=="string"&&(e.startsWith("/")||/^[a-zA-Z]:[\\/]/.test(e)||e.startsWith("file://")),"isAbsolute"),ci=s((e,t)=>e?
`${e.replace(/[\\/]+$/,"")}/${t.replace(/^\.?[\\/]+/,"")}`:null,"joinPath");function di({item:e,onRemove:t=null,disabled:n=!1}){let r=e.name||Rt(e.path);return m("span",{className:e.image?"cs-b-chip mention pic":"cs-b-chip mention",title:e.path,children:[e.image?a("img",{alt:"",
src:e.image}):"@",r,t?a("button",{"aria-label":`Remove ${r}`,className:"cs-b-x",disabled:n,onClick:s(()=>t(e),"onClick"),type:"button",children:a(O,{name:"close",size:10})}):null]})}s(di,"AttachmentCh\
ip");var ui=s(e=>typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e(),"later");var Gy=new Map([[14743759,0],[8831084,1],[3172432,2],[464929,3]]),Ly=new WeakMap;function xo(e,t){let n=t?t.join(","):"plain",r=Ly.get(e);if(r||(r=new Map,Ly.set(e,r)),r.has(n))return r.get(n);let o=document.
createElement("canvas");o.width=e.naturalWidth,o.height=e.naturalHeight;let i=o.getContext("2d");if(!i)return e;i.drawImage(e,0,0);try{let l=i.getImageData(0,0,o.width,o.height),c=l.data,d=t?.map(u=>parseInt(
String(u).replace("#",""),16));for(let u=0;u<c.length;u+=4){let p=c[u]<<16|c[u+1]<<8|c[u+2];if(p===6684416||c[u]<130&&c[u+1]>215&&c[u+2]<80)c[u+3]=0;else if(d&&Gy.has(p)){let f=d[Gy.get(p)];c[u]=f>>16&
255,c[u+1]=f>>8&255,c[u+2]=f&255}}i.putImageData(l,0,0)}catch{}return r.set(n,o),o}s(xo,"paintSheet");function Rf(e){return e<16?0:e/2-8}s(Rf,"spriteOriginX");function Mr(e,t,n,{width:r,height:o,left:i,
top:l,scale:c,flip:d=!1}){let u=Rf(r);for(let p of n??[]){let f=u+(Number(p.x)||0),h=Number(p.y)||0,g=!!p.flipX!==d,x=d?r-f-8:f,y=o-16-h;e.save(),e.translate(i+(x+(g?8:0))*c,l+(y+(p.flipY?16:0))*c),e.
scale(g?-1:1,p.flipY?-1:1),e.drawImage(t,Number(p.sliceX)||0,Number(p.sliceY)||0,8,16,0,0,8*c,16*c),e.restore()}}s(Mr,"drawSpriteFrame");function Qc(e){let t=e?.animations??[],n=s(r=>r.some(o=>o.length),
"filled");return t.map(r=>{if(n(r.frames))return{...r,flip:!1};if(e.flipLeft&&/left/i.test(r.name)){let o=t.find(i=>i.name===r.name.replace(/left/i,l=>l==="Left"?"Right":"right"));if(o&&n(o.frames))return{
...r,frames:o.frames,flip:!0}}return null}).filter(Boolean)}s(Qc,"spriteAnimations");function pi(e){let t=Number(e);return Number.isFinite(t)&&t>=0&&t<255?(t+1)*1e3/60:250}s(pi,"spriteFrameMs");function Oa({asset:e,onOpen:t,size:n="sm",fresh:r=!1}){let{state:o,asset:i}=eo(e.path,e.version);return o==="none"?null:o==="loading"?a("span",{"aria-hidden":!0,className:`cs-b-th ${n} loading`}):a("b\
utton",{"aria-label":`Look closer at ${i.name}`,className:`cs-b-th ${n}${r?" fresh":""}`,onClick:s(l=>{l.stopPropagation(),t?.(e,l.currentTarget)},"onClick"),title:`${i.name} · ${i.width}×${i.height}`,
type:"button",children:a(yo,{animate:n==="lg",loaded:i})})}s(Oa,"AssetThumb");function Mf(e,t){let[n,r]=R(0);return Gu(e,t,()=>r(o=>o+1),{reducedMotion:!0}),n}s(Mf,"useSpriteTick");function iK({loaded:e,
animate:t=!1}){let n=I(null),r=is(e.dataUrl,e),o=e.sprite,i=o.moving?.frames?.length>1?o.moving:null,l=t&&i?i.frames:null,c=Mf(!!l,pi(o.animSpeed)),d=l?l[c%l.length]:o.standing?.tiles,u=l?!!i.flip:!!o.
standing?.flip,p=o.canvasWidth??o.frameWidth??16,f=o.canvasHeight??o.frameHeight??16;return ce(()=>{let h=n.current,g=h?.getContext?.("2d");if(!g||!r)return;let x=4,y=p*x,b=f*x;h.width!==y&&(h.width=y),
h.height!==b&&(h.height=b),g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height);let S=xo(r,o.palette??null);d?.length?Mr(g,S,d,{flip:u,height:f,left:0,scale:x,top:0,width:p}):g.drawImage(S,0,0,
o.frameWidth??p,o.frameHeight??f,0,0,p*x,f*x)},[r,d,u,p,f,o.palette?.join(",")]),a("canvas",{"aria-hidden":!0,className:"cs-b-spr",ref:n,style:{aspectRatio:`${p} / ${f}`}})}s(iK,"SpriteImage");function yo({
loaded:e,animate:t=!1}){return e.sprite?a(iK,{animate:t,loaded:e}):a("img",{alt:"",draggable:!1,src:e.dataUrl})}s(yo,"SheetFrame");function fi({asset:e}){let{state:t,asset:n}=$t(e.path,e.version);return t===
"ok"?a(yo,{loaded:n}):null}s(fi,"AssetImage");function Fy({assets:e,onOpen:t,size:n="sm",freshFrom:r=null}){if(!e.length)return null;let o=e.slice(-6);return m("span",{className:"cs-b-strip",children:[
...o.map(i=>a(Oa,{asset:i,fresh:r!=null&&i.at!=null&&i.at>=r,onOpen:t,size:n},`${i.path}#${i.version}`)),e.length>o.length?a("span",{className:"cs-b-more",children:`+${e.length-o.length}`}):null]})}s(
Fy,"AssetStrip");var Bf=new WeakMap;function is(e,t=null){let[n,r]=R(()=>(t&&Bf.get(t))??null);return _(()=>{let o=(t&&Bf.get(t))??null;if(r(o),!e||o)return;let i=!0,l=document.createElement("img");return l.
onload=()=>{i&&(t&&Bf.set(t,l),r(l))},l.src=e,()=>{i=!1}},[e]),n}s(is,"useImage");function zy({image:e,frame:t,scale:n}){let r=I(null);return ce(()=>{let o=r.current;if(!o||!e||!t?.w||!t?.h)return;let i=o.
getContext?.("2d");if(!i)return;let l=t.w*n,c=t.h*n;o.width!==l&&(o.width=l),o.height!==c&&(o.height=c),i.imageSmoothingEnabled=!1,i.clearRect(0,0,o.width,o.height),i.drawImage(e,t.x,t.y,t.w,t.h,0,0,t.
w*n,t.h*n)},[e,t?.x,t?.y,t?.w,t?.h,n]),a("canvas",{ref:r})}s(zy,"FrameCanvas");var Jc={cover:"Game cover",sprite:"Sprite",background:"Background",ui:"Interface",frame:"Playtest frame",capture:"Capture",image:"Image"};var Uy=/(^|\s)@([^\s@]{0,40})$/;function jy({items:e,query:t,index:n,onPick:r,onHover:o}){return m("div",{className:"cs-b-mention",role:"listbox",children:[m("div",{className:"cs-b-mention-head",children:[
a("span",{className:"cs-eyebrow",children:"Assets"}),a("span",{className:"cs-faint",children:e===null?"Loading…":t?`matching “${t}”`:`${e.length} in this game`})]}),e&&e.length?e.map((i,l)=>m("b\
utton",{"aria-selected":l===n,className:"cs-b-mention-row",onClick:s(()=>r(i),"onClick"),onMouseDown:s(c=>c.preventDefault(),"onMouseDown"),onMouseEnter:s(()=>o(l),"onMouseEnter"),role:"option",type:"\
button",children:[a(aK,{asset:{path:i.path,version:`list:${i.modifiedAt}`}}),a("b",{children:i.name}),a("span",{className:"cs-faint",children:Jc[i.kind]??"Image"})]},i.path)):e?a("p",{className:"cs-sm\
all cs-faint",children:t?"No asset matches that.":`No pictures yet. They show up here as ${Re} draws them.`}):null]})}s(jy,"MentionPicker");function mi(e,t){let[n,r]=R(null);return _(()=>{if(!e){r(!1);
return}let o=!0;return ye(th,{game:e},2e4).then(i=>o&&r(i?.ok&&Array.isArray(i.assets)?i.assets:!1)).catch(()=>o&&r(!1)),()=>{o=!1}},[e,t]),n}s(mi,"useProjectAssets");function aK({asset:e}){let{state:t,
asset:n}=$t(e.path,e.version);return a("span",{"aria-hidden":!0,className:`cs-b-th sm${t==="loading"?" loading":""}`,children:t==="ok"?a(yo,{loaded:n}):null})}s(aK,"AssetTile");function Xc(e,t,n=""){let r=ao.get(),o=r[e];ao.set({...r,[e]:{seq:(o?.seq??0)+1,text:n,attach:t}})}s(Xc,"attachToBuild");function qy({busy:e,disabled:t,draftOnly:n=!1,awaitingModel:r=!1,placeholder:o,
onSend:i,onStop:l,stored:c=null,status:d=null,picker:u=null,game:p=null,ask:f=null,review:h=null,ctx:g,conversation:x}){let{text:y,setText:b,attachments:S,setAttachments:v,submit:A}=Oy(g,x,p),[k,w]=R(
null),[E,N]=R(0),C=re(ao)[c??""]??null,K=I(null),P=mi(k&&p?p.id:null,k?"open":"closed"),U=(k?.query??"").toLowerCase(),M=Array.isArray(P)?P.filter(D=>!U||String(D.name).toLowerCase().includes(U)||String(
D.file??"").toLowerCase().includes(U)).slice(0,8):P===!1?[]:null;_(()=>{C&&!C.used&&(ao.set({...ao.get(),[c??""]:{...C,used:!0}}),C.attach?.length&&v(D=>zp(D,C.attach)),C.text&&b(D=>D.trim()?`${D.trimEnd()}\

${C.text}`:C.text),ui(()=>K.current?.focus?.()))},[C?.seq,c]),ce(()=>{let D=K.current;D&&(D.style.height="auto",D.style.height=`${Math.min(D.scrollHeight,200)}px`)},[y]),ce(()=>{n&&w(null)},[n]);let B=s(
(D,q)=>{let $=p?Uy.exec(D.slice(0,q??D.length)):null;$?(w({start:(q??D.length)-$[2].length-1,query:$[2]}),N(0)):w(null)},"track"),T=s(D=>{if(!D||!k||t)return;let q=K.current,$=q?.selectionStart??y.length,
W=`${y.slice(0,k.start)}${y.slice($)}`.replace(/^\s+$/,"");b(W),v(ae=>zp(ae,[{path:D.path,name:D.name}])),w(null),ui(()=>{q?.focus?.(),q?.setSelectionRange?.(k.start,k.start)})},"choose"),G=s(()=>{let D=K.
current,q=D?.selectionStart??y.length,$=y.slice(0,q),W=$&&!/\s$/.test($)?" @":"@",ae=`${$}${W}${y.slice(q)}`;b(ae),w({start:q+W.length-1,query:""}),N(0),ui(()=>{D?.focus?.(),D?.setSelectionRange?.(q+W.
length,q+W.length)})},"openPicker"),L=s(async()=>{!y.trim()&&!S.length||t||r||(w(null),await A(i))},"send");return f?m("div",{className:"cs-b-comp asking",children:[d,f,e?a("div",{className:"cs-b-comp\
-row",children:[a("span",{className:"cs-grow"},"grow"),a(Ot,{label:`Stop ${Re}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"button",children:[a("i",{}),a("span",{className:"\
cs-sr",children:"Stop"})]})},"stop")]}):null]}):m("div",{className:"cs-b-comp",children:[d,h,k&&p&&!t?a(jy,{index:E,items:M,onHover:N,onPick:T,query:k.query}):null,S.length?a("div",{className:"cs-b-ch\
ips",children:S.map(D=>a(di,{item:D,disabled:t,onRemove:s(q=>v($=>$.filter(W=>Yn(W)!==Yn(q))),"onRemove")},Yn(D)))}):null,a("textarea",{"aria-label":"Message Hermes",disabled:t&&!n,onBlur:s(()=>w(null),
"onBlur"),onChange:s(D=>{b(D.target.value),t||B(D.target.value,D.target.selectionStart)},"onChange"),onKeyDown:s(D=>{if(!t&&k&&p){let q=M?.length??0;if(D.key==="Escape"){D.preventDefault(),w(null);return}
if(q&&(D.key==="ArrowDown"||D.key==="ArrowUp")){D.preventDefault(),N($=>($+(D.key==="ArrowDown"?1:q-1))%q);return}if(q&&(D.key==="Enter"||D.key==="Tab")&&!D.shiftKey){D.preventDefault(),T(M[Math.min(E,
q-1)]);return}}D.key==="Enter"&&!D.shiftKey&&!D.nativeEvent?.isComposing&&(D.preventDefault(),L())},"onKeyDown"),placeholder:o,ref:K,rows:1,value:y}),m("div",{className:"cs-b-comp-row",children:[p?a(Ot,
{label:"Point at a sprite, background or cover",children:a("span",{style:{display:"inline-flex"},children:m(j,{"aria-label":"Mention an asset",disabled:t,onClick:G,size:"sm",variant:"ghost",children:[
"@",a("span",{className:"cs-lbl",children:"Asset"})]})})}):null,u,a("span",{className:"cs-grow"}),e?a(Ot,{label:`Stop ${Re}`,children:m("button",{"aria-label":"Stop",className:"cs-b-stop",onClick:l,type:"\
button",children:[a("i",{}),a("span",{className:"cs-sr",children:"Stop"})]})}):null,a("button",{"aria-label":"Send",className:"cs-b-send",disabled:t||r||!y.trim()&&!S.length,onClick:L,type:"button",children:[
a(O,{name:"arrow-up",size:14},"icon"),a("span",{className:"cs-sr",children:"Send"},"label")]})]})]})}s(qy,"BuildComposer");var lK="Quicker replies. Uses more of your plan";function Wy({caps:e,shown:t,disabled:n,narrow:r,onEffort:o}){let i=lr(e),l=cr(e),c=l.find(([d])=>d===t.effort);return m("div",{className:"cs-b-mp-effor\
t",children:[m("div",{className:"cs-b-mp-ehead",children:[a("span",{children:"Effort"}),t.model?a("span",{className:"cs-b-mp-emodel",title:t.model,children:kt(t.model).name}):null]}),a("div",{"aria-la\
bel":"Effort",className:"cs-b-mp-levels",role:"radiogroup",children:l.map(([d,u,p],f)=>m("button",{...ha(l.map(([h])=>h),t.effort,f,h=>h!==t.effort&&o(h),n||i),"aria-checked":t.effort===d,disabled:n||
i,onClick:s(()=>d!==t.effort&&o(d),"onClick"),role:"radio",title:p,type:"button",children:[u,t.effort===d?a(O,{name:"check",size:12},"check"):null]},d))}),r?null:m("div",{className:"cs-b-mp-enote",children:i?
[a("b",{children:"Fixed"},"b"),"This model has a fixed effort"]:c?[a("b",{children:c[1]},"b"),c[2]]:[a("b",{children:"Default"},"b"),"The model’s own effort"]})]})}s(Wy,"EffortColumn");function $y({
speed:e,fast:t,held:n,narrow:r,disabled:o,onFast:i,onManage:l}){return m("div",{className:"cs-b-mp-bar",children:[e?a("div",{"aria-label":"Speed",className:"cs-b-seg cs-b-mp-speed",role:"radiogroup",children:[
["normal",!1,"Standard","Standard speed"],["fast",!0,[a(O,{name:"zap",size:11},"zap"),"Fast"],lK]].map(([c,d,u,p],f)=>a("button",{...ha(["normal","fast"],t?"fast":"normal",f,h=>h==="fast"!==t&&i(h==="\
fast"),o),"aria-checked":t===d,className:d?"cs-b-mp-fast":void 0,disabled:o,onClick:s(()=>d!==t&&i(d),"onClick"),role:"radio",title:p,type:"button",children:u},c))}):null,a("span",{className:"cs-grow"}),
n?a("span",{className:"cs-b-mp-held",children:r?"Switches after this turn":`Switches when ${Re} finishes this turn`}):m("button",{className:"cs-b-mp-manage",onClick:l,type:"button",children:[r?"Provid\
ers":"Manage providers",a(O,{name:"chevron-right",size:11},"go")]})]})}s($y,"SpeedBar");var cK=560,dK=500,uK=440;function pK(e){let t=0,n=window.innerWidth||1200,r=null;for(let o=e.parentElement;o&&o!==document.body;o=o.parentElement){let i=o.getBoundingClientRect();if(i.width>0&&getComputedStyle(
o).overflowX!=="visible"){t=Math.max(t,i.left),n=Math.min(n,i.right),r=o;break}}return{start:t,end:n,clip:r}}s(pK,"panelArea");function Hy({ctx:e,value:t,pending:n=null,waiting:r=!1,confirm:o=null,options:i,
onPick:l,onEffort:c,onFast:d,onConfirm:u,onCancelConfirm:p,disabled:f=!1,effortLocked:h=!1,up:g=!0,draft:x=!1}){let[y,b]=R(!1),[S,v]=Li(e),A=I(null),k=I(null),w=i?.data,E=fe(()=>zo(w),[w]),N=x?null:w,
C={model:n?.model??t?.model??N?.model??null,provider:n?.provider??t?.provider??N?.provider??null,effort:n?.effort??t?.effort??"",fast:n?.fast??t?.fast??!1},K=fe(()=>Wr(E),[E]),P=Wi(E,C.provider),U=P?.
slug??C.provider,M=!!(w&&C.provider&&!P&&Array.isArray(w.providers)),B=x&&!i?.isError&&!i?.isPending&&!C.model&&E.length>0,T=P?.capabilities?.[C.model]??null,G=Fi(E,S,P?.slug),L=!G.needle&&G.activeTab===
U&&$r(U,T),D=C.model?kt(C.model).name:"Default model",[q,$]=R(null),W=!!(q&&q.width<dK),ae=!!(q&&q.width<uK);ce(()=>{if(!y||!A.current?.getBoundingClientRect){$(null);return}let ne=s(()=>{if(!A.current)
return null;let he=A.current.getBoundingClientRect().left,{start:pe,end:F,clip:X}=pK(A.current),ie=Math.min(cK,F-pe-24),Be=Math.max(pe+12-he,Math.min(0,F-12-he-ie));return $(Ke=>Ke&&Ke.left===Be&&Ke.width===
ie?Ke:{left:Be,width:ie}),X},"measure"),Z=ne(),ee=Z?Nt(ne,Z):null;return window.addEventListener("resize",ne),()=>{ee?.(),window.removeEventListener("resize",ne)}},[y]),xr(y,A,()=>b(!1),{event:"moused\
own",capture:!1,target:document,preventEscape:!0}),_(()=>{y&&(G.openTab(null),ui(()=>k.current?.focus?.()))},[y]),_(()=>{o&&b(!0)},[o?.message]);let Y=s(ne=>{b(!1),!f&&(x||ne.model!==C.model||ne.provider!==
U)&&l(Bs(C.fast,ne),ne)},"choose"),V=s(()=>b(!1),"close");return m("div",{className:B?"cs-b-mp recover":"cs-b-mp",ref:A,children:[B&&m("span",{className:"cs-b-model-warning",children:[a(O,{name:"warni\
ng",size:14}),"Model unavailable"]}),m("button",{"aria-expanded":y,"aria-haspopup":"dialog",className:`cs-b-mp-chip${y?" open":""}${M?" warn":""}`,disabled:f,onClick:s(()=>{!y&&(i?.data||i?.isError)&&
!i.isFetching&&i.refetch?.({cancelRefetch:!1}),b(!y)},"onClick"),title:C.model?`${C.model} · ${P?.name??C.provider??""}`:"Model and effort",type:"button",children:B?["Choose model"]:[M?a(O,{name:"war\
ning",size:12}):a(cn,{className:"cs-b-mp-mark",letters:K.get(P?.slug)??bu(U),slug:U}),a("span",{className:"cs-b-mp-name",children:M?`${C.provider} is signed out`:D}),M?null:a("span",{className:"cs-b-m\
p-dot",children:"·"}),M?null:a("span",{className:"cs-b-mp-effortname",children:Oo(C.effort)}),!M&&C.fast?a("span",{"aria-label":"Fast mode",className:"cs-b-mp-bolt",role:"img",title:"Fast mode",children:a(
O,{name:"zap",size:11})}):null,r?a("span",{className:"cs-b-mp-next",title:`Switches when ${Re} finishes this turn`,children:"next message"}):null,a(O,{name:"chevron-down",size:11})]}),y?m("div",{"aria\
-label":"Model and effort",className:`cs-b-mp-pop${g?" up":""}${W?" narrow":""}${ae?" tiny":""}`,role:"dialog",style:q?{left:q.left,width:q.width}:void 0,children:[o?m("div",{className:"cs-b-mp-confir\
m",children:[a("span",{className:"cs-grow",children:o.message}),a(j,{onClick:u,size:"sm",children:"Use it"}),a(j,{onClick:p,size:"sm",variant:"ghost",children:"Cancel"})]}):null,m("div",{className:"cs\
-b-mp-body",children:[a(zi,{browse:G,failed:i?.isError,known:!!w,marks:K,narrow:W,onChoose:Y,onConnect:Rs(V),onStar:v,picked:s(ne=>ne.model===C.model&&ne.provider===U,"picked"),providers:E,search:k,stars:S,
starredEmpty:"Star a model with its ☆ to keep it here.",starredNote:"from every provider"}),a(Wy,{caps:T,disabled:f||h,narrow:W,onEffort:c,shown:C})]}),a($y,{disabled:f||!!o,fast:C.fast,held:r,narrow:W,
onFast:s(ne=>d(ne,{model:C.model,provider:C.provider}),"onFast"),onManage:Rs(V),speed:L})]}):null]})}s(Hy,"ModelPicker");function Yy({ctx:e,stored:t,chat:n,disabled:r}){let o=Fo(n?.runtime??null,!!n?.
runtime);return a(Hy,{ctx:e,confirm:n?.pickConfirm??null,disabled:r,pending:n?.pickConfirm?null:n?.heldPick??null,waiting:!!(n?.busy&&n?.heldPick),onCancelConfirm:s(()=>ix(t),"onCancelConfirm"),onConfirm:s(
()=>{Ar(t,{confirmed:!0})},"onConfirm"),onEffort:s(i=>{Cc(t,{effort:i})},"onEffort"),onFast:s(i=>{Cc(t,{fast:i})},"onFast"),onPick:s((i,l)=>{Cc(t,{...i,fastOk:$r(l.provider,l.caps)})},"onPick"),options:o,
value:n?.info??null})}s(Yy,"ChatModelPicker");function Pf({ctx:e,pick:t,onPick:n,options:r,up:o=!0,disabled:i=!1}){return a(Hy,{ctx:e,draft:!0,disabled:i,effortLocked:!$i(t,r),up:o,onEffort:s(l=>n({...t,
effort:l}),"onEffort"),onFast:s(l=>n({...t,fast:l}),"onFast"),onPick:s(l=>n({...t,...l}),"onPick"),options:r,value:t})}s(Pf,"DraftModelPicker");var Tf={build_report:null,game_contribute:["Checking contributions","Checked contributions"],game_info:["Writing the game card","Wrote the game card"],game_publish:["Preparing to share","Prepared to s\
hare"],plan_ask:null,plan_progress:null,plan_review:null,playtest:["Running the test plan","Ran the test plan"],present_game:["Handing you the game","Handed you the game"],studio_device_cli:["Setting \
up the Chromatic tools","Set up the Chromatic tools"]};var Vy=s(e=>String(e?.name??"a").replace(/^hermretro:/,"").replace(/[-_]/g," "),"guideName"),_f=s((e,t,n="a file")=>r=>{let o=Rt(r?.path??r?.file_path)||n;return[`${e} ${o}`,`${t} ${o}`]},"fileWords"),
fK={music:"music",sound:"sound","music sound":"music and sound"},mK=s(e=>{let t=[...new Set((Array.isArray(e?.assets)?e.assets:[e]).map(o=>o?.kind))].sort(),n=t.filter(o=>o==="music"||o==="sound"),r=n.
length===0?"art":n.length===t.length?fK[n.join(" ")]:"assets";return[`Adding ${r} to the game`,`Added ${r} to the game`]},"importWords"),hK={...Tf,project_create:["Creating the project","Created the p\
roject"],project_create_blank:["Creating the project","Created the project"],project_select:["Opening the project","Opened the project"],project_inspect:["Reading the project","Read the project"],project_inventory:[
"Listing what’s in the game","Listed what’s in the game"],project_discover:["Looking for the project","Found the project"],project_refresh:["Checking the project","Checked the project"],scene_create:[
"Adding a scene","Added a scene"],scene_update:["Editing a scene","Edited a scene"],scene_apply:["Editing the scene","Edited the scene"],scene_inspect:["Looking at a scene","Looked at a scene"],scene_delete:[
"Removing a scene","Removed a scene"],actor_create:["Adding a character","Added a character"],actor_update:["Editing a character","Edited a character"],actor_inspect:["Looking at a character","Looked \
at a character"],actor_delete:["Removing a character","Removed a character"],trigger_create:["Adding a trigger","Added a trigger"],trigger_update:["Editing a trigger","Edited a trigger"],trigger_inspect:[
"Looking at a trigger","Looked at a trigger"],trigger_delete:["Removing a trigger","Removed a trigger"],script_edit:["Writing a script","Wrote a script"],script_inspect:["Reading a script","Read a scr\
ipt"],script_transition:["Linking two scenes","Linked two scenes"],event_describe:["Looking up script events","Looked up script events"],dialogue_update:["Writing dialogue","Wrote dialogue"],dialogue_analyze:[
"Checking the dialogue fits","Checked the dialogue fits"],dialogue_preview:["Previewing dialogue","Previewed dialogue"],asset_import:mK,asset_inspect:["Inspecting the asset","Inspected the asset"],music_compose:[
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
e=>[`Reading the ${Vy(e)} guide`,`Read the ${Vy(e)} guide`],"skill_view"),terminal:["Running a command","Ran a command"],execute_code:["Running some code","Ran some code"],write_file:_f("Writing","Wro\
te"),patch:_f("Editing","Edited"),read_file:_f("Reading","Read"),search_files:["Searching the files","Searched the files"],vision_analyze:s(e=>{let t=Rt(e?.image_url)||"an image";return[`Looking at ${t}`,
`Looked at ${t}`]},"vision_analyze"),web_search:["Searching the web","Searched the web"],web_extract:["Reading a web page","Read a web page"],browser_exec:["Using the browser","Used the browser"],delegate_task:[
"Handing a task to a helper","A helper finished a task"],image_generate:["Generating an image","Generated an image"],desktop_preview:["Opening a preview","Opened a preview"],clarify:s(e=>{let t=Array.
isArray(e?.questions)?e.questions.length:1;return["Asking you",`Asked you ${t===1?"a question":`${t} questions`}`]},"clarify")},Qy=new Set(["tool_describe","tool_search","todo","memory","skill_manage",
"skills_list","session_search","tool_call","session_status"]);for(let[e,t]of Object.entries(Tf))t===null&&Qy.add(e);var If=new Set(["rom_build","web_build","web_preview","present_game"]),Df=/\.(png|gif|jpe?g|webp)$/i,
Tt=s(e=>String(e??"").replace(/^chromatic_/,""),"shortTool");function Zc(e=!1){let t=new Set;return n=>{let r=Tt(n.name);return Qy.has(r)||r==="clarify"&&e||t.has(n.failureId)?!1:(n.failureId&&t.add(n.
failureId),!0)}}s(Zc,"stepFilter");function Qt(e){let t=Tt(e.name),n=hK[t],r=typeof n=="function"?n(e.args??{}):n;if(e.state==="unknown")return[r?.[0]??"Building","Build outcome unknown"];if(r)return r;
let o=t.replace(/[_.]/g," ");return[`Using ${o}`,`Used ${o}`]}s(Qt,"stepWords");function Jy(e){if(e.state==="failed"&&e.info?.error)return e.info.error;if(e.progress?.message)return e.progress.message;
if(Tt(e.name)==="terminal"&&e.args?.command)return e.args.command.split(`
`)[0];let t=e.summary??e.preview??"";return typeof t=="string"?t:""}s(Jy,"stepDetail");function Xy(e,t){return typeof e!="string"||!Df.test(e)?null:li(e)?e.replace(/^file:\/\//,""):ci(t,e)}s(Xy,"image\
Path");function Zy(e,t){return e.state!=="done"||!Tt(e.name).startsWith("emulator_")?[]:(e.info?.images??[]).map(n=>Xy(n,t)).filter(n=>n&&Pr(n)==="Playtest frame")}s(Zy,"capturedFrames");function e0(e,t){
let n=[],r=s(o=>{let i=Xy(o,t);i&&!n.includes(i)&&n.push(i)},"add");r(e.image);for(let o of e.info?.images??[])r(o);r(e.args?.image_url),r(e.info?.assetPath??e.args?.assetPath);for(let o of e.info?.assetPaths??
[])r(o);return r(e.info?.outputPath??e.args?.outputPath),e.state==="failed"?[]:n}s(e0,"stepImages");function Pr(e){let t=String(e??"");return/[\\/]assets[\\/]sprites[\\/]/.test(t)?"Sprite":/[\\/]assets[\\/]backgrounds[\\/]/.
test(t)?"Background":/[\\/]assets[\\/](ui|fonts)[\\/]/.test(t)?"Interface":/[\\/](playtests|frames)[\\/]/.test(t)?"Playtest frame":"Image"}s(Pr,"assetKind");var gK=/^[ \t]*MEDIA:[ \t]*([`"']?)(.+?\.(?:png|gif|jpe?g|webp))\1[ \t]*$/gim;function t0(e,t){let n=[],r=0;for(let o of String(e??"").matchAll(gK)){let i=o[2].trim().replace(/^file:\/\//,""),l=li(i)?
i:ci(t,i);l&&(n.push({type:"text",text:e.slice(r,o.index)}),n.push({type:"image",path:l,line:o[0]}),r=o.index+o[0].length)}return n.push({type:"text",text:String(e??"").slice(r)}),n.filter(o=>o.type===
"image"||o.text.trim())}s(t0,"replySegments");function Ga(e,t){return e.flatMap(n=>t0(n.text,t).filter(r=>r.type==="image").map(r=>({path:r.path,version:`reply:${n.at??""}`,kind:Pr(r.path),step:"In th\
e reply",at:n.at??null})))}s(Ga,"replyAssets");function bK({asset:e,line:t,onOpen:n,featured:r}){let o=ul(),{state:i,code:l,asset:c}=eo(e.path,e.version);if(i==="none")return Mi?a(Mi,l==="OTHER_GAME"?
{media:!1,previewOnly:!0,text:t}:{text:t}):null;if(r)return null;if(i==="loading")return a("span",{"aria-hidden":!0,className:"cs-b-rchip loading"});let d=c.kind==="sprite"?"Sprite":c.kind==="backgrou\
nd"?"Background":/(^|[\\/])cover\.png$/i.test(e.path)?"Game cover":e.kind;return m("button",{"aria-label":`Look closer at ${c.name}`,className:"cs-b-rchip",id:o,onClick:s(u=>{u.stopPropagation(),n?.(e,
u.currentTarget)},"onClick"),title:`${c.name} · ${c.width}×${c.height}`,type:"button",children:[a("span",{className:"cs-b-th sm",children:a(yo,{loaded:c})}),m("span",{className:"cs-col",children:[a(
"b",{children:c.sprite?.name||c.name}),a("span",{children:`${d} · ${c.width}×${c.height}`})]})]})}s(bK,"ReplyImage");var Cn=jr(({item:e,root:t,onOpenAsset:n,featuredPaths:r})=>{let o=t0(e.text,t),i=Ga(
[e],t),l=[];return o.forEach((c,d)=>{if(c.type==="image"){let u=i.find(h=>h.path===c.path),p=a(bK,{asset:u,featured:r.includes(u.path),line:c.line,onOpen:n},`m${d}`),f=l[l.length-1];f?.images?f.images.
push(p):l.push({images:[p],key:`r${d}`})}else l.push(Mi?a(Mi,{text:c.text},`t${d}`):a("span",{children:c.text},`t${d}`))}),a("div",{className:"cs-b-agent",children:l.map(c=>c?.images?a("div",{className:"\
cs-b-rimgs",children:c.images},c.key):c)})},(e,t)=>e.item.text===t.item.text&&e.root===t.root&&e.onOpenAsset===t.onOpenAsset&&e.featuredPaths.length===t.featuredPaths.length&&e.featuredPaths.every((n,r)=>n===
t.featuredPaths[r]));var td=Bt(!1),hi=Bt({aside:null,tail:null}),ed=[["questions","Questions"],["brief","Brief"],["style","Style"],["art","Art"],["title","Title"],["cover","Cover"],["level","First level"],["levels","Level\
s"],["build","Build"]],vo=Object.fromEntries(ed),gi=["style","title","cover"],nd="Approved: ",xK=new RegExp(`^${nd}(${ed.slice(1,-1).map(([,e])=>e.toLowerCase()).join("|")})( \\(.*\\))?\\.( Skip the rest\
 of the reviews and build the game\\.)?$`),n0=s(e=>xK.test(e),"isApproval");function yK(e){if(e.building)return"build";let t=e.all.find(n=>!e.approved.includes(n));return t==="brief"&&e.shown!=="brief"?
"questions":t}s(yK,"planStep");var vK=s((e,t)=>e.cards[t]?.options?.[e.picked[t]]??null,"pickedOption");function r0({plan:e,work:t,onWork:n}){let r=ed.findIndex(([o])=>o===yK(e));return m("div",{className:"\
cs-b-pm-head",children:[a("span",{className:"cs-b-pm-tag",children:"Planning"}),a("ol",{"aria-label":"Planning steps",className:"cs-b-pm-track",children:ed.map(([o,i],l)=>m("li",{"aria-current":l===r?
"step":void 0,className:l<r?"done":l===r?"now":"",children:[l<r?a(O,{name:"check",size:10}):a("i",{}),i]},o))}),a("button",{"aria-pressed":t,className:"cs-b-pm-quiet",onClick:n,type:"button",children:t?
"Hide work":"Show work"})]})}s(r0,"PlanTrack");function wK(e){let t=new Map;for(let n of e)t.set(n.section,[...t.get(n.section)??[],n]);return[...t]}s(wK,"sections");function o0({plan:e}){let t=gi.map(
n=>[n,e.approved.includes(n)?vK(e,n):null]).filter(([,n])=>n?.image);return m("aside",{"aria-label":"The plan",className:"cs-b-pm-sheet",children:[a("h3",{children:"The plan"}),...wK(e.sheet).map(([n,
r])=>m("div",{className:"cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),...r.map((o,i)=>a("p",{className:o.by,children:o.text},i))]},n)),...t.map(([n,r])=>m("div",{className:"\
cs-b-pm-sec",children:[a("span",{className:"cs-b-pm-eyebrow",children:vo[n]}),a("img",{alt:r.name,src:r.image}),a("p",{className:"user",children:r.name})]},n)),m("div",{className:"cs-b-pm-key",children:[
a("span",{children:"From you"}),a("span",{children:`Decided by ${Re}`})]})]})}s(o0,"PlanSheet");function Tr(e,t=!1){let n=[],r=null;for(let o of e)o.kind==="user"&&!o.followup||!r||r.ended&&o.kind!=="end"?(r={key:`t${n.length}`,user:o.kind==="user"?o:null,items:o.kind==="user"?[]:[o],ended:!1},n.
push(r)):r.items.push(o),o.kind==="end"&&(r.ended=!0);return t&&(!r||r.ended)&&n.push({key:`t${n.length}`,user:null,items:[],ended:!1}),n}s(Tr,"deriveTurns");function La(e,t){let n=[],r=[],o=[],i=null,
l=null,c=null,d=[],u=Zc(e.items.some(E=>E.kind==="clarify"));for(let E of e.items)if((E.kind==="assistant"||E.kind==="thought")&&!E.held&&E.text.trim())n.push({type:E.kind==="thought"?"thought":"text",
item:E});else if(E.kind==="tools")for(let N of E.tools){let C=Tt(N.name),K=C==="build_report"&&N.state!=="failed"?N.info?.report??N.report:null;K&&(l=K,c=N.info?.reportedAt??N.finishedAt??N.startedAt??
null),If.has(C)&&d.push(N),u(N)&&n.push({type:"step",tool:N})}else E.kind==="clarify"||E.kind==="approval"?E.answered?n.push({type:"asked",item:E}):r.push(E):E.kind==="error"?o.push(E):E.kind==="end"&&
(i=E);let p=n.length;for(;i&&p>0&&n[p-1].type==="thought";)p--;let f=n.findIndex(E=>E.type!=="text"),h=f===-1||f>=p?p:f,g=Math.max(h,n.slice(0,p).findLastIndex(E=>E.type!=="text")+1),x=n.slice(0,h),y=n.
slice(g,p),b=[...n.slice(h,g),...n.slice(p)].map(E=>E.type==="text"?{type:"note",item:E.item}:E),S=b.filter(E=>E.type==="step").map(E=>E.tool),v=[],A=[];for(let E of S){let N=Zy(E,t),C=new Map;for(let K of e0(
E,t)){let P=v.findIndex(B=>B.path===K),U=AK.test(Tt(E.name))&&(P===-1||v[P].looked);P!==-1&&v.splice(P,1);let M={path:K,version:E.id,kind:Pr(K),step:Qt(E)[1],at:E.startedAt??null,looked:U};v.push(M),C.
set(K,M),!N.length&&!U&&M.kind==="Playtest frame"&&A.push(M)}for(let K of N)A.push(C.get(K))}let k=d[d.length-1]??null,w=[...S].reverse().find(E=>Tt(E.name)==="present_game"&&E.state==="done")??null;return{
intro:x.map(E=>E.item),outro:y.map(E=>E.item),replies:n.filter(E=>E.type==="text").map(E=>E.item),entries:b,steps:S,prompts:r,errors:o,end:i,assets:v,frames:A,built:d.some(E=>E.state==="done"),buildFailed:k?.
state==="failed"?k.info?.error??"The build failed.":null,buildState:Gf(Of(e)),report:l,reportAt:c,note:w?.info?.note??null,delivery:w?.args?.unfinished?null:w?.info?.delivery??null,unfinished:Qp(l?.unfinished,
w?.info?.unfinished),running:S.find(E=>E.state==="running")??null}}s(La,"turnParts");var kK=new Set(["rom_build","web_build"]);function Of(e){let t=null;for(let n of e.items)if(n.kind==="tools")for(let r of n.
tools)kK.has(Tt(r.name))&&["done","failed","unknown"].includes(r.state)&&(t=r);return t}s(Of,"lastCompile");function Gf(e){return e?e.state==="done"?"built":e.state:null}s(Gf,"compileState");function s0(e){
return Tt(e.name)==="rom_build"&&e.state!=="failed"&&!e.args?.sourcePath}s(s0,"isGameBuild");function rd(e){let t=[];return e.forEach((n,r)=>{let o=Of(n),i=Gf(o);if(!i)return;let l=null,c=null,d=null,
u=null;for(let h of n.items)if(h.kind==="end")d=h.at??d;else if(h.kind==="tools")for(let g of h.tools){Tt(g.name)==="build_report"&&g.state!=="failed"?l=g.info?.report??g.report??l:Tt(g.name)==="prese\
nt_game"&&g.state==="done"&&(c=g.info?.unfinished??null);for(let x of g.state==="failed"?[]:g.info?.images??[])Pr(x)==="Playtest frame"&&(u={path:x,version:g.id,kind:"Playtest frame"})}let p=String(n.
user?.text??"").trim(),f=n0(p)?"":p.split(`
`)[0];t.push({n:t.length+1,key:n.key,index:r,state:i,title:l?.title??(f?f.length>48?`${f.slice(0,47)}…`:f:`Build ${t.length+1}`),endAt:d,unfinished:!!Qp(l?.unfinished,c),buildRef:s0(o)?o.info?.buildRef??
null:null,resultCall:s0(o)?o.resultCall??null:null,thumb:u})}),t}s(rd,"buildHistory");function i0(e){let t=Gf(Of(e));return(t===null||t==="built")&&e.items.some(n=>n.kind==="tools"&&n.tools.some(r=>r.
state==="done"&&If.has(Tt(r.name))))}s(i0,"turnBuilt");var AK=/^(vision_analyze|read_file|search_files|browser_exec|.+_inspect|.+_analyze|graphics_analyze_scene)$/;function od(e,t){let n=e.assets.filter(
r=>!r.looked&&r.kind!=="Playtest frame");for(let r of Ga(e.replies,t))r.kind!=="Playtest frame"&&!n.some(o=>o.path===r.path)&&n.push(r);return n}s(od,"madeAssets");var SK={failed:"error",stopped:"debug-stop",unknown:"question"},EK=s((e,t)=>e.tool===t.tool&&e.named===t.named&&!e.assets.length&&!t.assets.length,"sameStep"),as=jr(s(function({tool:t,assets:n,onOpenAsset:r,
freshFrom:o,named:i=!1}){let[l,c]=Qt(t),d=t.state==="running",u=Jy(t),p=typeof t.progress?.percent=="number"?Math.max(0,Math.min(100,t.progress.percent)):null;return m("div",{className:"cs-b-tool","da\
ta-state":t.state,children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:d?a("i",{className:"cs-b-spin"}):a(O,{name:SK[t.state]??"check",size:12})}),a("span",{
className:d?"cs-b-tool-name cs-b-shimmer":"cs-b-tool-name",children:d?l:t.state==="failed"?`${l} failed`:c}),i?a("code",{className:"cs-b-tool-id",children:Tt(t.name)}):null,u?a("span",{className:"cs-b\
-tool-detail",title:u,children:u}):null,n.length?a(Fy,{assets:n,freshFrom:o,onOpen:r,size:"xs"}):null,a("span",{className:"cs-grow"}),d?null:typeof t.duration=="number"&&t.duration>=1?a("span",{className:"\
cs-b-dur",children:_s(t.duration*1e3)}):null]}),p!=null&&d?a("div",{className:"cs-b-bar",children:a("i",{style:{width:`${p}%`}})}):null]})},"StepRow"),EK);var CK=[];function a0(e,t){let n=[],r=Zc(),o=[],i=s(()=>{o.length&&(n.push(a("div",{className:"cs-b-hp-steps",children:o.map(l=>a(as,{assets:CK,tool:l},l.id))},`s${n.length}`)),o=[])},"endRun");for(let l of e)
l.kind==="assistant"?(i(),n.push(a(Cn,{featuredPaths:[],item:l,onOpenAsset:null,root:t},`a${n.length}`))):l.kind==="tools"&&o.push(...l.tools.filter(r));return i(),n}s(a0,"workBlocks");var KK=s(e=>e.name===uo&&(!e.args?.action||e.args.action==="spawn"),"spawns"),c0=s(e=>e.items.flatMap(t=>t.kind==="tools"?t.tools.filter(KK):[]),"spawnSteps"),sd=s(e=>String(e??"").replace(/\s+/g," ").
trim(),"plain"),l0=s((e,t)=>!!sd(e)&&sd(e).slice(0,400)===sd(t).slice(0,400),"sameGoal");function d0(e,t,n,{found:r=null,task:o=null,result:i=null,id:l=null,origin:c=null,tool:d={}}){let u=r&&r.status!==
"working"?r.status:o?.status??i?.status??(r||d.state==="running"?"working":"unknown");return{key:e,index:t,origin:c,id:r?.id??l,title:sd(n||r?.goal).split(/(?<=[.!?])\s/)[0]||`Helper ${t+1}`,goal:r?.goal||
n,model:r?.model??i?.model??null,status:u,activity:u==="working"?r?.activity??null:null,summary:r?.summary??o?.summary??i?.summary??null,tail:r?.tail??[],startedAt:r?.startedAt??d.startedAt??null,endedAt:r?.
endedAt??null,duration:r?.duration??o?.duration??i?.duration??null,waited:d.state==="running",live:!!r,noticed:!!o}}s(d0,"helperOf");function NK(e,{live:t,claimed:n,named:r,notices:o}){let i=e.info?.helpers??
null,l=new Set([i?.delegationId,...i?.units.map(g=>g.delegationId)??[]].filter(Boolean)),c=e.args?.goals?.length?e.args.goals:e.args?.goal?[e.args.goal]:i?.goals??[],d=Math.max(c.length,i?.results.length??
0,i?.subagentIds.length??0),u=i?.delegationId??null,p=e.gatewayId??e.id,f=[];for(let g=0;g<d;g++){let x=i?.refused.find(E=>E.index===g)??null,y=i?.results.find(E=>E.index===g)??x,b=i?.subagentIds[g]??
y?.subagentId??null,S=c[g]??"",v=s(E=>b?E.id===b:!r.has(E.id)&&(l.size?l.has(E.delegationId)&&(E.taskIndex==null?l0(E.goal,S):E.taskIndex===g):(E.taskIndex==null||E.taskIndex===g)&&l0(E.goal,S)),"matc\
hes"),A=x?null:t.find(E=>!n.has(E.id)&&v(E))??null;A&&n.add(A.id);let k=i?bc(o,i,g):null,w={delegationId:u,callId:p,index:g,goal:S};f.push(d0(`${e.id}:${g}`,g,S,{found:A,task:k,result:y,id:b,origin:w,
tool:e}))}return(!!i||f.some(g=>g.live||g.noticed))&&f.length?{stepId:e.id,ids:l,delegation:i,helpers:f}:null}s(NK,"spawnHelpers");function RK(e,t){let n=e.find(o=>o.ids.has(t.delegationId)),r=t.tasks[0]?.
index??n?.delegation?.units.find(o=>o.delegationId===t.delegationId)?.indexes[0]??0;return n?.helpers.find(o=>o.index===r)??null}s(RK,"noticedHelper");function BK(e){let t=e.flatMap(c0).flatMap(n=>{let r=n.
info?.helpers;return r?[...r.subagentIds,...r.results.map(o=>o.subagentId)]:[]});return new Set(t.filter(Boolean))}s(BK,"namedIds");function id(e,t={}){let n=Object.values(t??{}).filter(d=>!d.parentId||
!t[d.parentId]),r={live:n,claimed:new Set,named:BK(e),notices:gc(e.map(d=>d.user).filter(Boolean))},o=new Map;for(let d of[...e].reverse()){let u=c0(d).reverse().map(p=>NK(p,r)).filter(Boolean).reverse();
u.length&&o.set(d.key,u)}let i=[...o.values()].flat(),l=n.filter(d=>!r.claimed.has(d.id)).map((d,u)=>d0(`stray:${d.id}`,u,d.goal,{found:d})),c=new Map;for(let d of e){let u=o.get(d.key)??[],p=[...u.flatMap(
h=>h.helpers),...d===e.at(-1)?l:[]],f=d.user?.notice?{...d.user.notice,helper:RK(i,d.user.notice)}:null;(p.length||f)&&c.set(d.key,{key:d.key,helpers:p,stepIds:u.map(h=>h.stepId),notice:f})}return c}s(
id,"helperGroups");var MK=s((e,t)=>e.index===t.index&&e.goal===t.goal&&(e.delegationId&&t.delegationId?e.delegationId===t.delegationId:e.callId===t.callId),"sameOrigin");function ad(e,t){let n=[...e.values()].
flatMap(o=>o.helpers);if(t?.id)return n.find(o=>o.id===t.id)??null;let r=t?.origin?n.filter(o=>o.origin&&MK(o.origin,t.origin)):[];return r.length===1?r[0]:null}s(ad,"findHelper");function u0(e,t){let n=new Set(
t);if(!n.size)return e;let r=e.entries.filter(i=>i.type!=="step"||!n.has(i.tool.id)),o=e.steps.filter(i=>!n.has(i.id));return{...e,entries:r,steps:o,running:o.find(i=>i.state==="running")??null}}s(u0,
"withoutHelperSteps");var PK=[[/^(gpt|o\d|codex|chatgpt)/,"openai-api"],[/^claude/,"anthropic"],[/^gemini/,"gemini"],[/^grok/,"xai"],[/^qwen/,"qwen-oauth"],[/^deepseek/,"deepseek"],[/^kimi/,"kimi-coding"],[/^glm/,"zai"],[/^minimax/,
"minimax"],[/^llama/,"meta"]];function TK(e,t,n){let r=String(e??"").trim();if(!r)return null;if(t?.provider&&r===t.model)return t.provider;let o=(n??[]).filter(l=>l?.authenticated!==!1&&Array.isArray(
l?.models)&&l.models.includes(r));if(o.length===1)return o[0].slug??null;let i=r.split("/").pop().toLowerCase();return PK.find(([l])=>l.test(i))?.[1]??null}s(TK,"helperProvider");var _K=s(()=>null,"NO\
NE"),Fa=Bt(_K);function ld(e){let n=Fo(e?.runtime??null,!!e?.runtime)?.data?.providers,r=e?.info?.model??null,o=e?.info?.provider??null;return fe(()=>{let i={model:r,provider:o};return l=>TK(l,i,Array.
isArray(n)?n:[])},[r,o,n])}s(ld,"useHelperProviders");var p0=s(e=>tt(Fa)(e),"useHelperProvider");var cd={working:"Working",done:"Finished",failed:"Failed",stopped:"Stopped"};function f0({name:e,text:t},n){let r=Qt({name:e,args:{path:t,image_url:t,name:t},state:n?"running":"done"})[n?0:1];return t&&
!r.includes(Rt(t))?`${r} · ${t}`:r}s(f0,"toolLine");function m0(e){if(e.status!=="working")return e.summary??"";let t=e.activity;return t?.name?f0(t,!t.done):t?.text??""}s(m0,"helperLine");function h0(e){
let t=e.status==="working"&&!!e.activity?.name&&!e.activity.done;return e.tail.map((n,r)=>f0(n,t&&r===e.tail.length-1))}s(h0,"helperTail");function wo(e,t){return typeof e.duration=="number"?e.duration*
1e3:e.startedAt?e.endedAt?e.endedAt-e.startedAt:e.status==="working"?t-e.startedAt:null:null}s(wo,"helperElapsed");function g0(e,t){let n=e.map(l=>l.startedAt).filter(Boolean),r=e.map(l=>wo(l,t)).filter(
l=>l!=null);if(!n.length)return r.length?Math.max(...r):null;let o=Math.min(...n),i=e.map(l=>l.startedAt&&wo(l,t)!=null?l.startedAt+wo(l,t):null).filter(Boolean);return i.length?Math.max(...i)-o:null}
s(g0,"groupElapsed");var bi=s(e=>e==null?"":_s(e),"elapsedWords");function za({status:e,model:t=null}){let n=p0(t);return m("span",{"aria-hidden":!0,className:"cs-b-hp-av",children:[a(cn,{className:"cs-b-hp-logo",slug:n,fallback:a(O,{name:"hubot",size:13})}),a("i",{
className:"cs-b-hp-dot","data-status":e})]})}s(za,"HelperAvatar");function IK({helper:e,now:t}){let n=wo(e,t),r=h0(e),o=[e.model?["Model",kt(e.model).name]:null,n!=null?[e.status==="working"?"Running":
"Took",bi(n)]:null].filter(Boolean);return m("div",{className:"cs-b-hp-card",role:"tooltip",children:[a("span",{className:"cs-b-hp-title",children:e.title}),o.length?a("dl",{children:o.flatMap(([i,l])=>[
a("dt",{children:i},`t${i}`),a("dd",{children:l},`d${i}`)])}):null,r.length?a("pre",{children:r.join(`
`)}):null]})}s(IK,"HelperCard");function b0({helper:e,now:t,selected:n=!1,onOpen:r=null,card:o=!0,title:i=e.title,line:l=m0(e),time:c=null}){let[d,u]=R(!1),p=cd[e.status];return m("div",{className:"cs\
-b-hp-item",onMouseEnter:s(()=>u(!0),"onMouseEnter"),onMouseLeave:s(()=>u(!1),"onMouseLeave"),children:[m("button",{"aria-pressed":n,className:"cs-b-hp-row",onBlur:s(()=>u(!1),"onBlur"),disabled:!r,onClick:r??
void 0,onFocus:s(()=>u(!0),"onFocus"),type:"button",children:[a(za,{model:e.model,status:e.status}),m("span",{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:i}),l?a("s\
pan",{className:"cs-b-hp-line",children:l}):null]}),p?a("span",{className:"cs-b-hp-word","data-status":e.status,children:p}):null,a("span",{className:"cs-b-hp-time",children:c??bi(wo(e,t))}),a("span",
{className:"cs-b-hp-chev",children:a(O,{name:"chevron-right",size:12})})]}),d&&o?a(IK,{helper:e,now:t}):null]})}s(b0,"HelperRow");function DK({helpers:e}){let t=s(o=>e.filter(i=>i.status===o).length,"\
count"),n=t("working"),r=[[t("done"),"finished"],[t("failed"),"failed"],[t("stopped"),"stopped"]].filter(([o])=>o).map(([o,i])=>`${o} ${i}`).join(" · ");return a("span",{className:"cs-b-hp-sum",children:n?
m("span",{children:[a("b",{children:`${n} working`}),r?` · ${r}`:""]}):r})}s(DK,"Summary");function x0({helpers:e,stored:t,picked:n=null}){let[r,o]=R(!1),i=e.some(d=>d.status==="working"),l=Bn(i),c=e.
map(d=>a(b0,{helper:d,now:l,onOpen:s(()=>Wp(t,d),"onOpen"),selected:d===n},d.key));return m("div",{className:"cs-b-hp-group","data-settled":i?void 0:"true",children:e.length===1?c:[m("button",{"aria-e\
xpanded":r,className:"cs-b-hp-head",onClick:s(()=>o(!r),"onClick"),type:"button",children:[a("span",{className:"cs-b-hp-stack",children:e.map(d=>a(za,{model:d.model,status:d.status},d.key))}),m("span",
{className:"cs-b-hp-main",children:[a("span",{className:"cs-b-hp-title",children:`${e.length} helpers`}),a(DK,{helpers:e})]}),a("span",{className:"cs-b-hp-time",children:bi(g0(e,l))}),a("span",{className:"\
cs-b-hp-chev",children:a(O,{name:r?"chevron-up":"chevron-down",size:12})})]},"head"),...r?c:[]]})}s(x0,"HelperGroup");function y0({notice:e,at:t,stored:n}){let o=`${e.count>1?"Helpers finished":"Helpe\
r finished"}${e.title?`: ${e.title}`:""}`;return a("div",{className:"cs-b-hp-group cs-b-hp-notice",children:a(b0,{card:!1,helper:{model:e.helper?.model??null,status:e.outcome,title:o,tail:[]},line:e.line??
"",now:0,onOpen:e.helper&&n?()=>Wp(n,e.helper):null,time:Is(t),title:o})})}s(y0,"HelperNotice");function v0({helpers:e,stored:t}){let[n,r]=R(!1),o=e.map(l=>l.id).filter(Boolean),i=s(async()=>{r(!0);try{
await Kc(t,o)}finally{r(!1)}},"stop");return m("div",{className:"cs-b-hp-wait",children:[a("i",{className:"cs-b-spin"}),a("span",{children:`Waiting on ${e.length} ${e.length===1?"helper":"helpers"}`}),
o.length?a(j,{disabled:n,onClick:s(()=>{i()},"onClick"),size:"sm",variant:"outline",children:"Stop"}):null]})}s(v0,"HelperWaiting");var w0="buildHelperWidth",dd=320,E0=420,k0=16,A0=s(e=>Number.isInteger(e)&&e>=dd?e:null,"saved"),S0=s((e,t)=>Math.round(Math.max(dd,Math.min(e,t-E0))),"fitWidth");function C0(e){let[t,n]=R(()=>A0(Fe(e,
w0))),r=Ge((o,i=!0)=>{let l=A0(o);n(l),i&&Me(e,w0,l)},[]);return[t,r]}s(C0,"useHelperWidth");var K0=s(e=>e?{"--cs-hp-w":`${e}px`}:void 0,"widthStyle");function OK(e){let[t,n]=R({now:null,max:null});return ce(
()=>{let r=e.current,o=r?.parentElement,i=r?.closest(".cs-b");if(!o||!i)return;let l=s(()=>{let c=Math.round(o.getBoundingClientRect().width),d=Math.max(dd,i.clientWidth-E0);n(u=>u.now===c&&u.max===d?
u:{now:c,max:d})},"read");return l(),Nt(l,o,i)},[]),t}s(OK,"useBounds");function N0({width:e,onWidth:t}){let n=I(null),r=I(null),[o,i]=R(!1),l=OK(n),c=s(()=>{let u=r.current;u?.last&&u.last!==u.width?
t(u.last,!0):u?.last&&t(u.saved,!1),r.current=null,i(!1)},"end"),d=s(u=>({room:u.closest(".cs-b")?.clientWidth??window.innerWidth,width:Math.round(u.parentElement.getBoundingClientRect().width)}),"mea\
sure");return a("div",{"aria-label":"Resize","aria-orientation":"vertical","aria-valuemax":l.max??void 0,"aria-valuemin":dd,"aria-valuenow":l.now??void 0,className:"cs-b-hp-edge","data-dragging":o?"tr\
ue":void 0,ref:n,role:"separator",tabIndex:0,onDoubleClick:s(()=>t(null),"onDoubleClick"),onKeyDown:s(u=>{let p=u.key==="ArrowLeft"?k0:u.key==="ArrowRight"?-k0:0;if(p&&!r.current){u.preventDefault();let{
room:f,width:h}=d(u.currentTarget),g=S0(h+p,f);g!==h&&t(g)}},"onKeyDown"),onPointerDown:s(u=>{u.button===0&&(u.preventDefault(),u.currentTarget.setPointerCapture?.(u.pointerId),r.current={x:u.clientX,
...d(u.currentTarget),saved:e,last:null},i(!0))},"onPointerDown"),onPointerMove:s(u=>{let p=r.current;p&&(p.last=S0(p.width+p.x-u.clientX,p.room),t(p.last===p.width?p.saved:p.last,!1))},"onPointerMove"),
onPointerUp:c,onPointerCancel:c})}s(N0,"PanelEdge");var GK=2500,LK=10;function FK(e,t,n,r){let[o,i]=R([]);return _(()=>{if(!n)return;let l=!1,c=null,d=null,u=[],p=s(async()=>{let f=!0;try{for(let h=0;h<LK;h++){let g=await lx(e,n,d);if(l)return;if(g&&typeof g.
available!="boolean"){f=!1;break}if(!g?.available||(u=g.reset?[...g.rows??[]]:[...u,...g.rows??[]],d=g.next_cursor??d,i(u),!g.rows?.length))break}}catch(h){f=!Ee(h).notLoaded}!l&&r&&f&&(c=setTimeout(p,
GK))},"pull");return p(),()=>{l=!0,clearTimeout(c)}},[e,t,n,r]),o}s(FK,"useHelperTranscript");function R0({chat:e,stored:t,picked:n,width:r,onWidth:o}){let i=tt(pn),l=e?.items,c=e?.helpers,d=fe(()=>Tr(
l??[]),[l]),u=fe(()=>ad(id(d,c),n),[d,c,n]),p=u?.status==="working",f=Bn(p),h=ld(e),g=FK(t,e?.runtime??null,u?.id??null,p),x=fe(()=>Sr(g,p).filter(A=>A.kind!=="user"),[g,p]),y=I(null),b=I(!0);if(ce(()=>{
b.current&&y.current&&(y.current.scrollTop=y.current.scrollHeight)},[x]),_(()=>{u||vc()},[u]),!u)return null;let S=cd[u.status],v=bi(wo(u,f));return a(Fa.Provider,{value:h,children:m("aside",{"aria-la\
bel":u.title,className:"cs-b-hp-panel",children:[a(N0,{onWidth:o,width:r}),m("div",{className:"cs-b-hp-panel-head",children:[a(za,{model:u.model,status:u.status}),m("span",{className:"cs-b-hp-main",children:[
a("span",{className:"cs-b-hp-title",children:u.title}),a("span",{className:"cs-b-hp-line",children:u.model?`Helper · ${kt(u.model).name}`:"Helper"})]}),S?a("span",{className:"cs-b-hp-word","data-stat\
us":u.status,children:S}):null,a("button",{"aria-label":"Close",className:"cs-b-hp-x",onClick:vc,type:"button",children:a(O,{name:"close",size:14})})]}),m("div",{className:"cs-b-hp-panel-body",onScroll:s(
A=>{let k=A.currentTarget;b.current=k.scrollHeight-k.scrollTop-k.clientHeight<48},"onScroll"),ref:y,children:[u.goal?m("div",{className:"cs-b-hp-task",children:[a("b",{children:"Task"}),u.goal]}):null,
...a0(x,i),!p&&u.summary&&!x.some(A=>A.kind==="assistant")?a(Cn,{featuredPaths:[],item:{text:u.summary},onOpenAsset:null,root:i},"summary"):null]}),m("div",{className:"cs-b-hp-panel-foot",children:[p?
a("i",{className:"cs-b-spin"}):a(za,{model:u.model,status:u.status}),a("span",{children:[S,v].filter(Boolean).join(" · ")}),a("span",{className:"cs-grow"}),p&&u.id?a(j,{onClick:s(()=>{Kc(t,[u.id])},"\
onClick"),size:"sm",variant:"outline",children:"Stop"}):null,a(j,{onClick:vc,size:"sm",variant:"outline",children:"Back to chat"})]})]})})}s(R0,"HelperPanel");function ud(e,t){let n=tt(pn),[r,o]=R(null);return _(()=>{if(!e){o(null);return}let i=!0;return ye(Zm,{path:e,root:n},2e4).then(l=>i&&o(l?.ok?{path:e,root:n,refresh:t,answer:l}:null)).catch(()=>i&&o(null)),
()=>{i=!1}},[e,n,t]),r&&r.path===e&&r.root===n&&r.refresh===t?r.answer:null}s(ud,"useAssetInfo");function B0(e,t){let n=tt(pn),r=lp(),[o,i]=R({}),l=e.join(`
`);return _(()=>{let c=!0;i({});let d=e.map(u=>ap(u,t,n,({asset:p})=>{if(!p)return;let f=document.createElement("img");f.onload=()=>c&&i(h=>({...h,[u]:f})),f.src=p.dataUrl}));return()=>{c=!1;for(let u of d)
u()}},[l,t,n,r]),o}s(B0,"useImages");var Lf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],zK=["Right","Left","Up","Down"],UK=/^(.*?)\s*\b(right|left|up|down)$/i,pd=s(e=>({key:e.path,path:e.path,version:`list:${e.
modifiedAt}`,name:e.name,kind:e.kind}),"projectPiece");function M0(e,t,n,r){let o=new Map(e.map(d=>[d.path,d.version])).set(t.path,t.version),i=s(d=>({...d,version:r.has(d.path)?null:o.has(d.path)?o.get(
d.path):d.version}),"fresh"),l=(n||[]).filter(d=>Lf.some(([u])=>u===d.kind)).map(d=>i(pd(d)));return[["This turn",[...o.keys()].filter(d=>!l.some(u=>u.path===d)).map(d=>i({key:`turn:${d}`,path:d}))],...Lf.
map(([d,u])=>[u,l.filter(p=>p.kind===d)])].filter(([,d])=>d.length)}s(M0,"pieceSections");function fd(e){let t=[];for(let n of e){let r=n.name.match(UK),o=r?r[1]:n.name,i=r?`${r[2][0].toUpperCase()}${r[2].
slice(1).toLowerCase()}`:"",l=t.find(c=>c.name===o);l||(l={name:o,byDirection:{}},t.push(l)),l.byDirection[i]=n}return t}s(fd,"spriteStates");var md=s(e=>zK.filter(t=>e?.byDirection[t]),"stateDirectio\
ns"),xi=s((e,t)=>e?.byDirection[t]??Object.values(e?.byDirection??{})[0]??null,"stateAnimation");function P0(e){let t=s(r=>Object.values(r.byDirection).some(o=>o.frames.length>1),"moving"),n=e.findIndex(
r=>/walk|run|moving/i.test(r.name)&&t(r));return n===-1?Math.max(0,e.findIndex(t)):n}s(P0,"livelyState");var T0=s(e=>Lf.find(([t])=>t===e)?.[1]??null,"sectionName");function _0(e,t){let n=t?.versions?.
find(r=>r.current);return!e||e.earlier||!n?!1:n.id===e.versionId?!0:/^\d+$/.test(n.id)&&/^\d+$/.test(e.versionId??"")&&BigInt(e.versionId)>BigInt(n.id)}s(_0,"isCurrent");var ls=Bt(()=>{}),I0=[1,2,3,4,6,8,12,16],hd=s(e=>I0.find(t=>t>e)??16,"zoomIn"),gd=s(e=>[...I0].reverse().find(t=>t<e)??1,"zoomOut");function D0(e){let[t,n]=R({width:0,height:0});return ce(()=>{let r=e.
current;if(!r)return;let o=s(()=>n({width:r.clientWidth,height:r.clientHeight}),"measure");return o(),Nt(o,r)},[]),t}s(D0,"useBoxSize");function O0(e,t,n,r=48){if(!e.width||!e.height||!t||!n)return 1;
let o=Math.min((e.width-r)/t,(e.height-r)/n);return o>=1?Math.min(16,Math.floor(o)):Math.max(.1,o)}s(O0,"fitScale");function G0({image:e,scale:t}){let n=e.naturalWidth,r=e.naturalHeight;return a("div",
{className:"cs-v-canvas",style:{height:`${r*t}px`,width:`${n*t}px`},children:a(zy,{frame:{x:0,y:0,w:n,h:r},image:e,scale:t})})}s(G0,"ImageStage");function yi({image:e,sprite:t,tiles:n,flip:r,scale:o,colors:i,
under:l=null}){let c=I(null),d=t?.canvasWidth??16,u=t?.canvasHeight??16;return ce(()=>{let p=c.current,f=p?.getContext?.("2d");if(!f||!e)return;let h=d*o,g=u*o;p.width!==h&&(p.width=h),p.height!==g&&(p.
height=g),f.imageSmoothingEnabled=!1,f.clearRect(0,0,p.width,p.height);let x=xo(e,i);l&&(f.globalAlpha=.28,Mr(f,x,l,{flip:r,height:u,left:0,scale:o,top:0,width:d}),f.globalAlpha=1),Mr(f,x,n,{flip:r,height:u,
left:0,scale:o,top:0,width:d})},[e,n,l,r,o,i?.join(","),d,u]),a("canvas",{className:"cs-v-px",ref:c})}s(yi,"SpriteFrameCanvas");function jK({scale:e,setZoom:t}){return m("div",{className:"cs-v-float b\
r cs-v-seg",children:[a("button",{"aria-label":"Zoom out",className:"cs-v-b",onClick:s(()=>t(gd(e)),"onClick"),type:"button",children:"−"}),a("button",{className:"cs-v-b wide",onClick:s(()=>t("fit"),
"onClick"),title:"Fit",type:"button",children:`${Math.round(e*10)/10}×`}),a("button",{"aria-label":"Zoom in",className:"cs-v-b",onClick:s(()=>t(hd(e)),"onClick"),type:"button",children:"+"})]})}s(jK,
"ZoomControl");function L0({children:e,dark:t,frameTag:n,onStep:r,scale:o,setZoom:i,stageRef:l,working:c,zoomable:d}){let u=I(null);return _(()=>{let p=l.current;if(!p||!d)return;let f=s(h=>{h.preventDefault(),
i(h.deltaY<0?hd(o):gd(o))},"onWheel");return p.addEventListener("wheel",f,{passive:!1}),()=>p.removeEventListener("wheel",f)},[d,o]),m("div",{className:`cs-v-stage${t?" dark":""}`,children:[a("div",{className:"\
cs-v-scroll",onPointerDown:s(p=>{let f=l.current;p.button!==0||!f||f.scrollWidth<=f.clientWidth&&f.scrollHeight<=f.clientHeight||(u.current={x:p.clientX,y:p.clientY,left:f.scrollLeft,top:f.scrollTop},
f.setPointerCapture?.(p.pointerId))},"onPointerDown"),onPointerMove:s(p=>{let f=l.current;u.current&&f&&(f.scrollLeft=u.current.left-(p.clientX-u.current.x),f.scrollTop=u.current.top-(p.clientY-u.current.
y))},"onPointerMove"),onPointerUp:s(()=>{u.current=null},"onPointerUp"),ref:l,children:a("div",{className:"cs-v-stage-in",children:e})}),r?[a("button",{"aria-label":"Previous piece",className:"cs-v-ar\
row left",onClick:s(()=>r(-1),"onClick"),type:"button",children:a(O,{name:"chevron-left",size:18})},"left"),a("button",{"aria-label":"Next piece",className:"cs-v-arrow right",onClick:s(()=>r(1),"onCli\
ck"),type:"button",children:a(O,{name:"chevron-right",size:18})},"right")]:null,n?a("span",{className:"cs-v-float tl cs-v-tag",children:n}):null,d?a(jK,{scale:o,setZoom:i}):null,c?m("div",{className:"\
cs-v-working",children:[a("span",{className:"cs-b-spin"}),a("span",{children:`${Re} is working on it`})]}):null]})}s(L0,"StageViewport");function cs(e=t=>t.parentElement){let t=I(null),[n,r]=R(typeof IntersectionObserver!="function");return _(()=>{let o=t.current;if(!o||typeof IntersectionObserver!="function")return;let i=new IntersectionObserver(
([l])=>r(l.isIntersecting),{root:e(o),rootMargin:"120px"});return i.observe(o),()=>i.disconnect()},[]),[t,n]}s(cs,"useInList");function qK({piece:e}){let{asset:t}=$t(e.path,e.version);return a("span",
{className:"cs-v-row-name",children:e.name??t?.name??Rt(e.path)})}s(qK,"PieceName");function Ff({piece:e,near:t}){return a("span",{"aria-hidden":!0,className:`cs-v-th${e.kind==="background"?" wide":""}`,
children:t?a(fi,{asset:e}):null})}s(Ff,"PieceThumb");function WK({piece:e,on:t,noted:n,sprite:r,onPick:o}){let[i,l]=cs();return _(()=>{t&&i.current?.scrollIntoView?.({block:"nearest"})},[t]),m("button",
{"aria-pressed":t,className:`cs-v-row${t?" on":""}`,onClick:s(()=>o(e),"onClick"),ref:i,type:"button",children:[e.kind==="sprite"?a(O,{name:r?"chevron-down":"chevron-right",size:12}):null,a(Ff,{near:l||
t,piece:e}),l||t?a(qK,{piece:e}):a("span",{className:"cs-v-row-name",children:e.name??Rt(e.path)}),n?a("em",{"aria-label":"Noted"}):r?.states.length>1?a("i",{children:r.states.length}):null]})}s(WK,"P\
ieceRow");function $K({sprite:e,state:t,position:n}){let r=xi(t,e.direction),{canvasWidth:o,canvasHeight:i}=e.info,l=n===e.stateIndex;return m("button",{"aria-pressed":l,className:`cs-v-row sub${l?" o\
n":""}`,onClick:s(()=>e.onState(n),"onClick"),type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-v-th small",children:e.image&&r?a(yi,{colors:e.colors,flip:r.flip,image:e.image,scale:Math.
max(1,Math.floor(24/Math.max(o,i))),sprite:e.info,tiles:r.frames[0]}):null}),a("span",{className:"cs-v-row-name",children:t.name||e.info.name})]})}s($K,"StateRow");function F0({sections:e,selected:t,notes:n,
sprite:r,onPick:o}){return a("nav",{"aria-label":"Pieces",className:"cs-v-list",children:e.map(([i,l])=>[a("small",{children:i},`h:${i}`),...l.flatMap(c=>{let d=c===t,u=d&&r?.states.length>1;return[a(
WK,{noted:!!n?.[c.path],on:d&&!u,onPick:o,piece:c,sprite:d?r:null},c.key),...u?r.states.map((p,f)=>a($K,{position:f,sprite:r,state:p},`${c.key}:${f}`)):[]]})])})}s(F0,"PieceList");var zf=[["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"]],HK=["all","new","noted"],YK=[["all","All"],["sprite","Sprites"],["background","Backgrounds"],["ui","Interface"],null,["new",
"New"],["noted","Noted"]],z0=s(e=>["Notes on the art:",...Object.entries(e).map(([t,n])=>`- ${n.name} (${t}): ${n.text}`)].join(`
`),"notesMessage"),U0=s(e=>e?.findLast(t=>t.kind==="user"&&!t.notice&&!t.helperNotice)?.at??null,"lastSaid");function VK(e,t,n){let r=(e||[]).filter(o=>zf.some(([i])=>i===o.kind));return{all:r,...Object.
fromEntries(zf.map(([o])=>[o,r.filter(i=>i.kind===o)])),new:r.filter(o=>n!=null&&o.modifiedAt*1e3>n),noted:r.filter(o=>t[o.path])}}s(VK,"artFilters");function j0({fresh:e,noted:t}){return[e?a("i",{children:"\
New"},"new"):null,t?a("em",{"aria-label":"Noted"},"noted"):null]}s(j0,"artMarks");function QK({lists:e,shown:t,onPick:n}){return a("nav",{className:"cs-b-pm-rail",role:"tablist",children:YK.map((r,o)=>{
if(!r)return a("hr",{},o);let[i,l]=r,c=e[i].length;return m("button",{"aria-selected":i===t,className:i===t?"on":"",disabled:!c,onClick:s(()=>n(i),"onClick"),role:"tab",type:"button",children:[l,a("i",
{children:c})]},i)})})}s(QK,"ArtRail");function q0({asset:e,awake:t=!0,fresh:n,noted:r}){let[o,i]=cs(),l=tt(ls),c=pd(e);return m("button",{className:`cs-b-pm-tile ${e.kind}`,onClick:s(d=>l({assets:[c],
index:0,opener:d.currentTarget}),"onClick"),ref:o,type:"button",children:[m("span",{className:"cs-b-pm-pic",children:[i&&t?a(fi,{asset:c}):null,...j0({fresh:n,noted:r})]}),a("span",{className:"cs-b-pm\
-name",children:e.name})]})}s(q0,"ArtTile");function JK({state:e,sprite:t,image:n,colors:r,tick:o,onOpen:i}){let l=xi(e,md(e)[0]),c=l?.frames??[],d=Math.max(1,Math.floor(56/Math.max(t.canvasWidth??16,
t.canvasHeight??16)));return m("button",{className:"cs-b-pm-tile pose",onClick:s(u=>i(u.currentTarget),"onClick"),type:"button",children:[a("span",{className:"cs-b-pm-pic",children:n&&c.length?a(yi,{colors:r,
flip:l.flip,image:n,scale:d,sprite:t,tiles:c[o%c.length]}):null}),a("span",{className:"cs-b-pm-name",children:e.name||t.name})]})}s(JK,"StateTile");function XK({asset:e,awake:t}){let n=tt(ls),r=pd(e),
[o,i]=R(t);t&&!o&&i(!0);let l=ud(o?e.path:null,e.modifiedAt),{asset:c}=$t(t?r.path:null,r.version),d=is(c?.dataUrl,c),u=l?.sprite??null,p=fe(()=>fd(Qc(u)),[u]),f=t&&p.some(g=>Object.values(g.byDirection).
some(x=>x.frames.length>1)),h=Mf(f,pi(u?.animSpeed));return a("div",{className:"cs-b-pm-states",children:p.length?p.map((g,x)=>a(JK,{colors:l?.palette?.colors??null,image:d,onOpen:s(y=>n({assets:[r],index:0,
opener:y,state:g.name}),"onOpen"),sprite:u,state:g,tick:h},x)):a(q0,{asset:e,awake:t})})}s(XK,"SpriteSet");function ZK({asset:e,awake:t,fresh:n,noted:r}){let[o,i]=cs();return a("div",{className:"cs-b-\
pm-set",ref:o,children:[m("b",{children:[a("span",{children:e.name},"name"),...j0({fresh:n,noted:r})]},"name"),i?a(XK,{asset:e,awake:t},"states"):null]})}s(ZK,"SpriteRow");function W0({game:e,notes:t,
since:n}){let r=mi(e?.id,e?.sourceDigest),[o,i]=R("all"),[l,c]=cs(()=>null),d=I(null),u=VK(r,t,n),p=new Set(u.new.map(h=>h.path)),f=s(h=>({asset:h,awake:c,fresh:p.has(h.path),noted:!!t[h.path]}),"mark\
s");return o!=="all"&&!u[o].length&&i("all"),_(()=>{d.current&&(d.current.scrollTop=0)},[o]),m("div",{className:"cs-b-pm-card cs-b-pm-artcard",ref:l,children:[a("span",{className:"cs-b-pm-eyebrow",children:r?
`Art · ${u.all.length} pieces`:"Art"}),u.all.length?m("div",{className:"cs-b-pm-art",children:[a(QK,{lists:u,onPick:i,shown:o}),a("div",{className:"cs-b-pm-art-scroll",ref:d,role:"tabpanel",children:zf.
flatMap(([h,g])=>{let x=u[o].filter(y=>y.kind===h);return x.length?[HK.includes(o)?a("small",{children:g},`h:${h}`):null,...x.map(y=>a(h==="sprite"?ZK:q0,f(y),y.path))]:[]})})]}):null]})}s(W0,"ArtCard");function $0({game:e,image:t,className:n="cs-screen"}){return t?.thumb?a("img",{alt:`${e.title} ${t.cover?"cover art":"title screen"}`,className:n,src:t.thumb}):a("span",{"aria-hidden":!0,className:`${n}\
 ph`,children:e?.title??""})}s($0,"Screen");function Xn(e,t=!1){return!!(e?.webExport&&zl(e)||t&&e?.rom)}s(Xn,"canPlayInBuild");function eN({game:e}){let[t,n]=fr(e);return a("span",{className:"cs-b-pc-img",ref:t,children:a($0,{className:"cs-b-p\
c-img",game:e,image:n})})}s(eN,"PlayScreen");function ds({game:e,state:t,onPlay:n}){let r=t==="ready";return m("div",{className:`cs-b-pc ${t}`,children:[a("button",{"aria-label":r?`Play ${e?.title??"t\
he game"}`:void 0,className:"cs-b-pc-screen",disabled:!r,onClick:n,tabIndex:-1,type:"button",children:a(eN,{game:e})}),r?m("button",{className:"cs-b-pc-go",onClick:n,type:"button",children:[a(O,{name:"\
play",size:13}),"Play"]}):a("span",{className:"cs-b-pc-wait",children:"The playable copy is not ready yet"})]})}s(ds,"PlayCard");var tN={done:"Done",now:"Building",next:"Next"};function nN(e){let n=(e?.items??[]).flatMap(r=>r.kind==="tools"?r.tools:[]).findLast(r=>r.state==="running");return n?Qt(n)[0]:e?.activity==="writing"?"\
Writing":"Thinking"}s(nN,"doing");function rN({ctx:e,game:t,hardwareOn:n,onPlay:r}){return m("div",{className:"cs-b-pm-card cs-b-pm-ready",children:[a(qo,{disabled:!0,game:t,label:t.title,title:t.title}),
m("div",{children:[a("h3",{children:`${t.title} is ready`}),a("span",{className:"cs-grow"}),m("div",{className:"cs-b-pm-row",children:[Xn(t)?a("button",{className:"cs-b-pm-btn go",onClick:r,type:"butt\
on",children:"Play"}):null,a(Xr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:n}})]})]})]})}s(rN,"Ready");function H0({plan:e,chat:t,busy:n,ctx:r,game:o,hardwareOn:i,onPlay:l}){let c=e.tasks,
d=c.filter(u=>u.state==="done").length;return!n&&o&&c.length&&d===c.length?a(rN,{ctx:r,game:o,hardwareOn:i,onPlay:l}):m("div",{className:"cs-b-pm-card",children:[m("div",{className:"cs-b-pm-row",children:[
a("h3",{children:`Building ${o?.title??"the game"}`}),a("span",{className:"cs-grow"}),c.length?a("span",{className:"cs-b-pm-eyebrow",children:`${d} of ${c.length}`}):null]}),a("div",{className:"cs-b-p\
m-bar",children:a("i",{className:n?"on":"",style:{width:`${c.length?Math.max(6,Math.round(100*(d+.5)/c.length)):6}%`}})}),a("ul",{className:"cs-b-pm-jobs",children:c.map((u,p)=>m("li",{className:u.state,
children:[m("div",{children:[a("span",{children:u.name}),u.state==="now"&&n?a("small",{children:nN(t)}):null]}),u.state==="now"&&n?a("i",{className:"cs-b-pm-spin"}):u.state==="done"?a(O,{name:"check",
size:12}):null,a("em",{children:tN[u.state]})]},p))})]})}s(H0,"BuildProgress");var oN={...sa,"D-pad":["←","↑","↓","→"]},sN="ABCDEFGHIJKL",Y0=s(e=>e.map(t=>a("kbd",{children:t},t)),"keys"),V0=s((e,t)=>m("div",{className:"cs-b-pm-part",children:[a("span",{className:"cs-b-p\
m-eyebrow",children:e}),t]},e),"part");function iN({controls:e}){return m("table",{className:"cs-b-pm-ctl",children:[a("thead",{children:m("tr",{children:[a("th",{}),a("th",{children:"Keyboard"}),a("t\
h",{children:"Chromatic"})]})}),m("tbody",{children:[...e.map((t,n)=>m("tr",{children:[a("td",{children:t.action}),a("td",{children:Y0(oN[t.button]??[])}),a("td",{children:Y0([t.button])})]},n)),m("tr",
{children:[a("td",{children:"Mouse"}),a("td",{className:"wide",colSpan:2,children:"Click the buttons on the emulator’s Chromatic"})]},"mouse")]})]})}s(iN,"Controls");function aN({brief:e}){return m(
"div",{className:"cs-b-pm-card cs-b-pm-brief",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Brief"}),a("h3",{children:e.title}),a("p",{children:e.summary}),V0("How it plays",a("ul",{children:e.
plays.map((t,n)=>a("li",{children:t},n))})),e.controls.length?V0("Controls",a(iN,{controls:e.controls})):null,e.details.length?a("dl",{className:"cs-b-pm-rows",children:e.details.flatMap((t,n)=>[a("dt",
{children:t.name},`n${n}`),a("dd",{children:t.text},`t${n}`)])}):null]})}s(aN,"BriefCard");function lN({stage:e,option:t}){return e==="cover"?a(zt,{disabled:!0,image:{cover:t.image,thumb:t.image},label:t.
name,title:t.name}):a("img",{alt:t.name,src:t.image})}s(lN,"Picture");function cN({stage:e,options:t,pick:n,onPick:r}){let o=!!r;return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:vo[e]}),a("div",{className:`cs-b-pm-shots n${Math.min(t.length,3)}`,children:t.map((i,l)=>m(o?"button":"div",{"aria-pressed":o?n===l:void 0,className:`cs-b-pm-shot${o&&n===l?
" pick":""}`,onClick:o?()=>r(l):void 0,type:o?"button":void 0,children:[a(lN,{option:i,stage:e}),m("b",{children:[o?a("span",{className:"cs-b-pm-letter",children:sN[l]}):null,i.name]}),i.note?a("span",
{children:i.note}):null]},l))})]})}s(cN,"OptionsCard");function dN({stage:e,rest:t,onCancel:n,onSkip:r}){return a("div",{className:"cs-b-pm-veil",onClick:n,children:m("div",{"aria-label":"Skip the res\
t","aria-modal":!0,className:"cs-b-pm-pop",onClick:s(o=>o.stopPropagation(),"onClick"),role:"dialog",children:[a("h3",{children:`Approve the ${vo[e].toLowerCase()} and skip the rest?`}),a("ul",{children:t.
map(o=>m("li",{children:[a("i",{}),vo[o]]},o))}),m("div",{className:"cs-b-pm-row",children:[a("span",{className:"cs-grow"}),a("button",{className:"cs-b-pm-btn quiet",onClick:n,type:"button",children:"\
Cancel"}),a("button",{autoFocus:!0,className:"cs-b-pm-btn go",onClick:r,type:"button",children:"Skip the rest"})]})]})})}s(dN,"SkipDialog");function Q0({plan:e,ready:t,notes:n,onApprove:r,onNotes:o}){
let[i,l]=R(!1),c=e.shown,d=e.all.slice(e.all.indexOf(c)+1);return m("div",{className:"cs-b-pm-review",children:[a("b",{children:vo[c]}),a("span",{className:"cs-grow"}),d.length?a("button",{className:"\
cs-b-pm-btn quiet",disabled:!t,onClick:s(()=>l(!0),"onClick"),type:"button",children:"Skip the rest"}):null,n?a("button",{className:"cs-b-pm-btn go",onClick:o,type:"button",children:n===1?"Send 1 note":
`Send ${n} notes`}):a("button",{className:"cs-b-pm-btn go",disabled:!t,onClick:s(()=>r(!1),"onClick"),type:"button",children:"Approve"}),i?a(dN,{onCancel:s(()=>l(!1),"onCancel"),onSkip:s(()=>{l(!1),r(
!0)},"onSkip"),rest:d,stage:c}):null]})}s(Q0,"ReviewBar");function Uf({tuning:e}){return m("div",{className:"cs-b-pm-card",children:[a("span",{className:"cs-b-pm-eyebrow",children:"Tuning"}),a("dl",{className:"\
cs-b-pm-rows",children:e.flatMap((t,n)=>[a("dt",{children:t.name},`n${n}`),a("dd",{children:t.value},`v${n}`)])})]})}s(Uf,"LevelCard");function J0({plan:e,game:t,pick:n,onPick:r,notes:o,since:i}){let l=e.
shown,c=e.cards[l]??{};return l==="brief"?c.title?a(aN,{brief:c}):null:l==="art"?a(W0,{game:t,notes:o,since:i}):l==="level"?c.tuning?.length?a(Uf,{tuning:c.tuning}):null:c.options?.length?a(cN,{onPick:gi.
includes(l)?r:null,options:c.options,pick:n,stage:l}):null}s(J0,"StageCard");function X0({children:e}){let t=I(null);return _(()=>{t.current?.scrollIntoView?.({block:"end"})},[]),a("div",{className:"c\
s-b-pm-tail",ref:t,children:e})}s(X0,"PlanTail");var uN=s((e,t)=>e.map((n,r)=>`${n}
${t[r]?.trim()||"You decide."}`).join(`

`),"answersMessage");function Z0({questions:e,onSend:t}){let[n,r]=R(0),[o,i]=R(()=>e.map(()=>"")),l=I(null),c=n===e.length-1;_(()=>{l.current?.focus()},[n]);let d=s(u=>{let p=o.map((f,h)=>h===n?u:f);i(
p),c?t(uN(e,p)):r(n+1)},"next");return m("form",{className:"cs-b-pm-form",onSubmit:s(u=>{u.preventDefault(),d(o[n])},"onSubmit"),children:[m("div",{className:"cs-b-pm-one",children:[a("span",{className:"\
cs-b-pm-eyebrow",children:`Question ${n+1} of ${e.length}`}),a("label",{htmlFor:"cs-b-pm-answer",children:e[n]}),a("textarea",{id:"cs-b-pm-answer",onChange:s(u=>i(o.map((p,f)=>f===n?u.target.value:p)),
"onChange"),onKeyDown:s(u=>{u.key==="Enter"&&!u.shiftKey&&(u.preventDefault(),d(o[n]))},"onKeyDown"),placeholder:"Your answer…",ref:l,rows:3,value:o[n]})]}),m("div",{className:"cs-b-pm-foot",children:[
a("div",{"aria-hidden":!0,className:"cs-b-pm-dots",children:e.map((u,p)=>a("i",{className:p<n?"done":p===n?"now":""},p))}),a("span",{className:"cs-grow"}),n?a("button",{className:"cs-b-pm-btn quiet",onClick:s(
()=>r(n-1),"onClick"),type:"button",children:"Back"}):null,a("button",{className:"cs-b-pm-btn quiet",onClick:s(()=>d(""),"onClick"),type:"button",children:"Decide for me"}),a("button",{className:"cs-b\
-pm-btn go",type:"submit",children:c?"Send":"Next"})]})]})}s(Z0,"QuestionForm");function pN(e,t,n){let r=gi.includes(e.shown)?e.cards[e.shown]?.options?.[t]:null,o=`${vo[e.shown].toLowerCase()}${r?` (${r.name})`:""}`;return n?`${nd}${o}. Skip the rest of the reviews and build the\
 game.`:`${nd}${o}.`}s(pN,"approvalMessage");var fN=150;function mN(e,t,n){let[r,o]=R(null),i=e?JSON.stringify(e):null,l=fe(()=>({key:i,seq:0}),[i]),c=I(null);ce(()=>(c.current=l,()=>{c.current=null}),
[l]);let d=I(""),u=I({key:null,busy:!1}),p=s(()=>{if(c.current!==l)return Promise.resolve();let f=++l.seq;return i?Hn({action:"plan",...JSON.parse(i)}).then(h=>{if(c.current!==l||f!==l.seq)return;let g=h?.
ok?{key:i,...h.plan}:null,x=g?JSON.stringify(g):"";x!==d.current&&(d.current=x,o(g))}).catch(()=>{}):(d.current="",o(null),Promise.resolve())},"load");return _(()=>{let f=u.current.key===i&&u.current.
busy&&t;if(u.current={key:i,busy:t},!f){p();return}let h=setTimeout(()=>{p()},fN);return()=>clearTimeout(h)},[i,t,n]),[r?.key===i&&r.all?r:null,p]}s(mN,"usePlan");function ev({ctx:e,game:t,pending:n,chat:r,
send:o,onPlay:i,playing:l,onLibraryChanged:c,hardwareOn:d}){let u=t?t.stages?{game:t.id}:null:n?.stages?{stored:n.storedId}:null,p=!!r?.busy,[f,h]=mN(u,p,u&&p?r?.items?.length??0:0),[g,x]=R(!1),[y,b]=R(
null),[S,v]=R({}),A=f?.shown??null;_(()=>{b(null),v({})},[A]),_(()=>{u&&!p&&c()},[p]);let k=f,w=k&&gi.includes(A)?k.cards[A]?.options??[]:[],E=!!(k&&A)&&!p,N=Object.keys(S).length,C=E&&A==="art",K=E&&
A==="level"?k.cards.level?.tuning??[]:null,P=fe(()=>K?.length?a(Uf,{tuning:K}):null,[K]),U=k&&E&&!k.building?U0(r?.items):null,M=fe(()=>{if(!k)return null;let G=null;return k.building?G=a(H0,{busy:p,chat:r,
ctx:e,game:t,hardwareOn:d,onPlay:i,plan:k}):E&&!(l&&K?.length)&&(G=a(J0,{game:t,notes:S,onPick:b,pick:y,plan:k,since:U})),G?a(X0,{children:G},k.building?"build":A):null},[k,p,k?.building?r:null,e,t,d,
i,E,l,K,S,y,U,A]),B=fe(()=>({aside:P,tail:M}),[P,M]);if(!k)return null;let T=s(async G=>{let L=await Hn({action:"approve",...u,pick:y,rest:G,review:k.review,stage:A}).catch(()=>null);L?.ok?o(pN(k,y,G)):
z.notify({kind:"error",message:L?.error??"Could not approve it."}),h()},"approve");return{ask:k.questions.length&&!p?a(Z0,{onSend:s(G=>{o(G)},"onSend"),questions:k.questions},k.questions.join(`
`)):null,notes:C?S:null,onNotes:C?v:null,placeholder:E?"Or say what to change…":null,review:E?a(Q0,{notes:N,onApprove:s(G=>{T(G)},"onApprove"),onNotes:s(()=>{o(z0(S)),v({})},"onNotes"),plan:k,ready:!w.
length||y!=null}):null,sheet:a(o0,{plan:k}),track:a(r0,{onWork:s(()=>x(!g),"onWork"),plan:k,work:g}),quiet:!g,view:B}}s(ev,"usePlanSession");var hN={sprite:"Sprite",background:"Background tile",window:"Window tile",frame:"Whole screen"};function jf(e){return String(e??"").replace(/^game-/,"")||"frame"}s(jf,"targetKind");function bd(e,t){let n=jf(
t),r=/group;\s*(\d+)\s*parts/i.exec(String(e??""));return n==="sprite"?r?`Sprite · ${r[1]} parts`:"Sprite part":hN[n]??"Part of the screen"}s(bd,"targetLabel");function tv(e){let t=/^(-?\d+),(-?\d+)\s+(\d+)x(\d+)px/.
exec(String(e?.Hardware??""));return t?{x:Number(t[1]),y:Number(t[2]),w:Number(t[3]),h:Number(t[4])}:null}s(tv,"targetRect");function nv(e){let[t,n]=R({}),r=e.frame.annotating;return _(()=>{r||n({})},[r]),{active:r,marks:r?e.marks:[],notes:t,setNote:Ge((o,i)=>n(l=>({...l,[o]:i})),[]),start:s(()=>e.send(At.ANNOTATE,{on:!0}),
"start"),cancel:s(()=>e.send(At.ANNOTATE,{on:!1}),"cancel"),setColor:s((o,i,l)=>e.send(At.MARK_COLOR,{id:o,index:i,value:l}),"setColor"),remove:s(o=>e.send(At.MARK_REMOVE,{id:o}),"remove")}}s(nv,"useA\
nnotate");function rv(e){let t=tv(e);return t?`at ${t.x}, ${t.y} · ${t.w} × ${t.h}`:""}s(rv,"markPosition");function gN(e,t,n){let r=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return[`Marked ${e.
n}: ${e.name} (${jf(e.role)})${t?` on the frame ${t}`:""}${n?`, build #${n}`:""}.`,e.metadata?.Hardware?`Hardware: ${e.metadata.Hardware}.`:null,e.metadata?.Build?`${e.metadata.Build}.`:null,r?`The us\
er previewed new colours for it: ${e.original.join(" ")} → ${e.colors.join(" ")}.`:null].filter(Boolean).join(" ")}s(gN,"markDetail");async function ov({bridge:e,game:t,stored:n,build:r,notes:o,canUseBackend:i,
sameFrame:l,defer:c}){if(!i())return;let d=await e.takeMarks();if(!l())return;if(!d){z.notify({kind:"warning",message:"The game did not hand over the marks in time. Mark them again, then Add to messag\
e."});return}if(!d.marks.length)return;let u=null,p=s(async()=>{if(l()&&(i()&&(u??=await ur(t,d.image)),!!l())){if(!i()){c(p);return}bN({stored:n,build:r,notes:o,taken:d,capture:u})}},"submit");await p()}
s(ov,"sendMarks");function bN({stored:e,build:t,notes:n,taken:r,capture:o}){let{path:i,failure:l}=o,c=i||String(Date.now()),d=r.marks.map(p=>({key:`mark:${c}:${p.n}`,path:i??"",name:`${p.n} · ${bd(p.
name,p.role)}`,image:p.image,detail:gN(p,i,t)})),u=r.marks.map(p=>`${p.n}. ${(n[p.id]??"").trim()}`).join(`
`);Xc(e,d,u),l&&z.notify({kind:"warning",message:`The frame was not saved: ${l}`})}s(bN,"attachMarks");function qf({label:e,icon:t,text:n=null,items:r,onPick:o,disabled:i=!1}){let[l,c]=R(!1),d=I(null),u=I(null),p=s((f=!0)=>{c(!1),f&&u.current?.focus()},"close");return xr(l,d,()=>c(!1),{stopEscape:!0,onEscape:s(
()=>p(),"onEscape")}),_(()=>{l&&d.current?.querySelector(Vs)?.focus()},[l]),m("span",{className:"cs-ip-menu",ref:d,children:[m("button",{"aria-expanded":l,"aria-haspopup":"menu","aria-label":e,className:"\
cs-ip-btn",disabled:i,onClick:s(()=>c(!l),"onClick"),ref:u,title:e,type:"button",children:[a(O,{name:t,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]}),l?a("div",{className:"cs-ip-pop",
onKeyDown:s(f=>f.key==="Tab"?p(!1):nc(f,f.currentTarget,Vs),"onKeyDown"),role:"menu",children:r.map(f=>m("button",{"aria-checked":f.checked??void 0,className:"cs-ip-pop-row",disabled:f.disabled,onClick:s(
()=>{p(),o(f.id)},"onClick"),role:f.checked===void 0?"menuitem":"menuitemradio",type:"button",children:[f.swatch?a("i",{className:"cs-ip-swatch",style:{background:f.swatch}}):f.icon?a(O,{name:f.icon,size:13}):
null,a("span",{children:f.label}),f.checked?a(O,{name:"check",size:12}):null]},f.id))}):null]})}s(qf,"BarMenu");function Zn({icon:e,label:t,text:n=null,onClick:r,pressed:o,disabled:i=!1,primary:l=!1,local:c=!1}){return m("button",{"aria-label":t,"aria-pressed":o,"data-player-local":c||void 0,className:`cs-ip-bt\
n${l?" primary":""}`,disabled:i,onClick:r,title:t,type:"button",children:[a(O,{name:e,size:14}),n?a("span",{className:"cs-ip-lbl",children:n}):null]})}s(Zn,"BarButton");function sv({title:e,build:t,prefs:n,
setPrefs:r,skins:o,finish:i,fits:l,frame:c,ready:d,onAsk:u,onAnnotate:p,onShot:f,onMore:h,onFull:g,onClose:x}){let y=o.find(b=>b.id===i);return m("div",{className:"cs-ip-bar",children:[a("span",{className:d&&
!c.paused?"cs-b-live on":"cs-b-live"}),a("b",{className:"cs-ip-title",children:e}),t?a("span",{className:"cs-b-bn",children:`Build #${t}`}):null,a("span",{className:"cs-grow"}),n.view==="device"&&y?a(
qf,{icon:"symbol-color",items:o.map(b=>({id:b.id,label:b.name,swatch:b.swatch,checked:b.id===y.id})),label:"Chromatic finish",onPick:s(b=>r({finish:b}),"onPick"),text:y.name}):null,a(Zn,{icon:"device-\
mobile",label:"Show the Chromatic around the game",onClick:s(()=>r({view:n.view==="device"?"screen":"device"}),"onClick"),pressed:n.view==="device"}),a("span",{className:"cs-ip-sep"}),a(Zn,{disabled:!d,
icon:"inspect",label:`Annotate: point at things in the game for ${Re}`,onClick:p}),a(Zn,{disabled:!d,icon:c.muted?"mute":"unmute",label:c.muted?"Turn the sound on":"Mute",local:!0,onClick:s(()=>c.press(
"sound"),"onClick")}),a(Zn,{disabled:!d,icon:c.paused?"play":"debug-pause",label:c.paused?"Resume":"Pause",local:!0,onClick:s(()=>c.press("play"),"onClick")}),a(Zn,{disabled:!d,icon:"device-camera",label:"\
Screenshot into the game's captures",onClick:f}),a(qf,{disabled:!d,icon:"ellipsis",items:[...n.view==="device"?[]:Yr.map(b=>({id:b,checked:n.scale===b,disabled:!l.includes(b),label:Ol(b)})),{id:"ask",
icon:"comment-discussion",label:`Ask ${Re}`},{id:"restart",icon:"debug-restart",label:"Restart the game"},{id:"record",icon:c.recording?"debug-stop":"record",label:c.recording?"Stop recording":"Record\
 a video"}],label:"More",onPick:s(b=>{Yr.includes(b)?r({scale:b}):b==="ask"?u():h(b)},"onPick")}),a(Zn,{disabled:!d,icon:"screen-full",label:"Full screen",local:!0,onClick:g}),a(Zn,{icon:"close",label:"\
Close the game",local:!0,onClick:x})]})}s(sv,"ControlBar");function iv({title:e,count:t,busy:n,onCancel:r,onDone:o}){return m("div",{className:"cs-ip-bar annotating",children:[a("span",{className:"cs-ip-ann-ic",children:a(O,{name:"inspect",size:14})}),a("b",{
className:"cs-ip-title",children:`Annotating ${e}`}),a("span",{className:t?"cs-ip-hint marked":"cs-faint cs-ip-hint",children:t?`${t} marked`:"click a sprite or tile · Esc to finish"}),a("span",{className:"\
cs-grow"}),a(Zn,{icon:"close",label:"Cancel and let the game run",local:!0,onClick:r,text:"Cancel"}),a(Zn,{disabled:!t||n,icon:"arrow-right",label:"Add the marks to your message",onClick:o,primary:!0,
text:"Add to message"})]})}s(iv,"AnnotateBar");function xN({mark:e,onColor:t}){let n=I(null),r=s((i,l)=>{let c=n.current===null;n.current={index:i,value:l},c&&requestAnimationFrame(()=>{let{index:d,value:u}=n.
current;n.current=null,t(e.id,d,u)})},"preview"),o=(e.colors??[]).some((i,l)=>i!==e.original?.[l]);return m("div",{className:"cs-ip-colors",children:[...(e.colors??[]).map((i,l)=>m("label",{className:i!==
e.original?.[l]?"cs-ip-swatch-in changed":"cs-ip-swatch-in",title:`Colour ${l+1}: ${i}`,children:[a("i",{style:{background:i}}),a("input",{"aria-label":`Colour ${l+1}`,onChange:s(c=>r(l,c.target.value),
"onChange"),type:"color",value:i})]},l)),o?a("button",{className:"cs-b-link",onClick:s(()=>e.colors.forEach((i,l)=>i!==e.original[l]&&t(e.id,l,null)),"onClick"),type:"button",children:"Reset"}):null]})}
s(xN,"Colors");function yN({mark:e,note:t,onNote:n,onColor:r,onRemove:o,onCancel:i}){return m("li",{className:"cs-ip-mark",children:[m("div",{className:"cs-ip-mark-head",children:[a("span",{className:"\
cs-ip-n",children:e.n}),e.image?a("img",{alt:"",className:"cs-ip-crop",src:e.image}):null,m("div",{className:"cs-ip-mark-name",children:[a("b",{children:bd(e.name,e.role)}),a("span",{className:"cs-fai\
nt",children:rv(e.metadata)})]}),a("button",{"aria-label":`Remove mark ${e.n}`,className:"cs-b-x",onClick:s(()=>o(e.id),"onClick"),type:"button",children:a(O,{name:"close",size:12})})]}),e.colors?.length?
a(xN,{mark:e,onColor:r}):null,a("textarea",{"aria-label":`What should change about mark ${e.n}`,className:"cs-ip-mark-note",onChange:s(l=>n(e.id,l.target.value),"onChange"),onKeyDown:s(l=>{l.stopPropagation(),
l.key==="Escape"&&!l.nativeEvent.isComposing&&i()},"onKeyDown"),placeholder:"What should change here?",rows:2,value:t??""})]})}s(yN,"MarkCard");function av({layout:e,annotate:t}){return m("aside",{"ar\
ia-label":"Marked in the game",className:e==="side"?"cs-ip-panel":"cs-ip-panel tabs",children:[a("div",{className:"cs-ip-sh",children:a("span",{children:t.marks.length?`Marked ${t.marks.length}`:"Anno\
tate"})}),t.marks.length?a("ol",{className:"cs-ip-marks",children:t.marks.map(n=>a(yN,{mark:n,note:t.notes[n.id],onColor:t.setColor,onNote:t.setNote,onRemove:t.remove,onCancel:t.cancel},n.id))}):a("p",
{className:"cs-ip-note",children:`The game is frozen. Click a sprite or a tile to mark it; each one gets a number and a note for ${Re}. Change its colours here to try them on the frozen frame.`})]})}s(
av,"AnnotatePanel");var vN=12,lv=s(e=>String(e).trim().toLowerCase(),"keyOf"),wN={passed:"todo",failed:"failed","not run":"untested",blocked:"untested","needs review":"review"},cv={failed:0,untested:1,review:1,todo:2};function kN(e){
let t=s((o,i)=>(o??[]).map(l=>({key:lv(l),text:l,state:i})),"lines"),n=(e?.checks??[]).map(o=>({key:`#${lv(o.id)}`,text:Sa(o),state:wN[o.result]??"untested"})),r=new Set;return[...t(e?.untested,"untes\
ted"),...t(e?.tested,"todo"),...n].filter(o=>o.key&&!r.has(o.key)&&r.add(o.key)).sort((o,i)=>cv[o.state]-cv[i.state])}s(kN,"reportChecks");var Wf=s(()=>({ticks:{},reported:{}}),"emptyBuild");function dv(e,t,n={}){
let r=n[t]??Wf(),o=[],i=new Set;for(let[l,c]of Object.entries(n))if(!(Number(l)>=t))for(let[d,u]of Object.entries(c.reported??{}))!Object.entries(n).some(([f,h])=>Number(f)>=Number(l)&&Number(f)<t&&h.
ticks?.[d])&&!i.has(d)&&(i.add(d),o.push({key:d,text:u,state:r.ticks[d]?"done":r.reported[d]?"reported":"fixed",from:Number(l)}));for(let l of kN(e)){if(i.has(l.key))continue;i.add(l.key);let c=r.ticks[l.
key]?"done":r.reported[l.key]?"reported":l.state;o.push({key:l.key,text:l.text,state:c})}return o}s(dv,"checklist");function uv(e,t,n,r){let o=e[t]??Wf(),i={...o.ticks};return r?i[n]=!0:delete i[n],fv(
{...e,[t]:{...o,ticks:i}})}s(uv,"withTick");function pv(e,t,n,r){let o=e[t]??Wf(),i={...o.ticks};return delete i[n],fv({...e,[t]:{ticks:i,reported:{...o.reported,[n]:r}}})}s(pv,"withReport");function fv(e){
let t=Object.keys(e).map(Number).sort((n,r)=>r-n);return Object.fromEntries(t.slice(0,vN).map(n=>[n,e[n]]))}s(fv,"trim");function mv(e,t){let n=t?.questions?.find(r=>{let o=r.check.toLowerCase();return e.key===o||e.key==="#"+o});return{text:n?.question??e.text,replies:n?[n.works,...n.issues]:["Works","Something’s wrong"]}}
s(mv,"promptFor");function hv(e,t,n){let r=[e.displayTitle||e.title,t&&"Build #"+t].filter(Boolean).join(" · "),o=n.map(({question:i,text:l,pin:c},d)=>{let u=c?" (pin at x="+c.x+", y="+c.y+" on the 1\
60×144 screen)":"";return d+1+". "+i+u+`
`+l.trim()});return["Playtest feedback · "+r,...o].join(`

`)}s(hv,"messageFor");var gv="playtest",AN=40,bv=s(e=>{let t=e.storage.get(gv,null);return t&&typeof t=="object"?t:{}},"readAll"),_r=new Map,$f=s((e,t,n,r,o)=>JSON.stringify([e,t,n,r,o]),"playtestKey");function xv(e,t,n){for(let[
r,o]of[..._r]){let[i,l,c,d,u]=JSON.parse(r);i!==e||l!==t||c!==null||(_r.delete(r),_r.set($f(e,t,n,d,u),o))}}s(xv,"bindPlaytest");function SN(e){let t=_r.get(e)??xe({entries:[],sending:!1});return _r.delete(
e),_r.set(e,t),_r.size>6&&_r.delete(_r.keys().next().value),t}s(SN,"sessionFor");function EN(e,t,n,r){let o=bv(e),i=o[t]??{};for(let{item:c,outcome:d}of r)!c||!d||(i=d==="works"?uv(i,n,c.key,!0):pv(i,
n,c.key,c.text));let l=Object.entries(o).filter(([c])=>c!==t);e.storage.set(gv,Object.fromEntries([...l.slice(-(AN-1)),[t,i]]))}s(EN,"remember");function yv({ctx:e,game:t,build:n,report:r,sessionKey:o,
onSend:i,canUseBackend:l,frameRef:c}){let[d]=R(()=>SN(o)),{entries:u,sending:p}=re(d),f=I(!1);_(()=>(f.current=!0,()=>{f.current=!1}),[]);let h=u.map(([,v])=>v).filter(v=>v.text.trim()),g=bv(e)[t.id],
x=fe(()=>dv(r,n,n?g:{}),[r,n,g]),y=x.filter(v=>["fixed","failed","untested","review"].includes(v.state)),b=s((v,A)=>{let k=d.get();if(k.sending)return;let w=new Map(k.entries);A?w.set(v,A):w.delete(v),
d.set({entries:[...w],sending:!1})},"update"),S=s(async()=>{if(!l()||d.get().sending||!h.length)return!1;let v=c.current,A=s(()=>f.current&&v&&c.current===v&&l(),"current"),k=[];d.set({entries:u,sending:!0});
try{for(let[N,C]of h.entries()){if(!C.image)continue;if(!A())return!1;let{path:K,failure:P}=await ur(t,C.image);if(!K)return z.notify({kind:"warning",message:"Could not attach frame: "+P}),!1;let U="F\
rame "+(N+1);k.push({path:K,name:U,image:C.image,detail:U+" for item "+(N+1)+": "+K})}if(!A())return!1;let w=hv(t,n,h);return await i(w,w,k,{mustLand:!0,retryInPlayer:!0})?(d.set({entries:[],sending:!1}),
n&&EN(e,t.id,n,h),!0):!1}finally{d.get().sending&&d.set({entries:u,sending:!1})}},"send");return{answers:h,items:x,pending:y,update:b,drafts:new Map(u),sending:p,send:S}}s(yv,"usePlaytest");var Ua=s((e,t)=>({x:Math.max(0,Math.min(Uo-1,Math.floor(e))),y:Math.max(0,Math.min(Rn-1,Math.floor(t)))}),"position");function Hf({point:e}){return e?a("span",{className:"cs-pt-pin",style:{left:(e.x+.5)/
Uo*100+"%",top:(e.y+.5)/Rn*100+"%"},children:a("span",{className:"cs-ip-n",children:"1"})}):null}s(Hf,"Pin");function vv({capture:e,cancel:t}){let[n,r]=R(e.pin),o=I(null);return _(()=>{o.current?.focus()},
[]),m("div",{className:"cs-pt-editor",onKeyDown:s(c=>{if(c.key==="Escape"&&t(),!c.key.startsWith("Arrow"))return;c.preventDefault();let{x:d,y:u}=n??Ua(80,72);r(Ua(d+(c.key==="ArrowRight")-(c.key==="Ar\
rowLeft"),u+(c.key==="ArrowDown")-(c.key==="ArrowUp")))},"move"),children:[m("button",{ref:o,type:"button","aria-label":"Place pin",className:"cs-pt-image",onClick:s(c=>{let d=c.currentTarget.getBoundingClientRect();
r(c.detail===0?n??Ua(80,72):Ua(Uo*(c.clientX-d.left)/d.width,Rn*(c.clientY-d.top)/d.height))},"place"),children:[a("img",{alt:"",src:e.image}),a(Hf,{point:n})]}),m("div",{className:"cs-pt-row",children:[
m("button",{type:"button",className:"cs-ip-btn",onClick:()=>r(n?null:Ua(80,72)),children:[a(O,{name:"location",size:14}),n?"Remove pin":"Pinpoint"]}),a("span",{className:"cs-grow"}),a("button",{type:"\
button",className:"cs-ip-btn",onClick:t,children:"Cancel"}),a("button",{type:"button",className:"cs-b-pm-btn go",onClick:()=>{e.apply(n),t()},children:"Use frame"})]})]})}s(vv,"PinEditor");var er={key:null,text:"Report issue"},wv={text:"",image:"",pin:null},CN=s(e=>e.state!=="done"&&e.state!=="reported","available");function kv({answer:e}){return e.image?m("span",{className:"cs-pt-thumb",
children:[a("img",{alt:"Game frame",src:e.image}),a(Hf,{point:e.pin})]}):null}s(kv,"Thumbnail");function KN({answers:e,edit:t,remove:n,send:r,back:o,enabled:i}){return m(Ye,{children:[a("div",{className:"\
cs-pt-list",children:e.map(l=>m("div",{className:"cs-pt-row cs-pt-answer",children:[a(kv,{answer:l}),m("div",{className:"cs-grow",children:[a("b",{children:l.question}),a("div",{children:l.text})]}),a(
"button",{type:"button",className:"cs-ip-btn","aria-label":"Edit "+l.question,onClick:()=>t(l.item??er),children:a(O,{name:"edit",size:14})}),a("button",{type:"button",className:"cs-ip-btn","aria-labe\
l":"Remove "+l.question,onClick:()=>n(l),children:a(O,{name:"trash",size:14})})]},l.item?.key??""))}),m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",onClick:o,
children:[a(O,{name:"arrow-left",size:14}),"Keep testing"]}),a("span",{className:"cs-grow"}),m("button",{type:"button",className:"cs-b-pm-btn go",disabled:!i,onClick:r,children:[a(O,{name:"send",size:14}),
"Send feedback"]})]})]})}s(KN,"Review");function NN({items:e,choose:t}){return a("div",{className:"cs-pt-list",children:["Try next","Tested by HermRetro","Sent"].map((n,r)=>{let o=e.filter(i=>(CN(i)?i.
state==="todo"?1:0:2)===r);return o.length?m("div",{children:[a("span",{className:"cs-b-pm-eyebrow",children:n}),o.map(i=>m("button",{type:"button",className:"cs-pt-check",onClick:()=>t(i),children:[i.
text,a(O,{name:"chevron-right",size:14})]},i.key))]},n):null})})}s(NN,"CheckList");function Av(e){let{bridge:t,ready:n,build:r,report:o,note:i,onPin:l,open:c,setOpen:d,frameRef:u,enabled:p}=e,{answers:f,
drafts:h,items:g,pending:x,update:y,send:b,sending:S}=yv(e),[v,A]=R("question"),[k,w]=R(null),[E,N]=R(!1),C=I(null),[K,P]=R(!1),U=I(null),M=I(null),B=x.filter(le=>!h.get(le.key)?.text.trim()),T=k??B[0]??
x[0]??er,G=T===er,L=h.get(T.key)??wv,D=G?{text:er.text,replies:[]}:mv(T,o),q=v==="review"&&f.length>0,$=v==="list"||!q&&!k&&!x.length&&g.length>0,W=x.findIndex(le=>le.key===T.key),ae=!E&&!G&&x.slice(W+
1).find(le=>!h.get(le.key)?.text.trim()),Y=f.length,V=S||K,ne=c&&G&&!$&&!q;ce(()=>{ne&&(C.current=h.get(null))},[ne]);let Z=s((le,ue=!1)=>{w(le),N(ue),A("question"),d(!0)},"select"),ee=s(()=>{A("revie\
w"),d(!0)},"showReview"),he=s(le=>{w(T);let ue={item:G?null:T,question:D.text,...L,...le},ge=ue.choice==="Other"?"":ue.choice;ue.text=[ge,ue.note?.trim()].filter(Boolean).join(" · "),y(T.key,ue)},"ch\
ange"),pe=s(()=>{ae?Z(ae):Y?ee():(w(null),d(!1))},"next"),F=s(async(le,ue=T)=>{let ge=u.current,We=h.get(ue.key);P(!0);try{let et=le&&We?.image||await t.snap();if(!ge||u.current!==ge)return;if(!et){z.
notify({kind:"warning",message:"The game frame could not be captured."});return}let Le=s(De=>y(ue.key,{...wv,item:ue===er?null:ue,question:ue===er?er.text:D.text,...We,image:et,pin:De}),"apply");w(ue),
le?l({image:et,pin:We?.pin,apply:Le}):Le(null)}finally{P(!1)}},"capture"),X=s(()=>{Z(er),n&&!h.get(null)?.image&&F(!1,er)},"reportIssue"),ie=s(()=>{y(null,C.current),w(null),E?ee():d(!1)},"cancelIssue"),
Be=s(async()=>{await b()&&(w(null),A("question"),d(!1))},"submit");_(()=>{if(!c||!M.current)return;let le=M.current,ue=le.closest(".cs-ip"),ge=le.closest(".cs-b-tx"),We=ue.offsetHeight;return Nt(et=>{
let Le=ue.offsetHeight-We;if(We=ue.offsetHeight,!et.some(De=>De.target===le)){if(Le<=0)return;let De=le.getBoundingClientRect(),oe=ge.getBoundingClientRect();if(De.top-Le>=oe.bottom||De.bottom-Le<=oe.
top)return}le.scrollIntoView?.({block:"nearest"})},le,ue)},[c]);let Ke=G||L.choice==="Other"||L.addNote||L.image||E;_(()=>{c&&Ke&&!V&&!q&&!$&&U.current?.focus()},[c,Ke,V,q,$,T.key]);let Qe=Y?m("button",
{type:"button",className:"cs-b-link",onClick:ee,children:[a(O,{name:"note",size:14})," Review (",Y,")"]}):null;if(!c)return m("div",{className:"cs-pt-footer",children:[m("button",{type:"button",className:"\
cs-b-pm-btn","aria-label":"Playtest",onClick:()=>Z(null),children:[a(O,{name:"checklist",size:14}),"Playtest",B.length?a("span",{className:"cs-pt-badge",children:B.length}):null]}),i?a("span",{className:"\
cs-pt-note",title:i,children:i}):null,a("span",{className:"cs-grow"}),Qe,m("button",{type:"button",className:"cs-ip-btn",disabled:V,onClick:X,children:[a(O,{name:"flag",size:14}),"Report issue"]})]});
let te=s(()=>{B.length?Z(B[0]):g.length?A("list"):d(!1)},"back"),me=s(le=>{y(le.item?.key??null,null),Y===1&&Z(le.item??er)},"remove");return m("fieldset",{ref:M,className:"cs-pt-panel",disabled:V,"ar\
ia-label":"Playtest",children:[m("div",{className:"cs-b-pm-review",children:[a("b",{children:q?"Review feedback":$?"All checks":G?"Report issue":"Playtest"}),q&&r?m("span",{className:"cs-b-bn",children:[
"Build #",r]}):null,!$&&!q&&W>=0?m("span",{className:"cs-pt-progress",children:[W+1," of ",x.length]}):null,a("span",{className:"cs-grow"}),!q&&!$&&g.length?m("button",{type:"button",className:"cs-b-l\
ink",onClick:()=>A("list"),children:["All checks (",g.length,")"]}):null,q?null:Qe,a("button",{type:"button",className:"cs-ip-btn","aria-label":"Back to free play",onClick:()=>d(!1),children:a(O,{name:"\
chevron-down",size:14})})]}),q?a(KN,{answers:f,edit:le=>Z(le,!0),remove:me,send:Be,enabled:p,back:te}):$?a(NN,{items:g,choose:le=>Z(le)}):m(Ye,{children:[G?null:m(Ye,{children:[a("div",{className:"cs-\
pt-question",children:D.text}),a("div",{className:"cs-pt-row",children:[...D.replies,"Other"].map((le,ue)=>a("button",{type:"button",className:"cs-b-sugg-chip","aria-pressed":L.choice===le,onClick:()=>he(
{choice:le,outcome:le==="Other"?null:ue===0?"works":"issue"}),children:le},le))})]}),Ke?m("div",{className:"cs-pt-entry",children:[a(kv,{answer:L}),a("textarea",{ref:U,"aria-label":"Playtest feedback",
maxLength:1e3,placeholder:"What happened?",rows:2,value:L.note??"",onChange:le=>he({note:le.target.value,addNote:!0})}),L.image?a("button",{type:"button",className:"cs-ip-btn","aria-label":"Remove fra\
me",onClick:()=>he({image:"",pin:null}),children:a(O,{name:"close",size:14})}):null]}):null,m("div",{className:"cs-pt-row",children:[m("button",{type:"button",className:"cs-ip-btn",disabled:!n,onClick:()=>{
F(!0)},children:[a(O,{name:"location",size:14}),L.pin?"Edit pin":"Pinpoint"]}),L.image?null:a("button",{type:"button",className:"cs-ip-btn",disabled:!n,"aria-label":"Attach frame",onClick:()=>{F(!1)},
children:a(O,{name:"device-camera",size:14})}),!Ke&&L.choice?m("button",{type:"button",className:"cs-ip-btn",onClick:()=>he({addNote:!0}),children:[a(O,{name:"note",size:14}),"Add note"]}):null,a("spa\
n",{className:"cs-grow"}),G?a("button",{type:"button",className:"cs-ip-btn",onClick:ie,children:"Cancel"}):L.text?a("button",{type:"button",className:"cs-ip-btn",onClick:()=>y(T.key,null),children:"Cl\
ear"}):a("button",{type:"button",className:"cs-ip-btn",onClick:pe,children:"Skip"}),L.text.trim()?m("button",{type:"button",className:"cs-b-pm-btn go",onClick:pe,children:[ae?"Save & next":"Review",a(
O,{name:"arrow-right",size:14})]}):null]})]})]})}s(Av,"PlaytestPanel");var RN=["Left","Up","Down","Right"],BN=["A","B","Start","Select"];function MN(e,t){let n=new Map(Object.entries(e??{}).filter(([,l])=>typeof l=="string"&&l.trim()).map(([l,c])=>[l.toLowerCase().trim(),
c.trim().charAt(0).toUpperCase()+c.trim().slice(1)])),r=s(l=>n.get(l.toLowerCase()),"action"),o=new Map;for(let l of RN){if(!t[l].length)continue;let c=r(l)||r("D-pad");o.has(c)||o.set(c,[]),o.get(c).
push(l)}return[...[...o].flatMap(([l,c])=>c.every(u=>t[u].join()===sa[u].join())?{label:l,button:c.length===4?"D-pad":c.join(" / "),keys:[0,1].map(u=>c.map(p=>t[p][u])),pad:c.length===4}:c.map(u=>({label:l,
button:u,keys:[t[u]]}))),...BN.filter(l=>t[l].length).map(l=>({button:l.length===1?l+" button":l,label:r(l),keys:[t[l]]}))]}s(MN,"rows");function Sv({controls:e,bindings:t=sa,frameRef:n,active:r,stacked:o}){
let[i,l]=R([]);return _(()=>{if(!r){l([]);return}let c=s(d=>{if(!n.current||d.source!==n.current.contentWindow)return;let u=d.data;u?.cs===Wt.KEYS&&Array.isArray(u.keys)&&l(u.keys.slice(0,12)),u?.cs===
Wt.LISTENING&&l([])},"listen");return window.addEventListener("message",c),()=>window.removeEventListener("message",c)},[r,n]),a("aside",{className:o?"cs-pc stacked":"cs-pc","aria-label":"PC controls",
children:m("div",{className:"cs-pc-inner",children:[m("div",{className:"cs-pc-heading",children:[a(O,{name:"record-keys",size:16}),"PC controls"]}),MN(e,t).map(({label:c,button:d,keys:u,pad:p})=>m("di\
v",{className:"cs-pc-row",children:[m("div",{className:"cs-pc-name",children:[o?d:c||d,!o&&c&&c!==d?a("span",{children:d}):null]}),a("div",{className:"cs-pc-caps",children:u.map(f=>a("div",{className:p?
"cs-pc-pad":"",children:f.map(h=>a("kbd",{className:r&&i.includes(h)?"held":"",children:h},h))},f[0]))}),o&&c&&c!==d?a("div",{className:"cs-pc-action",children:c}):null]},d))]})})}s(Sv,"PcControls");async function PN({game:e,stored:t,image:n,text:r,canUseBackend:o}){if(!t||!o())return;let{path:i,failure:l}=await ur(e,n);o()&&(i?Xc(t,[{key:i,path:i,name:"this frame"}],r):(Zs(t,r),z.notify({kind:"w\
arning",message:`The screenshot was not saved: ${l}`})))}s(PN,"attachFrame");async function Ev({bridge:e,game:t,stored:n,canUseBackend:r}){r()&&await PN({game:t,stored:n,canUseBackend:r,image:await e.
snap(),text:`About what ${t.title} shows here: `})}s(Ev,"askAboutMoment");var TN=300,_N=220,Cv=176,Yf=16,IN=40,DN=760,ON=.74;function GN(e,t,n){let[r,o]=R({width:0,height:Rn});return ce(()=>{let i=e.current,l=i?.parentElement,c=i?.closest(".cs-b-tx"),d=i?.querySelector(".cs\
-ip-body");if(!l||!c||!d)return;let u=s(()=>{let f=Math.round(window.innerHeight*(t?.38:ON));if(t&&n==="screen"){let h=i.offsetHeight-d.offsetHeight,g=Math.max(0,l.getBoundingClientRect().bottom-i.getBoundingClientRect().
bottom),x=c.clientHeight-g-h-2*Yf-IN,y=Math.min(f,3*Rn);f=Math.max(y,Math.min(x,4*Rn))}o({width:i.clientWidth,height:f})},"measure"),p=Nt(u,i,l,c);return window.addEventListener("resize",u),u(),()=>{p?.(),
window.removeEventListener("resize",u)}},[t,n]),r}s(GN,"useRoom");function LN(e){let[t,n]=R(!1);return _(()=>{let r=s(()=>n(!!e.current&&document.fullscreenElement===e.current),"change");return document.
addEventListener("fullscreenchange",r),()=>document.removeEventListener("fullscreenchange",r)},[]),t}s(LN,"useFullScreen");function vi({ctx:e,game:t,stored:n,note:r,report:o,build:i,delivery:l,onSend:c,
onClose:d,onFrame:u}){let p=`build:${t.id}`,f=re(qt),h=f===p,g=tt(Sl);_(()=>{(f===null||f==="page")&&Ft(p)},[f,p]),_(()=>()=>vn(p),[p]);let[x,y]=R(0),[b,S]=Xi(e),v=g(),A=tt(Us)&&v,{key:k,actionsReady:w,
canUseBackend:E}=tt(hr),{player:N,opened:C}=$o({scope:"build",id:t.id,reload:x,game:t,queryFn:El(t.id,g),enabled:h,canRequest:v,followBuild:!0,target:k}),K=I(null),P=I(null),U=Ge(je=>{P.current=je,u(je)},
[u]),M=I(null),B=`${C}:${N.data?.buildId??N.data?.romSha256}`,T=h&&N.data?.url?`${B}:${N.data.url}`:null,G=I([]);_(()=>{let je=G.current.filter(Oe=>Oe.frame===P.current);if(G.current=A?[]:je,A)for(let Oe of je)
Oe.submit()},[T,A]);let[L,D]=R(null),q=L&&L.frame===T&&h?L:null,$=jn({ctx:e,frameKey:T,frameRef:P,scopeRef:K,visible:h&&!q}),W=nv($),{aside:ae}=tt(hi),[Y,V]=R(()=>!ae&&b.panel),[ne,Z]=R(!1),ee=Y&&!q&&
!W.active,he=GN(K,ee,b.view),pe=LN(M),F=!!ae&&!W.active&&!Y,X=he.width<(W.active?DN:Cv+320+2*Yf),ie=$f(k,t.id,n,i?.n,N.data?.buildId??N.data?.romSha256),Be=I(b.panel);_(()=>{Be.current!==b.panel&&(Be.
current=b.panel,V(b.panel))},[b.panel]),_(()=>D(null),[T,ie]),_(()=>{if(!W.active)return;let je=s(Oe=>{Oe.key==="Escape"&&!Oe.target?.closest?.("textarea, input")&&W.cancel()},"escape");return window.
addEventListener("keydown",je),()=>window.removeEventListener("keydown",je)},[W.active]);let Ke=N.data?.skins??[],Qe=I(null),te=s(je=>Ke.some(Oe=>Oe.id===je),"has"),me=Qe.current?.frame===T?Qe.current.
id:null,le=te(b.finish)?b.finish:me??N.data?.skin??"";te(le)&&(Qe.current={frame:T,id:le});let ue=fe(()=>`view=${b.view}&color=${le}`,[T]),ge=!!N.data?.url&&$.frame.ready,We=t.state==="ready"&&t.rom?.
sha256&&t.rom.sha256===N.data?.romSha256&&Ul(t)===(N.data.buildId??N.data.romSha256),et=h&&ge&&w&&A&&!$.frame.paused&&!q&&!W.active,Le=re(pr)[t.id],oe=l?.gameId===t.id&&l.at===t.presentedAt&&(!Le||Le.
t===l.at)&&We&&t.imageVersion!==void 0?t:null,Ne=dn(oe,et),Ue=ra({ctx:e,frameKey:T,frameRef:P,snap:$.snap,canUseBackend:E,gameId:Ne&&!Ne.thumb?oe.id:null,playing:et}),Ce=s(()=>{$.send(At.VIEW,{view:b.
view}),$.send(At.FINISH,{id:le})},"sync");_(()=>{ge&&Ce()},[ge,b.view,le]);let He=X?0:F?_N:W.active?TN:Cv,ht=pe?{width:screen.width,height:screen.height}:{width:Math.max(160,he.width-He-2*Yf),height:Math.
max(Rn,he.height)},be=gg(b.view,b.scale,ht);_(()=>{F&&K.current?.scrollIntoView?.({block:"end"})},[F,be.height]);let at={onAsk:s(()=>{Ev({bridge:$,game:t,stored:n,canUseBackend:E})},"onAsk"),onAnnotate:W.
start,onShot:s(()=>$.press("screenshot"),"onShot")},Se=s(async()=>{let je=P.current;if(je){Z(!0);try{await ov({bridge:$,build:i?.n??null,game:t,notes:W.notes,stored:n,canUseBackend:E,sameFrame:s(()=>P.
current===je,"sameFrame"),defer:s(Oe=>G.current.push({frame:je,submit:Oe}),"defer")})}finally{Z(!1)}}},"done"),se=a(Sv,{controls:t.card?.controls,bindings:$.frame.buttons,frameRef:P,active:ge&&!q&&!$.
frame.paused,stacked:ee&&!X},B),Je=W.active?a(av,{annotate:W,layout:X?"tabs":"side"}):F?m("div",{className:"cs-ip-aside",children:[se,ae]}):se,Ze=N.data?.url&&a(Av,{bridge:$,build:i?.n,canUseBackend:E,
ctx:e,enabled:A&&ge,frameRef:P,game:t,note:r,onSend:c,open:Y,ready:ge,report:o,sessionKey:ie,setOpen:V,onPin:s(je=>D({...je,frame:T}),"onPin")},ie),Pe=W.active?a(iv,{busy:ne,count:W.marks.length,onCancel:W.
cancel,onDone:s(()=>{Se()},"onDone"),title:t.title}):a(sv,{...at,fits:be.fits,finish:le,frame:$.frame,build:i?.n,onClose:d,onFull:s(()=>{M.current?.requestFullscreen?.()?.catch?.(()=>{})},"onFull"),onMore:s(
je=>je==="restart"?$.press("restart"):$.press("record-video"),"onMore"),prefs:b,ready:ge,setPrefs:S,skins:Ke,title:t.title}),Xe=h?m("div",{className:q?"cs-ip-stage marking":"cs-ip-stage",children:[a(Pn,
{game:t,onRefresh:s(()=>y(je=>je+1),"onRefresh"),player:N,refreshing:N.isFetching}),a("div",{className:"cs-ip-screen","data-view":b.view,inert:q?!0:void 0,ref:M,children:a("div",{className:"cs-ip-fit",
style:{width:`${be.width}px`,height:`${be.height}px`},children:a(Tn,{ctx:e,frameKey:B,frameRef:U,game:t,onLoad:Ue,player:N,query:ue,ready:ge,visible:!0})})}),q?a(vv,{capture:q,cancel:s(()=>D(null),"ca\
ncel")}):null]}):a(mr,{onBring:s(()=>Ft(p),"onBring"),where:"Playing beside the chat"});return m("div",{"aria-label":`Play ${t.title}`,className:`cs-ip${X?" narrow":""}${ee?" testing":""}`,ref:K,children:[
q?null:Pe,m("div",{className:"cs-ip-body",children:[Xe,X?null:Je]}),X?Je:null,a("div",{hidden:!!(q||W.active||!h),children:Ze})]})}s(vi,"InlinePlayer");var FN=new Set(["project_create","project_create_blank","project_select"]);function Kv(e,t){if(e?.projectRoot)return e.projectRoot;for(let n of t)for(let r of n.kind==="tools"?n.tools:[])if(FN.has(Tt(
r.name))&&r.info?.projectRoot)return r.info.projectRoot;return null}s(Kv,"rootOf");var xd=/\s*\((recommended|suggested)\)\s*$/i;function zN({stored:e,item:t}){let n=t.payload??{},r=Array.isArray(n.questions)&&n.questions.length?n.questions:[{qid:"q0",question:n.question??"",choices:n.
choices??[]}],[o,i]=R({}),[l,c]=R({}),[d,u]=R(!1),p=r.every(x=>o[x.qid]),f=s((x,y)=>i(b=>({...b,[x]:y})),"pick"),h=I(null);_(()=>{let x=s(y=>{let b=y.target;if(y.metaKey||y.ctrlKey||y.altKey||b&&/^(INPUT|TEXTAREA|SELECT)$/.
test(b.tagName??"")||b?.isContentEditable)return;let S=Number(y.key),v=r.find(k=>!o[k.qid])??r[r.length-1],A=Array.isArray(v?.choices)?v.choices:[];S>=1&&S<=A.length&&(y.preventDefault(),f(v.qid,A[S-1]))},
"onKey");return window.addEventListener("keydown",x),()=>window.removeEventListener("keydown",x)},[o]);let g=s(async()=>{u(!0);try{await of(e,t,o)}finally{u(!1)}},"send");return m("div",{className:"cs\
-b-qs",ref:h,children:[...r.map((x,y)=>m("div",{className:"cs-b-q",children:[m("p",{className:"cs-b-qt",children:[r.length>1?a("span",{className:"cs-faint",children:`${y+1} of ${r.length} · `}):null,
x.question]}),a("div",{className:"cs-b-choices",children:(Array.isArray(x.choices)?x.choices:[]).map((b,S)=>{let v=xd.test(b),A=b.replace(xd,"");return m("button",{"aria-pressed":o[x.qid]===b,className:"\
cs-b-choice",onClick:s(()=>f(x.qid,b),"onClick"),type:"button",children:[a("kbd",{children:S+1}),a("span",{className:"cs-grow",children:A}),v?a("span",{className:"cs-b-sugg",children:"Suggested"}):null]},
b)})}),a("input",{"aria-label":"Your own answer",className:"cs-b-own",onChange:s(b=>{let S=b.target.value;c(v=>({...v,[x.qid]:S})),f(x.qid,S.trim()?S:void 0)},"onChange"),placeholder:"Or type your own\
 answer",value:l[x.qid]??""})]},x.qid)),m("div",{className:"cs-row",children:[a(j,{disabled:!p||d,onClick:s(()=>{g()},"onClick"),size:"sm",variant:"outline",children:d?"Sending…":"Send answer"}),a("\
span",{className:"cs-faint cs-grow",children:`${Re} is waiting for you`}),a(j,{onClick:s(()=>Qn(e),"onClick"),size:"sm",variant:"ghost",children:"Answer in full chat"})]})]})}s(zN,"BuildQuestions");function Nv({
stored:e,item:t}){let n=t.payload??{},r=t.kind==="approval",o=(Array.isArray(n.choices)&&n.choices.length?n.choices:["once","deny"]).filter(i=>Ca[i]);return m("div",{className:`cs-b-card ${r?"warn":"a\
sk"}`,"data-prompt":"open",children:[m("div",{className:"cs-row",children:[a(O,{name:r?"shield":"comment-discussion",size:14}),a("b",{children:r?`${Re} needs your OK`:`${Re} is asking`})]}),r?a("p",{className:"\
cs-small",children:n.description||n.tool_name||"A protected action"}):null,r&&n.command?a("pre",{className:"cs-b-cmd",children:n.command}):null,r?m("div",{className:"cs-row",children:[...o.map(i=>a(j,
{onClick:s(()=>{of(e,t,i)},"onClick"),size:"sm",variant:i==="deny"?"ghost":"outline",children:Ca[i]},i)),a("span",{className:"cs-grow"}),a(j,{onClick:s(()=>Qn(e),"onClick"),size:"sm",variant:"ghost",children:"\
Answer in full chat"})]}):a(zN,{item:t,stored:e})]})}s(Nv,"BuildPromptCard");function Rv({chat:e,onStop:t}){let n=Bn(!!e?.busy);if(!e?.busy)return null;let r=n-(e.lastEventAt??n),o=[...e.items].reverse().find(f=>f.kind==="tools"&&f.tools.some(h=>h.state==="running")),i=o?[...o.
tools].reverse().find(f=>f.state==="running"):null,l=e.waiting||e.items.some(f=>(f.kind==="clarify"||f.kind==="approval")&&!f.answered),c=i&&/rom_build|web_build|toolchain_prepare|emulator_step|emulator_replay|flash/.
test(i.name),d="",u,p=null;return l?(d="wait",u=`${Re} is waiting for your answer`):(e.unreachable??0)>=3?(d="warn",u="Reconnecting to Hermes…",p="The work carries on; this page catches up when it r\
econnects."):(u=i?`${Re} is ${Qt(i)[0].replace(/^./,f=>f.toLowerCase())}`:e.activity==="writing"?`${Re} is writing`:e.activity==="compacting"?`${Re} is tidying up the conversation`:e.activity==="prepa\
ring"?`${Re} is getting the next step ready`:`${Re} is thinking`,r>=(c?6e5:18e4)?(d="stuck",u=`${Re} has been quiet for ${Math.floor(r/6e4)} minutes`,p="It may be stuck. Look in the full chat, or stop\
 it."):r>=45e3?p=c?`Nothing new for ${Math.round(r/1e3)}s. That is normal for this step.`:`Nothing new for ${Math.round(r/1e3)}s. Still working.`:p=r<3e3?"just now":`last update ${Math.round(r/1e3)}s \
ago`),!d&&r<45e3&&e.items.length?null:m("div",{"aria-live":"polite",className:`cs-b-status ${d}`,role:"status",children:[a("span",{className:d==="wait"?"cs-b-pulse wait":d==="stuck"||d==="warn"?"cs-b-\
pulse off":"cs-b-pulse"}),a("b",{children:u}),p?a("span",{className:"cs-faint",children:p}):null,a("span",{className:"cs-grow"}),e.turnStartedAt?a("span",{className:"cs-b-dur",children:ea(n-e.turnStartedAt)}):
null,d==="stuck"&&e.stored?a(j,{onClick:s(()=>Qn(e.stored),"onClick"),size:"sm",variant:"ghost",children:"Open full chat"}):null,d==="stuck"?a(j,{onClick:t,size:"sm",variant:"outline",children:"Stop"}):
null]})}s(Rv,"BuildStatus");function Bv(e,t,n){return _(()=>{t&&n&&Hp(e,t)},[t,n,e.workspace]),(r,o,i,l)=>{let c=Ae.get()[t];return St()?!1:l?.onAccepted&&c?.runtime&&(wr(c)||c.busy&&!c.lost?.length)?Yb(e,t,r,i,l.onAccepted):t?Cr(
t,r,o,i,l):!1}}s(Bv,"useReplyQueue");function Mv(e){return e?.runtime&&pt()&&!e.opening&&!e.lost?.length&&!e.resuming&&!e.delivering&&e.outbox?.connection===Pt()&&!St()}s(Mv,"ready");function Vf(e,t){
return!e?.outbox?.rows.includes(t)||e.lost?.length?!1:t.retry?!e.busy&&!e.queued?.length&&wr(e)===t:e.busy||t.uncertain}s(Vf,"canSendNow");async function Pv(e,t){let n=Ae.get()[e];if(!Mv(n)||!Vf(n,t))
return;if(!n.busy)return _v(e,t);let r={...t,uncertain:!0},o=n.outbox.rows.map(u=>u===t?r:u),i=n.items.length;if(!co(e,o,u=>({...u,delivering:r})))return;let l;try{l=await ft("session.steer",{session_id:n.
runtime,text:pc(t.text,t.attachments)})}catch(u){["session_idle","stale_generation","execution_not_ready","unsupported_control"].includes(u?.data?.reason)&&(l={delivered:!1})}let c=Ae.get()[e];if(c?.delivering!==
r)return;let d=c.outbox.rows;if(l?.status==="queued"){let u={...t,kind:"user",followup:!0,at:Date.now()},p=c.items.findIndex((h,g)=>g>=i&&h.kind==="end"),f=[...c.items];f.splice(p<0?f.length:p,0,u),Tv(
e,r,f);return}else l?.delivered===!1?(co(e,d.map(u=>u===r?{...t,uncertain:!1}:u)),z.notify({kind:"warning",message:"Could not send now. Message still queued."})):z.notify({kind:"warning",message:"Deli\
very unconfirmed. Check the conversation before retrying."});Ie(e,u=>({...u,delivering:null}))}s(Pv,"sendQueued");function Tv(e,t,n){let{outbox:r}=Ae.get()[e],o=r.rows.filter(l=>l!==t),i=s(l=>({...l,items:n,
delivering:null}),"finish");co(e,o,i)||Ie(e,l=>i({...l,outbox:{...r,rows:o}}))}s(Tv,"finishDelivery");async function _v(e,t){let n=Ae.get()[e];if(n.heldPick||n.queued?.length)return;let r={...t,retry:!0,
uncertain:!1},o=n.outbox.rows.map(c=>c===t?r:c);if(!co(e,o,c=>({...c,delivering:r})))return;let i=await Cr(e,t.text,t.text,t.attachments,{mustLand:!0,queuedReply:r}),l=Ae.get()[e];l?.delivering===r&&(i?
Tv(e,r,l.items):Ie(e,c=>({...c,delivering:null})))}s(_v,"deliver");function Iv(){let e=s(()=>{for(let r of Object.keys(Ae.get())){let o=Ae.get()[r],i=wr(o);!i||i.retry||o.busy||o.queued?.length||o.heldPick||
!Mv(o)||_v(r,i)}},"drain"),t=Ae.listen(e),n=Hs.listen(e);return()=>{t(),n()}}s(Iv,"watchQueue");function UN(e,t){return t.uncertain&&e.delivering!==t?"Delivery unconfirmed":t.retry?"Waiting for retry":e.lost?.length?"Waiting · sent when you continue":`Queued · ${Re} reads this when it finishes`}
s(UN,"label");function Dv({chat:e,stored:t,item:n}){let r=Vo(),o=e.delivering===n,i=!!(r||e.delivering||!e.runtime||e.opening);return m("div",{className:"cs-b-user queued",children:[m("div",{className:"\
cs-b-qlabel",children:[a("span",{children:UN(e,n)}),Vf(e,n)&&a("button",{type:"button",disabled:i,onClick:()=>{Pv(t,n)},children:o?"Sending…":n.uncertain||n.retry?"Try again":"Send now"}),n.uncertain&&
!o&&a("button",{type:"button",disabled:i,onClick:()=>Qb(t,n),children:"Dismiss"})]}),n.attachments?.length>0&&a("div",{className:"cs-b-chips",children:n.attachments.map(l=>a(di,{item:l},Yn(l)))}),a("s\
pan",{children:n.text})]})}s(Dv,"QueuedReply");var jN=".cs-b-user, .cs-b-her > *, .cs-b-bc > *";function Ov(e,t){for(let n=0;n<e.length;n+=1){let r=e[n].getBoundingClientRect();if(r.bottom>t)return{index:n,node:e[n],box:r}}return null}s(Ov,"firstVisibleTurn");function Gv(e,t,n,r){if(!t)return null;
let o=null,i=0,l=null,c=0;for(let d=t.index;d<Math.min(e.length,t.index+2);d+=1)for(let u of e[d].querySelectorAll(jN)){let p=u.getBoundingClientRect();!o&&p.top>=n&&p.top<r&&(o=u,i=p.top),p.top<n&&p.
bottom>n&&(l=u,c=p.top)}return o?{node:o,offset:i-n}:l?{node:l,offset:c-n}:{node:t.node,offset:t.box.top-n}}s(Gv,"placeFromTurns");function Lv(e){let{top:t,bottom:n}=e.getBoundingClientRect(),r=e.querySelectorAll(
"[data-turn]");return Gv(r,Ov(r,t),t,n)}s(Lv,"readingPlace");var ja=new Map;function Fv(e,t,n){if(n)return ja.delete(e),null;let{top:r,bottom:o}=t.getBoundingClientRect(),i=t.querySelectorAll("[data-t\
urn]"),l=Ov(i,r);return e&&l?ja.set(e,{turn:l.node.dataset.turn,into:r-l.box.top}):ja.delete(e),Gv(i,l,r,o)}s(Fv,"trackScrollPlace");function Qf(e,t,n){let r=t.findIndex(o=>o.key===ja.get(e)?.turn);return r===
-1?null:Math.max(n,t.length-r)}s(Qf,"placeLimit");function zv(e,t){let n=ja.get(e),r=n&&[...t.querySelectorAll("[data-turn]")].find(o=>o.dataset.turn===n.turn);if(r){let o=r.getBoundingClientRect();t.
scrollTop+=o.top-t.getBoundingClientRect().top+Math.min(n.into,Math.max(0,o.bottom-o.top-64))}}s(zv,"returnToPlace");function Uv(e,t=Date.now()){return e?.length===1&&!!e[0].submission&&t-e[0].at<1e3}
s(Uv,"firstSend");function jv(e){for(let t of e?.getAnimations?.({subtree:!0})??[])t.animationName==="cs-b-in"&&t.finish()}s(jv,"settleEntries");var qN={added:"+",changed:"~",removed:"−"};function qv(e,t,n){let r=e.asset?.replace(/^file:\/\//,""),o=r&&(li(r)?r:ci(t,r));return o?{path:o,version:n,kind:Pr(o),step:e.text}:null}s(qv,"changeImage");
function Wv(e,t){let n=od(e,t).filter(p=>p.kind!=="Image"||/cover\.png$/i.test(p.path)),o=(e.report?.changes??[]).map(p=>({...p,image:qv(p,t,e.reportAt?`reply:${e.reportAt}`:"card")})),i=o.find(p=>p.kind!==
"removed"&&Df.test(p.image?.path??""))?.image.path??e.assets.find(p=>!p.looked&&p.kind!=="Playtest frame")?.path??null,l=[...new Set([...o.filter(p=>p.kind==="changed"&&p.image).map(p=>p.image.path),...n.
map(p=>p.path)])].slice(0,2),c=e.report&&e.end?.at?`reply:${e.end.at}`:"card",d=[...new Set([i,...n.map(p=>p.path)])].filter(p=>p&&!o.some(f=>f.image?.path===p)).slice(0,6);return{changes:[...o,...d.map(
p=>({kind:"changed",text:Rt(p),unlisted:!0,image:qv({asset:p,text:Rt(p)},t,c)}))],edited:l,primary:i}}s(Wv,"buildCardArt");function WN({path:e,from:t,to:n,actions:r,alone:o=!1,onOpen:i,onSend:l}){let c=t?
`reply:${t}`:null,d=n?`reply:${n}`:null,u=eo(t?e:null,c),p=eo(e,d),f=tt(pn),[h,g]=R(null),x=u.state==="ok"&&u.asset.earlier;if(p.state!=="ok"||!x&&!o)return null;let y=p.asset.sprite?.name||p.asset.name,
b=s(async()=>{g("busy");try{let A=await ye(eh,{path:e,root:f,version:u.asset.versionId},2e4);if(!A?.ok)throw new Error(A?.error??"It could not be put back.");Hl(e,A.path),g("undone")}catch(A){g(null),
z.notify({kind:"error",message:`Could not undo ${y}: ${Ee(A).message}`})}},"undo"),S=s((A,k,w)=>a("button",{"aria-label":x?`Look closer at ${k.toLowerCase()} version of ${y}`:`Look closer at ${y}`,className:w?
"cs-b-ba-side now":"cs-b-ba-side",onClick:s(E=>i?.({path:e,version:w?d:c,kind:Pr(e),step:k},E.currentTarget),"onClick"),type:"button",children:a(yo,{loaded:A})}),"side"),v=x&&r&&h!=="kept";return m("d\
iv",{className:"cs-b-ba",children:[m("div",{className:"cs-b-ba-pair",children:[x?S(u.asset,"Before",!1):null,x?a("span",{"aria-hidden":!0,className:"cs-b-ba-arrow",children:"→"}):null,S(p.asset,x?"A\
fter":y,!0),x?null:a("span",{className:"cs-b-ba-cap",children:y}),v&&h!=="undone"?a(j,{disabled:h==="busy",onClick:s(()=>g("kept"),"onClick"),size:"sm",variant:"outline",children:"Keep"}):null,v&&h!==
"undone"?a(j,{disabled:h==="busy",onClick:s(()=>{b()},"onClick"),size:"sm",variant:"outline",children:h==="busy"?"Undoing…":"Undo"}):null]}),v&&h==="undone"?m("div",{className:"cs-row",children:[a("\
span",{className:"cs-small cs-grow",children:`Put back the earlier ${y}. Rebuild to see it in the game.`}),a(j,{onClick:s(()=>l?.(`I put back the earlier version of ${Rt(e)}. Please build the game aga\
in.`),"onClick"),size:"sm",children:"Rebuild"})]}):null]})}s(WN,"BeforeAfter");function $v({change:e,onOpen:t}){return m("li",{"data-kind":e.kind,children:[a("span",{"aria-hidden":!0,className:"cs-b-b\
c-mark",children:qN[e.kind]??"~"}),e.image?a(Oa,{asset:e.image,onOpen:t,size:"xs"}):null,a("span",{children:e.text})]})}s($v,"ChangeRow");function $N({change:e,onOpen:t}){let{state:n}=eo(e.image.path,
e.image.version);return n==="none"?null:a($v,{change:e,onOpen:t})}s($N,"UnlistedRow");function HN({changes:e,onOpen:t}){return a("ul",{className:"cs-b-bc-changes",children:e.map((n,r)=>a(n.unlisted?$N:
$v,{change:n,onOpen:t},r))})}s(HN,"ChangeList");function Hv({icon:e,tone:t}){return a("span",{className:t?`cs-b-bc-ico ${t}`:"cs-b-bc-ico",children:a(O,{name:e,size:13})})}s(Hv,"Mark");function Jf({icon:e,
tone:t,lines:n,one:r=!1}){return a("ul",{className:r?"cs-b-bc-lines one":"cs-b-bc-lines",children:n.map((o,i)=>m("li",{children:[a(Hv,{icon:e,tone:t}),a("span",{children:o})]},i))})}s(Jf,"Lines");function wi({
heading:e,wide:t=!1,children:n}){return m("div",{className:t?"cs-b-bc-wide":void 0,children:[a("span",{className:"cs-eyebrow",children:e}),n]})}s(wi,"Section");function Yv({art:e,primary:t,replay:n,play:r,
build:o,parts:i,report:l,at:c,isLast:d,line:u=!1,chatBusy:p,onOpenAsset:f,onSend:h,playLabel:g}){let[x,y]=R(!1),b=o?.state==="failed",{changes:S,edited:v}=e,{tested:A,failed:k,untested:w}=Zb(l),E=l?.notes??
[],N=l?.difficulty,C=i.unfinished,K=b?`Build #${o.n} didn’t finish`:l?.title??o?.title??(t?Rt(t):"Done"),P=l?.summary,U=[...new Set([t,...v])].filter(Boolean),M=[[A.length,"check","ok","play-tested"],
[k.length,"close","bad","failed"],[w.length,"circle-large",null,"not tested"],[E.length,"warning","warn",E.length===1?"note":"notes"]].filter(([L])=>L),B=P||S.length||M.length||N||C||n,T=U.map(L=>a(WN,
{actions:d&&!p,alone:!o&&L===t,from:i.startedAt,onOpen:f,onSend:h,path:L,to:i.endedAt},L)),G=u&&!b;return m("div",{className:b?"cs-b-bc bad":G?"cs-b-bc line":"cs-b-bc","data-build":o?.n??void 0,children:[
b?null:r,...G?T:[],m("div",{className:"cs-b-bc-info",children:[a("b",{className:"cs-b-bc-title",title:G?K:void 0,children:K}),b?null:m("div",{className:"cs-b-bc-meta",children:[a("span",{children:[o?`\
Build #${o.n}`:null,c?Is(c):null].filter(Boolean).join(" · ")}),o?.state==="unknown"?a("span",{children:"Outcome unknown"}):null,C?a("span",{className:"cs-b-bc-unfinished",children:"Unfinished"}):null,
g]}),b&&i.buildFailed?a("pre",{className:"cs-b-cmd",children:i.buildFailed}):null,r&&i.note?a("p",{className:"cs-b-bc-note",children:i.note}):null,...G?[]:T,M.length?a("ul",{className:"cs-b-bc-counts",
children:M.map(([L,D,q,$])=>m("li",{children:[a(Hv,{icon:D,tone:q}),a("b",{children:L}),a("span",{children:$})]},$))}):null,b&&d&&!p?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>h?.("The bu\
ild failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Re} to fix it`})}):null,B?m("button",{"aria-expanded":x,className:"cs-b-link cs-b-bc-more",onClick:s(
()=>y(!x),"onClick"),type:"button",children:["Details",a(O,{name:x?"chevron-down":"chevron-right",size:11})]}):null]}),x?m("div",{className:"cs-b-bc-details",children:[P?a("p",{className:"cs-b-bc-sum \
cs-b-bc-wide",children:P}):null,C?m("div",{className:"cs-b-bc-unfinished-why cs-b-bc-wide",children:[a("span",{className:"cs-eyebrow",children:"Unfinished"}),...[C.reason,C.notCurrent,...C.notVerified].
filter(Boolean).map((L,D)=>a("p",{children:L},D))]}):null,S.length?a(wi,{heading:S.every(L=>L.kind==="added")?"Made":"Changed",wide:!0,children:a(HN,{changes:S,onOpen:f})}):null,n?a("div",{className:"\
cs-b-bc-wide",children:n}):null,A.length?a(wi,{heading:"Play-tested",wide:!0,children:a(Jf,{icon:"check",lines:A,tone:"ok"})}):null,k.length?a(wi,{heading:"Failed",wide:!0,children:a(Jf,{icon:"close",
lines:k,tone:"bad"})}):null,w.length?a(wi,{heading:"Not tested",children:a(Jf,{icon:"circle-large",lines:w,one:!0})}):null,E.length?a(wi,{heading:"You might notice",children:E.map((L,D)=>a("p",{children:L},
D))}):null,N?a(wi,{heading:"Difficulty",children:a("p",{children:N})}):null]}):null]})}s(Yv,"BuildCard");function Vv({stored:e,suggestions:t}){return!e||!t?.length?null:a("div",{className:"cs-b-next-s\
teps",children:t.map(n=>a("button",{className:"cs-b-sugg-chip",onClick:s(()=>Zs(e,n),"onClick"),type:"button",children:n},n))})}s(Vv,"NextSteps");function Qv({frames:e,onOpen:t}){let[n,r]=R(0),[o,i]=R(!1),l=Math.min(n,e.length-1),c=e[l],{state:d}=$t(c.path,c.version),u=l===e.length-1;return _(()=>{if(!o||d==="loading")return;if(d==="none"){i(!1);
return}let p=setTimeout(()=>{l+1<e.length?r(l+1):i(!1)},350);return()=>clearTimeout(p)},[o,l,e.length,d]),m("div",{className:"cs-b-replay",children:[a(Oa,{asset:c,onOpen:t,size:"lg"}),m("div",{className:"\
cs-col",children:[a("b",{children:"Playtest"}),d==="none"?a("span",{className:"cs-faint cs-small",children:"Frame unavailable"}):null,e.length>1?m("div",{className:"cs-col",children:[a("span",{className:"\
cs-faint cs-small",children:`Frame ${l+1} of ${e.length}`}),a("input",{"aria-label":"Playtest frame",max:e.length,min:1,onChange:s(p=>{i(!1),r(Number(p.target.value)-1)},"onChange"),type:"range",value:l+
1}),m("button",{className:"cs-b-link",onClick:s(()=>{!o&&u&&r(0),i(!o)},"onClick"),type:"button",children:[a(O,{name:o?"debug-pause":"play",size:12}),o?"Pause":l>0&&!u?"Resume":"Replay frames"]})]}):null]})]})}
s(Qv,"FrameReplay");var YN="800px 0px",Jv=new WeakMap;function VN(e,t){let n=e.closest(".cs-b-tx"),r=Jv.get(n);if(!r){let o=new Map;r={targets:o,observer:new IntersectionObserver(i=>{for(let l of i)l.isIntersecting&&o.get(
l.target)?.()},{root:n,rootMargin:YN})},Jv.set(n,r)}return r.targets.set(e,t),r.observer.observe(e),()=>{r.targets.delete(e),r.observer.unobserve(e)}}s(VN,"whenNear");function Xv(){let e=I(null),[t,n]=R(
typeof IntersectionObserver!="function");return _(()=>t||!e.current?void 0:VN(e.current,()=>n(!0)),[t]),[e,t]}s(Xv,"useNearView");var Xf=new Map;function Zv(e,t){let[n,r]=R(()=>e!=null&&Xf.has(e)?Xf.get(e):t);return[n,s(i=>r(l=>{let c=typeof i=="function"?i(l):i;return e!=null&&Xf.set(e,c),c}),"set")]}s(Zv,"useKeptState");var QN=s(()=>window.matchMedia?.("(prefers-reduced-motion: reduce)").matches===!1,"moves");function ew(e){let[t,n]=R({shown:e,moved:!1,closing:!1});return t.shown!==e&&n({shown:e,moved:!0,closing:!e&&
QN()}),{drawn:e||t.closing,moved:t.moved,onTransitionEnd:s(r=>{r.target===r.currentTarget&&n(o=>({...o,closing:!1}))},"onTransitionEnd")}}s(ew,"useFoldBody");var yd="cs-b-fold";function JN({text:e}){let t=I(null),[n,r]=R(!1),[o,i]=R(!1),l=I(""),c=s(()=>i(t.current.scrollHeight>2*parseFloat(window.getComputedStyle(t.current).lineHeight)),"measure");ce(()=>{
(!o||!e.startsWith(l.current))&&c(),l.current=e},[e]),ce(()=>Nt(c,t.current),[]);let d=s(()=>{t.current.dispatchEvent(new window.CustomEvent(yd,{bubbles:!0,detail:{closing:n}})),r(!n)},"flip");return a(
"span",{...o?{"aria-expanded":n,onClick:s(()=>{window.getSelection().isCollapsed&&d()},"onClick"),onKeyDown:s(f=>{(f.key==="Enter"||f.key===" ")&&(f.preventDefault(),d())},"onKeyDown"),role:"button",tabIndex:0}:
{},className:"cs-b-said-text","data-open":n?"true":"false",ref:t,children:e})}s(JN,"Thought");function vd({item:e,thought:t,root:n,onOpenAsset:r}){return a("div",{className:t?"cs-b-tool cs-b-thought":
"cs-b-tool cs-b-note",children:m("div",{className:"cs-b-tool-line cs-b-said",children:[a("span",{className:"cs-b-ico",children:a(O,{name:t?"thinking":"comment",size:12})}),t?a(JN,{text:e.text.trim()}):
a(Cn,{featuredPaths:[],item:e,onOpenAsset:r,root:n})]})})}s(vd,"Said");function XN({item:e}){let t=e.answers??(e.answered&&e.answered!=="answered"&&e.answered!=="answered elsewhere"?[e.answered]:[]);return m(
"div",{className:"cs-b-tool","data-state":"done",children:[m("div",{className:"cs-b-tool-line",children:[a("span",{className:"cs-b-ico",children:a(O,{name:"check",size:12})}),a("span",{className:"cs-b\
-tool-name",children:e.kind==="approval"?"You answered an approval":"You answered"})]}),t.length?a("div",{className:"cs-b-chips",children:t.map((n,r)=>a("span",{className:"cs-b-chip",children:String(n).
replace(xd,"")},r))}):null]})}s(XN,"Answered");function us({at:e,since:t,children:n}){return m("div",{className:"cs-b-tr",children:[a("span",{className:"cs-b-tr-at",children:e&&t?ea(e-t):""}),n]})}s(us,
"TraceRow");function ZN({assets:e}){let t=e.slice(-4);return a("span",{"aria-hidden":!0,className:"cs-b-stack",children:t.map(n=>a("span",{className:"cs-b-stack-i",children:a(fi,{asset:n})},`${n.path}\
#${n.version}`))})}s(ZN,"AssetStack");function qa({parts:e,live:t,startedAt:n,endedAt:r,status:o,root:i,onOpenAsset:l,foldKey:c=null,folded:d=!1}){let u=ul(),[p,f]=Zv(c&&`fold:${c}`,null),h=p?.live===
t?p.shown:t&&!d,g=ew(h&&e.entries.length>0),x=I(null),y=I(!1);ce(()=>{let K=x.current?.parentElement.nextElementSibling;!h&&y.current&&(y.current=!1,x.current.focus()),K&&(K.inert=!h)},[h]);let b=e.steps.
length,S=t?Date.now()-4e3:null,v=t?a("i",{className:"cs-b-spin"}):a(O,{name:o==="interrupted"?"debug-stop":o==="error"?"error":"check",size:12}),A=n&&r?_s(r-n):null,k=t?e.running?Qt(e.running)[0]:"Wor\
king…":o==="interrupted"?"Stopped":null,w=b?`${b} ${b===1?"step":"steps"}`:t?null:e.entries.every(K=>K.type==="thought")?"Thought":"Activity",E=new Map;for(let K of e.assets){let P=E.get(K.version)??
[];P.push(K),E.set(K.version,P)}let N=od(e,i),C=g.drawn?e.entries.map((K,P)=>K.type==="step"?a(us,{at:K.tool.startedAt,since:n,children:a(as,{assets:E.get(K.tool.id)??[],freshFrom:S,named:!0,onOpenAsset:l,
tool:K.tool})},K.tool.id??`step${P}`):a(us,{at:K.item.at,since:n,children:K.type==="asked"?a(XN,{item:K.item}):a(vd,{item:K.item,onOpenAsset:l,root:i,thought:K.type==="thought"})},`${K.type}${P}`)):null;
return m("div",{className:`cs-b-wk${t?" live":""}`,"data-open":h?"true":"false",children:[m("div",{className:"cs-b-wk-row",children:[m("button",{"aria-expanded":h,title:h?"Hide steps":"Show steps",className:"\
cs-b-wk-head",ref:x,onClick:s(()=>f({live:t,shown:!h}),"onClick"),type:"button",children:[a("span",{className:`cs-b-ico ${o??""}`,children:v}),k?a("b",{children:k}):null,w?a("span",{children:w}):null,
t?a("span",{className:"cs-b-dur",children:a(Ds,{since:n})}):A?a("span",{className:"cs-b-dur",children:A}):null,a(O,{name:h?"chevron-down":"chevron-right",size:12})]}),N.length&&!h?m("button",{"aria-la\
bel":`See the ${N.length===1?"picture":`${N.length} pictures`} this made`,className:"cs-b-wk-assets",id:u,onClick:s(K=>l?.(N[0],K.currentTarget),"onClick"),type:"button",children:[a(ZN,{assets:N}),a("\
span",{children:`${N.length} ${N.length===1?"asset":"assets"}`})]}):null]}),g.drawn?a("div",{className:g.moved?"cs-b-wk-fold moved":"cs-b-wk-fold","data-open":h?"true":"false",onBlur:s(()=>y.current=!1,
"onBlur"),onFocus:s(()=>y.current=!0,"onFocus"),onTransitionEnd:g.onTransitionEnd,children:a("div",{children:a("div",{className:"cs-b-wk-body",children:C})})}):null]})}s(qa,"Worked");function tw({user:e,notice:t=null,stored:n}){return e.notice?a(y0,{at:e.at,notice:t??e.notice,stored:n}):m("div",{className:"cs-b-user",children:[e.attachments?.length?a("div",{className:"cs-b-chips",
children:e.attachments.map(r=>a(di,{item:r},Yn(r)))}):null,a("span",{children:e.text})]})}s(tw,"UserMessage");function e2({turn:e,live:t,turnStartedAt:n=null,previousModel:r=null,chatBusy:o,latestBuild:i,
build:l=null,game:c,root:d,ctx:u,stored:p,playerOpen:f,onPlay:h,onClosePlayer:g,onFrame:x,onOpenAsset:y,onSend:b,isLast:S,helpers:v=null,pickedHelper:A=null}){let k=v?.helpers??[],w=u0(La(e,d),v?.stepIds??
[]),E=k.filter(te=>te.status==="working"&&(te.waited||!t)),N=e.user,C=w.end,K=C?.at??null,P=t||e.items.length>0,U=N?.at??C?.startedAt??null,M=tt(td),B=t||!M&&w.entries.length>0,T=C?.status==="complete"&&
l?.state==="failed"?"error":C?.status??null,G=w.report,L=!t&&(l||G),D=t?null:Wv(w,d),q=l?.state==="failed"?null:D?.primary,$=w.frames,W=$.at(-1)??null,ae=[...w.assets];for(let te of[...$,...Ga(w.replies,
d),...D?.changes.map(me=>me.image)??[]])te&&!ae.some(me=>me.path===te.path&&me.version===te.version)&&ae.push(te);let Y=I(null);Y.current=ae;let V=Ge((te,me)=>{let le=Y.current,ue=le.findIndex(ge=>ge.
path===te.path&&ge.version===te.version);ue===-1?y([...le,te],le.length,me):y(le,ue,me)},[y]),ne=f&&!o,[Z,ee]=Xv(),he=!t&&l?.state!=="failed"&&!q&&W?a(Qv,{frames:$,onOpen:V}):null,pe=q?l?[]:[q]:he?$.map(
te=>te.path):[],F=null,X=null;i&&c&&(o?X=L?a("span",{children:`Playable again when ${Re} finishes`}):null:ne?F=a(vi,{onSend:b,build:l,ctx:u,game:c,note:w.note,onClose:g,onFrame:x,report:G,stored:p,delivery:w.
unfinished?null:w.delivery},`player:${c.id}`):Xn(c)?F=a(ds,{game:c,onPlay:h,state:"ready"}):F=a(ds,{game:c,state:"unplayable"}));let ie=ne||L||q?null:F,Be=L||q?a(Yv,{art:D,primary:q,replay:he,play:ne?
null:F,at:K,build:l,chatBusy:o,isLast:S,line:!!l&&!i,onOpenAsset:V,onSend:b,parts:{...w,startedAt:U??null,endedAt:C?.at??null},playLabel:X,report:G}):he,Ke=w.outro.map((te,me)=>a(Cn,{item:te,featuredPaths:pe,
onOpenAsset:V,root:d},`o${me}`)),Qe=m("section",{className:"cs-b-turn","data-live":t||void 0,"data-turn":e.key,ref:Z,children:[N?a(tw,{notice:v?.notice,stored:p,user:N}):null,...e.items.filter(te=>te.
kind==="user"&&te.followup).map((te,me)=>a(tw,{user:te},te.submission??`followup${me}`)),P?m("div",{className:"cs-b-her",children:[N?.model&&r&&(N.model!==r.model||(N.effort??"")!==(r.effort??""))?a("\
div",{className:"cs-b-who",children:`${kt(N.model).name}${N.effort?` · ${Oo(N.effort)}`:""}`}):null,...w.intro.map((te,me)=>a(Cn,{item:te,featuredPaths:pe,onOpenAsset:V,root:d},`i${me}`)),B?a(qa,{endedAt:C?.
at??null,folded:M,foldKey:p&&`${p}:${e.key}`,live:t,onOpenAsset:V,parts:w,root:d,startedAt:U??n??(t?Date.now():null),status:T},"worked"):null,k.length?a(x0,{helpers:k,picked:A,stored:p},"helpers"):null,
E.length?a(v0,{helpers:E,stored:p},"waiting"):null,...Ke,Be,ne?F:null,ie&&w.note?m("div",{className:"cs-b-bc",children:[ie,a("div",{className:"cs-b-bc-info",children:a("p",{className:"cs-b-bc-note",children:w.
note})})]}):ie,...w.errors.map((te,me)=>m("div",{className:"cs-b-card bad",children:[m("div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"Something went wrong"})]}),a("p",
{className:"cs-small",children:te.text}),S&&!o&&/(?:sign in again|authentication (?:failed|required|expired)|invalid api key|oauth.{0,25}expired)/i.test(te.text)&&a(j,{size:"sm",variant:"outline",onClick:s(
()=>z.navigate(qr(/api key/i.test(te.text)?"keys":"accounts",void 0,sn())),"onClick"),children:"Reconnect provider"}),S&&!o&&te.resend?a("div",{className:"cs-row",children:a(j,{onClick:s(()=>b(te.resend.
text,te.resend.shown,te.resend.attachments??[]),"onClick"),size:"sm",variant:"outline",children:"Try again"})}):null]},`e${me}`)),w.buildFailed&&!t&&!L?m("div",{className:"cs-b-card bad",children:[m("\
div",{className:"cs-row",children:[a(O,{name:"error",size:14}),a("b",{children:"The build failed"})]}),a("p",{className:"cs-small",children:w.buildFailed}),S&&!o?a("div",{className:"cs-row",children:a(
j,{onClick:s(()=>b("The build failed. Please fix it and build again."),"onClick"),size:"sm",variant:"outline",children:`Ask ${Re} to fix it`})}):null]}):null,C?.status==="interrupted"&&S&&!o?m("div",{
className:"cs-b-stopped",children:[a("span",{children:"You stopped it here. Nothing is lost, and the last build still plays."}),a(j,{onClick:s(()=>b("Please carry on where you left off."),"onClick"),size:"\
sm",variant:"outline",children:"Carry on"})]}):null,S&&!o&&!t?a(Vv,{stored:p,suggestions:G?.suggestions}):null]}):null]});return a(sp.Provider,{value:!ee,children:Qe})}s(e2,"TurnView");var t2=s((e,t)=>e.
length===t.length&&e.every((n,r)=>n===t[r]),"sameItems"),nw=jr(e2,(e,t)=>t2(e.turn.items,t.turn.items)&&e.turn.user===t.turn.user&&e.live===t.live&&e.turnStartedAt===t.turnStartedAt&&e.previousModel?.
model===t.previousModel?.model&&e.previousModel?.effort===t.previousModel?.effort&&e.chatBusy===t.chatBusy&&e.latestBuild===t.latestBuild&&e.build===t.build&&e.isLast===t.isLast&&e.playerOpen===t.playerOpen&&
e.root===t.root&&e.stored===t.stored&&e.helpers===t.helpers&&e.pickedHelper===t.pickedHelper&&(!t.latestBuild||e.game===t.game)&&e.onFrame===t.onFrame&&e.onOpenAsset===t.onOpenAsset);var ki=40,rw=s(e=>e.scrollHeight-e.scrollTop-e.clientHeight<64,"atEnd");function ow({ctx:e,chat:t,contributions:n,stored:r,game:o,playerOpen:i,onPlay:l,onClosePlayer:c,onFrame:d,onSend:u,empty:p,focusTurn:f=null,
onFocusHandled:h}){let g=tt(hi),x=t?.items??[],y=!!t?.busy,b=fe(()=>Tr(x,y),[x,y]),S=I(new Map),v=fe(()=>{let F=new Map;for(let X of rd(b)){let ie=JSON.stringify(X),Be=S.current.get(X.key),Ke=Be&&Be.sig===
ie?Be.build:X;S.current.set(X.key,{sig:ie,build:Ke}),F.set(X.index,Ke)}return F},[b]),A=I(new Map),k=fe(()=>{let F=new Map;for(let[X,ie]of id(b,t?.helpers)){let Be=JSON.stringify(ie),Ke=A.current.get(
X);A.current.set(X,Ke&&Ke.sig===Be?Ke:{sig:Be,bundle:ie}),F.set(X,A.current.get(X).bundle)}return F},[b,t?.helpers]),w=re(ei),E=fe(()=>w?.stored===r?ad(k,w):null,[k,w,r]),N=tt(pn),C=I(null),K=I(!0),[P,
U]=R(!1),[M,B]=R(()=>Qf(r,b,ki)??ki),T=I(!1);ce(()=>{let F=Qf(r,b,ki);T.current=F!==null,K.current=F===null,B(F??ki),U(F!==null)},[r]),ce(()=>{Uv(x)||jv(C.current)},[r,M]);let G=I(null);ce(()=>{let F=C.
current;F&&(T.current?(T.current=!1,zv(r,F),D()):G.current!=null?(F.scrollTop=F.scrollHeight-G.current,G.current=null):K.current?F.scrollTop=F.scrollHeight:U(!0))},[x,t?.queued,t?.outbox,M]);let L=I(null),
D=s(()=>{L.current=Lv(C.current)},"noteReading");_(()=>{let F=C.current,X=F?.firstElementChild;if(!X||typeof ResizeObserver!="function")return;let ie=new ResizeObserver(()=>{let Ke=L.current;G.current==
null&&(K.current?F.scrollTop=F.scrollHeight:Ke?.node.isConnected&&(F.scrollTop+=Ke.node.getBoundingClientRect().top-F.getBoundingClientRect().top-Ke.offset,K.current=!!Ke.closing&&rw(F),U(Qe=>Qe&&!K.current)))}),
Be=s(Ke=>{K.current=!1,L.current={...Ke.detail,node:Ke.target,offset:Ke.target.getBoundingClientRect().top-F.getBoundingClientRect().top}},"hold");return ie.observe(X),F.addEventListener(yd,Be),()=>{ie.
disconnect(),F.removeEventListener(yd,Be)}},[r]);let q=s(()=>{let F=C.current;F&&(K.current=rw(F),L.current=Fv(r,F,K.current),K.current&&P&&U(!1))},"onScroll"),$=s(()=>{let F=C.current;K.current=!0,U(
!1),F?.scrollTo?.({behavior:"smooth",top:F.scrollHeight})},"jump"),[W,ae]=R(null);_(()=>{if(!f)return;let F=b.findIndex(ie=>ie.key===f.key);if(F===-1)return;if(F<b.length-M){B(b.length-F);return}let X=C.
current?.querySelector?.(`[data-turn="${f.key}"]`);X&&(h(null),K.current=!1,X.scrollIntoView?.({block:"start"}),D(),ae({node:X}))},[f,M,b,h]),_(()=>{if(!W)return;let{node:F}=W;F.setAttribute("data-fla\
sh","true");let X=setTimeout(()=>F.removeAttribute("data-flash"),1600);return()=>{clearTimeout(X),F.removeAttribute("data-flash")}},[W]);let Y=tt(ls),V=Ge((F,X,ie)=>Y({assets:F,index:X,opener:ie}),[Y]),
ne=fe(()=>{for(let F=b.length-1;F>=0;F-=1)if(i0(b[F]))return F;return-1},[b]),Z=Math.max(0,b.length-M),ee=b.length-1,he=fe(()=>{let F=[],X=null;return b.forEach((ie,Be)=>{F[Be]=X,ie.user?.model&&(X={model:ie.
user.model,effort:ie.user.effort??""})}),F},[b]),pe=ld(t);return a(Fa.Provider,{value:pe,children:m("div",{className:"cs-b-txwrap",children:[a("div",{className:"cs-b-tx",onScroll:q,ref:C,children:m("d\
iv",{className:"cs-b-col",children:[Z>0?a("div",{className:"cs-b-earlier",children:a(j,{onClick:s(()=>{let F=C.current;G.current=F?F.scrollHeight-F.scrollTop:null,B(X=>X+ki)},"onClick"),size:"sm",variant:"\
ghost",children:`Show ${Math.min(Z,ki)} earlier messages`})},"earlier"):null,b.length?null:p,...b.slice(Z).map((F,X)=>{let ie=Z+X;return a(nw,{build:v.get(ie)??null,chatBusy:y,ctx:e,game:ie===ne?o:null,
isLast:ie===ee,helpers:k.get(F.key)??null,pickedHelper:k.get(F.key)?.helpers.includes(E)?E:null,latestBuild:ie===ne,live:y&&ie===ee,turnStartedAt:y&&ie===ee?t?.turnStartedAt??null:null,previousModel:he[ie]??
null,onClosePlayer:c,onFrame:d,onOpenAsset:V,onPlay:l,onSend:u,playerOpen:ie===ne&&i,root:N,stored:r,turn:F},F.key)}),n,...[...tf(t),...Yp(t)].map((F,X)=>a(Dv,{chat:t,stored:r,item:F},F.submission??`q${X}`)),
t?.lost?.length&&!y?a(n2,{chat:t,stored:r},"lost"):null,ne===-1&&(i||Xn(o))&&b.length&&!y?a("div",{className:"cs-b-her",children:i?a(vi,{delivery:null,onSend:u,ctx:e,game:o,note:null,onClose:c,onFrame:d,
stored:r},`player:${o.id}`):a(ds,{game:o,onPlay:l,state:"ready"})}):null,g.tail]})}),P?m("button",{className:"cs-b-jump",onClick:$,type:"button",children:[a(O,{name:"arrow-down",size:12}),"Latest"]}):
null]})})}s(ow,"Transcript");function n2({chat:e,stored:t}){let n=tf(e).length+Yp(e).filter(o=>!o.uncertain&&!o.retry).length,r=Vo();return m("div",{className:"cs-b-card warn",children:[m("div",{className:"\
cs-row",children:[a(O,{name:"debug-pause",size:14}),a("b",{children:`${Re} stopped partway through`})]}),a("p",{className:"cs-small",children:`Hermes restarted while ${Re} was working, so its last tur\
n did not finish. What it already made is kept. ${n?`Continue to send your ${n===1?"waiting message":`${n} waiting messages`}.`:`Continue to have ${Re} pick up where it stopped.`}`}),e.lostFailure?a("\
p",{className:"cs-small",children:e.lostFailure}):null,a("div",{className:"cs-row",children:a(j,{disabled:!!(e.resuming||r),onClick:s(()=>{wx(t)},"onClick"),size:"sm",children:e.resuming?"Continuing…":
"Continue"})})]})}s(n2,"LostTurnCard");function sw({state:e,mountedGame:t,leave:n},r,o,i,l){let c=r?.id,{key:d}=tt(hr),u=re(t),p=Ge(w=>t.set(w?c:null),[t,c]),{openFor:f,since:h,capture:g}=re(e),x=re(h),y=re(pr),b=y[c],S=b?.fromHistory?b:null;
_(()=>{g()},[g,S]),_(()=>{if(!c||o?.busy||o?.opening)return;let w=e.get(),E=b&&b.seq>(w.seen[c]?.seq??0),N=w.startedChat&&[b?.sessionId,b?.conversationId].some(K=>K===w.startedChat||mn.get(K)===w.startedChat),
C=Number.isFinite(b?.t)?typeof x=="number"&&b.t>x:!S&&x!==void 0;w.since===h&&E&&(N||C)&&(e.set({...w,openFor:c,seen:y}),l())},[e,c,y,b,S,h,x,o?.busy,o?.opening,l]);let v=x!==void 0,A=i&&!o?.busy&&!o?.
opening&&!o?.missing&&!o?.failure;return{playerOpen:!!(v&&A&&c&&f===c&&Xn(r,u===c)),onBound:s(w=>xv(d,c,w),"onBound"),onFrame:p,onPlay:Ge(()=>c&&e.set({...e.get(),openFor:c}),[e,c]),onClosePlayer:s(()=>n(
()=>e.set({...e.get(),openFor:null,seen:pr.get()})),"onClosePlayer")}}s(sw,"useInlinePlayer");function iw(e,t,n){let[r]=R(()=>t!==null?t:Fe(e,Jr(e,"buildSelected"),"new")||"new"),o=t??r;return _(()=>{if(t===null){n(o);return}Me(e,Jr(e,"buildSelected"),t)},[e,n,o,t]),o}s(iw,"useBuildSelection");function aw({backendReady:e,changePending:t,ctx:n,games:r,loaded:o,localPending:i,onLibraryChanged:l,onSelect:c,pendingGames:d,playerVisit:u,selection:p,unavailable:f}){let h=re(Ae),g=re(lo),[x,y]=R({
bound:{},released:{}}),b=iw(n,p,c),S=fe(()=>r.map(oe=>{let Ne=oe.session&&x.released[oe.id]!==oe.session.storedId?oe.session:null,Ue=x.bound[oe.id],Ce=Ne?.storedId,He=(!Ce||Ce===Ue?.replaces?Ue?.stored:
null)??Ce??null;return{...oe,session:Ne,title:oe.displayTitle||oe.title,buildSession:He}}),[r,x.bound,x.released]),v=fe(()=>[...Array.isArray(d)?d:[],...i.filter(oe=>!(d??[]).some(Ne=>Ne.storedId===oe.
storedId))].filter(oe=>!S.some(Ne=>Ne.buildSession===oe.storedId)),[d,i,S]),A=b.startsWith("pending:")?b.slice(8):null,k=A?S.find(oe=>oe.buildSession===A):null;_(()=>{k&&c(k.id)},[k?.id]),_(()=>{v.some(
oe=>h[oe.storedId]?.busy===!1)&&l()},[v.map(oe=>h[oe.storedId]?.busy).join(",")]);let w=k??S.find(oe=>oe.id===b)??null,E=v.find(oe=>oe.storedId===A)??null,N=b!=="new"&&!w&&!E,C=o&&N&&!A&&f.includes(b),
K=o&&N&&(A?!h[A]?.busy:!C),P=N&&(!o||!A),U=s(oe=>{e&&u.choose(oe===b?null:()=>c(oe))},"select");_(()=>{K&&U("new")},[K,b]),_(()=>(xc.set(w?.id??null),()=>xc.set(null)),[w?.id]);let M=!!(w?.session&&w.
session.thisProfile===!1),B=M?null:w?.buildSession??E?.storedId??null,T=B?h[B]:null,[G,L]=R({}),D=w&&B&&G[w.id]===B?B:null,q=!!(w&&!M&&(!B||D));_(()=>{L(oe=>{let Ne=Object.entries(oe).filter(([Ue,Ce])=>S.
some(He=>He.id===Ue&&He.buildSession===Ce));return Ne.length===Object.keys(oe).length?oe:Object.fromEntries(Ne)})},[S]);let[$,W,ae]=Ml(n,b==="new"||q),Y=g.has(w?.id),V=!!(T?.opening||B&&!q&&!T?.runtime&&
!T?.failure&&!T?.missing&&!T?.deleted),ne=Bv(n,B,T?.runtime);_(()=>{B&&T?.runtime&&gx(B,T.runtime)},[B]),_(()=>{!B||T?.runtime||T?.opening||T?.failure||T?.deleted||(w?.session?.storedId===B&&w.session.
exists===!1?Ie(B,oe=>oe.missing?oe:{...oe,missing:!0}):Pc(B,w?.id))},[B,T?.runtime]),_(()=>{B&&T&&!T.busy&&(T.lastCompleteAt??0)>(T.seenAt??0)&&Ie(B,oe=>({...oe,seenAt:Date.now()}))},[B,T?.lastCompleteAt,
T?.busy]);let Z=sw(u,w,T,!P&&!M,l),ee=s(()=>St()?(z.notify({kind:"warning",message:fn}),!0):!1,"refuseWhileUpdating"),he=s(async({idea:oe,name:Ne,plan:Ue})=>{if(ee())return!1;let Ce=null;try{Ce=await nf(
Ne.trim()||"New game",$,ae.data);let He=await Hn({action:"start",stored:Ce,name:Ne.trim()||null,plan:Ue}),ht=await Dl(Ce,He?.pending?.createdAt);if(!await Cr(Ce,oe.trim(),oe.trim(),[],{mustLand:!0}))return Hn(
{action:"cancel",stored:Ce}).catch(()=>{}),St()||z.notify({kind:"error",message:"Could not start the conversation: Hermes did not take the first message."}),!1;let be={storedId:Ce,name:Ne.trim()||null,
createdAt:Date.now()/1e3};return t(at=>[...at,be]),u.accept(ht,()=>c(`pending:${Ce}`)),l(),!0}catch(He){return z.notify({kind:"error",message:`Could not start the conversation: ${Ee(He).message}`}),Ce&&
Hn({action:"cancel",stored:Ce}).catch(()=>{}),!1}},"startGame"),pe=s(async oe=>{try{await Hn({action:"cancel",stored:oe.storedId})}catch(Ne){z.notify({kind:"error",message:`Could not discard it: ${Ee(
Ne).message}`});return}t(Ne=>Ne.filter(Ue=>Ue.storedId!==oe.storedId)),U("new"),l()},"discard"),F=q?null:B,X=F?T:null,ie=X?.unsettled?null:X?.items??null,Be=x.bound[w?.id],Ke=Be&&Be.stored===B?Be.replaces??
w.id:B??w?.id??"",Qe=I(null);(!X?.busy||Qe.current===null)&&(Qe.current=ie);let te=fe(()=>rd(Tr(Qe.current??[])),[Qe.current]),me=s(async(oe,Ne=[],Ue=oe,Ce)=>{if(ee())return!1;let He=u.state.get().capture();
if(!q)return He&&await He,ne(oe,Ue,Ne,Ce);let{id:ht,title:be}=w;if(lo.get().has(ht))return!1;lo.set(new Set([...lo.get(),ht]));try{let at=await nf(be,$,ae.data);return ee()?!1:(await Promise.all([Hn({
action:"bind",game:ht,stored:at,...D?{replace:D}:{}}),He]),Z.onBound(at),Dy(n,B,w,at),y(Se=>({...Se,bound:{...Se.bound,[ht]:{stored:at,replaces:B}}})),l(),await Cr(at,oe,Ue,Ne,Ce))}catch(at){return z.
notify({kind:"error",message:`Could not start the conversation: ${Ee(at).message}`}),!1}finally{lo.set(new Set([...lo.get()].filter(at=>at!==ht)))}},"send"),le=s(()=>{w&&B&&T?.missing&&!lo.get().has(w.
id)&&L(oe=>({...oe,[w.id]:B}))},"startOver"),ue=s(async oe=>{let Ne=oe?.buildSession;if(Ne){try{await Hn({action:"unbind",game:oe.id,stored:Ne})}catch(Ue){z.notify({kind:"error",message:`Could not sto\
p editing ${oe.title}: ${Ee(Ue).message}`});return}ft("session.set_hidden",{session_id:Ne,hidden:!1}).catch(Ue=>console.warn("[hermretro] could not show the old conversation in the sidebar:",Ee(Ue).message)),
y(Ue=>{let Ce={...Ue.bound};return delete Ce[oe.id],{...Ue,bound:Ce,released:{...Ue.released,[oe.id]:Ne}}}),b===oe.id&&U("new"),l()}},"stopEditing"),ge=I({key:"",value:{}}),We=fe(()=>{let oe={};for(let[
Ue,Ce]of Object.entries(h))oe[Ue]={busy:!!Ce?.busy,waiting:!!Ce?.items?.some(He=>(He.kind==="clarify"||He.kind==="approval")&&!He.answered),unread:Ue!==B&&(Ce?.lastCompleteAt??0)>(Ce?.seenAt??0)};let Ne=JSON.
stringify(oe);return Ne!==ge.current.key&&(ge.current={key:Ne,value:oe}),ge.current.value},[h,B]),et=w?.title??E?.name??(P?"Build":"New game"),Le=fe(()=>Kx(S,v,We,b),[S,v,We,b]),De=fe(()=>S.filter(oe=>!oe.
buildSession&&oe.id!==b),[S,b]);return _(()=>{if(!e)return;let oe=s(Ne=>{if(!(Ne.ctrlKey||Ne.metaKey)||Ne.altKey||Ne.shiftKey||!/^[1-9]$/.test(Ne.key))return;let Ue=Le[Number(Ne.key)-1];Ue&&(Ne.preventDefault(),
U(Ue.key))},"onKey");return window.addEventListener("keydown",oe),()=>window.removeEventListener("keydown",oe)},[Le,e]),{builds:te,composerKey:Ke,discard:pe,draftOptions:ae,draftPick:$,elsewhere:M,entries:Le,
fresh:q,game:w,inlinePlayer:Z,library:De,opening:V,pendingItem:E,refuseWhileUpdating:ee,select:U,selected:b,send:me,setDraftPick:W,shownChat:X,shownStored:F,startGame:he,startingGame:Y,startOver:le,stopEditing:ue,
stored:B,title:et,unreadable:C,waitingForSelection:P}}s(aw,"useBuildConversation");function lw({scene:e,scale:t,highlight:n,refresh:r}){let o=[...new Set([e.background,...(e.actors??[]).map(u=>u.sprite)].filter(Boolean))],i=B0(o,`scene:${r}`),l=I(null),c=(Number(e.width)||20)*8,d=(Number(
e.height)||18)*8;return ce(()=>{let u=l.current,p=u?.getContext?.("2d");if(!p)return;u.width=c*t,u.height=d*t,p.imageSmoothingEnabled=!1,p.fillStyle="#111",p.fillRect(0,0,u.width,u.height);let f=e.background?
i[e.background]:null;f&&p.drawImage(f,0,0,f.naturalWidth*t,f.naturalHeight*t);for(let h of e.actors??[]){let g=i[h.sprite];if(!g)continue;let x=(Number(h.x)||0)*8-Rf(h.canvasWidth),y=((Number(h.y)||0)+
1)*8-h.canvasHeight;Mr(p,xo(g,h.palette?.colors),h.tiles,{flip:h.flip,height:h.canvasHeight,left:x*t,scale:t,top:y*t,width:h.canvasWidth}),n&&h.spriteId===n&&(p.save(),p.strokeStyle="#fbbf24",p.lineWidth=
2,p.setLineDash([5,4]),p.strokeRect(x*t-3,y*t-3,h.canvasWidth*t+6,h.canvasHeight*t+6),p.restore())}},[e,i,t,n,c,d]),a("canvas",{className:"cs-v-px",ref:l})}s(lw,"SceneCanvas");function cw({image:e,game:t}){
let n=t?.card??null,r=n?.title||t?.title||"Your game",o=e?.src??null;return m("div",{className:"cs-v-ingame",children:[m("figure",{children:[m("div",{className:"cs-v-gcard",children:[o?a("img",{alt:"",
src:o}):a("span",{className:"cs-v-ph"}),m("div",{className:"cs-col",style:{gap:3,padding:"9px 11px"},children:[a("b",{children:r}),n?.tagline?a("span",{className:"cs-faint",children:n.tagline}):null,n?.
genres?.length?a("span",{className:"cs-row",style:{gap:5},children:n.genres.map(i=>a("span",{className:"cs-tag",children:i},i))}):null]})]}),a("figcaption",{children:"Games page"})]}),m("figure",{children:[
m("div",{className:"cs-v-device",children:[a("div",{className:"cs-v-device-screen",children:o?a("img",{alt:"",src:o}):null}),a("span",{className:"cs-v-device-name",children:"CHROMATIC"}),m("div",{"ari\
a-hidden":!0,className:"cs-v-device-pad",children:[a("i",{className:"dpad"}),m("span",{children:[a("i",{}),a("i",{})]})]})]}),a("figcaption",{children:"On a Chromatic"})]})]})}s(cw,"CoverInGame");var r2=[["½×",.5],["1×",1],["2×",2]];function dw({hints:e}){return a("div",{className:"cs-v-keys",children:e.map(([t,n])=>m("span",{children:[a("kbd",{children:t}),n]},t))})}s(dw,"HintBar");function Zf({
action:e,disabled:t,initial:n="",inputRef:r,placeholder:o,onSubmit:i}){let[l,c]=R(n),d=s(async()=>{!t&&await i(l.trim())&&c("")},"submit");return m("form",{className:"cs-v-bar",onSubmit:s(u=>{u.preventDefault(),
d()},"onSubmit"),children:[a("input",{"aria-label":o,className:"cs-v-input",disabled:t,onChange:s(u=>c(u.target.value),"onChange"),placeholder:o,ref:r,value:l}),a("button",{className:"cs-v-b go",disabled:t,
type:"submit",children:e})]})}s(Zf,"NoteBar");function o2({frame:e,frames:t,onFrame:n}){let r=s(o=>{let i=o.currentTarget.getBoundingClientRect(),l=i.width?(o.clientX-i.left)/i.width:0;n(Math.max(0,Math.
min(t-1,Math.floor(l*t))))},"seek");return a("div",{"aria-label":"Frame","aria-valuemax":t,"aria-valuemin":1,"aria-valuenow":e+1,className:"cs-v-time",onPointerDown:s(o=>{o.currentTarget.setPointerCapture?.(
o.pointerId),r(o)},"onPointerDown"),onPointerMove:s(o=>{o.buttons&1&&r(o)},"onPointerMove"),role:"slider",children:m("div",{children:[a("i",{style:{width:`${(e+1)/t*100}%`}}),a("b",{style:{left:`${(e+
.5)/t*100}%`}})]})})}s(o2,"Scrubber");function uw({frame:e,frames:t,playing:n,speed:r,onFrame:o,onPlaying:i,onSpeed:l,onStep:c}){return m("div",{className:"cs-v-bar",children:[a("button",{"aria-label":n?
"Pause":"Play",className:`cs-v-b${n?" on":""}`,onClick:s(()=>i(!n),"onClick"),type:"button",children:a(O,{name:n?"debug-pause":"play",size:14})}),a("button",{"aria-label":"Previous frame",className:"c\
s-v-b",onClick:s(()=>c(-1),"onClick"),type:"button",children:a(O,{name:"debug-step-back",size:14})}),a("button",{"aria-label":"Next frame",className:"cs-v-b",onClick:s(()=>c(1),"onClick"),type:"button",
children:a(O,{name:"debug-step-over",size:14})}),a(o2,{frame:e,frames:t,onFrame:o}),a("span",{className:"cs-v-seg",children:r2.map(([d,u])=>a("button",{"aria-pressed":u===r,className:`cs-v-b${u===r?" \
on":""}`,onClick:s(()=>l(u),"onClick"),type:"button",children:d},d))})]})}s(uw,"PlaybackBar");var Ln={width:160,height:144};function pw({background:e,sprite:t,image:n,colors:r,animation:o,tiles:i,scale:l}){let c=I(null),{asset:d}=$t(e.path,e.version),u=is(d?.dataUrl,d),{canvasWidth:p,canvasHeight:f}=t;
return ce(()=>{let h=c.current,g=h?.getContext?.("2d");if(g&&(h.width=Ln.width*l,h.height=Ln.height*l,g.imageSmoothingEnabled=!1,g.clearRect(0,0,h.width,h.height),u&&g.drawImage(u,0,0,Ln.width,Ln.height,
0,0,Ln.width*l,Ln.height*l),n&&i)){let x=Math.floor((Ln.width-p)/2),y=Math.floor((Ln.height-f)/2);Mr(g,xo(n,r),i,{flip:o?.flip,height:f,left:x*l,scale:l,top:y*l,width:p})}},[u,n,i,o,l,r?.join(","),p,f]),
a("div",{className:"cs-v-screen",children:a("canvas",{className:"cs-v-px",ref:c})})}s(pw,"OnBackground");function s2({background:e,on:t,onPick:n}){let[r,o]=cs();return m("button",{"aria-pressed":t,className:`\
cs-v-bg${t?" on":""}`,onClick:s(()=>n(e),"onClick"),ref:r,type:"button",children:[a(Ff,{near:o||t,piece:e}),a("span",{children:e.name})]})}s(s2,"BackgroundChoice");function fw({backgrounds:e,picked:t,
onPick:n}){return m("div",{className:"cs-v-bgs",children:[a("span",{className:"cs-v-crumb",children:"Background"}),...e.map(r=>a(s2,{background:r,on:r===t,onPick:n},r.key))]})}s(fw,"BackgroundStrip");var i2={ArrowUp:["piece",-1],ArrowDown:["piece",1],ArrowLeft:["side",-1],ArrowRight:["side",1]," ":["play"],"+":["zoom",1],"=":["zoom",1],"-":["zoom",-1],b:["background"],B:["background"],n:["note"],N:[
"note"]};function mw(e,t){let n=I(e);n.current=e,_(()=>{let r=s(o=>{let i=o.target;if(o.ctrlKey||o.metaKey||o.altKey)return;if(o.key==="Escape"){o.preventDefault(),i===t.current?i.blur():n.current.close();
return}let[l,c]=i2[o.key]??[],d=l?n.current[l]:null;!d||/^(TEXTAREA|INPUT|SELECT)$/.test(i?.tagName??"")||o.key===" "&&i?.closest?.("button")||(o.preventDefault(),d(c))},"onKey");return window.addEventListener(
"keydown",r),()=>window.removeEventListener("keydown",r)},[])}s(mw,"usePopupKeys");var tr="On a background";function wd({className:e="",labels:t,value:n,onPick:r}){return a("span",{className:`cs-v-seg ${e}`,children:t.map((o,i)=>a("button",{"aria-pressed":i===n,className:`cs-v-b${i===
n?" on":""}`,onClick:s(()=>r(i),"onClick"),type:"button",children:o},i))})}s(wd,"Segment");function hw({assets:e,index:t,state:n=null,opener:r,chat:o,game:i,notes:l,onNotes:c,onSend:d,onClose:u}){let p=mi(
i?.id,i?.sourceDigest),f=o?.lastAssetChange,[h,g]=R(()=>({last:f,paths:new Set}));f&&h.last!==f&&g({last:f,paths:new Set(h.paths).add(f.path)});let x=fe(()=>M0(e,e[t],p,h.paths),[e,t,p,h.paths]),y=x.flatMap(
([,_e])=>_e),[b,S]=R(()=>({key:`turn:${e[t].path}`,path:e[t].path,version:e[t].version,state:n})),v=y.find(_e=>_e.key===b.key)??y.find(_e=>_e.path===b.path)??null,A=b.path,{state:k,asset:w}=$t(A,h.paths.
has(A)?null:b.version),E=is(w?.dataUrl,w),N=o?.lastCompleteAt??0,C=ud(A,N),K=C?.kind??(w?.sprite?"sprite":w?.kind)??"image",P=K==="sprite"?C?.sprite??null:null,U=fe(()=>fd(Qc(P)),[P]),M=C?.scenes??[],
B=y.filter(_e=>_e.kind==="background"),T=K==="sprite"?["Alone",...P&&B.length?[tr]:[],...M.length?["In game"]:[]]:K==="cover"?["Image","In game"]:K==="background"?["Image",...M.length?["In game"]:[]]:
[],[G,L]=R(null),D=T.includes(G)?G:T[0]??"Image",[q,$]=R(null),[W,ae]=R(null),[Y,V]=R(0),[ne,Z]=R(!0),[ee,he]=R(1),[pe,F]=R("fit"),[X,ie]=R(null),[Be,Ke]=R(0),Qe=I(null),te=I(null),me=I(null),le=D0(me),
ue=U[q]??U.find(_e=>_e.name===b.state)??U[P0(U)]??null,ge=md(ue),We=ge.includes(W)?W:ge[0]??"",et=xi(ue,We),Le=et?.frames??[],De=Le.length?Y%Le.length:0,oe=(D==="Alone"||D===tr)&&Le.length>1,Ne=D==="A\
lone"&&Le.length>1,Ue=C?.palette?.colors??null,Ce=B.find(_e=>_e.key===X)??B[0]??null,He=M[Be]??M[0]??null,ht=o?.assetChange?.path===A,be=!!c,Se=_0(w,C)&&(be||!!(d&&sf(o))),se=v?.name??w?.name??Rt(A),Je=P?.
name||se,Ze=K==="sprite"?[Je,U.length>1?ue?.name:""].filter(Boolean).join(" "):se;_(()=>{L(null),F("fit"),V(0),$(null),Ke(0),Z(!0)},[A,b.version]),_(()=>V(0),[q,We]),_(()=>{if(!oe||!ne)return;let _e=setInterval(
()=>V(Ri=>(Ri+1)%Le.length),pi(P?.animSpeed)/ee);return()=>clearInterval(_e)},[oe,ne,Le.length,P?.animSpeed,ee]),ce(()=>{let _e=r??document.activeElement,Ri=Qe.current;return Ri?.focus({preventScroll:!0}),
()=>{let Bi=document.activeElement;_e?.isConnected&&(Ri?.contains(Bi)||Bi===document.body)&&_e.focus({preventScroll:!0})}},[r]);let Pe=[E?.naturalWidth??0,E?.naturalHeight??0,48];D===tr?Pe=[Ln.width,Ln.
height,48]:D==="In game"&&He?Pe=[(Number(He.width)||20)*8,(Number(He.height)||18)*8,48]:et&&(Pe=[P.canvasWidth,P.canvasHeight,140]);let Xe=pe==="fit"?O0(le,...Pe):pe,je=D!=="In game"||K!=="cover",Oe=s(
_e=>{L(_e),F("fit")},"showView"),bn=s(_e=>S({key:_e.key,path:_e.path,version:_e.version}),"pick"),Ki=s(_e=>bn(y[(y.indexOf(v)+_e+y.length)%y.length]),"stepPiece"),Ni=s(_e=>{Z(!1),V((De+_e+Le.length)%Le.
length)},"stepFrame"),Te=y.length>1&&v;mw({background:T.includes(tr)?()=>Oe(D===tr?"Alone":tr):null,close:u,note:Se?()=>te.current?.focus():null,piece:Te?Ki:null,play:oe?()=>Z(_e=>!_e):null,side:Ne?Ni:
Te?Ki:null,zoom:je?_e=>F(_e>0?hd(Xe):gd(Xe)):null},te);let ot;k==="loading"||!E&&k!=="none"?ot=a("span",{className:"cs-b-th lg loading"}):E?D===tr?ot=a(pw,{animation:et,background:Ce,colors:Ue,image:E,
scale:Xe,sprite:P,tiles:Le[De]}):D==="In game"&&K==="cover"?ot=a(cw,{game:i,image:E}):D==="In game"&&He?ot=a(lw,{highlight:P?.id??null,refresh:N,scale:Xe,scene:He}):et?ot=a(yi,{colors:Ue,flip:et.flip,
image:E,scale:Xe,sprite:P,tiles:Le[De]}):ot=a(G0,{image:E,scale:Xe}):ot=a("p",{className:"cs-small",children:"This picture could not be loaded."});let Co=null;D==="In game"&&K!=="cover"&&M.length>1?Co=
a(wd,{labels:M.map(_e=>_e.name),onPick:Ke,value:M.indexOf(He)}):D!=="In game"&&ge.length>1&&(Co=a(wd,{labels:ge,onPick:s(_e=>ae(ge[_e]),"onPick"),value:ge.indexOf(We)}));let Ur=D!=="In game"&&U.length>
1?a(wd,{className:"cs-v-states",labels:U.map(_e=>_e.name||Je),onPick:$,value:U.indexOf(ue)}):null,_A=s(_e=>{let{[A]:Ri,...Bi}=l;return c(_e?{...Bi,[A]:{name:se,text:_e}}:Bi),!1},"saveNote");return a("\
div",{className:"cs-b-dim",onClick:u,children:m("div",{"aria-label":Ze,"aria-modal":"true",className:"cs-v",onClick:s(_e=>_e.stopPropagation(),"onClick"),ref:Qe,role:"dialog",tabIndex:-1,children:[m("\
div",{className:"cs-v-top",children:[a("span",{className:"cs-v-crumb",children:K==="sprite"?`Sprites / ${Je}`:T0(K)??Jc[K]??"Image"}),a("h2",{className:"cs-v-name",title:A,children:Ze}),a("span",{className:"\
cs-grow"}),a("button",{"aria-label":"Close",className:"cs-b-x",onClick:u,type:"button",children:a(O,{name:"close",size:16})})]}),m("div",{className:"cs-v-cols",children:[a(F0,{notes:l,onPick:bn,sections:x,
selected:v,sprite:P&&U.length?{colors:Ue,direction:We,image:E,info:P,onState:$,stateIndex:U.indexOf(ue),states:U}:null}),m("div",{className:"cs-v-main",children:[T.length>1||Co||Ur?m("div",{className:"\
cs-v-views",children:[T.length>1?a(wd,{labels:T,onPick:s(_e=>Oe(T[_e]),"onPick"),value:T.indexOf(D)}):null,Ur,a("span",{className:"cs-grow"}),Co]}):null,a(L0,{dark:D===tr,frameTag:Ne?`Frame ${De+1} / ${Le.
length}`:null,onStep:Te?Ki:null,scale:Xe,setZoom:F,stageRef:me,working:ht,zoomable:je,children:ot}),D===tr?a(fw,{backgrounds:B,onPick:s(_e=>ie(_e.key),"onPick"),picked:Ce}):null,Ne?a(uw,{frame:De,frames:Le.
length,onFrame:s(_e=>{Z(!1),V(_e)},"onFrame"),onPlaying:Z,onSpeed:he,onStep:Ni,playing:ne,speed:ee}):null,be?a(Zf,{action:"Save note",disabled:!Se,initial:l[A]?.text??"",inputRef:te,onSubmit:_A,placeholder:"\
Note on this piece"},A):a(Zf,{action:"Send",disabled:!Se,inputRef:te,onSubmit:s(_e=>!!_e&&d(_e,_e,[{path:A,name:w?.name??Rt(A)}]),"onSubmit"),placeholder:"Ask for a change"},A),a(dw,{hints:[Te?["↑ ↓",
"Pieces"]:null,Ne?["← →","Frames"]:Te?["← →","Pieces"]:null,oe?["Space","Play"]:null,je?["+ −","Zoom"]:null,T.includes(tr)?["B","Background"]:null,Se?["N",be?"Note":"Change"]:null,["Esc","Cl\
ose"]].filter(Boolean)})]})]})]})})}s(hw,"AssetPopup");function gw({ctx:e,draftFocus:t,games:n,selection:r,onSelect:o,pendingGames:i,localPending:l,changePending:c,loaded:d,libraryError:u,unavailable:p=[],onLibraryChanged:f,playerVisit:h,hardwareOn:g=!1,backendReady:x=!0,
updating:y=!1}){let b=re(ei),[S,v]=C0(e),[A,k]=R(null),[w,E]=R(null),N=aw({backendReady:x,changePending:c,ctx:e,games:n,loaded:d,localPending:l,onLibraryChanged:f,onSelect:o,pendingGames:i,playerVisit:h,
selection:r,unavailable:p}),{builds:C,composerKey:K,discard:P,draftOptions:U,draftPick:M,elsewhere:B,entries:T,fresh:G,game:L,inlinePlayer:{onClosePlayer:D,onFrame:q,onPlay:$,playerOpen:W},library:ae,
opening:Y,pendingItem:V,refuseWhileUpdating:ne,select:Z,selected:ee,send:he,setDraftPick:pe,shownChat:F,shownStored:X,startGame:ie,startingGame:Be,startOver:Ke,stopEditing:Qe,stored:te,title:me,unreadable:le,
waitingForSelection:ue}=N,[ge,We]=R(null);_(()=>We(null),[X,L?.id]);let et=s((Pe,Xe,je,Oe)=>he(Pe,je??[],Xe??Pe,Oe),"sendFromTurn"),Le=a(Nx,{entries:T,library:ae,onRequestSeen:s(()=>E(null),"onRequest\
Seen"),request:w,onDiscard:s(Pe=>P(Pe),"onDiscard"),onOpenChat:Qn,onSelect:Z,onStop:Qe,selected:ee,title:me}),De=ev({chat:F,ctx:e,game:L,hardwareOn:g,onLibraryChanged:f,onPlay:$,pending:V,playing:W,send:s(
Pe=>he(Pe),"send")}),oe=Py(e,!B&&x&&!y?L:null,X,F?.busy),Ne=ee==="new"?a("header",{className:"cs-b-head",children:Le}):m("header",{className:"cs-b-head",children:[Le,oe.header,De?De.track:a(Sx,{builds:C,
chat:F,game:L}),De?null:a("span",{className:"cs-grow"}),L&&!B?a(Xr,{name:"build.gameActions",props:{ctx:e,game:L,busy:!!(y||F?.busy)}}):null,L&&!B?a(Ex,{builds:C,busy:!!(F?.busy||F?.opening||F?.missing||
F?.failure||Be||y),game:L,stored:X,onRestore:s((Pe,Xe,je)=>!ne()&&Ax(L.id,Pe,Xe,je,(Oe,bn)=>he(Oe,[],bn,{mustLand:!0}),f),"onRestore"),onShow:s(Pe=>k({key:Pe,stored:X}),"onShow")},L.id):null,V&&!F?.busy?
a(j,{onClick:s(()=>{P(V)},"onClick"),size:"sm",variant:"ghost",children:"Discard"}):null]}),Ue=F?.runtime&&F.busy?F.items?.find(Pe=>(Pe.kind==="clarify"||Pe.kind==="approval")&&!Pe.answered):null,Ce=a(
"div",{className:"cs-b-hello",children:m("div",{className:"cs-col",children:[a("p",{className:"cs-small",children:Y?"Opening the conversation…":`Tell ${Re} what to make or change in ${me}.`}),Y?a("d\
iv",{className:"cs-b-skel",children:[a("i",{},"a"),a("i",{},"b"),a("i",{},"c")]}):null]})}),He=u||(le?"Could not read the selected game.":null),ht=He?a("p",{className:"cs-error cs-b-library-error",role:"\
alert",children:He},"library-error"):null,be;ue?be=He?null:a("div",{className:"cs-b-empty",children:a(st,{quiet:!0,children:"Reading your games…"})}):B?be=a("div",{className:"cs-b-empty",children:a(
"p",{className:"cs-small",children:`This game’s conversation is in the ${L.session.profileName?`“${L.session.profileName}”`:"other"} Hermes profile. Switch to that profile to keep working on it \
here.`})}):F?.missing?be=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-small",children:"This game’s conversation was removed from Hermes. The game itself is fine."}),L?a(j,{disabled:Be,
onClick:Ke,size:"sm",children:"Start a new conversation"}):null]}):F?.failure?be=m("div",{className:"cs-b-empty",children:[a("p",{className:"cs-error",children:`Could not open this conversation: ${F.failure}`}),
a(j,{onClick:s(()=>{Ka(X)},"onClick"),size:"sm",variant:"outline",children:"Try again"})]}):(!F?.items?.length||F.unsettled)&&!F?.busy?be=a("div",{className:"cs-b-tx",children:m("div",{className:"cs-b\
-col",children:[Ce,oe.inline,(W||Xn(L))&&!Y?a("div",{className:"cs-b-her",children:W?a(vi,{delivery:null,ctx:e,game:L,onSend:et,note:null,onClose:D,onFrame:q,stored:X},`player:${L.id}`):a(ds,{game:L,onPlay:$,
state:"ready"})}):null]})}):be=a(ow,{chat:F,contributions:oe.inline,ctx:e,empty:Ce,game:L,onClosePlayer:D,onFrame:q,onPlay:$,onSend:et,focusTurn:A?.stored===X?A:null,onFocusHandled:k,playerOpen:W,stored:X},
X??"none");let at=!!(M.model&&!U.isFetching),Se=!x||y||Be||B||F?.missing||F?.failure||F?.deleted,se=!ue&&a(qy,{busy:!!F?.busy,game:L,disabled:!!(Se||F?.opening||!G&&!F?.runtime),awaitingModel:G&&!at,draftOnly:!!(!Se&&
X&&Y&&L?.session?.exists!==!1),onSend:he,onStop:s(()=>{rf(X)},"onStop"),picker:B||F?.missing?null:G?a(Pf,{ctx:e,disabled:Be||y,onPick:pe,options:U,pick:M}):X?a(Yy,{chat:F,ctx:e,disabled:!F?.runtime,stored:X}):
null,placeholder:y?"hermretro is updating. You can send again in a moment.":Be?"Starting the conversation…":F?.busy?`Reply to ${Re}…`:De?.placeholder??`Tell ${Re} what to change in ${me}…`,status:F?
a(Rv,{chat:{...F,stored:X},onStop:s(()=>{rf(X)},"onStop")}):null,ask:Ue&&X?a(Nv,{item:Ue,stored:X},Ue.requestId??"prompt"):De?.ask??null,review:De?.review??null,stored:X,ctx:e,conversation:te},`compos\
er:${K}`),Je=ee==="new"?m("div",{className:"cs-b-chat cs-b-attract",children:[a(Qr,{id:"platformer"},"level"),Ne,ht,a(ql,{ctx:e,draftFocus:t,onStart:ie,modelReady:at,options:U,updating:y,picker:a(Pf,{
ctx:e,onPick:pe,options:U,pick:M,up:!1})},"new"),a(Bx,{entries:T,onAll:s(Pe=>E(Xe=>({view:Pe,seq:(Xe?.seq??0)+1})),"onAll"),onSelect:Z,others:ae},"shelf")]}):m("div",{className:"cs-b-chat",children:[Ne,
ht,m("div",{className:"cs-b-body",children:[...De?[m("div",{className:"cs-b-plan",children:[m("div",{className:"cs-b-plan-main",children:[a(hi.Provider,{value:De.view,children:a(td.Provider,{value:De.
quiet,children:be})},"body"),se]},"main"),De.sheet]},"plan")]:[be,se],ge?a(hw,{...ge,chat:F,game:L,notes:De?.notes,onClose:s(()=>We(null),"onClose"),onNotes:De?.onNotes,onSend:X?(...Pe)=>kx(X,...Pe):null},
"popup"):null]})]}),Ze=ee!=="new"&&F&&b?.stored===X?a(R0,{chat:F,onWidth:v,picked:b,stored:X,width:S},`helper:${X}:${b.key}`):null;return a(pn.Provider,{value:Kv(L,F?.items??[]),children:a(ls.Provider,
{value:We,children:m("div",{className:"cs-b","data-helper":Ze?"true":void 0,style:Ze?K0(S):void 0,children:[Je,Ze]})})})}s(gw,"BuildPage");function bw({status:e}){let t=e.data?.profile,[n,r]=R(!1),[o,i]=R(null),l=!!t?.studio?.exists,c=!!t?.studio?.installed&&!n,d=s(async()=>{if(!(n||!t)){r(!0),i(null);try{await Dp(t),z.notify({kind:"succ\
ess",message:"hermretro profile ready"}),e.refetch?.()}catch(u){i(String(u?.message??u))}finally{r(!1)}}},"repair");return m("section",{className:"cs-studio-needed cs-content",role:"status",children:[
a("h2",{children:l?"The hermretro profile needs repair":"The hermretro profile is not set up"}),a(Mn,{children:"Build chats run only in the hermretro profile, where the game-making tools and skills li\
ve. "+(l?"It exists but is not answering as it should.":"It has not been created yet.")}),n?a(st,{children:l?"Repairing the profile…":"Creating the profile…"}):m("div",{className:"cs-col",children:[
c?a(st,{children:"The profile is set up. Waiting for Hermes to start it…"}):null,a("div",{className:"cs-actions",children:a(j,{disabled:!t,onClick:d,size:"sm",variant:c?"ghost":"default",children:l?
"Repair":"Set up the profile"})})]}),o?a("p",{className:"cs-error",children:o}):null]})}s(bw,"StudioNeeded");function xw(e){e.target.closest?.(".cs-ip [data-player-local]")||(e.preventDefault(),e.stopPropagation())}s(xw,"blockRetainedControls");function a2(e){e.key==="Tab"||e.key==="Escape"||e.target.closest?.(
".cs-ip-stage")||e.target.closest?.(".cs-ip")&&Vu(e)||xw(e)}s(a2,"blockRetainedKeys");function yw({shell:e}){if(!e.preparing)return a(l2,{shell:e});let t=e.setupModel,n=t?.model&&t.provider;return a("\
div",{className:"cs-b",children:m("div",{className:"cs-b-chat cs-b-attract",children:[a(Qr,{id:"platformer"}),a(ql,{ctx:e.ctx,draftFocus:e.draftFocus,picker:n&&a("span",{className:"cs-chip",children:[
t.model,t.effort].filter(Boolean).join(" · ")})})]})})}s(yw,"Build");function l2({shell:e}){let t=fe(()=>e.gameList.filter(o=>!jt(o)),[e.gameList]);if(!e.retainingBuild&&!pt()&&!e.ambientStudio)return a(
bw,{status:e.status},"studio-needed");let n=a(gw,{ctx:e.ctx,draftFocus:e.draftFocus,hardwareOn:e.hardwareOn,games:t,loaded:!!e.games.data&&!e.games.isPlaceholderData&&!e.games.isError&&!e.games.isFetching&&
!e.games.isPaused&&!e.retainingBuild,libraryError:e.libraryError,localPending:e.buildPending,changePending:e.changeBuildPending,onLibraryChanged:e.gamesChanged,onSelect:e.selectBuild,pendingGames:e.games.
data?.pending??[],playerVisit:e.buildPlayer,backendReady:!e.retainingBuild,selection:e.buildSelection,unavailable:e.games.data?.unavailable,updating:e.pluginUpdate?.phase==="updating"},"build"),r=e.retainingBuild?
xw:void 0;return a("div",{onClickCapture:r,onKeyDownCapture:e.retainingBuild?a2:void 0,onSubmitCapture:r,style:{display:"contents"},children:n})}s(l2,"ConnectedBuild");var Wa=new Map,ko=null,c2=new Set(["message.delta","reasoning.delta","thinking.delta","tool.progress","subagent.tool","subagent.thinking","subagent.progress"]);function em(){ko=null;let e=[...Wa];Wa.clear();
for(let[t,n]of e){Ie(t,o=>n.reduce(xx,o));let r=Ae.get()[t];r&&!r.busy&&r.heldPick&&Ar(t),n.some(o=>o.type==="message.start"||o.type==="tool.start"||o.type==="tool.generating")&&si(t)}}s(em,"flushChat\
Events");function d2(e,t){let n=Wa.get(e);if(n?n.push(t):Wa.set(e,[t]),!c2.has(t.type)){ko&&ko.cancel(),em();return}if(!ko)if((typeof document>"u"||document.visibilityState!=="hidden")&&typeof requestAnimationFrame==
"function"){let o=requestAnimationFrame(em);ko={cancel:s(()=>cancelAnimationFrame(o),"cancel")}}else{let o=setTimeout(em,50);ko={cancel:s(()=>clearTimeout(o),"cancel")}}}s(d2,"queueChatEvent");var u2=xn();
function vw(e){let t=typeof e.onEvent=="function"?e.onEvent:typeof z.onEvent=="function"?z.onEvent:null;yx();let n=u2(e,()=>{vx(),ko?.cancel(),ko=null,Wa.clear(),$b()});if(n.add(Iv()),!!t)for(let r of Wb)
n.add(t(r,o=>{if(!n.active())return;let i=mn.get(o?.session_id);if(i){if(o.type==="session.replay_gap"){Ka(i);return}d2(i,o)}}))}s(vw,"watchBuildChats");var ww=`.cs-b-comp{align-self:center;background:var(--ui-bg-secondary);border-radius:16px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);box-sizing:border-box;display:flex;flex-direction:column\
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
.cs-b-link{appearance:none;background:none;border:0;color:var(--ui-accent);cursor:pointer;font:inherit;font-size:12px;padding:0}`,kw=`.cs-b-comp{position:relative}.cs-b-chip.mention{background:color-m\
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
srgb,var(--ui-accent) 14%,transparent)}.cs-b-mention-row .cs-b-th{cursor:inherit;height:28px;width:28px}.cs-b-mention p{margin:6px}`;var p2="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0 / 10px 10px",Aw=`.cs-b-plan{display:flex;flex:1;min-height:0}.cs-b-plan-main{display:flex;flex:1;flex-dire\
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
h3{font:400 20px/1.1 ${$e};letter-spacing:.02em;margin:0;text-transform:uppercase}.cs-b-pm-card kbd{background:var(--ui-bg-editor);border-radius:4px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondar\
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
align-items:center;aspect-ratio:1;background:${p2};box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;justify-content:center;overflow:hidden;position:relative}.cs-b-pm-tile.background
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
.cs-b-pm-art-scroll>.cs-b-pm-set:first-child{border-top:0}.cs-b-pm-set>b:only-child{min-height:96px}.cs-b-pm-set b{align-items:center;align-self:start;display:flex;flex-wrap:nowrap;font:400 14px/1.2 ${$e}\
;
gap:6px;letter-spacing:.02em;max-width:100%;min-width:0;padding-top:4px;text-transform:uppercase}.cs-b-pm-set b>span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-pm-set \
b>
i{flex:none}.cs-b-pm-set b>em{background:var(--ui-yellow);flex:none;height:7px;width:7px}.cs-b-pm-states{display:flex;flex-wrap:wrap;gap:8px}.cs-b-pm-states .cs-b-pm-tile{width:80px}.cs-b-pm-states .c\
s-b-pm-pic{
height:80px}@container (max-width: 520px){.cs-b-pm-art{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr)}.cs-b-pm-rail{border-bottom:1px solid var(--ui-stroke-tertiary);border-\
right:0;
flex-flow:row wrap;padding:0 0 8px}.cs-b-pm-rail hr{display:none}.cs-b-pm-set{display:flex;flex-direction:column}}`;var Sw=`.cs-b-pc{animation:cs-b-in .2s ease-out;display:flex;flex:none;flex-direction:column;gap:6px;max-width:100%;position:relative;width:208px}.cs-b-pc-screen{appearance:none;background:none;border\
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
@container (max-width: 640px){.cs-ip-lbl,.cs-ip-hint{display:none}}@media(prefers-reduced-motion:reduce){.cs-ip,.cs-b-pc,.cs-b-live.on{animation:none}}`,Ew=`.cs-ip-bar .cs-b-bn{color:var(--ui-text-ter\
tiary);margin-left:5px}.cs-ip-aside{width:220px}.cs-ip.narrow .cs-ip-aside{border:0;width:100%}.cs-pc{align-items:center;background:var(--ui-bg-secondary);border-left:1px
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
.cs-pt-row,.cs-pt-footer,.cs-pt-panel .cs-b-pm-review{gap:5px}.cs-pt-panel .cs-b-sugg-chip{font-size:11.5px;padding:5px 8px}.cs-pt-panel .cs-b-pm-btn{padding:8px}}`;var Cw=50,Kw=`.cs-b-chat{display:flex;flex-direction:column;min-height:0;min-width:0;position:relative}.cs-b-head{align-items:center;border-bottom:1px solid var(--ui-stroke-tertiary);box-sizing:border\
-box;display:flex;
flex:none;gap:10px;height:${Cw}px;padding:8px clamp(14px,3cqi,28px);width:100%}.cs-b-head .cs-word{font-size:22px}.cs-top-profile{align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(\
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
font:10.5px/20px ${Q};font-variant-numeric:tabular-nums;padding-top:3px;text-align:right;white-space:nowrap}.cs-b-tool{animation:cs-b-in .16s ease-out;color:var(--ui-text-tertiary);display:flex;flex-d\
irection:column;
font-size:12.5px;gap:5px;padding:3px 0}.cs-b-note{animation:none}.cs-b-tool-line{align-items:center;display:flex;gap:8px;min-height:20px;min-width:0}.cs-b-tool[data-state=running]{color:var(--ui-text-\
primary)}
.cs-b-tool[data-state=running] .cs-b-ico{color:var(--ui-accent)}.cs-b-tool[data-state=failed] .cs-b-ico{color:var(--ui-red)}.cs-b-tool[data-state=stopped] .cs-b-ico{color:var(--ui-text-quaternary)}.cs\
-b-tool-name{
flex:none}.cs-b-tr .cs-b-tool-name{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tool-id{color:var(--ui-text-quaternary);flex:none;font:11px ${Q}}.cs-b-said\
{
align-items:flex-start}.cs-b-said .cs-b-ico{color:var(--ui-text-quaternary);height:20px}.cs-b-said-text{line-height:20px;min-width:0;overflow-wrap:anywhere;-webkit-user-select:text;user-select:text;wh\
ite-space:pre-wrap}
.cs-b-said-text[data-open=false]{-webkit-box-orient:vertical;display:-webkit-box;-webkit-line-clamp:2;overflow:hidden}.cs-b-said-text[role=button]{border-radius:4px;cursor:pointer}.cs-b-said-text[role\
=button]:hover{
color:var(--ui-text-secondary)}.cs-b-said-text[role=button]:focus-visible{outline:1px solid var(--ui-accent);outline-offset:2px}.cs-b-note .cs-b-agent{--conversation-text-font-size: 12.5px;--dt-line-h\
eight:
20px;flex:1}.cs-b-note .aui-md{color:var(--ui-text-secondary)}.cs-b-note .aui-md>*>:first-child{margin-top:0}.cs-b-tool-detail{color:var(--ui-text-quaternary);flex:0 1 auto;font-size:11.5px;min-width:\
0;
overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.cs-b-tr .cs-b-tool-detail{font:11px ${Q}}.cs-b-tool[data-state=failed] .cs-b-tool-detail{color:var(--ui-red);font-family:inherit;white-space:\
normal}
.cs-b-dur{color:var(--ui-text-quaternary);flex:none;font:600 10.5px ${Q};font-variant-numeric:tabular-nums}.cs-b-bar{background:var(--ui-bg-quaternary);border-radius:2px;height:3px;margin-left:22px;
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
transform:scale(.85)}}@keyframes cs-b-skel{50%{opacity:.45}}`,Nw=`.cs-b-card{animation:cs-b-in .2s ease-out;border-radius:12px;display:flex;flex-direction:column;gap:10px;padding:12px 14px}.cs-b-comp \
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
font:inherit;font-size:12px;gap:6px;left:50%;padding:5px 12px;position:absolute;transform:translateX(-50%)}`,Rw=`.cs-b-bc{align-items:flex-start;animation:cs-b-in .2s ease-out;display:flex;flex-wrap:w\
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
.12s ease,color .12s ease}.cs-b-sugg-chip:hover:not(:disabled){border-color:var(--ui-accent);color:var(--ui-text-primary)}.cs-b-sugg-chip:disabled{cursor:default;opacity:.5}`,Bw=`.cs-b-hp-group{border\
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
solid var(--ui-stroke-tertiary);box-sizing:border-box;display:flex;flex:none;gap:10px;height:${Cw}px;padding:4px 16px}.cs-b-hp-panel-head .cs-b-hp-main{gap:1px}.cs-b-hp-x{align-items:center;appearance\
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
display:none}.cs-b-hp-panel{border-left:0}.cs-b-hp-edge{display:none}}`;var Mw="repeating-conic-gradient(var(--ui-bg-secondary) 0 25%, var(--ui-bg-editor) 0 50%) 0 0",Pw=`.cs-b-dim{align-items:center;animation:cs-b-fade .15s ease-out;background:color-mix(in srgb,var(--ui-\
bg-editor) 78%,transparent);backdrop-filter:blur(3px);box-sizing:border-box;display:flex;inset:0;justify-content:center;
padding:20px;position:absolute;z-index:20}@keyframes cs-b-fade{from{opacity:0}}.cs-b-x{align-items:center;appearance:none;background:none;border:0;border-radius:4px;color:var(--ui-text-tertiary);curso\
r:pointer;
display:inline-flex;padding:3px}.cs-b-x:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-v{animation:cs-b-in .18s ease-out;background:var(--ui-bg-editor);box-shadow:0 0 0 2px \
var(--ui-accent),0
30px 80px color-mix(in srgb,black 50%,transparent);display:flex;flex-direction:column;height:min(700px,100%);container:cs-v / inline-size;outline:none;overflow:hidden;width:min(1000px,100%)}.cs-v-top{\

align-items:center;border-bottom:1px solid var(--ui-stroke-secondary);display:flex;flex:none;gap:12px;min-width:0;padding:12px 16px}.cs-v-crumb{color:var(--ui-accent);flex:none;font:700 10px/1 ${Q};
letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}.cs-v-name{font:400 21px/1 ${$e};letter-spacing:.02em;margin:0;min-width:0;overflow:hidden;text-overflow:ellipsis;text-transform:upperc\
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
flex:none;font:600 10px/1 ${Q};font-style:normal}.cs-v-row>em{background:var(--ui-yellow);flex:none;height:6px;width:6px}.cs-v-th{align-items:center;background:${Mw} / 6px 6px;box-shadow:inset 0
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
.cs-v-b.go{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor);font:400 14px/1 ${$e};letter-spacing:.03em;padding:0 12px}.cs-v-b:disabled{cursor:default;opacity:.45}.cs-v-stage{backg\
round:${Mw}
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

.cs-v-keys{display:none}.cs-v-states{display:inline-flex}}@media(prefers-reduced-motion:reduce){.cs-v{animation:none}}`;function Tw({game:e,prompt:t}){if(jt(e))return;let n=e.session&&e.session.thisProfile!==!1&&e.session.exists!==!1;Zs(n?e.session.storedId:"",t)}s(Tw,"coverRequested");var _w={id:"build",label:"Build",
Page:yw,pad:"build",css:[$g,Kw,Pw,Sw,Nw,ww,Rw,Hg,kw,Yg,Bw,Aw,Ew,Vg],register:s(e=>{vw(e),tb(e),wu(e)},"register"),slots:{"build.gameActions":"Actions beside Builds for the active local game. Props: { \
ctx, game, busy }."},listens:{"games.coverRequested":Tw,"games.chatPromptRequested":Tw,"emulator.presented":s(e=>Tu(e),"emulator.presented"),"games.removed":s(e=>Hb(e?.deleted),"games.removed")}};var tm=s(e=>e+Math.floor(Math.random()*e/5),"jitter");function Iw(e,t){let[n,r]=R(()=>({base:3e4,delay:tm(3e4)})),o=qe(),i=ve({queryKey:[H,"discoverList",e],queryFn:s(async({queryKey:g})=>{let x=o.getQueryData(
g),y=t&&x?.cards?void 0:x?.revision,b=await ye(Gt,{action:"discoverList",cards:!t,since:y},12e4);if(b?.ok&&b.unchanged&&y&&y===b.revision)return x;if(!b?.ok||!Array.isArray(b.games))throw new Error(b?.
error||"Could not load Discover.");return t&&x?.batchCovers?{...b,batchCovers:!0}:b},"queryFn"),refetchOnMount:"always",refetchOnWindowFocus:!1,retry:!1}),l=t&&i.data?.cards&&i.data.games.length>0,c=I(
null),{refetch:d,isFetching:u,data:p}=i;_(()=>{l?!u&&c.current!==p&&(c.current=p,d({cancelRefetch:!1})):c.current=null},[l,u,p,d]);async function f(g){let x=await i.refetch(g);!x.isError&&x.data===i.data&&
o.invalidateQueries({queryKey:[H,"discoverDetail",e],predicate:s(b=>b.isActive()&&b.state.error?.code==="DISCOVER_UNAVAILABLE","predicate")});let y=x.isError||x.data===i.data?Math.min(n.base*2,24e4):3e4;
return r({base:y,delay:tm(y)}),x}s(f,"refetch"),Ll(!0,n.delay,()=>f({cancelRefetch:!1}));function h(){o.invalidateQueries({queryKey:[H,"discoverAsset",e],predicate:s(g=>g.state.status==="error"&&g.isActive(),
"predicate")})}return s(h,"retryImages"),{...i,refetch:f,retryImages:h,needsDescriptions:l}}s(Iw,"useCatalogue");function $a(e,t,n,r=!0,o){let i=qe();return ve({queryKey:[H,"discoverAsset",e,t,n],queryFn:s(
async({queryKey:l})=>{if(o&&!i.getQueryState(l)?.fetchFailureCount){let d=await o(t,n);if(d)return"data:image/png;base64,"+d}let c=await ye(Gt,{action:"discoverAsset",id:t,sha256:n},3e4);if(!c?.ok||!c.
base64)throw new Error(c?.error||"Could not load image.");return"data:image/png;base64,"+c.base64},"queryFn"),enabled:r,staleTime:1/0,retry:2,retryDelay:s(l=>tm(2e3*2**l),"retryDelay")})}s($a,"useImag\
e");function Dw(e,t,n,r){let o=t.trim().toLowerCase(),i=o.replace(/^@/,""),l=e.filter(d=>(!n||d.genre===n)&&(d.repository.split("/")[0].toLowerCase().includes(i)||[d.title,d.genre,d.description??""].some(
u=>u.toLowerCase().includes(o)))),c=s((d,u)=>d.title.localeCompare(u.title),"byTitle");return r==="creator"?l.sort((d,u)=>d.repository.localeCompare(u.repository)||c(d,u)):r==="genre"?l.sort((d,u)=>d.
genre.localeCompare(u.genre)||c(d,u)):l.sort(r==="reverse"?(d,u)=>c(u,d):c)}s(Dw,"results");function Ow(){let e=[];function t(){let n=e;e=[];for(let r=0;r<n.length;r+=8)f2(n.slice(r,r+8))}return s(t,"flush"),(n,r)=>new Promise(o=>{e.length||queueMicrotask(t),e.push({file:{id:n,sha256:r},resolve:o})})}
s(Ow,"coverLoader");async function f2(e){let t=e.map(r=>r.file),n;try{let r=await ye(Gt,{action:"discoverCovers",files:t},3e4);r?.ok&&Array.isArray(r.images)&&r.images.length===e.length&&(n=r.images)}catch{}
e.forEach((r,o)=>r.resolve(n?.[o]))}s(f2,"read");function m2({viaProfile:e,game:t,shot:n,index:r}){let o=$a(e,t.id,n.sha256);return o.data?a("img",{className:"cs-screen",src:o.data,alt:t.title+" screenshot "+(r+1)}):a("span",{className:"cs-screen ph",
children:o.isError?"Image unavailable":null})}s(m2,"Screenshot");function h2({game:e,shell:t,jobs:n}){let{ctx:r,gameList:o}=t,i="discover:"+e.id,l=o.find(N=>N.install?.origin===i),c=l?.install,d=c&&(c.
commit===e.commit||c.version===e.version&&(c.romSha256??l.rom?.sha256)===e.rom.sha256),[u,p]=R(!1),[f,h]=R(null),[g,x]=R(null),y=I(!1),b=En(r),S=n[g],v=u||it(S)||!!(g&&!S&&b[g]),A=!!(d&&!c.repair||S?.
state==="succeeded"),k=A?"View in Games":d?"Restore ROM":l?"Update":"Add to Games";_(()=>(y.current=!0,()=>{y.current=!1}),[]);async function w(){if(!v){if(A)return t.go("games");p(!0),x(null),h(null);
try{let N=await ye(Gt,{action:"discoverPreview",id:e.id,sha256:e.rom.sha256},9e4);if(!y.current)return;if(!N?.ok||!N.modes?.game?.ok)throw new Error(N?.error||N?.modes?.game?.problems?.[0]?.message||"\
Could not verify this game.");if(N.source?.url!==i||N.commit!==e.commit||N.rom?.sha256!==e.rom.sha256)throw new Error("This game changed. Refresh Discover and try again.");if(N.conflict)throw new Error(
"Another game in Games has this identity.");let C=N.alreadyInstalled?.find(P=>P.sameSource),K=await Vt(r,Gt,{reviewedSource:N.source,identity:N.id,title:N.title,commit:N.commit,mode:"game",...C?{holder:C.
id,reviewedMode:!0}:{}});if(K.error)throw new Error(K.error);x(K.job?.id??K.requestId)}catch(N){h(N.message||"Could not add this game.")}finally{p(!1)}}}s(w,"add");let E=f||S?.error?.error;return m(Ye,
{children:[m(j,{size:"sm",variant:"outline",disabled:v,onClick:w,children:[a(O,{name:v?"loading":A?"check":"add",size:15,spinning:v}),u?"Verifying…":v?"Installing…":k]}),E?a("p",{className:"cs-err\
or",role:"alert",children:E}):null]})}s(h2,"AddGame");function Gw({entry:e,snapshot:t,shell:n,jobs:r,back:o}){let{id:i}=e,l=ve({queryKey:[H,"discoverDetail",n.viaProfile,i,t.revision],enabled:!!t.cards,
queryFn:s(async()=>{let g=await ye(Gt,{action:"discoverDetail",id:i},3e4).catch(x=>({code:"DISCOVER_UNAVAILABLE",error:x.message}));if(!g?.ok||g.game?.id!==i)throw Object.assign(new Error(g?.error||"C\
ould not load this game."),{code:g?.code});return g.game},"queryFn"),staleTime:1/0,retry:!1}),[c,d]=R(null),u=l.isSuccess?l.data:null,p=t.cards?u:e,f=t.cards&&(l.isPending||l.error?.code==="DISCOVER_U\
NAVAILABLE"),h=f?c:p;return ce(()=>{f||d(p)},[f,p]),h?a(g2,{game:h,shell:n,jobs:r,back:o},h.commit):m(Ye,{children:[m("button",{type:"button",className:"cs-dis-back",onClick:o,children:[a(O,{name:"arr\
ow-left",size:16}),"Discover"]}),l.isError?a("p",{role:"alert",className:"cs-error",children:l.error.message}):a(st,{quiet:!0,children:"Loading game…"})]})}s(Gw,"ListingDetail");function g2({game:e,
shell:t,jobs:n,back:r}){let{viaProfile:o}=t,i=$a(o,e.id,e.cover.sha256),l=I(null);return _(()=>{l.current?.focus(),l.current?.scrollIntoView?.({block:"start"})},[]),m(Ye,{children:[m("button",{type:"b\
utton",className:"cs-dis-back",ref:l,onClick:r,children:[a(O,{name:"arrow-left",size:16}),"Discover"]}),m("article",{className:"cs-dis-game",children:[a(zt,{title:e.title,image:{thumb:i.data,cover:!0},
pending:i.isPending,disabled:!0}),m("div",{className:"cs-dis-info",children:[m("span",{className:"cs-eyebrow",children:[e.genre," · v",e.version]}),a("h2",{className:"cs-word cs-title",children:e.title}),
m("span",{className:"cs-dis-author",children:["@",e.repository.split("/")[0]]}),a("p",{className:"cs-lede",children:e.description}),a("div",{className:"cs-row",children:a(h2,{game:e,shell:t,jobs:n})})]})]}),
a("div",{className:"cs-dis-shots",children:e.screenshots.map((c,d)=>a(m2,{viaProfile:o,game:e,shot:c,index:d},c.path))}),e.changelog?m("div",{className:"cs-col",children:[a("h3",{className:"cs-eyebrow",
children:"What's new"}),a("p",{className:"cs-lede",children:e.changelog})]}):null]})}s(g2,"GameDetail");var Ha=20;function b2({game:e,viaProfile:t,open:n,batch:r}){let[o,i]=jo(),l=$a(t,e.id,e.cover.sha256,i,r);return m("button",{type:"button",className:"cs-dis-cover",ref:o,"data-game":e.id,onClick:()=>n(
e),children:[l.data?a("img",{className:"cs-screen",alt:"",draggable:!1,src:l.data}):a("span",{className:"cs-screen ph",children:l.isError?a(O,{name:"file-media",size:24}):null}),a("strong",{children:e.
title}),m("span",{className:"cs-dis-meta",children:[m("span",{children:["@",e.repository.split("/")[0]]}),a("span",{children:e.genre})]})]})}s(b2,"Cover");function Lw({shell:e}){let{ctx:t,viaProfile:n,
gameList:r}=e,o=Kr(t,n,r),[i,l]=R(""),c=Iw(n,!!i.trim()),d=c.data?.games??[],u=fe(Ow,[]),[p,f]=R(""),[h,g]=R("title"),[x,y]=R(Ha),[b,S]=R(null),[v,A]=R(!1),k=I(null),w=I(null),E=[...new Set([...d.map(
T=>T.genre),p].filter(Boolean))].sort(),N=fe(()=>Dw(d,i,p,h),[d,i,p,h]),C=c.isPending||c.needsDescriptions&&!c.isError,K=d.find(T=>T.id===b);ce(()=>{if(K||!k.current)return;let T=N.findIndex(D=>D.id===
k.current);if(T>=x){y(Math.ceil((T+1)/Ha)*Ha);return}let L=[...w.current?.querySelectorAll("button")||[]].find(D=>D.dataset.game===k.current);L?.focus(),L?.scrollIntoView?.({block:"nearest"}),k.current=
null},[K,x,N]),ce(()=>{c.isError||A(!1)},[c.isError]);async function P(){c.retryImages();let T=await c.refetch({cancelRefetch:!1});A(T.isError)}s(P,"refresh");function U(T){k.current=T.id,S(T.id)}s(U,
"open");function M(){k.current=N[x].id,y(x+Ha)}s(M,"more");function B(T){return G=>{T(G.target.value),y(Ha)}}return s(B,"filter"),m("section",{className:"cs-dis",children:[K?a(Gw,{entry:K,snapshot:c.data,
shell:e,jobs:o,back:()=>S(null)},JSON.stringify([n,K.id])):m(Ye,{children:[a(Gs,{title:"Discover",children:m(j,{size:"sm",variant:"outline",disabled:c.isFetching,onClick:()=>{P()},children:[a(O,{name:"\
refresh",size:14}),"Refresh"]})}),m("div",{className:"cs-dis-tools",children:[m("label",{children:[a(O,{name:"search",size:16}),a("input",{type:"search","aria-label":"Search games",placeholder:"Search\
 games",value:i,onChange:B(l)})]}),m("select",{"aria-label":"Genre",value:p,onChange:B(f),children:[a("option",{value:"",children:"All genres"}),E.map(T=>a("option",{children:T},T))]}),m("select",{"ar\
ia-label":"Sort by",value:h,onChange:B(g),children:[a("option",{value:"title",children:"Title A–Z"}),a("option",{value:"reverse",children:"Title Z–A"}),a("option",{value:"creator",children:"Creato\
r"}),a("option",{value:"genre",children:"Genre"})]})]}),c.isError&&(!c.data||v||c.needsDescriptions)?a("p",{role:"alert",className:"cs-error",children:c.error?.message||"Could not load Discover."}):null,
c.isError&&!c.data?null:C?a(st,{quiet:!0,children:"Loading games…"}):!N.length&&c.needsDescriptions?null:N.length?a("div",{ref:w,className:"cs-dis-grid",children:N.slice(0,x).map(T=>a(b2,{game:T,viaProfile:n,
open:U,batch:c.data.batchCovers?u:void 0},T.id))}):a("p",{role:"status",children:d.length?"No matching games":"No games yet"}),!C&&x<N.length?a(j,{size:"sm",variant:"outline",onClick:M,children:"Show \
more"}):null]}),e.games.data?a(Da,{ctx:t,jobs:o,games:r}):null]})}s(Lw,"DiscoverPage");var Fw=`.cs-dis{display:grid;gap:clamp(18px,2.3cqi,32px);grid-template-columns:minmax(0,1fr)}.cs-dis-tools{display:grid;gap:10px;grid-template-columns:minmax(140px,1fr) repeat(2,minmax(130px,15%))}.cs\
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
outline-offset:2px}.cs-dis-cover strong{font:700 20px/1.1 ${$e};text-transform:uppercase;letter-spacing:.02em}.cs-dis-cover strong,.cs-dis-meta span{white-space:nowrap;text-overflow:ellipsis;overflow:\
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
grid-template-columns:repeat(auto-fit,minmax(min(100%,128px),1fr))}}`;var zw={id:"discover",label:"Discover",Page:Lw,flag:"discover",css:[Fw]};function x2({game:e,open:t}){let n=ve({queryKey:[H,"captures",e?.id??null],queryFn:s(()=>Lt(kh,{id:e.id}),"queryFn"),enabled:!!(t&&e),refetchInterval:t?5e3:!1,retry:!1});if(!t)return null;let r=n.data?.
captures??[];return a("div",{className:"cs-rp-caps",children:n.isError?a(ta,{children:nt(n.error,"list captures")}):r.length?r.map(o=>m("figure",{children:[o.kind==="screenshot"||/\.png$/i.test(o.path??
"")?a("img",{alt:"",src:o.url}):a("video",{controls:!0,src:o.url}),a("figcaption",{title:o.path,children:String(o.path??"").split("/").pop()})]},o.path??o.url)):a(ta,{children:"Screenshots and videos \
you take with the camera and video buttons beside the device land here and in the game's captures folder."})})}s(x2,"Captures");function kd({ctx:e,game:t,player:n,focused:r,hardwareOn:o,capturesOpen:i,
onAsk:l,onToggleCaptures:c,onFull:d,backendReady:u=!0}){let p=t?.id===Mt;return[m("div",{className:"cs-rp-bar",children:[a("span",{className:"cs-grow"}),a(Ot,{label:"Lit while the player has keyboard \
focus. Keys typed on this page also reach the game.",children:m("span",{className:r?"cs-rp-focus on":"cs-rp-focus",children:[a("i",{}),a("span",{className:"cs-lbl",children:"Keyboard"})]})}),u&&t&&!p?
a(Xr,{name:"emulator.barActions",props:{ctx:e,game:t,hardwareOn:o}}):null,jt(t)?null:a(Ls,{disabled:!u||!n?.data?.url,icon:"comment-discussion",run:l,title:"Puts this frame and a note into the game's \
chat, not sent",variant:"ghost",children:"Ask Hermes"}),a(Ot,{label:"Screenshots and videos of this game",children:a("span",{style:{display:"inline-flex"},children:m(j,{"aria-label":"Captures",disabled:!u||
!t,onClick:c,size:"sm",variant:i?"secondary":"ghost",children:[a(O,{name:"device-camera",size:14}),a("span",{className:"cs-lbl",children:"Captures"})]})})}),a(Ot,{label:"Full screen",children:a("span",
{style:{display:"inline-flex"},children:a(j,{"aria-label":"Full screen",disabled:!n?.data?.url,onClick:d,size:"sm",variant:"ghost",children:a(O,{name:"screen-full",size:14})})})})]},"bar"),a(x2,{game:t,
open:u&&i},"caps")]}s(kd,"EmulatorBar");function Ad({game:e,rebuilt:t,onReload:n,onLater:r}){return a("div",{className:"cs-rp-over",children:t?m("div",{className:"cs-reload",role:"status",children:[a("span",{className:"dot"}),m("span",{children:[
a("b",{children:`Hermes rebuilt ${e.title}`}),a("span",{className:"cs-small",children:" · the player is still running the earlier build"})]}),a("span",{className:"cs-grow"}),m(j,{onClick:n,size:"sm",
variant:"default",children:[a(O,{name:"refresh",size:14}),"Load the new build"]}),a(j,{onClick:r,size:"sm",variant:"ghost",children:"Later"})]},"reload"):null})}s(Ad,"OverPlayer");var Sd="",nm=new WeakMap,Uw="hermretro-page-style";function jw(e){Sd=e}s(jw,"installPageStyles");function Ed(){return ce(()=>{let e=typeof document<"u"?document:null;if(!e?.head)return;let t=nm.get(e);
if(!t){let n=e.getElementById(Uw);n||(n=e.createElement("style"),n.id=Uw,e.head.appendChild(n)),t={count:0,node:n},nm.set(e,t)}return t.node.textContent!==Sd&&(t.node.textContent=Sd),t.count+=1,()=>{t.
count-=1,t.count<=0&&(t.node.remove(),nm.delete(e))}},[]),typeof document>"u"||!document.head?a("style",{children:Sd}):null}s(Ed,"PageStyle");var qw=xe(!0),Ir=xe(0),Ya=xe({}),Cd=xe({}),Ai=new Map,Kd=new Set,rm=s(e=>`side:${e}`,"sideSurface"),Ww=s(e=>`${H}.emulator.${e}`,"sideKey");var Nd=s((e,t)=>Cd.set({...Cd.get(),[e]:t}),"wait");function Rd(e,t){if(!t||typeof z.openWorkspace!="function")return!1;let n=Ww(t.id),r=rm(t.id),o=document.documentElement.dataset.shell==="portal";o?
Nd(t.id,!0):Ft(r);try{let i=z.openWorkspace(n,{...o?{surface:"tool-panel",tabLead:s(()=>a(O,{name:"play",size:13}),"tabLead")}:{dock:{pane:"workspace",pos:"right"}},minWidth:"22rem",title:`Emulator · ${t.
title}`,render:s(()=>a(v2,{ctx:e,initialGame:t,paneId:`plugin-workspace:${n}`}),"render"),onClose:s(()=>{Ai.delete(t.id),Nd(t.id,!1),vn(r)},"onClose")});return Ai.set(t.id,typeof i=="function"?i:()=>{}),
!0}catch(i){return Nd(t.id,!1),vn(r),console.warn("[hermretro] the emulator could not open beside the chat:",String(i?.message??i)),!1}}s(Rd,"openSideEmulator");function y2(e){let[t,n]=R(typeof ResizeObserver!=
"function");return _(()=>Nt(([r])=>n(r.contentRect.width>0),e.current),[]),t}s(y2,"useOnScreen");function v2({ctx:e,initialGame:t,paneId:n}){let r=t.id,o=r===Mt,i=rm(r),l=re(qt),c=re(Ir),[d]=R(()=>typeof z.
paneVisibility=="function"?z.paneVisibility(n):qw),u=I(null),p=y2(u),f=re(d)!==!1&&p,h=!!re(Cd)[r],g=l===i,x=g&&f&&!o;_(()=>{f&&(h||l===null)&&(Nd(r,!1),Ft(i))},[l,f,h]),_(()=>()=>vn(i),[]);let y=ve({
queryKey:[H,"gameBuildStatus","side",r],queryFn:s(()=>Hi(Lt,r),"queryFn"),enabled:x,refetchInterval:x?5e3:!1,staleTime:2e3,retry:!1}),b=I({checking:x,tick:c}),S=y.data?.code==="NO_GAME";_(()=>As("game\
s.removed",V=>V?.id===r&&void y.refetch?.()),[r]),_(()=>{S&&!y.isError&&!y.isFetching&&Ai.get(r)?.()},[S,y.isError,y.isFetching]),_(()=>{let V=b.current;b.current={checking:x,tick:c},x&&(!V.checking||
c!==V.tick)&&y.refetch?.({cancelRefetch:V.checking})},[x,c]);let v=o?Ko:y.data?.game??(y.data?.code==="NO_GAME"?{id:r,title:t.title}:t),[A,k]=R(0),[w,E]=R(null),[N,C]=R(!1),K=re(Ya)[r]??null,P=I(K?.seq??
0),[U,M]=R(null);_(()=>{let V=K?.seq??0;V!==P.current&&(P.current=V,E(null),k(ne=>ne+1))},[K?.seq]);let B=K?.note&&U!==K.seq?K.note:null,{player:T,opened:G}=$o({scope:"side",id:r,reload:A,game:y.data?.
game,queryFn:s(async()=>(await Zt(zn,{id:r},3e4)).data,"queryFn"),enabled:g}),L=I(null),D=I(null),q=y.isError?null:Wo(y.data?.game,T.data),$=!!(g&&q&&w!==q),W=g&&T.data?.url?`${G}:${T.data.url}`:null,
ae=jn({ctx:e,frameKey:W,frameRef:L,onAnnotate:s(V=>Yi(e,v,V),"onAnnotate"),scopeRef:u,visible:g&&f}),Y=!!y.data?.device?.hardwareEnabled;return m("div",{className:"cs-page cs-side","data-page":"emulat\
or",ref:u,children:[a(Ed,{},"style"),...g?[a(kd,{capturesOpen:N,ctx:e,focused:ae.focused,game:v,hardwareOn:Y,onAsk:s(()=>Vi(e,v,ae.snap),"onAsk"),onFull:s(()=>{D.current?.requestFullscreen?.()?.catch?.(
()=>{})},"onFull"),onToggleCaptures:s(()=>C(V=>!V),"onToggleCaptures"),player:T},"bar"),B?m("div",{className:"cs-side-note",role:"note",children:[a(O,{name:"comment",size:14}),a("span",{className:"cs-\
side-note-text",children:B}),a("button",{"aria-label":"Dismiss note",className:"cs-side-note-x",onClick:s(()=>M(K.seq),"onClick"),title:"Dismiss",type:"button",children:a(O,{name:"close",size:12})})]},
"note"):null,a(Pn,{game:v,onRefresh:s(()=>k(V=>V+1),"onRefresh"),player:T,refreshing:T.isFetching},"notice"),a(Tn,{ctx:e,frameKey:W,frameRef:L,game:v,player:T,ready:ae.frame.ready,stageRef:D,visible:!0,
over:a(Ad,{game:v,onLater:s(()=>E(q),"onLater"),onReload:s(()=>k(V=>V+1),"onReload"),rebuilt:$},"over")},"player")]:[a(mr,{onBring:s(()=>Ft(i),"onBring"),where:"Playing in hermretro"},"away")]]})}s(v2,
"SideEmulator");function $w({ctx:e,game:t,canMovePlayer:n}){let r=typeof z.openWorkspace=="function";return m("div",{className:"cs-rp-foot",children:[a("span",{className:"cs-rp-hint",children:"Hermes shows your game \
beside the chat when it is ready for you to try."}),a("span",{className:"cs-grow"}),r&&t?m(j,{onClick:s(()=>{n()&&Rd(e,t)&&document.documentElement.dataset.shell==="portal"&&Ps("page",()=>z.navigate("\
/"))},"onClick"),size:"sm",variant:"ghost",children:[a(O,{name:"split-horizontal",size:14}),"Open beside the chat"]}):null]})}s($w,"SideEmulatorRow");function w2(e){let t=e?.name==="tool_call"?On(null,"tool_call",e.args)[0]?.name:e?.name;if(!e||t!==Aa||e.error)return null;let n=Vn(e.result),r=n?.studio;return!n||n.ok!==!0||n.error||!r||typeof r.gameId!=
"string"||!r.gameId?null:r}s(w2,"presentedGame");function Hw(e,{gameId:t,title:n,note:r,presentedAt:o},{fromBuild:i=!1,fromHistory:l=!1,sessionId:c,conversationId:d}={}){let u=`${t}:${o??""}`;if(o!=null&&
Kd.has(u))return!1;Kd.add(u);let p=Ya.get();if(Number.isFinite(o)&&p[t]?.t!=null&&o<p[t].t)return!1;let h={seq:(p[t]?.seq??0)+1,note:typeof r=="string"&&r.trim()?r.trim():null,t:o??null};return Ya.set(
{...p,[t]:h}),rr("emulator.presented",{gameId:t,...h,fromHistory:l,sessionId:c,conversationId:d}),Ir.set(Ir.get()+1),i||qp()===t?!1:Rd(e,{id:t,title:typeof n=="string"&&n?n:"Game"})}s(Hw,"presentGame");
var k2=xn();function Yw(e){let t=k2(e,()=>{Kd.clear();for(let l of[...Ai.values()])try{l()}catch{}}),n=typeof e.onEvent=="function"?e.onEvent:typeof z.onEvent=="function"?z.onEvent:null;if(!n)return;let r=performance.
now(),o=null,i=null;t.add(()=>i?.()),t.add(n("tool.complete",l=>{let c=l?.payload;if(!t.active()||!c||l.replayed)return;let u=(c.name==="tool_call"?On(c.tool_id??null,"tool_call",c.args)[0]:null)?.name??
c.name;if(Xb.has(u))Ir.set(Ir.get()+1);else if(u===Aa){let p=w2(c);p&&Hw(e,p,{fromBuild:p.buildConversation===!0||ka(l.session_id),sessionId:l.session_id})}})),t.add(n("message.complete",l=>{if(!t.active()||
l?.replayed)return;i?.();let c=s(async()=>{if(!t.active())return;Ir.set(Ir.get()+1);let u,p=o;try{u=(await Zt(ml,{since:p??0})).data}catch{return}if(!t.active()||!u?.ok)return;Number.isFinite(u.now)&&
(o=Math.max(o??0,u.now-1));let f=p??(Number.isFinite(u.now)?u.now-(performance.now()-r)/1e3-5:0),h=Array.isArray(u.presentations)?u.presentations:[],g=new Map;for(let x of h)x&&typeof x.gameId=="strin\
g"&&x.thisProfile!==!1&&x.t>f&&g.set(x.gameId,x);for(let x of g.values()){let y=x.buildConversation===!0||ka(x.sessionId)||ka(x.conversationId);Hw(e,{gameId:x.gameId,title:x.title,note:x.note,presentedAt:x.
t},{fromBuild:y,fromHistory:!0,sessionId:x.sessionId,conversationId:x.conversationId})}},"run"),d=e.setTimeout?.(()=>{c()},600);i=typeof d=="function"?d:null}))}s(Yw,"watchBuilds");function Vw({shell:e}){let{ctx:t,hardwareOn:n,player:r}=e,{actionsReady:o}=tt(hr);return[a(kd,{capturesOpen:r.capturesOpen,backendReady:e.backend==="ok"&&o,ctx:t,focused:r.focused,game:r.game,hardwareOn:n,
onAsk:r.ask,onFull:r.fullScreen,onToggleCaptures:r.toggleCaptures,player:r.query},"bar"),a(Pn,{game:r.game,gameError:r.gameError,onRefresh:r.refresh,player:r.query,refreshing:r.query.isFetching},"noti\
ce")]}s(Vw,"Emulator");function Qw({shell:e}){let{player:t}=e;return a(Ad,{game:t.game,onLater:t.later,onReload:t.reload,rebuilt:t.rebuilt})}s(Qw,"EmulatorOverPlayer");var Jw=`.cs-rp-over{bottom:0;display:flex;flex-direction:column;left:0;position:absolute;right:0;z-index:2}.cs-reload{align-items:center;animation:cs-watch-in .2s ease-out;background:var(--ui-bg-secon\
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
margin:0 auto;max-width:560px;padding:24px}`;function A2({shell:e,canMovePlayer:t}){return a($w,{ctx:e.ctx,game:e.player.game,canMovePlayer:t})}s(A2,"BelowPlayer");function S2({nav:e}){return e.playing&&e.page!=="emulator"?a("i",{"aria-label":"a\
 game is loaded",className:"live",role:"img"}):null}s(S2,"EmulatorBadge");var Xw={id:"emulator",label:"Emulator",Page:Vw,Badge:S2,pad:"flush",BelowPlayer:A2,OverPlayer:Qw,css:[Jw],register:Yw,events:{
"emulator.presented":"The agent presented a game (chromatic_present_game): { gameId, seq, note, t, fromHistory, sessionId?, conversationId? }. Build uses the recorded time and the presenting conversat\
ion to decide when to play."},slots:{"emulator.barActions":"Buttons in the bar above the player, after the keyboard light, for the user's own game (not the demo). Rendered on the Emulator page and in \
the emulator tab beside the chat. Props: { ctx, game, hardwareOn }."}};var Qa={waiting:"Waiting",running:"Working",finished:"Finished",incomplete:"Incomplete",failed:"Failed",stopped:"Stopped",not_run:"Not run",interrupted:"Interrupted"},Ao=s(e=>typeof e=="number"&&Number.
isFinite(e),"isNumber");function ps(e){if(!Ao(e))return"—";let t=Math.round(e/60);return e<60?`${Math.round(e)} s`:t<60?`${t} min`:`${Math.floor(t/60)} h ${String(t%60).padStart(2,"0")} min`}s(ps,"d\
uration");var Ja=s(e=>Ao(e)?`$${e.toFixed(2)}`:"—","usd"),_t=s(e=>Ao(e)?e.toLocaleString("en-US"):"—","count");function Bd(e){return Ao(e)?e<1e4?_t(e):e<1e6?`${Math.round(e/1e3)}k`:`${(e/1e6).toFixed(
1)}M`:"—"}s(Bd,"compact");function rn(e){let t=String(e.prompt?.text??"").trim().split(`
`)[0];return e.prompt?.name||(t.length>48?`${t.slice(0,47).trimEnd()}…`:t)||e.id}s(rn,"batchTitle");var sm={gbdk:"GBDK",gbstudio:"GB Studio"},Dr=s(e=>Ao(e.started)?new Date(e.started*1e3).toLocaleString(
"en-US",{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"}):e.id,"batchDate"),nn=[{key:"time",label:"Time",of:s(e=>e.result?.seconds,"of"),show:ps},{key:"cost",label:"Cost",of:s(e=>e.result?.
cost?.usd,"of"),show:Ja},{key:"tools",label:"Tool calls",of:s(e=>e.result?.tool_calls,"of"),show:_t},{key:"mistakes",label:"Mistakes",of:s(e=>e.result?.tool_errors,"of"),show:_t},{key:"builds",label:"\
Builds",of:s(e=>e.result?.builds,"of"),show:_t}],Va=s((e,t)=>Ao(e.of(t))?e.of(t):null,"reported"),om=s(e=>e.state==="finished"&&e.game?.made?0:e.game?.made?1:2,"standing"),Md=s(e=>om(e)===0,"isRanked");
function im(e,t){let n=t.filter(r=>Md(r)&&Va(e,r)!==null);return n.length?n.reduce((r,o)=>e.of(o)<e.of(r)?o:r):null}s(im,"best");function Zw(e,t,n){let r=Math.max(0,...n.map(i=>Va(e,i)??0)),o=Va(e,t);
return o===null||r===0?0:o/r}s(Zw,"share");function e1(e,t,n){let r=s(o=>Va(t,o),"value");return[...e].sort((o,i)=>om(o)-om(i)||(r(o)===null)-(r(i)===null)||(n?r(i)-r(o):r(o)-r(i)))}s(e1,"boardOrder");
var t1=s((e,t)=>e.state==="running"?{...e,result:{...e.live,seconds:Ao(e.started)?Math.max(0,t/1e3-e.started):null}}:e,"soFar");function n1(e){let t=e.filter(r=>!["waiting","not_run"].includes(r.state)),
n=s(r=>t.length&&t.every(o=>Va(r,o)!==null)?t.reduce((o,i)=>o+r.of(i),0):null,"sum");return{finished:e.filter(r=>r.state==="finished").length,seconds:n(nn[0]),usd:n(nn[1])}}s(n1,"totals");var E2=[{label:"\
Fastest",metric:nn[0]},{label:"Cheapest to finish",metric:nn[1]},{label:"Fewest mistakes",metric:nn[3]}],r1=s(e=>E2.map(({label:t,metric:n})=>({label:t,run:im(n,e),metric:n})).filter(t=>t.run).map(({label:t,
run:n,metric:r})=>({label:t,run:n,value:r.show(r.of(n))})),"verdicts");function o1(e){let t=new Map;for(let n of e)for(let[r,o]of Object.entries(n.result?.tools??{}))t.set(r,(t.get(r)??0)+(Ao(o)?o:0));
return[...t.entries()].sort((n,r)=>r[1]-n[1]||n[0].localeCompare(r[0])).map(([n])=>({name:n,counts:e.map(r=>r.result?.tools?.[n]??0)}))}s(o1,"toolRows");function on({call:e,store:t,reread:n}){let[r,o]=R(!1),[i,l]=R(null);return{busy:r,problem:i,forget:s(()=>l(null),"forget"),ask:s(async(d,u)=>{o(!0),l(null);try{let p=await e(d,{store:t,...u});if(p?.ok)
return p;l(p?.error||"That did not work."),(p?.code==="STORE_CHANGED"||p?.code==="FLAG_OFF")&&n()}catch(p){l(String(p?.message??p))}finally{o(!1)}return null},"ask")}}s(on,"useStoreChange");function am({target:e,store:t,batch:n,folder:r,enabled:o}){let i=ve({enabled:o,queryKey:[H,"benchmarkCover",e.key,t,n,r],queryFn:s(()=>e.call(sh,{store:t,batch:n,run:r}),"queryFn"),refetchOnWindowFocus:!1,
staleTime:1/0,retry:1});return i.data?.ok?i.data.cover:null}s(am,"useCover");function Pd(e,t){let n=s(c=>t.providers.find(d=>d.slug===c.provider)?.name??c.provider,"provider"),r=[c=>kt(c.model).name,c=>c.
model,c=>`${c.model} · ${n(c)}`,c=>`${c.model} · ${c.provider}`,c=>`${c.model} · ${c.provider} · ${c.place}`],o=new Map(e.map(c=>[c.folder,0])),i=s(c=>r[o.get(c.folder)](c),"label"),l=s(()=>e.filter(
c=>o.get(c.folder)<r.length-1&&e.some(d=>d!==c&&i(d)===i(c))),"shared");for(let c=l();c.length;c=l())c.forEach(d=>o.set(d.folder,o.get(d.folder)+1));return new Map(e.map(c=>[c.folder,i(c)]))}s(Pd,"run\
Labels");function Si({target:e,store:t,batch:n,run:r,label:o,onClick:i}){let l=!!r.game?.made,c=am({target:e,store:t,batch:n,folder:r.folder,enabled:!!(r.result&&l)}),d=r.state==="running"||r.state===
"waiting";return a(zt,{className:l||r.state==="running"?"":"ghost",image:l&&c?{thumb:c,cover:!0}:null,label:o,onClick:i,title:l?r.game.title??o:d?Qa[r.state]:"No game"})}s(Si,"RunCart");function Ei({run:e,
label:t,catalog:n,marks:r}){let o=n.providers.find(i=>i.slug===e.provider);return[a("b",{className:"cs-bm-model",title:e.model,children:t},"name"),m("span",{className:"cs-bm-by",children:[a(cn,{className:"\
cs-bm-chip-mark",letters:r.get(e.provider)??e.provider.slice(0,1).toUpperCase(),slug:e.provider}),o?.name??e.provider]},"by")]}s(Ei,"RunName");var Td=s(({run:e})=>a("span",{className:"cs-bm-state","da\
ta-state":e.state,children:Qa[e.state]??e.state}),"RunState");var C2=5,s1=212,K2=40,N2=6,R2=s(e=>Math.max(0,Math.min(N2,Math.floor((e+K2)/s1)-1)),"stacksThatFit");function i1(e){let t=e.runs.filter(n=>n.state==="finished").length;return{state:e.state==="finished"&&
t<e.runs.length?"incomplete":e.state,told:e.state==="running"?"Running":e.state==="stopped"?Qa.stopped:`${t} of ${e.runs.length} finished`}}s(i1,"batchState");function a1({batch:e}){let{state:t,told:n}=i1(
e);return a("span",{className:"cs-bm-state","data-state":t,children:n})}s(a1,"BatchState");function l1({target:e,store:t,batch:n,run:r,onScreen:o}){let i=!["waiting","running","not_run"].includes(r.state),
l=am({target:e,store:t,batch:n,folder:r.folder,enabled:o&&i}),{name:c}=kt(r.model);return a(zt,{className:l?"":"ghost",disabled:!0,image:l?{thumb:l,cover:!0}:null,label:c,title:c})}s(l1,"StripCart");function c1({
target:e,store:t,batch:n,ticked:r,onTick:o,onOpen:i}){let[l,c]=jo(),d=rn(n),u=Dr(n);return m("li",{className:o?"cs-bm-listed picking":"cs-bm-listed",ref:l,children:[o?a("input",{"aria-label":`Choose ${d}\
, ${u}`,checked:r,disabled:n.state==="running",onChange:o,type:"checkbox"}):null,m("button",{className:"cs-bm-open",onClick:i,type:"button",children:[a("b",{children:d}),a("span",{children:u})]}),a("s\
pan",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.map(p=>a(l1,{batch:n.id,onScreen:c,run:p,store:t,target:e},p.folder))}),a(a1,{batch:n})]})}s(c1,"BatchRow");function B2({target:e,store:t,
batch:n,onOpen:r}){let[o,i]=jo(),l=rn(n);return m("div",{className:"cs-bm-stack",ref:o,children:[a("span",{"aria-hidden":!0,className:"cs-bm-strip",children:n.runs.slice(0,C2).map(c=>a(l1,{batch:n.id,
onScreen:i,run:c,store:t,target:e},c.folder))}),m("button",{"aria-label":`${l}, ${Dr(n)}, ${i1(n).told}`,className:"cs-bm-open",onClick:r,title:l,type:"button",children:[a("b",{children:l}),a(a1,{batch:n})]})]})}
s(B2,"BatchStack");function d1({target:e,store:t,batches:n,onOpen:r,onAll:o}){let i=I(null),[l,c]=R(5*s1);return _(()=>{let d=i.current?.parentElement;if(!d||typeof ResizeObserver!="function")return;let u=s(
()=>c(d.clientWidth),"measure");return u(),Nt(u,d)},[]),m("nav",{"aria-label":"Earlier",className:"cs-bm-shelf","data-at-flat":"",ref:i,children:[...n.slice(0,R2(l)).map(d=>a(B2,{batch:d,onOpen:s(()=>r(
d.id),"onOpen"),store:t,target:e},d.id)),m("button",{"aria-label":`All batches (${n.length})`,className:"cs-bm-all-open",onClick:o,type:"button",children:[a("span",{"aria-hidden":!0,className:"cs-bm-a\
ll-tile",children:n.length}),a("b",{children:"All batches"})]},"all")]})}s(d1,"BatchShelf");var M2=8;function lm({target:e,store:t,reread:n,onDeleted:r}){let o=on({call:e.call,store:t,reread:n}),[i,l]=R(null),c=s(async()=>{let{ids:u}=i;l(null);let p=await o.ask(rh,{batches:u});p&&r(p.deleted)},
"remove"),d=a(vt,{open:!!i,onOpenChange:s(u=>{u||l(null)},"onOpenChange"),children:i?m(wt,{children:[a(gt,{children:a(bt,{children:`Delete ${i.title}?`})}),a(Dt,{children:[a(j,{onClick:s(()=>{c()},"on\
Click"),size:"sm",variant:"destructive",children:"Delete"},"delete"),a(j,{onClick:s(()=>l(null),"onClick"),size:"sm",variant:"outline",children:"Cancel"},"cancel")]})]}):null});return{ask:s((u,p)=>l({
ids:u,title:p}),"ask"),dialog:d,busy:o.busy,problem:o.problem}}s(lm,"useDeleteBatches");function u1({target:e,store:t,reread:n,batches:r,onBack:o,onOpen:i,onCompare:l,onDeleted:c}){let[d,u]=R(null),p=(d??
[]).filter(y=>r.some(b=>b.id===y&&b.state!=="running")),f=s(y=>u(p.includes(y)?p.filter(b=>b!==y):[...p,y]),"tick"),h=lm({target:e,store:t,reread:n,onDeleted:s(y=>{u(b=>b?.filter(S=>!y.includes(S))??null),
c(y)},"onDeleted")}),g=s(()=>{let y=p.length===1?r.find(b=>b.id===p[0]):null;h.ask(p,y?rn(y):`${p.length} batches`)},"askDelete"),x=d?[a(j,{disabled:h.busy||!p.length,onClick:g,size:"sm",variant:"outl\
ine",children:p.length?`Delete ${p.length}`:"Delete"},"delete"),a(j,{disabled:p.length<2||p.length>M2,onClick:s(()=>l(p),"onClick"),size:"sm",variant:"outline",children:p.length>1?`Compare ${p.length}`:
"Compare"},"compare"),a(j,{onClick:s(()=>u(null),"onClick"),size:"sm",variant:"ghost",children:"Done"},"done")]:[a(j,{onClick:s(()=>u([]),"onClick"),size:"sm",variant:"ghost",children:"Select"},"selec\
t")];return m("div",{className:"cs-bm-all-batches",children:[m("div",{className:"cs-bm-top",children:[a(j,{onClick:o,size:"sm",variant:"ghost",children:"‹ Benchmark"},"back"),a("span",{className:"cs\
-bm-grow"},"grow"),...x]}),h.problem?a("p",{className:"cs-bm-note",role:"alert",children:h.problem}):null,a("ol",{className:"cs-bm-rows",children:r.map(y=>a(c1,{batch:y,onOpen:s(()=>i(y.id),"onOpen"),
onTick:d?()=>f(y.id):null,store:t,target:e,ticked:p.includes(y.id)},y.id))}),h.dialog]})}s(u1,"AllBatches");var cm="benchmark",P2=2e4,T2=3e3,p1=s(e=>Ft(cm,e),"takePlayer"),Xa=s(({onClick:e})=>m(j,{onClick:e,size:"sm",variant:"default",children:[a(O,{name:"play",size:14}),"Play"]}),"PlayButton");function f1({
ctx:e,target:t,store:n,batch:r,run:o,back:i,onBack:l}){let c=re(qt)===cm,[d,u]=R(0),[p,f]=R(null),h=I(null),g={id:`benchmark:${r.id}/${o.folder}`,title:o.game?.title??i,source:!1};_(()=>()=>vn(cm),[]);
let x=I(c);_(()=>{c?x.current=!0:x.current&&l()},[c]);let[y,b]=R({attempt:-1}),S=y.attempt===d?y:{isFetching:!0};_(()=>{let C=c;return C&&t.call(dh,{store:n,batch:r.id,run:o.folder}).then(K=>({data:K?.
ok?K:{error:K?.error||"This game could not be played."}}),K=>({isError:!0,error:K})).then(K=>C&&b({attempt:d,...K})),()=>{C=!1}},[d,c]);let v=c&&S.data?.url?`${d}:${S.data.url}`:null,k=jn({ctx:e,frameKey:v,
frameRef:h,visible:c}).frame.ready,w=s(()=>u(C=>C+1),"again"),E=I({heard:!1,wait:null});_(()=>{let C=E.current={heard:!1,wait:null},K=s(P=>{h.current&&P.source===h.current.contentWindow&&P.data?.cs===
Wt.LISTENING&&(C.heard=!0)},"listen");return window.addEventListener("message",K),()=>{window.removeEventListener("message",K),clearTimeout(C.wait)}},[v]);let N=s(()=>{let C=E.current,K=s(()=>{C.heard||
f(v),C.heard=!1},"judge");clearTimeout(C.wait),C.heard?K():C.wait=setTimeout(K,T2)},"onLoad");return _(()=>{if(!v||k)return;let C=setTimeout(()=>f(v),P2);return()=>clearTimeout(C)},[v,k]),m("div",{className:"\
cs-bm-play",children:[m("div",{className:"cs-bm-top",children:[a(j,{onClick:l,size:"sm",variant:"ghost",children:`‹ ${i}`}),a("h2",{className:"cs-word cs-title",children:g.title})]}),a(Pn,{game:g,onRefresh:w,
player:S,refreshing:S.isFetching}),v&&p===v?a("div",{className:"cs-rp-stage",children:m("div",{className:"cs-rp-msg",role:"alert",children:[a("p",{className:"cs-eyebrow",children:"The game did not sta\
rt"}),a(Xa,{onClick:w})]})}):a(Tn,{ctx:e,frameKey:v,frameRef:h,game:g,onLoad:N,player:S,ready:k,visible:!0})]})}s(f1,"PlayView");var _2=[1,2,3,4,5];function _d({target:e,store:t,batch:n,run:r,label:o,refresh:i,reread:l}){let c=on({call:e.call,store:t,reread:l}),d=s(async u=>{await c.ask(fh,{batch:n,run:r.folder,stars:u===r.rating?
null:u}),i()},"rate");return m("div",{className:"cs-bm-stars",children:[a("div",{"aria-label":`Your rating of ${o}`,role:"radiogroup",children:_2.map(u=>a("button",{"aria-checked":r.rating===u,"aria-l\
abel":u===1?"1 star":`${u} stars`,className:u<=(r.rating??0)?"on":"",disabled:c.busy,onClick:s(()=>{d(u)},"onClick"),role:"radio",type:"button",children:"★"},u))}),c.problem?a("p",{className:"cs-bm-\
note",role:"alert",children:c.problem}):null]})}s(_d,"Stars");var m1=s(e=>e.stopPropagation(),"keep"),I2={key:"time",down:!1};function D2({metric:e,run:t,runs:n,top:r,off:o}){let i=["cs-bm-measure",r?"best":"",o?"off":""].filter(Boolean).join(" ");return m("span",
{className:i,role:"cell",children:[a("b",{children:e.show(e.of(t))}),a("i",{children:a("u",{style:{width:`${Math.round(Zw(e,t,n)*100)}%`}})})]})}s(D2,"Measure");function O2({sort:e,running:t,onSort:n}){
let r=s((o,i)=>a("span",{role:"columnheader",...i,children:o}),"header");return m("div",{className:"cs-bm-row head",role:"row",children:[r(null,{"aria-label":"Rank"}),r(null,{"aria-label":"Game"}),r("\
Model"),...nn.map(o=>t?r(o.label):r(m("button",{className:o.key===e.key?"on":"",onClick:s(()=>n(o.key),"onClick"),type:"button",children:[o.label,o.key===e.key?a(O,{name:e.down?"arrow-down":"arrow-up",
size:11}):null]}),{"aria-sort":o.key===e.key?e.down?"descending":"ascending":"none"})),r(t?null:"Your rating",{"aria-label":"Your rating"}),r(null,{"aria-label":"Play"})]})}s(O2,"Head");function G2({target:e,
store:t,batch:n,run:r,label:o,running:i,refresh:l,reread:c,onPlay:d}){let u=r.result?.error;return u&&!r.game?.made?a("span",{"aria-colspan":2,className:"cs-bm-error",role:"cell",children:u}):[a("span",
{onClick:m1,role:"cell",children:!i&&r.result?a(_d,{batch:n.id,label:o,refresh:l,reread:c,run:r,store:t,target:e}):null},"stars"),a("span",{onClick:m1,role:"cell",children:r.game?.playable?a(Xa,{onClick:s(
()=>d(r.folder),"onClick")}):null},"play")]}s(G2,"After");function h1({target:e,store:t,batch:n,runs:r,labels:o,catalog:i,marks:l,running:c,sort:d=I2,onSort:u,onRun:p,onPlay:f,refresh:h,reread:g}){let x=nn.
find(v=>v.key===d.key),y=c?r:e1(r,x,d.down),b=new Map(nn.map(v=>[v.key,c?null:im(v,r)]));return m("div",{className:"cs-bm-board",role:"table",children:[a(O2,{onSort:s(v=>u({key:v,down:d.key===v&&!d.down}),
"sortBy"),running:c,sort:d}),...y.map((v,A)=>m("div",{className:"cs-bm-row","data-state":v.state,onClick:s(()=>p(v.folder),"onClick"),role:"row",children:[a("span",{className:"cs-bm-rank",role:"cell",
children:!c&&Md(v)?A+1:""}),a("span",{role:"cell",children:a(Si,{batch:n.id,label:o.get(v.folder),run:v,store:t,target:e})}),m("div",{className:"cs-bm-who",role:"rowheader",children:[a(Ei,{catalog:i,label:o.
get(v.folder),marks:l,run:v}),a(Td,{run:v})]}),...nn.map(k=>a(D2,{metric:k,off:!c&&!Md(v),run:v,runs:r,top:b.get(k.key)===v},k.key)),a(G2,{batch:n,label:o.get(v.folder),onPlay:f,refresh:h,reread:g,run:v,
running:c,store:t,target:e})]},v.folder))]})}s(h1,"Board");var g1="Other",b1=[["Guides",/^(skill_view|skills_list|tool_describe|tool_search)$/],["Project",/^chromatic_(project_\w+|session_status|game_info|plan_\w+|settings_update|engine_field_\w+|world_dependencies)$/],
["Scenes and scripts",/^chromatic_(scene|actor|trigger|script|event|dialogue|variable|collision|tilemap)_\w+$/],["Art and sound",/^(chromatic_(asset|sprite|palette|graphics|music)_\w+|vision_analyze|image_generate)$/],
["Files and terminal",/^(terminal|execute_code|write_file|patch|read_file|search_files)$/],["Builds and playtests",/^chromatic_(rom_\w+|web_\w+|emulator_\w+|toolchain_\w+|playtest|build_report|present_game)$/],
["Helpers",/^delegate_task$/]],L2=s(e=>b1.find(([,t])=>t.test(e))?.[0]??g1,"kindOf"),F2=s(e=>e.reduce((t,n)=>t+n,0),"total");function x1(e){let t=o1(e);return[...b1.map(([n])=>n),g1].map(n=>({name:n,tools:t.
filter(r=>L2(r.name)===n)})).filter(n=>n.tools.length).map(n=>({...n,counts:e.map((r,o)=>F2(n.tools.map(i=>i.counts[o])))}))}s(x1,"toolKinds");var z2=s((e,t)=>e?{background:`color-mix(in srgb, var(--ui-accent) ${Math.round(8+e/t*46)}%, transparent)`}:void 0,"heat");function U2({kind:e,runs:t,most:n,open:r,onToggle:o}){return[m("tr",{className:"\
cs-bm-kind",children:[a("th",{scope:"row",children:m("button",{"aria-expanded":r,onClick:o,type:"button",children:[a(O,{name:r?"chevron-down":"chevron-right",size:12}),e.name]})}),...e.counts.map((i,l)=>a(
"td",{children:a("span",{style:z2(i,n),children:i||""})},t[l].folder))]},e.name),...r?e.tools.map(i=>m("tr",{className:"cs-bm-kind-tool",children:[a("th",{scope:"row",children:a("code",{children:i.name.
replace(/^chromatic_/,"")})}),...i.counts.map((l,c)=>a("td",{children:a("span",{children:l||""})},t[c].folder))]},i.name)):[]]}s(U2,"kindRows");function y1({runs:e,labels:t,open:n=[],onOpen:r}){let o=x1(
e),i=Math.max(...o.flatMap(c=>c.counts)),l=s(c=>r(n.includes(c)?n.filter(d=>d!==c):[...n,c]),"toggle");return o.length?a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-kinds",style:{
"--cs-bm-runs":e.length},children:[a("thead",{children:m("tr",{children:[a("th",{scope:"col",children:"Tool calls"}),...e.map(c=>a("th",{scope:"col",title:t.get(c.folder),children:t.get(c.folder)},c.folder))]})}),
a("tbody",{children:o.flatMap(c=>U2({kind:c,runs:e,most:i,open:n.includes(c.name),onToggle:s(()=>l(c.name),"onToggle")}))})]})}):null}s(y1,"ToolTable");function j2({target:e,store:t,batch:n,labels:r,onRun:o}){let i=r1(n.runs);return i.length?a("div",{className:"cs-bm-wins",children:i.map(l=>m("div",{children:[a(Si,{batch:n.id,label:r.get(l.run.folder),
onClick:s(()=>o(l.run.folder),"onClick"),run:l.run,store:t,target:e}),a("small",{children:l.label}),a("b",{children:r.get(l.run.folder)}),a("span",{children:l.value})]},l.label))}):null}s(j2,"Verdicts");
function q2({batch:e,runs:t}){let n=n1(t),r=e.effort?ar.find(([i])=>i===e.effort)?.[1]??e.effort:null,o=[["Finished",`${n.finished} of ${t.length}`],r?["Effort",r]:null,["Time",ps(n.seconds)],["Cost",
Ja(n.usd)]].filter(Boolean);return m("div",{className:"cs-bm-asked",children:[a("p",{children:e.prompt?.text??""}),a("dl",{children:o.map(([i,l])=>m("div",{children:[a("dt",{children:i}),a("dd",{children:l})]},
i))})]})}s(q2,"Asked");function v1({ctx:e,target:t,store:n,batch:r,labels:o,catalog:i,marks:l,arranged:c,back:d,onArrange:u,onBack:p,onDeleted:f,onPlay:h,onRun:g,refresh:x,reread:y,again:b}){let S=on(
{call:t.call,store:n,reread:y}),v=lm({target:t,store:n,reread:y,onDeleted:f}),A=S.busy||v.busy,k=S.problem||v.problem,w=r.state==="running",E=Bn(w),{runs:N}=r,C=N.filter(B=>!["waiting","running"].includes(
B.state)).length,K=w?N.map(B=>t1(B,E)):N,P=s(async()=>{await S.ask(hh,{batch:r.id}),x()},"stop"),U=s(async()=>{let B=await S.ask(ih,{batch:r.id});B&&await un(e,B.path,"The export is on the computer ru\
nning Hermes. Its path is copied.")},"exportBatch"),M=s(async()=>{let B=await S.ask(pl,{request:b.requestFor(JSON.stringify({again:r.id})),prompt:{name:r.prompt?.name??null,text:r.prompt?.text??""},models:N.
map(({provider:T,model:G})=>({provider:T,model:G})),effort:r.effort,turns:r.turns});B?b.started(B.batch):x()},"runAgain");return m("div",{className:"cs-bm-batch",children:[m("div",{className:"cs-bm-le\
ad",children:[m("div",{className:"cs-bm-top",children:[m("div",{className:"cs-bm-named",children:[a(j,{onClick:p,size:"sm",variant:"ghost",children:`‹ ${d}`}),a("h2",{className:"cs-word cs-title",children:rn(
r)}),a("span",{className:"cs-bm-note",children:Dr(r)})]}),m("div",{className:"cs-bm-actions",children:[a("span",{className:"cs-bm-state","data-state":r.state,children:w?`Running · ${Math.min(C+1,N.length)}\
 of ${N.length}`:r.state}),w?a(j,{disabled:A,onClick:P,size:"sm",variant:"outline",children:"Stop"}):null,w?null:a(j,{disabled:A,onClick:U,size:"sm",variant:"outline",children:"Export"}),w?null:a(j,{disabled:A,
onClick:s(()=>v.ask([r.id],rn(r)),"onClick"),size:"sm",variant:"outline",children:"Delete"}),w?null:a(j,{disabled:A||b.off,onClick:M,size:"sm",variant:"default",children:"Run again"})]})]}),a(q2,{batch:r,
runs:K})]}),k?a("p",{className:"cs-bm-note",role:"alert",children:k}):null,w?null:a(j2,{batch:r,labels:o,onRun:g,store:n,target:t}),a(h1,{batch:r,catalog:i,labels:o,marks:l,onPlay:h,onRun:g,onSort:s(B=>u(
{sort:B}),"onSort"),refresh:x,reread:y,running:w,runs:K,sort:c.sort,store:n,target:t}),w?null:a(y1,{labels:o,onOpen:s(B=>u({open:B}),"onOpen"),open:c.open,runs:N}),v.dialog]})}s(v1,"BatchView");var W2="custom";function Id(e){let t=ve({...ji(qe(),[H,"benchmarkModels",e.key],()=>e.connection,()=>e.call("model.options",{})),staleTime:6e4,refetchOnWindowFocus:!1,retry:1}),n=t.data?.providers;return fe(
()=>{let r=Array.isArray(n),o=r?n.filter(i=>i?.authenticated&&i.slug!==W2&&Array.isArray(i.models)):[];return{providers:o.filter(i=>i.models.length),known:r,failed:t.isError,available:s(i=>{let l=o.find(
c=>c.slug===i.provider);return!r||!!(l&&(l.models.includes(i.model)||l.partial||(l.total_models??0)>l.models.length))},"available")}},[n,t.isError])}s(Id,"useCatalog");var k1=s(e=>e.length?e.reduce((t,n)=>t+n,0)/e.length:null,"mean"),A1=s(e=>typeof e=="number"&&Number.isFinite(e),"isNumber");function $2(e){let t=new Map;for(let n of e)for(let r of n.runs){let o=JSON.
stringify([r.provider,r.model]),i=JSON.stringify([r.provider,r.model,n.kind]),l=t.get(i)??{key:i,kind:n.kind,run:{...r,folder:o},all:[]};l.all.push(r),t.set(i,l)}return[...t.values()].map(({key:n,kind:r,
run:o,all:i})=>{let l=i.filter(c=>c.state==="finished"&&c.game?.made);return{key:n,kind:r,run:o,runs:i.length,finished:i.filter(c=>c.state==="finished").length,values:Object.fromEntries(nn.map(c=>[c.key,
k1(l.map(c.of).filter(A1))])),rating:k1(i.map(c=>c.rating).filter(A1))}})}s($2,"modelRows");var H2=s((e,t)=>e.filter(n=>n.values[t]!==null).reduce((n,r)=>n&&n.values[t]<=r.values[t]?n:r,null),"lowest");
function S1({target:e,store:t,ids:n,catalog:r,marks:o,onBack:i}){let l=ve({queryKey:[H,"benchmarkCompare",e.key,t,...n],queryFn:s(()=>e.call(oh,{store:t,batches:n}),"queryFn"),refetchOnWindowFocus:!1,
retry:1}),c=fe(()=>l.data?.ok?l.data.batches.map(h=>({...h,kind:h.kind??"gbstudio"})):null,[l.data]),d=fe(()=>$2(c??[]),[c]),u=fe(()=>Pd([...new Map(d.map(h=>[h.run.folder,h.run])).values()],r),[d,r]),
p=l.data?.error||l.error?.message,f=a("div",{className:"cs-bm-top",children:a(j,{onClick:i,size:"sm",variant:"ghost",children:"‹ All batches"})},"top");return c?m("div",{className:"cs-bm-batch",children:[
f,a("ul",{className:"cs-bm-compared",children:c.map(h=>m("li",{children:[a("b",{children:rn(h)}),a("span",{className:"cs-bm-note",children:Dr(h)}),a("span",{className:"cs-bm-note",children:sm[h.kind]})]},
h.id))}),a("div",{className:"cs-bm-scroll",children:m("table",{className:"cs-bm-tools cs-bm-models",children:[a("thead",{children:m("tr",{children:[a("td",{}),a("th",{scope:"col",children:"Finished"}),
...nn.map(h=>a("th",{scope:"col",children:h.label},h.key)),a("th",{scope:"col",children:"Your rating"})]})}),a("tbody",{children:d.map(h=>m("tr",{children:[a("th",{scope:"row",children:a("div",{className:"\
cs-bm-run-col",children:[a(Ei,{catalog:r,label:u.get(h.run.folder),marks:o,run:h.run},"name"),a("span",{className:"cs-bm-note",children:sm[h.kind]},"kind")]})}),a("td",{children:`${_t(h.finished)} of ${_t(
h.runs)}`}),...nn.map(g=>a("td",{className:H2(d.filter(x=>x.kind===h.kind),g.key)===h?"best":"",children:h.values[g.key]===null?"—":g.show(h.values[g.key])},g.key)),a("td",{children:h.rating===null?
"—":`${h.rating.toFixed(1)} ★`})]},h.key))})]})})]}):[f,p?a("p",{className:"cs-bm-note",role:"alert",children:p},"note"):a(st,{quiet:!0,children:"Reading the batches…"},"wait")]}s(S1,"CompareVie\
w");var E1=s((e,t)=>e.map((n,r)=>a(Cn,{featuredPaths:[],item:n,onOpenAsset:null,root:null},`${t}${r}`)),"said");function C1({items:e,running:t}){let n=Tr(e);return n.flatMap((r,o)=>{let i=La(r,null),l=t&&
o===n.length-1;return[...E1(i.intro,`i${r.key}`),i.entries.length||l?a(qa,{endedAt:i.end?.at??null,live:l,onOpenAsset:null,parts:i,root:null,startedAt:r.user?.at??i.end?.startedAt??null,status:i.end?.
status??null},`w${r.key}`):null,...E1(i.outro,`o${r.key}`)]})}s(C1,"SimpleChat");var Y2=6,V2=600,Q2=/("(?:[^"\\]|\\.)*"|\b(?:true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/,dm=s(e=>e<10?`${e.toFixed(1)} s`:ps(e),"stepSeconds");function J2(e,t){return!t||!Object.keys(t).length?
null:e==="terminal"&&typeof t.command=="string"&&Object.keys(t).length===1?{text:`$ ${t.command}`,json:!1}:{text:JSON.stringify(t,null,2),json:!0}}s(J2,"sentCode");function X2(e){let t=Vn(e);return t?
{text:JSON.stringify(t,null,2),json:!0}:{text:e,json:!1}}s(X2,"returnedCode");function Z2(e){let t=e.split(Q2);return t.map((n,r)=>{if(r%2===0)return n;let o=n.startsWith('"')?t[r+1]?.startsWith(":")?
"k":"s":"n";return a("span",{className:o,children:n},r)})}s(Z2,"colored");function K1({code:{text:e,json:t},bad:n,more:r,held:o}){let[i,l]=R(!1),c=e.split(`
`,Y2).join(`
`).slice(0,V2),d=!i&&c.length<e.length,u=d?`${c}…`:e,p=s(async()=>l(!r||await r()),"showAll");return[a("pre",{className:n?"cs-bm-code bad":"cs-bm-code",children:t?Z2(u):u},"code"),d||o?a("button",{className:"\
cs-bm-all",onClick:p,type:"button",children:"Show all"},"all"):null]}s(K1,"Clamped");var N1=s(({label:e,children:t})=>m("div",{className:"cs-bm-io-pair",children:[a("span",{children:e}),t]}),"Pair"),R1=jr(
({name:e,args:t,result:n,size:r,load:o,held:i,state:l,startedAt:c,took:d})=>{let[u,p]=R(null),f=u??{args:t,returned:n},h=J2(e,f.args),g=fe(()=>typeof f.returned=="string"&&f.returned?X2(f.returned):null,
[f.returned]),x=o&&!u?async()=>{let y=await o();return p(y),!!y}:null;return m("div",{className:"cs-bm-io","data-state":l,children:[m("div",{className:"cs-bm-io-meta",children:[a("code",{children:e}),
l==="running"?m("span",{children:["running ",a(Ds,{since:c})]}):typeof d=="number"?a("span",{children:`took ${dm(d)}`}):null,g?a("span",{children:`returned ${Bd(r??n.length)} characters`}):null]}),a(N1,
{label:"Sent",children:h?a(K1,{code:h,held:i&&!u,more:x}):a("pre",{className:"cs-bm-code none",children:"no arguments"})}),g?a(N1,{label:"Returned",children:a(K1,{bad:l==="failed",code:g,more:x})}):null]})});var eR=[];function tR(e,t,n){let r=n?.cut[e.call],o=n?.seconds[e.call]??(e.startedAt<e.finishedAt?e.duration:null);return a(us,{at:e.startedAt,since:t,children:m("div",{className:"cs-bm-step",children:[
a(as,{assets:eR,named:!0,tool:e}),a(R1,{args:e.sent,held:!!r?.sent&&(r.members?.includes(e.member)??!0),load:r?()=>n.whole(e):null,name:e.name,result:e.returned,size:r?.returned,startedAt:e.startedAt,
state:e.state,took:o})]})},e.id)}s(tR,"stepView");function nR(e){return a(us,{children:m("div",{className:"cs-bm-call",children:[a("b",{children:`Model call ${e.number}`}),typeof e.took=="number"?a("s\
pan",{children:`thought ${dm(e.took)}`}):null]})},`call${e.number}`)}s(nR,"callView");function rR(e,t,n,r){return e.kind==="tools"?e.tools.map(o=>tR(o,n,r)):e.kind==="call"?nR(e):e.kind==="thought"||e.
kind==="assistant"?a(us,{at:e.at,since:n,children:a(vd,{item:e,onOpenAsset:null,root:null,thought:e.kind==="thought"})},`${e.kind}${t}`):[]}s(rR,"itemView");function B1({items:e,running:t,since:n,stored:r}){
return a("div",{className:`cs-b-wk${t?" live":""}`,"data-open":"true",children:a("div",{className:"cs-b-wk-body",children:e.flatMap((o,i)=>rR(o,i,n,r))})})}s(B1,"TechnicalChat");var oR=2e3,sR=200,iR=32e3,aR=/^(not_found|permission_denied|profile_mismatch|session not found)$/i;function lR(e){let{message:t,notLoaded:n}=Ee(e);return n||e?.code===4007||aR.test(t.trim())}s(lR,"ref\
used");function cR(e,t,n){let[r,o]=R([]),[i,l]=R(!1),c=I(e.call),d=I({key:null,session:null,cursor:null,rows:[]});return c.current=e.call,_(()=>{if(!t)return;(d.current.key!==e.key||d.current.session!==
t)&&(d.current={key:e.key,session:t,cursor:null,rows:[]},o([]),l(!1));let u=d.current,p=!1,f=null,h=0,g=s(async()=>{let x=!1;try{for(;!x;){let y=await c.current("session.transcript",{session_id:t,order:"\
oldest",limit:sR,...u.cursor?{cursor:u.cursor}:{}});if(p)return;let b=y?.rows??[];u.rows=y?.reset?[...b]:[...u.rows,...b],u.cursor=y?.next_cursor??u.cursor,o(u.rows),h=0,x=!b.length||!y?.next_cursor}}catch(y){
if(p)return;if(lR(y)){l(!0);return}h+=1}!p&&(n||!x)&&(f=setTimeout(g,Math.min(oR*2**h,iR)))},"pull");return g(),()=>{p=!0,clearTimeout(f)}},[e.key,t,n]),{rows:r,gone:i}}s(cR,"useChatRows");var M1=[["s\
imple","Simple"],["technical","Technical"]],dR=M1.map(([e])=>e);function P1({target:e,session:t,running:n,prompt:r,fallback:o,stored:i}){let{rows:l,gone:c}=cR(e,t,n),d=fe(()=>Sr(l,n,null,!0),[l,n]),u=d.
find(x=>x.kind==="user")?.at,[p,f]=R("simple"),h=I(null),g=I(!0);return ce(()=>{g.current&&h.current&&(h.current.scrollTop=h.current.scrollHeight)},[d,p]),c&&!l.length&&!i?o:m("section",{"aria-label":"\
Chat",className:"cs-bm-chat",children:[m("div",{className:"cs-bm-chat-head",children:[a("b",{children:"Chat"}),n?a("i",{className:"cs-b-spin"}):null,i?.partial&&p==="technical"?a("small",{className:"c\
s-bm-partial",children:"Partial"}):null,a("div",{"aria-label":"Detail",className:"cs-bm-effort",role:"radiogroup",children:M1.map(([x,y],b)=>a("button",{...ha(dR,p,b,f,!1),"aria-checked":x===p,onClick:s(
()=>f(x),"onClick"),role:"radio",type:"button",children:y},x))})]}),a("div",{className:"cs-bm-chat-body",onScroll:s(x=>{let y=x.currentTarget;g.current=y.scrollHeight-y.scrollTop-y.clientHeight<48},"o\
nScroll"),ref:h,children:m("section",{className:"cs-b-turn","data-live":n||void 0,children:[r?a("div",{className:"cs-b-user",children:a("span",{children:r})}):null,a("div",{className:"cs-b-her",children:p===
"simple"?a(C1,{items:d,running:n}):a(B1,{items:i?.items??d,running:n,since:u,stored:i},i?"stored":"rows")})]})})]})}s(P1,"LiveChat");async function uR(e,t){let n={messages:[],cut:{},seconds:{}};for(let r=0;Number.isInteger(r);){let o=await e(ou,{...t,from:r}),i=o?.ok?o.transcript:null;if(!i)return null;n.partial=i.partial,n.messages.
push(...i.messages),Object.assign(n.seconds,i.seconds);for(let[l,c]of Object.entries(i.cut))n.cut[l]={...n.cut[l],...c};r=i.next}return n}s(uR,"readStored");function T1({target:e,store:t,batch:n,run:r}){
let o=I(e.call);o.current=e.call;let i=fe(()=>({store:t,batch:n,run:r.folder}),[t,n,r.folder]),c=ve({enabled:!!(r.result&&r.watch),queryKey:[H,"benchmarkTranscript",e.key,t,n,r.folder],queryFn:s(()=>uR(
o.current,i),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1}).data??null,d=fe(()=>c?Sr(c.messages,!1,null,!0,!0):null,[c]),u=Ge(async p=>{let f=await o.current(ou,{...i,call:p.call}).catch(()=>null),
h=f?.ok?f.call:null;return h&&{args:On(p.call.replace(/^-?\d+:/,""),h.name,h.sent).find(g=>g.id===p.gatewayId)?.args??p.sent,returned:h.returned??p.returned}},[i]);return c&&{items:d,partial:c.partial,
cut:c.cut,seconds:c.seconds,whole:u}}s(T1,"useStoredChat");function pR(e){if(typeof e!="number"||!Number.isFinite(e))return"";let t=Math.max(0,Math.floor(e)),n=Math.floor(t/3600),r=`${String(Math.floor(t%3600/60)).padStart(n?2:1,"0")}:${String(t%60).padStart(
2,"0")}`;return n?`${n}:${r}`:r}s(pR,"clockAt");var fR=s(e=>Qt({name:e})[1],"words");function _1({target:e,store:t,batch:n,run:r}){let o=ve({enabled:!!r.result,queryKey:[H,"benchmarkTimeline",e.key,t,
n,r.folder],queryFn:s(()=>e.call(xh,{store:t,batch:n,run:r.folder}),"queryFn"),refetchOnWindowFocus:!1,staleTime:1/0,retry:1});return o.data?.ok?o.data:null}s(_1,"useTimeline");function I1({data:e}){return e?.
steps.length?m("section",{className:"cs-bm-steps",children:[a("h3",{className:"cs-bm-label",children:"What happened"}),a("ol",{children:e.steps.map((t,n)=>m("li",{className:t.errors?"bad":"",children:[
a("time",{children:pR(t.at)}),a("span",{children:fR(t.tool)}),t.calls>1?a("small",{children:`×${_t(t.calls)}`}):null,t.errors?a("small",{className:"bad",children:t.errors===1?"1 mistake":`${_t(t.errors)}\
 mistakes`}):null]},n))}),e.more?a("p",{className:"cs-bm-note",children:`${_t(e.more)} more`}):null]}):null}s(I1,"Timeline");var mR=[["Input","input"],["Output","output"],["Reasoning","reasoning"],["Cache read","cache_read"],["Cache write","cache_write"]],D1=s(e=>Object.entries(e??{}).sort((t,n)=>n[1]-t[1]||t[0].localeCompare(
n[0])).map(([t,n])=>[t.replace(/^chromatic_/,""),_t(n)]),"byUse"),fs=s(({label:e,value:t,bad:n=!1})=>m("div",{className:n?"bad":"",children:[a("b",{children:t}),a("small",{children:e})]}),"Fact");function um({
label:e,rows:t}){return m("table",{className:"cs-bm-list",children:[a("caption",{children:e}),a("tbody",{children:t.map(([n,r])=>m("tr",{children:[a("th",{scope:"row",title:n,children:n}),a("td",{children:r})]},
n))})]})}s(um,"List");function hR({numbers:e,seconds:t}){return m("div",{className:"cs-bm-stats",children:[a(fs,{label:"Time",value:ps(t)}),a(fs,{label:e.cost?.status==="estimated"?"Cost, estimated":"\
Cost",value:Ja(e.cost?.usd)}),a(fs,{label:"Model calls",value:_t(e.calls)}),a(fs,{label:"Tool calls",value:_t(e.tool_calls)}),a(fs,{bad:e.tool_errors>0,label:"Mistakes",value:_t(e.tool_errors)}),a(fs,
{label:"Builds",value:_t(e.builds)}),e.kind?a(fs,{label:"Made with",value:Fl[e.kind]}):null]})}s(hR,"Facts");function O1({target:e,store:t,batch:n,run:r,label:o,catalog:i,marks:l,onBack:c,onPlay:d,refresh:u,
reread:p}){let f=qe(),h=on({call:e.call,store:t,reread:p}),g=_1({target:e,store:t,batch:n.id,run:r}),x=T1({target:e,store:t,batch:n.id,run:r}),y=r.result,b=r.state==="running",S=y??r.live,v=Bn(b),A=s(
async()=>{await h.ask(ah,{batch:n.id,run:r.folder})&&(f.invalidateQueries({queryKey:[H,"games"]}),u())},"keep"),k=y?y.seconds:typeof r.started=="number"?Math.max(0,v/1e3-r.started):null,w=D1(S?.tools),
E=D1(g?.errors),N=a(I1,{data:g}),C=[r.game?.playable?a(Xa,{onClick:s(()=>d(r.folder),"onClick")},"play"):null,r.game?.playable?a(j,{disabled:h.busy||r.kept,onClick:A,size:"sm",variant:"outline",children:r.
kept?"In your games":"Keep"},"keep"):null,r.chat?a(j,{onClick:s(()=>Qn(r.chat),"onClick"),size:"sm",variant:"ghost",children:"Open the chat"},"chat"):null].filter(Boolean);return m("div",{className:"c\
s-bm-one",children:[a("div",{className:"cs-bm-top",children:a(j,{onClick:c,size:"sm",variant:"ghost",children:`‹ ${rn(n)} · ${Dr(n)}`})}),m("div",{className:"cs-bm-hero",children:[a(Si,{batch:n.id,
label:o,run:r,store:t,target:e}),m("div",{className:"cs-bm-who",children:[a(Ei,{catalog:i,label:o,marks:l,run:r}),m("div",{className:"cs-bm-standing",children:[b?a("i",{className:"cs-b-spin"}):null,a(
Td,{run:r}),y?a(_d,{batch:n.id,label:o,refresh:u,reread:p,run:r,store:t,target:e}):null]}),C.length?a("div",{className:"cs-bm-bar",children:C}):null,h.problem?a("p",{className:"cs-bm-note",role:"alert",
children:h.problem}):null]}),S?a(hR,{numbers:S,seconds:k}):null]}),y?.error?a("p",{className:"cs-bm-note",role:"alert",children:y.error}):null,m("div",{className:"cs-bm-under",children:[r.watch?a(P1,{
fallback:N,prompt:n.prompt?.text??null,running:b,session:r.watch,stored:x,target:e}):N,m("aside",{className:"cs-bm-side",children:[S?a(um,{label:"Tokens",rows:mR.map(([K,P])=>[K,Bd(S.tokens?.[P])])}):
null,w.length?a(um,{label:"Tools",rows:w}):null,E.length?a(um,{label:"Mistakes",rows:E}):null]})]})]})}s(O1,"RunView");var gR=600,bR=new Set(["STORE_CHANGED","FLAG_OFF"]),Za={prompt:{fields:["prompt","text"],kept:s((e,t)=>e.text===t.text,"kept")},models:{fields:["models"],kept:s((e,t)=>JSON.stringify(e.models)===JSON.
stringify(t.models),"kept")},effort:{fields:["effort"],kept:s((e,t)=>e.effort===t.effort,"kept")}},G1=s(e=>Object.keys(Za).find(t=>Za[t].fields.includes(e)),"groupOf"),xR={prompt:null,text:"",models:[],
effort:"high"},pm=new Map;function yR(e,t){let n=new Set,r=new Set,o={...xR,...t},i=null,l={...o,problem:i,taken:0,alone:0},c=null,d=s(()=>{},"reread"),u=!1,p=!1,f=!1,h=0,g=0,x=0,y=0,b=null,S=s(()=>{l=
{...o,problem:i,taken:g,alone:x},n.forEach(w=>w())},"show"),v=s(w=>{let E=JSON.stringify(o.models);for(let[N,{fields:C}]of Object.entries(Za))r.has(N)||(o={...o,...Object.fromEntries(C.filter(K=>K in w).
map(K=>[K,w[K]]))});g+=JSON.stringify(o.models)===E?0:1},"refresh");async function A(){if(p){f=!0;return}if(u||!c||!r.size)return;let w=[...r],E=Object.fromEntries(w.flatMap(K=>Za[K].fields.map(P=>[P,
o[P]]))),N=[];r.clear(),p=!0,f=!1;try{let K=await c(bh,{store:e,...E});if(K?.ok){i=null,N=w.filter(U=>!Za[U].kept(K.setup,E));let P=g;v(Object.fromEntries(Object.entries(K.setup).filter(([U])=>!w.includes(
G1(U))))),x=g===P?x:Date.now()}else N=w,bR.has(K?.code)?(u=!0,d()):i=K?.error||"The benchmark could not be saved.";S()}catch{N=w}finally{p=!1,y=Date.now()}let C=r.size>0||f;N.forEach(K=>r.add(K)),C&&A()}
s(A,"send");let k=s(()=>{clearTimeout(b),b=setTimeout(()=>{A()},gR)},"later");return{get:s(()=>l,"get"),listen:s(w=>(n.add(w),()=>n.delete(w)),"listen"),change:s(w=>{h+="prompt"in w?1:0,Object.keys(w).
forEach(E=>r.add(G1(E))),o={...o,...w},S(),k()},"change"),choices:s(()=>h,"choices"),flush:s(()=>{clearTimeout(b),A()},"flush"),reach:s((w,E)=>{c=w,d=E},"reach"),answered:s((w,E)=>{u=!1,!p&&E>y&&(v(w),
S()),r.size&&k()},"answered")}}s(yR,"makeDraft");function L1(e,t){let n=JSON.stringify([e,t.store]);return pm.has(n)||pm.set(n,yR(t.store,t.setup)),pm.get(n)}s(L1,"draftFor");var vR=80;function fm({on:e,disabled:t,onClick:n,children:r}){return m("button",{"aria-checked":e,disabled:t,onClick:n,role:"menuitemradio",type:"button",children:[a("span",{className:"cs-bm-tick",children:e?
a(O,{name:"check",size:13}):null},"tick"),r]})}s(fm,"MenuChoice");function F1({effort:e,onChange:t}){let n=Kp(),r=ar.find(([i])=>i===e)?.[1]??e,o=s(i=>{n.close(),t(i)},"choose");return m("span",{className:"\
cs-bm-pop",ref:n.root,children:[m("button",{"aria-expanded":n.open,"aria-haspopup":"menu","aria-label":`Effort: ${r}`,className:"cs-bm-pill",onClick:n.toggle,type:"button",children:[a("span",{children:e===
"none"?"Effort off":`${r} effort`}),a(O,{name:"chevron-down",size:12})]}),n.open?a("div",{className:"cs-bm-menu up",onKeyDown:Np,role:"menu",children:ar.map(([i,l])=>a(fm,{on:i===e,onClick:s(()=>o(i),
"onClick"),children:l},i))}):null]})}s(F1,"EffortMenu");function Dd({what:e,items:t,chosen:n,savable:r,changed:o,busy:i,problem:l,off:c=!1,onChoose:d,onSave:u,onDelete:p,onClosed:f}){let h=Kp(),[g,x]=R(
null),y=`${e[0].toUpperCase()}${e.slice(1)}`,b=`Unsaved ${e}`,S=i||c;_(()=>{h.open||(x(null),f())},[h.open]);let v=s(async N=>{let C=h.opening(),K=await N;C()?K&&h.close():f()},"answered"),A=s((N,C)=>{
v(u(N,C))},"save"),k=s(N=>{h.close(),d(N)},"choose"),w=s((N,C,K)=>m("button",{disabled:C,onClick:K,role:"menuitem",type:"button",children:[a("span",{className:"cs-bm-tick"},"tick"),N]},N),"action"),E=g===
null?[n?w("Save changes",S||!r||!o,()=>A(n.name,n.id)):null,w("Save as new",S||!r,()=>x("")),n?w("Delete",S,()=>{v(p())}):null]:m("div",{className:"cs-bm-naming",children:[a("input",{"aria-label":`${y}\
 name`,autoFocus:!0,maxLength:vR,onChange:s(N=>x(N.target.value),"onChange"),onKeyDown:s(N=>{N.key==="Enter"&&g.trim()&&!S&&A(g,null)},"onKeyDown"),placeholder:`${y} name`,value:g}),a(j,{disabled:S||!g.
trim(),onClick:s(()=>A(g,null),"onClick"),size:"sm",children:"Save"})]},"naming");return m("span",{className:"cs-bm-pop",ref:h.root,children:[m("button",{"aria-expanded":h.open,"aria-haspopup":"menu",
"aria-label":`Saved ${e}: ${n?.name??b}`,className:"cs-bm-name",disabled:c,onClick:h.toggle,type:"button",children:[a("span",{children:n?.name??b}),a(O,{name:"chevron-down",size:12})]}),h.open?m("div",
{className:"cs-bm-menu",onKeyDown:Np,role:"menu",children:[m("div",{className:"cs-bm-choices",children:[...t.map(N=>a(fm,{disabled:S,on:N.id===n?.id,onClick:s(()=>k(N.id),"onClick"),children:N.name},N.
id)),a(fm,{disabled:S,on:!n,onClick:s(()=>k(null),"onClick"),children:b},"none")]},"choices"),a("hr",{},"rule"),E,l?a("p",{className:"cs-bm-note",role:"alert",children:l},"problem"):null]}):null]})}s(
Dd,"SavedMenu");var z1=24,wR=6,j1=s(()=>a("span",{"aria-label":"Not available",className:"cs-bm-chip-mark",role:"img",title:"Not available",children:a(O,{name:"warning",size:12})}),"NotAvailable"),U1=s((e,t)=>e.length===
t.length&&e.every((n,r)=>n.provider===t[r].provider&&n.model===t[r].model),"sameModels");function kR({ctx:e,catalog:t,models:n,full:r,settingsHere:o,onToggle:i}){let[l,c]=Li(e),d=I(null),{providers:u}=t,
p=fe(()=>Wr(u),[u]),f=fe(()=>new Set(n.map(g=>dr(g.provider,g.model))),[n]),h=Fi(u,l);return a("div",{"aria-label":"Add models",className:"cs-bm-panel",role:"group",children:a(zi,{browse:h,failed:t.failed,
full:r,known:t.known,many:!0,marks:p,onChoose:s(g=>i({provider:g.provider,model:g.model}),"onChoose"),onConnect:o?Rs(()=>{}):null,onStar:c,picked:s(g=>f.has(dr(g.provider,g.model)),"picked"),providers:u,
search:d,stars:l,starredEmpty:"No starred models."})})}s(kR,"ModelPanel");function AR({pair:e,mark:t,provider:n,missing:r,onRemove:o}){let{name:i}=kt(e.model);return m("span",{className:`cs-bm-chip${r?
" missing":""}`,title:`${e.model} · ${n?.name??e.provider}`,children:[r?a(j1,{}):a(cn,{className:"cs-bm-chip-mark",letters:t,slug:e.provider}),a("span",{className:"cs-bm-chip-name",children:i}),a("bu\
tton",{"aria-label":`Remove ${i}`,onClick:o,title:"Remove",type:"button",children:a(O,{name:"close",size:11})})]})}s(AR,"ModelChip");function q1({ctx:e,target:t,state:n,kept:r,draft:o,catalog:i,call:l,
reread:c,show:d}){let u=n.lineups??[],{models:p}=o,f=on({call:l,store:n.store,reread:c}),[h,g]=R(!1),x=I(null),[y,b]=R(null),S=n.lineups!==null&&n.asked>=o.alone,v=S?u.find(P=>y?P.id===y.id:U1(P.models,
p))??null:null;_(()=>{b(null),n.asked<o.alone&&c()},[o.taken]);let A=fe(()=>Wr(i.providers),[i.providers]),k=s(P=>{let U=p.filter(M=>M.provider!==P.provider||M.model!==P.model);(U.length<p.length||p.length<
z1)&&(b({id:v?.id??null}),r.change({models:U.length<p.length?U:[...p,P]}))},"toggle"),w=s(async(P,U)=>{let M=await f.ask(ch,{id:U,name:P,models:p});return M&&(d({lineups:M.lineups}),b({id:M.lineup})),
!!M},"save"),E=s(async()=>{let P=await f.ask(lh,{id:v.id});return P&&(d({lineups:P.lineups}),b({id:null})),!!P},"remove"),N=s(P=>{let U=u.find(M=>M.id===P);b({id:U?.id??null}),U&&r.change({models:U.models})},
"choose"),C=s(P=>A.get(P.provider)??P.provider.slice(0,1).toUpperCase(),"mark"),K=s(P=>`${P.provider}:${P.model}`,"id");return[m("button",{"aria-haspopup":"dialog",className:"cs-bm-pill",onClick:s(()=>g(
!0),"onClick"),ref:x,type:"button",children:[p.length?a("span",{"aria-hidden":!0,className:"cs-bm-marks",children:p.slice(0,wR).map(P=>a("i",{children:a(cn,{className:"cs-bm-chip-mark",letters:C(P),slug:P.
provider})},K(P)))},"marks"):null,p.every(i.available)?null:a(j1,{},"missing"),a("span",{children:p.length?`${p.length} ${p.length===1?"model":"models"}`:"Add models"},"count"),a(O,{name:"chevron-down",
size:12},"more")]},"pill"),a(vt,{open:h,onOpenChange:g,children:h?m(wt,{className:"cs-bm-sheet",onCloseAutoFocus:s(P=>{P.preventDefault(),x.current?.focus()},"onCloseAutoFocus"),showCloseButton:!1,children:[
a(gt,{children:a(bt,{children:"Models"})}),m("div",{className:"cs-bm-foot",children:[a(Dd,{busy:f.busy,changed:v?!U1(v.models,p):!0,chosen:v,items:u,off:!S,onChoose:N,onClosed:f.forget,onDelete:E,onSave:w,
problem:f.problem,savable:p.length>0,what:"lineup"}),a("span",{className:"cs-bm-grow"}),a(j,{onClick:s(()=>g(!1),"onClick"),size:"sm",variant:"outline",children:"Done"})]}),a("div",{"aria-label":"Line\
up",className:"cs-bm-chips",role:"group",children:p.map(P=>a(AR,{mark:C(P),missing:!i.available(P),onRemove:s(()=>k(P),"onRemove"),pair:P,provider:i.providers.find(U=>U.slug===P.provider)},K(P)))}),a(
kR,{catalog:i,ctx:e,full:p.length>=z1,models:p,onToggle:k,settingsHere:t.here})]}):null},"sheet")]}s(q1,"ModelsBox");var SR=8e3;function W1({state:e,kept:t,draft:n,call:r,reread:o,show:i}){let{prompts:l}=e,c=on({call:r,store:e.store,reread:o}),d=l.find(h=>h.id===n.prompt)??null,u=s(async(h,g)=>{let x=t.choices(),y=await c.
ask(ph,{id:g,name:h,text:n.text});return y&&(i({prompts:y.prompts}),t.choices()===x&&t.change({prompt:y.prompt})),!!y},"save"),p=s(async()=>{let{id:h}=d,g=await c.ask(uh,{id:h});return g&&(i({prompts:g.
prompts}),t.get().prompt===h&&t.change({prompt:null})),!!g},"remove"),f=s(h=>{let g=l.find(x=>x.id===h);t.change(g?{prompt:g.id,text:g.text}:{prompt:null})},"choose");return m("div",{className:"cs-bm-\
prompt",children:[a(Dd,{busy:c.busy,changed:d?.text!==n.text,chosen:d,items:l,onChoose:f,onClosed:c.forget,onDelete:p,onSave:u,problem:c.problem,savable:!!n.text.trim(),what:"prompt"}),a("textarea",{"\
aria-label":"Prompt",maxLength:SR,onChange:s(h=>t.change({text:h.target.value}),"onChange"),placeholder:"Describe the game to make",value:n.text})]})}s(W1,"PromptBox");function ER({state:e,draft:t,change:n,runs:r}){let o=e.prompts.find(l=>l.id===t.prompt&&l.text===t.text),i=s(async()=>{let l={text:t.text,models:t.models,effort:t.effort},c=await n.ask(pl,{request:r.requestFor(
JSON.stringify(l)),prompt:{name:o?.name??null,text:t.text},models:t.models,effort:t.effort});c?r.started(c.batch):r.refresh()},"run");return m(j,{disabled:n.busy||r.running||!r.ready||!t.text.trim()||
!t.models.length,onClick:i,children:[a(O,{name:"play",size:13}),"Run"]})}s(ER,"RunBox");function $1({ctx:e,target:t,state:n,reread:r,show:o,runs:i}){let l=L1(t.key,n),c=re(l),d=Id(t),u=on({call:t.call,
reread:r,store:n.store});return _(()=>l.reach(t.call,r)),_(()=>l.answered(n.setup,n.asked),[l,n.setup,n.asked]),_(()=>()=>l.flush(),[l]),[m("div",{className:"cs-bm-box",children:[a(W1,{call:t.call,draft:c,
kept:l,reread:r,show:o,state:n},"prompt"),m("div",{className:"cs-bm-foot",children:[a(q1,{call:t.call,catalog:d,ctx:e,draft:c,kept:l,reread:r,show:o,state:n,target:t},"models"),a(F1,{effort:c.effort,onChange:s(
p=>l.change({effort:p}),"onChange")},"effort"),a("span",{className:"cs-bm-grow"},"grow"),a(ER,{change:u,draft:c,runs:i,state:n},"run")]},"foot")]},"box"),c.problem?a("p",{className:"cs-bm-note",role:"\
alert",children:c.problem},"unsaved"):null,u.problem?a("p",{className:"cs-bm-note",role:"alert",children:u.problem},"refused"):null]}s($1,"Setup");function H1(){let e=de(),t=pt(),n=t?.route??null,r=n?.connectionId??e.connectionId;return{here:!!t&&!n,connection:r,key:JSON.stringify([r,!!t]),call:s(async(o,i={})=>{if(!t)throw new Un;if(de()!==e)throw new Error(
"The connection changed.");return xt(n,o,i)},"call")}}s(H1,"benchmarkTarget");var Y1=2e3,Od="plugin.hermretro.benchmark";function V1({target:e,store:t,open:n}){let r=ve({queryKey:[H,"benchmarkRuns",e.key,t],queryFn:s(()=>e.call(gh,{store:t}),"queryFn"),refetchInterval:s(u=>u.state.
data?.batches?.some(p=>p.state==="running")?Y1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),o=ve({enabled:!!n,queryKey:[H,"benchmarkRun",e.key,t,n],queryFn:s(()=>e.call(mh,{store:t,batch:n}),
"queryFn"),refetchInterval:s(u=>u.state.data?.batch?.state==="running"?Y1:!1,"refetchInterval"),refetchOnWindowFocus:!1,retry:1}),i=r.refetch,l=o.refetch,c=s(()=>{i(),n&&l()},"refresh");_(()=>typeof z.
onEvent=="function"?z.onEvent(Od,c):void 0,[i,l,n]);let d=o.data?.batch?.state;return _(()=>{d&&d!=="running"&&i()},[d,i]),{history:r,batch:o,refresh:c}}s(V1,"useWatch");var CR=s(()=>nr().replaceAll("-","").slice(0,16),"requestId");function KR({shell:e,target:t,state:n,reread:r,show:o,head:i}){let[l,c]=R(void 0),[d,u]=R(null),[p,f]=R(null),[h,g]=R(!1),[x,y]=R({}),b=I(
null),[S]=R(()=>Date.now()),v=Id(t),A=fe(()=>Wr(v.providers),[v.providers]),{history:k,batch:w,refresh:E}=V1({target:t,store:n.store,open:l?.batch??null}),N=k.data?.ok?k.data.batches:null,C=N?.find(Y=>Y.
state==="running")??null,K=!!N&&k.dataUpdatedAt>=S;_(()=>{l===void 0&&K&&c(C?{batch:C.id}:null)},[l,K,C]);let P=l&&w.data?.ok&&w.data.batch.id===l.batch?w.data.batch:null,U=P&&l.run?P.runs.find(Y=>Y.folder===
l.run):null,M={catalog:v,marks:A,store:n.store,target:t},B=s(Y=>(b.current?.asked!==Y&&(b.current={asked:Y,request:CR()}),b.current.request),"requestFor"),T=s(Y=>{b.current=null,E(),c({batch:Y.id})},"\
started"),G=s(Y=>{c(null),f(Y)},"compare"),L=s(Y=>{c(V=>V&&Y.includes(V.batch)?null:V),u(V=>V&&Y.includes(V.batch)?null:V),f(V=>V?.some(ne=>Y.includes(ne))?null:V)},"close"),D=s(Y=>{E(),L(Y)},"left");
_(()=>typeof z.onEvent=="function"?z.onEvent(Od,Y=>Y?.payload?.deleted&&L(Y.payload.batches??[Y.payload.batch])):void 0,[]),_(()=>{N&&!N.length&&g(!1)},[N]);let q=fe(()=>Pd(P?.runs??[],v),[P,v]),$=h?"\
All batches":"Benchmark",W=d&&P?.id===d.batch?P.runs.find(Y=>Y.folder===d.run):null,ae=s(Y=>{p1(()=>u(null)),u({batch:P.id,run:Y})},"onPlay");if(W)return a(f1,{...M,back:U?q.get(U.folder):rn(P),batch:P,
ctx:e.ctx,onBack:s(()=>u(null),"onBack"),run:W},`play ${W.folder}`);if(U)return a(O1,{...M,batch:P,label:q.get(U.folder),onBack:s(()=>c({batch:P.id}),"onBack"),onPlay:ae,refresh:E,reread:r,run:U},"run");
if(P)return a(v1,{...M,again:{off:!!C,requestFor:B,started:T},arranged:x.batch===P.id?x:{},back:$,batch:P,ctx:e.ctx,labels:q,onArrange:s(Y=>y(V=>({...V.batch===P.id?V:{},...Y,batch:P.id})),"onArrange"),
onBack:s(()=>c(null),"onBack"),onDeleted:D,onPlay:ae,onRun:s(Y=>c({batch:P.id,run:Y}),"onRun"),refresh:E,reread:r},"batch");if(p&&!l)return a(S1,{...M,ids:p,onBack:s(()=>f(null),"onBack")},"compare");
if(l){let Y=w.data?.error||w.error?.message;return Y?[a("div",{className:"cs-bm-top",children:a(j,{onClick:s(()=>c(null),"onClick"),size:"sm",variant:"ghost",children:`‹ ${$}`})},"top"),a("p",{className:"\
cs-bm-note",role:"alert",children:Y},"note")]:[i,a(st,{quiet:!0,children:"Reading the batch…"},"wait")]}return h&&N?.length?a(u1,{batches:N,onBack:s(()=>g(!1),"onBack"),onCompare:G,onDeleted:D,onOpen:s(
Y=>c({batch:Y}),"onOpen"),reread:r,store:n.store,target:t},"all"):m("div",{className:"cs-bm-setup",children:[a(Qr,{id:"platformer"},"level"),i,a($1,{ctx:e.ctx,target:t,state:n,reread:r,show:o,runs:{ready:K,
running:!!C,requestFor:B,started:T,refresh:E}},"setup"),N?.length?a(d1,{batches:N,onAll:s(()=>g(!0),"onAll"),onOpen:s(Y=>c({batch:Y}),"onOpen"),store:n.store,target:t},"shelf"):null]})}s(KR,"Views");var mm=s(
e=>a("div",{className:"cs-bm",children:e}),"page");function Q1({shell:e}){let t=qe(),n=H1(),r=[H,"benchmark",n.key],o=ve({queryKey:r,queryFn:s(async()=>{let c=Date.now();return{...await n.call(nh),asked:c}},
"queryFn"),refetchOnWindowFocus:!1,retry:1}),i=a("h2",{className:"cs-word cs-title cs-bm-title",children:"Benchmark"},"head"),l=o.refetch;if(_(()=>typeof z.onEvent=="function"?z.onEvent(Od,c=>c?.payload?.
reset&&void l()):void 0,[l]),o.data?.ok){let c=o.data.store;return mm(a(KR,{head:i,shell:e,target:n,state:o.data,reread:s(()=>{o.refetch()},"reread"),show:s(d=>t.setQueryData(r,u=>u?.ok&&u.store===c?{
...u,...d}:u),"show")},`${n.key} ${o.data.store}`))}return o.data||o.isError?mm([i,a("p",{className:"cs-bm-note",role:"alert",children:o.data?.error||o.error?.message||"The benchmark could not be read\
."},"note")]):mm([i,a(st,{quiet:!0,children:"Reading your prompts…"},"wait")])}s(Q1,"Benchmark");var J1=`.cs-bm{--cs-bm-foot: 36px;--cs-bm-page: var(--cs-at-bg, var(--ui-bg-editor));--cs-bm-soft: color-mix(in srgb, var(--ui-text-primary) 6%, transparent);display:flex;flex:1;flex-direction:column;\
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
font:12px ${Q}}.cs-bm-steps small.bad{color:var(--ui-red)}`;var X1=`.cs-bm-lead{display:flex;flex-direction:column;gap:12px}.cs-bm-lead .cs-bm-top{gap:10px}.cs-bm-named{align-items:center;display:flex;flex:1 1 0;gap:10px;min-width:min(100%,320px)}.cs-bm-named>\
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
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-bm-rank{color:var(--ui-text-quaternary);font:700 18px/1 ${$e};text-align:center}.cs-bm-who{align-items:center;column-gap:12px;display:grid;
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

align-items:stretch;flex-direction:column;gap:12px}.cs-bm-asked dl{flex-wrap:wrap;gap:12px 28px}}`;var Z1=`.cs-bm-one{display:flex;flex-direction:column;gap:16px;height:max(360px,calc(100svh - 152px))}.cs-bm-hero{align-items:center;display:grid;flex:none;gap:22px;grid-template-columns:78px minmax(1\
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
.cs-bm-side>*{flex:1 1 200px;width:auto}}`;var NR="96px",RR="-webkit-backdrop-filter: blur(10px) saturate(.8); backdrop-filter: blur(10px) saturate(.8); background: color-mix(in srgb, var(--cs-bm-page) 62%, transparent);",BR="background: linea\
r-gradient(var(--ui-bg-secondary), var(--ui-bg-secondary)), var(--ui-bg-elevated);",ek=`.cs-bm-setup{align-items:center;display:flex;flex:1;flex-direction:column;gap:28px}.cs-bm-setup>*{max-width:780p\
x;width:100%}.cs-bm-title{margin-top:18px;text-align:center;text-shadow:0 2px 0 color-mix(in
srgb,var(--cs-bm-page) 70%,black),0 0 18px var(--cs-bm-page),0 0 6px var(--cs-bm-page)}.cs-bm-box{${RR}border-radius:20px;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);display:flex;flex-direct\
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
height:26px;justify-content:center;width:26px}.cs-bm-marks i+i{margin-left:-7px}.cs-bm-marks .cs-bm-chip-mark{height:15px;min-width:15px}.cs-bm-menu{${BR}border:1px solid var(--ui-stroke-secondary);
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
.cs-bm-shelf{--cs-bm-cap: 40px;align-items:flex-end;display:flex;gap:40px;margin-bottom:calc(var(--cs-at-ground, ${NR}) - var(--cs-bm-cap) - var(--cs-bm-foot));margin-top:auto;max-width:100%;padding-t\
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
.cs-bm-listed .cs-bm-strip{display:flex;flex-wrap:wrap;gap:5px;justify-content:flex-end}.cs-bm-listed .cs-cart{width:30px}.cs-bm-listed .cs-bm-state{font-weight:600;text-align:right}`;var tk={id:"benchmark",label:"Benchmark",Page:Q1,pad:"flush",css:[J1,ek,X1,Z1],flag:"benchmark"};var hm=[_w,Ny,zw,Xw,tk];var nk=Object.freeze({discover:{hides:"the Discover page, submissions and catalogue updates",setting:!0},discover_hosting:{hides:"temporary hosting consent for Discover releases",setting:!1},benchmark:{
hides:"the Benchmark page",setting:!0},custom_games:{hides:"nothing: when on, a new game is written in C",setting:!0}}),rk=s(e=>new Set(Array.isArray(e?.flags)?e.flags:[]),"flagsOn");var ok=".cs-bg[data-bg=platformer] canvas{bottom:0;filter:saturate(.78);image-rendering:pixelated;image-rendering:crisp-edges;left:0;opacity:.4;position:absolute}";function Gd(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}s(Gd,"rngOf");var Et=s((e,t)=>e.x<t.x+t.w&&e.
x+e.w>t.x&&e.y<t.y+t.h&&e.y+e.h>t.y,"overlap"),Jt=32;function sk(e){let t=Math.ceil(e.W/Jt)+1,n=Math.ceil((e.H+64)/Jt)+2,r=s(()=>Array.from({length:t*n},()=>[]),"mk"),o=s((i,l)=>{let c=Math.max(0,Math.
floor(l.x/Jt)),d=Math.min(t-1,Math.floor((l.x+l.w)/Jt)),u=Math.max(0,Math.floor((l.y+64)/Jt)),p=Math.min(n-1,Math.floor((l.y+l.h+64)/Jt));for(let f=u;f<=p;f++)for(let h=c;h<=d;h++)i[f*t+h].push(l)},"p\
ut");e.gw=t,e.gh=n,e.sGrid=r(),e.oGrid=r();for(let i of e.solids)o(e.sGrid,i);for(let i of e.oneways)i.mover||o(e.oGrid,i);e.stamp=0}s(sk,"indexColliders");function ms(e,t,n,r){let o=[],i=++e.stamp,l=Math.
max(0,Math.floor((n.x-8)/Jt)),c=Math.min(e.gw-1,Math.floor((n.x+n.w+8)/Jt)),d=Math.max(0,Math.floor((n.y-8+64)/Jt)),u=Math.min(e.gh-1,Math.floor((n.y+n.h+8+64)/Jt));for(let p=d;p<=u;p++)for(let f=l;f<=
c;f++)for(let h of t[p*e.gw+f])h._st!==i&&(h._st=i,o.push(h));if(r)for(let p of r)o.push(p);return o}s(ms,"near");function Xt(e,t,n,r=.25){let o=null,i=null,l=!1;t.vy=Math.min(t.vy+r,5);let c=e.sGrid?
ms(e,e.sGrid,{x:t.x+Math.min(0,t.vx),y:t.y+Math.min(0,t.vy),w:t.w+Math.abs(t.vx),h:t.h+Math.abs(t.vy)}):e.solids,d=e.oGrid?ms(e,e.oGrid,{x:t.x+Math.min(0,t.vx),y:t.y,w:t.w+Math.abs(t.vx),h:t.h+Math.abs(
t.vy)+2},e.movers):e.oneways,u=t.x;if(t.x+=t.vx,t.vx!==0){for(let h of c)Et(t,h)&&(t.vx>0&&u+t.w<=h.x+.01?(t.x=h.x-t.w,l=!0):t.vx<0&&u>=h.x+h.w-.01&&(t.x=h.x+h.w,l=!0));t.x<0&&(t.x=0,l=!0),t.x+t.w>e.W&&
(t.x=e.W-t.w,l=!0)}let p=t.y+t.h,f=t.y;t.y+=t.vy;for(let h of c)Et(t,h)&&(t.vy>0&&p<=h.y+.01?(t.y=h.y-t.h,t.vy=0,o=h):t.vy<0&&f>=h.y+h.h-.01&&(t.y=h.y+h.h,t.vy=0,i=h));if(!n&&t.vy>=0)for(let h of d){let g=h.
y;t.x+t.w>h.x&&t.x<h.x+h.w&&p<=g+.01+Math.max(0,h.dy||0)+(h.dy<0?-h.dy:0)&&t.y+t.h>=g&&(t.y=g-t.h,t.vy=0,o=h)}return{ground:o,bumped:i,wall:l}}s(Xt,"physStep");function ik(e,t,n){let r={x:t,y:n,w:1,h:1};
for(let o of ms(e,e.sGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+o.h)return!0;for(let o of ms(e,e.oGrid,r))if(t>=o.x&&t<o.x+o.w&&n>=o.y&&n<o.y+4)return!0;return!1}s(ik,"solidAt");var hs=2,ak=1e3/60,MR=150,PR=s(([e,t,n])=>.2126*e+.7152*t+.0722*n>140?"day":"night","skyFor");function TR(e,t){let n=t.getBoundingClientRect(),r=[];for(let o of e.querySelectorAll("[data-at-flat]")){if(o.
getAttribute?.("data-at-flat")==="arrival")continue;let i=o.getBoundingClientRect();i.width>=4&&r.push([Math.floor((i.left-n.left)/hs),Math.ceil((i.right-n.left)/hs)])}return r}s(TR,"flatSpans");function lk({
host:e,canvasEl:t,makeWorld:n,env:r,seed:o}){let{raf:i,caf:l,setTimer:c,clearTimer:d,afterPaint:u,getStyle:p,observeLayout:f,motion:h,isHidden:g,onVisibilityChange:x,onThemeChange:y}=r,b=null,S="",v="",
A="",k=null,w=null,E=null,N=0,C=null,K=null,P=s(()=>!!h?.matches,"still");e.style.setProperty("--cs-at-ground",`${48*hs}px`);let U=s(()=>{k!==null&&l(k),k=null,E=null},"pause"),M=s($=>{if(k=null,g()||
P()){U();return}N+=Math.min(100,$-(E??$)),E=$;let W=0;for(;N>=ak&&W<4;)b.step(),N-=ak,W++;W&&b.render(),k=i(M)},"frame"),B=s(()=>{if(w=null,g())return;let $={width:e.offsetWidth,height:e.offsetHeight};
if($.width<40||$.height<40){U();return}let W=Math.ceil($.width/hs),ae=Math.ceil($.height/hs),Y=!!e.querySelector?.('[data-at-flat="arrival"]'),V=TR(e,t),ne=JSON.stringify(V),Z=jl(e,p),ee=PR(Z.rgb);if(Z.
css!==A&&e.style.setProperty("--cs-at-bg",Z.css),A=Z.css,!b||b.W!==W||b.H!==ae||S!==ne){let he=b;if(b=n(o),b.build(W,ae,{flat:V}),S=ne,t.style.width=`${W*hs}px`,t.style.height=`${ae*hs}px`,b.attach(t,
ee),P())for(let pe=0;pe<90;pe++)b.step();he&&Object.assign(b,{score:he.score,coinsGot:he.coinsGot}),(Y||he?.arriving)&&(b.arrive(),b.arriving=Y),b.render()}else v!==ee&&(b.setPalette(ee),b.render());!!b.
arriving!==Y&&(Y&&b.arrive(),b.arriving=Y,b.render()),v=ee,!P()&&k===null&&(k=i(M))},"sync"),T=s(($,W=!b)=>{g()||w!==null||C||(W?C=u(()=>{C=null,B()}):w=c(B,$))},"schedule"),G=s(()=>{C?.(),C=null,w!==
null&&d(w),w=null},"cancelSync"),L=s(()=>{(g()||P())&&U(),!C&&(G(),T(0))},"motionChanged"),D=s(()=>{if(g())U(),e.style.removeProperty("--cs-at-bg"),A="",K?.(),K=null;else if(!K){let $=f("data-at-flat",
()=>T(MR)),W=y(()=>T(0));K=s(()=>{$(),W()},"unwatchPage")}G(),T(0,!0)},"visibilityChanged"),q=x(D);return h?.addEventListener("change",L),D(),()=>{U(),G(),K?.(),q(),e.style.removeProperty("--cs-at-bg"),
e.style.removeProperty("--cs-at-ground"),h?.removeEventListener("change",L)}}s(lk,"runAttract");function dk(e){let t=[],n=s(i=>i>=1&&i<=8,"isTop");for(let i=0;i<e.rows;i++){let l=0;for(;l<e.cols;){let c=e.at(l,i);if(n(c)&&!n(e.at(l,i-1))){let d=l;for(;d+1<e.cols&&n(e.at(d+1,i))&&!n(e.at(d+1,i-1));)
d++;t.push({x0:l*24,x1:(d+1)*24,y:e.oy+i*24}),l=d+1}else l++}}let r=[];for(let i of t){let l=Math.max(0,i.x0),c=Math.min(e.W,i.x1);c-l>=12&&r.push({...i,x0:l,x1:c})}let o=[];for(let i of r)for(let l of _R(
e,i))l.id=o.length,o.push(l);e.surfaces=o}s(dk,"buildSurfaces");function _R(e,t){let n=s(c=>{let d={x:c-10/2,y:t.y-28,w:10,h:28-.5};for(let u of ms(e,e.sGrid,d))if(Et(d,u))return!1;return!0},"standFre\
e"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1),i=[],l=null;for(let c=Math.ceil(r);c<=o+1;c++){let d=c<=o&&n(c);d&&l===null&&(l=c),!d&&l!==null&&(c-1-l>=2&&i.push({...t,x0:Math.max(t.x0,l-
4),x1:Math.min(t.x1,c-1+4),l,r:c-1}),l=null)}return!i.length&&o<r&&n((t.x0+t.x1)/2)&&i.push({...t,l:(t.x0+t.x1)/2,r:(t.x0+t.x1)/2}),i}s(_R,"standRuns");function IR(e,t){let n=s((i,l)=>{let c={x:i-10/2,
y:l-28,w:10,h:28-.5};for(let d of ms(e,e.sGrid,c))if(Et(c,d))return!1;return!0},"standFree"),r=Math.max(t.x0+4,10/2+1),o=Math.min(t.x1-4,e.W-10/2-1);for(o<r&&(r=o=(t.x0+t.x1)/2);r<=o&&!n(r,t.y);)r++;for(;o>=
r&&!n(o,t.y);)o--;return t.l=r,t.r=o,o>=r}s(IR,"trimSpan");function bs(e,t,n){let r=null;for(let o of e.surfaces)Math.abs(o.y-n)<.6&&t>=o.x0-10/2&&t<=o.x1+10/2&&(!r||t>=o.x0&&t<=o.x1)&&(r=o);return r}
s(bs,"surfaceAt");function Or(e,t,n,r,o){let i={x:t-10/2,y:n-28,w:10,h:28,vx:0,vy:r==="jump"||r==="djump"?-6.6:0},l=r!=="walk",c=r==="through"?14:0,d=n,u=r!=="djump";for(let p=0;p<200;p++){d=Math.min(
d,i.y+28),!u&&p>0&&i.vy>=-.5&&(i.vy=-5.2,u=!0);let f=i.x+10/2,h=Math.abs(o-f)>1.2?Math.sign(o-f):0;i.vx=h*1.4;let g=Xt(e,i,c>0||!1,.25);if(c>0&&c--,i.y>e.H+10)return null;if(g.ground){if(g.ground.mover)
return null;if(!l){if(h===0)return null;continue}if(p===0)continue;return{s:bs(e,i.x+10/2,i.y+28),frames:p,rise:n-d}}l=!0}return null}s(Or,"simulate");function uk(e,t,n,r){let o={x:t-10/2,y:n-28,w:10,
h:28,vx:0,vy:-6.6},i=[];for(let l=0;l<200;l++){let c=o.x+10/2;o.vx=Math.abs(r-c)>1.2?Math.sign(r-c)*1.4:0;let d=Xt(e,o,!1,.25);if(o.y>e.groundY+10)return null;if(i.push({x:o.x+10/2,y:o.y+28*.45}),d.ground&&
l>0)return d.ground.mover?null:i}return null}s(uk,"trail");function bm(e,t,n){let r={x:t.x,y:t.y,w:10,h:28,vx:0,vy:t.vy};for(let o=0;o<200;o++){let i=r.x+10/2;r.vx=Math.abs(n-i)>1.2?Math.sign(n-i)*1.4:
0;let l=Xt(e,r,!1,.25);if(r.y>e.groundY+10)return null;if(l.ground)return l.ground.mover?null:bs(e,r.x+10/2,r.y+28)}return null}s(bm,"landsFrom");var ck=[-120,-84,-60,-42,-27,-14,0,14,27,42,60,84,120];
function pk(e,t){let n=new Map,r=s((c,d,u,p)=>{if(!c||!c.s||c.s===t)return;let f=c.frames+24+(p==="walk"?0:p==="djump"?16:6),h=n.get(c.s.id);(!h||f<h.cost)&&n.set(c.s.id,{to:c.s.id,tx:d,lx:u,mode:p,cost:f})},
"keep"),o=new Set([Math.round(t.l),Math.round(t.r)]),i=Math.max(16,(t.r-t.l)/9);for(let c=t.l+i;c<t.r-6;c+=i)o.add(Math.round(c));let l=e.oneways.some(c=>!c.mover&&Math.abs(c.y-t.y)<.5&&c.x<=t.x0+1&&c.
x+c.w>=t.x1-1);for(let c of o){for(let d of ck)r(Or(e,c,t.y,"jump",c+d),c,c+d,"jump");for(let d of ck)r(Or(e,c,t.y,"djump",c+d),c,c+d,"djump");if(l)for(let d of[-21,0,21])r(Or(e,c,t.y,"through",c+d),c,
c+d,"through")}for(let[c,d]of[[Math.round(t.l),-1],[Math.round(t.r),1]])for(let u of[18,36,60,90])r(Or(e,c,t.y,"walk",c+d*u),c,c+d*u,"walk");return[...n.values()]}s(pk,"edgesFor");function Fd(e,t){let n=e.
oneways,r=e.movers;e.oneways=e.oneways.filter(o=>!o.mover),e.movers=[];try{return t()}finally{e.oneways=n,e.movers=r}}s(Fd,"withoutMovers");function fk(e){Fd(e,()=>{for(let t of e.surfaces)e.edges.set(
t.id,pk(e,t))})}s(fk,"buildEdges");function mk(e,t){let n=e.surfaces.filter(c=>Math.abs(c.y-e.groundY)<1),r=s(()=>{let c=new Set;for(let d of n)if(!c.has(d.id))for(let u of xs(e,d.id).dist.keys())c.add(
u);return c},"reach"),o=s(c=>Math.round((c-e.oy)/24),"rowOf"),i=new Set,l=0;for(let c=0;c<90;c++){let d=r(),u=e.surfaces.filter(w=>!d.has(w.id)&&!i.has(w.id)).sort((w,E)=>E.y-w.y);if(!u.length)break;let p=u[0],
f=o(p.y),h=Math.floor(p.x0/24),g=Math.ceil(p.x1/24)-1,x=null,y=s((w,E)=>{if(w>=e.gTop-1||E<0||E+2>=e.cols)return!1;for(let N=E;N<E+3;N++)if(!t(N,w)||e.at(N,w)!==0||e.at(N,w-1)!==0||e.at(N,w-2)!==0||e.
at(N,w+1)!==0||N>0&&e.at(N-1,w)!==0&&N===E||e.at(N+1,w)!==0&&N===E+2)return!1;return!0},"tryAt");for(let w of[3,2]){for(let E of[h-1,g-1,h-3,g+1,Math.floor((h+g)/2)-1,h-4,g+2])if(y(f+w,E)){x={r:f+w,c:E};
break}if(x)break}if(!x){i.add(p.id);continue}let{r:b,c:S}=x;for(let w=S;w<S+3;w++)e.grid[b*e.cols+w]=5;let v={x:S*24,y:e.oy+b*24,w:72,h:8,kind:"ledge",step:!0};e.oneways.push(v);let A=e.gw;for(let w=Math.
max(0,Math.floor((v.y+64)/Jt));w<=Math.min(e.gh-1,Math.floor((v.y+v.h+64)/Jt));w++)for(let E=Math.max(0,Math.floor(v.x/Jt));E<=Math.min(A-1,Math.floor((v.x+v.w)/Jt));E++)e.oGrid[w*A+E].push(v);let k={
x0:v.x,x1:v.x+v.w,y:v.y,id:e.surfaces.length};if(!IR(e,k)){i.add(p.id);continue}e.surfaces.push(k),Fd(e,()=>{for(let w of e.surfaces)(w===k||Math.abs(w.y-k.y)<160&&w.x1>k.x0-160&&w.x0<k.x1+160)&&e.edges.
set(w.id,pk(e,w))}),l++}return l}s(mk,"connect");function xs(e,t){let n=new Map([[t,0]]),r=new Map,o=new Set;for(;;){let i=null,l=1/0;for(let[c,d]of n)!o.has(c)&&d<l&&(l=d,i=c);if(i===null)break;o.add(
i);for(let c of e.edges.get(i)||[]){let d=l+c.cost;d<(n.get(c.to)??1/0)&&(n.set(c.to,d),r.set(c.to,{from:i,e:c}))}}return{dist:n,prev:r}}s(xs,"shortest");function hk(e,t,n){let r=n,o=null,i=0;for(;r!==
t&&i++<200;){let l=e.prev.get(r);if(!l)return null;o=l.e,r=l.from}return o}s(hk,"firstEdge");function gk(e,t){let n=e.W,r=e.H,o=e.cols;e.coinSpots=[],e.arcs=[];let i=s(x=>{for(let y of e.solids)if(Et({x:x.x-2,y:x.y-2,w:x.w+4,h:x.h+4},y))return!0;for(let y of e.oneways)if(!y.mover&&Et({x:x.x-1,
y:x.y,w:x.w+2,h:x.h+3},y))return!0;return x.x<2||x.x+x.w>n-2||x.y<14},"blocked"),l=n*r>38e4?56:42,c=s(x=>e.coinSpots.some(y=>Math.hypot(y.x-x.x,y.y-x.y)<l),"crowded"),d=s((x,y)=>{let b=[];for(let S of x){
let v={x:S.x,y:S.y,w:12,h:16};if(i(v)||c(v))return null;b.push(S)}for(let S of b)y&&(S.arc=y),e.coinSpots.push(S);return b},"add"),u=e.surfaces.map(x=>x.id).sort(()=>t()-.5),p=Math.max(3,Math.round(o/
5));Fd(e,()=>{for(let x of u){if(e.arcs.length>=p)break;let y=e.surfaces[x],b=(e.edges.get(x)||[]).filter(S=>S.mode==="jump"&&Math.abs(S.lx-S.tx)>=40&&e.surfaces[S.to].y<=y.y+4).sort(()=>t()-.5);for(let S of b){
let v=uk(e,S.tx,y.y,S.lx);if(!v)continue;let A=[],k=null;for(let K of v)(!k||Math.hypot(K.x-k.x,K.y-k.y)>=30)&&(A.push({x:Math.round(K.x)-6,y:Math.round(K.y)-8}),k=K);let w=A.slice(1,-1).filter(K=>!i(
{x:K.x,y:K.y,w:12,h:16}));if(w.length<3)continue;let E=Math.floor((w.length-Math.min(4,w.length))/2),N={from:x,to:S.to,tx:S.tx,lx:S.lx,coins:[]},C=d(w.slice(E,E+Math.min(4,w.length)),N);if(C){N.coins=
C,e.arcs.push(N);break}}}});let f=Math.max(30,Math.round(n*r/9e3)),h=[[],[],[],[]];for(let x of e.surfaces)x.r-x.l>=34&&h[Math.min(3,Math.floor(x.y/(e.groundY/4+.01)))].push(x);for(let x of h)x.sort(()=>t()-
.5);let g=[];for(let x=0;h.some(y=>y.length);x++){let y=h[x%4];y.length&&g.push(y.shift())}for(let x of g){if(e.coinSpots.length>=f)break;if(e.arcs.some(S=>S.from===x.id||S.to===x.id)&&t()<(l<50?.2:.6))
continue;let y=Math.max(1,Math.floor((x.r-x.l)/200)),b=(x.r-x.l)/y;for(let S=0;S<y&&e.coinSpots.length<f;S++){let v=x.l+S*b,A=v+b,k=A-v>=90&&t()<.6?3:2,w=30,E=t()<.25?52:0,N=(k-1)*w,C=v+N/2+t()*Math.max(
0,A-v-N);d(Array.from({length:k},(K,P)=>({x:Math.round(C+(P-(k-1)/2)*w)-6,y:x.y-22-E})))}}e.coinSpots=e.coinSpots.filter(x=>{if(x.arc)return!0;let y={x:x.x,y:x.y,w:12,h:16},b=null;for(let A of e.surfaces)
x.x+6>=A.l-1&&x.x+6<=A.r+1&&A.y>=x.y+16&&(!b||A.y<b.y)&&(b=A);if(!b)return!1;let S={x:x.x+6-10/2,y:b.y-28,w:10,h:28,vx:0,vy:0};if(Et(S,y))return!0;let v={...S,vy:-6.6};for(let A=0;A<90;A++){if(Xt(e,v,
!1),Et(v,y))return!0;if(v.vy===0&&A>2)break}return!1})}s(gk,"placeCoins");function bk(e,t,n,{flat:r=[]}={}){let o=Gd(n),i=Math.ceil(e/24),l=Math.max(4,Math.floor(t/24)),c=t-l*24,d=new Uint8Array(i*l),u=s((M,B)=>M<0||M>=i||B<0||B>=l?0:d[B*i+M],"at"),p=s((M,B,T)=>{M>=0&&M<i&&
B>=0&&B<l&&(d[B*i+M]=T)},"set"),f=s(M=>c+M*24,"cellY"),h=s((M,B)=>B>=1,"free"),g=l-2;for(let M=0;M<i;M++)p(M,g,1),p(M,g+1,2);let x=new Uint8Array(i),y=s((M,B)=>{for(let T=Math.max(0,M);T<=Math.min(i-1,
B);T++)x[T]=1},"claim"),b=s((M,B)=>{for(let T=M;T<=B;T++)if(T<2||T>i-3||x[T])return!1;return!0},"open"),S=[],v=s((M,B,T)=>{for(let G=1;G<=T;G++)p(M,g-G,6),p(M+1,g-G,6);S.push({c:M,dir:B,h:T,x:M*24,y:f(
g-T),timer:60+Math.floor(o()*300)}),y(M-1,M+2)},"pipe");for(let[M,B]of r)y(Math.floor(M/24)-1,Math.ceil(B/24));if(i>=10&&l>=6){!x[1]&&!x[2]&&(v(1,1,2),y(0,4)),!x[i-3]&&!x[i-2]&&(v(i-3,-1,2),y(i-5,i-1));
let M=Math.floor(i/26);for(let B=0;B<M*3&&S.length<2+M;B++){let T=4+Math.floor(o()*(i-8));b(T-1,T+2)&&v(T,o()<.5?-1:1,2)}}let A=[];if(i>=14){let M=Math.max(1,Math.round(i/18));for(let B=0;B<M*6&&A.length<
M;B++){let G=3+Math.floor(o()*(i-6-2));if(b(G-2,G+2+1)){for(let L=G;L<G+2;L++)p(L,g,0),p(L,g+1,0);A.push({c0:G,c1:G+2-1}),y(G-2,G+2+1)}}}if(l>=9){let M=Math.floor(i/22);for(let B=0,T=0;B<M*6&&T<M;B++){
let G=2+Math.floor(o()*2),L=3+Math.floor(o()*(i-6-2*G));if(b(L-1,L+2*G)){for(let D=0;D<G;D++)for(let q=0;q<=D;q++)p(L+D,g-1-q,8),p(L+2*G-1-D,g-1-q,8);y(L-1,L+2*G),T++}}}if(l>=18){let M=Math.floor(i/30);
for(let B=0,T=0;B<M*8&&T<M;B++){let G=4+Math.floor(o()*Math.min(6,l/4)),L=4+Math.floor(o()*(i-9)),D=b(L-1,L+2);for(let q=1;q<=G+2&&D;q++)for(let $=L-1;$<=L+2;$++)(!h($,g-q)||u($,g-q)!==0)&&(D=!1);if(D){
for(let q=1;q<=G;q++)p(L,g-q,8),p(L+1,g-q,8);p(L-1,g-G,5),p(L+2,g-G,5),y(L-1,L+2),T++}}}let k=[],w=s((M,B,T=3)=>{for(let G=0;G<=T;G++)if(u(M,B+G)!==0&&G>0)return!1;return u(M,B)===0},"clear");{let M=[];
for(let B=g-3;B>=1;B-=3)M.push(B);M[M.length-1]>1&&M.push(1),M.forEach((B,T)=>{let G=T===M.length-1,L=(T%2?0:3)+Math.floor(o()*2),D="";for(;L<i;){let q=G?3+Math.floor(o()*3):3+Math.floor(o()*2),$=[];for(let ee=L;ee<
Math.min(i,L+q);ee++)$.push(ee);let W=s(ee=>u(ee,B-1)===0&&(B<2||u(ee,B-2)===0),"head"),ae=$.filter(ee=>h(ee,B)&&u(ee,B)===0&&W(ee)&&w(ee,B,2)),Y=$.filter(ee=>h(ee,B)&&u(ee,B)===0&&W(ee)&&w(ee,B,2)),V=o();
(G||T===0)&&(V=0);let ne=V<.52?"ledge":V<.84?"brick":"qline";ne===D&&ne!=="ledge"&&(ne="ledge"),ne==="island"&&(B>g-4||Y.length<3||Y.some(ee=>!h(ee,B+1)||u(ee,B+1)!==0))&&(ne="ledge"),(ne==="brick"||ne===
"qline")&&Y.length<3&&(ne="ledge");let Z=!1;if(ne==="ledge")for(let ee of ae)p(ee,B,5),Z=!0;else if(ne==="brick"){for(let he of Y)p(he,B,3);let ee=Y[1+Math.floor(o()*(Y.length-2))];p(ee,B,4),Z=!0}else if(ne===
"island"){for(let ee of Y)p(ee,B,1),p(ee,B+1,2);Z=!0}else{for(let ee=0;ee<Y.length;ee+=2)p(Y[ee],B,4);Z=!0}Z&&(D=ne),L+=q+(Z?2+Math.floor(o()*2):1)}})}let E=[];if(e>=300&&l>=8)for(let M of[1,-1]){let B=Math.
max(4,Math.floor(i/4)),T=[];for(let D=3;D<g-3;D++)for(let q=0;q<B;q++){let $=M>0?i-1-q:q;(u($,D)===5||u($,D)===3)&&u($,D-1)===0&&u($-M,D-1)===0&&h($,D-1)&&T.push([$,D])}if(!T.length)continue;let[G,L]=T[Math.
floor(o()*T.length)];p(G,L-1,7),E.push({c:G,r:L-1,x:G*24,y:f(L-1),timer:100+Math.floor(o()*200),dir:-M})}let N=null;if(i>=18){for(let M=i-5;M>i-11;M--)if(u(M,g)===1&&u(M,g-1)===0&&u(M+1,g-1)===0){N={x:M*
24+11,y:f(g),h:Math.min(5,g-2)*24};break}}for(let M of A){let B=g-3,T=M.c0*24-40,G=(M.c1+1)*24-8+48;for(let L=Math.floor(T/24)-1;L<=Math.ceil(G/24);L++)for(let D of[B,B-1])u(L,D)===5&&p(L,D,0);for(let L=Math.
floor(T/24)-2;L<=Math.ceil(G/24)+1;L++)for(let D of[B-2,B-3])(u(L,D)===3||u(L,D)===4)&&p(L,D,5)}let C=[],K=[];for(let M=0;M<l;M++){let B=0;for(;B<i;){let T=u(B,M);if(T===1||T===2||T===3||T===6||T===7||
T===8){let G=B;for(;G+1<i&&[1,2,3,6,7,8].includes(u(G+1,M));)G++;C.push({x:B*24,y:f(M),w:(G-B+1)*24,h:24,kind:"tile"}),B=G+1}else if(T===4){let G={c:B,r:M,x:B*24,y:f(M),active:!0,bump:0,reset:0};k.push(
G),C.push({x:G.x,y:G.y,w:24,h:24,kind:"block",ref:G}),B++}else if(T===5){let G=B;for(;G+1<i&&u(G+1,M)===5;)G++;K.push({x:B*24,y:f(M),w:(G-B+1)*24,h:8,kind:"ledge"}),B=G+1}else B++}}let P=[];for(let M of A){
let B=f(g-3);if(B<48)continue;let T=M.c0*24-40,G=(M.c1+1)*24-8,L={x:T,y:B,w:48,h:8,x0:T,x1:G,vx:.5,dx:0,dy:0,mover:!0,kind:"mover"};P.push(L),K.push(L)}let U={W:e,H:t,cols:i,rows:l,oy:c,gTop:g,grid:d,
at:u,solids:C,oneways:K,surfaces:[],edges:new Map,blocks:k,pipes:S,pits:A,movers:P,cannons:E,flag:N,rng:o,groundY:f(g)};sk(U),dk(U),fk(U),U.steps=mk(U,h),gk(U,o),U.decos=[];for(let M=0;M<i;M++){if(u(M,
g)!==1||u(M,g-1)!==0)continue;let B=o();B<.22?U.decos.push({type:"bush",x:M*24,y:U.groundY}):B<.36?U.decos.push({type:"flower",x:M*24+4,y:U.groundY,ph:Math.floor(o()*60)}):B<.42&&U.decos.push({type:"t\
ree",x:M*24,y:U.groundY})}return U}s(bk,"buildLevel");var xk={pickGoal(e){let t=this.L,n=this.girl,r=xs(t,e.id),o=[],i=s((f,h,g)=>{let x=null;for(let y of t.surfaces)f>=y.x0-2&&f<=y.x1+2&&y.y>=h&&y.y-h<=g&&(!x||y.y<x.y)&&(x=y);return x},"below"),l=this.coinsLeft(),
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
10,y:u.y,w:u.w,h:u.h};return(d||!Et(l,y))&&!!bs(i,l.x+10/2,l.y+28)}if(l.y>i.H)return!1}return!1},jumpSafe(e,t="jump"){let n=this.girl,r=n.x+10/2,o=n.y+28;for(let i of this.enemies)if(i.state==="walk"&&
Math.abs(i.x+i.w/2-r)<110&&Math.abs(i.y+i.h-o)<64&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,path:this.enemyPath(i),stompable:i.kind!=="spiny"},t))return!1;for(let i of this.bullets)if(Math.
abs(i.x+8-r)<120&&Math.abs(i.y-o)<140&&!this.safeJump(r,o,e,{x:i.x,y:i.y,w:i.w,h:i.h,vx:i.vx,stompable:!0},t))return!1;for(let i of this.bats){if(i.dead)continue;let l=s(d=>({x:i.x+1+i.vx*d,y:i.baseY+
Math.sin((i.t+d)*.045)*20}),"path"),c=l(0);if(Math.abs(c.x+10-r)<160&&c.y>o-170&&c.y<o+20&&!this.safeJump(r,o,e,{...c,w:20,h:12,path:l,stompable:!1},t))return!1}return!0},airBusy(){let e=this.girl,t=e.
x+10/2,n=e.y+28;for(let r of this.bullets){let o=t-(r.x+8);if(Math.sign(o)===Math.sign(r.vx)&&Math.abs(o)<120&&r.y>n-110&&r.y<n-6)return!0}return!1},replanAir(){let e=this.girl,t=e.x+10/2,n=e.exec?e.exec.
target:t;e.exec||(e.exec={mode:"jump",target:t,left:!0,t:0,dj:!0});for(let r of[0,14,-14,28,-28,42,-42,60,-60,84,-84])if(bm(this.L,e,n+r)){e.exec.target=n+r;return}for(let r of[0,20,-20,40,-40,70,-70,
100,-100])if(bm(this.L,e,t+r)){e.exec.target=t+r;return}},startExec(e,t){let n=this.girl;n.exec={mode:e,target:t,left:e!=="walk",t:0,dj:e!=="djump"},(e==="jump"||e==="djump")&&(n.vy=-6.6,n.ground=null),
e==="through"&&(n.through=14,n.ground=null)},threat(){let e=this.girl,t=e.x+10/2,n=e.y+28;for(let r of this.enemies){if(r.state!=="walk")continue;let o=r.x+r.w/2;if(Math.abs(r.y+r.h-n)>=(r.kind==="blo\
b"?40:6))continue;let i=Math.sign(t-o)===Math.sign((r.kind==="blob"?r.dir:r.vx)||1),l=!i&&Math.sign(o-t)===Math.sign(e.vx)&&e.vx!==0;if(i&&Math.abs(o-t)<64||l&&Math.abs(o-t)<32){let c=Math.sign(o-t||1)*
42,d=r.kind!=="spiny"&&this.rng()<.3;return{x:d?o+r.vx*22:o+c,alt:[o+c,o+r.vx*22,o+c*1.6,t],stomp:d,from:o,need:r.kind==="blob"?30:20,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,path:this.enemyPath(r),stompable:r.
kind!=="spiny"}}}}for(let r of this.bullets){let o=r.x+8;if(r.y+11>e.y&&r.y<n&&Math.abs(o-t)<64&&Math.sign(t-o)===Math.sign(r.vx))return{x:t,alt:[t,t-Math.sign(r.vx)*20,t+Math.sign(r.vx)*20],stomp:!1,
from:o,need:n-r.y+2,box:{x:r.x,y:r.y,w:r.w,h:r.h,vx:r.vx,stompable:!0}}}for(let r of this.bats){if(r.dead)continue;let o=r.x+11,i=r.baseY+Math.sin(r.t*.045)*20;if(i+12>e.y-4&&i<n&&Math.abs(o-t)<64&&Math.
sign(t-o)===Math.sign(r.vx))return{x:t-Math.sign(r.vx)*6,stomp:!1,from:o,need:1/0}}return null},watchdog(){let e=this.girl,t=e.x+10/2,n=e.y+28;if(e.ground){let c=e.ground.mover?null:bs(this.L,t,n),d=e.
ground.mover?"mover":c?c.id:null;d!==null&&d!==e.pace?.key&&(e.pace={key:d,t:this.frame})}let r=e.pace&&this.frame-e.pace.t>1200;if(!r&&(!e.wd||Math.abs(t-e.wd.x)>40||Math.abs(n-e.wd.y)>40||e.stun>0)){
e.wd={x:t,y:n,t:this.frame};return}if(!r&&this.frame-e.wd.t<360||!e.ground)return;e.wd={x:t,y:n,t:this.frame},e.pace&&(e.pace.t=this.frame),this.stats.unsticks++,e.goal&&(e.goal.ref&&(e.goal.ref.skipUntil=
this.frame+2400),e.seen.set(e.goal.s.id,this.frame)),e.goal=null,e.exec=null,e.retreat=0,e.wait=0;let o=e.ground&&!e.ground.mover?bs(this.L,t,n):null;if(!o){for(let c of["jump","djump","walk"])for(let d of[
56,-56,84,-84,28,-28,40,-40]){let u=Or(this.L,t,n,c,t+d);if(u&&u.s){this.startExec(c,t+d);return}}return}let i=xs(this.L,o.id),l=this.L.surfaces.filter(c=>i.dist.has(c.id)&&Math.hypot((c.l+c.r)/2-t,c.
y-n)>160);if(l.length){let c=l[Math.floor(this.rng()*l.length)];e.goal={kind:"wander",s:c,x:(c.l+c.r)/2,jump:!1,w:1,cost:i.dist.get(c.id)},e.goalT=900,e.paths=i,e.pathsFrom=o.id}},updateGirl(){let e=this.
girl,t=this.L;this.watchdog(),e.inv>0&&e.inv--,e.power>0&&(e.power--,this.frame%3===0&&this.parts.push({type:"spark",x:e.x+10/2-3+(this.rng()-.5)*8,y:e.y+6+this.rng()*14,t:0,life:14})),e.ground&&e.ground.
mover&&(e.x+=e.ground.dx);let n=0,r=e.x+10/2,o=e.y+28;if(e.stun>0)e.stun--,n=0,e.vx*=.92,e.stun===0&&!e.ground&&this.replanAir();else if(e.exec){let c=e.exec;c.t++,!c.dj&&!e.ground&&e.vy>=-.5&&(c.dj=!0,
e.vy=-5.2,e.spin=16,this.puff(r,o)),n=Math.abs(c.target-r)>1.2?Math.sign(c.target-r):0,e.ground||(c.left=!0),(e.ground&&c.left&&c.t>1||c.t>200)&&(e.exec=null,e.ground&&this.dust(r,o))}else if(e.ground){
let c=e.ground.mover?null:bs(t,r,o),d=this.threat(),u=null;if(d&&e.inv===0){let p=d.box?[d.x,...d.alt||[]]:[d.x,r,r-Math.sign(d.x-r)*42];for(let f of p)if(d.box?this.safeJump(r,o,f,d.box):(()=>{let h=Or(
t,r,o,"jump",f);return h&&h.s&&h.rise>=d.need})()){u=f;break}if(u===null&&!e.retreat){let f=Math.max(c?c.l:r,Math.min(c?c.r:r,r+Math.sign(r-d.from||1)*60));Math.abs(f-r)>8&&(e.retreat=50,e.retreatTo=f)}}
if(e.retreat>0)e.retreat--,n=Math.abs(e.retreatTo-r)>1.2?Math.sign(e.retreatTo-r):0,(n===0||e.retreat===0)&&(e.retreat=0);else if(u!==null)this.startExec("jump",u),n=Math.abs(u-r)>1.2?Math.sign(u-r):0;else if(c){
e.seen.set(c.id,this.frame),e.goal&&e.goalT<=1&&e.goal.ref&&(e.goal.ref.skipUntil=this.frame+2400),(!this.goalValid(e.goal)||--e.goalT<=0)&&this.pickGoal(c);let p=e.goal;if(p)if(p.s.id===c.id){let f=p.
x-r;Math.abs(f)<=1.4?(e.x=p.x-10/2,p.jump?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.x)?e.wait=6:++e.goalTries>3?(p.ref&&(p.ref.skipUntil=this.frame+2400),e.goal=null):(this.startExec("jump",p.
x),e.wait=4+Math.floor(this.rng()*10)):p.kind==="arc"?e.wait>0?e.wait--:this.airBusy()||!this.jumpSafe(p.ref.lx)?e.wait=6:++e.goalTries>3?(p.ref.skipUntil=this.frame+2400,e.goal=null):(this.startExec(
"jump",p.ref.lx),e.goal=null):p.kind==="wander"?(e.idle++,e.idle>40+this.rng()*60&&(e.goal=null,e.idle=0)):e.goal=null):n=Math.sign(f)}else{e.pathsFrom!==c.id&&(e.paths=xs(t,c.id),e.pathsFrom=c.id);let f=hk(
e.paths,c.id,p.s.id);f?Math.abs(f.tx-r)<=1.4?(e.x=f.tx-10/2,e.wait>0?e.wait--:f.mode!=="walk"&&(this.airBusy()||!this.jumpSafe(f.lx,f.mode))?e.wait=6:(this.startExec(f.mode,f.lx),n=Math.abs(f.lx-r)>1.2?
Math.sign(f.lx-r):0,e.wait=this.rng()<.3?4+Math.floor(this.rng()*14):0)):n=Math.sign(f.tx-r):e.goal=null}}else{let p=e.goal?e.goal.x:this.W/2,f=Math.sign(p-r)||1;if(e.ride=(e.ride||0)+1,this.frame%6===
0){let h=e.ride>240?[f*56,f*28,0,-f*28,-f*56,f*84,-f*84]:[f*56,f*34],g=!1;for(let x of h){let y=Or(t,r,o,"jump",r+x);if(y&&y.s){this.startExec("jump",r+x),e.ride=0,g=!0;break}}if(!g&&e.ride>120)for(let x of[
f*40,-f*40,f*70,-f*70]){let y=Or(t,r,o,"walk",r+x);if(y&&y.s){this.startExec("walk",r+x),e.ride=0;break}}}}}e.stun<=0&&(e.vx=n*1.4*(e.power>0,1)),n&&(e.face=n);let i=Xt(t,e,e.through>0);e.through>0&&e.
through--;let l=!e.ground;e.ground=i.ground,e.dist=(e.dist||0)+Math.abs(e.vx),i.ground&&l&&(e.landT=e.vy===0&&e.fallFrom&&e.y-e.fallFrom>36?8:4),i.ground?e.fallFrom=null:(l||(e.fallFrom=e.y),e.fallFrom=
Math.min(e.fallFrom??e.y,e.y)),e.landT>0&&e.landT--,e.skidT>0&&e.skidT--,e.cheerT>0&&e.cheerT--,e.spin>0&&e.spin--,i.ground&&n&&e.lastInput&&n!==e.lastInput&&(e.skidT=7),n&&(e.lastInput=n),(--e.blinkT<=
0||e.blinkT===void 0||isNaN(e.blinkT))&&(e.blinkT=150+Math.floor(this.rng()*200)),i.ground&&l&&!e.exec&&this.dust(e.x+10/2,e.y+28),i.bumped&&i.bumped.kind==="block"&&this.bumpBlock(i.bumped.ref),e.anim=
e.ground?n?e.anim+1:0:e.anim;for(let c of this.coins)c.on&&Et(e,c)&&(c.on=!1,this.coinsGot++,this.score+=100,this.sparkle(c.x,c.y),this.lastCoin=this.frame);if(!this.coins.some(c=>c.pending)){let{n:c,
all:d}=this.coinsLeft();d&&c<=d*.1?(this.stats.waves90++,this.coinWave()):this.frame-this.lastCoin>4500&&this.coinWave()}for(let c of this.items)Et(e,c)&&(c.got=!0,e.power=480,e.cheerT=32,this.addScore(
1e3,c.x,c.y-6),this.sparkle(c.x+4,c.y,5));e.y>t.groundY+20&&(this.parts.push({type:"splash",x:e.x+5,y:t.groundY+14,t:0,life:22}),this.hit(!0))}};var DR=[-1,1],OR=[[-1,.2],[1,.2],[-.5,.6],[.5,.6],[0,.8]],GR={bug:[20,15],spiny:[20,14],blob:[18,13]},yk={hit(e,t){let n=this.girl;if(e?this.stats.falls++:this.stats.hits[t]=(this.stats.hits[t]||0)+1,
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
"bug":l<.75?"spiny":"blob",d=GR[c];this.enemies.push({kind:c,x:i.x+24-d[0]/2,y:i.y+6,w:d[0],h:d[1],vx:(c==="spiny"?.4:.5)*i.dir,vy:0,state:"emerge",t:0,edgeTurn:c==="blob"||n()<.55,ground:null,pipeY:i.
y,hopT:40+Math.floor(n()*60),dir:i.dir})}if(this.frame%600===300&&this.enemies.length<r&&!this.enemies.some(i=>i.dropped)){let i=e.surfaces.filter(l=>l.x1-l.x0>=72&&l.y<e.groundY-1);if(i.length){let l=i[Math.
floor(n()*i.length)],c={x:l.x0,w:l.x1-l.x0};this.enemies.push({kind:"bug",x:c.x+24+n()*(c.w-48),y:-18,w:20,h:15,vx:n()<.5?-.5:.5,vy:0,state:"walk",t:0,edgeTurn:!0,ground:null,dropped:!0})}}for(let i of this.
enemies){if(i.t++,i.state==="emerge"){i.y-=.35,i.y+i.h<=i.pipeY&&(i.y=i.pipeY-i.h,i.state="walk",i.noTurn=90);continue}if(i.noTurn>0&&i.noTurn--,i.state==="squish"){i.t>30&&(i.dead=!0);continue}if(i.state===
"flip"){i.vy+=.25,i.y+=i.vy,i.x+=i.vx,i.y>this.H+20&&(i.dead=!0);continue}if(i.state==="leave"){i.x+=i.vx,++i.leaveT>50&&(i.dead=!0);continue}if(i.kind==="blob"&&(this.blobStep(i),i.dead))continue;let l=i.
kind==="blob"?i.res:Xt(e,i,!1);if(l.wall&&i.t>500&&e.pipes.some(c=>i.y+i.h>c.y&&i.y<c.y+c.h*24&&(i.vx>0?Math.abs(i.x+i.w-c.x)<3:Math.abs(i.x-c.x-48)<3))){i.state="leave",i.leaveT=0;continue}if(l.wall&&
i.kind!=="blob"&&(i.vx=-i.vx),e.tunnel&&l.ground&&Math.abs(i.y+i.h-e.groundY)<1){let c=i.vx>0?i.x+i.w:i.x;c>e.tunnel.x0&&c<e.tunnel.x1&&!(i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1&&i.inTunnel)&&(i.vx=-i.vx,
i.x+=i.vx*2,i.kind==="blob"&&(i.dir=-(i.dir||1))),i.inTunnel=i.x+i.w>e.tunnel.x0&&i.x<e.tunnel.x1}if(l.ground&&i.edgeTurn&&!(i.noTurn>0)&&i.kind!=="blob"){let c=i.vx>0?i.x+i.w+1:i.x-1;ik(e,c,i.y+i.h+1)||
(i.vx=-i.vx)}i.y>e.groundY+16&&(i.dead=!0,this.parts.push({type:"splash",x:i.x+10,y:e.groundY+14,t:0,life:22})),Et(t,i)&&(i.kind!=="spiny"&&t.vy>0&&t.y+28-i.y<11?(this.kill(i,!1),t.vy=-4.2,this.sparkle(
i.x+7,i.y),this.replanAir()):t.power>0?this.kill(i,!0):t.inv===0&&this.hit(!1,i.kind))}for(let i=0;i<this.enemies.length;i++)for(let l=i+1;l<this.enemies.length;l++){let c=this.enemies[i],d=this.enemies[l];
if(c.state!=="walk"||d.state!=="walk"||!Et(c,d)||Math.abs(c.y-d.y)>3)continue;let u=Math.sign(c.x-d.x)||1;c.vx=Math.abs(c.vx)*u,d.vx=-Math.abs(d.vx)*u}this.enemies.some(i=>i.dead)&&(this.enemies=this.
enemies.filter(i=>!i.dead));for(let i of this.bats){if(i.dead){--i.dead===0&&(i.x=i.vx>0?-16:this.W+2,i.t=0);continue}i.t++,i.x+=i.vx,i.x>this.W+20&&(i.x=-20),i.x<-20&&(i.x=this.W+20);let l={x:i.x+1,y:i.
baseY+Math.sin(i.t*.045)*20,w:20,h:12};Et(t,l)&&(t.vy>0&&t.y+28-l.y<10?(i.dead=240,t.vy=-4.2,this.addScore(200,l.x,l.y),this.sparkle(l.x+4,l.y,3),this.replanAir()):t.power>0?(i.dead=240,this.addScore(
200,l.x,l.y)):t.inv===0&&this.hit(!1,"bat"))}for(let i of e.cannons)--i.timer>0||(i.timer=200+Math.floor(n()*220),this.bullets.push({x:i.dir<0?i.x-17:i.x+27,y:i.y+5,vx:1*i.dir,w:16,h:11}),this.parts.push(
{type:"dust",x:i.dir<0?i.x-4:i.x+28,y:i.y+10,vx:.3*i.dir,vy:-.2,t:0,life:14}));let o=!1;for(let i of this.bullets)i.x+=i.vx,Et(t,i)&&(t.vy>0&&t.y+28-i.y<9?(i.dead=!0,t.vy=-4.2,this.addScore(200,i.x,i.
y),this.replanAir()):t.power>0?i.dead=!0:t.inv===0&&this.hit(!1,"bullet")),(i.x<-20||i.x>this.W+20)&&(i.dead=!0),i.dead&&(o=!0);o&&(this.bullets=this.bullets.filter(i=>!i.dead))},addScore(e,t,n){this.
score+=e,this.parts.push({type:"text",s:String(e),x:t,y:n,vy:-.5,t:0,life:45})},sparkle(e,t,n=1){for(let r=0;r<n;r++)this.parts.push({type:"spark",x:e+(this.rng()-.5)*10*(n>1),y:t+(this.rng()-.5)*10*(n>
1),t:-r*4,life:18})},dust(e,t){for(let n of DR)this.parts.push({type:"dust",x:e,y:t,vx:n*.4,vy:-.15,t:0,life:14})},puff(e,t){for(let[n,r]of OR)this.parts.push({type:"dust",x:e,y:t,vx:n,vy:r,t:0,life:16})}};var vk={K:"#5a3214",Y:"#f7c548",W:"#fff6c0",y:"#c08a1e"},zd={day:{sky:["#7cc8ff","#a6dbff","#d2efff"],stars:!1,cloud:["#ffffff","#cbe6f7"],hill:["#a8dcc4","#7cc79a"],grass:["#a6ec6e","#5cb24a","#2f7a3\
a"],dirt:["#c98a4b","#9a5f2e","#6b3d1d"],brick:["#d0703c","#7a3318","#f2a272"],block:["#f7c548","#c08a1e","#fff2a8","#5a3214"],used:["#a0693a","#5a3214"],ledge:["#f0e0b8","#c09a62","#6b4f2a"],pipe:["#\
5ec46a","#2f7f3c","#bdf2a4","#123a1a"],water:["#3a8fd8","#8fd0f8"],deco:["#3c9a4e","#1f6b33","#ff8fb0","#fff36a"],hud:["#10131c","#f4f4f0","#ff5a6e","#f7c548","#3a3f4e"],girl:{K:"#000000",W:"#ffffff"},
girlLine:null,bug:{K:"#16131f",E:"#d84a4a",e:"#ff9a8a",d:"#7a2430",W:"#ffffff"},spiny:{K:"#1a1a24",S:"#6a4fb5",s:"#a890e8",P:"#ffffff",F:"#ffd8a8"},blob:{K:"#1a1a24",G:"#5ccf7a",g:"#2f8a4e",W:"#ffffff"},
bat:{K:"#16131f",B:"#7a4fb5",W:"#ffe27a"},cannon:{K:"#1a1a24",B:"#3a3f4e",b:"#9aa2b4",R:"#626a7e",W:"#c98a4b",w:"#6b3d1d"},coin:vk,bullet:{K:"#1a1a24",W:"#ffffff"},wing:{W:"#ffffff",K:"#16131f",Y:"#f7\
c548",y:"#c08a1e"},spark:"#ffffff",moon:null},night:{sky:["#070b22","#0e1640","#18245c","#243474"],stars:!0,cloud:["#2c3c7a","#1f2c62"],hill:["#18244e","#121c40"],grass:["#4ad0a0","#23907a","#124a46"],
dirt:["#34305e","#252248","#17142e"],brick:["#5a4a92","#221c44","#8e7ec8"],block:["#4a84fe","#2448b0","#b0ccff","#070b22"],used:["#34305e","#17142e"],ledge:["#a8b8f0","#5a6aa8","#202a5a"],pipe:["#3fb0\
c4","#1f6a82","#a6f0fa","#08283a"],water:["#1c3ea8","#4a84fe"],deco:["#23907a","#124a46","#ff6ad5","#fff36a"],hud:["#04060e","#e6edf3","#ff5a6e","#f7c548","#283050"],girl:{K:"#000000",W:"#ffffff"},girlLine:"\
#ffffff",bug:{K:"#05060c",E:"#e05a7a",e:"#ffa0b8",d:"#702040",W:"#ffffff"},spiny:{K:"#05060c",S:"#e08a3a",s:"#ffc070",P:"#f4f1ea",F:"#ffe0b8"},blob:{K:"#05060c",G:"#5ad8e0",g:"#2a8aa0",W:"#ffffff"},bat:{
K:"#05060c",B:"#8a6ad8",W:"#ffe27a"},cannon:{K:"#05060c",B:"#3a4262",b:"#9aa6cc",R:"#66729a",W:"#8a5a34",w:"#4a2c18"},coin:vk,bullet:{K:"#05060c",W:"#e6edf3"},wing:{W:"#ffffff",K:"#05060c",Y:"#f7c548",
y:"#c08a1e"},spark:"#ffffff",moon:"#f4f0d8"}};var LR=["........KWWWKKK.......","......KKKKKWWWKKK.....","....KKKKKKKKKWWKKKK...","...KKKKKKKKKKKWWKKKK..","..KKWWKKKWWWKKWWKKWKK.","..KWWKKKWWKWKKKWWKKKK.",".KKKKKKKKKKKKKKKWWKKK.",".KKKKKKWKKKKKKKW\
KKWKK.",".KKKKKKKKKKKKKWKWWKWK.",".KKKWWWWWWWWWKWKKKKWK.","..KKWKKWWKKKWKKWKKWKK.","...KWKKWWKKWWKKKWWKKK.","...KWKKWWKKWWKKKKKKKK.","...KWWWWWWWWWKKKKKKKK.","....KWWKWWWWKKKKKKKKKK","....KKWWWWWKKKKK\
KKKKKK","K....KKWWWKKKKKKKKKWKK","KWKKKKKWWKKKKKKKKKKKWK",".KWWKKKKKKKKKKKKKKKKKK","...KKK..KKKKK.....KKK."],xm=LR.map(e=>[...e].reverse().join("")),FR=22,Ud=12,jd=15,ym=s(([e,t])=>[FR-1-e,t],"ngM"),vm={
open:[[5,10],[6,10],[9,10],[10,10],[11,10],[5,12],[6,12],[9,12],[10,12]].map(ym),hurtK:[[9,10],[11,10],[10,11],[9,12],[11,12]].map(ym),hurtW:[[10,10],[9,11],[11,11],[10,12]].map(ym)},wk=["...KKWKK...",
".KKWWWWWKK.",".KKKKKKKKK.",".KWWWWWWWK.","..KKKKKKK.."],zR={still:["..KKKKKKKKK..",".KKKKKKKKKKK.",".KKKKKKKKKKK."],sway:[".KKKKKKKKKK..","KKKKKKKKKKK..","KKKKKKKKKKK.."],lift:["..KKKKKKKKK..",".KKKK\
KKKKKKK.","K.KKKKKKKK.K."]};function Sk(){return Array.from({length:40},()=>Array(30).fill("."))}s(Sk,"ngGrid");function Gr(e,t,n,r){t=Math.round(t),n=Math.round(n),t>=0&&n>=0&&t<30&&n<40&&(e[n][t]=r)}
s(Gr,"ngPut");function tl(e,t,n,r){t.forEach((o,i)=>{for(let l=0;l<o.length;l++)o[l]!=="."&&Gr(e,n+l,r+i,o[l])})}s(tl,"ngStamp");function wm(e,t,n,r,o,i){t=Math.round(t),n=Math.round(n),r=Math.round(r),
o=Math.round(o);let l=Math.abs(r-t),c=-Math.abs(o-n),d=t<r?1:-1,u=n<o?1:-1,p=l+c;for(;Gr(e,t,n,i),!(t===r&&n===o);){let f=2*p;f>=c&&(p+=c,t+=d),f<=l&&(p+=l,n+=u)}}s(wm,"ngLine");function nl(e,t,n,r,o,i){
wm(e,t,n,r,o,i),wm(e,t+1,n,r+1,o,i)}s(nl,"ngThick");var qd=s(e=>e*Math.PI/180,"ngRad");function kk(e,t,n,r,o,i){let l=e+Math.sin(qd(n))*o,c=t+Math.cos(qd(n))*o,d=n+r;return{kx:l,ky:c,ex:l+Math.sin(qd(
d))*i,ey:c+Math.cos(qd(d))*i}}s(kk,"ngLimb");function Ek(e){let t=[];for(let n=0;n<40;n++)for(let r=0;r<30;r++)e[n][r]==="."&&[[1,0],[-1,0],[0,1],[0,-1]].some(([o,i])=>e[n+i]&&e[n+i][r+o]==="W")&&t.push(
[r,n]);for(let[n,r]of t)e[r][n]="K"}s(Ek,"ngOutline");function Wd(e,t,n=()=>!0){let r=Sk();t(r),Ek(r);for(let o=0;o<40;o++)for(let i=0;i<30;i++)r[o][i]!=="."&&n(i,o,r[o][i])&&(e[o][i]=r[o][i])}s(Wd,"n\
gLayer");var ys={thick:!1,upper:2,fore:2,dx:3,ink:"K",hand:!0};function Ak(e){let t=Sk(),n=14,r=3,o=4,i=38-r-o+(e.bob||0),l=["b","f"].map(C=>{let[K,P]=e.legs[C];return{k:C,...kk(n+(C==="f"?1:-2),i,K,-P,
r,o)}}),c=e.lift==null?38-Math.max(...l.map(C=>C.ey)):-e.lift;i+=c;for(let C of l)C.ky+=c,C.ey+=c;let d=e.lean||0,u=i-2,p=u-wk.length,f=p+1,h=n-Ud+d,g=p-xm.length+1+(e.lag||0),x=s(C=>{let K=n+d+(C==="\
f"?ys.dx:-ys.dx),[P,U]=e.arms[C];return{sx:K,...kk(K,f+1,P,U,ys.upper,ys.fore)}},"arm"),y=s((C,K)=>{let P=ys.thick?nl:wm,U=ys.ink||"W";P(C,K.sx,f+1,K.kx,K.ky,U),P(C,K.kx,K.ky,K.ex,K.ey,U),ys.hand&&Gr(
C,K.ex,K.ey+1,"W")},"drawArm"),b=s((C,K,P)=>{let U=Math.round(K.ex),M=Math.round(K.ey)+1;for(let B=-1;B<=(P?2:1);B++)Gr(C,U+B,M,"K");Gr(C,U,M-1,"K"),Gr(C,U+1,M-1,"K")},"shoe"),S=xm.slice(jd),v=S.map(C=>C.
slice(0,Ud-1)),A=S.map(C=>".".repeat(Ud-1)+C.slice(Ud-1));tl(t,v,h,g+jd);let k=x("b");Wd(t,C=>y(C,k));let w=l[0];Wd(t,C=>{nl(C,n-2,i,w.kx,w.ky,"W"),nl(C,w.kx,w.ky,w.ex,w.ey,"W")}),b(t,w,!1),tl(t,zR[e.
skirt||"still"],n-6,u),tl(t,wk,n-5+d,p);let E=l[1];if(Wd(t,C=>{nl(C,n+1,i+1,E.kx,E.ky,"W"),nl(C,E.kx,E.ky,E.ex,E.ey,"W")},(C,K,P)=>!(P==="K"&&K<i+1)),b(t,E,!0),tl(t,xm.slice(0,jd),h,g),tl(t,A,h,g+jd),
e.blink)for(let[C,K]of vm.open)Gr(t,h+C,g+K,"W");if(e.eyes==="x"){for(let[C,K]of vm.hurtW)Gr(t,h+C,g+K,"W");for(let[C,K]of vm.hurtK)Gr(t,h+C,g+K,"K")}let N=x("f");return Wd(t,C=>y(C,N)),Ek(t),t.map(C=>C.
join(""))}s(Ak,"ngDraw");var UR=(()=>{let e={},t={f:[4,2],b:[-4,2]};e.idle=[0,0,1,1].map(n=>({legs:t,arms:{f:[8,6],b:[-8,6]},bob:n,lag:n,hair:"still"})),e.blink={...e.idle[0],blink:!0},e.run=[];for(let n=0;n<
8;n++){let r=n/8*Math.PI*2,o=s(i=>[38*Math.sin(i),12+62*Math.max(0,Math.cos(i))*(.6+.4*Math.max(0,Math.sin(i)+.4))],"leg");e.run.push({legs:{f:o(r),b:o(r+Math.PI)},arms:{f:[-18*Math.sin(r),12],b:[10*Math.
sin(r),8]},lean:1,skirt:n%4<2?"sway":"still"})}return e.jumpUp={legs:{f:[62,95],b:[-10,35]},arms:{f:[160,10],b:[-50,30]},lift:3,hair:"still",skirt:"still"},e.jumpTop={legs:{f:[35,60],b:[5,45]},arms:{f:[
115,20],b:[-95,20]},lift:3,hair:"lift",skirt:"lift"},e.fall=[{legs:{f:[18,22],b:[-12,40]},arms:{f:[125,10],b:[-120,10]},lift:2,hair:"lift",skirt:"lift",lag:-1},{legs:{f:[8,34],b:[-4,24]},arms:{f:[135,
10],b:[-130,10]},lift:2,hair:"lift",skirt:"lift",lag:-1}],e.land={legs:{f:[38,78],b:[-34,70]},arms:{f:[40,30],b:[-40,30]},bob:2,lag:3,hair:"still",lean:1},e.skid={legs:{f:[42,4],b:[-8,45]},arms:{f:[70,
30],b:[-30,60]},lean:-1,hair:"lift",skirt:"sway"},e.hurt={legs:{f:[25,30],b:[-25,30]},arms:{f:[150,20],b:[-150,20]},lift:1,lean:-1,eyes:"x",hair:"lift",skirt:"lift"},e.cheer=[{legs:t,arms:{f:[170,0],b:[
-170,0]},hair:"still"},{legs:{f:[10,30],b:[-10,30]},arms:{f:[165,0],b:[-165,0]},lift:2,hair:"lift",skirt:"lift"}],e})();function Ck(){let e={};for(let[t,n]of Object.entries(UR))e[t]=Array.isArray(n)?n.
map(Ak):Ak(n);return e}s(Ck,"ngFrames");var Kk=[["....KKKK....","...KYYYYK...","..KYYYYyyK..",".KYYYYYYyyK.","KYYWYYYYYyyK","KYYWYYyYYyyK","KYYWYYyYYyyK","YYYWYYyYYyyy","YYYWYYyYYyyy","KYYWYYyYYyyK","KYYWYYyYYyyK","KYYWYYYYyyyK",".KYYYYYyyy\
K.","..KYYyyyyK..","...KYYyyK...","....KKKK...."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYWYYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",
"..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."],[".....KK.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....","..\
...Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....Ky.....",".....KK....."],[".....KK.....","....KYYK....","...KYYYyK...","..KYYYYyyK..","..KYW\
YYYyK..","..KYWYYYyK..",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.",".KYYWYYYyyK.","..KYWYYYyK..","..KYWYYyyK..","..KYYYYyyK..","...KYyyyK...","....KYyK....",".....KK....."]],Nk=[".....KK...........",
"..KKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKWWKKKKKKKKKWK.","KKKKWKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.","KKKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.",".KKKKKKKKKKKKKKWK.","..KKKKKKKK\
KKKKKWK.",".....KK..........."],Rk=["........KKK...........","......KKWWWK..........","....KKWWWWWK..........","..KKWWWWWWWK..........",".KWWWWWWWWWKKKK.......","KWWWWWWWWWKYYYYKKK....",".KKWWWWWWYYYY\
YYYYYK...","...KKWWWYYYYYYYYYYYK..",".....KYYYYYYYYYYYYyYK.",".....KYYYYYYYYYYYYYyK.",".....KYYYYYYYYYYYYyyK.",".....KYYYYYYYYYYYyyyK.","......KYyyYYYYYyyyyK..",".......KYyyyyyyyyyK...","........KKKYy\
yyKKK...."],km=["..KKKKKK..",".KKKKKKKK.","KKK....KKK","KKK....KKK",".......KKK","......KKK.","....KKKK..","...KKK....","...KKK....","..........","..........","...KKK....","...KKK....","...KKK...."],Bk=[
"..........................","..........................","..........................",".KKK......................","KRRRK..........KKKKKKKK...","KRRRKKKKKKKKKKKBBBBBBBBK..","KRRRBBBBBBBBBBBBRRBBBBBBK\
.",".KRRBbbbbbbbbbbBRRBbbBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBBB",".KRRBBBBBBBBBBBBRRBBBBBBBK",".KRRBBBBBBBBBBBBRRBBBBBBK.",".KRRBBBBBBBBBBBBRRBBBB\
BBK.","KRRRBBBBBBBBBBwwRRBBBBBBK.","KRRRKKKKKKKKwwwwwwWWWWWK..","KRRRK.....KwwWWwWwwWWWWK..",".KKK......KwWWWwWWwWWWWK..",".........KwwWWWwWWwwWWWK..",".........KwwwwwbwwwwWWWK..","........KWwwWWWwWWw\
wwwwK..",".........KKwwWWwWwwKKKK...","...........KwwwwwwK.......","............KKwwKK........"],Mk=["..KKKK..",".KYYYYK.","KYWYYYyK","KYWYYYyK","KYWYYYyK","KYWYYYyK",".KyyyyK.","..KKKK.."],Am=[".KK.K\
K.","KRRKRRK","KRRRRRK",".KRRRK.","..KRK..","...K..."],Pk=[[".......",".......","...W...","..WWW..","...W...",".......","......."],["...W...","...W...",".......","WW.W.WW",".......","...W...","...W..."],
["W.....W",".......","..W.W..",".......","..W.W..",".......","W.....W"]];var Tk=[["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEEEd\
EEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......","....K.....K...K.......","....KK.....KK.KK......","...............\
......."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEKEE\
EdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".............\
........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEdEK\
EEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K...K.....K......","......KK.KK.....KK....","...........\
..........."],["......................",".....KKKKK.KKK......KK","....KEEEEEKEEEK....K..","...KEEEEEEKEEEEK..K...","..KEEeeEEEKEddEEKKKK..",".KEEeeEEEEKEdEEEEEEEK.","KEEEeEEEEEKEEEEEEEWWEK","KEEEEEEEd\
EKEEEdEEEWKWK","KEEEEEEEEEKEEEEEEEEEEK","KEEEEEEEEEKEEEEEEEEEEK","KEddddddddddddddEEEEK.",".KKKKKKKKKKKKKKKKKKK..",".....K....K....K......",".....K....K....K......",".....KK...KK...KK.....",".........\
............."]],_k=[".......................",".........KKKK..........","...KKKKKKEEEEKKKKKK....",".KKEEEEEEEEEEEEEEEEKK..","KEEEEEeeeEEEEEEEEEEEEK.","KEdddddddddddddddddddK.","KEEEEEEEEEEEEEEEEEEEEK\
.","KEEEEEEEEEEEEEEEEEEEEK."],Ik=[["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSSSS\
SSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...",".....KFK......KFK.....",".....KKK......\
KKK.....","......................"],["....K...K...K...K.....","...KPK.KPK.KPK.KPK....","..KPPPKPPPKPPPKPPPK...","..KPPPKPPPKPPPKPPPK...",".KPPPPSSSSSSSSPPPPPK..","..KKSSSSSSSSSSSSKKK...","..KSSssSSSSS\
SSSSFFFKK.",".KSSSsSSSSSSSSSFFFKFFK",".KSSSSSSSSSSSSFFFFKKFK","KSSSSSSSSSSSSSFFFFFFFK",".KSSSSSSSSSSSSSFFFFFK.",".KSSSSSSSSSSSSSSFFFK..","..KKKKKKKKKKKKKKKKK...","......KFK....KFK......","......KKK...\
.KKK......","......................"]],Dk=[["....................","....................",".......KKKKKK.......",".....KKGGGGGGKK.....","...KKGGGGGGGGGGKK...","..KGGGWWGGGGGGGGGK..",".KGGGGWGGGGGGGGGG\
GK.",".KGGGGGGGGGGGGGGGGK.","KGGGGGGGGGWGGGWGgGGK","KGGGGGGGGGKGGGKGggGK",".KGGGGGGGGGGKGGgggK.",".KGGgGGGGGGGGGgggGK.","..KGGgggGGGggggggK..","...KKGgggggggggKK...",".....KKGGgggGKK.....",".......KKK\
KKK......."],["....................","....................","....................","....................","....................",".......KKKKKK.......","...KKKKGGGGGGKKKK...","..KGGGGGGGGGGGGGGK..",".\
KGGGGWWGGGGGGGGGGK.","KGGGGGWGGGGGGGGGGGGK","GGGGGGGGGGWGGGWGGgGG","KGGGGGGGGGKGGGKGgggK","KGGggggGGGGGKgggggGK",".KKGgggggggggggggKK.","...KKKGGggggggKKK...","......KKKKKKKK......"],[".......KKKKKK..\
.....",".....KKGGGGGGKK.....","....KGWWGGGGGGGK....","...KGGWGGGGGGGGGK...","...KGGGGGGGGGGGGK...","...KGGGGGGGGGGgGK...","..KGGGGGGGWGGGWGGK..","..KGGGGGGGKGGGKgGK..","..KGGGGGGGGGGGggGK..","..KGGGGG\
GGGGGGggGK..","...KGGGGGGGGGgggK...","...KGGgGGGGGgggGK...","....KGGggggggggK....",".....KGGgggggGK.....","......KKKGGKKK......",".........KK........."]],Ok=["....................","..................\
..","....KKKKKKKKKKKK....",".KKKGGGGGGGGGGGGKKK.","KGGGGGGGGGGGGGGGGGGK","GGGGGGGGGGGGGGGGGGGG","KGGGGGGGGGGGGGGGGGGK",".KKKGGGGGGGGGGGGKKK."],Gk=[["..KK.....K...K....KK..",".KBBKKK.KBK.KBKKKKBBK.","K\
BKBBBBKKBK.KBKBBBBKBK",".KBBBBBBKBKKKBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKBBBWBWBBKK.....","......KBBBBBBBBK......",".......KBBBBBBK.......",".......KBBWBWBK.......",".\
.......KBBBBK........",".........KKKK.........","......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.",
"KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..","...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........",
"......................","......................"],[".........K...K........","........KBK.KBK.......","........KBK.KBK.......","........KBKKKBK.......","........KBBBBK........",".......KBBBBBBK.......",
".....KKKBBWBWBKKK.....","...KKBBBBBBBBBBBBKK...","..KBKBBBBBBBBBBBBKBK..",".KBBBBBBBBWBWBBBBBBBK.","KBKBBBKKKBBBBKKKBBBKBK","KBBBKK...KKKK...KKBBBK","KBKK..............KKBK",".K..................K."],
[".........K...K........","........KBK.KBK.......","........KBK.KBK.......",".KK.....KBKKKBK....KK.","KBBKKKKKKBBBBKKKKKKBBK","KBKBBBBBBBBBBBBBBBBKBK",".KBBBBBBBBWBWBBBBBBBK.","..KBKBBBBBBBBBBBBKBK..",
"...KKBBBBBBBBBBBBKK...",".....KKKBBWBWBKKK.....","........KBBBBK........",".........KKKK.........","......................","......................"]];function zr(e,t){let n=document.createElement("canvas");return n.width=e,n.height=t,n}s(zr,"canvas");function Fr(e,t){let n=zr(e[0].length,e.length),r=n.getContext("2d");return e.forEach((o,i)=>{for(let l=0;l<
o.length;l++){let c=o[l];c!=="."&&t[c]&&(r.fillStyle=t[c],r.fillRect(l,i,1,1))}}),n}s(Fr,"sprite");function jR(e,t){let n=e.getContext("2d"),r=n.getImageData(0,0,e.width,e.height),o=e.width,i=e.height,
l=s((d,u)=>d>=0&&u>=0&&d<o&&u<i&&r.data[(u*o+d)*4+3]>0,"on"),c=[];for(let d=0;d<i;d++)for(let u=0;u<o;u++)!l(u,d)&&(l(u-1,d)||l(u+1,d)||l(u,d-1)||l(u,d+1))&&c.push([u,d]);n.fillStyle=t;for(let[d,u]of c)
n.fillRect(d,u,1,1);return e}s(jR,"outlined");function Lr(e,t){let n=Fr(e,t);return[n,Lk(n)]}s(Lr,"pair");function Lk(e){let t=zr(e.width,e.height),n=t.getContext("2d");return n.translate(e.width,0),n.
scale(-1,1),n.drawImage(e,0,0),t}s(Lk,"flipped");var qR=Ck();function Fk(e){let t=zd[e],n=s((i,l)=>{let c=i[0].length+2,d=Fr([".".repeat(c),...i.map(u=>"."+u+"."),".".repeat(c)],l);return t.girlLine&&
jR(d,t.girlLine),[d,Lk(d)]},"pairO"),r=s(i=>Object.fromEntries(Object.entries(qR).map(([l,c])=>[l,Array.isArray(c[0])?c.map(d=>n(d,i)):n(c,i)])),"set"),o=r(t.girl);return o.inv=r({K:"#ffffff",W:"#0000\
00"}),{girl:o,bug:Tk.map(i=>Lr(i,t.bug)),bugFlat:Lr(_k,t.bug),spiny:Ik.map(i=>Lr(i,t.spiny)),blob:Dk.map(i=>Lr(i,t.blob)),blobFlat:Lr(Ok,t.blob),bat:Gk.map(i=>Lr(i,t.bat)),bullet:Lr(Nk,t.bullet),cannon:Lr(
Bk,t.cannon),coin:Kk.map(i=>Fr(i,t.coin)),coinHud:Fr(Mk,t.coin),wing:Lr(Rk,t.wing),heart:Fr(Am,{K:t.hud[0],R:t.hud[2]}),heartOff:Fr(Am,{K:t.hud[0],R:t.hud[4]}),spark:Pk.map(i=>Fr(i,{W:t.spark})),q:Fr(
km,{K:t.block[3]}),qHi:Fr(km,{K:t.block[2]})}}s(Fk,"makeSprites");var WR={0:"01110 10001 10011 10101 11001 10001 01110",1:"00100 01100 00100 00100 00100 00100 01110",2:"01110 10001 00001 00010 00100 01000 11111",3:"11110 00001 00001 01110 00001 00001 11110",4:"00010\
 00110 01010 10010 11111 00010 00010",5:"11111 10000 11110 00001 00001 10001 01110",6:"00110 01000 10000 11110 10001 10001 01110",7:"11111 00001 00010 00100 01000 01000 01000",8:"01110 10001 10001 011\
10 10001 10001 01110",9:"01110 10001 10001 01111 00001 00010 01100",A:"01110 10001 10001 11111 10001 10001 10001",C:"01110 10001 10000 10000 10000 10001 01110",D:"11110 10001 10001 10001 10001 10001 1\
1110",E:"11111 10000 10000 11110 10000 10000 11111",L:"10000 10000 10000 10000 10000 10000 11111",M:"10001 11011 10101 10101 10001 10001 10001",O:"01110 10001 10001 10001 10001 10001 01110",P:"11110 1\
0001 10001 11110 10000 10000 10000",R:"11110 10001 10001 11110 10100 10010 10001",S:"01111 10000 10000 01110 00001 00001 11110",W:"10001 10001 10001 10101 10101 10101 01010",Y:"10001 10001 01010 00100\
 00100 00100 00100",x:"00000 00000 10001 01010 00100 01010 10001","-":"00000 00000 00000 11111 00000 00000 00000"},$R={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"\
101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111"},rl=new Map;function zk(e,t){return rl.has(e)||(rl.size>300&&rl.clear(),rl.set(e,t())),
rl.get(e)}s(zk,"remember");function $d(e,t){return zk(`t|${e}|${t}`,()=>{let n=zr(e.length*6,7),r=n.getContext("2d");return r.fillStyle=t,[...e].forEach((o,i)=>{(WR[o]?.split(" ")||[]).forEach((c,d)=>{
for(let u=0;u<5;u++)c[u]==="1"&&r.fillRect(i*6+u,d,1,1)})}),n})}s($d,"pixelText");function Uk(e,t){return zk(`s|${e}|${t}`,()=>{let n=zr(e.length*4+2,7),r=n.getContext("2d");for(let o=0;o<e.length;o++){
let i=$R[e[o]];if(i)for(let l=0;l<15;l++){if(i[l]!=="1")continue;let c=o*4+l%3+1,d=Math.floor(l/3)+1;r.fillStyle="#000",r.fillRect(c+1,d+1,1,1),r.fillStyle=t,r.fillRect(c,d,1,1)}}return n})}s(Uk,"smal\
lText");function jk(e,t){let n=e.p,r=e.W,o=e.H-10,i=e.spr;t.fillStyle=n.hud[0],t.fillRect(0,o,r,10),t.fillStyle=n.hud[4],t.fillRect(0,o,r,1);let l=6;for(let g=0;g<3;g++)t.drawImage(g<e.hearts?i.heart:
i.heartOff,l,o+2),l+=9;l+=6,t.drawImage(i.coinHud,l,o+1),l+=10;let c=$d("x"+String(e.coinsGot%100).padStart(2,"0"),n.hud[3]);t.drawImage(c,l,o+2),l+=c.width+6;let d=$d("SCORE "+String(e.score%1e6).padStart(
6,"0"),n.hud[1]),u=$d("DEMO PLAY",n.hud[3]),p=$d("WORLD 1-1",n.hud[1]),f=r-6-u.width;e.frame%70<48&&t.drawImage(u,f,o+2);let h=Math.round(r/2-d.width/2);h>l+8&&h+d.width<f-8&&t.drawImage(d,h,o+2),r>420&&
l+14+p.width<h-12&&t.drawImage(p,l+14,o+2)}s(jk,"drawHud");var HR=s(e=>[parseInt(e.slice(1,3),16),parseInt(e.slice(3,5),16),parseInt(e.slice(5,7),16)],"hexRgb"),YR=[[3,3],[20,3],[3,20],[20,20]],VR=[[4,4],[19,4],[4,19],[19,19]],QR=[0,0,1,2,3],JR=[-6,-2,2,6],XR=[
[3,4],[13,3],[20,10],[7,13],[16,18],[4,20],[10,8],[20,21],[12,22]],qk={attach(e,t){this.cv=e,this.ctx=e.getContext("2d"),this.setPalette(t)},setPalette(e){this.palName=e,this.p=zd[e],this.spr=Fk(e);for(let t of this.
clouds||[])t.c=null;this.L&&this.cv&&this.prerender()},cloudCanvas(e){let{w:t,h:n,circles:r}=e,o=zr(t,n+2),i=o.getContext("2d");for(let l=0;l<n+2;l++)for(let c=0;c<t;c++){if(!(r.some(p=>(c-p.cx)**2+(l-
p.cy)**2<=p.r*p.r)&&l<=n))continue;let u=!r.some(p=>(c-p.cx)**2+(l-2-p.cy)**2<=p.r*p.r);i.fillStyle=u||l>n-3?this.p.cloud[1]:this.p.cloud[0],i.fillRect(c,l,1,1)}return o},prerender(){let e=this.L,t=this.
p,n=this.W,r=this.H;this.cv.width=n,this.cv.height=r;let o=this.bg=zr(n,r),i=o.getContext("2d");{let h=t.sky.length,g=i.createImageData(n,r),x=t.sky.map(HR);for(let y=0;y<r;y++){let b=y/r*h,S=Math.min(
h-1,Math.floor(b)),v=b-S;for(let A=0;A<n;A++){let k=S;S<h-1&&v>.78&&(k=(A+y)%2===0?S+1:S),S<h-1&&v>.9&&(k=S+1-((A+y*3)%4===0?1:0));let w=(y*n+A)*4,E=x[k];g.data[w]=E[0],g.data[w+1]=E[1],g.data[w+2]=E[2],
g.data[w+3]=255}}if(i.putImageData(g,0,0),t.dither)for(let y=0;y<r*.6;y+=4)for(let b=y/4%2*2;b<n;b+=4)i.fillStyle=t.dither,i.fillRect(b,y,1,1);if(t.moon){let y=Math.round(n*.84),b=Math.round(Math.min(
40,r*.14));i.fillStyle=t.moon;for(let S=-9;S<=9;S++)for(let v=-9;v<=9;v++)v*v+S*S<=81&&(v+4)**2+(S-2)**2>40&&i.fillRect(y+v,b+S,1,1)}}this.stars=[];let l=[];if(t.stars){let h=Math.round(n*r/1500);for(let g=0;g<
h;g++){let x=this.rng(),y={x:Math.floor(this.rng()*n),y:Math.floor(this.rng()*r*.6),lvl:x<.7?0:1,tw:this.rng()<.12,per:420+Math.floor(this.rng()*480),ph:Math.floor(this.rng()*900),glint:x>.96};y.tw?this.
stars.push(y):l.push(y)}}let c=e.groundY,d=s((h,g,x,y,b,S)=>{i.fillStyle=S;for(let v=0;v<n;v++){let A=Math.round(g+h*(.5+.5*Math.sin(v*x+b))+h*.35*Math.sin(v*y+b*2));i.fillRect(v,c-A,1,A)}},"hill");if(d(
Math.min(40,r*.16),18,.017,.053,1.3,t.hill[0]),d(Math.min(22,r*.09),6,.031,.081,4.1,t.hill[1]),l.length){let h=t.sky[Math.min(t.sky.length-1,1)];for(let g of l)i.fillStyle=g.lvl?t.cloud[1]:h,i.fillRect(
g.x,g.y,1,1)}let u=this.tiles=zr(n,r),p=u.getContext("2d"),f=s(h=>h===1||h===2||h===3||h===4||h===6||h===7||h===8,"isSolidTop");for(let h of e.decos)h.type==="tree"&&this.drawTree(p,h.x,h.y);for(let h=0;h<
e.rows;h++)for(let g=0;g<e.cols;g++){let x=e.at(g,h),y=g*24,b=e.oy+h*24;x===1?this.drawGround(p,y,b,!f(e.at(g,h-1)),e.at(g-1,h)===0,e.at(g+1,h)===0):x===2?this.drawDirt(p,y,b,e.at(g-1,h)===0,e.at(g+1,
h)===0,h<e.gTop&&e.at(g,h+1)===0):x===3?this.drawBrick(p,y,b):x===5?this.drawLedge(p,y,b,e.at(g-1,h)!==5,e.at(g+1,h)!==5):x===8&&this.drawStone(p,y,b)}for(let h of e.pipes)this.drawPipe(p,h.x,h.y,h.h);
for(let h of e.cannons)this.drawCannon(p,h.x,h.y,h.dir);e.flag&&this.drawPole(p,e.flag);for(let h of e.decos)h.type==="bush"&&this.drawBush(p,h.x,h.y)},render(){let e=this.ctx,t=this.L,n=this.p,r=this.
spr,o=this.frame;e.imageSmoothingEnabled=!1,e.drawImage(this.bg,0,0);let i=n.sky[Math.min(n.sky.length-1,1)];for(let c of this.stars){let d=(o+c.ph)%c.per,u=d<48;e.fillStyle=u?d>16&&d<32?"#ffffff":n.cloud[0]:
c.lvl?n.cloud[1]:i,e.fillRect(c.x,c.y,1,1),u&&c.glint&&d>20&&d<28&&(e.fillStyle=n.cloud[1],e.fillRect(c.x-1,c.y,1,1),e.fillRect(c.x+1,c.y,1,1),e.fillRect(c.x,c.y-1,1,1),e.fillRect(c.x,c.y+1,1,1))}for(let c of this.
clouds)e.drawImage(c.c||(c.c=this.cloudCanvas(c)),Math.round(c.x),Math.round(c.y));for(let c of this.enemies)(c.state==="emerge"||c.state==="leave")&&this.drawEnemy(e,c);if(e.drawImage(this.tiles,0,0),
t.flag){let c=t.flag.x+2,d=t.flag.y-t.flag.h+2;for(let u=0;u<24;u++){let p=Math.round(Math.sin(o*.12-u*.5)*1.5*(u/18));this.px(e,u<1?n.hud[0]:n.block[0],c+u,d+p,1,18-Math.floor(u/2)),this.px(e,n.hud[0],
c+u,d+p+18-Math.floor(u/2),1,1),this.px(e,n.hud[0],c+u,d+p-1,1,1)}e.drawImage(this.spr.q,c+5,d+2)}for(let c of t.movers){this.drawLedgeLive(e,Math.round(c.x),c.y,c.w),e.fillStyle=n.ledge[2];for(let d=c.
x0;d<c.x1+c.w;d+=6)e.fillRect(Math.round(d),c.y+12,2,1)}for(let c of t.blocks){let d=c.y-(c.bump>0?Math.round(Math.sin((8-c.bump)/8*Math.PI)*4):0);if(c.active){this.px(e,n.block[3],c.x,d,24,24),this.px(
e,n.block[0],c.x+1,d+1,22,22),this.px(e,n.block[2],c.x+1,d+1,22,1),this.px(e,n.block[2],c.x+1,d+1,1,22),this.px(e,n.block[1],c.x+1,d+24-2,22,1),this.px(e,n.block[1],c.x+24-2,d+1,1,22);for(let[p,f]of YR)
this.px(e,n.block[3],c.x+p,d+f,1,1);let u=(o>>4)%6===0;e.drawImage(u?r.qHi:r.q,c.x+7,d+5)}else{this.px(e,n.used[1],c.x,d,24,24),this.px(e,n.used[0],c.x+1,d+1,22,22);for(let[u,p]of VR)this.px(e,n.used[1],
c.x+u,d+p,2,2)}}for(let c of t.pits){let d=c.c0*24,u=(c.c1-c.c0+1)*24,p=t.groundY+14;this.px(e,n.water[0],d,p,u,this.H-p);for(let f=0;f<u;f++)(f+(o>>3))%6<2&&this.px(e,n.water[1],d+f,p,1,1);for(let f=0;f<
u;f+=1)(f*3+(o>>4))%11===0&&this.px(e,n.water[1],d+f,p+4,2,1)}for(let c of t.decos)if(c.type==="flower"){let d=o+c.ph>>5&1;this.px(e,n.deco[1],c.x+4,c.y-6,1,6),this.px(e,n.deco[1],c.x+5,c.y-3,2,1),this.
px(e,n.deco[2],c.x+2+d,c.y-10,5,4),this.px(e,n.deco[2],c.x+3+d,c.y-11,3,6),this.px(e,n.deco[3],c.x+4+d,c.y-9,1,2)}for(let c of this.items){let d=o>>3&1;e.drawImage(r.wing[0],Math.round(c.x),Math.round(
c.y)-d)}for(let c of this.coins){if(!c.on||c.loose&&c.life<120&&o&4)continue;let d=QR[(o+(c.x*7+c.y*3)>>3)%5];e.drawImage(r.coin[d],Math.round(c.x),Math.round(c.y))}for(let c of this.enemies)c.state===
"emerge"||c.state==="leave"||this.drawEnemy(e,c);for(let c of this.bats){if(c.dead)continue;let d=c.baseY+Math.sin(c.t*.045)*20;e.drawImage(r.bat[(c.t>>3)%4][c.vx>0?0:1],Math.round(c.x),Math.round(d))}
for(let c of this.bullets)e.drawImage(r.bullet[c.vx<0?0:1],Math.round(c.x),Math.round(c.y));let l=this.girl;if(this.arriving){let c=l.x+10/2;for(let d=0;d<5;d++){let u=Math.PI*(.12+.76*d/4);e.drawImage(
r.coin[((o>>3)+d)%r.coin.length],Math.round(c+42*Math.cos(u)-6),Math.round(l.y-10-22*Math.sin(u)))}e.fillStyle=n.hud[0],e.fillRect(Math.round(c-18),Math.round(l.y+28+2),36,2)}if(!(l.inv>0&&o&4&&l.power<=
0)){let d=l.stun>0||l.power>0&&(o>>2)%2?r.girl.inv:r.girl,u;this.arriving?u=d.cheer[o>>4&1]:l.stun>0?u=d.hurt:l.ground?l.cheerT>0?u=d.cheer[l.cheerT>>3&1]:l.landT>0?u=d.land:l.skidT>0&&l.vx!==0?u=d.skid:
l.vx!==0?u=d.run[Math.floor((l.dist||0)/3)%8]:u=l.blinkT<8?d.blink:d.idle[(o>>4)%4]:u=l.vy<-1.6?d.jumpUp:l.vy<.9?d.jumpTop:d.fall[o>>3&1];let p=l.spin>0&&!l.ground&&(l.spin>>2)%2?-l.face:l.face;l.spin>
0&&!l.stun&&!l.ground&&(u=d.jumpTop);let f=u[p>0?0:1];e.drawImage(f,Math.round(l.x+10/2-f.width/2),Math.round(l.y+28-f.height+1))}for(let c of this.parts)if(!(c.t<0)){if(c.type==="spark")e.drawImage(r.
spark[Math.min(2,Math.floor(c.t/6))],Math.round(c.x),Math.round(c.y));else if(c.type==="text")e.drawImage(Uk(c.s,n.hud[1]),Math.round(c.x),Math.round(c.y));else if(c.type==="dust"){e.fillStyle=n.cloud[0];
let d=c.t<7?2:1;e.fillRect(Math.round(c.x),Math.round(c.y)-d,d,d)}else if(c.type==="coinpop")e.drawImage(r.coin[(c.t>>2)%4],Math.round(c.x),Math.round(c.y));else if(c.type==="splash"){e.fillStyle=n.water[1];
for(let d of JR)e.fillRect(Math.round(c.x+d*c.t*.15),Math.round(c.y-10*Math.sin(c.t/c.life*Math.PI)*(1-Math.abs(d)/10)),1,2)}}this.arriving||jk(this,e)},px(e,t,n,r,o=1,i=1){e.fillStyle=t,e.fillRect(n,
r,o,i)},drawGround(e,t,n,r,o,i){let l=this.p;if(this.drawDirt(e,t,n,o,i),!!r){this.px(e,l.grass[0],t,n,24,1),this.px(e,l.grass[1],t,n+1,24,3);for(let c=0;c<24;c++){let d=(c*7+t)%5<2?1:0;this.px(e,l.grass[1],
t+c,n+4,1,d+1),this.px(e,l.grass[2],t+c,n+5+d,1,1)}for(let c=1;c<24;c+=4)this.px(e,l.grass[0],t+c,n+2,1,1);o&&this.px(e,l.grass[2],t,n,1,6),i&&this.px(e,l.grass[2],t+24-1,n,1,6)}},drawDirt(e,t,n,r,o,i){
let l=this.p;if(this.px(e,l.dirt[0],t,n,24,24),i){this.px(e,l.dirt[2],t,n+24-2,24,2);for(let c=1;c<24;c+=3)this.px(e,l.dirt[2],t+c,n+24,1,1+c%2)}for(let[c,d]of XR)this.px(e,l.dirt[1],t+c,n+d,2,1),this.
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
t,n+2,r,1),this.px(e,o.ledge[2],t,n+7,r,1),this.px(e,o.ledge[2],t,n,1,8),this.px(e,o.ledge[2],t+r-1,n,1,8);for(let i=4;i<r-2;i+=8)this.px(e,o.ledge[2],t+i,n+4,2,2)}};var ol=class{static{s(this,"World")}constructor(t=1){this.seed=t,this.frame=0,this.score=0,this.coinsGot=0,this.hearts=3,this.rng=Gd(t*7+1),this.stats={hits:{},falls:0,unsticks:0,waves:0,waves90:0}}build(t,n,r={}){
this.W=t,this.H=n,this.L=bk(t,n,this.seed,r);let o=this.L;this.coins=o.coinSpots.map(u=>({x:u.x,y:u.y,w:12,h:16,on:!0,t:0,loose:!1,arc:u.arc||null}));for(let u of o.arcs)u.live=this.coins.filter(p=>p.
arc===u);this.lastCoin=this.frame,this.enemies=[],this.bats=[],this.bullets=[],this.items=[],this.parts=[];let i=Math.max(1,Math.min(3,Math.round(t/320)));for(let u=0;u<i;u++)this.bats.push({x:this.rng()*
t,baseY:30+this.rng()*Math.max(20,n*.5),vx:(this.rng()<.5?-1:1)*(.5+this.rng()*.3),t:this.rng()*400,w:20,h:12,dead:0,out:0});this.clouds=[];let l=Math.max(3,Math.round(t/90));for(let u=0;u<l;u++)this.
clouds.push(this.makeCloud(this.rng()*t,12+this.rng()*n*.45,.04+this.rng()*.08));let c=o.surfaces.filter(u=>Math.abs(u.y-o.groundY)<1).sort((u,p)=>p.x1-p.x0-(u.x1-u.x0))[0]||o.surfaces[0];this.spawnSurface=
c;let d=xs(o,c.id).dist;for(let u of this.coins){if(u.arc){u.counts=d.has(u.arc.from);continue}let p=this.surfaceUnder(u);u.counts=!!p&&d.has(p.id)}this.girl=null,this.respawn()}makeCloud(t,n,r){let o=this.
rng,i=26+Math.floor(o()*26),l=10+Math.floor(o()*6),c=[];for(let d=0;d<4;d++)c.push({cx:6+o()*(i-12),cy:l-4-o()*(l-8),r:4+o()*(l*.55)});return c.push({cx:i/2,cy:l-5,r:l*.5}),{x:t,y:n,vx:r,circles:c,w:i,
h:l,c:null}}surfaceUnder(t){let n=null;for(let r of this.L.surfaces)t.x+6>=r.x0-2&&t.x+6<=r.x1+2&&r.y>=t.y+16&&r.y-t.y-16<=70&&(!n||r.y<n.y)&&(n=r);return n}coinsLeft(){let t=0,n=0;for(let r of this.coins)
!r.loose&&r.counts&&(n++,r.on&&t++);return{n:t,all:n}}coinWave(){let t=0;for(let n of this.coins)!n.loose&&!n.on&&(n.on=!1,n.t=8+t++%40*3,n.pending=!0,n.skipUntil=0);for(let n of this.L.blocks)n.active=
!0,n.skipUntil=0;this.stats.waves++,this.lastCoin=this.frame}respawn(){let t=this.spawnSurface;this.girl={seen:this.girl&&this.girl.seen||new Map,x:(t.l+t.r)/2-10/2,y:t.y-28,w:10,h:28,vx:0,vy:0,face:1,
ground:null,inv:90,stun:0,power:0,exec:null,goal:null,goalT:0,wait:0,anim:0,alive:!0,through:0,idle:0}}arrive(){Object.assign(this.girl,{x:(this.W-10)/2,y:this.H*.48-28,vx:0,vy:0,ground:null,inv:0,stun:0,
spin:0,exec:null,goal:null,face:1})}step(){if(this.frame++,this.arriving)return;let t=this.L;for(let o of t.movers){let i=o.x+o.vx;(i<o.x0||i>o.x1)&&(o.vx=-o.vx),o.dx=o.vx,o.x+=o.vx}for(let o of this.
clouds)o.x+=o.vx,o.x>this.W+4&&(o.x=-o.w-4);this.updateGirl(),this.updateEnemies(),this.updateItems();for(let o of t.blocks)o.bump>0&&o.bump--;let n=!1;for(let o of this.coins){if(!o.on){o.loose?n=!0:
o.pending&&--o.t<=0&&(o.on=!0,o.pending=!1,this.sparkle(o.x+2,o.y+4));continue}o.loose&&(o.rest||(Xt(t,o,!1).ground&&(o.rest=!0,o.vx=0),o.vx*=.96),(--o.life<=0||o.y>this.H)&&(o.on=!1,n=!0))}n&&(this.coins=
this.coins.filter(o=>o.on||!o.loose));let r=0;for(let o=0;o<this.parts.length;o++){let i=this.parts[o];i.t++,i.x+=i.vx||0,i.y+=i.vy||0,i.g&&(i.vy+=i.g),i.t<i.life&&(this.parts[r++]=i)}this.parts.length=
r}};Object.assign(ol.prototype,xk,yk,qk);var Wk={id:"platformer",css:[ok],start({host:e,layer:t,env:n}){if(typeof CanvasRenderingContext2D!="function")return()=>{};let r=t.ownerDocument.createElement("canvas");t.append(r);let o=lk({host:e,canvasEl:r,
makeWorld:s(i=>new ol(i),"makeWorld"),env:n,seed:1+Math.floor(Math.random()*1e6)});return()=>{o(),r.remove()}}};var Hd=[Wk];var $k=`@container (max-width: 1000px){.cs-empty{grid-template-columns:1fr}.cs-empty>.cs-art{display:none}}@container (max-width: 900px){.cs-top{gap:16px}.cs-seg button{padding:7px 11px}.cs-top-end{wi\
dth:auto}
.cs-top-end .cs-lbl{display:none}}@container (max-width: 700px){.cs-rp-bar{flex-wrap:nowrap;gap:2px;overflow-x:auto;scrollbar-width:none}}@container (max-width: 600px){.cs-brand{display:none}.cs-top{g\
ap:8px;
grid-template-columns:auto minmax(0,1fr) auto;padding-left:12px;padding-right:8px}.cs-seg button{flex:1 0 auto;gap:5px;justify-content:center;letter-spacing:.06em;padding:7px 8px}}@container (max-widt\
h:
560px){.cs-rp-bar .cs-lbl{display:none}.cs-rp-focus{padding:0 6px}}@container (max-width: 760px){.cs-page-head{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.cs-lem .run,.cs-reload \
.dot{
animation:none!important}.cs-cart{transition:none}}`;var Hk=`.cs-watch{align-items:center;animation:cs-watch-in .2s ease-out .3s backwards;background:var(--ui-bg-quaternary);color:var(--ui-text-secondary);display:flex;gap:12px;padding:11px 14px}.cs-watc\
h.quiet{
background:transparent;color:var(--ui-text-tertiary);font-size:12px;gap:8px;padding:0}.cs-lem{flex:none;height:18px;width:34px}.cs-watch.quiet .cs-lem{height:12px;width:24px}.cs-lem path{fill:none}.cs\
-lem
.track{stroke:var(--ui-stroke-tertiary);stroke-width:.07}.cs-lem .run{animation:cs-lem 1.4s linear infinite;stroke:var(--ui-accent);stroke-dasharray:18 82;stroke-linecap:round;stroke-width:.11}@keyfra\
mes cs-watch-in{from{
opacity:0}}@keyframes cs-lem{to{stroke-dashoffset:-100}}`;var Yk=`.cs-opt-gear{align-items:center;appearance:none;background:transparent;border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text-tertiary);cursor:pointer;display:inlin\
e-flex;font:700
10.5px/1 ${Q};gap:8px;height:28px;letter-spacing:.12em;padding:0 12px;text-transform:uppercase}.cs-opt-gear:hover{background:var(--ui-bg-quaternary);color:var(--ui-text-primary)}.cs-opt-gear:focus-vis\
ible{
outline:2px solid var(--ui-accent);outline-offset:2px}.cs-opt-gear[aria-pressed=true]{background:var(--ui-accent);box-shadow:none;color:var(--ui-bg-editor)}.cs-opt{-webkit-backdrop-filter:blur(3px);ba\
ckdrop-filter:blur(3px);
background:color-mix(in srgb,black 38%,transparent);height:calc(100cqh - 100%);inset:100% 0 auto;overflow-y:auto;overscroll-behavior:contain;padding:34px 0;position:absolute}.cs-opt-box{background:col\
or-mix(in
srgb,var(--ui-bg-editor) 94%,transparent);box-shadow:inset 0 0 0 3px var(--ui-accent),0 0 0 4px color-mix(in srgb,var(--ui-bg-editor) 70%,transparent);margin:0 auto;max-width:820px;outline:none;paddin\
g:30px
40px;position:relative;width:calc(100% - 48px)}.cs-opt-box h2{color:var(--ui-text-primary);font:700 40px/1 ${$e};margin:0 0 6px;text-align:center;text-transform:uppercase}.cs-opt-box h2 em{color:var(-\
-ui-text-tertiary);
font-style:normal}.cs-opt-tabs{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;margin:18px 0 24px}.cs-opt-tabs button{appearance:none;background:none;border:0;color:var(--ui-text-tertiary)\
;
cursor:pointer;font:700 15px/1 ${$e};padding:0;text-transform:uppercase}.cs-opt-tabs button:hover{color:var(--ui-text-primary)}.cs-opt-tabs button[aria-selected=true]{color:var(--ui-accent);text-decor\
ation:underline;
text-underline-offset:6px}.cs-opt-tabs.at button[aria-selected=true]{background:color-mix(in srgb,var(--ui-accent) 14%,transparent);box-shadow:0 0 0 4px color-mix(in srgb,var(--ui-accent) 14%,transpar\
ent)}
.cs-opt-body{display:grid;gap:28px;grid-template-columns:minmax(0,1fr)}.cs-opt-body.aside{grid-template-columns:minmax(0,1fr) 190px}.cs-opt-gap{height:14px}.cs-opt-list{max-height:calc(41px * 12);min-\
height:41px;
overflow-y:auto;overscroll-behavior:contain;position:relative;scroll-snap-type:y mandatory}.cs-opt-list>.cs-opt-row{scroll-snap-align:start}.cs-opt-row{--cs-opt-mark: 26px;align-items:center;cursor:po\
inter;
display:grid;font:700 19px/1 ${$e};grid-template-columns:var(--cs-opt-mark) minmax(0,1fr) minmax(0,max-content);height:41px;padding:0 6px;text-transform:uppercase;white-space:nowrap}.cs-opt-row.pick{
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
padding:32px 40px;text-align:center;width:min(440px,calc(100% - 32px))}.cs-opt-dlg h3{color:var(--ui-text-primary);font:700 26px/1 ${$e};margin:0;text-transform:uppercase}.cs-opt-dlg p{color:var(--ui-\
text-secondary);
font:13px/1.5 ${Q};margin:0}.cs-opt-dlg form{display:grid;gap:14px}.cs-opt-dlg input{background:var(--ui-bg-tertiary);border:0;box-shadow:inset 0 0 0 1px var(--ui-stroke-secondary);color:var(--ui-text\
-primary);
font:700 22px/1 ${$e};letter-spacing:.12em;outline:none;padding:12px;text-align:center;text-transform:uppercase;width:100%}.cs-opt-dlg input:focus{box-shadow:inset 0 0 0 1px var(--ui-accent)}.cs-opt-d\
lg
input[type=password]{font:15px/1 ${Q};letter-spacing:normal;text-transform:none}.cs-opt-dlg-acts{display:flex;gap:12px;justify-content:center}.cs-opt-dlg button{appearance:none;background:none;border:\
0;
color:var(--ui-text-primary);cursor:pointer;font:700 19px/1 ${$e};padding:10px 18px;text-transform:uppercase}.cs-opt-dlg button:hover,.cs-opt-dlg button:focus-visible{background:color-mix(in srgb,var(\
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
font-size:15px}.cs-opt-row>span{gap:8px}}`;var Vk=`.cs-studio-scroll,.cs-side{background:var(--ui-bg-editor)}.cs-studio-scroll{position:relative;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}.cs-studio-scroll.cs-opt-lock{overflow-y:hi\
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
cursor:pointer;font:700 18px/.9 ${$e};letter-spacing:.04em;text-transform:uppercase;white-space:nowrap}.cs-brand span{color:var(--ui-accent)}.cs-brand:hover span{text-decoration:underline;text-underli\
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
.cs-tabs button:focus-visible{outline:2px solid var(--ui-accent);outline-offset:2px}.cs-tab-body{display:contents}`;function Qk(e){let t=s(n=>[...n.css??[],...(n.tabs??[]).flatMap(r=>r.css??[])],"chunks");return[cc,Vk,kp,Yk,Hk,...Hd.flatMap(n=>n.css??[]),...e.flatMap(t),$k].join("")}s(Qk,"composeStyles");var ZR=new Set(["id","label","Page","tabs","Badge","pad","BelowPlayer","OverPlayer","css","events","listens","slots","contributes","register","flag"]),eB=new Set(["id","label","Page","css","events","l\
istens","slots","contributes","flag"]),Jk=/^[a-z][a-z0-9-]*$/,tB=/^[a-z][a-z0-9-]*\.[a-zA-Z][a-zA-Z0-9]*$/,Ci=s(e=>typeof e=="function","isFunction");function nB(e,t=nk){let n=[],r=new Set,o={events:new Set,
slots:new Set},i=[];e.forEach((l,c)=>{let d=`page/pages/${l?.id??`<#${c}>`}/index.js`;if(!l||typeof l!="object"){n.push(`page/pages/index.js lists something that is not a page descriptor at position ${c+
1}`);return}(!Jk.test(l.id??"")||r.has(l.id))&&n.push(`${d}: id must be a unique lowercase name, got ${JSON.stringify(l.id)}`);let u=Array.isArray(l.tabs)?l.tabs:[],p=l.flag!=null||!Ci(l.Page)&&u.length>
0&&u.every(h=>h?.flag!=null);c===0&&p&&n.push(`${d}: the first page cannot be hidden (no flag, and its own Page or a tab without a flag): a hidden page falls back to it`),r.add(l.id),i.push(...Xk(l,d,
ZR,n,t,p).map(h=>({...h,owner:l.id}))),!Ci(l.Page)&&!u.length&&n.push(`${d}: give the page a Page component, or tabs`);let f=new Set;for(let h of u){let g=`${d} (tab ${h?.id})`;(!Jk.test(h?.id??"")||f.
has(h.id))&&n.push(`${g}: tab id must be a unique lowercase name within the page`),Ci(h?.Page)||n.push(`${g}: a tab needs a Page component`),f.add(h?.id),i.push(...Xk(h??{},g,eB,n,t,p||h?.flag!=null).
map(x=>({...x,owner:l.id})))}});for(let{kind:l,name:c,where:d,owner:u}of i.filter(p=>p.kind==="events"||p.kind==="slots"))!tB.test(c)||!c.startsWith(`${u}.`)?n.push(`${d}: ${l} "${c}" must be named "${u}\
.<name>" (the owning page's id, a dot, a camelCase name)`):o[l].has(c)&&n.push(`${d}: ${l} "${c}" is declared twice; one page owns each name`),o[l].add(c);for(let{kind:l,name:c,where:d,value:u}of i)l===
"listens"&&!o.events.has(c)?n.push(`${d}: listens to "${c}", which no page declares in events`):l==="listens"&&!Ci(u)?n.push(`${d}: listens["${c}"] must be a function (payload, ctx) => ...`):l==="cont\
ributes"&&!o.slots.has(c)?n.push(`${d}: contributes to "${c}", which no page declares in slots`):l==="contributes"&&!(Array.isArray(u)&&u.length&&u.every(Ci))&&n.push(`${d}: contributes["${c}"] must b\
e a list of components`);return n}s(nB,"pageProblems");function Xk(e,t,n,r,o,i){for(let c of Object.keys(e))n.has(c)||r.push(`${t}: unknown field "${c}" (known: ${[...n].join(", ")})`);(typeof e.label!=
"string"||!e.label)&&r.push(`${t}: label must be the text its nav segment or tab shows`);for(let c of["Badge","BelowPlayer","OverPlayer","register"])e[c]!=null&&!Ci(e[c])&&r.push(`${t}: ${c} must be a\
 function`);if(e.flag!=null&&(typeof e.flag!="string"||!Object.hasOwn(o,e.flag))&&r.push(`${t}: flag ${JSON.stringify(e.flag)} is not in app/flags.js (known: ${Object.keys(o).join(", ")||"none"})`),i)
for(let c of["listens","contributes","register"].filter(d=>e[d]!=null))r.push(`${t}: a page or tab flags can hide cannot have ${c}: it would run for users who cannot see it. FIX: add it when the flag \
ships`);e.css!=null&&!(Array.isArray(e.css)&&e.css.every(c=>typeof c=="string"))&&r.push(`${t}: css must be a list of stylesheet strings`);let l=[];for(let c of["events","slots","listens","contributes"])
for(let[d,u]of Object.entries(e[c]??{}))(c==="events"||c==="slots")&&(typeof u!="string"||!u)&&r.push(`${t}: ${c}["${d}"] needs a one-line description (what it is, the payload or props)`),l.push({kind:c,
name:d,value:u,where:t});return l}s(Xk,"describe");function rB(e,{events:t,slots:n}){let r=nB(e);if(r.length)throw new Error(`the page registry has problems:
  ${r.join(`
  `)}
FIX: see .agents/skills/hermretro-dev-page/references/adding.md#adding-to-the-page`);let o=e.flatMap(i=>[{owner:i.id,item:i},...(i.tabs??[]).map(l=>({owner:i.id,item:l}))]);for(let{owner:i,item:l}of o)
Object.entries(l.events??{}).forEach(([c,d])=>t.declare(c,i,d)),Object.entries(l.slots??{}).forEach(([c,d])=>n.declare(c,i,d));for(let{owner:i,item:l}of o)Object.entries(l.contributes??{}).forEach(([c,
d])=>d.forEach(u=>n.fill(c,u,i)));return{pages:e,listeners:o.flatMap(({owner:i,item:l})=>Object.entries(l.listens??{}).map(([c,d])=>({name:c,fn:d,owner:i}))),registers:e.filter(i=>i.register).map(i=>i.
register)}}s(rB,"wirePages");var Sm=rB(hm,{events:Pi,slots:Zu});jw(Qk(hm));var Zk=Sm.pages,Em=s(e=>Zk.find(t=>t.id===e)??null,"pageById");function eA(e,t=Zk){let n=s(r=>r.flag==null||e.has(r.flag),"sh\
own");return t.filter(n).flatMap(r=>{let o=r.tabs?.filter(n);return!o||o.length===r.tabs.length?[r]:o.length||r.Page?[{...r,tabs:o}]:[]})}s(eA,"visiblePages");var oB=xn();function tA(e){let t=oB(e);for(let n of Sm.
registers)n(e);for(let{name:n,fn:r}of Sm.listeners)t.add(Pi.on(n,o=>{t.active()&&r(o,e)}))}s(tA,"startPages");var Yd=`.cs-rst-page{display:flex;flex-direction:column;gap:8px}.cs-rst-head{color:var(--ui-text-tertiary);font-size:11.5px;font-weight:600;letter-spacing:.06em;margin:8px 0 0;text-transform:uppercase\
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
.cs-rst-cols{grid-template-columns:1fr}.cs-rst-part>:last-child{width:120px}}`;var vs=[{id:"games",label:"Games"},{id:"benchmark",label:"Benchmark"},{id:"history",label:"Build history"},{id:"chats",label:"Studio chats"},{id:"profile",label:"Studio profile"},{id:"settings",label:"\
Plugin settings"},{id:"toolchain",label:"Toolchain & engine"},{id:"logs",label:"Logs & captures"}],sB=["games","benchmark"],Vd=Object.fromEntries(vs.map(e=>[e.id,sB.includes(e.id)?"keep":"delete"])),Rm=s(
e=>vs.filter(t=>t.id!=="benchmark"||e?.benchmark?.bytes>0),"offeredParts");function il(e){return e?.route?.connectionId||z.activeConnectionId?.()||"local"}s(il,"connectionOf");function Bm(){try{return z.
state.profile?.get?.()??null}catch{return null}}s(Bm,"appProfile");var sl="resetDone",Km=["history","logs","games","benchmark","chats","settings","toolchain"],iB=6e5,Nm=s(e=>vs.find(t=>t.id===e)?.label??
e,"label");function nA(e,t={},n=vs){let r={...e},o={};for(let{id:c}of vs)n.some(d=>d.id===c)||(r[c]="keep");for(let[c,d]of Object.entries(t))d&&(r[c]="keep",o[c]=d);let i=s((c,d,u)=>{r[c]==="delete"&&
!o[d]&&(r[d]="delete",o[d]=u)},"takes");i("profile","chats","Deleted with the studio profile"),i("profile","settings","Deleted with the studio profile"),i("profile","history","Deleted with the studio \
profile"),i("games","history","Deleted with Games");let l={};return r.games==="delete"&&r.logs!=="delete"&&!o.logs&&(l.logs="Game captures go with Games"),r.chats==="delete"&&r.history!=="delete"&&!o.
history&&(l.history="Numbered builds go with the chats"),{choices:r,forced:o,notes:l}}s(nA,"settleChoices");function Mm(e){let t=s(n=>e[n]==="delete"&&!(n==="chats"&&e.profile==="delete"),"deleted");return[
{id:"stop",label:"Stopping the studio"},...Km.filter(t).map(n=>({id:n,label:Nm(n)})),...t("profile")?[{id:"profile",label:Nm("profile")}]:[],{id:"update",label:"Updating hermretro"}]}s(Mm,"resetSteps");
async function aB(e,t){if(typeof z.deleteProfile!="function")throw new Error("This Hermes cannot delete a profile from a plugin. Update Hermes, then try again.");await z.deleteProfile(e.route??we),Dh(
t,e.route)}s(aB,"deleteStudioProfile");async function Cm(e,t,n={}){let r=await kn(e,Mh,{part:t,...n},iB);if(!r?.ok)throw Object.assign(new Error(r?.error||`${Nm(t)} could not be deleted.`),{removed:Number(
r?.removed_bytes)||0,partly:!!r?.partly});return Number(r.removed_bytes)||0}s(Cm,"backendPart");function rA(e){let t=Fe(e,sl);return t&&typeof t=="object"?t:null}s(rA,"pendingReset");function Pm(e){Me(
e,sl,null)}s(Pm,"forgetReset");function lB(e,t){return!e.profile||e.profile===t.profile&&e.connectionId===il(t)}s(lB,"sameInstall");async function Tm(e){try{return Qs(await kn(e,Nn,{action:"status"},15e3))}catch{
return Qs(null)}}s(Tm,"installIdle");async function oA({ctx:e,choices:t,here:n,ambient:r,target:o,studio:i,install:l,root:c,version:d,parts:u,owner:p,onStep:f=s(()=>{},"onStep")}){let h=p,g=Mm(t),x=new Set,
y=s(()=>Rm(u).filter(v=>!x.has(v.id)).map(v=>v.label),"kept"),b={deleted:0,kept:y(),failed:null,update:null,from:d,here:n,ambient:r,install:l},S=t.profile==="delete";for(let[v,A]of g.entries()){f(v);try{
if(A.id!=="update"&&!x.has("profile")){let k=await Yt(i);if(k.length)throw new Error(Wn(k,"reset hermretro"))}if(A.id==="stop")await Cm(o,"stop",{parts:g.map(k=>k.id).filter(k=>Km.includes(k))});else if(Km.
includes(A.id))b.deleted+=await Cm(o,A.id);else if(A.id==="profile"){let k=de();await aB(i,p);let w=de();k===p&&p.profile===we&&w.profile==="default"&&w.connectionId===p.connectionId&&w.id===p.id+1&&(h=
w),x.add("profile").add("chats").add("history").add("settings"),b.kept=y(),b.ambient===we&&(b.ambient="default"),l&&await Cm(l,"links")}else if(l){let k={profile:l.profile,connectionId:n},w=$s(e,k),E=Fe(
e,w),N=Fe(e,Ho);if(N&&!lB(N,l))throw new Error("Another hermretro update is unfinished. Finish it on the hermretro page first.");let C=s(K=>Me(e,w,{at:Date.now(),...K,connectionId:il(l),profile:l.profile}),
"mark");Me(e,sl,b),b.update=await ca({install:l,pending:E,version:d,root:c,owner:h,studio:!S&&i?{...i,owner:h}:null,busy:s(()=>Yt(S?null:i),"busy"),confirmInstallIdle:s(()=>Tm(S?l:i??l),"confirmInstal\
lIdle"),mark:C,refused:s(()=>Me(e,w,null),"refused"),remember:s(K=>{An(e,k,{...K,root:c,from:d})&&Me(e,w,null),Me(e,sl,{...b,update:{kind:"updated",restart:K.restart}})},"remember")}),b.update.kind===
"partial"&&C({...Fe(e,w),error:b.update.error??null})}}catch(k){b.failed={step:A.label,error:String(k?.message??k)},b.deleted+=k?.removed??0,k?.partly&&(x.add(A.id),b.kept=y());break}A.id!=="stop"&&A.
id!=="update"&&(x.add(A.id),b.kept=y())}return b.update&&Me(e,sl,b),b}s(oA,"runReset");var _m=[{id:"keep",label:"Keep"},{id:"delete",label:"Delete"}],iA="reset",Qd=s(e=>e.typed.trim().toLowerCase()===iA,"typedReset");function cB(e,t){let n=t[e]??{},r=n.bytes>0?Kt(n.bytes):null;return e===
"games"?[`${n.count??0} ${n.count===1?"game":"games"}`,r].filter(Boolean).join(" · "):e==="chats"?n.count==null?null:`${n.count} ${n.count===1?"chat":"chats"}`:e==="profile"?"Model, sign-in, SOUL":r}
s(cB,"detail");function dB({reset:e}){let{parts:t}=e.context;return a("ul",{className:"cs-rst-parts",children:e.offered.map(({id:n,label:r})=>m("li",{className:"cs-rst-part",children:[m("div",{className:"\
cs-rst-name",children:[a("b",{children:r}),a("span",{children:[cB(n,t),e.forced[n]??e.notes[n]].filter(Boolean).join(" · ")})]}),a("div",{"aria-label":r,role:"group",children:a(Wm,{"aria-label":r,disabled:!!e.
forced[n],onChange:s(o=>e.choose(n,o),"onChange"),options:_m,sizing:"equal",value:e.choices[n]})})]},n))})}s(dB,"Choose");function sA({title:e,kind:t,ids:n,parts:r,notes:o={}}){return m("div",{className:"\
cs-rst-col","data-kind":t,children:[a("h4",{children:e}),a("ul",{children:n.map(i=>m("li",{children:[a("span",{children:vs.find(l=>l.id===i).label}),a("span",{children:o[i]??(r[i]?.bytes>0?Kt(r[i].bytes):
"")})]},i))})]})}s(sA,"Column");function uB({reset:e}){let t=e.offered.map(r=>r.id),{parts:n}=e.context;return m("div",{className:"cs-rst-confirm",children:[m("div",{className:"cs-rst-cols",children:[
a(sA,{title:"Delete",kind:"delete",ids:t.filter(r=>e.choices[r]==="delete"),parts:n}),a(sA,{title:"Keep",kind:"keep",ids:t.filter(r=>e.choices[r]!=="delete"),parts:n,notes:e.notes})]}),m("label",{className:"\
cs-rst-type",children:[m("span",{children:["Type ",a("b",{children:iA})]}),a(dl,{autoFocus:!0,onChange:s(r=>e.type(r.target.value),"onChange"),value:e.typed})]})]})}s(uB,"Confirm");function pB({reset:e}){
return m("div",{children:[a("div",{className:"cs-rst-bar",children:a("i",{style:{width:`${(e.step+1)/e.steps.length*100}%`}})}),a("ol",{className:"cs-rst-steps",children:e.steps.map((t,n)=>m("li",{"da\
ta-state":n<e.step?"done":n===e.step?"now":"todo",children:[n<e.step?a(O,{name:"check",size:13}):n===e.step?a(O,{name:"loading",size:13,spinning:!0}):a("i",{}),t.label]},t.id))})]})}s(pB,"Steps");function fB(e,t,n){
switch(e?.kind){case"updated":return e.restart?"Installed. Restart the gateway to finish.":n&&t&&n!==t?`${t} → ${n}`:"Installed";case"current":return t?`${t}, up to date`:"Up to date";case"review":return"\
The update needs your review on the hermretro page";case"busy":return"Not updated: a game is being built";case void 0:case null:return t;default:return`Not updated: ${e.error??"the update did not fini\
sh"}`}}s(fB,"versionLine");function mB({reset:e}){let{summary:t}=e,n=[...t.failed?[["Stopped at",`${t.failed.step}: ${t.failed.error}`]]:[],["Deleted",Kt(t.deleted)],["Kept",t.kept.join(", ")||"Nothin\
g"],["Version",fB(t.update,t.from,e.version)]].filter(([,r])=>r);return a("dl",{className:"cs-rst-done",children:n.map(([r,o])=>m("div",{"data-error":r==="Stopped at"?"":void 0,children:[a("dt",{children:r}),
a("dd",{children:o})]},r))})}s(mB,"Done");function hB(e){switch(e.phase){case"loading":return m("p",{className:"cs-rst-note",children:[a(O,{name:"loading",size:13,spinning:!0}),"Reading what hermretro\
 keeps…"]});case"failed":return a("p",{className:"cs-rst-note","data-error":"",children:e.error});case"choose":return a(dB,{reset:e});case"confirm":return a(uB,{reset:e});case"running":return a(pB,{
reset:e});default:return a(mB,{reset:e})}}s(hB,"body");function gB(e){let t=a(j,{onClick:e.close,size:"sm",variant:"ghost",children:e.phase==="done"||e.phase==="failed"?"Close":"Cancel"},"cancel");switch(e.
phase){case"choose":return[a(j,{className:"cs-rst-left",onClick:e.deleteAll,size:"sm",variant:"outline",children:"Delete everything"},"all"),t,a(j,{onClick:e.confirm,size:"sm",variant:"destructive",children:"\
Continue"},"go")];case"confirm":return[a(j,{className:"cs-rst-left",onClick:e.back,size:"sm",variant:"outline",children:"Back"},"back"),t,a(j,{disabled:!Qd(e),onClick:e.run,size:"sm",variant:"destruct\
ive",children:"Reset"},"go")];case"running":return[];case"done":return[t,a(j,{disabled:!e.canRestart||e.restarting,onClick:e.restart,size:"sm",variant:"default",children:e.restarting?"Restarting…":"\
Restart gateway"},"restart")];default:return[t]}}s(gB,"footer");var bB={running:"Resetting hermretro",done:"hermretro is reset"};function Jd({reset:e}){let t=e.phase==="running",n=e.phase==="done"&&e.
summary?.failed;return a(vt,{open:e.phase!=="closed",onOpenChange:s(r=>{!r&&!t&&e.close()},"onOpenChange"),children:m(wt,{className:"cs-rst-dlg",showCloseButton:!t,children:[a(gt,{children:a(bt,{children:n?
"The reset stopped":bB[e.phase]??"Factory reset hermretro"})}),hB(e),a(Dt,{className:"cs-rst-foot",children:gB(e)})]})})}s(Jd,"ResetDialog");var xB="No studio profile",yB="Not made by hermretro";async function Xd(e,t){let r=(typeof z.profileRoutes=="function"?await z.profileRoutes()??[]:[]).find(o=>ct(o)===e&&(o.connectionId||"local")===t);
return r?{route:r,profile:e}:null}s(Xd,"profileOn");async function aA(e,t,n=[]){let o=(typeof z.profileRoutes=="function"?await z.profileRoutes()??[]:[]).filter(l=>(l.connectionId||"local")===e).map(ct),
i=[...new Set([we,t,...o].filter(l=>l&&!n.includes(l)))];for(let l of i){let c=await Xd(l,e);if(c)try{let d=await kn(c,Ct,{sync:!1},6e4);if(d?.ok)return{status:d,answered:c}}catch{}}return null}s(aA,"\
statusOn");async function lA(e){let t;try{t=await kn(e,lu,{},12e4)}catch(n){throw Ee(n).notLoaded?new Error(`Turn hermretro on in the ${e.profile} profile (or update it there), then try again.`):n}if(!t?.
ok)throw new Error(t?.error||"What hermretro keeps could not be read.");return t}s(lA,"readPlan");async function vB(){let e=de(),t=il({route:null}),n=Bm(),r=await aA(t,n);if(!r)throw new Error("hermre\
tro did not answer on this Hermes.");let{status:o,answered:i}=r,l=o.profile?.studio??{},c=!!(o.profile?.is_studio||l.exists&&l.ours&&l.installed),d=c?i.profile===we?i:await Xd(we,t):null;if(c&&!d)throw new Error(
"The hermretro profile cannot be reached right now.");let u=d??i,p=await lA(u),f=!c&&!!l.exists;if(d&&!p.parts.profile?.ours){let v=await aA(t,n,[we]);if(!v)throw new Error("hermretro answers only in \
a profile named hermretro that it did not make.");d=null,f=!0,{status:o,answered:i}=v,u=i,p=await lA(u)}let h=o.plugin?.installed_in??null,g=h?.linked?null:h?.profile??null,x=g?await Xd(g,t):null;if(g&&
!x)throw new Error(`The ${g} profile, where hermretro is installed, cannot be reached right now.`);let y=x?await kn(x,lu,{},12e4).then(v=>!!v?.ok,()=>!1):!1,b=d?null:f?yB:xB,S=!!h?.linked||h?.profile===
we;return{owner:e,here:t,ambient:n,target:u,studio:d,install:x,root:o.plugin?.root,version:o.plugin?.version??null,parts:p.parts,locked:{chats:b,profile:b??(S?"hermretro is installed here":p.parts.profile?.
holds?"Holds your games":typeof z.deleteProfile!="function"?"Update Hermes to delete it":y?null:`Turn hermretro on in ${g??"its profile"}`),toolchain:p.parts.toolchain?.custom?"A folder you chose":null}}}
s(vB,"readContext");function Zd(e){let t=qe(),[n,r]=R(()=>{let S=rA(e);return S?{phase:"done",summary:S}:{phase:"closed"}}),[o,i]=R(Vd),[l,c]=R(!1),[d,u]=R(""),p=n.context??null,f=Rm(p?.parts),h=nA(o,
p?.locked,f);_(()=>{if(n.phase!=="loading")return;let S=!0;return vB().then(v=>S&&r({phase:"choose",context:v}),v=>S&&r({phase:"failed",error:String(v?.message??v)})),()=>{S=!1}},[n.phase]);let g=n.phase===
"done"&&n.summary?.update?.kind==="updated";_(()=>{if(!g||n.version)return;let S=n.summary?.install;S&&kn(S,Ct,{sync:!1},6e4).then(v=>v?.plugin?.version&&r(A=>({...A,version:v.plugin.version})),()=>{})},
[g]);let x=s(async()=>{let S=Mm(h.choices);r(A=>({...A,phase:"running",steps:S,step:0})),_n(!0);let v;try{v=await oA({ctx:e,choices:h.choices,...p,onStep:s(A=>r(k=>({...k,step:A})),"onStep")})}finally{
_n(!1),h.choices.toolchain==="delete"&&(vl(),t.resetQueries({queryKey:Io}))}r(A=>({...A,phase:"done",summary:v}))},"run"),y=s(()=>{n.phase!=="running"&&(Pm(e),i(Vd),u(""),r({phase:"closed"}))},"close"),
b=s(async()=>{c(!0);try{let S=n.summary?.here??n.context?.here,v=n.summary?.ambient??n.context?.ambient;if(S&&il({route:null})!==S||v&&Bm()!==v)throw new Error("Hermes is on another connection now.");
let A=de(),k=await Xd(v,S);if(!k)throw new Error("The gateway is unavailable.");let w=await Yt(k);if(w.length)throw new Error(Wn(w,"restart"));let E=await Tm(k);if(E)throw new Error(E);if(A!==de())throw new Error(
"The active Hermes profile changed.");await z.restartGateway()===!0&&Pm(e)}catch(S){z.notify({kind:"error",message:`The gateway did not restart: ${String(S?.message??S)}`})}finally{c(!1)}},"restart");
return{...n,offered:f,choices:h.choices,forced:h.forced,notes:h.notes,typed:d,type:u,choose:s((S,v)=>{u(""),i(A=>({...A,[S]:v}))},"choose"),deleteAll:s(()=>{u(""),i(Object.fromEntries(Object.keys(Vd).
map(S=>[S,"delete"])))},"deleteAll"),open:s(()=>r({phase:"loading"}),"open"),confirm:s(()=>r(S=>({...S,phase:"confirm"})),"confirm"),back:s(()=>{u(""),r(S=>({...S,phase:"choose"}))},"back"),close:y,run:s(
()=>{x()},"run"),canRestart:typeof z.restartGateway=="function",restarting:l,restart:s(()=>{b()},"restart")}}s(Zd,"useReset");function cA({ctx:e}){let t=Zd(e);return m("div",{className:"cs-rst-page",children:[a("style",{children:Yd}),a(Tp,{ctx:e}),a("h3",{className:"cs-rst-head",children:"Reset"}),a("div",{className:"cs-rst-\
card",children:a(zm,{title:"Factory reset",action:a(j,{onClick:t.open,size:"sm",variant:"destructive",children:"Factory reset…"})})}),a(Jd,{reset:t})]})}s(cA,"SettingsPage");var dA=["data:image/png;base64,","iVBORw0KGgoAAAANSUhEUgAAASwAAAGQAQMAAAAuu884AAAABlBMVEUAAAAAAAClZ7nPAAAAAXRSTlMAQObYZgAAI4hJREFU","eNrNe2lcVHXb//ecOcMc9gFBcQkOiIqQQWZlmxwIC7USlXE36H7uzCSX+mR6mzJHU8N\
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
pn5","YWxWgn3QiDWZgeRirclEZJOA/wdlkpII1K/nGAAAAABJRU5ErkJggg=="].join("");var uA={hermes:dA};var fA="background",eu=[{id:"platformer",label:"Nous Platformer"},{id:"blank",label:"Blank"}],pA=xe(null);function wB(e){let t=Fe(e,fA);return eu.some(n=>n.id===t)?t:eu[0].id}s(wB,"storedLook");function tu(e){
let t=re(pA)??wB(e),n=Ge(r=>{e.storage.set(fA,r),pA.set(r)},[]);return[t,n]}s(tu,"useLook");var nu=new Map(Hd.map(e=>[e.id,e]));function kB(e){let t=e.ownerDocument,n=t.defaultView,r=e.parentElement;return{raf:s(o=>n.requestAnimationFrame(o),"raf"),caf:s(o=>n.cancelAnimationFrame(o),"caf"),setTimer:s(
(o,i)=>n.setTimeout(o,i),"setTimer"),clearTimer:s(o=>n.clearTimeout(o),"clearTimer"),afterPaint:s(o=>{let i=null,l=new n.ResizeObserver(()=>{l.disconnect(),i=n.setTimeout(o,0)});return l.observe(r),()=>{
l.disconnect(),i!==null&&n.clearTimeout(i)}},"afterPaint"),getStyle:s(o=>n.getComputedStyle(o),"getStyle"),isHidden:s(()=>t.hidden||e.hidden,"isHidden"),motion:n.matchMedia?.("(prefers-reduced-motion:\
 reduce)"),onVisibilityChange:s(o=>{let i=new n.MutationObserver(o);return i.observe(e,{attributes:!0,attributeFilter:["hidden"]}),t.addEventListener("visibilitychange",o),()=>{i.disconnect(),t.removeEventListener(
"visibilitychange",o)}},"onVisibilityChange"),onThemeChange:s(o=>{let i=new n.MutationObserver(o),l=n.matchMedia?.("(prefers-color-scheme: dark)"),c=s(u=>{u.propertyName==="background-color"&&u.target.
contains(r)&&o()},"settled"),d=["class","data-hermes-theme","data-hermes-mode"];i.observe(r,{attributes:!0,attributeFilter:d});for(let u=r.parentElement;u;u=u.parentElement)i.observe(u,{attributes:!0,
attributeFilter:[...d,"style"]});return t.addEventListener("transitionend",c),l?.addEventListener("change",o),()=>{i.disconnect(),t.removeEventListener("transitionend",c),l?.removeEventListener("chang\
e",o)}},"onThemeChange"),observeLayout:s((o,i)=>{let l=`[${o}]`,c=n.ResizeObserver&&new n.ResizeObserver(i),d=new Set,u=s(()=>{let h=new Set(r.querySelectorAll(l));for(let g of d)h.has(g)||(c?.unobserve(
g),d.delete(g));for(let g of h)d.has(g)||(c?.observe(g),d.add(g))},"collect"),p=s(h=>h.nodeType===1&&(h.matches?.(l)||h.querySelector?.(l)),"hasMarker"),f=new n.MutationObserver(h=>{h.some(g=>g.type===
"attributes"||[...g.addedNodes,...g.removedNodes].some(p))&&(u(),i())});return c?.observe(r),u(),f.observe(r,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[o]}),()=>{f.disconnect(),c?.disconnect()}},
"observeLayout")}}s(kB,"browserEnv");function mA({background:e,shown:t}){let n=I(null);return ce(()=>{let r=n.current;return e.start({host:r.parentElement,layer:r,env:kB(r)})},[]),a("div",{"aria-hidde\
n":!0,className:"cs-bg","data-bg":e.id,hidden:!t,ref:n})}s(mA,"BackgroundSlot");var AB=1230;function hA({id:e}){let t=I(null),[n,r]=R(0);return ce(()=>{let o=t.current,i=o.ownerDocument.defaultView.ResizeObserver,
l=s(()=>r(o.clientWidth/AB),"measure"),c=typeof i=="function"?new i(l):null;return l(),c?.observe(o),()=>c?.disconnect()},[]),a("div",{className:"cs-bg-frame",ref:t,children:a("div",{className:"cs-bg-\
preview",style:{transform:`scale(${n})`},children:a(mA,{background:nu.get(e),shown:!0})})})}s(hA,"BackgroundPreview");function gA({ctx:e}){let[t]=tu(e),[n,r]=R(Xu),o=t==="blank"?null:n,[i,l]=R([]);ce(
()=>{let d=s(()=>r(Xu()),"update");return d(),Jg(d)},[]),o&&!nu.has(o)&&console.warn(`[hermretro] no background "${o}" (page/backgrounds/index.js lists them)`);let c=o&&nu.has(o)&&!i.includes(o)?[...i,
o]:i;return ce(()=>{c!==i&&l(c)},[c,i]),c.map(d=>a(mA,{background:nu.get(d),shown:d===o},d))}s(gA,"BackgroundLayer");var SB=[{id:!0,label:"On"},{id:!1,label:"Off"}];function al({id:e,label:t,value:n="",gap:r=!1,tone:o,note:i}){return{id:e,label:t,value:n,gap:r,tone:o,note:i}}s(al,"row");function gn({choices:e,current:t,
choose:n,locked:r=!1,...o}){let i=Math.max(0,e.findIndex(c=>c.id===t)),l=s(c=>n(e[(i+c+e.length)%e.length].id),"step");return{...al({...o,value:e[i]?.label}),change:r||e.length<2?null:l}}s(gn,"choiceR\
ow");function ll({on:e,set:t,...n}){return gn({...n,choices:SB,current:e,choose:t})}s(ll,"toggleRow");function It({run:e,...t}){return{...al(t),open:e??null}}s(It,"actionRow");function Eo({screen:e,...t}){
return{...al(t),screen:e}}s(Eo,"screenRow");function Kn(e){return al(e)}s(Kn,"infoRow");function bA({picked:e,choose:t,title:n,verb:r="Choose",choices:o,current:i,switchTo:l,...c}){let{change:d}=o?gn(
{...c,choices:o,current:i,choose:l}):{};return{...al(c),title:n,picked:e,pick:t,verb:r,change:d}}s(bA,"itemRow");function ws({studio:e,setting:t,label:n,forcedOn:r=!1,gap:o}){let{status:i,statusKey:l}=e,c=qe(),d=i?.[t],u=s(async p=>{let f=await ye(fl,{key:t,value:p}).catch(h=>({ok:!1,error:nt(h,"change this sett\
ing")}));if(!f?.ok){z.notify({kind:"error",message:f?.error||"The setting could not be changed."});return}c.setQueryData(l,h=>h&&{...h,...f.settings}),c.invalidateQueries({queryKey:ln})},"set");return r?
ll({id:t,label:n,gap:o,on:!0,locked:!0}):typeof d!="boolean"?Kn({id:t,label:n,gap:o}):ll({id:t,label:n,gap:o,on:d,set:s(p=>{u(p)},"set")})}s(ws,"useHermesSetting");var EB=[{id:!1,label:"Build it"},{id:!0,label:"Plan first"}];function CB(e){let t=lr(e)?[]:cr(e).map(([n,r])=>({id:n,label:r}));return[{id:"",label:Oo("")},...t]}s(CB,"efforts");function KB({ctx:e,back:t}){
let{pick:n,providers:r,slug:o,chooseModel:i}=Pl(e),l=r.flatMap(c=>c.models.map(d=>bA({id:`${c.slug}:${d}`,label:Ns(d),title:d,value:c.name,picked:c.slug===o&&d===n.model,choose:s(()=>{i(c,d),t()},"cho\
ose")})));return{rows:l,start:Math.max(0,l.findIndex(c=>c.picked))}}s(KB,"useModelRows");var NB={title:"Model",useRows:KB};function RB({ctx:e,studio:t}){let[n,r]=Mu(),o=Pl(e),i=ws({studio:t,setting:"l\
ive_player",label:"Playable copy",gap:!0}),l=o.pick.effort??"";return{rows:[gn({id:"start",label:"Start with",choices:EB,current:n,choose:r}),Eo({id:"model",label:"Model",value:o.pick.model?Ns(o.pick.
model):"",screen:NB}),o.effortOpen?gn({id:"effort",label:"Effort",choices:CB(o.caps),current:l,choose:s(c=>o.change({effort:c}),"choose")}):Kn({id:"effort",label:"Effort"}),o.fastOffered&&ll({id:"fast",
label:"Fast",on:o.pick.fast===!0,set:s(c=>o.change({fast:c}),"set")}),i]}}s(RB,"useGameRows");var xA={id:"game",label:"Game",useRows:RB};var Dm="HermRetro Recorder",BB="https://github.com/HermRetro/hermretro-recorder",yA={unsupported:"Unsupported",unreleased:"Unavailable",missing:"Not installed",installed:"Installed",update:"Update ava\
ilable",damaged:"Damaged",incompatible:"Incompatible"},Im={missing:"Install",damaged:"Repair",update:"Update",incompatible:"Update"};function vA(){let[e,t]=R(null),[n,r]=R(!1),[o,i]=R(null),l=I(null),
c=I(!1);async function d(u,p){let f=l.current;if(!(c.current||!f)){c.current=!0,r(!0);try{let h=await lt(f,Rh,{action:u,reviewed:p},18e4);if(f!==l.current)return;t(h.plan),u==="prepare"?i(h.plan):u===
"verify"&&["installed","update"].includes(h.plan.state)&&z.notify({kind:"success",message:"Recorder verified."})}catch(h){f===l.current&&rt(f)&&(u==="status"&&t({state:"unreleased"}),z.notify({kind:"e\
rror",message:h.message}))}finally{c.current=!1,f===l.current&&(r(!1),u!=="prepare"&&i(null))}}}return s(d,"run"),_(()=>{let u=pt();if(!u){t({state:"unreleased"});return}return l.current={owner:de(),revision:ut.
get(),route:u.route},d("status"),()=>{l.current=null}},[]),{plan:e,busy:n,review:o,run:d,cancel:s(()=>{n||i(null)},"cancel")}}s(vA,"useRecorder");function MB({ctx:e}){let{plan:t,busy:n,review:r,run:o,
cancel:i}=vA(),[l,c]=R(!1),d=t?.release&&Im[t.state],u=t?.installed?.version??t?.release?.version,p=s(x=>{c(x),o("prepare")},"ask"),f=l?"Uninstall":r&&Im[r.state],h=l?r?.installed:r?.release,g=f&&h&&a(
Jo,{title:`${f} ${Dm} ${h.version}?`,onCancel:i,actions:[{label:"Cancel",run:i,disabled:n},{label:n?"…":f,danger:l,disabled:n,run:s(()=>{o(l?"remove":"install",r)},"run")}]});return{rows:[u&&Kn({id:"\
version",label:"Version",value:u}),Kn({id:"platform",label:"Platform",value:"macOS (Apple Silicon)"}),Kn({id:"status",label:"Status",value:yA[t?.state]??"…"}),d&&It({id:"install",label:d,value:t.release.
version,gap:!0,run:n?null:()=>p(!1)}),t?.installed&&It({id:"verify",label:"Verify",gap:!d,run:n?null:()=>{o("verify")}}),t?.installed&&It({id:"remove",label:"Uninstall",tone:"danger",run:n?null:()=>p(
!0)}),It({id:"github",label:"GitHub",run:s(()=>{e.os.openExternal(BB)},"run")})],dialog:g}}s(MB,"useRecorderRows");var PB={title:Dm,useRows:MB};function TB(){let{plan:e}=vA(),t=e?.release&&Im[e.state]||
yA[e?.state]||"…";return{rows:[Eo({id:"recorder",label:Dm,value:t,screen:PB})]}}s(TB,"useRows");var wA={id:"external",label:"External",useRows:TB};var _B=["loading","choose","confirm"];function Om(e){_(()=>{e&&z.notify({kind:"error",message:e})},[e])}s(Om,"useNotifyError");function IB(){let e=Zo({checks:!1}),t=e.binding.current,n=t?.data.completed&&
t.data.studio_route&&rt(t),{catalog:r,busy:o,error:i,refresh:l,manage:c}=xa(n?t:null);Om(e.error||i);let u=(n?r?.providers??[]:[]).filter(p=>p?.authenticated).map(p=>Kn({id:`provider:${p.slug}`,label:p.
name||p.slug,value:"Connected",tone:"good"}));if(!u.length){let f=i||e.error||t&&!n?"Unavailable":o||!n?"…":"None";u.push(Kn({id:"providers",label:"Connected providers",value:f}))}return{start:u.length,
rows:[...u,It({id:"manage",label:"Manage in Hermes",gap:!0,run:n?c:null}),It({id:"refresh",label:"Refresh models",value:o?"…":"",run:n&&!o?l:null})]}}s(IB,"useProvidersRows");var DB={title:"Provider\
s",useRows:IB};function OB(){let e=Zo({checks:!1});return Om(e.error),{rows:[],below:a(ma,{binding:e.binding.current})}}s(OB,"useImageRows");var GB={title:"Image generation",useRows:OB};function LB({reset:e}){
let t=s(()=>Qd(e)&&e.run(),"go");return a(Jo,{title:"Type reset",onCancel:e.back,onSubmit:t,actions:[{label:"Cancel",run:e.back},{label:"Reset",danger:!0,disabled:!Qd(e),run:t}],children:a("input",{"a\
ria-label":"Type reset",autoComplete:"off",onChange:s(n=>e.type(n.target.value),"onChange"),spellCheck:!1,value:e.typed})})}s(LB,"TypeReset");function FB({studio:e,back:t}){let{reset:n}=e,r=I(n),o=I(!1);
return r.current=n,_(()=>(n.phase==="closed"&&n.open(),()=>_B.includes(r.current.phase)&&r.current.close()),[]),_(()=>{n.phase!=="closed"?o.current=!0:o.current&&t()},[n.phase]),{rows:[...n.offered.map(
({id:i,label:l})=>gn({id:i,label:l,note:n.forced[i]??n.notes[i],choices:_m,current:n.choices[i],choose:s(c=>n.choose(i,c),"choose"),locked:!!n.forced[i]})),It({id:"all",label:"Delete everything",tone:"\
danger",gap:!0,run:n.deleteAll}),It({id:"reset",label:"Reset",tone:"danger",run:n.phase==="choose"?n.confirm:null})],dialog:n.phase==="confirm"&&a(LB,{reset:n})}}s(FB,"useResetRows");var zB={title:"Re\
set",useRows:FB};function UB({removal:e}){return a(Jo,{title:"Remove downloaded tools",onCancel:e.cancel,actions:[{label:"Cancel",run:e.cancel},{label:"Remove",danger:!0,disabled:e.updating,run:e.remove}],
children:a("p",{children:ac})})}s(UB,"RemoveDialog");function jB({studio:e}){let t=Zo({checks:!1}),n=I(null),r=lc({status:{refetch:t.refresh},removeTools:s(()=>n.current.removeTools(),"removeTools")}),
o=t.state?.first,i=!!(o?.completed&&o.studio_route),l=o?.state==="repair",c=s((d,u)=>()=>!t.busy&&void t.act(()=>t.request(d,{},u)),"run");return Om(t.error),{rows:[Kn({id:"version",label:"Version",value:e.
status?.plugin?.version??""}),i&&Eo({id:"providers",label:"Model providers",gap:!0,screen:DB}),i&&Eo({id:"images",label:"Image generation",screen:GB}),It({id:"tools",label:"Game tools",value:l?"Repair":
o?.completed?"Ready":"",tone:l?"warn":"good",gap:!0,run:l?c("retry_install"):i?c("verify"):null}),br(o)&&It({id:"profile",label:"Studio profile",value:"Repair",tone:"warn",run:c("repair_profile",24e4)}),
i&&It({id:"remove",label:"Remove downloaded tools",run:r.state==="idle"?()=>{n.current=t.hold(),r.ask()}:null}),Eo({id:"reset",label:"Factory reset",tone:"danger",gap:!0,screen:zB})],dialog:r.state===
"confirm"&&a(UB,{removal:r})}}s(jB,"useStudioRows");var kA={id:"studio",label:"Studio",useRows:jB};var qB=[{id:"screen",label:"Screen"},{id:"device",label:"Chromatic"}],WB=[{id:!0,label:"Open"},{id:!1,label:"Closed"}],$B=Yr.map(e=>({id:e,label:Ol(e)}));async function HB(e){let t=await Lt(Ph).catch(
n=>({ok:!1,error:n?.message}));if(!t?.ok){z.notify({kind:"error",message:t?.error||"The skins folder could not be made."});return}await un(e,t.path,"The skins folder is on the computer running Hermes.\
 Its path is copied.")}s(HB,"openSkinsFolder");function YB({url:e,skin:t,screen:n}){return!e||!t?null:m("div",{className:"cs-opt-device","data-skin":t,children:[a("img",{alt:"",className:"cs-opt-shell",
src:new URL(`codex-annotations/chromatic-${t}.webp`,e).href}),n?a("img",{alt:"",className:"cs-opt-screen",src:n}):null]})}s(YB,"SkinArt");function VB({ctx:e,studio:t}){let[n,r]=Xi(e),o=ve({queryKey:[H,
"optionSkins",t.scope],queryFn:s(d=>t.read(d,u=>u(zn,{})),"queryFn"),enabled:t.ready,staleTime:0,retry:!1}),i=dn(t.games.find(d=>d.imageVersion)??null,t.ready),l=(o.data?.skins??[]).map(d=>({id:d.id,label:d.
name})),c=l.some(d=>d.id===n.finish)?n.finish:o.data?.skin??"";return{rows:[gn({id:"view",label:"View",choices:qB,current:n.view,choose:s(d=>r({view:d}),"choose")}),gn({id:"skin",label:"Skin",choices:l,
current:c,choose:s(d=>r({finish:d}),"choose")}),gn({id:"scale",label:"Scale",choices:$B,current:n.scale,choose:s(d=>r({scale:d}),"choose")}),gn({id:"panel",label:"Playtest panel",choices:WB,current:n.
panel,choose:s(d=>r({panel:d}),"choose")}),It({id:"skins",label:"Your skins",value:"Open folder",gap:!0,run:s(()=>{HB(e)},"run")})],beside:a(YB,{screen:i?.thumb??null,skin:c,url:o.data?.ok?o.data.url:
null})}}s(VB,"usePlayerRows");var QB={id:"player",label:"Player",useRows:VB};function JB({ctx:e}){let[t,n]=tu(e);return{rows:[gn({id:"background",label:"Background",choices:eu,current:t,choose:n})],below:t===
"blank"?a("div",{className:"cs-opt-preview blank"}):a("div",{className:"cs-opt-preview",children:a(hA,{id:t},t)})}}s(JB,"useLookRows");var XB={id:"look",label:"Look",useRows:JB};function ZB({ctx:e,studio:t}){
let n=t.deviceSetup,r=fa(t.status?.deps?.device_cli);return{rows:[ws({studio:t,setting:"hardware_enabled",label:"Hardware tools"}),It({id:"software",label:"Device software",...r,run:r.missing&&!n.pending?
()=>{n.start()}:null}),It({id:"firmware",label:"Firmware & activation",value:"Open",run:s(()=>{e.os.openExternal(wn.quickstart)},"run")})],dialog:n.dialog}}s(ZB,"useChromaticRows");var eM={id:"chromat\
ic",label:"Chromatic",useRows:ZB};function tM({studio:e}){let t=s(n=>!!e.status?.env_flags?.includes(n),"forced");return{rows:[ws({studio:e,setting:"flag_benchmark",label:"Benchmark page",forcedOn:t("\
benchmark")}),ws({studio:e,setting:"flag_custom_games",label:"Custom games",forcedOn:t("custom_games")}),ws({studio:e,setting:"flag_discover",label:"Discover",forcedOn:t("discover")})]}}s(tM,"useLabsR\
ows");var nM={id:"labs",label:"Labs",useRows:tM},AA=[xA,QB,XB,eM,wA,kA,nM];var rM=[["↑↓","Move",(e,t,n)=>e.length+(t?1:0)>(n?0:1)],["←→","Change",e=>e.some(t=>t.change)],["↵","Open",e=>e.some(t=>t.open??t.screen)],["↵",e=>e.find(t=>t.pick).verb,e=>e.some(t=>t.pick)],
["Esc","Back",()=>!0]];function EA(e,t=!1,n=!1){return rM.filter(([,,r])=>r(e,t,n)).map(([r,o])=>[r,typeof o=="function"?o(e):o])}s(EA,"footHints");function oM({row:e}){let t=e.tone?`cs-opt-${e.tone}`:
void 0;if(e.pick&&typeof e.picked=="boolean")return a("span",{className:e.picked?"cs-opt-picked":"cs-opt-dim",children:e.picked?`✓ ${e.value}`:e.value});if(e.open){let r=s(o=>{o.stopPropagation(),e.
open()},"open");return m("span",{className:t,children:[e.value,a("button",{"aria-label":e.value||e.label,onClick:r,type:"button",children:"▶︎"})]})}if(!e.change)return a("span",{className:t,children:e.
value});let n=s((r,o,i)=>a("button",{"aria-label":`${i} ${e.label}`,onClick:s(l=>{l.stopPropagation(),e.change(r)},"onClick"),type:"button",children:o}),"step");return m("span",{className:t,children:[
n(-1,"◀︎","Previous"),e.value,n(1,"▶︎","Next")]})}s(oM,"Value");var SA=s(e=>t=>e.includes(t.key)&&t.preventDefault(),"cancel");function CA({rows:e,at:t,onPoint:n,onHover:r,onLeave:o}){let i=I(
null);return ce(()=>{let l=i.current,c=l?.querySelector(".on");c&&c.offsetTop<l.scrollTop?l.scrollTop=c.offsetTop:c&&c.offsetTop+c.offsetHeight>l.scrollTop+l.clientHeight&&(l.scrollTop=c.offsetTop+c.offsetHeight-
l.clientHeight)},[t,e[t]?.note]),a("div",{className:"cs-opt-list",ref:i,role:"list",children:e.flatMap((l,c)=>[l.gap?a("div",{className:"cs-opt-gap"},`${l.id}-gap`):null,m("div",{"aria-current":c===t||
void 0,className:["cs-opt-row",l.pick?"pick":"",c===t?"on":""].filter(Boolean).join(" "),onClick:s(()=>{n(c),l.pick?l.pick():l.screen&&l.open()},"onClick"),onKeyDown:c===t?void 0:SA(["Enter"," "]),onKeyUp:c===
t?void 0:SA([" "]),onPointerMove:s(d=>d.pointerType==="mouse"&&c!==t&&r(c,d.currentTarget),"onPointerMove"),onPointerLeave:s(d=>d.pointerType==="mouse"&&c===t&&o(d.currentTarget),"onPointerLeave"),role:"\
listitem",title:l.title,children:[a("i",{children:"▶︎"}),m("b",{children:[l.label,l.note&&a("small",{children:l.note})]}),a(oM,{row:l})]},l.id)])})}s(CA,"OptionRows");var ru=-1;function sM(e,t,n){let r=e.findIndex(o=>o.id===t);return e[(r+n+e.length)%e.length].id}s(sM,"nextTab");function iM({view:e,ctx:t,studio:n,bar:r,at:o,setAt:i,lit:l,setLit:c,keys:d,onTab:u,onBack:p,
onOpen:f,onRun:h,onHover:g,onLeave:x}){let{rows:y,beside:b,below:S,dialog:v,start:A=0}=e.useRows({ctx:t,studio:n,back:p}),k=y.filter(Boolean).map((P,U)=>{let M=P.screen?()=>f(P.screen):P.open,B=P.change&&
(T=>{N(U),P.change(T)});return{...P,change:B,open:M&&(()=>{N(U),M(),h()})}}),w=u?o:o==null?A:Math.max(0,k.findIndex(P=>P.id===o)),E=k[w],N=s(P=>{i(u?P:k[P]?.id),c(!0)},"point"),C=s(P=>Math.max(u?ru:0,
Math.min(k.length-1,w+P)),"next"),K=s(P=>C(P)!==w&&N(C(P)),"move");return d.current=(P,U)=>{if(P==="Escape")p();else if(l)if(P==="ArrowUp")K(-1);else if(P==="ArrowDown")K(1);else if(P==="ArrowLeft"||P===
"ArrowRight"){let M=P==="ArrowLeft"?-1:1;w===ru?u(M):E?.change?.(M)}else if(P==="Enter"&&U)(E?.pick??E?.open)?.();else return!1;else return P==="ArrowUp"||P==="ArrowDown";return!0},[m("div",{className:"\
cs-opt-main",inert:!!v||void 0,children:[r,m("div",{className:b?"cs-opt-body aside":"cs-opt-body",role:u?"tabpanel":void 0,children:[a(CA,{at:l?w:null,onHover:s((P,U)=>{N(P),g(U)},"onHover"),onLeave:s(
P=>{c(!1),x(P)},"onLeave"),onPoint:N,rows:k}),b&&a("div",{className:"cs-opt-aside",children:b}),S]}),a("div",{className:"cs-opt-foot",children:EA(k,!!u,!l).map(([P,U])=>m("span",{children:[a("kbd",{children:P}),
U]},U))})]},"main"),v&&a("div",{className:"cs-opt-dlg-slot",onKeyDown:s(P=>P.stopPropagation(),"onKeyDown"),children:v},"dialog")]}s(iM,"OptionsBody");function aM({screens:e}){if(!e.length)return a("h\
2",{children:"Options"});let t=["Options",...e.map(n=>n.title)];return m("h2",{children:[a("em",{children:`${t.slice(0,-1).join(" › ")} › `}),t.at(-1)]})}s(aM,"Title");function KA({ctx:e,studio:t,
onClose:n,tabs:r=AA}){let[o,i]=R(r[0].id),[l,c]=R(0),[{screens:d,lit:u},p]=R({screens:[],lit:!1}),f=I(null),h=I(null),g=I(!1),x=I(!1),y=I(null),b=r.find(C=>C.id===o),S=d.at(-1);_(()=>{let C=f.current,
K=C.ownerDocument,P=K.activeElement,U=new K.defaultView.MutationObserver(()=>{let M=K.activeElement;(M===K.body||C.contains(M)&&M.matches(":disabled"))&&(C.querySelector(".cs-opt-dlg-box")??C).focus({
preventScroll:!0})});return U.observe(C,{subtree:!0,childList:!0,attributeFilter:["disabled"]}),()=>{U.disconnect(),P?.focus?.({preventScroll:!0})}},[]),_(()=>f.current?.focus?.({preventScroll:!0}),[d.
length]);let v=s((C,K)=>{i(C),c(K),A(!1),f.current?.focus?.({preventScroll:!0})},"pick"),A=s(C=>p(K=>({...K,lit:C})),"setLit"),k=s(C=>p(K=>({...K,screens:C(K.screens)})),"setScreens"),w=s(C=>{let K=!g.
current;p(P=>{let U=C(P.screens);return U===P.screens?P:{screens:U,lit:K}})},"turn"),E=S?{at:S.at,onBack:s(()=>w(C=>C.at(-1)?.key===S.key?C.slice(0,-1):C),"onBack"),setAt:s(C=>k(K=>[...K.slice(0,-1),{
...K.at(-1),at:C}]),"setAt"),view:S}:{at:l,onBack:n,onTab:s(C=>v(sM(r,o,C),ru),"onTab"),setAt:c,view:b};return a("div",{className:"cs-opt",onClick:s(C=>{C.target===C.currentTarget&&n()},"onClick"),children:m(
"section",{"aria-label":"Options",className:"cs-opt-box",onClickCapture:s(C=>{g.current=C.detail>0},"onClickCapture"),onFocus:s(C=>{y.current=x.current?C.target:null},"onFocus"),onKeyDown:s(C=>{C.stopPropagation(),
g.current=!1,x.current=!1,!(C.metaKey||C.ctrlKey||C.altKey||C.shiftKey)&&h.current?.(C.key,C.target===C.currentTarget)&&(A(!0),C.preventDefault(),C.key.startsWith("Arrow")&&f.current?.focus?.({preventScroll:!0}))},
"press"),onKeyDownCapture:s(C=>{C.target.closest(".cs-opt-dlg-slot")||Sp(C,C.currentTarget)},"onKeyDownCapture"),onPointerDown:s(()=>{x.current=!0},"onPointerDown"),ref:f,role:"dialog",tabIndex:-1,children:[
a(aM,{screens:d}),a(iM,{...E,bar:S?a("div",{className:"cs-opt-gap"}):a("div",{"aria-label":"Options tabs",className:u&&l===ru?"cs-opt-tabs at":"cs-opt-tabs",role:"tablist",children:r.map(C=>a("button",
{"aria-selected":C.id===o,onClick:s(()=>v(C.id,0),"onClick"),role:"tab",type:"button",children:C.label},C.id))}),ctx:e,keys:h,lit:u,onHover:s(C=>{let K=f.current?.querySelector("button:focus");K&&!C.contains(
K)&&f.current.focus({preventScroll:!0})},"onHover"),onLeave:s(C=>{let K=C.ownerDocument.activeElement;K===y.current&&C.contains(K)&&f.current.focus({preventScroll:!0})},"onLeave"),onRun:s(()=>f.current?.
focus?.({preventScroll:!0}),"onRun"),onOpen:s(C=>w(K=>[...K,{...C,at:null,key:Symbol(C.title)}]),"onOpen"),setLit:A,studio:t},S?d.map(C=>C.title).join("/"):o)]})})}s(KA,"OptionsMenu");function NA({open:e,
onToggle:t}){return m("button",{"aria-label":"Settings","aria-pressed":e,className:"cs-opt-gear",onClick:t,type:"button",children:[a(O,{name:"settings-gear",size:14}),a("span",{className:"cs-opt-gear-\
label",children:"Settings"})]})}s(NA,"SettingsButton");function Gm({pages:e,nav:t,onGo:n,onRefresh:r,options:o,progress:i=null,viaProfile:l=null,update:c=null}){let{page:d}=t,u=I(null);return _(()=>{let p=u.current?.querySelector("[aria-current]")?.getBoundingClientRect(),
f=u.current?.getBoundingClientRect();p&&p.left<f.left?u.current.scrollLeft-=f.left-p.left:p&&p.right>f.right&&(u.current.scrollLeft+=p.right-f.right)},[d]),m("header",{className:"cs-top",onClickCapture:s(
p=>{o?.menu&&!p.target.closest(".cs-opt, .cs-opt-gear")&&(p.stopPropagation(),o.toggle())},"onClickCapture"),children:[m("div",{className:"cs-top-start",children:[m("button",{"aria-label":"hermretro: \
Build",className:"cs-brand",onClick:s(()=>n("build"),"onClick"),type:"button",children:["herm",a("span",{children:"retro"})]}),l?a(Ot,{label:`Showing the "${l}" profile, where hermretro is switched on\
.`,children:m("span",{"aria-label":`Showing the "${l}" profile, where hermretro is switched on.`,className:"cs-top-profile",children:[a(O,{name:"account",size:12}),l]})}):null]}),a("nav",{"aria-label":"\
Studio pages",className:"cs-seg",ref:u,children:e.map(({id:p,label:f,Badge:h})=>m("button",{"aria-current":d===p?"page":void 0,disabled:!!i&&!["build","emulator"].includes(p),onClick:s(()=>n(p),"onCli\
ck"),type:"button",children:[f,h?a(h,{nav:t}):null]},p))}),m("div",{className:"cs-top-end",children:[i,!i&&c?a(xp,{update:c}):null,!i&&a("button",{type:"button",className:"cs-refresh",title:"Check stu\
dio connection",onClick:r,children:m("span",{children:[a(O,{name:"refresh",size:14}),a("span",{className:"cs-sr",children:"Check studio connection"})]})}),!i&&a(NA,{onToggle:o.toggle,open:!!o.menu})]}),
o?.menu]})}s(Gm,"StudioNav");function RA({backend:e,status:t,gateway:n,onRefresh:r,refreshing:o}){let i=a("div",{className:"cs-actions",children:m(j,{disabled:o,onClick:r,size:"sm",variant:"default",children:[a(O,{name:"refresh",
size:14,spinning:o}),"Refresh"]})}),l="Checking hermretro…",c=a(st,{children:"Asking the plugin for its status."});if(e==="offline")l="Waiting for Hermes",c=a(st,{children:`The connection to Hermes \
is ${n||"idle"}. This page continues by itself.`});else if(e==="error")l="hermretro reported a problem",c=m("div",{className:"cs-content",children:[a("pre",{className:"cs-error",children:t.data?.error||
"Unknown error"}),i]});else if(e==="failed")l="Could not read hermretro's status",c=m("div",{className:"cs-content",children:[a(Mn,{children:"The plugin is on, but its status request failed. Press Ref\
resh; if this stays, report the message below."}),a("pre",{className:"cs-error",children:Ee(t.error).message||"Unknown error"}),i]});else if(e==="unavailable"){let{message:d,notLoaded:u}=Ee(t.error);l=
"hermretro is not switched on in any profile",c=m("div",{className:"cs-content",children:[a(Mn,{children:"This page is visible, but the part of the plugin that does the work is off. Switch hermretro o\
n in Hermes Market → Plugins for the profile you want to use it in. This page continues by itself once it is on."}),a("div",{className:"cs-actions",children:m(j,{onClick:s(()=>z.navigate(No),"onClic\
k"),size:"sm",variant:"default",children:[a(O,{name:"extensions",size:14}),"Open Hermes Market → Plugins"]})}),m("div",{className:"cs-col",style:{gap:6},children:[a("span",{className:"cs-faint",children:"\
Or, from a terminal:"}),a(Ag,{command:Qm})]}),!u&&d?a("span",{className:"cs-faint",children:`Details: ${d}`}):null]})}return a("section",{"aria-live":"polite",className:"cs-stage",style:{maxWidth:860},
children:m("div",{className:"cs-stage",style:{display:"contents"},children:[m("div",{className:"cs-stage-head",children:[a("p",{className:"cs-eyebrow",children:"Status"}),a("h2",{className:"cs-word cs\
-title",children:l})]}),c]})})}s(RA,"NotRunning");function lM(e,t){let n=Fe(e,`tab:${t.id}`);return typeof n=="string"&&n?n:t.tabs[0]?.id??null}s(lM,"storedTab");function cM({page:e,shell:t}){let[n,r]=R(()=>lM(t.ctx,e)),o=e.tabs.find(l=>l.id===n)??e.
tabs[0],i=s(l=>{r(l),Me(t.ctx,`tab:${e.id}`,l)},"pick");return[o?a("div",{"aria-label":`${e.label} tabs`,className:"cs-tabs",role:"tablist",children:e.tabs.map(l=>a("button",{"aria-selected":l.id===o.
id,className:l.id===o.id?"on":"",onClick:s(()=>i(l.id),"onClick"),role:"tab",type:"button",children:l.label},l.id))},"tabs"):null,e.Page?a(e.Page,{shell:t,tab:o?.id??null},"page"):null,o?m("div",{className:"\
cs-tab-body",role:"tabpanel",children:[a(o.Page,{shell:t},o.id)]},"tab"):null]}s(cM,"TabbedPage");function Lm({page:e,shell:t}){return Array.isArray(e.tabs)?a(cM,{page:e,shell:t}):a(e.Page,{shell:t})}
s(Lm,"PageView");var dM=["failed","running","done"];function BA({reset:e}){return dM.includes(e.phase)&&[a("style",{children:Yd},"style"),a(Jd,{reset:e},"dialog")]}s(BA,"ResetRun");var MA=s(e=>[ln[1],Io[1]].includes(e.queryKey[1]),"backendQuery");async function PA(e,t,n){if(!n())return;let r=de(),o=Ih({rescan:!0}),i=s(()=>mt()===o,"current");if(await e.invalidateQueries({queryKey:[
H],predicate:MA,refetchType:"none"}),!i())return;let l=await t.refetch?.();if(i()){if(l?.isSuccess&&l.data?.ok&&l.data.doctorTarget){let{doctorTarget:c,routeRevision:d}=l.data,u=s(()=>i()&&an(r,c.route,
d)&&kl(r,c),"routeCurrent");e.prefetchQuery(fu(l.data)),$u(e,c,u)}e.invalidateQueries({queryKey:[H],predicate:s(c=>!MA(c)&&c.queryKey[1]!=="player","predicate")})}}s(PA,"refreshStudio");function Fm(e,t,n,r=null){let o=e==="build";return{page:e,visit:t,workspace:n,buildSelection:o?r:null,buildPending:[],buildPlayer:o?_u():null}}s(Fm,"pageVisit");function TA({ctx:e}){let[t,n]=R({fast:!0,
pollDoctor:!1}),r=_p(e),o=r.workspace,i=Eu(o,r.awaiting),l=fe(()=>({...e,workspace:o,modelVisit:i}),[e,o,i]),c=Yh({...t,returning:r.returning,awaiting:r.awaiting,enabled:r.state==="ready"&&!r.awaiting||
!!r.buildReady,checkTools:!r.buildReady});return a(Us.Provider,{value:c.backend==="ok",children:a(Sl.Provider,{value:c.canOpenPlayer,children:a(uM,{ctx:e,buildCtx:l,backendState:c,setPolling:n,flow:r})})})}
s(TA,"StudioPage");function uM({ctx:e,buildCtx:t,backendState:n,setPolling:r,flow:o}){let i=qe(),[l,c]=R(()=>{let Te=Fe(e,"page","build");return Fm(Em(Te)?Te:"build",0,t.workspace)}),d=l.page,{backend:u,
canOpenPlayer:p,doctor:f,gateway:h,isCurrentGateway:g,status:x,statusKey:y}=n,b=x.isFetching||f.isFetching,S=u==="ok",v=Op({backend:u,doctor:f,status:x}),A=mt(),k=S?x.data.via_profile??null:null,w=S?!k&&
!!x.data.profile?.is_studio:null;ce(()=>{w!==null&&Oh(A,w)},[A,w]);let E=I(null);(E.current===null||x.data&&!x.isFetching)&&(E.current=rk(x.data));let N=eA(E.current),C=N.find(Te=>Te.id===d)??N[0],K=C.
id,P=fe(()=>K===d&&l.workspace===t.workspace?l:Fm(K,l.visit+1,t.workspace),[K,d,l,t.workspace]);ce(()=>{S&&P!==l&&c(Te=>Te===l?P:Te)},[S,P,l]);let{buildSelection:U,buildPending:M,buildPlayer:B,visit:T}=P,
G=Ge(Te=>{c(ot=>ot.page==="build"&&ot.visit===T?Te(ot):ot)},[T]),L=Ge(Te=>{G(ot=>ot.buildSelection===Te?ot:{...ot,buildSelection:Te})},[G]),D=s(Te=>{G(ot=>({...ot,buildPending:Te(ot.buildPending)}))},
"changeBuildPending"),q=!!x.data?.hardware_enabled,$=S&&(!!(f.data||f.verified)||f.isError),[W,ae]=R(null),Y=I(null),V=!!W&&W.session===o.data?.session&&W.installation===o.data.installation&&W.owner===
o.binding?.owner&&W.revision===o.binding.revision,ne=es(o.data)&&(!o.buildReady||V)||V&&o.data.state==="ready"&&o.data.studio_route||o.arrived&&u==="checking";_(()=>{W&&(!V||!ne)&&ae(null)},[W,V,ne]);
let Z=ne||o.state!=="ready"&&!o.buildReady&&!o.reconciling,ee=V?"emulator":"build",he=v.find(Te=>Te.id==="toolchain"),pe=S&&he?.state==="todo",F=o.state==="ready"&&S,X=Mp({ctx:e,enabled:F,polling:F&&pe}),
ie=Ap({ctx:e,installing:X.starting||X.busy,installError:X.updateBlock,confirmInstallIdle:X.confirmIdle,running:F,status:x}),Be=Go(S?Lt:null);Lp({doctor:f,install:X,setPolling:r,studioActive:F,toolchainStep:he});
let Ke=s((Te,ot=null)=>{if(!N.some(Ur=>Ur.id===Te))return;let Co=s(()=>{c(Ur=>Te===Ur.page&&ot===null?Ur:Fm(Te,Ur.visit+1,t.workspace,ot)),Me(e,"page",Te)},"visitPage");B&&(Te!==d||ot!==null)?B.leave(
Co):Co()},"go"),Qe=I(Ke);Qe.current=Ke,_(()=>Vh((Te,ot)=>Qe.current(Te,ot)),[]);let te=I(null);ce(()=>{if(!o.arrived)return;let Te="buildHandoff:"+o.data.installation,ot=o.data.session;te.current===Te+
ot||Fe(e,Te)===ot||(te.current=Te+ot,Me(e,Jr(t,"buildSelected"),"new"),Me(e,Te,ot),Qe.current("build","new"))},[e,o.arrived,o.data?.installation,o.data?.session]);let me=s(()=>PA(i,x,g),"refresh"),le=Pu(
{backend:u,canOpenPlayer:p,status:x,statusKey:y,page:K,buildPlayer:B}),{pageLive:ue,frameRef:ge,readMetadata:We,retainingBuild:et,actionsReady:Le,canUseBackend:De,canHandoff:oe,canMovePlayer:Ne}=le,[Ue,
Ce]=R(!1),He=String(re(yn).id),ht=!Z&&Ue,be=Zd(e),at=so(e,{options:!0,softwareOnly:!0,visible:ht}),Se=Qu({...le,returning:o.returning,canOpenPlayer:p,ctx:e,gated:Z,go:Ke,isCurrentGateway:g,optionsOpen:Ue,
page:K,running:S}),se=et||!S&&Se.playerVisible,Je={ambientStudio:!!w,draftFocus:Y,preparing:ne?o.data:null,setupModel:o.setupModel,ctx:ne||K==="build"?t:e,page:K,go:Ke,refresh:me,refreshing:b,backend:u,
doctor:f,gateway:h,status:x,viaProfile:k,install:X,pluginUpdate:ie,hardwareOn:q,buildSelection:U,buildPending:M,buildPlayer:B,retainingBuild:et,changeBuildPending:D,selectBuild:L,games:Se.shelf,gameList:Se.
gameList,libraryError:Se.libraryError,gamesChanged:s(()=>{i.invalidateQueries({queryKey:[H,"games"]})},"gamesChanged"),play:Se.play,player:{game:Se.game,gameError:Se.gameError,query:Se.player,focused:Se.
bridge.focused,rebuilt:Se.rebuilt,capturesOpen:Se.capturesOpen,ask:Se.ask,fullScreen:s(()=>{Se.stageRef.current?.requestFullscreen?.()?.catch?.(()=>{})},"fullScreen"),later:s(()=>Se.setDismissed(Se.currentBuild),
"later"),reload:s(()=>Se.setEmu(Te=>({id:Se.game.id,reload:Te.reload+1})),"reload"),refresh:s(()=>{me(),Se.setEmu(Te=>({id:Te.id,reload:Te.reload+1}))},"refresh"),toggleCaptures:s(()=>Se.setCapturesOpen(
Te=>!Te),"toggleCaptures")}},Ze=!Z&&(S||se),Pe=fe(()=>({key:le.playerTarget,actionsReady:Le,canUseBackend:De}),[le.playerTarget,Le,De]),Xe=S?null:a(RA,{backend:u,gateway:h,onRefresh:me,refreshing:b,status:x},
"off"),je=Ze?a(hr.Provider,{value:Pe,children:a(Lm,{page:C,shell:Je},K==="build"?K+t.workspace:K)},"page"):ne?V?a(Ep,{flow:o,ctx:e},o.data.session):a(Lm,{page:Em("build"),shell:Je},"draft"):Z?a(Pp,{flow:o,
ctx:e},"first-run"):Xe,Oe=ne?V?"flush":"build":Z?"cs-fr-pad":Ze?C.pad??null:null,bn=F&&$&&!Z?v.find(Te=>!Te.complete):null,Ki=Ze&&C.OverPlayer?a(C.OverPlayer,{shell:Je},"over"):null,Ni=Se.showPlayerStage||
Se.frameKey?ue?a(Tn,{ctx:e,frameKey:Se.frameKey,frameRef:ge,game:Se.game,gameError:Se.gameError,onLoad:Se.onFrameLoad,player:Se.player,ready:Se.bridge.frame.ready,stageRef:Se.stageRef,visible:Se.playerVisible,
over:Ki},"player"):Se.onEmulator?a(mr,{onBring:s(()=>Ft("page"),"onBring"),where:"Playing beside the chat"},"player"):null:null;return a("div",{className:`h-full cs-studio-scroll${ht?" cs-opt-lock":""}`,
style:{height:"100%",containerType:"size"},children:m("div",{className:"cs-page","data-page":ne?ee:K,inert:o.reconciling||o.awaiting||void 0,style:{visibility:o.reconciling?"hidden":void 0,"--cs-herme\
s":`url("${uA.hermes}")`,"--cs-cart":Be?`url("${Be.cart}")`:void 0},children:[a(Ed,{},"style"),!Z&&a(wp,{update:ie},"update-dialog"),a(BA,{reset:be},"reset-run"),ne?a(Gm,{pages:N.filter(Te=>["build","\
games","emulator"].includes(Te.id)),nav:{page:ee},progress:a(rc,{flow:o,onBuild:V?()=>ae(null):null},o.data.operation),onGo:s(Te=>ae(Te==="emulator"?{session:o.data.session,installation:o.data.installation,
owner:o.binding.owner,revision:o.binding.revision}:null),"onGo")},"early-nav"):Z?null:a(Gm,{nav:{page:K,playing:!!(Ni&&Se.game&&Se.player.data?.url)},onGo:s(Te=>{Ce(!1),Ke(Te)},"onGo"),onRefresh:me,progress:o.
buildReady?a(rc,{flow:o},o.data.operation):null,options:{toggle:s(()=>{!Ue&&f.verified&&f.refetch(),Ce(Te=>!Te)},"toggle"),menu:Ue?a(KA,{ctx:t,onClose:s(()=>Ce(!1),"onClose"),studio:{games:Se.gameList,
read:We,ready:Le,scope:le.metadataScope,status:x.data,statusKey:y,reset:be,deviceSetup:at}},He):null},pages:N,update:ie,viaProfile:k},"nav"),m("div",{className:Oe?`cs-pad ${Oe}`:"cs-pad",inert:ht||void 0,
children:[a(gA,{ctx:e},"background"),bn?a(Gp,{step:bn},"repair"):null,a(cf.Provider,{value:E.current,children:je}),Z?null:Ni,!Z&&Oe&&oe&&Se.selected&&C.BelowPlayer?a(C.BelowPlayer,{shell:Je,canMovePlayer:Ne},
"side"):null,!Z&&se?Xe:null,Oe?null:a(Sg,{ctx:e},"foot")]},"pad")]})})}s(uM,"StudioContents");var ele={id:H,name:"hermretro",register(e){Hh(e),tA(e),e.registerSettingsPage?.({id:"settings",title:"hermretro",icon:"game",render:s(()=>a(cA,{ctx:e}),"render")}),e.registerMany([{id:"page",area:jm,data:{
path:ks},render:s(()=>a(TA,{ctx:e}),"render")},{id:"nav",area:$m,order:60,data:{codicon:"game",label:"HermRetro",path:ks}},{id:"open",area:Um,data:{id:`${H}.open`,label:"hermretro: Open",keywords:["ch\
romatic","modretro","game boy","gbc","gb studio","rom","cartridge"],run:s(()=>z.navigate(ks),"run")}}])}};export{ele as default};
